// ─────────────────────────────────────────────────────────────
//  IŞIK: sabah, gündüz, gün batımı, gece ve ışıklı gece tek sırada. Mola, Ayarlar, Görünüm ve ··· aynı sırayı gösterir (.isikS)
// ─────────────────────────────────────────────────────────────
const ISIKLAR = [['sabah', 'Sabah', 8.7], ['gunduz', 'Gündüz', 12.6], ['batim', 'Gün batımı', 18.9], ['gece', 'Gece', 22.5], ['isikli', 'Işıklı gece']];
// Işıklı gecede ya da harita katmanında saat sabittir; saate dokunan ziyaretçi gerçekçi görünüme döner
function gercegeDon() { if (!O.stil) return; stilSec(0, true); kayit.yaz('stil', '0'); if (O.dur) isikHemen(); }
function isikHemen() { O.kara = 0; ciz(0, odakYer()); } // molada kareler durur: değişen ışık bir kez çizilir
function isikVer(k) {
  const q = ISIKLAR.find(e => e[0] === k); if (!q) return; if (q[2] === undefined) { if (O.stil !== 2) { stilSec(2, O.dur || molaDisi()); kayit.yaz('stil', '2'); } if (O.dur) { zamanAdim(0); isikHemen(); } return; }
  gercegeDon(); O.akan = false; O.saat = q[2]; saatYaz(); if (O.dur) O.kesme = true;
}
const molaDisi = () => !$('gorP').hidden || !$('ucP').hidden; // kutu açıkken alt yazı görünmez, boşuna yazılmaz
const isikSimdi = () => { if (O.stil) return O.stil === 2 ? 'isikli' : ''; const h = (O.saat + 24) % 24; return h >= 19.75 || h < 5.6 ? 'gece' : h < 10.5 ? 'sabah' : h < 17.6 ? 'gunduz' : 'batim'; };
let isikDug = null;
function isikYaz() { const s = isikSimdi(); if (isikDug === s) return; isikDug = s; for (const b of $$('.isikS button')) b.setAttribute('aria-pressed', b.dataset.i === s); }
function isikDiz(e) { for (const [k, ad] of ISIKLAR) { const b = document.createElement('button'); b.type = 'button'; b.dataset.i = k; b.innerHTML = '<i></i><span></span>'; b.lastElementChild.textContent = ad; b.setAttribute('aria-pressed', k === isikSimdi()); b.onclick = q => { if (!klavyeyle(q)) b.blur(); isikVer(k); }; e.append(b); } }
function isikKur() { for (const e of $$('.isikS')) if (!e.childElementCount) isikDiz(e); isikDug = null; isikYaz(); }
