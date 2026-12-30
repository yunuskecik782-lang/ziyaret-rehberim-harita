// ─────────────────────────────────────────────────────────────
//  TAM EKRAN: Esc bir kez basılınca Mola menüsü açılır ve tam ekran kalır, menü açıkken yeniden basılınca tam ekrandan çıkılır
//  Tarayıcı Esc'i normalde kendisi kullanır. Safari 26.4 ve Firefox 151 tuşu isteğin içindeki keyboardLock ile, Chrome ve Edge
//  navigator.keyboard.lock ile sayfaya bırakır; hepsinde Esc'e basılı tutmak yine çıkarır. Eski tarayıcıda ilk Esc tam ekrandan çıkar, menü yine açılır
// ─────────────────────────────────────────────────────────────
const TAM = { ust: null, var: false, biz: false, mola: -1e9, son: -1e9 }; // ust: gezi site sayfasının içindeyse o sayfanın belgesi · biz: çıkışı biz istedik · mola: menüyü fare kilidinin çözülmesi açtıysa ne zaman · son: son geçişin anı
try { if (parent !== window && parent.document) TAM.ust = parent.document; } catch (e) {}
// Tam ekrandaki belge: gezinin kendisi ya da onu çerçeveleyen sayfa
const tamBelge = () => document.fullscreenElement ? document : TAM.ust?.fullscreenElement?.contains(window.frameElement) ? TAM.ust : null;
const tamTus = () => (TAM.ust?.defaultView || window).navigator.keyboard;
function tamAc(e = document.documentElement) { tamTus()?.lock?.(['Escape'])?.catch?.(() => {}); /* tam ekran açılırken basılan Esc de sayfaya gelsin */ const iste = o => e.requestFullscreen(o) || Promise.resolve(); return iste({ navigationUI: 'hide', keyboardLock: 'browser' }).catch(h => { if (h?.name === 'TypeError') return iste({ navigationUI: 'hide' }); throw h; }); }
function tamCik() { const b = tamBelge(); if (!b) return; TAM.biz = true; b.exitFullscreen?.()?.catch?.(() => { TAM.biz = false; }); }
function tamEkran() { try { if (tamBelge()) tamCik(); else tamAc().catch(() => {}); } catch (e) {} }
function tamYaz() { const v = !!tamBelge(); $('molE').textContent = v ? 'tam ekrandan çık' : 'devam et'; }
// Olay hem gezinin hem çerçeveleyen sayfanın belgesinden gelir. Yavaş cihazda açılış ve kapanış tek olayda birleşebilir: ikisi arasında bilgi gelmediyse kapanış yine işlenir
function tamDegis(e) {
  const v = !!tamBelge(), an = performance.now(); if (v === TAM.var && (v || !e || an - TAM.son < 800)) return; TAM.var = v; TAM.son = an; tamYaz(); const K = tamTus();
  if (v) { K?.lock?.(['Escape'])?.catch?.(() => {}); return; } K?.unlock?.(); const biz = TAM.biz; TAM.biz = false;
  if (O.seyir) { if (O.seyir.tam) { O.seyir.tam = false; seyirKapat(); } return; } // seyir modu tam ekranı kendisi açtıysa ikisi birlikte biter
  const c = document.body.classList; if (biz || O.durum !== 'uc' || O.dur || O.foto || O.oda || O.olc || O.tarih || ['hrt', 'kes', 'olc', 'kay'].some(k => c.contains(k))) return; duraklat(true); TAM.mola = performance.now();
}
function tamDinle() {
  document.addEventListener('fullscreenchange', tamDegis); TAM.ust?.addEventListener('fullscreenchange', tamDegis); if (TAM.ust) { addEventListener('pagehide', () => TAM.ust.removeEventListener('fullscreenchange', tamDegis)); addEventListener('pageshow', () => TAM.ust.addEventListener('fullscreenchange', tamDegis)); } tamDegis();
  window.zrTam = tamAc; // site sayfasındaki "Tam ekran" düğmesi de aynı yolu kullanır
  addEventListener('keydown', e => {
    if (e.code !== 'Escape' || !tamBelge()) return; e.preventDefault(); if (e.repeat) return e.stopImmediatePropagation(); // Safari tam ekranda kalmak için preventDefault bekler
    const c = document.body.classList; if (O.yedek || c.contains('yukle') || O.durum === 'giris' && !c.contains('kay')) { e.stopImmediatePropagation(); tamCik(); }
  }, true);
}
