// ─────────────────────────────────────────────────────────────
//  TEMEL: matematik, rastgelelik, gürültü
// ─────────────────────────────────────────────────────────────
const { Vector2: V2, Vector3: V3, Vector4: V4, Matrix4: M4, Quaternion: Quat } = THREE;
let R, SAHNE, KAM;                                  // çizici, sahne, kamera
const PI = Math.PI, TAU = PI * 2;
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const sat = x => x < 0 ? 0 : x > 1 ? 1 : x;
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = sat((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
const angDiff = (a, b) => { let d = (b - a) % TAU; if (d > PI) d -= TAU; if (d < -PI) d += TAU; return d; };
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hash2(ix, iy) { let h = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; }
function vnoise(x, y) {
  const ix = Math.floor(x), iy = Math.floor(y); let fx = x - ix, fy = y - iy;
  fx = fx * fx * fx * (fx * (fx * 6 - 15) + 10); fy = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
  const a = hash2(ix, iy), b = hash2(ix + 1, iy), c = hash2(ix, iy + 1), d = hash2(ix + 1, iy + 1);
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
}
function fbm(x, y, o = 4) { let s = 0, a = .5, n = 0; for (let i = 0; i < o; i++) { s += a * vnoise(x, y); n += a; a *= .5; const t = x * 1.6 - y * 1.2; y = x * 1.2 + y * 1.6; x = t + 7.3; } return s / n; }

// Kalite: 0 düşük · 1 orta · 2 yüksek · 3 ultra
const QS = new URLSearchParams(location.search);
const KALITE = [
  { ad: 'Düşük',  pr: .62, msaa: 0, sh: 1024, fft: 128, bulut: .30, bAdim: 44, yans: .30, evMenzil: .34, agac: .35, sis: 8,  suHalka: 140, suDilim: 180 },
  { ad: 'Orta',   pr: .82, msaa: 2, sh: 1536, fft: 128, bulut: .38, bAdim: 60, yans: .40, evMenzil: .56, agac: .6,  sis: 12, suHalka: 220, suDilim: 300 },
  { ad: 'Yüksek', pr: 1,   msaa: 4, sh: 2048, fft: 256, bulut: .58, bAdim: 96, yans: .50, evMenzil: 1,   agac: 1,   sis: 18, suHalka: 280, suDilim: 400 },
  { ad: 'Ultra',  pr: 1,   msaa: 4, sh: 3072, fft: 256, bulut: .75, bAdim: 128, yans: .75, evMenzil: 1.5, agac: 1,  sis: 26, suHalka: 320, suDilim: 480 },
];
let EKRAN_KARTI = '';
function kaliteSec() { // ekran kartına bakıp güvenli bir başlangıç seçer; oyun içinde değiştirilebilir
  try { if (matchMedia('(pointer:coarse)').matches) return 0; const g = document.createElement('canvas').getContext('webgl2'), e = g.getExtension('WEBGL_debug_renderer_info'), a = String(g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER)); g.getExtension('WEBGL_lose_context')?.loseContext(); EKRAN_KARTI = (a.match(/(Apple [^,)(]*|(NVIDIA|GeForce|AMD|Radeon|Intel)[^,(]*)/i)?.[0] || a).replace(/ANGLE Metal Renderer:|Direct3D.*|OpenGL.*/g, '').trim().slice(0, 40); if (/swiftshader|llvmpipe|basic render|mali|adreno|powervr/i.test(a)) return 0; return /nvidia|geforce|radeon (rx|pro)|apple m\d+ (pro|max|ultra)/i.test(a) ? 2 : 1; } catch (e) { return 1; }
}
let kaliteNo = kaliteSec();
try { const k = QS.get('q') ?? localStorage.getItem('zr.bogaz.kalite'); if (k !== null && KALITE[+k]) kaliteNo = +k; } catch (e) {}
const Q = KALITE[kaliteNo];
const HAFIF = kaliteNo < 2; // düşük ve orta: bulut iki karede bir, sis daha seyrek, hareket bulanıklığı yok
