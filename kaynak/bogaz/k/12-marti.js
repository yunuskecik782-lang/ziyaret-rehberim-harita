// ─────────────────────────────────────────────────────────────
//  KUŞLAR: martı, leylek ve yelkovan (ölçüleri 12b-kuslar.js'te). Gövde SDF ile yontulur, kemiklere bağlanır; kanat ve kuyruk telekleri her karede hesaplanır
//  ileri = −Z, yukarı = +Y. Bir birim martıda 5,7 cm (kanat açıklığı ≈ 25 birim, gümüş martının oranları)
// ─────────────────────────────────────────────────────────────
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; }, smax = (a, b, k) => -smin(-a, -b, k);
const kaps = (x, y, z, a, b, r0, r1) => { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2], t = sat((px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz)); return Math.hypot(px - dx * t, py - dy * t, pz - dz * t) - lerp(r0, r1, t); };
const elip = (x, y, z, c, r) => { const a = (x - c[0]) / r[0], b = (y - c[1]) / r[1], d = (z - c[2]) / r[2], k = Math.hypot(a, b, d); return (k - 1) * Math.min(r[0], r[1], r[2]); };
// gövde: göğüs dolgun, kuyruk sokumuna doğru incelir
function sGovde(x, y, z) {
  x = Math.abs(x); let d = elip(x, y, z, [0, -.10, -.55], [1.12, 1.10, 2.35]);
  d = smin(d, elip(x, y, z, [0, .02, 1.15], [.80, .66, 1.95]), .7); d = smin(d, elip(x, y, z, [0, .10, 2.5], [.46, .26, 1.15]), .5);
  d = smin(d, kaps(x, y, z, [0, .10, -1.7], [0, .40, -3.55], .92, .66), .55); d = smin(d, elip(x, y, z, [0, .47, -3.95], [.66, .67, .88]), .22);
  d = smin(d, elip(x, y, z, [0, .40, -4.62], [.30, .30, .36]), .30); d = smin(d, elip(x, y, z, [.30, .24, -4.15], [.32, .32, .50]), .2);
  d = smin(d, elip(x, y, z, [.78, .44, -.72], [.50, .44, 1.45]), .5);
  d = smin(d, elip(x, y, z, [.42, -.72, 1.05], [.34, .36, .72]), .3);
  return smax(d, -(Math.hypot(x - .60, y - .62, z + 4.32) - .10), .06);
}
const GZ0 = -4.62, GAGA = 1.72, agiz = z => { const t = sat((GZ0 - z) / GAGA); return .30 - .03 * t - .09 * Math.pow(t, 6); };
function sGagaUst(x, y, z) { const t = (GZ0 - z) / GAGA, q = sat(t), u = Math.sqrt(Math.max(.0001, 1 - Math.pow(q, 7))), sx = lerp(.25, .115, q) * u, sy = lerp(.29, .20, q) * u, cy = .33 - .02 * q - .14 * Math.pow(q, 5); let d = (Math.hypot(x / sx, (y - cy) / sy) - 1) * Math.min(sx, sy); d = smax(d, agiz(z) - .12 * Math.pow(q, 9) - y, .025); return Math.max(d, (t - 1) * GAGA, z - GZ0 - .30); }
function sGagaAlt(x, y, z) { const t = (GZ0 - z) / (GAGA * .90), q = sat(t), u = Math.sqrt(Math.max(.0001, 1 - Math.pow(q, 6))), sx = lerp(.22, .09, q) * u, sy = (lerp(.19, .13, q) + .055 * Math.exp(-Math.pow((q - .68) / .13, 2))) * u, a = agiz(z); let d = (Math.hypot(x / sx, (y - a) / sy) - 1) * Math.min(sx, sy); d = smax(d, y - a + .012, .02); return Math.max(d, (t - 1) * GAGA * .9, z - GZ0 - .28); }
function yuzeyAgi(f, a, b, h) { // naive surface nets
  const nx = Math.ceil((b[0] - a[0]) / h) + 1, ny = Math.ceil((b[1] - a[1]) / h) + 1, nz = Math.ceil((b[2] - a[2]) / h) + 1, V = new Float32Array(nx * ny * nz), sy = nx, sz = nx * ny; let q = 0; for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) V[q++] = f(a[0] + i * h, a[1] + j * h, a[2] + k * h);
  const id = new Int32Array(nx * ny * nz).fill(-1), P = [], I = []; const c = [0, 1, sy, sy + 1, sz, sz + 1, sz + sy, sz + sy + 1], E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const o = k * sz + j * sy + i; let m = 0; for (let t = 0; t < 8; t++) if (V[o + c[t]] < 0) m |= 1 << t; if (m === 0 || m === 255) continue; let x = 0, y = 0, z = 0, n = 0; for (const [u, v] of E) { if ((m >> u & 1) === (m >> v & 1)) continue; const A = V[o + c[u]], B = V[o + c[v]], t = A / (A - B); x += lerp(u & 1, v & 1, t); y += lerp(u >> 1 & 1, v >> 1 & 1, t); z += lerp(u >> 2 & 1, v >> 2 & 1, t); n++; } id[o] = P.length / 3; P.push(a[0] + (i + x / n) * h, a[1] + (j + y / n) * h, a[2] + (k + z / n) * h); }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const o = k * sz + j * sy + i, A = V[o] < 0; const yz = (n, a1, b1, d1, e1) => { if (A !== (V[n] < 0)) { const w = [id[a1], id[b1], id[d1], id[e1]]; if (w.some(t => t < 0)) return; if (A) I.push(w[0], w[1], w[2], w[0], w[2], w[3]); else I.push(w[0], w[2], w[1], w[0], w[3], w[2]); } }; yz(o + 1, o - sy - sz, o - sz, o, o - sy); yz(o + sy, o - 1 - sz, o - 1, o, o - sz); yz(o + sz, o - 1 - sy, o - sy, o, o - 1); }
  const N = [], AO = [], e = h * .5; for (let i = 0; i < P.length; i += 3) { let [x, y, z] = [P[i], P[i + 1], P[i + 2]]; for (let t = 0; t < 2; t++) { const gx = f(x + e, y, z) - f(x - e, y, z), gy = f(x, y + e, z) - f(x, y - e, z), gz = f(x, y, z + e) - f(x, y, z - e), L = Math.hypot(gx, gy, gz) || 1; const n = [gx / L, gy / L, gz / L]; if (t) { N.push(...n); let o = 0; for (const [r, w] of [[h * 2, .5], [h * 5, .35], [h * 11, .25]]) o += w * sat((r - f(x + n[0] * r, y + n[1] * r, z + n[2] * r)) / r); AO.push(clamp(1 - o, .15, 1)); } else { const d = clamp(f(x, y, z), -h * .5, h * .5); x -= n[0] * d; y -= n[1] * d; z -= n[2] * d; P[i] = x; P[i + 1] = y; P[i + 2] = z; } } } return { P, N, I, AO };
}
// ── kemikler ──
const KID = {}; ['gogus', 'boyun', 'kafa', 'cene', 'bel', 'kuyruk', 'SR', 'ER', 'WR', 'bacakR', 'SL', 'EL', 'WL', 'bacakL', 'dizR', 'ayakR', 'dizL', 'ayakL'].forEach((k, i) => { KID[k] = i; });
const DIZ = .40; // bacağın kısa üst parçasının payı: geriye bükülen eklem burada
function kemikler(T) { // T.govdeK: gövde kemiklerinin yeri; kanat ve bacaklar iki yana aynalanır
  const L = [], ek = (ad, p, u) => { L[KID[ad]] = { ad, p, u: u === undefined ? -1 : KID[u] }; }, g = T.govdeK; ek('gogus', g.gogus); ek('boyun', g.boyun, 'gogus'); ek('kafa', g.kafa, 'boyun'); ek('cene', g.cene, 'kafa'); ek('bel', g.bel, 'gogus'); ek('kuyruk', g.kuyruk, 'bel');
  for (const [s, a] of [[1, 'R'], [-1, 'L']]) { const m = p => [p[0] * s, p[1], p[2]]; ek('S' + a, m(T.KAN.S), 'gogus'); ek('E' + a, m(T.KAN.E), 'S' + a); ek('W' + a, m(T.KAN.W), 'E' + a); ek('bacak' + a, m(T.BACAK), 'bel'); const [x, y, z] = T.BACAK, b = T.ayak.boy; ek('diz' + a, m([x, y - .02, z + b * DIZ]), 'bacak' + a); ek('ayak' + a, m([x, y - .02, z + b]), 'diz' + a); } return L;
}
function omurgaAgirlik(T, z) { const g = T.govdeK, S = [[-20, g.kafa[2], 'kafa'], [g.kafa[2], g.boyun[2], 'boyun'], [g.boyun[2], g.bel[2], 'gogus'], [g.bel[2], g.kuyruk[2], 'bel'], [g.kuyruk[2], 20, 'kuyruk']]; let i = S.findIndex(b => z < b[1]); if (i < 0) i = S.length - 1; const b = S[i], L = Math.min(b[1] - b[0], 1.6), t0 = (z - b[0]) / L, t1 = (b[1] - z) / L; if (t0 < .5 && i > 0) return [KID[b[2]], .5 + t0, KID[S[i - 1][2]], .5 - t0]; if (t1 < .5 && i < S.length - 1) return [KID[b[2]], .5 + t1, KID[S[i + 1][2]], .5 - t1]; return [KID[b[2]], 1, 0, 0]; }
// derili ağ toplayıcı — tür: 0 tüy 1 gaga 2 göz 3 ağız içi 5 düz renk (ayak)
class Et {
  constructor() { this.p = []; this.n = []; this.r = []; this.c = []; this.i = []; this.w = []; this.x = []; }
  v(p, n, r, c, w, ao = 1) { this.p.push(...p); this.n.push(...n); this.r.push(r[0], r[1], r[2], ao); this.c.push(...c); this.i.push(w[0], w[2] || 0, 0, 0); this.w.push(w[1], w[3] || 0, 0, 0); return this.p.length / 3 - 1; }
  tup(yol, yar, seg, tur, renk, wf, o = {}) { // yol: noktalar, yar: yarıçaplar
    const h = []; let u = new V3(0, 1, 0); for (let i = 0; i < yol.length; i++) { const a = new V3(...yol[Math.max(0, i - 1)]), b = new V3(...yol[Math.min(yol.length - 1, i + 1)]), d = b.sub(a).normalize(); let s = new V3().crossVectors(d, Math.abs(d.y) > .95 ? new V3(0, 0, 1) : u).normalize(); const t = new V3().crossVectors(s, d); const r = yar[i], R = [], w = wf(yol[i], i / (yol.length - 1)); for (let k = 0; k <= seg; k++) { const q = k / seg * TAU, c = Math.cos(q), e = Math.sin(q) * (o.yas || 1), n = s.clone().multiplyScalar(c).addScaledVector(t, e); const p = [yol[i][0] + n.x * r, yol[i][1] + n.y * r, yol[i][2] + n.z * r]; n.normalize(); R.push(this.v(p, n.toArray(), o.uv ? [k / seg, i / (yol.length - 1), 0] : p, [...renk, tur], w, o.ao ?? 1)); } h.push(R); }
    for (let i = 0; i + 1 < h.length; i++) for (let k = 0; k < seg; k++) this.x.push(h[i][k], h[i][k + 1], h[i + 1][k], h[i][k + 1], h[i + 1][k + 1], h[i + 1][k]); }
  ag(g, tur, renk, wf, tr) { const t0 = this.p.length / 3; for (let i = 0; i < g.P.length; i += 3) { const r = [g.P[i], g.P[i + 1], g.P[i + 2]], p = tr ? tr(r) : r; this.v(p, [g.N[i], g.N[i + 1], g.N[i + 2]], p, [...(typeof renk === 'function' ? renk(r) : renk), typeof tur === 'function' ? tur(r) : tur], wf(p, r), g.AO[i / 3]); } for (const k of g.I) this.x.push(k + t0); }
}
function kusGeo(T) {
  if (T.geo) return T.geo; const E = new Et(), iyi = kaliteNo > 0, H = T.kutu, BACAK = T.BACAK;
  E.ag(yuzeyAgi(T.sGovde, H.g[0], H.g[1], iyi ? .07 : .10), 0, [0, 0, 0], p => omurgaAgirlik(T, p[2]));
  const kf = [KID.kafa, 1], cn = [KID.cene, 1], hg = iyi ? .032 : .045, ic = T.agizIc;
  E.ag(yuzeyAgi(T.sGagaUst, H.u[0], H.u[1], hg), ic, [0, 0, 0], () => kf); E.ag(yuzeyAgi(T.sGagaAlt, H.a[0], H.a[1], hg), ic, [0, 1, 0], () => cn); const [gx, gy, gz, R0] = T.goz;
  for (const s of [-1, 1]) {
    { const g = new THREE.SphereGeometry(R0, 28, 20), a = g.attributes.position, b = g.attributes.normal, t0 = E.p.length / 3; for (let i = 0; i < a.count; i++) E.v([a.getX(i) + gx * s, a.getY(i) + gy, a.getZ(i) + gz], [b.getX(i), b.getY(i), b.getZ(i)], [a.getX(i) * s / R0, a.getY(i) / R0, a.getZ(i) / R0], [0, 0, 0, 2], kf); for (const k of g.index.array) E.x.push(k + t0); }
    // ayak: uçarken kuyruğun altına uzanır, yavaşlayınca iner
    const Y = T.ayak, e = s > 0 ? 'R' : 'L', wb = () => [KID['bacak' + e], 1], wd = () => [KID['diz' + e], 1], w = () => [KID['ayak' + e], 1], c = Y.renk, [bx, by, bz] = [BACAK[0] * s, BACAK[1], BACAK[2]], L = Y.boy, uc = [[-.34, -.10, 1.02], [0, -.14, 1.20], [.32, -.10, 1.00]].map(q => [bx + q[0] * Y.par, by + q[1] * Y.par, bz + L + q[2] * Y.par]), bil = [bx, by - .02, bz + L], ek = [bx, by - .02, bz + L * DIZ];
    E.tup([[bx, by + .16, bz - .30], [bx, by + .02, bz + L * .10], [bx, by - .02, bz + L * .28]], [.30, .20, .10], 8, 5, Y.but || c, wb); E.tup([[bx, by, bz + L * .20], [bx, by - .02, bz + L * .33], ek], [.095, .085, .105], 8, 5, c, wb); E.tup([ek, [bx, by - .02, bz + L * .47], [bx, by - .03, bz + L * .72], [bx, by - .02, bz + L * .94], bil], [.105, .082, .070, .080, .095], 8, 5, c, wd); for (const u of uc) E.tup([bil, [lerp(bil[0], u[0], .5), lerp(bil[1], u[1], .5) + .04, lerp(bil[2], u[2], .5)], u, [u[0], u[1] - .05, u[2] + .13]], [.085, .060, .045, .008], 6, 5, c, w); E.tup([bil, [bx, by - .06, bz + L - .22]], [.05, .012], 5, 5, c, w);
    if (Y.perde) for (let i = 0; i < 2; i++) for (const y of [1, -1]) { const A = bil, B = uc[i], C = uc[i + 1], M = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2, (B[2] + C[2]) / 2 - .20], k = [A, B, M, C].map(p => E.v(p, [0, y, 0], p, [.70, .33, .05, 5], w())); E.x.push(...(y > 0 ? [k[0], k[2], k[1], k[0], k[3], k[2]] : [k[0], k[1], k[2], k[0], k[2], k[3]])); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(E.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(E.n, 3)); g.setAttribute('aR', new THREE.Float32BufferAttribute(E.r, 4)); g.setAttribute('aC', new THREE.Float32BufferAttribute(E.c, 4)); g.setAttribute('aI', new THREE.Uint16BufferAttribute(E.i, 4)); g.setAttribute('aW', new THREE.Float32BufferAttribute(E.w, 4)); g.setIndex(E.x); return T.geo = g;
}
// telekler: t = kanat boyunca kök yeri (1 omuz, 2 dirsek, 3 bilek, 4 el ucu), L boy, g yarı en, no 0..9 el teleği, 20 kol teleği, 40 kuyruk; 21..24 dibi örten kısa sıralar
// o: el teleklerinin boyları (L) ve yarı enleri (g), kol teleği çarpanı (kol, kg), örtü çarpanı (ort)
function telekler(o) {
  const A = []; for (let i = 0; i < 10; i++) A.push({ t: 4 - i * .108, L: o.L[i], g: lerp(o.g[0], o.g[1], sat(i / 5)), no: i, a: i / 9 }); for (let i = 0; i < 14; i++) A.push({ t: 2.96 - i * .072, L: (2.42 + .10 * Math.sin(i * .5)) * o.kol, g: .33 * o.kg, no: 20, a: 0 }); for (let i = 0; i < 9; i++) A.push({ t: 1.96 - i * .105, L: lerp(2.45, 2.75, i / 8) * o.kol, g: .40 * o.kg, no: 20, a: 0 });
  const n1 = 22, n2 = 26, q = o.ort, w = o.og; for (let i = 0; i < n1; i++) { const t = 3.62 - i * .116; A.push({ t, L: lerp(.78, 1.06, sat(i / 9)) * q, g: .185 * w, no: 21, ust: lerp(.10, .19, sat((3.6 - t) / 1.4)), ko: lerp(.34, .74, smooth(0, 9, i)) * q, i }); } for (let i = 0; i < n2; i++) { const t = 3.34 - i * .092; A.push({ t, L: .62 * q, g: .15 * w, no: 22, ust: lerp(.15, .27, sat((3.3 - t) / 1.2)), ko: lerp(.16, .36, smooth(0, 9, i)) * q, i }); }
  for (let i = 0; i < 3; i++) A.push({ t: 3.10 + i * .07, L: (1.05 - i * .2) * q, g: .11, no: 23, ust: .12 + i * .015, ko: .02, i }); for (let i = 0; i < 9; i++) A.push({ t: 1.28 - i * .10, L: lerp(1.35, 1.9, i / 8) * q, g: .27 * w, no: 24, ust: .30 - .012 * i, ko: lerp(.55, .30, i / 8) * q, i }); return A;
}
const TU = kaliteNo > 1 ? 5 : 3, TV = kaliteNo > 1 ? 11 : 9, KS = 40, KR = 14, KT = 12; // telek örgüsü, kol kesitleri, kuyruk telekleri
const KAP = [.76, 1.46, 1.28, 0, -.16]; // kapanış: omuz, dirsek, bilek, burulma, sarkma
const VARIS_ISIK = { value: 0 }; // haritadan ışınlanan kuşun üstündeki, üç dört saniyede sönen yumuşak ışık: açık renkli yapıların önünde de hemen seçilir
const VARIS_GL = 'c+=(al*.85+.1)*(ambient(V)*1.15+uKeyCol*.11+uGece*.12)*uVar*(.45+.9*pow(1.-abs(dot(N,V)),2.));';
const FLAS = { value: 0 }; // hatıra kartında kuşa vuran yumuşak ışık; yalnızca gece görünür
class Marti {
  constructor(T) {
    this.T = T; const KEM = this.KEM = kemikler(T), TELEK = T.TELEK ??= telekler(T.telek); this.mo = new V3(T.olcek, T.olcek, T.olcek); this.kok = new THREE.Object3D(); this.kok.matrixAutoUpdate = false; this.b = KEM.map(k => { const o = new THREE.Object3D(); const u = k.u < 0 ? [0, 0, 0] : KEM[k.u].p; o.position.set(k.p[0] - u[0], k.p[1] - u[1], k.p[2] - u[2]); return o; }); KEM.forEach((k, i) => (k.u < 0 ? this.kok : this.b[k.u]).add(this.b[i]));
    this.mat = new Float32Array(KEM.length * 16); this.inv = KEM.map(k => new M4().makeTranslation(-k.p[0], -k.p[1], -k.p[2])); this.kor = { value: 0 }; this.agiz = { value: 0 }; const u = { uB: { value: this.mat }, uSirt: { value: new V3(...T.sirt) }, uKor: this.kor, uAgiz: this.agiz, uFlas: FLAS, uVar: VARIS_ISIK };
    this.gm = malzeme({ uniforms: u, side: THREE.DoubleSide, vertexShader: `uniform mat4 uB[${KEM.length}];in vec4 aR,aC,aI,aW;out vec3 vP,vN,vNR;out vec4 vR,vC;out mat3 vM;void main(){mat4 B=uB[int(aI.x)]*aW.x+uB[int(aI.y)]*aW.y;mat4 M=modelMatrix*B;vec4 w=M*vec4(position,1.);vP=w.xyz;vM=mat3(M);vN=vM*normal;vNR=normal;vR=aR;vC=aC;gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: GL.fragBas + /* glsl */`in vec3 vN,vNR;in vec4 vR,vC;in mat3 vM;uniform vec3 uSirt;uniform float uKor,uAgiz,uFlas,uVar;
      #define KORG (uKor*mix(1.,.16,uGece))
      // üst üste binen küçük tüyler: x,y eğim, z kenar gölgesi
      vec3 tuy(vec2 q){float s=floor(q.y);vec2 f=vec2(fract(q.x+.5*mod(s,2.))-.5,fract(q.y));float d=length(vec2(f.x*1.25,f.y*.95));return vec3(f.x,f.y-.4,smoothstep(.98,.70,d));}
      void main(){if(uGecis==0.&&distance(vP,uCam)<.05)discard;GOLGE_CIK vec3 N=normalize(vN),V=normalize(uCam-vP),nr=normalize(vNR);int t=int(vC.a+.5);vec3 al=vC.rgb,em=vec3(0.),F0=vec3(.035);float ro=.6,ao=vR.a;vec3 r=vR.xyz;
       if(t==0){float bas=smoothstep(${T.basZ[0].toFixed(2)},${T.basZ[1].toFixed(2)},r.z),uz=distance(vP,uCam)*8.,ince=smoothstep(60.,14.,uz);float a=atan(r.x,r.y+.15);vec3 k=tuy(vec2(a*mix(7.5,11.,bas),-r.z*mix(4.8,11.,bas)+(texture(tNoise,vec2(a*.9,r.z*.28)).r-.5)*2.6));k.y=-k.y;float ip=texture(tNoise,vec2(a*3.2,r.z*.55)).b-.5,ip2=texture(tNoise,vec2(a*7.,r.z*1.3)).g-.5;
         N=normalize(N+vM*(vec3(k.x,0.,k.y)-nr*dot(vec3(k.x,0.,k.y),nr))*.10*k.z*ince*mix(1.,.45,bas)+vM*vec3(ip+ip2*.7,0.,0.)*.16*ince);
         float n=texture(tNoise,vec2(a*.4,r.z*.35)).r-.5,m;${T.gl.govde}al*=mix(1.,mix(.94,.90,m)+mix(.06,.10,m)*k.z,ince*mix(1.,.55,bas));al*=.95+.10*texture(tNoise,r.xz*.7+r.y).b;al*=1.+(ip*.16+ip2*.10)*ince;float gz=length(vec2(r.z-(${T.goz[2].toFixed(3)}),(r.y-${T.goz[1].toFixed(3)})*1.05));al*=mix(1.,.62,smoothstep(.30,.17,gz)*smoothstep(.30,.42,abs(r.x)));ro=.88;F0=vec3(.02);
         float bg=smoothstep(.6,-1.6,r.z)*smoothstep(.35,-.6,nr.y);em=vec3(1.,.66,.26)*KORG*(bg*.55+bas*.30);
       }else if(t==1){float u=sat((${T.gaga[0].toFixed(2)}-r.z)/${T.gaga[1].toFixed(2)});${T.gl.gaga}al*=.84+.30*texture(tNoise,r.zy*vec2(.5,2.4)).b;al*=1.-.22*smoothstep(.02,.0,abs(fract(u*3.+.2)-.5)*.1)*(1.-u);ro=mix(.38,.24,u);F0=vec3(.045);ao=max(ao,.75);}
       else if(t==2){float d=length(r.zy);float ga=atan(r.y,r.z);al=mix(vec3(.006),vec3(${T.iris})*(.78+.34*texture(tNoise,vec2(ga*1.6,d*.35)).b)*mix(.72,1.12,smoothstep(.52,.80,d)),smoothstep(.50,.55,d));al=mix(al,vec3(.05,.025,.01),smoothstep(.80,.88,d));em+=vec3(1.)*(ambient(vec3(0.,1.,0.))*.5+uKeyCol*.10)*smoothstep(.17,.09,length(r.zy-vec2(-.24,.36)));al=mix(al,vec3(.42,.06,.02),smoothstep(.92,.95,d));ro=.05;F0=vec3(.05);ao=1.;}
       else if(t==3){al=vec3(.50,.10,.045);ro=.4;ao=.7;em=vec3(1.,.72,.34)*uAgiz*5.;}
       else{ro=.48;ao=1.;vec2 pu=fract(r.xz*vec2(16.,14.)+vec2(.5*floor(r.z*14.),0.))-.5;al*=(.80+.3*texture(tNoise,r.xz*2.).b)*mix(.72,1.05,smoothstep(.52,.34,length(pu)));}
       float sh=golge(vP,normalize(vN),gl_FragCoord.xy)*bulutGolge(vP);karPay=-1.;vec3 c=isikla(vP,N,V,al,ro,F0,ao,sh)+em+al*vec3(1.,.90,.74)*uFlas*uGece*(.25+.75*sat(dot(N,V)));if(t==0){float hv=pow(1.-sat(dot(N,V)),2.5);c+=al*(ambient(N)*.13+uKeyCol*sh*.09*sat(dot(-V,uKeyDir)+.45))*hv;}${VARIS_GL}
       oC=vec4(min(c,vec3(70.)),0.);}` });
    this.govde = katman(new THREE.Mesh(kusGeo(T), this.gm), 0, 1, 2); this.govde.frustumCulled = false;
    // telekler ve kol örtüsü. aU: x enine −1..1 (kolda 0..1 ön kenardan arkaya), y boyuna 0..1, z tür (telek no; 60 kol), w kol üstünde +1 altında −1
    const nT = TELEK.length * 2 + KT, tot = nT * TU * TV + 2 * KS * KR; this.zp = new Float32Array(tot * 3); this.zn = new Float32Array(tot * 3); const zu = new Float32Array(tot * 4), ix = []; let k = 0;
    const ag = (n, m, f) => { const t0 = k; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) zu.set(f(i, j), k++ * 4); for (let i = 0; i + 1 < n; i++) for (let j = 0; j + 1 < m; j++) { const a = t0 + i * m + j, b = a + m; ix.push(a, b, a + 1, b, b + 1, a + 1); } };
    for (let s = 0; s < 2; s++) { TELEK.forEach((q, i) => ag(TV, TU, (a, b) => [b / (TU - 1) * 2 - 1, a / (TV - 1), q.no, i * .137])); ag(KS, KR, (i, j) => { const a = j / (KR - 1); return [Math.abs(a * 2 - 1), i / (KS - 1), 60, a < .5 ? 1 : -1]; }); } for (let i = 0; i < KT; i++) ag(TV, TU, (a, b) => [b / (TU - 1) * 2 - 1, a / (TV - 1), 40, i * .21]);
    const zg = new THREE.BufferGeometry(); zg.setAttribute('position', new THREE.BufferAttribute(this.zp, 3).setUsage(THREE.DynamicDrawUsage)); zg.setAttribute('normal', new THREE.BufferAttribute(this.zn, 3).setUsage(THREE.DynamicDrawUsage)); zg.setAttribute('aU', new THREE.BufferAttribute(zu, 4)); zg.setIndex(ix); this.zg = zg;
    this.zm = malzeme({ uniforms: u, side: THREE.DoubleSide, vertexShader: `in vec4 aU;out vec3 vP,vN;out vec4 vU;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;vU=aU;gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: GL.fragBas + /* glsl */`in vec3 vN;in vec4 vU;uniform vec3 uSirt;uniform float uKor,uFlas,uVar;
      void main(){if(uGecis==0.&&distance(vP,uCam)<.05)discard;float u=vU.x,v=vU.y;int no=int(vU.z+.5);bool kol=no==60;
       if(!kol){float b=no<10?.70:no>20&&no<24?.62:.80,q=max(0.,(v-b)/(1.-b));float en=sqrt(max(0.,1.-q*q));float yr=texture(tNoise,vec2(v*1.7+vU.w*3.,vU.w*7.+step(0.,u)*.5)).r;en*=1.-.16*smoothstep(.60,.72,yr)*smoothstep(.25,.6,v);if(abs(u)>en||v>.995)discard;}
       GOLGE_CIK vec3 V=normalize(uCam-vP),N=normalize(vN);float yz=dot(N,V);bool ust=kol?vU.w>0.:yz>0.;if(yz<0.)N=-N;float uz=distance(vP,uCam)*8.,ince=smoothstep(70.,16.,uz);
       vec3 ak=vec3(.80,.80,.79),al;float gec=0.;
       if(kol){float s=v*26.,x=u*3.6;float sr=floor(x);float d=length(vec2((fract(s+.5*mod(sr,2.))-.5)*1.15,fract(x)*.95));float ke=smoothstep(1.02,.72,d);N=normalize(N+cross(N,V)*(fract(x)-.5)*.12*ince);${T.gl.kol}al*=mix(1.,.86+.14*ke,ince);al*=.96+.08*texture(tNoise,vec2(v*3.,u*.6)).b;}
       else{${T.gl.telek}
        float yak=smoothstep(34.,12.,uz),bar=sin((v*46.-abs(u)*9.)*(no>20&&no<30?2.:4.2)+vU.w*40.);al*=1.+.032*bar*ince;N=normalize(N+cross(N,V)*bar*.022*yak);al=mix(al,al*1.5+.02,smoothstep(.030,.012,abs(u))*yak*(1.-v));al*=mix(1.,mix(.72,1.,smoothstep(.02,.07,abs(u))),ince*.7*(1.-smoothstep(.85,1.,v)));al*=mix(1.,mix(1.,.80,smoothstep(.72,1.,abs(u))),ince);gec=(1.-smoothstep(0.,.45,1.-v)*.35);}
       float sh=golge(vP,N,gl_FragCoord.xy)*bulutGolge(vP);karPay=-1.;vec3 c=isikla(vP,N,V,al,.90,vec3(.018),kol?1.:mix(.78,1.,smoothstep(.0,.5,v)),sh);
       // arkadan gelen güneş telekleri aydınlatır
       if(!kol){float ar=sat(dot(-N,uKeyDir));vec3 tr=al*vec3(1.,.93,.80);c+=uKeyCol*sh*tr*gec*(ar*.13+pow(sat(dot(-V,uKeyDir)),6.)*.05);c+=ambient(-N)*tr*.10;}
       {float hv=pow(1.-abs(yz),3.);c+=al*(ambient(N)*.10+uKeyCol*sh*.05*sat(dot(-V,uKeyDir)+.35))*hv;}c+=al*vec3(1.,.90,.74)*uFlas*uGece*(.25+.75*abs(dot(N,V)));${VARIS_GL}oC=vec4(min(c,vec3(60.)),0.);}` });
    this.zar = katman(new THREE.Mesh(zg, this.zm), 0, 1, 2); this.zar.frustumCulled = false; SAHNE.add(this.govde, this.zar); for (const m of [this.govde, this.zar]) m.matrixAutoUpdate = false;
    this.poz = new V3(); this.yon = new Quat(); this.M = new M4(); this.atIlk = true; this.s = { fold: 0, yuk: 1, cene: 0, bakY: 0, bakX: 0, ayak: 0, donus: 0, dikme: 0, yay: 0 }; this.ucR = new V3(); this.ucL = new V3(); this.agizP = new V3(); this.agizD = new V3(0, 0, -1); this.kuyP = new V3(); this.ayakP = new V3(); this.zaman = Math.random() * 9;
  }
  // d: {faz, amp, fold, yuk, donus, dikme, cene, bakY, bakX, ayak, fren, hiz}
  guncelle(dt, d) {
    const B = this.b, s = this.s, T = this.T, KAN = T.KAN, BACAK = T.BACAK; this.zaman += dt; const k = (n, x, y, z) => B[KID[n]].rotation.set(x, y, z), f = d.faz, A = d.amp, sn = Math.sin(f), cs = Math.cos(f), t = this.zaman, W = d.fren || 0;
    for (const q of ['fold', 'yuk', 'cene', 'bakY', 'bakX', 'ayak', 'donus', 'dikme', 'kap']) s[q] = damp(s[q] || 0, d[q] || 0, q === 'cene' ? 14 : q === 'fold' ? 5 : 6, dt); const KP = s.kap; // kap: konmuş kuşun gövdeye kapanan kanadı
     s.yay = damp(s.yay, Math.max(W, sat(Math.abs(d.donus || 0) * .9)), 4, dt); const vur = sat(sn) * A, kal = sat(-sn) * A;
    // gövde vuruşla salınır, kafa ufukta sabit kalır
    k('gogus', -.03 * cs * A, 0, 0); k('bel', .04 * Math.cos(f - .7) * A + W * .08, -s.donus * .05, 0); k('boyun', .10 * (1 - s.fold) + .03 * cs * A + s.bakX * .22 - W * .22, s.bakY * .30 + .02 * Math.sin(t * .53), -s.bakY * .06);
    k('kafa', -.12 * (1 - s.fold) + s.bakX * .26 - W * .24 + s.cene * .10 - KP * .10, s.bakY * .42 + .03 * Math.sin(t * .37), -s.bakY * .12 + .02 * Math.sin(t * .7)); k('cene', -s.cene * .46, 0, 0);
    k('kuyruk', s.dikme * .28 + .05 * Math.cos(f - 1.2) * A - W * .30 + .02 * Math.sin(t * 1.1), -s.donus * .16, s.donus * .38); this.bacaklar(d, s, t); { const by = B[KID.boyun], kf = B[KID.kafa], q = d.dik || 0, e = d.egil || 0, dk = q * (1 - e); // konunca boyun dikleşir, kafa ufka bakar; yürürken kafa ileri geri gelir
      by.position.set(0, T.govdeK.boyun[1] - T.govdeK.gogus[1] + dk * .10, T.govdeK.boyun[2] - T.govdeK.gogus[2] + (d.bas || 0) + dk * T.dik * .55); by.rotation.x += dk * T.dik - e * .75; kf.rotation.x -= dk * (T.dik * .92 + (d.yer?.pit || 0)) + e * .55; }
    // kanat iskeleti: süzülürken iç kanat yukarı, el hafif aşağı; yukarı çekişte bilek kırılır
    for (const [sg, a, tr] of [[1, 'R', d.kR || 0], [-1, 'L', d.kL || 0]]) {
      const fo = clamp(s.fold * .96 + kal * .42 + tr * .16 + .05, 0, 1), yk = s.yuk, titre = (1 - A) * .018 * Math.sin(t * 2.1 + sg) * (d.hiz || 1), D = T.durus;
      B[KID['S' + a]].rotation.set(-.04 - .16 * vur + .16 * kal + W * .22 + KP * KAP[3], -sg * (.55 * fo - .10 * vur - .05 * W + KP * KAP[0]), sg * (lerp(D[0] + .05 * (yk - 1), .12, s.fold) + A * D[3] * (.66 * cs + .02) + titre * (1 - KP) + KP * KAP[4]), 'YZX');
      B[KID['E' + a]].rotation.set(0, sg * (.86 * fo + KP * KAP[1]), sg * (.24 * A * D[3] * Math.cos(f - .6) - D[1] - .04 * s.fold), 'YZX'); B[KID['W' + a]].rotation.set(-.10 * vur, -sg * (1.12 * fo + KP * KAP[2]), sg * (.46 * A * D[3] * Math.cos(f - 1.05) - D[2] + .04 * yk + .02 * Math.sin(t * 1.3 + sg)), 'YZX');
    }
    this.kok.updateMatrixWorld(true); const m = new M4(); for (let i = 0; i < B.length; i++) { m.multiplyMatrices(B[i].matrixWorld, this.inv[i]); m.toArray(this.mat, i * 16); }
    this.M.compose(this.poz, this.yon, this.mo); for (const q of [this.govde, this.zar]) { q.matrix.copy(this.M); q.matrixWorld.copy(this.M); }
    { const u = this.atIlk ? 0 : KAM.position.distanceTo(this.poz); this.tn = (this.tn || 0) + 1; if (u < 90 || !(this.tn % (u > 250 ? 4 : 2))) this.telekHesap(d, vur, kal, cs * A); } /* uzaktan bakılırken telekler daha seyrek hesaplanır */ const P = (n, x, y, z, o) => o.set(x, y, z).applyMatrix4(B[KID[n]].matrixWorld).applyMatrix4(this.M); P('kafa', 0, -.12, T.gaga[0] - T.gaga[1] - T.govdeK.kafa[2] + .04, this.agizP); P('kuyruk', 0, 0, 2.6, this.kuyP); P('ayakR', -BACAK[0], -.08, .88, this.ayakP); const a0 = P('kafa', 0, 0, 0, new V3()); this.agizD.copy(P('kafa', 0, -.10, -3, new V3())).sub(a0).normalize(); this.atIlk = false;
  }
  // Ayakta duran kuşun gövdesi yerden ne kadar yukarıda (oyun birimi)
  durY(pit, yv = 0) { const [, y, z] = this.T.BACAK; return (this.T.ayak.boy * (.90 - .07 * yv) - y * Math.cos(pit) + z * Math.sin(pit)) * this.T.olcek; }
  // Bacaklar. d.yer yoksa uçuş duruşu. d.yer: { w basma payı, f evre, S adım boyu, h ayağın kalkışı, b yerde kalma payı, y gövdenin yerden yüksekliği, eg yerin eğimi, pit, rol }: ayak yere basınca kaymaz, eklemler ona göre bükülür
  bacaklar(d, s, t) {
    const B = this.b, T = this.T, [bx, by, bz] = T.BACAK, L = T.ayak.boy, L1 = L * DIZ, L2 = L * (1 - DIZ), q = d.yer, uz = d.uzan || 0, P = (q ? q.pit : 0) + B[KID.bel].rotation.x + B[KID.gogus].rotation.x;
    for (const [sg, a] of [[1, 'R'], [-1, 'L']]) {
      let r1 = -.10 + s.ayak * 1.15 + .02 * Math.sin(t * 1.7 + (sg > 0 ? 0 : 2)), r2 = 0, r3 = 0; if (uz) { r1 = lerp(r1, 2.02 + sg * .10 - P, uz); r2 = -.18 * uz; r3 = .95 * uz; }
      if (q && q.w > 0) {
        const ey = bx * sg * Math.sin(q.rol) + by * Math.cos(q.rol), HY = q.y / T.olcek + ey * Math.cos(q.pit) - bz * Math.sin(q.pit), HZ = ey * Math.sin(q.pit) + bz * Math.cos(q.pit), f = (((q.f + (sg > 0 ? 0 : .5)) % 1) + 1) % 1; let z = 0, y = 0, k = PI; // f < b: ayak yerde, geriye kayar; sonra havada öne gelir
        if (f < q.b) z = lerp(-.5, .5, f / q.b) * q.S; else { const u = (f - q.b) / (1 - q.b), e = u * u * (3 - 2 * u); z = lerp(.5, -.5, e) * q.S; y = Math.sin(u * PI) * q.h; k = PI - .95 * Math.sin(u * PI) * sat(q.h * 3) + .22 * smooth(.7, 1, u) * sat(q.h * 3); }
        z += HZ - L * lerp(.27, .06, q.yv); const vy = y + .07 + q.eg * -z - HY, vz = z - HZ, D = clamp(Math.hypot(vy, vz), Math.abs(L1 - L2) + .05, L1 + L2 - .004), fi = Math.atan2(-vy, vz), g1 = Math.acos(clamp((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D), -1, 1)), g2 = Math.acos(clamp((L2 * L2 + D * D - L1 * L1) / (2 * L2 * D), -1, 1)), a1 = fi - g1, a2 = fi + g2;
        r1 = lerp(r1, a1 - P, q.w); r2 = lerp(r2, a2 - a1, q.w); r3 = lerp(r3, k + Math.atan(q.eg) - a2, q.w);
      }
      B[KID['bacak' + a]].rotation.set(r1, 0, 0); B[KID['diz' + a]].rotation.set(r2, 0, 0); B[KID['ayak' + a]].rotation.set(r3, 0, 0);
    }
  }
  telekHesap(d, vur, kal, sal) {
    const B = this.b, Y = this.T, KAN = Y.KAN, TELEK = Y.TELEK, zp = this.zp, zn = this.zn, T = this.zaman, hz = d.hiz || 1, s = this.s; let k = 0;
    const nk = (n, x = 0, y = 0, z = 0) => { const e = B[KID[n]].matrixWorld.elements; return [e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]]; }, ek = (n, c) => { const e = B[KID[n]].matrixWorld.elements; return [e[c * 4], e[c * 4 + 1], e[c * 4 + 2]]; };
    const bi = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }, top = (a, x, b, y) => [a[0] * x + b[0] * y, a[1] * x + b[1] * y, a[2] * x + b[2] * y], car = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], ic = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const cr = (P, t) => { const n = P.length - 1, i = Math.min(n - 1, Math.max(0, t | 0)), u = t - i, a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], e = P[Math.min(n, i + 2)], r = [0, 0, 0]; for (let q = 0; q < 3; q++) r[q] = b[q] + .5 * u * (c[q] - a[q] + u * (2 * a[q] - 5 * b[q] + 4 * c[q] - e[q] + u * (3 * (b[q] - c[q]) + e[q] - a[q]))); return r; };
    const dg = (P, t) => { const i = Math.min(P.length - 2, Math.max(0, t | 0)), u = t - i; return top(P[i], 1 - u, P[i + 1], u); };
    // tek telek: kökten yön boyunca, uca doğru yük altında kıvrılır
    const telek = (o, yon, yuk0, L, g, kiv, geri, sg, egik) => {
      const [yx, yy, yz] = yon, [ox, oy, oz] = o, [gx, gy, gz] = geri; let ex = yuk0[1] * yz - yuk0[2] * yy, ey = yuk0[2] * yx - yuk0[0] * yz, ez = yuk0[0] * yy - yuk0[1] * yx, l = 1 / (Math.sqrt(ex * ex + ey * ey + ez * ez) || 1); ex *= l; ey *= l; ez *= l;
      let ux = yy * ez - yz * ey, uy = yz * ex - yx * ez, uz = yx * ey - yy * ex; l = 1 / (Math.sqrt(ux * ux + uy * uy + uz * uz) || 1); ux *= l; uy *= l; uz *= l;
      for (let i = 0; i < TV; i++) {
        const v = i / (TV - 1), q = v * v, dar = g * (v < .25 ? .45 + 2.2 * v : 1), K = 2 * kiv * v, V = 2 * v; let tx = yx * L + ux * K + gx * V, ty = yy * L + uy * K + gy * V, tz = yz * L + uz * K + gz * V; l = 1 / (Math.sqrt(tx * tx + ty * ty + tz * tz) || 1); tx *= l; ty *= l; tz *= l;
        let wx = uy * tz - uz * ty, wy = uz * tx - ux * tz, wz = ux * ty - uy * tx; l = 1 / (Math.sqrt(wx * wx + wy * wy + wz * wz) || 1); wx *= l; wy *= l; wz *= l; const nx = ty * wz - tz * wy, ny = tz * wx - tx * wz, nz = tx * wy - ty * wx, Lv = L * v, kq = kiv * q;
        for (let m = 0; m < TU; m++) { const j = m / (TU - 1) * 2 - 1, y = kq + j * sg * egik - .018 * j * j, jd = j * dar, js = j * .16, p = k * 3; zp[p] = ox + yx * Lv + ux * y + gx * q + wx * jd; zp[p + 1] = oy + yy * Lv + uy * y + gy * q + wy * jd; zp[p + 2] = oz + yz * Lv + uz * y + gz * q + wz * jd; zn[p] = nx + wx * js; zn[p + 1] = ny + wy * js; zn[p + 2] = nz + wz * js; k++; }
      }
    };
    for (let e = 0; e < 2; e++) {
      const a = e ? 'L' : 'R', sg = e ? -1 : 1, fo = clamp(s.fold + kal * .40, 0, 1), zG = ek('gogus', 2), yG = ek('gogus', 1), yS = ek('S' + a, 1), yE = ek('E' + a, 1), yW = ek('W' + a, 1), zW = ek('W' + a, 2), hv = [(KAN.H[0] - KAN.W[0]) * sg, 0, KAN.H[2] - KAN.W[2]], H = nk('W' + a, ...hv), Wp = nk('W' + a), Ep = nk('E' + a), Sp = nk('S' + a);
      const yol = [nk('gogus', .22 * sg, .14, -.50), Sp, Ep, Wp, H], ust = [yG, bi(top(yG, .5, yS, .5)), bi(top(yS, .5, yE, .5)), bi(top(yE, .5, yW, .5)), yW], el = bi(top(H, 1, Wp, -1)), eg = bi(top(zW, 1, el, -ic(zW, el))), bur = -.06 + .20 * vur - .12 * kal;
      const aci = q => { const x = lerp(lerp(Y.yelpaze[0], .02, fo), lerp(Y.yelpaze[1], .62, fo), Math.pow(q, Y.yelpaze[2])); return bi(top(el, Math.cos(x), eg, Math.sin(x))); }, arka = bi(top(zG, 1, yG, bur)), geriY = t => { if (t >= 3) return aci(4 - t); const q = smooth(1.7, 3, t), z = bi([arka[0] + sg * .10, arka[1], arka[2]]); return bi(top(z, 1 - q, aci(1), q)); };
      TELEK.forEach((q, i) => { const t = q.t, up = bi(dg(ust, t)), yo = geriY(t), kor = lerp(1.05, .12, sat((t - 3) * 1.1)) * (t < 3 ? 1 : 1), o = cr(yol, Math.min(t, 4)), ort = q.no > 20, ko = ort ? q.ko * (1 - .35 * fo) : lerp(.80, .10, smooth(2.7, 4, t)); for (let c = 0; c < 3; c++) o[c] += yo[c] * ko * (ort ? 1 : kor) + up[c] * (ort ? q.ust + .045 - .012 * (q.i % 2) : -.05 - .010 * (i % 2)); const elt = sat(t - 2.9), es = q.no < 10 ? 1 - q.no / 12 : .25; const kiv = (Y.kivrim + .10 * s.yuk + .95 * vur - .42 * kal) * es * lerp(.35, 1, elt) + .02 * hz * Math.sin(T * 9 + i * 1.3 + e) - (q.no >= 10 ? .16 : 0); if (ort) { const kal2 = (d.fren || 0) * (q.no === 23 ? .55 : .10) + .012 * hz * Math.sin(T * 11 + i * 2.1); telek(o, q.no === 23 ? bi(top(el, .82, eg, .57)) : yo, up, q.L, q.g, (q.no === 24 ? -.20 : -.11) + kal2, [0, 0, 0], sg, .012); return; } const L = q.L * (1 - .10 * fo * (q.no >= 20 ? 1 : 0)); const ge = top(eg, q.no < 10 ? .42 * es * (1 - fo * .7) : 0, eg, 0); telek(o, yo, up, L, q.g, kiv, ge, sg, .030); if (q.no === 1) { const p = (k - 1 - (TU >> 1)) * 3; (e ? this.ucL : this.ucR).set(zp[p], zp[p + 1], zp[p + 2]).applyMatrix4(this.M); } });
      // kol örtüsü: ön kenar yuvarlak, arkaya incelen kesit
      const t0 = k, yr = (KR - 1) / 2; for (let i = 0; i < KS; i++) { const t = i / (KS - 1) * 4.06, tt = Math.min(t, 4), o = cr(yol, tt), up = bi(dg(ust, tt)), yo = geriY(tt), ilr = bi(top(cr(yol, Math.min(4, tt + .06)), 1, cr(yol, Math.max(0, tt - .06)), -1)); let ar = bi(top(yo, 1, ilr, -ic(yo, ilr) * smooth(2.4, 3.6, tt))); const son = 1 - Math.pow(sat((t - 3.5) / .56), 3) * .92, ch = (tt < 2 ? lerp(2.25, 1.92, tt / 2) : tt < 3 ? lerp(1.92, 1.62, tt - 2) : lerp(1.62, .62, tt - 3)) * son * Y.kesit, on = lerp(.42, .16, sat(tt / 4)) * lerp(.15, 1, smooth(.4, 2.1, tt)) * son * (1 - .75 * fo * smooth(2.3, 2.9, tt)), ka = lerp(.40, .085, Math.pow(sat(tt / 3.8), .8)) * lerp(.45, 1, smooth(.5, 1.9, tt)) * son * Y.kalin; for (let j = 0; j < KR; j++) { const h = j / (KR - 1) * 2 - 1, x = Math.pow(Math.abs(h), 1.55), yy = h < 0 ? 1 : -1, ks = ka * (2.6 * Math.sqrt(x) * (1 - x) * .72 + .06 * (1 - x)) * (yy > 0 ? 1 : .62), cam = .10 * Math.sin(PI * x) * ch * .5, p = k * 3; for (let c = 0; c < 3; c++) zp[p + c] = o[c] + ar[c] * (x * ch - on) + up[c] * (yy * ks + cam); k++; } }
      for (let i = 0; i < KS; i++) for (let j = 0; j < KR; j++) { const q = (x, y) => (t0 + clamp(x, 0, KS - 1) * KR + clamp(y, 0, KR - 1)) * 3, a0 = q(i - 1, j), a1 = q(i + 1, j), b0 = q(i, j - 1), b1 = q(i, j + 1), n = car([zp[b1] - zp[b0], zp[b1 + 1] - zp[b0 + 1], zp[b1 + 2] - zp[b0 + 2]], [zp[a1] - zp[a0], zp[a1 + 1] - zp[a0 + 1], zp[a1 + 2] - zp[a0 + 2]]), l = (Math.hypot(...n) || 1) * -sg, o = q(i, j); zn[o] = n[0] / l; zn[o + 1] = n[1] / l; zn[o + 2] = n[2] / l; }
    }
    // kuyruk yelpazesi: dönüşte ve frende açılır
    const x = ek('kuyruk', 0), y = ek('kuyruk', 1), z = ek('kuyruk', 2), ac = lerp(Y.kuy.ac[0], Y.kuy.ac[1], s.yay) * (1 - s.fold * .55); for (let i = 0; i < KT; i++) { const u = (i / (KT - 1) * 2 - 1), sr = i % 2 ? u : -u, r = Math.sin(sr * ac), o = nk('kuyruk', sr * .30, .02 - Math.abs(sr) * .05, .10), yo = bi([z[0] * Math.cos(sr * ac) + x[0] * r, z[1] * Math.cos(sr * ac) + x[1] * r, z[2] * Math.cos(sr * ac) + x[2] * r]), up = bi(top(y, 1, x, sr * .10)); for (let c = 0; c < 3; c++) o[c] -= y[c] * Math.abs(sr) * .05; telek(o, yo, up, Y.kuy.L - .12 * Math.abs(sr), Y.kuy.g, -.05 + .03 * Math.sin(T * 7 + i) * hz * .5, [0, 0, 0], sr < 0 ? 1 : -1, .02); }
    this.zg.attributes.position.needsUpdate = true; this.zg.attributes.normal.needsUpdate = true;
  }
}
