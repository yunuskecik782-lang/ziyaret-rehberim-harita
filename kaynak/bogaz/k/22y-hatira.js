// ─────────────────────────────────────────────────────────────
//  HATIRA KARTPOSTALI: martıyla uçarken bir yer seçilir, kuş o yerin önüne geçer, kare bir kartpostala basılır ve indirilir
//  Şehir yalnızca kartın penceresi kadar çizilir; ekranda görünen ile inen kart aynıdır. Yazılan not bu tarayıcıdan çıkmaz
// ─────────────────────────────────────────────────────────────
const HTR = { ac: false, yer: null, not: '', isik: null, cerE: 0, kx: -.46, ky: -.32, fov: 34, foto: null, url: '', onc: null, cekti: false };
// ad: MEKAN adı · yon: yapıdan kuşa bakış yönü (kuzeyden saat yönünde derece) · u: uzaklık · y: kuşun yerden yüksekliği · sag: kuş sağda, yapı solda durur · yl: yapının karedeki düşey yeri
const HATIRA_YER = [
  { ad: 'Galata Kulesi', yon: 35, u: 150, y: 64 }, { ad: 'Kız Kulesi', yon: 70, u: 118, y: 21 }, { ad: 'Ayasofya', yon: 40, u: 175, y: 58 }, { ad: 'Sultanahmet Camii', yon: 200, u: 210, y: 62 },
  { ad: 'Süleymaniye Camii', yon: 40, u: 230, y: 52 }, { ad: 'Topkapı Sarayı', yon: 60, u: 230, y: 50 }, { ad: 'Ortaköy Camii', yon: 200, u: 110, y: 18 }, { ad: 'Dolmabahçe Sarayı', yon: 140, u: 200, y: 26 },
  { ad: 'Rumeli Hisarı', yon: 80, u: 250, y: 46 }, { ad: 'Eyüp Sultan Camii', yon: 95, u: 150, y: 40 }, { ad: 'Fatih Camii', yon: 160, u: 190, y: 52 }, { ad: 'Büyük Çamlıca Camii', yon: 70, u: 330, y: 80 },
];
const HATIRA_ISIK = [['Şu an', null], ['Gündüz', 10.4], ['Gün batımı', 17.95], ['Gece', 19.95]];
const hatGun = () => new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
// Kart 10 × 15 santimlik baskıya uygundur: 1800 × 1200
const hatOlcu = () => ({ w: 1800, h: 1200, p: [54, 54, 1692, 886] });

// ── Kâğıt ──
function hatPul(g, x, y, w, h) { // lale desenli pul
  g.save(); g.translate(x, y); g.rotate(.045); g.save(); g.shadowColor = 'rgba(10,20,40,.38)'; g.shadowBlur = 16; g.shadowOffsetY = 5; g.fillStyle = CR.ze; cerDis(g, 0, 0, w, h, 10, 13, 7); g.fill(); g.restore();
  g.fillStyle = '#e9f1f0'; g.fillRect(18, 18, w - 36, h - 36); g.strokeStyle = CR.ko; g.lineWidth = 3; g.strokeRect(18, 18, w - 36, h - 36);
  const c = w / 2, t = h - 66; BZ.sap(g, [c, t, c - 4, t - 40, c + 6, t - 60, c, t - 92], CR.ye, 5); BZ.sap(g, [c, t, c - 14, t - 26, c - 34, t - 40, c - 36, t - 62], CR.ye, 4); BZ.sap(g, [c, t, c + 14, t - 26, c + 34, t - 40, c + 36, t - 62], CR.ye, 4);
  BZ.yer(g, c - 5, t - 6, 62, -.85, q => BZ.yaprak(q, CR.tu, CR.la)); BZ.yer(g, c + 5, t - 6, 62, .85, q => BZ.yaprak(q, CR.tu, CR.la)); BZ.yer(g, c, t - 84, 74, 0, q => BZ.lale(q, CR.me, CR.la, '#e2705c')); BZ.yer(g, c - 37, t - 56, 46, -.24, q => BZ.karanfil(q, CR.ko, CR.la, CR.tu)); BZ.yer(g, c + 37, t - 56, 46, .24, q => BZ.karanfil(q, CR.ko, CR.la, CR.tu));
  cerYazi(g, 'İSTANBUL', c, h - 34, 23, 700, CR.la, 'center', w - 50); g.restore();
}
function hatYay(g, s, r, a, dis) { // yazıyı çember boyunca dizer; a: ortası, dis: üstte mi
  const W = [...s].map(k => g.measureText(k).width + 3), T = W.reduce((x, y) => x + y, 0); let u = -T / 2; g.textAlign = 'center'; g.textBaseline = 'middle';
  [...s].forEach((k, i) => { const q = (u + W[i] / 2) / r; u += W[i]; g.save(); g.rotate(dis ? a + q : a - q); g.translate(0, dis ? -r : r); g.fillText(k, 0, 0); g.restore(); });
}
function hatDamga(g, x, y, r, renk) { // yuvarlak posta damgası ve dalgalı çizgiler
  g.save(); g.translate(x, y); g.rotate(-.16); g.strokeStyle = g.fillStyle = renk; g.lineWidth = 4.5; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); g.lineWidth = 2.5; g.beginPath(); g.arc(0, 0, r * .66, 0, TAU); g.stroke();
  g.font = `700 ${r * .20}px Seyir,"Segoe UI",system-ui,sans-serif`; hatYay(g, 'MARTI POSTASI', r * .83, 0, true); hatYay(g, 'HATIRA', r * .83, 0, false);
  const d = new Date(), iki = v => String(v).padStart(2, '0'); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = `700 ${r * .34}px Seyir,"Segoe UI",system-ui,sans-serif`; g.fillText(`${iki(d.getDate())}.${iki(d.getMonth() + 1)}`, 0, r * .04); g.font = `600 ${r * .25}px Seyir,"Segoe UI",system-ui,sans-serif`; g.fillText(String(d.getFullYear()), 0, r * .34);
  g.lineWidth = 4.5; g.lineCap = 'round'; for (let i = 0; i < 5; i++) { const Y = (i - 2) * r * .30, X = -Math.sqrt(Math.max(0, r * r - Y * Y)) - 12; g.beginPath(); g.moveTo(X, Y); for (let k = 0; k < 5; k++) { const a = X - k * r * .34; g.bezierCurveTo(a - r * .09, Y - r * .11, a - r * .09, Y - r * .11, a - r * .17, Y); g.bezierCurveTo(a - r * .25, Y + r * .11, a - r * .25, Y + r * .11, a - r * .34, Y); } g.stroke(); }
  g.restore();
}
function hatKagit(g, ad, resim) {
  const o = hatOlcu(), { w, h } = o, [x, y, W, H] = o.p, a = y + H; g.fillStyle = CR.ka; g.fillRect(0, 0, w, h);
  g.fillStyle = CR.ze; g.fillRect(0, h - 58, w, 58); g.save(); g.translate(0, h - 27); cerSuyu(g, w, 54, 28); g.restore(); g.fillStyle = CR.ko; g.fillRect(0, h - 61, w, 4);
  const not = HTR.not.trim(), sehir = ad !== 'İstanbul'; cerYazi(g, ad, x + 8, a + 92, 80, 700, CR.la, 'left', 1130); cerYazi(g, not || (sehir ? 'İstanbul hatırası' : 'Gökyüzünden bir hatıra'), x + 10, a + 156, 42, 500, CR.me, 'left', 1130);
  cerYazi(g, hatGun(), w - x - 8, a + 82, 38, 600, CR.la, 'right', 480); cerYazi(g, 'ziyaretrehberim.com', w - x - 8, a + 128, 30, 600, CR.ko, 'right', 480); cerYazi(g, 'Harita verisi © OpenStreetMap', w - x - 8, a + 164, 21, 500, CR.so, 'right', 480);
  if (resim) g.drawImage(resim.k, resim.x, resim.y, resim.w, resim.h, x, y, W, H); else g.clearRect(x, y, W, H); g.strokeStyle = 'rgba(19,38,74,.55)'; g.lineWidth = 2; g.strokeRect(x, y, W, H);
  const px = w - 292, py = 26, pw = 212, ph = 268, mx = px - 30, my = py + 190, r = 96; hatPul(g, px, py, pw, ph);
  // damga pulun üstünde lacivert, fotoğrafın üstünde ise geceyse açık renktir
  const pul = () => { g.translate(px, py); g.rotate(.045); g.rect(0, 0, pw, ph); g.rotate(-.045); g.translate(-px, -py); }; g.save(); g.beginPath(); pul(); g.clip(); hatDamga(g, mx, my, r, 'rgba(24,44,92,.78)'); g.restore(); g.save(); g.beginPath(); g.rect(0, 0, w, h); pul(); g.clip('evenodd'); if (U.uGece.value <= .45) { g.shadowColor = 'rgba(255,250,238,.85)'; g.shadowBlur = 9; } /* koyu çatıların üstünde de okunsun */ hatDamga(g, mx, my, r, U.uGece.value > .45 ? 'rgba(248,242,228,.80)' : 'rgba(24,44,92,.74)'); g.restore();
}

// ── Yer ve kadraj ──
const _ht = new V3();
// Kuşu yapının önüne koyar, kamerayı kuş bir yanda yapı öbür yanda kalacak biçimde kurar. Önü kapalıysa en yakın açık yöne kayar
function hatKon(m, q = HATIRA_YER.find(k => k.ad === m.ad)) {
  const V = VARIS[m.yk], taban = m.y - m.h, u = q?.u ?? clamp(Math.max(m.h * 2.2 + 70, m.tani * .8), 90, 420), yk = q?.y ?? clamp(m.h * .62 + 12 + u * .08, 26, 130), sg = q?.sag ? -1 : 1, d = 6.4 * MARTI.T.kam, tv = Math.tan(HTR.fov * RAD / 2), th = tv * hatOlcu().p[2] / hatOlcu().p[3]; HTR.kx = -.46 * sg;
  const b0 = q ? q.yon * RAD : (V && V[1] !== null ? V[1] : kiyiYon(m.x, m.z)) - PI / 2; let sec = null; // kiyiYon karaya bakar: kuş ters yanda, denizin üstünde durur
  for (const s of q ? [0, .3, -.3, .6, -.6, 1, -1, 1.6, -1.6, PI] : [0, .4, -.4, .8, -.8, 1.3, -1.3, 1.9, -1.9, 2.6, -2.6, PI]) {
    const a = b0 + s, x = m.x + Math.sin(a) * u, z = m.z - Math.cos(a) * u; let y = Math.max(taban + yk, zemin(x, z) + 6, engel(x, z) + 7); const psi = Math.atan2(-(m.x - x), -(m.z - z)), A = psi + Math.atan(.68 * th) * sg, e = Math.atan((taban + m.h * .46 - y) / u), B = clamp(Math.atan(((q?.yl ?? .02) - HTR.ky) * tv) - e, -.3, .9);
    const kx = x + Math.sin(A) * Math.cos(B) * d, kz = z + Math.cos(A) * Math.cos(B) * d, ky = y + Math.sin(B) * d; const acik = !ardinda({ x: m.x, y: taban + m.h * .62, z: m.z }, { x: kx, y: ky, z: kz }, clamp(u / 7 | 0, 16, 60)) && engel(kx, kz) + 2 < ky; if (!sec || acik) sec = { x, y, z, A, B, psi }; if (acik) break;
  }
  hatPoz(sec.x, sec.y, sec.z, sec.A - .95 * sg, -.34 * sg); O.fk.a = sec.A; O.fk.b = sec.B; O.fk.d = d; HTR.yer = m;
}
// Kuş kanatlarını açıp süzülürken durdurulur
function hatPoz(x, y, z, yaw, don) { const M = MARTI; M.koy(x, y, z, yaw); for (let i = 0; i < 48; i++) { M.hiz = 52; M.adim(1 / 30, { x: don, y: .06, bakY: -don }); M.p.set(x, y, z); M.yaw = yaw; } M.hiz = 9; M.faz = 1.7; M.amp = .5; /* kanat yukarıda: başı ve gagası açıkta kalır */ M.adim(1e-5, { x: don, y: .06, bakY: -don }); /* gövde tam istenen noktada çizilsin */ M.hiz = 30; if (KNM.gl) KNM.gl.visible = false; }
// Kuşun hatıradan önceki hâli bütünüyle saklanır: "Buradayım" ve "Geziye dön" oraya getirir
function hatSakla() { const M = MARTI, S = HTR.ilk = {}; for (const a of Object.keys(M)) S[a] = M[a]?.isVector3 ? M[a].clone() : M[a]; }
function hatDon() { const M = MARTI, S = HTR.ilk; if (!S) return; for (const a in S) if (S[a]?.isVector3) M[a].copy(S[a]); else M[a] = S[a]; const k = O.kam; k.yaw = M.yaw; k.pitch = M.kon ? 0 : M.pitch; k.roll = k.bx = k.by = 0; k.bq = null; M.e.yon.setFromEuler(new THREE.Euler(M.kon ? M.pitch : 0, M.yaw, 0, 'YXZ')); }
const canliYerles = () => { for (let i = 0; i < 3; i++) CN.guncelle(1 / 30, D, SU.material.uniforms); }; // yeni yerin vapurları ve kuşları görünür
function hatYerSec(m) {
  if (m) { gorevSakla(); O.son.forEach(clearTimeout); O.son = []; O.tarihIste = 0; O.konIst = O.asili = O.aski = 0; O.basM = m; hatKon(m); const k = O.kam; k.yaw = MARTI.yaw; k.pitch = k.roll = k.bx = k.by = 0; k.bq = null; k.zk = 0; O.yb = O.t + 12; O.gor['y' + m.ad] = 1; }
  else { if (HTR.yer) hatDon(); HTR.yer = null; HTR.kx = -.46; if (D.gem) { canliYerles(); D.adim(1e-4, { x: 0, y: 0, bakY: 0 }); O.kam.yaw = D.yaw; } /* vapur üç kare yürüdü, damındaki kuş da onunla gider */ O.fk.a = O.kam.yaw + (D.kon ? .8 : .34); O.fk.b = D.kon ? .16 : .13; O.fk.d = 6.4 * D.T.kam; if (!D.kon) hatPoz(D.p.x, D.p.y, D.p.z, O.fk.a - .95, -.34); }
  O.kesme = true; O.kara = 1; if (!D.kon) suruDiz(); if (m || !D.gem) canliYerles(); CER.an = ''; CER.t = 0; hatYaz();
}
const gorevSakla = () => { O.gorevE ??= { hava: HAVA.sec, mev: HAVA.mev, akan: O.akan, saat: O.saat, stil: O.stil }; };
function hatIsik(v) { // ışık yalnızca hatıra süresince değişir, kapanınca eski saat geri gelir
  gorevSakla(); const E = O.gorevE; HTR.isik = v; if (v === null) { if (E.stil !== O.stil) stilSec(E.stil, true); O.akan = false; O.saat = E.saat; if (!E.stil) O.saatH = E.saat; } else { if (O.stil) stilSec(0, true); O.akan = false; O.saat = O.saatH = v; } saatYaz(); zamanAdim(1e-3); O.kesme = true; O.kara = Math.max(O.kara || 0, .8); CER.an = ''; CER.t = 0; hatYaz();
}
function hatYaz() {
  for (const b of $$('#hatY button')) b.setAttribute('aria-pressed', b._m === HTR.yer); const s = $('hatB'), L = HTR.yer && !HATIRA_YER.some(q => q.ad === HTR.yer.ad); s.value = L ? HTR.yer.ad : ''; s.classList.toggle('on', !!L); for (const b of $$('#hatI button')) b.setAttribute('aria-pressed', b._v === HTR.isik);
}

// ── Aç, kapat ──
function hatAc() {
  if (O.durum !== 'uc' || !kusta() || O.tarih || O.olc || O.oda || O.seyir) return; if (HTR.ac) return fotoKapat(); if (O.foto) fotoKapat(); geziKapat(); cocukBirak(); ucPanel(false); gorunumPanel(false); havaPanel(false); kesfetPanel(false); marPanel(false); MAR.tut = null; for (const k in MAR.m) MAR.m[k].visible = false; $('marE').hidden = true; bilgiKapat(); kilitBirak();
  HTR.cerE = O.cer || 0; HTR.onc = document.activeElement?.id === 'a_hatira' ? 'a_hatira' : null; hatSakla(); fotoGec(); HTR.ac = true; HTR.isik = null; document.body.classList.add('hat'); HTR.not = $('hatN').value; hatYerSec(null); cerSec(4); hatPencere(); hatKus(true); if (HTR.onc || KLV.son) odakla($('hatY').firstChild);
}
const KLV = { son: 0 }; // son komut klavyeden mi geldi
function hatKus(v) { const b = $('hatA'); b.setAttribute('aria-pressed', v); b.textContent = v ? 'Kuş görünüyor' : 'Kuş gizli'; }
// fotoKapat çağırır: tuval tam ekrana döner
function hatSok() { if (!HTR.ac) return; HTR.ac = false; hatSonuc(null); document.body.classList.remove('hat'); O.hatB = null; const s = $('tuval').style; s.left = s.top = s.width = s.height = ''; cerSec(HTR.cerE); boyutla(); hatDon(); HTR.ilk = null; O.kesme = true; if (HTR.onc) odakla($(HTR.onc)); if (HTR.cekti) { HTR.cekti = false; olay('hatira'); } }
// Tuval kartın penceresine oturur
function hatPencere() {
  const q = CER.q; if (!HTR.ac || !q) return; const [x, y, w, h] = q.o.p, s = $('tuval').style, k = QS.get('w') ? 1 : Math.min(devicePixelRatio || 1, TEL ? 2.5 : 2), c = v => Math.round(v) & ~1; s.left = q.x + x * q.s + 'px'; s.top = q.y + y * q.s + 'px'; s.width = w * q.s + 'px'; s.height = h * q.s + 'px'; O.hatB = [c(w * q.s * k), c(h * q.s * k)]; boyutla();
}
function hatKamera(c) { // kare kartın penceresidir; kuş ortada değil, üçte bir çizgisinde durur
  c.fov = HTR.fov; if (c.view?.enabled) c.clearViewOffset(); const tv = Math.tan(c.fov * RAD / 2), p = c.position, d = _ht.subVectors(D.poz, p), y = Math.atan2(-d.x, -d.z) + Math.atan(HTR.kx * tv * c.aspect), e = Math.atan2(d.y, Math.hypot(d.x, d.z)) - Math.atan(HTR.ky * tv);
  c.lookAt(p.x - Math.sin(y) * Math.cos(e), p.y + Math.sin(e), p.z - Math.cos(y) * Math.cos(e)); c.updateProjectionMatrix(); c.updateMatrixWorld(true); // karttaki yer adı bu bakışa göre seçilir
}
// ── Çekim ──
function hatCek(cv) {
  const [, , w, h] = hatOlcu().p, k = QS.get('w') ? +(QS.get('hk') || 1) : TEL ? 1 : 1.3, c = v => Math.round(v) & ~1, e = dinOlcek, B = O.hatB; dinOlcek = 1; O.hatB = [c(w * k), c(h * k)]; boyutla(); kamera(0); for (let i = 0; i < 6; i++) ciz(0, odakYer());
  const p = document.createElement('canvas'); p.width = 1800; p.height = 1200; const g = p.getContext('2d'); g.imageSmoothingQuality = 'high'; hatKagit(g, CER.ad || 'İstanbul', { k: cv, x: 0, y: 0, w: cv.width, h: cv.height }); O.hatB = B; dinOlcek = e; AYAR.bek = 8; setTimeout(boyutla, 0); SES?.deklansor?.(); $('hatF').classList.remove('cak'); void $('hatF').offsetWidth; $('hatF').classList.add('cak');
  p.toBlob(b => { if (HTR.ac) hatSonuc(b); }, 'image/jpeg', .93);
}
const hatDosya = () => 'istanbul-hatirasi-' + (CER.ad || 'istanbul').toLocaleLowerCase('tr').replace(/[çğıöşüâî]/g, k => 'cgiosuai'['çğıöşüâî'.indexOf(k)]).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.jpg';
function hatSonuc(b) { // kart hazır: büyük görünür, indirilir ya da paylaşılır
  const o = $('hatO'); if (HTR.url) { URL.revokeObjectURL(HTR.url); HTR.url = ''; } HTR.foto = b; if (!b) { o.hidden = true; $('hatR').removeAttribute('src'); return; } HTR.cekti = true; HTR.url = URL.createObjectURL(b); $('hatR').src = HTR.url; $('hatR').alt = `${CER.ad || 'İstanbul'} hatıra kartpostalı`; $('hatM').textContent = 'Kart hazır'; o.hidden = false; odakla($('hatD'));
}
function hatIndir() { if (!HTR.foto) return; const a = document.createElement('a'); a.href = HTR.url; a.download = hatDosya(); document.body.append(a); a.click(); a.remove(); $('hatM').textContent = TEL ? 'İndirildi. Fotoğraflara eklemek için karta basılı tutabilirsiniz' : 'İndirildi. 10 × 15 santim baskıya uygundur'; }
function hatPaylas() { if (HTR.foto) navigator.share({ files: [new File([HTR.foto], hatDosya(), { type: 'image/jpeg' })] }).catch(e => { if (e.name !== 'AbortError') hatIndir(); }); }
function hatTus(e, im) { // hatıra açıkken klavye
  if (e.code === 'Escape') { if (HTR.foto) { hatSonuc(null); odakla($('hatK')); } else if (im?.id === 'hatN') im.blur(); else fotoKapat(); return; } if (/^(INPUT|SELECT|BUTTON)$/.test(im?.tagName) && im.id !== 'hatN') return; if (im?.id === 'hatN') { if (e.code === 'Enter') im.blur(); return; } if (e.code === 'Enter' && !HTR.foto) O.hatCek = true; else if (e.code === 'KeyU') fotoKapat();
}
function hatiraKur() {
  const Y = $('hatY'), dug = (ad, m) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = ad; b._m = m; b.onclick = e => { hatYerSec(m); if (e.detail) b.blur(); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: AZ === 1 ? 'smooth' : 'auto' }); }; Y.append(b); }; dug('Buradayım', null); for (const q of HATIRA_YER) { const m = mekanAl(q.ad); if (m) dug(m.ad, m); }
  const s = $('hatB'); for (const m of MEKAN.filter(m => icG(m.x, m.z) && !HATIRA_YER.some(q => q.ad === m.ad)).sort((a, b) => a.ad.localeCompare(b.ad, 'tr'))) { const o = document.createElement('option'); o.value = o.textContent = m.ad; s.append(o); } s.onchange = () => { if (s.value) hatYerSec(mekanAl(s.value)); };
  for (const [ad, v] of HATIRA_ISIK) { const b = document.createElement('button'); b.type = 'button'; b.textContent = ad; b._v = v; b.onclick = () => hatIsik(v); $('hatI').append(b); }
  $('hatN').oninput = e => { HTR.not = e.target.value; CER.an = ''; CER.t = 0; }; $('hatX').onclick = () => fotoKapat(); $('hatK').onclick = () => { O.hatCek = true; }; $('hatA').onclick = () => { const v = $('hatA').getAttribute('aria-pressed') === 'true'; aracGizle(v); hatKus(!v); };
  $('hatD').onclick = hatIndir; $('hatS').hidden = !PAYLAS; $('hatS').onclick = hatPaylas; $('hatT').onclick = () => { hatSonuc(null); odakla($('hatK')); }; $('hatG').onclick = () => fotoKapat(); $('hatO').onclick = e => { if (e.target.id === 'hatO') hatSonuc(null); };
}
