// ─────────────────────────────────────────────────────────────
//  ALT ÇUBUK VE ÜÇ NOKTA: her düğme bir kez tanımlanır; çubukta mı üç nokta kutusunda mı duracağını ziyaretçi seçer
//  ac: aç kapa düğmesi (şimdiki durumunu söyler) · yap: basılınca olan · var: o an anlamlı mı
// ─────────────────────────────────────────────────────────────
const kusta = () => !D.gemi && !D.harita, gercekte = f => () => { if (O.stil) stilSec(0, true); f(); }, havaDug = k => ({ ac: () => !O.stil && HAVA.sec === k, yap: gercekte(() => havaSec(HAVA.sec === k ? 'acik' : k)) });
const CUBUK = {
  gorunum: { ad: 'Görünüm', tus: '', sim: 'stil', g: 1, yap: () => gorunumPanel(), pen: 'gorP' },
  harita: { ad: 'Harita', tus: 'N', sim: 'harita', g: 0, yap: () => haritaAc() },
  arac: { ad: () => O.mod === 'marti' ? 'Tekne' : kisAd(aracAl('marti')), tus: 'G', sim: () => O.mod === 'marti' ? 'gemi' : 'marti', g: 0, yap: () => modSec(O.mod === 'marti' ? 'gemi' : 'marti') },
  foto: { ad: 'Fotoğraf', tus: 'P', sim: 'foto', g: 0, yap: () => fotoGec() },
  kesfet: { ad: 'Keşfet', uz: 'Keşfet ve geziler', tus: 'X', sim: 'kesfet', g: 0, yap: () => kesfetPanel(), pen: 'bul' },
  kon: { ad: () => D.kon ? 'Havalan' : 'Buraya kon', tus: 'S', sim: 'kon', g: 0, var: kusta, yap: () => { if (D.kon) { D.kon = 3; D.kt = 0; D.hiz = 2; } else { O.konIst = 1; altyazi('Konuyor', DOK.var ? 'Kanat düğmesi yeniden havalandırır' : 'Konunca W yürütür, Boşluk havalandırır', 3); } } },
  cibali: { ad: 'Cibali', uz: 'Cibali kıyısına git', tus: '', sim: 'cibali', g: 0, yap: () => cibGit() },
  karaca: { ad: 'Karacaahmet', uz: 'Karacaahmet Mezarlığı’na git', tus: '', sim: 'karaca', g: 0, yap: () => krcGit() },
  tur: { ad: 'Seyir modu', tus: 'O', sim: 'tur', g: 0, yap: () => turGec() },
  defter: { ad: 'Defter', uz: 'Keşif defteri', tus: 'J', sim: 'defter', g: 0, yap: () => kesifAc() },
  cocuk: { ad: 'Çocuk', uz: 'Çocuk modu', tus: '', sim: 'cocuk', g: 0, ac: () => COCUK.ac, yap: () => $('gCocuk').click() },
  kusbak: { ad: 'Kuş bakışı', tus: '3', sim: 'kusbak', g: 1, ac: () => O.mod === 'harita' && !D.izo, yap: () => { if (O.mod !== 'harita') modSec('harita'); else if (D.izo) GEZGIN.izoGec(); else modSec(O.modE || 'marti'); } },
  izo: { ad: 'İzometrik', tus: '', sim: 'izo', g: 1, ac: () => O.mod === 'harita' && !!D.izo, yap: () => { if (O.mod !== 'harita') { basla('harita', null, true); O.izoG = 1; GEZGIN.izoGec(true); } else if (D.izo && O.izoG) modSec(O.modE || 'marti'); else { O.izoG = 0; GEZGIN.izoGec(); } } },
  kamera: { ad: 'Kamera', uz: 'Kamera açısı', tus: 'C', sim: 'kamera', g: 1, yap: () => kameraGec() },
  kus: { ad: 'Kuşlar', uz: 'Kuş değiştir', tus: '1', sim: 'marti', g: 1, sira: 1, yap: () => modSec('marti', 1) },
  tekne: { ad: 'Tekneler', uz: 'Tekne değiştir', tus: '2', sim: 'gemi', g: 1, sira: 1, yap: () => modSec('gemi', 1) },
  yagmur: { ad: 'Yağmur', sim: 'yagmur', g: 2, ...havaDug('yagmur') }, kar: { ad: 'Kar', sim: 'kar', g: 2, ...havaDug('kar') }, sis: { ad: 'Sis', sim: 'sis', g: 2, ...havaDug('sis') },
  gece: { ad: 'Gece', sim: 'gece', g: 2, ac: () => !O.stil && (O.saat >= 20 || O.saat < 5.5), yap: gercekte(() => { const a = O.saat >= 20 || O.saat < 5.5; O.akan = false; O.saat = a ? 10.5 : 22; saatYaz(); }) },
  saat: { ad: 'Hava', uz: 'Saat, mevsim, özel gün', tus: 'T', sim: 'saat', g: 2, yap: () => havaPanel(), pen: 'hvP' },
  ses: { ad: 'Ses', tus: 'M', sim: 'ses', g: 3, ac: () => !SES || SES.acik, yap: () => sesGec() },
  muzik: { ad: 'Müzik', uz: 'Arka plan müziği', sim: 'muzik', g: 3, ac: () => !!MUZIK[MZK.no].k, yap: () => muzikGec() },
  adlar: { ad: 'Adlar', uz: 'Mekân adları', tus: 'Y', sim: 'adlar', g: 3, ac: () => !document.body.classList.contains('adsiz'), yap: () => adGec() },
  kartlar: { ad: 'Kartlar', uz: 'Bilgi kartları', sim: 'kart', g: 3, ac: () => kayit.al('kart') !== '0', yap: () => { const a = kayit.al('kart') !== '0'; kayit.yaz('kart', a ? '0' : '1'); if (a) bilgiKapat(); altyazi(a ? 'Bilgi kartları kapalı' : 'Bilgi kartları açık', a ? DOK.var ? 'Yaklaşınca yalnızca mekânın adı yazar' : 'Yaklaşınca yalnızca ad yazar. I tuşu kartı yine açar' : 'Bir mekâna yaklaşınca kısa süre görünür', 3); } },
  gosterge: { ad: 'Göstergeler', tus: '', sim: 'gosterge', g: 3, ac: () => !document.documentElement.hasAttribute('data-gsyok'), yap: () => gosGizle() },
  tuslar: { ad: 'Tuşlar', tus: 'H', sim: 'tus', g: 3, var: () => !DOK.var, ac: () => !document.body.classList.contains('ysol') && getComputedStyle($('yardimM')).display !== 'none', yap: () => tuslar(document.body.classList.contains('ysol')) },
  ekran: { ad: 'Tam ekran', tus: 'F', sim: 'ekran', g: 3, var: () => !!document.fullscreenEnabled, ac: () => !!document.fullscreenElement, yap: () => tamEkran() },
};
Object.assign(SIMGE, { hatira: 'M3.500 5.500h17v13h-17z M15 8.500h2.800v3.200H15z M6 9h5.500 M6 12h4 M6 15.500h11.800', karaca: 'M7.500 3.500c-2.300 3.400-3 6.700-3 9 0 2.500 1.200 4 3 4s3-1.500 3-4c0-2.300-.7-5.600-3-9z M7.500 16.500V20 M14 20v-8.500c0-1.800 1.200-3 2.800-3s2.700 1.200 2.700 3V20 M3 20h18 M16.750 12v3.500 M15.500 13.500h2.500', cibali: 'M3 16.500h18 M4.500 16.500V9l4-3 4 3v7.500 M12.500 11h7v5.500 M7 11.500h3 M15 13.500h2 M4 20c1.300-1 2.700-1 4 0s2.700 1 4 0 2.700-1 4 0 2.700 1 4 0', muzik: 'M9 17.500V5.500l10-2V15 M9 17.500a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0z M19 15a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0z', nokta: 'M5.500 12h.01 M12 12h.01 M18.500 12h.01', kon: 'M12 3.500v11 M7.500 10.500l4.500 4.500 4.500-4.500 M4 20h16', defter: 'M5 4h11.500a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2z M9 8.500h6 M9 12h6', cocuk: 'M12 3.500a8.500 8.500 0 1 0 0 17a8.500 8.500 0 1 0 0-17 M8.500 14c1.800 2.600 5.200 2.600 7 0 M9 9.500h.01 M15 9.500h.01', kusbak: 'M9 4 3 6.500v13.500l6-2.500 6 2.500 6-2.500V4l-6 2.500z', izo: 'M12 3l8 4.500v9L12 21l-8-4.500v-9z M4 7.500l8 4.500 8-4.500 M12 12v9', yagmur: 'M7 14.500a4 4 0 1 1 .8-7.900A5 5 0 0 1 17.500 8a3.300 3.300 0 0 1 0 6.500z M8 17.500l-1 3 M12.500 17.500l-1 3 M17 17.500l-1 3', kar: 'M12 3v18 M4.200 7.500l15.600 9 M19.800 7.500l-15.600 9 M9.500 4.500 12 7l2.500-2.500 M9.500 19.500 12 17l2.500 2.500', sis: 'M4 8h12 M7 12h13 M4 16h11 M18 16h2 M19 8h1', gece: 'M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z', kart: 'M4 5h16v14H4z M7.500 9.500h5 M7.500 13h9 M7.500 16h6', gosterge: 'M4.500 17.500a8.500 8.500 0 1 1 15 0 M12 14l3.500-4.500', tus: 'M3.500 7h17v10h-17z M7 10.500h.01 M10.500 10.500h.01 M14 10.500h.01 M17 10.500h.01 M8.500 14h7', arti: 'M12 6v12 M6 12h12', sol: 'M14.500 6l-6 6 6 6', sag: 'M9.500 6l6 6-6 6', eksi: 'M6 12h12' });
const CUB = { ilk: ['gorunum', 'harita', 'arac', 'foto'], L: null, duz: false, B: new Map(), t: 0, en: () => DOK.var ? 5 : 7 }, CUB_GRUP = ['Gez', 'Bak', 'Hava', 'Ses ve ekran'];
const cubAd = (q, uz) => uz && q.uz ? q.uz : typeof q.ad === 'function' ? q.ad() : q.ad, cubSim = q => typeof q.sim === 'function' ? q.sim() : q.sim;
function cubukOku() { let L = null; try { L = JSON.parse(kayit.al('cubuk')); } catch (e) {} L = Array.isArray(L) ? [...new Set(L)].filter(k => Object.hasOwn(CUBUK, k)) : CUB.ilk.slice(); return L.slice(0, CUB.en()); }
function cubukSec(L) { CUB.L = L; kayit.yaz('cubuk', JSON.stringify(L)); cubukCiz(); }
// Hız, yükseklik, yön ve radar göstergelerini gizler; çubuk yerinde kalır
function gosGizle(v = !document.documentElement.hasAttribute('data-gsyok')) { document.documentElement.toggleAttribute('data-gsyok', v); kayit.yaz('gsyok', v ? '1' : '0'); }
// Klavyeyle açılan kutunun ilk düğmesine geçilir, kapanınca açan düğmeye dönülür. Fareyle basınca odak bırakılır ki Boşluk ve oklar geziye kalsın
const klavyeyle = e => e?.detail === 0 && e.isTrusted !== false, odakla = e => e?.focus({ preventScroll: true });
function cubukCiz() { // düğmeler baştan dizilir
  const T = $('takim'), od = document.activeElement, odId = od && $('ucP').contains(od) || T.contains(od) ? od.id || od.getAttribute('aria-label') : null; queueMicrotask(() => { if (odId && document.activeElement === document.body) odakla([...$('ucP').querySelectorAll('button'), ...T.children].find(b => (b.id || b.getAttribute('aria-label')) === odId && !b.disabled) || $('ucB')); }); CUB.B.clear(); T.replaceChildren(); const kur = (k, q, uz) => { const b = document.createElement('button'); b.type = 'button'; b.id = 'a_' + k; b.innerHTML = `${simge(cubSim(q))}<span></span>`; b.children[1].textContent = cubAd(q, uz); b.setAttribute('aria-label', cubAd(q, true)); b._s = cubSim(q); if (q.tus && !DOK.var) b.insertAdjacentHTML('beforeend', `<kbd>${q.tus}</kbd>`); if (q.ac) { b.insertAdjacentHTML('beforeend', '<i class="anh"></i>'); } CUB.B.set(k, b); return b; };
  for (const k of CUB.L) { const q = CUBUK[k], b = kur(k, q); b.onclick = e => { if (!klavyeyle(e)) b.blur(); if (CUB.duz) return cubukCikar(k); if (q.pen !== 'gorP') ucPanel(false); if (!q.pen) gorunumPanel(false); q.yap(); CUB.t = 0; if (klavyeyle(e) && q.pen && !$(q.pen).hidden) odakla($(q.pen).querySelector('button:not([hidden])')); }; T.append(b); }
  { const b = document.createElement('button'); b.type = 'button'; b.id = 'a_hatira'; b.innerHTML = simge('hatira') + '<span>Hatıra</span>' + (DOK.var ? '' : '<kbd>U</kbd>'); b.setAttribute('aria-label', 'Hatıra kartpostalı çek'); b.hidden = !kusta(); b.onclick = () => hatAc(); T.append(b); } // kuşla uçarken üç noktanın hep solunda durur
  { const b = document.createElement('button'); b.type = 'button'; b.id = 'a_uc'; b.innerHTML = simge('nokta') + '<span>Diğer</span>'; b.setAttribute('aria-label', 'Diğer seçenekler'); b.setAttribute('aria-expanded', !$('ucP').hidden); b.onclick = e => { if (!klavyeyle(e)) b.blur(); ucPanel(); if (klavyeyle(e) && !$('ucP').hidden) odakla($('ucP').querySelector('button')); }; T.append(b); }
  const G = $('ucG'); G.replaceChildren(); CUB_GRUP.forEach((ad, i) => {
    const L = Object.keys(CUBUK).filter(k => CUBUK[k].g === i && !CUB.L.includes(k) && (CUB.duz || !CUBUK[k].sira)); const s = document.createElement('section'), h = document.createElement('h3'), d = document.createElement('div'); h.textContent = ad; d.className = 'ucT'; s.append(h, d);
    if (i === 1 && !CUB.duz) for (const m of ['marti', 'gemi']) d.append(ucSira(m));
    for (const k of L) { const q = CUBUK[k], b = kur(k, q, true); if (q.ac && !CUB.duz) b.setAttribute('role', 'switch'); b.onclick = e => { if (!klavyeyle(e)) b.blur(); if (CUB.duz) return cubukEkle(k); if (!q.ac) ucPanel(false); q.yap(); CUB.t = 0; cubukYaz(); if (klavyeyle(e) && q.pen && !$(q.pen).hidden) odakla($(q.pen).querySelector('button:not([hidden])')); }; if (CUB.duz) b.insertAdjacentHTML('beforeend', `<em>${simge('arti')}</em>`); d.append(b); } if (d.childElementCount) G.append(s); });
  { const S = $('ucD'); S.hidden = !CUB.duz; S.replaceChildren(); if (CUB.duz) { const p = document.createElement('p'); p.textContent = `Çubukta duracaklar (en çok ${CUB.en()}). Aşağıdan dokunup ekleyin.`; const l = document.createElement('div'); l.className = 'ucL'; CUB.L.forEach((k, i) => { const e = document.createElement('div'); e.innerHTML = `${simge(cubSim(CUBUK[k]))}<b></b>`; e.children[1].textContent = cubAd(CUBUK[k]); for (const [s, ad, f, v] of [['sol', DOK.var ? 'öne al' : 'sola al', () => cubukTasi(i, -1), i > 0], ['sag', DOK.var ? 'arkaya al' : 'sağa al', () => cubukTasi(i, 1), i < CUB.L.length - 1], ['eksi', 'üç noktaya kaldır', () => cubukCikar(k), true]]) { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = simge(s); b.disabled = !v; b.setAttribute('aria-label', cubAd(CUBUK[k]) + ', ' + ad); b.onclick = f; e.append(b); } l.append(e); }); S.append(p, l); } }
  $('ucP').classList.toggle('duz', CUB.duz); $('ucB').textContent = CUB.duz ? 'Bitti' : 'Çubuğu düzenle'; $('ucB').setAttribute('aria-pressed', CUB.duz); $('ucI').hidden = !CUB.duz; $('ucA').textContent = CUB.duz ? 'Çubuğu düzenle' : 'Diğer seçenekler'; HUD.pn = null; if (O.kesY) for (const e of ['a_kesfet', CUB.L.includes('kesfet') ? '' : 'a_uc']) $(e)?.classList.add('yeni'); cubukYaz(true);
}
// Kuş ve tekne sırası: öne çıkanlar düğme, ötekiler karanlık odada
function ucSira(m) {
  const e = document.createElement('div'); e.className = 'ucS'; const a = document.createElement('span'); a.textContent = m === 'marti' ? 'Kuş' : 'Tekne'; const d = document.createElement('div'); d.className = 'dilim'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', a.textContent);
  const K = Object.keys(ARAC[m]), on = m === 'marti' ? K : TEKNE_ON; for (const k of on) { const b = document.createElement('button'); b.type = 'button'; b.dataset.tur = m + ':' + k; b.textContent = kisAd(ARAC[m][k]); b.onclick = () => { b.blur(); if (O.mod !== m) { O.arac[m] = k; kayit.yaz({ marti: 'kus', gemi: 'tekne' }[m], k); basla(m, null, true); } else if (O.arac[m] !== k) turSecim(m, k); ucPanel(false); }; d.append(b); }
  if (K.length > on.length) { const b = document.createElement('button'); b.type = 'button'; b.textContent = `Hepsi (${K.length})`; b.onclick = () => { ucPanel(false); odaAc(m); }; d.append(b); } e.append(a, d); return e;
}
function cubukEkle(k) { if (CUB.L.length >= CUB.en()) { const p = $('ucD').firstElementChild; p.classList.remove('dolu'); void p.offsetWidth; p.classList.add('dolu'); p.textContent = `Çubuk dolu. Önce birini çıkarın (en çok ${CUB.en()}).`; $('ucP').scrollTop = 0; return; } cubukSec([...CUB.L, k]); }
function cubukCikar(k) { cubukSec(CUB.L.filter(q => q !== k)); }
function cubukTasi(i, y) { const L = CUB.L.slice(); [L[i], L[i + y]] = [L[i + y], L[i]]; cubukSec(L); }
function ucPanel(a = $('ucP').hidden) {
  if (a && (O.durum !== 'uc' || O.dur || O.foto || O.tarih || O.seyir || O.olc || O.oda)) return; if (a === !$('ucP').hidden) return; if (a) { kilitBirak(); kesfetPanel(false); havaPanel(false); gorunumPanel(false); kartKapat(); ozendirBit(); }
  const icte = $('ucP').contains(document.activeElement) && document.activeElement.matches(':focus-visible'); $('ucP').hidden = !a; document.body.classList.toggle('ucA', a); if (!a && icte) queueMicrotask(() => odakla($('a_uc'))); if (CUB.duz || a) { CUB.duz = false; cubukCiz(); } $('a_uc')?.setAttribute('aria-expanded', a); uyan();
}
function gorunumPanel(a = $('gorP').hidden) {
  if (a && (O.durum !== 'uc' || O.dur || O.foto || O.tarih || O.seyir || O.olc || O.oda)) return; if (a === !$('gorP').hidden) return; if (a) { kilitBirak(); kesfetPanel(false); havaPanel(false); ucPanel(false); kartKapat(); }
  $('gorP').hidden = !a; document.body.classList.toggle('gorA', a); $('a_gorunum')?.setAttribute('aria-expanded', a); uyan();
}
// Aç kapa durumları, değişen adlar ve simgeler: saniyede beş kez, yalnızca değişen yazılır
function cubukYaz(hep) {
  { const b = $('a_hatira'), v = !kusta(); if (b && b.hidden !== v) { b.hidden = v; HUD.pn = null; } }
  const g = !$('ucP').hidden; for (const [k, b] of CUB.B) { const q = CUBUK[k], bar = b.parentNode === $('takim'); if (!hep && !bar && !g) continue; if (q.ac && !CUB.duz) { const v = !!q.ac(); if (b._v !== v) { b._v = v; b.setAttribute(bar ? 'aria-pressed' : 'aria-checked', v); } } if (typeof q.ad === 'function') { const a = cubAd(q); if (b._a !== a) { b._a = a; b.children[1].textContent = a; b.setAttribute('aria-label', a); } const s = cubSim(q); if (b._s !== s) { b._s = s; b.firstElementChild.outerHTML = simge(s); } } if (q.var) { const v = !!q.var() || CUB.duz; if (b.hidden === v) b.hidden = !v; } }
  if (g) for (const b of $$('#ucP [data-tur]')) { const [m, k] = b.dataset.tur.split(':'), v = O.mod === m && O.arac[m] === k; if (b._v !== v) { b._v = v; b.setAttribute('aria-pressed', v); } }
  if (!$('gorP').hidden) for (const b of $$('#gorB button')) { const n = +b.dataset.b, v = n === 0 ? O.mod !== 'harita' : O.mod === 'harita' && !!D.izo === (n === 2); if (b._v !== v) { b._v = v; b.setAttribute('aria-pressed', v); } }
}
function cubukAdim(dt) { if ((CUB.t -= dt) <= 0) { CUB.t = .2; cubukYaz(); } }
function cubukKur() {
  CUB.L = cubukOku(); $('ucX').onclick = () => ucPanel(false); $('ucB').onclick = () => { CUB.duz = !CUB.duz; cubukCiz(); $('ucP').scrollTop = 0; }; $('ucI').firstElementChild.onclick = () => cubukSec(CUB.ilk.slice()); $('gorX').onclick = () => gorunumPanel(false);
  for (const b of $$('#gorB button')) b.onclick = () => { b.blur(); const n = +b.dataset.b; if (!n) { if (O.mod === 'harita') modSec(O.modE || 'marti'); } else { if (O.mod !== 'harita') { basla('harita', null, true); O.izoG = 0; } if (!!GEZGIN.izo !== (n === 2)) GEZGIN.izoGec(n === 2); } CUB.t = 0; }; cubukCiz();
}
// Üç nokta menüsündeki Cibali düğmesi: hangi araçta olunursa olunsun kuşa geçer ve kıyının önüne götürür
function cibGit() { const m = MEKAN.find(q => q.yk === 'cibali'); if (O.tarih || O.foto || O.olc || O.seyir) return; if (O.mod !== 'marti') basla('marti', null, true); git(m); }
// Karacaahmet: servili yoldan süzülür, kabrin önüne konar; ziyaretçi oradan yürür ya da havalanır
function krcGit() { const m = MEKAN.find(q => q.yk === 'karacaahmet'), k = YER.kabir; if (O.tarih || O.foto || O.olc || O.seyir) return; if (O.mod !== 'marti') basla('marti', null, true); git(m); O.aski = O.konIst = 0; konHedef(MARTI, 1016.7, 757, k.x, k.z); O.kam.yaw = D.yaw; O.yb = O.t + 8; HUD.secT = 0; }
