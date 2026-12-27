// ─────────────────────────────────────────────────────────────
//  MOLA: solda liste, sağda şehir. Oklarla gezilir, Enter seçer, Esc geziye döndürür. Ayarlar ikinci sayfadadır
// ─────────────────────────────────────────────────────────────
function molaSayfa(ayar) { $('molA').hidden = ayar; $('molB').hidden = !ayar; if (ayar) $('molB').scrollTop = 0; $(ayar ? 'molG' : 'molS').focus({ preventScroll: true }); }
function molaAc() { yolYaz(); $('molY').textContent = yolSoz(); $('molA').hidden = false; $('molB').hidden = true; $('molA').scrollTop = 0; $('hatB2').hidden = !kusta(); $('molH').hidden = O.mod === 'harita'; $('devam').focus({ preventScroll: true }); }
const molaSatir = () => [...$('molL').children].filter(e => !e.hidden);
// Listedeyken oklar satırlar arasında gezer; Ayarlar'da Esc listeye döndürür
function molaTus(e) {
  const c = document.body.classList; if (!c.contains('dur') || c.contains('kay') || O.durum !== 'uc') return; if (!$('molB').hidden) { if (e.code === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); molaSayfa(false); } return; }
  const L = molaSatir(), i = L.indexOf(document.activeElement), n = { ArrowDown: i + 1, ArrowUp: i < 0 ? L.length - 1 : i - 1 + L.length, Home: 0, End: L.length - 1 }[e.code]; if (n === undefined || e.metaKey || e.ctrlKey || e.altKey) return; e.preventDefault(); e.stopImmediatePropagation(); L[n % L.length].focus();
}
function molaKur() {
  addEventListener('keydown', molaTus, true); for (const e of $('molL').children) e.addEventListener('pointermove', q => { if (q.pointerType === 'mouse' && document.activeElement !== e) e.focus({ preventScroll: true }); });
  $('molS').onclick = () => molaSayfa(true); $('molG').onclick = () => molaSayfa(false); $('molH').onclick = () => { duraklat(false); if (O.mod !== 'harita') modSec('harita'); }; $('hatB2').onclick = () => { duraklat(false); hatAc(); };
}
