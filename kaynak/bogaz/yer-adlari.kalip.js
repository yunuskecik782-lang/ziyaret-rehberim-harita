// ─────────────────────────────────────────────────────────────
//  YAKLAŞINCA ADI GÖRÜNEN YERLER: İstanbul'un her yanındaki tarihî camiler ve yapılar
//  Bu dosya yer-adlari.py ile üretilir, elle değiştirilmez. Yerler rehberden (veri/rehber.json) ve OpenStreetMap'ten (veri/havuz.json).
//  Satır: ad | simge | öncelik | enlem × 1e5 | boylam × 1e5 | açıklama
// ─────────────────────────────────────────────────────────────
const YAD = { L: [], H: [], yk: [], x: 1e9, z: 1e9, t: -9 }, YAD_V = `@@YERLER@@`;
// Haritadaki ve güzergâhlardaki yerler uçarken zaten yazılı: aynı yapı iki kez yazılmaz. H: “Nereye gidelim?” haritasında yaklaşınca çıkanlar
function yadKur() {
  const say = a => a.toLocaleLowerCase('tr').replace(/[^a-zçğıöşüâîû]/g, ''), li = L => L.map(m => [m.x, m.z, say(m.ad)]), A = li(MEKAN), B = li(REHBER.ad), ayni = (L, x, z, k) => L.some(q => { const d = Math.hypot(q[0] - x, q[1] - z); return d < 26 || d < 260 && (q[2].includes(k) || k.includes(q[2])); });
  for (const s of YAD_V.split('\n')) {
    const [ad, smg, o, la, lo, soz] = s.split('|'), [x, z] = LL(la / 1e5, lo / 1e5), k = say(ad); if (ayni(A, x, z, k)) continue;
    const m = { ad, soz, smg, x, z, y: Math.max(0, yuk(x, z)) + 22, h: 22, on: +o ? 3.4 : 2.4, yad: +o ? 860 : 620, dgm: { get title() { return O.mod === 'gemi' ? gemiGitmez(m) : ''; }, get disabled() { return !!this.title; } } }; YAD.H.push(m); if (!ayni(B, x, z, k)) YAD.L.push(m);
  }
  ANIT.ad = ANIT.ad.filter(a => !YAD.L.some(m => Math.hypot(m.x - a.x, m.z - a.z) < 22));
}
const yadHazir = () => YAD.L.length || (REHBER.R.length || O.t > 20) && (yadKur(), true);
// Çevredekiler ayrı tutulur; yazının yüksekliği, yapı yüklendikten sonra damdan ölçülür
function yadYakin(C) {
  if (!yadHazir() || Math.hypot(YAD.x - C.x, YAD.z - C.z) < 90 && O.t - YAD.t < 3) return YAD.yk; YAD.x = C.x; YAD.z = C.z; YAD.t = O.t;
  YAD.yk = YAD.L.filter(m => Math.hypot(m.x - C.x, m.z - C.z) < 1000);
  for (const m of YAD.yk) { const y = Math.max(0, yuk(m.x, m.z)); let t = y; for (const [a, b] of [[0, 0], [8, 0], [-8, 0], [0, 8], [0, -8]]) t = Math.max(t, engel(m.x + a, m.z + b)); m.h = Math.max(12, t + 8 - y); m.y = y + m.h; }
  return YAD.yk;
}
const yadHarita = k => k > .13 && yadHazir() ? YAD.H.filter(m => k > .26 || m.on > 3) : [];
