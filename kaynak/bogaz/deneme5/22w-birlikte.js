// ─────────────────────────────────────────────────────────────
//  DENEME: BİRLİKTE GEZİ
//  Aynı tarayıcının iki penceresi birbirinin kuşunu görür. İnternete hiçbir şey gönderilmez, ad sorulmaz.
//  Gerçek sürümde bu iletiler küçük bir sunucudan geçer; onun için yunus'un masraf onayı gerekir.
// ─────────────────────────────────────────────────────────────
const BRL = { k: null, ben: Math.random().toString(36).slice(2, 8), u: null, s: null, t: 0, gel: -9, e: null };
function birlikteAc(ac = !BRL.k) {
  if (!ac) { BRL.k?.postMessage({ i: BRL.ben, git: 1 }); BRL.k?.close(); BRL.k = null; birlikteGitti(); denYaz(); return; }
  try { BRL.k = new BroadcastChannel('seyir-birlikte-deneme'); } catch (e) { BRL.k = null; BRL.yok = true; denYaz(); return; }
  BRL.k.onmessage = ({ data: m }) => { if (!m || m.i === BRL.ben || BRL.s && BRL.s.i !== m.i && O.t - BRL.gel < 3) return; if (m.git) { if (BRL.s?.i === m.i) birlikteGitti(); return; } if (![m.x, m.y, m.z, m.a, m.h].every(Number.isFinite)) return; const ilk = !BRL.s; BRL.s = m; BRL.gel = O.t; if (ilk) { BRL.u ??= new Ucus(); BRL.u.goster(true); BRL.u.koy(m.x, m.y, m.z, m.a); denYaz(); } };
  denYaz();
}
function birlikteGitti() { BRL.s = null; if (BRL.u) BRL.u.goster(false); if (BRL.e) BRL.e.hidden = true; denYaz(); }
// Arkadaşın yanına: on beş birim arkasına, aynı yöne
function birlikteYanina() { const m = BRL.s; if (!m || D !== MARTI) return; MARTI.koy(m.x + Math.sin(m.a) * 15 + 5, m.y + 2, m.z + Math.cos(m.a) * 15, m.a); MARTI.hiz = m.h; O.kam.yaw = m.a; O.kam.gec = 1; O.kara = .8; O.kesme = true; }
function birlikteAdim(dt) {
  if (!BRL.k) return; const p = MARTI.p; if (O.durum === 'uc' && (BRL.t -= dt) <= 0) { BRL.t = .1; BRL.k.postMessage({ i: BRL.ben, x: +p.x.toFixed(2), y: +p.y.toFixed(2), z: +p.z.toFixed(2), a: +MARTI.yaw.toFixed(3), h: +MARTI.hiz.toFixed(1) }); }
  if (!BRL.s) return; if (O.t - BRL.gel > 6) return birlikteGitti(); const m = BRL.s, u = BRL.u, g = Math.min(.6, O.t - BRL.gel), h = _brl.set(m.x - Math.sin(m.a) * m.h * g, m.y, m.z - Math.cos(m.a) * m.h * g); if (u.p.distanceTo(h) > 90) u.koy(h.x, h.y, h.z, m.a); u.adim(dt, otopilot(u, _brl2.set(h.x - Math.sin(m.a) * 60, h.y, h.z - Math.cos(m.a) * 60), { hiz: m.h })); u.p.lerp(h, 1 - Math.exp(-2.4 * dt));
  if (!BRL.e) { BRL.e = document.createElement('div'); BRL.e.id = 'brlA'; BRL.e.textContent = 'Arkadaşınız'; document.body.append(BRL.e); } _brl.copy(u.p).setY(u.p.y + 3.2).project(KAM); const v = _brl.z < 1 && Math.abs(_brl.x) < 1 && Math.abs(_brl.y) < 1 && !O.tarih; BRL.e.hidden = !v; if (v) BRL.e.style.transform = `translate(-50%,-100%) translate(${((_brl.x * .5 + .5) * innerWidth).toFixed(1)}px,${((.5 - _brl.y * .5) * innerHeight).toFixed(1)}px)`;
}
const _brl = new V3(), _brl2 = new V3(), _adimAsil = adim; adim = dt => { const r = _adimAsil(dt); birlikteAdim(dt); return r; }; addEventListener('pagehide', () => BRL.k?.postMessage({ i: BRL.ben, git: 1 }));
