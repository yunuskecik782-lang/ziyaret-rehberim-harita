// ─────────────────────────────────────────────────────────────
//  SEYİR RADARI: dönen antenin gördüğü kıyı, köprü ve gemi yankıları (kuzey yukarıda)
//  Yankılar uydurma değildir: kıyı uzaklık haritasından, yamaçlar arazi yüksekliğinden, köprü ve gemiler kendi yerlerinden hesaplanır
// ─────────────────────────────────────────────────────────────
const RADAR_MENZIL = [[310, '500 m'], [620, '1 km'], [1240, '2 km'], [2480, '4 km']]; // birim; yatayda metre karşılığı
const RADAR_ISIN = 720; // bir turdaki ışın
const RADAR_DAR = '(max-height:660px)'; // alçak pencerede radar da küçük harita gibi küçülür; stil.css aynı koşula bakar
class Radar {
  constructor(cv) { this.cv = cv; this.c = cv.getContext('2d'); this.m = 1; this.a = 0; this.hedef = null; this.yakin = 1e9; this.gecis = null; this.boyut(); }
  get R() { return RADAR_MENZIL[this.m][0]; }
  get ad() { return RADAR_MENZIL[this.m][1]; }
  menzil(d) { const n = RADAR_MENZIL.length; this.m = d ? clamp(this.m + d, 0, n - 1) : (this.m + 1) % n; this.zemin(); this.tam = true; return this.ad; }
  // Ekranın her noktası hangi ışına ve uzaklığa denk geliyor: ışın dönünce yalnız o dilimin noktaları yazılır
  boyut() {
    const dok = document.body.classList.contains('dok'), en = dok ? 116 : matchMedia(RADAR_DAR).matches ? 140 : 188, n = this.n = this.cv.width = this.cv.height = Math.round(Math.min(2.6, (devicePixelRatio || 1) * (innerWidth >= 2100 && innerHeight >= 1100 ? 1.3 : 1)) * en), u = this.u = n / en, h = n / 2, r1 = this.r1 = h - 13 * u, B = this.B = Math.ceil(r1) + 2, A = RADAR_ISIN;
    this.P = new Float32Array(A * B); this.b = tuval(n, n); this.g = this.b.getContext('2d'); this.im = this.g.createImageData(n, n); const say = new Uint32Array(A + 1), L = []; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const dx = x + .5 - h, dy = y + .5 - h, r = Math.hypot(dx, dy); if (r > r1) continue; const a = (Math.atan2(dx, -dy) / TAU * A + A) % A, q = Math.min(A - 1, a | 0); say[q + 1]++; L.push(q, y * n + x, a - q, r); }
    for (let i = 0; i < A; i++) say[i + 1] += say[i]; const o = say.slice(), m = L.length / 4; this.ilk = say; this.px = new Uint32Array(m); this.pa = new Float32Array(m); this.pr = new Float32Array(m); for (let i = 0; i < m; i++) { const k = o[L[i * 4]]++; this.px[k] = L[i * 4 + 1]; this.pa[k] = L[i * 4 + 2]; this.pr[k] = L[i * 4 + 3]; }
    // yankı rengi: gölgede kalan kara çelik mavisi, orta yankı kehribar, güçlü yankı açık sarı
    const D = [[0, 6, 14, 20, 0], [.10, 40, 62, 86, 105], [.30, 96, 92, 82, 190], [.60, 206, 136, 44, 240], [.85, 250, 192, 92, 255], [1, 255, 238, 190, 255]]; this.renk = new Uint8Array(256 * 4); for (let i = 0; i < 256; i++) { const v = i / 255; let k = 0; while (k < D.length - 2 && v > D[k + 1][0]) k++; const t = (v - D[k][0]) / (D[k + 1][0] - D[k][0]); for (let e = 0; e < 4; e++) this.renk[i * 4 + e] = lerp(D[k][e + 1], D[k + 1][e + 1], t); }
    this.zemin(); this.tam = true;
  }
  zemin() {
    const n = this.n, h = n / 2, u = this.u, r1 = this.r1, c = (this.z = tuval(n, n)).getContext('2d'), o = (this.ust = tuval(n, n)).getContext('2d'), F = (w, p) => `${w} ${p * u}px Seyir,system-ui,sans-serif`; let d = c.createRadialGradient(h, h, 0, h, h, r1); d.addColorStop(0, '#0a1a2b'); d.addColorStop(.7, '#061120'); d.addColorStop(1, '#030912'); c.fillStyle = d; c.beginPath(); c.arc(h, h, r1, 0, 7); c.fill();
    // üst katman: uzaklık halkaları, çerçeve, derece bölüntüsü
    o.lineWidth = u * .8; o.strokeStyle = 'rgba(150,205,255,.17)'; for (let i = 1; i < 4; i++) { o.beginPath(); o.arc(h, h, r1 * i / 4, 0, 7); o.stroke(); } o.strokeStyle = 'rgba(150,205,255,.10)'; o.beginPath(); for (let a = 0; a < 360; a += 30) { const s = Math.sin(a * RAD), k = -Math.cos(a * RAD); o.moveTo(h + s * r1 * .25, h + k * r1 * .25); o.lineTo(h + s * r1, h + k * r1); } o.stroke();
    d = o.createRadialGradient(h, h, r1, h, h, h); d.addColorStop(0, '#0a1422'); d.addColorStop(.12, '#172638'); d.addColorStop(.8, '#101c2c'); d.addColorStop(1, '#22354c'); o.fillStyle = d; o.beginPath(); o.arc(h, h, h - .5 * u, 0, 7); o.arc(h, h, r1, 0, 7, true); o.fill('evenodd'); o.strokeStyle = 'rgba(120,190,255,.55)'; o.lineWidth = u; o.beginPath(); o.arc(h, h, r1, 0, 7); o.stroke(); o.strokeStyle = 'rgba(160,200,240,.22)'; o.beginPath(); o.arc(h, h, h - u, 0, 7); o.stroke();
    o.textAlign = 'center'; o.textBaseline = 'middle'; for (let a = 0; a < 360; a += 30) { const s = Math.sin(a * RAD), k = -Math.cos(a * RAD), q = 2.6; o.strokeStyle = 'rgba(190,220,255,.9)'; o.beginPath(); o.moveTo(h + s * r1, h + k * r1); o.lineTo(h + s * (r1 + q * u), h + k * (r1 + q * u)); o.stroke(); const yn = { 0: 'K', 90: 'D', 180: 'G', 270: 'B' }[a]; if (!yn) continue; const y1 = r1 + 7.4 * u; o.font = F(800, 9.5); o.fillStyle = '#fff'; o.fillText(yn, h + s * y1, h + k * y1 + .4 * u); }
  }
  // Tek ışın: kıyı çizgisi güçlü yankı verir; arkadaki yamaç ve binalar antene bakıyorsa parlar, önündekinin gölgesinde kalıyorsa söner
  isin(j, D) {
    const B = this.B, o = j * B, P = this.P, a = j / RADAR_ISIN * TAU, s = Math.sin(a), c = -Math.cos(a), ad = this.R / this.r1, hc = Math.max(3, ad * 2), kk = Math.max(7, ad * 1.05); let en = -1, ic = 0; for (let i = 0; i < B; i++) {
      const r = i * ad, x = D.p.x + s * r, z = D.p.z + c * r, kd = kiyi(x, z); let v = 0; if (kd > 0) { ic += ad; const b = hash2(Math.floor(x / hc), Math.floor(z / hc)), e = (Math.max(0, yuk(x, z)) + 5 + b * 13 - 9) / Math.max(r, 12); if (e > en) { v = .50 + Math.min(.42, (e - en) * 16) + .16 * b; en = e; } else { v = .13 + .16 * b * b; en -= .00012 * ad; } if (ic <= kk) v = Math.max(v, .94); v *= 1 - .30 * i / B; }
      else { ic = 0; if (i > 3 && i < B * .17 && Math.random() < .07) v = .12 + .16 * Math.random(); } P[o + i] = v; }
    for (let i = 1; i < B - 1; i++) P[o + i] = P[o + i] * .6 + (P[o + i - 1] + P[o + i + 1]) * .2;
  }
  // j ile j+1 ışını arasındaki noktaları yazar
  dilim(j) { const B = this.B, P = this.P, a = j * B, b = (j + 1) % RADAR_ISIN * B, d = this.im.data, K = this.renk; for (let i = this.ilk[j]; i < this.ilk[j + 1]; i++) { const r = this.pr[i], q = r | 0, f = r - q, t = this.pa[i], v = Math.min(255, ((P[a + q] * (1 - f) + P[a + q + 1] * f) * (1 - t) + (P[b + q] * (1 - f) + P[b + q + 1] * f) * t) * 255) | 0, e = this.px[i] * 4; d[e] = K[v * 4]; d[e + 1] = K[v * 4 + 1]; d[e + 2] = K[v * 4 + 2]; d[e + 3] = K[v * 4 + 3]; } }
  adim(dt, D) {
    const n = this.n, h = n / 2, u = this.u, r1 = this.r1, R = this.R, k = r1 / R, c = this.c, A = RADAR_ISIN, uzak = this.sx === undefined || Math.hypot(D.p.x - this.sx, D.p.z - this.sz) > R * .12; this.sx = D.p.x; this.sz = D.p.z;
    if (this.tam || uzak) { for (let j = 0; j < A; j++) this.isin(j, D); for (let j = 0; j < A; j++) this.dilim(j); this.tam = false; this.j = this.a / TAU * A | 0; } else { this.a = (this.a + dt * TAU / 2.6) % TAU; const j1 = this.a / TAU * A | 0; while (this.j !== j1) { this.j = (this.j + 1) % A; this.isin(this.j, D); this.dilim((this.j + A - 1) % A); } } this.g.putImageData(this.im, 0, 0);
    c.clearRect(0, 0, n, n); c.drawImage(this.z, 0, 0); c.save(); c.beginPath(); c.arc(h, h, r1, 0, 7); c.clip(); c.drawImage(this.b, 0, 0); const X = x => h + (x - D.p.x) * k, Z = z => h + (z - D.p.z) * k;
    // köprüler: suyun üstündeki bölümü düz, parlak yankı
    c.lineCap = 'round'; for (const o of KOPRULER) { c.beginPath(); let ac = false; for (let i = 0, m = Math.ceil(o.y.L / 14); i <= m; i++) { const p = o.y.oku(i / m * o.y.L); if (p.k < 0 && Math.hypot(p.x - D.p.x, p.z - D.p.z) < R * 1.2) { ac ? c.lineTo(X(p.x), Z(p.z)) : c.moveTo(X(p.x), Z(p.z)); ac = true; } else ac = false; } c.strokeStyle = 'rgba(255,178,84,.28)'; c.lineWidth = 5 * u; c.stroke(); c.strokeStyle = 'rgba(255,224,168,.95)'; c.lineWidth = 1.7 * u; c.stroke(); }
    if (c.createConicGradient) { const G = .62 / TAU, w = c.createConicGradient(this.a - PI / 2 - .62, h, h); w.addColorStop(0, 'rgba(90,190,255,0)'); w.addColorStop(G * .7, 'rgba(90,190,255,.10)'); w.addColorStop(G * .985, 'rgba(120,210,255,.26)'); w.addColorStop(G, 'rgba(214,242,255,.9)'); w.addColorStop(Math.min(1, G + .003), 'rgba(90,190,255,0)'); w.addColorStop(1, 'rgba(90,190,255,0)'); c.fillStyle = w; c.fillRect(0, 0, n, n); }
    // gemiler: gövde yankısı, gittiği yönü ve yirmi saniyelik yolunu gösteren çizgi
    let en = 1e9; this.hedef = null; const nokta = (x, z, b, w, y) => { c.save(); c.translate(X(x), Z(z)); c.rotate(y); c.fillStyle = '#ffeec4'; c.shadowColor = 'rgba(255,190,90,.9)'; c.shadowBlur = 5 * u; c.beginPath(); c.ellipse(0, 0, Math.max(2.1 * u, b * k / 2), Math.max(1.3 * u, w * k / 2), 0, 0, 7); c.fill(); c.restore(); }; if (YER.kiz) nokta(YER.kiz.x, YER.kiz.z, 60, 46, -.5);
    for (const t of CN.t) { const m = Math.hypot(t.x - D.p.x, t.z - D.p.z), d = m - t.boy * .4; if (t.boy > 20 && d < en) { en = d; this.hedef = t; } if (m > R * 1.05) continue; if (t.boy > 20) { const v = t.hiz * 20 * k; c.strokeStyle = 'rgba(126,232,255,.95)'; c.lineWidth = 1.2 * u; c.beginPath(); c.moveTo(X(t.x), Z(t.z)); c.lineTo(X(t.x) + Math.cos(t.yon) * v, Z(t.z) + Math.sin(t.yon) * v); c.stroke(); } nokta(t.x, t.z, t.boy, t.boy * .26, t.yon); }
    this.yakin = en; const T = this.hedef; this.gecis = null; if (T) { const px = T.x - D.p.x, pz = T.z - D.p.z, vx = Math.cos(T.yon) * T.hiz - D.hv.x, vz = Math.sin(T.yon) * T.hiz - D.hv.z, v2 = vx * vx + vz * vz, s = v2 > .2 ? -(px * vx + pz * vz) / v2 : -1; if (s > 1 && s < 240) this.gecis = { s, u: Math.max(0, Math.hypot(px + vx * s, pz + vz * s) - T.boy * .4) };
      if (en < R) { const x = X(T.x), y = Z(T.z), q = Math.max(7 * u, T.boy * k * .5 + 4 * u), e = q * .45; c.strokeStyle = en < 75 ? '#ff6478' : '#fff'; c.lineWidth = 1.4 * u; c.beginPath(); for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { c.moveTo(x + i * q, y + j * (q - e)); c.lineTo(x + i * q, y + j * q); c.lineTo(x + i * (q - e), y + j * q); } c.stroke(); } }
    c.save(); c.translate(h, h); c.rotate(-D.yaw); c.strokeStyle = 'rgba(255,255,255,.62)'; c.lineWidth = u; c.beginPath(); c.moveTo(0, -8 * u); c.lineTo(0, -r1); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(0, -8 * u); c.quadraticCurveTo(3.6 * u, -2 * u, 2.8 * u, 5.5 * u); c.lineTo(-2.8 * u, 5.5 * u); c.quadraticCurveTo(-3.6 * u, -2 * u, 0, -8 * u); c.fill(); c.restore(); c.restore();
    c.drawImage(this.ust, 0, 0); c.save(); c.translate(h, h); c.rotate(-D.yaw); c.fillStyle = '#52e6d2'; c.beginPath(); c.moveTo(0, -r1 + 1.5 * u); c.lineTo(4.4 * u, -r1 - 6.5 * u); c.lineTo(-4.4 * u, -r1 - 6.5 * u); c.closePath(); c.fill(); c.restore();
  }
}
// Köprü üstünde dönen açık anten
function antenKur(g) {
  const B = new Yapici(), S = GEMI_OLCEK; B.kutu(0, 0, 0, .34, .26, .34, [.78, .79, .80], MZ.CELIK); const ayak = katman(new THREE.Mesh(B.geo(), yapiMalzemesi()), 0, 1); const C = new Yapici(); C.kutu(0, 0, 0, 1.75, .17, .20, [.86, .87, .88], MZ.CELIK); C.kutu(0, .02, .105, 1.60, .12, .02, [.60, .10, .07], MZ.BOYA); const kol = katman(new THREE.Mesh(C.geo(), yapiMalzemesi()), 0, 1);
  const G2 = new THREE.Group(); G2.add(ayak, kol); kol.position.y = .27; G2.position.set(0, 3.62 * S, -1.1 * S); G2.scale.setScalar(S * .92); for (const m of [ayak, kol]) m.frustumCulled = false; g.add(G2); return kol;
}
