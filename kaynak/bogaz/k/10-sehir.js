// ─────────────────────────────────────────────────────────────
//  ŞEHİR: gerçek biçimiyle binalar, gerçek yerinde ağaçlar
// ─────────────────────────────────────────────────────────────
const BOSLUK = [];                                   // simge yapıların kapladığı yer: [x, z, r]
const bosMu = (x, z, p = 0) => { for (const b of BOSLUK) if ((x - b[0]) ** 2 + (z - b[1]) ** 2 < (b[2] + p) ** 2) return false; return true; };
const PARCA = []; const PB = 600;                   // görünürlük parçaları
const KATY = 2.35;                                  // bir katın yüksekliği (dikey ölçek 0,75)
const PALET = ['e8dcc4', 'f0e6d2', 'ddd0b4', 'd9c3a0', 'e6cfae', 'd8b48c', 'cfa27a', 'c98f6b', 'd9a08a', 'e3b8a4', 'c7785a', 'b9c3c4', 'a9b8bd', 'c8ccc4', 'eeeae0', 'f4f1e8', 'bfb8aa', '9fae9c', 'c4c9b0', 'd9cba0', 'b0675a', 'e9e4da', 'dad6cc', 'ccc6ba', /* yalılar */ 'e4e0d8', 'e4e0d8', 'e2dcd2', '8f3a2f', 'bb9470', '9dadaa', 'd0bc96', /* sanayi */ 'aab2b8', /* eski semtlerin renkli evleri */ 'd6a750', '6fa3a6', '7499b6', 'd69b99', 'b25b4d', 'd08a5a', '8fa682', 'a899b2', '8d4a48', '56868a', 'e0c37c', 'c67a72', /* ahşap evler */ '7a5a44', '5e4738', '9a8f7f', '8a6549'].map(h => [0, 2, 4].map(i => (parseInt(h.substr(i, 2), 16) / 255) ** 2.2));
// Fatih ilçesi: Haliç kıyısı, kara surları ve Marmara arasında kalan yarımada
const HALIC = [[-3400, -1420], [-3148, -1335], [-2915, -1025], [-2655, -612], [-2026, -179], [-1621, 55], [-1000, 60]];
function fatihMi(x, z) { if (x > -880 || x < -4330 || z > 2100 || z < -1420) return false; for (let i = 1; i < HALIC.length; i++) { const [a, b] = HALIC[i - 1], [c, e] = HALIC[i]; if (x >= a && x < c && z < b + (e - b) * (x - a) / (c - a)) return false; } return z < 1100 || x > -4330 + (z - 1100) * .05; }
// Eski dokusu süren semtler: Balat, Fener, Zeyrek, Süleymaniye, Cankurtaran, Kumkapı, Samatya, Yedikule. 0..1
// Her satır: x, z, yarıçap, renkli ev payı, ahşap ev payı. Sonuç _es'e yazılır: 0..1 eskilik, renk payı, ahşap payı
const SAKIN = [0, 1, 2, 3, 4, 11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23]; // büyük ve resmî binaların sade renkleri
const ESKI = [[-2990, -900, 260, .55, .06], [-2830, -560, 250, .55, .08], [-2560, -330, 170, .30, .14], [-2460, 60, 150, .22, .26], [-2230, 270, 170, .16, .28], [-1210, 1130, 210, .32, .20], [-1640, 1180, 190, .26, .16], [-2100, 1130, 190, .26, .10], [-3700, 1470, 240, .24, .12], [-4060, 1820, 240, .24, .10], [-3340, -640, 190, .30, .14]], _es = [0, 0, 0];
function eskiSemt(x, z) { _es[0] = _es[1] = _es[2] = 0; for (const [a, b, r, k, h] of ESKI) { const e = sat(1.35 - Math.hypot(x - a, z - b) / r); if (e > _es[0]) { _es[0] = e; _es[1] = e * k; _es[2] = e * h; } } return _es[0]; }
// Uzun işler ekranı dondurmasın: ara ara tarayıcıya soluk verir
let sonSoluk = 0, solukMs = 12; const soluk = async (ms = solukMs) => { const t = performance.now(); if (t - sonSoluk > ms) { await new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = r; c.port2.postMessage(0); }); sonSoluk = performance.now(); } };
// Bir bölgenin binalarını tek geçişte açar. Köşeler binanın kendi ekseninde, çeyrek birim. i0: bölgeden önceki bina sayısı (renk ve biçim sıra numarasından türer)
const BINA = []; const ortaBina = () => BINA[0] || (BINA[0] = binaCoz(VERI.orta));
function binaCoz({ A: P, n, np, i0 }) {
  const A = k => P[k], st = new Uint16Array(A('satir').slice().buffer), X = A('x'), Zz = A('z'), T = A('tur'), Ac = A('aci'), Wb = A('w'), Db = A('d'), pu = A('pu'), pv = A('pv'), mk = A('maske'), kt = A('kat');
  const B = { n, i0, x: new Float32Array(n), z: new Float32Array(n), aci: new Float32Array(n), kat: kt, tur: new Uint8Array(n), ilk: new Uint32Array(n + 1), pn: new Uint8Array(np), po: new Uint32Array(np), pm: new Uint16Array(np), k: new Int16Array(np * 6 + pu.length * 2) };
  let xo = 0, i = 0, p = 0, w = 0, u = 0, v = 0, m = 0, o = 0, ac = 0; const vz = (b, q) => { let r = 0, s = 0, c; do { c = b[q.i++]; r |= (c & 127) << s; s += 7; } while (c > 127); return r & 1 ? -(r + 1 >> 1) : r >> 1; }, qu = { i: 0 }, qv = { i: 0 };
  for (let s = 0; s < st.length; s++) { let xq = 0; for (let e = i + st[s]; i < e; i++) { let q; do { q = X[xo++]; xq += q; } while (q === 255); B.x[i] = G.x0 + xq / 2; B.z[i] = G.z0 + s * 16 + Zz[i] / 4 + .125; ac = (ac + Ac[i]) % 180; B.aci[i] = ac / 360 * PI; B.tur[i] = T[p] >> 5; B.ilk[i] = p;
    do { const t = T[p], c = t & 15; B.po[p] = o; if (!c) { const a = Wb[w] / 2, b = Db[w] / 2; w++; B.pn[p] = 4; B.k.set([-a, -b, a, -b, a, b, -a, b], o); o += 8; } else { B.pn[p] = c; let x = 0, y = 0; for (let j = 0; j < c; j++) { x += vz(pu, qu); y += vz(pv, qv); B.k[o++] = x; B.k[o++] = y; } B.pm[p] = mk[m] | mk[m + 1] << 8; m += 2; } p++; } while (p < np && T[p] & 16); } }
  B.ilk[n] = p; return B;
}
// Parçanın en küçük çevreleyen dikdörtgeni: [merkez u, v, yön c, s, uzun kenar, kısa kenar]
const _ek = [0, 0, 1, 0, 0, 0];
function eksenBul(K, o, n) {
  if (n === 4 && K[o] === -K[o + 4] && K[o + 1] === K[o + 3] && K[o] === K[o + 6]) { const w = Math.abs(K[o + 2]) * 2, d = Math.abs(K[o + 5]) * 2; _ek[0] = _ek[1] = 0; if (w >= d) { _ek[2] = 1; _ek[3] = 0; _ek[4] = w; _ek[5] = d; } else { _ek[2] = 0; _ek[3] = 1; _ek[4] = d; _ek[5] = w; } return _ek; }
  let en = 1e18; for (let i = 0; i < n; i++) { const j = (i + 1) % n, dx = K[o + j * 2] - K[o + i * 2], dy = K[o + j * 2 + 1] - K[o + i * 2 + 1], l = Math.hypot(dx, dy); if (l < 1.6) continue; const c = dx / l, s = dy / l; let a = 1e9, b = -1e9, e = 1e9, f = -1e9; for (let q = 0; q < n; q++) { const x = K[o + q * 2], y = K[o + q * 2 + 1], u = x * c + y * s, v = -x * s + y * c; if (u < a) a = u; if (u > b) b = u; if (v < e) e = v; if (v > f) f = v; } const w = b - a, d = f - e; if (w * d < en) { en = w * d; const um = (a + b) / 2, vm = (e + f) / 2; _ek[0] = um * c - vm * s; _ek[1] = um * s + vm * c; if (w >= d) { _ek[2] = c; _ek[3] = s; _ek[4] = w; _ek[5] = d; } else { _ek[2] = -s; _ek[3] = c; _ek[4] = d; _ek[5] = w; } } } return _ek;
}
// Bir duvar kenarının örneklenen parçaları. z: 0 duvar, 1 çatı yaması, 2 saçak altı ya da korkuluk üstü, 3 alın ya da korkuluk içi
function kenarGeo(yakin) { const p = [], ix = []; for (let k = 0; k < (yakin ? 4 : 2); k++) { const o = p.length / 3; p.push(1, 0, k, 0, 0, k, 0, 1, k, 1, 1, k); ix.push(o, o + 1, o + 2, o, o + 2, o + 3); } const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); return g; }
function agacGeo(d) {
  const g0 = d < 0 ? null : new THREE.IcosahedronGeometry(1, d), S8 = [], a = g0 ? g0.attributes.position : (() => { for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) { const f = [[x, 0, 0], [0, y, 0], [0, 0, z]]; S8.push(...(x * y * z > 0 ? f : f.reverse()).flat()); } return new THREE.BufferAttribute(new Float32Array(S8), 3); })(), p = [], n = [], k = []; const v = new V3();
  const L = []; for (let i = 0; i < 13; i++) { const y = 1 - 1.75 * (i + .5) / 13, t = i * 2.4, r = Math.sqrt(1 - y * y); L.push(new V3(Math.cos(t) * r, y, Math.sin(t) * r)); }
  const yz = v => { let m = 0; L.forEach((l, i) => { const q = Math.exp(-(1 - v.dot(l)) * 13) * (.9 + .2 * (i * .37 % 1)); if (q > m) m = q; }); return .80 + .30 * m; }, dd = d > 0, nk = v => v.clone().multiplyScalar(dd ? yz(v) : d < 0 ? 1.12 : 1);
  for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).normalize(); const q = nk(v); p.push(q.x, q.y, q.z); if (dd) { const t = new V3(v.y, -v.x + .3, v.z + .2).cross(v).normalize(), b = v.clone().cross(t), e = .06; const A = nk(v.clone().addScaledVector(t, e).normalize()).sub(q), B = nk(v.clone().addScaledVector(b, e).normalize()).sub(q); A.cross(B).normalize(); if (A.dot(v) < 0) A.negate(); n.push(A.x, A.y, A.z); } else n.push(v.x, v.y, v.z); k.push(d < 0 ? 0 : .02); }
  const s = d > 1 ? 5 : d < 0 ? 0 : 3; for (let i = 0; i < s; i++) { const t0 = i / s * TAU, t1 = (i + 1) / s * TAU, A = [Math.cos(t0), 0, Math.sin(t0)], B = [Math.cos(t1), 0, Math.sin(t1)], C = [B[0], 1, B[2]], D = [A[0], 1, A[2]]; for (const q of [A, C, B, A, D, C]) { p.push(...q); n.push(q[0], 0, q[2]); k.push(1); } }
  const yp = []; if (dd) { while (yp.length < k.length * 2) yp.push(0, 0); const N = d > 1 ? 150 : 30, wk = d > 1 ? 1 : 1.75, uk = d > 1 ? 1 : .62, r = mulberry(11); for (let i = 0; i < N; i++) { const y = 1 - 1.86 * (i + .5) / N, t = i * 2.39996, q = Math.sqrt(1 - y * y), c = new V3(Math.cos(t) * q, y, Math.sin(t) * q), e = nk(c).multiplyScalar(.93 + .12 * r()), a1 = new V3(r() - .5, r() - .5, r() - .5).cross(c).normalize(), b1 = c.clone().addScaledVector(new V3(r() - .5, r() - .5, r() - .5), 1.3).normalize().cross(a1).normalize(), w = (.26 + .12 * r()) * wk; for (const [u, v2] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) { p.push(e.x + (a1.x * u + b1.x * v2) * w, e.y + (a1.y * u + b1.y * v2) * w, e.z + (a1.z * u + b1.z * v2) * w); n.push(c.x, c.y + .25, c.z); k.push(.25); yp.push(u + (i % 7) * 4 + 3, v2 + (i % 5) * 4 + 3); } } }
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('aK', new THREE.Float32BufferAttribute(k, 1)); if (dd) g.setAttribute('aL', new THREE.Float32BufferAttribute(yp, 2)); return g;
}
const inst = (taban, at, n, kure, mat, kat = [0, 1, 2]) => { const g = new THREE.InstancedBufferGeometry(); for (const k in taban.attributes) g.setAttribute(k, taban.attributes[k]); if (taban.index) g.setIndex(taban.index); for (const k in at) g.setAttribute(k, at[k]); g.instanceCount = n; g.boundingSphere = kure; const m = katman(new THREE.Mesh(g, mat), ...kat); m.matrixAutoUpdate = false; SAHNE.add(m); return m; };
const yerlestir = (m, x, y, z, s = 1, sy = 1) => { m.matrix.makeScale(s, sy, s).setPosition(x, y, z); m.matrixWorld.copy(m.matrix); };
const SEHIR = { eM: null, aM: null, parca: new Map(), agacN: 0 };
async function sehirKur() { SEHIR.eM = evMalzemesi(); SEHIR.aM = agacMalzemesi(); SEHIR.gY = kenarGeo(true); SEHIR.gU = kenarGeo(false); uzaklikHaritasi(await bolgeKur(ortaBina())); await soluk(); await agacKur(KUZEY.kare, 1e9); }
// Boğaz'ın kuzeyi: gezi açıldıktan sonra iner, kısa dilimlerle kurulur
const KUZEY = { kare: 10, z: G.z0 + 10 * PB, hazir: false, hata: 0 };
async function kuzeyKur() {
  for (;;) try { const { bas: [n, np], b } = paketAc(await veri('kuzey').then(ac)); await soluk(); const B = BINA[1] = binaCoz(kumeAl(b, 0, n, np, 0)); VERI.agac.set(b[11]); const d = await bolgeKur(B); YOL.duvarEkle(d); await soluk(); await agacKur(0, KUZEY.kare); KUZEY.hazir = true; return; } catch (e) { if (BINA[1]) { console.warn('Kuzey bölgesi kurulamadı', e); return; } if (++KUZEY.hata === 4) altyazi('Boğaz’ın kuzeyi inemedi', 'Bağlantı düzelince kendiliğinden tamamlanır', 6); await new Promise(r => { const f = () => { removeEventListener('online', f); clearTimeout(t); r(); }, t = setTimeout(f, Math.min(6e4, 2000 * 2 ** KUZEY.hata)); addEventListener('online', f); }); }
}
async function bolgeKur(B) {
  const pni = Math.ceil((G.x1 - G.x0) / PB), pk = (x, z) => Math.floor((x - G.x0) / PB) * 100 + Math.floor((z - G.z0) / PB), L = new Map(); await soluk();
  // simge yapıların boş bıraktığı yer için kaba arama ızgarası
  const bz = new Map(); BOSLUK.forEach(b => { for (let i = Math.floor((b[0] - b[2] - 14) / 80); i <= Math.floor((b[0] + b[2] + 14) / 80); i++) for (let j = Math.floor((b[1] - b[2] - 14) / 80); j <= Math.floor((b[1] + b[2] + 14) / 80); j++) { const k = i * 4096 + j; let l = bz.get(k); if (!l) bz.set(k, l = []); l.push(b); } }); const bos = (x, z, p) => { const l = bz.get(Math.floor(x / 80) * 4096 + Math.floor(z / 80)); if (l) for (const b of l) if ((x - b[0]) ** 2 + (z - b[1]) ** 2 < (b[2] + p) ** 2) return false; return true; };
  // 1. geçiş: hangi bina hangi karede, kaç kenar, ne kadar büyük
  const al = new Float32Array(B.n); for (let i = 0; i < B.n; i++) { let k = B.kat[i]; if (k > 127 && Math.round((k - 128) * 2.5 / 3.1) > 17) continue; let a = 0, e = 0, r = 0; for (let p = B.ilk[i]; p < B.ilk[i + 1]; p++) { const o = B.po[p], n = B.pn[p]; e += n; for (let j = 0; j < n; j++) { const q = (j + 1) % n; a += B.k[o + j * 2] * B.k[o + q * 2 + 1] - B.k[o + q * 2] * B.k[o + j * 2 + 1]; } } a /= 32; if (!bos(B.x[i], B.z[i], Math.min(6, Math.sqrt(a) * .35)) || SUR_KAPI.some(q => Math.hypot(q[0] - B.x[i], q[1] - B.z[i]) < 21)) continue; al[i] = a; const c = pk(B.x[i], B.z[i]); let q = L.get(c); if (!q) L.set(c, q = { i: c / 100 | 0, j: c % 100, b: [], e: 0 }); q.b.push(i); q.e += e; if (!(i & 4095)) await soluk(); }
  const cad = (x, z) => YOL.cad[clamp(Math.round((z - G.z0) / 12), 0, G.nz - 1) * G.nx + clamp(Math.round((x - G.x0) / 12), 0, G.nx - 1)], U4 = new Float32Array(64), duv = [], K = B.k;
  const { gY, gU } = SEHIR;
  for (const c of L.values()) {
    c.b.sort((a, b) => al[b] - al[a]); const x0 = G.x0 + (c.i + .5) * PB, z0 = G.z0 + (c.j + .5) * PB, iA = new Int16Array(c.e * 4), iR = new Int16Array(c.e * 4), iH = new Uint16Array(c.e * 4), iC = new Uint8Array(c.e * 4), ilk = new Uint32Array(c.b.length + 1); let e = 0, bi = 0, ty = 0;
    for (const i of c.b) {
      ilk[bi++] = e; const no = i + B.i0, h1 = hash2(no, 7), h2 = hash2(no, 31), h3 = hash2(no, 59), x = B.x[i], z = B.z[i], co = Math.cos(B.aci[i]), si = Math.sin(B.aci[i]), a = al[i], tur = B.tur[i]; let k = B.kat[i], mn = 1e9, mx = -1e9; if (k > 127) k = Math.round((k - 128) * 2.5 / 3.1); const kd = kiyi(x, z);
      for (let p = B.ilk[i]; p < B.ilk[i + 1]; p++) for (let j = 0, o = B.po[p]; j < B.pn[p]; j++, o += 2) { const y = yuk(x + (K[o] * co - K[o + 1] * si) / 4, z + (K[o] * si + K[o + 1] * co) / 4); if (y < mn) mn = y; if (y > mx) mx = y; }
      if (mn < .65) mn = .65; const yali = kd < 30 && z < -900 && x > -400 && k < 5 && a < 700 && tur === 0, fth = fatihMi(x, z), eski = fth && k < 6 && a < 320 && tur !== 1 ? eskiSemt(x, z) : 0, ahsap = eski > 0 && k < 5 && a < 190 && hash2(no, 83) < _es[2], tarihi = x < -900 && z > -300 || fth, sanayi = tur === 1, y0 = mn - .6, H = k * KATY + .95 + Math.min((mx - mn) * .7, 7) + (sanayi ? 1.4 : 0), duz = !yali && (sanayi && a > 90 || k > 7 || a > 560 || tur === 2 && k > 4 || h1 < (tarihi ? .18 : .34)), dk = !sanayi && !yali && (tur === 2 || cad(x, z) > 0 && h2 < .82 || h2 < .16);
      const renk = yali ? 24 + Math.floor(h3 * 6.99) : sanayi ? h3 < .6 ? 31 : Math.floor(h3 * 24) : ahsap ? 44 + Math.floor(h3 * 3.99) : fth && (a > 170 || tur > 1) ? SAKIN[Math.floor(h3 * 16.99)] : eski > 0 && hash2(no, 97) < _es[1] ? 32 + Math.floor(h3 * 11.99) : Math.floor(h3 * 24), hq = Math.round(H * 64), yq = Math.round(y0 * 64); if (y0 + H > ty) ty = y0 + H; engelYaz(x, z, Math.sqrt(a) * .45, y0 + H + 2);
      for (let p = B.ilk[i]; p < B.ilk[i + 1]; p++) { const n = B.pn[p], o = B.po[p], E = eksenBul(K, o, n), Lm = Math.max(0, (E[4] - E[5]) / 2), ch = duz ? 0 : Math.min(3.4, E[5] / 8 * (.40 + .22 * h2)), m = B.pm[p];
        for (let j = 0; j < n; j++) { const u = K[o + j * 2], v = K[o + j * 2 + 1], t = clamp((u - E[0]) * E[2] + (v - E[1]) * E[3], -Lm, Lm), ru = E[0] + t * E[2], rv = E[1] + t * E[3], q = j * 4; U4[q] = x - x0 + (u * co - v * si) / 4; U4[q + 1] = z - z0 + (u * si + v * co) / 4; U4[q + 2] = x - x0 + (ru * co - rv * si) / 4; U4[q + 3] = z - z0 + (ru * si + rv * co) / 4; }
        for (let j = 0; j < n; j++) { const q = j * 4, r = (j + 1) % n * 4, f = e * 4; iA[f] = Math.round(U4[q] * 32); iA[f + 1] = Math.round(U4[q + 1] * 32); iA[f + 2] = Math.round(U4[r] * 32); iA[f + 3] = Math.round(U4[r + 1] * 32); iR[f] = Math.round(U4[q + 2] * 32); iR[f + 1] = Math.round(U4[q + 3] * 32); iR[f + 2] = Math.round(U4[r + 2] * 32); iR[f + 3] = Math.round(U4[r + 3] * 32);
          iH[f] = yq; iH[f + 1] = hq; iH[f + 2] = Math.round(ch * 256); iH[f + 3] = clamp(Math.round((yuk(x0 + (U4[q] + U4[r]) / 2, z0 + (U4[q + 1] + U4[r + 1]) / 2) - y0) * 64), 0, 65535); iC[f] = renk; iC[f + 1] = h1 * 255; iC[f + 2] = (yali || ahsap ? 4 : tur) | (duz ? 8 : 0) | (m >> j & 1 ? 16 : 0) | (dk ? 32 : 0) | (tarihi ? 64 : 0); iC[f + 3] = h2 * 255; e++; } }
      if (!(bi & 255)) await soluk();
    }
    ilk[bi] = e; const kure = new THREE.Sphere(new V3(0, 80, 0), 520), A = new THREE.InstancedBufferAttribute(iA, 4), at = { iA: A, iR: new THREE.InstancedBufferAttribute(iR, 4), iH: new THREE.InstancedBufferAttribute(iH, 4), iC: new THREE.InstancedBufferAttribute(iC, 4) }; const q = parcaAl(c.i, c.j);
    q.eY = inst(gY, at, e, kure, SEHIR.eM, [0]); q.eU = inst(gU, at, e, kure, SEHIR.eM); yerlestir(q.eY, x0, 0, z0, 1, 2); yerlestir(q.eU, x0, 0, z0); q.ne = e; duv.push({ a: A, n: e, x: x0, z: z0 }); if (kaliteNo) q.ayr = { iA, iH, iC, ilk }; await soluk();
  }
  return duv;
}
function parcaAl(i, j) { const k = i * 100 + j; let q = SEHIR.parca.get(k); if (!q) { SEHIR.parca.set(k, q = { i, j, x: G.x0 + (i + .5) * PB, z: G.z0 + (j + .5) * PB }); PARCA.push(q); } return q; }
// ── Ağaçlar ── 8 birimlik (gerçekte 13 m) her hücrede haritanın gördüğü en yüksek ağaç
const AG = { w: 1275, h: 1575, b: 8, BOY: [0, 2.8, 4.1, 5.8, 8, 11, 15, 18.5] };
function agacAt(i, j, o) { // hücrenin ağacını o dizisine yazar: x, z, y, dönüş, r, h, t, tip, renk×3, rasgele
  const D = VERI.agac, q = D[j * AG.w + i]; if (!q) return false; const s = q & 7, d = q >> 3, h = hash2(i, j), h2 = hash2(i + 7000, j), h3 = hash2(i, j + 9000), dolu = !d && i && j && i < AG.w - 1 && j < AG.h - 1 && D[j * AG.w + i - 1] && D[j * AG.w + i + 1] && D[(j - 1) * AG.w + i] && D[(j + 1) * AG.w + i];
  const x = G.x0 + (i + (dolu ? .5 + (h2 - .5) * .7 : (d & 1 ? .75 : .25) + (h2 - .5) * .22)) * 8, z = G.z0 + (j + (dolu ? .5 + (h3 - .5) * .7 : (d & 2 ? .75 : .25) + (h3 - .5) * .22)) * 8, mz = YOL.mez[clamp((z - G.z0) / 24 | 0, 0, 525) * 426 + clamp((x - G.x0) / 24 | 0, 0, 425)]; let H = AG.BOY[s] * (.88 + .26 * h), r, t, tip = 0, c0, c1, c2 = .016;
  const g = vnoise(x / 150 + 9, z / 150); if (mz ? h2 < .72 : h2 < .035 && s < 6) { tip = 1; H *= 1.15; r = .75 + H * .055; t = .5; c0 = .012; c1 = .030; c2 = .012; } else if (h2 > .93 && s > 3 && !mz) { tip = 2; r = Math.min(5, 1.6 + H * .22); t = H * .55; c0 = .022; c1 = .052; } else if (!mz && s < 5 && g > .60 && h3 < .42) { tip = 3; r = 1 + H * .27; t = H * .22; const u = h > .5; c0 = u ? .33 : .40; c1 = u ? .095 : .15; c2 = u ? .20 : .27; } else { r = Math.min(4.8, .7 + H * .30); if (dolu && r < 4.2) r = 4.2 + h; t = H * (dolu ? .16 : .26); const m = h3 * .7 + g * .3; c0 = lerp(.026, .085, m * m); c1 = lerp(.058, .105, m); }
  const ch = tip === 1 ? (H - t) / 1.9 : (H - t) / 1.6; o[0] = x; o[1] = z; o[2] = h * TAU; o[3] = r; o[4] = ch; o[5] = t; o[6] = tip; o[7] = c0; o[8] = c1; o[9] = c2; o[10] = h2; return true;
}
const _ag = new Float32Array(12);
function agacYaz(a, b, r, k, x0, z0) { const o = _ag, f = k * 4; a[f] = Math.round((o[0] - x0) * 32); a[f + 1] = Math.round((yuk(o[0], o[1]) - .3) * 64); a[f + 2] = Math.round((o[1] - z0) * 32); a[f + 3] = o[2] * 5000; b[f] = o[3] * 40; b[f + 1] = Math.min(255, o[4] * 16); b[f + 2] = Math.min(255, o[5] * 16); b[f + 3] = o[6]; r[f] = Math.sqrt(o[7]) * 340; r[f + 1] = Math.sqrt(o[8]) * 340; r[f + 2] = Math.sqrt(o[9]) * 340; r[f + 3] = o[10] * 255; }
let agacTaban;
async function agacKur(J0, J1) {
  const D = VERI.agac, sey = [.5, .22, 0, 0][kaliteNo], [g0, g1, gu] = agacTaban ||= [agacGeo(0), kaliteNo ? agacGeo(1) : null, agacGeo(-1)], nb = PB / 8; let top = 0;
  for (let I = 0; I < Math.ceil(AG.w / nb); I++) for (let J = J0; J < Math.min(J1, Math.ceil(AG.h / nb)); J++) {
    const L = []; for (let j = J * nb; j < Math.min(AG.h, (J + 1) * nb); j++) for (let i = I * nb; i < Math.min(AG.w, (I + 1) * nb); i++) if (D[j * AG.w + i] && hash2(i + 333, j + 77) >= sey) L.push(j * AG.w + i); if (!L.length) continue;
    const q = parcaAl(I, J), n = L.length, a = new Int16Array(n * 4), b = new Uint8Array(n * 4), rk = new Uint8Array(n * 4); for (let i = n - 1; i > 0; i--) { const j = Math.floor(hash2(L[i], i) * (i + 1)), t = L[i]; L[i] = L[j]; L[j] = t; } let k = 0; for (const c of L) { if (!agacAt(c % AG.w, c / AG.w | 0, _ag)) continue; if (!bosMu2(_ag[0], _ag[1])) continue; agacYaz(a, b, rk, k++, q.x, q.z); const y = yuk(_ag[0], _ag[1]); if (_ag[3] > 2.5) engelYaz(_ag[0], _ag[1], 3, y + _ag[5] + _ag[4] * 1.4); if (!(k & 511)) await soluk(); }
    if (!k) continue; const at = { iA: new THREE.InstancedBufferAttribute(a, 4), iB: new THREE.InstancedBufferAttribute(b, 4), iC: new THREE.InstancedBufferAttribute(rk, 4) }, kure = new THREE.Sphere(new V3(0, 80, 0), 500);
    q.aY = inst(g0, at, k, kure, SEHIR.aM); if (g1) { q.aO = inst(g1, at, k, kure, SEHIR.aM, [0]); yerlestir(q.aO, q.x, 0, q.z); } q.aU = inst(gu, at, k, kure, SEHIR.aM); yerlestir(q.aY, q.x, 0, q.z); q.na = k; top += k; await soluk();
  }
  SEHIR.agacN += top;
}
const bosMu2 = (() => { let bz; return (x, z) => { if (!bz) { bz = new Map(); BOSLUK.forEach(b => { for (let i = Math.floor((b[0] - b[2]) / 80); i <= Math.floor((b[0] + b[2]) / 80); i++) for (let j = Math.floor((b[1] - b[2]) / 80); j <= Math.floor((b[1] + b[2]) / 80); j++) { const k = i * 4096 + j; let l = bz.get(k); if (!l) bz.set(k, l = []); l.push(b); } }); } const l = bz.get(Math.floor(x / 80) * 4096 + Math.floor(z / 80)); if (l) for (const b of l) if ((x - b[0]) ** 2 + (z - b[1]) ** 2 < (b[2] * .82) ** 2) return false; return true; }; })();
function evMalzemesi() {
  return malzeme({ uniforms: { uPal: { value: PALET.map(c => new V3(...c)) } },
    vertexShader: GL.temel + /* glsl */`uniform vec3 uPal[48];in vec4 iA,iR,iH,iC;out vec3 vP,vN;out vec3 vU;flat out vec3 vC;flat out vec4 vS;flat out vec4 vT;
    void main(){vec4 A=iA/32.,Q=iR/32.;vec4 h=iH*vec4(1./64.,1./64.,1./256.,1./64.);int f=int(iC.z+.5);bool duz=(f&8)!=0,ic=(f&16)!=0;float k=position.z;
      vec2 e=A.zw-A.xy;float L=max(length(e),.01);e/=L;vec2 o=vec2(e.y,-e.x);bool son=position.x>.5;vec2 p=son?A.zw:A.xy,r=son?Q.zw:Q.xy,ds=p-r;float dl=max(length(ds),.01);ds/=dl;vec3 l,n;vec2 uv=vec2(son?L:0.,0.);
      float par=duz?.62:0.,run=max(dot(mix(A.xy,A.zw,.5)-mix(Q.xy,Q.zw,.5),o),.25);vec3 cn=normalize(vec3(o.x*h.z,run,o.y*h.z));
      if(k<.5){float y=position.y*(h.y+par);l=vec3(p.x,h.x+y,p.y);n=vec3(o.x,0.,o.y);uv.y=y;if(ic)l.xz=A.xy;}
      else if(k<1.5){n=duz?vec3(0.,1.,0.):cn;if(position.y>.5)l=vec3(r.x,h.x+h.y+h.z,r.y);else{float s=YAKIN>.5?(duz?-min(.42,dl*.5):.55):0.;l=vec3(p.x+ds.x*s,h.x+h.y-(duz?0.:h.z*s/max(dl,.6)*step(.5,YAKIN)),p.y+ds.y*s);}uv.y=-9.;}
      else if(k<2.5){float s=position.y>.5?0.:.55;if(duz){s=position.y>.5?-min(.42,dl*.5):0.;l=vec3(p.x+ds.x*s,h.x+h.y+par,p.y+ds.y*s);n=vec3(0.,1.,0.);}else{l=vec3(p.x+ds.x*(.55-s),h.x+h.y-.20,p.y+ds.y*(.55-s));n=vec3(0.,-1.,0.);}uv.y=-20.;if(ic)l=vec3(p.x,h.x,p.y);}
      else{if(duz){float s=-min(.42,dl*.5);l=vec3(p.x+ds.x*s,h.x+h.y+par*(1.-position.y),p.y+ds.y*s);n=-vec3(o.x,0.,o.y);}else{l=vec3(p.x+ds.x*.55,h.x+h.y-.22+position.y*.20-h.z*.55/max(dl,.6)*position.y,p.y+ds.y*.55);n=vec3(o.x,0.,o.y);}uv.y=-20.;if(ic)l=vec3(p.x,h.x,p.y);}
      vP=l+modelMatrix[3].xyz;vN=n;vU=vec3(uv,k);vC=uPal[int(iC.x+.5)];vS=vec4(iC.y/255.,float(f),iC.w/255.,h.y);vT=vec4(L,h.w,duz?0.:1.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`.replace(/YAKIN/g, '(modelMatrix[1].y-1.)'),
    fragmentShader: GL.fragBas + /* glsl */`in vec3 vN;in vec3 vU;flat in vec3 vC;flat in vec4 vS,vT;
    float kut(vec2 f,vec2 a,vec2 b,vec2 w){vec2 s=smoothstep(a-w,a+w,f)*(1.-smoothstep(b-w,b+w,f));return s.x*s.y;}
    void main(){GOLGE_CIK vec3 N=normalize(vN),V=uCam-vP;float dist=length(V);V/=dist;float kk=vU.z,sd=vS.x,s2=vS.z;int f=int(vS.y+.5);int tip=f&7;bool duz=(f&8)!=0,dk=(f&32)!=0,tar=(f&64)!=0;vec3 al,em=vec3(0.),F0=vec3(.04);float ro=.88,ao=1.;vec2 gu=sehirGucu(vP.xz);
     float gr=texture(tNoise,vP.xz*.027+vP.y*.013).b;
     if(kk>.5&&kk<1.5){ // çatı
       vec3 t=normalize(vec3(N.z,0.,-N.x)+vec3(1e-4,0.,0.));if(duz){t=vec3(1.,0.,0.);}vec2 q=vec2(dot(vP,t),duz?vP.z:dot(vP,cross(N,t)));
       if(duz){float r=h11(sd*53.);vec3 a=r<.34?vec3(.40,.385,.36):r<.56?vec3(.55,.53,.50):r<.74?vec3(.36,.19,.13):r<.88?vec3(.21,.215,.22):vec3(.30,.36,.33);float b=texture(tNoise,vP.xz/19.+sd).g,c=texture(tNoise,vP.xz/5.3).b;al=a*(.58+.5*gr)*(.80+.36*b)*(.9+.2*c);vec2 g=abs(fract(q/vec2(3.1,3.1)+sd)-.5);al*=1.-.22*smoothstep(.485,.5,max(g.x,g.y))*smoothstep(260.,90.,dist);ro=.9;if(tip==1){al=mix(vec3(.34,.37,.40),vec3(.42,.30,.25),step(.7,h11(sd*17.)))*(.7+.45*gr);float s=q.x*2.2,w=fwidth(s);al*=mix(.82+.3*abs(fract(s)-.5)*2.,1.,smoothstep(.3,.8,w));ro=.5;}}
       else{vec2 g=q*vec2(3.4,2.5);float fw=max(fwidth(g.x),fwidth(g.y));float ol=mix(.5+.5*sin(g.x*6.283),.5,smoothstep(.25,.7,fw)),sr=mix(fract(g.y),.5,smoothstep(.3,.8,fw));
        float yz=h12(floor(vec2(g.x*.5,g.y*.25))+sd*99.);vec3 kr=mix(vec3(.43,.145,.066),vec3(.27,.088,.048),h11(sd*91.));kr=mix(kr,vec3(.49,.245,.14),h11(sd*37.)*.65);kr*=(.62+.42*ol)*(.74+.38*sr)*(.60+.78*gr)*mix(1.,.82+.36*yz,smoothstep(.9,.2,fw));kr=mix(kr,vec3(.10,.10,.07),.35*smoothstep(.55,.8,texture(tNoise,vP.xz/31.+sd*3.).r));al=kr;ro=.84;if(tip==4)al=mix(al,vec3(.15,.12,.11),.25);}
       ao=duz?.9:1.;
     }else if(vU.y<-5.){al=duz?mix(vC,vec3(.45),.5)*.85:vC*(N.y<-.5?.55:.8);ro=.85;if(N.y<-.5)ao=.45;}
     else{ // cephe
       float L=vT.x,y=vU.y-.95,yer=vU.y-vT.y;float yas=.74+.46*gr;al=vC*yas;al*=mix(1.,.74,smoothstep(.55,.95,texture(tNoise,vec2((vP.x+vP.z)*.09,vU.y*.012)+sd*9.).r)*.8);al*=mix(.80,1.,smoothstep(0.,1.6,yer));
       float kat=float(${KATY});bool cam_=tip==2&&vS.w>14.;
       if(tip==1){ // sanayi: oluklu sac, üstte ince pencere şeridi
         float s=vU.x*2.6,w=fwidth(s);al*=mix(.84+.3*abs(fract(s)-.5),1.,smoothstep(.3,.8,w));float b=smoothstep(.1,.0,abs(vU.y-(vS.w-1.7))-.45)*step(.12,fract(vU.x/1.7));al=mix(al,vec3(.05,.06,.07),b*.8);F0=mix(F0,vec3(.1),b);ro=mix(.6,.2,b);
         float kp=step(abs(fract(vU.x/9.+sd)-.5),.17)*step(yer,2.6)*step(6.,L);al=mix(al,vec3(.16,.18,.2)*(.8+.3*step(.5,fract(yer*3.))),kp);em+=vec3(1.,.72,.42)*b*step(.72,h12(vec2(floor(vU.x/9.),sd*77.)))*uGece*gu.x*.5;
       }else{
       float hn=max(1.,floor(L/(cam_?1.15:tar?1.75:1.95)));float cw=L/hn;vec2 g=vec2(vU.x/cw,y/kat);vec2 id=floor(g),q=fract(g);vec2 fw=max(fwidth(g),1e-4);float cz=smoothstep(.30,.85,max(fw.x,fw.y));vec2 w=fw*.7;float ust=step(0.,g.y)*step(vU.y,vS.w-.35)*step(1.5,L)*step(.25,yer);float ks=h12(vP.xz*0.+vec2(floor(N.x*7.+N.z*13.)+.5,sd*331.));
       bool sagir=!cam_&&tip!=3&&L>3.&&ks<.24;if(sagir)al=mix(al,vec3(.40,.385,.36)*yas*(.86+.2*h11(sd*41.)),.72); // komşuya bakan pencere açılmamış duvar, boyasız sıva
       float ww=cam_?.45:.25+.07*h11(sd*29.);vec2 a=vec2(.5-ww,cam_?.10:.27),b=vec2(.5+ww,cam_?.96:.80);
       float bh=h12(vec2(id.x,sd*57.));bool balk=!cam_&&!tar&&tip==0&&s2<.72&&bh<(hn<3.?.6:.38)&&id.y>0.;if(balk){a=vec2(.13,.08);b=vec2(.87,.82);}
       float ca=kut(q,a,b,w)*ust,cer=kut(q,a-vec2(.05,.035),b+vec2(.05,.035),w)*ust-ca;if(sagir){ca*=0.;cer*=0.;}
       if(!cam_){float ktc=smoothstep(.055,.0,abs(q.y-.985))*ust*(1.-cz);al*=1.-.16*ktc;float sv=step(.62,h11(sd*23.));al=mix(al,al*vec3(.74,.70,.68),sv*step(q.y,.2)*ust*(1.-cz)*.7);al=mix(al,vec3(.72,.70,.66)*yas,cer*(1.-cz)*.85);}
       else al=mix(vec3(.10,.12,.14),vC*.8,.35);
       if(tip==4){float bd=fract(vU.y*3.4);al*=mix(.86+.2*smoothstep(0.,.25,bd),.97,smoothstep(.2,.6,fwidth(vU.y*3.4)));}
       float hs=h12(id+floor(sd*977.)+floor(N.xz*13.));vec3 cam=vec3(.018,.022,.026)*(.5+hs);if(cam_)cam=mix(vec3(.02,.035,.05),vec3(.03,.05,.055),h11(sd*7.));float pk=h12(id*1.7+sd*311.);if(!cam_&&pk<.34)cam=mix(cam,vec3(.55,.52,.46),.45*step(q.y,.8-pk*1.5));
       if(!cam_){cam=mix(cam,vec3(.62,.61,.58),step(abs(q.x-.5),.018)*(1.-cz));cam*=mix(1.,.45,smoothstep(.10,.0,b.y-q.y)*(1.-cz));} // orta kayıt ve lento gölgesi
       float cv=ca*(1.-cz)+cz*ust*ww*1.05*(sagir?0.:1.);al=mix(al,cam,cv);F0=mix(vec3(.04),cam_?vec3(.16):vec3(.10),cv);ro=mix(.88,cam_?.10:.16,cv*(1.-cz*.7));
       if(balk&&!sagir){float kr=smoothstep(w.y,-w.y,q.y-.40)*step(.04,q.x)*step(q.x,.96)*ust;float cb=fract(q.x*13.);float dm=mix(smoothstep(.28,.18,abs(cb-.5)),.4,smoothstep(.2,.7,fw.x*13.));float ds=smoothstep(.06,.0,abs(q.y-.40))+smoothstep(.09,.0,q.y);vec3 br=h11(sd*67.)<.5?vC*.9:vec3(.08,.085,.09);float kl=(h11(sd*67.)<.5?.92:clamp(dm+ds,0.,1.))*kr*(1.-cz);al=mix(al,br,kl);ro=mix(ro,.7,kl);F0=mix(F0,vec3(.04),kl);al*=1.-.35*smoothstep(.98,.86,q.y)*step(.82,q.y)*(1.-cz);}
       // klima ve çanak: rasgele pencerelerin yanında
       if(!cam_&&!tar&&!sagir&&cz<.9){float kh=h12(id*2.3+sd*71.);if(kh<.20){float k1=kut(q,vec2(.80,.22),vec2(.99,.40),w)*ust;vec2 u=(q-vec2(.895,.31))/vec2(.095,.09);al=mix(al,mix(vec3(.70),vec3(.22),smoothstep(.75,.6,length(u*vec2(1.,.9)))),k1*(1.-cz));}}
       // zemin kat: dükkân vitrini, tente ve tabela
       float zm=step(yer,2.5)*step(.0,yer);if(dk&&tip!=4){float dn=max(1.,floor(L/3.4));vec2 z=vec2(vU.x/(L/dn),yer/2.5);float di=floor(z.x);z.x=fract(z.x);vec2 zw=max(fwidth(z),1e-4)*.7;float dh=h12(vec2(di,sd*401.)+floor(N.xz*9.));float vt=kut(z,vec2(.07,.06),vec2(.93,.70),zw)*zm,tb=kut(z,vec2(.03,.74),vec2(.97,.97),zw)*zm;vec3 tr=.5+.5*cos(6.283*(dh+vec3(0.,.33,.67)));tr=mix(vec3(dot(tr,vec3(.33))),tr,.75)*.55+.03;float kep=step(.80,dh);al=mix(al,mix(vec3(.028,.030,.034)*(1.+2.*texture(tNoise,vP.xz*.6+vP.y).b),vec3(.36,.37,.38)*(.8+.3*step(.5,fract(yer*5.))),kep),vt);F0=mix(F0,vec3(.10),vt*(1.-kep));ro=mix(ro,.2,vt*(1.-kep));al=mix(al,tr,tb);
        float gz=uGece*gu.x;em+=mix(vec3(1.,.80,.52),vec3(.8,.92,1.),step(.6,h11(dh*9.)))*vt*(1.-kep)*gz*.85*(.5+.5*h11(dh*31.));em+=(tr*2.2+.25)*tb*gz*.8;}
       else{ if(zm>.5&&tip<2&&h11(sd*41.)<.45)al=mix(al,vec3(.12,.11,.10),.45);float kx=abs(vU.x-L*.5);float kp=smoothstep(.62,.55,kx)*step(yer,1.9)*zm*step(2.6,L);al=mix(al,h11(sd*83.)<.5?vec3(.10,.06,.04):vec3(.12,.14,.15),kp*(1.-cz)*.9);em+=vec3(1.,.7,.38)*kp*uGece*gu.x*.16;}
       // geceleyin yanan pencereler
       float gec=smoothstep(.05,.75,uGece);float yo=cam_?.10+.30*gu.x:.05+.27*gu.x;float yn=step(h12(id*3.1+sd*613.+floor(N.zx*7.)),yo);float isk=sagir?0.:mix(yn*ca,yo*ust*ww*1.05*(h11(sd*71.)<.30?1.9:.16),cz);vec3 rk=mix(vec3(1.,.55,.20),vec3(1.,.80,.52),h11(hs*7.));rk=mix(rk,vec3(.55,.75,1.),step(cam_?.5:.93,hs));em+=rk*isk*gec*(.15+.95*h11(hs*19.+3.))*(1.+gu.y*5.)*.80;}
       ao=mix(.46,1.,smoothstep(0.,8.,yer));
       em+=al*vec3(1.,.50,.18)*uGece*gu.x*exp(-max(yer,0.)*.34)*.26;em+=al*vec3(1.,.62,.3)*gu.y*uGece*.8;
     }
     STIL_YAPI
     float sh=golge(vP,N,gl_FragCoord.xy)*bulutGolge(vP);vec3 r=isikla(vP,N,V,al,ro,F0,ao,sh)+em;
     if(uGecis==2.)r=mix(pusRenk(-V),r,exp(-pusOD(uCam,-V,dist)*.6));oC=vec4(min(r,vec3(60.)),1.);}`.replace('STIL_YAPI', GL.stilYapi)
  });
}
function agacMalzemesi() {
  return malzeme({
    vertexShader: GL.temel + /* glsl */`uniform float uTime,uGecis;uniform vec4 uYakin,uMev;in float aK;in vec2 aL;in vec4 iA,iB,iC;out vec3 vP,vN,vC;out vec2 vU,vL;flat out float vD;uniform vec3 uCam,uKeyDir;
     // Kışın yaprağını döken ağaçta tacın üçgenleri dal olur: her üçgen kameraya dönük, ucu sivri bir çubuktur. Üçgen sayısı değişmez
     float hd(float k,float s){return fract(sin(k*12.9898+s*78.233)*43758.547);}
     void anaDal(float j,float r,float h,float t,float s,out vec3 a,out vec3 b){float z=j*.8976+hd(j,s)*.7,e=(.45+.5*hd(j,s+1.))*(j>4.5?.45:1.);a=vec3(0.,t+h*(.02+.5*hd(j,s+2.)),0.);b=vec3(cos(z)*r*e,t+h*(1.42-.62*e*e+.15*hd(j,s+3.)),sin(z)*r*e);}
     void yanDal(float k,float s,float boy,inout vec3 a,inout vec3 b){float f=.30+.62*hd(k,s+4.);vec3 u=normalize(b-a),c=mix(a,b,f),q=vec3(hd(k,s+5.)-.5,hd(k,s+6.)*.55-.06,hd(k,s+7.)-.5);b=c+normalize(u*.75+normalize(q)*.85)*boy*(.6+.6*hd(k,s+8.))*(1.2-.5*f);a=c;}
     void main(){vL=aL;vD=0.;vec3 o=vec3(iA.x/32.,iA.y/64.,iA.z/32.);o.xz+=modelMatrix[3].xz;float bk=length(modelMatrix[0].xyz);float r=iB.x/40.*bk,h=iB.y/16.*mix(1.,bk,.5),t=iB.z/16.,tip=iB.w,ac=iA.w/5000.;vec3 l,n;if(aK<.5){vec3 p=position;float y=p.y;if(tip==1.){float k=sqrt(sat(.5-.5*y))*1.05*smoothstep(-1.05,-.6,y);l=vec3(p.x*r*(k+.15),t+h*(y+1.)*.5*1.9,p.z*r*(k+.15));}else l=vec3(p.x*r,t+h*(y*(y<0.?.75:1.)+.6),p.z*r);n=normalize(normal*vec3(1./r,1./h,1./r));l.xz+=sin(uTime*1.3+o.x*.2+o.z*.13)*.05*l.y*.12;}else{l=vec3(position.x*(.14+r*.05),position.y*(t+h*.7),position.z*(.14+r*.05));n=normal;}
     float c=cos(ac),s=sin(ac);mat3 M=mat3(c,0.,-s,0.,1.,0.,s,0.,c);if(uYakin.w>modelMatrix[3].y-.5&&uGecis<.5&&distance(o.xz,uYakin.xy)<uYakin.z)l*=0.;vP=o+M*l;vN=M*n;vC=aK<.5?pow(iC.rgb/340.,vec3(2.)):vec3(.09,.07,.05);if(aK<.5&&(tip<.5||tip>2.5)){float sr=fract(iC.a*.1373);if(tip>2.5)vC=mix(vec3(.050,.088,.024)*(.75+.5*sr),vC,uMev.x);{float er=tip<.5?step(1.-smoothstep(.45,.75,h12(floor(o.xz/46.)))*.42*smoothstep(150.,70.,o.y),fract(sr*7.31)):0.;vC=mix(vC,mix(vC*vec3(.95,1.22,.85),vec3(.31,.082,.215)*(.75+.5*sr),er),uMev.x*step(tip,.5));}vD=sr<.72?uMev.z:0.;vC=mix(vC,sr<.30?vec3(.30,.15,.022):sr<.52?vec3(.25,.075,.018):sr<.80?vec3(.27,.20,.035):vC,uMev.y);vC=mix(vC,sr<.72?vec3(.078,.066,.055)*(.8+.6*sr):mix(vC,dot(vC,vec3(.3,.6,.1))*vec3(.84,1.,.74),.6)*.78,uMev.z);}vU=vec2(aK,sat((l.y-t)/(h*1.6)));float sd=fract(iC.a*.1373);if(aK>.01&&aK<.4&&(tip<.5||tip>2.5)&&sd<.72&&uMev.z>.35+.45*fract(sd*17.3)){
       float T=floor(float(gl_VertexID)/3.),k2=7.+mod(T,28.),se=floor(sd*97.),w;int C=gl_VertexID-3*int(T);vec3 a,b;anaDal(mod(T<35.?T:k2,7.),r,h,t,se,a,b);if(T<7.)w=.026*r+.03;else if(T<35.){yanDal(T,se,r*.55,a,b);w=.012*r+.014;}else{yanDal(k2,se,r*.55,a,b);yanDal(T,se,r*.32,a,b);w=.005*r+.008;}
       vec3 g=o+M*(C==2?b:a),V=uGecis==1.?uKeyDir:normalize(uCam-g),y=cross(normalize(M*(b-a)),V);w=max(w,uGecis==1.?.07:distance(uCam,g)*.00055);if(C<2)g+=y/max(length(y),.05)*(C==0?-w:w);vP=distance(vP,o)>.01?g:o;vN=normalize(V*.6+vec3(0.,.5,0.)+M*vec3(b.x,0.,b.z)/r*.6);vD=0.;vL=vec2(0.);vU=vec2(.6,.45+.55*sat((a.y-t)/(h*1.6)));}
     gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
    fragmentShader: GL.fragBas + /* glsl */`uniform vec4 uYakin;in vec3 vN,vC;in vec2 vU,vL;flat in float vD;
    // yaprak kümesi: karenin içinde dönük küçük yapraklar, gerisi boş
    float yaprak(vec2 q,float sd){vec2 id=floor(q),f=fract(q)-.5;float h=h12(id+sd),a=h*6.283;f+=(vec2(h,fract(h*7.7))-.5)*.35;f=mat2(cos(a),-sin(a),sin(a),cos(a))*f;return length(f*vec2(1.25,2.7));}
    void main(){float yh=1.;if(vL.x>0.){vec2 u=mod(vL-1.,4.)-2.;float k=min(yaprak(vL*4.6,3.),yaprak(vL*4.6+.5,8.));if(k>mix(.52,.15,vD)||length(u)>1.02)discard;yh=.72+.62*(1.-k);}GOLGE_CIK vec3 V=uCam-vP;float dist=length(V);V/=dist;vec3 N=normalize(vN);
     // yaprak dökülürken taç seyrelir; uzaktaki çıplak ağaçlar seyrek bir dokudur
     if(vD>.02&&vU.x<.1){float g=abs(texture(tNoise,vec2(vP.x+vP.z*.7,vP.y*.42)*.37).b-.5),g2=abs(texture(tNoise,vec2(vP.z-vP.x*.6,vP.y*.55)*.61+.3).g-.5),e=min(g,g2)-.02-.05*(1.-vU.y);if(e>mix(.6,mix(.012,.055,smoothstep(70.,520.,dist)),vD))discard;}float a=texture(tNoise,vP.xz*.11+vP.y*.17).b,b=texture(tNoise,vec2(vP.x+vP.z,vP.y*1.7)*.043).g;float yk=smoothstep(900.,200.,dist);if(vU.x<.1&&dist<240.&&dist>uYakin.z){float s=abs(dot(N,V)),y=texture(tNoise,vP.xz*.21+vP.y*.13).b*.5+texture(tNoise,vec2(vP.x-vP.z,vP.y)*.47).b*.5;if(s+y*.75<.62*smoothstep(240.,140.,dist))discard;}N=normalize(N+(vec3(a,b,texture(tNoise,vP.zy*.13).b)-.5)*2.1*yk);
     vec3 al=vC*(.55+1.0*b)*(.75+.5*a)*yh;if(vU.x<.1&&dist<uYakin.z)al*=.55;if(vU.x>.5)al=vC;float ao=mix(.38,1.,vU.y)*mix(1.,.55+.7*b,yk);STIL_AGAC float sh=golge(vP,N,gl_FragCoord.xy)*bulutGolge(vP);vec3 r=isikla(vP,N,V,al,.85,vec3(.03),ao,sh);
     r+=uKeyCol*sh*al*vec3(1.1,1.2,.5)*(.10+.5*pow(sat(dot(-V,uKeyDir)),3.))*ao*.32*(1.-vU.x);vec2 gu=sehirGucu(vP.xz);r+=al*vec3(1.,.6,.25)*uGece*(gu.x*.05*(1.-vU.y*.8)+gu.y*.6);
     if(uGecis==2.)r=mix(pusRenk(-V),r,exp(-pusOD(uCam,-V,dist)*.6));oC=vec4(r,1.);}`.replace('STIL_AGAC', GL.stilAgac)
  });
}
// En yakın gölge haritası birkaç on metreyi kapsar ama alçak güneşte uzun bir koridora bakar: gölgesi oraya yetişmeyen mahalleler o geçişte çizilmez
function golgeKis(o, kis) {
  for (const q of PARCA) { if (kis && Math.hypot(Math.max(0, Math.abs(q.x - o.x) - 300), Math.max(0, Math.abs(q.z - o.z) - 300)) < 330) { q._gk = 0; continue; } if (!kis && !q._gk) continue; q._gk = kis; for (const m of [q.eU, q.eY, q.aU, q.aY, q.aO, q.cati]) if (m?.layers) { if (kis) { m._g2 = m.layers.mask & 2; m.layers.mask &= ~2; } else m.layers.mask |= m._g2; } }
}
function sehirLod(k) {
  const m = Q.evMenzil, y = k.y * .6;
  for (const q of PARCA) {
    const d = Math.hypot(Math.max(0, Math.abs(q.x - k.x) - 300), Math.max(0, Math.abs(q.z - k.z) - 300), y);
    if (q.eU) { const yk = d < 330 * m + 60; q.eY.visible = yk; q.eU.visible = d < Math.max(4000, 9000 * m); q.eU.layers.mask = yk ? 6 : d < 2400 * m ? 7 : 3; q.eU.geometry.instanceCount = Math.ceil(q.ne * lerp(1, kaliteNo ? .42 : .34, smooth(2400 * m, 6500 * m, d))); }
    if (q.aY) { const yk = d < 700 * m; const o = q.aO && d < 210 * m; q.aY.visible = yk; q.aY.layers.mask = o ? 6 : d < 500 * m ? 7 : 5; if (q.aO) q.aO.visible = o; q.aU.visible = !yk && d < 7000 * m; if (q.aU.visible) { const s = lerp(1, .20, smooth(700 * m, 3000 * m, d)), n = Math.ceil(q.na * s), b = Math.pow(s, -.42); q.aU.geometry.instanceCount = n; if (Math.abs((q.bk || 0) - b) > .02) { q.bk = b; yerlestir(q.aU, q.x, 0, q.z, b); } q.aU.layers.mask = d < 1500 ? 7 : 5; } }
  }
}
