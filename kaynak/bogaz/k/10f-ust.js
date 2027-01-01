// ─────────────────────────────────────────────────────────────
//  ÜST YAPI: köprü, viyadük, üst geçit, yaklaşım rampası ve raylar
//  Eksenler haritadan, yükseklikler veri/il_kopru.py'den gelir (hangi yol üstten geçiyorsa tabliyesi alttakinin üstüne kalkar).
//  Merkezin çizgileri istanbul.bin'de, dışarıdakiler karoların içindedir; her karo tek ağ, tek çizimdir
// ─────────────────────────────────────────────────────────────
MZ.ASFALT = 50; MZ.BALAST = 51; MZ.PARMAK = 52;
const UST = { L: [], hucre: [], B: 2400, iz: null, REF: [.5, .8, 1.2, 1.8, 2.7, 3.8, 5.2, 6.6] };
// nokta bayrakları: 1 sol korkuluk, 2 sağ korkuluk, 4 ayak, 8 köprü, 16 zemindeki ray, 32 bu uçta merdiven. P: x, z çeyrek; y sekizde bir birim
function ustCoz(b1, b2, b3, b4, x0, z0) {
  const L = [], C = cizgiler(b1, b2, Int32Array); let o = 0, q = 0, y = 0; const v = () => { let r = 0, s = 0, c; do { c = b3[o++]; r |= (c & 127) << s; s += 7; } while (c > 127); return r & 1 ? -(r + 1 >> 1) : r >> 1; };
  for (const [t, P] of C) { const n = P.length / 2, X = new Float32Array(n), Z = new Float32Array(n), Y = new Float32Array(n), F = b4.slice(q, q + n) /* dilim açılmış dosyanın tamamını bellekte tutar, kopya tutmaz */; q += n; for (let i = 0; i < n; i++) { X[i] = x0 + P[i * 2] / 4; Z[i] = z0 + P[i * 2 + 1] / 4; y += v(); Y[i] = y / 8; } L.push({ k: t & 16 ? (t & 7) === 4 ? 9 : 8 : t & 7, gomulu: t & 8, en: UST.REF[t >> 5], s: t >> 5, n, X, Z, Y, F }); } return L;
}
// Merkez kurulurken dışarının arazisi daha inmemiştir: kenardaki nokta içeri alınır
const ustZ = (x, z) => IL.var || icG(x, z) ? yuk(x, z) : yuk(clamp(x, G.x0, G.x1 - .01), clamp(z, G.z0, G.z1 - .01));
// Dört köşeli yüzleri biriktirir; yapiMalzemesi(0) ile aynı köşe düzeni. Sayılar baştan ekran kartına gidecek türde tutulur, dolunca dizi ikiye katlanır
class UstAg {
  constructor() { this.t = this.i = this.b = 0; this.yerAc(256); }
  yerAc(n) { const b = this.b = Math.max(n, this.b * 2), k = (T, u, e) => { const d = new T(b * u); if (e) d.set(e); return d; }; this.p = k(Float32Array, 3, this.p); this.nr = k(Int8Array, 4, this.nr); this.c = k(Uint8Array, 4, this.c); this.u = k(Float32Array, 4, this.u); this.ix = k(Uint32Array, 2, this.ix); }
  kose(a, x, y, z, r, u, v, m, w) { const t = this.t++, i = t * 3, j = t * 4, { p, nr, c, u: U } = this; p[i] = a[0]; p[i + 1] = a[1]; p[i + 2] = a[2]; nr[j] = Math.round(x); nr[j + 1] = Math.round(y); nr[j + 2] = Math.round(z); c[j] = Math.round(r[0] * 255); c[j + 1] = Math.round(r[1] * 255); c[j + 2] = Math.round(r[2] * 255); U[j] = u; U[j + 1] = v; U[j + 2] = m; U[j + 3] = w; }
  dort(a, b, c, d, r, m, ua, ub, uc, ud, w = 0) {
    const e = b[0] - a[0], f = b[1] - a[1], g = b[2] - a[2], h = d[0] - a[0], i = d[1] - a[1], j = d[2] - a[2]; let x = f * j - g * i, y = g * h - e * j, z = e * i - f * h; const l = 127 / (hip(x, y, z) || 1); x *= l; y *= l; z *= l; const t = this.t; if (t + 4 > this.b) this.yerAc(0);
    this.kose(a, x, y, z, r, ua[0], ua[1], m, w); this.kose(b, x, y, z, r, ub[0], ub[1], m, w); this.kose(c, x, y, z, r, uc[0], uc[1], m, w); this.kose(d, x, y, z, r, ud[0], ud[1], m, w); const q = this.ix; let k = this.i; q[k++] = t; q[k++] = t + 1; q[k++] = t + 2; q[k++] = t; q[k++] = t + 2; q[k++] = t + 3; this.i = k;
  }
  uc(a, b, c, r, m, w = 0) { // deseni yer koordinatından gelen üçgen
    const e = b[0] - a[0], f = b[1] - a[1], g = b[2] - a[2], h = c[0] - a[0], i = c[1] - a[1], j = c[2] - a[2], x = f * j - g * i, y = g * h - e * j, z = e * i - f * h, l = 127 / (hip(x, y, z) || 1), t = this.t; if (t + 3 > this.b) this.yerAc(0);
    for (const q of [a, b, c]) this.kose(q, x * l, y * l, z * l, r, q[0], q[2], m, w); const q = this.ix; let k = this.i; q[k++] = t; q[k++] = t + 1; q[k++] = t + 2; this.i = k;
  }
  geo() { const g = new THREE.BufferGeometry(), n = this.t, B = THREE.BufferAttribute; g.setAttribute('position', new B(this.p.slice(0, n * 3), 3)); g.setAttribute('normal', new B(this.nr.slice(0, n * 4), 4, true)); g.setAttribute('aC', new B(this.c.slice(0, n * 4), 4, true)); g.setAttribute('aU', new B(this.u.slice(0, n * 4), 4)); g.setIndex(new B(new (n > 65535 ? Uint32Array : Uint16Array)(this.i), 1)); this.incele(g); g.computeBoundingSphere(); return g; }
  // üçgenler kalından inceye dizilir; uzaktaki parçada korkuluk gibi incecik olanlar çizilmez (ustLod)
  incele(g) {
    const p = this.p, ix = this.ix, n = this.i / 3, s = new Uint8Array(n), b = [0, 0, 0, 0]; for (let i = 0; i < n; i++) { const a = ix[i * 3] * 3, c = ix[i * 3 + 1] * 3, e = ix[i * 3 + 2] * 3, x = p[c] - p[a], y = p[c + 1] - p[a + 1], z = p[c + 2] - p[a + 2], u = p[e] - p[a], v = p[e + 1] - p[a + 1], w = p[e + 2] - p[a + 2], h = hip(y * w - z * v, z * u - x * w, x * v - y * u) / (Math.sqrt(Math.max(x * x + y * y + z * z, u * u + v * v + w * w, (u - x) ** 2 + (v - y) ** 2 + (w - z) ** 2)) || 1); b[s[i] = h > 1.6 ? 0 : h > .8 ? 1 : h > .35 ? 2 : 3]++; }
    const o = [0, b[0], b[0] + b[1], b[0] + b[1] + b[2]], k = o.slice(1).concat(n).map(q => q * 3), d = g.index.array; for (let i = 0; i < n; i++) { const j = o[s[i]]++ * 3; d[j] = ix[i * 3]; d[j + 1] = ix[i * 3 + 1]; d[j + 2] = ix[i * 3 + 2]; } g.userData.kes = k;
  }
}
const UST_KAL = [1.25, 1.2, 1.1, .95, .85, .5, .45, 1.3], UST_BT = [.47, .455, .425], UST_DV = [.43, .41, .375], UST_KR = [.55, .54, .51];
// Refüj: dar olanı beton korkuluk, genişi bordürlü yeşil şerit; arazinin üstüne oturur
function refujCiz(A, q) {
  const w = q.en, dar = w < 1.4, h = dar ? .5 : .24, X = [], Z = [], Y = [], SX = [], SZ = []; for (let i = 0; i + 1 < q.n; i++) { const dx = q.X[i + 1] - q.X[i], dz = q.Z[i + 1] - q.Z[i], m = Math.max(1, Math.ceil(hip(dx, dz) / 13)); for (let j = i ? 1 : 0; j <= m; j++) { X.push(q.X[i] + dx * j / m); Z.push(q.Z[i] + dz * j / m); } }
  const n = X.length, us = dar ? .12 : w / 2 - .16, r = dar ? [.50, .49, .46] : [.066, .078, .030], kr = [.44, .43, .40]; for (let i = 0; i < n; i++) { const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1), dx = X[b] - X[a], dz = Z[b] - Z[a], l = hip(dx, dz) || 1; SX.push(dz / l); SZ.push(-dx / l); Y.push(ustZ(X[i], Z[i])); }
  const N = (i, s, y) => [X[i] + SX[i] * s, Y[i] + y, Z[i] + SZ[i] * s], e = dar ? w / 2 : w / 2; for (let i = 0; i + 1 < n; i++) { const j = i + 1; if (Y[i] < .5) continue; A.dort(N(i, -us, h), N(j, -us, h), N(j, us, h), N(i, us, h), r, dar ? MZ.TAS : MZ.BOYA, [0, 0], [0, 9], [1, 9], [1, 0]); A.dort(N(j, e, -.25), N(i, e, -.25), N(i, us, h), N(j, us, h), kr, MZ.BOYA, [0, 0], [9, 0], [9, 1], [0, 1]); A.dort(N(i, -e, -.25), N(j, -e, -.25), N(j, -us, h), N(i, -us, h), kr, MZ.BOYA, [0, 0], [9, 0], [9, 1], [0, 1]); }
}
// Tünel ağzı. Yamaçta: alın duvarı, karanlık ağız ve iki kanat; düz yerde: iki yanı parapetli, kararan dalış rampası
function agizCiz(A, q) {
  const x = q.X[0], z = q.Z[0], l = hip(q.X[1] - x, q.Z[1] - z) || 1, ux = (q.X[1] - x) / l, uz = (q.Z[1] - z) / l, ray = q.s === 7, h = YOL.KAL[q.s] / 2 + (ray ? .4 : .7), y0 = ustZ(x, z), K = (f, s, y) => [x + ux * f - uz * s, y0 + y, z + uz * f + ux * s], N = [0, 0, 0];
  const yuz = (a, b, c, d, f, s, y, r, m = MZ.TAS, w = 1, k = 1) => { const nx = ux * f - uz * s, nz = uz * f + ux * s, e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], g = [d[0] - a[0], d[1] - a[1], d[2] - a[2]]; N[0] = e[1] * g[2] - e[2] * g[1]; N[1] = e[2] * g[0] - e[0] * g[2]; N[2] = e[0] * g[1] - e[1] * g[0]; N[0] * nx + N[1] * y + N[2] * nz < 0 ? A.dort(d, c, b, a, r, m, [0, k], [w, k], [w, 0], [0, 0]) : A.dort(a, b, c, d, r, m, [0, 0], [w, 0], [w, k], [0, k]); };
  const kutu = (f0, f1, s0, s1, a, b, r) => { yuz(K(f0, s0, a), K(f0, s1, a), K(f0, s1, b), K(f0, s0, b), -1, 0, 0, r, MZ.TAS, s1 - s0, b - a); yuz(K(f1, s0, a), K(f1, s1, a), K(f1, s1, b), K(f1, s0, b), 1, 0, 0, r, MZ.TAS, s1 - s0, b - a); yuz(K(f0, s0, a), K(f1, s0, a), K(f1, s0, b), K(f0, s0, b), 0, -1, 0, r, MZ.TAS, f1 - f0, b - a); yuz(K(f0, s1, a), K(f1, s1, a), K(f1, s1, b), K(f0, s1, b), 0, 1, 0, r, MZ.TAS, f1 - f0, b - a); yuz(K(f0, s0, b), K(f1, s0, b), K(f1, s1, b), K(f0, s1, b), 0, 0, 1, r, MZ.TAS, f1 - f0, s1 - s0); };
  const kara = [.006, .007, .008];
  if (q.F[0] & 1) { const g = ray ? 3.6 : 4.3, e = 1.1; let d = 0; for (; d < 16 && ustZ(x + ux * (d + 3), z + uz * (d + 3)) - y0 < g * .55; d++); /* alın, yamacın yükseldiği yere kurulur */ const b = Math.max(3, Math.min(9, ustZ(x + ux * (d + 7), z + uz * (d + 7)) - y0 - g + 2.4));
    for (let i = 0; i < d; i += 4) { const a = i, c = Math.min(d + 1.5, i + 4), ya = ustZ(x + ux * a, z + uz * a) - y0 + .16, yb = ustZ(x + ux * c, z + uz * c) - y0 + .16, w = h - (ray ? .4 : .7); A.dort(K(a, w, ya), K(c, w, yb), K(c, -w, yb), K(a, -w, ya), ray ? [.23, .215, .195] : [.06, .062, .066], ray ? MZ.BALAST : MZ.ASFALT, [0, a], [0, c], [2 * w, c], [2 * w, a], 2 * w); }
    kutu(d, d + 5, h, h + e + .9, -1, g + 1.1, UST_BT); kutu(d, d + 5, -h - e - .9, -h, -1, g + 1.1, UST_BT); kutu(d - .15, d + 5, -h - e - 1.1, h + e + 1.1, g, g + 1.35, UST_KR); yuz(K(d + 1.4, -h, 0), K(d + 1.4, h, 0), K(d + 1.4, h, g), K(d + 1.4, -h, g), -1, 0, 0, kara, MZ.BOYA); yuz(K(d + 1.4, -h, g), K(d + 1.4, -h + 1, g), K(d + 1.4, -h, g - 1), K(d + 1.4, -h, g - 1), -1, 0, 0, UST_BT); yuz(K(d + 1.4, h, g), K(d + 1.4, h - 1, g), K(d + 1.4, h, g - 1), K(d + 1.4, h, g - 1), -1, 0, 0, UST_BT); yuz(K(d - 1, -h, .16), K(d - 1, h, .16), K(d + 1.4, h, .16), K(d + 1.4, -h, .16), 0, 0, 1, [.025, .026, .028], MZ.BOYA);
    for (const s of [-1, 1]) { const a0 = s * (h + .35), a1 = s * (h + 2.6), yk = Math.max(1.2, b * .3); yuz(K(d, a0, -1), K(d - 7, a1, -1), K(d - 7, a1, yk), K(d, a0, g + .9), 0, -s, 0, UST_DV); yuz(K(d, a0 + s * .5, -1), K(d - 7, a1 + s * .5, -1), K(d - 7, a1 + s * .5, yk), K(d, a0 + s * .5, g + .9), 0, s, 0, UST_DV); yuz(K(d, a0, g + .9), K(d - 7, a1, yk), K(d - 7, a1 + s * .5, yk), K(d, a0 + s * .5, g + .9), 0, 0, 1, UST_KR); }
  } else { const L = ray ? 9 : 12, n = 5; for (let i = 0; i < n; i++) { const a = L * i / n, b = L * (i + 1) / n, t = 1 - (i + .6) / n, r = [.06 * t * t + .004, .062 * t * t + .004, .066 * t * t + .005], ya = ustZ(x + ux * a, z + uz * a) - y0 + .17, yb = ustZ(x + ux * b, z + uz * b) - y0 + .17; yuz(K(a, -h, ya), K(a, h, ya), K(b, h, yb), K(b, -h, yb), 0, 0, 1, r, MZ.BOYA); }
    const y1 = ustZ(x + ux * L, z + uz * L) - y0; for (const s of [-1, 1]) kutu(0, L + .5, s > 0 ? h : -h - .45, s > 0 ? h + .45 : -h, Math.min(0, y1) - .6, Math.max(0, y1) + .95, UST_KR); kutu(L, L + 1.6, -h - .45, h + .45, y1 - .6, y1 + 1.7, UST_BT); yuz(K(L - .03, -h, y1), K(L - .03, h, y1), K(L - .03, h, y1 + 1.05), K(L - .03, -h, y1 + 1.05), -1, 0, 0, kara, MZ.BOYA); }
}
const refujBoya = (L, x0, z0) => (L || []).filter(q => q.k === 8).map(q => { const P = new Int16Array(q.n * 2); for (let i = 0; i < q.n; i++) { P[i * 2] = Math.round(q.X[i] - x0); P[i * 2 + 1] = Math.round(q.Z[i] - z0); } return P; });
// Üst geçidin ucundaki merdiven: uzunsa sahanlıkta dönerek iner
function merdivenCiz(A, x, y, z, ux, uz, w) {
  const h = w / 2, sx = -uz, sz = ux, EG = .62, kol = Math.min(3, Math.max(1, Math.ceil((y - ustZ(x + ux * 6, z + uz * 6)) / EG / 9.5))), TA = [.40, .39, .37], TB = [.29, .28, .265], DK = [.34, .335, .32], RK = [.30, .33, .35]; let f = 0, yon = 1, o = 0, yy = y;
  const K = (a, s, b) => [x + ux * a + sx * (o + s), b, z + uz * a + sz * (o + s)];
  for (let k = 0; k < kol; k++) {
    const g0 = ustZ(x + ux * f, z + uz * f), pay = (yy - g0) / (kol - k); let L = Math.max(1, pay / EG); if (k === kol - 1) for (let j = 0; j < 3; j++) L = Math.max(.8, (yy - ustZ(x + ux * (f + yon * L), z + uz * (f + yon * L))) / EG); const n = Math.max(2, Math.round(L / .8)), y1 = yy - L * EG, a0 = f, a1 = f + yon * L, S = yon > 0 ? 1 : -1;
    for (let j = 0; j < n; j++) { const a = lerp(a0, a1, j / n), b = lerp(a0, a1, (j + 1) / n), c = lerp(yy, y1, j / n), d = lerp(yy, y1, (j + 1) / n); A.dort(K(a, -h * S, c), K(a, h * S, c), K(b, h * S, d), K(b, -h * S, d), j & 1 ? TA : TB, MZ.TAS, [0, 0], [1, 0], [1, 1], [0, 1]); }
    A.dort(K(a1, -h * S, y1 - .5), K(a1, h * S, y1 - .5), K(a0, h * S, yy - .5), K(a0, -h * S, yy - .5), DK, MZ.TAS, [0, 0], [1, 0], [1, 1], [0, 1]);
    for (const s of [-1, 1]) { const e = s * h, q = [K(a0, e, yy - .5), K(a1, e, y1 - .5), K(a1, e, y1), K(a0, e, yy)], r = [K(a0, e, yy), K(a1, e, y1), K(a1, e, y1 + 1.02), K(a0, e, yy + 1.02)]; if (s * S > 0) { A.dort(q[1], q[0], q[3], q[2], DK, MZ.TAS, [0, 0], [1, 0], [1, 1], [0, 1]); A.dort(r[1], r[0], r[3], r[2], RK, MZ.PARMAK, [L, 0], [0, 0], [0, 1.02], [L, 1.02]); } else { A.dort(...q, DK, MZ.TAS, [0, 0], [1, 0], [1, 1], [0, 1]); A.dort(...r, RK, MZ.PARMAK, [0, 0], [L, 0], [L, 1.02], [0, 1.02]); } }
    f = a1; yy = y1; if (k === kol - 1) break; const t = o ? -(w + .3) : w + .3, b0 = Math.min(0, t) - h, b1 = Math.max(0, t) + h, c0 = Math.min(a1, a1 + yon * 1.6), c1 = Math.max(a1, a1 + yon * 1.6), yz = ustZ(x + ux * a1, z + uz * a1);
    A.dort(K(c0, b0, yy), K(c0, b1, yy), K(c1, b1, yy), K(c1, b0, yy), TA, MZ.TAS, [0, 0], [1, 0], [1, 1], [0, 1]); A.dort(K(c1, b0, yy - .5), K(c1, b1, yy - .5), K(c0, b1, yy - .5), K(c0, b0, yy - .5), DK, MZ.TAS, [0, 0], [1, 0], [1, 1], [0, 1]); A.dort(K(c1, b1, yy - .5), K(c1, b0, yy - .5), K(c1, b0, yy + 1.02), K(c1, b1, yy + 1.02), DK, MZ.TAS, [0, 0], [1, 0], [1, 1], [0, 1]); A.dort(K(c0, b0, yy - .5), K(c0, b1, yy - .5), K(c0, b1, yy), K(c0, b0, yy), DK, MZ.TAS, [0, 0], [1, 0], [1, 1], [0, 1]);
    const m = (c0 + c1) / 2, d = (b0 + b1) / 2; for (const [p, q] of [[[m - .35, d - .35], [m - .35, d + .35]], [[m - .35, d + .35], [m + .35, d + .35]], [[m + .35, d + .35], [m + .35, d - .35]], [[m + .35, d - .35], [m - .35, d - .35]]]) A.dort(K(p[0], p[1], yz - 1), K(q[0], q[1], yz - 1), K(q[0], q[1], yy - .5), K(p[0], p[1], yy - .5), DK, MZ.TAS, [0, 0], [1, 0], [1, 1], [0, 1]);
    f = a1; o += t; yon = -yon;
  }
}
// Bir çizginin tabliyesi, yan yüzleri, korkulukları ve ayakları
function ustCiz(A, q, carp) {
  if (q.k > 7) return q.k === 8 ? refujCiz(A, q) : agizCiz(A, q);
  const { k, n, X, Z, Y, F } = q, w = YOL.KAL[k], h = w / 2, kal = UST_KAL[k], yol = k < 5, ray = k === 7, SX = new Float32Array(n), SZ = new Float32Array(n), U = new Float32Array(n), Yy = q.Yy = new Float32Array(n), ZA = new Float32Array(n), ZB = new Float32Array(n);
  for (let i = 0; i < n; i++) { // köşede iki parçanın açıortayı
    const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1); let ux = 0, uz = 0, c = 1; const p = i ? hip(X[i] - X[a], Z[i] - Z[a]) || 1 : 0, r = i < n - 1 ? hip(X[b] - X[i], Z[b] - Z[i]) || 1 : 0; if (p) { ux += (X[i] - X[a]) / p; uz += (Z[i] - Z[a]) / p; } if (r) { ux += (X[b] - X[i]) / r; uz += (Z[b] - Z[i]) / r; } const l = hip(ux, uz) || 1; if (p && r) c = 1 / Math.max(.72, l / 2); SX[i] = uz / l * c; SZ[i] = -ux / l * c; U[i] = i ? U[i - 1] + p : 0;
    const g = Math.max(ustZ(X[i], Z[i]), 0); Yy[i] = Math.max(Y[i], g + .14); ZA[i] = Math.max(ustZ(X[i] + SX[i] * h, Z[i] + SZ[i] * h), -5); ZB[i] = Math.max(ustZ(X[i] - SX[i] * h, Z[i] - SZ[i] * h), -5); if (F[i] & 16) Yy[i] = Math.max(g, (ZA[i] + ZB[i]) / 2) + .22; }
  const N = (i, s, y) => [X[i] + SX[i] * s, Yy[i] + y, Z[i] + SZ[i] * s], kb = yol ? .82 : ray ? .7 : 1.02, ren = yol ? [.06, .062, .066] : ray ? F[0] & 16 ? [.135, .125, .112] : [.20, .19, .172] : [.36, .35, .33], mz = yol ? MZ.ASFALT : ray ? MZ.BALAST : MZ.TAS, kr = Math.max(w > 5 ? .32 : .22, 0);
  for (let i = 0; i + 1 < n; i++) {
    const j = i + 1, f = F[i], u0 = U[i], u1 = U[j]; A.dort(N(i, -h, 0), N(j, -h, 0), N(j, h, 0), N(i, h, 0), ren, mz, [0, u0], [0, u1], [w, u1], [w, u0], mz === MZ.TAS ? 0 : q.gomulu ? -w : w); if (f & 16) { for (const s of [-1, 1]) { const e = s * h, d = s * (h + .5), a = [N(i, e, 0), N(j, e, 0), N(j, d, -.9), N(i, d, -.9)]; if (s > 0) A.dort(...a, ren, MZ.TAS, [0, 0], [1, 0], [1, 1], [0, 1]); else A.dort(a[3], a[2], a[1], a[0], ren, MZ.TAS, [0, 0], [1, 0], [1, 1], [0, 1]); } continue; }
    const kp = f & 8, bos = Math.min(Yy[i] - kal - Math.max(ZA[i], ZB[i]), Yy[j] - kal - Math.max(ZA[j], ZB[j]));
    for (const s of [1, -1]) {
      const e = s * h, zi = s > 0 ? ZA[i] : ZB[i], zj = s > 0 ? ZA[j] : ZB[j], duvar = !kp || bos < 1.6, ai = duvar ? Math.min(zi - .5 - Yy[i], -kal * .5) : -kal, aj = duvar ? Math.min(zj - .5 - Yy[j], -kal * .5) : -kal, kork = f & (s > 0 ? 1 : 2), ust = kork && k !== 5 && k !== 6 ? kb : 0, rr = duvar ? UST_DV : UST_BT;
      const yuz = (a, b, c, d, r, m, y0, y1) => s > 0 ? A.dort(a, b, c, d, r, m, [u0, y0], [u1, y0], [u1, y1], [u0, y1]) : A.dort(b, a, d, c, r, m, [u1, y0], [u0, y0], [u0, y1], [u1, y1]);
      yuz(N(j, e, aj), N(i, e, ai), N(i, e, ust), N(j, e, ust), rr, MZ.TAS, 0, 1); // dış yüz: altta kirişin kenarı ya da istinat duvarı, üstte korkuluğun dışı
      if (ust) { const t = e - s * kr; yuz(N(i, t, 0), N(j, t, 0), N(j, t, ust), N(i, t, ust), UST_KR, MZ.TAS, 0, 1); yuz(N(i, t, ust), N(j, t, ust), N(j, e, ust), N(i, e, ust), UST_KR, MZ.TAS, 0, 1); }
      else if (kork) yuz(N(j, e - s * .05, 0), N(i, e - s * .05, 0), N(i, e - s * .05, kb), N(j, e - s * .05, kb), [.30, .33, .35], MZ.PARMAK, 0, kb);
    }
    if (kp && bos > .4) A.dort(N(i, h, -kal), N(j, h, -kal), N(j, -h, -kal), N(i, -h, -kal), [.33, .32, .30], MZ.TAS, [0, u0], [0, u1], [w, u1], [w, u0]);
  }
  // iki uçta tabliyenin alnı
  for (const [i, s] of [[0, 1], [n - 1, -1]]) { const g = Math.min(ZA[i], ZB[i]) - Yy[i]; if (F[i] & 16 || g > -.3) continue; const y0 = Math.max(-kal, g - .3); A.dort(N(i, s * h, y0), N(i, -s * h, y0), N(i, -s * h, 0), N(i, s * h, 0), UST_BT, MZ.TAS, [0, 0], [w, 0], [w, 1], [0, 1]); }
  if (k === 5 || k === 6) for (const [i, j] of [[0, 1], [n - 1, n - 2]]) if (F[i] & 32) { const a = X[i] - X[j], b = Z[i] - Z[j], l = hip(a, b) || 1; merdivenCiz(A, X[i], Yy[i], Z[i], a / l, b / l, Math.max(w, 1.7)); }
  // ayaklar: geniş tabliyede başlıklı iki sütun, darda tek sütun
  for (let i = 1; i < n - 1; i++) if (F[i] & 4) {
    const z0 = Math.max(ustZ(X[i], Z[i]), -7) - 1.2, y1 = Yy[i] - kal, bs = w > 4 ? 1. : .45; if (y1 - z0 < 2) continue; const cx = X[i], cz = Z[i], sx = SX[i], sz = SZ[i], l = hip(sx, sz), ax = sx / l, az = sz / l;
    if (w > 4) { const e = h * .86, t = .95, K = (a, b, y) => [cx + ax * a + az * b, y, cz + az * a - ax * b], y0 = y1 - bs, a2 = h * .5; for (const [a, b, c, d] of [[-1, 1, 1, 1], [1, -1, -1, -1]]) A.dort(K(a * a2, b * t, y0), K(c * a2, d * t, y0), K(c * e, d * t, y1), K(a * e, b * t, y1), UST_BT, MZ.TAS, [0, 0], [w, 0], [w, bs], [0, bs]); for (const s of [-1, 1]) { const a = K(s * a2, t, y0), b = K(s * a2, -t, y0), c = K(s * e, -t, y1), d = K(s * e, t, y1); s > 0 ? A.dort(a, b, c, d, UST_BT, MZ.TAS, [0, 0], [2, 0], [2, 1], [0, 1]) : A.dort(b, a, d, c, UST_BT, MZ.TAS, [0, 0], [2, 0], [2, 1], [0, 1]); } A.dort(K(-a2, -t, y0), K(a2, -t, y0), K(a2, t, y0), K(-a2, t, y0), UST_BT, MZ.TAS, [0, 0], [w, 0], [w, 1], [0, 1]); }
    const r = w > 8 ? .78 : w > 4 ? .72 : .42, ys = y1 - (w > 4 ? bs : 0), S = w > 8 ? [-h * .42, h * .42] : [0], m = 7; for (const s of S) { const ox = cx + ax * s, oz = cz + az * s; for (let g = 0; g < m; g++) { const a = g / m * TAU, b = (g + 1) / m * TAU, c0 = Math.cos(a) * r, s0 = Math.sin(a) * r, c1 = Math.cos(b) * r, s1 = Math.sin(b) * r; A.dort([ox + c1, z0, oz + s1], [ox + c0, z0, oz + s0], [ox + c0, ys, oz + s0], [ox + c1, ys, oz + s1], UST_BT, MZ.TAS, [g, 0], [g + 1, 0], [g + 1, ys - z0], [g, ys - z0]); } }
    if (carp && kiyi(cx, cz) < 2) carp.push([cx, cz, h * .5 + 1, -99, y1]);
  }
}
const ustMesh = (A, su) => { if (!A.t) return null; const m = katman(new THREE.Mesh(A.geo(), yapiMalzemesi()), 0, 1, ...su ? [2] : []); /* kıyıda duran parça suya yansır */ m.matrixAutoUpdate = false; m.renderOrder = 1; return m; };
// Karonun üst yapısı: karo açılınca kurulur, silinince gider
async function ustKaro(T) {
  const A = new UstAg(), c = T.carpU ??= []; for (const q of T.ust || []) { ustCiz(A, q, c); await soluk(5); } if (T.kiyi) { kiyiCiz(A, T.kiyi, c); await soluk(5); T.yat = yatKur(T.kiyi.T); await soluk(5); } if (T.ypt) { yapiCiz(A, T.ypt, c); await soluk(5); } T.ustM = ustMesh(A, T.kiyi); if (T.ustM) { T.ustM.visible = false; SAHNE.add(T.ustM); } if (T.carpU?.length) CARP.push(...T.carpU);
}
function ustSil(T) { if (T.ustM) { SAHNE.remove(T.ustM); T.ustM.geometry.dispose(); T.ustM = null; } if (T.carpU?.length) { const s = new Set(T.carpU); let k = 0; for (const q of CARP) if (!s.has(q)) CARP[k++] = q; CARP.length = k; } if (T.yat) yatSil(T.yat); T.carpU = T.ust = T.kiyi = T.yat = T.ypt = null; }
// Ayrıntılı merkez: istanbul.bin'in son bölümleri, 2400 birimlik gözlere dizilir
async function ustKur() {
  const L = UST.L, H = new Map(), goz = (x, z) => { const k = Math.floor((x - G.x0) / UST.B) * 100 + Math.floor((z - G.z0) / UST.B); let l = H.get(k); if (!l) H.set(k, l = [[], [], [], []]); return l; };
  for (const q of L) goz(q.X[q.n >> 1], q.Z[q.n >> 1])[0].push(q); for (const g of KIYI.G?.G || []) goz(g.L[0].X[0], g.L[0].Z[0])[1].push(g); for (const t of KIYI.G?.B || []) goz(t[0], t[1])[2].push(t); for (const q of YPT.G || []) goz(q.X[0], q.Z[0])[3].push(q);
  for (const [l, kiy, lim, yap] of H.values()) { const A = new UstAg(); for (let i = 0; i < l.length; i++) { ustCiz(A, l[i], CARP); if (!(i % 40)) await soluk(5); } for (const g of kiy) { kiyiGrup(A, g, CARP); await soluk(5); } for (const t of lim) { limanCiz(A, t, CARP); await soluk(5); } if (yap.length) { yapiCiz(A, yap, CARP); await soluk(5); } const m = ustMesh(A, kiy.length + lim.length); if (m) { SAHNE.add(m); UST.hucre.push(m); } await soluk(); }
  { const Y = new Map(); for (const t of KIYI.G?.T || []) { const k = Math.floor((t[0] - G.x0) / 1200) * 100 + Math.floor((t[1] - G.z0) / 1200); let l = Y.get(k); if (!l) Y.set(k, l = []); l.push(t); } for (const l of Y.values()) KIYI.yat.push(...yatKur(l)); }
  UST.iz = ustIzgara(L);
}
// Merkezde araçlar tabliyenin ve rampanın üstünden gider: 40 birimlik gözlerde hangi parça nerede
function ustIzgara(L) {
  const M = new Map(); L.forEach(q => { if (q.F[0] & 16) return; for (let i = 0; i + 1 < q.n; i++) { const a = Math.floor((Math.min(q.X[i], q.X[i + 1]) - 2) / 40), b = Math.floor((Math.max(q.X[i], q.X[i + 1]) + 2) / 40), c = Math.floor((Math.min(q.Z[i], q.Z[i + 1]) - 2) / 40), d = Math.floor((Math.max(q.Z[i], q.Z[i + 1]) + 2) / 40); for (let x = a; x <= b; x++) for (let z = c; z <= d; z++) { const k = x * 4096 + z, l = M.get(k); l ? l.push(q, i) : M.set(k, [q, i]); } } }); return M;
}
// (x, z) noktasındaki üst yol yüzeyi: ux, uz yönünde giden parça aranır; kopru yanlışsa yalnızca rampalara bakılır. Yoksa null
function ustY(x, z, ux, uz, kopru, M = UST.iz) {
  const l = M?.get(Math.floor(x / 40) * 4096 + Math.floor(z / 40)); if (!l) return null; let en = 2.4, y = null; for (let e = 0; e < l.length; e += 2) { const q = l[e], i = l[e + 1]; if (!kopru && q.F[i] & 8) continue; const ax = q.X[i], az = q.Z[i], dx = q.X[i + 1] - ax, dz = q.Z[i + 1] - az, L = dx * dx + dz * dz || 1; if (Math.abs(dx * ux + dz * uz) < .8 * Math.sqrt(L)) continue; const t = sat(((x - ax) * dx + (z - az) * dz) / L), d = hip(ax + dx * t - x, az + dz * t - z) + (q.F[i] & 8 && kopru ? 0 : kopru ? .4 : 0); if (d < en) { en = d; y = lerp(q.Yy[i], q.Yy[i + 1], t); } } return y;
}
// Çok uzakta çizilmez: haritada binalarla birlikte kalkar. Uzaktaki tabliyenin gölgesi de çizilmez
function ustLod(x, z) {
  const uz = [2200, 2600, 4400, 7000][kaliteNo], go = [200, 400, 2000, 3500][kaliteNo], inc = [1 / 900, 1 / 1200, 1 / 1900, 1 / 2600][kaliteNo], bat = IL.bat > 0, f = m => { const s = m.geometry.boundingSphere, d = hip(s.center.x - x, s.center.z - z) - s.radius; m.visible = !bat && d < uz; const k = m.geometry.userData.kes, h = hip(Math.max(0, d), BAKAN.y || 0) * inc; if (k) m.geometry.setDrawRange(0, k[h > 1.6 ? 0 : h > .8 ? 1 : h > .35 ? 2 : 3]); if (d < go) m.layers.enable(1); else m.layers.disable(1); };
  for (const m of UST.hucre) f(m); for (const T of IL.K.values()) if (T.ustM && T.hazir) f(T.ustM);
}
// Ana yolların şerit ve kenar çizgileri: yalnızca kameranın çevresinde, zemine oturan ince bir kaplama. Kamera ilerledikçe parça parça yenilenir, tek çizimdir
const SERIT = { m: null, x: 1e9, z: 1e9, R: [0, 420, 620, 800][kaliteNo], is: null, bek: null, mL: null, mal: null };
const SERIT_NO = () => { let n = 0; for (const T of IL.K.values()) if (T.hazir) n += T.no + 1; return n; }; // inen karolar değişince çizgiler yeniden kurulur
const seritHat = (L, x0, z0, yer) => { const S = []; for (let k = 0; k < 3; k++) for (const p of L[k]) for (const P of yer(p)) { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (let i = 0; i < P.length; i += 2) { a = Math.min(a, P[i]); b = Math.max(b, P[i]); c = Math.min(c, P[i + 1]); d = Math.max(d, P[i + 1]); } S.push({ P, k, x0, z0, a: a + x0, b: b + x0, c: c + z0, d: d + z0 }); } return S; };
function seritCiz(A, h, x, z, R) {
  const { P, k, x0, z0 } = h, n = P.length / 2, w = YOL.KAL[k], e = w / 2, yk = .17 - k * .02 + hash2(P[0], P[1]) * .015; let u = 0, sx = 0, sz = 0, o = null;
  for (let i = 0; i < n; i++) { const X = P[i * 2] + x0, Z = P[i * 2 + 1] + z0; let ux = 0, uz = 0, c = 1, p = 0, r = 0, dx = 0, dz = 0; if (i) { dx = X - P[i * 2 - 2] - x0; dz = Z - P[i * 2 - 1] - z0; p = hip(dx, dz) || 1; ux += dx / p; uz += dz / p; } if (i < n - 1) { const a = P[i * 2 + 2] + x0 - X, b = P[i * 2 + 3] + z0 - Z; r = hip(a, b) || 1; ux += a / r; uz += b / r; } const l = hip(ux, uz) || 1; if (p && r) c = 1 / Math.max(.72, l / 2); const nx = uz / l * c, nz = -ux / l * c;
    if (i) { const m = Math.max(1, Math.ceil(p / 11)); for (let j = o ? 1 : 0; j <= m; j++) { const t = j / m, cx = X - dx * (1 - t), cz = Z - dz * (1 - t); if (hip(cx - x, cz - z) > R || kiyi(cx, cz) < 1) { o = null; continue; } const a = lerp(sx, nx, t) * e, b = lerp(sz, nz, t) * e, v = [cx - a, 0, cz - b, cx + a, 0, cz + b, u + p * t]; v[1] = ustZ(v[0], v[2]) + yk; v[4] = ustZ(v[3], v[5]) + yk; if (o) A.dort([o[0], o[1], o[2]], [v[0], v[1], v[2]], [v[3], v[4], v[5]], [o[3], o[4], o[5]], [.06, .062, .066], MZ.ASFALT, [0, o[6]], [0, v[6]], [w, v[6]], [w, o[6]], w); o = v; } u += p; } sx = nx; sz = nz; }
}
function seritGuncelle(k) {
  const S = SERIT, R = S.R; if (!R || !YOL.L) return; const yer = k.y - Math.max(0, ustZ(k.x, k.z)), ac = yer < R * .9 && !O.eski; if (S.m) S.m.visible = ac; if (!ac) return;
  if (!S.is && (hip(k.x - S.x, k.z - S.z) > R * .22 || S.no !== SERIT_NO())) { S.x = k.x; S.z = k.z; S.no = SERIT_NO(); S.mL ??= seritHat(YOL.L, G.x0, G.z0, YOL.yerde); const L = [], al = l => { for (const h of l) if (h.a < k.x + R && h.b > k.x - R && h.c < k.z + R && h.d > k.z - R) L.push(h); }; al(S.mL); for (const T of IL.K.values()) if (T.hazir && T.L && Math.abs(T.kx + IL.KB / 2 - k.x) < IL.KB / 2 + R && Math.abs(T.kz + IL.KB / 2 - k.z) < IL.KB / 2 + R) al(T.serit ??= seritHat(T.L, T.kx, T.kz, P => [P])); S.is = { L, i: 0, A: new UstAg(), x: k.x, z: k.z }; }
  const q = S.is; if (!q) return; const t0 = performance.now(); while (q.i < q.L.length && performance.now() - t0 < (ISN.faz === 2 ? 2.5 : clamp(DILIM.kal, .8, 2.5))) seritCiz(q.A, q.L[q.i++], q.x, q.z, R); if (DILIM.acik) DILIM.kal -= performance.now() - t0; if (q.i < q.L.length) return; S.is = null;
  if (S.m) { SAHNE.remove(S.m); S.m.geometry.dispose(); S.m = null; } if (!q.A.t) return; if (!S.mal) { const a = yapiMalzemesi(); S.mal = Object.assign(Object.create(Object.getPrototypeOf(a)), a, { uuid: a.uuid + 's' }); Object.defineProperty(S.mal, 'id', { value: 1e6 + a.id }); /* çizim sıralaması numarayla yapılır */ /* aynı birimler, aynı program; yalnızca derinlik payı ayrı */ S.mal.polygonOffset = true; S.mal.polygonOffsetFactor = -1.5; S.mal.polygonOffsetUnits = -6; } S.m = katman(new THREE.Mesh(q.A.geo(), S.mal), 0); S.m.matrixAutoUpdate = false; S.m.renderOrder = 1; SAHNE.add(S.m);
}
// Yolun, tabliyenin ve rayın içine düşen ağaç dikilmez
async function agacAyikla(A) {
  const D = A.D || VERI.agac, K = A.T || YOL, U = K.ust || UST.L, a = new Float32Array(12), sil = []; const bak = (ax, az, bx, bz, r, kal) => { const l = hip(bx - ax, bz - az), n = Math.max(1, Math.ceil(l / 7)), g = Math.ceil((r + 4) / 8), ux = bx - ax, uz = bz - az, l2 = l * l || 1; for (let s = 0; s <= n; s++) { const ci = Math.floor((ax + ux * s / n - A.x0) / 8), cj = Math.floor((az + uz * s / n - A.z0) / 8); for (let j = Math.max(0, cj - g); j <= Math.min(A.h - 1, cj + g); j++) for (let i = Math.max(0, ci - g); i <= Math.min(A.w - 1, ci + g); i++) { const k = j * A.w + i; if (!D[k] || kal?.has(k) || !agacAt(i, j, a, A)) continue; const t = sat(((a[0] - ax) * ux + (a[1] - az) * uz) / l2); if (hip(ax + ux * t - a[0], az + uz * t - a[1]) < r + a[3] * .45) sil.push(k); } } };
  let sy = 0; for (let k = 0; k < 3; k++) for (const P of K.L[k]) { for (let i = 2; i < P.length; i += 2) bak(P[i - 2] + A.x0, P[i - 1] + A.z0, P[i] + A.x0, P[i + 1] + A.z0, YOL.KAL[k] / 2 + 1, A.yer); if (!(++sy & 31)) await soluk(); } /* kaldırım ağacı yola bilerek yakındır */ for (const q of U || []) { for (let i = 0; i + 1 < q.n; i++) bak(q.X[i], q.Z[i], q.X[i + 1], q.Z[i + 1], q.k > 7 ? 2 : YOL.KAL[q.k] / 2 + .8); if (!(++sy & 31)) await soluk(); }
  // derenin ve göletin içi, trafo merkezinin sahası
  for (const P of [...K.su || [], ...((A.T ? A.T.ypt : YPT.G) || []).filter(q => q.t === 7).map(q => Array.from({ length: q.n * 2 }, (_, i) => i & 1 ? q.Z[i >> 1] - A.z0 : q.X[i >> 1] - A.x0))]) { let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9; const n = P.length; for (let i = 0; i < n; i += 2) { a0 = Math.min(a0, P[i]); a1 = Math.max(a1, P[i]); b0 = Math.min(b0, P[i + 1]); b1 = Math.max(b1, P[i + 1]); } for (let j = Math.max(0, Math.floor(b0 / 8) - 1); j <= Math.min(A.h - 1, Math.floor(b1 / 8) + 1); j++) { if (!(++sy & 15)) await soluk(); for (let i = Math.max(0, Math.floor(a0 / 8) - 1); i <= Math.min(A.w - 1, Math.floor(a1 / 8) + 1); i++) { const k = j * A.w + i; if (!D[k] || !agacAt(i, j, a, A)) continue; const x = a[0] - A.x0, z = a[1] - A.z0; let ic = false; for (let e = 0, f = n - 2; e < n; f = e, e += 2) if (P[e + 1] > z !== P[f + 1] > z && x < (P[f] - P[e]) * (z - P[e + 1]) / (P[f + 1] - P[e + 1]) + P[e]) ic = !ic; if (ic) sil.push(k); } } }
  for (const k of sil) D[k] = 0;
}
