// ─────────────────────────────────────────────────────────────
//  MOLA: solda liste, sağda şehir. Oklarla gezilir, Enter seçer, Esc geziye döndürür. Ayarlar ikinci sayfadadır
// ─────────────────────────────────────────────────────────────
function molaSayfa(ayar) { $('molA').hidden = ayar; $('molB').hidden = !ayar; if (ayar) { $('molB').scrollTop = 0; saatYaz(); havaYaz(); $('krtB').setAttribute('aria-pressed', kayit.al('kart') !== '0'); } $(ayar ? 'molG' : 'molS').focus({ preventScroll: true }); }
function molaAc() { yolYaz(); $('molY').textContent = yolSoz(); $('molA').hidden = false; $('molB').hidden = true; $('molA').scrollTop = 0; $('hatB2').hidden = !kusta(); $('molH').hidden = O.mod === 'harita'; $('devam').focus({ preventScroll: true }); }
const molaSatir = () => [...$('molL').children].filter(e => !e.hidden);
// Listedeyken oklar satırlar arasında gezer; Ayarlar'da Esc listeye döndürür
function molaTus(e) {
  const c = document.body.classList; if (!c.contains('dur') || c.contains('kay') || c.contains('dnm') || O.durum !== 'uc') return; if (!$('molB').hidden) { if (e.code === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); molaSayfa(false); } return; }
  const L = molaSatir(), i = L.indexOf(document.activeElement), n = { ArrowDown: i + 1, ArrowUp: i < 0 ? L.length - 1 : i - 1 + L.length, Home: 0, End: L.length - 1 }[e.code]; if (n === undefined || e.metaKey || e.ctrlKey || e.altKey) return; e.preventDefault(); e.stopImmediatePropagation(); L[n % L.length].focus();
}
// Ayarlar bölümlere ayrılır; ok tuşları bölüm değiştirir. Son bakılan bölüm gezi boyunca açık kalır
function ayarBolum(n, odak) { [...$('skmL').children].forEach((b, i) => { b.setAttribute('aria-selected', i === n); b.tabIndex = i === n ? 0 : -1; if (i === n && odak) b.focus({ preventScroll: true }); if (i === n) b.scrollIntoView?.({ block: 'nearest', inline: 'nearest' }); }); $$('.skP').forEach((e, i) => { e.hidden = i !== n; }); $('molB').scrollTop = 0; }
function ayarAc() { if (O.durum !== 'uc' || O.tarih) return; duraklat(true); if (O.dur) molaSayfa(true); }
function molaKur() {
  $$('.skP').forEach((e, i) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = e.dataset.ad; e.id = 'skP' + i; b.setAttribute('aria-controls', e.id); e.setAttribute('role', 'tabpanel'); e.setAttribute('aria-label', e.dataset.ad); b.onclick = () => ayarBolum(i); $('skmL').append(b); }); ayarBolum(0);
  $('skmL').addEventListener('keydown', e => { const n = { ArrowRight: 1, ArrowLeft: -1 }[e.code]; if (!n) return; e.preventDefault(); const L = $('skmL').children, i = [...L].findIndex(b => b.tabIndex === 0); ayarBolum((i + n + L.length) % L.length, true); });
  $('molSes').onclick = sesGec; $('krtB').onclick = () => { CUBUK.kartlar.yap(); $('krtB').setAttribute('aria-pressed', kayit.al('kart') !== '0'); }; $('cubB').onclick = () => { duraklat(false); ucPanel(true); $('ucB').click(); };
  addEventListener('keydown', molaTus, true); for (const e of $('molL').children) e.addEventListener('pointermove', q => { if (q.pointerType === 'mouse' && document.activeElement !== e) e.focus({ preventScroll: true }); });
  $('molS').onclick = () => molaSayfa(true); $('molG').onclick = () => molaSayfa(false); $('molH').onclick = () => { duraklat(false); if (O.mod !== 'harita') modSec('harita'); }; $('hatB2').onclick = () => { duraklat(false); hatAc(); };
}
