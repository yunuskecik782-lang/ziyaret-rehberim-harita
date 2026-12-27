// ─────────────────────────────────────────────────────────────
//  UÇULAN UYL: kuşla bugüne kadar gidilen yol. Yalnızca bu cihazda saklanır (zr.bogaz.yol, metre), kimseyle karşılaştırılmaz
// ─────────────────────────────────────────────────────────────
const UYL = { ek: 0, t: 0, eski: Math.max(0, Math.round(+kayit.al('yol')) || 0) };
// Açık başka sekmenin yazdığı yol silinmesin: kayıt yeniden okunur, yalnızca yeni gidilen eklenir
function yolYaz() { if (UYL.ek < 1) return; const e = Math.max(UYL.eski, Math.round(+kayit.al('yol')) || 0) + UYL.ek; UYL.ek = 0; UYL.eski = e; kayit.yaz('yol', String(Math.round(e))); }
function yolAdim(dt) { if (D !== MARTI || D.kon === 2 || SUZ.q?.tip === 'git') return; UYL.ek += D.hiz * dt * METRE; if ((UYL.t += dt) > 12) { UYL.t = 0; yolYaz(); } }
const yolToplam = () => UYL.eski + UYL.ek;
function yolSoz() { const m = yolToplam(); return m < 50 ? '' : `Bugüne kadar ${m < 1e5 ? mesafe(m) : Math.round(m / 1000).toLocaleString('tr-TR') + ' km'} uçtunuz`; }
addEventListener('pagehide', yolYaz); document.addEventListener('visibilitychange', () => { if (document.hidden) yolYaz(); });
