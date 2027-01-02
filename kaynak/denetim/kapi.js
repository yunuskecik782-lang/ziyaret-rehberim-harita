/* Yayın kapısı: sitenin sınırlarını kendiliğinden ölçer. Bir sınır aşılırsa 1 ile çıkar; aşan iş yayınlanmaz.
     node kaynak/denetim/kapi.js            depodaki dosyalar (yaklaşık bir dakika; playwright ister)
     node kaynak/denetim/kapi.js dosya      yalnız dosya denetimi (tarayıcısız, birkaç saniye)
     node kaynak/denetim/kapi.js canli      yayındaki site depodakiyle bayt bayt aynı mı
   Sınırlar SINIR içindedir. Bir sınırı gevşetmek için önce nedeni README "Yayın kapısı" bölümüne yazılır. */
const fs = require("fs"), path = require("path"), http = require("http"), zlib = require("zlib");
const KOK = path.join(__dirname, "../.."), CANLI = "https://ziyaretrehberim.com", kip = process.argv[2] || "hepsi";
const SINIR = {
  cssJsKB: 130, // site.css ile site.js, sıkıştırılmış
  sayfaKB: { tel: 1000, telAna: 1500 }, // film ve harita karosu dışında
  filmMB: { "seyir-film-k-av.mp4": 7, "seyir-film-k.mp4": 12, "seyir-film-av.mp4": 13, "seyir-film.mp4": 21, "seyir-film-2k.mp4": 19 },
  lcp: 3500, cls: 0.05, tbt: 300, uzunIs: 250, // yavaş telefon: 1,6 Mbit, dört kat yavaş işlemci
  bosIslemci: 5, bosDuzen: 5, // ana sayfanın altı, kimse dokunmuyorken: işlemci yüzdesi, saniyedeki yerleşim
  yaziCesidi: 16, kontrast: 4.5, kontrastBuyuk: 3, dokunma: 43.5, dokunmaEn: 24, dugmePayi: 12,
};
const ORNEK = ["/", "/guzergahlar/", "/guzergahlar/manevi-ziyaretler/", "/guzergahlar/fatih-eyup-camileri/", "/durak/ayasofya/", "/ulasim/", "/ucretler-ve-saatler/", "/ziyaret-adabi/", "/hesabim/", "/rotalarim/", "/yardim/", "/iletisim/", "/hakkimizda/", "/en/"];
// Yalnız taşma için: dar telefonlar (320, 360) ve tablet; taşma en çok orada çıkar. /harita/ ayrı bir uygulamadır, hatası ve taşması ölçülür.
const DAR = ["/", "/guzergahlar/", "/guzergahlar/sahabe-1/", "/guzergahlar/fatih-eyup-camileri/", "/durak/ayasofya/", "/ulasim/", "/ucretler-ve-saatler/", "/hesabim/", "/en/", "/harita/"], DAR_EN = [320, 360, 820];
let kaldi = 0, dosyalar;
const say = (ad, liste, bilgi = "") => { const l = [...new Set(liste)]; if (l.length) kaldi++; console.log(`${l.length ? "KALDI" : "GEÇTİ"}  ${ad}${bilgi ? " · " + bilgi : ""}`); l.slice(0, 12).forEach((x) => console.log("       " + x)); if (l.length > 12) console.log(`       … ve ${l.length - 12} tane daha`); };
const oku = (f) => fs.readFileSync(path.join(KOK, f), "utf8");
const gz = (b) => zlib.gzipSync(b, { level: 9 }).length / 1024;

// Yayındaki sayfalar: kaynak, yönetim paneli ve gezinin kendi belgesi dışındaki bütün index.html dosyaları
function sayfalar() {
  const l = [];
  (function gez(d) { for (const e of fs.readdirSync(path.join(KOK, d), { withFileTypes: true })) { if (e.name.startsWith(".") || ["kaynak", "site", "veri", "node_modules"].includes(e.name)) continue; const y = d ? d + "/" + e.name : e.name; if (e.isDirectory()) gez(y); else if (e.name === "index.html" || y === "404.html") l.push(y); } })("");
  return l;
}

// Kaynak değişip üretim unutulmuş mu? Üretim bellekte yinelenir, diske yazılmaz: eskimiş sayfa kaç koşu yapılırsa yapılsın görünür. "Son güncelleme" tarihi her gün değiştiği için sayılmaz.
function uretimDenetimi() {
  const gercek = require("../../site/io.js"), yeni = new Map(), bayt = (f) => yeni.get(f) ?? fs.readFileSync(path.join(KOK, f));
  const io = { ...gercek, oku: (f) => bayt(f).toString("utf8"), var: (f) => yeni.has(f) || gercek.var(f), yaz: (f, x) => void yeni.set(f, Buffer.from(x)), sil: () => {}, kopya: (a, b) => void yeni.set(b, bayt(a)) };
  require("../build.js")(io); require("../../site/build.js")(io);
  const gunsuz = (x) => x.toString("latin1").replace(/<time datetime="[^"]*">[^<]*<\/time>/g, "").replace(/<lastmod>[^<]*<\/lastmod>/g, "");
  say("Üretilen dosyalar kaynakla güncel", [...yeni].filter(([f, x]) => !f.startsWith("kaynak/dist/") && (!gercek.var(f) || (!x.equals(fs.readFileSync(path.join(KOK, f))) && gunsuz(x) !== gunsuz(fs.readFileSync(path.join(KOK, f)))))).map((x) => x[0]), yeni.size + " dosya");
}

function dosyaDenetimi() {
  const S = sayfalar(), yerel = (dosyalar = new Set()), kirik = [], bas = {}, acik = {}, eksik = [], bos = [], cift = [], kimlik = {}, hedef = [];
  for (const f of S) {
    const h = oku(f), y = "/" + f.replace(/index\.html$/, ""), g = h.replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>/g, "");
    const ids = [...g.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]); kimlik[y] = new Set(ids); ids.forEach((x, i) => { if (ids.indexOf(x) !== i) cift.push(`${y} #${x}`); });
    const tasinan = /http-equiv="refresh"/i.test(h), kapali = /name="robots" content="[^"]*noindex/.test(h);
    const t = (/<title>([^<]*)</.exec(h) || [])[1], d = (/name="description" content="([^"]*)"/.exec(h) || [])[1];
    if (/>\s*(undefined|null|NaN)\s*<|="(undefined|null|NaN)"|\[object Object\]/.test(g)) bos.push(y);
    if (!t) eksik.push(y + " başlık"); if (!tasinan && !kapali) { if (!d) eksik.push(y + " açıklama"); (bas[t] = bas[t] || []).push(y); if (d) (acik[d] = acik[d] || []).push(y); }
    const bag = [...g.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)].map((m) => m[1]).concat([...g.matchAll(/srcset="([^"]+)"/g)].flatMap((m) => m[1].split(",").map((x) => x.trim().split(/\s+/)[0])));
    for (let b of bag) {
      b = b.replace(/&amp;/g, "&"); if (/^(data:|mailto:|tel:|javascript:|blob:)/.test(b)) continue;
      let u; try { u = new URL(b, CANLI + y); } catch (e) { kirik.push(`${y} → ${b}`); continue; } if (u.origin !== CANLI) continue;
      const p = decodeURIComponent(u.pathname), dosya = path.join(KOK, p.endsWith("/") ? p + "index.html" : p);
      if (!fs.existsSync(dosya)) kirik.push(`${y} → ${u.pathname}`); else if (!p.endsWith("/")) yerel.add(p.slice(1)); if (!fs.existsSync(dosya)) continue; if (u.hash && !/[=.]/.test(u.hash) && p.endsWith("/") && !p.startsWith("/harita/") && !p.startsWith("/bogaz/")) hedef.push([y, p, decodeURIComponent(u.hash.slice(1))]);
    }
  }
  for (const [y, p, h] of hedef) if (kimlik[p] && !kimlik[p].has(h)) kirik.push(`${y} → ${p}#${h} (hedef yok)`);
  say("Kırık bağlantı ve eksik dosya", kirik, S.length + " sayfa"); say("Başlık ve açıklama var", eksik); say("Boş kalmış değer (undefined)", bos);
  say("Yinelenen başlık", Object.entries(bas).filter((x) => x[1].length > 1).map((x) => `“${x[0]}” ${x[1].join(" ")}`)); say("Yinelenen açıklama", Object.entries(acik).filter((x) => x[1].length > 1).map((x) => x[1].join(" ")));
  say("Yinelenen kimlik (id)", cift);
  // Ölçüler: yazı boyutu ve köşe yalnızca ortak değişkenlerle yazılır. Kendi ölçüsünü tutanlar: Seyr-i odası, film üstü yazıları, baskı, çizim içindeki yazı, logo ve üst şerit (yazı boyutu ayarıyla büyümez), iPhone yakınlaşmasın diye 16 piksel olan yazı alanları.
  const css = oku("site/site.css").replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " ")), elle = [], kose = [];
  css.split("\n").forEach((l, i) => { if (/salon|seyir|bgn-1|uc-ad|uc-son|\.sz|harfler|@media print|\dpt\b|og-|data-yazi|\.ust .ara-ac|kisi-yuz|^body|cokbuyuk|eskiz-yol|bgn-2 svg|\.marka|\.ust \.gezin|os-ara input|as-form textarea|\.imk/.test(l)) return; for (const m of l.matchAll(/(?:font-size:\s*|font:[^;}]*?\s)(\d*\.?\d+(?:rem|px)|clamp\()/g)) elle.push(`site.css:${i + 1} ${m[0].trim()}`); for (const m of l.matchAll(/border-radius:\s*(\d+)px(?=\s*[;}])/g)) if (+m[1] > 3 && m[1] !== "999") kose.push(`site.css:${i + 1} ${m[0]}`); });
  say("Elle yazılmış yazı boyutu", elle); say("Elle yazılmış köşe", kose);
  const k = gz(fs.readFileSync(path.join(KOK, "a/site.css"))) + gz(fs.readFileSync(path.join(KOK, "a/site.js"))); say("site.css + site.js ağırlığı", k > SINIR.cssJsKB ? ["sınır " + SINIR.cssJsKB + " KB"] : [], k.toFixed(0) + " KB");
  say("Film ağırlığı", Object.entries(SINIR.filmMB).filter(([f, s]) => fs.statSync(path.join(KOK, "onizleme", f)).size / 1e6 > s).map((x) => `${x[0]} sınırı ${x[1]} MB`));
}

const TUR = { html: "text/html; charset=utf-8", js: "text/javascript", css: "text/css", json: "application/json", webp: "image/webp", jpg: "image/jpeg", png: "image/png", svg: "image/svg+xml", mp4: "video/mp4", mp3: "audio/mpeg", woff2: "font/woff2" };
const sunucu = () => new Promise((tamam) => { const s = http.createServer((q, r) => {
  let f = path.join(KOK, decodeURIComponent(q.url.split("?")[0])); try { if (fs.statSync(f).isDirectory()) f = path.join(f, "index.html"); const b = fs.readFileSync(f), u = f.split(".").pop(), h = { "content-type": TUR[u] || "application/octet-stream", "accept-ranges": "bytes" }, m = /bytes=(\d+)-(\d*)/.exec(q.headers.range || "");
    if (m) { const z = Math.min(+(m[2] || Infinity), b.length - 1); r.writeHead(206, { ...h, "content-range": `bytes ${m[1]}-${z}/${b.length}` }); return r.end(b.subarray(+m[1], z + 1)); }
    const g = /html|js|css|json|svg/.test(u); r.writeHead(200, g ? { ...h, "content-encoding": "gzip" } : h); r.end(g ? zlib.gzipSync(b) : b); } catch (e) { r.writeHead(404); r.end(); } }).listen(0, "127.0.0.1", () => tamam([s, "http://127.0.0.1:" + s.address().port])); });

// Sayfanın içinde çalışır: okunurluk, dokunma alanı, taşma, yazı çeşitleri
// Sayfa ekranından ya da düğme ve yazı kendi kartından yana taşıyor mu. innerWidth kullanılmaz: telefonda taşan içerikle birlikte o da büyür.
function tasan() {
  const g = document.documentElement.clientWidth, l = [], ad = (e) => (e.parentElement.className || e.parentElement.tagName) + " > " + (e.className || e.tagName), n = Math.round(Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - g); if (n > 0) l.push(`sayfa ${n} piksel`);
  for (const k of document.querySelectorAll(".durak, .rkart, .kart, .gidis-k, .ipucu, .bgn-k > article, .kapak-kart, .alt-sutun, .uyari, .kutu")) { const r = k.getBoundingClientRect(); if (r.width < 2) continue; for (const e of k.querySelectorAll("button, a, p, b, h3, span")) { const q = e.getBoundingClientRect(); if (q.width > 1 && q.right > r.right + 1 && !e.closest("svg, .gizli, [hidden]")) { let u = e.parentElement, kes = false; for (; u && u !== k.parentElement; u = u.parentElement) if (/auto|scroll|hidden|clip/.test(getComputedStyle(u).overflowX)) kes = true; if (!kes) { l.push(`${ad(e)} ${Math.round(q.right - r.right)} piksel`); break; } } } }
  return [...new Set(l)].slice(0, 4);
}
// Okunan yazı durmadan süren bir canlandırmanın içinde olmaz (bir kez "uc" adı kuş çizimiyle çakışıp saat tablosunu siliyordu). Hareket açıkken bakılır.
// .seyir-ad: martı üstünden geçerken 2 piksel esner (site.js, marti; yükten yarım saniye sonra başlar)
const oynayan = () => [...new Set(document.getAnimations().filter((x) => x.effect.getTiming().iterations === Infinity && x.effect.target && !x.effect.pseudoElement).map((x) => x.effect.target))].filter((e) => !e.closest("svg, [aria-hidden=true], .seyir-ad") && e.textContent.trim().length > 3).map((e) => `${e.className || e.tagName} “${e.textContent.trim().slice(0, 30)}”`);
const olcum = ({ tel, S, T }) => {
  const f = (v) => ((v /= 255), v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4), L = (c) => 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]);
  const renk = (s) => { const m = /rgba?\(([^)]+)\)/.exec(s); if (!m) return null; const a = m[1].split(/[ ,/]+/).map(Number); return [a[0], a[1], a[2], a[3] === undefined ? 1 : a[3]]; }, ust = (a, z) => [0, 1, 2].map((i) => a[i] * a[3] + z[i] * (1 - a[3]));
  const zemin = (e) => { const k = []; for (; e; e = e.parentElement) { const s = getComputedStyle(e); if (/url\(/.test(s.backgroundImage) && !/image\/svg/.test(s.backgroundImage)) return null; const g = s.backgroundImage.match(/rgba?\([^)]+\)/g); if (g) { k.push(renk(g[g.length - 1])); if (k[k.length - 1][3] === 1) break; } const c = renk(s.backgroundColor); if (c && c[3] > 0) { k.push(c); if (c[3] === 1) break; } } return k.reverse().reduce((z, c) => ust(c, z), [255, 255, 255]); };
  const ad = (e) => e.tagName.toLowerCase() + (typeof e.className === "string" && e.className ? "." + e.className.trim().split(/\s+/).slice(0, 2).join(".") : ""), yol = (e) => ad(e.parentElement) + " > " + ad(e), yazi = {}, oku = {}, dok = {};
  for (const e of document.querySelectorAll("body *")) {
    if (e.closest("svg, [hidden], .gizli, .maplibregl-map, .leaflet-container, dialog")) continue; const m = [...e.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim()).map((n) => n.textContent.trim()).join(" "); if (!m) continue;
    const q = e.getBoundingClientRect(), s = getComputedStyle(e); let sd = 1; for (let u = e; u; u = u.parentElement) sd *= +getComputedStyle(u).opacity; if (q.width < 2 || q.height < 2 || s.visibility === "hidden" || sd < 0.2) continue; const b = parseFloat(s.fontSize); yazi[Math.round(b * 10) / 10] = yol(e);
    if (e.closest(".kapak-ser, .ucus, .seyir-sahne, .cerceve-on")) continue; // resmin ve filmin üstündeki yazı: zemini koyu perde, gözle bakılır
    const z = zemin(e), c = renk(s.color); if (!z || !c) continue; c[3] *= sd; const a = L(ust(c, z)), d = L(z), o = (Math.max(a, d) + 0.05) / (Math.min(a, d) + 0.05); if (o < (b >= 24 || (b >= 18.66 && +s.fontWeight >= 700) ? S.kontrastBuyuk : S.kontrast)) oku[yol(e)] = `${o.toFixed(2)} “${m.slice(0, 30)}”`;
  }
  if (tel) for (const e of document.querySelectorAll("a[href], button, input, select, summary")) {
    if (e.closest("[hidden], .gizli, dialog, p, .haplar")) continue; const q = e.getBoundingClientRect(), s = getComputedStyle(e); if (q.width < 2 || q.height < 2 || s.visibility === "hidden" || s.pointerEvents === "none" || s.display === "inline") continue;
    const a = getComputedStyle(e, "::after"), h = a.position === "absolute" && a.content !== "none" ? Math.max(q.height, parseFloat(a.height) || 0) : q.height; if (h < S.dokunma || (q.width < S.dokunmaEn && !e.closest(".uc-ray"))) dok[yol(e)] = `${Math.round(q.width)}×${Math.round(h)} “${(e.textContent.trim() || e.getAttribute("aria-label") || "").slice(0, 24)}”`;
  }
  const d = document.querySelector(".kapak-ic .btn"), c = document.querySelector(".sekme"), dg = tel && d && c ? Math.round(c.getBoundingClientRect().top - d.getBoundingClientRect().bottom) : null;
  return { yazi, oku, dok, tasma: tasan(), dg, resim: [...document.images].filter((i) => i.complete && !i.naturalWidth && i.currentSrc.startsWith(T)).map((i) => i.currentSrc.split("/").pop()) };
};

async function tarayiciDenetimi() {
  const { chromium } = require("playwright"), [s, T] = await sunucu(), b = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  const yerel = (c) => c.route("**/*", (t) => (t.request().url().startsWith(T) ? t.continue() : t.abort())), TEL = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };
  const hata = [], tasma = [], canli = [], oku = [], dok = [], resim = [], dugme = [], yazi = {}, is = ORNEK.flatMap((y) => [[y, 1], [y, 0]]);
  await Promise.all([0, 1, 2, 3].map(async () => { for (let x; (x = is.shift()); ) {
    const [y, tel] = x, c = await b.newContext({ serviceWorkers: "block", reducedMotion: "reduce", ...(tel ? TEL : { viewport: { width: 1440, height: 900 } }) }), p = await c.newPage(), yer = `${tel ? "telefon" : "bilgisayar"} ${y}`; await yerel(c); await p.addInitScript({ content: "window.tasan = " + tasan });
    p.on("pageerror", (e) => hata.push(`${yer} ${e.message}`)); p.on("console", (m) => { if (m.type() === "error" && !/ERR_FAILED|ERR_BLOCKED/.test(m.text())) hata.push(`${yer} ${m.text().slice(0, 160)}`); }); p.on("response", (r) => { if (r.status() >= 400) hata.push(`${yer} ${r.status()} ${r.url().replace(T, "")}`); });
    await p.goto(T + y, { waitUntil: "load" }); await p.waitForTimeout(400); await p.evaluate(async () => { for (let i = 0; i < document.body.scrollHeight; i += 800) { scrollTo(0, i); await new Promise((r) => setTimeout(r, 30)); } scrollTo(0, 0); }); await p.waitForTimeout(150);
    const o = await p.evaluate(olcum, { tel, S: SINIR, T }); o.tasma.forEach((x) => tasma.push(`${yer} ${x}`)); for (const k in o.oku) oku.push(`${o.oku[k]} ${k} (${y})`); for (const k in o.dok) dok.push(`${o.dok[k]} ${k}`); o.resim.forEach((r) => resim.push(`${yer} ${r}`)); Object.assign(yazi, o.yazi); if (y === "/" && tel && o.dg < SINIR.dugmePayi) dugme.push(`düğme ile çubuk arası ${o.dg} piksel`);
    await c.close();
  } }));
  { const c = await b.newContext({ serviceWorkers: "block", reducedMotion: "reduce", isMobile: true, hasTouch: true, viewport: { width: 360, height: 740 } }), dar = [...DAR]; await yerel(c); await c.addInitScript({ content: "window.tasan = " + tasan });
    await Promise.all([0, 1, 2].map(async () => { const p = await c.newPage(); p.on("pageerror", (e) => hata.push("dar " + e.message)); for (let y; (y = dar.shift()); ) { await p.goto(T + y, { waitUntil: "load" }); for (const w of DAR_EN) { await p.setViewportSize({ width: w, height: w > 700 ? 1180 : 740 }); await p.waitForTimeout(250); (await p.evaluate(() => tasan())).forEach((x) => tasma.push(`${w} ${y} ${x}`)); } } })); await c.close(); }
  { const c = await b.newContext({ serviceWorkers: "block" }), l = [...ORNEK]; await yerel(c);
    await Promise.all([0, 1, 2, 3].map(async () => { const p = await c.newPage(); for (let y; (y = l.shift()); ) { await p.goto(T + y, { waitUntil: "load" }); await p.waitForTimeout(900); (await p.evaluate(oynayan)).forEach((x) => canli.push(`${y} ${x}`)); } })); await c.close(); }
  say("Hata, uyarı ve 404", hata, `${ORNEK.length} sayfa, telefon ve bilgisayar`); say("Yana taşma", tasma, `telefon ${DAR_EN[0]}, ${DAR_EN[1]} ve 390, tablet, bilgisayar`); say("Açılmayan resim", resim); say("Durmadan oynayan yazı", canli); say("Okunurluk", oku); say("Telefonda dokunma alanı", dok); say("Telefonda ana düğme çubuğun üstünde", dugme);
  const Y = Object.keys(yazi).map(Number).sort((a, c) => a - c); say("Yazı boyutu çeşidi", Y.length > SINIR.yaziCesidi ? [Y.join(" ")] : Y[0] < 12 ? [`en küçük yazı ${Y[0]} piksel: ${yazi[Y[0]]}`] : [], `${Y.length} boyut, en küçüğü ${Y[0]}`);
  // Hız: yavaş telefon, sayfa sayfa (aynı anda değil). Süreler makinenin o anki yüküyle oynar: sınırı aşan sayfa, sınırın içinde bir ölçüm çıkana kadar en çok beş kez ölçülür. Yük süreyi yalnızca uzatabilir, kısaltamaz; bu yüzden sürelerin en kısasına, kayma ve ağırlığın en büyüğüne bakılır.
  for (const y of ["/", "/guzergahlar/", "/guzergahlar/fatih-eyup-camileri/", "/durak/ayasofya/"]) {
    const K = [], sk = SINIR.sayfaKB[y === "/" ? "telAna" : "tel"], asan = (o) => [o.lcp > SINIR.lcp && "ilk görünüm sınırı " + SINIR.lcp, o.cls > SINIR.cls && "kayma sınırı " + SINIR.cls, o.tbt > SINIR.tbt && "takılma sınırı " + SINIR.tbt, o.uzun > SINIR.uzunIs && "en uzun iş sınırı " + SINIR.uzunIs, o.kb > sk && `ağırlık sınırı ${sk} KB`].filter(Boolean);
    const en = () => Object.fromEntries(Object.keys(K[0]).map((k) => [k, (k === "cls" || k === "kb" ? Math.max : Math.min)(...K.map((x) => x[k]))]));
    do K.push(await yavasOlc(y)); while (K.length < 5 && asan(en()).length); const o = en();
    say(`Yavaş telefon ${y}`, asan(o), `ilk görünüm ${Math.round(o.lcp)} ms, kayma ${o.cls.toFixed(3)}, takılma ${Math.round(o.tbt)} ms (en uzun ${Math.round(o.uzun)}), ${Math.round(o.kb)} KB${K.length > 1 ? `, ${K.length} ölçüm (en uzun işler ${K.map((x) => Math.round(x.uzun)).join(", ")})` : ""}`);
  }
  async function yavasOlc(y) {
    const c = await b.newContext({ serviceWorkers: "block", ...TEL, deviceScaleFactor: 3 }), p = await c.newPage(); await yerel(c); const cd = await c.newCDPSession(p); let kb = 0; const mp4 = new Set();
    await p.addInitScript(() => { window.__o = { lcp: 0, cls: 0, lt: [], fcp: 0 }; const G = (t, f) => new PerformanceObserver((l) => l.getEntries().forEach(f)).observe({ type: t, buffered: true }); G("largest-contentful-paint", (e) => (__o.lcp = e.startTime)); G("layout-shift", (e) => { if (!e.hadRecentInput) __o.cls += e.value; }); G("longtask", (e) => __o.lt.push([e.startTime, e.duration])); G("paint", (e) => { if (e.name === "first-contentful-paint") __o.fcp = e.startTime; }); });
    await cd.send("Network.enable"); cd.on("Network.requestWillBeSent", (e) => { if (/\.mp4/.test(e.request.url)) mp4.add(e.requestId); }); cd.on("Network.dataReceived", (e) => { if (!mp4.has(e.requestId)) kb += (e.encodedDataLength || 0) / 1024; });
    await cd.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 2e5, uploadThroughput: 93750 }); await cd.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await p.goto(T + y, { waitUntil: "load", timeout: 60000 }); await p.waitForTimeout(4000); const o = await p.evaluate(() => __o); await c.close();
    return { lcp: o.lcp, cls: o.cls, tbt: o.lt.filter((x) => x[0] + x[1] > o.fcp).reduce((a, x) => a + Math.max(0, x[1] - 50), 0), uzun: Math.max(0, ...o.lt.map((x) => x[1])), kb };
  }
  { const c = await b.newContext({ serviceWorkers: "block", viewport: { width: 1440, height: 900 } }), p = await c.newPage(); await yerel(c); await p.goto(T + "/"); await p.waitForTimeout(5000); await p.evaluate(() => scrollTo({ top: 1e6, behavior: "instant" })); await p.waitForTimeout(2500);
    const cd = await c.newCDPSession(p); await cd.send("Performance.enable"); const M = async () => Object.fromEntries((await cd.send("Performance.getMetrics")).metrics.map((m) => [m.name, m.value])), a = await M(); await p.waitForTimeout(4000); const z = await M(), sn = z.Timestamp - a.Timestamp, i = (100 * (z.TaskDuration - a.TaskDuration)) / sn, d = (z.LayoutCount - a.LayoutCount) / sn;
    say("Ana sayfa boşta", [i > SINIR.bosIslemci && `işlemci sınırı %${SINIR.bosIslemci}`, d > SINIR.bosDuzen && `yerleşim sınırı ${SINIR.bosDuzen}`].filter(Boolean), `işlemci %${i.toFixed(1)}, saniyede ${d.toFixed(1)} yerleşim`); await c.close(); }
  await b.close(); s.close();
}

// Yayındaki dosyalar depodakiyle aynı mı: bütün sayfalar, a/, harita/ ve sayfaların çağırdığı gezi dosyaları
async function canliDenetimi() {
  const l = sayfalar().concat(["a", "harita"].flatMap((d) => fs.readdirSync(path.join(KOK, d)).filter((f) => /\.(js|css|json)$/.test(f)).map((f) => d + "/" + f)), ["sw.js", "sitemap.xml", "robots.txt", "bogaz/oyun.js"].filter((f) => fs.existsSync(path.join(KOK, f)))), ayri = [], n = l.length;
  const { execFile } = require("child_process"), al = (u) => new Promise((t) => execFile("curl", ["-sS", "--compressed", "--max-time", "40", "-w", "%{http_code}", u], { encoding: "buffer", maxBuffer: 1 << 28 }, (e, o) => t(e ? [0] : [+o.subarray(-3).toString(), o.subarray(0, -3)])));
  await Promise.all(Array.from({ length: 10 }, async () => { for (let f; (f = l.shift()); ) { const [k, b] = await al(`${CANLI}/${f.replace(/index\.html$/, "")}?kapi=${Date.now()}`); if (k !== 200) ayri.push(`${f} ${k}`); else if (!b.equals(fs.readFileSync(path.join(KOK, f)))) ayri.push(`${f} ayrı`); } }));
  say("Yayındaki dosyalar depodakiyle aynı", ayri, n + " dosya");
  // Sayfaların çağırdığı resim, film ve yazı tipleri yayında mı (boyutuyla; içerik indirilmez)
  dosyaDenetimi(); const g = [...dosyalar].filter((f) => !/\.(js|css|json|html)$/.test(f)), m = g.length, yok = [], bas = (u) => new Promise((t) => execFile("curl", ["-sSI", "--max-time", "40", u], (e, o) => t(e ? "" : o)));
  await Promise.all(Array.from({ length: 12 }, async () => { for (let f; (f = g.shift()); ) { const h = await bas(`${CANLI}/${f}`), k = +(/content-length: (\d+)/gi.exec(h.split(/HTTP\/[\d.]+ /).pop()) || [])[1], z = /content-encoding/i.test(h); if (!/HTTP\/[\d.]+ 200(?![\s\S]*HTTP\/)/.test(h)) yok.push(f + " gelmedi"); else if (k && !z && k !== fs.statSync(path.join(KOK, f)).size) yok.push(f + " boyutu ayrı"); } }));
  say("Resim, film ve yazı tipleri yayında", yok, m + " dosya");
}

(async () => { const t = Date.now(); if (kip === "canli") await canliDenetimi(); else { uretimDenetimi(); dosyaDenetimi(); if (kip !== "dosya") await tarayiciDenetimi(); } console.log(`\n${kaldi ? `KAPI KAPALI: ${kaldi} sınır aşıldı` : "KAPI AÇIK: bütün sınırlar içinde"} (${Math.round((Date.now() - t) / 1000)} sn)`); process.exit(kaldi ? 1 : 0); })();
