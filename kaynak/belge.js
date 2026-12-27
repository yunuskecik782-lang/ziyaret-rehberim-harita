/* Rotayı A4 belge (PDF) olarak indirme. Rota sayfaları ve "Rota oluştur" haritası aynı dosyayı, düğmeye basılınca yükler (site/build.js → a/belge.js).
   Sayfalar: 1) başlık ve rotanın haritası, 2) uydu görüntüsü ya da sade harita (istenirse atlanır), 3) ulaşım, 4) duraklar (sığmazsa devam eder).
   Belge ziyaretçinin tarayıcısında oluşur, hiçbir yere gönderilmez. Yazılar ve çizgiler gerçek yazı ve çizgidir; yalnızca harita zemini resimdir.
   ZR_BELGE_V (rota metinleri, duraklar, raylı hat ağı, ücretler) site/build.js tarafından bu dosyanın başına yazılır. */
globalThis.ZR_BELGE = (() => {
  "use strict";
  const V = globalThis.ZR_BELGE_V, KOK = location.origin + "/", TAM = "https://ziyaretrehberim.com/";
  const R = 6371000, RAD = Math.PI / 180, KENAR = 12, EN = 186, ALT = 283; // A4 dikey, milimetre
  const MUR = "#0F2A4F", MAVI = "#2459B8", GRI = "#56637A", ALTIN = "#D4A537", CIZGI = "#D9E1EC", ACIK = "#F3F6FB";
  const olc = (a, b) => { const x = (b[1] - a[1]) * RAD * Math.cos(((a[0] + b[0]) / 2) * RAD), y = (b[0] - a[0]) * RAD; return Math.hypot(x, y) * R; };
  const fmtD = (m) => (m < 950 ? Math.max(10, Math.round(m / 10) * 10) + " m" : (m / 1000).toFixed(1).replace(".", ",") + " km");
  const yuruDk = (m) => Math.max(1, Math.round(m / 75));
  const fmtDk = (t) => { t = Math.round(t); return t < 60 ? t + " dk" : Math.floor(t / 60) + " saat" + (t % 60 ? " " + (t % 60) + " dk" : ""); };
  const duzYazi = (h) => String(h || "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
  // Belgenin yazı tiplerinde olmayan harfler (emoji, başka alfabeler) boş kutu olarak çıkmasın diye atılır.
  const temiz = (s) => String(s == null ? "" : s).normalize("NFC").replace(/[^\x20-\x7E\u00A1-\u00AC\u00AE-\u017F–—‘’‚“”„•…‰‹›€₺№™←↑→↓−≈]/g, " ").replace(/\s+/g, " ").trim();
  const betik = (u) => new Promise((ok, no) => { const s = document.createElement("script"); s.src = u; s.onload = ok; s.onerror = () => { s.remove(); no(new Error("yuklenemedi " + u)); }; document.head.append(s); });
  const sure = (p, ms) => { let t; return Promise.race([p, new Promise((_, no) => { t = setTimeout(() => no(new Error("zaman")), ms); })]).finally(() => clearTimeout(t)); };

  /* ——— Yüklenenler: PDF yazıcısı ve üç yazı tipi (hepsi sitenin kendi adresinden) ——— */
  const YAZI = { d: "belge-inter-400.ttf", k: "belge-inter-650.ttf", b: "belge-jakarta-800.ttf" };
  let arac = null;
  function aracYukle() {
    return (arac ||= (async () => {
      const [, ...f] = await Promise.all([globalThis.jspdf ? 0 : betik(KOK + "a/jspdf.js?v=" + V.jspdf), ...Object.values(YAZI).map(async (ad) => {
        const r = await fetch(KOK + "a/" + ad + "?v=1"); if (!r.ok) throw new Error("yazi");
        const b = new Uint8Array(await r.arrayBuffer()); let s = ""; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(s);
      })]);
      return Object.keys(YAZI).map((k, i) => [k, YAZI[k], f[i]]);
    })().catch((e) => { arac = null; throw e; }));
  }

  /* ——— Harita zemini ———
     Görünen alan kesirli yakınlıkla kutuya oturtulur. Sokak haritası sitedeki akıcı haritanın biçimiyle (kaynak/gl.js, OpenFreeMap) ekran dışında çizilir;
     cihaz çizemiyorsa OpenStreetMap'in resim karoları kullanılır. Uydu Esri'nin karolarından birleştirilir, üstüne sokak ve semt adları yazılır. */
  const dunya = (p) => { const s = Math.sin(p[0] * RAD); return [(p[1] + 180) / 360, 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)]; };
  const PX = 3.7; // bir milimetreye düşen harita pikseli; harita yazıları kâğıtta yaklaşık 8 punto olur
  function alan(noktalar, w, h, bosluk) {
    const q = noktalar.map(dunya), x = q.map((a) => a[0]), y = q.map((a) => a[1]);
    const x0 = Math.min(...x), x1 = Math.max(...x), y0 = Math.min(...y), y1 = Math.max(...y);
    // mm cinsinden dünyanın genişliği; tek durakta ya da çok yakın duraklarda sokaklar okunur kalsın diye üst sınır vardır.
    const D = Math.min((w - 2 * bosluk) / Math.max(x1 - x0, 1e-9), (h - 2 * bosluk) / Math.max(y1 - y0, 1e-9), (256 * 2 ** 17.4) / PX);
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
    return { w, h, D, sol: mx - w / 2 / D, ust: my - h / 2 / D, orta: [(Math.atan(Math.sinh(Math.PI * (1 - 2 * my))) / RAD), mx * 360 - 180], yer: (p) => { const a = dunya(p); return [w / 2 + (a[0] - mx) * D, h / 2 + (a[1] - my) * D]; } };
  }
  const tuval = (a, k) => { const c = document.createElement("canvas"); c.width = Math.round(a.w * PX * k); c.height = Math.round(a.h * PX * k); const x = c.getContext("2d"); x.fillStyle = "#F4F3EF"; x.fillRect(0, 0, c.width, c.height); return [c, x]; };
  const resim = (u) => new Promise((ok, no) => { const i = new Image(); i.crossOrigin = "anonymous"; i.referrerPolicy = "strict-origin-when-cross-origin"; i.onload = () => ok(i); i.onerror = no; i.src = u; });
  async function karolar(a, x, en, url, z, enCok) {
    const n = 2 ** z, boy = (en / a.w) * (a.D / n); // bir karonun tuvaldeki boyu
    const ix = [Math.floor(a.sol * n), Math.floor((a.sol + a.w / a.D) * n)], iy = [Math.floor(a.ust * n), Math.floor((a.ust + a.h / a.D) * n)], is = [];
    for (let i = ix[0]; i <= ix[1]; i++) for (let j = iy[0]; j <= iy[1]; j++) is.push([i, j]);
    if (is.length > enCok) return karolar(a, x, en, url, z - 1, enCok);
    let kayip = 0;
    await Promise.all(is.map(async ([i, j]) => {
      const u = url(z, i, j); let g; try { g = await resim(u); } catch (e) { try { g = await resim(u); } catch (e2) { kayip++; return; } }
      const px = (i - a.sol * n) * boy, py = (j - a.ust * n) * boy, l = Math.floor(px), t = Math.floor(py); x.drawImage(g, l, t, Math.ceil(px + boy) - l, Math.ceil(py + boy) - t);
    }));
    if (kayip > is.length * 0.1) throw new Error("karo");
  }
  const ESRI = (z, x, y) => `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`, OSM = (z, x, y) => `https://tile.openstreetmap.org/${z}/${x}/${y}.png`;
  const gri = (s) => s.replace(/#[0-9A-Fa-f]{6}/g, (h) => { const v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), l = 0.3 * v[0] + 0.59 * v[1] + 0.11 * v[2]; return "#" + v.map((c) => Math.round(l * 0.88 + c * 0.12).toString(16).padStart(2, "0")).join(""); });
  function sadeBicim(b) {
    // Yazıcı dostu: zemin beyaz, bina ve yeşil alan dolguları kalkar, yollar ince gri çizgi olur; su ve yazılar kalır.
    const at = /^(bina|yerlesim|cimen|kum|okul|hastane|saha|meydan|orman)$/;
    b.layers = b.layers.filter((k) => !at.test(k.id) && !/^yer-/.test(k.id)).map((k) => {
      k = JSON.parse(gri(JSON.stringify(k)));
      if (k.id === "zemin") k.paint["background-color"] = "#FFFFFF"; if (k.id === "su") k.paint["fill-color"] = "#E3EBF2"; if (k.id === "park" || k.id === "kabristan") k.paint["fill-color"] = "#F1F4F0";
      return k;
    }); return b;
  }
  function uyduBicim(b) {
    b.layers = b.layers.filter((k) => k.type === "symbol" && !/^yer-/.test(k.id));
    for (const k of b.layers) { k.paint["text-color"] = "#FFFFFF"; k.paint["text-halo-color"] = "rgba(10,22,40,.85)"; k.paint["text-halo-width"] = 1.4; } return b;
  }
  async function glCiz(a, x, c, k, tur) {
    if (!globalThis.maplibregl) await betik(KOK + "kaynak/vendor/maplibre/maplibre-gl.js?v=" + V.maplibre);
    const M = globalThis.maplibregl, b = ZR_GL(M).bicim(), kutu = document.createElement("div");
    kutu.setAttribute("aria-hidden", "true"); kutu.style.cssText = `position:fixed;left:-99999px;top:0;width:${Math.round(a.w * PX)}px;height:${Math.round(a.h * PX)}px;pointer-events:none`; document.body.append(kutu);
    let m;
    try {
      m = new M.Map({ container: kutu, style: tur === "sade" ? sadeBicim(b) : tur === "uydu" ? uyduBicim(b) : b, center: [a.orta[1], a.orta[0]], zoom: Math.log2((a.D * PX) / 512), interactive: false, attributionControl: false, pixelRatio: k, fadeDuration: 0, maxPitch: 0, canvasContextAttributes: { preserveDrawingBuffer: true, antialias: true } });
      // Karolar hiç gelmese de harita "hazır" olur; boş zemin belgeye girmesin diye gelen karolar sayılır.
      let hata = 0, geldi = 0;
      m.on("data", (e) => { if (e.sourceId === "ofm" && e.tile && e.tile.state === "loaded") geldi++; });
      await sure(new Promise((ok, no) => { m.on("error", () => { if (++hata > 3) no(new Error("harita")); }); m.once("idle", ok); }), 25000);
      if (!geldi) throw new Error("harita");
      x.drawImage(m.getCanvas(), 0, 0, c.width, c.height);
    } finally { if (m) try { m.remove(); } catch (e) {} kutu.remove(); }
  }
  async function zemin(a, tur) {
    const [c, x] = tuval(a, 2.4), osmZ = () => Math.max(1, Math.min(19, Math.round(Math.log2((a.D * PX * 1.15) / 256))));
    let kaynak = "© OpenStreetMap katkıda bulunanlar · OpenMapTiles · OpenFreeMap";
    if (tur === "uydu") {
      await karolar(a, x, c.width, ESRI, Math.max(1, Math.min(18, Math.ceil(Math.log2((a.D * PX * 2.4) / 256) - 0.6))), 110);
      kaynak = "Uydu görüntüsü: Esri, Maxar, Earthstar Geographics";
      try { await glCiz(a, x, c, 2.4, "uydu"); kaynak += " · Adlar: © OpenStreetMap katkıda bulunanlar, OpenMapTiles"; } catch (e) {}
    } else {
      try { await glCiz(a, x, c, 2.4, tur); }
      catch (e) {
        await karolar(a, x, c.width, OSM, osmZ(), 40); kaynak = "© OpenStreetMap katkıda bulunanlar";
        if (tur === "sade") { const d = x.getImageData(0, 0, c.width, c.height), v = d.data; for (let i = 0; i < v.length; i += 4) { const l = 0.3 * v[i] + 0.59 * v[i + 1] + 0.11 * v[i + 2]; v[i] = v[i + 1] = v[i + 2] = 90 + l * 0.647; } x.putImageData(d, 0, 0); }
      }
    }
    const veri = c.toDataURL("image/jpeg", tur === "uydu" ? 0.84 : 0.9); c.width = c.height = 1;
    return { veri, kaynak };
  }

  /* ——— Raylı hatlar: Ulaşım sayfasındaki ağın aynısı (site/icerik.js). Süreler kaba tahmindir. ——— */
  const AG = V.ag, HIZ = { T1: 280, T4: 280, T5: 280, T6: 450, M1: 550, M2: 550, Marmaray: 650 }, hatlari = {}, kom = new Map();
  const ist = (ad) => AG.durak[ad].slice(0, 2), istAd = (ad) => ad.replace(/ \(T5\)$/, "");
  for (const kod of Object.keys(AG.hat)) {
    const bag = (a, b, w, n) => { const k = a + "|" + kod; if (!kom.has(k)) kom.set(k, []); kom.get(k).push({ b: b + "|" + kod, w, kod, n }); };
    let once = null, atla = 0;
    for (const x of AG.hat[kod].sira) {
      if (typeof x === "number") { atla = x; continue; }
      (hatlari[x] ||= []).push(kod);
      if (once) { const w = (olc(ist(once), ist(x)) * 1.25) / (HIZ[kod] || 350) + 0.7 * (1 + atla); bag(once, x, w, 1 + atla); bag(x, once, w, 1 + atla); }
      once = x; atla = 0;
    }
  }
  { const ekle = (a, b, w, not) => { if (!kom.has(a)) kom.set(a, []); kom.get(a).push({ b, w, not }); };
    for (const ad in hatlari) for (const a of hatlari[ad]) for (const b of hatlari[ad]) if (a !== b) ekle(ad + "|" + a, ad + "|" + b, 5);
    for (const [a, b, dk, not] of AG.yaya) for (const p of hatlari[a] || []) for (const q of hatlari[b] || []) { ekle(a + "|" + p, b + "|" + q, dk + 3, not); ekle(b + "|" + q, a + "|" + p, dk + 3, not); } }
  const yakin = (p, en = 1300) => Object.keys(hatlari).map((ad) => ({ ad, m: olc(p, ist(ad)) * 1.3, hat: hatlari[ad] })).filter((x) => x.m <= en).sort((a, b) => a.m - b.m);
  /* bas: istasyon adı ya da [enlem, boylam]; son: [enlem, boylam]; varis: rehberin o rota için önerdiği iniş durağı (varsa öne alınır). Sonuç: { dk, bin: [{ kod, a, b, not }], yuru } ya da null */
  function ulas(bas, son, varis) {
    const u = new Map(), o = new Map(), bitti = new Set(), giris = typeof bas === "string" ? Object.keys(hatlari).filter((x) => istAd(x) === bas).map((x) => ({ ad: x, m: 0 })) : yakin(bas).slice(0, 5), cikis = new Map(yakin(son, 1700).map((x) => [x.ad, x.m]));
    if (!giris.length || !cikis.size) return null;
    for (const g of giris) for (const k of hatlari[g.ad]) u.set(g.ad + "|" + k, g.m / 60 + 3);
    let en = null;
    for (;;) {
      let k = null, v = Infinity; for (const [a, b] of u) if (!bitti.has(a) && b < v) { v = b; k = a; }
      if (k == null || (en && v > en.s)) break; bitti.add(k);
      const ad = k.split("|")[0]; if (cikis.has(ad)) { const t = v + cikis.get(ad) / 60, s = t + (varis && ad !== varis ? 12 : 0); if (!en || s < en.s) en = { dk: t, s, k, yuru: cikis.get(ad) }; }
      for (const e of kom.get(k) || []) if (v + e.w < (u.has(e.b) ? u.get(e.b) : Infinity)) { u.set(e.b, v + e.w); o.set(e.b, { a: k, ...e }); }
    }
    if (!en) return null;
    const bin = [];
    for (let k = en.k; o.has(k); k = o.get(k).a) { const e = o.get(k), a = e.a.split("|")[0], b = k.split("|")[0]; if (e.kod) { if (bin[0] && bin[0].kod === e.kod && bin[0].a === b) bin[0].a = a; else bin.unshift({ kod: e.kod, a, b }); } else if (e.not) bin.unshift({ kod: e.not, a, b, not: 1 }); }
    return bin.length ? { dk: Math.round(en.dk), bin, yuru: en.yuru } : null;
  }
  const hatYaz = (u) => u.bin.map((b) => `${b.kod} ${istAd(b.a)} → ${istAd(b.b)}`).join(", ");
  const hatKod = (l) => l.join(", ");

  /* ——— Belge ———
     is: { ad, keys, rid?, url, bas?: { ad, p }, don?, ara: [{ tasit, d, pts?, dk? }], yuru, dk, sureYazi?, kmYazi?, gun?, varis?: [saat], uyari?: [metin] }
     Noktaların sırası: başlangıç (varsa), duraklar, başlangıca dönüş (varsa); "ara" bu noktaların arasındaki geçişlerdir. */
  async function yap(is, gorunum, haber) {
    haber("Yazı tipleri ve belge hazırlanıyor…");
    const f = await aracYukle(), P = new globalThis.jspdf.jsPDF({ unit: "mm", format: "a4", compress: true, putOnlyUsedFonts: true });
    for (const [k, ad, veri] of f) { P.addFileToVFS(ad, veri); P.addFont(ad, k, "normal"); }
    const DU = is.keys.map((k) => ({ k, ...V.durak[k] })), n = DU.length, rota = is.rid ? V.rota[is.rid] : null, ad = temiz(is.ad) || "Rotam";
    const nokta = [...(is.bas ? [is.bas.p] : []), ...DU.map((d) => d.p), ...(is.bas && is.don ? [is.bas.p] : [])], tasitN = is.ara.filter((a) => a.tasit).length, kacak = is.ara.some((a) => !a.tasit && !a.pts && a.d >= 20);
    P.setProperties({ title: ad + " · Ziyaret Rehberim", author: "Ziyaret Rehberim", subject: "Ziyaret ve gezi rotası", creator: "ziyaretrehberim.com" }); P.setLanguage("tr");
    P.setLineCap("round"); P.setLineJoin("round");

    const LH = 0.3528 * 1.34;
    const bol = (t, s, y, w) => { P.setFont(y, "normal"); P.setFontSize(s); return P.splitTextToSize(temiz(t), w); };
    const gen = (t, s, y) => { P.setFont(y, "normal"); P.setFontSize(s); return P.getTextWidth(temiz(t)); };
    // Yazı: y satırın üst kenarıdır; dönen değer bloğun altıdır.
    function yaz(t, x, y, o = {}) {
      const s = o.s || 9, yz = o.y || "d", l = Array.isArray(t) ? t : o.w ? bol(t, s, yz, o.w) : [temiz(t)], lh = s * LH * (o.lh || 1);
      P.setFont(yz, "normal"); P.setFontSize(s); P.setTextColor(o.c || MUR);
      l.forEach((q, i) => P.text(q, x, y + i * lh + lh * 0.76, { align: o.a || "left" }));
      return y + l.length * lh;
    }
    const cizgi = (x1, y1, x2, y2, c = CIZGI, w = 0.2) => { P.setDrawColor(c); P.setLineWidth(w); P.line(x1, y1, x2, y2); };
    const kutu = (x, y, w, h, c, r = 2) => { P.setFillColor(c); P.roundedRect(x, y, w, h, r, r, "F"); };
    const bagla = (t, x, y, url, o = {}) => { yaz(t, x, y, { c: MAVI, ...o }); const s = o.s || 9, w = gen(t, s, o.y || "d"), h = s * LH; P.link(o.a === "right" ? x - w : x, y, w, h, { url }); return y + h; };
    const rozet = (no, x, y, r = 2.7) => { const t = String(no), s = t.length > 3 ? r * 1.75 : t.length > 2 ? r * 2.1 : r * 2.75; P.setFillColor(MUR); P.circle(x, y, r, "F"); P.setFont("k", "normal"); P.setFontSize(s); P.setTextColor("#FFFFFF"); P.text(t, x, y + s * 0.125, { align: "center" }); };

    // İki sütunun ortak boyu: hepsi sığıyorsa sütunları en iyi dengeleyen boy, sığmıyorsa sayfada kalan yerin tamamı.
    const sutunBoy = (hs, yer) => { const top = hs.reduce((q, h) => q + h, 0); let bir = 0, en = top; for (const h of hs) { bir += h; en = Math.min(en, Math.max(bir, top - bir)); } return Math.min(yer, en) + 0.01; };
    const logo = await resim(KOK + "onizleme/zr-z-192.png").catch(() => null);
    let sayfaNo = 0;
    function basla(kucuk, baslik) {
      if (sayfaNo++) P.addPage();
      if (logo) P.addImage(logo, "PNG", KENAR, 9, 9, 9, "logo", "FAST");
      yaz("Ziyaret Rehberim", KENAR + 12, 9.4, { s: 10.5, y: "b" }); yaz("ziyaretrehberim.com", KENAR + 12, 14, { s: 7, c: GRI });
      if (kucuk) yaz(ad.length > 62 ? ad.slice(0, 60) + "…" : ad, KENAR + EN, 11.4, { s: 8, c: GRI, a: "right" }); else yaz(is.tarih, KENAR + EN, 11.4, { s: 8, c: GRI, a: "right" });
      cizgi(KENAR, 20.5, KENAR + EN, 20.5, ALTIN, 0.45);
      return kucuk ? yaz(baslik, KENAR, 24.5, { s: 16, y: "b" }) + 2.5 : 25;
    }

    /* Harita üstü: rota çizgisi, numaralar, ölçek. Üst üste binen numaralar birbirini iter, ince bir çizgiyle yerine bağlanır. */
    async function harita(x0, y0, w, h, tur) {
      const hepsi = [...nokta, ...is.ara.flatMap((a) => (a.tasit ? [] : a.pts || []))], a = alan(hepsi, w, h, 11), z = await zemin(a, tur), yer = (p) => { const q = a.yer(p); return [x0 + q[0], y0 + q[1]]; };
      P.addImage(z.veri, "JPEG", x0, y0, w, h, undefined, "FAST");
      const yolCiz = (pts, c, k) => { P.setDrawColor(c); P.setLineWidth(k); const q = pts.map(yer); let once = q[0]; const l = []; for (const r of q.slice(1)) { if (Math.hypot(r[0] - once[0], r[1] - once[1]) < 0.12) continue; l.push([r[0] - once[0], r[1] - once[1]]); once = r; } if (l.length) P.lines(l, q[0][0], q[0][1], [1, 1], "S"); };
      const renk = tur === "uydu" ? "#FFC93C" : MAVI, kasa = tur === "uydu" ? "#10223F" : "#FFFFFF";
      for (const kat of [0, 1]) is.ara.forEach((s, i) => {
        const duz = [nokta[i], nokta[i + 1]], kesik = s.tasit ? [0.05, 1.9] : [1.8, 1.7];
        if (!s.tasit && s.pts) return yolCiz(s.pts, kat ? renk : kasa, kat ? 1 : 1.9);
        P.setLineDashPattern(kesik, 0); yolCiz(duz, kat ? renk : kasa, kat ? 0.95 : 1.8); P.setLineDashPattern([], 0);
      });
      const grup = [];
      DU.forEach((d, i) => { const q = yer(d.p), g = grup.find((v) => Math.hypot(v.p[0] - q[0], v.p[1] - q[1]) < 0.7); if (g) g.no.push(i + 1); else grup.push({ p: q, x: q[0], y: q[1], no: [i + 1] }); });
      const etiket = (l) => { const p = []; for (const v of l) { const s = p[p.length - 1]; if (s && s[1] === v - 1) s[1] = v; else p.push([v, v]); } return p.map((s) => (s[0] === s[1] ? s[0] : s[0] + (s[1] - s[0] > 1 ? "–" : ", ") + s[1])).join(", "); };
      for (const g of grup) { g.t = etiket(g.no); g.r = g.no.length > 1 ? Math.max(3, gen(g.t, 7.4, "k") / 2 + 1.5) : 2.8; }
      if (is.bas) { const q = yer(is.bas.p); grup.unshift({ p: q, x: q[0], y: q[1], t: "B", r: 2.8, bas: 1 }); }
      for (let t = 0; t < 400; t++) {
        let oynadi = false;
        for (let i = 0; i < grup.length; i++) for (let j = i + 1; j < grup.length; j++) {
          const A = grup[i], B = grup[j]; let dx = B.x - A.x, dy = B.y - A.y; if (!dx && !dy) { dx = 0.1 * (i + 1); dy = 0.1; }
          const ox = A.r + B.r + 0.5 - Math.abs(dx), oy = 6.1 - Math.abs(dy); if (ox <= 0 || oy <= 0) continue;
          const u = Math.hypot(dx, dy), it = Math.min(ox, oy) * 0.3; A.x -= (dx / u) * it; A.y -= (dy / u) * it; B.x += (dx / u) * it; B.y += (dy / u) * it; oynadi = true;
        }
        for (const g of grup) { g.x = Math.max(x0 + g.r + 1, Math.min(x0 + w - g.r - 1, g.x)); g.y = Math.max(y0 + 3.8, Math.min(y0 + h - 3.8, g.y)); }
        if (!oynadi) break;
      }
      for (const g of grup) if (Math.hypot(g.x - g.p[0], g.y - g.p[1]) > 1.2) { cizgi(g.p[0], g.p[1], g.x, g.y, "#FFFFFF", 0.9); cizgi(g.p[0], g.p[1], g.x, g.y, MUR, 0.35); P.setFillColor(MUR); P.setDrawColor("#FFFFFF"); P.setLineWidth(0.25); P.circle(g.p[0], g.p[1], 0.8, "FD"); }
      for (const g of grup) { P.setFillColor(g.bas ? "#FFFFFF" : MUR); P.setDrawColor(g.bas ? MUR : "#FFFFFF"); P.setLineWidth(0.5); P.roundedRect(g.x - g.r, g.y - 2.8, g.r * 2, 5.6, 2.8, 2.8, "FD"); P.setFont("k", "normal"); P.setFontSize(g.no && g.no.length > 1 ? 7.4 : 8); P.setTextColor(g.bas ? MUR : "#FFFFFF"); P.text(String(g.t), g.x, g.y + 1, { align: "center" }); }
      // Ölçek çubuğu
      const mm = (40075016.7 * Math.cos(a.orta[0] * RAD)) / a.D, boy = [50, 100, 200, 250, 500, 1000, 2000, 5000, 10000].filter((v) => v / mm <= 38).pop() || 50, g = boy / mm;
      kutu(x0 + 2.5, y0 + h - 9.5, g + 5, 7, "#FFFFFF", 1.4); yaz(boy < 1000 ? boy + " m" : boy / 1000 + " km", x0 + 5, y0 + h - 9, { s: 7, y: "k" }); cizgi(x0 + 5, y0 + h - 4.2, x0 + 5 + g, y0 + h - 4.2, MUR, 0.7);
      P.setDrawColor(CIZGI); P.setLineWidth(0.3); P.rect(x0, y0, w, h, "S");
      const alt = y0 + h + 1.2; yaz(z.kaynak + (is.ara.some((s) => s.pts) ? " · Yürüyüş yolu: OpenStreetMap, FOSSGIS" : ""), x0, alt, { s: 6.2, c: GRI });
      P.link(x0, alt, w, 3, { url: tur === "uydu" ? "https://www.esri.com/" : "https://www.openstreetmap.org/copyright" });
      return alt + 3.4;
    }

    /* 1. sayfa: başlık, özet, harita, durak adları */
    haber("Harita çiziliyor…");
    let y = basla(false);
    const kare = globalThis.ZR_QR && ZR_QR(is.url), sol = EN - (kare ? 27 : 0);
    if (kare) {
      const nk = +/viewBox="0 0 (\d+)/.exec(kare)[1], b = 23 / (nk - 8); P.setFillColor(MUR);
      const satir = new Map(); for (const m of kare.matchAll(/M(\d+) (\d+)h1/g)) { const k = +m[2]; if (!satir.has(k)) satir.set(k, []); satir.get(k).push(+m[1]); }
      for (const [r, l] of satir) for (let i = 0; i < l.length; ) { let j = i; while (l[j + 1] === l[j] + 1) j++; P.rect(KENAR + EN - 23 + (l[i] - 4) * b, y + (r - 4) * b, (j - i + 1) * b, b + 0.02, "F"); i = j + 1; }
      yaz("Telefonda aç", KENAR + EN - 11.5, y + 23.6, { s: 6.8, c: GRI, a: "center" }); P.link(KENAR + EN - 23, y, 23, 23, { url: is.url });
    }
    if (rota) y = yaz(`Rota ${rota.no} · ${rota.kicker}`, KENAR, y, { s: 8.5, y: "k", c: GRI }) + 0.6;
    let bs = 23; while (bs > 13 && bol(ad, bs, "b", sol).length > (bs > 17 ? 1 : 2)) bs--;
    y = yaz(bol(ad, bs, "b", sol).slice(0, 2), KENAR, y, { s: bs, y: "b", lh: 0.92 }) + 0.8;
    if (rota) y = yaz(rota.lede, KENAR, y, { s: 9.5, c: GRI, w: sol }) + 1;
    else y = yaz((is.bas ? `Başlangıç (haritada B): ${temiz(is.bas.ad)}. ` : "") + `İlk durak ${DU[0].ad}${n > 1 ? `, son durak ${DU[n - 1].ad}` : ""}.` + (is.bas || n < 2 ? "" : " Mesafe ve süre bu ikisi arası içindir."), KENAR, y, { s: 9.5, c: GRI, w: sol }) + 1;
    let hx = KENAR; const haplar = [n + " durak", is.kmYazi || (is.yuru >= 20 ? fmtD(is.yuru) + " yürüyüş" : ""), is.sureYazi || (is.dk ? "≈ " + fmtDk(Math.round(is.dk / 5) * 5 || is.dk) : ""), tasitN ? tasitN + " taşıt geçişi" : "", is.gun ? temiz(is.gun) : ""].filter(Boolean);
    for (const t of haplar) { const w = gen(t, 8.5, "k") + 6; if (hx + w > KENAR + sol) { hx = KENAR; y += 7.6; } kutu(hx, y, w, 6.4, "#E8EFFB", 1.8); yaz(t, hx + 3, y + 1.15, { s: 8.5, y: "k" }); hx += w + 2; }
    y = Math.max(y + 9.6, kare ? 53.5 : 0);
    const sut = 3, cw = EN / sut, tumu = Math.min(n, 45), sat = Math.ceil(tumu / sut), dizinH = sat * 4.7 + 2;
    y = await harita(KENAR, y, EN, ALT - dizinH - 5.5 - y, "sokak");
    for (let i = 0; i < tumu; i++) {
      const x = KENAR + Math.floor(i / sat) * cw, yy = y + 1 + (i % sat) * 4.7; rozet(i + 1, x + 2, yy + 1.85, 1.85);
      let t = DU[i].ad; if (gen(t, 7.8, "d") > cw - 7) { while (gen(t + "…", 7.8, "d") > cw - 7) t = t.slice(0, -1).trimEnd(); t += "…"; } yaz(t, x + 5.2, yy, { s: 7.8 });
    }

    /* 2. sayfa: seçilen görünüm */
    if (gorunum !== "yok") {
      haber(gorunum === "uydu" ? "Uydu görüntüsü ekleniyor…" : "Sade harita çiziliyor…");
      y = basla(true, gorunum === "uydu" ? "Uydu görüntüsünde rota" : "Sade haritada rota");
      y = yaz(gorunum === "uydu" ? "Numaralar durak sırasıdır. Düz çizgi yürüyüş yolunu, noktalı çizgi taşıtla geçilen arayı gösterir." : "Yazıcı dostu, az mürekkep harcayan harita. Numaralar durak sırasıdır; noktalı çizgi taşıtla geçilen aradır.", KENAR, y, { s: 8.5, c: GRI }) + 2.5;
      await harita(KENAR, y, EN, ALT - 4.8 - y, gorunum);
    }

    /* 3. sayfa: ulaşım */
    haber("Ulaşım ve duraklar yazılıyor…");
    y = basla(true, "Ulaşım");
    const bas = (t, yy) => yaz(t, KENAR, yy, { s: 11, y: "b" }) + 1.4;
    const sigar = (h, t) => { if (y + h > ALT) y = basla(true, t || "Ulaşım (devam)"); };
    const ilk = nokta[0], sonP = DU[n - 1].p, enY = (p) => yakin(p, 1700).slice(0, 2).map((x) => `${istAd(x.ad)} (${hatKod(x.hat)}) durağından yaklaşık ${yuruDk(x.m)} dk yürüyüş`).join(" ya da ");
    const ucu = rota ? [["Başlangıç", duzYazi(rota.how.start)], ["Rota boyunca", duzYazi(rota.how.along)], ["Dönüş", duzYazi(rota.how.back)]]
      : [["Başlangıç", enY(DU[0].p) || "Yakında raylı hat durağı görünmüyor; otobüs ya da taksiyle gidilir."], ["Rota boyunca", tasitN ? `${n} durağın arasında ${tasitN} uzun ara var; bunlar taşıtla geçilir. Kalanı yürünür.` : n < 2 ? "Rotada tek durak var." : "Durakların arası yürünerek geçilir."], ["Dönüş", enY(sonP) || "Son durağın yakınında raylı hat durağı görünmüyor; otobüs ya da taksiyle dönülür."]];
    const uw = (EN - 6) / 3, ul = ucu.map((u) => bol(u[1], 8.4, "d", uw - 7)), uh = Math.max(...ul.map((l) => l.length)) * 8.4 * LH + 10.5;
    ucu.forEach((u, i) => { const x = KENAR + i * (uw + 3); kutu(x, y, uw, uh, ACIK); yaz(u[0], x + 3.5, y + 2.6, { s: 9, y: "k" }); yaz(ul[i], x + 3.5, y + 7.4, { s: 8.4 }); });
    y += uh + 4;
    if (rota) for (const t of rota.tip) { const l = bol(duzYazi(t).replace(/^İpucu /, "İpucu: "), 8.4, "d", EN - 5); cizgi(KENAR + 0.4, y + 0.4, KENAR + 0.4, y + l.length * 8.4 * LH, ALTIN, 0.8); y = yaz(l, KENAR + 3.5, y, { s: 8.4, c: GRI }) + 3; }

    const mrk = ["Taksim", "Eminönü", "Üsküdar", "Yenikapı", "Topkapı"].map((m) => [m, olc(ist(m), DU[0].p) < 700 ? "yuru" : ulas(m, DU[0].p, rota && rota.varis)]).filter((m) => m[1]);
    if (mrk.length) {
      y = bas("İlk durağa nereden, nasıl?", y + 1);
      for (const [m, u] of mrk) {
        const l = bol(u === "yuru" ? "Yürüyerek gidilir." : hatYaz(u) + `, sonra ${yuruDk(u.yuru)} dk yürüyüş`, 8.6, "d", EN - 56), h = Math.max(5.6, l.length * 8.6 * LH + 1.8);
        yaz(m, KENAR, y + 0.9, { s: 8.6, y: "k" }); yaz(l, KENAR + 27, y + 0.9, { s: 8.6 }); yaz("≈ " + fmtDk(u === "yuru" ? yuruDk(olc(ist(m), DU[0].p) * 1.3) : Math.ceil(u.dk / 5) * 5), KENAR + EN, y + 0.9, { s: 8.6, y: "k", a: "right" });
        y += h; cizgi(KENAR, y, KENAR + EN, y);
      }
      y = yaz("Süreler bekleme ve yürüyüş dahil kaba tahmindir. Otobüs ve vapur hesaba katılmaz.", KENAR, y + 1.4, { s: 7, c: GRI }) + 3.5;
    }

    if (is.ara.length) {
      y = bas("Duraktan durağa", y);
      const w2 = (EN - 6) / 2, adN = (i) => { const k = i - (is.bas ? 1 : 0); return k < 0 || k >= n ? "B" : k + 1; }, adT = (i) => { const k = i - (is.bas ? 1 : 0); return k < 0 || k >= n ? "Başlangıç" : DU[k].ad; };
      const satirlar = is.ara.map((s, i) => {
        const a = nokta[i], b = nokta[i + 1], u = s.tasit ? ulas(a, b) : null;
        const t = s.tasit ? (u ? hatYaz(u) + ` · ≈ ${fmtDk(Math.ceil(u.dk / 5) * 5)}` : `Taşıtla ${fmtD(olc(a, b) * 1.3)} · otobüs ya da taksi`) : s.d < 20 ? "Aynı yerde" : `Yürüyerek ${fmtD(s.d)} · ${yuruDk(s.d)} dk`;
        const l1 = bol(adT(i + 1), 8.3, "k", w2 - 17), l2 = bol(t, 8, "d", w2 - 17);
        return { i, s, l1, l2, h: (l1.length * 8.3 + l2.length * 8) * LH + 2.4, url: `https://www.google.com/maps/dir/?api=1&origin=${a.join(",")}&destination=${b.join(",")}&travelmode=${s.tasit ? "transit" : "walking"}` };
      });
      // İki sütun; bir sütun dolunca öbürüne, o da dolunca yeni sayfaya geçilir.
      let k = 0;
      while (k < satirlar.length) {
        if (ALT - y < 22) y = basla(true, "Ulaşım (devam)");
        const hedef = sutunBoy(satirlar.slice(k).map((s) => s.h), ALT - y); let en = y;
        for (const x of [KENAR, KENAR + w2 + 6]) { let yy = y; while (k < satirlar.length && yy + satirlar[k].h <= y + hedef) {
          const q = satirlar[k++]; rozet(adN(q.i), x + 2.4, yy + 3, 2.2); yaz("→", x + 6.4, yy + 1.1, { s: 8, a: "center", c: GRI }); rozet(adN(q.i + 1), x + 10.4, yy + 3, 2.2);
          const t = yaz(q.l1, x + 15, yy + 0.9, { s: 8.3, y: "k" }); yaz(q.l2, x + 15, t, { s: 8, c: q.s.tasit ? MAVI : GRI }); P.link(x, yy, w2, q.h, { url: q.url }); yy += q.h; cizgi(x, yy, x + w2, yy); } en = Math.max(en, yy); }
        y = en;
      }
      y = yaz(`Satıra dokununca Google Haritalar’da yol tarifi açılır. ${kacak ? "Sokak yolu alınamayan aralarda mesafe tahmindir. " : ""}Taşıt süreleri bekleme payıyla kaba tahmindir.`, KENAR, y + 1.4, { s: 7, c: GRI, w: EN }) + 3.5;
    }
    { const u = V.ucret.filter((r) => /^(Tam biniş|1\. aktarma|Temassız|Marmaray|İstanbulkart kart)/.test(r[0])), l = [u, V.sefer], w2 = (EN - 6) / 2, h = Math.max(u.length, V.sefer.length) * 4.6 + 12.5;
      sigar(h + 4);
      [["Ücretler · " + V.tarih, 0], ["Sefer saatleri", 1]].forEach(([t, i]) => { const x = KENAR + i * (w2 + 6); let yy = yaz(t, x, y, { s: 9.5, y: "b" }) + 1; for (const r of l[i]) { yaz(r[0], x, yy + 0.5, { s: 7.8, c: GRI }); yaz(r[1], x + w2, yy + 0.5, { s: 7.8, y: "k", a: "right" }); yy += 4.6; cizgi(x, yy, x + w2, yy); } });
      yaz("Ücret, saat ve seferler değişebilir; yola çıkmadan önce İstanbulkart uygulamasından ya da ALO 153’ten doğrulayın.", KENAR, y + h - 4, { s: 7, c: GRI }); y += h; }

    /* 4. sayfa: duraklar */
    y = basla(true, "Duraklar");
    y = yaz("Gezdikçe kutuyu işaretleyin. Durağın adına dokununca haritada açılır." + (is.gun ? ` Saatler ${temiz(is.gun)} planına göre tahminî varıştır.` : ""), KENAR, y, { s: 8.5, c: GRI }) + 3;
    const w2 = (EN - 8) / 2, ic = w2 - 9;
    const kart = DU.map((d, i) => ({ i, d, a: bol(d.ad, 9.4, "b", ic - 6), y: bol([d.tur, d.yer].filter(Boolean).join(" · ") + (d.yak ? " · konum yaklaşık" : ""), 7.8, "d", ic), c: bol(d.acik, 8, "d", ic), s: d.saat ? bol(d.saat, 7.8, "k", ic) : [], v: [is.varis && is.varis[i] ? "Varış ≈ " + is.varis[i] : "", (is.uyari && is.uyari[i]) || ""].filter(Boolean).join(" · ") }));
    // "r.a." gibi kısaltma adın son satırına sığmıyorsa kendi satırına iner.
    for (const k of kart) { k.hx = k.d.hon ? gen(k.a[k.a.length - 1], 9.4, "b") + 1.5 : 0; if (k.d.hon && k.hx + gen(k.d.hon, 8.4, "d") > ic - 6) { k.a.push(""); k.hx = 0; } }
    for (const k of kart) k.h = (k.a.length * 9.4 + k.y.length * 7.8 + k.c.length * 8 + k.s.length * 7.8 + (k.v ? 7.8 : 0)) * LH + 6.4;
    let k = 0, son = y;
    while (k < kart.length) {
      if (k) { y = basla(true, "Duraklar (devam)"); }
      const hedef = sutunBoy(kart.slice(k).map((c) => c.h), ALT - y); son = y;
      for (const x of [KENAR, KENAR + w2 + 8]) { let yy = y; while (k < kart.length && (yy + kart[k].h <= y + hedef || yy === y)) {
        const c = kart[k++]; rozet(c.i + 1, x + 3, yy + 3.4, 3); P.setDrawColor(GRI); P.setLineWidth(0.3); P.roundedRect(x + w2 - 4, yy + 1.2, 3.6, 3.6, 0.7, 0.7, "S");
        let t = yaz(c.a, x + 9, yy + 1, { s: 9.4, y: "b" }); P.link(x, yy, w2 - 6, t - yy, { url: "https://www.google.com/maps/search/?api=1&query=" + c.d.p.join(",") });
        if (c.d.hon) yaz(c.d.hon, x + 9 + c.hx, t - 9.4 * LH + 0.35, { s: 8.4, c: GRI });
        t = yaz(c.y, x + 9, t + 0.3, { s: 7.8, c: GRI }); t = yaz(c.c, x + 9, t + 0.7, { s: 8 }); if (c.s.length) t = yaz(c.s, x + 9, t + 0.7, { s: 7.8, y: "k", c: MAVI }); if (c.v) t = yaz(c.v, x + 9, t + 0.2, { s: 7.8, y: "k" });
        yy += c.h; cizgi(x, yy - 1.4, x + w2, yy - 1.4); } son = Math.max(son, yy); }
    }
    if (ALT - son > 34) { let yy = yaz("Notlarım", KENAR, son + 3, { s: 11, y: "b" }) + 7; for (let i = 0; i < 12 && yy < ALT - 1; i++, yy += 8) cizgi(KENAR, yy, KENAR + EN, yy, "#C3CEDD", 0.2); }

    const N = P.getNumberOfPages();
    for (let i = 1; i <= N; i++) { P.setPage(i); cizgi(KENAR, 286, KENAR + EN, 286); bagla("ziyaretrehberim.com", KENAR, 287.2, TAM, { s: 7.2 }); yaz("Süreler ve mesafeler yaklaşıktır.", KENAR + EN / 2, 287.2, { s: 7.2, c: GRI, a: "center" }); yaz(`${i} / ${N}`, KENAR + EN, 287.2, { s: 7.2, y: "k", a: "right" }); }
    return { blob: P.output("blob"), sayfa: N, dosya: "ziyaret-rehberim-" + (ad.toLocaleLowerCase("tr").replace(/[çğıöşüâîû]/g, (c) => ({ ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" }[c])).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48).replace(/-+$/, "") || "rota") + ".pdf" };
  }

  /* ——— Seçim kutusu ——— */
  const CSS = `.zrb{width:min(460px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto;border:0;border-radius:18px;padding:0;margin:auto;background:#fff;color:#0F2A4F;font:400 15px/1.45 Inter,"Segoe UI",system-ui,sans-serif;box-shadow:0 30px 80px -20px rgba(10,28,60,.45)}
.zrb::backdrop{background:rgba(12,28,56,.45)}.zrb *{box-sizing:border-box}.zrb form{padding:22px 22px 0;margin:0}.zrb .taban{position:sticky;bottom:0;margin:18px -22px 0;padding:12px 22px 16px;background:#fff;border-top:1px solid #E3EAF3}
.zrb h2{margin:0 40px 4px 0;font:800 1.25rem/1.2 "Plus Jakarta Sans","Segoe UI",system-ui,sans-serif;letter-spacing:-.02em;color:#0F2A4F}.zrb p{margin:0;color:#4A5870;font-size:.9rem}.zrb .zrb-x+p{margin-right:44px}
.zrb .zrb-x{position:absolute;top:12px;right:12px;width:44px;height:44px;border:0;border-radius:50%;background:none;color:#0F2A4F;display:grid;place-items:center;cursor:pointer}.zrb .zrb-x:hover{background:#EEF3FB}.zrb .zrb-x svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}
.zrb label.ad{display:block;margin-top:16px;font-weight:650;font-size:.88rem}.zrb input[type=text]{display:block;width:100%;margin-top:6px;padding:11px 13px;border:1px solid #C5D0E0;border-radius:10px;font:inherit;font-size:16px;color:inherit;background:#fff}
.zrb fieldset{border:0;padding:0;margin:16px 0 0}.zrb legend{padding:0;margin-bottom:8px;font-weight:650;font-size:.88rem}
.zrb .sec{display:flex;gap:12px;align-items:center;padding:11px 13px;border:1px solid #D5DEEA;border-radius:12px;cursor:pointer}.zrb .sec+.sec{margin-top:8px}.zrb .sec:has(input:checked){border-color:#2459B8;background:#F1F6FF;box-shadow:inset 0 0 0 1px #2459B8}
.zrb .sec input{width:19px;height:19px;margin:0;accent-color:#2459B8;flex:none}.zrb .sec b{display:block;font-weight:650}.zrb .sec small{display:block;color:#56637A;font-size:.82rem;line-height:1.35}
.zrb .is{display:flex;flex-wrap:wrap;gap:10px}.zrb .dg{flex:1 1 150px;display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:10px 18px;border-radius:12px;border:1px solid #C5D0E0;background:#fff;color:#0F2A4F;font:700 .95rem/1.2 "Plus Jakarta Sans","Segoe UI",system-ui,sans-serif;text-decoration:none;cursor:pointer}.zrb .dg.ana{background:#2459B8;border-color:#2459B8;color:#fff}.zrb .dg.ana:hover{background:#1D4A9B}.zrb .dg[disabled]{opacity:.65;cursor:progress}
.zrb :focus-visible{outline:3px solid #2459B8;outline-offset:2px}.zrb .hal{margin-top:8px}.zrb .hal:empty{display:none}.zrb .hal.hata{color:#A32A22}.zrb [hidden]{display:none!important}
@media (max-height:640px){.zrb form{padding-top:14px}.zrb fieldset,.zrb label.ad{margin-top:11px}.zrb .sec{padding:7px 12px}.zrb .sec+.sec{margin-top:6px}.zrb .sec small{display:none}.zrb .taban{margin-top:12px;padding:10px 22px 12px}}`;
  let acik = null;
  /* hazirla(): belgeye girecek rotayı döndürür (yap'ın "is" nesnesi). Rota bilgisi en son hâliyle, düğmeye basılınca okunur. adSor: başlığı ziyaretçi değiştirebilir. */
  function ac({ ad, adSor, hazirla }) {
    if (acik) return;
    if (!document.getElementById("zrb-stil")) { const s = document.createElement("style"); s.id = "zrb-stil"; s.textContent = CSS; document.head.append(s); }
    const d = document.createElement("dialog"); d.className = "zrb"; d.setAttribute("aria-labelledby", "zrb-b");
    d.innerHTML = `<form method="dialog"><h2 id="zrb-b">Rotayı belge olarak indir</h2><button class="zrb-x" type="button" aria-label="Kapat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
<p>A4 boyutunda PDF: rota haritası, ulaşım ve duraklar. Telefonunda aç ya da yazıcıdan çıkar.</p>
<label class="ad"${adSor ? "" : " hidden"}>Belgenin başlığı<input type="text" name="ad" maxlength="60" autocomplete="off"></label>
<fieldset><legend>İkinci sayfada ne olsun?</legend>${[["uydu", "Uydu görüntüsü", "Rotan, gerçek uydu görüntüsünün üstünde"], ["sade", "Sade harita", "Yazıcı dostu, az mürekkep harcar"], ["yok", "İkinci harita olmasın", "Belge bir sayfa kısalır"]].map((o, i) => `<label class="sec"><input type="radio" name="gor" value="${o[0]}"${i ? "" : " checked"}><span><b>${o[1]}</b><small>${o[2]}</small></span></label>`).join("")}</fieldset>
<div class="taban"><div class="is"><button class="dg ana" type="submit">Belgeyi hazırla</button><a class="dg ana" data-in hidden>Yeniden indir</a><button class="dg" type="button" data-pay hidden>Paylaş</button></div><p class="hal" role="status" aria-live="polite"></p></div></form>`;
    const $ = (s) => d.querySelector(s), hal = $(".hal"), dg = $('button[type="submit"]'), inn = $("[data-in]"), pay = $("[data-pay]"); let url = "", canli = true;
    $('[name="ad"]').value = ad || "";
    const sifir = () => { if (url) URL.revokeObjectURL(url); url = ""; inn.hidden = pay.hidden = true; dg.hidden = false; hal.textContent = ""; hal.classList.remove("hata"); };
    d.addEventListener("input", sifir);
    d.addEventListener("click", (e) => { if (e.target === d || e.target.closest(".zrb-x")) d.close(); });
    // Bağlantı, indirme başlayana kadar geçerli kalsın diye kutu kapandıktan bir süre sonra bırakılır.
    d.addEventListener("close", () => { canli = false; acik = null; d.remove(); const u = url; setTimeout(() => u && URL.revokeObjectURL(u), 60000); });
    d.addEventListener("submit", async (e) => {
      e.preventDefault(); if (dg.disabled) return; sifir(); dg.disabled = true; for (const i of d.querySelectorAll("input")) i.disabled = true;
      const gor = $('[name="gor"]:checked').value, haber = (t) => { hal.textContent = t; };
      try {
        haber("Yürüyüş yolu alınıyor…"); const is = await hazirla();
        if (adSor) is.ad = $('[name="ad"]').value; if (!is.rid) is.rid = Object.keys(V.rota).find((r) => V.rota[r].k === is.keys.join()) || "";
        is.tarih = new Date().toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
        const s = await yap(is, gor, haber); if (!canli) return;
        url = URL.createObjectURL(s.blob); inn.href = url; inn.download = s.dosya; dg.hidden = true; inn.hidden = false;
        haber(`Belge hazır: ${s.sayfa} sayfa, ${(s.blob.size / 1048576).toFixed(1).replace(".", ",")} MB. İndirme başlamadıysa düğmeye dokun.`);
        const dosya = typeof File === "function" ? new File([s.blob], s.dosya, { type: "application/pdf" }) : null;
        if (dosya && matchMedia("(pointer: coarse)").matches && navigator.canShare && navigator.canShare({ files: [dosya] })) { pay.hidden = false; pay.onclick = () => navigator.share({ files: [dosya], title: is.ad }).catch(() => {}); }
        inn.click(); inn.focus({ preventScroll: true });
      } catch (err) {
        console.warn("belge", err); hal.classList.add("hata"); haber(navigator.onLine === false ? "İnternet bağlantın yok. Harita görüntüsü için bağlantı gerekir." : "Belge hazırlanamadı. Bağlantını kontrol edip yeniden dene" + (gor === "uydu" ? " ya da ikinci sayfa için “Sade harita”yı seç." : "."));
      } finally { dg.disabled = false; for (const i of d.querySelectorAll("input")) i.disabled = false; }
    });
    document.body.append(d); d.showModal(); acik = d;
  }
  return { ac, kapat: () => acik && acik.close(), acikMi: () => !!acik, ulas };
})();
