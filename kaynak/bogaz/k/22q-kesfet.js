// ─────────────────────────────────────────────────────────────
//  KEŞFET: başlangıçta sorulmayan her şey burada: kuşlar, tekneler, geziler, görünümler
//  Kuş ve tekne, karanlık odada ışığın altında döner; seçilince gezi kaldığı yerden onunla sürer
// ─────────────────────────────────────────────────────────────
function kesfetPanel(a = $('bul').hidden) {
  ucPanel(false); gorunumPanel(false); if (a) marPanel(false);
  if (a && (O.durum !== 'uc' || O.dur || O.foto || O.tarih || O.seyir || O.olc || O.oda)) return;
  if (a) { kilitBirak(); havaPanel(false); kartKapat(); ozendirBit(); kesfetYaz(); }
  $('bul').hidden = !a; document.body.classList.toggle('bulA', a); $('a_kesfet')?.setAttribute('aria-expanded', a); uyan();
}
function kesfetYaz() {
  for (const b of $$('#bul [data-od]')) {
    const m = b.dataset.od, u = O.durum === 'uc' && O.mod === m; b.setAttribute('aria-pressed', u);
    b.querySelector('small').textContent = m === 'harita' ? u ? 'Martıya dön' : 'Yukarıdan bak' : u ? 'Şimdi: ' + kisAd(aracAl(m)) : Object.keys(ARAC[m]).length + (m === 'gemi' ? ' tekne' : ' kuş');
  }
}
function kesfetKur() {
  $('bulX').onclick = () => kesfetPanel(false);
  for (const b of $$('#bul [data-od]')) b.onclick = () => { kesfetPanel(false); if (b.dataset.od === 'harita') modSec(O.mod === 'harita' ? 'marti' : 'harita'); else odaAc(b.dataset.od); };
  for (const b of $$('[data-gezi]')) b.onclick = () => { kesfetPanel(false); geziAc(b.dataset.gezi); };
  for (const b of $$('[data-seyir]')) b.onclick = () => { kesfetPanel(false); seyirAc(); };
  $('bulY').onclick = () => { kesfetPanel(false); tarihAc(KONULAR.yuru); }; $('bulH').onclick = () => havaPanel(true);
  $('bulD').onclick = () => { kesfetPanel(false); kesifAc(); }; $('bulI').onclick = () => { kesfetPanel(false); if (O.mod !== 'harita') basla('harita', null, true); GEZGIN.izoGec(); }; $('bulF').onclick = () => { kesfetPanel(false); fotoGec(); };
  for (const b of $$('#odK button')) b.onclick = () => odaSec(b.dataset.od, O.oda?.a[b.dataset.od]);
  $('odG').onclick = () => odaYan(-1); $('odI').onclick = () => odaYan(1); $('odB').onclick = odaAl; $('odX').onclick = () => odaBirak();
  $('gKay').onclick = $('hrtS').onclick = $('durKay').onclick = () => kaynak(true); $('kayX').onclick = () => kaynak(false); $('kayP').onclick = e => { if (e.target.id === 'kayP') kaynak(false); };
}
let kayD = null; function kaynak(a) { document.body.classList.toggle('kay', a); if (a) { kayD = document.activeElement; $('kayX').focus({ preventScroll: true }); } else kayD?.focus?.({ preventScroll: true }); }
// ── Karanlık oda ──
function odaAc(mod) {
  if (O.durum !== 'uc' || O.oda || O.tarih || O.seyir || O.olc) return; if (O.foto) fotoKapat(); const gz = O.gezi && { ad: Object.keys(GEZILER).find(k => GEZILER[k] === O.gezi.R), i: O.gezi.i };
  geziKapat(); gorevBirak(); cocukBirak(); kartKapat(); bilgiKapat(); O.asili = 0; O.tarihIste = 0; clearTimeout(O.ayT); $('altyazi').classList.remove('gor');
  const M = MARTI, B = GEMI; O.oda = { mod, gz, k: O.arac[mod], t: 0, m: [M.p.x, M.p.y, M.p.z, M.yaw, M.hiz], g: [B.p.x, B.p.z, B.yaw, B.v], a: { ...O.arac } };
  M.koy(260, 70, -260, 1.4); B.koy(-170, 60, PI, 12); for (const k in TUS) TUS[k] = false; kilitBirak(); birak(); document.body.classList.add('oda'); $('oda').hidden = false; B.goster(true); O.kara = 1; odaSec(mod, O.arac[mod]); $('odB').focus({ preventScroll: true });
}
function odaSec(mod, k) {
  const T = O.oda; if (!T) return; T.mod = mod; T.k = k; T.t = 0; if (mod === 'marti') MARTI.turSec(k); else GEMI.turSec(k); O.kara = Math.max(O.kara || 0, .9); O.kesme = true;
  const a = ARAC[mod][k], K = Object.keys(ARAC[mod]); $('odA').textContent = a.ad; $('odH').textContent = a.hik; $('odN').textContent = `${K.indexOf(k) + 1} / ${K.length}`; $('odB').textContent = a.ile; for (const b of $$('#odK button')) b.setAttribute('aria-pressed', b.dataset.od === mod);
}
function odaYan(y) { const T = O.oda, K = Object.keys(ARAC[T.mod]); odaSec(T.mod, K[(K.indexOf(T.k) + y + K.length) % K.length]); }
// Vazgeçilirse kuş, tekne ve bulunulan yer olduğu gibi döner
function odaBirak(al) {
  const T = O.oda; if (!T) return; O.oda = null; document.body.classList.remove('oda'); $('oda').hidden = true; MARTI.koy(...T.m.slice(0, 4)); MARTI.hiz = T.m[4]; GEMI.koy(...T.g); O.arac = T.a; tureUy();
  O.kam.yaw = D.yaw; O.kam.gec = 1; O.kam.bq = null; O.kara = 1; O.kesme = true; O.dkn = O.t; document.activeElement?.blur(); if (T.gz?.ad && !al) { geziAc(T.gz.ad); geziGit(T.gz.i); }
}
function odaAl() { const { mod, k } = O.oda; odaBirak(true); if (mod === O.mod) { turSecim(mod, k); kilitle(); } else { O.arac[mod] = k; kayit.yaz({ marti: 'kus', gemi: 'tekne' }[mod], k); basla(mod, null, true); O.kam.gec = 1; O.kara = 1; } }
function odaTus(e) { if (e.repeat) return; if (e.code === 'Escape') odaBirak(); else if (e.code === 'ArrowLeft' || e.code === 'KeyA') odaYan(-1); else if (e.code === 'ArrowRight' || e.code === 'KeyD') odaYan(1); else if (e.code === 'Enter' && document.activeElement?.tagName !== 'BUTTON') odaAl(); }
function odaKamera(c, dt) {
  const S = O.oda; S.t += dt; const g = S.mod === 'gemi', u = g ? GEMI : MARTI, T = u.T, a = u.yaw + 2.35 + S.t * .26 * (AZ < 1 ? .3 : 1), dik = c.aspect < 1, r = (g ? T.kam.foto * (T.yelkenli ? 1.62 : 1.16) : 3.3 * T.kam) * (dik ? 1.22 : 1), y = g ? T.kam.foto * .22 : .62 * T.kam, p = u.poz; c.up.set(0, 1, 0); c.near = g ? .8 : .1;
  kadraj(c, [p.x + Math.sin(a) * r, p.y + y, p.z + Math.cos(a) * r], [p.x, p.y + (g ? T.kam.bak * (T.yelkenli ? 1.35 : .8) : 0), p.z], 0, dik ? .16 : .2, g ? 42 : 46); c.updateProjectionMatrix();
}
// ── Bir kerelik küçük davet: gezi oturduktan sonra Keşfet düğmesi kendini gösterir ──
function ozendirAdim() {
  if (O.ozen === undefined) O.ozen = kayit.al('ozen') ? 0 : O.t + 24; if (!O.ozen || O.t < O.ozen || !HUD.hazir) return;
  if (O.ozenA) { if (O.t > O.ozenA) ozendirBit(); return; } if (O.dur || O.foto || O.gezi || O.sefer || COCUK.ac || !$('bul').hidden) return; O.ozenA = O.t + 9; uyan(); document.body.classList.add('ozen');
}
function ozendirBit() { if (!O.ozen) return; O.ozen = 0; document.body.classList.remove('ozen'); kayit.yaz('ozen', '1'); }
