// ─────────────────────────────────────────────────────────────
//  RUMELİ HİSARI: ayrı model. Kule çapı ve yüksekliği TDV'nin verdiği ölçülerden, sahnede 1,25 kat büyük
//  Yedi dönem aynı parçalardan kurulur; bugünkü hâli hep sahnededir, eskiler zaman çizgisi açılınca kurulur (22c-tarih.js)
// ─────────────────────────────────────────────────────────────
// Yerel eksen: u içeri (yamaç yukarı) artı, v kuzeye artı. ad, u, v, yarıçap, yükseklik, köşe sayısı (0: yuvarlak)
const HK = [['halil', -42, 6, 10, 22, 12], ['saruca', 42, 72, 10.2, 28, 0], ['zaganos', 48, -68, 11.4, 21.5, 0]];
const HB = [[-41, 34], [-35, 62], [-9, 67], [17, 70], [54, 50], [60, 25], [63, -3], [62, -28], [56, -49], [20, -66], [-9, -62], [-36, -55], [-41, -24]]; // on üç küçük burç
const HT = [.50, .45, .37], HT2 = [.44, .39, .31], HAH = [.34, .23, .13];
const HISAR = { q: null, yy: 0, D: [], uz: null, K: null };
const hisarYer = (u, v) => { const q = HISAR.q, c = Math.cos(HISAR.yy), s = Math.sin(HISAR.yy); return [q.x + c * u - s * v, q.z + s * u + c * v]; };
function hisarYeri() { // yollardan önce: surların içinden geçen yol çizilmez, dış duvar kıyı yolunun gerisinde kalır
  let [x, z] = LL(41.08492, 29.0562); const yy = kiyiYon(x, z), d = kiyi(x, z); x -= Math.cos(yy) * (d - 82); z -= Math.sin(yy) * (d - 82); HISAR.q = { x, y: yuk(x, z), z }; HISAR.yy = yy; YER.hisar = HISAR.q; const k = HK.map(q => [q[1], q[2]]); HISAR.K = [k[0], [-58, 14], [-58, -4], k[0], ...HB.slice(0, 4), k[1], ...HB.slice(4, 9), k[2], ...HB.slice(9)].map(q => { const l = 1 + 7 / Math.hypot(...q); return hisarYer(q[0] * l, q[1] * l); }); // yolun yarı genişliği kadar dışarıda
}
const hisarda = (x, z) => { if (Math.hypot(x - HISAR.q.x, z - HISAR.q.z) > 110) return false; const K = HISAR.K; let r = false; for (let i = 0, j = K.length - 1; i < K.length; j = i++) if (K[i][1] > z !== K[j][1] > z && x < (K[j][0] - K[i][0]) * (z - K[i][1]) / (K[j][1] - K[i][1]) + K[i][0]) r = !r; return r; };
// Yolun surların dışında kalan parçaları; yol noktaları haritanın köşesinden ölçülür
function hisarYolu(P) {
  let g = false; for (let i = 0; i < P.length && !g; i += 2) g = Math.hypot(P[i] + G.x0 - HISAR.q.x, P[i + 1] + G.z0 - HISAR.q.z) < 400; if (!g) return [P];
  const L = []; let c = null; for (let i = 2; i < P.length; i += 2) { const dx = P[i] - P[i - 2], dz = P[i + 1] - P[i - 1], n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 3)); for (let j = i === 2 ? 0 : 1; j <= n; j++) { const x = P[i - 2] + dx * j / n, z = P[i - 1] + dz * j / n; if (hisarda(x + G.x0, z + G.z0)) { g = 1; c = null; } else if (c) c.push(x, z); else L.push(c = [x, z]); } }
  return g === 1 ? L.filter(q => q.length > 2) : [P];
}
function hisarHazirla() { // boşluk ve çarpma: bina ile ağaçlardan önce
  for (const [u, v, r] of [[0, 0, 62], [30, -46, 40], [30, 46, 40], [56, 0, 26], [-10, 50, 30], [-10, -46, 30], [42, 72, 20], [48, -68, 20]]) BOSLUK.push([...hisarYer(u, v), r]);
  for (const [, u, v, r, h] of HK) { const p = hisarYer(u, v); CARP.push([p[0], p[1], r + 1, -99, yuk(...p) + h + 2]); }
}
const hEv = (B, x, y, z, a, w, d, h, r) => { B.yer(x, y, z, a); B.f = .5; B.kutu(0, -3, 0, w, 3.6, d, HT2); B.kutu(0, .6, 0, w, h * .5, d, r, MZ.BOYA); B.kutu(0, .6 + h * .5, .35, w + .5, h * .5, d + .7, r, MZ.BOYA); for (const i of [-1, 0, 1]) for (const s of [-1, 1]) B.kutu(i * w * .3, .9 + h * .58, .35 + s * (d / 2 + .36), .62, 1.0, .06, [.07, .06, .06], MZ.BOYA); B.kirma(0, .6 + h, .35, w + .5, d + .7, 1.5, [.36, .15, .08]); B.geri(); };
const hAgac = (B, x, y, z, s, k) => { B.yer(x, y, z, k * 6, s); B.f = .3; B.torna(0, -1, 0, [[.34, 0], [.22, 3.4]], 6, [.14, .09, .05], MZ.BOYA); const c = [[.115, .170, .050], [.150, .190, .062], [.085, .140, .050]][k * 3 | 0]; for (const [a, b, e, r] of [[0, 4.6, 0, 2.3], [1.1, 3.9, .7, 1.6], [-1, 4.2, -.8, 1.7]]) B.torna(a, b - r * .8, e, [[.05, 0], [r * .82, r * .35], [r, r * .85], [r * .7, r * 1.45], [.05, r * 1.75]], 9, c, MZ.YAPRAK, { yum: true }); B.geri(); };
class Hisar extends Kule {
  kule([, u, v, r, H, n], o) { // o.or: ne kadarı bitti, o.kulah, o.iskele
    const p = hisarYer(u, v), y = yuk(...p), k = n || 28, d = n ? { duz: true } : {}, h = H * o.or, h1 = Math.min(h, H * .80); this.yer(p[0], y, p[1], n ? .26 : 0); this.f = .8;
    const pr = [[r * 1.09, -14], [r * 1.07, 0], [r * 1.01, 3.4], [r * .97, h1]]; if (o.or < 1) pr.push([r * .97 - 3.6, h1], [r * .97 - 3.6, Math.max(0, h1 - 5)], [0, Math.max(0, h1 - 5)]); else pr.push([r * .97 - .8, h1], [r * .97 - .8, h1 - 1.5], [r * .60, h1 - 1.5], [r * .58, H - 1], [r * .58 - .7, H - 1], [r * .58 - .7, H - 2], [0, H - 2]); this.torna(0, 0, 0, pr, k, HT, GT.tas, d);
    if (o.or === 1) { const mz = (R, Y, m, b) => { for (let i = 0; i < m; i++) { const a = (i + .5) / m * TAU; this.yer(Math.cos(a) * R, Y, Math.sin(a) * R, -a); this.kutu(0, 0, 0, .75, 1.5, b, HT, 0); this.geri(); } }; mz(r * .97 - .4, h1, Math.round(r * 2), 1.7); if (!o.kulah) mz(r * .58 - .35, H - 1, Math.round(r * 1.3), 1.5); for (const [q, m] of [[.30, 5], [.55, 7]]) for (let i = 0; i < m; i++) this.pencere(i / m * TAU + q * 3, H * q, r * (n ? .955 : .985), .5, 1.5, { renk: HT2 }); }
    if (o.kulah) this.torna(0, H - 1, 0, [[r * .64, 0], [r * .60, .5], [r * .30, r * .52], [.12, r * 1.02]], k, GT.kursun, MZ.KURSUN, d);
    this.geri(); if (o.iskele && (o.or < 1 || o.iskele > 1)) this.iskele(p[0], y, p[1], r + 1.8, Math.max(5, h + 3));
  }
  iskele(x, y, z, r, h) { this.f = 0; const k = 14; this.yer(x, y, z); for (let i = 0; i < k; i++) { const a = i / k * TAU, b = (i + 1) / k * TAU, A = this.yz(a, 0, r), C = this.yz(b, 0, r); this.kutu(A[0], -8, A[2], .22, h + 8, .22, [.42, .29, .16], MZ.BOYA); for (let t = 2.4; t < h; t += 3.4) { const D = this.yz(a, t, r - 1.1), E = this.yz(b, t, r - 1.1); this.dort([A[0], t, A[2]], [C[0], t, C[2]], [C[0], t + .2, C[2]], [A[0], t + .2, A[2]], [.42, .29, .16], MZ.BOYA); if ((i + t * 2 | 0) % 3) this.dort([A[0], t, A[2]], [C[0], t, C[2]], E, D, [.46, .33, .19], MZ.BOYA); } } this.geri(); }
  burc(u, v, h, o) { const p = hisarYer(u, v), y = yuk(...p), r = 3.7; if (o.or <= 0) return; this.yer(p[0], y, p[1]); this.f = .7; const t = h * o.or; this.torna(0, 0, 0, [[r * 1.1, -12], [r * 1.05, 0], [r, t], [r - .7, t], [r - .7, t - 1.2], [0, t - 1.2]], 14, HT, GT.tas); if (o.or === 1) { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; this.yer(Math.cos(a) * (r - .35), t, Math.sin(a) * (r - .35), -a); this.kutu(0, 0, 0, .7, 1.3, 1.5, HT, 0); this.geri(); } if (o.kulah) this.torna(0, t + 1.2, 0, [[r + .3, 0], [r * .5, 2.6], [.1, 5]], 14, GT.kursun, MZ.KURSUN); } this.geri(); }
  sur(a, b, h, o) { // iki kule arasında basamak basamak yamaca oturan duvar
    const A = hisarYer(...a), C = hisarYer(...b), L = Math.hypot(C[0] - A[0], C[1] - A[1]), n = Math.max(1, Math.round(L / 4.6)), w = Math.atan2(-(C[1] - A[1]), C[0] - A[0]), q = HISAR.q, dis = -Math.sign((C[0] - A[0]) * (q.z - A[1]) - (C[1] - A[1]) * (q.x - A[0])), t = h * o.or; if (t <= 0) return;
    for (let i = 0; i < n; i++) { const k = (i + .5) / n, x = lerp(A[0], C[0], k), z = lerp(A[1], C[1], k), y = yuk(x, z); this.yer(x, y, z, w); this.f = .6; const l = L / n + .1, s = o.or < 1 ? hash2(i, a[0]) * 1.4 * Math.min(1, t / 3) : 0; this.kutu(0, -9, 0, l, 9 + t - s, 3.3, HT, GT.tas, 0); if (o.or === 1) for (const e of [-.25, .25]) this.kutu(e * l, t, dis * 1.25, l * .30, 1.35, .7, HT, 0); if (o.top && i % 2) { this.kutu(0, .7, dis * 1.62, 1.25, 1.25, .12, [.035, .03, .028], MZ.BOYA); } this.geri(); }
  }
  hisar(o) {
    HK.forEach((k, i) => this.kule(k, { ...o, or: o.kul?.[i] ?? 1 })); if (o.sur > 0) { const s = { or: o.sur, kulah: o.kulah }, K = HK.map(k => [k[1], k[2]]), z = [K[0], HB[0], HB[1], HB[2], HB[3], K[1], HB[4], HB[5], HB[6], HB[7], HB[8], K[2], HB[9], HB[10], HB[11], HB[12], K[0]]; for (let i = 0; i + 1 < z.length; i++) { const deniz = z[i][0] < -34 && z[i + 1][0] < -34; this.sur(z[i], z[i + 1], deniz ? 9 : 8, { ...s, top: deniz && o.sur === 1 }); } for (const [u, v] of HB) this.burc(u, v, 12.5, s); }
    if (o.sur === 1) for (let i = 0; i < 7; i++) { const a0 = -1.25 + i * .357, a1 = a0 + .357, P = a => [-42 - Math.cos(a) * 17.5, 6 + Math.sin(a) * 24]; this.sur(P(a1), P(a0), 4.6, { or: 1, top: i % 2 === 0 }); } // hisarpeçe: kıyıdaki dış duvar
  }
  mescid(tam) { const p = hisarYer(2, 4), y = yuk(...p); this.yer(p[0], y, p[1], -HISAR.yy); this.f = .6; if (tam) { this.kutu(0, -5, 0, 11, 11, 9, HT, GT.tas, 0); this.kirma(0, 6, 0, 11, 9, 3, [.27, .29, .32], MZ.KURSUN); } else this.torna(0, -3, 0, [[4.2, 0], [4.2, 3.7], [3.4, 3.7], [3.4, 3.1], [0, 3.1]], 20, HT, GT.tas); if (!tam) for (let i = 0; i < 7; i++) this.torna(0, yuk(...hisarYer(9.2 + i * 1.6, 4)) - y - 1.6, 0, [[6.4 + i * 1.6, 0], [6.4 + i * 1.6, 2.1], [8.1 + i * 1.6, 2.1]], 26, i % 2 ? [.50, .48, .44] : [.44, .42, .38], MZ.BOYA, { a0: -1.35, a1: 1.35 }); // açık hava tiyatrosunun basamakları yamaca yaslanır
 this.torna(6.6, -4, 4, [[1.3, 0], [1.3, 6], [.85, 7], [.80, tam ? 17 : 11]], 12, [.55, .33, .22], GT.tas); if (tam) { this.torna(6.6, 11.6, 4, [[.85, 0], [1.4, .8], [1.4, 1.6], [.7, 1.6], [.68, 4.4]], 12, HT, 0); this.torna(6.6, 16, 4, [[.85, 0], [.06, 4]], 12, GT.kursun, MZ.KURSUN); } this.geri(); }
  serp(n, tohum, f) { const r = mulberry(tohum); for (let i = 0, k = 0; k < n && i < n * 12; i++) { const u = -30 + r() * 80, v = -52 + r() * 108; if (HK.some(q => Math.hypot(u - q[1], v - q[2]) < q[3] + 5) || Math.hypot(u - 2, v - 4) < 13 || u > 50 - Math.abs(v) * .12 || Math.abs(v) > 50 + u * .22) continue; const p = hisarYer(u, v); f(p[0], yuk(...p), p[1], r, k++); } }
  santiye(cadir) { const r = mulberry(41); this.serp(26, 77, (x, y, z, q, i) => { this.f = .3; if (i % 3 === 0) { this.yer(x, y, z, q() * 6); for (let k = 0; k < 9; k++) this.kutu((q() - .5) * 3.4, -.3 + (k > 5 ? .8 : 0), (q() - .5) * 2.6, .8 + q() * .7, .8, .7 + q() * .5, k % 2 ? HT : HT2, 0); this.geri(); } else if (i % 3 === 1 && cadir) { this.torna(x, y - .5, z, [[2.3, 0], [2.2, 1.9], [.08, 4.2]], 10, i % 2 ? [.72, .67, .56] : [.60, .20, .13], MZ.BOYA); } else for (let k = 0; k < 4; k++) hKisi(this, x + q() * 4, z + q() * 4, q); }); for (let i = 0; i < 26; i++) { const [x, z] = hisarYer(-52 + r() * 5, -44 + r() * 96); hKisi(this, x, z, r); } }
}
const hKisi = (B, x, z, r) => { const y = yuk(x, z); if (kiyi(x, z) < 2) return; B.yer(x, y, z, r() * 6); B.f = 0; const c = [[.56, .50, .40], [.42, .14, .10], [.20, .26, .20], [.24, .22, .34]][r() * 4 | 0]; B.kutu(0, 0, 0, .5, .95, .36, c, MZ.BOYA); B.kutu(0, .95, 0, .56, .5, .34, c.map(q => q * .8), MZ.BOYA); B.torna(0, 1.42, 0, [[.12, 0], [.17, .12], [.13, .3]], 6, [.46, .30, .21], MZ.BOYA); B.torna(0, 1.66, 0, [[.22, 0], [.27, .12], [.14, .26], [.02, .3]], 6, [.76, .73, .66], MZ.BOYA); B.geri(); };
const HISAR_DONEM = [
  B => B.serp(46, 9, (x, y, z, r) => hAgac(B, x, y, z, .8 + r() * .7, r())),
  B => { B.hisar({ kul: [.10, .06, .06], sur: .14 }); B.santiye(1); },
  B => { B.hisar({ kul: [1, .62, .56], sur: .48, iskele: 1 }); B.santiye(1); },
  B => { B.hisar({ sur: 1, kulah: 1 }); B.mescid(1); for (const [, u, v, r, h] of HK) { const p = hisarYer(u, v); B.yer(p[0], yuk(...p), p[1]); B.bayrak(h + r * .9, 6, [.46, .012, .02], 4); B.geri(); } B.serp(7, 31, (x, y, z, r, i) => { for (let k = 0; k < 4; k++) hKisi(B, x + r() * 3, z + r() * 3, r); }); },
  B => { B.hisar({ sur: 1 }); B.mescid(1); B.serp(34, 5, (x, y, z, r, i) => i % 4 === 3 ? hAgac(B, x, y, z, .7 + r() * .4, r()) : hEv(B, x, y, z, HISAR.yy + (r() - .5) * .7, 6 + r() * 2, 5 + r(), 6.4 + r() * 1.6, [[.20, .135, .085], [.34, .27, .20], [.46, .41, .33], [.27, .13, .085], [.24, .21, .18]][r() * 5 | 0])); },
  B => { B.hisar({ sur: 1, iskele: 2 }); B.mescid(0); B.serp(12, 8, (x, y, z, r) => hAgac(B, x, y, z, .6 + r() * .4, r())); },
  B => { B.hisar({ sur: 1 }); B.mescid(1); B.serp(52, 8, (x, y, z, r) => hAgac(B, x, y, z, .7 + r() * .7, r())); },
];
// kes: yerden yükseklik; ağ, o yüksekliğin altında görünür
function hisarAg(i) {
  const B = new Hisar(true); HISAR_DONEM[i](B); const g = B.geo(), P = g.attributes.position, Z = new Float32Array(P.count); let boy = 0; for (let k = 0; k < P.count; k++) { Z[k] = Math.max(0, yuk(P.getX(k), P.getZ(k))); boy = Math.max(boy, P.getY(k) - Z[k]); } g.setAttribute('aZ', new THREE.BufferAttribute(Z, 1)); const kes = { value: new V2(-999, 9999) }, m = katman(new THREE.Mesh(g, yapiMalzemesi(5, kes)), 0, 1, 2); m.kes = kes; m.boy = boy; SAHNE.add(m); return m;
}
function hisarKur() { HISAR.uz = hisarAg(6); }
