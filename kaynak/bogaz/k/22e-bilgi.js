// ─────────────────────────────────────────────────────────────
//  BİLGİ KARTI: yaklaşılan mekânın kısa bilgisi, bugün açık olup olmadığı, en yakın durak, "Rotaya ekle"
//  Durak anahtarları, saatler ve ulaşım durakları /bogaz/yerler.json dosyasından gelir; onu site/build.js site verisinden üretir
// ─────────────────────────────────────────────────────────────
let YERBIL = null;
async function yerBilgiAl() { if (YERBIL) return; YERBIL = {}; try { const g = window.SEYIR_VERI?.yerler; YERBIL = g || await (await fetch('/bogaz/yerler.json')).json(); } catch (e) { YERBIL = {}; } }
// Sitenin "rota taslağı": aynı sekmede rota sayfası açılınca duraklar oradan okunur (kaynak/app.js, TASLAK)
const TASLAK_AD = 'zr.taslak.1';
const taslakOku = () => { try { const v = JSON.parse(sessionStorage.getItem(TASLAK_AD) || 'null'); return v && Array.isArray(v.k) && Date.now() - v.t < 12 * 3600e3 ? v : null; } catch (e) { return null; } };
const rotada = dk => !!taslakOku()?.k.includes(dk);
function rotayaEkle(dk, cikar) { const v = taslakOku() || { k: [], n: '', b: null }; v.k = v.k.filter(k => k !== dk); if (!cikar) v.k.push(dk); v.t = Date.now(); try { if (v.k.length) sessionStorage.setItem(TASLAK_AD, JSON.stringify(v)); else sessionStorage.removeItem(TASLAK_AD); return v.k.length; } catch (e) { return -1; } }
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
  const y = YERBIL?.yer?.[m.ad], dk = y?.dk, h = bugunDurum(y?.saat), satir = (a, b, c) => { const e = document.createElement('div'); const i = document.createElement('b'); i.textContent = a; if (c) i.className = c; e.append(i); if (b) { const s = document.createElement('span'); s.textContent = b; e.append(s); } S.append(e); };
  if (h) satir(h.a || 'Ziyaret saati', h.s + (h.d === 0 || /doğrulayın/.test(h.s) ? '' : ' · gitmeden doğrulayın'), ['kapali', 'acikG'][h.d]); else if (/Camii$|^Yeni Cami$/.test(m.ad)) satir('Namaz vakitleri dışında gezilir', 'Rehberimizde ayrı bir ziyaret saati yok, gitmeden doğrulayın'); const u = enYakinDurak(m); if (u) satir(`${u.hat} ${u.ad}`, `en yakın durak, kuş uçuşu ${mesafe(u.m)}`);
  if (dk) { const b = document.createElement('button'), yz = () => { const v = rotada(dk); b.textContent = v ? 'Rotanızda ✓' : 'Rotaya ekle'; b.setAttribute('aria-pressed', v); }; b.type = 'button'; yz(); b.onclick = () => { b.blur(); const v = rotada(dk), n = rotayaEkle(dk, v); yz(); if (n < 0) return rotaOlmadi(); rotaBag(); altyazi(v ? 'Rotadan çıkarıldı' : 'Rotanıza eklendi', v ? m.ad : `${m.ad}. Rotanızda ${n} durak var`, 3); }; B.append(b); }
  const [la, lo] = LLt(m.x, m.z), a = document.createElement('a'); a.textContent = 'Yol tarifi'; a.href = `https://www.google.com/maps/dir/?api=1&destination=${(y?.la ?? la).toFixed(5)},${(y?.lo ?? lo).toFixed(5)}`; a.target = '_blank'; a.rel = 'noopener'; B.append(a);
}
function rotaBag() { const n = taslakOku()?.k.length || 0, e = $('rotaB'); e.hidden = !n; e.textContent = `Rotamı aç (${n})`; }
function bilgiAc(m, s = 15) {
  if (O.durum !== 'uc' || O.tarih || O.foto || O.olc) return; const K = $('bilgi'); K._m = m; $('bilB').textContent = m.ad; $('bilA').textContent = /^\d{3,4}$/.test(m.soz) ? m.soz + ' yapımı' : m.soz; const S = $('bilS'), B = $('bilD'); S.replaceChildren(); B.replaceChildren(); const tk = tarihKonu(m.ad); if (tk) { const b = document.createElement('button'); b.type = 'button'; b.className = 'ana'; b.textContent = 'Tarihini aç'; b.onclick = () => tarihAc(tk); B.append(b); } bilgiYaz(m, S, B); K.classList.add('acik'); K.inert = false; O.bilT = O.t + s;
}
function bilgiKapat() { const K = $('bilgi'); K.classList.remove('acik'); K.inert = true; O.bilT = 0; }
// Kart açıkken üstünde durulursa ya da odak içindeyse kapanmaz; mekândan uzaklaşınca kapanır
function bilgiAdim() { if (!O.bilT) return; const K = $('bilgi'), m = K._m; if (K.matches(':hover') || K.contains(document.activeElement)) O.bilT = Math.max(O.bilT, O.t + 4); const u = Math.hypot(m.x - D.p.x, m.z - D.p.z); if (O.t > O.bilT || O.tarih || O.foto || u > Math.max(m.tani * 1.9, 420) + 160) bilgiKapat(); }
// I tuşu: en yakın mekânın kartı
function bilgiEnYakin() { if ($('bilgi').classList.contains('acik')) return bilgiKapat(); if (D.harita) return; let b = null, d = 900; for (const m of MEKAN) { const u = Math.hypot(m.x - D.p.x, m.z - D.p.z); if (u < d) { d = u; b = m; } } if (b) bilgiAc(b, 30); else altyazi('Yakınınızda tanıtılan bir mekân yok', '', 2.4); }
