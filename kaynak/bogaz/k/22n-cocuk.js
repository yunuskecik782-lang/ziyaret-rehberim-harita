// ─────────────────────────────────────────────────────────────
//  ÇOCUK MODU: kuş kendiliğinden kanat çırpar, engellerin üstünden aşar, hiçbir yere çarpmaz.
//  On iki yerde birer soru sorulur; doğru cevap bir yıldızdır. Yıldızlar yalnızca bu cihazda saklanır, ad ya da yaş sorulmaz
// ─────────────────────────────────────────────────────────────
const TDV = (ad, y) => ['TDV İslâm Ansiklopedisi, ' + ad, 'https://islamansiklopedisi.org.tr/' + y];
// ad: mekân, uz: kameranın uzaklık çarpanı, s: soru, c: seçenekler (ilki doğru; sayılar küçükten büyüğe dizilir), ip: yanlışta ipucu, b: doğruda bilgi, k: kaynak
const SORU = [
  { ad: 'Ayasofya', s: 'Ayasofya’nın kaç minaresi var?', c: ['4', '2', '6'], ip: 'Çevresinde dönüyoruz. İnce, uzun kuleleri say.', b: 'Ayasofya önce kiliseydi. Minareler, camiye çevrildikten sonra eklendi.', k: TDV('Ayasofya', 'ayasofya') },
  { ad: 'Sultanahmet Camii', s: 'Sultanahmet Camii’nin kaç minaresi var?', c: ['6', '2', '4'], ip: 'Avlunun köşelerindeki minareleri de say.', b: 'Altı minaresinde toplam on altı şerefe var. Şerefe, minarenin balkonudur.', k: TDV('Sultan Ahmed Camii', 'sultan-ahmed-camii-ve-kulliyesi') },
  { ad: 'Süleymaniye Camii', s: 'Süleymaniye Camii’nin mimarı kim?', c: ['Mimar Sinan', 'Evliya Çelebi', 'Hezarfen Ahmed Çelebi'], ip: 'Ayasofya’yı da o onardı.', b: 'Cami 1557’de açıldı. Dört minaresinde toplam on şerefe var.', k: TDV('Süleymaniye Camii', 'suleymaniye-camii-ve-kulliyesi') },
  { ad: 'Galata Kulesi', s: 'Galata Kulesi’nin tepesi neye benziyor?', c: ['Sivri bir külâha', 'Yuvarlak bir topa', 'Düz bir masaya'], ip: 'Kulenin en üstüne bak.', b: 'Kuleyi 1348’de, İtalya’nın Cenova kentinden gelen Cenevizliler yaptı. Bugünkü külâhı 1964-1967 onarımından kaldı.', k: TDV('Galata Kulesi', 'galata-kulesi') },
  { ad: 'Kız Kulesi', s: 'Kız Kulesi nerede duruyor?', c: ['Denizin içinde', 'Tepenin üstünde', 'Ormanın ortasında'], ip: 'Kulenin çevresinde ne görüyorsun?', b: 'Kule, denizin ortasındaki küçücük bir adanın üstünde durur. Uzun yıllar deniz feneri oldu.', k: ['Kız Kulesi Müzesi', 'https://kizkulesi.gov.tr/en/tarihce.html'] },
  { ad: 'Topkapı Sarayı', uz: 1.25, s: 'Topkapı Sarayı eskiden kimin eviydi?', c: ['Padişahların', 'Denizcilerin', 'Martıların'], ip: 'Burası bir saray. Sarayda kim oturur?', b: 'Saray yaklaşık 380 yıl padişahların eviydi. 1924’te müze yapıldı.', k: TDV('Topkapı Sarayı Müzesi', 'topkapi-sarayi-muzesi') },
  { ad: 'At Meydanı', s: 'Meydandaki Dikilitaş hangi ülkeden geldi?', c: ['Mısır', 'Çin', 'Fransa'], ip: 'Piramitlerin ülkesini düşün.', b: 'Dikilitaş’ı bir firavun yaptırdı. Taş, 390 yılında bu meydana dikildi.', k: ['İngilizce Vikipedi, Obelisk of Theodosius', 'https://en.wikipedia.org/wiki/Obelisk_of_Theodosius'] },
  { ad: 'Bozdoğan Kemeri', s: 'Bu uzun kemer eskiden ne taşırdı?', c: ['Su', 'Tren', 'Kitap'], ip: 'Susayınca ne içersin?', b: 'Su, kemerin üstünden Beyazıt’taki büyük havuza akardı.', k: TDV('Bozdoğan Kemeri', 'bozdogan-kemeri') },
  { ad: 'Yedikule Hisarı', uz: 1.45, s: 'Yedikule adında kaç kule saklı?', c: ['7', '5', '9'], ip: 'Adını yavaşça söyle: Yedi, kule.', b: 'Fatih Sultan Mehmed 1458’de üç kule ekletti, hisar yedi kuleli oldu.', k: ['İngilizce Vikipedi, Yedikule Fortress', 'https://en.wikipedia.org/wiki/Yedikule_Fortress'] },
  { ad: '15 Temmuz Şehitler Köprüsü', uz: 2.1, s: 'Bu köprü hangi iki kıtayı bağlıyor?', c: ['Avrupa ile Asya', 'Asya ile Afrika', 'Avrupa ile Amerika'], ip: 'Köprünün iki ucu da İstanbul’da.', b: 'Bir ucu Avrupa’da, Ortaköy’de. Öbür ucu Asya’da, Beylerbeyi’nde. 1973’te açıldı.', k: ['İngilizce Vikipedi, Bosphorus Bridge', 'https://en.wikipedia.org/wiki/Bosporus_Bridge'] },
  { ad: 'Haydarpaşa Garı', s: 'Haydarpaşa Garı’ndan yola ne çıkardı?', c: ['Trenler', 'Uçaklar', 'Balonlar'], ip: 'Gar, bir istasyondur.', b: 'Gar 1872’de açıldı. Gördüğün bina 1909’dan beri burada.', k: ['İngilizce Vikipedi, Haydarpaşa railway station', 'https://en.wikipedia.org/wiki/Haydarpa%C5%9Fa_railway_station'] },
  { ad: 'Rumeli Hisarı', uz: 1.7, s: 'Rumeli Hisarı’nın kaç büyük kulesi var?', c: ['3', '1', '8'], ip: 'En kalın, en yüksek kuleleri say.', b: 'Hisar 1452’de, dört beş ayda yapıldı.', k: TDV('Rumeli Hisarı', 'rumelihisari') },
];
const COCUK = { ac: QS.get('cocuk') === '1' || kayit.al('cocuk') === '1', Y: new Set(), s: null, son: null, gec: {}, h: 0, yan: 0, bek: 0, sy: 0 };
{ try { for (const a of JSON.parse(kayit.al('yildiz') || '[]')) if (SORU.some(q => q.ad === a)) COCUK.Y.add(a); } catch (e) {} }
const mekanSoz = m => COCUK.ac ? '' : m.soz; // çocuk modunda mekân yazısı sorunun cevabını söylemesin
const cocukSira = () => SORU.find(q => !COCUK.Y.has(q.ad)), cocukBos = () => O.durum === 'uc' && !O.dur && !O.foto && !O.tarih && !O.seyir && !O.gezi && !O.sefer && !O.olc && !IC && !D.harita;
function cocukSec(v) {
  COCUK.ac = v; kayit.yaz('cocuk', v ? '1' : '0'); COCUK.h = COCUK.yan = 0; COCUK.bek = O.t + 6; if (!v) cocukBirak(); document.documentElement.toggleAttribute('data-cocuk', v); $('gCocuk').setAttribute('aria-pressed', v); COCUK.gy?.(); if (v) { ucPanel(false); O.aski = O.konIst = 0; bilgiKapat(); O.tarihIste = 0; } cocukYaz();
}
// Kolay kumanda: yön ver yeter. Önündeki en yüksek yapının üstünden aşar, çok yüksekse yanından dolanır; köprünün üstüne yetişemiyorsa altından geçer
function cocukKomut(dt, g) {
  if (!COCUK.ac || O.foto) return g; const P = D.p, S = COCUK.s;
  if (D.gemi) { if (S) return { ...g, x: 0, y: 0, kanat: false }; return kiyi(P.x + D.il.x * 90, P.z + D.il.z * 90) > -14 ? { ...g, y: Math.min(g.y, .25), kanat: false } : g; }
  if (S) { const m = S.m, a = O.t * .16, r = Math.max(46, (m.tani || 200) * .3); g = otopilot(D, _sf.set(m.x + Math.cos(a) * r, Math.max(m.y + 10, 40), m.z + Math.sin(a) * r), { hiz: 24 }); }
  const v = Math.max(D.hiz, 22), ux = -Math.sin(D.yaw), uz = -Math.cos(D.yaw); let h = 13, yan = 0, yk = 1e9;
  let tavan = 1e9;
  for (const t of [0, .5, 1, 1.6, 2.3, 3.1, 4]) {
    const x = P.x + ux * v * t, z = P.z + uz * v * t; h = Math.max(h, zemin(x, z) + 13);
    for (const k of KOPRULER) { const q = k.y.bul(x, z, 8); if (!q || q.y - q.zm < 2) continue; if (P.y < q.y - 1 && q.y - q.zm > 24 && q.y + 8 - P.y > 24 * t) tavan = Math.min(tavan, q.y - 12); else h = Math.max(h, q.y + 10); }
  }
  for (const c of CARP) { if (c[4] < P.y - 9) continue; const dx = c[0] - P.x, dz = c[1] - P.z, il = dx * ux + dz * uz; if (il < -c[2] - 3 || il > v * 4 + c[2]) continue; const ya = dx * uz - dz * ux; if (Math.abs(ya) > c[2] + 10) continue; if (c[4] - P.y > 55) { if (il < yk) { yk = il; yan = Math.sign(ya) || 1; } } else h = Math.max(h, c[4] + 9); }
  COCUK.yan = damp(COCUK.yan, yan, 5, dt); COCUK.h = damp(COCUK.h, P.y > tavan ? clamp((tavan - P.y) * 2.4, -34, 0) : clamp((Math.min(h, tavan) - P.y) * 1.3, 0, 34), 6, dt); P.y += COCUK.h * dt; const k = S ? 1 : .62;
  let y = g.y * (S ? 1 : .5); if (P.y < h) y = Math.max(y, .22); if (P.y > 280) y = Math.min(y, -.25); if (P.y > tavan - 6) y = Math.min(y, -.2); return { x: clamp(g.x * k + COCUK.yan * 1.1, -1, 1), y, kanat: D.hiz < 26, dal: false, fren: g.fren || D.hiz > 40 };
}
// ── Soru ──
function cocukSor(q) {
  const m = mekanAl(q.ad), c = KAM.position, say = q.c.every(a => /^\d+$/.test(a)), L = q.c.map((a, i) => [a, !i]); if (say) L.sort((a, b) => a[0] - b[0]); else for (let i = L.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [L[i], L[j]] = [L[j], L[i]]; }
  bilgiKapat(); kartKapat(); O.gor['y' + m.ad] = 1; COCUK.son = null; COCUK.s = { q, m, L, faz: 'sor', yan: new Set(), aci: Math.atan2(c.x - m.x, c.z - m.z), gp: c.clone(), gq: KAM.quaternion.clone(), gf: KAM.fov, eg: 0, zk: 0 }; kilitBirak(); cocukYaz(true); if (!DOK.var) $('cocS').focus({ preventScroll: true });
}
// Soru açıkken klavye: rakamla cevap, Esc ile kapatma
function cocukTus(e) {
  const S = COCUK.s; if (!S || O.dur || O.foto) return false; if (e.code === 'Escape') { cocukBirak(); kilitle(); return true; } if (!/^[1-9]$/.test(e.key)) return false;
  if (S.faz === 'sor') { const n = S.L.findIndex(a => a[0] === e.key), i = S.L.every(a => /^\d+$/.test(a[0])) ? n : +e.key - 1; if (S.L[i]) cocukCevap(i); } return true;
}
function cocukBirak() { const S = COCUK.s; speechSynthesisSus(); if (!S) return; if ($('coc').contains(document.activeElement)) document.activeElement.blur(); COCUK.s = null; COCUK.gec[S.q.ad] = O.t + 40; COCUK.bek = O.t + 5; const k = O.kam; k.gp = KAM.position.clone(); k.gq = KAM.quaternion.clone(); k.gec = 0; k.yaw = D.yaw; k.pitch = D.pitch; k.bx = k.by = 0; cocukYaz(); }
function cocukCevap(i) {
  const S = COCUK.s; if (S?.faz !== 'sor' || S.yan.has(i)) return; speechSynthesisSus(); if (!S.L[i][1]) { S.yan.add(i); SES?.tik(); cocukYaz(); return; } S.faz = 'oldu'; COCUK.Y.add(S.q.ad); COCUK.kay = kayit.yaz('yildiz', JSON.stringify([...COCUK.Y])); if (SES?.acik) [0, 2, 4, 7].forEach((d, j) => SES.tel(d + 7, SES.C.currentTime + .02 + j * .11, .9)); if (COCUK.Y.size === SORU.length) olay('yildiz'); cocukYaz(true);
}
function cocukGit() { const q = cocukSira(); if (!q) return; const m = mekanAl(q.ad); cocukBirak(); COCUK.bek = O.t + 2.4; COCUK.son = q; delete COCUK.gec[q.ad]; if (O.mod === 'marti') git(m); else basla('marti', m); }
// Sorarken kamera kuştan ayrılıp yapının çevresinde döner, böylece minareler ve kuleler sayılabilir
function cocukKamera(c, dt) {
  const S = COCUK.s, m = S.m, dik = c.aspect < 1, r = clamp(m.h * 2.2 + 66, 110, 520) * (S.q.uz || 1) * (dik ? 1.25 : 1) * clamp(O.kam.zum ?? 1, .5, 2), y0 = Math.max(0, m.y - m.h); S.aci += dt * .13 * (AZ < 1 ? 0 : 1); const x = m.x + Math.sin(S.aci) * r, z = m.z + Math.cos(S.aci) * r, y = y0 + r * .42; S.zk = damp(S.zk, Math.max(0, Math.max(engel(x, z), engel(lerp(x, m.x, .25), lerp(z, m.z, .25))) + 10 - y), 2, dt);
  c.up.set(0, 1, 0); kadraj(c, [x, y + S.zk, z], [m.x, y0 + m.h * .5, m.z], dik ? 0 : .24, dik ? .36 : .02, 44); c.near = .5; if (S.eg < 1) { S.eg = Math.min(1, S.eg + dt / 2.4); const k = S.eg * S.eg * (3 - 2 * S.eg), p = c.position.clone(), q = c.quaternion.clone(), f = c.fov; c.position.lerpVectors(S.gp, p, k); c.quaternion.slerpQuaternions(S.gq, q, k); c.fov = lerp(S.gf, f, k); } O.kam.fov = c.fov; c.updateProjectionMatrix(); c.updateMatrixWorld();
}
function cocukAdim(dt) {
  const v = COCUK.ac && cocukBos(); if (v && COCUK.gm !== D.gemi) { COCUK.gm = D.gemi; cocukYaz(); } if (v !== COCUK.gor) { COCUK.gor = v; $('coc').hidden = !v; if (!v && COCUK.s && !O.dur && !O.foto) cocukBirak(); } if (!v || COCUK.s || (COCUK.sy -= dt) > 0 || O.t < COCUK.bek) return; COCUK.sy = .4;
  let b = null, d0 = 1e9; for (const q of SORU) { if (COCUK.Y.has(q.ad) || COCUK.gec[q.ad] > O.t) continue; const m = mekanAl(q.ad), d = Math.hypot(m.x - D.p.x, m.z - D.p.z); if (d < (q === COCUK.son ? 520 : Math.max(m.tani, 200) * 1.1) && d < d0) { d0 = d; b = q; } } if (b) cocukSor(b);
}
// ── Sesli okuma: cihazın kendi Türkçe sesi varsa. Uzaktaki ses hizmetleri kullanılmaz ──
const okuSes = () => { try { return speechSynthesis.getVoices().find(v => /^tr/i.test(v.lang) && v.localService); } catch (e) { return null; } };
function speechSynthesisSus() { try { speechSynthesis.cancel(); } catch (e) {} }
function cocukOku() { const v = okuSes(), S = COCUK.s; if (!v || !S) return; speechSynthesisSus(); const u = new SpeechSynthesisUtterance(S.faz === 'sor' ? S.q.s + ' ' + S.L.map(a => a[0]).join(', ') + '?' : 'Doğru! ' + S.q.b); u.voice = v; u.lang = v.lang; u.rate = .92; speechSynthesis.speak(u); }
// ── Panel ──
const YILDIZ = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.600l2.800 6 6.500.8-4.800 4.500 1.300 6.500-5.800-3.200-5.800 3.200 1.300-6.500L2.700 9.400l6.500-.8z"/></svg>';
function cocukYaz(odak) {
  const S = COCUK.s, q = S?.q, e = $('coc'), n = COCUK.Y.size, sira = cocukSira(), Yk = $('cocY'), B = $('cocD'), de = document.activeElement, od = B.contains(de) ? [...B.children].indexOf(de) : -1; if (Yk.childElementCount !== SORU.length) Yk.innerHTML = YILDIZ.repeat(SORU.length); [...Yk.children].forEach((y, i) => { y.classList.toggle('var', i < n); y.classList.toggle('yeni', S?.faz === 'oldu' && i === n - 1); }); Yk.setAttribute('aria-label', `${SORU.length} yıldızdan ${n} tanesi sende`);
  e.className = 'kutu' + (S ? ' ' + S.faz : n === SORU.length ? ' bitti' : ''); document.documentElement.toggleAttribute('data-soru', !!S); $('cocX').hidden = !S; $('cocO').hidden = !S || !okuSes(); B.replaceChildren(); const dg = (t, f, c) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; if (c) b.className = c; b.onclick = f; B.append(b); return b; }, K = $('cocK'); K.replaceChildren();
  if (!S) { $('cocS').textContent = sira ? `Sıradaki: ${sira.ad}` : 'Bütün yıldızlar sende!'; $('cocA').textContent = sira ? n ? '' : D?.gemi ? 'Yön ver, gemi gitsin. Uçalım dersen kuş seni götürür.' : 'Yön ver, kuş uçsun. Hiçbir yere çarpmaz.' : 'Şimdi istediğin yere uçabilirsin.'; if (sira) dg('Uçalım', cocukGit, 'ana'); else dg('Yıldızları baştan topla', () => { COCUK.Y.clear(); COCUK.gec = {}; COCUK.bek = O.t + 6; kayit.yaz('yildiz', '[]'); cocukYaz(); }); }
  else if (S.faz === 'sor') { $('cocS').textContent = q.s; $('cocA').textContent = S.yan.size ? 'Bir daha bak. ' + q.ip : ''; S.L.forEach((a, i) => { const b = dg(a[0], () => cocukCevap(i), S.yan.has(i) ? 'yan' : ''); b.disabled = S.yan.has(i); }); }
  else { $('cocS').textContent = 'Doğru! Bir yıldız kazandın.'; $('cocA').textContent = q.b; const a = document.createElement('a'); a.textContent = q.k[0]; a.href = q.k[1]; a.target = '_blank'; a.rel = 'noopener'; K.append('Kaynak: ', a); if (sira) dg('Sıradaki yere uçalım', cocukGit, 'ana'); dg(sira ? 'Burada uç' : 'Uçmaya devam et', () => { cocukBirak(); kilitle(); }, sira ? '' : 'ana'); }
  if (!S) { const b = document.createElement('button'); b.type = 'button'; b.id = 'cocC'; b.textContent = 'Çocuk modundan çık'; b.onclick = () => { cocukSec(false); altyazi('Çocuk modu kapandı', '', 2.4); kilitle(); }; K.append(b); }
  if (od >= 0 || odak && de && $('coc').contains(de)) (B.querySelector('button:not(:disabled)') || $('cocX')).focus({ preventScroll: true });
}
function cocukKur() {
  $('gCocuk').onclick = () => { cocukSec(!COCUK.ac); if (COCUK.ac && !$('bul').hidden) kesfetPanel(false); }; $('cocX').onclick = () => { cocukBirak(); kilitle(); }; $('cocO').onclick = cocukOku; $('coc').addEventListener('pointermove', e => { if (e.movementX || e.movementY) $('coc').classList.add('fare'); }); /* yeni soruda fare kıpırdamadan şık yanmasın */ try { speechSynthesis.addEventListener('voiceschanged', () => { $('cocO').hidden = !COCUK.s || !okuSes(); }); } catch (e) {} document.documentElement.toggleAttribute('data-cocuk', COCUK.ac); $('gCocuk').setAttribute('aria-pressed', COCUK.ac); cocukYaz();
}
