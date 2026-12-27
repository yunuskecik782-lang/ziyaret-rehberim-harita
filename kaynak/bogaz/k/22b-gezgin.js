// ─────────────────────────────────────────────────────────────
//  GÖRÜNÜM BİÇEMİ VE HARİTA KATMANLARI
// ─────────────────────────────────────────────────────────────
// Ziyaretçi iki görünümden birini seçer: gerçekçi (0) ya da ışıklı gece (2). 1, "Şehri incele" katmanlarının altındaki sade haritadır, kendi başına seçilmez
const STIL_AD = { 0: 'Gerçekçi görünüm', 2: 'Işıklı gece görünümü' }, STIL_SAAT = [10.6, 22.4]; // gerçekçi dışındakilerde günün saati sabittir
const stilOku = v => +v === 2 ? 2 : 0, stilDegis = () => stilSec(O.stil === 2 ? 0 : 2);
const saatMetin = s => String(Math.floor(s)).padStart(2, '0') + '.' + String(Math.floor(s * 60 % 60 / 5) * 5).padStart(2, '0');
const KATMAN = [
  { ad: 'Sade' },
  { ad: 'Bina türü', a: [['#d8a85a', 'Konut'], ['#3a78c9', 'Ticaret, büro, otel'], ['#b8345f', 'Okul, hastane, istasyon, kamu'], ['#6f6f80', 'Sanayi, depo, yardımcı yapı'], ['#2aa79c', 'Cami ve anıt yapılar'], ['linear-gradient(90deg,#d8a85a 50%,#cdc6b4 50%)', 'Canlı renk: haritada kayıtlı, soluk renk: tahmin']], n: 'Soluk olanlar bulunduğu alana göre boyanır, o da bilinmiyorsa konut sayılır. Kaynak: OpenStreetMap ve Overture Maps.' },
  { ad: 'Kat sayısı', a: [['#e8dfa8', '1-3 kat'], ['#f0a843', '4-5 kat'], ['#dc4a2a', '6-9 kat'], ['#8c1f58', '10-20 kat'], ['#40207e', '20 kattan çok'], ['linear-gradient(90deg,#dc4a2a 50%,#d3a797 50%)', 'Canlı renk: haritada kayıtlı, soluk renk: tahmin']], n: 'Kat, merkezde 10 bin, öteki ilçelerde 59 bin binada yazılı. Gerisi çevredeki binalardan tahmin edilir; on tahminden altısı gerçeğe en çok bir kat uzaktır.' },
  { ad: 'Yeşil alan', a: [['#2f9e45', 'Ağaçlar'], ['#1f7a34', 'Park, koru, mezarlık']], n: 'Merkezdeki ağaçlar: Meta ve WRI, 1 metrelik ağaç boyu haritası (CC BY 4.0). Öteki ilçelerin ormanları: © ESA WorldCover project, Copernicus Sentinel verisi (2020), CC BY 4.0; ve OpenStreetMap.' },
  { ad: 'Ulaşım', a: [['#f0701c', 'Ana yollar'], ['#e6e6de', 'Sokaklar'], ['#ffffff', 'Vapur hatları']], n: 'Yollar ve vapur hatları: OpenStreetMap.' },
  { ad: 'Yükselti', a: [['#86c07c', 'Deniz kıyısı'], ['#dcd888', '30 m'], ['#e8b45c', '70 m'], ['#cf7a48', '130 m'], ['#a05a5e', '230 m ve üstü']], n: 'İnce çizgi 10 metrede, kalın çizgi 50 metrede bir. Yükseklik verisi: Terrain Tiles.' },
  { ad: 'Yokuş', a: [['#5cb876', 'Düz'], ['#ebd24a', 'Hafif yokuş (%5)'], ['#ee8f2c', 'Yokuş (%10)'], ['#cf3038', 'Dik yokuş (%15 ve üstü)']], n: 'Zeminin eğimi, yaklaşık. Yürüyüşünüzü buna göre seçebilirsiniz. Yükseklik verisi: Terrain Tiles.' },
];
let HATLAR = null;
// Vapur hatları: suyun üstünde akan kesik çizgiler; harita ve ışıklı gece görünümünde çıkar
function hatKur() {
  const p = [], b = [], ix = []; for (const [, P] of cizgiler('vap1', 'vap2')) { let s = 0; const n = P.length / 2; for (let i = 0; i < n; i++) { const x = P[i * 2] + G.x0, z = P[i * 2 + 1] + G.z0, a = Math.max(0, i - 1), c = Math.min(n - 1, i + 1); let dx = P[c * 2] - P[a * 2], dz = P[c * 2 + 1] - P[a * 2 + 1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; if (i) s += Math.hypot(P[i * 2] - P[i * 2 - 2], P[i * 2 + 1] - P[i * 2 - 1]); const o = p.length / 3; p.push(x, 0, z, x, 0, z); b.push(-dz, dx, 1, s, -dz, dx, -1, s); if (i) ix.push(o - 2, o - 1, o, o - 1, o + 1, o); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('aB', new THREE.Float32BufferAttribute(b, 4)); g.setIndex(p.length / 3 > 65535 ? new THREE.BufferAttribute(new Uint32Array(ix), 1) : ix);
  const m = malzeme({ side: THREE.DoubleSide, transparent: true, depthWrite: false, vertexShader: `uniform vec3 uCam;in vec4 aB;out vec3 vP;out vec2 vS;void main(){vec3 p=position;p.y=1.6;float d=distance(uCam,p);p.xz+=aB.xy*aB.z*max(1.1,d*.0016);vP=p;vS=vec2(aB.w,aB.z);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: GL.fragBas + `in vec2 vS;void main(){float d=distance(uCam,vP),k=max(1.,floor(log2(max(d,300.)/300.))+1.);float f=fract((vS.x-uTime*5.)/(22.*k));float a=smoothstep(.0,.06,f)*smoothstep(.60,.54,f)*smoothstep(1.,.6,abs(vS.y));vec3 i=(uKeyCol*max(uKeyDir.y,.1)+ambient(vec3(0.,1.,0.)))/PI;vec3 c=uStil<1.5?vec3(.97)*i*(uKatman>3.5&&uKatman<4.5?1.5:.9):vec3(.02,.20,.24);oC=vec4(c,a*(uKatman>3.5&&uKatman<4.5?1.:.62));}` });
  HATLAR = katman(new THREE.Mesh(g, m), 0); HATLAR.frustumCulled = false; HATLAR.renderOrder = 4; HATLAR.visible = false; SAHNE.add(HATLAR);
}
function stilSec(n, sessiz, once = null) { // once: katman kapanınca dönülecek görünüm
  O.stil = n; U.uStil.value = n; if (BUL) BUL.K.uSifir.value = 1; if (ISIK) ISIK.ilk = true; /* eski görünümün bulutu ve eski güneşin gölgesi yeni resme taşmasın */ O.katOnce = null; if (n !== 1) katmanSec(0, true); O.katOnce = once; U.uBulut.value.x = n ? 0 : .57; O.saatH = [O.saat, ...STIL_SAAT][n]; O.kesme = true; O.kara = Math.max(O.kara || 0, .75); if (HATLAR) HATLAR.visible = n === 1 || n === 2; document.body.dataset.stil = n;
  for (const e of $$('[data-stil]')) if (e.tagName === 'BUTTON') e.setAttribute('aria-pressed', +e.dataset.stil === (once ?? n)); for (const e of $$('.saat')) e.classList.toggle('kapali', n > 0); saatYaz(); if (!sessiz) altyazi(STIL_AD[n], n ? 'Karanlık şehir, parlayan yollar ve hatlar' : 'Günün saatini değiştirebilirsiniz', 3);
}
function katmanSec(k, sessiz) { document.body.toggleAttribute('data-lejant', k > 0);
  if (k && O.stil !== 1) stilSec(1, true, O.stil); else if (!k && O.katOnce != null) { const e = O.katOnce; O.katman = 0; stilSec(e, true); return; } O.katman = k; U.uKatman.value = k; for (const e of $$('#kat [data-k]')) e.setAttribute('aria-pressed', +e.dataset.k === k); const L = $('lej'); if (!L) return; const q = KATMAN[k]; L.hidden = !k; if (k) { L.innerHTML = ''; for (const [c, t] of q.a) { const s = document.createElement('span'), i = document.createElement('i'); i.style.background = c; s.append(i, t); L.append(s); } const n = document.createElement('small'); n.textContent = q.n; L.append(n); }
}
// ─────────────────────────────────────────────────────────────
//  HARİTA MODU: şehrin üstünde serbest kamera. Sürükle, yaklaş, döndür, bir binaya ya da gemiye dokun
// ─────────────────────────────────────────────────────────────
const _q = new V3(), _r = new V3(), IZO_SAAT = 14.4; // izometrik bakışta yandan gelen ışık: bir cephe aydınlık, öteki gölgede
class Gezgin {
  constructor() { this.harita = true; this.p = new V3(); this.poz = new V3(0, 400, 0); this.odak = new V3(); this.hv = new V3(); this.il = new V3(0, 0, -1); this.h = { x: 0, z: 0, d: 900, a: 0, e: .8 }; this.y = { ...this.h }; this.yaw = this.pitch = this.roll = this.hiz = this.v = this.irt = this.fold = this.fren = this.vurus = this.carpma = this.kopruAlti = this.kukre = this.termal = this.zy = 0; this.deniz = false; this.takip = null; this.yk = 2; this.izo = false; this.iz = 0; this.olcek = 1; }
  koy(x, z, d = 900, a = 0, e = .8) { Object.assign(this.h, { x, z, d, a, e }); Object.assign(this.y, this.h); this.zy = Math.max(0, yuk(x, z)); this.takip = null; this.yaz(); }
  git(x, z, d, a, e) { const h = this.h; h.x = x; h.z = z; if (d) h.d = d; if (a !== undefined) h.a = this.y.a + angDiff(this.y.a, a); if (e) h.e = e; this.yk = 1.35; this.takip = null; }
  yaz() { const y = this.y; this.p.set(y.x, this.zy, y.z); this.odak.copy(this.p); this.poz.set(y.x, this.zy + 400, y.z); this.yaw = y.a; this.il.set(-Math.sin(y.a), 0, -Math.cos(y.a)); }
  adim(dt) {
    if (!DONATI) donatiIndir(); const h = this.h, y = this.y, t = k => TUS[k] ? 1 : 0; let x = t('KeyD') + t('ArrowRight') - t('KeyA') - t('ArrowLeft') + DOK.x, z = t('KeyS') + t('ArrowDown') - t('KeyW') - t('ArrowUp') - DOK.y, a = t('KeyE') - t('KeyQ'), e = t('KeyR') * 0, d = 0;
    for (const p of kollar()) if (p && p.connected) { x += olu(p.axes[0] || 0, .13); z += olu(p.axes[1] || 0, .13); a += olu(p.axes[2] || 0, .13); e -= olu(p.axes[3] || 0, .13); d += (p.buttons[6]?.value || 0) - (p.buttons[7]?.value || 0); break; }
    if (x || z) { const v = h.d * .9 * dt * (TUS.ShiftLeft || TUS.ShiftRight ? 2.4 : 1), c = Math.cos(h.a), s = Math.sin(h.a); h.x += (x * c + z * s) * v; h.z += (z * c - x * s) * v; this.takip = null; this.yk = 6; O.elle = O.t; } if (a || e || d) { h.a += a * dt * 1.3; h.e += e * dt; h.d *= Math.exp(d * dt * 1.4); this.yk = 6; O.elle = O.t; }
    if (this.takip) { h.x = this.takip.x; h.z = this.takip.z; } if (O.tur) this.turAdim(dt);
    const iv = this.izo && !(O.kam.gec < 1) ? 1 : 0; /* kuştan ya da tekneden gelirken önce kamera süzülür, mercek sonra daralır */ this.iz = Math.abs(this.iz - iv) < .002 ? iv : damp(this.iz, iv, 3.2, dt); h.d = clamp(h.d, 42, this.enUzak()); h.e = this.izo ? clamp(h.e, .56, 1.2) : clamp(h.e, lerp(lerp(.16, .62, smooth(500, 4200, h.d)), 1.32, smooth(6000, 30000, h.d)), 1.53); const S = ilSinirKutu(), yt = S === G ? 0 : Math.tan((KAM.aspect < 1 ? 52 : 38) * RAD / 2) * h.d * .82, sr = (v, a, b, y) => a + y > b - y ? (a + b) / 2 : clamp(v, a + y, b - y); /* uzaklaştıkça il ekranın ortasına gelir */ h.x = sr(h.x, S.x0 + 60, S.x1 - 60, yt * KAM.aspect); h.z = sr(h.z, S.z0 + 60, S.z1 - 60, yt * .8);
    const k = this.takip ? 5 : this.yk; y.x = damp(y.x, h.x, k, dt); y.z = damp(y.z, h.z, k, dt); y.d = Math.exp(damp(Math.log(y.d), Math.log(h.d), Math.min(k, 7), dt)); y.a = damp(y.a, h.a, k * 1.2, dt); y.e = damp(y.e, h.e, k * 1.2, dt); this.zy = damp(this.zy, Math.max(0, yuk(y.x, y.z)), 3, dt); this.yaz(); this.hiz = 0;
  }
  // İzometrik bakışta mercek daralır, kamera aynı oranda geri çekilir: kadraj değişmez, koşut çizgiler koşut kalır
  kamera(c) { const y = this.y, F = (c.aspect < 1 ? 52 : 38) + [-4, 0, 6, 12][HIS.gorus], f = lerp(F, 7, this.iz), s = this.olcek = Math.tan(F * RAD / 2) / Math.tan(f * RAD / 2), d = y.d * s, q = Math.cos(y.e) * d; c.up.set(0, 1, 0); c.position.set(y.x + Math.sin(y.a) * q, this.zy + Math.sin(y.e) * d, y.z + Math.cos(y.a) * q); const t = Math.max(yuk(c.position.x, c.position.z), 0) + 4; if (c.position.y < t) c.position.y = t; c.lookAt(y.x, this.zy, y.z); this.fovE = F; c.fov = f; c.near = Math.max(clamp(y.d * .02, .6, 24), d - y.d - 500, y.d > 5600 ? y.d * .06 : 0); c.far = Math.max(6e4, y.d * 3.2); c.updateProjectionMatrix(); c.updateMatrixWorld(); }
  // Ayrıntı ve gölge seçimi bu göze göre yapılır: kamera uzaklaşsa da şehir aynı ayrıntıyla çizilir
  goz(o) { const y = this.y, q = Math.cos(y.e) * y.d; return o.set(y.x + Math.sin(y.a) * q, this.zy + Math.sin(y.e) * y.d, y.z + Math.cos(y.a) * q); }
  izoGec(v = !this.izo, sessiz) {
    if (v === this.izo) return; this.izo = v; O.elle = O.t; for (const b of $$('#bakS button')) b.setAttribute('aria-pressed', (b.dataset.b === '1') === v); $('bulI').setAttribute('aria-pressed', v); const h = this.h, E = this.once;
    if (v) { const o = { a: h.a, e: h.e, d: h.d }; h.a = (Math.round((h.a - PI / 4) / (PI / 2)) + .5) * PI / 2; h.e = .80; if (h.d > 9000) { h.x = IL.geri?.x ?? 0; h.z = IL.geri?.z ?? 0; } h.d = Math.min(h.d, 2200); this.once = { o, n: { a: h.a, e: h.e, d: h.d } }; this.yk = 2.6; if (!O.stil && ISIK.el > 6) { this.saatE = { akan: O.akan, saat: O.saat }; O.akan = false; O.saat = IZO_SAAT; saatYaz(); } }
    else if (E) { for (const k of ['a', 'e', 'd']) if (Math.abs(h[k] - E.n[k]) < .001) h[k] = E.o[k]; this.once = null; this.yk = 2.6; } // elle değiştirilmeyen yön, eğim ve uzaklık girişteki yerine döner
    if (!v && this.saatE) { if (Math.abs(O.saat - IZO_SAAT) < .05 && !O.akan) { O.akan = this.saatE.akan; O.saat = this.saatE.saat; saatYaz(); } this.saatE = null; }
    if (!sessiz) altyazi(v ? 'İzometrik bakış' : 'Kuş bakışı', v ? O.stil || HAVA.mev !== 'oto' ? 'Şehrin maketi gibi' : 'Şehrin maketi gibi, yaz ağaçlarıyla' : '', 3);
  }
  // ekrandaki noktanın altındaki yer
  yer(ex, ey, o = _q) { _r.set(ex / innerWidth * 2 - 1, 1 - ey / innerHeight * 2, .5).unproject(KAM).sub(KAM.position).normalize(); if (_r.y > -.03) return null; const t = (KAM.position.y - this.zy) / -_r.y; return t > this.y.d * 6 * this.olcek ? null : o.copy(KAM.position).addScaledVector(_r, t); }
  kaydir(x0, y0, x1, y1) { const a = this.yer(x0, y0, new V3()), b = this.yer(x1, y1, new V3()); if (!a || !b) return; const dx = a.x - b.x, dz = a.z - b.z; this.h.x = this.y.x + dx; this.h.z = this.y.z + dz; this.y.x += dx; this.y.z += dz; this.takip = null; this.yk = 7; this.yaz(); this.kamera(KAM); }
  // ex, ey verilirse o noktanın altındaki yer sabit kalır, harita onun çevresinde döner
  don(da, de, ex, ey) { const h = this.h, q = !this.takip && ex !== undefined && this.yer(ex, ey); if (q) { const c = Math.cos(da), s = Math.sin(da), x = h.x - q.x, z = h.z - q.z; h.x = q.x + x * c + z * s; h.z = q.z + z * c - x * s; } h.a += da; h.e += de; this.yk = 9; }
  // en uzak bakış: bütün il indiyse il ekrana sığana kadar
  enUzak() { if (this.izo) return 2600; if (!IL.hazir) return 5600; const t = Math.tan((KAM.aspect < 1 ? 52 : 38) * RAD / 2); return clamp(Math.max(47000 / (2 * t), 108000 / (2 * t * KAM.aspect)), 5600, 26e4); }
  yaklas(k, ex, ey) { const h = this.h, d = clamp(h.d * k, 42, this.enUzak()), q = !this.takip && ex !== undefined && this.yer(ex, ey); if (q) { const f = 1 - d / h.d; h.x += (q.x - h.x) * f; h.z += (q.z - h.z) * f; } h.d = d; this.yk = 7; }
  // kendiliğinden gezi: bir mekânın çevresinde ağır ağır döner, sonra ötekine süzülür
  turAdim(dt) { const T = O.tur; T.t -= dt; if (T.t <= 0) { const m = turSira(T); this.git(m.x, m.z, clamp(m.h * 4.6 + 90, 190, 1300), this.y.a + .5, .42 + Math.random() * .22); this.yk = .75; T.t = 13; } this.h.a += dt * .085; }
}
let GEZGIN = null;
const TUR_SIRA = ['Sultanahmet Camii', 'Ayasofya', 'Topkapı Sarayı', 'Yeni Cami', 'Süleymaniye Camii', 'Bozdoğan Kemeri', 'Fatih Camii', 'Yavuz Selim Camii', 'Eyüp Sultan Camii', 'Galata Kulesi', 'Taksim Camii', 'Dolmabahçe Sarayı', 'Ortaköy Camii', 'Rumeli Hisarı', 'Anadolu Hisarı', 'Küçüksu Kasrı', 'Büyük Çamlıca Camii', 'Kız Kulesi', 'Selimiye Kışlası', 'Haydarpaşa Garı'];
function turSira(T) { T.i = (T.i + 1) % TUR_SIRA.length; const m = MEKAN.find(q => q.ad === TUR_SIRA[T.i]); T.m = m; O.gor['y' + m.ad] = 1; altyazi(m.ad, m.soz, 7); return m; }
// Haritada kendiliğinden gezi; kuşta ve gemide seyir modu açılır (22g-seyir.js)
function turGec() {
  if (O.durum !== 'uc') return; if (!D.harita) return seyirAc(); if (O.tur) { O.tur = null; altyazi('Kumanda sizde', '', 2); } else { let i = 0, d = 1e9; TUR_SIRA.forEach((a, k) => { const m = MEKAN.find(q => q.ad === a), u = Math.hypot(m.x - D.p.x, m.z - D.p.z); if (u < d) { d = u; i = k; } }); O.tur = { i: i - 1, t: 0 }; } $('a_tur')?.setAttribute('aria-pressed', !!O.tur);
}
// Gemi, Boğaz'ın orta çizgisini izleyerek kendi kendine gider
function gemiOto(g) { const P = g.p, o = O.turY ??= ORTA.map(p => LL(...p)); let b = 0, d = 1e9; o.forEach((q, i) => { const u = Math.hypot(q[0] - P.x, q[1] - P.z); if (u < d) { d = u; b = i; } }); O.turN ??= 1; if (b >= 13) O.turN = -1; if (b <= 1) O.turN = 1; const q = o[clamp(b + O.turN, 0, o.length - 1)], e = angDiff(g.yaw, Math.atan2(-(q[0] - P.x), -(q[1] - P.z))); return { x: clamp(-e * 1.6, -1, 1), y: .62, kanat: false, fren: false }; }
// ── seçim: gemi, mekân ya da bina ──
const BIN_C = 32, BIN_G = { x0: G.x0, z0: G.z0, w: Math.ceil((G.x1 - G.x0) / BIN_C), h: Math.ceil((G.z1 - G.z0) / BIN_C) }; // binalar 32 birimlik ızgarada aranır
function binIzgara(B) {
  if (!B.bin) { const C = BIN_C, { x0, z0, w, h } = B.g || BIN_G, s = new Uint32Array(w * h + 1), id = new Uint32Array(B.n), k = new Uint32Array(B.n); for (let i = 0; i < B.n; i++) { k[i] = clamp(Math.floor((B.z[i] - z0) / C), 0, h - 1) * w + clamp(Math.floor((B.x[i] - x0) / C), 0, w - 1); s[k[i] + 1]++; } for (let i = 0; i < w * h; i++) s[i + 1] += s[i]; const o = s.slice(); for (let i = 0; i < B.n; i++) id[o[k[i]]++] = i; B.bin = { s, id }; } return B.bin;
}
function binaBul(ex, ey) {
  const C = BIN_C, c = KAM.position, r = _r.set(ex / innerWidth * 2 - 1, 1 - ey / innerHeight * 2, .5).unproject(KAM).sub(c).normalize().clone(); if (r.y > -.02) return null; const kk = (B, i) => { let k = B.kat[i]; return k > 127 ? Math.round((k - 128) * 2.5 / 3.1) : k; };
  for (let t = Math.max(0, (c.y - 330) / -r.y), n = 0; n < 900; n++) {
    const x = c.x + r.x * t, y = c.y + r.y * t, z = c.z + r.z * t, zy = yuk(x, z); if (y < Math.max(zy, 0)) return { x, z, y: Math.max(zy, 0) };
    const B = icG(x, z) ? BINA[z < KUZEY.z ? 1 : 0] : IL.K.get(ilNo(x, z))?.B; if (B && y - zy < 130) { const { x0, z0, w, h } = B.g || BIN_G, i0 = Math.floor((x - x0) / C), j0 = Math.floor((z - z0) / C); const { s, id } = binIzgara(B); for (let j = Math.max(0, j0 - 1); j <= Math.min(h - 1, j0 + 1); j++) for (let q = s[j * w + Math.max(0, i0 - 1)]; q < s[j * w + Math.min(w - 1, i0 + 1) + 1]; q++) { const i = id[q], dx = x - B.x[i], dz = z - B.z[i]; if (dx * dx + dz * dz > 3600 || y > zy + kk(B, i) * KATY + 2) continue; const co = Math.cos(B.aci[i]), si = Math.sin(B.aci[i]), u = (dx * co + dz * si) * 4, v = (-dx * si + dz * co) * 4; for (let p = B.ilk[i]; p < B.ilk[i + 1]; p++) { const o = B.po[p], m = B.pn[p]; let ic = false; for (let a = 0, b = m - 1; a < m; b = a++) { const ax = B.k[o + a * 2], ay = B.k[o + a * 2 + 1], bx = B.k[o + b * 2], by = B.k[o + b * 2 + 1]; if (ay > v !== by > v && u < (bx - ax) * (v - ay) / (by - ay) + ax) ic = !ic; } if (ic) return { x: B.x[i], z: B.z[i], y: zy, kat: Math.max(1, kk(B, i)), tur: B.tur[i], bil: B.bil[i], no: i + B.i0 }; } } }
    t += clamp((y - Math.max(zy, 0)) * .35, 1.6, 60);
  } return null;
}
const semtAdi = (x, z, d = 1500) => { let b = null; for (const s of SEMT) { const u = Math.hypot(s.x - x, s.z - z); if (u < d) { d = u; b = s; } } return b ? b.ad : icG(x, z) ? '' : ilYer(x, z)?.mah || ''; };
function sec(ex, ey) { // haritada dokunulan yeri tanır
  let b = null, d0 = 34; const ek = (x, y, z) => { _q.set(x, y, z).project(KAM); return _q.z > 1 ? 1e9 : Math.hypot((_q.x * .5 + .5) * innerWidth - ex, (-_q.y * .5 + .5) * innerHeight - ey); };
  for (const q of HUD.ad) if (q.m && !q.m.semt && +q.e.style.opacity) { const r = q.e.querySelector('span').getBoundingClientRect(); if (r.width && ex > r.left - 6 && ex < r.right + 6 && ey > r.top - 6 && ey < r.bottom + 12) return kartAc({ m: q.m }); }
  for (const t of CN.t) { const d = ek(t.x, 4, t.z); if (d < d0) { d0 = d; b = { tekne: t }; } } for (const m of MEKAN) { const d = Math.min(ek(m.x, m.y - m.h * .5, m.z), ek(m.x, m.y, m.z)); if (d < d0) { d0 = d; b = { m }; } } if (!b && D.y.d < 900) for (const m of [...REHBER.ad, ...YAD.yk]) { const d = ek(m.x, m.y - m.h * .6, m.z); if (d < d0) { d0 = d; b = { m }; } } if (!b && D.y.d < 900) for (const m of ANIT.ad) { const d = Math.min(ek(m.x, m.y - m.h * .7, m.z), ek(m.x, m.y - m.h * .3, m.z)); if (d < d0) { d0 = d; b = { m }; } } if (!b) { const q = binaBul(ex, ey); if (!q) return kartKapat(); b = { q }; } kartAc(b);
}
const TEKNE_AD = { halic: ['Haliç vapuru', 'Eminönü ile Eyüp arasında, köprülerin altından gidiyor'], vapur: ['Şehir hatları vapuru', 'İki yaka arasında yolcu taşıyor'], konteyner: ['Konteyner gemisi', 'Boğaz’dan transit geçiyor'], tanker: ['Tanker', 'Boğaz’dan transit geçiyor'], dokme: ['Dökme yük gemisi', 'Tahıl ya da maden taşır, Boğaz’dan transit geçiyor'], yolcu: ['Yolcu gemisi', 'Limandan limana gezen büyük yolcu gemisi'], araba: ['Arabalı vapur', 'Sirkeci ile Harem arasında araç taşıyor'], balikci: ['Balıkçı teknesi', 'Ağ peşinde, ağır ağır dolaşıyor'], yelkenli: ['Yelkenli', 'Rüzgârla geziyor'] };
// Binanın kartı: neyin haritada yazdığını, neyin tahmin olduğunu söyler. bil baytını kaynak/bogaz/veri/bilgi.py yazar
const BINA_TUR = ['', 'apartman', 'müstakil ev', 'konut', 'okul', 'üniversite binası', 'sağlık yapısı', 'öğrenci yurdu', 'kamu binası', 'ibadet yapısı', 'ticaret yapısı', 'otel', 'büro binası', 'sanayi yapısı ya da depo', 'yardımcı yapı', 'kültür ya da spor yapısı', 'istasyon yapısı'];
const BINA_ALAN = { 3: 'konut', 4: 'okul', 5: 'üniversite', 6: 'hastane', 8: 'kamu', 9: 'ibadet', 10: 'ticaret', 13: 'sanayi', 14: 'garaj', 15: 'spor' };
let DONATI = null; const DONATI_KAT = new Map(); // okul, hastane ve kamu yapılarının adları, çizim boyundan farklı yazılmış kat sayıları: harita ilk açıldığında iner
async function donatiIndir() {
  if (DONATI) return; DONATI = new Map(); try { const j = JSON.parse(new TextDecoder().decode(await veri('donati'))); let n = 0; for (let i = 0; i < j.b.length; i += 2) DONATI.set(n += j.b[i], j.ad[j.b[i + 1]]); n = 0; for (let i = 0; i < j.k.length; i += 2) DONATI_KAT.set(n += j.k[i], j.k[i + 1]); } catch (e) { console.warn('Yapı adları inemedi', e); setTimeout(() => DONATI = null, 3e4); }
}
function binaSoz(q) {
  const yaz = DONATI_KAT.get(q.no), k = yaz ? 2 : q.bil & 3, kendi = q.bil & 4, t = q.bil >> 3, ad = DONATI?.get(q.no), T = kendi ? BINA_TUR[t] : 'bina', kat = `${k ? '' : 'yaklaşık '}${yaz || q.kat} katlı ${T}`;
  const S = [k === 2 ? 'Kat sayısı haritada yazıyor.' : k ? 'Kat sayısı, haritada yazan yüksekliğinden hesaplandı.' : 'Kat sayısı tahmin: çevresindeki binalara bakılarak hesaplandı, birkaç kat şaşabilir.'];
  if (!kendi) S.push(BINA_ALAN[t] ? `Türü haritada yazmıyor; ${ad ? ad + ' alanında' : BINA_ALAN[t] + ' alanında'} duruyor.` : (yaz || q.kat) > 15 ? 'Türü haritada yazmıyor.' : 'Türü haritada yazmıyor, büyük olasılıkla konut.');
  if (ad && kendi) { S.unshift(kat[0].toLocaleUpperCase('tr') + kat.slice(1) + '.'); return [ad, S.join(' ')]; } return [kat[0].toLocaleUpperCase('tr') + kat.slice(1), S.join(' ')];
}
function kartAc(b) {
  const K = $('kartY'), A = $('kartD'); A.innerHTML = ''; $('kartS').replaceChildren(); const dg = (t, f, ana) => { const e = document.createElement('button'); e.type = 'button'; e.textContent = t; if (ana) e.className = 'ana'; e.onclick = () => { f(); }; A.append(e); }; let ad, soz, x, z; O.tur = null;
  if (b.tekne) { [ad, soz] = TEKNE_AD[b.tekne.tip]; const t = b.tekne; dg('Takip et', () => { D.git(t.x, t.z, clamp(t.boy * 3.4, 60, 420), undefined, .42); D.takip = t; kartKapat(); altyazi(ad, 'Takip ediliyor. Haritayı kaydırınca bırakır', 4); }, 1); }
  else if (b.m) { ({ ad, soz, x, z } = b.m); const m = b.m, gk = tarihKonu(ad); if (gk) dg(gk.bl || 'Tarihini aç', () => tarihAc(gk), 1); dg('Yaklaş', () => { D.git(x, z, clamp(m.h * 4.2 + 60, 150, 1200), undefined, .5); kartKapat(); }); dg(aracAl('marti').ile, () => { basla('marti', m); }, !gk); if (!gemiGitmez(m)) dg(aracAl('gemi').ile, () => { basla('gemi', m); }); if (m.soz && !m.anit) bilgiYaz(m, $('kartS'), A); }
  else { const q = b.q, s = semtAdi(q.x, q.z, 620); /* en çok bir kilometre: uzaktaki semtin adı yazılmaz */ x = q.x; z = q.z; const su = kiyi(x, z) < 0; if (q.kat) [ad, soz] = binaSoz(q); else { ad = su ? 'Deniz' : 'Seçtiğiniz nokta'; soz = `Yükseklik ${Math.round(Math.max(0, q.y) / DIKEY)} metre.`; } if (s) soz = s + ' çevresi. ' + soz; const h = Math.max(12, (q.kat || 0) * KATY + 6), m = { ad: s || 'Seçilen nokta', soz: '', x, z, y: Math.max(0, yuk(x, z)) + h, h }; dg('Yaklaş', () => { D.git(x, z, 120, undefined, .5); kartKapat(); }); if (su && !gemiGitmez(m)) dg(aracAl('gemi').ile, () => basla('gemi', m), 1); else dg(aracAl('marti').ile, () => basla('marti', m), 1); }
  $('kartB').textContent = b.m?.rhb?.tam || ad; $('kartA').textContent = soz; K.classList.add('acik');
}
function kartKapat() { $('kartY').classList.remove('acik'); }
function gezginDinle() {
  const cv = $('tuval'), acik = () => O.durum === 'uc' && O.mod === 'harita' && !O.dur && !O.tarih; let f = null; const P = new Map(); let iki = null; const ikiBak = ilk => { const [a, b] = [...P.values()]; return { u: Math.hypot(a.x - b.x, a.y - b.y), a: Math.atan2(b.y - a.y, b.x - a.x), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, p: [a, b], ilk: ilk || [a, b] }; };
  cv.addEventListener('pointerdown', e => { if (!acik()) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (h) {} P.set(e.pointerId, { x: e.clientX, y: e.clientY }); O.elle = O.t; turBirak(); if (P.size === 1) f = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now(), don: e.button === 2 || e.button === 1 || e.ctrlKey || e.shiftKey || e.altKey, yol: 0 }; else { f = null; iki = ikiBak(); } });
  addEventListener('pointermove', e => { if (!acik() || !P.has(e.pointerId)) return; P.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (P.size === 1 && f) { f.yol += Math.abs(e.clientX - f.x) + Math.abs(e.clientY - f.y); if (f.don) D.don(-(e.clientX - f.x) * .0052, (e.clientY - f.y) * .0042); else if (f.yol > 4) { D.kaydir(f.x, f.y, e.clientX, e.clientY); f.vx = e.clientX - f.x; f.vy = e.clientY - f.y; f.vt = performance.now(); } f.x = e.clientX; f.y = e.clientY; }
    else if (P.size === 2 && iki) { // önce ne yapılmak istendiği anlaşılır: yan yana kayan iki parmak haritayı döndürüp eğer; açılan ya da burulan parmaklar yaklaştırır ve ortalarındaki yerin çevresinde döndürür
      const n = ikiBak(iki.ilk); if (!iki.tur) { const [p, q] = iki.ilk, r = [n.p[0].x - p.x, n.p[0].y - p.y, n.p[1].x - q.x, n.p[1].y - q.y], l = Math.hypot(r[0], r[1]), m = Math.hypot(r[2], r[3]); if (Math.max(l, m) < 9) return; n.tur = Math.min(l, m) > 5 && r[0] * r[2] + r[1] * r[3] > .7 * l * m ? 'kay' : 'bur'; } else n.tur = iki.tur;
      if (n.tur === 'kay') D.don(-(n.x - iki.x) * .0062, (n.y - iki.y) * .0042); else { D.yaklas(clamp(iki.u / Math.max(n.u, 20), .8, 1.25), n.x, n.y); D.don(angDiff(iki.a, n.a) * 1.25, 0, n.x, n.y); } iki = n; } });
  const son = e => { if (!P.delete(e.pointerId) || !acik()) return; if (!P.size && f) { if (e.type === 'pointerup' && f.yol < 7 && performance.now() - f.t < 450 && !f.don) sec(e.clientX, e.clientY); else if (f.vt && performance.now() - f.vt < 60 && !f.don) { const a = D.yer(f.x, f.y, new V3()), b = D.yer(f.x + f.vx * 9, f.y + f.vy * 9, new V3()); if (a && b) { D.h.x += (a.x - b.x) * .9; D.h.z += (a.z - b.z) * .9; D.yk = 3.4; } } f = null; } iki = null; if (P.size === 1) { const [a] = [...P.values()]; f = { ...a, sx: a.x, sy: a.y, t: 0, yol: 9 }; } };
  addEventListener('pointerup', son); addEventListener('pointercancel', son);
  // dokunmatik yüzeyde yana kaydırma ya da Shift ile tekerlek döndürür, dikey tekerlek yaklaştırır
  addEventListener('wheel', e => { if (!acik() || O.tarih || e.target !== cv) return; O.elle = O.t; const yan = !e.ctrlKey && (Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.2 ? e.deltaX : e.shiftKey ? e.deltaY : 0); if (yan) { e.preventDefault(); turBirak(); D.don(clamp(yan * (e.deltaMode ? 30 : 1), -120, 120) * -.0032, 0); } else D.yaklas(tekerlek(e), e.clientX, e.clientY); }, { passive: false });
  cv.addEventListener('dblclick', e => { if (acik()) D.yaklas(.45, e.clientX, e.clientY); });
}
