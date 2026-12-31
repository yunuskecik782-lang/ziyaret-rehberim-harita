// ─────────────────────────────────────────────────────────────
//  AÇILIŞ: karanlıkta İstanbul silüeti martının ardından belirir; martı sayfanın sonuna kadar uçup çıkar, karanlık onun ardından soldan sağa açılır
//  Yükleme ana iş parçacığını tuttuğu için bütün hareketler yalnız transform ve opacity ile, ekran kartında yürür
// ─────────────────────────────────────────────────────────────
function acilisYaz(t, y) { yazi('yukT', t); $('yukle').style.setProperty('--y', y); }
async function acilisUc() {
  const m = $('ufM'), k = $('yukle'); if (AZ < 1 || !m.animate) return;
  const a = m.querySelector('svg').getBoundingClientRect(), t = getComputedStyle(m).transform, T = t === 'none' ? '' : t, dx = innerWidth - a.left + 90, dy = -Math.min(innerHeight * .34, 330);
  k.classList.add('son'); m.animate([{ transform: `translate(0,0) ${T}`, easing: 'cubic-bezier(.5,0,.8,.6)' }, { transform: `translate(${dx * .3}px,${dy * .02 + 14}px) ${T} scale(1.25)`, offset: .4, easing: 'cubic-bezier(.3,.3,.6,1)' }, { transform: `translate(${dx}px,${dy}px) ${T} scale(2.1)` }], { duration: 1900, fill: 'forwards' });
  await new Promise(r => setTimeout(r, 480));
}
// Karanlık açılırken başlık ortadan başlangıç ekranındaki yerine iner
function acilisBit() {
  const h = $('ad'), a = h.getBoundingClientRect(); $('adN').classList.add('kon'); document.body.className = 'giris' + (DOK.var ? ' dok' : '');
  if (AZ === 1 && !QS.get('w') && h.animate) { const b = h.getBoundingClientRect(); h.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px)` }, { transform: 'none' }], { duration: 1500, easing: 'cubic-bezier(.62,0,.16,1)' }); }
}
// Seyr-i sayfasına gömülüyken sayfanın kapağını kaldırır, bağlantıları üst pencerede açar
function salonAc() { if (!SALON) return; for (const a of document.links) if (a.target !== '_blank') a.target = '_top'; document.documentElement.classList.add('gomulu'); SALON.hazir(); }
// AÇILIŞ FİLMİ: martı uçup çıkınca, karanlık açılmadan önce ana sayfadaki filmin ikinci yarısı (onizleme/seyir-film*.mp4, iki: başı ve sonu) bir oturumda bir kez gösterilir; ana sayfadan gelen dosyayı yeniden indirmez.
// Bağlantıyla doğrudan bir yere gelen, hareketi azaltan, veri tasarrufu açık ya da ağı yavaş olan ziyaretçiye gösterilmez; görüntü zamanında gelmezse beklenmez. Filmin sesi yoktur, "Sesi aç" gezinin müziğini aynı yerinden çalar.
const FILM = { v: null };
function filmHazirla() {
  const F = window.SEYIR_VERI?.film, c = navigator.connection || {}; if (!F || AZ < 1 || c.saveData || /2g|3g/.test(c.effectiveType || '') || ['w', 'bak', 'gezi', 'tanit', 'yer', 'tarih', 'tur', 'cocuk', 'sinif', 'ders', 'mod', 'stil'].some(k => QS.has(k))) return;
  try { if (sessionStorage.getItem('zr.film')) return; } catch (e) {}
  const v = FILM.v = document.createElement('video'), dik = innerWidth < 600 || innerHeight > innerWidth * 1.1, hevc = !dik && innerWidth > 781 && v.canPlayType('video/mp4; codecs="hvc1.2.4.L150.B0"') === 'probably';
  v.muted = v.defaultMuted = v.playsInline = true; v.preload = 'auto'; v.disablePictureInPicture = true; v.tabIndex = -1; v.setAttribute('aria-hidden', 'true'); v.addEventListener('loadedmetadata', () => { if (v.currentTime < F.iki[0] - .1) v.currentTime = F.iki[0]; });
  const kur = ek => { v.src = `${F.yol}${ek}.mp4?v=${F.surum}`; v.currentTime = F.iki[0]; }, soy = dik ? '-k' : hevc ? '-2k' : ''; v.addEventListener('error', () => { const u = v.src.replace(/-2k|-av/, '').replace(/^https:\/\/[^/]+(?=\/onizleme)/, ''); if (!v.src.endsWith(u)) { v.src = u; v.currentTime = F.iki[0]; } });
  if (hevc || !navigator.mediaCapabilities) kur(soy); else navigator.mediaCapabilities.decodingInfo({ type: 'file', video: { contentType: 'video/mp4; codecs="av01.0.08M.10"', width: dik ? 960 : 1920, height: dik ? 1200 : 1080, bitrate: 2e6, framerate: 30 } }).then(q => q.supported && q.smooth && (q.powerEfficient || navigator.hardwareConcurrency > 5), () => false).then(a => kur(soy + (a ? '-av' : '')));
}
async function acilisFilm() {
  const v = FILM.v, F = window.SEYIR_VERI?.film; FILM.v = null; if (!v) return; const bekle = ms => new Promise(r => setTimeout(r, ms)), birak = () => { v.pause(); v.removeAttribute('src'); v.load(); };
  for (let i = 0; i < 25 && (v.readyState < 4 || v.seeking); i++) await bekle(100); if (v.readyState < 3 || v.seeking) return birak();
  const e = document.createElement('section'); e.id = 'film'; e.tabIndex = -1; e.setAttribute('role', 'dialog'); e.setAttribute('aria-label', 'Seyr-i İstanbul tanıtım filmi'); e.innerHTML = '<div><button type="button" class="ses">Sesi aç</button><button type="button" class="gec">Geç</button></div>'; e.prepend(v);
  const ses = e.querySelector('.ses'), gec = e.querySelector('.gec'); document.body.append(e); salonAc();
  try { await v.play(); } catch (h) { e.remove(); return birak(); }
  try { sessionStorage.setItem('zr.film', '1'); } catch (h) {}
  e.classList.add('ac'); e.focus({ preventScroll: true }); let m = null;
  await new Promise(bit => {
    let son = -1, dur = 0, n = 0; const tus = h => { h.stopImmediatePropagation(); if (h.type === 'keydown' && (h.code === 'Escape' || (h.code === 'Space' || h.code === 'Enter') && document.activeElement !== ses)) { h.preventDefault(); kapat(); } };
    const gor = () => { if (document.hidden) { v.pause(); m?.pause(); } else { v.play().catch(() => {}); if (ses.dataset.ac) m.play().catch(() => {}); } }, bak = setInterval(() => { if (document.hidden) return; dur = v.currentTime === son ? dur + 1 : 0; son = v.currentTime; if (SALON && n++ % 4 === 0) try { SALON.kare(v, 12, 0); } catch (h) {} if (son >= F.iki[1] - .3 || dur > 35) kapat(); }, 100);
    const kapat = () => { clearInterval(bak); document.removeEventListener('visibilitychange', gor); for (const t of ['keydown', 'keyup']) removeEventListener(t, tus, true); bit(); }; for (const t of ['keydown', 'keyup']) addEventListener(t, tus, true); document.addEventListener('visibilitychange', gor);
    ses.onclick = () => { if (ses.dataset.ac) { delete ses.dataset.ac; m.pause(); ses.textContent = 'Sesi aç'; return; } m ??= new Audio(window.SEYIR_VERI.muzik); m.volume = .8; m.currentTime = Math.max(0, v.currentTime - F.muzik); m.play().catch(() => {}); ses.dataset.ac = '1'; ses.textContent = 'Sesi kapat'; }; gec.onclick = kapat; v.onended = kapat;
  });
  e.classList.remove('ac'); if (m) for (let i = 9; i--;) { m.volume = Math.min(m.volume, i * .09); await bekle(50); } else await bekle(450); m?.pause(); e.remove(); birak();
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
  if (O.hafif || DERS.ac || O.durum !== 'uc' || O.olc || O.dur || O.seyir || O.tarih || O.oda || O.foto || O.gezi || O.sefer || COCUK.ac || document.body.classList.contains('hrt') || o < (kaliteNo ? 28 : 45) || kayit.al('yine') && !kaliteNo) return; O.hafif = true; const e = $('hfK'), oto = !KALITE_ELLE && kaliteNo > 0, kapat = () => { e.hidden = true; clearTimeout(z); }, z = setTimeout(kapat, 20000);
  if (oto) kayit.yaz('hafif', `${kaliteNo - 1}|${Date.now()}`); $('hfY').textContent = kaliteNo ? 'Cihazınız bu ayrıntıda zorlanıyor. Hafif sürüm aynı şehri daha akıcı gezdirir.' : 'Cihazınız üç boyutlu gezide zorlanıyor. İsterseniz gezinin videosunu izleyin.';
  const a = $('hfA'); a.textContent = kaliteNo ? 'Hafif sürümü aç' : 'Videoyu izle'; a.onclick = () => { kapat(); if (kaliteNo) { if (!oto) kayit.yaz('kalite', kaliteNo - 1); yenile(); } else { birak(); kilitBirak(); yedekAc('Boğaz’dan ve şehirden altı kısa video. Haritada bütün ziyaret yerlerini görebilirsiniz.', () => { SES?.sus(false); AYAR.bek = 10; }); } };
  $('hfB').onclick = () => { kapat(); if (kaliteNo) kayit.yaz('hafif', ''); else kayit.yaz('yine', '1'); }; kilitBirak(); e.hidden = false;
}
