// ─────────────────────────────────────────────────────────────
//  GİRDİ: klavye, fare, dokunma ve oyun kolu tek bir komuta çevrilir
//  Konmuş kuş: W yürü · Shift koş · A D dön · Boşluk havalan
//  Martı:  W ya da ↑ ileri · A D ya da ← → dön · S ya da ↓ havada dur, basılı tut: alçal ve kon · Boşluk yüksel · Shift dal · Q havada dur · fare: baktığın yöne uç
//  Gemi:   W S ya da ↑ ↓ makine kolu (kademe kademe) · A D dümen · Boşluk tam yol · Q dur
// ─────────────────────────────────────────────────────────────
const TUS = {}; const FARE = { x: 0, y: 0, kilit: false, sol: false, sag: false, konum: false, et: 0, yol: 0 }; const DOK = { x: 0, y: 0, kanat: false, dal: false, bak: false, var: false };
const kayit = { al(k) { try { return localStorage.getItem('zr.bogaz.' + k); } catch (e) { return null; } }, yaz(k, v) { try { localStorage.setItem('zr.bogaz.' + k, v); return true; } catch (e) { return false; } } };
let KILIT = kayit.al('kilit') === '1', TERS = kayit.al('ters') === '1', HASSAS = clamp(+kayit.al('hassas') || 1, .4, 1.8), oyunKolu = !!navigator.getGamepads, kolSes = false, kolT = false, kolD = 0, kolU = false;
// Gömülü sayfalarda oyun kolu yasak olabilir: ilk hatada bir daha sorulmaz
function kollar() { if (!oyunKolu) return []; try { return navigator.getGamepads() || []; } catch (e) { oyunKolu = false; return []; } }
// Makine kolu: -1 tornistan, 0 dur, 1 ağır yol, 2 yarım yol, 3 yol, 4 tam yol
const KADEME = [['Tornistan', -.6], ['Dur', 0], ['Ağır yol', .3], ['Yarım yol', .55], ['Yol', .8], ['Tam yol', 1]];
function kademe(k) { k = clamp(Math.round(k), -1, 4); if (k === O.kademe) return; O.kademe = k; SES?.tik?.(); kolYaz(); }
const kolAdlari = () => GEMI.T.kurekli ? KUREK_AD : GEMI.T.yelkenli ? YELKEN_AD : KADEME.map(q => q[0]);
function kolYaz() { const k = O.kademe ?? 0, y = $('kolS'); if (!y) return; $('kolA').textContent = kolAdlari()[k + 1]; for (const e of $$('#kolS button')) e.setAttribute('aria-pressed', +e.dataset.k === k); }
const olu = (v, d) => { const a = Math.abs(v); return a < d ? 0 : Math.sign(v) * Math.min(1, (a - d) / (1 - d)); };
function girdi(dt) {
  const t = k => TUS[k] ? 1 : 0, gemi = O.mod === 'gemi', ts = TERS ? -1 : 1; let x = t('KeyD') + t('ArrowRight') - t('KeyA') - t('ArrowLeft'), y = 0, kanat = false, dal = false, fren = false, yere = 0, yuru = 0, kosu = 0;
  if (gemi) { y = KADEME[(O.kademe ?? 0) + 1][1]; if (TUS.Space || DOK.kanat) { kanat = true; y = 1; } x += DOK.x; }
  else {
    kanat = !!((TUS.KeyW || TUS.ArrowUp) && D.kon !== 1 || FARE.sol || DOK.kanat); /* inerken erken basılan W inişi bozmaz */ const s = !COCUK.ac && (TUS.KeyS || TUS.ArrowDown); O.sT = s ? (O.sT || 0) + dt : 0; if (s && !O.foto && !(O.gezi && !O.gezi.serbest)) { if (!O.aski) FARE.et = FARE.yol = 0; O.aski = 1; } yere = O.sT > .28 || DOK.dal && D.irt < 26 ? 1 : 0; fren = !!(s || yere || TUS.KeyQ); dal = !yere && !!(TUS.ShiftLeft || TUS.ShiftRight || DOK.dal); if (D.kon === 2) { yuru = Math.max(TUS.KeyW || TUS.ArrowUp ? 1 : 0, sat(olu(DOK.y, .15) * 1.2)); kosu = TUS.ShiftLeft || TUS.ShiftRight || DOK.y > .92 ? 1 : 0; kanat = !!(FARE.sol || DOK.kanat); } /* konmuş kuş W ile yürür */ if (TUS.Space) { y = Math.max(y, .85); kanat = true; }
    // fare: imlecin ortadan uzaklığı kadar döner; klavyeyle yön verilince fare susar, oynatılınca geri gelir
    if (x || y || D.kon) { FARE.et = 0; FARE.yol = 0; } // konmuş kuş farenin peşinden dönmez
     else if (FARE.yol > 26) FARE.et = damp(FARE.et, 1, 6, dt);
    if (FARE.kilit) { const s = Math.exp(-dt * .9); FARE.x *= s; FARE.y *= s; } const acik = FARE.kilit || FARE.konum && !FARE.ust && !FARE.sag, e = acik ? FARE.et : 0; FARE.gx = damp(FARE.gx || 0, FARE.x * e, 9, dt); FARE.gy = damp(FARE.gy || 0, FARE.y * e, 9, dt);
    x += clamp(olu(FARE.gx, .07) * 1.25 * HASSAS, -1, 1) + DOK.x; y += (clamp(olu(FARE.gy, .07) * 1.25 * HASSAS, -1, 1) + DOK.y) * ts;
  }
  for (const p of kollar()) if (p && p.connected) {
    const o = a => olu(a || 0, .13), b = i => !!p.buttons[i]?.pressed; x += o(p.axes[0]);
    if (gemi) { const a = -o(p.axes[1]); if (a) y = a; const d = (b(12) || b(7) ? 1 : 0) - (b(13) || b(6) ? 1 : 0); if (d && d !== kolD) kademe((O.kademe ?? 0) + d); kolD = d; }
    else { if (D.kon === 2) { yuru = Math.max(yuru, sat(-o(p.axes[1]))); if (b(6) || b(10)) kosu = 1; } y -= o(p.axes[1]) * ts; kanat ||= b(0) || b(7); dal ||= b(6); fren ||= b(4) || b(1); if (b(1)) yere = 1; }
    const rx = o(p.axes[2]), ry = o(p.axes[3]); if (rx || ry) { O.kam.bx += rx * dt * 2.6; O.kam.by += ry * dt * 1.6; O.bakT = O.t; }
    if (b(3) && !kolSes) kukret(); kolSes = b(3); if (b(5) && !kolT && !gemi) takla(); kolT = b(5); if (b(2) && !kolU) kameraGec(); kolU = b(2); break;
  }
  x = clamp(x, -1, 1); y = clamp(y, -1, 1); if (Math.abs(x) > .06 || !gemi && (Math.abs(y) > .06 || kanat || dal || fren)) O.elle = O.t;
  return { x: Math.sign(x) * Math.pow(Math.abs(x), 1.3), y: gemi ? y : Math.sign(y) * Math.pow(Math.abs(y), 1.25), kanat, dal, fren, in: yere, yuru, kosu };
}
