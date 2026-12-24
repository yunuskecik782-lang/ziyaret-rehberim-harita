// ─────────────────────────────────────────────────────────────
//  GELENEK: Ramazan-ı Şerif akşamı
// ─────────────────────────────────────────────────────────────
// ?gun=2027-02-20 deneme içindir: uygulama o günü bugün sayar
const GELENEK_GUN = () => { const g = QS.get('gun'), t = g && /^\d{4}-\d\d-\d\d$/.test(g) ? new Date(g + 'T12:00:00') : null; return t && !isNaN(t) ? t : new Date(); };
const OZEL = {
  yok: { ad: 'Olağan gün' },
  ramazan: { ad: 'Ramazan-ı Şerif', sa: 19.62, soz: 'Minarelerin ışıkları yanıyor', alt: 'İki minare arasına ışıkla yazılan yazıya mahya denir. TDV İslâm Ansiklopedisi’ne göre 1578’de İstanbul’a gelen Schweigger’in seyahatnamesinde bir mahya resmi vardır.', git: ['Sultanahmet Camii', 'Sultanahmet’e git'], not: 'Minare ışıkları, mahya ve meydanda iftar sofraları.' },
};
// Gün akşamla başlar: ilk teravih arife akşamıdır, bayram gecesinde mahya yanmaz. Ramazan ayı tarayıcının Ümmülkura takviminden bulunur; Diyanet takvimiyle bir gün oynayabilir, bu yüzden bilinen yıllar elle yazılır
const RAMAZAN = { 2027: ['2027-02-08', '2027-03-08'] };
function bugunOzel(t = GELENEK_GUN()) {
  t = new Date(+t + 6 * 36e5);
  const a = t.getMonth() + 1, g = t.getDate(), y = t.getFullYear(), s = `${y}-${String(a).padStart(2, '0')}-${String(g).padStart(2, '0')}`, r = RAMAZAN[y]; if (r) return s >= r[0] && s <= r[1] ? 'ramazan' : 'yok'; try { return new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { month: 'numeric' }).format(t).startsWith('9') ? 'ramazan' : 'yok'; } catch (e) { return 'yok'; }
}
// Mahya yalnız Ramazan'da yanar. İki yazı da TDV İslâm Ansiklopedisi'nin mahya maddesinden
const MAHYA = [['HOŞ GELDİN', 'YA RAMAZAN'], ['ON BİR AYIN SULTANI']];
const GEL = { sec: 'yok', t: 1e3, k: 0, sira: { value: 1e9 }, ram: null, mah: [], yer: [], once: 0 };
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
    const y = [0, 1].map(s => { const L = new Isiklar(); mahyaYaz(L, q, MAHYA[i], 7 + i * 1.5, !s); const m = L.mesh({ sira: GEL.sira }); g.add(m); return m; }), n = b.clone().sub(a).cross(new V3(0, 1, 0)); GEL.mah.push({ y, a, b, n });
  }); g.add(T.mesh()); return g;
}
// ── Ramazan ── şerefe ışıkları Sultanahmet'ten dalga dalga yayılır; meydanda iftar sofraları
function ramazanKur() {
  const L = new Isiklar(), g = new THREE.Group(), [mx, mz] = [YER.sultanahmet.x, YER.sultanahmet.z]; for (const [x, y, z, r] of MINARE) { const n = r > 2 ? 9 : r > 1.3 ? 7 : 4, gec = .6 + Math.min(13, Math.hypot(x - mx, z - mz) / 420) + hash2(x | 0, z | 0) * .8; for (let i = 0; i < n; i++) { const a = i / n * TAU, X = x + Math.cos(a) * r, Z = z + Math.sin(a) * r; L.ekle([X, y, Z], [3.4, 2.15, .82], .30, { b: [X + gec, y, Z] }); } }
  const lm = L.mesh({ sira: GEL.sira, en: .62 }); lm.frustumCulled = false; g.add(lm, mahyaKur(), sofraKur()); SAHNE.add(g); return g;
}
function sofraKur() {
  const B = new Yapici(), L = new Isiklar(), a = LL(41.0050, 28.97455), b = LL(41.00705, 28.97645), h = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / h, uz = (b[1] - a[1]) / h, yw = Math.atan2(-uz, ux), bez = [.56, .54, .50], ah = [.36, .24, .14]; let n = 0;
  for (let i = 0; i * 6.6 < h - 6; i++) for (const s of [-21, -16, -11, -6, 6, 11, 16, 21]) { if (n > 71) break;
    const x = a[0] + ux * (3 + i * 6.6) - uz * s, z = a[1] + uz * (3 + i * 6.6) + ux * s, y = yuk(x, z); if ([[0, 0], [2.6, 0], [-2.6, 0], [0, 1.2], [0, -1.2]].some(([p, q]) => engel(x + ux * p - uz * q, z + uz * p + ux * q) > y + .9)) continue; n++;
    B.yer(x, y, z, yw); B.f = .5; B.kutu(0, .70, 0, 5.8, .08, .82, bez, MZ.SOFRA); for (const t of [-1, 1]) { B.kutu(0, .42, t * .42, 5.8, .3, .02, bez, MZ.SOFRA); B.kutu(0, .38, t * .95, 5.6, .07, .32, ah, MZ.SOFRA); for (const e of [-2.4, 2.4]) { B.kutu(e, 0, t * .3, .07, .7, .07, ah, MZ.SOFRA); B.kutu(e, 0, t * .95, .06, .4, .26, ah, MZ.SOFRA); } }
    B.f = 0; for (let k = 0; k < 6; k++) for (const t of [-1, 1]) { const e = -2.35 + k * .94, r = hash2(i * 13 + k, s * 7 + t), c = [[.55, .1, .12], [.10, .22, .42], [.62, .58, .50], [.14, .32, .22], [.5, .36, .12], [.18, .18, .2]][r * 6 | 0]; B.kutu(e, .79, t * .20, .24, .03, .24, [.92, .92, .9], MZ.SOFRA); if (r > .9) continue; const o = (r * 37 % 1 - .5) * .12; B.torna(e, .44, t * (.95 + o), [[.21, 0], [.23, .22], [.24, .42], [.17, .56], [.07, .62]], 7, c, MZ.SOFRA); for (const g of [-1, 1]) B.kutu(e + g * .21, .72, t * (.78 + o), .09, .10, .36, c, MZ.SOFRA); B.kutu(e, .42, t * .70, .38, .16, .42, [.12, .12, .15], MZ.SOFRA); B.torna(e, 1.02, t * (.92 + o), [[.05, 0], [.095, .07], [.11, .16]], 7, [.60, .42, .32], MZ.SOFRA); B.torna(e, 1.16, t * (.93 + o), [[.115, 0], [.10, .09], [.02, .13]], 7, r * 91 % 1 > .5 ? [.10, .08, .07] : c.map(q => q * .7 + .2), MZ.SOFRA); }
    B.geri(); for (const e of [-1.6, 1.6]) { const X = x + ux * e, Z = z + uz * e; L.ekle([X, y + 1.02, Z], [2.2, 1.35, .55], .06, { b: [X + 4 + i * .12, y, Z] }); }
  }
  const m = katman(new THREE.Mesh(B.geo(), yapiMalzemesi()), 0, 1), g = new THREE.Group(); g.add(m, L.mesh({ sira: GEL.sira })); g.n = n; g.orta = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; return GEL.sofra = g;
}
function gunSec(k, o = {}) {
  if (!Object.hasOwn(OZEL, k)) return; const S = OZEL[k]; GEL.sec = k; GEL.t = o.oto ? 1e3 : 0; gunYaz(); if (k === 'ramazan') GEL.ram ||= ramazanKur(); if (GEL.ram) GEL.ram.visible = k === 'ramazan';
  if (k === 'yok' && GEL.eski) { if (Math.abs(O.saat - OZEL.ramazan.sa) < .05) { O.akan = GEL.eski.akan; O.saat = GEL.eski.saat; saatYaz(); } GEL.eski = null; }
  if (S.sa && !o.oto && !O.stil) { GEL.eski ??= { akan: O.akan, saat: O.saat }; O.akan = false; O.saat = S.sa; saatYaz(); } if (O.dur) gelenekAdim(0); if (S.soz && !o.sessiz && O.durum === 'uc' && !O.dur) altyazi(S.soz, S.alt, 9);
}
function gunYaz() { const S = OZEL[GEL.sec]; for (const b of $$('.ozS button')) b.setAttribute('aria-pressed', b.dataset.k === GEL.sec); for (const e of $$('.ozN')) { e.hidden = !S.git; if (S.git) { e.firstElementChild.textContent = S.not; e.lastElementChild.textContent = S.git[1]; } } }
function gelenekKur() {
  for (const s of $$('.ozS')) for (const k in OZEL) { const b = document.createElement('button'); b.type = 'button'; b.dataset.k = k; b.textContent = OZEL[k].ad; b.onclick = () => { gunSec(k); if (O.dur) ciz(0, odakYer()); }; s.append(b); }
  for (const e of $$('.ozN button')) e.onclick = () => { if (OZEL[GEL.sec].git) mahyaGit(); }; gunYaz();
}
// Yazı yanarken önündeki caminin adı yazılmaz, yazı okunur kalır
const mahyaOnu = m => GEL.ram?.visible && ISIK.el < 0 && GEL.mah.some(q => Math.hypot(q.a.x - m.x, q.a.z - m.z) < 90);
// Mahyanın karşısına, yazının düz okunduğu yana götürür; ışıklar yolda yanar
function mahyaGit() {
  const m = MEKAN.find(q => q.ad === OZEL.ramazan.git[0]), { a, b, n } = GEL.mah[0]; havaPanel(false); if (O.dur) duraklat(false); if (O.stil) stilSec(0); basla('marti', m); const s = n.x < 0 ? 1 : -1, l = Math.hypot(n.x, n.z), u = DOK.var && innerWidth < innerHeight ? 175 : 140, cx = (a.x + b.x) / 2, cz = (a.z + b.z) / 2, x = cx + n.x / l * s * u, z = cz + n.z / l * s * u, w = Math.atan2(-(cx - x), -(cz - z));
  MARTI.koy(x, Math.max(a.y - 20, engel(x, z) + 10), z, w); MARTI.hiz = 15; Object.assign(O.kam, { yaw: w, pitch: 0, roll: 0, bx: 0, by: 0, bq: null, gec: 1 }); O.kara = 1; O.kesme = true; O.yavas = .2; O.yb = O.t + 14; bilgiKapat(); O.saatH = O.saat; GEL.once = 5.5;
}
// Bugün Ramazan'sa kendiliğinden açılır; minarelerin hepsi kurulduktan sonra çağrılır
function gelenekAc() { const q = bugunOzel(); GEL.oto = q; if (q !== 'yok') gunSec(q, { oto: 1, sessiz: 1 }); }
function gelenekAdim(dt) {
  const k = GEL.sec, gece = U.uGece.value; if (k === 'ramazan' && gece > .12) { GEL.t = Math.max(GEL.t + dt, GEL.once); GEL.once = 0; } else if (gece < .05 && GEL.t < 900) GEL.t = 0; GEL.sira.value = k === 'ramazan' ? GEL.t : 1e9;
  if (k === 'ramazan') { const s = GEL.sofra, p = KAM.position; for (const m of GEL.mah) { const o = (p.x - m.a.x) * m.n.x + (p.z - m.a.z) * m.n.z > 0; m.y[0].visible = !o; m.y[1].visible = o; } s.visible = ISIK.el < 0 && (O.saatH > 15 || O.saatH < 4.5) && Math.hypot(p.x - s.orta[0], p.z - s.orta[1]) < 900; }
}
