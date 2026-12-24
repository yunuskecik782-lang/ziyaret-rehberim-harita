// ─────────────────────────────────────────────────────────────
//  AÇILIŞ: karanlıkta İstanbul silüeti martının ardından belirir; martı başlığın noktasına konar, karanlık ufuktan ikiye açılır
//  Yükleme ana iş parçacığını tuttuğu için bütün hareketler yalnız transform ve opacity ile, ekran kartında yürür
// ─────────────────────────────────────────────────────────────
function acilisYaz(t, y) { yazi('yukT', t); $('yukle').style.setProperty('--y', y); }
async function acilisKon() {
  const n = $('adN'), m = $('ufM'); if (AZ < 1 || !m.animate) { n.classList.add('kon'); return; }
  const a = m.querySelector('svg').getBoundingClientRect(), b = $('adI').getBoundingClientRect(), dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height * .16 - a.top - a.height / 2, t = getComputedStyle(m).transform, T = t === 'none' ? '' : t;
  $('yukle').classList.add('son'); const u = m.animate([{ transform: `translate(0,0) ${T}`, easing: 'cubic-bezier(.45,0,.55,1)' }, { transform: `translate(${dx * .55}px,${dy * .5 + 46}px) ${T}`, offset: .5, easing: 'cubic-bezier(.3,.2,.2,1)' }, { transform: `translate(${dx}px,${dy}px) ${T}` }], { duration: 1150, fill: 'forwards' });
  await Promise.race([u.finished, new Promise(r => setTimeout(r, 1500))]).catch(() => {}); m.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'forwards' }); n.classList.add('kon'); await new Promise(r => setTimeout(r, 420));
}
// Karanlık açılırken başlık ortadan başlangıç ekranındaki yerine iner
function acilisBit() {
  const h = $('ad'), a = h.getBoundingClientRect(); $('adN').classList.add('kon'); document.body.className = 'giris' + (DOK.var ? ' dok' : '');
  if (AZ === 1 && !QS.get('w') && h.animate) { const b = h.getBoundingClientRect(); h.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px)` }, { transform: 'none' }], { duration: 1500, easing: 'cubic-bezier(.62,0,.16,1)' }); }
}
// Üç boyutlu çizim açılamıyorsa ya da cihaz yetişemiyorsa: aynı gezinin çekilmiş görüntüsü ve düz harita
const TUR_VIDEO = [['marti', 'Martıyla Boğaz'], ['gemi', 'Gemiyle Boğaz'], ['ortakoy', 'Ortaköy'], ['gun', 'Gün batarken'], ['gece', 'Işıklı gece'], ['harita', 'Yukarıdan İstanbul']];
function yedekAc(neden, don, donAd = 'Üç boyutlu geziye dön') {
  const K = 'https://ziyaretrehberim.com', e = document.createElement('section'); e.id = 'yedek';
  e.setAttribute('role', 'dialog'); e.setAttribute('aria-label', 'Seyr-i İstanbul videoları'); e.innerHTML = '<video muted playsinline autoplay></video><a class="yM" target="_top">Ziyaret Rehberim</a><div><h2>Seyr-i İstanbul</h2><b></b><p></p><div><button type="button" class="ana">Sonraki video</button><a target="_top">Ziyaret haritasını aç</a></div><small>© 2026 Ziyaret Rehberim. Şehir verisi © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap katkıda bulunanlar</a>, <a href="https://overturemaps.org" target="_blank" rel="noopener">Overture Maps Foundation</a></small></div>';
  const v = e.querySelector('video'), ek = innerWidth < 900 ? '-k' : ''; let i = -1;
  const sonraki = () => { i = (i + 1) % TUR_VIDEO.length; v.src = `${K}/onizleme/seyir-${TUR_VIDEO[i][0]}${ek}.mp4`; e.querySelector('b').textContent = TUR_VIDEO[i][1]; v.play()?.catch?.(() => {}); };
  e.querySelector('p').textContent = neden; e.querySelector('.yM').href = K + '/'; e.querySelector('div>div a').href = K + '/rota-olustur/'; e.querySelector('button').onclick = sonraki; v.onended = sonraki;
  if (don) { const b = document.createElement('button'); b.type = 'button'; b.textContent = donAd; b.onclick = () => { v.pause(); e.remove(); document.body.classList.remove('yedek'); O.yedek = false; don(); }; e.querySelector('div>div').append(b); }
  O.yedek = true; SES?.sus(true); document.body.append(e); document.body.classList.add('yedek'); e.querySelector('button').focus({ preventScroll: true }); sonraki(); if (SALON) { document.documentElement.classList.add('gomulu'); SALON.hazir(); }
}
// Bütün ayarlar en hafifte ve cihaz yine yetişemiyor (o: kare süresi, ms). Üst sürümlerde hafif sürüme, en hafifte görüntülü tura geçmeyi önerir; bir gezide bir kez sorar.
function hafifKart(o) {
  if (O.hafif || O.durum !== 'uc' || O.olc || O.dur || O.seyir || O.tarih || O.oda || O.foto || O.gezi || O.sefer || COCUK.ac || document.body.classList.contains('hrt') || o < (kaliteNo ? 28 : 45) || kayit.al('yine') && !kaliteNo) return; O.hafif = true; const e = $('hfK'), oto = !KALITE_ELLE && kaliteNo > 0, kapat = () => { e.hidden = true; clearTimeout(z); }, z = setTimeout(kapat, 20000);
  if (oto) kayit.yaz('hafif', `${kaliteNo - 1}|${Date.now()}`); $('hfY').textContent = kaliteNo ? 'Cihazınız bu ayrıntıda zorlanıyor. Hafif sürüm aynı şehri daha akıcı gezdirir.' : 'Cihazınız üç boyutlu gezide zorlanıyor. İsterseniz gezinin videosunu izleyin.';
  const a = $('hfA'); a.textContent = kaliteNo ? 'Hafif sürümü aç' : 'Videoyu izle'; a.onclick = () => { kapat(); if (kaliteNo) { if (!oto) kayit.yaz('kalite', kaliteNo - 1); yenile(); } else { birak(); kilitBirak(); yedekAc('Boğaz’dan ve şehirden altı kısa video. Haritada bütün ziyaret yerlerini görebilirsiniz.', () => { SES?.sus(false); AYAR.bek = 10; }); } };
  $('hfB').onclick = () => { kapat(); if (kaliteNo) kayit.yaz('hafif', ''); else kayit.yaz('yine', '1'); }; kilitBirak(); e.hidden = false;
}
