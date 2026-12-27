globalThis.ZR_YOL_SAKLI = "/a/yuruyus.json?v=2026-12-16.0-65bc4ea1";
/* Yürüyüş yolu: sokakları izleyen yol çizgisi ve dönüş adımları.
   Hazır rotaların bacakları sitede saklıdır (site/yuruyus.json, kaynak/yuru-yol.py üretir); onlar için hiçbir sunucuya sorulmaz.
   Kalan bacakların hesabı, OpenStreetMap verisiyle çalışan açık yol tarifi sunucusunda (FOSSGIS · routing.openstreetmap.de, OSRM "foot" profili) yapılır.
   Sunucuya yalnızca o bacakların uçlarındaki enlem ve boylam gider; hiçbir şey kaydedilmez. Sunucu yanıt vermezse çağıran taraf düz çizgiye döner. */
globalThis.ZR_YOL = (() => {
  "use strict";
  const TABAN = (globalThis.ZR_YOL_TABAN || "https://routing.openstreetmap.de/routed-foot/route/v1/driving/");
  const PARCA = 24, SURE = 14000, HIZ = 75; // dakikada 75 m (4,5 km/sa): sitedeki sürelerle aynı ölçü
  const mem = new Map(), bekleyen = new Map();
  // Hesaplanan her bacak (iki nokta arası) ayrıca tutulur: durak çıkarınca ya da sıra değişince bilinen bacaklar yeniden istenmez.
  // "İnternetsiz kullanıma hazırla" denirse duraklar arası bacaklar bu cihaza yazılır (yalnızca durak noktaları; ziyaretçinin konumu yazılmaz).
  const DEPO = "zr.cevrimdisi.1", bacak = new Map();
  try { for (const [k, l] of (JSON.parse(localStorage.getItem(DEPO) || "null") || {}).yol || []) bacak.set(k, l); } catch (e) {}
  const k5 = (p) => (+p[0]).toFixed(5) + "," + (+p[1]).toFixed(5);
  const anahtar = (pts) => pts.map(k5).join(";");
  const R = 6371000, rad = Math.PI / 180;
  const olc = (a, b) => { const x = (b[1] - a[1]) * rad * Math.cos(((a[0] + b[0]) / 2) * rad), y = (b[0] - a[0]) * rad; return Math.hypot(x, y) * R; };

  const YON = { left: "Sola dön", right: "Sağa dön", "slight left": "Hafif sola dön", "slight right": "Hafif sağa dön", "sharp left": "Keskin sola dön", "sharp right": "Keskin sağa dön", uturn: "Geri dön" };
  const SIMGE = { left: "sol", right: "sag", "slight left": "sol", "slight right": "sag", "sharp left": "sol", "sharp right": "sag", uturn: "geri", straight: "duz" };
  function adim(st) {
    const m = st.maneuver || {}, t = m.type || "", mod = m.modifier || "", ad = (st.name || "").trim();
    let tx, k = SIMGE[mod] || "duz";
    if (t === "depart") { tx = ad ? ad + " üzerinden yürümeye başla" : "Yürümeye başla"; k = "basla"; }
    else if (t === "arrive") { tx = "Durağa vardın"; k = "var"; }
    else if (/roundabout|rotary/.test(t)) { tx = ad ? "Kavşaktan " + ad + " yönüne geç" : "Kavşaktan geç"; k = "duz"; }
    else if (t === "new name" || t === "continue" || t === "notification" || mod === "straight" || !YON[mod]) { tx = ad ? ad + " boyunca devam et" : "Düz devam et"; k = "duz"; }
    else {
      const on = t === "end of road" ? "Yolun sonunda " : t === "fork" ? "Ayrımda " : "";
      const y = on ? YON[mod].charAt(0).toLocaleLowerCase("tr") + YON[mod].slice(1) : YON[mod];
      tx = on + y + (ad ? ": " + ad : "");
    }
    return { t: tx, d: st.distance || 0, k, ad };
  }
  // Çok kısa adımlar ve art arda gelen aynı "devam et" satırları birleştirilir; okunur bir tarif kalır.
  function sadelestir(list) {
    const out = [];
    for (const a of list) {
      if (a.k === "var") continue;
      const son = out[out.length - 1];
      if (son && ((a.k === "duz" && son.ad === a.ad) || (a.d < 7 && a.k === "duz"))) { son.d += a.d; continue; }
      if (son && son.d < 7 && son.k !== "basla") { a.d += son.d; out[out.length - 1] = a; continue; }
      out.push({ ...a });
    }
    return out;
  }

  // Bir bacağın çizgisi (hat) ve adımları (ham), iki durağın kendisine bağlanır. Sunucudan ve sitedeki dosyadan gelen bacaklar aynı kuraldan geçer.
  function bagla(a, b, hat, ham, d) {
    const A = [+a[0], +a[1]], B = [+b[0], +b[1]]; if (!hat.length) hat.push(A, B);
    const bas = olc(a, hat[0]), son = olc(hat[hat.length - 1], b), duz = olc(a, b);
    // İki durak birbirine, bağlandıkları sokaklardan daha yakınsa (aynı avlu, aynı hazire, aynı yapı) sokağa çıkıp geri dönülmez; doğrudan bağlanır.
    if (duz < bas + son) return { d: duz, pts: [A, B], adim: [] };
    // Durak yoldan içerideyse (avlu, hazire) çizgi durağın kendisine kadar uzatılır.
    if (bas > 4) { hat.unshift(A); for (const ad of ham) ad.i++; }
    if (son > 4) hat.push(B);
    return { d: d + (bas > 4 ? bas : 0) + (son > 4 ? son : 0), pts: hat, adim: sadelestir(ham) };
  }

  /* Sitede saklı bacaklar. Dosya ilk gerektiğinde bir kez iner; inmezse bacaklar eskisi gibi sunucudan istenir. Bacağın anahtarı iki durağın konumudur:
     bir durağın yeri ya da sırası değişirse eski bacak kendiliğinden kullanılmaz olur. */
  const SAKLI = globalThis.ZR_YOL_SAKLI || "", sakli = { v: null, is: null, leg: new Map() };
  function yukle() {
    if (sakli.v || !SAKLI) return Promise.resolve();
    return sakli.is || (sakli.is = fetch(SAKLI, { credentials: "omit" }).then((r) => { if (!r.ok) throw 0; return r.json(); }).then((j) => { if (j && j.bacak && j.ad) sakli.v = j; }).catch(() => { sakli.is = null; }));
  }
  function coz(t) {
    const L = [], son = [0, 0]; let i = 0;
    while (i < t.length) { for (let k = 0; k < 2; k++) { let s = 0, v = 0, c; do { c = t.charCodeAt(i++) - 63; v |= (c & 31) << s; s += 5; } while (c >= 32); son[k] += v & 1 ? ~(v >> 1) : v >> 1; } L.push([son[0] / 1e5, son[1] / 1e5]); }
    return L;
  }
  function sitede(a, b) {
    const k = k5(a) + ";" + k5(b), x = sakli.v && sakli.v.bacak[k]; if (!x) return null;
    if (!sakli.leg.has(k)) sakli.leg.set(k, bagla(a, b, coz(x[1]), x[2].map(([type, modifier, ad, m, i]) => ({ ...adim({ maneuver: { type, modifier }, name: sakli.v.ad[ad] || "", distance: m }), i })), x[0]));
    return sakli.leg.get(k);
  }

  async function iste(pts, signal) {
    const url = TABAN + pts.map((p) => (+p[1]).toFixed(6) + "," + (+p[0]).toFixed(6)).join(";") + "?overview=false&steps=true&geometries=geojson&continue_straight=false";
    const ctl = new AbortController(), zaman = setTimeout(() => ctl.abort(), SURE);
    if (signal) signal.addEventListener("abort", () => ctl.abort(), { once: true });
    try {
      const r = await fetch(url, { signal: ctl.signal, credentials: "omit", referrerPolicy: "strict-origin-when-cross-origin" });
      if (!r.ok) throw new Error("http " + r.status);
      const j = await r.json();
      if (!j || j.code !== "Ok" || !j.routes || !j.routes[0]) throw new Error("yanit");
      return j.routes[0].legs.map((lg, i) => {
        // Her adımın çizgi üzerindeki yeri (i: adımın başladığı noktanın sırası) saklanır; "şu kadar metre sonra dön" hesabı bundan yapılır.
        const hat = [], ham = [];
        for (const st of lg.steps || []) {
          let ilk = -1;
          for (const c of (st.geometry && st.geometry.coordinates) || []) { const q = [c[1], c[0]], s = hat[hat.length - 1]; if (!s || s[0] !== q[0] || s[1] !== q[1]) hat.push(q); if (ilk < 0) ilk = hat.length - 1; }
          const ad = adim(st); ad.i = ilk < 0 ? Math.max(0, hat.length - 1) : ilk; ham.push(ad);
        }
        return bagla(pts[i], pts[i + 1], hat, ham, lg.distance || 0);
      });
    } finally { clearTimeout(zaman); }
  }

  /* pts: [[enlem, boylam], …] (en az iki nokta). Sonuç: { d, legs: [{ d, pts, adim: [{ t, d, k, ad, i }] }] } */
  function yol(pts, { signal } = {}) {
    if (!pts || pts.length < 2) return Promise.resolve({ d: 0, legs: [] });
    const key = anahtar(pts);
    if (mem.has(key)) return Promise.resolve(mem.get(key));
    if (bekleyen.has(key)) return bekleyen.get(key);
    const is = (async () => {
      const bul = () => pts.slice(1).map((b, i) => parca(pts[i], b));
      let legs = bul(); if (!legs.every(Boolean)) { await yukle(); legs = bul(); }
      // Yalnızca bilinmeyen bacaklar sunucuya sorulur; art arda gelenler tek istekte gider.
      for (let i = 0; i < legs.length; i++) {
        if (legs[i]) continue;
        let j = i + 1; while (j < legs.length && !legs[j] && j - i < PARCA) j++;
        (await iste(pts.slice(i, j + 1), signal)).forEach((l, k) => { legs[i + k] = l; bacak.set(k5(pts[i + k]) + ";" + k5(pts[i + k + 1]), l); });
      }
      while (bacak.size > 400) bacak.delete(bacak.keys().next().value);
      const sonuc = { d: legs.reduce((s, l) => s + l.d, 0), legs };
      mem.set(key, sonuc); if (mem.size > 40) mem.delete(mem.keys().next().value);
      return sonuc;
    })();
    bekleyen.set(key, is);
    is.then(() => bekleyen.delete(key), () => bekleyen.delete(key));
    return is;
  }
  const parca = (a, b) => sitede(a, b) || bacak.get(k5(a) + ";" + k5(b)) || null;
  // Bütün bacakları bilinen rota sunucuya sorulmadan kurulur.
  function hazir(pts) {
    const m = mem.get(anahtar(pts)); if (m) return m;
    const legs = pts.slice(1).map((b, i) => parca(pts[i], b));
    return legs.length && legs.every(Boolean) ? { d: legs.reduce((s, l) => s + l.d, 0), legs } : null;
  }
  // Sunucuya ulaşılamayınca: bilinen bacaklar yol olarak, kalanı düz çizgi olarak döner. Hiçbiri bilinmiyorsa null.
  function kismi(pts) {
    let var_ = 0; const legs = pts.slice(1).map((b, i) => { const l = parca(pts[i], b); if (l) { var_++; return l; } return { d: olc(pts[i], b) * 1.3, pts: [[+pts[i][0], +pts[i][1]], [+b[0], +b[1]]], adim: [], duz: true }; });
    return var_ ? { d: legs.reduce((s, l) => s + l.d, 0), legs } : null;
  }
  function sakla(pts, rota) {
    const yol = []; for (let i = 0; i < pts.length - 1; i++) { const l = parca(pts[i], pts[i + 1]); if (l) yol.push([k5(pts[i]) + ";" + k5(pts[i + 1]), l]); }
    try { localStorage.setItem(DEPO, JSON.stringify({ t: Date.now(), rota, yol })); return true; } catch (e) { return false; }
  }
  const saklanan = () => { try { return JSON.parse(localStorage.getItem(DEPO) || "null"); } catch (e) { return null; } };
  const dk = (m) => Math.max(1, Math.round(m / HIZ));
  const SERVIS = { ad: "OpenStreetMap yol tarifi (FOSSGIS)", adres: "routing.openstreetmap.de" };
  return { yol, yukle, hazir, parca, kismi, sakla, saklanan, anahtar, olc, dk, SERVIS };
})();
