// ─────────────────────────────────────────────────────────────
//  UÇUŞ: enerjisi, ataleti ve kanat vuruşu olan bir gövde
// ─────────────────────────────────────────────────────────────
const zemin = (x, z) => Math.max(engel(x, z), 0);
class Ucus {
  constructor() { this.kus = {}; this.poz = new V3(); this.turSec('marti'); this.yalpa = 0; this.termal = 0; this.t = 0; this.hv = new V3(); this.il = new V3(0, 0, -1); this.hiz = 42; this.yaw = 0; this.pitch = 0; this.roll = 0; this.rv = 0; this.pv = 0; this.faz = 0; this.amp = 0; this.fold = 0; this.yuk = 1; this.suz = 1; this.kac = 0; this.cene = 0; this.kukre = 0; this.fren = 0; this.vurus = 0; this.carpma = 0; this.p = new V3(); this.bakX = 0; this.bakY = 0; }
  // tür ilk seçildiğinde kurulur, sonra saklanır; uçuş durumu değişmez
  turSec(ad) { if (this.tur === ad) return; const v = !this.e || this.e.govde.visible; if (this.e) this.goster(false); this.tur = ad; this.T = KUS[ad]; this.e = this.kus[ad] ??= new Marti(this.T); this.e.poz = this.poz; this.e.atIlk = true; this.goster(v); }
  goster(g) { this.e.govde.visible = this.e.zar.visible = g; }
  koy(x, y, z, yaw) { this.p.set(x, y, z); this.poz.copy(this.p); this.yaw = yaw; this.pitch = this.roll = this.rv = this.pv = 0; this.hiz = 44; this.kon = this.kb = this.tk = 0; this.gem = null; this.ky = null; this.e.atIlk = true; }
  adim(dt, g) { // g: x (sağ+), y (yukarı+), kanat, dal, fren, in (yere doğru)
    if (this.kon) return konmaAdim(this, dt, g); const IN = g.in ? smooth(12, 60, this.irt) : 0; // S yüksekte burnu eğip alçaltır, yere yakınken havada durdurur
    const K = this.T.ucus, v = this.hiz, dal = g.dal ? 1 : 0; this.t += dt; this.fren = damp(this.fren, g.fren ? lerp(1, .42, IN) : 0, 3, dt); this.vurus = 0; this.carpma = 0;
    // yatış: ağır gövde komutu geç alır, biraz taşar
    this.rv += ((-g.x * K.yat * (1 - .3 * dal) - this.roll) * 8.2 - this.rv * 4.5) * dt; this.roll += this.rv * dt; const yr = this.roll * K.don * Math.pow(45 / Math.max(v, 24), .55); this.yaw += yr * dt;
    // yunuslama
    let pt = g.y > 0 ? g.y * .95 : g.y * 1.02; if (Math.abs(g.y) < .02) pt = .012; if (IN) pt -= .85 * IN; if (dal) pt = Math.min(pt, 0) * .4 - .92 + Math.max(0, g.y) * .9; pt = Math.min(pt, lerp(-.05, 1, smooth(K.durgun[0], K.durgun[1], v)));
    // yelkovan suyun hemen üstünde kendiliğinden tutunur
    const su = K.alcak && this.deniz && this.irt < 16 ? 1 - this.irt / 16 : 0; if (su && Math.abs(g.y) < .06 && !dal && this.fren < .2) pt = clamp((.95 - this.irt) * .075, -.12, .14);
    const cp = Math.cos(this.pitch); this.il.set(-Math.sin(this.yaw) * cp, Math.sin(this.pitch), -Math.cos(this.yaw) * cp); const p = this.p; let enYk = -1e9; for (const s of [.35, .8, 1.4]) { const x = p.x + this.il.x * v * s, z = p.z + this.il.z * v * s; const zz = zemin(x, z) + (K.pay < 1 && kiyi(x, z) > -3 ? 2.2 : K.pay) - (p.y + this.il.y * v * s * .5); if (zz > enYk) enYk = zz; } if (enYk > 0) pt = Math.max(pt, sat(enYk / 24) * .95);
    this.pv += ((pt - this.pitch) * 5.4 - this.pv * 3.7) * dt; this.pitch = clamp(this.pitch + this.pv * dt, -1.35, 1.25);
    // kanat vuruşu kararı
    let ha; if (dal) ha = 0; else if (g.kanat) ha = 1; else if (this.fren > .3) ha = .95; else if (v < K.esik || this.pitch > (K.sicak && this.termal > 1.5 ? .6 : .14)) ha = .76; else { this.suz -= dt; if (this.suz < -K.suz[0]) this.suz = K.suz[1] + Math.random() * K.suz[2]; ha = this.suz < 0 ? .52 : 0; } if (ha > .3 && this.amp < .14) this.faz = TAU * .93; this.amp = damp(this.amp, ha, ha > this.amp ? 4.2 : 2.4, dt); const f0 = this.faz;
    if (this.amp > .02) { this.faz += TAU * (K.cirp[0] + K.cirp[1] * this.amp + .15 * this.fren) * (Math.sin(this.faz) > 0 ? .94 : 1.10) * dt; } if (this.faz >= TAU) this.faz -= TAU; if (this.amp > .28 && (f0 < .42 || f0 > 5.5) && this.faz >= .42 && this.faz < 2) this.vurus = this.amp;
    const itki = Math.pow(this.amp, 1.5) * K.itki * (this.guc > 0 ? 1.5 : 1) * 1.57 * Math.max(0, Math.sin(this.faz)) * (1 - this.fren * .8) * lerp(1.75, 1, smooth(20, 52, v)); this.fold = damp(this.fold, dal ? .94 : smooth(62, 105, v) * .22, dal ? 5 : 3.2, dt);
    this.hiz += (itki - 9.8 * Math.sin(this.pitch) * (this.pitch < 0 ? 1.15 : .92) - lerp(K.sur[0], K.sur[1], this.fold) * (1 - .30 * su) * v * v - Math.abs(yr) * v * .025 - this.fren * Math.max(0, v - (g.bekle ? 0 : 1.5)) * 1.25) * dt; this.hiz = clamp(this.hiz, this.fren > .4 ? g.bekle ? .12 : 1.5 : 9, 135);
    // hareket
    this.hv.copy(this.il).multiplyScalar(this.hiz); this.hv.y -= Math.max(0, K.durgun[2] - this.hiz) * .32 * (1 - this.amp * .8) * (1 - this.fren); this.hv.y += (g.y * 9 - (g.in ? clamp(this.irt * .34, 1.6, 9) : 0)) * this.fren; this.hv.x *= 1 - this.fren * .25; this.hv.z *= 1 - this.fren * .25; if (K.sicak) { const k = kiyi(p.x, p.z) > 0 && this.irt > 9 ? 1 : 0, c = Math.sin(p.x * .0105 + 1.3) * Math.sin(p.z * .0125 + .7); this.termal = damp(this.termal, k * (1 - .85 * U.uGece.value) * (1.3 + 4.4 * smooth(-.15, .65, c)) * (1 - smooth(520, 980, p.y)) * (1 - this.fren) * (dal ? 0 : 1 - sat(-g.y * 2)), .9, dt); } else this.termal = 0; this.hv.y += this.termal; p.addScaledVector(this.hv, dt);
    const zm = zemin(p.x, p.z), alt = zm + (zm > .5 ? 1.5 : K.taban); this.deniz = kiyi(p.x, p.z) < -4 && (IL.hazir || p.x > G.x0 && p.x < G.x1 && p.z > G.z0 && p.z < G.z1); { const y0 = yuk(p.x, p.z); if (p.y < y0 - 3) { p.y = y0 + 1; this.pitch = Math.max(this.pitch, 0); } } /* zemin ayrıntılanıp yükselirse kuş altında kalmaz */ if (p.y < alt) { const d = alt - p.y; if (d > 9) { p.addScaledVector(this.il, -Math.min(d, 40) * .35); this.hiz *= .72; this.carpma = 1; this.yaw += (Math.random() - .5) * .3; p.y += Math.min(d, 40 * dt + 1); this.pitch = Math.max(this.pitch, .5); } else { p.y = damp(p.y, alt, 14, dt); if (this.pitch < 0) { if (zm > .5 && this.pitch < -.25) this.carpma = .5; this.pitch *= .8; this.pv *= .6; } } }
    if (p.y > BY1 + 100) { p.y = BY1 + 100; this.pitch = Math.min(this.pitch, 0); }
    // simge yapılar ve köprü tabliyesi
    for (const c of CARP) { if (p.y < c[4] + 1.2 && p.y > c[3] && c[5] !== 1) { const dx = p.x - c[0], dz = p.z - c[1], r = c[2] + 1.6, d = hip(dx, dz); if (d < r) { if (c[5] === 3) { const y = c[4] + .9; /* bağlı tekne: kuş yana itilmez, güvertenin üstüne çıkar */ if (d < c[2] && p.y < y) { p.y = damp(p.y, y, 14, dt); if (this.pitch < 0) { this.pitch *= .8; this.pv *= .6; } } continue; } const k = r - d; p.x += dx / (d || 1) * k; p.z += dz / (d || 1) * k; if (k > .6 && this.kac <= 0) { this.carpma = .8; this.hiz *= .8; this.kac = .6; this.yaw += .25 * Math.sign(dx * this.il.z - dz * this.il.x || 1); } } } } this.kac -= dt;
    kopruUcus(this, p, dt);
    this.yuk = damp(this.yuk, clamp(1 + (this.pv * v * .55 + Math.abs(yr) * v * .5) / 9.8, .1, 3.2) * (1 - this.fold * .5), 6, dt);
    // görünen gövde: vuruşta yükselir, toplanırken çöker
    const A = this.amp, hv = -A * .07 * Math.cos(this.faz - .8); this.irt = p.y - zm; this.poz.set(p.x, p.y + hv * (this.irt < 6 ? .5 : 1), p.z); if (this.poz.y < K.taban * .85) this.poz.y = K.taban * .85;
    this.yalpa = damp(this.yalpa, su * (1 - sat(A * 2.5)) * (1 - sat(Math.abs(g.x) * 2)) * .62 * Math.sin(this.t * 1.35), 3, dt);
    taklaAdim(this, dt); this.e.yon.setFromEuler(new THREE.Euler(this.pitch + .035 * A * Math.cos(this.faz + .5) + this.fren * .42 + this.tkP, this.yaw, this.roll + this.yalpa + this.tkA, 'YXZ')); this.kukre = Math.max(0, this.kukre - dt); const cn = Math.max(0, this.kukre > 0 ? sat(this.kukre * 2) * (.55 + .45 * Math.sin(this.kukre * 24)) : 0);
    this.bakY = damp(this.bakY, clamp(-g.x * .9 + (g.bakY || 0), -1, 1), 2.6, dt); this.bakX = damp(this.bakX, clamp(g.y * .7, -.8, .8), 2.6, dt);
    this.e.guncelle(dt, { faz: this.faz, amp: Math.max(A, .03), fold: Math.max(this.fold, this.tkF), yuk: this.yuk, donus: yr, dikme: this.pv, cene: cn, bakY: this.bakY, bakX: this.bakX, ayak: Math.max(this.fren, sat((9 - this.irt) / 8) * .3), fren: this.fren, hiz: sat(v / 45) + .3, hizMs: v, kR: sat(g.x), kL: sat(-g.x) }); if (g.in) konmaBak(this, dt, g);
  }
}
function otopilot(u, h, o = {}) { const dx = h.x - u.p.x, dy = h.y - u.p.y, dz = h.z - u.p.z, d = hip(dx, dz), hy = Math.atan2(-dx, -dz), e = angDiff(u.yaw, hy); return { x: clamp(-e * 1.5, -1, 1) * (o.yum || 1), y: clamp(Math.atan2(dy, Math.max(d, 60)) * 1.2, -.8, .8), kanat: o.hiz ? u.hiz < o.hiz : u.hiz < 40, dal: false, fren: o.hiz ? u.hiz > o.hiz + 9 : false }; }
