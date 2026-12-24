// ─────────────────────────────────────────────────────────────
//  BEZEME: Süleymaniye'nin içi için çizilen çiçekli süsler (kubbe, çini, halı, renkli cam)
//  Hepsi bizim çizimimizdir: lale, karanfil, hatayi, penç, saz yaprağı. Yazı yoktur
// ─────────────────────────────────────────────────────────────
const BZ = {
  // sağ yarısı verilen şekli aynalayıp doldurur; P: Bezier parçaları, ilk nokta (0, y0)
  sim(g, y0, P, renk, cz, k = .035) { g.beginPath(); g.moveTo(0, y0); for (const q of P) g.bezierCurveTo(...q); for (let i = P.length - 1; i >= 0; i--) { const q = P[i], o = i ? P[i - 1].slice(4) : [0, y0]; g.bezierCurveTo(-q[2], q[3], -q[0], q[1], -o[0], o[1]); } g.closePath(); if (renk) { g.fillStyle = renk; g.fill(); } if (cz) { g.lineWidth = k; g.strokeStyle = cz; g.stroke(); } },
  yer(g, x, y, s, a, f) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); f(g); g.restore(); },
  sap(g, P, renk, k) { g.beginPath(); g.moveTo(P[0], P[1]); g.bezierCurveTo(...P.slice(2)); g.lineWidth = k; g.lineCap = 'round'; g.strokeStyle = renk; g.stroke(); },
  yaprak: (g, r, c) => BZ.sim(g, 0, [[.22, -.18, .2, -.62, 0, -1]], r, c),
  lale(g, r, c, i) { BZ.sim(g, 0, [[.36, -.02, .4, -.5, .3, -.95], [.2, -.78, .12, -.72, 0, -.62]], r, c); BZ.sim(g, -.06, [[.2, -.2, .16, -.7, 0, -1.04]], i || r, c); g.beginPath(); g.arc(0, -.12, .07, 0, TAU); g.fillStyle = c; g.fill(); },
  karanfil(g, r, c, y) { for (let i = -3; i <= 3; i++) { g.save(); g.translate(0, -.22); g.rotate(i * .40); g.beginPath(); g.moveTo(0, 0); g.lineTo(-.15, -.58); for (let j = 0; j < 4; j++) { g.lineTo(-.15 + j * .075 + .037, -.74 + (j % 2) * .03); g.lineTo(-.15 + (j + 1) * .075, -.6); } g.closePath(); g.fillStyle = r; g.fill(); g.lineWidth = .028; g.strokeStyle = c; g.stroke(); g.restore(); } BZ.sim(g, 0, [[.16, -.02, .15, -.24, .11, -.36], [.06, -.28, .03, -.28, 0, -.36]], y, c); },
  hatayi(g, r, i, c, y) { for (const [a, s] of [[1.75, .62], [1.2, .8], [.62, .95]]) for (const k of [-1, 1]) BZ.yer(g, 0, -.38, s * .66, a * k, q => BZ.sim(q, 0, [[.34, -.2, .32, -.66, 0, -1]], r, c, .05)); BZ.yer(g, 0, -.38, .72, 0, q => { BZ.sim(q, .1, [[.42, -.1, .36, -.66, 0, -1]], r, c, .05); BZ.sim(q, .02, [[.24, -.12, .2, -.46, 0, -.7]], i, c, .04); }); g.beginPath(); g.ellipse(0, -.32, .13, .1, 0, 0, TAU); g.fillStyle = y; g.fill(); g.lineWidth = .03; g.strokeStyle = c; g.stroke(); },
  penc(g, n, r, i, c) { for (let k = 0; k < n; k++) { g.save(); g.rotate(k / n * TAU); BZ.sim(g, -.1, [[.34, -.2, .3, -.86, 0, -.94]], r, c, .06); g.restore(); } g.beginPath(); g.arc(0, 0, .2, 0, TAU); g.fillStyle = i; g.fill(); g.lineWidth = .06; g.strokeStyle = c; g.stroke(); },
  // saz yaprağı: tek yana kıvrılan, kenarı dişli uzun yaprak
  saz(g, r, c, d) { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(.34, -.2, .42, -.62, .1, -1); g.bezierCurveTo(.16, -.82, .1, -.7, .02, -.62); g.lineTo(.03, -.54); g.bezierCurveTo(-.08, -.5, -.1, -.42, -.09, -.36); g.lineTo(-.03, -.33); g.bezierCurveTo(-.1, -.22, -.06, -.08, 0, 0); g.closePath(); g.fillStyle = r; g.fill(); g.lineWidth = .03; g.strokeStyle = c; g.stroke(); BZ.sap(g, [.01, -.05, .16, -.28, .2, -.6, .12, -.88], d, .035); },
  // çevresinde n kez döndürerek çizer
  don(g, x, y, n, f, a0 = 0) { for (let i = 0; i < n; i++) { g.save(); g.translate(x, y); g.rotate(a0 + i / n * TAU); f(g, i); g.restore(); } },
};
const BezDoku = Object.getPrototypeOf(THREE.DataTexture); // three.js'in doku sınıfı; küçük derlemede adıyla dışarı verilmez
function bezDoku(w, h, ciz, sar) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); ciz(g, w, h); const t = new BezDoku(c); t.colorSpace = 'srgb'; t.needsUpdate = true; if (sar) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = Math.min(8, R.capabilities.getMaxAnisotropy()); return t;
}
const bezHalka = (g, r0, r1, renk) => { g.beginPath(); g.arc(0, 0, r1, 0, TAU); g.arc(0, 0, r0, 0, TAU, true); g.fillStyle = renk; g.fill(); };
// Kubbe: tepeden bakışla çizilir; merkez kubbenin tepesi, kenar pencere dizisinin üstüdür
function bezKubbe(g, w) {
  const LC = '#24365e', KR = '#8c3226', KM = '#eadfc6', YS = '#3f6a5c', AC = '#c9b48a', PB = '#b9705c'; g.fillStyle = KM; g.fillRect(0, 0, w, w); g.translate(w / 2, w / 2); g.scale(w / 2, w / 2);
  bezHalka(g, 0, .20, LC); bezHalka(g, .20, .215, KM); bezHalka(g, .215, .262, KR); bezHalka(g, .262, .274, KM); bezHalka(g, .274, .283, LC);
  BZ.don(g, 0, 0, 12, q => { BZ.yer(q, 0, -.075, .10, 0, s => BZ.hatayi(s, KM, PB, LC, AC)); }); BZ.don(g, 0, 0, 12, q => BZ.yer(q, 0, -.105, .075, 0, s => BZ.lale(s, PB, KM, KR)), PI / 12); BZ.yer(g, 0, 0, .085, 0, q => BZ.penc(q, 8, KM, KR, LC));
  BZ.don(g, 0, 0, 40, (q, i) => BZ.yer(q, 0, -.239, .017, 0, s => BZ.penc(s, 5, KM, i % 2 ? LC : AC, KR)));
  // şemseler: iç içe iki badem, içinde hatayi ve yapraklar; aralarında dal üstünde lale ve karanfil
  BZ.don(g, 0, 0, 16, (q, i) => { const a = i % 2 ? LC : KR, b = i % 2 ? KR : LC; BZ.sim(q, -.30, [[.05, -.34, .088, -.42, .088, -.50], [.088, -.58, .05, -.66, 0, -.71]], a, KM, .006); BZ.sim(q, -.325, [[.04, -.36, .070, -.43, .070, -.50], [.070, -.57, .04, -.64, 0, -.68]], null, AC, .004); BZ.yer(q, 0, -.455, .115, 0, s => BZ.hatayi(s, KM, PB, a, AC)); for (const k of [-1, 1]) { BZ.yer(q, 0, -.455, .10, PI - k * .7, s => BZ.saz(s, k > 0 ? '#9fb7a4' : '#b8c6b0', a, a)); BZ.yer(q, k * .022, -.575, .062, k * .3, s => BZ.yaprak(s, '#b8c6b0', a)); } BZ.yer(q, 0, -.36, .05, PI, s => BZ.lale(s, PB, KM, KM)); BZ.yer(q, 0, -.60, .055, 0, s => BZ.lale(s, PB, KM, KM)); BZ.yer(q, 0, -.72, .05, 0, s => BZ.yaprak(s, b)); });
  BZ.don(g, 0, 0, 16, (q, i) => { BZ.sap(q, [0, -.30, .03, -.42, -.03, -.54, 0, -.70], YS, .006); for (const [y, k, s] of [[-.40, 1, .055], [-.40, -1, .055], [-.53, 1, .07], [-.53, -1, .07], [-.62, 1, .05], [-.62, -1, .05]]) BZ.yer(q, 0, y, s, k * .75, t => BZ.yaprak(t, YS)); BZ.yer(q, 0, -.65, .105, 0, s => i % 2 ? BZ.lale(s, KR, KM, PB) : BZ.karanfil(s, KR, KM, YS)); BZ.yer(q, 0, -.44, .024, 0, s => BZ.penc(s, 5, KR, KM, LC)); }, PI / 16);
  bezHalka(g, .775, .787, KR); bezHalka(g, .787, .795, KM); bezHalka(g, .795, .885, LC); bezHalka(g, .885, .893, KM); bezHalka(g, .893, .905, KR);
  BZ.don(g, 0, 0, 32, (q, i) => { BZ.yer(q, 0, -.806, .066, 0, s => i % 2 ? BZ.hatayi(s, KM, PB, LC, AC) : BZ.karanfil(s, PB, KM, '#9fb7a4')); for (const k of [-1, 1]) BZ.yer(q, 0, -.815, .062, k * 1.15, s => BZ.saz(s, '#9fb7a4', LC, LC)); });
  BZ.don(g, 0, 0, 48, (q, i) => { if (i % 2) BZ.yer(q, 0, -.996, .078, PI, s => BZ.lale(s, KR, KM, PB)); else { BZ.yer(q, 0, -.962, .022, 0, s => BZ.penc(s, 5, LC, KM, LC)); for (const k of [-1, 1]) BZ.yer(q, 0, -.992, .046, PI + k * .8, s => BZ.yaprak(s, YS)); } });
}
// Çini duvar: beyaz zeminde lacivert, turkuaz, kırmızı; dört kenarı birbirine oturur
function bezCini(g, w) {
  const L = '#1d3f8f', T = '#1c8f97', K = '#b8301f', B = '#f1efe6', S = '#1c2030'; g.fillStyle = B; g.fillRect(0, 0, w, w); g.scale(w, w); const her = f => { for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { g.save(); g.translate(i, j); f(); g.restore(); } };
  her(() => { for (const k of [-1, 1]) for (const e of [-1, 1]) { BZ.sap(g, [.5, .5, .5 + k * .22, .5 + e * .02, .5 + k * .34, .5 + e * .16, .5 + k * .28, .5 + e * .36], L, .009); BZ.sap(g, [.5 + k * .28, .5 + e * .36, .5 + k * .24, .5 + e * .46, .5 + k * .1, .5 + e * .46, .5, .5 + e * .5], L, .009); BZ.sap(g, [.5 + k * .3, .5 + e * .22, .5 + k * .4, .5 + e * .2, .5 + k * .46, .5 + e * .12, .5 + k * .5, .5], L, .009); } });
  her(() => { for (const k of [-1, 1]) for (const e of [-1, 1]) { BZ.yer(g, .5 + k * .16, .5 + e * .04, .2, k * (e > 0 ? 2.25 : .85), s => BZ.saz(s, T, S, B)); BZ.yer(g, .5 + k * .3, .5 + e * .3, .15, k * (e > 0 ? 2.9 : .3), s => e > 0 ? BZ.lale(s, K, S, B) : BZ.karanfil(s, K, S, T)); BZ.yer(g, .5 + k * .12, .5 + e * .45, .11, k * (e > 0 ? 1.1 : 2.0), s => BZ.yaprak(s, T, S)); BZ.yer(g, .5 + k * .41, .5 + e * .17, .045, 0, s => BZ.penc(s, 6, L, K, B)); } });
  her(() => { BZ.yer(g, .5, .62, .34, 0, s => BZ.hatayi(s, L, K, B, T)); BZ.yer(g, 0, .1, .28, 0, s => BZ.hatayi(s, T, L, B, K)); BZ.yer(g, 0, .5, .085, 0, s => BZ.penc(s, 8, K, B, S)); BZ.yer(g, .5, 0, .085, 0, s => BZ.penc(s, 8, L, B, S)); BZ.yer(g, .5, .5, .05, 0, s => BZ.penc(s, 6, B, K, L)); });
}
// Halı: kırmızı zemin; her saf bir çiçekli kuşakla ayrılır. Yatayda ve dikeyde kendini tekrarlar
function bezHali(g, w, h) {
  const K = '#7a1f1c', Kk = '#641715', L = '#1d2a4a', B = '#d9c9a6', P = '#b5564a', Y = '#4d6a55'; g.fillStyle = K; g.fillRect(0, 0, w, h); g.scale(w, w); const H = h / w, her = f => { for (let i = -1; i <= 1; i++) { g.save(); g.translate(i, 0); f(); g.restore(); } };
  for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) her(() => BZ.yer(g, (i + (j % 2) * .5) / 3 + .08, .62 + j * .33, .09, 0, s => { BZ.penc(s, 4, Kk, K, Kk); }));
  her(() => { BZ.yer(g, .5, 1.42, .5, 0, s => { BZ.sap(s, [0, .5, .02, .2, -.02, 0, 0, -.2], Y, .03); for (const k of [-1, 1]) { BZ.sap(s, [0, .3, .2 * k, .2, .34 * k, .1, .36 * k, -.1], Y, .025); BZ.yer(s, .36 * k, -.08, .3, k * .18, t => BZ.lale(t, P, B, K)); BZ.yer(s, 0, .4, .3, k * 1.1, t => BZ.saz(t, Y, Kk, Kk)); } BZ.yer(s, 0, -.12, .42, 0, t => BZ.karanfil(t, P, B, Y)); }); });
  g.fillStyle = B; g.fillRect(0, .02, 1, .022); g.fillRect(0, .398, 1, .022); g.fillStyle = L; g.fillRect(0, .042, 1, .356); BZ.sap(g, [-.01, .22, .25, .02, .25, .42, .5, .22], Y, .014); BZ.sap(g, [.5, .22, .75, .02, .75, .42, 1.01, .22], Y, .014);
  her(() => { BZ.yer(g, .25, .36, .26, 0, s => BZ.hatayi(s, P, B, L, B)); BZ.yer(g, .75, .10, .22, PI, s => BZ.karanfil(s, B, L, Y)); BZ.yer(g, 0, .30, .15, .2, s => BZ.lale(s, P, L, B)); BZ.yer(g, .5, .13, .15, PI + .2, s => BZ.lale(s, P, L, B)); for (const [x, a] of [[.08, 1.9], [.42, -1.9], [.58, 1.2], [.92, -1.2]]) BZ.yer(g, x, .22, .13, a, s => BZ.saz(s, Y, L, L)); });
}
// Yuvarlak bezeme: köşe üçgenlerinde hat levhalarının yerini gösterir
function bezMadalyon(g, w) {
  const L = '#24365e', K = '#8c3226', B = '#eadfc6', A = '#c9b48a', Y = '#9fb7a4'; g.translate(w / 2, w / 2); g.scale(w / 2, w / 2); bezHalka(g, 0, .98, K); bezHalka(g, 0, .90, B); bezHalka(g, 0, .87, L); BZ.don(g, 0, 0, 36, q => BZ.yer(q, 0, -.94, .034, 0, s => BZ.penc(s, 5, B, A, K)));
  BZ.don(g, 0, 0, 6, q => { BZ.sap(q, [0, -.1, .2, -.24, .26, -.5, .05, -.62], Y, .022); BZ.yer(q, .02, -.46, .40, 0, s => BZ.hatayi(s, B, '#b9705c', L, A)); }); BZ.don(g, 0, 0, 6, q => { BZ.yer(q, 0, -.22, .34, .25, s => BZ.saz(s, Y, L, L)); BZ.yer(q, 0, -.52, .26, 0, s => BZ.lale(s, '#b9705c', B, B)); }, PI / 6); BZ.yer(g, 0, 0, .24, 0, q => BZ.penc(q, 8, B, K, L));
}
function bezBordur(g, w, h) { const L = '#24365e', K = '#8c3226', B = '#eadfc6', Y = '#9fb7a4'; g.fillStyle = L; g.fillRect(0, 0, w, h); g.scale(h, h); const W = w / h; g.fillStyle = B; g.fillRect(0, .04, W, .03); g.fillRect(0, .93, W, .03); for (let i = -1; i <= W / 2; i++) { BZ.sap(g, [i * 2, .5, i * 2 + .5, .05, i * 2 + .5, .95, i * 2 + 1, .5], Y, .035); BZ.sap(g, [i * 2 + 1, .5, i * 2 + 1.5, .05, i * 2 + 1.5, .95, i * 2 + 2, .5], Y, .035); } for (let i = -1; i <= W; i++) { BZ.yer(g, i + .5, .86, .72, 0, s => i & 1 ? BZ.hatayi(s, B, '#b9705c', L, K) : BZ.karanfil(s, '#b9705c', B, Y)); BZ.yer(g, i, .5, .3, i & 1 ? 1 : 2.2, s => BZ.saz(s, Y, L, L)); BZ.yer(g, i, .5, .1, 0, s => BZ.penc(s, 5, B, K, L)); } }
// Renkli cam: alçı çerçeve içinde vazodan çıkan çiçekler. Koyu yerler ışık geçirmez
function bezVitray(g, w, h) {
  const A = '#0b0a0a', L = '#1546c8', T = '#17a6a0', K = '#d2261c', S = '#e8a51e', Y = '#2f9a4a', B = '#dfeaf0'; g.fillStyle = A; g.fillRect(0, 0, w, h); g.scale(w, w); const H = h / w; g.fillStyle = B; for (let y = 0; y < H * 11; y++) for (let x = 0; x < 11; x++) { g.beginPath(); g.arc((x + .5 + (y % 2) * .5) / 11, (y + .5) / 11, .034, 0, TAU); g.fill(); }
  g.lineWidth = .06; g.strokeStyle = L; g.strokeRect(.05, .05, .9, H - .1); g.lineWidth = .014; g.strokeStyle = A; g.strokeRect(.085, .085, .83, H - .17); for (let y = .1; y < H - .06; y += .1) for (const x of [.05, .95]) { g.beginPath(); g.arc(x, y, .02, 0, TAU); g.fillStyle = S; g.fill(); }
  const D = (P, k = .03) => BZ.sap(g, P, Y, k), m = H - .2; D([.5, m - .2, .5, m - .8, .5, H * .5, .5, H * .28], .036); for (const k of [-1, 1]) { D([.5, m - .3, .5 + k * .3, m - .5, .5 + k * .36, m - .8, .5 + k * .24, m - 1.0]); D([.5, m - .9, .5 + k * .2, m - 1.1, .5 + k * .32, m - 1.3, .5 + k * .26, m - 1.5]); }
  BZ.yer(g, .5, m + .04, .46, 0, s => BZ.sim(s, 0, [[.2, 0, .34, -.2, .3, -.42], [.26, -.6, .1, -.62, .12, -.78], [.08, -.8, .04, -.8, 0, -.8]], L, A, .05)); BZ.yer(g, .5, m - .1, .08, 0, s => BZ.penc(s, 6, S, K, A));
  for (const k of [-1, 1]) { BZ.yer(g, .5 + k * .24, m - .96, .27, k * .2, s => BZ.lale(s, K, A, S)); BZ.yer(g, .5 + k * .26, m - 1.46, .27, k * .15, s => BZ.karanfil(s, K, A, Y)); BZ.yer(g, .5, m - .62, .26, k * 1.0, s => BZ.saz(s, T, A, A)); BZ.yer(g, .5, m - 1.2, .22, k * .8, s => BZ.yaprak(s, Y, A)); } BZ.yer(g, .5, m - 1.55, .40, 0, s => BZ.hatayi(s, L, S, A, K)); BZ.yer(g, .5, m - .78, .30, 0, s => BZ.hatayi(s, K, S, A, T));
}
