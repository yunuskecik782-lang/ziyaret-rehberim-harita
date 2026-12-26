// ─────────────────────────────────────────────────────────────
//  HARİTAYI ÇEVİRME: köşedeki halka tutulup çevrilir; okları adım adım, basılı tutunca sürekli döndürür, ortası kuzeye çevirir
// ─────────────────────────────────────────────────────────────
const CEV = { e: null, s: null, a: 9e9 };
// Bir adım: izometrikte köşeden köşeye, ötekinde yarım çeyrek. Harita ara yöndeyse sıradaki düzgün yöne oturur. yon 1: saat yönü
function cevirAdimla(yon) { const s = D.izo ? PI / 2 : PI / 4, o = D.izo ? PI / 4 : 0, k = (D.h.a - o) / s; D.h.a = o + s * (yon > 0 ? Math.floor(k + 1.05) : Math.ceil(k - 1.05)); D.yk = 4.5; }
function cevirKuzey() { D.h.a = D.y.a + angDiff(D.y.a, D.izo ? PI / 4 : 0); D.yk = 4.5; }
const cevirYap = b => { O.elle = O.t; b.dataset.y === '0' ? cevirKuzey() : cevirAdimla(+b.dataset.y); };
function cevirKur() {
  const E = CEV.e = $('cevir'); CEV.g = E.querySelector('svg');
  const yer = e => { const r = E.getBoundingClientRect(); return [e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2]; };
  E.addEventListener('pointerdown', e => { if (e.button || CEV.s || !D.harita || O.dur) return; e.preventDefault(); try { E.setPointerCapture(e.pointerId); } catch (h) {} const [x, y] = yer(e); CEV.s = { no: e.pointerId, x, y, yol: 0, sure: 0, b: e.target.closest?.('button') }; E.classList.add('tut'); turBirak(); });
  E.addEventListener('pointermove', e => { const s = CEV.s; if (s?.no !== e.pointerId) return; const [x, y] = yer(e), mx = x - s.x, my = y - s.y; s.yol += Math.hypot(mx, my); if (s.yol > 7 && !s.surekli) D.don((s.x * my - s.y * mx) / Math.max(x * x + y * y, 900), 0); s.x = x; s.y = y; O.elle = O.t; });
  const son = e => { const s = CEV.s; if (s?.no !== e.pointerId) return; CEV.s = null; E.classList.remove('tut'); if (e.type === 'pointerup' && s.b && s.yol <= 7 && !s.surekli && D.harita) cevirYap(s.b); };
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) E.addEventListener(t, son);
  for (const b of E.querySelectorAll('button')) b.onclick = e => { if (!e.detail && D.harita) cevirYap(b); }; // klavyeden; fare ve parmak yukarıda
}
function turBirak() { if (O.tur) { O.tur = null; $('a_tur')?.setAttribute('aria-pressed', false); } }
function cevirAdim(dt) {
  if (!D.harita) { if (CEV.s) { CEV.s = null; CEV.e.classList.remove('tut'); } return; } const s = CEV.s, y = +s?.b?.dataset.y; if (y && s.yol <= 7 && (s.sure += dt) > .38) { s.surekli = 1; D.don(y * 1.25 * dt, 0); O.elle = O.t; }
  if (Math.abs(D.y.a - CEV.a) > .003) { CEV.a = D.y.a; CEV.g.style.setProperty('--a', (CEV.a % TAU).toFixed(3) + 'rad'); }
}
