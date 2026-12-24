// ─────────────────────────────────────────────────────────────
//  GELENEK: takvimdeki özel günler (Ramazan akşamı, 29 Mayıs, 29 Ekim)
// ─────────────────────────────────────────────────────────────
// ?gun=2027-05-29 deneme içindir: uygulama o günü bugün sayar
const GELENEK_GUN = () => { const g = QS.get('gun'), t = g && /^\d{4}-\d\d-\d\d$/.test(g) ? new Date(g + 'T12:00:00') : null; return t && !isNaN(t) ? t : new Date(); };
const OZEL = {
  yok: { ad: 'Olağan gün' },
  ramazan: { ad: 'Ramazan akşamı', sa: 19.62, soz: 'Minarelerin ışıkları yanıyor', alt: 'İki minare arasında ışıkla yazılan yazıya mahya denir. Bilinen en eski resmi 1578’den.', git: ['Sultanahmet Camii', 'Sultanahmet’e git'], not: 'Minare ışıkları, mahya ve meydanda iftar sofraları.' },
  fetih: { ad: '29 Mayıs', sa: 10.4, soz: '29 Mayıs 1453, İstanbul’un fethi', alt: 'Kuşatma yaklaşık yedi hafta sürdü. Rumeli Hisarı bir yıl önce, 1452’de yapıldı.', git: ['Rumeli Hisarı', 'Rumeli Hisarı’na git'], not: 'Surlarda ve hisarda bayraklar; Rumeli Hisarı’nın 1452’deki yapılışı.' },
  cumhuriyet: { ad: '29 Ekim', sa: 19.62, soz: '29 Ekim 1923, Cumhuriyet’in ilanı', alt: 'Ankara’daki ilan 101 pare top atışıyla duyuruldu. 1925’te bayram ilan edildi.', git: ['Ortaköy Camii', 'Işıklı köprüyü gör'], not: 'Köprüler kırmızı beyaz, meydanlarda bayraklar.' },
};
// Ramazan ayı tarayıcının Ümmülkura takviminden bulunur; Diyanet takvimiyle bir gün oynayabilir, bu yüzden bilinen yıllar elle yazılır (son gün arife)
const RAMAZAN = { 2027: ['2027-02-08', '2027-03-08'] };
function bugunOzel(t = GELENEK_GUN()) {
  const a = t.getMonth() + 1, g = t.getDate(), y = t.getFullYear(); if (a === 5 && g === 29) return 'fetih'; if (a === 10 && g === 29) return 'cumhuriyet';
  const s = `${y}-${String(a).padStart(2, '0')}-${String(g).padStart(2, '0')}`, r = RAMAZAN[y]; if (r) return s >= r[0] && s <= r[1] ? 'ramazan' : 'yok'; try { return new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { month: 'numeric' }).format(t).startsWith('9') ? 'ramazan' : 'yok'; } catch (e) { return 'yok'; }
}
// Mahya yalnız Ramazan'da yanar. İki yazı da TDV İslâm Ansiklopedisi'nin mahya maddesinden
const MAHYA = [['HOŞ GELDİN', 'YA RAMAZAN'], ['ON BİR AYIN SULTANI']];
const GEL = { sec: 'yok', t: 1e3, k: 0, sira: { value: 1e9 }, ram: null, mah: [], bay: null, yon: { value: new V2(1, 0) }, yer: [] };
const MINARE = []; // [x, y, z, yarıçap]: her şerefenin dünyadaki yeri
// ── Mahya ── iki minare arasına ışıkla yazı: q {M, x0, x1, y, z} yazının asıldığı yer; satırlar üstten alta
function mahyaYaz(L, q, satirlar, gec, ters) {
  const c = document.createElement('canvas'); c.width = 400; c.height = 22; const g = c.getContext('2d', { willReadFrequently: true }); g.font = 'bold 19px Arial, sans-serif'; g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillStyle = '#fff';
  satirlar.forEach((yazi, si) => { g.clearRect(0, 0, 400, 22); g.fillText(yazi, 200, 12); const w = Math.min(398, g.measureText(yazi).width), d = g.getImageData(0, 0, 400, 22).data, X0 = 200 - w / 2, en = satirlar.length > 1 ? sat(w / Math.max(...satirlar.map(s => g.measureText(s).width))) : 1; for (let j = 0; j < 22; j++) for (let i = 0; i < 400; i++) if (d[(j * 400 + i) * 4 + 3] > 120) { const u = .5 + ((i - X0) / w - .5) * en, p = new V3(lerp(q.x0, q.x1, .04 + .92 * (ters ? 1 - u : u)), q.y - si * 9.6 - j * .42 - 3 * Math.sin(u * PI), q.z).applyMatrix4(q.M), a = p.toArray(); L.ekle(a, [2.6, 1.7, .75], .12, { b: [a[0] + (gec ? gec + si * 2.6 + u * 2.4 : 0), a[1], a[2]] }); } });
}
// Yazı hangi yandan bakılırsa bakılsın okunur: iki yüzü ayrı kurulur, kameranın olduğu yan gösterilir (gelenekAdim)
function mahyaKur() {
  const T = new Teller(), g = new THREE.Group(); GEL.yer.forEach((q, i) => {
    const a = new V3(q.x0, q.y + 1, q.z).applyMatrix4(q.M), b = new V3(q.x1, q.y + 1, q.z).applyMatrix4(q.M), f = t => { const p = a.clone().lerp(b, t); p.y -= 3 * Math.sin(t * PI); return p.toArray(); }; for (let k = 0; k < 12; k++) T.ekle(f(k / 12), f((k + 1) / 12), .02, [.1, .1, .1]);
    const y = [0, 1].map(s => { const L = new Isiklar(); mahyaYaz(L, q, MAHYA[i], 7 + i * 1.5, !s); const m = L.mesh({ sira: GEL.sira }); g.add(m); return m; }), n = b.clone().sub(a).cross(new V3(0, 1, 0)); GEL.mah.push({ y, a, n });
  }); g.add(T.mesh()); return g;
}
// ── Ramazan ── şerefe ışıkları Sultanahmet'ten dalga dalga yayılır; meydanda iftar sofraları
function ramazanKur() {
  const L = new Isiklar(), g = new THREE.Group(), [mx, mz] = [YER.sultanahmet.x, YER.sultanahmet.z]; for (const [x, y, z, r] of MINARE) { const n = r > 2 ? 9 : r > 1.3 ? 7 : 4, gec = .6 + Math.min(13, Math.hypot(x - mx, z - mz) / 420) + hash2(x | 0, z | 0) * .8; for (let i = 0; i < n; i++) { const a = i / n * TAU, X = x + Math.cos(a) * r, Z = z + Math.sin(a) * r; L.ekle([X, y, Z], [3.4, 2.15, .82], .30, { b: [X + gec, y, Z] }); } }
  const lm = L.mesh({ sira: GEL.sira, en: .62 }); lm.frustumCulled = false; g.add(lm, mahyaKur(), sofraKur()); SAHNE.add(g); return g;
}
function sofraKur() {
  const B = new Yapici(), L = new Isiklar(), a = LL(41.0050, 28.97455), b = LL(41.00705, 28.97645), h = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / h, uz = (b[1] - a[1]) / h, yw = Math.atan2(-uz, ux), bez = [.80, .78, .74], ah = [.36, .24, .14]; let n = 0;
  for (let i = 0; i * 6.6 < h - 6; i++) for (const s of [-21, -16, -11, -6, 6, 11, 16, 21]) { if (n > 71) break;
    const x = a[0] + ux * (3 + i * 6.6) - uz * s, z = a[1] + uz * (3 + i * 6.6) + ux * s, y = yuk(x, z); if ([[0, 0], [2.6, 0], [-2.6, 0], [0, 1.2], [0, -1.2]].some(([p, q]) => engel(x + ux * p - uz * q, z + uz * p + ux * q) > y + .9)) continue; n++;
    B.yer(x, y, z, yw); B.f = .5; B.kutu(0, .70, 0, 5.8, .08, .82, bez, MZ.SOFRA); for (const t of [-1, 1]) { B.kutu(0, .42, t * .42, 5.8, .3, .02, bez, MZ.SOFRA); B.kutu(0, .38, t * .95, 5.6, .07, .32, ah, MZ.SOFRA); for (const e of [-2.4, 2.4]) { B.kutu(e, 0, t * .3, .07, .7, .07, ah, MZ.SOFRA); B.kutu(e, 0, t * .95, .06, .4, .26, ah, MZ.SOFRA); } }
    B.f = 0; for (let k = 0; k < 6; k++) for (const t of [-1, 1]) { const e = -2.35 + k * .94, r = hash2(i * 13 + k, s * 7 + t), c = [[.55, .1, .12], [.10, .22, .42], [.62, .58, .50], [.14, .32, .22], [.5, .36, .12], [.18, .18, .2]][r * 6 | 0]; B.kutu(e, .79, t * .20, .24, .03, .24, [.92, .92, .9], MZ.SOFRA); if (r > .9) continue; const o = (r * 37 % 1 - .5) * .12; B.kutu(e, .44, t * (.95 + o), .44, .60, .28, c, MZ.SOFRA); B.kutu(e, .42, t * .70, .38, .16, .42, [.12, .12, .15], MZ.SOFRA); B.kutu(e, 1.06, t * (.90 + o), .20, .25, .21, r * 91 % 1 > .5 ? [.60, .42, .32] : c.map(q => q * .7 + .2), MZ.SOFRA); }
    B.geri(); for (const e of [-1.6, 1.6]) { const X = x + ux * e, Z = z + uz * e; L.ekle([X, y + 1.02, Z], [2.2, 1.35, .55], .06, { b: [X + 4 + i * .12, y, Z] }); }
  }
  const m = katman(new THREE.Mesh(B.geo(), yapiMalzemesi()), 0, 1), g = new THREE.Group(); g.add(m, L.mesh({ sira: GEL.sira })); g.n = n; g.orta = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; return GEL.sofra = g;
}
// ── Bayraklar ── bütün bayraklar rüzgârla aynı yöne döner
function bayrakDizi(P) {
  const g0 = new THREE.PlaneGeometry(1.5, 1, 14, 6); g0.translate(.75, 0, 0); const g = new THREE.InstancedBufferGeometry(); g.index = g0.index; for (const k of ['position', 'uv']) g.setAttribute(k, g0.attributes[k]); g.setAttribute('iA', new THREE.InstancedBufferAttribute(new Float32Array(P.flat()), 4)); g.instanceCount = P.length; const T = new Teller(), G2 = new THREE.Group();
  const m = malzeme({ side: THREE.DoubleSide, uniforms: { uYon: GEL.yon }, vertexShader: `in vec4 iA;uniform float uTime;uniform vec2 uYon;out vec3 vP,vN;out vec2 vQ;void main(){vQ=uv*vec2(1.5,1.);float x=position.x,g=length(uYon),f=x*4.2-uTime*(4.+g*3.)+iA.x*3.7+iA.z,a=.13*x;vec2 d=uYon/max(g,.01);float s=sin(f)*a;vec3 l=vec3(x*(1.-.03*x),position.y-(1.-min(g,1.))*x*x*.16,s);vec4 w=vec4(iA.xyz+iA.w*vec3(d.x*l.x-d.y*l.z,l.y,d.y*l.x+d.x*l.z),1.);vec3 n=normalize(vec3(-cos(f)*a*4.2,0.,1.));vP=w.xyz;vN=vec3(d.x*n.x-d.y*n.z,0.,d.y*n.x+d.x*n.z);gl_Position=projectionMatrix*viewMatrix*w;}`, fragmentShader: BAYRAK_FRAG });
  const b = katman(new THREE.Mesh(g, m), 0, 1, 2); b.frustumCulled = false; for (const [x, y, z, h] of P) T.ekle([x, Math.max(y - h * 3.1, Math.max(0, yuk(x, z))), z], [x, y + h * .6, z], .06 * h, [.7, .7, .68]); G2.add(b, T.mesh()); SAHNE.add(G2); return G2;
}
function bayrakYerleri(k) {
  const P = [], ek = (x, z, h, y) => { const q = y ?? Math.max(0, yuk(x, z)); P.push([x, q + h * 3.1, z, h]); }, sira = (la, lo, a, n, ara, h) => { const [x, z] = LL(la, lo); for (let i = 0; i < n; i++) { const t = (i - (n - 1) / 2) * ara, X = x + Math.cos(a) * t, Z = z + Math.sin(a) * t; if (kiyi(X, Z) > .5 && engel(X, Z) < yuk(X, Z) + 1) ek(X, Z, h); } };
  const gk = KOPRULER.find(q => q.ad === 'Galata Köprüsü'); if (gk) for (let i = 1; i < 14; i++) for (const s of [-1, 1]) { const a = gk.pt(i / 14, s * (gk.y.w / 2 - .3), 0); ek(a[0], a[2], 2.1, a[1]); }
  for (const [la, lo, a, n] of [[41.0369, 28.9851, .6, 9], [41.0419, 29.0063, 0, 7], [41.0473, 29.0269, .4, 6], [41.0268, 29.0150, 1.2, 7], [40.9907, 29.0236, .8, 7], [41.0170, 28.9722, .3, 7], [41.0060, 28.9756, .9, 8], [41.0392, 28.9968, .5, 7]]) sira(la, lo, a, n, 8, 2.6);
  if (k === 'fetih') { for (const [x, y, z, h] of HISAR_BAYRAK()) P.push([x, y, z, h]); for (const [la, lo] of [[41.0291, 28.9358], [41.0190, 28.9245], [41.0215, 28.9279], [41.0136, 28.9226], [41.0058, 28.9216], [40.9932, 28.9228]]) { const [x, z] = LL(la, lo), y = engel(x, z); ek(x, z, 3, Math.max(y, yuk(x, z))); } }
  return P;
}
function gunSec(k, o = {}) {
  if (!Object.hasOwn(OZEL, k)) return; const S = OZEL[k]; GEL.sec = k; GEL.t = o.oto ? 1e3 : 0; gunYaz(); if (GEL.bay) { SAHNE.remove(GEL.bay); GEL.bay.traverse(m => { m.geometry?.dispose(); if (m.material && m.material !== Teller.m) m.material.dispose(); }); GEL.bay = null; } if (k === 'fetih' || k === 'cumhuriyet') GEL.bay = bayrakDizi(bayrakYerleri(k)); if (k === 'ramazan') GEL.ram ||= ramazanKur(); if (GEL.ram) GEL.ram.visible = k === 'ramazan';
  if (S.sa && !o.oto && !O.stil) { O.akan = false; O.saat = S.sa; saatYaz(); } if (O.dur) gelenekAdim(0); if (S.soz && !o.sessiz && O.durum === 'uc' && !O.dur) altyazi(S.soz, S.alt, 9);
}
function gunYaz() { const S = OZEL[GEL.sec]; for (const b of $$('.ozS button')) b.setAttribute('aria-pressed', b.dataset.k === GEL.sec); for (const e of $$('.ozN')) { e.hidden = !S.git; if (S.git) { e.firstElementChild.textContent = S.not; e.lastElementChild.textContent = S.git[1]; } } }
function gelenekKur() {
  for (const s of $$('.ozS')) for (const k in OZEL) { const b = document.createElement('button'); b.type = 'button'; b.dataset.k = k; b.textContent = OZEL[k].ad; b.onclick = () => { gunSec(k); if (O.dur) ciz(0, odakYer()); }; s.append(b); }
  for (const e of $$('.ozN button')) e.onclick = () => { const m = MEKAN.find(q => q.ad === OZEL[GEL.sec].git?.[0]); if (!m) return; havaPanel(false); if (O.dur) duraklat(false); basla(O.mod, m); }; const q = bugunOzel(); GEL.oto = q; if (q !== 'yok') gunSec(q, { oto: 1, sessiz: 1 }); else gunYaz();
}
function gelenekAdim(dt) {
  const k = GEL.sec, gece = U.uGece.value; if (k === 'ramazan' && gece > .12) GEL.t += dt; else if (gece < .05 && GEL.t < 900) GEL.t = 0; GEL.sira.value = k === 'ramazan' ? GEL.t : 1e9; U.uOzel.value.x = damp(U.uOzel.value.x, k === 'cumhuriyet' ? 1 : 0, 1.2, dt || 9);
  const v = RUZ.v, g = Math.max(.3, Math.min(1.4, RUZ.guc / 8)), l = Math.hypot(v.x, v.z) || 1; GEL.yon.value.set(v.x / l * g, v.z / l * g); if (k === 'ramazan') { const s = GEL.sofra, p = KAM.position; for (const m of GEL.mah) { const o = (p.x - m.a.x) * m.n.x + (p.z - m.a.z) * m.n.z > 0; m.y[0].visible = !o; m.y[1].visible = o; } s.visible = k === 'ramazan' && ISIK.el < 4 && Math.hypot(p.x - s.orta[0], p.z - s.orta[1]) < 900; }
}
