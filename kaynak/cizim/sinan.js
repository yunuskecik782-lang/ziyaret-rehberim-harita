"use strict";
/* Mimar Sinan'ın küçük camileri ile Eyüp Sultan. Düzen yapilar.js ile aynı. */
const P = require("./parca.js"), C = require("./cami.js"), { PI, TAU, kubbe, kasnak, minare, cinar, servi, zemin, goz, gozler, silme, kemerler, ara } = P;
module.exports = (Y) => {
/* küçük kubbeli oda dizisi; önünde (yerel +z) revak. n oda, b oda eni, e derinlik */
function hucreler(S, x, z, r, n, o = {}) {
  const { b = 4.2, e = 4.6, y = 0, h = 4.6, rk = 1.5, rv = 2.8 } = o, w = n * b;
  S.yer(x, y, z, r, () => {
    const k = S.blok(0, -1, -e / 2, w, h + 1, e, { ust: "kursun" }); gozler(S, k.arka, n, 2.2, 1.1, 1.8, "dik", { alin: 1 }); gozler(S, k.on, n, 1.1, 1.3, 2.9, "yuv", { ton: "golgelik" }); for (const c of [k.sag, k.sol]) gozler(S, c, 1, 2.2, 1.1, 1.8, "dik"); silme(S, 0, h - .25, -e / 2, w, e, .2, .35);
    for (let i = 0; i < n; i++) { const X = -w / 2 + (i + .5) * b; S.torna(X, h, -e / 2, [[rk * 1.1, 0], [rk * 1.1, .5]], 8, { duz: 1 }); kubbe(S, X, h + .45, -e / 2, rk, { yk: .74, dil: 10, etek: 0, al: .9 }); if (o.baca) S.blok(X, h, -e + .5, .7, 2.4, .7); }
    if (rv) { kemerler(S, [-w / 2, rv], [w / 2, rv], { y: 0, n, hs: h - .85 - (b - .4) * .5, h: h - .5, kal: .5, kol: .4, sr: .2, tip: "yuv", basit: 1, K: 8 }); S.yuz([[-w / 2 - .2, h - .5, rv + .5], [w / 2 + .2, h - .5, rv + .5], [w / 2 + .2, h - .1, 0], [-w / 2 - .2, h - .1, 0]], "kursun"); }
  });
}
/* sekiz sütunlu, geniş saçaklı şadırvan */
function sadirvan(S, x, y, z, r, h) { S.torna(x, y, z, [[r * .8, 0], [r * .8, .8]], 8, { duz: 1 }); S.torna(x, y + .6, z, [[r * .52, 0], [r * .52, h * .5]], 8, { duz: 1 }); for (let i = 0; i < 8; i++) { const a = ((i + .5) * PI) / 4; S.torna(x + Math.cos(a) * r, y, z + Math.sin(a) * r, [[r * .06, 0], [r * .06, h]], 8); } S.torna(x, y + h - .1, z, [[r * 1.42, 0], [r * 1.42, .28], [r * .85, h * .26]], 8, { duz: 1, ton: "kursun" }); kubbe(S, x, y + h + h * .22, z, r * .78, { yk: .72, dil: 14, al: 1.2 }); }

Y.sokollu = { goz: [-66, 50, 104], bak: [0, 0, 12], kur(S) {
  C.cokgen(S, { W: 23, L: 17.4, D: 13, H: 23.6, n: 6, y1: 11.4, a0: 0, eks: [PI / 6, -PI / 6, (5 * PI) / 6, (-5 * PI) / 6], er: .62, eo: .72, kule: .85, nk: 18, yuzpen: 3, satir: [[1.3, 1.4, 2.7, "dik", 4.4, { alin: 1 }], [6.9, 1.2, 2.5, "yuv", 4.4]] });
  S.blok(0, -4.6, 13, 48, 4.6, 52); C.revak(S, { w: 24, z: 8.8, e: 5, h: 7.4, n: 7, orta: .8 }); minare(S, 13.6, 6.8, { h: 36, r: 1.2, ser: [23.4], kaide: 1.85, kursu: 10.4 });
  for (const s of [-1, 1]) { hucreler(S, s * 18.6, 24.4, (-s * PI) / 2, 5, { b: 4.3 }); hucreler(S, s * 11.4, 34.2, PI, 3, { b: 3.9 }); }
  /* dershane: avlu kapısının üstünde yükselir, altından merdivenle geçilir */
  { const z = 35.2, k = S.blok(0, -4.6, z, 9.4, 13, 9.4, { ust: "kursun" }); silme(S, 0, 8.1, z, 9.4, 9.4, .3, .5); gozler(S, k.on, 3, 7.4, 1.3, 2.6, "dik", { alin: 1 }); gozler(S, k.on, 3, 11, .9, 1.3, "yuv"); goz(S, k.on, 4.7, 0, 3.6, 5.6, "siv", { ton: "golgelik", soz: .4 }); for (const c of [k.sag, k.sol]) gozler(S, c, 2, 10, 1.2, 1.7, "yuv"); S.torna(0, 8.5, z, [[4.5, 0], [4.5, 1.2]], 8, { duz: 1, a0: PI / 8, a1: PI / 8 + TAU }); kasnak(S, 0, 9.6, z, 4.1, 1.1, { n: 12, sil: .2 }); kubbe(S, 0, 11.1, z, 3.9, { yk: .78, dil: 22, al: 1.7 }); }
  { const c = S.cephe([-24, -4.6, 39], [24, -4.6, 39], 4.6); for (const [a, b] of [[1, 17], [31, 47]]) gozler(S, c, 4, 0, 2.4, 3.3, "yuv", { a, b }); }
  sadirvan(S, 0, 0, 23, 2.9, 3.5); zemin(S, [[-60, -30], [60, -30], [60, 64], [-60, 64]], -4.6); servi(S, -32, -4.6, 6, 13, 6); servi(S, -29, -4.6, -4, 15, 3); cinar(S, 33, -4.6, 30, 9, 4); cinar(S, -33, -4.6, 34, 7, 8);
} };
Y.rustempasa = { goz: [-52, 34, 104], bak: [0, 0, 4], kur(S) {
  const tb = 6, K = S.blok(0, -1, 5, 40, tb + 1, 38); silme(S, 0, tb - .3, 5, 40, 38, .5, .6);
  for (const c of [K.on, K.sag, K.sol]) { const n = Math.round(c.en / 4.6); gozler(S, c, n, 1, 3.3, 4, "yuv", { ton: "golgelik", soz: .35 }); ara(0, c.en, n, (u) => { goz(S, c, u, 1, 1.5, 2.3, "dik", { d: .04, soz: 0, k: 4 }); S.cizgi([c.p(u - 1.6, 3.6, .04), c.p(u + 1.6, 3.6, .04)], 4, { dunya: 1 }); }); }
  S.yer(0, tb, -3, 0, () => {
    C.cokgen(S, { W: 28, L: 19, D: 15.2, H: 24, n: 8, y1: 10.4, a0: PI / 8, eks: [PI / 4, -PI / 4, (3 * PI) / 4, (-3 * PI) / 4], er: .5, eo: .84, kule: .8, nk: 24, yuzpen: 3, satir: [[1.2, 1.4, 2.7, "dik", 4.4, { alin: 1 }], [6.2, 1.2, 2.4, "yuv", 4.4]] });
    C.revak(S, { w: 24, z: 9.6, e: 5, h: 7.8, n: 5, orta: .6 }); C.sundurma(S, { w: 24, z: 14.8, e: 4.6, h0: 4.4, h1: 6.6, n: 8, yan: 3.6, boy: 5 }); minare(S, 15.4, 7.4, { h: 38, r: 1.25, ser: [24.6], kaide: 1.9, kursu: 10 });
  });
  zemin(S, [[-60, -40], [60, -40], [60, 60], [-60, 60]], -1); for (const [x, z, w, d, h, r, cu] of [[-34, -6, 12, 10, 9, .05, 1], [-35, -20, 12, 11, 12, -.05], [35, -8, 13, 11, 10, .04], [37, -22, 13, 11, 14, -.06, 1]]) P.ev(S, x, -1, z, w, d, h, r, { cumba: cu });
} };
/* Kılıç Ali Paşa: Ayasofya'yı hatırlatan plan; kıble ekseninde iki yarım kubbe, yanlarda çifte payandalar */
Y.kilicali = { goz: [-60.1, 36, 117], bak: [0, 0, 4], kur(S) {
  C.govde(S, { W: 29, L: 27, D: 12.7, H: 27.4, yr: 2, galeri: 0, y1: 10.8, y2: 14.4, yanK: 0, cr: 0, kule: .16, nk: 24, sira: [[5, .1, .26], [3, .48, .24]], satir: [[1.3, 1.5, 2.8, "dik", 4.4, { alin: 1 }], [6.4, 1.3, 2.6, "yuv", 4.4]] });
  for (const s of [-1, 1]) for (const t of [-1, 1]) { const k = S.blok(s * 9.6, 10, t * 7, 5.4, 6.6, 2.2, { ust: null }); for (const c of [k.on, k.arka]) goz(S, c, 2.7, 1.6, 1.1, 2.4, "yuv"); S.yer(s * 9.6, 16.6, t * 7, 0, () => P.besik(S, 0, 0, 0, 5.4, 2.2, 1, .2, "kursun")); }
  for (const s of [-1, 1]) for (const z of [-3.2, 3.2]) { S.torna(s * 11, 10.7, z, [[2.3, 0], [2.3, .6]], 8, { duz: 1 }); kubbe(S, s * 11, 11.2, z, 2.1, { yk: .74, dil: 14, al: 1.1 }); }
  C.revak(S, { w: 27, z: 13.6, e: 5.4, h: 8.2, n: 5, orta: .6 }); C.sundurma(S, { w: 27, z: 19.2, e: 5.2, h0: 4.6, h1: 7.2, n: 10, yan: 2.4, boy: 3.6 }); minare(S, 16.4, 11.6, { h: 42, r: 1.35, ser: [27.6], kaide: 2.1, kursu: 11.4 });
  sadirvan(S, -22, 0, 25, 3.3, 3.8); zemin(S, [[-54, -34], [54, -34], [54, 54], [-54, 54]]); cinar(S, 28, 0, 22, 10, 4); servi(S, -25, 0, -4, 13, 6); servi(S, -28, 0, 3, 10, 3); cinar(S, 29, 0, 2, 8, 8);
} };
/* Şemsi Paşa: deniz +z yönünde (kuzey); cami kıbleye döndüğü için avluya çapraz durur. Batı köşesinde minare, kuzeydoğu yüzünde türbe */
Y.semsipasa = { goz: [-40, 27, 76.4], bak: [0, 0, -2], deniz: 1, ufuk: -34, tepe: 7, taban: 4, cer: [[-22.6, -3.6, 16.5], [26, -3.6, 16.5], [-22.6, -1, -20.5], [2.9, 24, -.5]], kur(S) {
  S.yer(-5, 0, -.5, PI / 4, () => {
    const b = S.blok(0, -1, 0, 10, 10.6, 10, { ust: "kursun" }); silme(S, 0, 9.2, 0, 10, 10, .35, .5); for (const c of [b.on, b.arka, b.sag, b.sol]) C.satirlar(S, c, [[2, 1.3, 2.4, "dik", 3.6, { alin: 1, n: 2 }], [6.9, 1.1, 2, "yuv", 3.4]]);
    S.torna(0, 9.6, 0, [[5.1, 0], [5.1, 1.2]], 8, { duz: 1, a0: PI / 8, a1: PI / 8 + TAU }); const u = kasnak(S, 0, 10.7, 0, 4.4, 1.5, { n: 16, pay: .3, sil: .22 }); kubbe(S, 0, u - .1, 0, 4.2, { yk: .8, dil: 24, al: 2.2 }); minare(S, 5.6, 5.6, { h: 22, r: .85, ser: [14.6], kaide: 1.2, kursu: 7.2, kul: 4.6, alemh: 2 });
    /* iki yandan saran düz örtülü revak */
    const rv = (A, B, n) => kemerler(S, A, B, { n, hs: 3.5, h: 4.5, kal: .35, kol: .3, sr: .16, tip: "bas", basit: 1, K: 6 }); rv([-5, 8.2], [8.2, 8.2], 5); rv([8.2, 8.2], [8.2, -5], 5); S.blok(1.7, 4.4, 6.7, 13.6, .35, 3.6, { ust: "kursun", alt: 1 }); S.blok(6.7, 4.4, 0, 3.6, .35, 10, { ust: "kursun", alt: 1 });
    /* türbe */ const t = S.blok(-7.2, -1, .4, 4.6, 6.6, 5, { ust: "kursun" }); silme(S, -7.2, 5.4, .4, 4.6, 5, .22, .35); for (const c of [t.sol, t.on, t.arka]) { gozler(S, c, 2, 2, 1, 1.9, "dik", { alin: 1 }); gozler(S, c, 2, 4.7, .8, 1.1, "yuv"); } S.yer(-7.2, 5.7, .4, PI / 2, () => P.besik(S, 0, 0, 0, 5, 4.6, 1.3, .1, "kursun"));
  });
  /* medrese: batı ve güney kanatları, ortada kubbeli dershane */
  hucreler(S, -2.6, -17.2, 0, 7, { b: 4.1 }); hucreler(S, 15.4, 5.4, -PI / 2, 3, { b: 4.1 }); hucreler(S, 15.4, -13.2, -PI / 2, 2, { b: 4.1 });
  { const k = S.blok(18.6, -1, -4.9, 8, 8.4, 8, { ust: "kursun" }); silme(S, 18.6, 7, -4.9, 8, 8, .3, .45); for (const c of [k.on, k.sol, k.sag, k.arka]) { gozler(S, c, 2, 2, 1.2, 2.2, "dik", { alin: 1 }); gozler(S, c, 2, 5.6, .9, 1.4, "yuv"); } S.torna(18.6, 7.4, -4.9, [[4, 0], [4, 1.2]], 8, { duz: 1, a0: PI / 8, a1: PI / 8 + TAU }); kubbe(S, 18.6, 8.5, -4.9, 3.5, { yk: .78, dil: 20, al: 1.6 }); }
  /* deniz duvarı, kapı, rıhtım */
  { const zc = 12.6, d = (x0, x1, n) => { const w = S.blok((x0 + x1) / 2, -1, zc, x1 - x0, 4.6, .8); silme(S, (x0 + x1) / 2, 3.5, zc, x1 - x0, .8, .2, .35); gozler(S, w.on, n, 1.7, 1.6, 1.9, "dik", { kafes: [4, 3], alin: 0 }); }; d(-20, 5.4, 6); d(9.4, 20, 2); const k = S.blok(7.4, -1, zc, 4.2, 6.4, 1.3).on; silme(S, 7.4, 5.2, zc, 4.2, 1.3, .3, .45); goz(S, k, 2.1, 1, 2.1, 3.5, "bas", { ton: "golgelik" }); const w = S.blok(-20, -1, -3.4, .8, 4.6, 32.8); silme(S, -20, 3.5, -3.4, .8, 32.8, .2, .35); gozler(S, w.sol, 6, 1.7, 1.6, 1.9, "dik", { kafes: [4, 3] }); }
  const r = S.blok(1.4, -3.6, -2, 48, 2.7, 37); silme(S, 1.4, -1.35, -2, 48, 37, .25, .45); for (const c of [r.on, r.sag, r.sol]) P.taslar(S, c, 0, 0, c.en, 2.2, .7, .5, 5);
  { S.disi = 1; for (const [x0, x1, z0, z1] of [[25.4, 230, -130, 16.5], [-22.6, 25.4, -130, -20.5]]) { const b = S.blok((x0 + x1) / 2, -3.6, (z0 + z1) / 2, x1 - x0, 2.7, z1 - z0); if (x0 > 0) { S.blok((x0 + x1) / 2, -1.35, z1 + .12, x1 - x0, .45, .25); P.taslar(S, b.on, 0, 0, 110, 2.2, .7, .5, 8); } else S.blok(x0 - .12, -1.35, (z0 + z1) / 2, .25, .45, z1 - z0); } S.disi = 0; for (const [x, z, h, t] of [[33, 9, 8, 4], [44, 6, 9, 7], [36, -12, 10, 2], [-16, -30, 10, 5], [-6, -34, 11, 8]]) cinar(S, x, -.9, z, h, t); for (const [x, z, w, d, h, r, cu] of [[46, -10, 13, 11, 10, 0, 1], [12, -36, 13, 12, 11, .05, 1], [30, -38, 14, 12, 14, 0], [58, -26, 14, 12, 12, .05]]) P.ev(S, x, -.9, z, w, d, h, r, { cumba: cu }); }
  servi(S, -13.6, -.9, -9, 9, 6, { dis: 0 }); cinar(S, 9, -.9, 4.6, 6.4, 4, { dis: 0 });
} };
Y.atikvalide = { goz: [70, 56, 128], bak: [0, 0, 18], kur(S) {
  C.cokgen(S, { W: 34, L: 19, D: 13, H: 24, n: 6, y1: 10.6, a0: 0, eks: [PI / 6, -PI / 6, (5 * PI) / 6, (-5 * PI) / 6, -PI / 2], er: .62, eo: .72, nk: 24, yuzpen: 3, kule: .7, kub: [[-12.2, -4.5, 3.5], [-12.2, 4.5, 3.5], [12.2, -4.5, 3.5], [12.2, 4.5, 3.5]], satir: [[1.3, 1.4, 2.7, "dik", 4.4, { alin: 1 }], [6.4, 1.2, 2.5, "yuv", 4.4]] }); { const m = S.blok(0, -1, -11.6, 11, 11, 5, { ust: "kursun" }); gozler(S, m.sag, 1, 2.3, 1.4, 2.7, "dik", { alin: 1 }); }
  C.revak(S, { w: 24, z: 9.6, e: 5, h: 8, n: 5, orta: .5 }); C.sundurma(S, { w: 24, z: 14.8, e: 4.4, h0: 4.6, h1: 6.8, n: 8, yan: 3.4, boy: 4.6 }); for (const s of [-1, 1]) minare(S, s * 18.6, 8.4, { h: 42, r: 1.25, ser: [27.6], kaide: 1.95, kursu: 11 });
  C.avlu(S, { w: 54, d: 38, z0: 11, n: 11, m: 7, h: 6.4, on: 0, kh: 9.4, kw: 7, e: 5, sad: 0, acik: 1 }); sadirvan(S, 0, .4, 33, 3.1, 3.7);
  for (const [x, z, h, t] of [[-13, 28, 12, 4], [12, 37, 10, 9]]) cinar(S, x, .4, z, h, t, { dis: 0 }); servi(S, 15, .4, 27, 12, 6, { dis: 0 }); servi(S, -14, .4, 38, 10, 3, { dis: 0 });
  zemin(S, [[-60, -34], [60, -34], [60, 74], [-60, 74]]); servi(S, 40, 0, 0, 14, 6); servi(S, 43, 0, 8, 11, 8);
} };
Y.eyup = { goz: [-78, 54, 128], bak: [0, 0, 16], kur(S) {
  C.cokgen(S, { W: 35, L: 26, D: 17, H: 31, n: 8, y1: 14, a0: PI / 8, eks: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (i * PI) / 4), er: .40, eo: .98, nk: 24, en: 5, kub: [[-13.4, -9, 2.9], [-13.4, 9, 2.9], [13.4, -9, 2.9], [13.4, 9, 2.9]], satir: [[1.5, 1.5, 2.9, "dik", 4.6, { alin: 1 }], [6, 1.3, 2.4, "yuv", 4.6], ["silme", 5.2], [9.6, 1.3, 2.5, "yuv", 4.6]] });
  for (const s of [-1, 1]) minare(S, s * 19.6, 12, { h: 50, r: 1.35, ser: [28, 35.6], kaide: 2.1, kursu: 12.4 });
  C.avlu(S, { w: 36, d: 27, z0: 13.2, n: 7, m: 4, h: 8, on: 1.8, kapi: 0, sad: 0 }); cinar(S, 0, .4, 26.6, 12.5, 4, { dis: 0 });
  /* türbe: avlunun karşısında, sekizgen ve kubbeli */
  { const z = 47.2, r = 6.6; S.torna(-3, -1, z, [[r, 0], [r, 10]], 8, { duz: 1, a0: PI / 8, a1: PI / 8 + TAU }); S.torna(-3, 8.8, z, [[r + .45, 0], [r + .45, .5], [r - .6, .8]], 8, { duz: 1, a0: PI / 8, a1: PI / 8 + TAU, ton: "kursun" }); const en = 2 * r * Math.sin(PI / 8), ap = r * Math.cos(PI / 8); for (let i = 0; i < 8; i++) { const a = (i * PI) / 4, t = [-Math.sin(a), Math.cos(a)], c = S.cephe([-3 + Math.cos(a) * ap + (t[0] * en) / 2, 0, z + Math.sin(a) * ap + (t[1] * en) / 2], [-3 + Math.cos(a) * ap - (t[0] * en) / 2, 0, z + Math.sin(a) * ap - (t[1] * en) / 2], 9); goz(S, c, en / 2, 1.2, 1.7, 3, "dik", { alin: 1, kafes: [3, 3] }); goz(S, c, en / 2, 5.6, 1.4, 2.5, "siv"); } const u = kasnak(S, -3, 9.5, z, 5.7, 1.5, { n: 16, sil: .25 }); kubbe(S, -3, u - .1, z, 5.5, { yk: .8, dil: 28, al: 2.6 });
    const k = S.blok(9, -1, 44.6, 14, 6.6, 8, { ust: "kursun" }); silme(S, 9, 5.4, 44.6, 14, 8, .4, .5); gozler(S, k.on, 4, 2, 1.3, 2.4, "yuv"); gozler(S, k.sag, 2, 2, 1.3, 2.4, "yuv"); }
  zemin(S, [[-60, -34], [60, -34], [60, 74], [-60, 74]]); servi(S, -33, 0, 2, 14, 6); servi(S, -30, 0, -6, 17, 3); servi(S, 34, 0, 36, 13, 9); cinar(S, -28, 0, 44, 10, 8); cinar(S, 30, 0, 50, 9, 5);
} };
return { hucreler, sadirvan }; };
