// ─────────────────────────────────────────────────────────────
//  CİBALİ: kesik köşeli sıvalı yapı, yanındaki kiremit çatılı ev, spor salonu ve çevreleri
//  Ayak izi uydu görüntüsünden, cepheler site sahibinin gönderdiği dört fotoğraftan (29 Aralık 2026). Avluya bakan yüzler fotoğrafta yok, sade bırakıldı
//  Yerel ölçü metre: x+ doğudaki sokak, z+ güney; kat boyu 3,3. Zemin batıda bir kat yüksektir
// ─────────────────────────────────────────────────────────────
const YPK = { x: -2414, z: -289, r: .486, y: 9.9, K: 3.3, SV: [.80, .735, .575], AK: [.80, .795, .77], KR: [.52, .195, .095], TS: [.71, .635, .52], AH: [.24, .105, .045], MT: [.27, .30, .335], KY: [.052, .125, .075], DU: [.4, .4] };
const ypkYer = (a, b) => { const c = Math.cos(YPK.r), s = Math.sin(YPK.r); return [YPK.x + (a * c + b * s) * AO, YPK.z + (b * c - a * s) * AO]; }, ypkZem = (a, b) => (yuk(...ypkYer(a, b)) - YPK.y) / AY;
// Sıva: doku yeri sabit tutulur, taş derzi çıkmaz
const sivaD = (B, a, b, c, d, r) => B.dort(a, b, c, d, r, 0, 0, 0, YPK.DU, YPK.DU, YPK.DU, YPK.DU);
// Duvar parçası: s0..s1, y0..y1, düzlem z. D: boşluklar [s0, s1, y0, y1]
function ypkDuvar(B, s0, s1, y0, y1, z, D, r, tas) {
  const q = (a, b, c, d) => { if (b - a < .01 || d - c < .01) return; const P = [[a, c, z], [b, c, z], [b, d, z], [a, d, z]]; tas ? B.dort(...P, r, B.yk ? MZ.YARMA : 0) : sivaD(B, ...P, r); };
  const S = [...new Set([s0, s1, ...D.flatMap(k => [k[0], k[1]])])].filter(s => s >= s0 && s <= s1).sort((a, b) => a - b); let bas = s0; // boşluksuz komşu şeritler birleşir
  for (let i = 1; i < S.length; i++) { const m = (S[i - 1] + S[i]) / 2, L = D.filter(k => k[0] < m && k[1] > m).sort((a, b) => a[2] - b[2]); if (!L.length) continue; q(bas, S[i - 1], y0, y1); bas = S[i]; let y = y0; for (const k of L) { q(S[i - 1], S[i], y, k[2]); y = k[3]; } q(S[i - 1], S[i], y, y1); } q(bas, s1, y0, y1);
}
// Ak söve: dışı kalın, araları ince ızgara. X, Y: çizgilerin yerleri
function ypkSove(B, X, Y, z, k = .13) {
  const A = YPK.AK, f = z + .055, x0 = X[0] - k, x1 = X.at(-1) + k, y0 = Y[0] - k, y1 = Y.at(-1) + k, q = (a, b, c, d) => sivaD(B, [a, c, f], [b, c, f], [b, d, f], [a, d, f], A);
  q(x0, X[0], y0, y1); q(X.at(-1), x1, y0, y1); for (let i = 1; i < X.length - 1; i += 2) q(X[i], X[i + 1], y0, y1); for (let i = 0; i < X.length; i += 2) { q(X[i], X[i + 1], y0, Y[0]); q(X[i], X[i + 1], Y.at(-1), y1); for (let j = 1; j < Y.length - 1; j += 2) q(X[i], X[i + 1], Y[j], Y[j + 1]); }
  sivaD(B, [x0, y1, f], [x1, y1, f], [x1, y1, z], [x0, y1, z], A); sivaD(B, [x0, y0, z], [x1, y0, z], [x1, y0, f], [x0, y0, f], A); sivaD(B, [x0, y0, z], [x0, y0, f], [x0, y1, f], [x0, y1, z], A); sivaD(B, [x1, y0, f], [x1, y0, z], [x1, y1, z], [x1, y1, f], A);
}
// Pencere: ahşap doğrama, içeri çekik cam; dm: camın parmaklığı
function ypkCam(B, a, b, c, d, z, bx, dm, cr = YPK.AH) {
  if (!B.yk) { B.dort([a, c, z + .05], [b, c, z + .05], [b, d, z + .05], [a, d, z + .05], cr, MZ.VITRIN, 0, 0, [0, 0], [bx, 0], [bx, 1], [0, 1]); return; }
  const A = YPK.AK, e = z - .24; B.dort([a, c, e], [b, c, e], [b, d, e], [a, d, e], cr, MZ.VITRIN, 0, 0, [0, 0], [bx, 0], [bx, 1], [0, 1]); sivaD(B, [a, c, z], [a, c, e], [a, d, e], [a, d, z], A); sivaD(B, [b, c, e], [b, c, z], [b, d, z], [b, d, e], A); sivaD(B, [a, d, e], [b, d, e], [b, d, z], [a, d, z], A); sivaD(B, [a, c, z], [b, c, z], [b, c, e], [a, c, e], A);
  if (dm) { const D = [.035, .035, .04], g = z + .13; for (let i = 0, n = Math.max(3, Math.round((b - a) / .19)); i <= n; i++) { const x = lerp(a, b, i / n); B.dort([x - .016, c - .05, g], [x + .016, c - .05, g], [x + .016, d + .05, g], [x - .016, d + .05, g], D, MZ.BOYA); } for (const y of [c, (c + d) / 2, d]) B.dort([a - .05, y - .018, g + .005], [b + .05, y - .018, g + .005], [b + .05, y + .018, g + .005], [a - .05, y + .018, g + .005], D, MZ.BOYA); }
}
// Pencere kümesi: [orta, adet, en, ara, kat, tür] · p altında kiremit rengi pano, t taş kat, d demirli, k küçük kare, b bodrum, c çift kanat panolu
function ypkKume(g, z) {
  const [s, n, w, ar, k, t] = g, y = k * YPK.K, X = []; for (let i = 0; i < n; i++) { const a = s - (n * w + (n - 1) * ar) / 2 + i * (w + ar); X.push(a, a + w); }
  const [c, d] = t === 'k' ? [y + 1.75, y + 2.25] : t === 'b' ? [y + .75, y + 1.35] : t === 't' || t === 'd' ? [y + 1.05, y + 2.75] : [y + 1.32, y + 2.92], p = t === 'p' || t === 'c' ? [y + .26, y + 1.16] : null; return { X, c, d, p, z, t };
}
const ypkDelik = q => { const D = []; for (let i = 0; i < q.X.length; i += 2) D.push([q.X[i], q.X[i + 1], q.c, q.d]); return D; };
function ypkKumeCiz(B, q) {
  for (let i = 0; i < q.X.length; i += 2) { const a = q.X[i], b = q.X[i + 1]; ypkCam(B, a, b, q.c, q.d, q.z, q.t === 'c' ? 2 : 1, q.t === 'd'); if (q.p) { const f = q.z + (B.yk ? .02 : .05); sivaD(B, [a, q.p[0], f], [b, q.p[0], f], [b, q.p[1], f], [a, q.p[1], f], YPK.KR); } }
  if (B.yk) { ypkSove(B, q.X, q.p ? [q.p[0], q.p[1], q.c, q.d] : [q.c, q.d], q.z, q.t === 'k' ? .11 : .15); const a = q.X[0] - .2, b = q.X.at(-1) + .2; B.blok((a + b) / 2, q.c - .10, q.z + .09, b - a, .07, .2, YPK.AK, MZ.BOYA, YPK.AK, MZ.BOYA); }
}
// Silme: duvar boyunca dönen ak kuşak
const ypkBant = (B, a, b, y, z, h = .24, t = .12) => { const A = YPK.AK, f = z + t; sivaD(B, [a, y, f], [b, y, f], [b, y + h, f], [a, y + h, f], A); sivaD(B, [a, y + h, f], [b, y + h, f], [b, y + h, z], [a, y + h, z], A); sivaD(B, [a, y, z], [b, y, z], [b, y, f], [a, y, f], A); sivaD(B, [a, y, z], [a, y, f], [a, y + h, f], [a, y + h, z], A); sivaD(B, [b, y, f], [b, y, z], [b, y + h, z], [b, y + h, f], A); };
// Cepheler sırayla döner: dışarıdan bakınca soldan sağa. t: taşın çıktığı kat, c: çıkmalar, sc: saçaksız (kule ya da kuyu), u: üst kot
const YPK_ST = 4 * 3.3, YPK_KULE = YPK_ST + 3.7, YPK_KUYU = YPK_ST + 2.2, YPK_C = .55;
const YPK_YUZ = [
  { a: [-14.4, -4.2], b: [-14.4, 4.8], t: 2, c: [[1.1, 4.4], [5.1, 8.4]], kapi: [5.35, 7.45], g: [[2.75, 2, .85, .42, 1, 't'], ...[2, 3].flatMap(k => [[2.75, 2, .85, .42, k, 'p'], [6.75, 2, .85, .42, k, 'p']])], boru: [.35, 8.75] },
  { a: [-14.4, 4.8], b: [-14.4, 7.6], t: 2, sc: 1, u: YPK_KULE, kule: [[1.4, 2, .78, .3]], g: [[1.4, 2, .7, .4, 1, 'b']] },
  { a: [-14.4, 7.6], b: [-10, 7.6], t: 2, sc: 1, u: YPK_KULE, g: [] }, { a: [-10, 7.6], b: [-5.8, 7.6], t: 2, sc: 1, u: YPK_KUYU, g: [[2.1, 1, .8, 0, 3, 'k']] }, { a: [-5.8, 7.6], b: [-5.8, 5.2], t: 2, sc: 1, u: YPK_KUYU, g: [] },
  { a: [-5.8, 5.2], b: [1.7, 5.2], t: 2, g: [2, 3].flatMap(k => [[1.9, 2, .85, .42, k, 'p'], [5.4, 2, .85, .42, k, 'p']]) }, { a: [1.7, 5.2], b: [1.7, 13.4], t: 1, g: [[2.2, 2, .85, .42, 3, 'p'], [5.8, 2, .85, .42, 3, 'p']] },
  { a: [1.7, 13.4], b: [9.5, 13.4], t: 1, g: [[1.9, 2, .8, .45, 0, 'd'], [5.2, 2, .8, .45, 0, 'd'], ...[1, 2, 3].flatMap(k => [1.3, 3.1, 4.9, 6.7].map(s => [s, 1, .5, 0, k, 'k']))], boru: [7.5] },
  { a: [9.5, 13.4], b: [9.5, -4], t: 1, c: [[.8, 3.9], [5.7, 9.2], [10.1, 13.6]], boru: [.3, 9.65], g: [[2.35, 2, .85, .42, 0, 'd'], [4.8, 1, .8, 0, 0, 'd'], [7.45, 3, .7, .32, 0, 'd'], [11.85, 3, .7, .32, 0, 'd'], [14.6, 1, .75, 0, 0, 'd'], ...[1, 2, 3].flatMap(k => [[2.35, 2, .85, .42, k, 'p'], [4.8, 1, .75, 0, k, 'p'], [7.45, 3, .75, .3, k, 'p'], [11.85, 3, .75, .3, k, 'p'], [14.6, 1, .75, 0, k, 'p'], [16.35, 1, .75, 0, k, 'p']])] },
  { a: [9.5, -4], b: [9.5, -12.4], t: 1, sc: 1, u: YPK_KULE, g: [[.95, 1, .75, 0, 4, 'p']] },
  { a: [9.5, -12.4], b: [5, -12.4], t: 1, sc: 1, u: YPK_KULE, kule: [[2.5, 2, .95, .35]], g: [] },
  { a: [5, -12.4], b: [-6.6, -12.4], t: 2, c: [[.7, 4.4], [5.5, 9.4]], boru: [.3, 10], g: [[2.2, 1, 2, 0, 0, 'd'], [1.5, 1, .8, 0, 1, 't'], [3.7, 1, .8, 0, 1, 'd'], [7.45, 3, .75, .32, 1, 'd'], [10.6, 1, .8, 0, 1, 't'], ...[2, 3].flatMap(k => [[2.55, 3, .75, .3, k, 'p'], [7.45, 3, .75, .3, k, 'p'], [10.6, 1, .8, 0, k, 'p']])] },
  { a: [-6.6, -12.4], b: [-7.7, -11.9], t: 2, g: [] },
  { a: [-7.7, -11.9], b: [-13.9, -5.4], t: 2, c: [[2.9, 6.2]], g: [[1.75, 2, .75, .45, 1, 't'], [3.6, 1, .8, 0, 1, 't'], [5.5, 1, .8, 0, 1, 't'], [7.35, 2, .75, .4, 1, 't'], ...[2, 3].flatMap(k => [[1.75, 1, 1.5, 0, k, 'c'], [3.7, 1, .8, 0, k, 'p'], [5.4, 1, .8, 0, k, 'p'], [7.35, 1, 1.5, 0, k, 'c']])] },
  { a: [-13.9, -5.4], b: [-14.4, -4.2], t: 2, g: [], boru: [.65] },
];
const ypkYon = Y => { const L = Math.hypot(Y.b[0] - Y.a[0], Y.b[1] - Y.a[1]), d = [(Y.b[0] - Y.a[0]) / L, (Y.b[1] - Y.a[1]) / L]; return { L, d, n: [-d[1], d[0]] }; };
// Köşe: iki komşu yüzün kendi payı kadar ötelenmiş çizgilerinin kesişimi; aynı doğrultudaysa iki nokta
function ypkKose(p, q, w, o1, o2) { const D = q.n[0] * w.n[1] - q.n[1] * w.n[0]; if (Math.abs(D) < 1e-3) return [[p[0] + q.n[0] * o1, p[1] + q.n[1] * o1], [p[0] + w.n[0] * o2, p[1] + w.n[1] * o2]]; const v = [p[0] + (o1 * w.n[1] - o2 * q.n[1]) / D, p[1] + (o2 * q.n[0] - o1 * w.n[0]) / D]; return [v, v]; }
function ypkYuz(B, Y) {
  const { L, d } = ypkYon(Y), K = YPK.K, C = Y.c || [], ust = Y.u || YPK_ST, n = Math.ceil(ust / K - .01); B.yer(Y.a[0], 0, Y.a[1], Math.atan2(-d[1], d[0]));
  const cik = k => k > 1 ? C : [], Q = Y.g.map(g => { const c = cik(g[4]).find(c => g[0] > c[0] && g[0] < c[1]); return ypkKume(g, c ? YPK_C : 0); });
  if (Y.kule) for (const [s, m, w, ar] of Y.kule) { const X = [], N = []; for (let i = 0; i < m; i++) { const a = s - (m * w + (m - 1) * ar) / 2 + i * (w + ar); X.push(a, a + w); } const b = Y.t === 2 ? K * 2 - .35 : .5; for (let y = b, i = Y.t === 2 ? 0 : 1; y < ust - 1.2; i++) { const cam = i % 2 === 0, h = cam ? 1.75 : Math.min(1.55, ust - .5 - y); if (h < .7) break; N.push([y, y + h, cam]); y += h + .16; } // merdiven kulesi: alttan üste cam ve pano sırası
    for (const [c, e, cam] of N) for (let i = 0; i < X.length; i += 2) { if (cam) { Q.push({ X: [X[i], X[i + 1]], c, d: e, ozel: 1 }); ypkCam(B, X[i], X[i + 1], c, e, 0, 1); } else { const f = B.yk ? .02 : .05; sivaD(B, [X[i], c, f], [X[i + 1], c, f], [X[i + 1], e, f], [X[i], e, f], YPK.KR); } } if (B.yk) ypkSove(B, X, N.flatMap(q => [q[0], q[1]]), 0, .16); }
  for (let k = -1; k < n; k++) {
    const y0 = k < 0 ? -4 : k * K, y1 = Math.min(ust, k < 0 ? 0 : (k + 1) * K), tas = k < Y.t, P = []; let s = 0; for (const [a, b] of cik(k)) { P.push([s, a, 0], [a, b, YPK_C]); s = b; } P.push([s, L, 0]);
    for (const [a, b, z] of P) { const D = B.yk ? Q.flatMap(ypkDelik).filter(q => q[0] >= a && q[1] <= b).map(q => [q[0], q[1], Math.max(q[2], y0), Math.min(q[3], y1)]).filter(q => q[3] > q[2]) : []; if (Y.kapi && k < 2 && k >= 0) D.push([...Y.kapi, y0, k ? K * 2 - .3 : y1]); ypkDuvar(B, a, b, y0, y1, z, D, tas ? YPK.TS : YPK.SV, tas); if (z && k === 2) { sivaD(B, [a, y0, 0], [b, y0, 0], [b, y0, z], [a, y0, z], YPK.AK); } if (z) { sivaD(B, [a, y0, 0], [a, y0, z], [a, y1, z], [a, y1, 0], YPK.SV); sivaD(B, [b, y0, z], [b, y0, 0], [b, y1, 0], [b, y1, z], YPK.SV); }
      if (B.yk && k >= Y.t && !Y.kule) ypkBant(B, a, b, y0 - .12, z, .26, z && k === 2 ? .2 : .1); else if (B.yk && Y.kule && k >= Y.t) for (const [u, v] of [[a, Q.at(-2).X[0] - .2], [Q.at(-1).X[1] + .2, b]]) if (v - u > .2) ypkBant(B, u, v, y0 - .12, z, .26, .1); }
  }
  for (const q of Q) if (!q.ozel) ypkKumeCiz(B, q);
  if (B.yk) for (const s of Y.boru || []) { const y = Math.max(ypkZem(Y.a[0] + d[0] * s, Y.a[1] + d[1] * s), -1); B.torna(s, y, .12, [[.065, .5], [.065, YPK_ST - .1 - y]], 5, [.74, .70, .60], MZ.BOYA); }
  if (Y.kapi) ypkKapi(B, Y); if (Y.u) { sivaD(B, [0, ust, 0], [L, ust, 0], [L, ust + .16, 0], [0, ust + .16, 0], YPK.AK); }
  B.geri();
}
function ypkKapi(B, Y) { // girinti, dört basamak, camı işlemeli ahşap kapı
  const [a, b] = Y.kapi, K = YPK.K, m = (a + b) / 2, zy = ypkZem(Y.a[0] - .4, Y.a[1] + m), y = zy + .68, u = K * 2 - .3, D = 1.7, A = [.76, .72, .63], W = [.36, .155, .06], k = B.yk ? MZ.YARMA : 0;
  B.dort([a, zy - 1, 0], [a, zy - 1, -D], [a, u, -D], [a, u, 0], YPK.TS, k); B.dort([b, zy - 1, -D], [b, zy - 1, 0], [b, u, 0], [b, u, -D], YPK.TS, k); sivaD(B, [a, u, -D], [b, u, -D], [b, u, 0], [a, u, 0], YPK.AK); B.dort([a, y, -D], [b, y, -D], [b, u, -D], [a, u, -D], W, MZ.BOYA);
  for (let i = 0; i < 4; i++) B.blok(m, zy - 1, -D / 2 - .15 * (3 - i) + .42 - i * .02, b - a, 1 + .17 * (4 - i), D + .3 - i * .0 - .32 * (4 - i) * 0 - .64 + .32 * i, A, MZ.BOYA, A, MZ.BOYA);
  if (!B.yk) return; const c = [.70, .70, .66], f = -D + .05, h = u - .55; for (const [p, q, r] of [[a + .08, a + .42, 1], [m - .36, m + .36, 2], [b - .42, b - .08, 1]]) { B.dort([p, y + .45, f], [q, y + .45, f], [q, h - .12, f], [p, h - .12, f], c, MZ.VITRIN, 0, 0, [0, 0], [r, 0], [r, 5], [0, 5]); } B.dort([a + .08, h, f], [b - .08, h, f], [b - .08, u - .1, f], [a + .08, u - .1, f], c, MZ.VITRIN, 0, 0, [0, 0], [6, 0], [6, 1], [0, 1]);
  for (const s of [-1, 1]) B.blok(m + s * .56, y, f + .02, .1, h - y, .1, [.28, .115, .045], MZ.BOYA, null); B.blok(m, h - .1, f + .02, b - a, .1, .1, [.28, .115, .045], MZ.BOYA, null); B.blok(m + .42, y + 1.0, f + .06, .05, .3, .07, [.62, .56, .40], MZ.ALTIN, null); B.dort([m - .35, u - .02, -.6], [m + .35, u - .02, -.6], [m + .35, u - .02, -.25], [m - .35, u - .02, -.25], [1, .8, .5], MZ.ISIK);
  for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) if (i % 8 === 0 || j !== 1) B.blok(a + .1 + i * (b - a - .2) / 8, zy - .1, 1.25 + j * .3, .2, .125, .26, [.62, .59, .52], 0, [.62, .59, .52], 0); // kapının önündeki taş kakma
}
// Saçak, kurşuni alın ve çatı
function ypkCati(B) {
  const N = YPK_YUZ.length, Q = YPK_YUZ.map(ypkYon), y0 = YPK_ST, y1 = y0 + .78, y2 = y1 + .75, o = .82, ic = i => YPK_YUZ[i].sc ? 0 : -1.7, H = [], A = YPK.AK, M = YPK.MT;
  YPK_YUZ.forEach((Y, i) => {
    const q = Q[i], g = (i + N - 1) % N, s = (i + 1) % N, W = (v, z) => [Y.a[0] + q.d[0] * v + q.n[0] * z, Y.a[1] + q.d[1] * v + q.n[1] * z], Pi = ypkKose(Y.a, Q[g], q, ic(g), ic(i))[1], Ps = ypkKose(Y.b, q, Q[s], ic(i), ic(s)), Pe = Ps[0]; H.push(Pi); if (Math.hypot(Pe[0] - Ps[1][0], Pe[1] - Ps[1][1]) > .05) H.push(Pe); if (Y.sc) return;
    const C = []; for (const [a, b] of Y.c || []) C.length && a - C.at(-1)[1] < 1.75 ? C.at(-1)[1] = b : C.push([a, b]); const T = [[0, 0]]; for (const [a, b] of C) T.push([a, 0], [a, YPK_C], [b, YPK_C], [b, 0]); T.push([q.L, 0]);
    const oy = YPK_YUZ[g].sc ? null : ypkKose(Y.a, Q[g], q, o, o)[1], sy = YPK_YUZ[s].sc ? null : ypkKose(Y.b, q, Q[s], o, o)[0], lok = p => [(p[0] - Y.a[0]) * q.d[0] + (p[1] - Y.a[1]) * q.d[1], o], E = T.map(([v, z], j) => { if (!j) return oy ? lok(oy) : [0, o]; if (j === T.length - 1) return sy ? lok(sy) : [q.L, o]; return [v + ((j - 1) % 4 < 2 ? -o : o), z + o]; }), si = lok(Pi)[0], se = lok(Pe)[0];
    const n3 = (p, y) => [p[0], y, p[1]]; for (let j = 1; j < T.length; j++) { const a = W(...E[j - 1]), b = W(...E[j]), a0 = W(...T[j - 1]), b0 = W(...T[j]), ux = b[0] - a[0], uz = b[1] - a[1], l = Math.hypot(ux, uz) || 1, e = [-uz / l * .10, ux / l * .10], a1 = [a[0] - e[0], a[1] - e[1]], b1 = [b[0] - e[0], b[1] - e[1]], u = (v, k) => k === 0 ? Pi : k === T.length - 1 ? Pe : W(clamp(v, Math.min(si, se), Math.max(si, se)), ic(i));
      sivaD(B, n3(a0, y0), n3(b0, y0), n3(b, y0 - .02), n3(a, y0 - .02), A); sivaD(B, n3(a, y0 - .02), n3(b, y0 - .02), n3(b, y0 + .16), n3(a, y0 + .16), A); B.dort(n3(a, y0 + .16), n3(b, y0 + .16), n3(b1, y1), n3(a1, y1), M, MZ.KURSUN); const ia = u(E[j - 1][0], j - 1), ib = u(E[j][0], j); B.dort(n3(a1, y1), n3(b1, y1), n3(ib, y2), n3(ia, y2), M, MZ.KURSUN); // eğik kuşak
      if (B.yk) for (let k = 0, m = Math.floor(l / .62); k < m; k++) { const t = (k + .5) / m, p = [lerp(a[0], b[0], t) + e[0] * .3, lerp(a[1], b[1], t) + e[1] * .3], c = ux / l * .022, d = uz / l * .022; B.dort([p[0] - c, y0 + .16, p[1] - d], [p[0] + c, y0 + .16, p[1] + d], [p[0] + c - e[0], y1 + .05, p[1] + d - e[1]], [p[0] - c - e[0], y1 + .05, p[1] - d - e[1]], [.19, .215, .245], MZ.CELIK); } }
    for (const [v, p, yk] of [[0, oy, YPK_YUZ[g].sc], [q.L, sy, YPK_YUZ[s].sc]]) if (yk) { const a = W(v, 0), b = W(v, o); B.dort(n3(a, y0 - .02), n3(b, y0 - .02), n3(b, y1), n3(a, y1), M, MZ.CELIK); }
  });
  B.tavan([H], y2, M); // düz üst
  const KT = [.70, .62, .49], ak = YPK.SV, kutu = (x0, z0, x1, z1, u, ust) => { const c = [(x0 + x1) / 2, (z0 + z1) / 2], w = x1 - x0, d = z1 - z0; for (const [a, b] of [[[x0, z1], [x1, z1]], [[x1, z1], [x1, z0]], [[x1, z0], [x0, z0]], [[x0, z0], [x0, z1]]]) sivaD(B, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], u, b[1]], [a[0], u, a[1]], ak); if (B.yk) for (const [x, z, p, r] of [[c[0], z0 + .1, w, .2], [c[0], z1 - .1, w, .2], [x0 + .1, c[1], .2, d], [x1 - .1, c[1], .2, d]]) B.blok(x, u, z, p + .06, .16, r + .06, YPK.AK, MZ.BOYA, YPK.AK, MZ.BOYA); B.dort([x0, u + .02, z1], [x1, u + .02, z1], [x1, u + .02, z0], [x0, u + .02, z0], ust, 0); };
  kutu(4.99, -12.39, 9.49, -4.01, YPK_KULE, KT); kutu(-14.39, 4.81, -10, 7.59, YPK_KULE, KT); kutu(-10, 1.2, -5.81, 7.59, YPK_KUYU, KT); kutu(3, -6.6, 5, -4.01, YPK_KUYU, KT); // iki merdiven kulesi, asansör kuyuları
  B.blok(5.6, y2 - .1, 4.6, 4.3, .32, 13.4, YPK.AK, MZ.BOYA, KT, 0); // doğu kanadının krem terası
  if (B.yk) { for (const [x, z] of [[4.2, -1.2], [6.9, 10.4]]) B.blok(x, y2 + .2, z, .8, .9, .8, [.60, .62, .62], MZ.CELIK, [.5, .52, .53], MZ.CELIK); for (const [x, z] of [[-1.6, -7.2], [-4.2, -7.2]]) { B.blok(x, y2 - .05, z, 1.2, .16, 1.9, [.20, .22, .24], MZ.CELIK, [.03, .045, .06], MZ.CAM); } }
  const kus = (x, z, r) => { B.yer(x, y1 - .1, z, r); B.blok(0, 0, -.9, 2.1, 1.55, 2.0, M, MZ.CELIK, M, MZ.KURSUN); B.dort([-.72, .55, .13], [.72, .55, .13], [.72, 1.25, .13], [-.72, 1.25, .13], YPK.AH, MZ.VITRIN, 0, 0, [0, 0], [2, 0], [2, 1], [0, 1]); if (B.yk) { B.blok(0, 1.5, -.8, 2.35, .14, 2.3, M, MZ.CELIK, M, MZ.KURSUN); } B.geri(); };
  kus(-14.1, -1.4, -PI / 2); kus(-14.1, 2.5, -PI / 2); kus(-2.6, -12.0, PI); kus(1.6, -12.0, PI); { const q = Q[13], Y = YPK_YUZ[13], s = 4.55; kus(Y.a[0] + q.d[0] * s - q.n[0] * .3, Y.a[1] + q.d[1] * s - q.n[1] * .3, Math.atan2(-q.d[1], q.d[0])); }
  if (B.yk) { B.torna(-12, YPK_KULE, 6.2, [[.05, 0], [.03, 2.6]], 4, [.5, .5, .5], MZ.CELIK); for (const y of [1.5, 1.9, 2.3]) B.blok(-12, YPK_KULE + y, 6.2, 1.1 - y * .25, .03, .03, [.5, .5, .5], MZ.CELIK, null); }
}
// Kiremit çatılı ev: ak sıva, koyu ahşap doğrama. x0 z0 x1 z1, alt ve saçak kotu, pencere aralığı; g: çizilmeyen yüzler
function ypkEv(B, x0, z0, x1, z1, y0, y1, o = {}) {
  const W = [.21, .10, .05], D = [.76, .745, .70], h = (y1 - y0) / 2, g = o.g || ''; [[[x0, z0], [x0, z1]], [[x0, z1], [x1, z1]], [[x1, z1], [x1, z0]], [[x1, z0], [x0, z0]]].forEach(([a, b], i) => {
    if (g.includes(i)) return; const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = Math.max(1, Math.round(L / 2.05)), P = [], K = o.kapi === i ? Math.floor(n / 2) : -1; for (const k of [0, 1]) for (let j = 0; j < n; j++) if (k || j !== K) { const s = (j + .5) * L / n; P.push([s - .48, s + .48, y0 + k * h + .95, y0 + k * h + 2.45]); }
    B.yer(a[0], 0, a[1], Math.atan2(-d[1], d[0])); ypkDuvar(B, 0, L, y0 - 4, y0 + .5, 0, [], [.46, .27, .19], 0); ypkDuvar(B, 0, L, y0 + .5, y1, 0, B.yk ? P : [], D, 0); if (B.yk) { B.blok(L / 2, y0 + h - .1, .03, L, .16, .12, W, MZ.BOYA, W, MZ.BOYA); for (const s of [.08, L - .08]) B.blok(s, y0 + .5, .03, .16, y1 - y0 - .5, .1, W, MZ.BOYA, null); }
    for (const [p, q, c, e] of P) { ypkCam(B, p, q, c, e, 0, 2, 0, W); if (B.yk) { for (const [x, y, w, u] of [[p - .07, c - .1, .14, e - c + .2], [q + .07, c - .1, .14, e - c + .2], [(p + q) / 2, e, 1.24, .13], [(p + q) / 2, c - .13, 1.24, .13]]) B.blok(x, y, .03, w, u, .1, W, MZ.BOYA, W, MZ.BOYA); } }
    if (K >= 0) { const s = (K + .5) * L / n; B.blok(s, y0 - .6, .0, 1.5, 3, .1, [.16, .075, .04], MZ.BOYA, null); if (B.yk) B.dort([s - .5, y0 + .9, .07], [s + .5, y0 + .9, .07], [s + .5, y0 + 2.1, .07], [s - .5, y0 + 2.1, .07], W, MZ.VITRIN, 0, 0, [0, 0], [2, 0], [2, 2], [0, 2]); }
    if (o.cumba?.[0] === i) for (const s of o.cumba.slice(1)) { const w = 2.5, y = y0 + h; B.blok(s, y, .5, w, h - .15, 1, D, 0, null); B.kirma(s, y1 - .12, .5, w, 1.1, .6, CIB_KIRE, MZ.KIREMIT, .25); if (!B.yk) continue; sivaD(B, [s - w / 2, y, 0], [s + w / 2, y, 0], [s + w / 2, y, 1], [s - w / 2, y, 1], W); for (const e of [-1, 1]) { B.dort([s + e * w * .4 - .07, y - 1, .02], [s + e * w * .4 + .07, y - 1, .02], [s + e * w * .4 + .07, y, .95], [s + e * w * .4 - .07, y, .95], W, MZ.BOYA); B.blok(s + e * (w / 2 - .06), y, .98, .14, h - .15, .1, W, MZ.BOYA, null); ypkCam(B, s + e * .55 - .42, s + e * .55 + .42, y + .85, y + 2.35, 1.27, 2, 0, W); } B.blok(s, y - .05, .52, w + .1, .16, 1.08, W, MZ.BOYA, W, MZ.BOYA); }
    B.geri();
  });
  const x = (x0 + x1) / 2, z = (z0 + z1) / 2; if (B.yk) B.blok(x, y1 - .12, z, x1 - x0 + 1.0, .16, z1 - z0 + 1.0, W, MZ.BOYA, null); B.kirma(x, y1 + .02, z, x1 - x0, z1 - z0, o.ch || 1.5, CIB_KIRE, MZ.KIREMIT, .55);
}
// Çit, çalı, ağaç, araba
function ypkCit(B, a, b, h = 1.75, kapi = 0) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 2.4)), r = YPK.KY; for (let i = 0; i < n; i++) { const p = [lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n)], q = [lerp(a[0], b[0], (i + 1) / n), lerp(a[1], b[1], (i + 1) / n)], y = ypkZem(...p), v = ypkZem(...q), l = L / n; B.dort([p[0], y, p[1]], [q[0], v, q[1]], [q[0], v + h, q[1]], [p[0], y + h, p[1]], r, 52, 0, 0, [0, 0], [l * 2.4, 0], [l * 2.4, 1], [0, 1]); B.blok(p[0], y - .3, p[1], .08, h + .42, .08, r, MZ.BOYA, r, MZ.BOYA); if (i === n - 1) B.blok(q[0], v - .3, q[1], .08, h + .42, .08, r, MZ.BOYA, r, MZ.BOYA); if (kapi) { const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], w = Math.atan2(b[0] - a[0], b[1] - a[1]) + PI / 2; B.yer(m[0], (y + v) / 2, m[1], w); B.blok(0, h - .05, 0, l, .09, .07, r, MZ.BOYA, r, MZ.BOYA); B.geri(); } } }
function ypkCali(B, a, b, w, h) { // budanmış çalı: üstü ve yüzü kıpır kıpır
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-d[1], d[0]], m = B.s(3, Math.round(L / .55)), R = (i, k) => hash2(i * 7 + k * 31, k * 13 + 5) - .5, T = [[-.5, -.2], [-.54, .45], [-.5, .9], [-.28, 1.02], [.28, 1.02], [.5, .9], [.54, .45], [.5, -.2]], P = (i, k) => { const s = L * i / m, x = a[0] + d[0] * s, z = a[1] + d[1] * s, y = ypkZem(x, z), t = (T[k][0] + R(i, k) * .16) * w; return [x + n[0] * t, y + (T[k][1] + (k && k < 7 ? R(i, k + 9) * .10 : 0)) * h, z + n[1] * t]; };
  for (let i = 0; i < m; i++) for (let k = 0; k < 7; k++) B.dort(P(i, k), P(i, k + 1), P(i + 1, k + 1), P(i + 1, k), YES(.8 + .5 * hash2(i, k)), MZ.YAPRAK); for (const i of [0, m]) for (let k = 1; k < 6; k++) { const c = P(i, 0), N = [i ? d[0] : -d[0], 0, i ? d[1] : -d[1]]; B.tri(c, P(i, k), P(i, k + 1), N, N, N, YES(.9), MZ.YAPRAK, [0, 0], [1, 0], [1, 1]); if (k === 5) B.tri(c, P(i, 6), P(i, 7), N, N, N, YES(.9), MZ.YAPRAK, [0, 0], [1, 0], [1, 1]); }
}
function ypkAraba(B, x, z, r, renk, van) { // park etmiş araba
  const y = ypkZem(x, z), L = van ? 4.9 : 4.2, h = van ? 1.0 : .62, u = van ? 1.95 : 1.42, K = [.022, .026, .03]; B.yer(x, y + .02, z, r); B.blok(0, .28, 0, L, h, 1.76, renk, MZ.BOYA, renk, MZ.BOYA); const a = [-L * (van ? .47 : .40), L * (van ? .30 : .20)], b = [-L * (van ? .45 : .27), L * (van ? .16 : .06)], y0 = .28 + h, w = .84, v = .70;
  B.dort([a[0], y0, w], [a[1], y0, w], [b[1], u, v], [b[0], u, v], K, MZ.BOYA); B.dort([a[1], y0, -w], [a[0], y0, -w], [b[0], u, -v], [b[1], u, -v], K, MZ.BOYA); B.dort([a[1], y0, w], [a[1], y0, -w], [b[1], u, -v], [b[1], u, v], K, MZ.BOYA); B.dort([a[0], y0, -w], [a[0], y0, w], [b[0], u, v], [b[0], u, -v], K, MZ.BOYA); B.blok((b[0] + b[1]) / 2, u - .02, 0, b[1] - b[0] + .06, .07, v * 2 + .04, renk, MZ.BOYA, renk, MZ.BOYA);
  if (B.yk) for (const e of [-1, 1]) for (const s of [-1, 1]) { B.blok(e * L * .31, 0, s * .82, .62, .60, .2, [.03, .03, .032], MZ.BOYA, [.03, .03, .032], MZ.BOYA); B.blok(e * L * .31, .17, s * .925, .28, .28, .02, [.5, .5, .5], MZ.CELIK, null); B.dort([e * (L / 2 + .01), .62, s * .82 + (e > 0 ? .0 : -.36 * 0)], [e * (L / 2 + .01), .62, s * .5], [e * (L / 2 + .01), .78, s * .5], [e * (L / 2 + .01), .78, s * .82], e > 0 ? [.75, .75, .7] : [.35, .02, .02], MZ.BOYA); } B.geri();
}
function* cibYapi(B) {
  B.f = .34; for (const Y of YPK_YUZ) { ypkYuz(B, Y); yield; } ypkCati(B); yield;
  // güneyde, iki kanadın arasını dolduran eski evler (kotlar sokağa göre)
  B.f = .4; ypkEv(B, -13.7, 7.75, -6.4, 12.7, 3.1, 9.4, { g: '3', cumba: [1, 2.6, 5.6], kapi: 0 }); yield; ypkEv(B, -6.4, 5.35, 1.55, 12.5, 2.0, 8.5, { g: '023', cumba: [1, 5.6], kapi: 1 }); yield; B.f = 0;
  // çevre: çalı çit, tel çit, bahçe kapısı, park yeri
  ypkCali(B, [11.4, 9.6], [11.9, -4.4], 1.25, 2.15); yield;
  for (const [x, z, r, c, v] of [[12.6, -14.9, .3, [.68, .69, .70], 1], [7.2, -15.6, .12, [.70, .70, .69]], [1.9, -15.3, .06, [.16, .17, .19]]]) ypkAraba(B, x, z, r + PI, c, v);
  { const y = ypkZem(-4.6, -16.4); B.blok(-4.6, y - .8, -16.4, 5.6, 1.6, 2.6, [.42, .40, .36], 0, [.36, .35, .31], 0); B.blok(-4.6, y + .82, -16.4, 5.0, 2.4, 2.3, [.74, .75, .75], MZ.CELIK, [.70, .71, .71], MZ.CELIK); if (B.yk) for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.blok(-4.6 + sx * 2.48, y + .8, -16.4 + sz * 1.13, .13, 2.45, .13, [.05, .17, .36], MZ.BOYA, [.05, .17, .36], MZ.BOYA); if (B.yk) for (const h of [.8, 3.14]) for (const sz of [-1, 1]) B.blok(-4.6, y + h, -16.4 + sz * 1.14, 5, .12, .12, [.05, .17, .36], MZ.BOYA, [.05, .17, .36], MZ.BOYA); }
  if (!B.yk) return; yield;
  ypkCit(B, [11.8, -4.6], [13.7, -12.4]); ypkCit(B, [13.7, -12.4], [15.3, -19.4], 1.9, 1); ypkCit(B, [-14.9, -5.6], [-12.6, -13.6]); ypkCit(B, [-12.6, -13.6], [-8, -14.6]); ypkCit(B, [-14.9, -5.6], [-14.2, -5.1], 1.9, 1);
  for (const [t, w] of [[.32, 0], [.78, 0]]) { const x = lerp(13.7, 15.3, t), z = lerp(-12.4, -19.4, t), y = ypkZem(x, z); B.yer(x + .1, y + .95, z, PI / 2 + .22); B.blok(0, 0, 0, .5, .72, .02, [.80, .80, .78], MZ.BOYA, null); B.yer(0, .44, .02, 0); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, b = (i + 1) / 12 * TAU, p = (u, r) => [Math.cos(u) * r, Math.sin(u) * r, 0]; B.dort(p(a, .15), p(a, .2), p(b, .2), p(b, .15), [.62, .03, .03], MZ.BOYA); } B.geri(); B.geri(); }
  for (let i = 0; i < 13; i++) { const t = i / 12, x = lerp(12.1, 14.4, t), z = lerp(10.6, -11, t); B.torna(x, ypkZem(x, z), z, [[.21, 0], [.20, .16], [.13, .30], [0, .36]], 7, [.74, .50, .03], MZ.BOYA, { yum: true }); } // sarı kaldırım babaları
  for (const [x, z] of [[9.5 - .7, 13.5], [-2.5, -12.5]]) { const y = 2.2; B.blok(x, y, z, .16, .14, .3, [.75, .75, .75], MZ.BOYA); }
}
// ── Spor salonu: kiremit renkli panolar, ak dikmeler, hafif kavisli açık çatı. Yerel: köşe kuzeydoğuda, x− batı, z+ güney
const SPR = { x: -2422 + 3 * .62, z: -308 - 21.1 * .62, r: .535, U: 30, D: [[0, 17.2, 0], [17.2, 22, 10], [22, 26.4, 13.5], [26.4, 29.4, 17.5]] };
function* cibSpor(B) {
  const T = [.60, .47, .36], A = [.74, .74, .71], C = [.50, .515, .52], h = x => 8.3 + 2.3 * Math.sin(clamp(x / 29.4, 0, 1) * PI), U = SPR.U, m = B.s(1, 3); B.f = .3;
  const dv = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / 4.2)), d = [(x1 - x0) / L, (z1 - z0) / L], N = [-d[1], d[0]]; for (let i = 0; i < n; i++) { const p = i / n, q = (i + 1) / n, a = [lerp(x0, x1, p), lerp(z0, z1, p)], b = [lerp(x0, x1, q), lerp(z0, z1, q)]; B.dort([a[0], -8, a[1]], [b[0], -8, b[1]], [b[0], h(-b[0]), b[1]], [a[0], h(-a[0]), a[1]], T, B.yk ? MZ.YARMA : 0); if (B.yk) { B.yer(a[0] + N[0] * .06, -8, a[1] + N[1] * .06, Math.atan2(-d[1], d[0])); B.blok(.2, 0, 0, .42, 8 + h(-a[0]), .2, A, MZ.BOYA, null); B.geri(); } } };
  // dışarıdan bakınca soldan sağa: güney, doğu, kuzey, batı basamakları
  dv(-29.4, U, 0, U); dv(0, U, 0, 0); let on = 0; for (const [a, b, s] of SPR.D) { if (s) dv(-a, on, -a, s); dv(-a, s, -b, s); on = s; } dv(-29.4, on, -29.4, U); yield;
  for (const [a, b, s] of SPR.D) { const n = Math.max(1, Math.round((b - a) / 3.4 * (B.yk ? 1.6 : 1))); for (let i = 0; i < n; i++) { const p = lerp(a, b, i / n), q = lerp(a, b, (i + 1) / n), z0 = s - .9, z1 = U + .9, X = v => v <= 0 ? .9 : v >= 29.4 ? -30.3 : -v, yp = h(p) + .5, yq = h(q) + .5; B.dort([X(q), yq, z1], [X(p), yp, z1], [X(p), yp, z0], [X(q), yq, z0], C, MZ.CELIK); if (B.yk) B.blok(X(p), yp - .03, (z0 + z1) / 2, .09, .11, z1 - z0, [.42, .435, .44], MZ.CELIK, [.42, .435, .44], MZ.CELIK); for (const [z, e] of [[z1, 1], [z0, -1]]) { const l = [X(q), z], r = [X(p), z], P = [[l[0], yq - .55, z], [r[0], yp - .55, z], [r[0], yp, z], [l[0], yq, z]]; e < 0 && P.reverse(); B.dort(...P, [.46, .49, .51], MZ.CELIK); B.dort([l[0], yq - .55, z - e * .9], [r[0], yp - .55, z - e * .9], [r[0], yp - .55, z], [l[0], yq - .55, z], [.16, .17, .18], MZ.BOYA); } } }
  for (const [x, z0, z1] of [[.9, -.9, U + .9], [-30.3, 16.6, U + .9]]) { const y = 8.8; x > 0 ? B.dort([x, y - .55, z1], [x, y - .55, z0], [x, y, z0], [x, y, z1], [.46, .49, .51], MZ.CELIK) : B.dort([x, y - .55, z0], [x, y - .55, z1], [x, y, z1], [x, y, z0], [.46, .49, .51], MZ.CELIK); B.dort([x, y - .55, z0], [x, y - .55, z1], [x - Math.sign(x) * .9, y - .55, z1], [x - Math.sign(x) * .9, y - .55, z0], [.16, .17, .18], MZ.BOYA); }
  { const X = [8.2, 11.2], y = v => h(v) + .72; B.dort([-X[1], y(X[1]), 21], [-X[0], y(X[0]), 21], [-X[0], y(X[0]), 2], [-X[1], y(X[1]), 2], [.12, .17, .19], MZ.CAM); if (B.yk) for (let z = 2; z <= 21; z += 1.9) B.blok(-(X[0] + X[1]) / 2, y(9.7) - .1, z, 3.05, .16, .12, [.60, .62, .62], MZ.CELIK, [.60, .62, .62], MZ.CELIK); B.blok(-9.7, h(9.7) + .3, 24.4, 5, 1.0, 3.4, [.40, .47, .48], MZ.CELIK, [.40, .46, .47], MZ.CELIK); } // çatı ışıklığı
  B.f = 0;
}
// Şehrin ağaç düzenine yeri belli ağaç ekler: boy 1..7 (AG.BOY)
function agacDik(x, z, boy) { const i = Math.floor((x - AG.x0) / 8), j = Math.floor((z - AG.z0) / 8), k = j * AG.w + i; VERI.agac[k] = boy; (AG.yer ||= new Map()).set(k, Math.floor((x - AG.x0 - i * 8) * 32) | Math.floor((z - AG.z0 - j * 8) * 32) << 8 | 65536); }
function cibYapiYerlestir() {
  for (const [a, b, s] of [[11.5, -7.4, 2], [-12.7, -9.9, 3], [-10, -13.4, 2]]) agacDik(...ypkYer(a, b), s);
  for (const [a, b, r] of [[-10.5, -2, 3.4], [-8, -8, 2.6], [-2, -4, 3.4], [2, -9, 2.6], [6, -8, 3], [5.6, 0, 3], [5.6, 6, 2.6], [5.6, 11, 2.2], [-10.5, 4, 2.4], [-10, 10, 2.2], [-3, 9, 2.4], [11.4, 6, 1.1], [11.6, 2, 1.1], [11.8, -2, 1.1], [-4, -16, 1.8], [2, -15.5, 1.8], [8, -15.5, 1.8], [13, -16, 1.8]]) BOSLUK.push([...ypkYer(a, b), r]);
  basEkle(cibYapi, YPK.x, YPK.y, YPK.z, YPK.r, 1, { o: {} }); for (const [a, b, h] of [[-11, -2, YPK_ST], [-11, 3, YPK_ST], [-7, -7, YPK_ST], [-6, 0, YPK_ST], [-1, -7, YPK_ST], [-1, 1, YPK_ST], [4, -7, YPK_KULE], [7, -9, YPK_KULE], [6, -2, YPK_ST], [6, 4, YPK_ST], [6, 10, YPK_ST], [-11, 6, YPK_KULE]]) engelYaz(...ypkYer(a, b), 3, YPK.y + (h + 1.6) * AY); for (const [a, b] of [[-10, 10], [-3, 9]]) engelYaz(...ypkYer(a, b), 3, YPK.y + 10.6 * AY);
  const y = yuk(-2422, -308) + .3, c = Math.cos(SPR.r), s = Math.sin(SPR.r); basEkle(cibSpor, SPR.x, y, SPR.z, SPR.r, 1, { o: {} }); for (const [a, b] of [[-5, 5], [-13, 5], [-5, 14], [-13, 14], [-5, 24], [-14, 24], [-23, 24]]) engelYaz(SPR.x + (a * c + b * s) * AO, SPR.z + (b * c - a * s) * AO, 4, y + 11 * AY);
}
