// ─────────────────────────────────────────────────────────────
//  SEYİR MODU: kumandaya dokunmadan izlenir. Kamera kuşla, gemiyle, geniş ve yakın çekimlerle şehri kendisi gezer
//  Çekimler karararak değişir. Gün akar, ekran uyumaz; bir tuş ya da dokunuş geziye döndürür
// ─────────────────────────────────────────────────────────────
const SEYIR_DUZEN = ['kus', 'yer', 'yakin', 'gemi', 'kus', 'yer', 'genis', 'yakin', 'vapur'], SEYIR_SURE = { kus: 13, yer: 15, yakin: 11, gemi: 13, genis: 14, vapur: 13 };
// Çevresi en açık yön: kamera ile yapı arasına giren en az engel
function acikYon(m, r, y, bas = 0) { let b = bas, d = 1e9; for (let i = 0; i < 16; i++) { const a = bas + i / 16 * TAU; let t = 0; for (let j = 0; j < 6; j++) { const f = .45 + j * .11, e = engel(m.x + Math.sin(a) * r * f, m.z + Math.cos(a) * r * f); t = Math.max(t, e - lerp(m.y - m.h * .5, y, f)); } t = Math.max(t, -8) + (kopruUstu(m.x + Math.sin(a) * r, m.z + Math.cos(a) * r) ? 200 : 0) + i * .02; if (t < d) { d = t; b = a; } } return b; }
function seyirAc() {
  if (O.durum === 'yukle' || O.olc || O.seyir) return; if (O.tarih) tarihKapat(true); if (O.durum !== 'uc') basla(O.sec.mod === 'gemi' ? 'gemi' : 'marti', O.sec.yer); else if (D.harita) basla('marti', null, true); else { duraklat(false); if (O.foto) fotoKapat(); }
  geziKapat(); gorevBirak(); O.asili = 0; kartKapat(); bilgiKapat(); O.tarihIste = 0; O.son.forEach(clearTimeout); O.son = []; clearTimeout(O.ayT); $('altyazi').classList.remove('gor'); let i = 0, d = 1e9; TUR_SIRA.forEach((a, k) => { const m = MEKAN.find(q => q.ad === a), u = Math.hypot(m.x - D.p.x, m.z - D.p.z); if (u < d) { d = u; i = k; } });
  kilitBirak(); O.seyir = { saat: O.saat, i: i - 1, n: 0, kis: AYAR.kis, t: 0, akan: O.akan, odak: new V3(), bas: O.t, y: null }; uzakSec(Math.max(1, AYAR.kis)); if (!O.stil) O.akan = true; document.body.classList.add('seyir', 'ysol'); for (const k in TUS) TUS[k] = false; seyirCek(); $('a_tur')?.setAttribute('aria-pressed', true); O.dkn = O.t;
  try { if (document.fullscreenEnabled && !document.fullscreenElement && !QS.get('w')) document.documentElement.requestFullscreen({ navigationUI: 'hide' })?.then?.(() => { if (O.seyir) O.seyir.tam = true; else document.exitFullscreen?.(); }, () => {}); } catch (e) {} ekranAcik(true);
}
// Ekranın kendiliğinden kararmasını önler; tarayıcı desteklemiyorsa sessizce geçilir
const EKRAN = { k: null, iste: false, bekle: false };
async function ekranAcik(v) {
  EKRAN.iste = v; if (!v) { EKRAN.k?.release().catch(() => {}); EKRAN.k = null; return; } if (EKRAN.k || EKRAN.bekle || document.hidden || !navigator.wakeLock) return; EKRAN.bekle = true;
  try { const k = await navigator.wakeLock.request('screen'); if (EKRAN.iste) { EKRAN.k = k; k.addEventListener('release', () => { if (EKRAN.k === k) EKRAN.k = null; }); } else k.release(); } catch (e) {} EKRAN.bekle = false;
}
document.addEventListener('visibilitychange', () => { if (O.seyir && !document.hidden) ekranAcik(true); });
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && O.seyir?.tam) { O.seyir.tam = false; seyirKapat(); } });
// Sıradaki çekim. Her çekim kararınca kurulur; kuşun ve geminin yeri burada değişir, ekranda sıçrama görünmez
function seyirCek() {
  const S = O.seyir; let tip = SEYIR_DUZEN[S.n++ % SEYIR_DUZEN.length]; if (tip === 'kus' || !S.m) { S.i = (S.i + 1) % TUR_SIRA.length; S.m = MEKAN.find(q => q.ad === TUR_SIRA[S.i]); } const m = S.m; if (S.n % 2) S.yon = -(S.yon || -1);
  if (tip === 'vapur') { S.v = CN.t.filter(t => t.tip === 'vapur' || t.tip === 'halic').map(t => { let en = 0, e = 1; for (const s of [-1, 1]) { let u = 99; for (const f of [0, 60, 130]) { const x = t.x + Math.cos(t.yon) * f - Math.sin(t.yon) * s * 62, z = t.z + Math.sin(t.yon) * f + Math.cos(t.yon) * s * 62; u = Math.min(u, kopruUstu(x, z) ? 0 : -kiyi(x, z)); } if (u > en) { en = u; e = s; } } return { t, en, e }; }).sort((a, b) => Math.min(b.en, 60) - Math.min(a.en, 60) || Math.random() - .5)[0]; if (!S.v || S.v.en < 14) tip = 'gemi'; }
  S.tip = tip; S.t = 0; S.s = SEYIR_SURE[tip]; S.y = null; S.yaz = false; O.kara = 1; O.kesme = true; const r = S.r = clamp(m.h * 3.3 + 70, 130, 620), zy = Math.max(0, m.y - m.h);
  if (tip === 'kus') { const u = Math.min(420, 170 + m.h * 1.2), a = acikYon(m, u, m.y + 20, Math.random() * TAU), x = clamp(m.x + Math.sin(a) * u, G.x0 + 300, G.x1 - 300), z = clamp(m.z + Math.cos(a) * u, G.z0 + 300, G.z1 - 300); let t = 0; for (let i = 0; i <= 8; i++) t = Math.max(t, engel(lerp(x, m.x, i / 11), lerp(z, m.z, i / 11))); MARTI.koy(x, Math.max(24, t + 14, m.y * .75 + 8), z, Math.atan2(-(m.x - x), -(m.z - z)) + .25 * S.yon); MARTI.hiz = 27; S.a = 2.5 * S.yon; }
  else if (tip === 'yer') { S.a = acikYon(m, r, zy + r * .34, Math.random() * TAU); S.d = r; } else if (tip === 'yakin') { S.a = acikYon(m, r * .95, zy + r * .3, S.a + 1.7); S.d = r * .95; } else if (tip === 'genis') { S.a = Math.random() * TAU; S.d = 760; }
}
// Her çekimin adı ekranın altında yazar; mekânın tarihi yalnızca geniş görünüşünde
function seyirAdi() { const S = O.seyir, m = S.m, s = semtAdi(GEMI.p.x, GEMI.p.z), [a, b] = { gemi: [s ? s + ' açıkları' : 'Boğaz', aracAl('gemi').ad], vapur: S.v ? [TEKNE_AD[S.v.t.tip][0], ''] : ['', ''], yer: [m.ad, m.soz] }[S.tip] || [m.ad, '']; altyazi(a, b, S.s - 2.6); }
function seyirAdim(dt) {
  const S = O.seyir, m = S.m; if (O.t - S.bas > 1 && kollar().some(p => p?.connected && (p.buttons.some(b => b.pressed) || p.axes.some(a => Math.abs(a) > .5)))) { seyirKapat(); return dt; }
  S.t += dt; if (S.t >= S.s) seyirCek(); if (!S.yaz && S.t > 1.2) { S.yaz = true; seyirAdi(); }
  let h; if (S.tip === 'kus') { const dx = m.x - MARTI.p.x, dz = m.z - MARTI.p.z, u = Math.hypot(dx, dz), a = Math.atan2(dz, dx) + .95 * smooth(420, 120, u) * S.yon; h = _q.set(MARTI.p.x + Math.cos(a) * 160, Math.max(m.y + 16, zemin(MARTI.p.x + MARTI.il.x * 60, MARTI.p.z + MARTI.il.z * 60) + 26), MARTI.p.z + Math.sin(a) * 160); }
  else { const o = S.tip === 'gemi' ? GEMI.p : S.tip === 'vapur' ? S.v.t.m.position : m, a = O.t * .3, r = S.tip === 'gemi' || S.tip === 'vapur' ? 26 : 40 + m.h * .5; h = _q.set(o.x + Math.cos(a) * r, 0, o.z + Math.sin(a) * r); h.y = S.tip === 'gemi' || S.tip === 'vapur' ? 15 + 3 * Math.sin(O.t * .5) : Math.max(m.y - m.h * .1, zemin(h.x, h.z) + 16); if (MARTI.p.distanceTo(h) > 500) MARTI.koy(h.x, h.y + 4, h.z, a); }
  MARTI.adim(dt, otopilot(MARTI, h, { hiz: S.tip === 'kus' ? 30 : 25 })); GEMI.adim(dt, gemiOto(GEMI)); if (MARTI.vurus) { if (S.tip === 'kus') SES?.kanat(MARTI.vurus * .4 * MARTI.T.ucus.vuru); } GEMI.kurekSes = GEMI.alcak = 0; suEtki(MARTI, dt);
  CN.guncelle(dt, MARTI, SU.material.uniforms); CN.duduk = null; CN.yunusGeldi = false; { const u = SU.material.uniforms, i = TEKNE_N - 1; u.uTekne.value[i].set(GEMI.p.x, GEMI.p.z, Math.atan2(GEMI.il.z, GEMI.il.x), GEMI.T.iz); u.uTekneH.value[i] = GEMI.g.visible ? sat(GEMI.hiz / 7) : 0; } PRC.guncelle(dt); zamanAdim(dt);
  const F = SON.F; F.uHiz.value = F.uRuz.value = F.uIslak.value = 0; O.islak = 0; ruzgarAdim(dt, false); O.kara = damp(O.kara ?? 0, 0, 2.2, dt); kamera(dt); const kr = Math.max(O.kara, smooth(S.s - .8, S.s - .06, S.t)); F.uKara.value = kr < .004 ? 0 : kr; const uzak = S.tip === 'yer' || S.tip === 'yakin' || S.tip === 'genis'; ISIK.menzil(uzak ? clamp(S.d * .5, 58, 420) : 58, uzak ? clamp(S.d * 1.5, 430, 2400) : 430);
  S.odak.copy(S.tip === 'kus' ? MARTI.poz : S.tip === 'gemi' ? GEMI.poz : S.tip === 'vapur' ? S.v.t.m.position : _q.set(m.x, Math.max(0, m.y - m.h * .5), m.z)); SES?.guncelle(dt, { hiz: S.tip === 'kus' ? 24 : 12, irt: S.odak.y < 12 ? 6 : 60, alt: 60, gunduz: 1 - U.uGece.value, motor: S.tip === 'gemi' && !GEMI.T.kurekli && !GEMI.T.yelkenli ? GEMI : null, ruz: ruz(), yat: 0 }); return dt;
}
function seyirKamera(c, dt) {
  const S = O.seyir, m = S.m, t = S.t / S.s, dn = AZ < 1 ? 0 : 1, zy = Math.max(0, m.y - m.h); c.up.set(0, 1, 0); c.near = .4; const ust = (x, y, z, ox, oz, ek) => { const g = Math.max(y, engel(x, z) + ek, engel(lerp(x, ox, .2), lerp(z, oz, .2)) + ek * .7); return S.y = S.y === null ? g : damp(S.y, g, 1.4, dt); };
  if (S.tip === 'kus') { const p = MARTI.p, k = MARTI.T.kam, a = MARTI.yaw + S.a - S.yon * 1.5 * t * dn, r = 4.3 * k; const y = Math.max(p.y + (.9 - .5 * t) * k, engel(p.x + Math.sin(a) * r, p.z + Math.cos(a) * r) + 1.5, 1.6); kadraj(c, [p.x + Math.sin(a) * r, y, p.z + Math.cos(a) * r], [p.x, p.y, p.z], .12 * S.yon, .06, 52); }
  else if (S.tip === 'gemi') { const p = GEMI.p, a = GEMI.yaw + (2.6 - t * .9 * dn) * S.yon, r = GEMI.T.kam.foto * 1.1, x = p.x + Math.sin(a) * r, z = p.z + Math.cos(a) * r, y = ust(x, r * .15 + 5 * t, z, p.x, p.z, 3); kadraj(c, [x, y, z], [p.x, GEMI.T.kam.bak * .7, p.z], .14 * S.yon, .06, 46); }
  else if (S.tip === 'vapur') { const v = S.v, q = v.t, b = Math.cos(q.yon), s = Math.sin(q.yon), f = 46 - 70 * t * dn, x = q.x + b * f - s * v.e * 58, z = q.z + s * f + b * v.e * 58, y = ust(x, 6 + 5 * t, z, q.x, q.z, 3); kadraj(c, [x, y, z], [q.x, 7, q.z], .08, .04, 44); }
  else { const yk = S.tip === 'yakin', gn = S.tip === 'genis', d = S.d * (yk ? 1.08 - .2 * t * dn : gn ? 1 - .16 * t * dn : 1), a = S.a + S.yon * (yk ? .10 : gn ? .42 : .55) * (t - .5) * dn, x = clamp(m.x + Math.sin(a) * d, G.x0 + 40, G.x1 - 40), z = clamp(m.z + Math.cos(a) * d, G.z0 + 40, G.z1 - 40), y = ust(x, zy + d * (yk ? .30 : gn ? .5 : .34), z, m.x, m.z, 14); kadraj(c, [x, y, z], [m.x, zy + m.h * (yk ? .72 : gn ? .3 : .5), m.z], (yk ? .10 : .16) * S.yon, yk ? 0 : .06, yk ? 24 : 44); }
  c.updateProjectionMatrix();
}
function seyirKapat() {
  const S = O.seyir; if (!S) return; O.seyir = null; O.akan = S.akan; if (!S.akan && S.saat !== null) { O.saat = S.saat; saatYaz(); } if (AYAR.kis === 1) uzakSec(S.kis); document.body.classList.remove('seyir'); $('a_tur')?.setAttribute('aria-pressed', false); ekranAcik(false); clearTimeout(O.ayT); $('altyazi').classList.remove('gor'); for (const k in TUS) TUS[k] = false; if (S.tam && document.fullscreenElement) document.exitFullscreen?.().catch?.(() => {});
  if (D === MARTI) { const c = KAM.position, f = KAM.getWorldDirection(new V3()), x = c.x + f.x * 14, z = c.z + f.z * 14; MARTI.koy(x, Math.max(c.y - 2, 14, zemin(x, z) + 16), z, Math.atan2(-f.x, -f.z)); MARTI.hiz = 26; } else { MARTI.koy(D.p.x + 30, 24, D.p.z + 40, D.yaw); kademe(1); }
  const k = O.kam, uz = KAM.position.distanceTo(D.p); k.yaw = D.yaw; k.pitch = k.roll = 0; k.bq = null; k.bx = k.by = 0; if (uz < 200) { k.gp = KAM.position.clone(); k.gq = KAM.quaternion.clone(); k.gec = 0; } else { k.gec = 1; O.kara = 1; } O.kesme = true; O.yb = O.t + 5; O.elle = -9; FARE.et = FARE.yol = 0; O.dkn = O.t; altyazi('Kumanda sizde', '', 2.4);
}
// Seyir sırasında: ses, tam ekran, saat ve görünüm tuşları çalışır; başka her tuş geziye döndürür
function seyirTus(e) { const f = { KeyM: sesGec, KeyF: tamEkran, KeyT: saatIleri, KeyV: () => stilSec(O.stil + 1) }[e.code]; if (f) { if (e.code === 'KeyF') O.seyir.tam = false; f(); if (e.code === 'KeyT' && !O.stil) { O.akan = true; O.seyir.saat = null; } } else if (!/^(Shift|Control|Alt|Meta|CapsLock|NumLock|ScrollLock|PrintScreen|F\d+$|Volume|Media|Audio)/.test(e.code)) seyirKapat(); }
