// ─────────────────────────────────────────────────────────────
//  LİMANLAR VE TERSANELER: konteyner yığını, rıhtım ve saha vinci, bağlı yük gemisi, yüzer havuz, tersane vinci
//  Yerlerini veri/il_liman.py dizer; hepsi üst yapıyla aynı ağa yazılır, fazladan çizim olmaz. Gemide ve kutuda ad, amblem yok
// ─────────────────────────────────────────────────────────────
MZ.KONTEYNER = 55;
// Yerel çerçeve: x ileri (a yönü), z sağa; kutu ve eğik çubuk çizer
class Cerceve {
  constructor(A, x, y, z, a) { Object.assign(this, { A, x, y, z, c: Math.cos(a), s: Math.sin(a) }); }
  n(x, y, z) { return [this.x + x * this.c - z * this.s, this.y + y, this.z + x * this.s + z * this.c]; }
  yuz(a, b, c, d, nx, ny, nz, r, m = MZ.BOYA, u = BIR, w = 0) { yonDort(this.A, this.n(...a), this.n(...b), this.n(...c), this.n(...d), nx * this.c - nz * this.s, ny, nx * this.s + nz * this.c, r, m, u, w); }
  kutu(x0, x1, y0, y1, z0, z1, r, ust = r, alt = 0) {
    this.yuz([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], 0, 0, 1, r); this.yuz([x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], 0, 0, -1, r); this.yuz([x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0], 1, 0, 0, r); this.yuz([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], -1, 0, 0, r);
    this.yuz([x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], 0, 1, 0, ust); if (alt) this.yuz([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], 0, -1, 0, r);
  }
  cubuk(p, q, t, r) { const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], l = Math.hypot(...d) || 1, e = d.map(v => v / l), a = Math.abs(e[1]) > .9 ? [1, 0, 0] : [0, 1, 0], u = [e[1] * a[2] - e[2] * a[1], e[2] * a[0] - e[0] * a[2], e[0] * a[1] - e[1] * a[0]], k = Math.hypot(...u), U = u.map(v => v / k * t), V = [e[1] * U[2] - e[2] * U[1], e[2] * U[0] - e[0] * U[2], e[0] * U[1] - e[1] * U[0]], K = [[1, 1], [-1, 1], [-1, -1], [1, -1]], o = (b, [i, j]) => b.map((v, h) => v + U[h] * i + V[h] * j); for (let i = 0; i < 4; i++) { const a0 = K[i], a1 = K[(i + 1) % 4], n = U.map((v, h) => v * (a0[0] + a1[0]) + V[h] * (a0[1] + a1[1])); this.yuz(o(p, a0), o(q, a0), o(q, a1), o(p, a1), ...n, r); } }
  // konteyner yığını: n boyuna, s enine, k kat; renk tohumu köşe renginde taşınır, her kutunun rengi oradan çıkar
  yigin(x, y, z, n, s, k, th) { const L = n * 3.8, W = s * 1.55, H = k * 1.95, r = [hash2(th * 91, 3), hash2(th * 57, 11), hash2(th * 23, 29)], m = MZ.KONTEYNER; for (const [b, zz, w] of [[-1, z, 0], [1, z + W, 1]]) this.yuz([x, y, zz], [x + L, y, zz], [x + L, y + H, zz], [x, y + H, zz], 0, 0, b, r, m, [[0, 0], [n, 0], [n, k], [0, k]], w); for (const [b, xx, w] of [[-1, x, 2], [1, x + L, 3]]) this.yuz([xx, y, z], [xx, y, z + W], [xx, y + H, z + W], [xx, y + H, z], b, 0, 0, r, m, [[0, 0], [s, 0], [s, k], [0, k]], w); this.yuz([x, y + H, z], [x + L, y + H, z], [x + L, y + H, z + W], [x, y + H, z + W], 0, 1, 0, r, m, [[0, 0], [n, 0], [n, s], [0, s]], 3 + k); }
}
const LIM_RENK = [[.05, .13, .27], [.36, .085, .045], [.44, .31, .06], [.40, .41, .41]], LIM_BEYAZ = [.62, .62, .59], LIM_CAM = [.03, .04, .05];
// Gemi teknesi: K enine kesitler [boy, yarı en, güverte yüksekliği]; su çizgisinin altı kızıl
function limanTekne(C, b, w, H, r, y0 = -1.6, guv = [.20, .13, .10]) {
  const K = [[-1, .80, .4], [-.93, .97, .2], [-.5, 1, 0], [.35, 1, 0], [.66, .93, .1], [.84, .62, .8], [.95, .24, 1.9], [1, .02, 2.5]].map(([t, e, k]) => [t * b / 2, e * w / 2, H + k]), su = 1.15, kir = [.27, .055, .035];
  for (let i = 0; i + 1 < K.length; i++) { const p = K[i], q = K[i + 1], a = p[1] * (i > 3 ? .72 : .94), d = q[1] * (i > 2 ? .66 : .94), x0 = p[0] - (i > 4 ? 1.5 : 0), x1 = q[0] - (i > 3 ? 1.8 : 0); for (const s of [-1, 1]) { C.yuz([x0, y0, a * s], [x1, y0, d * s], [x1 + .3, su, d * 1.02 * s], [x0 + .3, su, a * 1.02 * s], .1, 0, s, kir); C.yuz([x0 + .3, su, a * 1.02 * s], [x1 + .3, su, d * 1.02 * s], [q[0], q[2], q[1] * s], [p[0], p[2], p[1] * s], .1, 0, s, r); } C.yuz([p[0], p[2] - .5, -p[1]], [q[0], q[2] - .5, -q[1]], [q[0], q[2] - .5, q[1]], [p[0], p[2] - .5, p[1]], 0, 1, 0, guv, MZ.TAS); }
  const p = K[0]; C.yuz([p[0], y0, -p[1] * .9], [p[0], y0, p[1] * .9], [p[0], p[2], p[1]], [p[0], p[2], -p[1]], -1, 0, 0, r);
}
function limanGemi(A, x, z, a, b, h, tersane, y = 0) {
  const w = b * .135 + 2.4, H = 3.6 + b * .035, C = new Cerceve(A, x, y, z, a), R = tersane ? [[.33, .095, .055], [.30, .31, .32], [.10, .22, .30]] : [[.035, .065, .14], [.045, .05, .055], [.05, .16, .12], [.23, .05, .04], [.11, .17, .24]], r = R[Math.floor(h * 97) % R.length]; limanTekne(C, b, w, H, r);
  // kıç köşk: katları cam şeritle ayrılır, üstünde kaptan köşkü, baca, direk
  const k0 = -b * .455, kb = Math.max(6, b * .095), kw = w * .39, kat = Math.round(3 + b * .028); let v = H - .5; for (let i = 0; i < kat; i++) { const d = i * .22; C.kutu(k0 + d, k0 + kb - d, v, v + 1.35, -kw + d * .5, kw - d * .5, LIM_BEYAZ); C.kutu(k0 + d + .06, k0 + kb - d + .05, v + 1.35, v + 1.95, -kw + d * .5 - .04, kw - d * .5 + .04, LIM_CAM, LIM_BEYAZ); v += 1.95; }
  C.kutu(k0 + kb * .35, k0 + kb + .5, v, v + 1.9, -w * .5, w * .5, LIM_BEYAZ); C.kutu(k0 + kb * .33, k0 + kb + .56, v + .75, v + 1.5, -w * .5 - .04, w * .5 + .04, LIM_CAM, LIM_BEYAZ); C.kutu(k0 - b * .03 - 1.5, k0 - .3, H, v + 1.2, -1.7, 1.7, r, LIM_CAM); C.cubuk([k0 + kb * .6, v + 1.9, 0], [k0 + kb * .6, v + 6, 0], .16, LIM_BEYAZ);
  if (h > .72 || tersane) { // dökme yük gemisi: ambar kapakları ve güverte vinçleri
    const n = Math.max(3, Math.round(b / 26)), x0 = k0 + kb + 3, x1 = b * .40, L = (x1 - x0) / n; for (let i = 0; i < n; i++) { C.kutu(x0 + L * i + L * .14, x0 + L * i + L * .82, H - .5, H + 1.0, -w * .33, w * .33, [.29, .11, .07]); if (i % 2 === 0) { const q = x0 + L * i + L * .92; C.kutu(q - .7, q + .7, H - .5, H + 6.5, -.7, .7, [.55, .42, .10]); C.cubuk([q, H + 6.2, 0], [q + L * .9, H + 9.5, 0], .3, [.55, .42, .10]); } }
  } else { const s = Math.floor(w * .94 / 1.55), x1 = b * .36; let q = k0 + kb + 1.4, i = 0; while (q + 7.6 < x1) { const k = 2 + Math.floor(hash2(i * 7 + Math.floor(h * 900), 5) * 4), e = q > b * .28 ? s - 2 : s; if (hash2(i + 3, Math.floor(h * 700)) > .10) C.yigin(q, H - .3, -e * 1.55 / 2, 2, e, k, h + i * .37); q += 8.3; i++; } }
  return [w, v + 2];
}
const LIMAN = {
  10(A, x, z, a, b, h) { // rıhtım vinci: +x deniz; gemisi olmayanın kolu havada durur
    const C = new Cerceve(A, x, KIYI.H, z, a), r = LIM_RENK[Math.floor(h * 40) % 3], Y = 27, dik = h > .72; for (const s of [-1, 1]) { for (const u of [-8, 8.4]) { C.kutu(u - .55, u + .55, .9, Y, s * 7.4 - .55, s * 7.4 + .55, r); C.kutu(u - 1.6, u + 1.6, 0, .9, s * 7.4 - .8, s * 7.4 + .8, LIM_CAM); } C.kutu(-8, 8.4, 9.4, 10.5, s * 7.4 - .4, s * 7.4 + .4, r); C.cubuk([-8, 10.5, s * 7.4], [8.4, Y - 1, s * 7.4], .32, r); C.kutu(-17, 9.4, Y, Y + 1.5, s * 2.3 - .45, s * 2.3 + .45, r, r, 1); C.cubuk([8.4, Y, s * 7.4], [6.6, Y + 13, s * 1.2], .42, r); C.cubuk([-7.6, Y + 1, s * 3], [6.6, Y + 13, s * 1.2], .26, r); }
    for (const u of [-8, 8.4]) { C.kutu(u - .5, u + .5, Y - 1.4, Y, -7.4, 7.4, r, r, 1); C.kutu(u - .4, u + .4, 9.4, 10.3, -7.4, 7.4, r); } C.kutu(-15.5, -8.6, Y + 1.5, Y + 5, -2.7, 2.7, LIM_BEYAZ); const uc = dik ? [16.2, Y + 33] : [40, Y + .8], o = [9.4, Y + .8]; for (const s of [-1, 1]) C.cubuk([o[0], o[1], s * 2.3], [uc[0], uc[1], s * 2.3], .55, r); for (const t of [.25, .5, .75, 1]) { const q = [lerp(o[0], uc[0], t), lerp(o[1], uc[1], t)]; C.cubuk([q[0], q[1], -2.3], [q[0], q[1], 2.3], .28, r); }
    for (const t of dik ? [.55] : [.52, .97]) for (const s of [-1, 1]) C.cubuk([6.6, Y + 13, s * 1.2], [lerp(o[0], uc[0], t), lerp(o[1], uc[1], t) + .5, s * 2.3], .11, r); if (!dik) { const u = 16 + h * 14; C.kutu(u - 1.6, u + 1.6, Y - 1, Y + .3, -2, 2, LIM_BEYAZ, LIM_BEYAZ, 1); const ip = 9 + h * 8; for (const s of [-.9, .9]) C.cubuk([u, Y - 1, s], [u, ip + 1.9, s], .05, LIM_CAM); C.yigin(u - 1.9, ip, -.78, 1, 1, 1, h); } C.kutu(uc[0] - .3, uc[0] + .3, uc[1] + .6, uc[1] + 1.2, -.3, .3, [1, .15, .1]);
  },
  11(A, x, z, a, b, h, y) { const C = new Cerceve(A, x, y, z, a), f = hash2(Math.round(h * 255), 7); C.yigin(-3.8, 0, -4.65, 2, 3, b, h + .01); C.yigin(-3.8, 0, 0, 2, 3, clamp(b + (f < .3 ? -1 : f > .8 ? 1 : 0), 1, 6), h + .31); },
  12(A, x, z, a, b, h) { return limanGemi(A, x, z, a, b, h, 0); },
  16(A, x, z, a, b, h) { return limanGemi(A, x, z, a, b, h, 1); },
  13(A, x, z, a, b, h) { // yüzer havuz
    const C = new Cerceve(A, x, 0, z, a), r = [[.17, .22, .26], [.30, .13, .08], [.10, .18, .30]][Math.floor(h * 30) % 3], l = b / 2; C.kutu(-l, l, -1, 1.3, -8.4, 8.4, r, [.24, .20, .17]); for (const s of [-1, 1]) { C.kutu(-l + 1, l - 1, 1.3, 11.5, s > 0 ? 6.6 : -8.4, s > 0 ? 8.4 : -6.6, r, [.33, .33, .32]); for (let u = -l + 6; u < l - 4; u += 12) C.kutu(u, u + .3, 11.5, 12.6, s * 8.2 - .1, s * 8.2 + .1, LIM_BEYAZ); }
    const q = (h * 2 - 1) * l * .5; C.kutu(q - 1.1, q + 1.1, 11.5, 17, 6.7, 8.3, [.55, .40, .06]); C.cubuk([q, 16.6, 7.5], [q + 9, 24, 1], .28, [.55, .40, .06]); if (h > .35) limanGemi(A, x, z, a + (h > .7 ? PI : 0), Math.min(b * .86, 74), h, 1, 2.6); return [16.8, 13];
  },
  14(A, x, z, a, b, h, y) { // tersane vinci: 0 sallanan kollu portal vinç, 1 kule vinç
    const C = new Cerceve(A, x, y, z, a), r = [[.55, .40, .06], [.10, .22, .42], [.52, .13, .05]][Math.floor(h * 60) % 3]; if (b) { for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) C.cubuk([i * .8, 0, j * .8], [i * .8, 30, j * .8], .14, r); for (let v = 1; v < 30; v += 3) { C.cubuk([-.8, v, -.8], [.8, v + 3, -.8], .08, r); C.cubuk([.8, v, .8], [-.8, v + 3, .8], .08, r); C.cubuk([-.8, v, .8], [-.8, v + 3, -.8], .08, r); C.cubuk([.8, v, -.8], [.8, v + 3, .8], .08, r); } C.kutu(-9, 27, 30, 30.9, -.5, .5, r, r, 1); C.kutu(-9, -5.6, 28, 30, -1, 1, [.35, .34, .32]); C.cubuk([0, 30.9, 0], [0, 35, 0], .3, r); C.cubuk([0, 35, 0], [22, 30.9, 0], .06, r); C.cubuk([0, 35, 0], [-8, 30.9, 0], .06, r); C.kutu(.9, 2.4, 28.2, 30, -.8, .8, LIM_BEYAZ); return; }
    for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) C.cubuk([i * 3.4, 0, j * 3.4], [i * 1.6, 9, j * 1.6], .42, r); C.kutu(-2.2, 2.2, 8.6, 9.8, -2.2, 2.2, r, r, 1); C.kutu(-1.1, 1.1, 9.8, 18, -1.1, 1.1, r); C.kutu(-5.4, 1.6, 18, 21.4, -2, 2, LIM_BEYAZ, r); C.kutu(1.6, 2.6, 18.2, 20.2, -1.2, .4, LIM_CAM); const e = .55 + h * .4, u = [2 + Math.cos(e) * 27, 20 + Math.sin(e) * 27]; for (const s of [-1, 1]) C.cubuk([1.6, 20, s * 1.2], [u[0], u[1], s * .2], .22, r); C.cubuk([-2, 21.4, 0], [-1, 29, 0], .32, r); C.cubuk([-1, 29, 0], [lerp(1.6, u[0], .86), lerp(20, u[1], .86), 0], .08, r); C.cubuk([u[0], u[1], 0], [u[0], 8 + h * 9, 0], .05, LIM_CAM);
  },
  15(A, x, z, a, b, h, y) { const C = new Cerceve(A, x, y, z, a), r = LIM_RENK[Math.floor(h * 50) % 3]; for (const s of [-1, 1]) { for (const u of [-3.4, 3.4]) { C.kutu(u - .35, u + .35, .8, 13.4, s * 7 - .3, s * 7 + .3, r); C.kutu(u - 1, u + 1, 0, .8, s * 7 - .4, s * 7 + .4, LIM_CAM); } C.kutu(-3.4, 3.4, 1, 1.7, s * 7 - .3, s * 7 + .3, r); } for (const u of [-3, 3]) C.kutu(u - .4, u + .4, 13.4, 14.6, -7.8, 7.8, r, r, 1); C.kutu(-2.6, 2.6, 14.2, 15.6, -3 + h * 4, h * 4, LIM_BEYAZ); },
};
// t: [x, z, yön, boy/12, tür, rasgele]; yer: zemin yüksekliği
function limanCiz(A, t, carp) {
  const [x, z, a, l, tur, h] = t, b = Math.round(l * 12), y = Math.max(yuk(x, z), 2.3) + .02, d = LIMAN[tur]?.(A, x, z, a, b, h, y); if (!d || !carp) return;
  const [w, tepe] = d, c = Math.cos(a), s = Math.sin(a); for (let u = -b / 2 + w / 2; u <= b / 2 - w * .3; u += w * .7) carp.push([x + c * u, z + s * u, w * .52, -99, tepe, 1]);
}
