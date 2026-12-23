// ─────────────────────────────────────────────────────────────
//  SEYİR RADARI: dönen antenin gördüğü kıyı, köprü ve gemi yankıları (kuzey yukarıda)
//  Yankılar uydurma değildir: kıyı uzaklık haritasından, köprü ve gemilerin gerçek yerinden hesaplanır
// ─────────────────────────────────────────────────────────────
const RADAR_MENZIL = [310, 620, 1240]; // birim; yatayda 500 m, 1 km, 2 km
class Radar {
  constructor(cv) { this.cv = cv; this.c = cv.getContext('2d'); this.m = 1; this.a = 0; this.kx = this.kz = 0; this.hedef = null; this.yakin = 0; this.boyut(); }
  boyut() { const n = Math.round(Math.min(2, devicePixelRatio || 1) * 210); this.n = this.cv.width = this.cv.height = n; this.b = tuval(n, n); this.g = this.b.getContext('2d'); this.b2 = tuval(n, n); this.g2 = this.b2.getContext('2d'); this.zemin(); }
  get R() { return RADAR_MENZIL[this.m]; }
  menzil() { this.m = (this.m + 1) % 3; this.g.clearRect(0, 0, this.n, this.n); this.zemin(); return ['500 metre', '1 kilometre', '2 kilometre'][this.m]; }
  zemin() {
    const n = this.n, h = n / 2, z = this.z = tuval(n, n), c = z.getContext('2d'), u = n / 210; c.beginPath(); c.arc(h, h, h, 0, 7); c.clip(); const d = c.createRadialGradient(h, h, 0, h, h, h); d.addColorStop(0, '#072420'); d.addColorStop(1, '#020b0d'); c.fillStyle = d; c.fillRect(0, 0, n, n); c.strokeStyle = 'rgba(96,255,206,.20)'; c.lineWidth = u;
    for (let i = 1; i < 4; i++) { c.beginPath(); c.arc(h, h, (h - 13 * u) * i / 3, 0, 7); c.stroke(); } c.beginPath(); c.moveTo(h, 13 * u); c.lineTo(h, n - 13 * u); c.moveTo(13 * u, h); c.lineTo(n - 13 * u, h); c.stroke();
    c.fillStyle = 'rgba(170,255,226,.72)'; c.textAlign = 'center'; c.textBaseline = 'middle'; for (let a = 0; a < 360; a += 10) { const s = Math.sin(a * RAD), k = -Math.cos(a * RAD), r = h - 13 * u, q = a % 30 ? 3 : 6; c.strokeStyle = `rgba(120,255,214,${a % 30 ? .28 : .6})`; c.beginPath(); c.moveTo(h + s * r, h + k * r); c.lineTo(h + s * (r + q * u), h + k * (r + q * u)); c.stroke(); } c.font = `700 ${9.5 * u}px Seyir,system-ui,sans-serif`; for (const [t, a] of [['K', 0], ['D', 90], ['G', 180], ['B', 270]]) c.fillText(t, h + Math.sin(a * RAD) * (h - 21 * u), h - Math.cos(a * RAD) * (h - 21 * u));
    c.font = `600 ${7.5 * u}px Seyir,system-ui,sans-serif`; c.fillStyle = 'rgba(150,255,220,.55)'; for (let i = 1; i < 3; i++) c.fillText(mesafe(this.R * METRE * i / 3), h + 15 * u, h - (h - 13 * u) * i / 3 + 6 * u);
  }
  // tek ışın: kıyıya kadar boş, kıyıda parlak, arkasında sönen kara yankısı
  isin(a, D) {
    const n = this.n, h = n / 2, u = n / 210, r1 = h - 13 * u, k = r1 / this.R, s = Math.sin(a), c = -Math.cos(a), g = this.g, ad = this.R / 78; let ic = 0, once = false;
    for (let r = ad * 1.4; r < this.R; r += ad) { const x = D.p.x + s * r, z = D.p.z + c * r, kd = kiyi(x, z); if (kd > 0) { ic += ad; const nz = hash2(Math.round(x / 9), Math.round(z / 9)), g0 = once ? Math.exp(-ic / 95) * (.25 + .75 * nz) * (nz > .42 ? 1 : .28) : 1; once = true; if (g0 > .05) { g.fillStyle = `rgba(255,${176 + 40 * nz | 0},${70 + 50 * nz | 0},${g0.toFixed(2)})`; const w = Math.max(1.6 * u, r * k * .034); g.fillRect(h + s * r * k - w / 2, h + c * r * k - w / 2, w, w); } } else { if (once) ic += ad * .5; if (r < this.R * .16 && Math.random() < .10) { g.fillStyle = 'rgba(110,255,205,.35)'; g.fillRect(h + s * r * k, h + c * r * k, 1.3 * u, 1.3 * u); } } }
  }
  adim(dt, D) {
    const n = this.n, h = n / 2, u = n / 210, r1 = h - 13 * u, k = r1 / this.R, g = this.g, c = this.c; // geminin yer değiştirmesi eski yankıları kaydırır
    if (this.sx !== undefined) { this.kx += (D.p.x - this.sx) * k; this.kz += (D.p.z - this.sz) * k; const a = Math.trunc(this.kx), b = Math.trunc(this.kz); if (Math.abs(a) > n || Math.abs(b) > n) { g.clearRect(0, 0, n, n); this.kx = this.kz = 0; } else if (a || b) { this.kx -= a; this.kz -= b; this.g2.clearRect(0, 0, n, n); this.g2.drawImage(this.b, -a, -b); g.clearRect(0, 0, n, n); g.drawImage(this.b2, 0, 0); } } this.sx = D.p.x; this.sz = D.p.z;
    this.so = (this.so || 0) + dt; if (this.so > .1) { g.globalCompositeOperation = 'destination-out'; g.fillStyle = `rgba(0,0,0,${(1 - Math.exp(-this.so * .48)).toFixed(3)})`; g.fillRect(0, 0, n, n); g.globalCompositeOperation = 'source-over'; this.so = 0; }
    const a0 = this.a, a1 = a0 + dt * TAU / 2.5; for (let a = a0; a < a1; a += .022) this.isin(a, D); this.a = a1 % TAU; const icinde = b => { const q = ((b - a0) % TAU + TAU) % TAU; return q < a1 - a0; };
    const yanki = (x, z, b, w) => { const dx = x - D.p.x, dz = z - D.p.z, r = Math.hypot(dx, dz); if (r > this.R || r < 4) return; const y = Math.atan2(dx, -dz); if (!icinde(y)) return; g.save(); g.translate(h + dx * k, h + dz * k); g.rotate(y); g.fillStyle = 'rgba(255,238,168,1)'; g.shadowColor = '#ffc24a'; g.shadowBlur = 5 * u; const e = Math.max(4.5 * u, b * k), q = Math.max(2.6 * u, w * k); g.beginPath(); g.ellipse(0, 0, e / 2, q / 2, 0, 0, 7); g.fill(); g.restore(); };
    let en = 1e9; this.hedef = null; for (const t of CN.t) { yanki(t.x, t.z, t.boy, t.boy * .3); const d = Math.hypot(t.x - D.p.x, t.z - D.p.z) - t.boy * .4; if (t.boy > 20 && d < en) { en = d; this.hedef = t; } } this.yakin = en; if (YER.kiz) yanki(YER.kiz.x, YER.kiz.z, 26, 20);
    for (const q of [YER.kopru1, YER.kopru2, YER.galatakoprusu]) { const o = q?.sonuc; if (!o) continue; for (let i = 0; i <= 26; i++) { const p = o.pt(i / 26, 0, 0); yanki(p[0], p[2], 16, 8); } }
    // ekran: zemin, yankılar, tarayan ışın, pruva çizgisi
    c.clearRect(0, 0, n, n); c.drawImage(this.z, 0, 0); c.save(); c.beginPath(); c.arc(h, h, r1, 0, 7); c.clip(); c.drawImage(this.b, 0, 0); if (c.createConicGradient) { const w = c.createConicGradient(this.a - PI / 2 - .9, h, h), son = .9 / TAU; w.addColorStop(0, 'rgba(80,255,200,0)'); w.addColorStop(son * .98, 'rgba(80,255,200,.30)'); w.addColorStop(son, 'rgba(190,255,232,.85)'); w.addColorStop(Math.min(1, son + .004), 'rgba(80,255,200,0)'); w.addColorStop(1, 'rgba(80,255,200,0)'); c.fillStyle = w; c.fillRect(0, 0, n, n); }
    c.restore(); c.save(); c.translate(h, h); c.rotate(-D.yaw); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 1.2 * u; c.setLineDash([5 * u, 4 * u]); c.beginPath(); c.moveTo(0, -7 * u); c.lineTo(0, -r1); c.stroke(); c.setLineDash([]); c.fillStyle = '#eafff8'; c.beginPath(); c.moveTo(0, -7.5 * u); c.lineTo(3.6 * u, 5 * u); c.lineTo(-3.6 * u, 5 * u); c.closePath(); c.fill(); c.restore();
  }
}
// Köprü üstünde dönen açık anten
function antenKur(g) {
  const B = new Yapici(), S = GEMI_OLCEK; B.kutu(0, 0, 0, .34, .26, .34, [.78, .79, .80], MZ.CELIK); const ayak = katman(new THREE.Mesh(B.geo(), yapiMalzemesi()), 0, 1); const C = new Yapici(); C.kutu(0, 0, 0, 1.75, .17, .20, [.86, .87, .88], MZ.CELIK); C.kutu(0, .02, .105, 1.60, .12, .02, [.60, .10, .07], MZ.BOYA); const kol = katman(new THREE.Mesh(C.geo(), yapiMalzemesi()), 0, 1);
  const G2 = new THREE.Group(); G2.add(ayak, kol); kol.position.y = .27; G2.position.set(0, 3.62 * S, -1.1 * S); G2.scale.setScalar(S * .92); for (const m of [ayak, kol]) m.frustumCulled = false; g.add(G2); return kol;
}
