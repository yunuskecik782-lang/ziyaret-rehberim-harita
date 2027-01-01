// ─────────────────────────────────────────────────────────────
//  DONMA KAYDI
//  50 milisaniyeyi aşan her kare, o karede yapılan işlerle birlikte not edilir. Kayıt bu sayfanın belleğinde durur: hiçbir yere gönderilmez, sayfa kapanınca silinir.
//  Mola > Ayarlar > Ekran > Donma kaydı; ziyaretçi isterse metni kopyalar
// ─────────────────────────────────────────────────────────────
const DNM = { L: [], n: 0, t0: 0, sure: 0, kare: 0, en: 0, is: [], ms: 0, o: {}, atla: 20, ES: 50 };
// Az önce çizilen karede yapılan işler; süresi bir sonraki karede belli olur
function donmaIs() {
  const I = R.info, o = DNM.o, n = { p: I.programs.length, d: I.memory.textures, g: I.memory.geometries, b: SON.w + 'x' + SON.h, a: AYAR.kis + '/' + AYAR.yuk, i: ISIT.n }, L = [];
  if (o.b && o.b !== n.b) L.push('çizilen piksel sayısı değişti'); if (o.a && o.a !== n.a) L.push('uzak ayrıntı ya da gölge basamağı değişti'); if (n.p > o.p) L.push('yeni gölgelendirici'); if (n.i > o.i) L.push('ekran kartı hazırlığı'); if (n.d > o.d) L.push('yeni doku'); if (n.g > o.g + 3) L.push((n.g - o.g) + ' yeni parça');
  if (DILIM.kare === kare - 1) L.push('arka plandaki şehir işi'); if (YAKIN.isi) L.push('yakın sokak ve binalar'); if (ANIT.is) L.push('anıt ayrıntısı'); if (ISIK.uzK === kare - 1) L.push('uzak gölge'); if (KNM.kare >= kare - 1) L.push('konma ölçümü'); if (ISN.faz) L.push('haritadan geçiş'); if (document.body.classList.contains('hrt')) L.push('harita açık'); if (O.olc) L.push('akıcılık testi');
  DNM.o = n; return L;
}
function donmaBak(ham, ms) { // ham: önceki kareyle bu karenin arası; ms: bu karenin işlemcideki süresi
  const d = DNM, is = donmaIs(); if (d.atla > 0) d.atla--; else { d.sure += ham; d.kare++; if (ham > d.ES) { d.n++; d.en = Math.max(d.en, ham); d.L.push({ sn: d.sure / 1000, ham, ms: d.ms, is: d.is, yer: O.mod }); if (d.L.length > 60) d.L.splice(d.L.reduce((a, q, i, L) => q.ham < L[a].ham ? i : a, 0), 1); } }
  d.is = is; d.ms = ms;
}
const donmaSatir = q => `${Math.floor(q.sn / 60)}:${String(Math.floor(q.sn % 60)).padStart(2, '0')} · ${Math.round(q.ham)} ms (işlemci ${Math.round(q.ms)} ms) · ${q.is.length ? q.is.join(', ') : 'belirli bir iş yoktu'}`;
const donmaCihaz = () => [YAZILIM ? 'Ekran kartı yok, işlemciyle çiziliyor' : EKRAN_KARTI.replace(/^ANGLE \(|[\s,(]+$/g, '') || 'Ekran kartı bilinmiyor', `${Q.ad} ayrıntı`, `${GOR[GORUNTU][0]} görüntü: ${SON.W} × ${SON.H}, çizilen ${SON.w} × ${SON.h}`, `ekran saniyede ${EKRAN0} kare`, `açılış hazırlığı ${((ISIT.sn || 0) / 1000).toFixed(1).replace('.', ',')} sn, ${ISIT.on || 0} birleşim; sonradan ${ISIT.n - (ISIT.on || 0)}, bekleyen ${ISIT.L.length}`];
function donmaMetin() { const d = DNM; return ['Seyr-i İstanbul donma kaydı', 'Sürüm ' + SURUM, ...donmaCihaz(), navigator.userAgent, `${Math.round(d.sure / 1000)} saniyede ${d.kare} kare, ${d.n} donma (50 ms üstü), en uzunu ${Math.round(d.en)} ms`, '', 'dakika:saniye · süre · o sırada yapılan iş', ...d.L.map(donmaSatir)].join('\n'); }
function donmaAc() {
  const d = DNM, P = $('dnmP'), e = $('dnmL'), u = $('dnmU'); e.innerHTML = u.innerHTML = ''; const sn = Math.round(d.sure / 1000);
  for (const [a, b] of [['Kayıt', sn < 60 ? `${sn} saniye` : `${Math.floor(sn / 60)} dakika ${sn % 60} saniye`], ['Donma', d.n ? `${d.n} kez (50 ms üstü)` : 'yok'], ...(d.n ? [['En uzunu', `${Math.round(d.en)} ms`]] : []), ['Cihaz', donmaCihaz().slice(0, 3).join(', ')]]) { const x = document.createElement('dt'), y = document.createElement('dd'); x.textContent = a; y.textContent = b; e.append(x, y); }
  for (const q of [...d.L].sort((a, b) => b.ham - a.ham).slice(0, 12)) { const l = document.createElement('li'); l.textContent = donmaSatir(q); u.append(l); } u.hidden = !d.L.length;
  const k = $('dnmK'); k.textContent = 'Kaydı kopyala'; k.onclick = async () => { k.textContent = await panoya(donmaMetin()) ? 'Kopyalandı' : 'Kopyalanamadı'; }; $('dnmG').onclick = donmaKapat; document.body.classList.add('dnm'); setTimeout(() => k.focus(), 0);
}
function donmaKapat() { document.body.classList.remove('dnm'); $('dnmB').focus(); }
