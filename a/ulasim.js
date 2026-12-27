/* Ulaşım sayfasının yol bulucusu: site/ulasim-ag.json içindeki hatlardan "nereden bin, nerede in" cevabını hesaplar.
   Yalnızca Ulaşım sayfasında yüklenir; ekranı ve haritayı site/site.js (ulasim) çizer. */
globalThis.ZR_ULASIM = (() => {
  const YAYA = 75, SAPMA = 1.3, AKTARMA_M = 420, AKTARMA_CEZA = 5;
  const GIRIS = { metro: 3, tren: 3, funikuler: 1, metrobus: 2, tramvay: 0.5, otobus: 0.5, vapur: 1 }; // istasyona inip çıkma payı (dk)
  const DURUS = { metro: 0.5, tren: 0.6, funikuler: 0, metrobus: 0.4, tramvay: 0.6, otobus: 0.6, vapur: 1.5 };
  const m = (a, b) => Math.hypot((a[0] - b[0]) * 111200, (a[1] - b[1]) * 83900);
  const yuru = (d) => (d * SAPMA) / YAYA;
  const yorgun = (d) => yuru(d) + Math.max(0, yuru(d) - 8); // sekiz dakikadan uzun yürüyüş seçimde iki kat sayılır (gösterilen süreye girmez)

  /* Yürünemeyen sular: Haliç (Atatürk Köprüsü'nün yukarısı) ve Boğaz. Kuş uçuşu yakın görünen karşı kıyı durakları elenir. */
  const SU = [[[41.0272, 28.9615], [41.0325, 28.9535], [41.0375, 28.9475], [41.0428, 28.9415], [41.0480, 28.9390], [41.0530, 28.9425], [41.0590, 28.9465]], [[41.0050, 28.9950], [41.0200, 28.9930], [41.0320, 29.0030], [41.0400, 29.0150], [41.0480, 29.0320]]];
  const yon = (a, b, c) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]));
  const suGecer = (a, b) => SU.some((l) => l.some((p, i) => i && yon(a, b, l[i - 1]) !== yon(a, b, p) && yon(l[i - 1], p, a) !== yon(l[i - 1], p, b)));

  function coz(s) { // Google çoklu çizgi biçimi
    const p = []; let i = 0, a = 0, b = 0;
    const al = () => { let k = 0, r = 0, c; do { c = s.charCodeAt(i++) - 63; r |= (c & 31) << k; k += 5; } while (c >= 32); return r & 1 ? ~(r >> 1) : r >> 1; };
    while (i < s.length) { a += al(); b += al(); p.push([a / 1e5, b / 1e5]); }
    return p;
  }

  function kur(HAT) {
    const D = [], HB = {}; // D: bütün duraklar {kod, i, ad, p}; HB: hattın ilk durağının sırası
    for (const kod in HAT) { HB[kod] = D.length; HAT[kod].d.forEach((d, i) => D.push({ kod, i, ad: d[0], p: [d[1], d[2]] })); }
    const cizgi = {}, ara = (kod, i) => (cizgi[kod + i] = cizgi[kod + i] || coz(HAT[kod].y[i]));
    const boy = (p) => { let t = 0; for (let i = 1; i < p.length; i++) t += m(p[i - 1], p[i]); return t; };
    const sure = (kod, i) => boy(ara(kod, i)) / HAT[kod].hiz + DURUS[HAT[kod].tur];
    const yakin = D.map((a, x) => { const l = []; D.forEach((b, y) => { if (a.kod !== b.kod && Math.abs(a.p[0] - b.p[0]) < 0.004) { const d = m(a.p, b.p); if (d < AKTARMA_M && !suGecer(a.p, b.p)) l.push([y, d]); } }); return l; });
    const binis = (kod) => GIRIS[HAT[kod].tur] + HAT[kod].bekle;

    /* Aynı iki durak arasında işleyen öteki hatlar: "87 ya da 28" */
    const ortak = (kod, a, b) => Object.keys(HAT).filter((k) => k !== kod && HAT[k].tur === HAT[kod].tur && HAT[k].tur !== "vapur" && [a, b].every((x) => HAT[k].d.some((d) => d[0] === x[0] && m([d[1], d[2]], x[1]) < 160)));

    function bul(bas, hedef, yasak = new Set()) {
      const dogrudan = m(bas, hedef);
      let giris = D.map((d, x) => [x, m(bas, d.p)]).filter((g) => !yasak.has(D[g[0]].kod) && !suGecer(bas, D[g[0]].p)).sort((a, b) => a[1] - b[1]);
      const uzak = giris[0][1] > 1500; giris = uzak ? giris.slice(0, 6) : giris.filter((g) => g[1] < 1500);
      const N = D.length, G = new Map(), once = new Map(), bitti = new Set(); let en = null; // x: durakta bindi, x + N: en az bir durak gitti
      for (const [x, d] of giris) { G.set(x, yorgun(d) * 1.15 + binis(D[x].kod)); once.set(x, { tur: "ilk", d }); }
      for (;;) {
        let u = -1, g = Infinity; for (const [k, v] of G) if (!bitti.has(k) && v < g) { g = v; u = k; }
        if (u < 0 || (en && g > en.g)) break;
        bitti.add(u); const k = u % N, gitti = u >= N, s = D[k], son = m(s.p, hedef);
        if (gitti && son < 1700 && !suGecer(s.p, hedef)) { const t = g + GIRIS[HAT[s.kod].tur] + yorgun(son) * 1.15; if (!en || t < en.g) en = { g: t, u, son }; }
        const git = (v, w, e) => { if (g + w < (G.has(v) ? G.get(v) : Infinity)) { G.set(v, g + w); once.set(v, Object.assign({ a: u }, e)); } };
        if (s.i) git(k - 1 + N, sure(s.kod, s.i - 1), { tur: "bin" });
        if (s.i < HAT[s.kod].d.length - 1) git(k + 1 + N, sure(s.kod, s.i), { tur: "bin" });
        if (gitti) for (const [v, d] of yakin[k]) if (!yasak.has(D[v].kod)) git(v, GIRIS[HAT[s.kod].tur] + yorgun(d) + binis(D[v].kod) + AKTARMA_CEZA, { tur: "gec", d });
      }
      if (!en || (!suGecer(bas, hedef) && yuru(dogrudan) <= Math.max(14, Math.min(en.g - 4, 25)))) return { yuru: true, d: dogrudan * SAPMA, dk: Math.round(yuru(dogrudan)), cizgi: [bas, hedef] };
      const zincir = []; for (let k = en.u; k != null; k = once.get(k).a) zincir.unshift([k, once.get(k)]);
      const adim = []; let dk = 0;
      const yaya = (a, b, d, ad, tur) => { adim.push({ tur, d: d * SAPMA, dk: Math.max(1, Math.round(yuru(d))), ad, cizgi: [a, b] }); dk += yuru(d); };
      for (const [k, e] of zincir) {
        const s = D[k % N];
        if (e.tur === "bin") {
          const b = adim[adim.length - 1], x = D[e.a % N].i;
          const c = ara(s.kod, Math.min(x, s.i)); b.cizgi = b.cizgi.concat(s.i > x ? c : c.slice().reverse()); b.b = s.ad; b.bp = s.p; b.n++; b.yon = s.i > x ? 1 : -1; b.dk += sure(s.kod, Math.min(x, s.i));
          continue;
        }
        const bas2 = adim[adim.length - 1];
        if (e.tur === "ilk") { if (e.d > 60) yaya(bas, s.p, e.d, s.ad, "yuru"); } else { dk += GIRIS[HAT[bas2.kod].tur]; yaya(bas2.bp, s.p, e.d, s.ad, "gec"); }
        dk += binis(s.kod); adim.push({ tur: "bin", kod: s.kod, a: s.ad, ap: s.p, n: 0, dk: 0, cizgi: [] });
      }
      for (const b of adim) if (b.tur === "bin") { dk += b.dk; b.dk = Math.max(1, Math.round(b.dk)); b.uc = (HAT[b.kod].uc || {})[b.yon] || HAT[b.kod].d[b.yon > 0 ? HAT[b.kod].d.length - 1 : 0][0]; b.ortak = ortak(b.kod, [b.a, b.ap], [b.b, b.bp]); }
      const s = D[en.u % N]; dk += GIRIS[HAT[s.kod].tur]; yaya(s.p, hedef, en.son, null, "son");
      return { adim, dk: Math.round(dk), aktarma: adim.filter((a) => a.tur === "bin").length - 1, uzak };
    }

    /* En iyi yol ve ondan farklı bir ikinci seçenek (yolun en uzun bölümünü taşıyan hat olmadan) */
    function yollar(bas, hedef) {
      const l = [bul(bas, hedef)], ana = l[0];
      if (ana.yuru) return l;
      const uzun = ana.adim.filter((a) => a.tur === "bin").sort((a, b) => b.dk - a.dk)[0], iki = bul(bas, hedef, new Set([uzun.kod, ...uzun.ortak]));
      if (!iki.yuru && !iki.uzak && iki.dk <= ana.dk * 1.5 + 6 && iki.aktarma <= ana.aktarma + 1) l.push(iki);
      return l;
    }
    return { bul, yollar, duraklar: D };
  }
  return { kur };
})();
