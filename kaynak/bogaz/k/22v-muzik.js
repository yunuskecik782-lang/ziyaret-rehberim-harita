// ─────────────────────────────────────────────────────────────
//  MÜZİK SEÇİMİ: duraklatma ekranındaki parça ve düzey ayarı
// ─────────────────────────────────────────────────────────────
// Arka plan müziği: hepsi bu proje için bestelendi (kaynak/bogaz/muzik/). İlki açılışta iner, ötekiler seçilince
const MUZIK = [{ k: 'muzik', ad: 'Boğaz’da sabah' }, { k: 'halic', ad: 'Haliç’te akşam' }, { k: 'kanat', ad: 'Kanat sesi' }, { k: 'fener', ad: 'Gece feneri' }, { k: '', ad: 'Müziksiz' }].filter(m => !m.k || window.SEYIR_VERI?.[m.k]);
const MZK = { no: clamp(MUZIK.findIndex(m => (m.k || 'yok') === kayit.al('muzik')), 0, MUZIK.length - 1), son: 0, duzey: clamp(+(kayit.al('muzikses') ?? 1), 0, 1.6) };
async function muzikSec(n) {
  if (n === MZK.no) return; if (MUZIK[MZK.no].k) MZK.son = MZK.no; MZK.no = n; kayit.yaz('muzik', MUZIK[n].k || 'yok'); muzikYaz(); if (!SES) return; if (MUZIK[n].k && !SES.acik) sesGec();
  $('mzA').textContent = MUZIK[n].k ? 'Parça hazırlanıyor.' : ''; const o = await SES.muzikAc(); if (MZK.no === n) { MZK.hata = !o; muzikYaz(); }
}
const muzikGec = () => muzikSec(MUZIK[MZK.no].k ? MUZIK.length - 1 : MZK.son);
function muzikYaz() { MZK.y?.(); const m = MUZIK[MZK.no]; $('mzA').textContent = MZK.hata ? 'Bu parça indirilemedi. Bağlantınızı denetleyip yeniden seçin.' : m.k ? '' : 'Yalnızca deniz, rüzgâr, kuş ve şehir sesleri duyulur.'; $('mzD').disabled = !m.k; }
function muzikKur() {
  MZK.y = dilimKur('mzS', MUZIK, () => MZK.no, n => { if (MZK.hata) { MZK.hata = false; MZK.no = -1; } muzikSec(n); }); const d = $('mzD'); d.value = MZK.duzey; d.oninput = () => { MZK.duzey = +d.value; kayit.yaz('muzikses', d.value); SES?.mz.gain.setTargetAtTime(.5 * MZK.duzey, SES.C.currentTime, .05); }; muzikYaz();
}
