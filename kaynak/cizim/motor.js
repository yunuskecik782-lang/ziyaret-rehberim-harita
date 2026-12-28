"use strict";
/* Üç boyutlu modelden ince çizgi resim.
   Yapı metre ölçüsüyle kurulur (yapilar.js), buradan perspektifle bakılır: her noktada en öndeki yüzey bulunur, yüzeylerin birleştiği yer çizgi olur,
   arkada kalan çizgi atılır, ışık almayan yer hafif gölge olur. Sonuç bir SVG'dir: birkaç dolgu ve birkaç çizgi kümesi. Düşey çizgiler resimde de düşey kalır. */
const TAU = Math.PI * 2, R = 14, KEN = 150, UST = 142, ALT = 26, W = 2 * KEN * R, H = (UST + ALT) * R; // R: bir resim birimindeki nokta sayısı
const boy3 = (a) => Math.hypot(a[0], a[1], a[2]) || 1, bir = (a) => { const l = boy3(a); return [a[0] / l, a[1] / l, a[2] / l]; };
const carp = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], ic = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

class Sahne {
  constructor() { this.m = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0]; this.yg = []; this.k = []; this.n = []; this.e = []; this.et = [{ ton: "bos" }]; this.dz = new Map(); this.cz = []; this.lk = []; this.is = []; this.ton = "tas"; this.hf = 0; this.inc = 0; this.ns = 0; this.nsay = 0; this.o = []; this.pc = [null]; this.pa = 0; this.pl = []; }
  /* f, (x, y, z) noktasında, r kadar dönmüş (y ekseni) ve s kat büyütülmüş yerel düzende çizer */
  yer(x, y, z, r, f, s = 1) { const c = Math.cos(r) * s, q = Math.sin(r) * s; return this.kat([c, 0, q, x, 0, s, 0, y, -q, 0, c, z], f); }
  egim(ax, rx, f) { const c = Math.cos(rx), q = Math.sin(rx); return this.kat(ax === "x" ? [1, 0, 0, 0, 0, c, -q, 0, 0, q, c, 0] : [c, -q, 0, 0, q, c, 0, 0, 0, 0, 1, 0], f); }
  olcek(sx, sy, sz, f) { return this.kat([sx, 0, 0, 0, 0, sy, 0, 0, 0, 0, sz, 0], f); }
  kat(b, f) { const a = this.m, o = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) o.push(a[i * 4] * b[j] + a[i * 4 + 1] * b[4 + j] + a[i * 4 + 2] * b[8 + j] + (j === 3 ? a[i * 4 + 3] : 0)); this.yg.push(a); this.m = o; try { return f(this); } finally { this.m = this.yg.pop(); } }
  /* f'nin kurduğu her şey bir parçadır (tur: kubbe, minare, blok…); iç içe parçalar üstünü bilir. Çizimi değiştirmez, yalnızca dokunulan bölümler (bolum.js) bundan seçilir */
  parca(tur, f) { const e = this.pa; this.pc.push({ tur, ust: e }); this.pa = this.pc.length - 1; try { return f(this); } finally { this.pa = e; } }
  tonla(t, f) { const e = this.ton; this.ton = t; try { return f(this); } finally { this.ton = e; } }
  /* çevre: arkada kalan evler ve ağaçlar daha soluk çizilir */
  hafif(f) { const e = this.hf; this.hf = 1; try { return f(this); } finally { this.hf = e; } }
  /* küçük parçalar: dış çizgisi de ince */
  ince(f) { const e = this.inc; this.inc = 1; try { return f(this); } finally { this.inc = e; } }
  d(p) { const m = this.m; return [m[0] * p[0] + m[1] * p[1] + m[2] * p[2] + m[3], m[4] * p[0] + m[5] * p[1] + m[6] * p[2] + m[7], m[8] * p[0] + m[9] * p[1] + m[10] * p[2] + m[11]]; }
  yon(p) { const m = this.m; return bir([m[0] * p[0] + m[1] * p[1] + m[2] * p[2], m[4] * p[0] + m[5] * p[1] + m[6] * p[2], m[8] * p[0] + m[9] * p[1] + m[10] * p[2]]); }
  etiket(o) { if (this.hf) o.hafif = 1; if (this.inc) o.ince = 1; if (this.disi) o.dis = 1; this.et.push(o); return this.et.length - 1; }
  /* Aynı düzlemdeki parçalar tek yüzey sayılır, aralarına çizgi çekilmez. disi: kareyi büyütmeyen çevre; yatay yüzü (kara) ufukta soluk biter */
  duzlem(n, p, ton) {
    if (n[0] < -1e-6 || (Math.abs(n[0]) < 1e-6 && (n[1] < -1e-6 || (Math.abs(n[1]) < 1e-6 && n[2] < 0)))) n = [-n[0], -n[1], -n[2]];
    const u = ic(n, p), a = Math.round(u / 2); for (const b of [a, a - 1, a + 1]) { const l = this.dz.get(b); if (l) for (const q of l) if (q.t === ton && q.h === this.hf && q.c === this.inc && q.d === !!this.disi && Math.abs(q.u - u) < .035 && ic(q.n, n) > .99996) return q.e; }
    const yat = Math.abs(n[1]) > .99, e = this.etiket({ ton, yat, kara: yat && !!this.disi }), q = { n, u, t: ton, e, h: this.hf, c: this.inc, d: !!this.disi }; let l = this.dz.get(a); if (!l) this.dz.set(a, l = []); l.push(q); return e;
  }
  /* çevre ögeleri (ev, ağaç) numaralanır: resmin dışına taşan öge bütünüyle atılır, yarım kalmaz */
  oge(f) { const e = this.ns; if (!e) this.ns = ++this.nsay; try { return f(this); } finally { this.ns = e; } }
  ucgen(a, b, c, e, na, nb, nc) { this.o.push(this.ns); this.pl.push(this.pa); this.k.push(...a, ...b, ...c); this.n.push(...na, ...nb, ...nc); this.e.push(e); }
  /* Düz çokgen (dışbükey), yerel köşelerle */
  yuz(P, ton = this.ton, e) { const Q = P.map((p) => this.d(p)); let n = [0, 0, 0]; for (let i = 1; i + 1 < Q.length; i++) { const c = carp([Q[i][0] - Q[0][0], Q[i][1] - Q[0][1], Q[i][2] - Q[0][2]], [Q[i + 1][0] - Q[0][0], Q[i + 1][1] - Q[0][1], Q[i + 1][2] - Q[0][2]]); n = [n[0] + c[0], n[1] + c[1], n[2] + c[2]]; } if (boy3(n) < 1e-9) return e; n = bir(n); e ??= this.duzlem(n, Q[0], ton); for (let i = 1; i + 1 < Q.length; i++) this.ucgen(Q[0], Q[i], Q[i + 1], e, n, n, n); return e; }
  /* Profil döndürme: pr [[yarıçap, yükseklik]…]; duz: çokgen yüzlü; kırık açısı büyük yerlerde yüzey bölünür */
  torna(...a) { return this.parca("torna", () => this.torna0(...a)); }
  torna0(x, y, z, pr, seg, o = {}) {
    const a0 = o.a0 ?? 0, a1 = o.a1 ?? TAU, ton = o.ton ?? this.ton, N = []; let E = null, once = null;
    for (let i = 0; i + 1 < pr.length; i++) { const [r0, h0] = pr[i], [r1, h1] = pr[i + 1], l = Math.hypot(r1 - r0, h1 - h0); N.push(l < 1e-6 ? null : [(h1 - h0) / l, -(r1 - r0) / l]); }
    for (let i = 0; i + 1 < pr.length; i++) {
      const n = N[i]; if (!n) continue; const yumusak = once && once[0] * n[0] + once[1] * n[1] > (o.kir ?? .82), sonra = N[i + 1], ys = sonra && sonra[0] * n[0] + sonra[1] * n[1] > (o.kir ?? .82), ort = (a, b) => { const l = Math.hypot(a[0] + b[0], a[1] + b[1]); return [(a[0] + b[0]) / l, (a[1] + b[1]) / l]; };
      const n0 = yumusak ? ort(once, n) : n, n1 = ys ? ort(n, sonra) : n, [r0, h0] = pr[i], [r1, h1] = pr[i + 1]; if (!yumusak || !E) E = o.duz ? Array.from({ length: seg }, () => this.etiket({ ton })) : [this.etiket({ ton })]; once = n;
      for (let k = 0; k < seg; k++) {
        const t0 = a0 + ((a1 - a0) * k) / seg, t1 = a0 + ((a1 - a0) * (k + 1)) / seg, tm = (t0 + t1) / 2, P = (r, h, t) => this.d([x + r * Math.cos(t), y + h, z + r * Math.sin(t)]), Y = (q, t) => this.yon([q[0] * Math.cos(o.duz ? tm : t), q[1], q[0] * Math.sin(o.duz ? tm : t)]);
        const A = P(r0, h0, t0), B = P(r0, h0, t1), C = P(r1, h1, t1), D = P(r1, h1, t0), nA = Y(n0, t0), nB = Y(n0, t1), nC = Y(n1, t1), nD = Y(n1, t0), e = E[o.duz ? k : 0]; if (r0 > 1e-4) this.ucgen(A, B, D, e, nA, nB, nD); if (r1 > 1e-4) this.ucgen(B, C, D, e, nB, nC, nD);
      }
    }
    return this;
  }
  /* Taban ortası (x, y, z) olan kutu; dört yüzünün cephe düzenini döndürür */
  blok(...a) { return this.parca("blok", () => this.blok0(...a)); }
  blok0(x, y, z, w, h, d, o = {}) {
    const a = x - w / 2, b = x + w / 2, c = z - d / 2, e = z + d / 2, f = y + h, t = o.ton ?? this.ton;
    this.yuz([[a, y, e], [b, y, e], [b, f, e], [a, f, e]], t); this.yuz([[b, y, c], [a, y, c], [a, f, c], [b, f, c]], t); this.yuz([[b, y, e], [b, y, c], [b, f, c], [b, f, e]], t); this.yuz([[a, y, c], [a, y, e], [a, f, e], [a, f, c]], t);
    if (o.ust !== null) this.yuz([[a, f, e], [b, f, e], [b, f, c], [a, f, c]], o.ust ?? t); if (o.alt) this.yuz([[a, y, e], [b, y, e], [b, y, c], [a, y, c]], t);
    return { on: this.cephe([a, y, e], [b, y, e], h), arka: this.cephe([b, y, c], [a, y, c], h), sag: this.cephe([b, y, e], [b, y, c], h), sol: this.cephe([a, y, c], [a, y, e], h) };
  }
  /* Cephe düzeni: dışarıdan bakınca soldan sağa u, yukarı v, dışarı d (metre). Dünya noktası verir; o anki yerel düzen saklanır */
  cephe(A, B, h) { const m = this.m, L = Math.hypot(B[0] - A[0], B[2] - A[2]), u = [(B[0] - A[0]) / L, (B[2] - A[2]) / L], S = this; return { en: L, boy: h, m, p: (a, b, d = 0) => S.dm(m, [A[0] + u[0] * a - u[1] * d, A[1] + b, A[2] + u[1] * a + u[0] * d]) }; }
  silindir(x, y, z, r, a0 = 0, h = 0) { const m = this.m, S = this; return { en: TAU * r, boy: h, egri: 1, m, p: (a, b, d = 0) => { const t = a0 - a / r; return S.dm(m, [x + (r + d) * Math.cos(t), y + b, z + (r + d) * Math.sin(t)]); } }; }
  dm(m, p) { const e = this.m; this.m = m; const o = this.d(p); this.m = e; return o; }
  /* Yüzeye çizilen çizgi (yerel ya da dünya noktaları). k: 2 orta, 3 ince, 4 çok ince; aile: aynı ailedeki sık çizgiler seyreltilir */
  cizgi(P, k = 3, o = {}) { this.cz.push({ P: o.dunya ? P : P.map((p) => this.d(p)), k: this.hf && k !== 5 ? 6 : k, ns: this.ns, ...o }); return this; }
  leke(P, ton, o = {}) { this.lk.push({ P: o.dunya ? P : P.map((p) => this.d(p)), ton: this.hf ? "soluk" : ton, ns: this.ns, ...o }); return this; }
  /* Bakana dönük küçük işaret (alem, yaprak gibi): c noktasının çevresinde metreyle 2B çizgi */
  isaret(c, C, k = 3, o = {}) { this.is.push({ c: o.dunya ? c : this.d(c), C, k, pa: this.pa, ...o }); return this; }
}

/* ——— Çizgi sadeleştirme ——— */
function sade(P, t) { // Douglas-Peucker; P: [[x, y]…]
  const n = P.length; if (n < 3) return P; const tut = new Uint8Array(n), Y = [[0, n - 1]]; tut[0] = tut[n - 1] = 1; const t2 = t * t;
  while (Y.length) { const [a, b] = Y.pop(); if (b - a < 2) continue; const [ax, ay] = P[a], dx = P[b][0] - ax, dy = P[b][1] - ay, L = dx * dx + dy * dy; let en = -1, k = 0; for (let i = a + 1; i < b; i++) { const px = P[i][0] - ax, py = P[i][1] - ay, s = L ? Math.max(0, Math.min(1, (px * dx + py * dy) / L)) : 0, ex = px - s * dx, ey = py - s * dy, d = ex * ex + ey * ey; if (d > en) { en = d; k = i; } } if (en > t2) { tut[k] = 1; Y.push([a, k], [k, b]); } }
  return P.filter((_, i) => tut[i]);
}
const orta = (P, kapali) => { const o = kapali ? [] : [P[0]]; for (let i = 0; i + 1 < P.length; i++) o.push([(P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2]); if (kapali) o.push(o[0]); else o.push(P[P.length - 1]); return o; };
const kapaliSade = (P, t) => { let k = 0, en = -1; for (let i = 1; i < P.length - 1; i++) { const d = (P[i][0] - P[0][0]) ** 2 + (P[i][1] - P[0][1]) ** 2; if (d > en) { en = d; k = i; } } return [...sade(P.slice(0, k + 1), t), ...sade(P.slice(k), t).slice(1)]; };

/* Maskenin kenarı: kapalı halkalar, nokta (piksel köşesi) ölçüsünde */
function halkalar(M, w, h, enAz) {
  const gor = new Uint8Array((w + 1) * (h + 1)), H = [], dolu = (x, y) => x >= 0 && y >= 0 && x < w && y < h && M[y * w + x];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (!M[y * w + x] || dolu(x, y - 1) || gor[y * (w + 1) + x]) continue; // üst kenarı açık dolu piksel: buradan sağa doğru yürü, dolu taraf sağda kalsın
    let cx = x, cy = y, yon = 0; const P = [[cx, cy]]; let alan = 0;
    do { if (yon === 0) gor[cy * (w + 1) + cx] = 1; const nx = cx + (yon === 0 ? 1 : yon === 2 ? -1 : 0), ny = cy + (yon === 1 ? 1 : yon === 3 ? -1 : 0); alan += cx * ny - nx * cy; cx = nx; cy = ny; P.push([cx, cy]);
      const sol = yon === 0 ? dolu(cx, cy - 1) : yon === 1 ? dolu(cx, cy) : yon === 2 ? dolu(cx - 1, cy) : dolu(cx - 1, cy - 1), sag = yon === 0 ? dolu(cx, cy) : yon === 1 ? dolu(cx - 1, cy) : yon === 2 ? dolu(cx - 1, cy - 1) : dolu(cx, cy - 1);
      if (sol) yon = (yon + 3) & 3; else if (!sag) yon = (yon + 1) & 3; } while (cx !== x || cy !== y || yon !== 0);
    if (Math.abs(alan) / 2 >= enAz) H.push(P);
  }
  return H;
}

/* ——— Resim ——— */
function cek(S, o) {
  const { goz, bak, isik = [.6, .92, .52], ton = {}, tas = .16, kaba = 1 } = o, ile = bir([bak[0] - goz[0], 0, bak[2] - goz[2]]), sag = [-ile[2], 0, ile[0]], nT = S.e.length;
  const L = bir([sag[0] * isik[0] - ile[0] * isik[2], isik[1], sag[2] * isik[0] - ile[2] * isik[2]]); // ışık bakana göre: sağ, yukarı, bakana doğru
  const kam = (p) => { const x = p[0] - goz[0], y = p[1] - goz[1], z = p[2] - goz[2]; return [x * sag[0] + z * sag[2], y, x * ile[0] + z * ile[2]]; };
  /* sığdır: zemin ve kenar parçaları dışında her şey kareye girer */
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; const disi = (e) => S.et[e].ton === "zemin" || S.et[e].dis;
  const olc = (p) => { const q = kam(p); if (q[2] < .5) return; const x = q[0] / q[2], y = q[1] / q[2]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }; if (o.cer) o.cer.forEach(olc); // cer: kareye sığacak yeri elle veren noktalar
  else for (let i = 0; i < nT; i++) if (!disi(S.e[i])) for (let j = 0; j < 9; j += 3) { const q = kam([S.k[i * 9 + j], S.k[i * 9 + j + 1], S.k[i * 9 + j + 2]]); if (q[2] < .5) continue; const x = q[0] / q[2], y = q[1] / q[2]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  const en = o.en ?? 206, boy = o.boy ?? 122, F = Math.min(en / (x1 - x0), boy / (y1 - y0)) * (o.buyut ?? 1), ox = -(x0 + x1) / 2 * F + (o.kx ?? 0), oy = (o.taban ?? 6) + y0 * F; // taban: en öndeki dip çizgisinin resimdeki yeri
  const izdus = (p) => { const q = kam(p); return q[2] < .3 ? null : [(q[0] / q[2] * F + ox + KEN) * R, (UST + oy - q[1] / q[2] * F) * R, 1 / q[2]]; };
  const at = new Set(); for (let i = 0; i < nT; i++) if (S.o[i] && !at.has(S.o[i])) for (let j = 0; j < 9; j += 3) { const q = izdus([S.k[i * 9 + j], S.k[i * 9 + j + 1], S.k[i * 9 + j + 2]]); if (!q || q[0] < (KEN - 111) * R || q[0] > (KEN + 111) * R || q[1] > H - 1 * R) { at.add(S.o[i]); break; } }
  const B = new Float32Array(W * H), E = new Int32Array(W * H), PB = new Int32Array(W * H), I = new Float32Array(W * H);
  /* gölge haritası: ışıktan bakınca en yakın yüzey */
  const lx = bir(carp([0, 1, 0], L)), ly = carp(L, lx), GN = 2600; let gx0 = 1e9, gx1 = -1e9, gy0 = 1e9, gy1 = -1e9; const lu = new Float32Array(nT * 9);
  for (let i = 0; i < nT * 3; i++) { const p = [S.k[i * 3], S.k[i * 3 + 1], S.k[i * 3 + 2]], a = ic(p, lx), b = ic(p, ly), c = ic(p, L); lu[i * 3] = a; lu[i * 3 + 1] = b; lu[i * 3 + 2] = c; if (!disi(S.e[(i / 3) | 0])) { if (a < gx0) gx0 = a; if (a > gx1) gx1 = a; if (b < gy0) gy0 = b; if (b > gy1) gy1 = b; } }
  if (Array.isArray(o.golge)) { gx0 = gy0 = 1e9; gx1 = gy1 = -1e9; for (const p of o.golge) { const a = ic(p, lx), b = ic(p, ly); gx0 = Math.min(gx0, a); gx1 = Math.max(gx1, a); gy0 = Math.min(gy0, b); gy1 = Math.max(gy1, b); } } // golge: uzun yapıda gölgenin düştüğü yeri elle veren noktalar
  const gs = GN / Math.max(gx1 - gx0, gy1 - gy0, 1), GB = new Float32Array(GN * GN).fill(-1e9);
  const tara = (ax, ay, aw, bx, by, bw, cx, cy, cw, w, h, f) => { const al = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay); if (Math.abs(al) < 1e-9) return; const yA = Math.max(0, Math.ceil(Math.min(ay, by, cy) - .5)), yB = Math.min(h - 1, Math.floor(Math.max(ay, by, cy) - .5)), dwx = ((bw - aw) * (cy - ay) - (cw - aw) * (by - ay)) / al, dwy = ((cw - aw) * (bx - ax) - (bw - aw) * (cx - ax)) / al;
    for (let y = yA; y <= yB; y++) { const q = y + .5; let sL = 1e9, sR = -1e9; const kes = (px, py, rx, ry) => { if ((py <= q) !== (ry <= q)) { const s = px + ((q - py) / (ry - py)) * (rx - px); if (s < sL) sL = s; if (s > sR) sR = s; } }; kes(ax, ay, bx, by); kes(bx, by, cx, cy); kes(cx, cy, ax, ay); const xA = Math.max(0, Math.ceil(sL - .5)), xB = Math.min(w - 1, Math.floor(sR - .5)); let v = aw + (xA + .5 - ax) * dwx + (q - ay) * dwy; for (let x = xA; x <= xB; x++, v += dwx) f(y * w + x, v, x + .5, q); } };
  if (o.golge !== 0) for (let i = 0; i < nT; i++) { if (S.et[S.e[i]].golgesiz || at.has(S.o[i])) continue; const j = i * 9, u = (k) => (lu[j + k * 3] - gx0) * gs, v = (k) => (lu[j + k * 3 + 1] - gy0) * gs; tara(u(0), v(0), lu[j + 2], u(1), v(1), lu[j + 5], u(2), v(2), lu[j + 8], GN, GN, (k, w) => { if (w > GB[k]) GB[k] = w; }); }
  /* yüzeyler */
  for (let i = 0; i < nT; i++) {
    if (at.has(S.o[i])) continue; const j = i * 9, V = [0, 3, 6].map((k) => ({ p: [S.k[j + k], S.k[j + k + 1], S.k[j + k + 2]], n: [S.n[j + k], S.n[j + k + 1], S.n[j + k + 2]] })), a = V[0].p, b = V[1].p, c = V[2].p; let n = carp([b[0] - a[0], b[1] - a[1], b[2] - a[2]], [c[0] - a[0], c[1] - a[1], c[2] - a[2]]); if (ic(n, [goz[0] - a[0], goz[1] - a[1], goz[2] - a[2]]) < 0) n = [-n[0], -n[1], -n[2]];
    for (const q of V) { const s = ic(q.n, n) < 0 ? -1 : 1; q.i = ic(q.n, L) * s; q.k = kam(q.p); } let P = V; // yakın düzlemle kes
    if (V.some((q) => q.k[2] < .5)) { P = []; for (let k = 0; k < 3; k++) { const u = V[k], v = V[(k + 1) % 3]; if (u.k[2] >= .5) P.push(u); if ((u.k[2] >= .5) !== (v.k[2] >= .5)) { const t = (.5 - u.k[2]) / (v.k[2] - u.k[2]); P.push({ i: u.i + (v.i - u.i) * t, k: [0, 1, 2].map((m) => u.k[m] + (v.k[m] - u.k[m]) * t) }); } } if (P.length < 3) continue; }
    const Q = P.map((q) => [(q.k[0] / q.k[2] * F + ox + KEN) * R, (UST + oy - q.k[1] / q.k[2] * F) * R, 1 / q.k[2], q.i]), e = S.e[i];
    for (let k = 1; k + 1 < Q.length; k++) { const [p, q, r] = [Q[0], Q[k], Q[k + 1]], al = (q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1]); if (Math.abs(al) < 1e-9) continue; const dix = ((q[3] - p[3]) * (r[1] - p[1]) - (r[3] - p[3]) * (q[1] - p[1])) / al, diy = ((r[3] - p[3]) * (q[0] - p[0]) - (q[3] - p[3]) * (r[0] - p[0])) / al; tara(p[0], p[1], p[2], q[0], q[1], q[2], r[0], r[1], r[2], W, H, (m, w, x, y) => { if (w > B[m] * 1.00001) { B[m] = w; E[m] = e; PB[m] = S.pl[i]; I[m] = p[3] + (x - p[0]) * dix + (y - p[1]) * diy; } }); }
  }
  /* kırıntı yüzeyleri komşusuna kat */
  { const gor = new Uint8Array(W * H), yg = new Int32Array(W * H); for (let i = 0; i < W * H; i++) { if (gor[i]) continue; const e = E[i]; let a = 0, b = 0; yg[b++] = i; gor[i] = 1; while (a < b) { const p = yg[a++], x = p % W; if (x && !gor[p - 1] && E[p - 1] === e) { gor[p - 1] = 1; yg[b++] = p - 1; } if (x < W - 1 && !gor[p + 1] && E[p + 1] === e) { gor[p + 1] = 1; yg[b++] = p + 1; } if (p >= W && !gor[p - W] && E[p - W] === e) { gor[p - W] = 1; yg[b++] = p - W; } if (p < W * H - W && !gor[p + W] && E[p + W] === e) { gor[p + W] = 1; yg[b++] = p + W; } }
    if (b < 26) { const say = new Map(); for (let k = 0; k < b; k++) for (const q of [yg[k] - 1, yg[k] + 1, yg[k] - W, yg[k] + W]) if (q >= 0 && q < W * H && E[q] !== e) say.set(q, 1); let en = null, c = new Map(); for (const q of say.keys()) c.set(E[q], (c.get(E[q]) || 0) + 1); let m = 0; for (const [k, v] of c) if (v > m) { m = v; en = k; } if (en !== null) { const q0 = [...say.keys()].find((q) => E[q] === en); for (let k = 0; k < b; k++) { E[yg[k]] = en; PB[yg[k]] = PB[q0]; B[yg[k]] = B[q0]; I[yg[k]] = I[q0]; } } } } }

  /* ışık: 0 aydınlık, 1 gölge, 2 koyu gölge */
  const T = new Uint8Array(W * H), hx = (x) => ((x + .5) / R - KEN - ox) / F, hy = (y) => (UST + oy - (y + .5) / R) / F, et = S.et, tonu = et.map((q) => q.ton);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, e = E[i]; if (!e) continue; const z = 1 / B[i], a = hx(x) * z, b = hy(y) * z, p = [goz[0] + sag[0] * a + ile[0] * z, goz[1] + b, goz[2] + sag[2] * a + ile[2] * z]; let g = I[i] < tas ? 1 : 0;
    if (!g && o.golge !== 0) { const k = .1 + .1 / Math.max(.2, I[i]), u = Math.round((ic(p, lx) - gx0) * gs - .5), v = Math.round((ic(p, ly) - gy0) * gs - .5); if (u >= 0 && v >= 0 && u < GN && v < GN && GB[v * GN + u] > ic(p, L) + k + 1.6 / gs) g = 1; }
    if (g && I[i] < -.42) g = 2; T[i] = g;
  }

  /* ——— yüzey sınırları ——— */
  const sus = (e) => !e || tonu[e] === "zemin", tur = (p, q) => { // iki komşu nokta arasındaki sınır: 0 yok, 1 dış çizgi, 2 ön-arka, 3 kırık
    const a = E[p], b = E[q], t = tur0(p, q, a, b); if (!t) return 0; if (!et[a].kara !== !et[b].kara) { const o = et[a].kara ? b : a; if (!o || et[o].hafif) return 6; if (et[o].yat && Math.abs(1 / B[p] - 1 / B[q]) < .6) return 0; } const u = B[p] >= B[q] ? et[a] : et[b]; return u.hafif || (t < 3 && ((a && et[a].hafif && sus(b)) || (b && et[b].hafif && sus(a)))) ? 6 : u.ince ? 3 : t; }, tur0 = (p, q, a, b) => { if (a === b) { const za = 1 / B[p], zb = 1 / B[q]; return a && !sus(a) && Math.abs(za - zb) > 1.4 + za * .004 ? 2 : 0; } if (sus(a) && sus(b)) return 0; if (!a || !b) return et[a || b].cizgisiz ? 0 : 1; if (et[a].cizgisiz && et[b].cizgisiz) return 0;
    const za = 1 / B[p], zb = 1 / B[q]; if (Math.abs(za - zb) < .3) return sus(a) || sus(b) ? 2 : 3; const y = q - p, a2 = p - y, b2 = q + y, da = a2 >= 0 && E[a2] === a ? za - 1 / B[a2] : 0, db = b2 < W * H && E[b2] === b ? zb - 1 / B[b2] : 0; if (Math.abs(za + da - zb) < .35 || Math.abs(zb + db - za) < .35) return sus(a) || sus(b) ? 2 : 3;
    return sus(a) || sus(b) ? 1 : 2; };
  const W1 = W + 1, YA = new Uint8Array(W1 * (H + 1)), DU = new Uint8Array(W1 * (H + 1)); // YA: (x,y)-(x+1,y) yatay çatlak, DU: (x,y)-(x,y+1) düşey çatlak
  for (let y = 1; y < H; y++) for (let x = 1; x < W; x++) { const i = y * W + x; if (E[i] || E[i - W]) { YA[y * W1 + x] = tur(i - W, i); } if (E[i] || E[i - 1]) DU[y * W1 + x] = tur(i - 1, i); }
  const kol = (x, y) => { const o = [], k = y * W1 + x; let t; if ((t = YA[k])) o.push([0, t]); if ((t = DU[k])) o.push([1, t]); if (x && (t = YA[k - 1])) o.push([2, t]); if (y && (t = DU[k - W1])) o.push([3, t]); return o; };
  const DX = [1, 0, -1, 0], DY = [0, 1, 0, -1], al = (x, y, d) => (d === 0 ? YA[y * W1 + x] : d === 1 ? DU[y * W1 + x] : d === 2 ? YA[y * W1 + x - 1] : DU[(y - 1) * W1 + x]), sil = (x, y, d) => { if (d === 0) YA[y * W1 + x] = 0; else if (d === 1) DU[y * W1 + x] = 0; else if (d === 2) YA[y * W1 + x - 1] = 0; else DU[(y - 1) * W1 + x] = 0; };
  const dugum = new Uint8Array(W1 * (H + 1)); for (let y = 0; y <= H; y++) for (let x = 0; x <= W; x++) { const k = y * W1 + x; if (!YA[k] && !DU[k] && !(x && YA[k - 1]) && !(y && DU[k - W1])) continue; const c = kol(x, y); if (c.length !== 2 || c[0][1] !== c[1][1]) dugum[k] = 1; }
  let zin = []; const yuru = (x, y, d) => { const t = al(x, y, d), P = [[x, y]]; for (;;) { sil(x, y, d); x += DX[d]; y += DY[d]; P.push([x, y]); if (dugum[y * W1 + x]) break; const c = kol(x, y); if (!c.length) break; d = c[0][0]; } return { t, P }; };
  for (let y = 0; y <= H; y++) for (let x = 0; x <= W; x++) if (dugum[y * W1 + x]) for (const [d] of kol(x, y)) if (al(x, y, d)) zin.push(yuru(x, y, d));
  for (let y = 0; y <= H; y++) for (let x = 0; x <= W; x++) while (YA[y * W1 + x]) zin.push(yuru(x, y, 0));
  /* düğümde düz devam eden çizgileri birleştir */
  { const uc = new Map(), an = (p) => p[1] * W1 + p[0], yonu = (P, son) => { const n = P.length, k = Math.min(9, n - 1), a = son ? P[n - 1] : P[0], b = son ? P[n - 1 - k] : P[k], l = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; return [(a[0] - b[0]) / l, (a[1] - b[1]) / l]; };
    zin.forEach((z, i) => { z.i = i; if (an(z.P[0]) === an(z.P[z.P.length - 1])) return; for (const s of [0, 1]) { const k = an(s ? z.P[z.P.length - 1] : z.P[0]); let l = uc.get(k); if (!l) uc.set(k, l = []); l.push({ z, s, y: yonu(z.P, s) }); } });
    const es = new Map(); for (const l of uc.values()) { const c = []; for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) if (l[i].z !== l[j].z && l[i].z.t === l[j].z.t) { const d = l[i].y[0] * l[j].y[0] + l[i].y[1] * l[j].y[1]; if (d < -.93) c.push([d, l[i], l[j]]); } c.sort((a, b) => a[0] - b[0]); const kul = new Set(); for (const [, a, b] of c) { if (kul.has(a) || kul.has(b)) continue; kul.add(a); kul.add(b); es.set(a.z.i * 2 + a.s, b.z.i * 2 + b.s); es.set(b.z.i * 2 + b.s, a.z.i * 2 + a.s); } }
    const bit = new Set(), yeni = []; for (const z of zin) { if (bit.has(z.i)) continue; let bas = z.i * 2, g = 0; while (es.has(bas) && g++ < 4000) { const k = es.get(bas); if (k >> 1 === z.i) break; bas = k ^ 1; } let P = [], c = bas; const t = z.t; for (;;) { const i = c >> 1; if (bit.has(i)) break; bit.add(i); const q = zin[i].P, r = c & 1 ? q.slice().reverse() : q; P = P.length ? P.concat(r.slice(1)) : r.slice(); const s = c ^ 1; if (!es.has(s)) break; c = es.get(s); } yeni.push({ t, P }); } zin = yeni; }
  const Z = []; for (const { t, P } of zin) { const n = P.length, kap = n > 3 && P[0][0] === P[n - 1][0] && P[0][1] === P[n - 1][1]; if (n < (t === 3 ? 8 : t === 6 ? 7 : 5) * kaba) continue; const Q = kap ? kapaliSade(orta(P, 1), 1.05 * kaba) : sade(orta(P), 1.05 * kaba); Z.push({ k: t, P: Q }); }

  /* ——— yüzeye çizilen çizgiler: arkada kalan yeri atılır ——— */
  const pay = o.pay ?? .22, gorunur = (x, y, w, ek = 0) => { const a = x | 0, b = y | 0; if (a < 1 || b < 1 || a >= W - 1 || b >= H - 1) return false; const i = b * W + a, z = 1 / w, u = Math.min(B[i], B[i - 1], B[i + 1], B[i - W], B[i + W]); return z <= (u > 0 ? 1 / u : 1e9) + pay + ek; };
  const aile = new Map(), bas = (P, k) => { if (P.length > 1) { let l = 0; for (let i = 1; i < P.length; i++) l += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (l > .7 * R * kaba) Z.push({ k, P: sade(P, .85 * kaba) }); } };
  for (const c of S.cz) {
    if (at.has(c.ns)) continue; const Q = c.P.map(izdus); if (Q.some((q) => !q)) continue; if (c.enaz) { const xs = Q.map((q) => q[0]), ys = Q.map((q) => q[1]); if (Math.min(Math.max(...xs) - Math.min(...xs) + 1, 9e9) < c.enaz * R && !(c.k === 5 && Math.max(...ys) - Math.min(...ys) > c.enaz * R)) continue; } if (c.kapali) Q.push(Q[0]);
    if (c.aile) { const m = Q[c.orta ?? 0], l = aile.get(c.aile) || []; if (l.some((q) => Math.hypot(q[0] - m[0], q[1] - m[1]) < (c.ara ?? .95) * R)) continue; l.push(m); aile.set(c.aile, l); }
    let P = [], bos = 0; for (let i = 0; i + 1 < Q.length; i++) { const [ax, ay, aw] = Q[i], [bx, by, bw] = Q[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / 1.5)); for (let k = i ? 1 : 0; k <= n; k++) { const t = k / n, x = ax + (bx - ax) * t, y = ay + (by - ay) * t; if (gorunur(x, y, aw + (bw - aw) * t, c.pay)) { P.push([x, y]); bos = 0; } else if (P.length && ++bos > 3) { bas(P, c.k); P = []; } } } bas(P, c.k);
  }
  const isr = []; for (const c of S.is) { const q = izdus(c.c); if (!q || !gorunur(q[0], q[1] - 2, q[2], c.pay ?? .6)) continue; const s = q[2] * F * R * (c.s ?? 1); const L = c.C.map((P) => P.map(([x, y]) => [q[0] + x * s, q[1] - y * s])); isr.push({ pa: c.pa, L }); for (const P of L) Z.push({ k: c.k, P, oz: 1 }); }

  /* ——— lekeler: pencere, kapı, gölgelik ——— */
  const LK = {}; const lekele = (ton, P) => (LK[ton] ??= []).push(P);
  for (const c of S.lk) {
    if (at.has(c.ns)) continue; const Q = c.P.map(izdus); if (Q.some((q) => !q)) continue; const xs = Q.map((q) => q[0]), ys = Q.map((q) => q[1]), xa = Math.min(...xs), xb = Math.max(...xs), ya = Math.min(...ys), yb = Math.max(...ys); if (xb - xa < .34 * R || yb - ya < .5 * R) continue;
    const mx = Q.reduce((a, q) => a + q[0], 0) / Q.length, my = Q.reduce((a, q) => a + q[1], 0) / Q.length, mw = Q.reduce((a, q) => a + q[2], 0) / Q.length; let v = gorunur(mx, my, mw, c.pay) ? 1 : 0; for (const q of Q) if (gorunur(q[0] + (mx - q[0]) * .06, q[1] + (my - q[1]) * .06, q[2], c.pay)) v++;
    if (!v) continue; const tam = v === Q.length + 1; if (tam) { const P0 = Q.map((q) => [q[0], q[1]]), P = Q.length > 5 ? kapaliSade([...P0, P0[0]], .8).slice(0, -1) : P0; lekele(c.ton, P); if (c.k) Z.push({ k: c.k, P: [...P, P[0]] }); continue; }
    const X0 = Math.max(1, Math.floor(xa)), Y0 = Math.max(1, Math.floor(ya)), w = Math.min(W - 2, Math.ceil(xb)) - X0, h = Math.min(H - 2, Math.ceil(yb)) - Y0; if (w < 2 || h < 2) continue; const M = new Uint8Array(w * h); for (let i = 1; i + 1 < Q.length; i++) tara(Q[0][0] - X0, Q[0][1] - Y0, Q[0][2], Q[i][0] - X0, Q[i][1] - Y0, Q[i][2], Q[i + 1][0] - X0, Q[i + 1][1] - Y0, Q[i + 1][2], w, h, (m, d, x, y) => { if (gorunur(x + X0, y + Y0, d, c.pay)) M[m] = 1; });
    for (const P of halkalar(M, w, h, .5 * R * .6 * R)) { const K = kapaliSade(orta(P, 1), .8).map(([x, y]) => [x + X0, y + Y0]); lekele(c.ton, K); if (c.k) Z.push({ k: c.k, P: K }); }
  }
  /* dolgular */
  const maske = (f, enAz) => { const M = new Uint8Array(W * H); let v = 0; for (let i = 0; i < W * H; i++) if (f(i)) { M[i] = 1; v = 1; } return v ? halkalar(M, W, H, enAz * kaba * kaba).map((P) => kapaliSade(orta(P, 1), 1.6 * kaba)) : []; };
  const D = { kagit: maske((i) => E[i] && tonu[E[i]] !== "zemin", 60) };
  for (const t of new Set(tonu)) if (!["bos", "tas", "zemin"].includes(t)) D["t_" + t] = maske((i) => tonu[E[i]] === t, 70);
  D.golge = maske((i) => E[i] && T[i] > 0 && tonu[E[i]] !== "koyu" && !et[E[i]].isiksiz, 60); D.derin = maske((i) => E[i] && T[i] > 1 && tonu[E[i]] !== "koyu" && !et[E[i]].isiksiz, 80);
  return { Z, D, LK, F, izdus: (p) => { const q = izdus(p); return q && [q[0] / R - KEN, q[1] / R - UST]; }, ufuk: oy, ucgen: nT, nokta: { E, PB, et, isr, W, H } };
}

/* ——— Yazım: bütün noktalar 1/g birimlik ızgaraya oturur (g: 20, küçük boyda 6), komutlar göreli yazılır ——— */
const IZ = 20;
function yolYaz(L, kapali, g0 = IZ) {
  let d = "", bx = 0, by = 0; const iz = (v, s) => Math.round((v / R - s) * g0), s = (a) => (a < 0 ? "" + a : " " + a);
  for (const P of L) { const Q = P.map(([x, y]) => [iz(x, KEN), iz(y, UST)]); let [x, y] = Q[0], g = ""; const ilk = Q[0]; let son = Q.length; if (kapali && son > 2 && Q[son - 1][0] === ilk[0] && Q[son - 1][1] === ilk[1]) son--; for (let i = 1; i < son; i++) { const a = Q[i][0] - x, b = Q[i][1] - y; if (!a && !b) continue; g += !b ? `h${a}` : !a ? `v${b}` : `l${a}${s(b)}`; x = Q[i][0]; y = Q[i][1]; } if (!g) continue; g = g.replace(/l(-?\d+)( ?-?\d+)(?:l(-?\d+)( ?-?\d+))+/g, (m) => "l" + m.slice(1).replace(/l/g, " ").replace(/ -/g, "-")); d += (d ? `m${ilk[0] - bx}${s(ilk[1] - by)}` : `M${ilk[0]}${s(ilk[1])}`) + g + (kapali ? "z" : ""); if (kapali) { bx = ilk[0]; by = ilk[1]; } else { bx = x; by = y; } }
  return d;
}

/* ——— Dokunulan bölümler ——— L: bolum.js satırları. Her bölümün resimde kapladığı yer kapalı bir yol olur; kenar çizgisi içinde kalsın diye biraz genişler. Dönen: [yol noktaları, işaret noktası] */
function bolgeler(S, { E, PB, et, isr, W, H }, L) {
  const N = W * H, gor = (i) => E[i] && et[E[i]].ton !== "zemin" && !et[E[i]].hafif && !et[E[i]].kara, yuzeyNo = new Map(), sahibi = [0];
  /* bir işlevin torna ya da blok kullanmadan kurduğu her yüzey kendi başına bir parçadır: eksi numara alır, üstü o işlevdir */
  const kimlikBul = (i) => { const p = PB[i], t = p && S.pc[p].tur; if (t === "torna" || t === "blok") return p; const a = p * 1e6 + E[i]; let q = yuzeyNo.get(a); if (!q) { q = -sahibi.length; sahibi.push(p); yuzeyNo.set(a, q); } return q; };
  const KN = new Int32Array(N), kimlik = (i) => KN[i]; for (let i = 0; i < N; i++) if (gor(i)) KN[i] = kimlikBul(i);
  const kutu = new Map(), ust = (p, f) => { for (; p; p = p > 0 ? S.pc[p].ust : sahibi[-p]) f(p); }, mezar = (p) => { let e = false; ust(p, (u) => { if (u > 0 && S.pc[u].tur === "mezar") e = true; }); return e; };
  { const uc = new Map(); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (!gor(i)) continue; const p = kimlik(i); let q = uc.get(p); if (!q) uc.set(p, q = [x, y, x, y]); if (x < q[0]) q[0] = x; if (x > q[2]) q[2] = x; if (y > q[3]) q[3] = y; }
    for (const [p, b] of uc) ust(p, (u) => { const q = kutu.get(u); if (!q) kutu.set(u, b.slice()); else { q[0] = Math.min(q[0], b[0]); q[1] = Math.min(q[1], b[1]); q[2] = Math.max(q[2], b[2]); q[3] = Math.max(q[3], b[3]); } }); }
  const bx = (x) => x / R - KEN, by = (y) => y / R - UST, sahip = new Uint8Array(N), parca = new Map(); let sonuc = [];
  const icinde = (K, x, y) => { let c = false; for (let i = 0, j = K.length - 1; i < K.length; j = i++) if ((K[i][1] > y) !== (K[j][1] > y) && x < ((K[j][0] - K[i][0]) * (y - K[i][1])) / (K[j][1] - K[i][1]) + K[i][0]) c = !c; return c; };
  for (const once of [true, false]) L.forEach(([ad, , ...kural], n) => { // minareler öteki kutulardan önce ayrılır
    const kod = n + 1; for (const k of kural) {
      if (k.startsWith("minare") !== once || k === "alem") continue;
      const [tur, ...s] = k.split(" "), v = s.map(Number);
      if (tur === "#") { const K = []; for (let i = 0; i < v.length; i += 2) K.push([v[i], v[i + 1]]); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (!sahip[i] && gor(i) && !parca.has(kimlik(i)) && icinde(K, bx(x), by(y))) sahip[i] = kod; } continue; }
      const uyar = (p) => { const b = kutu.get(p); return b && (tur === "*" || (p > 0 && S.pc[p].tur === tur)) && (!v.length || (bx(b[0]) >= v[0] && by(b[1]) >= v[1] && bx(b[2]) <= v[2] && by(b[3]) <= v[3])); };
      for (const p of kutu.keys()) { if (parca.has(p)) continue; let e = 0; if (tur === "*") e = uyar(p) && !mezar(p); else ust(p, (u) => { if (uyar(u)) e = 1; }); if (e) parca.set(p, kod); }
    }
  });
  const ilk = (i) => sahip[i] || parca.get(kimlik(i)) || 0; for (let i = 0; i < N; i++) if (gor(i)) sahip[i] = ilk(i);
  /* alem gibi yalnızca çizgiden olan işaretler, altlarındaki bölüme katılır; "alem" kuralı onları ayrı bir bölüm yapar */
  const alemli = L.findIndex((b) => b.includes("alem")) + 1;
  for (const q of isr) { q.kod = 0; const [x, y] = q.L[0][0], X = Math.round(x), Y = Math.round(y); if (alemli && y < R * (UST - 90)) { q.kod = alemli; continue; } ust(q.pa, (u) => { q.kod = q.kod || parca.get(u) || 0; }); for (let d = 0; d < 40 && !q.kod; d++) if (X >= 0 && X < W && Y + d >= 0 && Y + d < H) q.kod = sahip[(Y + d) * W + X]; }
  L.forEach(([ad], n) => {
    const kod = n + 1, M = new Uint8Array(N); let var_ = 0; for (let i = 0; i < N; i++) if (sahip[i] === kod) { M[i] = 1; var_++; }
    const kalin = (r) => { const T = new Uint8Array(N); for (let y = 0; y < H; y++) { let s = -1e9; for (let x = 0; x < W; x++) { if (M[y * W + x]) s = x; if (x - s <= r) T[y * W + x] = 1; } s = 1e9; for (let x = W - 1; x >= 0; x--) { if (M[y * W + x]) s = x; if (s - x <= r) T[y * W + x] = 1; } } for (let x = 0; x < W; x++) { let s = -1e9; for (let y = 0; y < H; y++) { if (T[y * W + x]) s = y; M[y * W + x] = y - s <= r ? 1 : 0; } s = 1e9; for (let y = H - 1; y >= 0; y--) { if (T[y * W + x]) s = y; if (s - y <= r) M[y * W + x] = 1; } } };
    for (const q of isr) if (q.kod === kod) for (const P of q.L) for (let i = 0; i + 1 < P.length; i++) { const [a, b] = P[i], [c, d] = P[i + 1], m = Math.ceil(Math.hypot(c - a, d - b)) || 1; for (let k = 0; k <= m; k++) { const x = Math.round(a + ((c - a) * k) / m), y = Math.round(b + ((d - b) * k) / m); if (x >= 0 && y >= 0 && x < W && y < H && !M[y * W + x]) { M[y * W + x] = 1; var_++; } } }
    kalin(6); const yol = halkalar(M, W, H, 90).map((P) => kapaliSade(orta(P, 1), 2.6)).filter((P) => P.length > 4);
    /* işaret noktası: kenardan en uzak yer */
    const D = new Uint16Array(N); let en = 0, yer = [0, 0]; for (let y = 1; y < H; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; if (M[i]) D[i] = Math.min(D[i - 1], D[i - W], D[i - W - 1], D[i - W + 1]) + 1; } for (let y = H - 2; y > 0; y--) for (let x = W - 2; x > 0; x--) { const i = y * W + x; if (!M[i]) continue; const d = Math.min(D[i], D[i + 1] + 1, D[i + W] + 1, D[i + W + 1] + 1, D[i + W - 1] + 1); D[i] = d; if (d > en && Math.abs(bx(x)) < 100 && by(y) < 8) { en = d; yer = [bx(x), by(y)]; } }
    sonuc.push({ ad, yol, yer, pay: var_ / R / R });
  }); return sonuc;
}
module.exports = { bolgeler, halkalar, orta, Sahne, cek, yolYaz, sade, kapaliSade, R, KEN, UST, IZ, TAU };
