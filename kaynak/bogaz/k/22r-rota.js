// ─────────────────────────────────────────────────────────────
//  REHBERİN GÜZERGÂHLARI: sitedeki altı rota ve 75 durak gezinin içinde. Haritada çizgisi görünür, havadan gezilir, yanından geçince kartı açılır
//  Veri /bogaz/yerler.json içindedir (site/build.js, kaynak/data.js'ten üretir). Ziyaretçinin kendi rotaları yalnızca bu cihazdan okunur
// ─────────────────────────────────────────────────────────────
const REHBER = { R: [], d: new Map(), ad: [], renk: { r1: '#5b8bea', r2: '#d9a441', r3: '#d96a84', r4: '#45b094', r5: '#8b9cf0', r6: '#d08f45' } };
const HRT = { sek: 'mekan', r: null }; // harita penceresinde açık olan bölüm ve seçili güzergâh
function rehberKur() {
  if (!YERBIL?.rota || REHBER.R.length) return; const mk = new Map(Object.entries(YERBIL.yer || {}).map(([ad, y]) => [y.dk, mekanAl(ad)])), sur = new Map(GEZILER.surici.D.map(d => [d.dk, d]));
  for (const q of YERBIL.rota) {
    const R = { ...q, renk: REHBER.renk[q.id] || '#5b8bea', D: [] };
    q.d.forEach(([ad, unvan, tur, yer, m, saat, yak, la, lo], i) => {
      const dk = `${q.id}-${i + 1}`, s = sur.get(dk), [x, z] = s?.yer || LL(la, lo), M = mk.get(dk), d = { dk, no: i + 1, ad, tam: unvan ? `${ad} (${unvan})` : ad, soz: [tur, yer].filter(Boolean).join(' · '), m, saat, yak, la, lo, x, z, R, M, s }; R.D.push(d); REHBER.d.set(dk, d);
      if (!M) { const y = Math.max(0, yuk(x, z)), t = Math.max(engel(x, z), y); d.yr = { ad, soz: d.soz, x, z, y: t + 9, h: Math.max(10, t + 9 - y), on: 5.5, tani: 74, rhb: d, gor: 0 }; REHBER.ad.push(d.yr); }
    }); REHBER.R.push(R);
  }
}
const rotaAdi = s => s.replace(' — ', ' ');
// Ziyaretçinin bu cihazdaki rotaları: sayfada hazırladığı taslak ve kaydettikleri (kaynak/hesap.js aynı anahtarları kullanır). Hiçbir yere gönderilmez
function rotalarim() {
  const oku = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }, L = [], t = taslakOku(); let id = null; try { id = localStorage.getItem('zr.oturum.v1'); } catch (e) {} const h = oku('zr.hesaplar.v1'), S = oku(id && h?.[id] ? 'zr.rotalar.u.' + id : 'zr.rotalar.v1');
  if (t?.k.length) L.push([t.n || 'Hazırladığınız rota', t.k]); for (const r of Array.isArray(S) ? S : []) if (r && typeof r.name === 'string' && Array.isArray(r.keys)) L.push([r.name || 'Adsız rota', r.keys]);
  return L.map(([ad, k], i) => ({ id: 'b' + i, ad, benim: 1, renk: '#52e6d2', D: [...new Set(k)].map(q => REHBER.d.get(q)).filter(Boolean) })).filter(r => r.D.length);
}
// Güzergâhın havadan gezisi: rehberli gezinin düzenini kullanır (22f-rehber.js)
function rotaGezi(R) {
  if (R.D.length < 2) return rehberGit(R.D[0]); if (R.id === 'r6') return geziAc('surici'); GK.site = ['Ziyaret Rehberim, güzergâh sayfası', R.url || 'https://ziyaretrehberim.com/guzergahlar/'];
  GEZILER[R.id] = { ad: rotaAdi(R.ad), bas: R.soz || `${R.D.length} durak`, sayfa: R.url, kisa: 1, D: R.D.map(d => d.s ? { ...d.s } : { ad: d.tam, dk: d.dk, ll: [d.la, d.lo], y: d.soz, h: d.M ? clamp(d.M.h * .5, 10, 30) : 10, uz: d.M ? clamp(d.M.h * 1.9 + 62, 110, 230) : 104, m: d.m + (d.saat ? ` Ziyaret: ${d.saat}. Gitmeden doğrulayın.` : '') + (d.yak ? ' Yeri yaklaşıktır.' : ''), k: ['r_' + d.R.id] }) };
  for (const q of REHBER.R) GK['r_' + q.id] = [`Ziyaret Rehberim, ${rotaAdi(q.ad)}`, q.url]; geziAc(R.id);
}
// Bir durağa gidiş. Mekânlar arasında da olan durak oradaki gibi açılır; kıyıdan uzaksa gemiden kuşa geçilir
function rehberGit(d) { const m = d.M || d.yr; if (D.gemi && gemiGitmez(m)) { haritaKapat(); basla('marti', m); } else git(m); }

// ── Harita penceresinin güzergâh bölümü ──
function hrtSek(s, id) {
  HRT.sek = s; HRT.r = id ? (s === 'benim' ? rotalarim() : REHBER.R).find(r => r.id === id) || null : null; for (const b of $$('#hrtB2 button')) b.setAttribute('aria-pressed', b.dataset.sek === s); $('hrtL').hidden = s !== 'mekan'; $('hrtR').hidden = s === 'mekan';
  if (s !== 'mekan') hrtRotaYaz(); if (document.body.classList.contains('hrt')) haritaCiz();
}
function hrtRotaYaz() {
  const K = $('hrtR'), yap = (t, m, c) => { const e = document.createElement(t); if (m) e.textContent = m; if (c) e.className = c; if (t === 'button') e.type = 'button'; return e; }, R = HRT.r, benim = HRT.sek === 'benim'; K.replaceChildren(); K.scrollTop = 0;
  if (!R) {
    const L = benim ? rotalarim() : REHBER.R; if (!L.length) { const p = yap('p', benim ? 'Henüz kayıtlı rotanız yok. Bir mekânın kartında Rotaya ekle’ye basın ya da rota sayfasında kendi güzergâhınızı hazırlayın.' : 'Güzergâhlar şu an yüklenemedi. Biraz sonra yeniden deneyin.', 'rbos'); K.append(p); if (benim) { const a = yap('a', 'Rota oluştur', 'rlk'); a.href = 'https://ziyaretrehberim.com/rota-olustur/'; a.target = '_top'; K.append(a); } return; }
    for (const r of L) { const b = yap('button', '', 'rk'); b.style.setProperty('--rk', r.renk); b.append(yap('i', r.no ? String(+r.no) : [...r.ad.trim()][0]?.toLocaleUpperCase('tr') || ''), yap('b', rotaAdi(r.ad)), yap('small', [`${r.D.length} durak`, r.km && `${r.km} yürüyüş`, r.sure].filter(Boolean).join(' · '))); b.onclick = () => { hrtSek(HRT.sek, r.id); $('hrtR').querySelector('.geri')?.focus({ preventScroll: true }); }; K.append(b); } return;
  }
  const g = yap('button', benim ? 'Rotalarım' : 'Bütün güzergâhlar', 'geri'); g.onclick = () => { const id = R.id; hrtSek(HRT.sek); ($('hrtR').children[Math.max(0, (benim ? rotalarim() : REHBER.R).findIndex(r => r.id === id))] || $('hrtX')).focus({ preventScroll: true }); }; K.append(g, yap('h3', rotaAdi(R.ad))); if (R.soz) K.append(yap('p', R.soz));
  const A = yap('div', '', 'ract'), u = yap('button', R.D.length > 1 ? 'Havadan gez' : 'Oraya uç', 'ana'); u.onclick = () => { haritaKapat(); rotaGezi(R); }; A.append(u); if (R.url) { const a = yap('a', 'Rota sayfası'); a.href = R.url; a.target = '_blank'; a.rel = 'noopener'; A.append(a); } K.append(A);
  const ol = yap('ol'); for (const [i, d] of R.D.entries()) { const li = yap('li'), b = yap('button'); b.style.setProperty('--rk', R.renk); b.append(yap('i', String(i + 1)), yap('b', d.tam), yap('small', d.soz)); b.onclick = () => rehberGit(d); li.append(b); ol.append(li); } K.append(ol);
}
// Haritada çizgiler: bütün güzergâhlar ince, seçilen kalın ve durakları numaralı
const rotaEgri = R => geziYol(R.egri ||= { D: R.D.map(d => ({ yer: [d.x, d.z], h: 10 })) }).N;
function rotaKutu() { if (HRT.sek === 'mekan') return null; const L = (HRT.r ? [HRT.r] : HRT.sek === 'benim' ? rotalarim() : REHBER.R).flatMap(r => r.D); if (!L.length) return null; const X = L.map(d => d.x), Z = L.map(d => d.z); return [Math.min(...X), Math.min(...Z), Math.max(...X), Math.max(...Z)]; }
function rotaCiz(g, X, Z, W, H) {
  const L = HRT.r ? [HRT.r] : HRT.sek === 'benim' ? rotalarim() : REHBER.R; g.lineCap = g.lineJoin = 'round';
  for (const R of L) { if (R.D.length < 2) continue; const N = rotaEgri(R); for (const [k, r] of [[HRT.r ? 7 : 5, 'rgba(255,255,255,.92)'], [HRT.r ? 4 : 2.6, R.renk]]) { g.strokeStyle = r; g.lineWidth = k; g.beginPath(); N.forEach((p, i) => i ? g.lineTo(X(p.x), Z(p.z)) : g.moveTo(X(p.x), Z(p.z))); g.stroke(); } }
  g.textAlign = 'center'; g.textBaseline = 'middle'; for (const R of L) for (const [i, d] of [...R.D.entries()].reverse()) { const x = X(d.x), y = Z(d.z), r = HRT.r ? 9.5 : 3.6; if (x < -20 || y < -20 || x > W + 20 || y > H + 20) continue; g.fillStyle = R.renk; g.strokeStyle = '#fff'; g.lineWidth = HRT.r ? 2 : 1.2; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke(); if (HRT.r) { g.fillStyle = '#07101f'; g.font = '700 10.5px Seyir,system-ui,sans-serif'; g.fillText(String(i + 1), x, y + .5); } }
}
function rotaTikla(x, z, k) {
  let b = null, u = 26 / k; if (HRT.r) { for (const d of HRT.r.D) { const q = Math.hypot(d.x - x, d.z - z); if (q < u) { u = q; b = d; } } if (b) rehberGit(b); return; }
  for (const R of HRT.sek === 'benim' ? rotalarim() : REHBER.R) for (const p of R.D.length > 1 ? rotaEgri(R) : R.D) { const q = Math.hypot(p.x - x, p.z - z); if (q < u) { u = q; b = R; } } if (b) hrtSek(HRT.sek, b.id);
}
function rotaDugme() { for (const b of $$('#hrtB2 button')) b.onclick = e => { if (e.detail) b.blur(); hrtSek(b.dataset.sek); }; $('bulR').onclick = () => { kesfetPanel(false); haritaAc('rota'); }; }

// ── Uçarken ── Bir durağın adına dokununca ya da tıklayınca kartı açılır
function adDokun(ex, ey) { for (const q of HUD.ad) if (q.m && !q.m.semt && !q.m.anit && +q.e.style.opacity) { const r = q.e.querySelector('span').getBoundingClientRect(); if (r.width && ex > r.left - 10 && ex < r.right + 10 && ey > r.top - 10 && ey < r.bottom + 22) { bilgiAc(q.m, 24); return true; } } return false; }
function adDinle() {
  const cv = $('tuval'); let b = null; cv.addEventListener('pointerdown', e => { b = b === null && e.isPrimary && !e.button ? { x: e.clientX, y: e.clientY, t: performance.now() } : null; });
  cv.addEventListener('pointerup', e => { const q = b; b = null; if (q && performance.now() - q.t < 330 && Math.hypot(e.clientX - q.x, e.clientY - q.y) < 12 && O.durum === 'uc' && !D.harita && !O.dur && !O.foto && !O.tarih && !O.seyir && !O.gezi && !O.sefer && !O.oda && !COCUK.ac && !FARE.kilit) adDokun(q.x, q.y); }); cv.addEventListener('pointercancel', () => { b = null; });
}
// Rehberdeki bir durağın çok yakınından geçilirse kartı bir kez, sık olmamak üzere kendiliğinden açılır
function rehberYakin() { if (O.bilT || O.t < (O.rhT || 0) || D.p.y > 230 || gosterge() === 2 || COCUK.ac) return; for (const m of REHBER.ad) { const k = 'r' + m.rhb.dk; if (O.gor[k] || Math.hypot(m.x - D.p.x, m.z - D.p.z) > m.tani) continue; O.gor[k] = 1; O.rhT = O.t + 40; O.yb = O.t + 9; bilgiAc(m, 9); break; } }
// Kartta: bu yer hangi güzergâhın kaçıncı durağı
function rotaSatiri(dk, S) { const d = REHBER.d.get(dk); if (!d) return; const b = document.createElement('button'), i = document.createElement('b'), s = document.createElement('span'); b.type = 'button'; b.className = 'rst'; b.style.setProperty('--rk', d.R.renk); i.textContent = `${rotaAdi(d.R.ad)}, ${d.no}. durak`; s.textContent = 'güzergâhı haritada aç'; b.append(i, s); b.onclick = () => { bilgiKapat(); kartKapat(); haritaAc('rota', d.R.id); }; S.append(b); }
