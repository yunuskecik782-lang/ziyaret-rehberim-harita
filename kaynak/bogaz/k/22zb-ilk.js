// ─────────────────────────────────────────────────────────────
//  İLK DAKİKA: açılıştaki üç başlangıç, üç adımlık ilk uçuş, "Buradan bak" bağlantısı, sınıf düzeni, sakin hareket
// ─────────────────────────────────────────────────────────────
Object.assign(SIMGE, { ders: 'M3 9c3-2.600 6-2 7.500 1.500 1.500-3.500 4.500-4.100 7.500-1.500 M5.500 19.500h.01 M12 19.500h.01 M18.500 19.500h.01 M10.500 10.500v3.500', sinif: 'M3.500 5h17v10.500h-17z M12 15.500V19 M8.500 20.500l3.500-1.500 3.500 1.500 M7 9h6 M7 12h9', bak: 'M10 13.500a4 4 0 0 0 5.700.3l3-3a4 4 0 0 0-5.700-5.700l-1.200 1.200 M14 10.500a4 4 0 0 0-5.700-.3l-3 3a4 4 0 0 0 5.700 5.700l1.200-1.200', sakin: 'M3 9c3-2.500 6-2.500 9 0s6 2.500 9 0 M5.500 15c2.200-1.600 4.300-1.600 6.500 0s4.300 1.600 6.500 0' });
Object.assign(CUBUK, {
  ders: { ad: 'İlk adımlar', tus: '', sim: 'ders', g: 0, var: () => !COCUK.ac, yap: () => dersYeni() },
  sinif: { ad: 'Sınıf', uz: 'Sınıf ve grup', sim: 'sinif', g: 0, ac: () => SINIF.ac, yap: () => sinifSec(!SINIF.ac) },
  bak: { ad: 'Buradan bak', uz: 'Buradan bak bağlantısı', sim: 'bak', g: 1, yap: () => bakPaylas() },
  sakin: { ad: 'Sakin', uz: 'Sakin hareket', sim: 'sakin', g: 3, ac: () => SKN.ac, yap: () => hareketSec(!SKN.ac) },
});

// ── Sakin hareket ── kamera sallanmaz, yana yatmaz, hızla açılmaz; dönüş ve dalış yumuşar. Cihaz "hareketi azalt" diyorsa açık başlar
const SKN = { ac: (kayit.al('sakinH') ?? (AZ < 1 ? '1' : '0')) === '1' };
function hareketSec(v) { SKN.ac = v; kayit.yaz('sakinH', v ? '1' : '0'); SKN.y?.(); if (!O.dur) altyazi(v ? 'Sakin hareket açık' : 'Sakin hareket kapalı', v ? 'Kamera sallanmaz, dönüşler yumuşar' : '', 3); }

// ── Sınıf ve grup düzeni ── büyük yazı, az düğme; rehberli gezi her durakta bekler. /bogaz/?sinif=1 ile de açılır (sitedeki öğretmen sayfası böyle bağlar)
const SINIF = { ac: QS.get('sinif') === '1' || kayit.al('sinif') === '1' };
function sinifYaz() { document.documentElement.toggleAttribute('data-sinif', SINIF.ac); $('gSinif').setAttribute('aria-pressed', SINIF.ac); CUB.duz = false; CUB.L = SINIF.ac ? ['kesfet', 'harita'] : cubukOku(); cubukCiz(); }
function sinifSec(v) {
  SINIF.ac = v; kayit.yaz('sinif', v ? '1' : '0'); sinifYaz(); const T = O.gezi; if (T) { T.oynat = !v; T.kal = 0; geziYaz(); }
  altyazi(v ? 'Sınıf ve grup düzeni açık' : 'Sınıf ve grup düzeni kapalı', v ? 'Yazılar büyür, gezi her durakta sizi bekler' : '', 4);
}
// Klavye ve sunum kumandası: Boşluk, sağ ok ve Page Down sonraki durağa, sol ok ve Page Up öncekine geçirir. Yoldayken basış sayılmaz, durak atlanmaz
function sinifTus(e) {
  const T = O.gezi, y = /^(Space|ArrowRight|PageDown)$/.test(e.code) ? 1 : /^(ArrowLeft|PageUp)$/.test(e.code) ? -1 : 0; if (!SINIF.ac || !T || T.serbest || !y || O.durum !== 'uc' || O.dur || O.foto || O.tarih || O.olc) return false;
  e.preventDefault(); if (e.repeat || T.faz !== 'dur') return true; if (T.son) { if (y < 0) geziGit(T.i); } else if (y > 0 && T.i === T.R.D.length - 1) { T.son = true; geziYaz(); } else if (T.i + y >= 0) geziGit(T.i + y); return true;
}

// ── "Buradan bak" ── bulunulan yer, yön ve ışık tek bağlantıya sığar: /bogaz/?bak=enlem,boylam,yükseklik,yön,saat. Gerçekçi görünüm, açık hava ve şimdiki mevsim yazılmaz; değiştirilmişse eklenir
const BAK = (() => {
  const L = (QS.get('bak') || '').split(',').map(q => q.trim() === '' ? NaN : +q); if (L.length !== 5 || L.some(q => !Number.isFinite(q))) return null; const [la, lo, y, yn, st] = L;
  if (la < 40.75 || la > 41.65 || lo < 27.9 || lo > 30) return null; const [x, z] = LL(la, lo); return { bak: true, ad: QS.get('ozel') === 'ramazan' ? 'Ramazan akşamı' : 'Size gönderilen bakış', soz: '', x, z, y: 0, h: 10, yu: clamp(y, 2, 26000), yaw: -(((yn % 360) + 360) % 360) * RAD, saat: ((st % 24) + 24) % 24 };
})();
if (BAK) { O.saat = O.saatH = BAK.saat; O.akan = false; }
const yakinYer = (x, z) => { let b = null, u = 1e9; for (const m of MEKAN) { const d = hip(m.x - x, m.z - z); if (d < u) { u = d; b = m; } } if (u > 560) { let v = 1e9; for (const m of SEMT) { const d = hip(m.x - x, m.z - z); if (d < v) { v = d; if (d < 1900) b = m; } } if (v > 1900 && u > 1500) b = null; } return b ? b.ad + ' yakını' : 'İstanbul'; };
function bakBag() {
  const h = D.harita, [la, lo] = LLt(h ? D.y.x : D.p.x, h ? D.y.z : D.p.z), yn = ((-(h ? D.y.a : D.yaw) / RAD) % 360 + 360) % 360, q = [];
  if (O.mod !== 'marti') q.push('mod=' + O.mod); if (O.stil) q.push('stil=' + O.stil); if (HAVA.sec !== 'acik') q.push('hava=' + HAVA.sec); if (HAVA.mev !== 'oto') q.push('mevsim=' + HAVA.mev); if (GEL.sec === 'ramazan') q.push('ozel=ramazan');
  return `https://ziyaretrehberim.com/bogaz/?bak=${la.toFixed(5)},${lo.toFixed(5)},${Math.round(h ? D.y.d : D.p.y)},${Math.round(yn) % 360},${(((O.saat % 24) + 24) % 24).toFixed(1)}` + q.map(s => '&' + s).join('');
}
async function panoya(u) { try { await navigator.clipboard.writeText(u); return true; } catch (e) { let ok = false; const t = document.createElement('textarea'), o = document.activeElement; t.value = u; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select(); try { ok = document.execCommand('copy'); } catch (h) {} t.remove(); o?.focus?.(); return ok; } }
async function bakPaylas() {
  if (O.durum !== 'uc' || O.oda || O.olc) return; const u = bakBag(), h = D.harita, ad = yakinYer(h ? D.y.x : D.p.x, h ? D.y.z : D.p.z); kilitBirak();
  if (DOK.var && navigator.share) { try { await navigator.share({ title: 'Seyr-i İstanbul', text: ad + ', buradan bak:', url: u }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  if (await panoya(u)) return altyazi('Bağlantı kopyalandı', 'Açan kişi şehre tam buradan, aynı ışıkta bakar', 5);
  if (window === top) { history.replaceState(null, '', u.replace('https://ziyaretrehberim.com', '')); altyazi('Bağlantı adres çubuğunda', 'Oradan kopyalayıp gönderebilirsiniz', 6); } else altyazi('Bağlantı kopyalanamadı', 'Tarayıcınız kopyalamaya izin vermiyor', 5);
}
// Aracı gönderilen yere koyar. Kuş, ziyaretçi dokunana kadar birkaç saniye havada bekler ki aynı bakış görülsün; uzak ilçede karo kurulunca yeniden konur
function bakKoy(m, yine) {
  if (D.harita) return D.koy(m.x, m.z, clamp(m.yu, 60, 26000), m.yaw, .72); if (D.gemi) { GEMI.koy(m.x, m.z, m.yaw, 4); gemiYerles(); MARTI.koy(GEMI.p.x + 30, 24, GEMI.p.z + 40, GEMI.yaw); kademe(0); return; }
  MARTI.koy(m.x, Math.max(m.yu, engel(m.x, m.z) + 3, 3), m.z, m.yaw); MARTI.hiz = 12; O.asili = O.t + (GEL.sec === 'ramazan' ? 15 : 9); if (!yine && !icG(m.x, m.z)) IL.varis = { m, d: 0, y: 0, t: O.t + 5 };
}
// Gönderilen bakış başlangıç ekranında da görünür: göz, kuşun hemen ardında durur
function bakKamera(c) {
  const m = BAK, f = O.sec.mod; if (f === 'harita') { GEZGIN.koy(m.x, m.z, clamp(m.yu, 60, 26000), m.yaw, .72); GEZGIN.kamera(c); c.updateProjectionMatrix(); return; }
  const A = gorus(), gm = f === 'gemi', u = gm ? 24 : A[9], y = Math.max(gm ? 9 : m.yu + 1, Math.max(engel(m.x, m.z), 0) + 3), s = Math.sin(m.yaw), k = Math.cos(m.yaw); c.up.set(0, 1, 0); c.position.set(m.x + s * u, y, m.z + k * u); c.lookAt(m.x - s * 30, y + 1.2, m.z - k * 30); c.near = .4; c.fov = c.aspect < 1 ? A[8] : A[0]; c.updateProjectionMatrix();
}

// ── Üç adımlık ilk uçuş ── sağa dön, alçal, Kız Kulesi'ne kon. Adım yapılınca sıradaki gelir, "Geç" hep durur. Bir kez kendiliğinden açılır; "İlk adımlar" düğmesi yeniden açar
const DERS = { ac: false, i: -1, don: 0, yw: 0, y0: 0, in: 14, d0: 1, oldu: 0, bos: 0, oto: 0, gel: 0, uz: 0, son: 0, p: null, yok: false, yk: null, tut: false };
const DERS_AD = [
  { b: 'Sağa dönün', pc: '<kbd>D</kbd> tuşuna basın ya da fareyi sağa götürün', tel: 'Parmağınızı ekranın sol yarısına koyup sağa kaydırın' },
  { b: 'Alçalın', pc: '<kbd>Shift</kbd> tuşuna basın ya da fareyi aşağı çekin', tel: '<strong>Dal</strong> düğmesine basılı tutun' },
  { b: 'Kız Kulesi’ne konun', y: [['Oku izleyin. Yaklaşınca <kbd>S</kbd> tuşuna basılı tutun', 'Oku izleyin. Yaklaşınca <strong>Dal</strong> düğmesine basılı tutun'], ['<kbd>S</kbd> tuşuna basılı tutun', '<strong>Dal</strong> düğmesine basılı tutun'], ['Kuş kuleye iniyor', 'Kuş kuleye iniyor'], ['Biraz daha yaklaşın, oku izleyin', 'Biraz daha yaklaşın, oku izleyin'], ['Havalanmak için <kbd>Boşluk</kbd> tuşuna basın', 'Havalanmak için <strong>Kanat</strong> düğmesine basın']] },
];
// Adımın çizimi: renksiz ince çizgi, ağır hareket
const DERS_KUS = '<path class="drk" d="M9 21c5.500-6.500 12-6 15 1.500 3-7.500 9.500-8 15-1.500"/>', DERS_CIZ = [
  `<g class="drs">${DERS_KUS}</g><path class="dro" d="M9 33c7 8.500 21 9 30-1"/><path d="M39.500 23.500v8.700h-8.700"/>`, `<g class="dra">${DERS_KUS}</g><path class="dro" d="M24 28v14"/><path d="M17.500 36l6.500 6.500 6.500-6.500"/>`, '<g id="drO"><path d="M24 5.500l12.500 35L24 33.500l-12.500 7z"/></g>', '<circle cx="24" cy="24" r="18"/><path class="drt" pathLength="1" d="M15.500 24.500l6 6 11.500-12.500"/>',
];
// Rıhtımda kuşun konacağı boş yerler (adanın ortasına göre; şemsiyeli masaların, saksıların ve sıraların dışında) ve kulenin kendisi; yaklaşılan yana en yakını seçilir
const DERS_ZUM = 2.4, DERS_YER = [[16, 12], [-4, -18], [-23, 10], [20, -15]], DERS_KULE = [5.4, -2.9], dersUz = () => hip(KIZ.q.x - D.p.x, KIZ.q.z - D.p.z), dersKonuk = () => D.kon === 2 && dersUz() < 34;
// İlk "Ziyarete başla" ile başlar. Bir yer seçilmişse, çocuk ve sınıf düzeninde ve bir kez görüldüyse açılmaz
function dersBak(ilk, m) { if (ilk && !m && !DERS.yok && O.mod === 'marti' && O.arac.marti !== 'yelkovan' && !COCUK.ac && !SINIF.ac && kayit.al('ders') !== '1' && (!QS.get('w') || QS.get('ders'))) dersAc(AZ === 1 && !SKN.ac ? 2.7 : 1.2); }
function dersAc(bek) { O.son.forEach(clearTimeout); O.son = []; clearTimeout(O.ayT); $('altyazi').classList.remove('gor'); Object.assign(DERS, { ac: true, i: -1, don: 0, oldu: 0, bos: 0, oto: 0, gel: O.t + bek, son: 0, p: null, yk: null }); document.body.classList.add('ders'); HUD.pn = null; }
// Yeniden açılınca kuş başlangıç yerine döner: ders Kız Kulesi'nin yanında geçer
function dersYeni() { O.basM = null; DERS.yok = true; if (O.arac.marti === 'yelkovan') O.arac.marti = 'marti'; basla('marti', null); DERS.yok = false; dersAc(1); }
function dersKapat() { if (!DERS.ac) return; DERS.ac = false; DERS.oto = 0; const o = document.activeElement; if (o && $('ders').contains(o)) o.blur(); if (O.kam.zh === DERS_ZUM) O.kam.zh = 1; $('ders').classList.remove('drv'); document.body.classList.remove('ders'); delete document.body.dataset.ders; kayit.yaz('ders', '1'); O.yb = O.t + 4; if (O.ozen) O.ozen = O.t + 24; HUD.secT = 0; HUD.pn = null; uyan(); }
const dersYaz = (ciz, b, m) => { $('drS').innerHTML = DERS_CIZ[ciz]; $('drA').textContent = b; $('drM').innerHTML = m; };
function dersDugme(ad, f, ana) { const b = document.createElement('button'); b.type = 'button'; b.textContent = ad; if (ana) b.className = 'ana'; b.onclick = e => { if (e.detail) b.blur(); f(); }; $('drD').append(b); }
function dersGec(i) {
  const q = DERS_AD[i], P = D.p, dk = DOK.var ? 1 : 0; Object.assign(DERS, { i, bos: 0, yk: null, yw: D.yaw, y0: P.y, in: clamp((P.y - 12) * .5, 2.5, 14), d0: Math.max(60, dersUz()) }); [...$('drN').children].forEach((e, j) => { e.className = j < i ? 'oldu' : j === i ? 'simdi' : ''; }); $('drC').style.transform = 'scaleX(0)'; $('drD').replaceChildren(); $('drD').hidden = false; document.body.dataset.ders = i; $('ders').classList.toggle('son', !q); $('drG').textContent = q ? 'Geç' : 'Kapat'; $('ders').classList.add('drv');
  if (!q) return dersSon(); dersYaz(i, q.b, q.y ? q.y[0][dk] : dk ? q.tel : q.pc); if (i < 2) return; DERS.tut = true; if (D.kon) { D.kon = 3; D.kt = 0; D.hiz = 2; } dersDugme('Kuş kendisi konsun', () => { DERS.oto = O.t; });
}
function dersSon() {
  DERS.son = O.t; DERS.oto = 0; O.kam.zh = DERS_ZUM; kayit.yaz('ders', '1'); kilitBirak(); dersYaz(3, 'Kız Kulesi’ne kondunuz', DOK.var ? 'Böyle istediğiniz dama ve kıyıya konabilirsiniz. Şimdi nereye?' : '<kbd>W</kbd> yürütür, <kbd>Boşluk</kbd> havalandırır. Şimdi nereye?');
  dersDugme('5 dakikada Suriçi', () => geziAc('surici'), 1); dersDugme('Bir rota seç', () => { dersKapat(); haritaAc('rota'); }); dersDugme('Ziyarete başla', () => { dersKapat(); if (D.kon === 2) { D.kon = 3; D.kt = 0; D.hiz = 2; } });
}
function dersAdim() {
  if (!DERS.ac) return; const c = document.body.classList; if (O.mod !== 'marti' || O.gezi || O.sefer || O.foto || COCUK.ac || ['bulA', 'ucA', 'gorA', 'marA', 'hrt', 'kes'].some(k => c.contains(k))) return dersKapat();
  O.yb = Math.max(O.yb || 0, O.t + 2); if (O.ozen) O.ozen = Math.max(O.ozen, O.t + 20); if (DERS.i < 0) { if (O.t > DERS.gel) dersGec(0); return; }
  if (DERS.son) { if (!D.kon) dersKapat(); return; } if (DERS.oldu) { if (O.t > DERS.oldu) { DERS.oldu = 0; dersGec(DERS.i + 1); } return; }
  const P = D.p, K = KIZ.q, u = dersUz(), i = DERS.i; let p = 0; if (i === 0) p = DERS.don / .62; else if (i === 1) { DERS.y0 = Math.max(DERS.y0, P.y); p = (DERS.y0 - P.y) / DERS.in; }
  else {
    p = dersKonuk() ? 1 : D.kon === 1 ? .94 : clamp(1 - u / DERS.d0, .04, .9); $('drO').setAttribute('transform', `rotate(${(-angDiff(O.kam.yaw - O.kam.bx, Math.atan2(-(K.x - P.x), -(K.z - P.z))) / RAD).toFixed(1)} 24 24)`);
    const y = DERS.oto || D.kon === 1 ? 2 : D.kon === 2 ? 4 : u < 120 ? 1 : O.t < DERS.uz ? 3 : 0; if (y !== DERS.yk) { DERS.yk = y; $('drM').innerHTML = DERS_AD[2].y[y][DOK.var ? 1 : 0]; $('drD').hidden = y === 2; } const s = y === 2 ? '' : mesafe(u * METRE); if ($('drU').textContent !== s) $('drU').textContent = s;
  }
  $('drC').style.transform = `scaleX(${sat(p).toFixed(3)})`; if (p >= 1) { DERS.oldu = O.t + .9; $('drU').textContent = ''; $('drD').replaceChildren(); $('drS').innerHTML = DERS_CIZ[3]; $('drN').children[i].className = 'oldu'; SES?.tik?.(); }
}
// Ders sürerken kuşun komutu: ziyaretçi bir süre dokunmazsa kuş kuleden uzaklaşmaz, çevresinde döner; yakında konmak isteyince ya da düğmeyle kendisi iner
function dersGudum(dt, g) {
  if (!DERS.ac || D !== MARTI) return g; const y = D.yaw, P = D.p, K = KIZ.q, u = dersUz(), in_ = g.in || g.dal || g.fren, el = Math.abs(g.x) > .1 || Math.abs(g.y) > .1 || g.kanat || g.yuru || in_;
  if (DERS.son) { if (el || D.kon !== 2) DERS.son = 1; return DERS.son > 1 && O.t - DERS.son < 5 ? { ...g, x: clamp(-angDiff(y, Math.atan2(-(K.x + DERS_KULE[0] - P.x), -(K.z + DERS_KULE[1] - P.z)) - .24) * 1.2, -.7, .7) } : g; } // konan kuş yüzünü kuleye döner
  if (DERS.i === 0 && g.x > .1) DERS.don += Math.max(0, angDiff(y, DERS.yw)); DERS.yw = y;
  if (!in_) DERS.tut = false; if (DERS.i === 2 && !DERS.oldu) { if (DERS.tut) return { ...g, in: 0, dal: false, fren: false }; /* alçalırken basılan tuş bırakılmadan iniş başlamaz */ if (!DERS.oto && !D.kon && in_) { if (u < 120) DERS.oto = O.t; else { DERS.uz = O.t + 2.5; O.aski = 0; return { ...g, in: 0, dal: false, fren: false }; } } if (DERS.oto) { if (O.t - DERS.oto > .6 && !D.kon && !in_ && (g.kanat || Math.abs(g.x) > .5)) DERS.oto = 0; else return dersKondur(); } }
  DERS.bos = el ? 0 : DERS.bos + dt; if (DERS.bos < 3 || D.kon || O.aski || DERS.i < 0) return g;
  const a = Math.atan2(P.x - K.x, P.z - K.z), s = D.il.x * Math.cos(a) - D.il.z * Math.sin(a) < 0 ? -.7 : .7; return otopilot(D, _q.set(K.x + Math.sin(a + s) * 170, clamp(P.y, 20, 60), K.z + Math.cos(a + s) * 170), { hiz: 34, yum: .8 });
}
function dersKondur() {
  const u = D, K = KIZ.q, p = u.p, dur = { x: 0, y: 0, kanat: false, dal: false, fren: true }; O.aski = O.konIst = 0; if (u.kon === 2 && !dersKonuk()) { u.kon = 3; u.kt = 0; u.hiz = 2; }
  if (u.kon === 1 && u.kx !== undefined && hip(u.kx - p.x, u.kz - p.z) > 3) p.y = Math.max(p.y, u.ky + 2.8); /* taşlığın üstüne varmadan alçalıp suya inmesin */ if (u.kon) return dur;
  const q = DERS.p ??= DERS_YER.map(a => [K.x + a[0], K.z + a[1]]).sort((a, b) => hip(a[0] - p.x, a[1] - p.z) - hip(b[0] - p.x, b[1] - p.z))[0], dx = q[0] - p.x, dz = q[1] - p.z, l = hip(dx, dz);
  if (l < 25 && u.hiz < 11 && p.y < 26) { u.kx = q[0]; u.kz = q[1]; u.ky = konYuzey(q[0], q[1], 20); u.kbz = 1; konBasla(u); return dur; }
  if (l < 46) return { ...dur, x: clamp(-angDiff(u.yaw, Math.atan2(-dx, -dz)) * 1.5, -1, 1), y: clamp((9 - p.y) * .12, -.9, .9) };
  return otopilot(u, _q.set(q[0], l > 190 ? clamp(p.y, 20, 44) : 11, q[1]), { hiz: l > 190 ? 48 : 27 });
}

// ── Akıcılık testinin sonucu ── ziyaretçi isterse adsız gönderilir. Düğme yalnız sitenin adsız sayacı açıksa görünür (site/sayac-ayar.json, /bogaz/yerler.json ile gelir)
function olcumGonder(E, ort) {
  $('olcP').querySelector('.olG')?.remove(); const kod = YERBIL?.sayac; if (!/^[a-z0-9-]{2,60}$/.test(kod || '')) return; const S = [0, 15, 24, 30, 45, 60, 90], i = S.findLastIndex(q => ort >= q), kare = i < 6 ? `${S[i]}-${S[i + 1]}` : '90-ustu', arac = TEL ? 'telefon' : 'bilgisayar', p = document.createElement('p'), b = document.createElement('button');
  p.className = 'olG'; p.textContent = `İsterseniz sonucu adsız gönderin: ${arac}, saniyede ${kare.replace('-ustu', ' ve üstü').replace('-', ' ile ')} kare, ayrıntı ${Q.ad}. Başka bir şey gitmez; şehir gerçek cihazlara göre ayarlanır.`; b.type = 'button'; b.textContent = 'Sonucu gönder';
  b.onclick = () => { b.disabled = true; b.textContent = 'Gönderildi, sağ olun'; try { fetch(`https://${kod}.goatcounter.com/count?${new URLSearchParams({ p: `akicilik/${arac}/${kare}/${kaliteNo}`, e: 'true', ns: 'true', rnd: Math.random().toString(36).slice(2, 8) })}`, { mode: 'no-cors', credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', keepalive: true }).catch(() => {}); } catch (e) {} }; E.append(b); E.before(p);
}

// ── Kurulum ── başlangıç ekranının, dersin ve ayarların düğmeleri
function ilkKur() {
  $('gTur').onclick = () => geziAc('surici'); $('gRota').onclick = () => { DERS.yok = true; basla('marti', null); DERS.yok = false; haritaAc('rota'); }; $('drG').onclick = () => { dersKapat(); ipucu('marti'); }; $('dersB').onclick = () => { duraklat(false); dersYeni(); };
  $('gSinif').onclick = () => sinifSec(!SINIF.ac); $('bulB').onclick = () => { kesfetPanel(false); bakPaylas(); }; $('sknB').onclick = () => hareketSec(!SKN.ac); SKN.y = () => $('sknB').setAttribute('aria-pressed', SKN.ac); SKN.y(); if (BAK) BAK.soz = yakinYer(BAK.x, BAK.z) + ', ' + saatAdi(BAK.saat).toLocaleLowerCase('tr'); sinifYaz();
}
