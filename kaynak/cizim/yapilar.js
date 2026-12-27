"use strict";
/* Çizilecek yapılar. goz: bakış noktası, bak: bakılan yer (metre), kur: modeli kuran işlev. */
const P = require("./parca.js"), C = require("./cami.js"), { PI, TAU, kubbe, kasnak, minare, cinar, servi, zemin, goz, gozler, silme, taslar, alem, kirma, ara, agYuz, boru, kemerler } = P;
const Y = {};

Y.suleymaniye = { goz: [312, 74, 128], bak: [0, 0, 24], kur(S) {
  C.govde(S, { W: 59, L: 58, D: 26.5, H: 53, yr: 2, y1: 18.5 }); C.avlu(S, { w: 57, d: 46, z0: 29, n: 9, m: 6, h: 9.2, on: 2.6, kh: 16.5, kw: 11 });
  for (const s of [-1, 1]) { minare(S, s * 31, 31.5, { h: 76, r: 2.0, ser: [38.5, 46, 53.5], kaide: 3.3, kursu: 15 }); minare(S, s * 28.6, 74.4, { h: 56, r: 1.75, ser: [31, 38.5], kaide: 2.9, kursu: 10.6 }); }
  zemin(S, [[-80, -60], [80, -60], [80, 100], [-80, 100]]); servi(S, 34, 0, -38, 15, 3); servi(S, 27, 0, -42, 18, 5); servi(S, 40, 0, -35, 12, 8); cinar(S, 46, 0, 64, 13, 4); cinar(S, 44, 0, 84, 11, 9); servi(S, 42, 0, 76, 15, 12);
} };

/* Ayasofya: merkez ana kubbenin altı; +z batı (narteks), −z doğu (apsis), +x güney. ilk: 537'nin basık kubbesi; minareli: bugünkü hâli */
function ayasofya(S, o = {}) {
  const zk = 0, b = S.blok(0, -2, 0, 70, 24.5, 74, { ust: "kursun" }); silme(S, 0, 22, 0, 70, 74, .35, .6);
  for (const c of [b.sag, b.sol]) { gozler(S, c, 9, 3.2, 2.3, 5.2, "yuv", { kafes: [3, 2] }); gozler(S, c, 9, 13.6, 2.6, 6, "yuv", { kafes: [3, 2] }); S.cizgi([c.p(0, 12.2, .03), c.p(c.en, 12.2, .03)], 3, { dunya: 1 }); taslar(S, c, 0, 2, c.en, 24, 1.5, .1, 3); }
  gozler(S, b.on, 9, 18.8, 2.2, 3.6, "yuv", { kafes: [3, 1] }); gozler(S, b.arka, 8, 13.4, 2.4, 6, "yuv", { kafes: [3, 2] }); gozler(S, b.arka, 8, 3.4, 2.2, 5, "yuv");
  const n1 = S.blok(0, -2, 41.5, 66, 17, 9, { ust: "kursun" }), n2 = S.blok(0, -2, 49, 62, 12.6, 6, { ust: "kursun" }); silme(S, 0, 14.5, 41.5, 66, 9, .3, .5); silme(S, 0, 10.2, 49, 62, 6, .3, .5); gozler(S, n1.on, 9, 13, 2.2, 2.9, "yuv"); gozler(S, n2.on, 5, 2, 3, 7, "yuv", { a: 6, b: 56 }); gozler(S, n2.sag, 1, 4, 2, 5, "yuv"); gozler(S, n1.sag, 1, 9.5, 2, 5, "yuv");
  if (o.minareli) for (const x of [-19, -7, 7, 19]) { S.blok(x, -2, 53.4, 2.6, 13, 3, { ust: "kursun" }); }
  /* orta gövde, yan alınlıklar, payanda kuleleri */
  S.blok(0, 22.5, 0, 37, 19, 36, { ust: "kursun" }); for (const s of [-1, 1]) S.yer(s * 18.2, 0, 0, (s * PI) / 2, () => C.alinlik(S, 22.6, 16.6, { t: 1.3, yk: .98, sira: [[7, .08, .24], [7, .40, .20], [3, .70, .16]] }));
  for (const s of [-1, 1]) for (const t of [-1, 1]) { const k = S.blok(s * 27, -2, t * 15.5, 17, 38, 7.4, { ust: "kursun" }); for (const c of [k.sag, k.sol]) { goz(S, c, 3.7, 26, 1.5, 3.4, "yuv"); goz(S, c, 3.7, 16, 1.3, 3, "yuv"); } for (const c of [k.on, k.arka]) { gozler(S, c, 2, 29, 1.4, 3.2, "yuv"); } silme(S, s * 27, 35.6, t * 15.5, 17, 7.4, .35, .5); S.yer(s * 27, 36.1, t * 15.5, 0, () => P.besik(S, 0, 0, 0, 17, 7.4, 2.6, .3, "kursun")); taslar(S, s > 0 ? k.sag : k.sol, 0, 4, 7.4, 36, 1.4, .2, 11 + t); }
  /* doğu ve batı yarım kubbeleri, eksedralar, apsis */
  for (const s of [-1, 1]) S.yer(0, 0, s * 17.6, s > 0 ? -PI / 2 : PI / 2, () => { kasnak(S, 0, 22.5, 0, 16, 5.2, { n: 9, a0: -PI / 2, a1: PI / 2, pw: 1.8, ph: 3.6, pv: .7, pay: 1 }); kubbe(S, 0, 28.1, 0, 15.9, { a0: -PI / 2, a1: PI / 2, yk: .82, dil: 34 }); for (const t of [-1, 1]) { S.torna(10.4, 18, t * 11.4, [[7, 0], [7, 4.4]], 40); kasnak(S, 10.4, 22.4, t * 11.4, 7, 2.6, { n: 14, pw: 1.3, ph: 1.7, pv: .35 }); kubbe(S, 10.4, 25.3, t * 11.4, 6.9, { yk: .74, dil: 26 }); }
    if (s < 0) { S.torna(17, -2, 0, [[6.4, 0], [6.4, 21]], 6, { duz: 1, a0: -PI / 2, a1: PI / 2 }); const c = S.silindir(17, 0, 0, 6.45, PI / 2, 21); for (const [v, h] of [[4, 5.6], [12, 5]]) ara(0, 6.4 * PI, 3, (u) => goz(S, c, u, v, 2.1, h, "yuv")); kubbe(S, 17, 19, 0, 6.6, { a0: -PI / 2, a1: PI / 2, yk: .6, dil: 24 }); } });
  /* ana kubbe: kırk pencere, aralarında payandalar */
  silme(S, 0, 41, 0, 37, 36, .5, .8, "tas"); const kr = 16.9, u = kasnak(S, 0, 41.8, zk, kr, o.ilk ? 2.9 : 3.9, { n: 40, pw: 1.15, ph: o.ilk ? 1.9 : 2.7, pv: .5, pay: 1.5, sil: .3 }); kubbe(S, 0, u - .15, zk, 16.4, { yk: o.ilk ? .30 : .62, dil: 40, al: o.minareli ? 5.2 : 0 }); void TAU;
  if (o.minareli) { minare(S, 36, 50, { h: 62, r: 2.6, ser: [40], kaide: 4.6, kursu: 13, yuz: 12, kare: 1 }); minare(S, -36, 50, { h: 62, r: 2.6, ser: [40], kaide: 4.6, kursu: 13, yuz: 12 }); minare(S, 37.5, -43, { h: 60, r: 2.1, ser: [40], kaide: 3.4, kursu: 16, yuz: 8 }); minare(S, -38, -52, { h: 58, r: 1.8, ser: [39], kaide: 3.2, kursu: 12 });
    for (const z of [-30, 0, 30]) for (const s of [-1, 1]) { S.blok(s * 39, -2, z, 8, 15, 4.4, { ust: "kursun" }); } }
}
Y.ayasofya = { goz: [250, 66, 205], bak: [0, 0, 4], kur(S) { ayasofya(S); zemin(S, [[-90, -60], [90, -60], [90, 100], [-90, 100]]); servi(S, 52, 0, -30, 13, 3); servi(S, 56, 0, -22, 10, 7); cinar(S, 60, 0, 2, 10, 5); } };
Y.ayasofyaminare = { goz: [260, 66, 190], bak: [0, 0, 4], kur(S) { ayasofya(S, { minareli: 1 }); zemin(S, [[-90, -60], [90, -60], [90, 100], [-90, 100]]); cinar(S, 58, 0, 22, 12, 4); cinar(S, 60, 0, -12, 11, 9); servi(S, 54, 0, -34, 14, 6); } };

/* Galata Kulesi: Seyr-i İstanbul'daki ölçülerle (gövde 9,25–8,22 m yarıçap, kemerli kat, balkon, külah 62,6 m) */
Y.galata = { goz: [92, 26, 128], bak: [0, 0, 0], boy: 126, kur(S) {
  const a0 = PI / 2 + .1, r = P.rast(5), c = S.silindir(0, 0, 0, 8.6, a0 + PI * .9, 38); S.torna(0, -2, 0, [[9.5, 0], [9.5, 2.4], [9.25, 2.4], [9.2, 3], [8.95, 5], [8.7, 5.3], [8.36, 14], [8.25, 24], [8.22, 40.6]], 96, { kir: .5 });
  S.torna(0, 38.6, 0, [[8.22, 0], [8.55, .3], [8.6, .5], [8.95, .75], [8.95, .95], [8.5, 1]], 96); S.torna(0, 39.5, 0, [[8.5, 0], [8.5, 6.2]], 96);
  for (let v = 1.6; v < 38; v += 1.15) { let u = r() * 2; while (u < 48) { const l = 1.1 + r() * 2.6; if (r() < .36) { const e = Math.min(48, u + l), k = Math.max(2, Math.ceil((e - u) / .8)), R = v < 14 ? 8.7 - (v / 14) * .34 : 8.3; const p = (q, h) => { const t = a0 + PI * .9 - q / 8.6; return [Math.cos(t) * (R + .25), h, Math.sin(t) * (R + .25)]; }; S.cizgi(Array.from({ length: k + 1 }, (_, i) => p(u + ((e - u) * i) / k, v)), 4, { pay: .5 }); if (r() < .55) S.cizgi([p(e, v), p(e, v - 1.15)], 4, { pay: .5 }); } u += l + r() * 1.6; } }
  const cg = S.silindir(0, 0, 0, 8.75, 0, 40); for (const [a, y] of [[1.15, 8], [2.15, 10], [.35, 12.5], [1.55, 16.5], [2.5, 19], [.75, 21.5], [1.75, 25.5], [2.75, 28], [.3, 29.5], [1.2, 32.5], [2.2, 34.5]]) goz(S, cg, -a * 8.75, y, 1.05, 2.4, "yuv", { soz: .3, enaz: .5 });
  /* kemerli kat, balkon, üst kat, külah */
  const k1 = S.silindir(0, 39.5, 0, 8.5, 0, 6); ara(0, TAU * 8.5, 14, (u) => goz(S, k1, u, .6, 2.35, 4.9, "yuv", { soz: .42, kafes: [2, 2], enaz: .5, K: 10 })); S.torna(0, 45.6, 0, [[8.5, 0], [8.8, .2], [8.9, .45], [9.8, .6], [9.85, .95], [7, .95]], 96, { kir: .97 });
  { const f = P.yeniAile(), R = 9.72; for (const h of [1.15, .6]) S.cizgi(Array.from({ length: 73 }, (_, i) => [Math.cos((i / 72) * TAU) * R, 46.55 + h, Math.sin((i / 72) * TAU) * R]), 3); for (let i = 0; i < 90; i++) { const t = (i / 90) * TAU; S.cizgi([[Math.cos(t) * R, 46.55, Math.sin(t) * R], [Math.cos(t) * R, 47.7, Math.sin(t) * R]], 4, { aile: f, ara: .8 }); } }
  S.torna(0, 46.5, 0, [[7, 0], [7, 4.1]], 96); const k2 = S.silindir(0, 46.5, 0, 7, 0, 4); ara(0, TAU * 7, 14, (u) => goz(S, k2, u, .9, 1.75, 2.7, "yuv", { soz: .3, enaz: .5 })); S.torna(0, 50.6, 0, [[7, 0], [7.45, .35], [7.5, .7]], 96, { kir: .97 });
  S.torna(0, 51.3, 0, [[7.9, -.25], [7.95, .1], [7.35, .6], [4.75, 4.4], [.22, 11.3]], 96, { ton: "kursun", kir: .4 }); { const f = P.yeniAile(); for (let i = 0; i < 40; i++) { const t = (i / 40) * TAU, p = (R, h) => [Math.cos(t) * R, h, Math.sin(t) * R]; S.cizgi([p(7.4, 51.95), p(4.8, 55.75), p(i % 2 ? 2.2 : .5, i % 2 ? 59.6 : 62)], 4, { aile: f, ara: 1.1, pay: .3 }); } } alem(S, 0, 62.5, 0, 4.6);
  /* kapı ve merdiveni */
  S.yer(0, 0, 0, .42, () => { P.basamak(S, 0, -.6, 9.3, 6.4, 7, .3, .5); const k = S.blok(0, 0, 8.7, 4.6, 6.6, 1.6).on; goz(S, k, 2.3, 1.5, 2.1, 4, "yuv", { soz: .4, enaz: .5 }); silme(S, 0, 6.4, 8.7, 4.6, 1.6, .25, .45); });
  zemin(S, [[-70, -70], [70, -70], [70, 40], [-70, 40]]);
  for (const [x, z, w, d, h, r2, cu] of [[-24, -14, 13, 11, 15, .2], [-38, -6, 12, 11, 12, .1, 1], [-52, -10, 14, 12, 16, -.05], [-33, -30, 14, 12, 21, .15], [24, -22, 13, 12, 17, -.2, 1], [38, -16, 13, 12, 13, -.1], [53, -22, 15, 12, 18, 0, 1], [30, -42, 14, 12, 24, .1], [-66, -2, 12, 11, 11, .1], [67, -12, 13, 12, 12, -.1]]) P.ev(S, x, 0, z, w, d, h, r2, { cumba: cu }); cinar(S, 24, 0, 8, 10, 3); cinar(S, -26, 0, 10, 8, 5);
} };

/* Kadırga: boyu 39,6 m, eni 5,7 m, her yanda 24 kürek (Deniz Müzesi'ndeki Tarihî Kadırga'nın ölçüleri). Baş +x yönünde */
Y.kadirga = { goz: [34, 9, 78], bak: [0, 0, 0], boy: 118, en: 212, taban: 5, deniz: 1, ufuk: -9, kur(S) {
  const L = 39.64, X = (t) => -L / 2 + (L - 3.6) * t, En = (t) => 2.85 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t * 2 - 1.08) / (t > .54 ? .94 : 1.09), 2.6)), .9), Ser = (t) => 1.5 + .8 * Math.pow(Math.max(0, (.38 - t) / .38), 2) * 3 + .9 * Math.pow(Math.max(0, (t - .74) / .26), 1.8), N = 40;
  for (const s of [1, -1]) { const G = []; for (let i = 0; i <= N; i++) { const t = i / N, e = En(t), y = Ser(t), dip = -.6 + (y - .1) * Math.pow(Math.min(1, Math.abs(t * 2 - 1.05)), 5), q = []; for (let j = 0; j <= 7; j++) { const a = (j / 7) * PI / 2; q.push([X(t), dip + (y - dip) * (1 - Math.cos(a)), s * e * Math.pow(Math.sin(a), .6)]); } G.push(q); } agYuz(S, G, "tas"); for (const [k, w] of [[.0, 2], [.26, 3], [.62, 4], [.95, 4]]) S.cizgi(G.map((q, i) => { const t = i / N, u = q[7], v = q[5], f = k / 1; return [u[0], u[1] + (v[1] - u[1]) * f, u[2] + (v[2] - u[2]) * f + s * .03]; }), w, { pay: .3 }); }
  { const G = []; for (let i = 0; i <= N; i++) { const t = i / N, e = Math.max(.02, En(t) - .05), y = Math.max(1.2, Ser(t) - .3); G.push([[X(t), y, -e], [X(t), y + .05, 0], [X(t), y, e]]); } agYuz(S, G, "tas"); }
  /* dış kiriş ve kürekler */
  const x0 = -12.4, ad = 1.02, KZ = 3.5, KY = 2.05; for (const s of [-1, 1]) { S.blok(x0 + ad * 11.6, KY - .28, s * KZ, ad * 24.6, .34, .26); for (let i = 0; i < 13; i++) { const x = x0 + i * 2.04, t = (x + L / 2) / (L - 3.6); boru(S, [[x, 1.1, s * (En(t) - .1), .07], [x, KY - .25, s * KZ, .07]], "tas", 5); } }
  for (const x of [x0 - .6, x0 + ad * 24]) S.blok(x, KY - .28, 0, .3, .34, KZ * 2 + .3);
  for (const s of [-1, 1]) for (let i = 0; i < 24; i++) { const x = x0 + i * ad, dx = -.32, p = (u) => [x + dx * u * .5, KY + .12 - u * .385, s * (KZ + u * .92)]; boru(S, [[...p(-1.4), .05], [...p(0), .075], [...p(4.6), .055]], "tas", 5); const a = p(4.6), b = p(6.3); S.yuz([[a[0] - .05, a[1], a[2]], [a[0] + .05, a[1], a[2]], [b[0] + .19, b[1], b[2]], [b[0] - .19, b[1], b[2]]], "tas"); }
  /* oturaklar */ for (let i = 0; i < 24; i++) S.blok(x0 + i * ad - .2, 1.5, 0, .2, .1, 5); S.blok(x0 + ad * 11.6, 1.3, 0, ad * 24, .55, .9);
  /* baş: mahmuz, baş kasarası */
  boru(S, [[L / 2 - 5.4, 1.9, 0, .5], [L / 2 - 3, 2.25, 0, .3], [L / 2 - .4, 2.55, 0, .14], [L / 2 + .9, 2.65, 0, .05]], "tas"); S.blok(13.7, 1.6, 0, 2.2, 1.1, 4.4); S.blok(13.7, 2.7, 0, 2.4, .14, 4.7); for (const s of [-1, 0, 1]) boru(S, [[14.2, 2.0, s * 1.2, .2], [16.4, 2.15, s * 1.0, .15]], "tas", 7);
  /* kıç köşkü: kemerli örtü, korkuluk, kıç dikmesi, fener */
  { const zo = -14.7, u = 6.2, w = 2.0, G = [], y0 = 2.5, yu = 4.5; S.blok(zo, 1.3, 0, u, 1.2, 4.0); for (let i = 0; i <= 12; i++) { const v = i / 12, q = []; for (let j = 0; j <= 14; j++) { const a = (j / 14) * PI; q.push([zo + u / 2 - v * u, yu + Math.sin(a) * 1.35 + v * v * .7, -Math.cos(a) * (w + .15)]); } G.push(q); } agYuz(S, G, "kursun"); for (let i = 0; i <= 12; i += 1) S.cizgi(G[i].map((p) => [p[0], p[1] + .02, p[2]]), i % 12 ? 4 : 2, { pay: .15 }); for (const s of [-1, 1]) { for (let i = 0; i < 6; i++) { const x = zo - u / 2 + (i * u) / 5; boru(S, [[x, y0, s * w, .07], [x, yu + (i < 1 ? .6 : .1), s * w, .07]], "tas", 6); } S.yuz([[zo - u / 2, y0, s * w], [zo + u / 2, y0, s * w], [zo + u / 2, y0 + .75, s * w], [zo - u / 2, y0 + .75, s * w]], "tas"); for (let i = 1; i < 12; i++) { const x = zo - u / 2 + (i * u) / 12; S.cizgi([[x, y0 + .08, s * (w + .02)], [x, y0 + .68, s * (w + .02)]], 4, { pay: .15 }); } }
    boru(S, [[-L / 2 + 1.6, 1.4, 0, .55], [-L / 2 + .2, 3.6, 0, .36], [-L / 2 - .3, 5.6, 0, .24], [-L / 2 + .1, 6.7, 0, .17], [-L / 2 + .8, 7.1, 0, .06]], "tas"); S.torna(-L / 2 + .1, 6.9, 0, [[.15, 0], [.38, .12], [.34, .9], [.14, 1.15], [0, 1.4]], 10, { ton: "tas" }); S.yuz([[-L / 2 + 2, 1.9, 1.15], [-L / 2 + 1.3, 1.9, 1.15], [-L / 2 - .2, -1.4, 1.15], [-L / 2 + .9, -1.4, 1.15]], "tas"); }
  /* direkler, latin yelkenleri, çarmıklar */
  const yelken = (dx, h, ax, ay, bx, by, cx, cy, sis) => { S.torna(dx, 1.2, 0, [[.24, 0], [.2, h * .6], [.12, h - 1.2]], 10); S.torna(dx, h, 0, [[.14, 0], [.5, .35], [.5, 1], [.4, 1]], 12);
    const sr = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => { const t = i / 8; return [ax + (bx - ax) * t, ay + (by - ay) * t + Math.sin(t * PI) * .35, .55, .06 + .12 * Math.sin(t * PI)]; }); boru(S, sr, "tas", 7);
    const n = 14, m = 14, G = []; for (let i = 0; i <= n; i++) { const t = i / n, q = []; for (let j = 0; j <= m; j++) { const v = j / m, X0 = ax + (bx - ax) * t, Y0 = ay + (by - ay) * t + Math.sin(t * PI) * .35, f = .985; q.push([X0 + (cx - X0) * v * f, Y0 + (cy - Y0) * v * f, .6 + Math.sin(Math.min(1, v * 1.02) * PI) * sis * Math.sin(Math.min(1, t * 1.05) * PI * .96 + .05)]); } G.push(q); } agYuz(S, G, "yelken"); for (let k = 1; k < 9; k++) { const u = k / 9, L = []; for (let i = 0; i <= 12; i++) { const w = (i / 12) * (1 - u), t = 1 - u - 0 - w, a1 = u + (1 - u) * 0, P0 = [ax, ay], P1 = [bx, by], P2 = [cx, cy], la = a1, lb = (1 - u) * (1 - i / 12), lc = (1 - u) * (i / 12); void t; const X1 = P0[0] * la + P1[0] * lb + P2[0] * lc, Y1 = P0[1] * la + P1[1] * lb + P2[1] * lc, v = lc / 1, tt = lb / Math.max(1e-6, la + lb); L.push([X1, Y1 + Math.sin(tt * PI) * .35 * (1 - v), .66 + Math.sin(Math.min(1, v * 1.02) * PI) * sis * Math.sin(Math.min(1, tt * 1.05) * PI * .96 + .05)]); } S.cizgi(L, 4, { pay: .5 }); }
    for (const s of [-1, 1]) for (const e of [-1.5, -.4, .7]) S.cizgi([[dx + e - 1.2, KY, s * KZ], [dx, h - .1, 0]], 4); S.cizgi([[cx, cy, .6], [cx - 1.6, 2.4, 1.6]], 4);
    const f = h + 1; boru(S, [[dx, f, 0, .06], [dx, f + 2.4, 0, .04]], "tas", 5); S.leke([[dx, f + 2.3, 0], [dx - 1.6, f + 2.15, .1], [dx - 3.6, f + 1.95, -.1], [dx - 1.6, f + 1.75, .1], [dx, f + 1.6, 0]], "golgelik", { k: 3 }); };
  yelken(2.6, 13.6, 13.4, 4.1, -8.4, 20.4, -7.4, 4.3, 1.5); yelken(13.2, 9.8, 20.6, 4.3, 6.4, 14.4, 7.6, 4.0, 1.1);
} };
/* Selatin camileri */
Y.sultanahmet = { goz: [300, 82, 168], bak: [0, 0, 24], kur(S) {
  C.govde(S, { W: 60, L: 58, D: 23.5, H: 43, yr: 4, y1: 15.5, y2: 21.5, kule: .17 }); C.avlu(S, { w: 60, d: 50, z0: 29, n: 9, m: 7, h: 9, on: 2.2, kh: 15.6, kw: 11 });
  for (const s of [-1, 1]) { for (const z of [-30.4, 31.2]) minare(S, s * 31.6, z, { h: 64, r: 1.9, ser: [30, 37, 44], kaide: 3, kursu: 12 }); minare(S, s * 31, 78, { h: 54, r: 1.75, ser: [29.5, 37], kaide: 2.8, kursu: 10.4 }); }
  zemin(S, [[-80, -60], [80, -60], [80, 100], [-80, 100]]); cinar(S, 46, 0, 60, 11, 4); cinar(S, 47, 0, 42, 10, 9); servi(S, 43, 0, -36, 13, 3); servi(S, 37, 0, -41, 16, 6);
} };
Y.fatih = { goz: [292, 72, 150], bak: [0, 0, 26], kur(S) {
  C.govde(S, { W: 54, L: 54, D: 26, H: 44, yr: 4, y1: 14.5, y2: 20.5, galeri: 0, payanda: 4 }); C.avlu(S, { w: 56, d: 48, z0: 27, n: 7, m: 6, h: 9.6, on: .8, kh: 15, kw: 10 });
  for (const s of [-1, 1]) minare(S, s * 30.4, 28.5, { h: 62, r: 2, ser: [33, 41.5], kaide: 3.4, kursu: 13 });
  zemin(S, [[-80, -60], [80, -60], [80, 100], [-80, 100]]); servi(S, 40, 0, -34, 16, 3); servi(S, 33, 0, -40, 19, 5); servi(S, 45, 0, -28, 12, 8); cinar(S, 45, 0, 62, 11, 4);
} };
Y.yenicami = { goz: [240, 58, 150], bak: [0, 0, 18], kur(S) {
  C.govde(S, { W: 45, L: 44, D: 17.5, H: 37, yr: 4, y1: 16, y2: 20.6, tb: 2.4, kule: .2 }); C.avlu(S, { w: 44, d: 40, z0: 22, n: 7, m: 6, h: 10.6, on: 2, kh: 16, kw: 9 });
  for (const s of [-1, 1]) minare(S, s * 24, 23.6, { h: 54, r: 1.7, ser: [27, 32.6, 38.2], kaide: 2.8, kursu: 13 });
  zemin(S, [[-70, -50], [70, -50], [70, 86], [-70, 86]]); cinar(S, 36, 0, 48, 9, 4); cinar(S, 34, 0, -26, 9, 7);
} };
Y.sehzade = { goz: [252, 58, 128], bak: [0, 0, 20], kur(S) {
  C.govde(S, { W: 45, L: 44, D: 19, H: 37, yr: 4, y1: 13.5, y2: 18.6, kule: .21, gd: 4.2 }); C.avlu(S, { w: 44, d: 42, z0: 22, n: 5, m: 5, h: 8.8, on: .2, kh: 13.5, kw: 8.4, r: 3.3, e: 7.6 });
  for (const s of [-1, 1]) minare(S, s * 24.6, 23.4, { h: 55, r: 1.75, ser: [29.5, 37], kaide: 2.9, kursu: 11.5 });
  zemin(S, [[-70, -50], [70, -50], [70, 86], [-70, 86]]); servi(S, 35, 0, -27, 14, 3); servi(S, 30, 0, -33, 16, 5); cinar(S, 38, 0, 50, 11, 9);
} };
Y.beyazit = { goz: [232, 56, 178], bak: [0, 0, 20], kur(S) {
  C.govde(S, { W: 42, L: 42, D: 16.8, H: 36, yr: 2, y1: 13, y2: 18.2, galeri: 0, payanda: 3, yanK: 4, kule: .2 }); C.avlu(S, { w: 42, d: 42, z0: 21, n: 7, m: 6, h: 8.6, on: 2.2, kh: 13, kw: 8.4 });
  for (const s of [-1, 1]) { const b = S.blok(s * 32.5, -1, 15, 23, 9, 12, { ust: "kursun" }); silme(S, s * 32.5, 7.6, 15, 23, 12, .3, .5); gozler(S, b.on, 4, 2.2, 1.5, 3, "dik", { alin: 1 }); gozler(S, s > 0 ? b.sag : b.sol, 2, 2.2, 1.5, 3, "dik", { alin: 1 }); gozler(S, b.arka, 4, 2.2, 1.5, 3, "dik", { alin: 1 }); for (const x of [-7.6, 0, 7.6]) for (const z of [-3, 3]) { S.torna(s * 32.5 + x, 8, 15 + z, [[2.9, 0], [2.9, .7]], 8, { duz: 1 }); kubbe(S, s * 32.5 + x, 8.7, 15 + z, 2.7, { yk: .72, dil: 14, al: 1.1 }); }
    minare(S, s * 46.5, 17, { h: 52, r: 1.9, ser: [34], kaide: 3, kursu: 11 }); }
  zemin(S, [[-80, -50], [80, -50], [80, 90], [-80, 90]]); cinar(S, 40, 0, 44, 11, 4); cinar(S, 44, 0, 62, 9, 9);
} };
/* Tek kubbeli büyük camiler */
Y.yavuzselim = { goz: [80, 84, 293], bak: [0, 0, 14], kur(S) {
  const W = 31, R = 12.4, y1 = 20, b = S.blok(0, -2, 0, W, y1 + 2, W, { ust: "kursun" }); silme(S, 0, y1 - .6, 0, W, W, .45, .7); for (const c of [b.sag, b.sol, b.arka, b.on]) C.satirlar(S, c, [[3.6, 1.8, 3.4, "dik", 7, { alin: 1 }], [15.4, 1.6, 3.6, "yuv", 7.4]]);
  S.torna(0, y1 - .1, 0, [[W * .56, 0], [W * .53, 1.4]], 8, { duz: 1, a0: PI / 8, a1: PI / 8 + TAU, ton: "kursun" }); S.torna(0, y1 + 1.2, 0, [[R * 1.13, 0], [R * 1.13, 1.2]], 60); const u = kasnak(S, 0, y1 + 2.4, 0, R * 1.05, 2.9, { n: 24, pay: 1.2, ph: 1.9, pv: .5, pw: 1.2 }); kubbe(S, 0, u - .1, 0, R, { yk: .62, al: 4.4, dil: 48 });
  for (const s of [-1, 1]) { const x = s * 24.4, t = S.blok(x, -2, 0, 18, 10.4, 29, { ust: "kursun" }); silme(S, x, 7.9, 0, 18, 29, .3, .5); for (const c of [s > 0 ? t.sag : t.sol, t.on, t.arka]) C.satirlar(S, c, [[3.4, 1.5, 2.8, "dik", 4.8, { alin: 1 }], [7.6, .9, 1.3, "yuv", 4.8]]); for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) { const o = !i && !j, r = o ? 2.9 : 2.35; S.torna(x + i * 5.7, 8.3, j * 9.4, [[r * 1.08, 0], [r * 1.08, o ? 1.6 : .7]], 8, { duz: 1 }); kubbe(S, x + i * 5.7, 8.3 + (o ? 1.6 : .7), j * 9.4, r, { yk: .74, dil: 14, al: 1.2 }); } }
  C.avlu(S, { w: 40, d: 36, z0: 15.5, n: 7, m: 6, h: 8.6, on: 1.4, kh: 13, kw: 8 }); for (const s of [-1, 1]) minare(S, s * 21.6, 17.4, { h: 46, r: 1.75, ser: [29.5], kaide: 2.7, kursu: 9.4 });
  zemin(S, [[-70, -46], [70, -46], [70, 80], [-70, 80]]); servi(S, 39, 0, -20, 14, 3); servi(S, 43, 0, -12, 11, 6); cinar(S, 38, 0, 36, 10, 4);
} };
Y.nuruosmaniye = { goz: [56, 62, 235], bak: [0, 0, 12], kur(S) {
  const tb = 2.6, t = C.tek(S, { W: 32, L: 32, D: 25.5, H: 44, tb, kh: 4.2, sira: [[9, .05, .17], [7, .28, .17], [5, .50, .16], [3, .71, .13]], kus: [.94], kule: .17, kuleh: 2.4, kuleyk: 1.35, dil: 32, nk: 28, satir: [[1.2, 1.7, 3, "dik", 5.2, { alin: 1 }], [6.2, 1.5, 2.9, "yuv", 5.2], ["silme", 5.3], [10.2, 1.5, 2.7, "yuv", 5.2]] }); void t;
  S.blok(0, -2, 6, 38, tb + 2, 60); const e = 6, z0 = 16.2, zc = z0 + e, h = 8.8, Ro = 19, Ri = 13, n = 9, y = tb;
  C.revak(S, { w: 32, z: z0, e, y, h: h + 1.6, n: 5, tip: "yuv", orta: 1.2, r: 2.6 });
  /* yarım yuvarlak avlu: çok köşeli dış duvar, içte kemerler, üstte kubbeler */
  for (let i = 0; i < n; i++) { const a = PI - (i * PI) / n, b = PI - ((i + 1) * PI) / n, m = (a + b) / 2, p = (r, q) => [Math.cos(q) * r, zc + Math.sin(q) * r], [ax, az] = p(Ro, a), [bx, bz] = p(Ro, b), [cx, cz] = p(Ri, a), [dx, dz] = p(Ri, b), orta = i === (n - 1) / 2; S.yuz([[ax, y - .2, az], [bx, y - .2, bz], [bx, y + h, bz], [ax, y + h, az]]); S.yuz([[ax, y + h, az], [bx, y + h, bz], [dx, y + h, dz], [cx, y + h, cz]], "kursun"); const c = S.cephe([ax, y, az], [bx, y, bz], h); if (!orta) { gozler(S, c, 2, 1.3, 1.5, 2.8, "dik", { alin: 1 }); gozler(S, c, 2, 5.6, 1.2, 1.9, "yuv"); } S.cizgi([c.p(0, h - .5, .03), c.p(c.en, h - .5, .03)], 3, { dunya: 1 });
    kemerler(S, [dx, dz], [cx, cz], { y, n: 1, hs: h - 3.4, h: h - .05, kal: .8, kol: .7, sr: .36, tip: "yuv", basit: 1, K: 8 }); const [mx, mz] = p((Ro + Ri) / 2, m); S.torna(mx, y + h, mz, [[2.45, 0], [2.45, .6]], 8, { duz: 1 }); kubbe(S, mx, y + h + .6, mz, 2.25, { yk: .74, dil: 14, etek: 0, al: 1.2 }); }
  { const zo = zc + Ro - .6, k = S.blok(0, tb - .3, zo, 8, h + 4, 2.8, { ust: "kursun" }).on; silme(S, 0, tb + h + 3.2, zo, 8, 2.8, .35, .6); goz(S, k, 4, .5, 4, 9.4, "yuv", { ton: "golgelik", soz: .5 }); goz(S, k, 4, .5, 2.2, 4.4, "yuv", { d: .04, soz: 0 }); P.basamak(S, 0, 0, zo + 1.2, 11, 8, tb / 8, .55); }
  for (const s of [-1, 1]) minare(S, s * 18.3, 18.6, { y: tb, h: 55, r: 1.55, ser: [31.5, 40.5], kaide: 2.4, kursu: 12.5, tas: 1, kul: 8, yuz: 12 });
  zemin(S, [[-60, -46], [60, -46], [60, 70], [-60, 70]]); cinar(S, 34, 0, 24, 10, 4); cinar(S, 31, 0, 40, 8, 7);
} };
Y.mihrimah = { goz: [-106, 42, 152], bak: [0, 0, 6], kur(S) {
  const tb = 2.2, R = 10.1; C.govde(S, { W: 37, L: 25, D: 20.25, H: 37, yr: 0, galeri: 0, cr: 0, tb, y1: 11.4, y2: 15.6, kh: 3.2, tp: .80, sira: [[7, .05, .2], [5, .32, .2], [3, .58, .18]], kus: [.94], kt: 1.5, kule: .19, kuleh: .9, yanK: 0, satir: [[1.3, 1.5, 2.8, "dik", 4.6, { alin: 1 }], [5.9, 1.2, 2.3, "yuv", 4.6]] });
  for (const s of [-1, 1]) for (const z of [-7.6, 0, 7.6]) { S.torna(s * 14.7, 11.3, z, [[3.2, 0], [3.2, .9]], 8, { duz: 1 }); kasnak(S, s * 14.7, 12.1, z, 2.95, .9, { n: 10, sil: .18, ph: .6, pv: .14 }); kubbe(S, s * 14.7, 13.3, z, 2.85, { yk: .78, dil: 16, al: 1.3 }); } void R;
  S.blok(0, -2, 2, 48, tb + 2, 46); C.revak(S, { w: 37, z: 12.6, e: 6, y: tb, h: 8.2, n: 7, orta: .9 }); P.basamak(S, 0, 0, 25, 12, 7, tb / 7, .5);
  minare(S, 20.6, 10.6, { y: tb, h: 43, r: 1.45, ser: [27.5], kaide: 2.2, kursu: 12.6 });
  zemin(S, [[-60, -40], [60, -40], [60, 60], [-60, 60]]); cinar(S, 31, 0, 26, 9, 4); servi(S, 33, 0, -8, 13, 6); servi(S, 30, 0, -14, 10, 3);
} };
Y.selimiye = { goz: [44, 34, 148], bak: [0, 0, 5], kur(S) {
  const tb = 2.4; C.tek(S, { W: 18.4, L: 18.4, D: 15, H: 31, tb, kh: 2.7, sira: [[5, .08, .24], [5, .40, .22], [3, .68, .16]], kus: [.94, 1.06], kt: 1.5, kule: .19, kuleh: 2, kuleyk: 1.5, dil: 24, nk: 20, satir: [[1.2, 1.5, 2.8, "dik", 4.4, { alin: 1 }], [5.8, 1.35, 2.7, "yuv", 4.4], ["silme", 5]] });
  S.blok(0, -2, 5, 46, tb + 2, 34); C.revak(S, { w: 14.6, z: 9.3, e: 5.4, y: tb, h: 7.6, n: 3, tip: "yuv", orta: .5 });
  for (const s of [-1, 1]) { C.kasir(S, { x: s * 13.6, z: 11.4, w: 11.6, d: 9.4, y: tb, h: 9.4, kat: 2, ara: 2.5, pw: 1.2, cati: 1.7 }); minare(S, s * 11.9, 7.6, { y: tb, h: 45, r: 1.15, ser: [30], kaide: 1.75, kursu: 12.2, yuz: 12, kul: 8.6 }); }
  P.basamak(S, 0, 0, 22, 14, 8, tb / 8, .5); zemin(S, [[-50, -36], [50, -36], [50, 56], [-50, 56]]); cinar(S, 30, 0, 12, 10, 4); servi(S, 29, 0, -4, 13, 6); servi(S, 26, 0, -10, 10, 3); cinar(S, -30, 0, 14, 9, 8);
} };
Y.ayazma = { goz: [-78, 32, 120], bak: [0, 0, 4], kur(S) {
  const tb = 3; C.tek(S, { W: 20, L: 20, D: 16, H: 34, tb, kh: 2.9, sira: [[5, .08, .24], [5, .40, .22], [3, .68, .16]], kus: [.94, 1.06], kt: 1.6, kule: .17, kuleh: 2, kuleyk: 1.5, dil: 24, nk: 20, satir: [[1.2, 1.5, 2.9, "dik", 4.6, { alin: 1 }], [6, 1.4, 2.8, "yuv", 4.6], ["silme", 5.1], [10.6, 1.3, 2.4, "yuv", 4.6]] });
  S.blok(0, -2, 4, 25, tb + 2, 32); C.revak(S, { w: 20, z: 10.1, e: 5.6, y: tb, h: 8.6, n: 3, tip: "yuv", orta: .7 });
  { const nb = 10, r0 = 5.4, z1 = 20; for (let i = 0; i < nb; i++) { const r = r0 + (nb - 1 - i) * .5; S.torna(0, -.2, z1 - 1, [[r, 0], [r, (tb / nb) * (i + 1) + .2], [0, (tb / nb) * (i + 1) + .2]], 36, { a0: 0, a1: PI }); } }
  C.kasir(S, { x: -14.2, z: 5, w: 8.4, d: 12, y: 0, h: 12.4, kat: 3, cati: 1.8 }); minare(S, 11.9, 9.4, { y: tb, h: 43, r: 1.2, ser: [28.5], kaide: 1.9, kursu: 11.6, yuz: 12, kul: 8.2 });
  { const c = S.cephe([10, tb, 10], [10, tb, -10], 20); for (const [u, v] of [[7.6, 15.2], [12.6, 15.6]]) { S.leke([c.p(u - .8, v, .1), c.p(u + .8, v, .1), c.p(u + .8, v + 1, .1), c.p(u, v + 1.7, .1), c.p(u - .8, v + 1, .1)], "golgelik", { dunya: 1, k: 3 }); } }
  zemin(S, [[-46, -34], [46, -34], [46, 50], [-46, 50]]); cinar(S, 25, 0, 14, 10, 4); servi(S, 24, 0, -6, 13, 6); cinar(S, -27, 0, 16, 9, 8); servi(S, 21, 0, -12, 10, 3);
} };
/* Boğaz kıyısındaki ve son dönem camileri */
/* resmin dışına uzanan kıyı: kareyi büyütmez; denize bakan yüzü taş örgülü (on: +z, sag: +x) */
const kara = (S, x0, x1, z0, z1, y0, y1, yon) => { const e = S.disi; S.disi = 1; const b = S.blok((x0 + x1) / 2, y0, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, { ust: "rihtim" }); if (yon) { const c = b[yon], L = Math.min(c.en, 130), u = yon === "on" && x0 < 0 ? c.en - L : 0; if (yon === "on") S.blok((x0 + x1) / 2, y1 - .45, z1 + .12, x1 - x0, .45, .25, { ust: "rihtim" }); else S.blok(x1 + .12, y1 - .45, (z0 + z1) / 2, .25, .45, z1 - z0, { ust: "rihtim" }); taslar(S, c, u, 0, u + L, y1 - y0 - .4, .7, .5, 9); } S.disi = e; };
const rihtim = (S, x, z, w, d, y0, y1, t = 5) => { const b = S.blok(x, y0, z, w, y1 - y0, d); silme(S, x, y1 - .45, z, w, d, .25, .45); for (const c of [b.on, b.sag, b.sol]) taslar(S, c, 0, 0, c.en, y1 - y0 - .4, .7, .5, t); return b; };
Y.ortakoy = { goz: [119.2, 20, -29.2], bak: [0, 0, 5], deniz: 1, ufuk: -30, kiyi: 3, taban: 5, cer: [[20, -4.6, -16], [20, -4.6, 34], [-20, -1, 34], [8.1, 43.8, 9.2]], kur(S) {
  const h = 14.6, W = 15.6, b = S.blok(0, -1, 0, W, h + 1, W, { ust: "kursun" }); for (const c of [b.sag, b.sol, b.arka]) { for (const [v, q] of [[2.2, 4.9], [8.6, 5.2]]) gozler(S, c, 3, v, 2.3, q, "yuv", { a: 1.5, b: c.en - 1.5, soz: .3, kafes: [3, 3] }); S.cizgi([c.p(0, 7.9, .03), c.p(c.en, 7.9, .03)], 3, { dunya: 1 }); S.cizgi([c.p(0, 1.4, .03), c.p(c.en, 1.4, .03)], 3, { dunya: 1 }); }
  for (const s of [-1, 1]) for (const [dz, n] of [[0, 4]]) for (let i = 0; i < n; i++) { const z = (i / (n - 1) - .5) * (W - 1.8); S.torna(s * (W / 2 + .2), .4, z + dz, [[.46, 0], [.46, .5], [.34, .6], [.31, 6.2], [.5, 6.8]], 12, { kir: .9 }); S.torna(s * (W / 2 + .2), 7.5, z + dz, [[.44, 0], [.33, .3], [.3, 5.4], [.5, 6]], 12, { kir: .9 }); }
  silme(S, 0, 7.2, 0, W, W, .75, .35); silme(S, 0, h - 1, 0, W, W, .8, .9); S.blok(0, h - .1, 0, W - .9, 1.7, W - .9, { ust: "kursun" }); silme(S, 0, h + 1.4, 0, W - .9, W - .9, .25, .4);
  S.torna(0, h + 1.6, 0, [[7.3, 0], [7.3, .5], [6.9, .6], [6.9, 2.6], [7.3, 2.8], [7.3, 3.2], [6.6, 3.4]], 72, { kir: .9 }); { const c = S.silindir(0, h + 2.2, 0, 6.92, 0, 2); ara(0, TAU * 6.92, 20, (u) => S.cizgi([c.p(u, .1, .03), c.p(u, 1.95, .03)], 4, { dunya: 1, pay: .1 })); } kubbe(S, 0, h + 4.9, 0, 6.6, { yk: .92, dil: 24, al: 3 });
  for (const a of [-1, 1]) for (const q of [-1, 1]) { const x = a * 6.7, z = q * 6.7; S.torna(x, h + 1.4, z, [[1.15, 0], [1.15, .6], [.92, .7], [.92, 3.2], [1.2, 3.4], [1.2, 3.8]], 8, { duz: 1 }); kubbe(S, x, h + 5.1, z, .95, { yk: 1.5, dil: 8, al: 1.5 }); }
  /* iki katlı hünkâr kasrı: ortada giriş, öne çıkan iki kanat; minareler kanatların içinden yükselir */
  C.kasir(S, { x: 0, z: 10.6, w: 13, d: 6, h: 10.4, kat: 2, cati: 0, ara: 2.6, sac: .6 }); for (const s of [-1, 1]) { C.kasir(S, { x: s * 9.6, z: 13.6, w: 7.6, d: 12.4, h: 10.4, kat: 2, cati: 1.1, ara: 2.5, sac: .7 }); minare(S, s * 8.1, 9.2, { h: 41, r: .95, ser: [27.5], kaide: 1.35, kursu: 13, yuz: 10, kul: 8, alemh: 2.6 }); }
  P.basamak(S, 0, -1, 13.6, 9, 7, .2, .5); rihtim(S, 0, 7, 40, 46, -4.6, -1); S.yuz([[-20, -.99, -16], [20, -.99, -16], [20, -.99, 30], [-20, -.99, 30]], "rihtim");
  /* arkası kara: kıyı sola doğru sürer */ kara(S, -156, 20, 30, 260, -4.6, -1, "sag"); for (const [x, z, h, t] of [[9, 40, 10, 4], [-6, 37, 9, 7], [10, 60, 11, 2], [2, 78, 10, 5], [-30, 40, 12, 8]]) cinar(S, x, -1, z, h, t); for (const [x, z, w, d, h, r2, cu] of [[-16, 54, 12, 11, 10, 0, 1], [-20, 72, 13, 12, 13, .05], [-24, 92, 13, 12, 11, 0, 1], [-46, 60, 14, 13, 15, .1]]) P.ev(S, x, -1, z, w, d, h, r2, { cumba: cu });
} };
Y.beylerbeyicami = { goz: [40, 22, 132], bak: [0, 0, 6], deniz: 1, ufuk: -30, tepe: 9, taban: 5, cer: [[-32, -3.4, 30], [32, -3.4, 30], [14.6, 38.8, 12], [-14.6, 38.8, 12]], kur(S) {
  C.tek(S, { W: 18, L: 18, D: 15, H: 26, kh: 3.2, tp: .72, sira: [[5, .08, .26], [5, .42, .22]], kus: [.94], kt: 1.3, kule: .13, kuleh: .6, kuleyk: 1.3, dil: 24, nk: 16, satir: [[1.3, 1.5, 2.9, "dik", 4.2, { alin: 1 }], [6.2, 1.5, 2.9, "yuv", 4.2]] });
  C.kasir(S, { x: 0, z: 13.4, w: 25, d: 8, y: 0, h: 9.6, kat: 2, direk: 3, cati: 1.9, ara: 2.5, pw: 1.3, sac: .9 }); for (const s of [-1, 1]) minare(S, s * 14.6, 12, { h: 36, r: 1.02, ser: [23.5], kaide: 1.5, kursu: 7.4, yuz: 12, kul: 7.6, alemh: 2.6 });
  /* rıhtım, avlu duvarı ve deniz kapısı */
  rihtim(S, 0, 11, 58, 38, -3.4, -.4); kara(S, -230, -29, -90, 30, -3.4, -.4, "on"); kara(S, 29, 230, -90, 30, -3.4, -.4, "on"); kara(S, -29, 29, -90, -8, -3.4, -.4); { const zc = 26, y = -.4; for (const s of [-1, 1]) { const w = S.blok(s * 16, y, zc, 25, 3.6, .8); silme(S, s * 16, y + 3.5, zc, 25, .8, .2, .35); gozler(S, w.on, 6, .9, 1.7, 1.9, "dik", { kafes: [4, 3] }); } const k = S.blok(0, y, zc, 5.6, 5.6, 1.3).on; silme(S, 0, y + 5.4, zc, 5.6, 1.3, .35, .5); goz(S, k, 2.8, 0, 2.7, 4, "yuv", { ton: "golgelik" }); for (const s of [-1, 1]) { const w = S.blok(s * 28.4, y, 10, .8, 3.6, 32); silme(S, s * 28.4, y + 3.5, 10, .8, 32, .2, .35); gozler(S, s > 0 ? w.sag : w.sol, 8, .9, 1.7, 1.9, "dik", { kafes: [4, 3] }); } }
  cinar(S, 22, -.4, 17, 9, 4, { dis: 0 }); cinar(S, -22, -.4, 16, 8.5, 7, { dis: 0 }); for (const [x, z, h, t] of [[-35, 21, 9, 5], [36, 20, 9.4, 3], [-52, 23, 8, 8], [58, 22, 8.4, 6]]) cinar(S, x, -.4, z, h, t); for (const [x, z, w, d, h, r2, cu] of [[-44, 8, 13, 11, 10, 0, 1], [45, 6, 13, 11, 11, 0, 1], [-60, 0, 14, 12, 13, 0], [62, 0, 13, 12, 9, 0], [-36, -16, 13, 12, 12, 0], [36, -26, 13, 12, 14, 0]]) P.ev(S, x, -.4, z, w, d, h, r2, { cumba: cu });
} };
Y.nusretiye = { goz: [23.8, 30, 156.1], bak: [0, 0, 6], kur(S) {
  const tb = 2.4, t = C.tek(S, { W: 18.6, L: 18.6, D: 15.4, H: 33, tb, kh: 3, sira: [[5, .08, .26], [5, .42, .22], [3, .69, .15]], kus: [.94, 1.07], kt: 1.5, kule: .15, kuleh: 2.6, kuleyk: 2.1, dil: 24, nk: 20, satir: [[1.2, 1.7, 3.2, "yuv", 4.4], [6.4, 1.6, 3, "yuv", 4.4], ["silme", 5.4]] }); for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU; alem(S, Math.cos(a) * 8.3, t.yk + 3.2, Math.sin(a) * 8.3, 1.5); }
  S.blok(0, -2, 6, 44, tb + 2, 33); C.revak(S, { w: 14, z: 9.4, e: 6, y: tb, h: 8.4, n: 3, tip: "yuv", orta: .8, sr: .42 });
  for (const s of [-1, 1]) { C.kasir(S, { x: s * 14.2, z: 12, w: 13, d: 8.4, y: tb, h: 10.4, kat: 2, direk: 3, cati: 1.8, ara: 2.4, pw: 1.3 }); minare(S, s * 11.6, 7.2, { y: tb, h: 48, r: .98, ser: [28, 36.5], kaide: 1.5, kursu: 12.6, yuz: 14, kul: 8, alemh: 2.8 }); }
  P.basamak(S, 0, 0, 22.4, 10, 8, tb / 8, .5); zemin(S, [[-50, -36], [50, -36], [50, 56], [-50, 56]]); cinar(S, 30, 0, 10, 10, 4); servi(S, 27, 0, -6, 13, 6); cinar(S, -30, 0, 12, 9, 8);
} };
Y.hamidiye = { goz: [-64, 26, 118], bak: [0, 0, 3], kur(S) {
  const W = 18, L = 28, h = 13, b = S.blok(0, -1, 0, W, h + 1, L, { ust: "kursun" }), dis = (x, y, z, w, d) => { const f = P.yeniAile(); for (const [A, B] of [[[-1, 1], [1, 1]], [[1, 1], [1, -1]], [[-1, -1], [-1, 1]]]) { const c = S.cephe([x + (A[0] * w) / 2, y, z + (A[1] * d) / 2], [x + (B[0] * w) / 2, y, z + (B[1] * d) / 2], 1), n = Math.round(c.en / .55); for (let i = 0; i < n; i++) { const u = ((i + .5) * c.en) / n; S.cizgi([c.p(u - .16, -1.05, .02), c.p(u, -.62, .02), c.p(u + .16, -1.05, .02)], 4, { dunya: 1, aile: f + A + B, ara: .8 }); S.cizgi([c.p(u, -.6, .02), c.p(u, -.12, .02)], 4, { dunya: 1, aile: f + A + B + 1, ara: .8 }); } } };
  for (const c of [b.sag, b.sol]) { gozler(S, c, 7, 2.4, 1.5, 4, "siv", { kafes: [2, 2], alin: 0 }); gozler(S, c, 7, 7.6, 1.5, 4, "siv", { kafes: [2, 2] }); S.cizgi([c.p(0, 7, .03), c.p(c.en, 7, .03)], 3, { dunya: 1 }); } silme(S, 0, h - .9, 0, W, L, .55, .9); S.blok(0, h - .1, 0, W + .5, .8, L + .5, { ust: "kursun" }); dis(0, h - .9, 0, W, L);
  /* yüksek kasnak: on altı sivri pencere, dilimli kubbe */
  const zk = 4.6, r = 5.2; S.torna(0, h, zk, [[r * 1.28, 0], [r * 1.28, 1.2], [r * 1.08, 1.6]], 16, { duz: 1 }); S.torna(0, h + 1.5, zk, [[r, 0], [r, 7.4]], 16, { duz: 1 }); for (let i = 0; i < 16; i++) { const a = ((i + .5) / 16) * TAU, en = 2 * r * Math.sin(PI / 16), ap = r * Math.cos(PI / 16), t = [-Math.sin(a), Math.cos(a)], c = S.cephe([Math.cos(a) * ap + t[0] * en / 2, h + 1.5, zk + Math.sin(a) * ap + t[1] * en / 2], [Math.cos(a) * ap - t[0] * en / 2, h + 1.5, zk + Math.sin(a) * ap - t[1] * en / 2], 7.4); goz(S, c, en / 2, .9, 1.15, 5.2, "siv", { kafes: [2, 2] }); }
  S.torna(0, h + 8.8, zk, [[r, 0], [r + .5, .3], [r + .5, .9], [r - .1, 1]], 32, { kir: .9 }); kubbe(S, 0, h + 9.6, zk, r * .97, { yk: .92, dil: 24, al: 2.8 });
  /* giriş: taçkapı biçiminde çıkıntı; iki yanda alçak kanatlar */
  { const k = S.blok(0, -1, L / 2 + 1, 9, 17.4, 3.4, { ust: "kursun" }), c = k.on; silme(S, 0, 15.6, L / 2 + 1, 9, 3.4, .5, .8); S.blok(0, 16.3, L / 2 + 1, 8.6, .8, 3, { ust: "kursun" }); dis(0, 15.6, L / 2 + 1, 9, 3.4); goz(S, c, 4.5, 2, 5, 12.6, "siv", { ton: "golgelik", soz: .5, K: 12 }); goz(S, c, 4.5, 8.2, 2.6, 5, "siv", { kafes: [3, 3], d: .05 }); goz(S, c, 4.5, 2, 2.4, 4.6, "siv", { d: .05 }); P.basamak(S, 0, -1, L / 2 + 2.7, 7, 6, .33, .5); }
  for (const s of [-1, 1]) { const x = s * 14.6, k = S.blok(x, -1, 8, 11.4, 10, 14, { ust: "kursun" }); silme(S, x, 8.3, 8, 11.4, 14, .5, .8); S.blok(x, 9, 8, 11.6, .6, 14.2, { ust: "kursun" }); dis(x, 8.3, 8, 11.4, 14); for (const c of [k.on, k.sag, k.sol, k.arka]) { gozler(S, c, Math.round(c.en / 3.2), 1.9, 1.3, 2.8, "siv", { kafes: [2, 1] }); gozler(S, c, Math.round(c.en / 3.2), 5.6, 1.3, 2.9, "siv", { kafes: [2, 1] }); } P.basamak(S, x, -1, 15, 5, 6, .33, .5); }
  minare(S, 10.4, 12.6, { h: 38, r: .95, ser: [25.5], kaide: 1.4, kursu: 13.4, yuz: 14, kul: 7.4, alemh: 2.6 });
  zemin(S, [[-46, -36], [46, -36], [46, 50], [-46, 50]], -.6); cinar(S, 30, -.6, 4, 10, 4); servi(S, 29, -.6, -8, 13, 6); servi(S, -27, -.6, -9, 12, 9); cinar(S, -30, -.6, 6, 8, 8);
} };
const sinan = require("./sinan.js")(Y); require("./saray.js")(Y, sinan);
require("./esya.js")(Y);
require("./durak.js")(Y, { rihtim, kara, ...sinan });
module.exports = Y;
