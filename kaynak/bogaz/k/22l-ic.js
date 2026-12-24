// ─────────────────────────────────────────────────────────────
//  SÜLEYMANİYE'NİN İÇİ: kapıdan girilir, yavaş ve sessiz gezilir. Dışarıdaki şehir bu sırada çizilmez
//  Ölçüler kaynaklardan (TDV, Vikipedi), yerleşim ve süsler temsilîdir; hat yazılarının yeri çiçekli bezemeyle gösterilir
//  Birim metre. Merkez kubbenin altı (0,0,0); z− kıble, x+ mihraba bakanın sağı
//  Güneş pencerelerden gerçekten girer: ışık yönünden çizilen gölge haritasında camlar açık bırakılır, renkli camın rengi ayrı bir dokuya yazılır
// ─────────────────────────────────────────────────────────────
let IC = null; // açıkken: s sahne, ag yapı, tel askılar, rt gölge
const ICM = { TAS: 0, SIVA: 1, MERMER: 2, KUBBE: 4, KOSE: 5, CINI: 6, HALI: 7, SUTUN: 8, AHSAP: 9, METAL: 10, KANDIL: 11, DISARI: 12, KEMER: 13, BORDUR: 14, KORKULUK: 15, MUKARNAS: 16, MUM: 17 };
const ICO = { A: 13.2, S: 15.5, Y: 24.3, Q: 28.7, W: 29.2, HK: 37.7, KU: 40.7 }; // yarım açıklık, kemer arkası, kemer başlangıcı, kıble duvarı, yan duvar, kasnak, kubbe eteği
// Kandil halkaları: x, z, yarıçap, yükseklik, kandil sayısı
const IC_HALKA = [[0, 0, 10.4, 4.5, 56], [0, 0, 7, 4.5, 38], [0, 0, 3.4, 4.5, 18], ...[-1, 1].flatMap(s => [-22, 0, 22].map(z => [s * 21, z, 2.7, 4.3, 14]))];
function icAg() {
  const B = new Yapici(), { A, S, Y, Q, W, HK, KU } = ICO, m = ICM, YOK = [0, 0, 0, 0]; B.k = YOK;
  const tas = [.60, .565, .50], siva = [.74, .69, .59], mer = [.74, .73, .70], ahsap = [.17, .085, .042], demir = [.055, .05, .045];
  const duv = (x0, z0, x1, z1, y0, y1, renk, mz) => B.dort([x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], renk, mz);
  // n pencereli duvar şeridi; hw yarı en, a alt, u üst (şeridin altından), t 1 kemerli, 2 dikdörtgen, 3 renkli cam
  const pen = (x0, z0, x1, z1, y0, y1, renk, mz, n, hw, a, u, t = 1) => { B.k = [Math.hypot(x1 - x0, z1 - z0) / n, hw, a, u]; B.f = t; duv(x0, z0, x1, z1, y0, y1, renk, mz); B.f = 0; B.k = YOK; };
  // eğri yüzey: F(s, t) → [x, y, z, nx, ny, nz, u, v]
  const yuz = (nu, nv, F, renk, mz) => { const G = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) G.push(F(i / nu, j / nv)); for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = G[j * (nu + 1) + i], b = G[j * (nu + 1) + i + 1], c = G[(j + 1) * (nu + 1) + i + 1], d = G[(j + 1) * (nu + 1) + i], k = q => q.slice(3, 6), t = q => q.slice(6), r = typeof renk === 'function' ? renk(i, j) : renk; B.tri(a, b, c, k(a), k(b), k(c), r, mz, t(a), t(b), t(c)); B.tri(a, c, d, k(a), k(c), k(d), r, mz, t(a), t(c), t(d)); } };
  const kure = (cx, cy, cz, r, yk, a0, a1, e0, e1, nu, nv, renk, mz) => yuz(nu, nv, (s, t) => { const a = lerp(a0, a1, s), e = lerp(e0, e1, t), c = Math.cos(e), y = Math.sin(e); return [cx + r * c * Math.cos(a), cy + r * y * yk, cz + r * c * Math.sin(a), c * Math.cos(a) * yk, y, c * Math.sin(a) * yk, r * a, r * (e - e0)]; }, renk, mz);
  const kubbe = (cx, cy, cz, r, yk, a0 = 0, a1 = TAU, e0 = 0, nu = 64) => { B.k = [cx, cz, r, 0]; kure(cx, cy, cz, r, yk, a0, a1, e0, PI / 2, nu, 16, siva, m.KUBBE); B.k = YOK; };
  const boru = (cx, cz, r, y0, y1, a0, a1, nu, renk, mz) => yuz(nu, 1, (s, t) => { const a = lerp(a0, a1, s); return [cx + r * Math.cos(a), lerp(y0, y1, t), cz + r * Math.sin(a), Math.cos(a), 0, Math.sin(a), r * (a - a0), (y1 - y0) * t]; }, renk, mz);
  const kutu = (x0, x1, y0, y1, z0, z1, renk, mz) => B.kutu((x0 + x1) / 2, y0, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, renk, mz);
  // mukarnas: kademe kademe öne çıkan sıralar; r alt ve üst yarıçap
  const muk = (cx, cz, r0, r1, y0, y1, a0, a1, nu, n, renk = mer) => { for (let i = 0; i < n; i++) { const r = lerp(r0, r1, i / Math.max(1, n - 1)), a = lerp(y0, y1, i / n), b = lerp(y0, y1, (i + 1) / n), R2 = lerp(r0, r1, (i + 1) / Math.max(1, n - 1)); boru(cx, cz, r, a, b, a0, a1, nu, renk, m.MUKARNAS); if (i < n - 1) yuz(nu, 1, (s, t) => { const q = lerp(a0, a1, s), R = lerp(r, R2, t); return [cx + R * Math.cos(q), b, cz + R * Math.sin(q), 0, -1, 0, r * q, t]; }, renk, m.MERMER); } yuz(nu, 1, (s, t) => { const q = lerp(a0, a1, s), R = r1 + (t ? .3 : -.02); return [cx + R * Math.cos(q), y1, cz + R * Math.sin(q), 0, 1, 0, R * q, t]; }, renk, m.MERMER); };
  // Kemerli duvar: P(u, y, k) ön (k 0) ve arka (k 1) yüzün noktası; K kemerler {c orta, r yarıçap, s başlangıç, v yükseklik oranı}
  const RK = [[.56, .30, .23], [.76, .71, .61]];
  const kemerDuv = (u0, u1, y0, y1, P, K, renk, mz, o = {}) => {
    const U0 = new Set([u0, u1]); for (const k of K) for (let i = 0; i <= 18; i++) U0.add(+(k.c - k.r * Math.cos(i / 18 * PI)).toFixed(4)); for (let i = 1; i < (o.n || 8); i++) U0.add(lerp(u0, u1, i / (o.n || 8))); const L = [...U0].filter(u => u >= u0 - 1e-4 && u <= u1 + 1e-4).sort((a, b) => a - b), alt = (u, k) => k ? k.s + (k.v || 1) * Math.sqrt(Math.max(0, k.r * k.r - (u - k.c) ** 2)) : y0;
    for (const f of o.tek ? [0] : [0, 1]) for (let i = 0; i + 1 < L.length; i++) { const a = L[i], b = L[i + 1]; if (o.bos && a > o.bos[0] - 1e-3 && b < o.bos[1] + 1e-3) continue; const k = K.find(q => Math.abs((a + b) / 2 - q.c) < q.r), ya = alt(a, k), yb = alt(b, k), p = [P(a, ya, f), P(b, yb, f), P(b, y1, f), P(a, y1, f)], e = [p[1][0] - p[0][0], 0, p[1][2] - p[0][2]], l = Math.hypot(e[0], e[2]) || 1, n = [e[2] / l, 0, -e[0] / l]; B.tri(p[0], p[1], p[2], n, n, n, renk, mz, [a - u0, ya - y0], [b - u0, yb - y0], [b - u0, y1 - y0]); B.tri(p[0], p[2], p[3], n, n, n, renk, mz, [a - u0, ya - y0], [b - u0, y1 - y0], [a - u0, y1 - y0]); }
    for (const k of K) { const n = k.n || Math.max(9, Math.round(k.r * PI / .62) | 1), q = (i, r, f, d = 0) => { const t = i / n * PI, y = k.s + (k.v || 1) * r * Math.sin(t), p = P(k.c - r * Math.cos(t), y, f); if (d) { const w = P(k.c - r * Math.cos(t), y, 1 - f), l = Math.hypot(p[0] - w[0], p[2] - w[2]) || 1; p[0] += (p[0] - w[0]) / l * d; p[2] += (p[2] - w[2]) / l * d; } return p; }; for (let i = 0; i < n; i++) { const c = o.renk || RK[i & 1]; B.dort(q(i, k.r, 0), q(i + 1, k.r, 0), q(i + 1, k.r, 1), q(i, k.r, 1), c, m.KEMER); if (!o.duz) for (const f of o.tek ? [0] : [0, 1]) B.dort(q(i, k.r, f, .05), q(i + 1, k.r, f, .05), q(i + 1, k.r + Math.min(.8, k.r * .2), f, .05), q(i, k.r + Math.min(.8, k.r * .2), f, .05), c, m.KEMER); } if (k.s > y0) for (const e of [-1, 1]) { const a = P(k.c + e * k.r, y0, 0), b = P(k.c + e * k.r, y0, 1), h = k.s - y0; B.dort(a, b, [b[0], b[1] + h, b[2]], [a[0], a[1] + h, a[2]], renk, mz); } }
  };
  const kolon = (x, z, y0, y1, r, renk, mz = m.SUTUN, seg = 24) => { const h = y1 - y0, b = Math.min(.9, h * .09), c = Math.min(1.5, h * .15); B.torna(x, y0, z, [[r * 1.7, 0], [r * 1.7, b * .35], [r * 1.35, b * .5], [r * 1.45, b * .7], [r * 1.12, b]], seg, mer, m.MERMER, { yum: true }); B.torna(x, y0 + b, z, [[r * 1.06, 0], [r * 1.05, (h - b - c) * .4], [r * .94, h - b - c]], seg, renk, mz, { yum: true }); B.torna(x, y1 - c, z, [[r * 1.06, 0], [r * 1.1, c * .08], [r * .98, c * .12]], seg, demir, m.METAL); muk(x, z, r * 1.02, r * 1.62, y1 - c * .88, y1 - c * .16, 0, TAU, seg, 4); kutu(x - r * 1.75, x + r * 1.75, y1 - c * .16, y1, z - r * 1.75, z + r * 1.75, mer, m.MERMER); };
  const kork = (x0, z0, x1, z1, y, h = .95) => { duv(x0, z0, x1, z1, y, y + h, mer, m.KORKULUK); const l = Math.hypot(x1 - x0, z1 - z0), ax = Math.abs(x1 - x0) > Math.abs(z1 - z0); kutu(Math.min(x0, x1) - (ax ? 0 : .07), Math.max(x0, x1) + (ax ? 0 : .07), y + h, y + h + .1, Math.min(z0, z1) - (ax ? .07 : 0), Math.max(z0, z1) + (ax ? .07 : 0), mer, m.MERMER); const n = Math.max(1, Math.round(l / 2.2)); for (let i = 0; i <= n; i++) { const x = lerp(x0, x1, i / n), z = lerp(z0, z1, i / n); kutu(x - .08, x + .08, y, y + h + .2, z - .08, z + .08, mer, m.MERMER); } };
  // Sütunlar üstünde mermer mahfil
  const mahfil = (x0, x1, z0, z1, y, K, nx, nz, r = .15) => { kutu(x0, x1, y - .5, y, z0, z1, mer, m.MERMER); for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) if (!i || i === nx || !j || j === nz) kolon(lerp(x0 + .25, x1 - .25, i / Math.max(1, nx)), lerp(z0 + .25, z1 - .25, j / Math.max(1, nz)), 0, y - .5, r, [.62, .60, .57], m.MERMER, 10); if (K & 1) kork(x0 + .08, z0, x0 + .08, z1, y); if (K & 2) kork(x1 - .08, z0, x1 - .08, z1, y); if (K & 4) kork(x0, z0 + .08, x1, z0 + .08, y); if (K & 8) kork(x0, z1 - .08, x1, z1 - .08, y); };

  // ── zemin ──
  B.dort([-W, 0, Q], [W, 0, Q], [W, 0, -Q], [-W, 0, -Q], [.5, .5, .5], m.HALI); B.dort([-5.6, .015, Q], [5.6, .015, Q], [5.6, .015, Q - 3.2], [-5.6, .015, Q - 3.2], mer, m.MERMER);
  // ── ana kubbe: kasnağında 32 pencere ──
  muk(0, 0, 12.75, 13.05, HK - .9, HK, 0, TAU, 96, 3); B.k = [TAU * A / 32, .6, .45, 2.75]; B.f = 1; boru(0, 0, A, HK, KU, 0, TAU, 96, siva, m.SIVA); B.f = 0; B.k = YOK; kubbe(0, KU, 0, A, .84, 0, TAU, 0, 96);
  // köşe üçgenleri: dört kemerden daireye geçiş
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) yuz(18, 14, (s, t) => { const h = A * Math.sin(t * PI / 2) * .9999, r = Math.sqrt(2 * A * A - h * h), f0 = Math.acos(Math.min(1, A / r)), f = lerp(f0, PI / 2 - f0, s), x = r * Math.cos(f), z = r * Math.sin(f), l = Math.SQRT2 * A; return [sx * x, Y + h, sz * z, sx * x / l, h / l, sz * z / l, r * (f - PI / 4), Math.hypot(h, 0) - 8.3]; }, siva, m.KOSE);
  // ── dört büyük kemer ──
  for (let d = 0; d < 4; d++) { const n = 46, q = (i, k) => { const t = i / n * PI, a = A * Math.cos(t), y = Y + A * Math.sin(t), c = lerp(A, S, k); return d === 0 ? [c, y, a] : d === 1 ? [-c, y, a] : d === 2 ? [a, y, c] : [a, y, -c]; }; for (let i = 0; i < n; i++) B.dort(q(i, 0), q(i + 1, 0), q(i + 1, 1), q(i, 1), i & 1 ? [.70, .65, .55] : [.52, .335, .265], m.KEMER); }
  // ── ayaklar, iç köşelerinde birer mermer kürsü ──
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const x = sx * 15.9, z = sz * 15.9; B.kutu(x, 0, z, 5.4, Y + .2, 5.4, tas, m.TAS); B.kutu(x, 0, z, 5.8, 1.1, 5.8, mer, m.MERMER); B.kutu(x, 9.9, z, 5.9, .55, 5.9, mer, m.MUKARNAS); B.kutu(x, Y - .9, z, 5.8, .9, 5.8, mer, m.MUKARNAS);
    const kx = sx * 12.1, kz = sz * 12.1; kolon(kx, kz, 0, 1.5, .26, mer, m.MERMER, 12); B.kutu(kx, 1.5, kz, 2, .22, 2, mer, m.MERMER); kork(kx - 1, kz - sz * .95, kx + 1, kz - sz * .95, 1.72, .8); kork(kx - sx * .95, kz - 1, kx - sx * .95, kz + 1, 1.72, .8);
  }
  // ── yanlar: ikişer büyük sütun, üç kemer, pencereli duvar ──
  for (const s of [-1, 1]) {
    const F = (x0, x1) => (u, y, k) => [s * (k ? x1 : x0), y, u]; kemerDuv(-A, A, 10.4, 17.2, F(14.1, S), [{ c: 0, r: 5.72, s: 10.4 }, { c: -9.92, r: 2.68, s: 10.4, v: 1.25 }, { c: 9.92, r: 2.68, s: 10.4, v: 1.25 }], tas, m.TAS);
    for (const z of [-6.48, 6.48]) kolon(s * 14.85, z, 0, 10.4, .62, z * s > 0 ? [.40, .285, .26] : [.36, .355, .35]); kutu(Math.min(s * 14, s * S), Math.max(s * 14, s * S), 17.2, 17.5, -A, A, mer, m.MERMER); kork(s * 14.1, -A, s * 14.1, A, 17.5);
    pen(s * S, -A, s * S, A, 17.4, Y, tas, m.TAS, 7, .82, 1.5, 5.3); for (const [y0, y1, w, n, a, u] of [[Y, Y + 5, 9.43, 5, .5, 4.3], [Y + 5, Y + 9.4, 5.66, 3, .4, 3.8], [Y + 9.4, Y + A, 0, 0]]) { if (n) pen(s * S, -w, s * S, w, y0, y1, tas, m.TAS, n, .82, a, u); const g = y => Math.sqrt(Math.max(0, A * A - (y - Y) ** 2)); for (let i = 0; i < 6; i++) { const a = lerp(y0, y1, i / 6), b = lerp(y0, y1, (i + 1) / 6); for (const e of [-1, 1]) B.dort([s * S, a, e * w], [s * S, a, e * g(a)], [s * S, b, e * g(b)], [s * S, b, e * w], tas, m.TAS); } }
    // yan bölüm: dış duvarda üç sıra pencere, farklı büyüklükte beş kubbe
    pen(s * W, -Q, s * W, Q, 0, 6.7, tas, m.TAS, 13, .78, 1.2, 3.9, 2); pen(s * W, -Q, s * W, Q, 6.7, 11.7, tas, m.TAS, 13, .74, 1.4, 4.3); pen(s * W, -Q, s * W, Q, 11.7, 16.8, siva, m.SIVA, 13, .74, .7, 3.8); mahfil(Math.min(s * 25.3, s * W), Math.max(s * 25.3, s * W), -Q, Q, 7.2, s > 0 ? 1 : 2, 1, 13, .16);
    const SN = [-Q, -15.45, -6.62, 6.62, 15.45, Q], cx = s * 22.35; for (let i = 0; i < 5; i++) { const z0 = SN[i], z1 = SN[i + 1], zc = (z0 + z1) / 2, r = Math.min(6.2, (z1 - z0) / 2 - .5), n = 48; for (let k = 0; k < n; k++) { const h = [k, k + 1].map(j => { const a = j / n * TAU, c = Math.cos(a), d = Math.sin(a), t = Math.min(6.85 / Math.max(1e-6, Math.abs(c)), (z1 - z0) / 2 / Math.max(1e-6, Math.abs(d))); return [[cx + c * r, zc + d * r], [cx + c * t, zc + d * t]]; }); B.dort([h[0][0][0], 16.8, h[0][0][1]], [h[1][0][0], 16.8, h[1][0][1]], [h[1][1][0], 16.8, h[1][1][1]], [h[0][1][0], 16.8, h[0][1][1]], siva, m.SIVA); } muk(cx, zc, r - .25, r, 16.6, 17.3, 0, TAU, 48, 2); kubbe(cx, 17.3, zc, r, .8, 0, TAU, 0, 48); }
    for (const z of [-15.45, -6.62, 6.62, 15.45]) { kemerDuv(15.5, W, 9.8, 16.8, (u, y, k) => [s * u, y, z + (k ? .5 : -.5)], [{ c: 22.35, r: 6.3, s: 9.8, v: 1.02 }], tas, m.TAS); kutu(Math.min(s * W, s * 28.65), Math.max(s * W, s * 28.65), 0, 9.8, z - .5, z + .5, tas, m.TAS); }
  }
  // ── kıble ve giriş yönü: yarım kubbe, köşelerinde küçük yarım kubbeler ──
  for (const e of [-1, 1]) {
    const a0 = e < 0 ? PI : 0, kb = e < 0, tur = kb ? 3 : 1, Z = e * S; B.k = [PI * A / 13, .72, .5, 3.5]; B.f = 1; kure(0, Y, Z, A, 1, a0, a0 + PI, .10, .40, 65, 5, siva, m.SIVA); B.f = 0; B.k = YOK; kure(0, Y, Z, A, 1, a0, a0 + PI, 0, .10, 65, 1, siva, m.BORDUR); kubbe(0, Y, Z, A, 1, a0, a0 + PI, .40, 65); muk(0, Z, 12.85, 13.1, Y - .7, Y, a0, a0 + PI, 64, 2);
    const cu = u => a0 + u / A, L = PI * A, c = L / 4; kemerDuv(0, L, 14, Y, (u, y) => { const a = cu(u); return [A * Math.cos(a), y, Z + A * Math.sin(a)]; }, [{ c, r: 5, s: 18.4 }, { c: 3 * c, r: 5, s: 18.4 }], siva, m.SIVA, { tek: 1, n: 44, duz: 1, bos: [c + 5, 3 * c - 5] });
    { const n = 27, y0 = 14; B.k = [(L / 2 - 10) / 3, .95, .5, 4.1]; B.f = tur; const w = L / 2 - 10, u0 = c + 5; for (const [a, b] of [[14, 18.7], [18.7, 23.4], [23.4, Y]]) yuz(n, 1, (s, t) => { if (b === Y) B.f = 0; const q = cu(u0 + w * s), r = A; return [r * Math.cos(q), lerp(a, b, t), Z + r * Math.sin(q), Math.cos(q), 0, Math.sin(q), w * s, (b - a) * t]; }, kb ? tas : siva, m.TAS); B.f = 0; B.k = YOK; }
    for (const sx of [-1, 1]) {
      const h = PI / 4, ex = sx * A * Math.cos(h), ez = Z + e * A * Math.sin(h), od = Math.atan2(e, sx), r = 5; B.k = [PI * r / 5, .62, .5, 3.7]; for (const [a, b] of [[-.5, -.3], [-.3, .3], [.3, .5]]) { B.f = a === -.3 ? tur : 0; boru(ex, ez, r, 14, 18.4, od + a * PI, od + b * PI, a === -.3 ? 24 : 8, siva, m.SIVA); } B.f = 0; B.k = YOK; kubbe(ex, 18.4, ez, r, 1, od - PI / 2, od + PI / 2, 0, 40);
      { const uc = sx > 0 === e > 0 ? c : 3 * c, n = 25, tx = -Math.sin(od), tz = Math.cos(od); for (let i = 0; i < n; i++) { const q = (j, k) => { const t = j / n * PI, o = 5 * Math.cos(t), y = 18.4 + 5 * Math.sin(t); if (k) return [ex + tx * o, y, ez + tz * o]; const a = cu(uc) + o / A; return [A * Math.cos(a), y, Z + A * Math.sin(a)]; }; B.dort(q(i, 0), q(i + 1, 0), q(i + 1, 1), q(i, 1), RK[i & 1], m.KEMER); } for (const o of [-5, 5]) { const a = cu(uc) + o / A, p = [A * Math.cos(a), 0, Z + A * Math.sin(a)], q = [ex + tx * o, 0, ez + tz * o]; duv(p[0], p[2], q[0], q[2], 14, 18.4, siva, m.SIVA); } }
      // kasnak altındaki düz tavan parçaları
      const kes = a => { const c2 = Math.cos(a), d = Math.sin(a), tx = (A - Math.abs(ex)) / Math.max(1e-6, sx * c2), tz = (Q - Math.abs(ez)) / Math.max(1e-6, e * d), t = Math.min(sx * c2 > 1e-6 ? tx : 1e9, e * d > 1e-6 ? tz : 1e9); return [ex + c2 * t, 14, ez + d * t]; }; for (let i = 0; i < 24; i++) { const a = od - PI / 2 + i / 24 * PI, b = od - PI / 2 + (i + 1) / 24 * PI; B.dort([ex + r * Math.cos(a), 14, ez + r * Math.sin(a)], [ex + r * Math.cos(b), 14, ez + r * Math.sin(b)], kes(b), kes(a), mer, m.MERMER); }
    }
    for (let i = 0; i < 24; i++) { const u0 = c + 4.2, w = L / 2 - 8.4, p = j => { const a = cu(u0 + w * j / 24); return [A * Math.cos(a), 14, Z + A * Math.sin(a)]; }, a = p(i), b = p(i + 1); B.dort(a, b, [b[0], 14, e * Q], [a[0], 14, e * Q], mer, m.MERMER); for (const o of [0, 1]) { const v = j => { const g = cu(o ? L - (j / 24) * 6.6 : (j / 24) * 6.6); return [A * Math.cos(g), 14, Z + A * Math.sin(g)]; }, d = v(i), f = v(i + 1); B.dort(d, f, [Math.sign(d[0]) * A, 14, f[2]], [Math.sign(d[0]) * A, 14, d[2]], mer, m.MERMER); } }
    // köşe odalarını yan bölümlere bağlayan kemerler
    for (const sx of [-1, 1]) { const z0 = 18.6, z1 = Q; kemerDuv(z0, z1, 0, 14, (u, y, k) => [sx * (k ? S : A), y, e * u], [{ c: 23.65, r: 4.1, s: 8.2 }], tas, m.TAS); duv(sx * S, e * z0, sx * S, e * z1, 14, 16.8, tas, m.TAS); duv(sx * A, e * Q, sx * S, e * Q, 0, 16.8, tas, m.TAS); const h0 = sx * S, h1 = sx * W; pen(h0, e * Q, h1, e * Q, 0, 6.7, tas, m.TAS, 3, .78, 1.2, 3.9, 2); pen(h0, e * Q, h1, e * Q, 6.7, 11.7, tas, m.TAS, 3, .74, 1.4, 4.3); pen(h0, e * Q, h1, e * Q, 11.7, 16.8, siva, m.SIVA, 3, .74, .7, 3.8); }
    for (const sx of [-1, 1]) { const x0 = sx * 4.4, x1 = sx * A, z = e * Q; duv(x0, z, x1, z, 0, 1.15, mer, m.MERMER); pen(x0, z, x1, z, 1.15, 7.4, kb ? mer : tas, kb ? m.CINI : m.TAS, 2, .82, .35, 3.4, 2); duv(x0, z - e * .03, x1, z - e * .03, 7.4, 8.2, mer, m.BORDUR); pen(x0, z, x1, z, 8.2, 14, tas, m.TAS, 2, .95, .7, 5.1, tur); }
    if (kb) duv(-4.4, -Q, 4.4, -Q, 0, 12.6, mer, m.CINI), duv(-4.4, -Q, 4.4, -Q, 12.6, 14, tas, m.TAS); else { const z = Q; duv(-4.4, z, -1.75, z, 0, 14, tas, m.TAS); duv(1.75, z, 4.4, z, 0, 14, tas, m.TAS); duv(-1.75, z, 1.75, z, 6.4, 14, tas, m.TAS); duv(-1.75, z + .9, 1.75, z + .9, 0, 6.4, mer, m.DISARI); for (const k of [-1, 1]) { duv(k * 1.75, z, k * 1.75, z + .9, 0, 6.4, mer, m.MERMER); kutu(k * 1.75 - .18 + k * .32, k * 1.75 + .18 + k * .32, 0, 7.4, z - .22, z, mer, m.MERMER); B.yer(k * 1.72, 0, z - .1, k * 1.22); kutu(k > 0 ? -1.6 : 0, k > 0 ? 0 : 1.6, .05, 5.9, -.06, .06, ahsap, m.AHSAP); B.geri(); } B.dort([-1.75, 6.4, z], [1.75, 6.4, z], [1.75, 6.4, z + .9], [-1.75, 6.4, z + .9], mer, m.MERMER); kutu(-2.6, 2.6, 6.4, 7.4, z - .3, z, mer, m.MUKARNAS); kutu(-2.8, 2.8, 7.4, 7.7, z - .4, z, mer, m.MERMER); }
  }
  // ── mihrap: sade mermer, beş kenarlı niş, iri mukarnas ──
  { const z = -Q + .75; kemerDuv(-3.3, 3.3, 0, 11.6, (u, y, k) => [u, y, k ? z - .5 : z], [{ c: 0, r: 1.45, s: 4.7, v: 2.05, n: 24 }], mer, m.MERMER, { tek: 1, duz: 1, renk: mer }); for (const k of [-1, 1]) { duv(k * 3.3, z, k * 3.3, -Q, 0, 11.6, mer, m.MERMER); kutu(k * 3.3 - .22, k * 3.3 + .22, 0, 11.9, z - .1, z + .16, mer, m.MERMER); kutu(k * 2.55 - .1, k * 2.55 + .1, 0, 10.7, z - .1, z + .1, mer, m.MERMER); B.torna(k * 1.62, .3, z + .08, [[.17, 0], [.17, .3], [.11, .4], [.11, 4.1], [.17, 4.25], [.17, 4.5]], 12, [.30, .40, .33], m.SUTUN, { yum: true }); } kutu(-3.5, 3.5, 11.6, 12.1, -Q, z + .2, mer, m.MUKARNAS); kutu(-2.65, 2.65, 10.5, 10.7, z - .1, z + .1, mer, m.MERMER); duv(-2.45, z + .015, 2.45, z + .015, 8.5, 10.2, mer, m.BORDUR);
    const r = 1.45, nz = z - .02, P = [0, 1, 2, 3, 4, 5].map(i => { const a = PI + i / 5 * PI; return [r * Math.cos(a), nz + r * Math.sin(a) * .5]; }); for (let i = 0; i < 5; i++) duv(...P[i], ...P[i + 1], 0, 4.7, mer, m.MERMER); const n = 7; for (let j = 0; j < n; j++) { const k = i => Math.sqrt(Math.max(0, 1 - (i / n) ** 1.7)), y = i => 4.7 + i / n * 2.95; for (let i = 0; i < 5; i++) { const g = (q, l) => [q[0] * k(l), nz + (q[1] - nz) * k(l)], a = g(P[i], j), b = g(P[i + 1], j), c = g(P[i], j + 1), d = g(P[i + 1], j + 1); duv(...a, ...b, y(j), y(j + 1), mer, m.MUKARNAS); B.dort([a[0], y(j + 1), a[1]], [b[0], y(j + 1), b[1]], [d[0], y(j + 1), d[1]], [c[0], y(j + 1), c[1]], mer, m.MERMER); } }
    for (const k of [-1, 1]) { B.torna(k * 4.3, 0, -26.7, [[.42, 0], [.42, .12], [.16, .3], [.12, .9], [.2, 1.05], [.12, 1.2], [.15, 1.7], [.34, 1.85], [.34, 1.95]], 16, [.62, .40, .15], m.METAL, { yum: true }); B.torna(k * 4.3, 1.95, -26.7, [[.13, 0], [.125, 1.5], [0, 1.52]], 12, [.86, .80, .66], m.MERMER); B.torna(k * 4.3, 3.47, -26.7, [[.015, 0], [.045, .07], [0, .22]], 8, [1, .7, .35], m.MUM, { yum: true }); } }
  // ── minber: sade mermer ──
  { const x = 6.9, w = .62, z0 = -20.4, z1 = -26.2, h = 5.4, n = 22; for (let i = 0; i < n; i++) { const a = lerp(z0, z1, i / n), b = lerp(z0, z1, (i + 1) / n), y = h * (i + 1) / n; B.dort([x - w, y - h / n, a], [x + w, y - h / n, a], [x + w, y, a], [x - w, y, a], mer, m.MERMER); B.dort([x - w, y, a], [x + w, y, a], [x + w, y, b], [x - w, y, b], mer, m.MERMER); }
    for (const k of [-1, 1]) { const X = x + k * w, q = [.03 * k, 0]; B.dort([X, 0, z0], [X, 0, z1], [X, h, z1], [X, .1, z0], mer, m.MERMER); B.dort([X + q[0], .1, z0], [X + q[0], h, z1], [X + q[0], h + .95, z1], [X + q[0], 1.05, z0], mer, m.KORKULUK, 6, .95); B.dort([X - .06, 1.05, z0], [X + .06, 1.05, z0], [X + .06, h + .95, z1], [X - .06, h + .95, z1], mer, m.MERMER); duv(X, z1, X, -Q + .1, 0, h, mer, m.MERMER); duv(X, z1, X, -Q + .1, h, h + .95, mer, m.KORKULUK); for (const z of [z1, -Q + .3]) kutu(X - .09, X + .09, h, h + 3.1, z - .09, z + .09, mer, m.MERMER); kutu(X - .14, X + .14, 0, 3.1, z0 - .14, z0 + .14, mer, m.MERMER); }
    kutu(x - w - .2, x + w + .2, 3.1, 3.5, z0 - .2, z0 + .2, mer, m.MUKARNAS); kutu(x - w - .2, x + w + .2, h + 3.1, h + 3.5, -Q + .05, z1 + .25, mer, m.MUKARNAS); const zc = (z1 - Q) / 2; B.torna(x, h + 3.5, zc, [[.95, 0], [.95, .7], [1.02, .75], [0, 4.6]], 8, [.10, .20, .19], m.AHSAP, { duz: true }); B.torna(x, h + 8, zc, [[.05, 0], [.14, .2], [.05, .4], [.09, .6], [0, .95]], 8, [.62, .40, .15], m.METAL, { yum: true }); }
  // ── mahfiller ve ahşap kürsü ──
  mahfil(8.1, 12.9, -12.9, -8.7, 3.2, 13, 2, 2, .14); mahfil(-13, -8.9, -Q, -23.2, 4.6, 10, 2, 2, .16);
  B.torna(-8.4, 0, -19.4, [[.5, 0], [.5, 1.5], [.85, 1.9], [.85, 2.9]], 8, ahsap, m.AHSAP, { duz: true });
  // ── kandiller: demir halkalarda cam kaplar ──
  for (const [x, z, r, y, n] of IC_HALKA) { B.torna(x, y, z, [[r - .035, 0], [r + .035, 0], [r + .035, .07], [r - .035, .07], [r - .035, 0]], Math.max(24, n), demir, m.METAL); for (let i = 0; i < n; i++) { const a = (i + .5) / n * TAU, X = x + r * Math.cos(a), Z = z + r * Math.sin(a); B.torna(X, y - .34, Z, [[0, 0], [.05, .02], [.085, .12], [.075, .22], [.1, .32]], 7, [.95, .72, .42], m.KANDIL, { yum: true }); B.torna(X, y - .02, Z, [[.012, 0], [.012, .05]], 3, demir, m.METAL); } if (r > 6) for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, c = Math.cos(a), s = Math.sin(a), i0 = r > 10 ? 7 : 3.4; B.dort([x + c * i0 - s * .02, y + .03, z + s * i0 + c * .02], [x + c * r - s * .02, y + .03, z + s * r + c * .02], [x + c * r + s * .02, y + .03, z + s * r - c * .02], [x + c * i0 + s * .02, y + .03, z + s * i0 - c * .02], demir, m.METAL); } }
  return B.geo();
}
// Halkaları taşıyan ince demir askılar
function icAski() { const P = [], K = [], ek = (a, b) => { for (const [u, w, s] of [[a, b, 1], [a, b, -1], [b, a, 1], [a, b, -1], [b, a, 1], [b, a, -1]]) { P.push(...u); K.push(...w, u === a ? s : -s); } }; for (const [x, z, r, y] of IC_HALKA) { const n = r > 10 ? 20 : r > 6 ? 12 : r > 4 ? 8 : 4; for (let i = 0; i < n; i++) { const a = (i + .5) / n * TAU, c = Math.cos(a), s = Math.sin(a), g = !x && !z ? (r > 10 ? [12.6, 37.6] : r > 6 ? [8.4, 49] : [2.4, 51.6]) : x ? [r + .4, 17.4 + 4.5 * .8] : [r * .8, 34.5]; ek([x + r * c, y + .06, z + r * s], [x + g[0] * c, g[1], z + g[0] * s * (z && !x ? .6 : 1)]); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aK', new THREE.Float32BufferAttribute(K, 4)); return g; }
// ── gölgelendirici ──
// uIcG güneşin gölge kamerası · tIcG derinliği, tIcR camın rengi · uIcI: güneşin rengi · uIcY: güneşin yönü (caminin eksenine çevrilmiş) · uIcD: cos, sin (yerelden dünyaya) · uIcK: kandilin gücü · uIcH: yürünecek yer (x, z, görünürlük)
const IC_U = { uIcG: { value: new M4() }, tIcG: { value: null }, tIcR: { value: null }, uIcY: { value: new V3(0, 1, 0) }, uIcI: { value: new V3() }, uIcD: { value: new V2(1, 0) }, uIcK: { value: 0 }, uIcH: { value: new V3() }, tKub: { value: null }, tCin: { value: null }, tHal: { value: null }, tMad: { value: null }, tBor: { value: null }, tVit: { value: null } };
const IC_GL = /* glsl */`uniform mat4 uIcG;uniform sampler2DShadow tIcG;uniform sampler2D tIcR;uniform vec3 uIcY,uIcI;uniform float uIcK;
  vec3 icGun(vec3 p,float r,float j){vec3 q=(uIcG*vec4(p,1.)).xyz;float s=0.;if(r<=0.)s=texture(tIcG,q);else{float a=j*6.2831;for(int i=0;i<6;i++){float b=a+float(i)*2.39996;s+=texture(tIcG,vec3(q.xy+vec2(cos(b),sin(b))*r*sqrt((float(i)+.5)/6.),q.z));}s/=6.;}return s>0.?s*textureLod(tIcR,q.xy,0.).rgb:vec3(0.);}`;
function icMalzeme() {
  const L = [[-28.6, 9, 0, 1, 0, 0, 80], [28.6, 9, 0, -1, 0, 0, 80], [0, 14, -28, 0, 0, 1, 46], [0, 14, 28, 0, 0, -1, 46], [-15.4, 25.5, 0, 1, 0, 0, 36], [15.4, 25.5, 0, -1, 0, 0, 36], [0, 27, -25, 0, -.3, .95, 26], [0, 27, 25, 0, -.3, -.95, 26], [0, 39.4, 0, 0, -1, 0, 60]], K = [[-6, 0, 6], [6, 0, 6], [-6, 0, -6], [6, 0, -6], [0, 0, 0], [-21, 0, -14], [21, 0, -14], [-21, 0, 14], [21, 0, 14]], f = v => v.toFixed(2);
  return malzeme({
    side: THREE.DoubleSide, uniforms: IC_U,
    vertexShader: `in vec3 aC;in vec4 aU,aH;out vec3 vP,vN,vC;out vec4 vU;flat out vec4 vH;void main(){vP=position;vN=normal;vC=aC;vU=aU;vH=aH;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
    fragmentShader: GL.temel + GL.gok + IC_GL + /* glsl */`uniform float uGecis;uniform vec2 uIcD;uniform vec3 uIcH;uniform sampler2D tKub,tCin,tHal,tMad,tBor,tVit;in vec3 vP,vN,vC;in vec4 vU;flat in vec4 vH;out vec4 oC;
    // pencere açıklığı: içi eksi. h: göz eni, yarı en, alt, üst. Kemer iki merkezlidir
    float acik(vec2 p,float t){vec4 h=vH;p.x=abs(p.x);if(t>1.5&&t<2.5)return max(max(p.x-h.y,p.y-h.w),h.z-p.y);float k=h.y*.25,s=h.w-h.y*1.2247;return max(p.y<s?p.x-h.y:length(vec2(p.x+k,p.y-s))-h.y-k,h.z-p.y);}
    vec3 dunya(vec3 d){return vec3(uIcD.x*d.x+uIcD.y*d.z,d.y,uIcD.x*d.z-uIcD.y*d.x);}
    vec3 gokIc(vec3 d){d.y=max(d.y,.03);return gokRenk(normalize(dunya(d)));}
    float dan(vec3 N,vec3 l,float s){return max(0.,(dot(N,l)+s)/(1.+s));}
    void main(){int m=int(vU.z+.5);float tp=vU.w;vec2 p=vec2(0.);bool ac=false;if(tp>.5){p=vec2((fract(vU.x/vH.x)-.5)*vH.x,vU.y);ac=acik(p,tp)<0.;}
     if(uGecis==1.){if(ac||m==11||m==12)discard;oC=vec4(1.);return;}
     if(uGecis==2.){if(!ac)discard;vec3 n=normalize(vN);if(dot(n,vP-vec3(0.,18.,0.))<0.)n=-n;if(dot(n,uIcY)<=0.)discard;vec2 q=vec2(p.x/vH.y*.5+.5,(p.y-vH.z)/(vH.w-vH.z));oC=vec4(tp>2.5?min(textureLod(tVit,q,1.).rgb*1.7+.03,vec3(1.)):vec3(.66,.70,.66),1.);return;}
     vec2 dux=dFdx(vU.xy),duy=dFdy(vU.xy);vec3 dpx=dFdx(vP),dpy=dFdy(vP);float g0=max(fwidth(vU.x),fwidth(vU.y));
     vec3 N=normalize(vN),V=uCam-vP;float dist=length(V);V/=dist;if(dot(N,V)<0.)N=-N;vec3 S=ambient(vec3(0.,1.,0.))/PI;S=mix(S,dot(S,vec3(.3,.5,.2))*vec3(1.10,1.,.84),.72);vec3 al=vC,em=vec3(0.);float ro=.9,f0=.03,ao=1.;
     float a=texture(tNoise,(vP.xz+vP.yx*.7)/5.3).b,b=texture(tNoise,(vP.xz*.8+vP.yz)/17.).r;
     if(m==15){vec2 q=vec2(abs(fract(vU.x/.30)-.5)*.30,vU.y);float e=max(g0,.004),d=max(q.y<.62?q.x-.095:length(vec2(q.x+.03,q.y-.62))-.125,.14-q.y);if(g0<.10&&d<0.)discard;al*=g0<.10?1.:.62;}
     if(m==0){vec2 t=vU.xy/vec2(1.25,.56);float r=floor(t.y);t.x+=.5*mod(r,2.)+h11(r)*.3;vec2 id=floor(t),q=min(fract(t),1.-fract(t))*vec2(1.25,.56);float yk=1.-smoothstep(.02,.12,g0);al*=mix(1.,.90+.18*h12(id+.5),yk)*(.86+.18*a+.14*b);al*=1.-.30*smoothstep(.014+g0,.004,min(q.x,q.y))*yk;}
     if(m==1||m==5)al*=.90+.10*a+.10*b;
     if(m==13)al*=.84+.22*a+.10*b;
     if(m==2||m==16||m==15){float v=abs(texture(tNoise,vP.xz*.11+vP.y*vec2(.17,.09)+(b-.5)*.18).r-.5);al*=mix(.80,1.,smoothstep(.0,.09,v))*(.94+.10*a);ro=.34;f0=.045;}
     if(m==16){vec2 c=vec2(.34,1.);float x=(fract(vU.x/.34)-.5)*2.,y=fract(vU.y/max(.34,.001));float yk=1.-smoothstep(.05,.2,g0),k=length(vec2(x,(y-.25)*1.1));N=normalize(N+(normalize(dpx*duy.y-dpy*dux.y+1e-6)*x*sign(dux.x*duy.y-duy.x*dux.y))*.75*step(k,.92)*yk);al*=mix(1.,mix(.52,1.05,smoothstep(.2,.95,k)),yk);}
     if(m==4){vec2 q=(vP.xz-vH.xy)/vH.z;float r=length(q),k=asin(min(r,1.))/(PI*.5);al=texture(tKub,.5+.499*q/max(r,1e-4)*k).rgb*(.80+.16*a+.12*b);}
     if(m==5){float r=length(vU.xy)/3.05;if(r<1.){vec4 t=texture(tMad,.5+.5*vU.xy/3.05);al=mix(al,t.rgb*(.88+.2*a),smoothstep(.98,.965,r));}}
     if(m==14)al=texture(tBor,vec2(vU.x/3.2,vU.y/(vU.y>.82?1.32:.8))).rgb*(.86+.2*a);
     if(m==6){vec2 t=vU.xy/1.0;al=texture(tCin,t).rgb*vec3(.86,.88,.90);vec2 q=abs(fract(t*4.)-.5);al*=1.-.22*smoothstep(.485-g0*2.,.5,max(q.x,q.y))*(1.-smoothstep(.02,.10,g0));ro=.12;f0=.05;N=normalize(N+(h33(vec3(floor(t*4.),3.))-.5)*.02);}
     if(m==7){vec2 t=vec2(vP.x/.66,-vP.z/1.32);al=texture(tHal,t).rgb*(.80+.35*texture(tNoise,vP.xz*1.7).b);float d=length(vP.xz-uIcH.xy);em+=S*vec3(.9,.8,.6)*uIcH.z*(smoothstep(.07,.0,abs(d-.42))+.35*smoothstep(.42,.0,d));ro=1.;f0=.01;}
     if(m==8){float v=texture(tNoise,vec2(atan(vN.z,vN.x)*.35,vP.y*.13)).b,w=texture(tNoise,vP.xy*1.9+vP.z).g;al*=.55+.6*v+.4*w;ro=.16;f0=.05;}
     if(m==9){float w=texture(tNoise,vec2((vP.x+vP.z)*1.3,vP.y*.09)).b;al*=.6+.8*w;ro=.45;f0=.04;}
     if(m==10){ro=.35;f0=.45;}
     // çevreden gelen ışık: pencere öbekleri, kandiller, duvarlardan yansıyan
     float e=0.;
     #define PN(c,n,A) {vec3 l=c-vP;float q=dot(l,l);l/=sqrt(q);e+=A*dan(N,l,.35)*(.12+.88*max(dot(n,-l),0.))/(q+A*.8);}
     ${L.map(q => `PN(vec3(${q.slice(0, 3).map(f)}),vec3(${q.slice(3, 6).map(f)}),${f(q[6])})`).join('')}
     vec3 I=S*(e*1.25+.040)+uIcI*max(uIcY.y+.25,0.)*.0042*vec3(1.05,.95,.82)*(1.-.35*N.y);
     float kn=0.;
     #define KN(c) {vec3 l=c-vP;float q=dot(l,l);kn+=dan(N,l/sqrt(q),.5)/(q+3.);}
     ${K.map(q => `KN(vec3(${f(q[0])},4.3,${f(q[2])}))`).join('')}
     I+=vec3(1.,.58,.26)*uIcK*(kn+.014);
     if(m==7)I*=mix(.72,1.,smoothstep(0.,2.4,min(${ICO.W.toFixed(1)}-abs(vP.x),${ICO.Q.toFixed(1)}-abs(vP.z))));
     float nl=dot(N,uIcY);vec3 gs=vec3(0.);if(nl>0.&&!ac)gs=icGun(vP+N*(.20+.12*(1.-nl)),.0012,ign(gl_FragCoord.xy))*nl;
     vec3 c=al*(I+uIcI*gs/PI);
     float nv=max(dot(N,V),.03),F=f0+(max(1.-ro,f0)-f0)*pow(1.-nv,5.);vec3 R=reflect(-V,N);c+=F*(1.-ro*.6)*(m==10?vC*2.4:vec3(1.))*(S*mix(.06,.42,smoothstep(-.1,.7,R.y))+vec3(1.,.6,.28)*uIcK*.03*smoothstep(-.4,.2,-R.y));
     if(ac){float dt=dux.x*duy.y-duy.x*dux.y;vec3 T=(dpx*duy.y-dpy*dux.y)/dt,Bt=(dpy*dux.x-dpx*duy.x)/dt;vec3 w=-V;float dn=max(-dot(w,N),.02);vec2 k=vec2(dot(w,T)/dot(T,T),dot(w,Bt)/dot(Bt,Bt))/dn*.85,q=p+k;
      if(acik(q,tp)<0.){vec2 u=vec2(q.x/vH.y*.5+.5,(q.y-vH.z)/(vH.w-vH.z));vec3 gk=gokIc(w)*1.5+S*.7;float gz=pow(max(dot(w,uIcY),0.),24.);gk+=uIcI*(.010+.05*gz);
       if(tp>2.5)c=texture(tVit,u,-.4).rgb*gk*1.5;else{vec2 h=q/.21;h.x+=.5*mod(floor(h.y/.88),2.);vec2 f=vec2(fract(h.x)-.5,(fract(h.y/.88)-.5)*.88);float r=length(f),y=smoothstep(.10,.55,g0);float cm=mix(smoothstep(.40+g0*3.,.40-g0*3.,r),.56,y);c=gk*cm*mix(vec3(.90,1.,.94),vec3(1.),h12(floor(vec2(h.x,h.y/.88))))+S*.02;}}
      else{float lo=0.,hi=1.;for(int i=0;i<6;i++){float md=(lo+hi)*.5;if(acik(p+k*md,tp)<0.)lo=md;else hi=md;}c=vec3(.66,.61,.52)*(.9+.2*a)*S*mix(.16,.95,lo*lo)*(tp>2.5?.6:1.);}}
     if(m==12){vec3 w=-V;float t=(48.-vP.z)/max(w.z,.02);vec3 q=vP+w*t;if(q.y<0.){t=-vP.y/min(w.y,-.001);q=vP+w*t;c=vec3(.62,.60,.56)*(.85+.2*texture(tNoise,q.xz*.05).r)*(S*2.2+uIcI*.12);}else if(q.y<8.6){float x=abs(fract(q.x/5.)-.5)*5.,o=q.y<4.6?x-1.9:length(vec2(x+.5,q.y-4.6))-2.4;c=mix(vec3(.05),vec3(.62,.58,.51),smoothstep(-.05,.05,o))*(S*2.+uIcI*.10);}else c=gokIc(w);}
     if(m==11){float t=sat(vU.y/.4);c=S*.25*vec3(.9,.95,1.)+vec3(1.,.60,.25)*uIcK*(.35+1.6*smoothstep(.0,.5,t)*smoothstep(1.,.55,t));}
     if(m==17)c=vec3(1.,.55,.2)*uIcK*3.;
     oC=vec4(min(c+em,vec3(60.)),1.);}`
  });
}
// Tozda görünen ışık huzmeleri ve köşe karanlığı (yarım boyda), sonra kareyle birleşir
function icGecisler() {
  const K = SON.K, n = HAFIF ? 12 : kaliteNo > 1 ? 28 : 20;
  return { sis: fsMat(GL.temel + GL_RAY + IC_GL + /* glsl */`in vec2 vUv;out vec4 o;uniform sampler2D tDepth,tNoise;uniform vec3 uCam;uniform float uTime;
    vec3 yer(vec2 u,out float t){float cz;vec3 d=isin(u,cz);float z=texture(tDepth,u).r;t=z>=1.?90.:dogr(z)/cz;return uCam+d*t;}
    void main(){float t,q;vec3 P=yer(vUv,t),d=normalize(P-uCam);if(t>89.){o=vec4(0.,0.,0.,1.);return;}float j=ign(floor(gl_FragCoord.xy)),L=min(t,64.);vec3 s=vec3(0.);for(int i=0;i<${n};i++){vec3 p=uCam+d*L*((float(i)+j)/${n}.);float y=texture(tNoise,p.xz*.021+vec2(p.y*.013,uTime*.0016)).r;s+=icGun(p,0.,0.)*(.45+1.1*y);}s*=L/${n}.;
     vec2 e=1./vec2(textureSize(tDepth,0))*2.;vec3 a=yer(vUv+vec2(e.x,0.),q)-P,b=yer(vUv+vec2(0.,e.y),q)-P,a2=P-yer(vUv-vec2(e.x,0.),q),b2=P-yer(vUv-vec2(0.,e.y),q);if(dot(a2,a2)<dot(a,a))a=a2;if(dot(b2,b2)<dot(b,b))b=b2;vec3 N=normalize(cross(a,b));if(dot(N,d)>0.)N=-N;float ao=0.;
     for(int i=0;i<${HAFIF ? 6 : 10};i++){float f=float(i),g=(f+j)*2.39996,r=(f+.5)/${HAFIF ? 6 : 10}.*1.5/max(t,1.5)*.62;vec2 u=vUv+vec2(cos(g),sin(g)*float(textureSize(tDepth,0).x)/float(textureSize(tDepth,0).y))*r;vec3 v=yer(u,q)-P;float l=dot(v,v);ao+=max(0.,dot(v,N)/sqrt(l+1e-4)-.12)*smoothstep(4.5,.4,l);}
     o=vec4(s,1.-min(ao/${HAFIF ? 6 : 10}.*1.9,.8));}`, { ...K, ...IC_U }),
  bir: fsMat(GL.temel + GL_RAY + /* glsl */`in vec2 vUv;out vec4 o;uniform sampler2D tMain,tDepth,tFog;uniform vec2 uFR;uniform vec3 uIcI,uIcY;uniform vec3 uCam;void main(){ivec2 px=ivec2(gl_FragCoord.xy);vec3 c=texelFetch(tMain,px,0).rgb;float cz;vec3 d=isin(vUv,cz);float t=dogr(texelFetch(tDepth,px,0).r);vec4 s=vec4(0.);float W=0.;vec2 fp=vUv*uFR-.5;for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){ivec2 q=clamp(ivec2(floor(fp))+ivec2(x,y),ivec2(0),ivec2(uFR)-1);float z=dogr(texture(tDepth,(vec2(q)+.5)/uFR).r),w=exp(-abs(z-t)/(t*.05+.15))+1e-3;s+=texelFetch(tFog,q,0)*w;W+=w;}s/=W;
     float g=.75+.9*pow(max(dot(d,uIcY),0.),3.);o=vec4(c*mix(1.,s.a,.85)+s.rgb*uIcI*.00060*g,1.);}`, { ...K, ...IC_U }) };
}
// ── kurma, kapatma ──
function icKur() {
  if (IC) return; const kd = HAFIF ? 1024 : 2048, U2 = IC_U; for (const [k, w, h, f, s] of [['tKub', kd, kd, bezKubbe, 0], ['tCin', kd / 2, kd / 2, bezCini, 1], ['tHal', kd / 4, kd / 2, bezHali, 1], ['tMad', kd / 2, kd / 2, bezMadalyon, 0], ['tBor', kd / 2, kd / 8, bezBordur, 1], ['tVit', kd / 4, kd / 2, bezVitray, 0]]) U2[k].value = bezDoku(w, h, f, s);
  const n = HAFIF ? 1024 : 2048, dt = new THREE.DepthTexture(n, n, THREE.UnsignedIntType); dt.compareFunction = THREE.LessEqualCompare; dt.minFilter = dt.magFilter = THREE.LinearFilter; const rt = new THREE.WebGLRenderTarget(n, n, { type: THREE.UnsignedByteType, depthTexture: dt, depthBuffer: true, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); U2.tIcG.value = dt; U2.tIcR.value = rt.texture;
  const s = new THREE.Scene(), M = icMalzeme(), ag = new THREE.Mesh(icAg(), M), as = new THREE.Mesh(icAski(), malzeme({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uPx: Teller.px }, vertexShader: 'in vec4 aK;uniform float uPx;out float a;void main(){vec4 v=viewMatrix*vec4(position,1.);vec3 d=mat3(viewMatrix)*(aK.xyz-position);float w=max(.008,abs(v.z)*uPx*.6);v.xyz+=normalize(cross(d,v.xyz))*aK.w*w;a=max(.12,min(1.,.008/w));gl_Position=projectionMatrix*v;}', fragmentShader: 'precision highp float;in float a;out vec4 o;void main(){o=vec4(.02,.018,.016,a);}' })); s.matrixWorldAutoUpdate = false; ag.frustumCulled = as.frustumCulled = false; s.add(ag, as);
  // renkli cam geçişi: derinliğe bakmadan yalnızca güneş yönündeki camların rengini yazar
  const c = new THREE.OrthographicCamera(-46, 46, 46, -46, 1, 160); IC = { s, ag, as, rt, dt, c, M, kam: new THREE.PerspectiveCamera(), g: icGecisler(), yon: new V3(), boz: true };
}
function icSok() { if (!IC) return; IC.ag.geometry.dispose(); IC.as.geometry.dispose(); IC.M.dispose(); IC.as.material.dispose(); IC.g.sis.dispose(); IC.g.bir.dispose(); IC.dt.dispose(); IC.rt.dispose(); for (const k of ['tKub', 'tCin', 'tHal', 'tMad', 'tBor', 'tVit']) { IC_U[k].value.dispose(); IC_U[k].value = null; } IC_U.tIcG.value = IC_U.tIcR.value = null; IC = null; }
// Güneşin yönü caminin eksenine çevrilir; yön değişince gölge haritası yeniden çizilir
function icIsik() {
  const r = icYer().r, c = Math.cos(r), s = Math.sin(r), d = U.uKeyDir.value, y = IC_U.uIcY.value.set(c * d.x - s * d.z, d.y, s * d.x + c * d.z); IC_U.uIcD.value.set(c, s); IC_U.uIcI.value.copy(U.uKeyCol.value).multiplyScalar(1 - .5 * HAVA.kapali); IC_U.uIcK.value = lerp(.9, 1.5, U.uGece.value);
  if (!IC.boz && IC.yon.distanceToSquared(y) < 4e-6) return; IC.boz = false; IC.yon.copy(y); const k = IC.c, ac = R.autoClear; k.position.copy(y).multiplyScalar(80).add(_ic.set(0, 24, 0)); k.up.set(0, Math.abs(y.y) > .98 ? 0 : 1, Math.abs(y.y) > .98 ? 1 : 0); k.lookAt(_ic); k.updateMatrixWorld(); k.updateProjectionMatrix();
  IC.as.visible = false; const g = U.uGecis.value, t = [IC_U.tIcG.value, IC_U.tIcR.value]; IC_U.tIcG.value = ISIK.bos; IC_U.tIcR.value = IC_U.tMad.value; R.autoClear = true; R.setClearColor(0xffffff, 1); R.setRenderTarget(IC.rt); U.uGecis.value = 1; R.render(IC.s, k); R.autoClear = false; U.uGecis.value = 2; IC.M.depthTest = IC.M.depthWrite = false; R.render(IC.s, k); IC.M.depthTest = IC.M.depthWrite = true; U.uGecis.value = g; R.autoClear = ac; R.setClearColor(0, 1); IC.as.visible = true; [IC_U.tIcG.value, IC_U.tIcR.value] = t;
  IC_U.uIcG.value.copy(ISIK.B).multiply(k.projectionMatrix).multiply(k.matrixWorldInverse);
}
const _ic = new V3();
// ciz() yerine: yalnızca içerisi çizilir
function icCiz(dt) {
  R.info.reset(); KAM.updateMatrixWorld(); U.uCam.value.copy(KAM.position); U.uTime.value += dt; Teller.px.value = 2 * Math.tan(KAM.fov * PI / 360) / SON.h; ISIK.guncelle(); icIsik(); R.setRenderTarget(SON.ana); R.setClearColor(0, 1); R.render(IC.s, KAM);
  vp.multiplyMatrices(KAM.projectionMatrix, KAM.matrixWorldInverse); const K = SON.K, F = SON.F; K.uInvP.value.copy(KAM.projectionMatrixInverse); K.uCamW.value.copy(KAM.matrixWorld); K.uNF.value.set(KAM.near, KAM.far); BUL.K.uPVP.value.copy(O.kesme ? vp : pvp); K.tMain.value = SON.ana.texture; K.tDepth.value = SON.ana.depthTexture; O.kesme = false; fsCiz(IC.g.sis, SON.fog); K.tFog.value = SON.fog.texture; fsCiz(IC.g.bir, SON.comp);
  F.uGS.value.set(0, 0, 0); F.uPoz.value = ISIK.poz * lerp(5.2, .55, U.uGece.value); F.uHedef.value = lerp(.54, .27, U.uGece.value); SON.bitir(dt || .001); pvp.copy(vp); kare++;
}
// Caminin haritadaki yeri: m kayıt, r dönüş, (x, y, z) kubbenin altı, kapı ve avlu
let IC_YER = null;
function icYer() {
  if (IC_YER) return IC_YER; const m = ANIT.F?.m.find(q => q.n === 'Süleymaniye Camii'); if (!m || !m.a) return null; const [a0, a1, a2, a3] = m.a.map(v => v / 4), l = m.w[1] / 4, o = BUYUK[m.n], on = a1 - o.e, dz = Math.max(on - o.hl / 2, -l / 2 + o.hl / 2), cx = (a0 + a2) / 2, M = new M4().compose(new V3(m.x / 4, m.y, m.z / 4), new Quat().setFromAxisAngle(new V3(0, 1, 0), m.r / 1000), new V3(AO, AY, AO)), n = (x, y, z) => new V3(x, y, z).applyMatrix4(M), p = n(cx, 0, dz); return IC_YER = { r: m.r / 1000, x: p.x, y: p.y, z: p.z, kapi: n(cx, 4, on + 9), icer: n(cx, 5.5, on - 20), avlu: n(cx, 16, (a1 + a3) / 2) };
}
// ── duraklar ── K: başlangıç yeri, bitiş yeri, bakılan yer, görüş açısı
Object.assign(KY, { sul: ['TDV İslâm Ansiklopedisi, Süleymaniye Camii ve Külliyesi', 'https://islamansiklopedisi.org.tr/suleymaniye-camii-ve-kulliyesi'], sulen: ['İngilizce Vikipedi, Süleymaniye Mosque', 'https://en.wikipedia.org/wiki/Suleymaniye'] });
const IC_DURAK = [
  { e: 'Kapı', y: 'Kapı', ad: 'Eşikten içeri', sa: 10.3, m: 'Caminin temeli 13 Haziran 1550’de atıldı, ibadete 15 Ekim 1557’de açıldı. İçerisi yaklaşık 58,5 × 57,5 metredir.', k: ['sul', 'sulen'], K: [[0, 2.3, 27], [0, 2.0, 15.5], [0, 15.5, -10], 62] },
  { e: 'Ayaklar', y: 'Dört ayak', ad: 'Kubbeyi taşıyanlar', sa: 11.4, m: 'Ortadaki kubbe dört büyük ayağa oturur. Mihrap ve avlu yönünde ona iki yarım kubbe yaslanır. Ayakların kubbeye bakan iç köşelerinde birer mermer kürsü vardır.', k: ['sul'], K: [[-7, 1.8, 9], [-4.5, 1.8, 6.5], [9, 17, -12], 60] },
  { e: 'Kubbe', y: 'Kubbe', ad: 'Elli metre yukarıda', sa: 12.6, m: 'Kubbenin çevresine ağzı içeri bakan 64 küp yerleştirildi; ses camiye eşit dağılsın diye. İçindeki süsleme, 19. yüzyıl onarımlarının Avrupa tarzını yansıtır.', iki: [['TDV’ye göre', 'Çapı 27,40 metre, yüksekliği 50 metreyi biraz geçer.'], ['Vikipedi’ye göre', 'Çapı 26,5 metre, yüksekliği 53 metredir.']], k: ['sul', 'sulen'], K: [[0, 1.8, 14.5], [0, 1.8, 12.8], [0, 40, -3], 70] },
  { e: 'Sütunlar', y: 'Sütunlar', ad: 'Tek parça taşlar', sa: 15.6, m: 'Yan bölümleri ortadaki mekândan ikişer büyük sütun ayırır. Her biri tek parça taştır. Yapımı anlatan belgeler onların uzak ülkelerden getirildiğini yazar. Arkalarındaki kubbeler farklı büyüklüktedir.', k: ['sul'], K: [[-1.5, 1.8, 7], [1.5, 1.8, 5], [16.5, 7.2, -3.4], 58] },
  { e: 'Kandiller', y: 'Kandiller', ad: 'Gece ve is odası', sa: 21.2, m: 'Geceleri camiyi ince demir askılardaki yağ kandilleri aydınlatırdı. Kandillerin isi, giriş kapısının üstünde “is odası” denilen yerde toplanırdı.', k: ['sul'], K: [[0, 1.8, 17], [0, 1.9, 13.5], [0, 9.5, -6], 60] },
  { e: 'Mihrap', y: 'Mihrap', ad: 'Sade mermer, İznik çinisi', sa: 10.9, m: 'Mermer mihrap oldukça sadedir. Beş kenarlı nişinin üstünü iri mukarnaslar örter. Çevresinde sır altı tekniğiyle yapılmış İznik çinileri vardır.', k: ['sul'], K: [[0, 1.8, -11.5], [0, 1.8, -14.5], [0, 5.9, -28], 60] },
  { e: 'Camlar', y: 'Renkli camlar', ad: 'Mihrap duvarının ışığı', sa: 9.9, m: 'Mihrap duvarındaki pencereler içeriden “revzen” denilen renkli camlarla bezelidir. Sarhoş İbrâhim’in işi sayılır. Kıble güneydoğuda olduğu için öğleden önceki güneş buradan girer.', k: ['sul'], K: [[-6, 1.8, -8], [-4.4, 1.8, -11], [2.4, 15.5, -28], 58] },
  { e: 'Minber', y: 'Minber', ad: 'Taştan bir merdiven', sa: 12.0, m: 'Mermer minber de devrinin öteki örnekleri gibi sadedir. Süsü azdır; taşın kendisi öne çıkar.', k: ['sul'], K: [[-1.5, 1.8, -13], [-.4, 1.8, -14.6], [6.8, 5.6, -24.5], 56] },
];
KONULAR.ic = {
  ad: 'Süleymaniye Camii', dg: 'Caminin içine gir', bl: 'İçeri gir', et: 'Süleymaniye’nin içi, durak durak', S: IC_DURAK, bugun: 0, ol: 'ic', ic: 1, not: 'Bakmak için sürükleyin, yürümek için yere dokunun. Ölçüler kaynaktan alındı; yerleşim ve süsler temsilîdir. Hat yazılarının yerine çiçekli bezeme kondu.', q: icYer, al: () => IC_BOS, ayni: () => true, yakin: [250, 0], otur: 0, aci: 0, eg: 0, by: 6, kapat: icBitir, adim: icAdim, kamera: icKamera, bak: icBak, dokun: icDokun, ciz: dt => IC && O.tarih.ic?.icte ? (icCiz(dt), true) : false,
};
const IC_BOS = { visible: true };
function icBitir() { icSok(); O.kesme = true; ISIK.ilk = true; IC_U.uIcH.value.z = 0; }
// ── adım ── önce kamera avludan kapıya süzülür, karanlıkta içerisi kurulur; sonra duraklar arasında yürünür
function icAdim(dt) {
  const T = O.tarih, N = T.ic ??= { icte: false, dis: T.gp ? 2 : .5, ds: T.gp ? 2 : .5, i: -1, t: 1, s: 1, bx: 0, by: 0, ser: null, gec: 0 }, F = SON.F; if (T.sonra !== null) { T.i = T.sonra; T.sonra = null; } F.uHiz.value = F.uRuz.value = F.uIslak.value = 0; O.islak = 0;
  if (!N.icte) { N.dis -= dt; O.kara = Math.max(smooth(N.ds * .5, .12, N.dis), T.gp ? 0 : .6); CN.guncelle(dt, MARTI, SU.material.uniforms); CN.duduk = null; CN.yunusGeldi = false; PRC.guncelle(dt); if (N.dis <= 0) { if (N.son) { icKur(); N.icte = true; O.kara = 1; O.kesme = true; AYAR.bek = 12; O.saatH = T.K.S[T.hedef].sa; document.body.classList.add('icte'); } N.son = true; O.kara = 1; } else ISIK.menzil(58, 430); }
  else { T.uz = damp(T.uz, T.uzh, 7, dt); if (T.oynat && N.t >= 1 && !N.ser) tarihIlerle(dt); O.kara = damp(O.kara ?? 0, 0, 1.6, dt); }
  zamanAdim(dt); kamera(dt); F.uKara.value = O.kara < .004 ? 0 : Math.min(1, O.kara); SES?.guncelle(dt, N.icte ? { hiz: 0, irt: 90, alt: 500, gunduz: 0, motor: null, ruz: 0, ic: 1 } : { hiz: 14, irt: 60, alt: 200, gunduz: 0, motor: null, ruz: ruz(), yat: 0 }); return dt;
}
function icKamera(c, dt) {
  const T = O.tarih, N = T.ic, dik = c.aspect < 1, eu = _icE; c.up.set(0, 1, 0); if (!N) return;
  if (!N.icte) { const Y = icYer(); if (!T.gp) return; const u = 1 - sat(N.dis / N.ds), e = u * u * (3 - 2 * u), h = Y.avlu, k = 1 - u; c.position.set(0, 0, 0).addScaledVector(T.gp, k * k).addScaledVector(_ic.set(h.x, Math.max(h.y, T.gp.y), h.z), 2 * k * u).addScaledVector(Y.kapi, u * u); c.lookAt(Y.icer); const q = c.quaternion.clone(); c.quaternion.slerpQuaternions(T.gq, q, smooth(0, .55, u)); c.near = .5; c.fov = lerp(O.kam.fov || 60, 58, e); c.updateProjectionMatrix(); return; }
  c.near = .06; const g = IC.kam;
  if (N.i !== T.hedef) { const ilk = N.i < 0; N.i = T.hedef; N.p0 = c.position.clone(); N.q0 = c.quaternion.clone(); N.f0 = c.fov; N.ser = null; N.gec = 0; N.bx = N.by = 0; IC_U.uIcH.value.z = 0; const K = T.K.S[N.i].K; N.s = clamp(Math.hypot(K[0][0] - N.p0.x, K[0][2] - N.p0.z) / 4, 2.2, 6.5); N.t = ilk || AZ < 1 ? 1 : 0; if (AZ < 1 && !ilk) O.kara = .7; }
  if (N.ser) return icYuru(c, dt);
  N.t = Math.min(1, N.t + dt / N.s); if (N.t >= 1) N.gec += dt; const K = T.K.S[N.i].K, w = AZ < 1 ? .5 : 1 - Math.exp(-N.gec / 7), p = K[0].map((v, i) => lerp(v, K[1][i], w)); g.aspect = c.aspect; kadraj(g, p, K[2], dik ? 0 : -.26, dik ? .30 : -.02, K[3] * (dik ? .95 : 1)); const e = N.t * N.t * N.t * (N.t * (N.t * 6 - 15) + 10);
  if (N.t < 1) { c.position.lerpVectors(N.p0, g.position, e); c.quaternion.slerpQuaternions(N.q0, g.quaternion, e); c.fov = lerp(N.f0, g.fov, e); } else { c.position.copy(g.position); c.quaternion.copy(g.quaternion); c.fov = g.fov; }
  if (N.bx || N.by) { eu.setFromQuaternion(c.quaternion, 'YXZ'); c.quaternion.setFromEuler(eu.set(clamp(eu.x + N.by, -1.35, 1.5), eu.y + N.bx, 0, 'YXZ')); } c.fov = clamp(c.fov * (.45 + .55 * T.uz), 18, 84); c.updateProjectionMatrix();
}
const _icE = new THREE.Euler();
// Serbest yürüyüş: W A S D ya da dokunulan yere doğru, insan hızında
const IC_ENGEL = [[15.9, 15.9, 3.4], [-15.9, 15.9, 3.4], [15.9, -15.9, 3.4], [-15.9, -15.9, 3.4]], IC_DAIRE = [...[-1, 1].flatMap(a => [-1, 1].flatMap(b => [[a * 14.85, b * 6.48, 1.35], [a * 12.1, b * 12.1, 1.3]])), [-8.4, -19.4, 1.1], [-4.3, -26.7, .8], [4.3, -26.7, .8]];
function icIt(p) {
  p.x = clamp(p.x, -28.2, 28.2); p.z = clamp(p.z, -27.2, 27.6); for (const [x, z, r] of IC_ENGEL) { const a = p.x - x, b = p.z - z; if (Math.abs(a) < r && Math.abs(b) < r) { if (r - Math.abs(a) < r - Math.abs(b)) p.x = x + Math.sign(a) * r; else p.z = z + Math.sign(b) * r; } } if (p.x > 5.6 && p.x < 8.2 && p.z < -19.7) { const L = [p.x - 5.6, 8.2 - p.x, -19.7 - p.z], i = L.indexOf(Math.min(...L)); if (i === 2) p.z = -19.7; else p.x = i ? 8.2 : 5.6; } for (const [x, z, r] of IC_DAIRE) { const a = p.x - x, b = p.z - z, u = Math.hypot(a, b); if (u < r && u > 1e-4) { p.x = x + a / u * r; p.z = z + b / u * r; } }
}
function icSerbest() { const T = O.tarih, N = T.ic; if (N.ser) return N.ser; const e = _icE.setFromQuaternion(KAM.quaternion, 'YXZ'); tarihOynat(false); return N.ser = { p: KAM.position.clone(), yaw: e.y, pit: e.x, vx: 0, vz: 0, hd: null, dur: 0 }; }
function icYuru(c, dt) {
  const T = O.tarih, S = T.ic.ser, i = (TUS.KeyW ? 1 : 0) - (TUS.KeyS ? 1 : 0), y = (TUS.KeyD ? 1 : 0) - (TUS.KeyA ? 1 : 0), s = Math.sin(S.yaw), k = Math.cos(S.yaw); let vx = 0, vz = 0; if (i || y) { S.hd = null; const l = 2.6 / Math.hypot(i, y); vx = (-s * i + k * y) * l; vz = (-k * i - s * y) * l; } else if (S.hd) { const a = S.hd.x - S.p.x, b = S.hd.z - S.p.z, u = Math.hypot(a, b), v = Math.min(3, u * 1.4); if (u < .12 || S.dur > .8) S.hd = null; else { vx = a / u * v; vz = b / u * v; } }
  S.vx = damp(S.vx, vx, 5, dt); S.vz = damp(S.vz, vz, 5, dt); const x0 = S.p.x, z0 = S.p.z; S.p.x += S.vx * dt; S.p.z += S.vz * dt; icIt(S.p); S.dur = S.hd && Math.hypot(S.p.x - x0, S.p.z - z0) < dt * .25 ? S.dur + dt : 0; S.p.y = damp(S.p.y, 1.68, 1.6, dt); const h = IC_U.uIcH.value; h.z = damp(h.z, S.hd ? 1 : 0, 5, dt);
  c.position.copy(S.p); c.quaternion.setFromEuler(_icE.set(S.pit, S.yaw, 0, 'YXZ')); c.fov = damp(c.fov, clamp((c.aspect < 1 ? 74 : 62) * (.45 + .55 * T.uz), 18, 84), 5, dt); c.updateProjectionMatrix();
}
function icBak(dx, dy) { const N = O.tarih.ic; if (!N?.icte) return; const k = KAM.fov * RAD / innerHeight * 1.15; if (N.ser) { N.ser.yaw += dx * k; N.ser.pit = clamp(N.ser.pit + dy * k, -1.35, 1.5); } else { N.bx += dx * k; N.by += dy * k; } }
// Yere dokununca oraya yürünür
function icDokun(x, y) { const N = O.tarih.ic; if (!N?.icte) return; const d = new V3(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2, .5).unproject(KAM).sub(KAM.position).normalize(); if (d.y > -.02) return; const t = -KAM.position.y / d.y, p = KAM.position.clone().addScaledVector(d, Math.min(t, 40)); icIt(p); const S = icSerbest(); S.hd = p; S.dur = 0; IC_U.uIcH.value.set(p.x, p.z, 0); }
