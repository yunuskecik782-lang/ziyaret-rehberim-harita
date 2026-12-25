// ─────────────────────────────────────────────────────────────
//  BİLGİ KARTI: yaklaşılan mekânın kısa bilgisi, bugün açık olup olmadığı, en yakın durak, "Rotaya ekle"
//  Durak anahtarları, saatler ve ulaşım durakları /bogaz/yerler.json dosyasından gelir; onu site/build.js site verisinden üretir
// ─────────────────────────────────────────────────────────────
let YERBIL = null, YERSOZ = null;
// Dosya gelmezse ya da eski sürümü gelirse söz bırakılmaz: birkaç saniye sonra kendiliğinden, sonra da her istekte yeniden denenir
let yerDene = 0;
const yerBilgiAl = () => YERSOZ ||= (async () => { const k = new AbortController(), z = setTimeout(() => k.abort(), 15000); try { YERBIL = window.SEYIR_VERI?.yerler || await (await fetch('/bogaz/yerler.json', { cache: 'no-cache', signal: k.signal })).json(); rehberKur(); } catch (e) { YERBIL ||= {}; } clearTimeout(z); if (!REHBER.R.length) { YERSOZ = null; if (yerDene++ < 4) setTimeout(yerBilgiAl, 4000); } })();
// Sitenin "rota taslağı": aynı sekmede rota sayfası açılınca duraklar oradan okunur (kaynak/app.js, TASLAK)
const TASLAK_AD = 'zr.taslak.1';
const taslakOku = () => { try { const v = JSON.parse(sessionStorage.getItem(TASLAK_AD) || 'null'); if (!v || !Array.isArray(v.k) || !(Date.now() - v.t < 12 * 3600e3)) return null; if (typeof v.n !== 'string') v.n = ''; return v; } catch (e) { return null; } };
const rotada = dk => !!taslakOku()?.k.includes(dk);
function rotayaEkle(dk, cikar, ad = '') { const v = taslakOku() || { k: [], n: ad, b: null }; v.k = v.k.filter(k => k !== dk); if (!cikar) v.k.push(dk); v.t = Date.now(); try { if (v.k.length) sessionStorage.setItem(TASLAK_AD, JSON.stringify(v)); else sessionStorage.removeItem(TASLAK_AD); return v.k.length; } catch (e) { return -1; } }
const rotaOlmadi = () => altyazi('Rota kaydedilemedi', 'Tarayıcınız bu sayfanın kayıt tutmasına izin vermiyor', 4);
// Rehberdeki saat yazısından bugünün durumu. Yazı kesin değilse durum söylenmez, yazının kendisi gösterilir
const HAFTA = ['pazar', 'pazartesi', 'salı', 'çarşamba', 'perşembe', 'cuma', 'cumartesi'];
function bugunDurum(s, gun = HAFTA[(new Date(Date.now() + 3 * 3600e3)).getUTCDay()]) {
  if (!s) return null; const L = s.split('·').map(a => a.trim()), k = a => a.toLocaleLowerCase('tr'), gunu = a => k(a).match(/[a-zçğıöşü]+/g)?.includes(gun), saat = /\d\d:\d\d/; const goster = L.filter(a => saat.test(a) || !/\d TL|€|ücret/i.test(a)).join(' · ');
  const kap = L.find(a => /kapalı/i.test(a) && !saat.test(a) && gunu(a)); if (kap) return { d: 0, a: /turist/i.test(kap) ? 'Bugün turistik ziyarete kapalı' : 'Bugün kapalı', s: goster };
  const kesin = !/restorasyon|doğrul|kapalı olabilir|görünüyor/i.test(s) && (/her gün/i.test(s) || L.some(a => /kapalı$/i.test(a)) && saat.test(s)); return { d: kesin ? 1 : -1, a: kesin ? 'Bugün açık' : '', s: goster };
}
function enYakinDurak(m) { let b = null, d = 1300; const L = YERBIL?.durak; if (!L) return null; for (const [ad, hat, la, lo] of L) { const [x, z] = LL(la, lo), u = Math.hypot(x - m.x, z - m.z) * METRE; if (u < d) { d = u; b = { ad, hat, m: u }; } } return b; }
// Kartın satırları ve düğmeleri; yaklaşınca çıkan kart da haritada dokunulan yerin kartı da bunu kullanır
function bilgiYaz(m, S, B) {
  const y = m.rhb || YERBIL?.yer?.[m.ad], dk = y?.dk, h = bugunDurum(y?.saat), satir = (a, b, c) => { const e = document.createElement('div'); const i = document.createElement('b'); i.textContent = a; if (c) i.className = c; e.append(i); if (b) { const s = document.createElement('span'); s.textContent = b; e.append(s); } S.append(e); };
  if (m.rhb?.m) { const e = document.createElement('p'), b = document.createElement('button'); e.textContent = m.rhb.m + yakNot(m.rhb); b.type = 'button'; b.className = 'dvm'; b.textContent = 'Devamını oku'; b.onclick = () => { e.classList.add('tum'); b.remove(); bilgiUzat(30); $('bilX').focus({ preventScroll: true }); }; S.append(e, b); } if (dk) rotaSatiri(dk, S);
  if (h) satir(h.a || 'Ziyaret saati', h.s + (h.d === 0 || /doğrulayın/.test(h.s + (m.rhb?.m || '')) ? '' : ' · gitmeden doğrulayın'), ['kapali', 'acikG'][h.d]); else if (/Camii$|^Yeni Cami$/.test(m.ad)) satir('Namaz vakitleri dışında gezilir', 'Rehberimizde ayrı bir ziyaret saati yok, gitmeden doğrulayın'); const u = enYakinDurak(m); if (u) satir(`${u.hat} ${u.ad}`, `en yakın durak, kuş uçuşu ${mesafe(u.m)}`);
  if (dk) { const b = document.createElement('button'), yz = () => { const v = rotada(dk); b.textContent = v ? 'Rotanızda ✓' : 'Rotaya ekle'; b.setAttribute('aria-pressed', v); }; b.type = 'button'; yz(); b.onclick = () => { b.blur(); const v = rotada(dk), n = rotayaEkle(dk, v); yz(); if (n < 0) return rotaOlmadi(); rotaBag(); altyazi(v ? 'Rotadan çıkarıldı' : 'Rotanıza eklendi', v ? m.ad : `${m.ad}. Rotanızda ${n} durak var`, 3); }; B.append(b); }
  const [la, lo] = LLt(m.x, m.z), a = document.createElement('a'); a.textContent = 'Yol tarifi'; a.href = `https://www.google.com/maps/dir/?api=1&destination=${(y?.la ?? la).toFixed(5)},${(y?.lo ?? lo).toFixed(5)}`; a.target = '_blank'; a.rel = 'noopener'; B.append(a);
}
function rotaBag() { const n = taslakOku()?.k.length || 0, e = $('rotaB'); e.hidden = !n; e.textContent = `Rotamı aç (${n})`; }
// Teknede kart kendiliğinden açılmaz (yunus'un isteği); yerin adına dokunulursa açılır. Kuşta kendiliğinden açılan kart sekiz saniyede söner; kartlar üç nokta kutusundan bütünüyle de kapatılır (el: ziyaretçi kendisi açtı)
function bilgiAc(m, s = 8, el) {
  if (O.durum !== 'uc' || O.tarih || O.foto || O.olc) return; if (!el && (D.gemi || kayit.al('kart') === '0')) { altyazi(m.ad, m.soz ? mekanSoz(m) : '', 3.2); return; } const K = $('bilgi'); K._m = m; $('bilB').textContent = m.rhb?.tam || m.ad; $('bilA').textContent = /^\d{3,4}$/.test(m.soz) ? m.soz + ' yapımı' : m.soz; const S = $('bilS'), B = $('bilD'); S.replaceChildren(); B.replaceChildren(); const tk = tarihKonu(m.ad); if (tk) { const b = document.createElement('button'); b.type = 'button'; b.className = 'ana'; b.textContent = tk.bl || 'Tarihini aç'; b.onclick = () => tarihAc(tk); B.append(b); } bilgiYaz(m, S, B); K.classList.add('acik'); K.inert = false; O.bilT = O.t + s; O.bilS = s; { const p = S.querySelector('p'), v = S.querySelector('.dvm'); if (v && p.scrollHeight <= p.clientHeight + 2) v.remove(); S.scrollTop = 0; }
  if (!YERBIL?.yer) yerBilgiAl().then(() => { if (YERBIL?.yer && K._m === m && O.bilT > O.t) bilgiAc(m, Math.max(5, O.bilT - O.t), 1); }); // rehber bilgisi geç gelirse kart kendini tamamlar
}
function bilgiKapat() { const K = $('bilgi'); if (K.contains(document.activeElement)) document.activeElement.blur(); K.classList.remove('acik'); K.inert = true; O.bilT = 0; O.yb = Math.max(O.yb || 0, O.t + 10); }
const bilgiUzat = s => { O.bilT = Math.max(O.bilT, O.t + s); O.bilS = Math.max(O.bilS, O.bilT - O.t); };
// Kart yalnızca gerçekten kullanılırken bekler: fare üstünde oynadıkça ya da klavyeyle içinde gezildikçe. Duran imleç kartı açık tutmaz; kalan süre alttaki ince çizgide
function bilgiAdim() { if (!O.bilT) return; const K = $('bilgi'), m = K._m; if (O.t - (K._el ?? -9) < 1.2) bilgiUzat(4); else if (K.querySelector(':focus-visible') && O.t - (K._od ?? -99) < 20) bilgiUzat(3); $('bilC').style.transform = `scaleX(${sat((O.bilT - O.t) / (O.bilS || 8)).toFixed(3)})`; const u = Math.hypot(m.x - D.p.x, m.z - D.p.z); if (O.t > O.bilT || O.tarih || O.foto || u > Math.max(m.tani * 1.9, 420) + 160) bilgiKapat(); }
// Canlı kartı: Boğaz'ın hayvanlarını anlatır. Aynı kart bilgi kartının yerinde açılır
const CANLI = {
  yunus: { ad: 'Boğaz’ın yunusları', alt: 'Üç tür yaşar, neredeyse her gün görülebilir', L: [['Afalina', 'Boğaz’ın en irisi. Sırtı koyu gri, karnı açık gri; teknelere en çok yaklaşan tür'], ['Tırtak', '2 ile 3 metre. Sırtı siyah, yanında kum saatine benzeyen bir desen'], ['Mutur', 'En küçüğü, en çok 2 metre. Çekingendir, zor görülür']], not: 'Tırtak bahar aylarında Kadıköy ile Eminönü arasında da görülebilir. Muturu en çok balıkçı ağları tehdit eder.', k: ['İBB, İstanbul Boğazı’nın Yunusları', 'https://yesil.istanbul/storage/public/2022/08/09/62f1ff108427a-mini-yunus.pdf'] },
  goc: { ad: 'Leylek göçü', alt: 'Sürüyle birliktesiniz', L: [['44.566 leylek', '2007 baharında kuş gözlemcileri İstanbul Boğazı’nda bu kadar leylek saydı'], ['En kalabalık göçmen', 'O bahar sayılan süzülen kuşlar içinde ilk sırada leylek vardı']], not: 'Buradaki sürü ve yolu temsilîdir.', k: ['İstanbul Üniversitesi-Cerrahpaşa, göç araştırması', 'https://avesis.iuc.edu.tr/yayin/62084663-7333-4446-848c-c50915a1fe6a/soaring-bird-migration-research-at-the-bosphorus-strait-turkey'] },
};
// ustun: açık bir mekân kartının yerini alır
function canliKart(t, ustun) {
  const C = CANLI[t]; if (!C || O.durum !== 'uc' || O.tarih || O.foto || O.olc || O.gezi || O.bilT && !ustun || D.harita || D.gemi) return; const K = $('bilgi'), S = $('bilS'), B = $('bilD'); K._m = { ad: C.ad, x: D.p.x, z: D.p.z, tani: 700 }; $('bilB').textContent = C.ad; $('bilA').textContent = C.alt; S.replaceChildren(); B.replaceChildren();
  for (const [a, b] of [...C.L, ['', C.not]]) { const e = document.createElement('div'); if (a) { const i = document.createElement('b'); i.textContent = a; e.append(i); } const s = document.createElement('span'); s.textContent = b; e.append(s); S.append(e); } const a = document.createElement('a'); a.textContent = 'Kaynak: ' + C.k[0]; a.href = C.k[1]; a.target = '_blank'; a.rel = 'noopener'; B.append(a); K.classList.add('acik'); K.inert = false; O.bilT = O.t + 11; O.bilS = 11; O.yb = Math.max(O.yb || 0, O.t + 17);
}
// I tuşu: en yakın mekânın kartı
function bilgiEnYakin() { if ($('bilgi').classList.contains('acik')) return bilgiKapat(); if (D.harita) return; let b = null, d = 900; for (const m of [...MEKAN, ...REHBER.ad]) { const u = Math.hypot(m.x - D.p.x, m.z - D.p.z); if (u < d) { d = u; b = m; } } if (b) bilgiAc(b, 20, 1); else altyazi('Yakınınızda tanıtılan bir mekân yok', '', 2.4); }
