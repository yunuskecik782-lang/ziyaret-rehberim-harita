// ─────────────────────────────────────────────────────────────
//  REHBERİN GÜZERGÂHLARI: sitedeki rotalar ve durakları gezinin içinde. Haritada çizgisi görünür, havadan gezilir, yanından geçince kartı açılır
//  Veri /bogaz/yerler.json içindedir (site/build.js, kaynak/data.js'ten üretir). Ziyaretçinin kendi rotaları yalnızca bu cihazdan okunur
// ─────────────────────────────────────────────────────────────
const REHBER = { R: [], d: new Map(), ad: [], renk: { r1: '#4f86ee', r2: '#c99a1c', r3: '#dc5f80', r4: '#2fae8c', r5: '#a184f2', r6: '#d4703f', r7: '#3f9ec4', r8: '#5aa65a', r9: '#e07a4f' } };
const HRT = { sek: 'mekan', r: null, v: null, an: null, uz: null, su: [], ayr: [], alt: 14, sol: 14, dok: false, k0: .05 }; // harita penceresinde açık olan bölüm ve seçili güzergâh
function rehberKur() {
  if (!YERBIL?.rota || REHBER.R.length) return; const mk = new Map(Object.entries(YERBIL.yer || {}).map(([ad, y]) => [y.dk, mekanAl(ad)])), sur = new Map(GEZILER.surici.D.map(d => [d.dk, d]));
  for (const q of YERBIL.rota) {
    const R = { ...q, renk: REHBER.renk[q.id] || '#5b8bea', D: [] };
    q.d.forEach(([ad, unvan, tur, yer, m, saat, yak, la, lo, kal], i) => {
      const dk = kal || `${q.id}-${i + 1}`, s = sur.get(dk), [x, z] = s?.yer || LL(la, lo), M = mk.get(dk), d = { dk, no: i + 1, ad, tam: unvan ? `${ad} (${unvan})` : ad, soz: [tur, yer].filter(Boolean).join(' · '), m, saat, yak, la, lo, x, z, R, M, s }; R.D.push(d); REHBER.d.set(dk, d);
      if (!M) { const y = Math.max(0, yuk(x, z)), t = Math.max(engel(x, z), y); d.yr = { ad, soz: d.soz, x, z, y: t + 9, h: Math.max(10, t + 9 - y), on: 5.5, tani: 74, rhb: d, gor: 0 }; REHBER.ad.push(d.yr); }
    }); REHBER.R.push(R);
  }
  $('bulR').textContent = `Rehberin güzergâhları, ${REHBER.R.length} rota`; // sayı sitedeki rotalardan gelir
}
const rotaAdi = s => s.replace(' — ', ' '), yakNot = d => d.yak && !/yaklaşık/i.test(d.m) ? ' Yeri yaklaşıktır.' : '', saatNot = d => d.saat ? ` Ziyaret: ${d.saat}.` + (/doğrulayın/i.test(d.saat + d.m) ? '' : ' Gitmeden doğrulayın.') : '';
// Ziyaretçinin bu cihazdaki rotaları: sayfada hazırladığı taslak ve kaydettikleri (kaynak/hesap.js aynı anahtarları kullanır). Hiçbir yere gönderilmez
function rotalarim() {
  const oku = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }, L = [], t = taslakOku(); let id = null; try { id = localStorage.getItem('zr.oturum.v1'); } catch (e) {} const h = oku('zr.hesaplar.v1'), S = oku(id && h?.[id] ? 'zr.rotalar.u.' + id : 'zr.rotalar.v1');
  if (t?.k.length) L.push([t.n || 'Hazırladığınız rota', t.k, 'taslak']); for (const [i, r] of (Array.isArray(S) ? S : []).entries()) if (r && typeof r.name === 'string' && Array.isArray(r.keys)) L.push([r.name || 'Adsız rota', r.keys, 'k' + i]);
  return L.map(([ad, k, id]) => ({ id: 'b_' + id, ad, benim: 1, renk: '#52e6d2', D: [...new Set(k)].map(q => REHBER.d.get(q)).filter(Boolean) })).filter(r => r.D.length);
}
// Güzergâhın havadan gezisi: rehberli gezinin düzenini kullanır (22f-rehber.js)
function rotaGezi(R) {
  if (R.D.length < 2) return rehberGit(R.D[0]); if (R.id === 'r6') return geziAc('surici');
  rotaGeziKur(R); geziAc(R.id);
}
// Güzergâhın gezi kaydı; tanıtım uçuşu da kullanır (22zf-tanitim.js)
function rotaGeziKur(R) {
  GK.site = ['Ziyaret Rehberim, güzergâh sayfası', R.url || 'https://ziyaretrehberim.com/guzergahlar/']; if (GEZILER[R.id] && !R.benim) return;
  GEZILER[R.id] = { ad: rotaAdi(R.ad), bas: R.soz || `${R.D.length} durak`, sayfa: R.url, kisa: 1, D: R.D.map(d => d.s ? { ...d.s } : { ad: d.tam, dk: d.dk, ll: [d.la, d.lo], y: d.soz, h: d.M ? clamp(d.M.h * .5, 10, 30) : 10, uz: d.M ? clamp(d.M.h * 1.9 + 62, 110, 230) : 104, m: d.m + saatNot(d) + yakNot(d), k: ['r_' + d.R.id] }) };
  for (const q of REHBER.R) GK['r_' + q.id] = [`Ziyaret Rehberim, ${rotaAdi(q.ad)}`, q.url];
}
// Bir durağa gidiş. Mekânlar arasında da olan durak oradaki gibi açılır; kıyıdan uzaksa gemiden kuşa geçilir
function rehberGit(d) { const m = d.M || d.yr; if (document.body.classList.contains('hrt')) return bulutGit(m); if (D.gemi && gemiGitmez(m)) { haritaKapat(); basla('marti', m); } else git(m); }

// ── Harita penceresinin güzergâh bölümü ──
function hrtSek(s, id) {
  $('hrt').setAttribute('aria-label', { mekan: 'Harita', rota: 'Güzergâh seç', benim: 'Rotalarım' }[s]); HRT.sek = s; $('hrt').classList.toggle('tam', s === 'mekan'); /* harita bütün ekranı kaplar; liste yalnız güzergâhlarda durur */ HRT.r = id ? (s === 'benim' ? rotalarim() : REHBER.R).find(r => r.id === id) || null : null; for (const b of $$('#hrtB2 button')) b.setAttribute('aria-pressed', b.dataset.sek === s); HRT.v = HRT.uz = HRT.an = null; HRT.tus = false; $('hrtR').hidden = s === 'mekan';
  if (s !== 'mekan') hrtRotaYaz(); if (document.body.classList.contains('hrt')) { haritaCiz(); if (HRT.ilk) { HRT.ilk = 0; $(s === 'mekan' ? 'hrtT' : 'hrtX').focus({ preventScroll: true }); } }
}
function hrtRotaYaz() {
  const K = $('hrtR'), yap = (t, m, c) => { const e = document.createElement(t); if (m) e.textContent = m; if (c) e.className = c; if (t === 'button') e.type = 'button'; return e; }, R = HRT.r, benim = HRT.sek === 'benim'; K.replaceChildren(); K.scrollTop = 0;
  if (!R) {
    const L = benim ? rotalarim() : REHBER.R; if (!REHBER.R.length) return rotaBekle(K, yap); if (!L.length) { K.append(yap('p', 'Henüz kayıtlı rotanız yok. Bir mekânın kartında Rotaya ekle’ye basın ya da rota sayfasında kendi güzergâhınızı hazırlayın.', 'rbos')); { const a = yap('a', 'Rota oluştur', 'rlk'); a.href = 'https://ziyaretrehberim.com/rota-olustur/'; a.target = '_top'; K.append(a); } return; }
    for (const r of L) { const b = yap('button', '', 'rk'); b.style.setProperty('--rk', r.renk); b.append(yap('i', r.no ? String(+r.no) : [...r.ad.trim()][0]?.toLocaleUpperCase('tr') || ''), yap('b', rotaAdi(r.ad)), yap('small', [`${r.D.length} durak`, r.km && `${r.km} yürüyüş`, r.tasit && `${r.tasit} taşıt geçişi`, r.sure].filter(Boolean).join(' · '))); b.onclick = () => { hrtSek(HRT.sek, r.id); $('hrtR').querySelector('.geri')?.focus({ preventScroll: true }); }; K.append(b); } return;
  }
  const g = yap('button', benim ? 'Rotalarım' : 'Bütün güzergâhlar', 'geri'); g.onclick = () => { const id = R.id; hrtSek(HRT.sek); ($('hrtR').children[Math.max(0, (benim ? rotalarim() : REHBER.R).findIndex(r => r.id === id))] || $('hrtX')).focus({ preventScroll: true }); }; K.append(g, yap('h3', rotaAdi(R.ad))); if (R.soz) K.append(yap('p', R.soz)); { const q = [r => r.km && `${r.km} yürüyüş`, r => r.tasit && `${r.tasit} taşıt geçişi`, r => r.sure].map(a => a(R)).filter(Boolean); if (R.D.length > 1) q.push(`havadan ${rotaSure(R)} dakika`); if (q.length) K.append(yap('p', q.join(' · '), 'rol')); }
  const A = yap('div', '', 'ract'), u = yap('button', R.D.length > 1 ? 'Havadan gez' : 'Oraya uç', 'ana'); u.onclick = e => { haritaKapat(); rotaGezi(R); if (!e.detail && O.gezi) $('gzX').focus({ preventScroll: true }); }; A.append(u); if (R.D.length > 1) { const t = yap('button', 'Tanıtımı izle'); t.onclick = () => tanAc(R); A.append(t); } if (R.url) { const a = yap('a', 'Rota sayfası'); a.href = R.url; a.target = '_blank'; a.rel = 'noopener'; A.append(a); } K.append(A);
  const ol = yap('ol'); for (const [i, d] of R.D.entries()) { const li = yap('li'), b = yap('button'); b.style.setProperty('--rk', R.renk); b.append(yap('i', String(i + 1)), yap('b', d.tam), yap('small', d.soz)); b.onclick = () => rehberGit(d); li.append(b); ol.append(li); } K.append(ol);
}
// Veri gelmediyse boş liste yerine durum yazılır; pencere açıkken gelirse liste kendiliğinden dolar
function rotaBekle(K, yap) {
  const p = yap('p', 'Güzergâhlar yükleniyor…', 'rbos'); K.append(p); yerBilgiAl().then(() => { if (!p.isConnected) return; if (REHBER.R.length) { hrtRotaYaz(); return haritaCiz(); } p.textContent = 'Güzergâhlar yüklenemedi. İnternet bağlantınızı denetleyip yeniden deneyin.'; const A = yap('div', '', 'ract'), b = yap('button', 'Yeniden dene'); b.onclick = () => hrtRotaYaz(); A.append(b); K.append(A); });
}
// Havadan gezinin yaklaşık süresi: yol ile duraklarda okumaya ayrılan zaman (22f-rehber.js, geziVar)
function rotaSure(R) { let s = 0; R.D.forEach((d, i) => { s += clamp(8 + (d.m + saatNot(d) + yakNot(d)).length / 12, 11, 40); if (i) s += Math.hypot(d.x - R.D[i - 1].x, d.z - R.D[i - 1].z) / 50 + 2; }); return Math.max(1, Math.round(s / 60)); }
// Haritada çizgiler: bütün güzergâhlar ince, seçilen kalın ve durakları numaralı
const rotaEgri = R => geziYol(R.egri ||= { D: R.D.map(d => ({ yer: [d.x, d.z], h: 10 })) }).N;
function rotaKutu() { if (HRT.sek === 'mekan') return null; const L = (HRT.r ? [HRT.r] : HRT.sek === 'benim' ? rotalarim() : REHBER.R).flatMap(r => r.D); if (!L.length) return null; const X = L.map(d => d.x), Z = L.map(d => d.z); return [Math.min(...X), Math.min(...Z), Math.max(...X), Math.max(...Z)]; }
// Üst üste gelen durak numaraları birbirini iter; yerinden ayrılan numarayı ince bir çizgi yerine bağlar
function rotaYay(D, X, Z, r) {
  const P = D.map((d, i) => { const a = i * 2.4; return d.hp = [X(d.x) + Math.cos(a) * .01, Z(d.z) + Math.sin(a) * .01]; });
  for (let t = 0; t < 60; t++) { let v = 0; for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const a = P[i], b = P[j], x = b[0] - a[0], y = b[1] - a[1], u = Math.hypot(x, y) || .01, e = r * 2 + 3 - u; if (e <= .05) continue; v = 1; const k = e / u / 2; a[0] -= x * k; a[1] -= y * k; b[0] += x * k; b[1] += y * k; } if (!v) break; }
}
function rotaCiz(g, X, Z, W, H) {
  if (HRT.r) rotaYay(HRT.r.D, X, Z, 11.5); const L = HRT.r ? [HRT.r] : HRT.sek === 'benim' ? rotalarim() : REHBER.R; g.lineCap = g.lineJoin = 'round';
  for (const R of L) { if (R.D.length < 2) continue; const N = rotaEgri(R).map(p => [X(p.x), Z(p.z)]), kl = HRT.r ? 1 : .62, ciz = (r, en) => { g.strokeStyle = r; g.lineWidth = en * kl; g.beginPath(); N.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); }; g.save(); g.shadowColor = 'rgba(18,36,64,.35)'; g.shadowBlur = 7; g.shadowOffsetY = 2; ciz('#fff', 8.5); g.restore(); ciz(koyult(R.renk, .78), 5.4); ciz(R.renk, 3.8); if (HRT.r) rotaOk(g, N); }
  if (HRT.r) for (const d of HRT.r.D) { const x = X(d.x), y = Z(d.z); if (Math.hypot(d.hp[0] - x, d.hp[1] - y) < 5) continue; g.strokeStyle = g.fillStyle = koyult(HRT.r.renk, .62); g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y); g.lineTo(...d.hp); g.stroke(); g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); }
  g.textAlign = 'center'; g.textBaseline = 'middle'; for (const R of L) for (const [i, d] of [...R.D.entries()].reverse()) {
    const [x, y] = HRT.r ? d.hp : [X(d.x), Z(d.z)]; if (x < -20 || y < -20 || x > W + 20 || y > H + 20) continue;
    if (!HRT.r) { g.fillStyle = '#fff'; g.strokeStyle = koyult(R.renk, .78); g.lineWidth = 1.8; g.beginPath(); g.arc(x, y, 3.3, 0, 7); g.fill(); g.stroke(); continue; }
    const uc = !i || i === R.D.length - 1, r = uc ? 12 : 10.5; g.save(); g.shadowColor = 'rgba(18,36,64,.42)'; g.shadowBlur = 7; g.shadowOffsetY = 2; g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.restore(); g.fillStyle = uc ? '#12294d' : koyult(R.renk, .62); g.beginPath(); g.arc(x, y, r - 1.8, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = `700 ${uc ? 11.5 : 10.5}px Seyir,system-ui,sans-serif`; g.fillText(String(i + 1), x, y + .5);
  }
}
// Çizginin üstünde yürüyüş yönünü gösteren küçük beyaz oklar
function rotaOk(g, N) { let u = 34; g.strokeStyle = '#fff'; g.lineWidth = 1.7; for (let i = 1; i < N.length; i++) { const [a, b] = N[i - 1], [c, d] = N[i], l = Math.hypot(c - a, d - b); if (!l) continue; const ex = (c - a) / l, ey = (d - b) / l; for (; u < l; u += 62) { const x = a + ex * u, y = b + ey * u; g.beginPath(); g.moveTo(x - ex * 2.6 - ey * 2.6, y - ey * 2.6 + ex * 2.6); g.lineTo(x + ex * 1.4, y + ey * 1.4); g.lineTo(x - ex * 2.6 + ey * 2.6, y - ey * 2.6 - ex * 2.6); g.stroke(); } u -= l; } }
function rotaTikla(x, z, k) {
  let b = null, u = 26 / k; if (HRT.r) { for (const d of HRT.r.D) { const q = d.hp ? Math.hypot(d.hp[0] - (x - HUD.hk.x) * k, d.hp[1] - (z - HUD.hk.z) * k) / k : Math.hypot(d.x - x, d.z - z); if (q < u) { u = q; b = d; } } if (b) rehberGit(b); return; }
  for (const R of HRT.sek === 'benim' ? rotalarim() : REHBER.R) for (const p of R.D.length > 1 ? rotaEgri(R) : R.D) { const q = Math.hypot(p.x - x, p.z - z); if (q < u) { u = q; b = R; } } if (b) hrtSek(HRT.sek, b.id);
}
function rotaDugme() { for (const b of $$('#hrtB2 button')) b.onclick = e => { if (e.detail) b.blur(); hrtSek(b.dataset.sek); }; $('bulR').onclick = () => { kesfetPanel(false); haritaAc('rota'); }; }

// ── Uçarken ── Bir durağın adına dokununca ya da tıklayınca kartı açılır
function adDokun(ex, ey) { for (const q of HUD.ad) if (q.m && !q.m.semt && !q.m.anit && +q.e.style.opacity) { const r = q.e.querySelector('span').getBoundingClientRect(); if (r.width && ex > r.left - 10 && ex < r.right + 10 && ey > r.top - 10 && ey < r.bottom + 22) { bilgiAc(q.m, 18, 1); return true; } } return false; }
function adDinle() {
  const cv = $('tuval'); let b = null; cv.addEventListener('pointerdown', e => { b = b === null && e.isPrimary && !e.button ? { x: e.clientX, y: e.clientY, t: performance.now() } : null; });
  cv.addEventListener('pointerup', e => { const q = b; b = null; if (q && performance.now() - q.t < 330 && Math.hypot(e.clientX - q.x, e.clientY - q.y) < 12 && O.durum === 'uc' && !D.harita && !O.dur && !O.foto && !O.tarih && !O.seyir && !O.gezi && !O.sefer && !O.oda && !COCUK.ac && !FARE.kilit && adDokun(q.x, q.y)) TIK.b = null; /* ada dokunmak kuşu kondurmaz */ }); cv.addEventListener('pointercancel', () => { b = null; });
}
// Rehberdeki bir durağın çok yakınından geçilirse kartı bir kez, sık olmamak üzere kendiliğinden açılır
function rehberYakin() { if (O.bilT || O.t < (O.rhT || 0) || D.p.y > 230 || gosterge() === 2 || COCUK.ac) return; for (const m of REHBER.ad) { const k = 'r' + m.rhb.dk; if (O.gor[k] || Math.hypot(m.x - D.p.x, m.z - D.p.z) > m.tani) continue; O.gor[k] = 1; O.rhT = O.t + 40; O.yb = O.t + 9; bilgiAc(m, 8); break; } }
// Kartta: bu yer hangi güzergâhın kaçıncı durağı
function rotaSatiri(dk, S) { const d = REHBER.d.get(dk); if (!d) return; const b = document.createElement('button'), i = document.createElement('b'), s = document.createElement('span'); b.type = 'button'; b.className = 'rst'; b.style.setProperty('--rk', d.R.renk); i.textContent = `${rotaAdi(d.R.ad)}, ${d.no}. durak`; s.textContent = 'güzergâhı haritada aç'; b.append(i, s); b.onclick = () => { bilgiKapat(); kartKapat(); haritaAc('rota', d.R.id); }; S.append(b); }
