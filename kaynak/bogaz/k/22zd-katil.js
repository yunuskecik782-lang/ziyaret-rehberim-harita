// ─────────────────────────────────────────────────────────────
//  KATIL: geçen yunus ya da leylek sürüsüyle bir süre yan yana gidilir
//  Sürü yakından geçerken küçük bir düğme çıkar; basılırsa kuş sürüyü kendisi izler, bir uçuş tuşu uçuşa döndürür
// ─────────────────────────────────────────────────────────────
const KTL = { suru: null, bek: 150, on: null, onT: 0, ara: 0, tip: null, t: 0, h: new V3() };
const YNS_V = 20;
// Sürü açık denizde doğar, kıyıya, köprü ayağına ya da gemiye yaklaşınca yana kırar
const ynsAcik = (x, z) => icG(x, z) && kiyi(x, z) < -42 && !konGemi({ x, z }, 16);
function ynsDogur() { const u = D; for (let i = 0; i < 10; i++) { const a = u.yaw + (Math.random() - .5) * (i < 5 ? .8 : 1.8), r = 110 + Math.random() * 60, x = u.p.x - Math.sin(a) * r, z = u.p.z - Math.cos(a) * r; if (!ynsAcik(x, z)) continue; let y = null, en = 0; for (let j = 0; j < 12; j++) { const b = j / 12 * TAU, f = Math.cos(angDiff(b, u.yaw)); let l = 0; while (l < 700 && ynsAcik(x - Math.sin(b) * (l + 40), z - Math.cos(b) * (l + 40))) l += 40; l *= 1 + .5 * f; if (l > en) { en = l; y = b; } } if (en > 300) return KTL.suru = { x, z, yaw: y, ix: -Math.sin(y), iz: -Math.cos(y), v: YNS_V, t: 0, son: 50 }; } return null; }
function ynsAdim(dt) {
  const s = KTL.suru, u = D; if (!s) return; s.t += dt; let bos = 0; for (const a of [0, .5, -.5, 1, -1, 1.7, -1.7]) { const y = s.yaw + a; if ([24, 60, 100].every(l => ynsAcik(s.x - Math.sin(y) * l, s.z - Math.cos(y) * l))) { s.yaw += clamp(a, -.6, .6) * dt; bos = 1; break; } } s.ix = -Math.sin(s.yaw); s.iz = -Math.cos(s.yaw); s.x += s.ix * s.v * dt; s.z += s.iz * s.v * dt;
  if (!bos && kiyi(s.x, s.z) > -20 || s.t > s.son || Math.hypot(s.x - u.p.x, s.z - u.p.z) > 620) { if (KTL.tip === 'yunus') katilBitir('Yunuslar derine daldı'); KTL.suru = null; KTL.bek = 300 + Math.random() * 180; }
}
const katilOlur = () => D === MARTI && !DERS.ac && !SINIF.ac && marSerbest() && !O.gezi && !COCUK.ac && !O.eski && !O.oda && !O.olc && !D.kon && !SUZ.q;
function katilOner(tip) { const e = $('katO'); if (KTL.on === tip) return; KTL.on = tip; KTL.onT = 0; if (tip) { e.querySelector('span').textContent = tip === 'yunus' ? 'Yunuslar geçiyor' : 'Leylekler geçiyor'; e.setAttribute('aria-label', (tip === 'yunus' ? 'Yunuslara' : 'Leyleklere') + ' katıl'); uyan(); } e.classList.toggle('gor', !!tip); }
function katilBasla() { const t = KTL.on; if (!t || !katilOlur()) return; katilOner(null); KTL.tip = t; KTL.t = 0; KTL.oly = 0; KTL.ara = 45; O.asili = O.aski = O.konIst = 0; O.hdf = null; FARE.et = FARE.yol = 0; FARE.sol = false; if (KTL.suru) KTL.suru.son = KTL.suru.t + 48; $('katO').blur(); altyazi(t === 'yunus' ? 'Yunuslarla gidiyorsunuz' : 'Leyleklerle uçuyorsunuz', DOK.var ? 'Kaydırınca uçuş yine sizde' : 'Bir uçuş tuşuna basınca uçuş yine sizde', 5); }
function katilBirak() { KTL.tip = null; if (KTL.on) katilOner(null); }
function katilBitir(b) { KTL.tip = null; if (b) altyazi(b, 'Uçuş yine sizde', 3); }
function katilAdim(dt) {
  if (KTL.ara > 0) KTL.ara -= dt; const ol = katilOlur(), T = KTL.tip; if (T && !ol) katilBitir(); if (D !== MARTI || O.eski) KTL.suru = null; ynsAdim(dt);
  if (!KTL.suru && ol && !T && U.uGece.value < .6 && !O.stil && D.p.y < 170 && kiyi(D.p.x, D.p.z) < -70 && icG(D.p.x, D.p.z) && (KTL.bek -= dt) <= 0) { KTL.bek = 4; if (ynsDogur()) CN.yBek = Math.max(CN.yBek, 240); }
  const s = KTL.suru, y = GOC.yer[0], lk = GOC.acik && y.y > 0 && D.tur !== 'leylek' && GOC.t < GOC.top - 25 && Math.hypot(y.x - D.p.x, y.y - D.p.y, y.z - D.p.z) < 430, yn = s && s.t > 1.2 && s.t < s.son - 12 && Math.hypot(s.x - D.p.x, D.p.y, s.z - D.p.z) < 260;
  const on = ol && !T && KTL.ara <= 0 && gosterge() !== 2 && !$('tBir').classList.contains('gor') && (KTL.on === 'yunus' && yn ? 'yunus' : KTL.on === 'leylek' && lk ? 'leylek' : yn ? 'yunus' : lk ? 'leylek' : null); if ((on || null) !== KTL.on) katilOner(on || null); if (KTL.on && (KTL.onT += dt) > 14) { katilOner(null); KTL.ara = 40; }
}
// Sürüyü izleyen komut: önündeki noktaya döner, hızını sürüye uydurur
function katilGudum(dt, g) {
  const T = KTL.tip, u = D, h = KTL.h; if (!T) return g; KTL.t += dt; FARE.et = FARE.yol = 0; if (KTL.t > .5 && (kumandada() || Math.abs(g.x) + Math.abs(g.y) > .3 || g.kanat || g.dal || g.fren)) { katilBitir(); return g; } if (KTL.t > 3 && !KTL.oly) { KTL.oly = 1; olay(T === 'yunus' ? 'yunus' : 'goc'); }
  if (T === 'yunus') { const s = KTL.suru; if (!s) { katilBitir(); return g; } const dx = s.x - u.p.x, dz = s.z - u.p.z, e = dx * s.ix + dz * s.iz - 13, y = dx * s.iz - dz * s.ix, uz = Math.hypot(dx, dz) > 70; if (uz) h.set(s.x + s.ix * 12, 9, s.z + s.iz * 12); else h.set(s.x + s.ix * 34 + s.iz * 4, 6.6 + .8 * Math.sin(O.t * .6), s.z + s.iz * 34 - s.ix * 4); return otopilot(u, h, { hiz: clamp(YNS_V + (uz ? 24 : e * .7), 13, 46) }); }
  if (!GOC.acik || GOC.t > GOC.top - 2 || KTL.t > 80) { katilBitir('Sürü yoluna devam etti'); return g; } gocYer(GOC.t - 6.5, gocBen, h); return otopilot(u, h, { hiz: clamp(20 + u.p.distanceTo(h) * .25, 20, 46), yum: .9 });
}
function katilKur() { $('katO').onclick = katilBasla; addEventListener('keydown', e => { if ((e.code === 'Enter' || e.code === 'NumpadEnter') && KTL.on && !e.repeat && !O.dur && O.durum === 'uc' && !/^(BUTTON|A|INPUT|SELECT|SUMMARY)$/.test(document.activeElement?.tagName)) katilBasla(); }); tikDinle(); }
