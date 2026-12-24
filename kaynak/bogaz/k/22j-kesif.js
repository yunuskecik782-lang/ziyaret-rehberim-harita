// ─────────────────────────────────────────────────────────────
//  KEŞİF DEFTERİ: gezilen yerler, beş fotoğraf görevi, yaşanan anlar. Yalnızca bu cihazda saklanır
// ─────────────────────────────────────────────────────────────
const KESIF = { y: {}, o: {}, f: {} }; // yer, olay, fotoğraf: ad → gün (fotoğrafta küçük görüntüyle)
{ try { const q = JSON.parse(kayit.al('kesif') || '{}'); for (const k of ['y', 'o', 'f']) if (q[k] && typeof q[k] === 'object') Object.assign(KESIF[k], q[k]); } catch (e) {} }
const kesifYaz = () => kayit.yaz('kesif', JSON.stringify(KESIF)), kesifGun = () => new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
const OLAY = { galata: 'Galata Kulesi’nin tarihini izlediniz', hisar: 'Rumeli Hisarı’nın yapılışını izlediniz', hezarfen: 'Hezarfen gibi Doğancılar’a indiniz', surici: 'Suriçi gezisini tamamladınız', yunus: 'Yunuslarla yan yana gittiniz', goc: 'Leylek göçüne katıldınız', yelken: 'Yelkenle Boğaz köprüsünün altından geçtiniz' };
function kesifEkle(g, k, v, ad) { if (KESIF[g][k]) return false; KESIF[g][k] = v; kesifYaz(); const b = $('a_defter'); b?.classList.add('yeni'); kesifSoyle(ad); return true; }
function kesifSoyle(s) { const e = $('kesS'); e.textContent = 'Deftere eklendi: ' + s; e.classList.add('gor'); clearTimeout(O.kesT); O.kesT = setTimeout(() => e.classList.remove('gor'), 3600); }
function olay(k) { if (OLAY[k]) kesifEkle('o', k, kesifGun(), OLAY[k]); }
// ── Fotoğraf görevleri ── K: koşullar [yazı, sağlandı mı]; yer: "Oraya götür" düğmesinin kurduğu başlangıç
const mekanAl = ad => MEKAN.find(m => m.ad === ad), _kv = new V3();
function karede(ad, en) { // yapı karenin içinde, yeterince büyük ve önü açık mı
  const m = mekanAl(ad), c = KAM.position, d = Math.hypot(m.x - c.x, m.z - c.z), t = Math.tan(KAM.fov * RAD / 2); _kv.set(m.x, m.y - m.h * .45, m.z).project(KAM); return _kv.z < 1 && Math.abs(_kv.x) < .92 && Math.abs(_kv.y) < .92 && m.h / Math.max(d, 1) / (2 * t) > en && !ardinda({ x: m.x, y: m.y - 2, z: m.z }, c);
}
const GOREV = [
  { id: 'kiz', ad: 'Kız Kulesi’nde gün batımı', soz: 'Güneş batarken Kız Kulesi ile Topkapı Sarayı aynı karede olsun.', K: [['Kız Kulesi karede', () => karede('Kız Kulesi', .05)], ['Topkapı Sarayı karede', () => karede('Topkapı Sarayı', .012)], ['Güneş batıyor', () => O.saatH > 17.9 && O.saatH < 19.7]], yer: { a: 'Kız Kulesi', b: 'Topkapı Sarayı', u: 105, y: 24, saat: 18.62 } },
  { id: 'sul', ad: 'Haliç’ten Süleymaniye', soz: 'Haliç’in üstünde suya yakın durun, Süleymaniye’yi aşağıdan çekin.', K: [['Süleymaniye Camii karede', () => karede('Süleymaniye Camii', .06)], ['Haliç’in üstündesiniz', () => D.p.x < -1500 && D.p.z < 500 && kiyi(D.p.x, D.p.z) < 0], ['Suya yakınsınız', () => D.p.y < 26]], yer: { ll: [41.0214, 28.9707], b: 'Süleymaniye Camii', y: 13, saat: 9.3 } },
  { id: 'kar', ad: 'Karda Sultanahmet', soz: 'Kar yağarken Sultanahmet Camii ile Ayasofya aynı karede olsun.', K: [['Sultanahmet Camii karede', () => karede('Sultanahmet Camii', .05)], ['Ayasofya karede', () => karede('Ayasofya', .05)], ['Kar yağıyor', () => HAVA.sec === 'kar']], yer: { a: 'Sultanahmet Camii', b: 'Ayasofya', u: 230, y: 78, saat: 10.4, hava: 'kar', mev: 'kis' } },
  { id: 'orta', ad: 'Ortaköy gecesi', soz: 'Gece, Ortaköy Camii ile ışıklı köprü aynı karede olsun.', K: [['Ortaköy Camii karede', () => karede('Ortaköy Camii', .06)], ['15 Temmuz Şehitler Köprüsü karede', () => karede('15 Temmuz Şehitler Köprüsü', .05)], ['Gece', () => U.uGece.value > .6]], yer: { a: 'Ortaköy Camii', b: '15 Temmuz Şehitler Köprüsü', u: 120, y: 26, saat: 20.6 } },
  { id: 'hisar', ad: 'Baharda Rumeli Hisarı', soz: 'Mevsim ilkbahar olsun, Rumeli Hisarı’nı denizin üstünden çekin.', K: [['Rumeli Hisarı karede', () => karede('Rumeli Hisarı', .06)], ['Denizin üstündesiniz', () => kiyi(D.p.x, D.p.z) < 0], ['Mevsim ilkbahar', () => mevsim() === 'bahar']], yer: { a: 'Rumeli Hisarı', deniz: 150, y: 34, saat: 10.2, mev: 'bahar' } },
];
const gorevTamam = g => !D.harita && g.K.every(k => k[1]());
function gorevGit(g) { // kuşla uygun yere: iki yapı arka arkaya görünecek biçimde
  const q = g.yer, A = q.a && mekanAl(q.a), B = q.b && mekanAl(q.b); let x, z, h = B || A; if (q.ll) [x, z] = LL(...q.ll); else if (q.deniz) { const y = kiyiYon(A.x, A.z), k = kiyi(A.x, A.z) + q.deniz; x = A.x - Math.cos(y) * k; z = A.z - Math.sin(y) * k; } else { const d = Math.hypot(A.x - B.x, A.z - B.z); x = A.x + (A.x - B.x) / d * q.u; z = A.z + (A.z - B.z) / d * q.u; }
  kesifKapat(); O.gorev = g; if (O.mod !== 'marti') basla('marti', { ad: '', soz: '', h: 20, x: A?.x ?? h.x, z: A?.z ?? h.z, y: 30 }); O.son.forEach(clearTimeout); O.son = []; O.tarihIste = 0; if (O.stil) stilSec(0); havaSec(q.hava || 'acik', true); if (q.mev) mevsimSec(q.mev, true); else if (mevsim() === 'kis' && HAVA.mev !== 'oto') mevsimSec('oto', true); O.akan = false; O.saat = O.saatH = q.saat; saatYaz(); havaAdim(60);
  const y = Math.max(q.y, engel(x, z) + 12), yaw = Math.atan2(-(h.x - x), -(h.z - z)); MARTI.koy(x, y, z, yaw); MARTI.hiz = 16; const k = O.kam; k.yaw = yaw; k.pitch = k.roll = k.bx = k.by = 0; k.bq = null; k.gec = 1; O.kara = 1; O.kesme = true; O.yb = O.t + 12; altyazi(g.ad, DOK.var ? 'Zaman durdu. Kaydırarak kareyi kurun, Kaydet’e basın' : 'Zaman durdu. Fareyle kareyi kurun, Kaydet’e basın', 6); O.gorevT = O.t + 1.2;
}
// Fotoğrafta kuş ya da gemi istenirse gizlenir
function aracGizle(v) { O.fGiz = v; if (!D.harita) D.goster(!v); $('fA').setAttribute('aria-pressed', v); }
// Fotoğraf açıkken koşullar canlı gösterilir
function gorevAdim() {
  if (O.gorevT && O.t > O.gorevT) { O.gorevT = 0; if (O.durum === 'uc' && !O.foto && !O.dur) { fotoGec(); aracGizle(true); O.fk.a = MARTI.yaw; O.fk.b = .10; O.fk.d = 7; } } const e = $('fG'), g = O.foto && O.gorev; if (e.hidden === !!g) e.hidden = !g; if (!g || (O.gorevS = (O.gorevS || 0) + 1) % 10) return; const s = g.K.map(k => k[1]()), a = g.id + s.join(); if (e._a === a) return; e._a = a; e.replaceChildren(...g.K.map((k, i) => { const x = document.createElement('span'); x.className = s[i] ? 'var' : ''; x.textContent = (s[i] ? '✓ ' : '○ ') + k[0]; return x; }));
}
// Kaydedilen kare bir görevi tamamlıyorsa küçük kopyası deftere girer
function fotoOlay(cv) { for (const g of GOREV) if (gorevTamam(g)) { const k = document.createElement('canvas'), w = cv.width, h = cv.height, o = 16 / 10, sw = Math.min(w, h * o), sh = sw / o; k.width = 256; k.height = 160; k.getContext('2d').drawImage(cv, (w - sw) / 2, (h - sh) / 2, sw, sh, 0, 0, 256, 160); const v = { g: kesifGun(), r: k.toDataURL('image/jpeg', .72) }; if (!kesifEkle('f', g.id, v, g.ad)) { KESIF.f[g.id] = v; kesifYaz(); } if (O.gorev === g) O.gorev = null; } }
// ── Defter penceresi ──
function kesifAc() {
  if (O.durum !== 'uc' || O.tarih || O.olc) return; if (O.foto) fotoKapat(); havaPanel(false); duraklat(true); document.body.classList.remove('dur'); document.body.classList.add('kes'); $('a_defter')?.classList.remove('yeni'); kesifCiz(); $('kesG').scrollTop = 0; $('kesX').focus({ preventScroll: true });
}
function kesifKapat() { if (!document.body.classList.contains('kes')) return; document.body.classList.remove('kes'); duraklat(false); kilitle(); }
function kesifCiz() {
  const yap = (t, m, c) => { const e = document.createElement(t); if (m) e.textContent = m; if (c) e.className = c; return e; }, G = $('kesG'), n = MEKAN.filter(m => KESIF.y[m.ad]).length, f = GOREV.filter(g => KESIF.f[g.id]).length, o = Object.keys(OLAY).filter(k => KESIF.o[k]).length, bas = (ad, a, b) => { const h = yap('h3', ad); h.append(yap('span', `${a} / ${b}`)); return h; };
  const gs = yap('div', '', 'kgor'); for (const g of GOREV) { const v = KESIF.f[g.id], e = yap('article', '', v ? 'var' : ''), r = yap('div', '', 'kres'); if (v?.r && /^data:image\/jpeg;base64,/.test(v.r)) { const i = new Image(256, 160); i.src = v.r; i.alt = g.ad; r.append(i); } else { r.innerHTML = simge('foto'); } const m = yap('div'); m.append(yap('b', g.ad), yap('p', v ? `${v.g} günü çektiniz.` : g.soz)); const b = yap('button', v ? 'Yeniden çek' : 'Oraya götür'); b.type = 'button'; b.onclick = () => gorevGit(g); m.append(b); e.append(r, m); gs.append(e); }
  const os = yap('ul', '', 'kan'); for (const k in OLAY) { const v = KESIF.o[k], e = yap('li', '', v ? 'var' : ''); e.append(yap('b', v ? OLAY[k] : { galata: 'Galata Kulesi’nin tarihi', hisar: 'Rumeli Hisarı’nın yapılışı', hezarfen: 'Hezarfen’in uçuşu', surici: 'Suriçi’nin rehberli gezisi', yunus: 'Yunuslar', goc: 'Leylek göçü', yelken: 'Yelkenle Boğaz' }[k]), yap('span', v || { galata: 'Galata Kulesi’ne gidip tarihini açın', hisar: 'Rumeli Hisarı’na gidip yapılışını açın', hezarfen: 'Galata’nın tarihinde 17. yüzyılı seçin', surici: 'Mola ekranından rehberli geziyi başlatın', yunus: 'Denizde alçaktan ve hızlı gidin', goc: 'Leyleği seçip sürüyü izleyin', yelken: 'Yelkenliyle Boğaz’ın kuzeyine gidin' }[k])); os.append(e); }
  const ys = yap('div', '', 'kyer'); for (const m of [...MEKAN].sort((a, b) => a.ad.localeCompare(b.ad, 'tr'))) { const v = KESIF.y[m.ad], b = yap('button', m.ad, v ? 'var' : ''); b.type = 'button'; b.title = v ? v + ' günü gördünüz' : 'Henüz görmediniz, gitmek için basın'; b.setAttribute('aria-label', m.ad + (v ? ', gördünüz' : ', henüz görmediniz')); b.disabled = O.mod === 'gemi' && !!gemiGitmez(m); b.onclick = () => { kesifKapat(); git(m); }; ys.append(b); }
  G.replaceChildren(bas('Fotoğraf görevleri', f, GOREV.length), gs, bas('Yaşadığınız anlar', o, Object.keys(OLAY).length), os, bas('Gördüğünüz yerler', n, MEKAN.length), ys, yap('small', 'Defter yalnızca bu cihazda saklanır, kimseye gönderilmez.'));
}
let kesifS = 0;
function kesifAdim(dt) {
  gorevAdim(); if ((kesifS -= dt) > 0) return; kesifS = 1.5; for (const m of MEKAN) if (O.gor['y' + m.ad] && !KESIF.y[m.ad]) { const d = Math.hypot(m.x - (D.harita ? D.h.x : D.p.x), m.z - (D.harita ? D.h.z : D.p.z)); if (d < Math.max(m.tani || 0, 420) * 1.6) kesifEkle('y', m.ad, kesifGun(), m.ad); }
}
