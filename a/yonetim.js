globalThis.ZR_YONETIM = {"depo":"yunuskecik782-lang/ziyaret-rehberim-harita","dallar":["main","gh-pages"],"bildirim":"https://ziyaretrehberim.wordpress.com/wp-admin/edit.php?post_type=feedback","sayac":""};
/* Ziyaret Rehberim · yönetim paneli (/yonetim/).
   Sunucu yoktur. Panel, durak ve rota bilgilerini depodan (GitHub) okur; "Kaydet ve yayınla" denince kaynak/data.js, site/durak-ek.json ve site/rota-metin.json
   dosyalarını yeniden yazar, siteyi tarayıcıda yeniden üretir (kaynak/build.js ve site/build.js aynen çalışır) ve hepsini tek kayıt olarak
   depoya gönderir. Yazma yetkisi GitHub anahtarından gelir. Anahtar yalnızca bu cihazda, yönetici şifresiyle şifrelenmiş olarak durur
   (PBKDF2-SHA-256 + AES-GCM) ve api.github.com dışında hiçbir yere gönderilmez. Panel anahtarsız da açılır: depo herkese açık olduğu için
   bilgiler okunur ve düzenlenir, ama anahtar bağlanmadan hiçbir şey yayınlanamaz. Anahtar ilk yayında üç adımda bağlanır (anahtarBagla). */
(() => {
  "use strict";
  const A = globalThis.ZR_YONETIM, VERI_YAZ = globalThis.ZR_VERI_YAZ;
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const kok = $("#kok"), enc = new TextEncoder(), dec = new TextDecoder();
  const YEREL = ["127.0.0.1", "localhost"].includes(location.hostname);
  let API = "https://api.github.com";
  try { const o = YEREL && localStorage.getItem("zr.yonetim.api"); if (o) API = o; } catch (e) {}

  /* ——— Yönetici kaydı: anahtar bu cihazda şifreli durur ——— */
  const KAYIT = "zr.yonetim.1", TUR = 600000;
  const b64 = (u) => btoa(Array.from(u, (c) => String.fromCharCode(c)).join("")), unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const kucuk = (s) => String(s).trim().toLocaleLowerCase("tr");
  const kayitOku = () => { try { const r = JSON.parse(localStorage.getItem(KAYIT)); return r && r.kasa ? r : null; } catch (e) { return null; } };
  async function turet(sifre, tuz, tur) {
    const ham = await crypto.subtle.importKey("raw", enc.encode(sifre), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey({ name: "PBKDF2", salt: tuz, iterations: tur, hash: "SHA-256" }, ham, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }
  async function kasaYaz(ad, sifre, jeton) {
    const tuz = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    const k = await turet(sifre, tuz, TUR);
    const c = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: enc.encode(kucuk(ad)) }, k, enc.encode(jeton)));
    localStorage.setItem(KAYIT, JSON.stringify({ ad: ad.trim(), tuz: b64(tuz), iv: b64(iv), kasa: b64(c), tur: TUR }));
  }
  async function kasaAc(ad, sifre) {
    const r = kayitOku(); if (!r || kucuk(r.ad) !== kucuk(ad)) throw new Error("eslesmedi");
    const k = await turet(sifre, unb64(r.tuz), r.tur);
    return dec.decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(r.iv), additionalData: enc.encode(kucuk(ad)) }, k, unb64(r.kasa)));
  }

  /* ——— GitHub ——— */
  let JETON = null;
  async function gh(yol, sec = {}) {
    let r;
    try {
      r = await fetch(API + "/repos/" + A.depo + yol, { method: sec.method || "GET", cache: "no-store", body: sec.body ? JSON.stringify(sec.body) : undefined,
        headers: { Accept: "application/vnd.github+json", ...(sec.jeton || JETON ? { Authorization: "Bearer " + (sec.jeton || JETON) } : {}), ...(sec.body ? { "Content-Type": "application/json" } : {}) } });
    } catch (e) { const h = new Error("ag"); h.kod = 0; throw h; }
    if (!r.ok) { const h = new Error("GitHub " + r.status); h.kod = r.status; try { h.ileti = (await r.json()).message; } catch (e) {} throw h; }
    return r.status === 204 ? null : r.json();
  }
  const hataMetni = (e) => e.kod === 0 ? "GitHub’a ulaşılamadı. İnternet bağlantını kontrol edip yeniden dene."
    : e.kod === 401 ? "GitHub anahtarı geçersiz ya da süresi dolmuş. Yeni bir anahtar oluşturup yönetici kaydını yenilemen gerekir."
    : e.kod === 403 && /rate limit/i.test(e.ileti || "") ? "GitHub kısa süreli okuma sınırına ulaşıldı. Bir saat sonra yeniden dene ya da anahtarını bağla."
    : e.kod === 403 || e.kod === 404 ? "Anahtarın bu depoda bu işlem için izni yok. Anahtarı oluştururken yalnızca bu depoyu seçip “Contents: Read and write” izni verdiğinden emin ol."
    : e.kod === 409 || e.kod === 422 ? "Depo bu arada değişmiş. Sayfayı yenileyip değişikliklerini yeniden yap." + (e.ileti ? " (" + e.ileti + ")" : "")
    : e.kod ? "GitHub beklenmeyen bir yanıt verdi (" + e.kod + ")." : (e.message || "Bilinmeyen hata");
  async function havuz(liste, n, is) { let i = 0; await Promise.all(Array.from({ length: Math.min(n, liste.length) }, async () => { while (i < liste.length) await is(liste[i++]); })); }

  /* ——— Depodan yükleme ——— */
  const D = { taban: null, ayri: false, agac: new Map(), kaynak: new Map() };
  const M = { rotalar: [], kavram: [], durak: [], metin: {}, rehber: null };
  /* Mekân rehberi: veri/rehber.json. Kategoriler, mekânlar (notlarıyla), padişahlar ve tarihî hikâyeler. Panel bu dosyayı da aynı kayıtla depoya yazar. */
  const REHBER_DOSYA = "veri/rehber.json";
  /* Türkiye: rehber.json içindeki "iller" (81 il; durum, il notu ve ilin tarihî rotaları). İl sınırları ayrı dosyada: veri/turkiye.json. */
  const IL_DURUM = { yayinda: ["Sitede yayında", "#2F8A73"], pilot: ["Pilot, hazırlanıyor", "#2E5AAC"], sonra: ["Sonra yapılacak", "#B9C0CC"] };
  const BOLGELER = ["Marmara", "Ege", "Akdeniz", "İç Anadolu", "Karadeniz", "Doğu Anadolu", "Güneydoğu Anadolu"];
  const rehberHazirla = (r) => {
    r = r && typeof r === "object" ? r : {};
    const dizi = (x) => Array.isArray(x) ? x : [];
    return { surum: 1, guncelleme: r.guncelleme || "", aciklama: r.aciklama || "Ziyaret Rehberim mekân rehberi. Yönetim panelinden düzenlenir.",
      kategoriler: dizi(r.kategoriler).map((k) => ({ id: String(k.id), ad: String(k.ad || ""), aciklama: String(k.aciklama || ""), renk: /^#[0-9a-f]{6}$/i.test(k.renk) ? k.renk : "#5B6FB8" })),
      mekanlar: dizi(r.mekanlar).map((m) => ({ ...m, kat: dizi(m.kat).map(String), not: m.not || "", semt: m.semt || "", ilce: m.ilce || "", donem: m.donem || "", yapan: m.yapan || "", saat: m.saat || "", kaynak: m.kaynak || "", kontrol: !!m.kontrol, yak: !!m.yak, dk: m.dk || "", hon: m.hon || "", il: m.il || "İstanbul" })),
      padisahlar: dizi(r.padisahlar).map((p) => ({ ...p, mekanlar: dizi(p.mekanlar), kontrol: !!p.kontrol })),
      hikayeler: dizi(r.hikayeler).map((h) => ({ ...h, mekanlar: dizi(h.mekanlar), padisahlar: dizi(h.padisahlar), kontrol: !!h.kontrol })),
      iller: dizi(r.iller).map((i) => ({ ...i, not: i.not || "", durum: IL_DURUM[i.durum] ? i.durum : "sonra", rotalar: dizi(i.rotalar).map((x) => ({ ...x, ad: x.ad || "", sure: x.sure || "", aciklama: x.aciklama || "", mekanlar: dizi(x.mekanlar) })) })) };
  };
  const rehberYaz = (r) => JSON.stringify(r).replace(/\},\{"/g, '},\n{"') + "\n";
  let ILK = "", ILKV = null, DURAK = null; // DURAK: site/durak.js (adres türetme, durak-ek.json yazıcısı)
  /* Durağın ekleri (site/durak-ek.json): kolaylıklar, kaynak, telefon, süreli uyarı, son kontrol günü. */
  const bugunIso = () => new Date(Date.now() + 3 * 3600000).toISOString().slice(0, 10); // Türkiye saati
  const ekAl = (k) => M.ek.durak[k] || {}, ekKoy = (k, alan, v) => { const e = { ...ekAl(k) }; if (v == null || v === "" || (typeof v === "object" && !Object.keys(v).length)) delete e[alan]; else e[alan] = v; M.ek.durak[k] = e; };
  const kontrolEt = (k) => ekKoy(k, "kontrol", bugunIso() === M.ek.kontrol ? "" : bugunIso());
  const kaynakSatir = (k) => (ekAl(k).kaynak || []).map((x) => (Array.isArray(x) ? x : M.ek.kaynak[x] || [x, ""]).join(" | ")).join("\n");
  // Satır: "ad | adres". Listede aynısı varsa kimliğiyle, yoksa olduğu gibi saklanır.
  const kaynakCoz = (t) => t.split("\n").map((s) => s.split("|").map((x) => x.trim())).filter((x) => x[0]).map(([ad, u = ""]) => { const b = Object.entries(M.ek.kaynak).find(([, v]) => v[0] === ad && v[1] === u); return b ? b[0] : [ad, u]; });
  // Yayınlanan adres değişmez: yeni durağın adresi ilk yayında yazılır, silinen durağınki başkasına verilmez.
  const ekSon = () => { const E = JSON.parse(JSON.stringify(M.ek)), var_ = new Set(Object.values(E.durak).map((x) => x.s).filter(Boolean)); for (const d of M.durak) { const e = (E.durak[d.k] = E.durak[d.k] || {}); if (e.s) continue; const t = DURAK.slugla(d.ad); let s = t; for (let i = 2; var_.has(s); i++) s = t + "-" + i; var_.add(s); E.durak[d.k] = { s, ...e }; } return E; };
  async function yukle() {
    const [m, p] = await Promise.all(A.dallar.map((d) => gh("/git/ref/heads/" + d)));
    D.taban = m.object.sha; D.ayri = p.object.sha !== m.object.sha;
    const c = await gh("/git/commits/" + D.taban), t = await gh("/git/trees/" + c.tree.sha + "?recursive=1");
    if (t.truncated) throw new Error("Depodaki dosya listesi eksik geldi; yeniden dene.");
    D.agac = new Map(t.tree.filter((x) => x.type === "blob").map((x) => [x.path, { sha: x.sha, mode: x.mode }]));
    const gerek = [...D.agac.keys()].filter((f) => (/^(site|kaynak)\//.test(f) && !/^kaynak\/(dist|cizim|vendor\/(maplibre|jspdf)|bogaz\/\w+)\//.test(f) && /\.(js|json|css|html)$/.test(f)) || f === REHBER_DOSYA);
    D.kaynak = new Map();
    // Kaynaklar önce sitenin kendisinden okunur (GitHub anahtarsız okumayı saatte 60 istekle sınırlar); depodakiyle birebir aynı değilse depodan alınır.
    await havuz(gerek, 6, async (f) => {
      try { const r = await fetch("/" + f, { cache: "no-cache" }); if (r.ok) { const t = await r.text(); if ((await blobSha(t)) === D.agac.get(f).sha) { D.kaynak.set(f, t); return; } } } catch (e) {}
      const b = await gh("/git/blobs/" + D.agac.get(f).sha); D.kaynak.set(f, dec.decode(unb64(b.content.replace(/\s/g, ""))));
    });
    const kap = {}; new Function("globalThis", "module", D.kaynak.get("kaynak/data.js"))(kap, undefined);
    const Z = kap.ZR_DATA;
    M.rotalar = Z.ROUTES.map((r) => { const { url, ...k } = r; return k; });
    M.kavram = Z.CONCEPTS; M.kalkan = { ...Z.KALKAN };
    M.durak = Z.RAW.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((a) => ({ k: a[11] || Z.ROUTES[a[0]].id + "-" + a[1], r: a[0], ad: a[2], hon: a[3] || "", tur: a[4] || "", yer: a[5] || "", acik: a[6] || "", saat: a[7] || "", yak: !!a[8], lat: a[9], lng: a[10] }));
    M.metin = JSON.parse(D.kaynak.get("site/rota-metin.json"));
    M.ek = JSON.parse(D.kaynak.get("site/durak-ek.json")); { const m = { exports: {} }; new Function("module", "exports", D.kaynak.get("site/durak.js"))(m, m.exports); DURAK = m.exports; }
    M.rehber = rehberHazirla(D.kaynak.has(REHBER_DOSYA) ? JSON.parse(D.kaynak.get(REHBER_DOSYA)) : null);
    ILKV = JSON.parse(JSON.stringify(durum())); ILK = JSON.stringify(ILKV);
  }
  const durum = () => ({ rotalar: M.rotalar, durak: M.durak, metin: M.metin, rehber: M.rehber, ek: M.ek });
  const degisti = () => JSON.stringify(durum()) !== ILK;
  const rotaDuraklari = (i) => M.durak.filter((d) => d.r === i);
  const ham = () => { const say = {}; return M.durak.map((d) => { say[d.r] = (say[d.r] || 0) + 1; return [d.r, say[d.r], d.ad.trim(), d.hon.trim(), d.tur.trim(), d.yer.trim(), d.acik.trim(), d.saat.trim(), d.yak ? 1 : 0, +d.lat, +d.lng, d.k]; }); };

  // Silinen durağın anahtarı ve adı saklanır: eski bağlantı ya da kayıtlı rota açan ziyaretçi neyin eksildiğini görür. Yayında olmayan anahtarı veri-yaz.js ayıklar.
  const kalkanlar = () => { const var_ = new Set(M.durak.map((d) => d.k)); return { ...M.kalkan, ...Object.fromEntries(ILKV.durak.filter((d) => !var_.has(d.k)).map((d) => [d.k, d.ad.trim()])) }; };

  /* ——— Değişiklik özeti ve denetim ——— */
  const ALAN = { ad: "ad", hon: "kısaltma", tur: "tür", yer: "yer", acik: "açıklama", saat: "saat ve ücret", yak: "yaklaşık konum", lat: "konum", lng: "konum" };
  function farklar() {
    const f = [], eski = new Map(ILKV.durak.map((d) => [d.k, d])), yeni = new Map(M.durak.map((d) => [d.k, d]));
    const rAd = (i) => M.rotalar[i].name;
    for (const d of M.durak) {
      const e = eski.get(d.k);
      if (!e) { f.push(`Yeni durak: ${d.ad} (${rAd(d.r)})`); continue; }
      const a = [...new Set(Object.keys(ALAN).filter((k) => e[k] !== d[k]).map((k) => ALAN[k]))];
      if (e.r !== d.r) a.unshift(`rota: ${rAd(e.r)} → ${rAd(d.r)}`);
      const x = ILKV.ek.durak[d.k] || {}, y = ekAl(d.k), ayni = (...k) => k.every((q) => JSON.stringify(x[q]) === JSON.stringify(y[q]));
      if (!ayni("olanak")) a.push("kolaylıklar"); if (!ayni("kaynak")) a.push("kaynak"); if (!ayni("tel", "uyari")) a.push("telefon ya da uyarı"); if (!ayni("kontrol") && !a.length) a.push("kontrol günü");
      if (a.length) f.push(`${d.ad}: ${a.join(", ")} değişti`);
    }
    for (const e of ILKV.durak) if (!yeni.has(e.k)) f.push(`Silinen durak: ${e.ad} (${rAd(e.r)})`);
    M.rotalar.forEach((r, i) => {
      const e = ILKV.rotalar[i];
      if (JSON.stringify(e) !== JSON.stringify(r)) f.push(`${r.name}: rota bilgileri değişti`);
      if (JSON.stringify(ILKV.metin[r.id]) !== JSON.stringify(M.metin[r.id])) f.push(`${r.name}: sayfa metinleri değişti`);
      const s1 = ILKV.durak.filter((d) => d.r === i && yeni.has(d.k) && yeni.get(d.k).r === i).map((d) => d.k).join(), s2 = M.durak.filter((d) => d.r === i && eski.has(d.k) && eski.get(d.k).r === i).map((d) => d.k).join();
      if (s1 !== s2) f.push(`${r.name}: durak sırası değişti`);
    });
    return f.concat(rehberFark());
  }
  function rehberFark() {
    const f = [], e = ILKV.rehber, y = M.rehber;
    const tur = [["kategoriler", "kategori", (x) => x.ad], ["mekanlar", "mekân", (x) => x.ad], ["padisahlar", "padişah", (x) => x.ad], ["hikayeler", "hikâye", (x) => x.baslik], ["iller", "il", (x) => x.ad]];
    for (const [alan, ad, isim] of tur) {
      const em = new Map(e[alan].map((x) => [x.id, x])), ym = new Map(y[alan].map((x) => [x.id, x])), g = [];
      for (const x of y[alan]) { const o = em.get(x.id); if (!o) g.push(`Yeni ${ad}: ${isim(x)}`); else if (JSON.stringify(o) !== JSON.stringify(x)) g.push(`${isim(x)} (${ad}) düzenlendi`); }
      for (const o of e[alan]) if (!ym.has(o.id)) g.push(`Silinen ${ad}: ${isim(o)}`);
      if (g.length > 15) f.push(`${g.length} ${ad} kaydı değişti (rehber)`); else f.push(...g);
      if (alan === "kategoriler" && !g.length && e[alan].map((x) => x.id).join() !== y[alan].map((x) => x.id).join()) f.push("Kategori sırası değişti");
    }
    return f;
  }
  const ETIKET = /<(?!\/?(strong|em|b|i|br)\s*\/?>|a\s+href="https?:\/\/[^"<>]*"\s*>|\/a>)/i;
  function denetle() {
    const h = [];
    M.rotalar.forEach((r, i) => {
      if (!r.name.trim()) h.push(`${r.no} numaralı rotanın adı boş.`);
      if (!r.bekle && !rotaDuraklari(i).length) h.push(`${r.name}: rotada en az bir durak olmalı.`);
      const m = M.metin[r.id];
      if (!m.h1.trim()) h.push(`${r.name}: sayfa başlığı boş.`);
      if ((m.cocuk || []).some((x) => !x[0] || !x[1])) h.push(`${r.name}: çocuk sorularında her satır “Soru | Cevap” biçiminde olmalı.`);
      for (const t of [...m.about, m.how.start, m.how.along, m.how.back, ...m.tip]) if (ETIKET.test(t)) { h.push(`${r.name}: metinlerde yalnızca <strong>, <em>, <br> ve <a href="https://…"> kullanılabilir. “<” işaretini başka yerde kullanma.`); break; }
    });
    for (const d of M.durak) {
      if (!d.ad.trim()) h.push(`${M.rotalar[d.r].name}: adı boş bir durak var.`);
      if (!(+d.lat > 40.7 && +d.lat < 41.6 && +d.lng > 27.9 && +d.lng < 30)) h.push(`${d.ad || "Adsız durak"}: konum İstanbul dışında görünüyor (${d.lat}, ${d.lng}).`);
      const e = ekAl(d.k);
      if ((e.kaynak || []).some((x) => Array.isArray(x) && x[1] && !/^https?:\/\/\S+$/.test(x[1]))) h.push(`${d.ad}: kaynağın adresi https:// ile başlamalı. Satır “ad | adres” biçimindedir.`);
      if (e.uyari && e.uyari[0] && !/^\d{4}-\d\d-\d\d$/.test(e.uyari[1] || "")) h.push(`${d.ad}: uyarının son gününü seç; o gün geçince uyarı kendiliğinden kalkar.`);
    }
    const R = M.rehber;
    R.kategoriler.forEach((k, i) => { if (!k.ad.trim()) h.push(`${i + 1}. kategorinin adı boş.`); });
    for (const m of R.mekanlar) {
      if (!String(m.ad).trim()) h.push("Rehberde adı boş bir mekân var.");
      if (!(+m.lat > 35.7 && +m.lat < 42.2 && +m.lng > 25.6 && +m.lng < 44.9)) h.push(`${m.ad || "Adsız mekân"}: konum Türkiye dışında görünüyor (${m.lat}, ${m.lng}).`);
    }
    for (const p of R.padisahlar) if (!String(p.ad).trim()) h.push("Padişahlar listesinde adı boş bir kayıt var.");
    for (const x of R.hikayeler) if (!String(x.baslik).trim()) h.push("Başlığı boş bir hikâye var.");
    return h;
  }

  /* ——— Siteyi tarayıcıda üretme ve depoya gönderme ——— */
  function derle(kaynak) {
    const cikti = new Map(), silinen = [], kopya = [];
    const io = {
      oku: (f) => { if (!kaynak.has(f)) throw new Error("Kaynak dosya bulunamadı: " + f); return kaynak.get(f); },
      var: (f) => D.agac.has(f) || kaynak.has(f),
      yaz: (f, s) => { if (!f.startsWith("kaynak/dist/")) cikti.set(f, s); },
      sil: (k) => silinen.push(k + "/"),
      kopya: (a, b) => kopya.push([a, b]),
      modul: (f) => { const m = { exports: {} }; new Function("module", "exports", io.oku(f))(m, m.exports); return m.exports; },
    };
    new Function(io.oku("kaynak/build.js") + "\n;return ZR_DERLE_HARITA;")()(io);
    const ozet = new Function(io.oku("site/build.js") + "\n;return ZR_DERLE_SITE;")()(io);
    return { cikti, silinen, kopya, ozet };
  }
  async function blobSha(metin) {
    const g = enc.encode(metin), b = enc.encode("blob " + g.length + "\0"), t = new Uint8Array(b.length + g.length); t.set(b); t.set(g, b.length);
    return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-1", t)), (x) => x.toString(16).padStart(2, "0")).join("");
  }
  async function yayinla(ileti, adim) {
    adim("Depo kontrol ediliyor…");
    const [m, p] = await Promise.all(A.dallar.map((d) => gh("/git/ref/heads/" + d)));
    if (m.object.sha !== D.taban || p.object.sha !== D.taban) { const h = new Error("degisti"); h.kod = 409; throw h; }
    adim("Site yeniden üretiliyor…");
    await new Promise((r) => setTimeout(r, 30));
    const kaynak = new Map(D.kaynak);
    kaynak.set("kaynak/data.js", VERI_YAZ(kaynak.get("kaynak/data.js"), { ROUTES: M.rotalar, CONCEPTS: M.kavram, RAW: ham(), KALKAN: kalkanlar() }));
    kaynak.set("site/rota-metin.json", JSON.stringify(M.metin, null, 1) + "\n");
    kaynak.set("site/durak-ek.json", DURAK.ekYaz(ekSon()));
    const { cikti, silinen, kopya } = derle(kaynak);
    for (const f of ["kaynak/data.js", "site/rota-metin.json", "site/durak-ek.json"]) cikti.set(f, kaynak.get(f));
    if (JSON.stringify(M.rehber) !== JSON.stringify(ILKV.rehber)) {
      const g = new Date(), AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
      cikti.set(REHBER_DOSYA, rehberYaz({ ...M.rehber, guncelleme: `${g.getDate()} ${AY[g.getMonth()]} ${g.getFullYear()}` }));
    }
    const agac = [], kalan = new Set(cikti.keys());
    for (const [f, s] of cikti) { const e = D.agac.get(f); if (!e || e.sha !== (await blobSha(s))) agac.push({ path: f, mode: "100644", type: "blob", content: s }); }
    for (const [a, b] of kopya) { kalan.add(b); const k = D.agac.get(a), e = D.agac.get(b); if (k && (!e || e.sha !== k.sha)) agac.push({ path: b, mode: "100644", type: "blob", sha: k.sha }); }
    for (const f of D.agac.keys()) if (silinen.some((k) => f.startsWith(k)) && !kalan.has(f)) agac.push({ path: f, mode: "100644", type: "blob", sha: null });
    if (!agac.length) return { degisen: 0 };
    adim(`${agac.length} dosya gönderiliyor…`);
    // Büyük dosyalar önce tek tek yüklenir; kalanı ağaç isteğinin içinde gider.
    for (const e of agac) if (e.content && e.content.length > 60000) { e.sha = (await gh("/git/blobs", { method: "POST", body: { content: e.content, encoding: "utf-8" } })).sha; delete e.content; }
    const eskiAgac = (await gh("/git/commits/" + D.taban)).tree.sha;
    const t = await gh("/git/trees", { method: "POST", body: { base_tree: eskiAgac, tree: agac } });
    const c = await gh("/git/commits", { method: "POST", body: { message: ileti, tree: t.sha, parents: [D.taban] } });
    adim("Yayına alınıyor…");
    for (const d of A.dallar) await gh("/git/refs/heads/" + d, { method: "PATCH", body: { sha: c.sha, force: false } });
    return { degisen: agac.length, sha: c.sha };
  }

  /* ——— Giriş ve ilk kurulum ——— */
  let denemeler = 0, kilit = 0;
  const kabuk = (ic) => `<main class="giris"><div class="giris-kart"><b class="marka">Ziyaret <em>Rehberim</em><span>Yönetim</span></b>${ic}</div><p class="giris-alt"><a href="/">Siteye dön</a></p></main>`;
  function girisCiz(hata) {
    const r = kayitOku();
    kok.innerHTML = kabuk((r ? `<h1>Hoş geldin</h1><p class="ince">Şifreni yaz, panel açılsın.</p>
<form id="gf" autocomplete="off"><label>Yönetici adı<input name="ad" required autocapitalize="none" spellcheck="false" value="${esc(r.ad)}"></label><label>Şifre<input name="sifre" type="password" required autofocus></label>
<p class="hata" role="alert"${hata ? "" : " hidden"}>${esc(hata || "")}</p><button class="btn koyu genis" type="submit">Giriş yap</button></form>
<div class="ya-da">ya da</div><button class="btn genis" type="button" id="bak">Şifresiz aç, yayınlarken sor</button>
<details class="yardim"><summary>Şifremi unuttum</summary><p>Şifre hiçbir yerde saklanmaz, bu yüzden sıfırlanamaz. Bu cihazdaki kaydı silip anahtarını yeniden bağlayabilirsin. Sitedeki bilgiler silinmez.</p><button class="btn kucuk tehlike" type="button" id="kayit-sil">Bu cihazdaki kaydı sil</button></details>`
      : `<h1>Siteyi düzenle</h1><p class="ince">Durakları, açıklamaları, saatleri ve rota metinlerini buradan değiştirirsin.</p>
<p class="hata" role="alert"${hata ? "" : " hidden"}>${esc(hata || "")}</p><button class="btn koyu genis buyuk" type="button" id="bak">Paneli aç</button>
<ul class="aciklik"><li>Açmak için ad ya da şifre gerekmez.</li><li>Yaptığın değişiklik, sen “Yayınla” demeden siteye gitmez.</li><li>İlk yayında GitHub anahtarını bir kez bağlarsın; ekran seni adım adım götürür.</li></ul>`));
    $("#bak").addEventListener("click", () => { JETON = null; panelAc(); });
    if (!r) return;
    $("#gf").addEventListener("submit", async (e) => {
      e.preventDefault(); const f = new FormData(e.target), dg = $("#gf button"), ht = $("#gf .hata");
      if (Date.now() < kilit) { ht.hidden = false; ht.textContent = `Çok fazla yanlış deneme. ${Math.ceil((kilit - Date.now()) / 1000)} saniye sonra yeniden dene.`; return; }
      dg.disabled = true; dg.textContent = "Kontrol ediliyor…";
      try { JETON = await kasaAc(f.get("ad"), f.get("sifre")); denemeler = 0; }
      catch (x) { if (++denemeler >= 5) { kilit = Date.now() + 30000; denemeler = 0; } return girisCiz("Yönetici adı ya da şifre yanlış."); }
      panelAc();
    });
    $("#kayit-sil").addEventListener("click", (e) => {
      const b = e.currentTarget;
      if (b.dataset.emin) { localStorage.removeItem(KAYIT); return girisCiz(); }
      b.dataset.emin = "1"; b.textContent = "Emin misin? Silmek için yeniden dokun";
    });
  }
  /* Anahtar bağlama: üç adım. 1) GitHub'da anahtar oluştur, 2) yapıştır (hemen denenir), 3) bu cihaz için şifre belirle ya da yalnızca bu sefer kullan. */
  const ANAHTAR_ADRES = "https://github.com/settings/personal-access-tokens/new?" + new URLSearchParams({ name: "Ziyaret Rehberim yonetim", target_name: A.depo.split("/")[0], expires_in: "365", contents: "write" });
  // Yazma izni, depoda hiçbir dalı değiştirmeyen küçük bir veri parçası oluşturularak denenir; okuma izni tek başına yetmez.
  async function anahtarDene(jeton) { await gh("", { jeton }); await gh("/git/blobs", { method: "POST", jeton, body: { content: "deneme", encoding: "utf-8" } }); }
  function anahtarBagla(sonra) {
    const p = $("#perde"), k = $("#kutu"), kayit = kayitOku(); let jeton = "", n = 0; p.hidden = false;
    const bitir = () => { p.hidden = true; k.onclick = null; anahtarDurum(); bildir("Anahtar bağlandı."); if (sonra) sonra(); };
    const bas = (i, ad) => `<ol class="adimlar" aria-hidden="true">${["Oluştur", "Yapıştır", "Sakla"].map((x, q) => `<li class="${q < i ? "bitti" : q === i ? "simdi" : ""}"><i>${q < i ? "✓" : q + 1}</i>${x}</li>`).join("")}</ol><h2>${ad}</h2>`;
    const ciz1 = () => { n = 0; k.innerHTML = `${bas(0, "GitHub’da anahtar oluştur")}<p class="ince">Bunu bir yıl için bir kez yaparsın. Aşağıdaki düğme GitHub’ı yeni sekmede açar. <b>${esc(A.depo.split("/")[0])}</b> hesabıyla giriş yap ve açılan sayfada yalnızca şu iki şeyi yap:</p>
<div class="ornek"><p><i>1</i><span><b>Repository access</b> başlığında <em class="o-sec">Only select repositories</em> seç, listeden <em class="o-sec">${esc(A.depo.split("/")[1])}</em> deposunu işaretle.</span></p><p><i>2</i><span>En alttaki <em class="o-dgm">Generate token</em> düğmesine bas ve çıkan uzun yazıyı kopyala.</span></p></div>
<p class="ince">Ad, süre ve yazma izni dolu gelir. Gelmezse <b>Permissions</b> bölümünde <b>Contents: Read and write</b> seç.</p>
<div class="dugmeler"><button class="btn" type="button" data-w="kapat">Sonra</button><button class="btn" type="button" data-w="2">Anahtarım var</button><a class="btn koyu" href="${esc(ANAHTAR_ADRES)}" target="_blank" rel="noopener" data-w="ac">GitHub’ı aç</a></div>`; };
    const ciz2 = () => { n = 1; k.innerHTML = `${bas(1, "Anahtarı yapıştır")}<p class="ince">Kopyaladığın yazı “github_pat_” ile başlar. Yapıştırınca kendiliğinden denenir.</p>
<label>GitHub anahtarı<input id="w-j" type="password" autocomplete="off" spellcheck="false" placeholder="github_pat_…"></label><p class="w-durum" id="w-d" role="status"></p>
<div class="dugmeler"><button class="btn" type="button" data-w="1">Geri</button><button class="btn koyu" type="button" data-w="dene">Devam</button></div>`; $("#w-j").focus(); $("#w-j").addEventListener("input", () => { if ($("#w-j").value.trim().length > 30) dene(); }); };
    const ciz3 = () => { n = 2; k.innerHTML = `${bas(2, "Bu cihaz için şifre belirle")}<p class="ince">Anahtar bu cihazda şifrenle kilitlenip saklanır. Bir dahaki sefere yalnızca bu şifreyi yazarsın.</p>
<form id="w-f" autocomplete="off"><label>Yönetici adı<input name="ad" required minlength="3" autocapitalize="none" spellcheck="false"></label><label>Şifre <small>en az 10 karakter</small><input name="sifre" type="password" required minlength="10" autocomplete="new-password"></label><label class="tik"><input type="checkbox" id="w-g"> Şifreyi göster</label>
<div class="dugmeler"><button class="btn" type="button" data-w="buseferlik">Saklama, yalnızca bu sefer kullan</button><button class="btn koyu" type="submit">Kaydet</button></div></form>`;
      $("#w-g").addEventListener("change", (e) => { $('#w-f [name="sifre"]').type = e.target.checked ? "text" : "password"; });
      $("#w-f").addEventListener("submit", async (e) => { e.preventDefault(); const f = new FormData(e.target), b = $("#w-f [type=submit]"); b.disabled = true; b.textContent = "Kaydediliyor…"; await kasaYaz(String(f.get("ad")), String(f.get("sifre")), jeton); JETON = jeton; bitir(); }); $('#w-f [name="ad"]').focus(); };
    let deniyor = false;
    async function dene() {
      const g = $("#w-j"), d = $("#w-d"); if (deniyor || !g) return; const v = g.value.trim();
      if (!v) { d.className = "w-durum kotu"; d.textContent = "Önce anahtarı yapıştır."; return; }
      deniyor = true; d.className = "w-durum"; d.textContent = "Anahtar deneniyor…";
      try { await anahtarDene(v); jeton = v; if (n === 1) ciz3(); }
      catch (x) { if (n === 1) { d.className = "w-durum kotu"; d.textContent = x.kod === 401 ? "GitHub bu anahtarı tanımadı. Baştan sona kopyaladığından emin ol." : x.kod === 403 || x.kod === 404 ? `Anahtar çalışıyor ama bu depoya yazamıyor. GitHub’da “Only select repositories” altında ${A.depo.split("/")[1]} deposunu ve “Contents: Read and write” iznini seç.` : hataMetni(x); } }
      deniyor = false;
    }
    // Bu cihazda kayıtlı anahtar varsa yalnızca şifre sorulur.
    const cizS = () => { k.innerHTML = `<h2>Şifreni yaz</h2><p class="ince">Yayınlamak için bu cihazda saklı anahtarın açılacak.</p><form id="w-s" autocomplete="off"><label>Şifre<input name="sifre" type="password" required></label><p class="w-durum" id="w-d" role="status"></p><div class="dugmeler"><button class="btn" type="button" data-w="1">Yeni anahtar bağla</button><button class="btn koyu" type="submit">Devam</button></div></form>`;
      $("#w-s").addEventListener("submit", async (e) => { e.preventDefault(); const d = $("#w-d"); d.className = "w-durum"; d.textContent = "Kontrol ediliyor…"; try { JETON = await kasaAc(kayit.ad, new FormData(e.target).get("sifre")); bitir(); } catch (x) { d.className = "w-durum kotu"; d.textContent = "Şifre yanlış."; } }); $("#w-s input").focus(); };
    k.onclick = (e) => { const b = e.target.closest("[data-w]"); if (!b) return; const w = b.dataset.w; if (w === "kapat") p.hidden = true; else if (w === "1") ciz1(); else if (w === "2") ciz2(); else if (w === "ac") setTimeout(ciz2, 400); else if (w === "dene") dene(); else if (w === "buseferlik") { JETON = jeton; bitir(); } };
    kayit ? cizS() : ciz1();
  }
  const anahtarDurum = () => { const b = $("#anahtar"); if (b) b.hidden = !!JETON; };

  /* ——— Panel ——— */
  const S = { gor: "bas", bq: "", rota: 0, sec: null, form: null, ekle: false, uydu: true, hv: null, hvSec: -1, hvF: { q: "", ilce: "Fatih", tur: "", gizle: false }, hvN: 150,
    rf: { q: "", kat: "", ilce: "", durum: "", il: "İstanbul" }, tsec: null, trota: null, tf: { q: "", durum: "" }, rsec: null, rsecim: new Set(), rN: 200, rekle: false, psec: null, hsec: null, hf: { q: "", tur: "" }, pq: "" };
  let map, katmanlar, isaretler = [], hvKatman = null;
  const bildir = (t) => { const b = $("#bildirim"); if (!b) return; b.textContent = t; b.classList.add("acik"); clearTimeout(bildir.t); bildir.t = setTimeout(() => b.classList.remove("acik"), 3200); };
  async function panelAc() {
    kok.innerHTML = `<main class="giris"><div class="giris-kart"><b class="marka">Ziyaret <em>Rehberim</em><span>Yönetim</span></b><p class="ince" id="yuk">Bilgiler okunuyor…</p></div></main>`;
    try { await yukle(); } catch (e) { JETON = null; return girisCiz(hataMetni(e)); }
    kok.innerHTML = `<header class="ust"><b class="marka">Ziyaret <em>Rehberim</em><span>Yönetim</span></b>
<nav class="sekmeler" id="sekmeler" aria-label="Bölümler"></nav><span class="durum" id="durum"></span><span class="bosluk"></span>
<a class="btn kucuk" href="/" target="_blank" rel="noopener">Siteyi aç</a><button class="btn kucuk" type="button" id="geri-al" hidden>Değişiklikleri geri al</button><button class="btn kucuk" type="button" id="anahtar">Anahtarı bağla</button><button class="btn kucuk" type="button" id="cikis">Çıkış</button><button class="btn altin" type="button" id="yayin" disabled>Kaydet ve yayınla</button></header>
${D.ayri ? '<p class="uyari">Depodaki yayın dalı ile ana dal aynı değil. Yayınlama kapalı; önce bunun düzeltilmesi gerekir.</p>' : ""}
<div class="govde" hidden><aside class="yan"><div id="yan-rota"><div class="yan-baslik"><h2>Rotalar</h2><p class="ince">Rotayı seç, sonra bir durağa dokunup düzenle.</p></div><div class="rotalar" id="rotalar" role="tablist" aria-label="Rota"></div>
<div class="arac"><button class="btn kucuk koyu" type="button" id="ekle">+ Haritadan yeni durak</button><button class="btn kucuk" type="button" id="havuz-ac">Yer havuzundan ekle</button><button class="btn kucuk" type="button" id="rbilgi">Rota bilgileri ve metinleri</button></div>
<ol class="liste" id="liste"></ol></div><div id="yan-rehber" hidden></div><div id="yan-turkiye" hidden></div></aside>
<section class="orta"><div id="harita"></div><p class="ipucu" id="ipucu" hidden></p><button class="btn kucuk katman" type="button" id="katman">Sokak haritası</button><p class="kaynak" id="kaynak"></p></section>
<aside class="form" id="form" hidden></aside></div><section class="sayfa" id="sayfa"></section>
<div class="perde" id="perde" hidden><div class="kutu" id="kutu" role="dialog" aria-modal="true"></div></div><div class="bildirim" id="bildirim" role="status" aria-live="polite"></div>`;
    haritaKur(); olaylar(); rehberOlaylar(); trOlaylar(); sekmeCiz(); ciz(); sayfaCiz(); anahtarDurum();
  }
  function haritaKur() {
    map = L.map("harita", { zoomControl: true, attributionControl: false }).setView([41.02, 28.95], 13);
    const uydu = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { maxZoom: 19 });
    const ad = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}", { maxZoom: 19 });
    const sokak = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19 });
    katmanlar = { uydu: L.layerGroup([uydu, ad]), sokak };
    katmanAyarla();
    map.on("click", (e) => { if (S.gor === "rehber" && S.rekle) mekanYeni(e.latlng.lat, e.latlng.lng); else if (S.gor === "rota" && S.ekle) durakEkle(e.latlng.lat, e.latlng.lng); });
  }
  function katmanAyarla() {
    map.removeLayer(katmanlar.uydu); map.removeLayer(katmanlar.sokak); (S.uydu ? katmanlar.uydu : katmanlar.sokak).addTo(map);
    $("#katman").textContent = S.uydu ? "Sokak haritası" : "Uydu görüntüsü";
    $("#kaynak").textContent = S.uydu ? "Uydu görüntüsü: Esri, Maxar, Earthstar Geographics" : "© OpenStreetMap katkıda bulunanlar";
    $(".orta").classList.toggle("uydu", S.uydu);
  }
  const sigdir = () => { const d = rotaDuraklari(S.rota); if (d.length) map.fitBounds(L.latLngBounds(d.map((x) => [x.lat, x.lng])).pad(0.18), { maxZoom: 17 }); };
  const secili = () => M.durak.find((d) => d.k === S.sec) || null;
  function isaretCiz() {
    isaretler.forEach((m) => m.remove()); isaretler = [];
    if (S.gor === "turkiye") { if (rKatman) { rKatman.remove(); rKatman = null; } if (rTasi) { rTasi.remove(); rTasi = null; } return trIsaret(); }
    trTemizle();
    if (S.gor === "rehber") return rehberIsaret();
    if (rKatman) { rKatman.remove(); rKatman = null; } if (rTasi) { rTasi.remove(); rTasi = null; }
    const sira = {};
    for (const d of M.durak) {
      sira[d.r] = (sira[d.r] || 0) + 1;
      const bu = d.r === S.rota, sec = d.k === S.sec;
      const m = L.marker([d.lat, d.lng], { draggable: sec, keyboard: false, zIndexOffset: sec ? 1000 : bu ? 500 : 0, title: d.ad,
        icon: L.divIcon({ className: "", iconSize: bu ? [30, 30] : [14, 14], iconAnchor: bu ? [15, 15] : [7, 7], html: bu ? `<span class="ymk${sec ? " sec" : ""}">${sira[d.r]}</span>` : '<span class="ymk kucuk"></span>' }) }).addTo(map);
      m.on("click", () => { if (S.ekle) return; S.rota = d.r; durakSec(d.k); });
      if (sec) m.on("dragend", () => { const p = m.getLatLng(); d.lat = +p.lat.toFixed(5); d.lng = +p.lng.toFixed(5); const f = $("#form"); if (f && S.form === "durak") { $('[data-alan="lat"]', f).value = d.lat; $('[data-alan="lng"]', f).value = d.lng; } durumCiz(); });
      isaretler.push(m);
    }
  }
  function durumCiz() {
    const n = degisti() ? farklar().length || 1 : 0;
    $("#durum").textContent = n ? `${n} değişiklik kaydedilmedi` : "Değişiklik yok";
    $("#durum").classList.toggle("var", !!n); $("#yayin").disabled = !n || D.ayri; $("#geri-al").hidden = !n;
  }
  // Hazırlanan rota (bekle) panelde seçilemez; açılması renk, harita ve metin ister.
  const rotaSira = () => M.rotalar.map((r, i) => [r, i]).filter(([r]) => !r.bekle).sort((a, b) => a[0].no - b[0].no);
  function listeCiz() {
    $("#rotalar").innerHTML = rotaSira().map(([r, i]) => `<button type="button" role="tab" data-rota="${i}" aria-selected="${i === S.rota}"><b>${esc(r.no)}</b><span>${esc(r.name)}</span><small>${rotaDuraklari(i).length}</small></button>`).join("");
    const d = rotaDuraklari(S.rota);
    $("#liste").innerHTML = d.map((x, i) => `<li class="${x.k === S.sec ? "sec" : ""}"><button type="button" class="satir" data-sec="${esc(x.k)}"><i>${i + 1}</i><span><b>${esc(x.ad || "Adsız durak")}${x.hon ? ` <small>${esc(x.hon)}</small>` : ""}</b><small>${esc(x.yer)}</small></span></button>
<span class="ok"><button type="button" data-yukari="${esc(x.k)}" aria-label="Yukarı taşı"${i ? "" : " disabled"}>↑</button><button type="button" data-asagi="${esc(x.k)}" aria-label="Aşağı taşı"${i < d.length - 1 ? "" : " disabled"}>↓</button></span></li>`).join("") || '<li class="bos">Bu rotada durak yok.</li>';
  }
  const ciz = () => { if (S.gor === "rehber") rehberYanCiz(); else if (S.gor === "turkiye") trYanCiz(); else listeCiz(); isaretCiz(); durumCiz(); sekmeCiz(); };
  const alan = (ad, etiket, deger, o = {}) => `<label class="${o.sinif || ""}">${etiket}${o.not ? ` <small>${o.not}</small>` : ""}${o.cok ? `<textarea data-alan="${ad}" rows="${o.cok}">${esc(deger)}</textarea>` : `<input data-alan="${ad}" value="${esc(deger)}"${o.tip ? ` type="${o.tip}" step="0.00001" inputmode="decimal"` : ""}>`}</label>`;
  function formAc(tur) { S.form = tur; const f = $("#form"); f.hidden = !tur; $(".govde").classList.toggle("formlu", !!tur); if (tur !== "havuz") hvTemizle(); if (tur === "durak") durakForm(); else if (tur === "rota") rotaForm(); else if (tur === "havuz") havuzForm(); else if (tur === "mekan") mekanForm(); else if (tur === "trota") trotaForm(); setTimeout(() => map.invalidateSize(), 60); if (tur && matchMedia("(max-width: 860px)").matches) f.scrollIntoView({ block: "start" }); }
  function durakForm() {
    const d = secili(); if (!d) return formAc(null);
    $("#form").innerHTML = `<header><h2>Durak</h2><span class="bosluk"></span>${S.hv ? '<button class="btn kucuk" type="button" data-hv-don>Yer havuzu</button>' : ""}<button class="btn kucuk" type="button" data-kapat>Kapat</button></header>
${alan("ad", "Ad", d.ad)}${alan("acik", "Açıklama", d.acik, { cok: 5 })}${alan("saat", "Saat ve ücret", d.saat, { cok: 2 })}${alan("yer", "Yer", d.yer, { not: "yapı, mahalle" })}
<p class="ince">Konumu değiştirmek için haritadaki sarı işareti sürükle.</p>
<div class="kontrol-s"><span>Son kontrol: <b data-kontrol>${esc(DURAK.tarihYaz(ekAl(d.k).kontrol || M.ek.kontrol))}</b></span><button class="btn kucuk" type="button" data-kontrol-et>Bugün kontrol ettim</button></div>
<details class="ayrinti"${S.kolay ? " open" : ""} data-ayrinti="kolay"><summary>Kolaylıklar, kaynak ve uyarı</summary>
<div class="iki">${[["tuvalet", "Tuvalet"], ["abdest", "Abdest yeri"], ["rampa", "Rampa"], ["oturma", "Oturma yeri"]].map(([k, ad]) => `<label>${ad}<select data-alan="O.${k}">${[["", "Bilinmiyor"], ["var", "Var"], ["yok", "Yok"]].map(([v, t]) => `<option value="${v}"${((ekAl(d.k).olanak || {})[k] || "") === v ? " selected" : ""}>${t}</option>`).join("")}</select></label>`).join("")}</div>
${alan("O.not", "Kolaylık notu", (ekAl(d.k).olanak || {}).not || "", { not: "ör. rampa arka kapıda" })}
${alan("E.kaynak", "Bilginin kaynağı", kaynakSatir(d.k), { cok: 3, not: "her satır: ad | adres" })}${alan("E.tel", "Telefon", ekAl(d.k).tel || "")}
${alan("U.0", "Süreli uyarı", (ekAl(d.k).uyari || [])[0] || "", { cok: 2, not: "ör. Tadilat nedeniyle kapalı" })}<label>Uyarının son günü<input type="date" data-alan="U.1" value="${esc((ekAl(d.k).uyari || [])[1] || "")}"></label></details>
<details class="ayrinti"${S.ayrinti ? " open" : ""} data-ayrinti="ayrinti"><summary>Daha fazla ayar</summary><div class="iki">${alan("hon", "Kısaltma", d.hon, { not: "r.a., k.s. gibi" })}${alan("tur", "Tür", d.tur, { not: "Kabir, Türbe, Makam…" })}</div>
<label>Rota<select data-alan="r">${rotaSira().map(([r, i]) => `<option value="${i}"${i === d.r ? " selected" : ""}>${esc(r.no)} · ${esc(r.name)}</option>`).join("")}</select></label>
<div class="iki">${alan("lat", "Enlem", d.lat, { tip: "number" })}${alan("lng", "Boylam", d.lng, { tip: "number" })}</div>
<label class="tik"><input type="checkbox" data-alan="yak"${d.yak ? " checked" : ""}> Konum yaklaşık (tam yeri doğrulanmadı)</label>
<button class="btn kucuk tehlike" type="button" data-sil>Durağı sil</button></details>`;
  }
  const blok = (a) => a.join("\n\n"), bolBlok = (s) => s.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean), bolSatir = (s) => s.split("\n").map((x) => x.trim()).filter(Boolean);
  function rotaForm() {
    const r = M.rotalar[S.rota], m = M.metin[r.id];
    $("#form").innerHTML = `<header><h2>Rota ${esc(r.no)}</h2><button class="btn kucuk" type="button" data-kapat>Kapat</button></header>
${alan("R.name", "Rota adı", r.name)}${alan("R.kicker", "Üst başlık", r.kicker)}${alan("R.lede", "Kısa tanıtım", r.lede, { cok: 2 })}
<div class="iki">${alan("R.km", "Yürüyüş", r.km, { not: "ör. 5,3 km; sokaktan ölçülen toplam" })}${alan("R.sure", "Süre", r.sure, { not: "ör. ≈ 3 saat" })}</div>
<h3>Rota sayfası</h3>${alan("M.h1", "Sayfa başlığı", m.h1)}${alan("M.pills", "Üstteki kısa bilgiler", m.pills.join("\n"), { cok: 4, not: "her satır bir bilgi; durak sayısı ve yürüyüş mesafesi kendiliğinden güncellenir" })}
${alan("M.about", "Güzergâh hakkında", blok(m.about), { cok: 7, not: "paragraflar arasında boş satır bırak" })}
${alan("M.how.start", "Nasıl gidilir: başlangıç", m.how.start, { cok: 3 })}${alan("M.how.along", "Nasıl gidilir: rota boyunca", m.how.along, { cok: 3 })}${alan("M.how.back", "Nasıl gidilir: dönüş", m.how.back, { cok: 3 })}
${alan("M.tip", "İpuçları", blok(m.tip), { cok: 4, not: "her ipucu ayrı paragraf" })}
${alan("M.cocuk", "Çocuklar için sorular", (m.cocuk || []).map((x) => x.join(" | ")).join("\n"), { cok: 4, not: "her satır: Soru | Cevap; öğretmen sayfasına da yazılır" })}
<p class="ince">Kalın yazı için &lt;strong&gt;…&lt;/strong&gt; kullanabilirsin. Adres (${esc(r.slug)}) ve rota numarası buradan değişmez.</p>`;
  }
  function durakSec(k) { S.sec = k; S.ekle = false; ekleCiz(); ciz(); formAc("durak"); const d = secili(); if (d) map.panTo([d.lat, d.lng]); }
  const ekleCiz = () => { const i = $("#ipucu"); i.hidden = !S.ekle; i.textContent = S.ekle ? "Haritada yeni durağın yerine dokun. Vazgeçmek için düğmeye yeniden bas." : ""; $("#ekle").textContent = S.ekle ? "Vazgeç" : "+ Haritadan yeni durak"; $(".orta").classList.toggle("ekle", S.ekle); };
  /* ——— Yer havuzu: /veri/havuz.json (OpenStreetMap verisinden derlenmiş gezilecek yerler). Seçilen yer, seçili rotaya yeni durak olarak eklenir. ——— */
  const HV_TUR = { cami: "Cami", mescit: "Mescit", turbe: "Türbe", mezarlik: "Mezarlık", muze: "Müze", saray: "Saray", kilise: "Kilise", sinagog: "Sinagog", cemevi: "Cemevi", medrese: "Medrese", kutuphane: "Kütüphane", hamam: "Hamam", cesme: "Çeşme", sarnic: "Sarnıç", sukemeri: "Su kemeri", sur: "Sur ve kapı", kule: "Kule", carsi: "Çarşı", anit: "Anıt", park: "Park", seyir: "Seyir noktası", tarihi: "Tarihî yapı", gezi: "Gezi yeri" };
  const hvTur = (k) => HV_TUR[k] || "Tarihî yapı";
  const sade = (s) => kucuk(s).replace(/[çğıöşüâîû]/g, (c) => ({ ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" }[c]));
  const metre = (a, b, c, d) => { const x = (d - b) * Math.PI / 180 * Math.cos((a + c) / 2 * Math.PI / 180), y = (c - a) * Math.PI / 180; return Math.hypot(x, y) * 6371000; };
  // Rotada zaten var sayılır: aynı noktada (15 m), yakında (80 m) ve adında ortak bir özel kelime var, ya da aynı adla 400 m içinde.
  const HV_GENEL = new Set("cami camii camisi mescit mescidi turbe turbesi kabri sultan han hz hazreti hazretleri muze muzesi muzeleri kilise kilisesi cesme cesmesi hamam hamami saray sarayi kule kulesi kapi kapisi medrese medresesi kutuphane kutuphanesi valide pasa efendi aga baba dede bin abdullah ensari tarihi istanbul buyuk kucuk mehmed mehmet ahmed ahmet ali mustafa meydani parki".split(" "));
  const hvKelime = (s) => sade(s).split(/[^a-z0-9]+/).filter((w) => w.length > 3 && !HV_GENEL.has(w));
  const hvRotada = (p) => {
    const pk = p.k || (p.k = hvKelime(p[0]));
    return M.durak.find((d) => {
      const m = metre(p[3], p[4], +d.lat, +d.lng);
      return m < 15 || (m < 80 && hvKelime(d.ad).some((w) => pk.includes(w))) || (m < 400 && sade(d.ad) === sade(p[0]));
    });
  };
  async function havuzYukle() {
    if (S.hv) return S.hv;
    const r = await fetch("/veri/havuz.json", { cache: "no-cache" }); if (!r.ok) throw new Error("havuz " + r.status);
    const j = await r.json(); S.hv = { ...j, yerler: j.yerler.map((p, i) => Object.assign(p.slice(), { i, s: sade(`${p[0]} ${p[2]} ${hvTur(p[1])}`) })) }; return S.hv;
  }
  function hvSuz() {
    const F = S.hvF, q = sade(F.q.trim());
    return S.hv.yerler.filter((p) => (!F.ilce || p[2] === F.ilce) && (!F.tur || p[1] === F.tur) && (!q || p.s.includes(q)) && (!F.gizle || !hvRotada(p)));
  }
  async function havuzForm(sigsin = true) {
    const f = $("#form");
    f.innerHTML = `<header><h2>Yer havuzu</h2><button class="btn kucuk" type="button" data-kapat>Kapat</button></header><p class="ince" id="hv-yuk">Yerler yükleniyor…</p>`;
    try { await havuzYukle(); } catch (e) { const y = $("#hv-yuk"); if (y) y.textContent = "Yer havuzu açılamadı. Sayfayı yenileyip yeniden dene."; return; }
    if (S.form !== "havuz") return;
    const say = (k) => { const m = new Map(); for (const p of S.hv.yerler) m.set(p[k], (m.get(p[k]) || 0) + 1); return m; };
    const ilce = [...say(2)].sort((a, b) => (b[0] === "Fatih") - (a[0] === "Fatih") || a[0].localeCompare(b[0], "tr"));
    const tur = [...say(1)].sort((a, b) => hvTur(a[0]).localeCompare(hvTur(b[0]), "tr"));
    const r = M.rotalar[S.rota];
    f.innerHTML = `<header><h2>Yer havuzu</h2><button class="btn kucuk" type="button" data-kapat>Kapat</button></header>
${S.gor === "rehber" ? '<p class="ince">OpenStreetMap’ten derlenmiş 1.371 yer. Bir yeri <b>Rehbere al</b> ile mekân rehberine ekle; kategorisini ve notunu sonra düzenlersin.</p>' : `<p class="ince">Bir yer seç, haritada yerini gör, <b>Ekle</b> ile <b>${esc(r.no)} · ${esc(r.name)}</b> rotasına yeni durak olarak ekle. Açıklamayı sonra yazarsın. Rotayı soldan değiştirebilirsin.</p>`}
<label>Ara<input data-hvf="q" value="${esc(S.hvF.q)}" placeholder="ör. Süleymaniye, Eyüp, çeşme" autocomplete="off"></label>
<div class="iki"><label>İlçe<select data-hvf="ilce"><option value="">Tüm İstanbul (${S.hv.yerler.length})</option>${ilce.map(([k, n]) => `<option value="${esc(k)}"${k === S.hvF.ilce ? " selected" : ""}>${esc(k)} (${n})</option>`).join("")}</select></label>
<label>Tür<select data-hvf="tur"><option value="">Hepsi</option>${tur.map(([k, n]) => `<option value="${esc(k)}"${k === S.hvF.tur ? " selected" : ""}>${esc(hvTur(k))} (${n})</option>`).join("")}</select></label></div>
<label class="tik"><input type="checkbox" data-hvf="gizle"${S.hvF.gizle ? " checked" : ""}> Rotalarda zaten olanları gizle</label>
<p class="hv-say" id="hv-say"></p><ol class="hv-liste" id="hv-liste"></ol>
<p class="ince hv-kaynak">Konumlar: © OpenStreetMap katkıda bulunanlar (ODbL)${S.hv.tarih ? `, ${esc(S.hv.tarih)}` : ""}. Fatih'te adı olan her yer, diğer ilçelerde Vikipedi'de maddesi olan yerler var. Eklemeden önce yerini haritada kontrol et.</p>`;
    hvListe(sigsin);
  }
  function hvListe(sigsin) {
    const l = $("#hv-liste"); if (!l || !S.hv) return;
    const s = hvSuz(), g = s.slice(0, S.hvN);
    $("#hv-say").textContent = s.length ? `${s.length} yer` : "";
    l.innerHTML = g.map((p) => { const v = hvRotada(p); return `<li class="${p.i === S.hvSec ? "sec" : ""}" data-hvli="${p.i}"><button type="button" class="satir" data-hv="${p.i}"><span><b>${esc(p[0])}</b><small>${esc(hvTur(p[1]))} · ${esc(p[2])}${v ? ` · <em>${esc(M.rotalar[v.r].no)}. rotada var</em>` : ""}</small></span></button>${S.gor === "rehber" ? (hvRehberde(p) ? '<span class="rozet yesil">Rehberde</span>' : `<button class="btn kucuk koyu" type="button" data-hv-rehber="${p.i}">Rehbere al</button>`) : `<button class="btn kucuk${v ? "" : " koyu"}" type="button" data-hv-ekle="${p.i}">Ekle</button>`}</li>`; }).join("")
      + (s.length > g.length ? `<li class="daha"><button class="btn kucuk genis" type="button" data-hv-daha>${s.length - g.length} yer daha göster</button></li>` : "")
      || '<li class="bos">Bu süzgeçte yer yok.</li>';
    hvHarita(s, sigsin);
  }
  function hvHarita(s, sigsin) {
    hvTemizle(); if (!s.length) return;
    const rend = L.canvas({ padding: 0.3 });
    hvKatman = L.layerGroup(s.map((p) => {
      const sec = p.i === S.hvSec;
      return L.circleMarker([p[3], p[4]], { renderer: rend, radius: sec ? 9 : 5, weight: sec ? 3 : 1.5, color: "#fff", fillColor: sec ? "#F2B62B" : "#C2410C", fillOpacity: .95 })
        .bindTooltip(esc(p[0]), { direction: "top", offset: [0, -6] }).on("click", () => hvSec(p.i, false));
    })).addTo(map);
    if (sigsin && s.length) map.fitBounds(L.latLngBounds(s.map((p) => [p[3], p[4]])).pad(0.08), { maxZoom: 16 });
  }
  function hvTemizle() { if (hvKatman) { hvKatman.remove(); hvKatman = null; } }
  function hvSec(i, git) {
    S.hvSec = i; const p = S.hv.yerler[i];
    if (!hvSuz().slice(0, S.hvN).some((x) => x.i === i)) { S.hvN = Math.max(S.hvN, hvSuz().findIndex((x) => x.i === i) + 1); }
    hvListe(false);
    const li = $(`[data-hvli="${i}"]`); if (li && !git) li.scrollIntoView({ block: "nearest" });
    if (git) map.setView([p[3], p[4]], Math.max(map.getZoom(), 17));
  }
  function hvEkle(i) {
    const p = S.hv.yerler[i], r = M.rotalar[S.rota]; let k; do { k = r.id + "-y" + Math.random().toString(36).slice(2, 7); } while (M.durak.some((d) => d.k === k));
    M.durak.push({ k, r: S.rota, ad: p[0], hon: "", tur: hvTur(p[1]), yer: p[2], acik: "", saat: "", yak: false, lat: +(+p[3]).toFixed(5), lng: +(+p[4]).toFixed(5) });
    durakSec(k); bildir(`${p[0]}, ${r.no}. rotaya eklendi. Açıklamasını yazıp yayınla.`);
  }
  function durakEkle(lat, lng) {
    const r = M.rotalar[S.rota]; let k; do { k = r.id + "-y" + Math.random().toString(36).slice(2, 7); } while (M.durak.some((d) => d.k === k));
    M.durak.push({ k, r: S.rota, ad: "Yeni durak", hon: "", tur: "", yer: "", acik: "", saat: "", yak: false, lat: +lat.toFixed(5), lng: +lng.toFixed(5) });
    durakSec(k); const a = $('[data-alan="ad"]', $("#form")); if (a) { a.focus(); a.select(); }
    bildir("Yeni durak eklendi. Bilgilerini doldur.");
  }
  function tasi(k, yon) {
    const d = rotaDuraklari(S.rota), i = d.findIndex((x) => x.k === k), j = i + yon; if (i < 0 || j < 0 || j >= d.length) return;
    const a = M.durak.indexOf(d[i]), b = M.durak.indexOf(d[j]); [M.durak[a], M.durak[b]] = [M.durak[b], M.durak[a]]; ciz();
  }
  function olaylar() {
    $("#rotalar").addEventListener("click", (e) => { const b = e.target.closest("[data-rota]"); if (!b) return; S.rota = +b.dataset.rota; S.sec = null; if (S.form === "havuz") { ciz(); havuzForm(false); return; } if (S.form === "rota") rotaForm(); else formAc(null); ciz(); sigdir(); });
    $("#liste").addEventListener("click", (e) => { const t = e.target.closest("button"); if (!t) return; if (t.dataset.sec) durakSec(t.dataset.sec); else if (t.dataset.yukari) tasi(t.dataset.yukari, -1); else if (t.dataset.asagi) tasi(t.dataset.asagi, 1); });
    $("#ekle").addEventListener("click", () => { S.ekle = !S.ekle; ekleCiz(); });
    $("#rbilgi").addEventListener("click", () => { S.sec = null; ciz(); formAc("rota"); });
    $("#havuz-ac").addEventListener("click", () => { S.sec = null; S.ekle = false; ekleCiz(); ciz(); formAc("havuz"); });
    $("#katman").addEventListener("click", () => { S.uydu = !S.uydu; katmanAyarla(); });
    $("#cikis").addEventListener("click", () => { if (degisti() && !$("#cikis").dataset.emin) { $("#cikis").dataset.emin = "1"; $("#cikis").textContent = "Kaydedilmedi. Yine de çık"; return; } JETON = null; girisCiz(); });
    $("#geri-al").addEventListener("click", (e) => { const b = e.currentTarget; if (!b.dataset.emin) { b.dataset.emin = "1"; b.textContent = "Emin misin? Hepsi geri alınır"; return; } delete b.dataset.emin; b.textContent = "Değişiklikleri geri al"; const v = JSON.parse(ILK); M.rotalar = v.rotalar; M.durak = v.durak; M.metin = v.metin; M.rehber = v.rehber; M.ek = v.ek; S.sec = null; S.rsec = null; S.psec = null; S.hsec = null; S.trota = null; S.rsecim.clear(); formAc(null); ciz(); if (S.gor !== "rota" && S.gor !== "rehber" && S.gor !== "turkiye") sayfaCiz(); sigdir(); });
    $("#yayin").addEventListener("click", () => (JETON || denetle().length ? yayinSor() : anahtarBagla(yayinSor)));
    $("#anahtar").addEventListener("click", () => anahtarBagla());
    const f = $("#form");
    f.addEventListener("input", (e) => {
      const hf = e.target.dataset.hvf; if (hf) { S.hvF[hf] = e.target.type === "checkbox" ? e.target.checked : e.target.value; S.hvN = 150; S.hvSec = -1; hvListe(); return; }
      if (S.form === "mekan") { mekanGirdi(e); return; }
      if (S.form === "trota") { trotaGirdi(e); return; }
      const a = e.target.dataset.alan; if (!a) return; const v = e.target.type === "checkbox" ? e.target.checked : e.target.value;
      if (S.form === "durak") {
        const d = secili(); if (!d) return;
        if (a === "r") { d.r = +v; S.rota = d.r; M.durak.splice(M.durak.indexOf(d), 1); M.durak.push(d); ciz(); sigdir(); return; }
        if (a === "lat" || a === "lng") { const n = parseFloat(String(v).replace(",", ".")); if (!isFinite(n)) return; d[a] = +n.toFixed(5); isaretCiz(); durumCiz(); return; }
        if (a[1] === ".") { // durak-ek.json alanları: O.* kolaylık, E.* kaynak ve telefon, U.* süreli uyarı
          const e = ekAl(d.k), k = a.slice(2);
          if (a[0] === "O") { const o = { ...(e.olanak || {}) }; if (v.trim()) o[k] = v.trim(); else delete o[k]; ekKoy(d.k, "olanak", o); }
          else if (a[0] === "U") { const u = [...(e.uyari || ["", ""])]; u[+k] = v.trim(); ekKoy(d.k, "uyari", u[0] ? u : ""); if (!u[0]) $('[data-alan="U.1"]', f).value = ""; }
          else if (k === "kaynak") { const l = kaynakCoz(v); ekKoy(d.k, "kaynak", l.length ? l : ""); } else ekKoy(d.k, k, v.trim());
          durumCiz(); return;
        }
        d[a] = v; if (a === "saat") { kontrolEt(d.k); $("[data-kontrol]", f).textContent = DURAK.tarihYaz(bugunIso()); }
        if (a === "ad" || a === "hon" || a === "yer") listeCiz(); durumCiz();
      } else if (S.form === "rota") {
        const r = M.rotalar[S.rota], m = M.metin[r.id];
        if (a.startsWith("R.")) { r[a.slice(2)] = v; if (a === "R.name") listeCiz(); }
        else if (a === "M.h1") m.h1 = v; else if (a === "M.pills") m.pills = bolSatir(v); else if (a === "M.about") m.about = bolBlok(v); else if (a === "M.tip") m.tip = bolBlok(v);
        else if (a === "M.cocuk") { const l = bolSatir(v).map((s) => { const i = s.indexOf("|"); return i < 0 ? [s, ""] : [s.slice(0, i).trim(), s.slice(i + 1).trim()]; }); if (l.length) m.cocuk = l; else delete m.cocuk; }
        else if (a.startsWith("M.how.")) m.how[a.slice(6)] = v.trim();
        durumCiz();
      }
    });
    f.addEventListener("click", (e) => {
      const ay = e.target.closest(".ayrinti > summary"); if (ay) { S[ay.parentElement.dataset.ayrinti || "ayrinti"] = !ay.parentElement.open; return; }
      if (e.target.closest("[data-kontrol-et]")) { const d = secili(); if (d) { kontrolEt(d.k); $("[data-kontrol]", f).textContent = DURAK.tarihYaz(bugunIso()); durumCiz(); bildir("Bugünün tarihi yazıldı. Yayınlayınca sitede görünür."); } return; }
      if (e.target.closest("[data-kapat]")) { S.sec = null; S.rsec = null; S.trota = null; formAc(null); ciz(); return; }
      if (e.target.closest("[data-hv-don]")) { S.sec = null; ciz(); formAc("havuz"); return; }
      const he = e.target.closest("[data-hv-ekle]"); if (he) { hvEkle(+he.dataset.hvEkle); return; }
      const hs = e.target.closest("[data-hv]"); if (hs) { hvSec(+hs.dataset.hv, true); return; }
      if (e.target.closest("[data-hv-daha]")) { S.hvN += 150; hvListe(); return; }
      const hr = e.target.closest("[data-hv-rehber]"); if (hr) { hvRehbereAl(+hr.dataset.hvRehber); return; }
      if (S.form === "mekan" && mekanTik(e)) return;
      if (S.form === "trota") { trotaTik(e); return; }
      const s = e.target.closest("[data-sil]"); if (!s) return;
      if (!s.dataset.emin) { s.dataset.emin = "1"; s.textContent = "Emin misin? Silmek için yeniden dokun"; return; }
      if (S.form === "mekan") { mekanSil(); return; }
      const d = secili(); if (d) { M.durak.splice(M.durak.indexOf(d), 1); S.sec = null; formAc(null); ciz(); bildir("Durak silindi. Yayınlayana kadar sitede durur."); }
    });
    addEventListener("beforeunload", (e) => { if (JETON && degisti()) { e.preventDefault(); e.returnValue = ""; } });
  }
  /* ——— Mekân rehberi, kategoriler, padişahlar, hikâyeler ——— */
  const SEKME = [["bas", "Başlangıç"], ["rota", "Rotalar ve harita"], ["turkiye", "Türkiye"], ["rehber", "Mekân rehberi"], ["kategori", "Kategoriler"], ["padisah", "Padişahlar"], ["hikaye", "Tarihî hikâyeler"]];
  const HIKAYE_TUR = { tarih: "Tarihî olay", rivayet: "Rivayet", efsane: "Efsane" };
  const TEKIL = { cami: "Cami", sahabe: "Kabir", turbe: "Türbe", saray: "Saray", muze: "Müze", konak: "Konak", kutuphane: "Kütüphane", medrese: "Medrese", tekke: "Dergâh", kilise: "İbadethane", sur: "Sur ve kule", su: "Su yapısı", hamam: "Hamam", carsi: "Çarşı", yapi: "Tarihî yapı", mezarlik: "Mezarlık", meydan: "Meydan", dogal: "Seyir yeri", semt: "Semt" };
  const HV_KAT = { cami: "cami", mescit: "cami", turbe: "turbe", mezarlik: "mezarlik", muze: "muze", saray: "saray", kilise: "kilise", sinagog: "kilise", cemevi: "tekke", medrese: "medrese", kutuphane: "kutuphane", hamam: "hamam", cesme: "su", sarnic: "su", sukemeri: "su", sur: "sur", kule: "sur", carsi: "carsi", anit: "meydan", park: "dogal", seyir: "dogal", tarihi: "yapi", gezi: "yapi" };
  const R = () => M.rehber;
  const katBul = (id) => R().kategoriler.find((k) => k.id === id);
  const renk = (m) => { const k = m && katBul(m.kat[0]); return k ? k.renk : "#8792A6"; };
  const mekanBul = (id) => R().mekanlar.find((m) => m.id === id) || null;
  const padisahBul = (id) => R().padisahlar.find((p) => p.id === id) || null;
  const yeniKimlik = (on, liste) => { let k; do { k = on + Math.random().toString(36).slice(2, 8); } while (liste.some((x) => x.id === k)); return k; };
  const mekanDurak = (m) => (m.dk && M.durak.find((d) => d.k === m.dk)) || hvRotada([m.ad, "", "", +m.lat, +m.lng]) || null;
  const hvRehberde = (p) => R().mekanlar.some((m) => { const d = metre(p[3], p[4], +m.lat, +m.lng); return d < 25 || (d < 400 && sade(m.ad) === sade(p[0])) || (m.osm && m.osm === p[5]); });
  const katSay = () => { const s = new Map(); for (const m of R().mekanlar) { if (!m.kat.length) s.set("_yok", (s.get("_yok") || 0) + 1); for (const k of m.kat) s.set(k, (s.get(k) || 0) + 1); } return s; };

  function sekmeCiz() {
    const n = { rehber: R().mekanlar.length, kategori: R().kategoriler.length, padisah: R().padisahlar.length, hikaye: R().hikayeler.length, rota: M.durak.length, turkiye: R().iller.filter((i) => i.durum !== "sonra").length };
    $("#sekmeler").innerHTML = SEKME.map(([k, ad]) => `<button type="button" data-gor="${k}" aria-current="${S.gor === k ? "page" : "false"}">${esc(ad)}${n[k] == null ? "" : `<small>${n[k]}</small>`}</button>`).join("");
  }
  function gorunum(g) {
    if (S.gor === g) return; S.gor = g; S.ekle = false; S.rekle = false; ekleCiz(); hvTemizle();
    const harita = g === "rota" || g === "rehber" || g === "turkiye";
    $(".govde").hidden = !harita; $("#sayfa").hidden = harita;
    $("#yan-rota").hidden = g !== "rota"; $("#yan-rehber").hidden = g !== "rehber"; $("#yan-turkiye").hidden = g !== "turkiye";
    S.sec = null; S.rsec = null; formAc(null);
    if (harita) { if (g === "rehber") rehberYanKur(); ciz(); setTimeout(() => { map.invalidateSize(); g === "rehber" ? rehberSigdir() : g === "turkiye" ? trSigdir() : sigdir(); }, 30); if (g === "turkiye" && !TR) trYukle().then(() => { if (S.gor === "turkiye") { isaretCiz(); trSigdir(); } }).catch(() => bildir("İl sınırları yüklenemedi. Sayfayı yenileyip tekrar dene.")); }
    else { sayfaCiz(); durumCiz(); sekmeCiz(); }
    scrollTo(0, 0);
  }

  /* Mekân rehberi: sol sütun */
  function rehberSuz() {
    const F = S.rf, q = sade(F.q.trim());
    return R().mekanlar.filter((m) => {
      if (F.kat === "_yok" ? m.kat.length : F.kat && !m.kat.includes(F.kat)) return false;
      if (F.il && m.il !== F.il) return false;
      if (F.ilce && m.ilce !== F.ilce) return false;
      if (q && !sade(`${m.ad} ${m.semt} ${m.ilce} ${m.il} ${m.not} ${m.yapan} ${m.donem}`).includes(q)) return false;
      if (F.durum === "kontrol" && !m.kontrol) return false;
      if (F.durum === "notsuz" && m.not.trim()) return false;
      if (F.durum === "yak" && !m.yak) return false;
      if (F.durum === "rotada" && !mekanDurak(m)) return false;
      if (F.durum === "rotasiz" && mekanDurak(m)) return false;
      return true;
    });
  }
  function rehberYanKur() {
    const ilce = [...new Set(R().mekanlar.filter((m) => !S.rf.il || m.il === S.rf.il).map((m) => m.ilce).filter(Boolean))].sort((a, b) => a.localeCompare(b, "tr"));
    const ilSay2 = ilSay(), ilListe = R().iller.filter((i) => ilSay2.get(i.ad)).sort((a, b) => a.ad.localeCompare(b.ad, "tr"));
    $("#yan-rehber").innerHTML = `<div class="yan-baslik"><h2>Mekân rehberi</h2><p class="ince">Gezilecek yerler, il ve kategorilere ayrılmış. Bir mekâna dokun, notunu düzenle; İstanbul’daki mekânları sitedeki rotalara durak olarak ekleyebilirsin.</p></div>
<div class="r-suz"><label>Ara<input data-rf="q" value="${esc(S.rf.q)}" placeholder="ad, semt ya da notta geçen bir kelime" autocomplete="off"></label>
<label>İl<select data-rf="il"><option value="">Tüm iller (${R().mekanlar.length})</option>${ilListe.map((i) => `<option value="${esc(i.ad)}"${i.ad === S.rf.il ? " selected" : ""}>${esc(i.ad)} (${ilSay2.get(i.ad)})</option>`).join("")}</select></label>
<div class="iki"><label>İlçe<select data-rf="ilce"><option value="">${S.rf.il ? "Tüm " + esc(S.rf.il) : "Tüm ilçeler"}</option>${ilce.map((k) => `<option value="${esc(k)}"${k === S.rf.ilce ? " selected" : ""}>${esc(k)}</option>`).join("")}</select></label>
<label>Durum<select data-rf="durum">${[["", "Hepsi"], ["kontrol", "Doğrulanacak notlar"], ["notsuz", "Notu olmayanlar"], ["yak", "Konumu yaklaşık"], ["rotada", "Rotalarda olanlar"], ["rotasiz", "Rotalarda olmayanlar"]].map(([k, a]) => `<option value="${k}"${k === S.rf.durum ? " selected" : ""}>${a}</option>`).join("")}</select></label></div></div>
<div class="katlar" id="katlar" role="tablist" aria-label="Kategori"></div>
<div class="arac"><button class="btn kucuk koyu" type="button" id="r-ekle">+ Haritadan yeni mekân</button><button class="btn kucuk" type="button" id="r-havuz">Yer havuzundan al</button><button class="btn kucuk" type="button" data-git="kategori">Kategorileri düzenle</button></div>
<div class="toplu" id="toplu" hidden></div><p class="hv-say" id="r-say"></p><ol class="liste rliste" id="rliste"></ol>`;
  }
  function rehberYanCiz() {
    if (!$("#rliste")) rehberYanKur();
    const say = katSay(), T = R().mekanlar.length;
    $("#katlar").innerHTML = `<button type="button" data-rkat="" aria-selected="${!S.rf.kat}"><span class="nokta" style="background:#12223F"></span><span>Tümü</span><small>${T}</small></button>`
      + R().kategoriler.map((k) => `<button type="button" data-rkat="${esc(k.id)}" aria-selected="${S.rf.kat === k.id}"><span class="nokta" style="background:${k.renk}"></span><span>${esc(k.ad)}</span><small>${say.get(k.id) || 0}</small></button>`).join("")
      + (say.get("_yok") ? `<button type="button" data-rkat="_yok" aria-selected="${S.rf.kat === "_yok"}"><span class="nokta" style="background:#C9CED8"></span><span>Kategorisiz</span><small>${say.get("_yok")}</small></button>` : "");
    const l = rehberSuz(), g = l.slice(0, S.rN);
    $("#r-say").textContent = `${l.length} mekân${S.rf.kat || S.rf.q || S.rf.ilce || S.rf.durum || S.rf.il ? " (süzgeçli)" : ""}`;
    $("#rliste").innerHTML = g.map((m) => {
      const d = mekanDurak(m), k = m.kat.map((x) => katBul(x)).filter(Boolean).map((x) => x.ad.split(/[ ,]/)[0]).join(", ");
      return `<li class="${m.id === S.rsec ? "sec" : ""}"><label class="secim" title="Toplu işlem için seç"><input type="checkbox" data-rsecim="${esc(m.id)}"${S.rsecim.has(m.id) ? " checked" : ""}></label><button type="button" class="satir" data-rsec="${esc(m.id)}"><i class="renkli" style="background:${renk(m)}"></i><span><b>${esc(m.ad)}</b><small>${esc([k, m.ilce, S.rf.il ? "" : m.il].filter(Boolean).join(" · "))}${d ? ` · <em>${esc(M.rotalar[d.r].no)}. rotada</em>` : ""}${m.kontrol ? ' · <u>doğrulanacak</u>' : ""}${m.not.trim() ? "" : ' · <u>not yok</u>'}</small></span></button></li>`;
    }).join("") + (l.length > g.length ? `<li class="daha"><button class="btn kucuk genis" type="button" data-rdaha>${l.length - g.length} mekân daha göster</button></li>` : "") || '<li class="bos">Bu süzgeçte mekân yok.</li>';
    topluCiz();
  }
  function topluCiz() {
    const t = $("#toplu"); if (!t) return; const n = [...S.rsecim].filter(mekanBul).length; t.hidden = !n; if (!n) return;
    t.innerHTML = `<b>${n} mekân seçildi</b><div class="iki"><select id="t-rota" aria-label="Rota">${rotaSira().map(([r, i]) => `<option value="${i}"${i === S.rota ? " selected" : ""}>${esc(r.no)} · ${esc(r.name)}</option>`).join("")}</select><button class="btn kucuk koyu" type="button" data-toplu="rota">Rotaya ekle</button></div>
<div class="iki"><select id="t-kat" aria-label="Kategori">${R().kategoriler.map((k) => `<option value="${esc(k.id)}">${esc(k.ad)}</option>`).join("")}</select><span class="ikili"><button class="btn kucuk" type="button" data-toplu="katekle">Kategori ekle</button><button class="btn kucuk" type="button" data-toplu="katcikar">Çıkar</button></span></div>
<button class="btn kucuk" type="button" data-toplu="temizle">Seçimi bırak</button>`;
  }
  let rKatman = null, rTasi = null;
  function rehberIsaret() {
    if (rKatman) rKatman.remove(); if (rTasi) { rTasi.remove(); rTasi = null; }
    const l = rehberSuz(), rend = L.canvas({ padding: 0.3 });
    rKatman = L.layerGroup(l.filter((m) => m.id !== S.rsec).map((m) => L.circleMarker([+m.lat, +m.lng], { renderer: rend, radius: 6, weight: 1.5, color: "#fff", fillColor: renk(m), fillOpacity: .95 })
      .bindTooltip(esc(m.ad), { direction: "top", offset: [0, -6] }).on("click", () => { if (!S.rekle) mekanSec(m.id, false); }))).addTo(map);
    const m = mekanBul(S.rsec);
    if (m) {
      rTasi = L.marker([+m.lat, +m.lng], { draggable: true, keyboard: false, zIndexOffset: 1000, title: m.ad, icon: L.divIcon({ className: "", iconSize: [30, 30], iconAnchor: [15, 15], html: '<span class="ymk sec">●</span>' }) }).addTo(map);
      rTasi.on("dragend", () => { const p = rTasi.getLatLng(); m.lat = +p.lat.toFixed(5); m.lng = +p.lng.toFixed(5); const f = $("#form"); if (S.form === "mekan") { $('[data-m="lat"]', f).value = m.lat; $('[data-m="lng"]', f).value = m.lng; } durumCiz(); });
    }
  }
  const rehberSigdir = () => { const l = rehberSuz(); if (l.length) map.fitBounds(L.latLngBounds(l.map((m) => [+m.lat, +m.lng])).pad(0.08), { maxZoom: 16 }); };
  function mekanSec(id, git) {
    S.rsec = id; S.rekle = false; rEkleCiz(); rehberYanCiz(); isaretCiz(); formAc("mekan");
    const m = mekanBul(id); if (m && git) map.setView([+m.lat, +m.lng], Math.max(map.getZoom(), 16));
    const li = $(`[data-rsec="${CSS.escape(id)}"]`); if (li && !git) li.scrollIntoView({ block: "nearest" });
  }
  const rEkleCiz = () => { const i = $("#ipucu"), b = $("#r-ekle"); if (S.gor !== "rehber") return; i.hidden = !S.rekle; i.textContent = S.rekle ? "Haritada yeni mekânın yerine dokun. Vazgeçmek için düğmeye yeniden bas." : ""; if (b) b.textContent = S.rekle ? "Vazgeç" : "+ Haritadan yeni mekân"; $(".orta").classList.toggle("ekle", S.rekle); };
  function mekanYeni(lat, lng) {
    const id = yeniKimlik("m-", R().mekanlar), kat = S.rf.kat && S.rf.kat !== "_yok" ? [S.rf.kat] : [];
    R().mekanlar.unshift({ id, ad: "Yeni mekân", kat, il: konumIli(lat, lng) || S.rf.il || "", ilce: "", semt: "", donem: "", yapan: "", not: "", saat: "", kaynak: "", kontrol: false, lat: +lat.toFixed(5), lng: +lng.toFixed(5), yak: false, dk: "", hon: "" });
    S.rf.q = ""; const q = $('[data-rf="q"]'); if (q) q.value = "";
    mekanSec(id, false); const a = $('[data-m="ad"]'); if (a) { a.focus(); a.select(); } bildir("Yeni mekân eklendi. Adını, kategorisini ve notunu yaz.");
  }
  function hvRehbereAl(i) {
    const p = S.hv.yerler[i]; if (hvRehberde(p)) return;
    const id = yeniKimlik("m-", R().mekanlar), k = HV_KAT[p[1]];
    R().mekanlar.unshift({ id, ad: p[0], kat: k && katBul(k) ? [k] : [], il: "İstanbul", ilce: p[2], semt: "", donem: "", yapan: "", not: "", saat: "", kaynak: "Konum: OpenStreetMap", kontrol: true, lat: +(+p[3]).toFixed(5), lng: +(+p[4]).toFixed(5), yak: false, dk: "", hon: "", osm: p[5] });
    bildir(`${p[0]} rehbere eklendi. Notunu yazmayı unutma.`); hvListe(false); rehberYanCiz(); durumCiz(); sekmeCiz();
  }
  function rotayaEkle(m, ri) {
    const r = M.rotalar[ri]; let k; do { k = r.id + "-y" + Math.random().toString(36).slice(2, 7); } while (M.durak.some((d) => d.k === k));
    const kat = katBul(m.kat[0]);
    M.durak.push({ k, r: ri, ad: String(m.ad).trim(), hon: m.hon || "", tur: TEKIL[m.kat[0]] || (kat ? kat.ad : ""), yer: [m.semt, m.ilce].filter(Boolean).join(" · "), acik: m.not.trim(), saat: m.saat.trim(), yak: !!m.yak, lat: +(+m.lat).toFixed(5), lng: +(+m.lng).toFixed(5) });
    m.dk = k; return k;
  }

  /* Mekân formu */
  const mAlan = (ad, etiket, deger, o = {}) => `<label class="${o.sinif || ""}">${etiket}${o.not ? ` <small>${o.not}</small>` : ""}${o.cok ? `<textarea data-m="${ad}" rows="${o.cok}">${esc(deger)}</textarea>` : `<input data-m="${ad}" value="${esc(deger)}"${o.tip ? ` type="number" step="0.00001" inputmode="decimal"` : ""}${o.ph ? ` placeholder="${esc(o.ph)}"` : ""}>`}</label>`;
  function mekanForm() {
    const m = mekanBul(S.rsec); if (!m) return formAc(null);
    const d = mekanDurak(m), pd = R().padisahlar.filter((p) => p.mekanlar.includes(m.id)), hk = R().hikayeler.filter((h) => h.mekanlar.includes(m.id));
    $("#form").innerHTML = `<header><h2>Mekân</h2><span class="bosluk"></span>${S.hv ? '<button class="btn kucuk" type="button" data-m-havuz>Yer havuzu</button>' : ""}<button class="btn kucuk" type="button" data-kapat>Kapat</button></header>
${mAlan("ad", "Ad", m.ad)}
<fieldset class="kat-sec"><legend>Kategoriler <small>bir mekân birden çok kategoride olabilir</small></legend>${R().kategoriler.map((k) => `<label class="cip"><input type="checkbox" data-mkat="${esc(k.id)}"${m.kat.includes(k.id) ? " checked" : ""}><span class="nokta" style="background:${k.renk}"></span>${esc(k.ad)}</label>`).join("")}</fieldset>
<label>İl<select data-m="il"><option value="">İl seç</option>${R().iller.map((i) => `<option value="${esc(i.ad)}"${i.ad === m.il ? " selected" : ""}>${esc(i.ad)}</option>`).join("")}</select></label>
<div class="iki">${mAlan("ilce", "İlçe", m.ilce)}${mAlan("semt", "Semt / yer", m.semt)}</div>
<div class="iki">${mAlan("donem", "Dönem", m.donem, { ph: "ör. 1550–1557" })}${mAlan("yapan", "Yaptıran / mimar", m.yapan)}</div>
${mAlan("not", "Not", m.not, { cok: 7, not: "ziyaretçiye anlatılacak kısa bilgi" })}
${mAlan("saat", "Ziyaret saatleri ve ücret", m.saat, { cok: 2 })}
${mAlan("kaynak", "Kaynak", m.kaynak, { not: "bilginin nereden geldiği" })}
<label class="tik"><input type="checkbox" data-m="kontrol"${m.kontrol ? " checked" : ""}> Bu not doğrulanmalı (emin olunmayan bilgi var)</label>
<div class="iki">${mAlan("lat", "Enlem", m.lat, { tip: 1 })}${mAlan("lng", "Boylam", m.lng, { tip: 1 })}</div>
<label class="tik"><input type="checkbox" data-m="yak"${m.yak ? " checked" : ""}> Konum yaklaşık (haritada sürükleyip düzelt)</label>
${m.il && m.il !== "İstanbul" ? `<div class="kutucuk"><h3>${esc(m.il)} rotaları</h3>${trRotalari(m).length ? `<p class="ince">Bu mekân şu tarihî rotalarda: ${trRotalari(m).map((r) => `<b>${esc(r.ad)}</b>`).join(", ")}.</p>` : '<p class="ince">Henüz ilin hiçbir tarihî rotasında değil.</p>'}<p class="ince">Sitedeki rotalar şimdilik yalnızca İstanbul için. Bu mekânı ilin tarihî rotalarına “Türkiye” bölümünden ekleyebilirsin.</p><button class="btn kucuk" type="button" data-m-il>${esc(m.il)} sayfasını aç</button></div>` : `<div class="kutucuk"><h3>Haritaya ekle</h3>${d ? `<p class="ince"><b>${esc(M.rotalar[d.r].no)} · ${esc(M.rotalar[d.r].name)}</b> rotasında durak olarak var: ${esc(d.ad)}.</p><button class="btn kucuk" type="button" data-m-durak="${esc(d.k)}">Durağı aç</button>`
      : `<p class="ince">Bu mekânı bir rotaya durak olarak ekle. Ad, konum ve not durağa kopyalanır; yayınlayınca sitede görünür.</p><div class="iki"><select data-m-rota aria-label="Rota">${rotaSira().map(([r, i]) => `<option value="${i}"${i === S.rota ? " selected" : ""}>${esc(r.no)} · ${esc(r.name)}</option>`).join("")}</select><button class="btn kucuk koyu" type="button" data-m-ekle>Rotaya ekle</button></div>`}</div>`}
${pd.length || hk.length ? `<div class="kutucuk"><h3>Bağlantılar</h3>${pd.map((p) => `<button class="cip-btn" type="button" data-git-p="${esc(p.id)}">${esc(p.ad)}</button>`).join("")}${hk.map((h) => `<button class="cip-btn" type="button" data-git-h="${esc(h.id)}">${esc(h.baslik)}</button>`).join("")}</div>` : ""}
<div class="form-alt"><button class="btn kucuk tehlike" type="button" data-sil>Mekânı rehberden sil</button></div>`;
  }
  function mekanGirdi(e) {
    const m = mekanBul(S.rsec); if (!m) return;
    const kk = e.target.dataset.mkat; if (kk) { m.kat = e.target.checked ? [...m.kat, kk].filter((x, i, a) => a.indexOf(x) === i) : m.kat.filter((x) => x !== kk); m.kat.sort((a, b) => R().kategoriler.findIndex((k) => k.id === a) - R().kategoriler.findIndex((k) => k.id === b)); rehberYanCiz(); isaretCiz(); durumCiz(); return; }
    const a = e.target.dataset.m; if (!a) return; const v = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    if (a === "lat" || a === "lng") { const n = parseFloat(String(v).replace(",", ".")); if (!isFinite(n)) return; m[a] = +n.toFixed(5); isaretCiz(); durumCiz(); return; }
    m[a] = v; if (a === "il") { rehberYanKur(); mekanForm(); } if (a === "ad" || a === "ilce" || a === "il") rehberYanCiz(); durumCiz();
  }
  function mekanTik(e) {
    const m = mekanBul(S.rsec); if (!m) return false;
    if (e.target.closest("[data-m-ekle]")) { const ri = +$("[data-m-rota]").value; rotayaEkle(m, ri); S.rota = ri; bildir(`${m.ad}, ${M.rotalar[ri].no}. rotaya eklendi. Sırasını “Rotalar ve harita” bölümünden değiştirebilirsin.`); mekanForm(); rehberYanCiz(); durumCiz(); sekmeCiz(); return true; }
    const dk = e.target.closest("[data-m-durak]"); if (dk) { const d = M.durak.find((x) => x.k === dk.dataset.mDurak); if (d) { gorunum("rota"); S.rota = d.r; durakSec(d.k); } return true; }
    if (e.target.closest("[data-m-il]")) { const il = ilBul(m.il); if (il) { gorunum("turkiye"); ilSec(il.id); } return true; }
    if (e.target.closest("[data-m-havuz]")) { S.rsec = null; formAc("havuz"); rehberYanCiz(); isaretCiz(); return true; }
    const gp = e.target.closest("[data-git-p]"); if (gp) { gorunum("padisah"); S.psec = gp.dataset.gitP; sayfaCiz(); return true; }
    const gh2 = e.target.closest("[data-git-h]"); if (gh2) { gorunum("hikaye"); S.hsec = gh2.dataset.gitH; sayfaCiz(); return true; }
    return false;
  }
  function mekanSil() {
    const m = mekanBul(S.rsec); if (!m) return;
    R().mekanlar.splice(R().mekanlar.indexOf(m), 1); S.rsecim.delete(m.id);
    for (const x of [...R().padisahlar, ...R().hikayeler, ...R().iller.flatMap((i) => i.rotalar)]) x.mekanlar = x.mekanlar.filter((i) => i !== m.id);
    S.rsec = null; formAc(null); ciz(); bildir("Mekân rehberden silindi. Rotalardaki duraklar olduğu gibi kalır.");
  }

  /* ——— Türkiye: 81 il, pilot iller, il notları ve ilin tarihî rotaları ——— */
  const ilBul = (ad) => R().iller.find((i) => i.ad === ad) || null;
  const ilIdBul = (id) => R().iller.find((i) => i.id === id) || null;
  const ilSay = () => { const s = new Map(); for (const m of R().mekanlar) s.set(m.il, (s.get(m.il) || 0) + 1); return s; };
  const trRotalari = (m) => { const il = ilBul(m.il); return il ? il.rotalar.filter((r) => r.mekanlar.includes(m.id)) : []; };
  let TR = null, trKatman = null;
  const trPoligon = new Map();
  /* Haritadaki ille listedeki satırı birbirine bağlar: biri vurgulanınca öteki de. */
  const trListeVurgu = (id, acik) => { const b = id && $(`#yan-turkiye [data-til="${CSS.escape(id)}"]`); if (b) b.closest("li").classList.toggle("vurgu", acik); };
  async function trYukle() {
    if (TR) return TR;
    const r = await fetch("/veri/turkiye.json", { cache: "no-cache" }); if (!r.ok) throw new Error("turkiye " + r.status);
    TR = await r.json(); return TR;
  }
  trYukle().catch(() => {});
  /* Bir noktanın hangi ilde olduğunu il sınırlarından bulur (sınırlar sadeleştirildiği için kıyıda ve sınırda yanılabilir). */
  const icinde = (lat, lng, h) => { let ic = false; for (let i = 0, j = h.length - 1; i < h.length; j = i++) { const [xi, yi] = h[i], [xj, yj] = h[j]; if ((yi > lat) !== (yj > lat) && lng < (xj - xi) * (lat - yi) / (yj - yi) + xi) ic = !ic; } return ic; };
  const konumIli = (lat, lng) => { if (!TR) return ""; const t = TR.iller.find((i) => i.s.some((h) => icinde(lat, lng, h))); return t ? t.ad : ""; };
  const trSinir = (ad) => { const t = TR && TR.iller.find((i) => i.ad === ad); return t ? L.latLngBounds(t.s.flat().map(([x, y]) => [y, x])) : null; };
  function trSigdir() {
    const il = ilIdBul(S.tsec), r = il && il.rotalar.find((x) => x.id === S.trota);
    const n = r ? r.mekanlar.map(mekanBul).filter(Boolean) : [];
    if (n.length) return map.fitBounds(L.latLngBounds(n.map((m) => [+m.lat, +m.lng])).pad(0.2), { maxZoom: 16 });
    const b = il && (trSinir(il.ad) || L.latLngBounds([il.merkez]));
    if (b) return map.fitBounds(b.pad(0.05), { maxZoom: 12 });
    map.fitBounds([[35.8, 25.7], [42.1, 44.8]]);
  }
  function trTemizle() { if (trKatman) { trKatman.remove(); trKatman = null; } }
  function trIsaret() {
    trTemizle(); trPoligon.clear(); const g = [], il = ilIdBul(S.tsec), say = ilSay();
    if (TR) for (const t of TR.iller) {
      const k = ilBul(t.ad), d = k ? k.durum : "sonra", sec = !!il && il.ad === t.ad;
      const stil = { color: sec ? "#12223F" : "#FFFFFF", weight: sec ? 2.5 : 1, fillColor: IL_DURUM[d][1], fillOpacity: il ? (sec ? .08 : .3) : .55 };
      const p = L.polygon(t.s.map((h) => h.map(([x, y]) => [y, x])), { ...stil, className: "tr-il" });
      p.bindTooltip(`<b>${esc(t.ad)}</b><br>${esc(IL_DURUM[d][0])} · ${say.get(t.ad) || 0} mekân${k && k.rotalar.length ? ` · ${k.rotalar.length} rota` : ""}`, { sticky: true, className: "tr-ipucu", direction: "top", offset: [0, -10] });
      p.on("mouseover", () => { p.setStyle({ color: "#12223F", weight: 3, fillOpacity: sec ? .14 : .85 }); if (!sec) p.bringToFront(); trListeVurgu(k && k.id, true); });
      p.on("mouseout", () => { p.setStyle(stil); trListeVurgu(k && k.id, false); });
      p.on("click", () => { if (k) ilSec(k.id); });
      trPoligon.set(k ? k.id : t.ad, p);
      g.push(p);
    }
    if (il) {
      const r = il.rotalar.find((x) => x.id === S.trota), rend = L.canvas({ padding: 0.3 });
      for (const m of R().mekanlar) if (m.il === il.ad && !(r && r.mekanlar.includes(m.id)))
        g.push(L.circleMarker([+m.lat, +m.lng], { renderer: rend, radius: 6, weight: 1.5, color: "#fff", fillColor: renk(m), fillOpacity: .95 }).bindTooltip(esc(m.ad), { direction: "top", offset: [0, -6] }).on("click", () => trMekanAc(m.id)));
      if (r) {
        const n = r.mekanlar.map(mekanBul).filter(Boolean);
        if (n.length > 1) g.push(L.polyline(n.map((m) => [+m.lat, +m.lng]), { color: "#12223F", weight: 3, opacity: .85, dashArray: "6 6" }));
        n.forEach((m, i) => g.push(L.marker([+m.lat, +m.lng], { keyboard: false, zIndexOffset: 800, title: m.ad, icon: L.divIcon({ className: "", iconSize: [30, 30], iconAnchor: [15, 15], html: `<span class="ymk">${i + 1}</span>` }) }).on("click", () => trMekanAc(m.id))));
      }
    }
    trKatman = L.layerGroup(g).addTo(map);
  }
  function trMekanAc(id) { const m = mekanBul(id); if (!m) return; S.rf = { q: "", kat: "", ilce: "", durum: "", il: m.il }; gorunum("rehber"); mekanSec(id, true); }
  function ilSec(id) { S.tsec = id; S.trota = null; formAc(null); trYanCiz(); isaretCiz(); trSigdir(); $("#yan-turkiye").scrollTop = 0; }
  function trRotaSec(id) { S.trota = id; trYanCiz(); isaretCiz(); formAc("trota"); trSigdir(); }
  function trYanCiz() {
    const y = $("#yan-turkiye"); if (!y) return;
    const il = ilIdBul(S.tsec), say = ilSay();
    if (!il) {
      const F = S.tf, q = sade(F.q.trim());
      const l = R().iller.filter((i) => (!F.durum || i.durum === F.durum) && (!q || sade(i.ad).includes(q)));
      const pil = R().iller.filter((i) => i.durum === "pilot");
      y.innerHTML = `<div class="yan-baslik"><h2>Türkiye</h2><p class="ince">Sitede şimdilik yalnızca İstanbul yayında. ${pil.length} ilin mekânları ve tarihî rotaları burada hazırlanıyor. Haritada ya da listede bir ile dokun.</p></div>
<div class="r-suz"><div class="iki"><label>Ara<input data-tf="q" value="${esc(F.q)}" placeholder="il adı" autocomplete="off"></label>
<label>Durum<select data-tf="durum"><option value="">Hepsi (81)</option>${Object.entries(IL_DURUM).map(([k, v]) => `<option value="${k}"${k === F.durum ? " selected" : ""}>${esc(v[0])} (${R().iller.filter((i) => i.durum === k).length})</option>`).join("")}</select></label></div>
<p class="tr-lejant">${Object.values(IL_DURUM).map(([a, r]) => `<span><i style="background:${r}"></i>${esc(a)}</span>`).join("")}</p></div>
${BOLGELER.map((b) => [b, l.filter((i) => i.bolge === b)]).filter(([, x]) => x.length).map(([b, x]) => `<h3 class="tr-bolge">${esc(b)}<small>${x.length} il</small></h3><ol class="liste trliste">${x.map((i) => `<li><button type="button" class="satir" data-til="${esc(i.id)}"><i class="renkli" style="background:${IL_DURUM[i.durum][1]}">${i.plaka}</i><span><b>${esc(i.ad)}</b><small>${say.get(i.ad) || 0} mekân · ${i.rotalar.length} tarihî rota</small></span></button></li>`).join("")}</ol>`).join("") || '<p class="ince tr-bos">Bu süzgeçte il yok.</p>'}`;
      return;
    }
    const ms = R().mekanlar.filter((m) => m.il === il.ad), dg = ms.filter((m) => m.kontrol).length, yk = ms.filter((m) => m.yak).length;
    y.innerHTML = `<div class="yan-baslik"><button class="btn kucuk" type="button" data-tgeri>← Tüm iller</button><h2 class="tr-ad"><span>${il.plaka}</span>${esc(il.ad)}</h2><p class="ince">${esc(il.bolge)} Bölgesi · ${ms.length} mekân · ${il.rotalar.length} tarihî rota${dg ? ` · ${dg} not doğrulanacak` : ""}${yk ? ` · ${yk} konum yaklaşık` : ""}</p></div>
<div class="r-suz"><label>Durum<select data-til-alan="durum">${Object.entries(IL_DURUM).map(([k, v]) => `<option value="${k}"${k === il.durum ? " selected" : ""}>${esc(v[0])}</option>`).join("")}</select></label>
<label>İl notu <small>ilin kısa tanıtımı</small><textarea data-til-alan="not" rows="4">${esc(il.not)}</textarea></label></div>
<div class="arac"><button class="btn kucuk koyu" type="button" data-tmekan>Mekânlarını rehberde aç</button><button class="btn kucuk" type="button" data-trota-yeni>+ Yeni tarihî rota</button></div>
<h3 class="tr-bolge">Tarihî rotalar<small>bir rotaya dokun, haritada çizilsin</small></h3>
<ol class="liste trliste">${il.rotalar.map((r, i) => `<li class="${S.trota === r.id ? "sec" : ""}"><button type="button" class="satir" data-trota="${esc(r.id)}"><i>${i + 1}</i><span><b>${esc(r.ad || "Adsız rota")}</b><small>${esc([r.sure, r.mekanlar.length + " durak"].filter(Boolean).join(" · "))}</small></span></button></li>`).join("") || '<li class="bos">Henüz tarihî rota yok.</li>'}</ol>`;
  }
  function trotaForm() {
    const il = ilIdBul(S.tsec), r = il && il.rotalar.find((x) => x.id === S.trota); if (!r) return formAc(null);
    const ek = R().mekanlar.filter((m) => m.il === il.ad && !r.mekanlar.includes(m.id)).sort((a, b) => a.ad.localeCompare(b.ad, "tr"));
    $("#form").innerHTML = `<header><h2>Tarihî rota</h2><span class="bosluk"></span><button class="btn kucuk" type="button" data-kapat>Kapat</button></header>
<p class="ince">${esc(il.ad)} · ilin tarihî rotası. Şimdilik yalnızca panelde; sitede görünmez.</p>
<label>Rota adı<input data-tr="ad" value="${esc(r.ad)}"></label>
<label>Süre ve ulaşım<input data-tr="sure" value="${esc(r.sure)}" placeholder="ör. Yarım gün, yürüyüş"></label>
<label>Açıklama<textarea data-tr="aciklama" rows="3">${esc(r.aciklama)}</textarea></label>
<div class="kutucuk"><h3>Duraklar <small>sırasıyla</small></h3><ol class="tr-duraklar">${r.mekanlar.map((id, i) => { const m = mekanBul(id); return `<li><span class="no">${i + 1}</span><button type="button" class="ad" data-tr-mekan="${esc(id)}" title="Mekânı rehberde aç">${esc(m ? m.ad : "(silinmiş mekân)")}${m && m.kontrol ? " <u>doğrulanacak</u>" : ""}</button><span class="ok"><button type="button" data-tr-tasi="${i}:-1" aria-label="Yukarı"${i ? "" : " disabled"}>↑</button><button type="button" data-tr-tasi="${i}:1" aria-label="Aşağı"${i < r.mekanlar.length - 1 ? "" : " disabled"}>↓</button><button type="button" data-tr-cikar="${i}" aria-label="Rotadan çıkar">×</button></span></li>`; }).join("") || '<li class="bos">Henüz durak yok.</li>'}</ol>
${ek.length ? `<div class="iki"><select data-tr-sec aria-label="Eklenecek mekân">${ek.map((m) => `<option value="${esc(m.id)}">${esc(m.ad)}</option>`).join("")}</select><button class="btn kucuk koyu" type="button" data-tr-ekle>Durak ekle</button></div>` : ""}
<p class="ince">Yalnızca ${esc(il.ad)} ilindeki rehber mekânları eklenebilir. Yeni bir yer için önce “Mekân rehberi”nden mekân ekle.</p></div>
<div class="form-alt"><button class="btn kucuk tehlike" type="button" data-tr-sil>Rotayı sil</button></div>`;
  }
  const trSecili = () => { const il = ilIdBul(S.tsec); return { il, r: il && il.rotalar.find((x) => x.id === S.trota) }; };
  function trotaGirdi(e) {
    const { r } = trSecili(), a = e.target.dataset.tr; if (!r || !a) return;
    r[a] = e.target.value; if (a === "ad" || a === "sure") trYanCiz(); durumCiz();
  }
  function trotaTik(e) {
    const { il, r } = trSecili(); if (!r) return;
    const yen = () => { trotaForm(); trYanCiz(); isaretCiz(); durumCiz(); };
    const t = e.target.closest("[data-tr-tasi]"); if (t) { const [i, y] = t.dataset.trTasi.split(":").map(Number), j = i + y; if (j < 0 || j >= r.mekanlar.length) return; [r.mekanlar[i], r.mekanlar[j]] = [r.mekanlar[j], r.mekanlar[i]]; yen(); return; }
    const c = e.target.closest("[data-tr-cikar]"); if (c) { r.mekanlar.splice(+c.dataset.trCikar, 1); yen(); return; }
    if (e.target.closest("[data-tr-ekle]")) { const v = $("[data-tr-sec]").value; if (v && !r.mekanlar.includes(v)) r.mekanlar.push(v); yen(); trSigdir(); return; }
    const mk = e.target.closest("[data-tr-mekan]"); if (mk) { trMekanAc(mk.dataset.trMekan); return; }
    const s = e.target.closest("[data-tr-sil]"); if (s) {
      if (!s.dataset.emin) { s.dataset.emin = "1"; s.textContent = "Emin misin? Silmek için yeniden dokun"; return; }
      il.rotalar.splice(il.rotalar.indexOf(r), 1); S.trota = null; formAc(null); trYanCiz(); isaretCiz(); durumCiz(); bildir("Tarihî rota silindi. Mekânlar rehberde kalır.");
    }
  }
  function trOlaylar() {
    const y = $("#yan-turkiye");
    y.addEventListener("input", (e) => {
      const f = e.target.dataset.tf; if (f) { S.tf[f] = e.target.value; if (f === "q") { const p = e.target.selectionStart; trYanCiz(); const n = $('[data-tf="q"]'); if (n) { n.focus(); try { n.setSelectionRange(p, p); } catch (x) {} } } else trYanCiz(); return; }
      const a = e.target.dataset.tilAlan, il = ilIdBul(S.tsec); if (!a || !il) return;
      il[a] = e.target.value; if (a === "durum") { isaretCiz(); sekmeCiz(); } durumCiz();
    });
    const uzerinde = (e, acik) => { const b = e.target.closest("[data-til]"); if (!b || (e.relatedTarget && b.contains(e.relatedTarget))) return; const p = trPoligon.get(b.dataset.til); if (p) p.fire(acik ? "mouseover" : "mouseout"); };
    y.addEventListener("mouseover", (e) => uzerinde(e, true));
    y.addEventListener("mouseout", (e) => uzerinde(e, false));
    y.addEventListener("click", (e) => {
      const b = e.target.closest("[data-til]"); if (b) { ilSec(b.dataset.til); return; }
      if (e.target.closest("[data-tgeri]")) { ilSec(null); return; }
      const il = ilIdBul(S.tsec); if (!il) return;
      if (e.target.closest("[data-tmekan]")) { S.rf = { q: "", kat: "", ilce: "", durum: "", il: il.ad }; gorunum("rehber"); return; }
      const r = e.target.closest("[data-trota]"); if (r) { trRotaSec(r.dataset.trota); return; }
      if (e.target.closest("[data-trota-yeni]")) { const id = yeniKimlik(il.id + "-r", il.rotalar); il.rotalar.push({ id, ad: "Yeni tarihî rota", sure: "", aciklama: "", mekanlar: [] }); trRotaSec(id); durumCiz(); const a = $('[data-tr="ad"]'); if (a) { a.focus(); a.select(); } }
    });
  }

  /* Kategoriler, padişahlar ve hikâyeler: tam sayfa düzenleyiciler */
  function sayfaCiz() {
    const s = $("#sayfa");
    if (S.gor === "bas") s.innerHTML = basSayfa();
    else if (S.gor === "kategori") s.innerHTML = kategoriSayfa();
    else if (S.gor === "padisah") s.innerHTML = padisahSayfa();
    else if (S.gor === "hikaye") s.innerHTML = hikayeSayfa();
  }
  // Başlangıç: tek arama kutusu ve en çok yapılan üç iş
  function basSayfa() {
    const q = sade(S.bq.trim()), l = q ? M.durak.filter((d) => !M.rotalar[d.r].bekle && sade(`${d.ad} ${d.hon} ${d.yer}`).includes(q)) : [];
    return `<div class="sayfa-ic dar bas-s"><h1>Ne yapmak istersin?</h1>
<label class="bas-ara">Bir durağı düzelt<input data-b-ara value="${esc(S.bq)}" placeholder="Adını yaz: Fatih Camii, Topkapı, Vefa…" autocomplete="off"></label>
${q ? `<ol class="liste bas-l">${l.slice(0, 12).map((d) => `<li><button type="button" class="satir" data-b-durak="${esc(d.k)}"><i>${rotaDuraklari(d.r).indexOf(d) + 1}</i><span><b>${esc(d.ad)}</b><small>${esc(M.rotalar[d.r].name)}${d.yer ? " · " + esc(d.yer) : ""}</small></span></button></li>`).join("") || '<li class="bos">Bu adla durak yok.</li>'}</ol>` : ""}
<div class="bas-k"><button type="button" data-b-is="yeni"><b>Yeni yer ekle</b><span>Rotayı seç, listeden bul ya da haritada yerine dokun.</span></button><button type="button" data-b-is="rota"><b>Rota ve durak sırası</b><span>Durakları haritada gör, sırala, rota metnini değiştir.</span></button><button type="button" data-b-is="rehber"><b>Mekân rehberi</b><span>Bütün mekânların notları, kategorileri ve hikâyeleri.</span></button></div>
<div class="bas-d"><h2>Ziyaretçilerden gelenler</h2><p class="ince">“Bu bilgi yanlış mı?”, “Bu yeri öner”, iletişim formu ve rota sonu yanıtları WordPress’teki form gönderilerine düşer. İstenmeyen sayılanlar orada “Spam” sekmesindedir; oraya da bak.</p><a class="btn" href="${esc(A.bildirim)}" target="_blank" rel="noopener">Gelen bildirimleri aç</a>${A.sayac ? `<a class="btn" href="${esc(A.sayac)}" target="_blank" rel="noopener">Sayacı aç</a>` : ""}</div>
<p class="ince">Değişikliklerin sağ üstteki “Kaydet ve yayınla” düğmesine basınca siteye gider. Yanlış bir şey yaparsan “Değişiklikleri geri al” hepsini eski hâline döndürür.</p></div>`;
  }
  function kategoriSayfa() {
    const say = katSay(), K = R().kategoriler;
    return `<div class="sayfa-ic dar"><header class="sayfa-bas"><div><h1>Kategoriler</h1><p class="ince">Mekân rehberindeki kategoriler. Adını, açıklamasını ve haritadaki rengini değiştirebilir, sırasını oklarla düzenleyebilirsin. Silinen kategorinin mekânları silinmez, yalnızca o kategoriden çıkar.</p></div><button class="btn koyu" type="button" data-k-yeni>+ Yeni kategori</button></header>
<ol class="kat-liste">${K.map((k, i) => `<li data-kid="${esc(k.id)}"><input class="renk" type="color" value="${k.renk}" data-k="renk" aria-label="Renk"><div class="kat-alan"><input data-k="ad" value="${esc(k.ad)}" aria-label="Kategori adı"><input data-k="aciklama" value="${esc(k.aciklama)}" placeholder="Kısa açıklama" aria-label="Açıklama"></div>
<button class="btn kucuk" type="button" data-k-goster title="Bu kategorideki mekânları rehberde göster">${say.get(k.id) || 0} mekân</button><span class="ok"><button type="button" data-k-yukari aria-label="Yukarı"${i ? "" : " disabled"}>↑</button><button type="button" data-k-asagi aria-label="Aşağı"${i < K.length - 1 ? "" : " disabled"}>↓</button></span><button class="btn kucuk tehlike" type="button" data-k-sil>Sil</button></li>`).join("") || '<li class="bos">Henüz kategori yok.</li>'}</ol></div>`;
  }
  const bagCiz = (alan, ids, ad, dl, ph) => `<div class="baglar" data-bag-alan="${alan}">${ids.map((i) => { const a = ad(i); return a ? `<span class="cip-btn">${esc(a)}<button type="button" data-bag-sil="${esc(i)}" aria-label="Çıkar">×</button></span>` : ""; }).join("")}<input list="${dl}" data-bag="${alan}" placeholder="${ph}" autocomplete="off"></div>`;
  const mekanDl = () => `<datalist id="dl-mekan">${R().mekanlar.map((m) => `<option value="${esc(m.ad)}">`).join("")}</datalist>`;
  function padisahSayfa() {
    const P = R().padisahlar, q = sade(S.pq), l = P.filter((p) => !q || sade(`${p.ad} ${p.lakap} ${p.saltanat}`).includes(q)), p = padisahBul(S.psec);
    const hk = p ? R().hikayeler.filter((h) => h.padisahlar.includes(p.id)) : [];
    return `<div class="sayfa-ic iki-sutun"><div class="sol"><header class="sayfa-bas"><div><h1>Padişahlar</h1><p class="ince">Osmanlı padişahları; türbeleri ve İstanbul’daki eserleriyle. Bir padişaha dokun, bilgisini düzenle, ilgili mekânları bağla.</p></div></header>
<label>Ara<input data-p-ara value="${esc(S.pq)}" placeholder="ad, lakap ya da yıl" autocomplete="off"></label>
<ol class="liste kisi-liste">${l.map((x) => `<li class="${x.id === S.psec ? "sec" : ""}"><button type="button" class="satir" data-psec="${esc(x.id)}"><i>${esc(x.no || "·")}</i><span><b>${esc(x.ad)}${x.lakap ? ` <small>${esc(x.lakap)}</small>` : ""}</b><small>${esc(x.saltanat || "")}${x.mekanlar.length ? ` · ${x.mekanlar.length} mekân` : ""}</small></span></button></li>`).join("") || '<li class="bos">Eşleşen kayıt yok.</li>'}</ol>
<button class="btn kucuk" type="button" data-p-yeni>+ Yeni kişi ekle</button></div>
<div class="sag">${p ? `<header class="duz-bas"><h2>${esc(p.ad)}</h2><button class="btn kucuk" type="button" data-p-kapat>Kapat</button></header>
<div class="iki"><label>Sıra no<input data-p="no" value="${esc(p.no)}" inputmode="numeric"></label><label>Lakap<input data-p="lakap" value="${esc(p.lakap)}"></label></div>
<label>Ad<input data-p="ad" value="${esc(p.ad)}"></label><div class="iki"><label>Saltanat<input data-p="saltanat" value="${esc(p.saltanat)}"></label><label>Türbesi<input data-p="turbe" value="${esc(p.turbe)}"></label></div>
<label>Not <small>kısa hayat hikâyesi ve İstanbul’a bıraktıkları</small><textarea data-p="not" rows="6">${esc(p.not)}</textarea></label>
<label class="tik"><input type="checkbox" data-p="kontrol"${p.kontrol ? " checked" : ""}> Bilgiler doğrulanmalı</label>
<h3>İlgili mekânlar</h3><p class="ince">Türbesi ve yaptırdığı yapılar. Listeden yazarak seç.</p>${bagCiz("mekanlar", p.mekanlar, (i) => (mekanBul(i) || {}).ad, "dl-mekan", "Mekân ekle…")}
${hk.length ? `<h3>Geçtiği hikâyeler</h3>${hk.map((h) => `<button class="cip-btn" type="button" data-git-h="${esc(h.id)}">${esc(h.baslik)}</button>`).join("")}` : ""}
<div class="form-alt"><button class="btn kucuk tehlike" type="button" data-p-sil>Bu kaydı sil</button></div>${mekanDl()}` : '<p class="bos-sag">Soldan bir padişah seç.</p>'}</div></div>`;
  }
  function hikayeSayfa() {
    const H = R().hikayeler, q = sade(S.hf.q), l = H.filter((h) => (!S.hf.tur || h.tur === S.hf.tur) && (!q || sade(`${h.baslik} ${h.donem} ${h.metin}`).includes(q))), h = R().hikayeler.find((x) => x.id === S.hsec);
    return `<div class="sayfa-ic iki-sutun"><div class="sol"><header class="sayfa-bas"><div><h1>Tarihî hikâyeler</h1><p class="ince">Şehirde yaşanmış olaylar, rivayetler ve efsaneler. Rivayet ve efsaneler ayrı işaretlidir; ziyaretçiye “kesin tarih” gibi anlatılmamalı.</p></div></header>
<div class="iki"><label>Ara<input data-h-ara value="${esc(S.hf.q)}" autocomplete="off"></label><label>Tür<select data-h-tur><option value="">Hepsi</option>${Object.entries(HIKAYE_TUR).map(([k, a]) => `<option value="${k}"${S.hf.tur === k ? " selected" : ""}>${a}</option>`).join("")}</select></label></div>
<ol class="liste kisi-liste">${l.map((x) => `<li class="${x.id === S.hsec ? "sec" : ""}"><button type="button" class="satir" data-hsec="${esc(x.id)}"><i class="tur-${esc(x.tur)}">${x.tur === "tarih" ? "T" : x.tur === "rivayet" ? "R" : "E"}</i><span><b>${esc(x.baslik)}</b><small>${esc(x.donem || "")} · ${esc(HIKAYE_TUR[x.tur] || "")}${x.kontrol ? " · <u>doğrulanacak</u>" : ""}</small></span></button></li>`).join("") || '<li class="bos">Eşleşen hikâye yok.</li>'}</ol>
<button class="btn kucuk" type="button" data-h-yeni>+ Yeni hikâye</button></div>
<div class="sag">${h ? `<header class="duz-bas"><h2>Hikâye</h2><button class="btn kucuk" type="button" data-h-kapat>Kapat</button></header>
<label>Başlık<input data-h="baslik" value="${esc(h.baslik)}"></label><div class="iki"><label>Dönem / tarih<input data-h="donem" value="${esc(h.donem)}"></label><label>Tür<select data-h="tur">${Object.entries(HIKAYE_TUR).map(([k, a]) => `<option value="${k}"${h.tur === k ? " selected" : ""}>${a}</option>`).join("")}</select></label></div>
<label>Anlatım<textarea data-h="metin" rows="9">${esc(h.metin)}</textarea></label><label>Kaynak<input data-h="kaynak" value="${esc(h.kaynak || "")}"></label>
<label class="tik"><input type="checkbox" data-h="kontrol"${h.kontrol ? " checked" : ""}> Bilgiler doğrulanmalı</label>
<h3>Geçtiği mekânlar</h3>${bagCiz("mekanlar", h.mekanlar, (i) => (mekanBul(i) || {}).ad, "dl-mekan", "Mekân ekle…")}
<h3>İlgili padişahlar</h3>${bagCiz("padisahlar", h.padisahlar, (i) => (padisahBul(i) || {}).ad, "dl-padisah", "Padişah ekle…")}
<div class="form-alt"><button class="btn kucuk tehlike" type="button" data-h-sil>Hikâyeyi sil</button></div>${mekanDl()}<datalist id="dl-padisah">${R().padisahlar.map((p) => `<option value="${esc(p.ad)}">`).join("")}</datalist>` : '<p class="bos-sag">Soldan bir hikâye seç.</p>'}</div></div>`;
  }
  const odakKoru = (fn) => { const a = document.activeElement, sec = a && a.matches && a.matches("[data-b-ara],[data-p-ara],[data-h-ara],[data-bag]") ? (a.hasAttribute("data-b-ara") ? "[data-b-ara]" : a.hasAttribute("data-p-ara") ? "[data-p-ara]" : a.hasAttribute("data-h-ara") ? "[data-h-ara]" : `[data-bag="${a.dataset.bag}"]`) : null; fn(); if (sec) { const y = $(sec); if (y) { y.focus(); if (y.value !== undefined && y.setSelectionRange) try { y.setSelectionRange(y.value.length, y.value.length); } catch (e) {} } } };
  function rehberOlaylar() {
    $("#sekmeler").addEventListener("click", (e) => { const b = e.target.closest("[data-gor]"); if (b) gorunum(b.dataset.gor); });
    const yan = $("#yan-rehber");
    yan.addEventListener("input", (e) => {
      const f = e.target.dataset.rf; if (f) { S.rf[f] = e.target.value; S.rN = 200; if (f === "il") { S.rf.ilce = ""; rehberYanKur(); } rehberYanCiz(); isaretCiz(); if (f !== "q") rehberSigdir(); return; }
      const sc = e.target.dataset.rsecim; if (sc) { e.target.checked ? S.rsecim.add(sc) : S.rsecim.delete(sc); topluCiz(); }
    });
    yan.addEventListener("change", (e) => { if (e.target.dataset.rf === "q") rehberSigdir(); });
    yan.addEventListener("click", (e) => {
      const k = e.target.closest("[data-rkat]"); if (k) { S.rf.kat = k.dataset.rkat; S.rN = 200; rehberYanCiz(); isaretCiz(); rehberSigdir(); return; }
      const s = e.target.closest("[data-rsec]"); if (s) { mekanSec(s.dataset.rsec, true); return; }
      if (e.target.closest("[data-rdaha]")) { S.rN += 200; rehberYanCiz(); return; }
      if (e.target.closest("#r-ekle")) { S.rekle = !S.rekle; rEkleCiz(); return; }
      if (e.target.closest("#r-havuz")) { S.rsec = null; S.hvF.gizle = false; formAc("havuz"); rehberYanCiz(); isaretCiz(); return; }
      const g = e.target.closest("[data-git]"); if (g) { gorunum(g.dataset.git); return; }
      const t = e.target.closest("[data-toplu]"); if (!t) return;
      const secili2 = [...S.rsecim].map(mekanBul).filter(Boolean), is = t.dataset.toplu;
      if (is === "temizle") { S.rsecim.clear(); rehberYanCiz(); return; }
      if (is === "rota") { const ri = +$("#t-rota").value; let n = 0, v = 0; let dis = 0; for (const m of secili2) { if (m.il !== "İstanbul") { dis++; continue; } if (mekanDurak(m)) { v++; continue; } rotayaEkle(m, ri); n++; } S.rota = ri; S.rsecim.clear(); bildir(`${n} mekân ${M.rotalar[ri].no}. rotaya eklendi${v ? `, ${v} tanesi zaten rotalardaydı` : ""}${dis ? `, ${dis} tanesi İstanbul dışında olduğu için eklenmedi` : ""}.`); }
      else { const kid = $("#t-kat").value; for (const m of secili2) m.kat = is === "katekle" ? [...new Set([...m.kat, kid])] : m.kat.filter((x) => x !== kid); bildir(is === "katekle" ? "Kategori eklendi." : "Kategoriden çıkarıldı."); }
      ciz(); if (S.form === "mekan") mekanForm();
    });
    const sf = $("#sayfa");
    sf.addEventListener("input", (e) => {
      const t = e.target, d = t.dataset;
      if (S.gor === "bas") { S.bq = t.value; odakKoru(sayfaCiz); return; }
      if (S.gor === "kategori") { const li = t.closest("[data-kid]"); if (!li || !d.k) return; const k = katBul(li.dataset.kid); if (!k) return; k[d.k] = t.value; durumCiz(); sekmeCiz(); return; }
      if (S.gor === "padisah") {
        if (t.hasAttribute("data-p-ara")) { S.pq = t.value; odakKoru(sayfaCiz); return; }
        const p = padisahBul(S.psec); if (!p || !d.p) return; p[d.p] = t.type === "checkbox" ? t.checked : d.p === "no" ? (parseInt(t.value, 10) || t.value) : t.value; durumCiz(); return;
      }
      if (S.gor === "hikaye") {
        if (t.hasAttribute("data-h-ara")) { S.hf.q = t.value; odakKoru(sayfaCiz); return; }
        if (t.hasAttribute("data-h-tur")) { S.hf.tur = t.value; sayfaCiz(); return; }
        const h = R().hikayeler.find((x) => x.id === S.hsec); if (!h || !d.h) return; h[d.h] = t.type === "checkbox" ? t.checked : t.value; durumCiz(); return;
      }
    });
    sf.addEventListener("change", (e) => {
      const t = e.target; if (!t.dataset.bag) return; const kayit = S.gor === "padisah" ? padisahBul(S.psec) : R().hikayeler.find((x) => x.id === S.hsec); if (!kayit) return;
      const alan = t.dataset.bag, v = sade(t.value.trim()), hedef = alan === "mekanlar" ? R().mekanlar : R().padisahlar, x = hedef.find((y) => sade(y.ad) === v);
      if (!x) { if (t.value.trim()) bildir("Listede bu adla bir kayıt yok. Önerilerden seç."); return; }
      if (!kayit[alan].includes(x.id)) kayit[alan].push(x.id); t.value = ""; durumCiz();
      const gor = S.gor, sec = `[data-bag="${alan}"]`, odak = document.activeElement === t;
      setTimeout(() => { if (S.gor !== gor) return; sayfaCiz(); const y = odak && $(sec); if (y) y.focus(); }, 0);
    });
    sf.addEventListener("click", (e) => {
      const t = e.target;
      if (S.gor === "bas") {
        const b = t.closest("[data-b-durak]"), is = t.closest("[data-b-is]");
        if (b) { const d = M.durak.find((x) => x.k === b.dataset.bDurak); gorunum("rota"); S.rota = d.r; setTimeout(() => { sigdir(); durakSec(d.k); }, 40); }
        else if (is) { gorunum(is.dataset.bIs === "rehber" ? "rehber" : "rota"); if (is.dataset.bIs === "yeni") setTimeout(() => formAc("havuz"), 40); }
        return;
      }
      if (S.gor === "kategori") {
        if (t.closest("[data-k-yeni]")) { const id = yeniKimlik("k-", R().kategoriler); R().kategoriler.push({ id, ad: "Yeni kategori", aciklama: "", renk: "#5B6FB8" }); sayfaCiz(); durumCiz(); sekmeCiz(); const a = $(`[data-kid="${id}"] [data-k="ad"]`); if (a) { a.focus(); a.select(); } return; }
        const li = t.closest("[data-kid]"); if (!li) return; const K = R().kategoriler, i = K.findIndex((k) => k.id === li.dataset.kid); if (i < 0) return;
        if (t.closest("[data-k-yukari]") && i > 0) { [K[i - 1], K[i]] = [K[i], K[i - 1]]; sayfaCiz(); durumCiz(); return; }
        if (t.closest("[data-k-asagi]") && i < K.length - 1) { [K[i + 1], K[i]] = [K[i], K[i + 1]]; sayfaCiz(); durumCiz(); return; }
        if (t.closest("[data-k-goster]")) { S.rf = { q: "", kat: K[i].id, ilce: "", durum: "", il: "" }; gorunum("rehber"); return; }
        const sil = t.closest("[data-k-sil]"); if (sil) {
          const n = katSay().get(K[i].id) || 0;
          if (!sil.dataset.emin) { sil.dataset.emin = "1"; sil.textContent = n ? `${n} mekân bu kategoriden çıkar. Emin misin?` : "Emin misin?"; return; }
          const id = K[i].id; K.splice(i, 1); for (const m of R().mekanlar) m.kat = m.kat.filter((x) => x !== id); if (S.rf.kat === id) S.rf.kat = ""; sayfaCiz(); durumCiz(); sekmeCiz(); bildir("Kategori silindi.");
        }
        return;
      }
      const gh3 = t.closest("[data-git-h]"); if (gh3) { gorunum("hikaye"); S.hsec = gh3.dataset.gitH; sayfaCiz(); return; }
      const bs = t.closest("[data-bag-sil]"); if (bs) { const kayit = S.gor === "padisah" ? padisahBul(S.psec) : R().hikayeler.find((x) => x.id === S.hsec); const alan = bs.closest("[data-bag-alan]").dataset.bagAlan; if (kayit) { kayit[alan] = kayit[alan].filter((x) => x !== bs.dataset.bagSil); sayfaCiz(); durumCiz(); } return; }
      if (S.gor === "padisah") {
        const s = t.closest("[data-psec]"); if (s) { S.psec = s.dataset.psec; sayfaCiz(); if (matchMedia("(max-width: 860px)").matches) $(".sag").scrollIntoView({ block: "start" }); return; }
        if (t.closest("[data-p-kapat]")) { S.psec = null; sayfaCiz(); return; }
        if (t.closest("[data-p-yeni]")) { const id = yeniKimlik("p-", R().padisahlar); R().padisahlar.push({ id, no: "", ad: "Yeni kişi", lakap: "", saltanat: "", turbe: "", not: "", mekanlar: [], kontrol: false }); S.psec = id; S.pq = ""; sayfaCiz(); durumCiz(); sekmeCiz(); return; }
        const sl = t.closest("[data-p-sil]"); if (sl) { if (!sl.dataset.emin) { sl.dataset.emin = "1"; sl.textContent = "Emin misin? Silmek için yeniden dokun"; return; } const P = R().padisahlar; P.splice(P.findIndex((x) => x.id === S.psec), 1); for (const h of R().hikayeler) h.padisahlar = h.padisahlar.filter((x) => x !== S.psec); S.psec = null; sayfaCiz(); durumCiz(); sekmeCiz(); }
        return;
      }
      if (S.gor === "hikaye") {
        const s = t.closest("[data-hsec]"); if (s) { S.hsec = s.dataset.hsec; sayfaCiz(); if (matchMedia("(max-width: 860px)").matches) $(".sag").scrollIntoView({ block: "start" }); return; }
        if (t.closest("[data-h-kapat]")) { S.hsec = null; sayfaCiz(); return; }
        if (t.closest("[data-h-yeni]")) { const id = yeniKimlik("h-", R().hikayeler); R().hikayeler.unshift({ id, baslik: "Yeni hikâye", donem: "", tur: "tarih", metin: "", mekanlar: [], padisahlar: [], kaynak: "", kontrol: false }); S.hsec = id; S.hf = { q: "", tur: "" }; sayfaCiz(); durumCiz(); sekmeCiz(); return; }
        const sl = t.closest("[data-h-sil]"); if (sl) { if (!sl.dataset.emin) { sl.dataset.emin = "1"; sl.textContent = "Emin misin? Silmek için yeniden dokun"; return; } const H = R().hikayeler; H.splice(H.findIndex((x) => x.id === S.hsec), 1); S.hsec = null; sayfaCiz(); durumCiz(); sekmeCiz(); }
      }
    });
  }
  function yayinSor() {
    const h = denetle(), f = farklar(), p = $("#perde"), k = $("#kutu"); p.hidden = false;
    if (h.length) { k.innerHTML = `<h2>Önce şunları düzelt</h2><ul class="fark">${h.map((x) => `<li>${esc(x)}</li>`).join("")}</ul><div class="dugmeler"><button class="btn koyu" type="button" data-vazgec>Tamam</button></div>`; }
    else k.innerHTML = `<h2>Yayınlansın mı?</h2><p class="ince">Aşağıdaki değişiklikler siteye işlenecek. Yayına girmesi bir iki dakika sürer.</p><ul class="fark">${f.map((x) => `<li>${esc(x)}</li>`).join("")}</ul><p class="hata" id="yhata" role="alert" hidden></p><div class="dugmeler"><button class="btn" type="button" data-vazgec>Vazgeç</button><button class="btn altin" type="button" id="yevet">Yayınla</button></div>`;
    k.onclick = async (e) => {
      if (e.target.closest("[data-vazgec]")) { p.hidden = true; return; }
      if (!e.target.closest("#yevet")) return;
      const dg = $("#yevet"); dg.disabled = true; $("[data-vazgec]", k).disabled = true;
      try {
        const ozet = f.length === 1 ? f[0] : `${f.length} değişiklik`;
        const s = await yayinla("Yönetim paneli: " + ozet + (f.length > 1 ? "\n\n" + f.map((x) => "- " + x).join("\n") : ""), (t) => { dg.textContent = t; });
        dg.textContent = "Bilgiler yenileniyor…"; await yukle(); S.sec = null; S.rsec = null; S.rsecim.clear(); formAc(null); ciz(); if (S.gor !== "rota" && S.gor !== "rehber" && S.gor !== "turkiye") sayfaCiz();
        k.innerHTML = `<h2>Yayınlandı</h2><p class="ince">${s.degisen ? `${s.degisen} dosya güncellendi. ` : ""}Değişiklikler bir iki dakika içinde sitede görünür. Eski hâlini görürsen sayfayı yenile.</p><div class="dugmeler"><button class="btn koyu" type="button" data-vazgec>Tamam</button></div>`;
      } catch (x) { const y = $("#yhata"); if (y) { y.hidden = false; y.textContent = hataMetni(x); } dg.disabled = false; dg.textContent = "Yeniden dene"; const v = $("[data-vazgec]", k); if (v) v.disabled = false; }
    };
  }

  if (!globalThis.crypto || !crypto.subtle) kok.innerHTML = kabuk("<h1>Bu sayfa açılamadı</h1><p class=\"ince\">Yönetim paneli yalnızca güvenli (https) adreste çalışır.</p>");
  else girisCiz();
})();
