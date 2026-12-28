"use strict";
/* Mimari parçalar: kubbe, kasnak, minare, kemer, pencere, sur, ağaç… Ölçüler metre. Hepsi motor.js'teki Sahne'ye yüzey ve çizgi ekler. */
const { TAU } = require("./motor.js"), PI = Math.PI;
const rast = (t) => () => { t |= 0; t = (t + 0x6d2b79f5) | 0; let x = Math.imul(t ^ (t >>> 15), 1 | t); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; // aynı sayıdan hep aynı dizi
const ara = (a, b, n, f) => { for (let i = 0; i < n; i++) f(a + ((b - a) * (i + .5)) / n, i); };
const yay = (w, tip, K = 9) => Array.from({ length: K + 1 }, (_, k) => { const x = -w / 2 + (w * k) / K; if (tip === "siv") { const q = Math.abs(x) / (w / 2); return [x, w * .6 * Math.pow(Math.max(0, 1 - Math.pow(q, 1.75)), .62)]; } if (tip === "bas") return [x, w * .2 * (1 - (2 * x / w) ** 2)]; return [x, Math.sqrt(Math.max(0, w * w / 4 - x * x))]; }); // kemer eğrisi: yuv yarım daire, siv sivri, bas basık
let AILE = 0; const yeniAile = () => "a" + ++AILE;

/* ——— Alem ——— ucu açık hilal; ölçü h metre */
function alem(S, x, y, z, h, hilal = 1) {
  const d = (cx, cy, r, a0 = 0, a1 = TAU, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const t = a0 + ((a1 - a0) * i) / n; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; });
  const k = h * .25, koy = (L, kal) => S.isaret([x, y + k, z], L.map((Q) => Q.map(([a, b]) => [a, b - k])), kal); // görünürlük alemin çeyreğinden sorulur: alttan bakınca kubbenin tepesi kendi sırtının arkasında kalır
  if (h < 1.9) return koy([[[0, 0], [0, h]], d(0, h * .3, h * .12, 0, TAU, 8)], 4);
  koy(hilal ? [[[0, 0], [0, h * .6]], d(0, h * .16, h * .085, 0, TAU, 10), d(0, h * .36, h * .06, 0, TAU, 8), d(0, h * .8, h * .2, PI * .5 + .62, PI * 2.5 - .62)] : [[[0, 0], [0, h]], [[-h * .2, h * .66], [h * .2, h * .66]]], 3);
}
/* ——— Kubbe ——— r yarıçap, yk basıklık, dil kurşun dilimi sayısı */
function kubbe(S, x, y, z, r, o = {}) {
  const { yk = .8, dil = r > 9 ? 40 : r > 4.5 ? 28 : r > 2.2 ? 16 : 0, a0 = 0, a1 = TAU, al = 0, ton = "kursun", etek = r > 3 ? .3 : 0 } = o, n = r > 6 ? 16 : r > 2.5 ? 11 : 8, seg = Math.max(18, Math.min(96, Math.round((r > 6 ? 84 : r > 2.5 ? 48 : 26) * (a1 - a0) / TAU))), pr = etek ? [[r + etek, 0], [r + etek, etek * .7], [r, etek * 1.1]] : [], e = etek * 1.1;
  for (let i = 0; i <= n; i++) { const t = (i / n) * PI / 2; pr.push([i === n ? 0 : Math.cos(t) * r, e + Math.sin(t) * r * yk]); } S.torna(x, y, z, pr, seg, { a0, a1, ton, kir: .6 });
  if (dil) { const f = yeniAile(), m = Math.round(dil * (a1 - a0) / TAU); for (let i = 0; i <= m; i++) { const a = a0 + ((a1 - a0) * (i + (a1 - a0 > 6 ? .5 : 0))) / m, L = []; if (a1 - a0 < 6 && (i === 0 || i === m)) continue; for (let k = 0; k <= 9; k++) { const t = (k / 9) * PI / 2 * (i % 2 ? .8 : .95); L.push([x + Math.cos(a) * Math.cos(t) * (r + .03), y + e + Math.sin(t) * r * yk + .03, z + Math.sin(a) * Math.cos(t) * (r + .03)]); } S.cizgi(L, 4, { aile: f, orta: 3, ara: 1.15 }); } }
  if (al) alem(S, x, y + e + r * yk - .05, z, al, o.hilal ?? 1); return y + e + r * yk;
}
/* ——— Pencere, kapı ——— c cephe düzeni; (u, v) alt orta */
function goz(S, c, u, v, w, h, tip = "yuv", o = {}) {
  const ton = o.ton ?? "koyu", d = o.d ?? .02, ke = tip === "dik" ? [] : yay(w, tip, o.K ?? (w > 2 ? 10 : 6)), ky = tip === "dik" ? 0 : Math.max(...ke.map((p) => p[1])), hs = h - ky;
  const G = (e, t = 0) => { const s = (w + 2 * e) / w, k = tip === "dik" ? [[w / 2 + e, h + e], [-w / 2 - e, h + e]] : ke.slice().reverse().map(([x, y]) => [x * s, hs + y * s]); return [[-w / 2 - e, -t], [w / 2 + e, -t], ...k]; }, P = (L, q = d) => L.map(([a, b]) => c.p(u + a, v + b, q));
  if (ton) S.leke(P(G(0)), ton, { dunya: 1, k: o.k ?? 0, pay: c.egri ? .12 : 0 });
  if (o.soz !== 0) { const e = o.soz ?? Math.min(.34, w * .17), L = G(e, o.esik ?? e * .6); S.cizgi([...P(L), P([L[0]])[0]], 4, { dunya: 1, enaz: o.enaz ?? 1.25 }); }
  if (o.kafes) { const [a, b] = o.kafes; for (let i = 1; i < a; i++) { const x = -w / 2 + (w * i) / a, y = tip === "dik" ? h : hs + (ke.reduce((m, p) => (Math.abs(p[0] - x) < Math.abs(m[0] - x) ? p : m))[1]); S.cizgi(P([[x, 0], [x, y]], d + .01), 5, { dunya: 1, enaz: 1.7, pay: .1 }); } for (let i = 1; i <= b; i++) S.cizgi(P([[-w / 2, (hs * i) / b], [w / 2, (hs * i) / b]], d + .01), 5, { dunya: 1, enaz: 1.7, pay: .1 }); }
  if (o.alin) { const w2 = w * 1.24, L = yay(w2, "siv", 8).map(([a, b]) => [a, h + .32 + b * .82]); S.cizgi([...P(L), P([L[0]])[0]], 4, { dunya: 1, enaz: 1.3 }); } // dikdörtgen pencerenin üstündeki hafifletme kemeri
}
/* bir cephede n sıra pencere: v taban yüksekliği */
const gozler = (S, c, n, v, w, h, tip, o = {}) => { const a = o.a ?? 0, b = o.b ?? c.en; ara(a, b, n, (u, i) => { if (o.atla && o.atla(i, n)) return; goz(S, c, u, v, w, h, tip, o); }); };
/* yatay silme (çıkıntılı kuşak) */
const silme = (S, x, y, z, w, d, c = .35, h = .5, ton) => S.blok(x, y, z, w + 2 * c, h, d + 2 * c, { ton, alt: 1 });
/* taş dokusu: seyrek, kırık yatay derz çizgileri */
function taslar(S, c, u0, v0, u1, v1, sira = 1.1, sik = .4, t = 7) { // sik: derzlerin ne kadarı çizilir
  const r = rast(t * 977 + Math.round((u1 - u0) * 31)); let k = 0; for (let v = v0 + sira; v < v1 - .1; v += sira, k++) { let u = u0 + r() * 3; while (u < u1) { const l = 1.2 + r() * 3.4; if (r() < sik) { const e = Math.min(u1, u + l); S.cizgi([c.p(u, v, .02), c.p(e, v, .02)], 4, { dunya: 1, pay: .05 }); if (r() < .3 && e < u1) S.cizgi([c.p(e, v, .02), c.p(e, Math.max(v0, v - sira), .02)], 4, { dunya: 1, pay: .05 }); } u += l + r() * 2.2; } } }

/* ——— Kasnak ——— pencereli silindir; pay: pencere aralarında küçük payanda */
function kasnak(S, x, y, z, r, h, o = {}) {
  const { n = 16, a0 = 0, a1 = TAU, pw = Math.min(1.5, (r * (a1 - a0) / n) * .42), ph = h * .66, pv = h * .16, pay = 0, sil = .3, tip = "yuv", ton } = o, seg = Math.max(12, Math.round((r > 6 ? 84 : 40) * (a1 - a0) / TAU));
  S.torna(x, y, z, [[r, 0], [r, h]], seg, { a0, a1, ton }); if (sil) S.torna(x, y + h - .05, z, [[r, 0], [r + sil, .12], [r + sil, .42], [r * .96, .5]], seg, { a0, a1, ton });
  const c = S.silindir(x, y, z, r, a1, h), L = r * (a1 - a0); if (n && pw) ara(0, L, n, (u) => goz(S, c, u, pv, pw, ph, tip, { soz: o.soz ?? 0, k: 4 }));
  if (pay) for (let i = 0; i < n + (a1 - a0 < 6 ? 1 : 0); i++) { const t = a0 + ((a1 - a0) * i) / n; S.yer(x + Math.cos(t) * (r + pay / 2), y, z + Math.sin(t) * (r + pay / 2), -t, () => { S.blok(0, 0, 0, pay, h * .8, Math.min(1.3, L / n * .3), { ton }); S.blok(-pay * .12, h * .8, 0, pay * .74, h * .13, Math.min(1.3, L / n * .3) * .8, { ton }); }); }
  return y + h + .45;
}
/* ——— Minare ——— h: külah ucu (alemsiz), ser: şerefe yükseklikleri, r: gövde yarıçapı */
function minare(S, x, z, o) {
  const { y = 0, h, ser, r = 1.6, kursu = h * .17, yuz = 10, ton, alemh = 3.4, kaide = r * 2.3, kul = h * .2, kulton = "kursun", sade = 0 } = o, u = h - kul, p = Math.max(1.4, r * 1.5); let y0 = y;
  if (o.kare !== 0) { S.blok(x, y0 - 2, z, kaide * 2, kursu + 2, kaide * 2, { ton }); silme(S, x, y0 + kursu - .1, z, kaide * 2, kaide * 2, .22, .4, ton); } else { S.torna(x, y0 - 2, z, [[kaide, 0], [kaide, kursu + 2]], 8, { duz: 1, ton }); S.torna(x, y0 + kursu, z, [[kaide + .25, 0], [kaide + .25, .4]], 8, { duz: 1, ton }); }
  S.torna(x, y0 + kursu + .2, z, [[kaide * 1.0, 0], [r * 1.16, p * 1.7], [r * 1.16, p * 1.7 + .35], [r, p * 1.7 + .4]], yuz, { duz: 1, ton });
  const g0 = y0 + kursu + .6 + p * 1.7, govde = (a, b, rr) => { S.torna(x, a, z, [[rr, 0], [rr, b - a]], yuz * 2, { ton }); const f = yeniAile(); for (let i = 0; i < yuz * 2; i++) { const t = (i / yuz) * PI; S.cizgi([[x + Math.cos(t) * rr, a + .1, z + Math.sin(t) * rr], [x + Math.cos(t) * rr, (a + b) / 2, z + Math.sin(t) * rr], [x + Math.cos(t) * rr, b - .1, z + Math.sin(t) * rr]], 4, { aile: f, orta: 1, ara: .95, pay: .1 }); } };
  let a = g0, rr = r; const n = ser.length; ser.forEach((s, i) => { const q = y + s, R2 = rr * 1.95 + .15, k = rr; govde(a, q - 1.9 * k, rr);
    S.torna(x, q - 1.9 * k, z, [[k, 0], [k * 1.24, k * .42], [k * 1.24, k * .62], [k * 1.55, k * 1.08], [k * 1.55, k * 1.28], [R2, k * 1.78], [R2, 1.9 * k]], yuz * 2, { ton, kir: .995 }); // mukarnaslı kabarma
    { const f = yeniAile(); for (let j = 0; j < 44; j++) { const t = (j / 44) * TAU; S.cizgi([[x + Math.cos(t) * k * 1.27, q - 1.25 * k, z + Math.sin(t) * k * 1.27], [x + Math.cos(t) * R2, q - .14 * k, z + Math.sin(t) * R2]], 4, { aile: f, orta: 1, ara: 1, pay: .1 }); } }
    const kh = 1.15; S.torna(x, q, z, [[R2, 0], [R2, kh], [R2 - .2, kh], [R2 - .2, .1], [rr * .9, .1]], yuz * 2, { ton }); { const f = yeniAile(); for (let j = 0; j < 40; j++) { const t = ((j + .5) / 40) * TAU; S.cizgi([[x + Math.cos(t) * (R2 + .01), q + .18, z + Math.sin(t) * (R2 + .01)], [x + Math.cos(t) * (R2 + .01), q + kh - .2, z + Math.sin(t) * (R2 + .01)]], 4, { aile: f, ara: 1.05, pay: .1 }); } }
    a = q; rr *= o.petek ?? .93; });
  govde(a, y + u, rr); S.torna(x, y + u, z, [[rr, 0], [rr * 1.2, .35], [rr * 1.2, .7]], yuz * 2, { ton }); if (o.tas) S.torna(x, y + u + .7, z, [[rr * 1.12, 0], [rr * .95, kul * .2], [rr * 1.02, kul * .24], [rr * .5, kul * .6], [rr * .56, kul * .64], [.05, kul]], yuz * 2, { ton }); else { S.torna(x, y + u + .7, z, [[rr * 1.28, 0], [rr * .72, kul * .34], [.04, kul - .7]], yuz * 2, { ton: kulton, kir: .5 }); const f = yeniAile(); for (let j = 0; j < 14; j++) { const t = (j / 14) * TAU; S.cizgi([[x + Math.cos(t) * rr * 1.28, y + u + .7, z + Math.sin(t) * rr * 1.28], [x + Math.cos(t) * rr * .72, y + u + .7 + kul * .34, z + Math.sin(t) * rr * .72], [x + Math.cos(t) * .12, y + h - 1.2, z + Math.sin(t) * .12]], 4, { aile: f, ara: .9, pay: .1 }); } }
  if (alemh) alem(S, x, y + h - .2, z, alemh); return { x, z, tepe: y + h + alemh };
}
/* ——— Gerçek açıklıklı kemer dizisi ——— A'dan B'ye (dışarıdan bakınca soldan sağa); hs: üzengi, h: duvarın üstü, kal: kalınlık */
function kemerler(S, A, B, o) {
  const { y = 0, n, hs, h, kal = .9, kol = .8, tip = "siv", ayak = "sutun", sr = .34, ton, orgu = 0 } = o, c = S.cephe([A[0], y, A[1]], [B[0], y, B[1]], h), b = c.en / n, w = b - kol, K = o.K ?? 10, E = yay(w, tip, K);
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / L, uz = (B[1] - A[1]) / L, p = (u, v, d) => [A[0] + ux * u - uz * d, y + v, A[1] + uz * u + ux * d], Q = (L2, d) => S.yuz(L2.map(([u, v]) => p(u, v, d)), ton);
  for (const d of [0, -kal]) for (let i = 0; i < n; i++) { const m = (i + .5) * b, alt = ayak === "paye" ? 0 : hs; if (kol > .02) { Q([[m - b / 2, alt], [m - w / 2, alt], [m - w / 2, h], [m - b / 2, h]], d); Q([[m + w / 2, alt], [m + b / 2, alt], [m + b / 2, h], [m + w / 2, h]], d); } for (let k = 0; k < K; k++) { const [x0, y0] = E[k], [x1, y1] = E[k + 1]; Q([[m + x0, hs + y0], [m + x1, hs + y1], [m + x1, h], [m + x0, h]], d); } }
  const ie = S.etiket({ ton: ton ?? S.ton }); for (let i = 0; i < n; i++) { const m = (i + .5) * b; for (let k = 0; k < K; k++) { const [x0, y0] = E[k], [x1, y1] = E[k + 1]; S.yuz([p(m + x0, hs + y0, 0), p(m + x1, hs + y1, 0), p(m + x1, hs + y1, -kal), p(m + x0, hs + y0, -kal)], ton, ie); } if (ayak === "paye") for (const s of [-1, 1]) S.yuz([p(m + s * w / 2, 0, 0), p(m + s * w / 2, hs, 0), p(m + s * w / 2, hs, -kal), p(m + s * w / 2, 0, -kal)], ton); else S.yuz([p(m - b / 2, hs, 0), p(m - w / 2, hs, 0), p(m - w / 2, hs, -kal), p(m - b / 2, hs, -kal)], ton); }
  if (ayak === "sutun") for (let i = 0; i <= n; i++) { if ((o.ucsuz && (i === 0 || i === n))) continue; const q = p(i * b, 0, -kal / 2); if (o.basit) { S.torna(q[0], q[1], q[2], [[sr, 0], [sr, hs]], 8, { ton }); continue; } S.torna(q[0], q[1], q[2], [[sr * 1.5, 0], [sr * 1.5, .3], [sr, .45], [sr * .92, hs - .9], [sr * .98, hs - .85], [kal * .56, hs - .1], [kal * .56, hs]], 12, { ton, kir: .9 }); }
  if (orgu) for (let i = 0; i < n; i++) { const m = (i + .5) * b, J = yay(w, tip, 14); J.forEach(([x0, y0], k) => { if (!k || k === 14) return; const l = Math.hypot(x0, y0 + w * .1), nx = x0 / l, ny = (y0 + w * .1) / l; S.cizgi([p(m + x0, hs + y0, .02), p(m + x0 + nx * orgu, hs + y0 + ny * orgu, .02)], 4, { enaz: .5 }); }); S.cizgi(J.map(([x0, y0]) => { const l = Math.hypot(x0, y0 + w * .1); return p(m + x0 + (x0 / l) * orgu, hs + y0 + ((y0 + w * .1) / l) * orgu, .02); }), 4); }
  return { c, p, b, w };
}
/* ——— Çatılar ——— */
function kirma(S, x, y, z, w, d, h, sac = .7, ton = "kiremit", ara2 = 1.3) { // dört yana eğimli
  w += 2 * sac; d += 2 * sac; const a = w / 2, b = d / 2, uz = w >= d, r = uz ? a - b : b - a, T = uz ? [[x - r, y + h, z], [x + r, y + h, z]] : [[x, y + h, z - r], [x, y + h, z + r]], K = [[x - a, y, z + b], [x + a, y, z + b], [x + a, y, z - b], [x - a, y, z - b]], f = yeniAile();
  const F = uz ? [[K[0], K[1], T[1], T[0]], [K[2], K[3], T[0], T[1]], [K[1], K[2], T[1]], [K[3], K[0], T[0]]] : [[K[1], K[2], T[0], T[1]], [K[3], K[0], T[1], T[0]], [K[0], K[1], T[1]], [K[2], K[3], T[0]]];
  for (const q of F) { S.yuz(q, ton); const [p0, p1] = q, L = Math.hypot(p1[0] - p0[0], p1[2] - p0[2]), n = Math.max(2, Math.round(L / ara2)), ke = q.length === 4 ? (L - Math.hypot(q[2][0] - q[3][0], q[2][2] - q[3][2])) / 2 / L : .5, tm = q.length === 4 ? [(q[2][0] + q[3][0]) / 2, (q[2][2] + q[3][2]) / 2] : [q[2][0], q[2][2]], ux = (p1[0] - p0[0]) / L, uz2 = (p1[2] - p0[2]) / L, mx = (p0[0] + p1[0]) / 2, mz = (p0[2] + p1[2]) / 2, ic2 = (tm[0] - mx) * -uz2 + (tm[1] - mz) * ux; for (let i = 1; i < n; i++) { const t = i / n, s = Math.min(1, Math.min(t, 1 - t) / ke); S.cizgi([[p0[0] + ux * L * t, y + .03, p0[2] + uz2 * L * t], [p0[0] + ux * L * t - uz2 * ic2 * s, y + h * s + .03, p0[2] + uz2 * L * t + ux * ic2 * s]], 4, { aile: f, ara: 1.05, pay: .1 }); } }
  S.yuz([K[0], K[1], K[2], K[3]], S.ton); return S;
}
function besik(S, x, y, z, w, d, h, sac = .5, ton = "kiremit", o = {}) { // iki yana eğimli; mahya x boyunca
  const a = w / 2 + sac, b = d / 2 + sac, e = h * (sac / (d / 2)), f = yeniAile(); for (const s of [-1, 1]) { S.yuz([[x - a, y - e, z + s * b], [x + a, y - e, z + s * b], [x + a, y + h, z], [x - a, y + h, z]], ton); const n = Math.round(2 * a / (o.ara ?? 1.3)); for (let i = 1; i < n; i++) { const X = x - a + (2 * a * i) / n; S.cizgi([[X, y - e + .03, z + s * b], [X, y + h + .03, z]], 4, { aile: f + s, ara: 1.05, pay: .1 }); } S.yuz([[x + s * w / 2, y, z - d / 2], [x + s * w / 2, y, z + d / 2], [x + s * w / 2, y + h, z]], S.ton); }
}
/* ——— Mazgallı duvar ve kule ——— */
function mazgalli(S, A, B, o) {
  const { y = 0, h, kal = 2, dis = 1.5, disw = 1.5, ton } = o, L = Math.hypot(B[0] - A[0], B[1] - A[1]), r = -Math.atan2(B[1] - A[1], B[0] - A[0]), y1 = o.y1 ?? y; // y1: öbür ucun kotu (yamaçta basamaklanır)
  return S.yer((A[0] + B[0]) / 2, 0, (A[1] + B[1]) / 2, r, () => { const n = Math.max(1, Math.round(L / (disw * 2))), kat = y1 === y ? 1 : Math.max(1, Math.round(Math.abs(y1 - y) / 1.6)), C = []; for (let k = 0; k < kat; k++) { const u0 = -L / 2 + (L * k) / kat, u1 = -L / 2 + (L * (k + 1)) / kat, yy = y + ((y1 - y) * (k + .5)) / kat; C.push(S.blok((u0 + u1) / 2, yy - 3, 0, u1 - u0, h + 3, kal, { ton }).on); const m = Math.max(1, Math.round(n / kat)), dizi = () => { for (let i = 0; i < m; i++) { const u = u0 + ((u1 - u0) * (i + .5)) / m; for (const s of o.cift === 0 ? [1] : [-1, 1]) S.blok(u, yy + h, s * (kal / 2 - .3), ((u1 - u0) / m) * .56, dis, .6, { ton }); } }; if (o.ince) S.ince(dizi); else dizi(); } return C; });
}
/* ——— Ağaçlar ——— bakana dönük; S.bak: kameranın yatay yönü */
function agacYuzu(S, x, y, z, f) { const a = S.bakis ?? 0; return S.yer(x, y, z, a, f); }
/* pürüzlü küre: ağaç tacının bir öbeği */
function obek(S, x, y, z, a, b, c, ton, e, r, kaba = .13) { const n = 9, m = 16, D = Array.from({ length: n + 1 }, () => Array.from({ length: m }, () => 1 + (r() - .5) * 2 * kaba)); return agYuz(S, Array.from({ length: n + 1 }, (_, i) => { const t = (i / n) * PI; return Array.from({ length: m + 1 }, (_, j) => { const u = (j / m) * TAU, q = D[i][j % m] * (i && i < n ? 1 : 0), k = D[i][j % m]; return [x + Math.sin(t) * Math.cos(u) * a * q, y + Math.cos(t) * b * (i && i < n ? k : 1), z + Math.sin(t) * Math.sin(u) * c * q]; }); }), ton, { e }); }
function cinar(S, x, y, z, h, t = 1, o = {}) { if (!S.hf) return S.oge(() => S.hafif(() => cinar(S, x, y, z, h, t, o))); // geniş taçlı ağaç: gövde, dallar, üst üste öbekler
  const r = rast(t * 7919); agacYuzu(S, x, y, z, () => { const e = S.etiket({ ton: "agac", dis: o.dis ?? 1 }), g = h * .035, k = (o.gen ?? .36) / .36; boru(S, [[0, -.3, 0, g * 1.5], [0, h * .16, 0, g], [h * .01, h * .36, 0, g * .8], [h * .02, h * .5, 0, g * .4]], "govde", 7); boru(S, [[0, h * .26, 0, g * .7], [-h * .09, h * .42, h * .02, g * .4], [-h * .14, h * .52, h * .02, g * .2]], "govde", 6); boru(S, [[h * .005, h * .3, 0, g * .6], [h * .1, h * .43, h * .03, g * .35], [h * .15, h * .52, h * .02, g * .2]], "govde", 6);
    const O = [[0, .70, 0, .24], [-.17, .58, .02, .19], [.18, .57, .03, .19], [-.08, .82, -.02, .17], [.11, .80, 0, .17], [.02, .56, .12, .18], [-.25, .66, -.05, .13], [.26, .66, -.04, .13]]; for (const [a, b, c, q] of O) obek(S, a * k * h, b * h, c * h, q * h * k * (.92 + r() * .16), q * h * .86, q * h, "agac", e, r);
    for (let i = 0; i < 12; i++) { const [a, b, c, q] = O[i % 6], u = PI * (.9 + r() * .55), v = q * (.15 + r() * .3), X = (a * k + Math.cos(u) * v) * h, Y = (b + Math.sin(u) * v * .8) * h, l = h * .028; const Z = c * h + Math.sqrt(Math.max(0, 1 - (v / q) ** 2)) * q * h * .9; S.cizgi([[X - l, Y + l * .3, Z], [X - l * .5, Y - l * .35, Z], [X, Y + l * .1, Z], [X + l * .5, Y - l * .35, Z], [X + l, Y + l * .3, Z]], 4, { pay: h * .3 }); } });
}
function servi(S, x, y, z, h, t = 1, o = {}) { if (!S.hf) return S.oge(() => S.hafif(() => servi(S, x, y, z, h, t, o))); // servi: iğ biçimli, tüylü kenar
  const r = rast(t * 6151); agacYuzu(S, x, y, z, () => { const e = S.etiket({ ton: "agac", dis: o.dis ?? 1 }), w = h * .115, n = 13, m = 14, G = Array.from({ length: n + 1 }, (_, i) => { const k = i / n, q = w * Math.pow(Math.sin(Math.min(1, k * .97 + .045) * PI * .985), .7) * (1.12 - k * .5); return Array.from({ length: m }, () => q * (1 + (r() - .5) * .3)); }); agYuz(S, G.map((R, i) => Array.from({ length: m + 1 }, (_, j) => { const u = (j / m) * TAU, q = i === n ? 0 : R[j % m]; return [Math.cos(u) * q, h * (.05 + .95 * (i / n)), Math.sin(u) * q]; })), "agac", { e }); boru(S, [[0, -.2, 0, h * .016], [0, h * .1, 0, h * .012]], "govde", 6);
    for (let i = 0; i < 11; i++) { const Y = h * (.12 + r() * .6), l = h * (.05 + r() * .07), g = (y) => w * Math.pow(Math.sin(Math.min(1, (y / h - .05) / .95 * .97 + .045) * PI * .985), .7) * (1.12 - (y / h) * .5), t = (r() - .5) * 1.3, Q = (y, k) => { const G = g(y) * .92, X = t * k * G; return [X, y, Math.sqrt(Math.max(0, G * G - X * X))]; }; S.cizgi([Q(Y, 1), Q(Y + l * .5, .97), Q(Y + l, .9)], 4, { pay: w * .4 }); } }); }
/* Nokta ağından yumuşak yüzey: G[i][j] yerel noktalar */
function agYuz(S, G, ton, o = {}) {
  const e = o.e ?? S.etiket({ ton: ton ?? S.ton }), n = G.length, m = G[0].length, fark = (a, b) => [b[0] - a[0], b[1] - a[1], b[2] - a[2]], N = G.map((r, i) => r.map((p, j) => { const a = fark(G[Math.max(0, i - 1)][j], G[Math.min(n - 1, i + 1)][j]), b = fark(r[Math.max(0, j - 1)], r[Math.min(m - 1, j + 1)]); const c = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; return S.yon(Math.hypot(...c) < 1e-9 ? [0, 1, 0] : c); })), D = G.map((r) => r.map((p) => S.d(p)));
  for (let i = 0; i + 1 < n; i++) for (let j = 0; j + 1 < m; j++) { S.ucgen(D[i][j], D[i + 1][j], D[i + 1][j + 1], e, N[i][j], N[i + 1][j], N[i + 1][j + 1]); S.ucgen(D[i][j], D[i + 1][j + 1], D[i][j + 1], e, N[i][j], N[i + 1][j + 1], N[i][j + 1]); } return e;
}
/* Noktalar boyunca boru: P [[x, y, z, yarıçap]…] */
function boru(S, P, ton, k = 8) {
  const G = P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], t = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...t) || 1, u0 = Math.abs(t[1]) / l < .9 ? [0, 1, 0] : [1, 0, 0], q = (u0[0] * t[0] + u0[1] * t[1] + u0[2] * t[2]) / l / l, u = [u0[0] - q * t[0], u0[1] - q * t[1], u0[2] - q * t[2]], lu = Math.hypot(...u), v = [(t[1] * u[2] - t[2] * u[1]) / l / lu, (t[2] * u[0] - t[0] * u[2]) / l / lu, (t[0] * u[1] - t[1] * u[0]) / l / lu]; return Array.from({ length: k + 1 }, (_, j) => { const a2 = (j / k) * TAU, c = Math.cos(a2) * p[3], s = Math.sin(a2) * p[3]; return [p[0] + (u[0] / lu) * c + v[0] * s, p[1] + (u[1] / lu) * c + v[1] * s, p[2] + (u[2] / lu) * c + v[2] * s]; }); }); return agYuz(S, G, ton);
}
/* Mahalle evi: cumbalı ya da düz, kırma çatılı; çevreyi doldurur, soluk çizilir */
function ev(S, x, y, z, w, d, h, r = 0, o = {}) { S.oge(() => S.hafif(() => S.yer(x, y, z, r, () => { S.disi = 1; const kat = o.kat ?? Math.max(1, Math.round(h / 3.3)), b = S.blok(0, -3, 0, w, h + 3, d), kh = h / kat; for (const c of [b.on, b.sag, b.sol, b.arka]) for (let k = 0; k < kat; k++) gozler(S, c, Math.max(1, Math.round(c.en / 2.6)), 3 + k * kh + kh * .28, 1, kh * .5, "dik", { soz: 0 }); if (o.cumba) { const q = S.blok(0, kh, d / 2 + .5, w * .5, h - kh, 1); gozler(S, q.on, 2, kh * .28, 1, kh * .5, "dik", { soz: 0 }); } kirma(S, 0, h, 0, w, d, Math.min(w, d) * .24, .6, "kiremit", 2.4); if (o.baca !== 0) S.blok(w * .22, h + .4, d * .12, .8, Math.min(w, d) * .24 + 1, .8); S.disi = 0; }))); }
/* Zemin parçası: gölge düşer, kenarına çizgi çekilmez */
const zemin = (S, P, y = 0) => { (S.zeminler ??= []).push(...P.map(([x, z]) => S.d([x, y, z]))); return S.yuz(P.map(([x, z]) => [x, y, z]), "zemin", S.zemine ??= S.etiket({ ton: "zemin" })); };
/* basamaklar: önü (z+) açık */
const basamak = (S, x, y, z, w, n, bh = .3, bd = .55) => { for (let i = 0; i < n; i++) S.blok(x, y, z + (n - i) * bd / 2, w, bh * (i + 1), (n - i) * bd); };
/* çok köşeli prizmanın yüzlerinin cephe düzenleri: i yüzün sırası, a yönü */
const yuzler = (S, x, y, z, r, h, n, a0, f) => { for (let i = 0; i < n; i++) { const m = a0 + ((i + .5) * TAU) / n, en = 2 * r * Math.sin(PI / n), ap = r * Math.cos(PI / n), t = [-Math.sin(m), Math.cos(m)]; f(S.cephe([x + Math.cos(m) * ap + (t[0] * en) / 2, y, z + Math.sin(m) * ap + (t[1] * en) / 2], [x + Math.cos(m) * ap - (t[0] * en) / 2, y, z + Math.sin(m) * ap - (t[1] * en) / 2], h), i, m, en); } };
const sutun = (S, x, y, z, r, h, o = {}) => S.torna(x, y, z, [[r * 1.45, 0], [r * 1.45, h * .04], [r * 1.05, h * .07], [r, h * .1], [r * .88, h * .86], [r * 1.0, h * .87], [r * 1.0, h * .89], [r * 1.5, h * .97], [r * 1.5, h]], 16, { kir: .9, ...o });
/* mezar taşı: önü z+; k kavuklu */
const mezar = (S, x, y, z, h, k) => { S.blok(x, y - .2, z, h * .4, h + .2, .16); if (k) { S.torna(x, y + h, z, [[h * .1, 0], [h * .1, h * .1], [h * .2, h * .14], [h * .22, h * .3], [h * .12, h * .42], [0, h * .44]], 12); } else S.yuz([[x - h * .2, y + h, z + .08], [x + h * .2, y + h, z + .08], [x, y + h * 1.2, z + .08]]); };
/* Dışarıya açılan her parça kendi adıyla işaretlenir (motor.js parca) */
const adli = (o) => Object.fromEntries(Object.entries(o).map(([ad, f]) => [ad, (S, ...a) => S.parca(ad, () => f(S, ...a))]));
module.exports = { ...adli({ yuzler, sutun, mezar, agYuz, boru, alem, kubbe, gozler, silme, kasnak, minare, kemerler, kirma, besik, mazgalli, cinar, servi, ev, obek, basamak }), goz, taslar, zemin, agacYuzu, rast, ara, yay, yeniAile, adli, PI, TAU };
