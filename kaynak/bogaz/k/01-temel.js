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
const hip = (a, b, c = 0) => Math.sqrt(a * a + b * b + c * c); // Math.hypot'un karesi alınan hâli: aynı sonuç, kare içinde binlerce kez çağrıldığı için çok daha ucuz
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
  { ad: 'Düşük',  pr: .62, msaa: 0, sh: 1024, fft: 128, bulut: .30, bAdim: 58, yans: .30, evMenzil: .34, agac: .35, sis: 8,  suHalka: 140, suDilim: 180 },
  { ad: 'Orta',   pr: .82, msaa: 2, sh: 1536, fft: 128, bulut: .38, bAdim: 60, yans: .40, evMenzil: .56, agac: .6,  sis: 12, suHalka: 220, suDilim: 300 },
  { ad: 'Yüksek', pr: 1,   msaa: 4, sh: 2048, fft: 256, bulut: .58, bAdim: 96, yans: .50, evMenzil: 1,   agac: 1,   sis: 18, kose: 9, suHalka: 280, suDilim: 400 },
  { ad: 'Ultra',  pr: 1,   msaa: 4, sh: 3072, fft: 256, bulut: .75, bAdim: 128, yans: .75, evMenzil: 1.5, agac: 1,  sis: 26, kose: 14, suHalka: 320, suDilim: 480 },
];
let EKRAN_KARTI = '', GUC = 0, YAZILIM = false;
const sakla = { al(k) { try { return localStorage.getItem('zr.bogaz.' + k); } catch (e) { return null; } }, yaz(k, v) { try { localStorage.setItem('zr.bogaz.' + k, v); } catch (e) { /* gizli pencere */ } } };
// Ekran kartının gerçek hızı, saniyede milyar işlem: küçük bir yüzeye uzun bir hesap çizdirip süresini ölçer. Kartın adı güvenilir değildir (Safari her Mac'te yalnız "Apple GPU" der).
// Tarayıcı saati milisaniyeye yuvarladığı için iş, en az 12 ms sürene kadar ikiye katlanır; bu sırada kart da uyanır.
function gucOlc(g) {
  const p = g.createProgram(); for (const [t, m] of [[g.VERTEX_SHADER, 'void main(){gl_Position=vec4(vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.,0.,1.);}'], [g.FRAGMENT_SHADER, 'precision highp float;out vec4 o;void main(){vec4 a=fract(gl_FragCoord.xyxy*.013),b=a.wzyx*.6;for(int i=0;i<128;i++){a=a*b+vec4(.1);b=b*vec4(.7)+a.yzwx*vec4(.2);}o=a+b;}']]) { const s = g.createShader(t); g.shaderSource(s, '#version 300 es\n' + m); g.compileShader(s); g.attachShader(p, s); }
  g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) return 0; const N = 256, x = g.createTexture(); g.bindTexture(g.TEXTURE_2D, x); g.texStorage2D(g.TEXTURE_2D, 1, g.RGBA8, N, N); g.bindFramebuffer(g.FRAMEBUFFER, g.createFramebuffer()); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, x, 0); g.viewport(0, 0, N, N); g.useProgram(p);
  const c = new Uint8Array(4), sure = n => { const t = performance.now(); for (let i = 0; i < n; i++) g.drawArrays(g.TRIANGLES, 0, 3); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, c); return performance.now() - t; };
  sure(1); const bos = Math.min(sure(0), sure(0)); let n = 1, t = sure(1); while (t < 12 && n < 512) t = sure(n *= 2); for (let i = 0; i < 2 && t < 60; i++) t = Math.min(t, sure(n));
  return Math.round(N * N * 128 * 16 * n / Math.max(t - bos, .5) / 1e6);
}
function kaliteSec() { // güvenli bir başlangıç seçer; ziyaretçinin kendi seçimi her zaman öne geçer
  try { const tel = matchMedia('(pointer:coarse)').matches, g = document.createElement('canvas').getContext('webgl2', { powerPreference: 'high-performance' }), e = g.getExtension('WEBGL_debug_renderer_info'), a = String(g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER)); YAZILIM = /swiftshader|llvmpipe|basic render|software/i.test(a); EKRAN_KARTI = (a.match(/(Apple [^,)(]*|(NVIDIA|GeForce|AMD|Radeon|Intel)[^,(]*)/i)?.[0] || a).replace(/ANGLE Metal Renderer:|Direct3D.*|OpenGL.*/g, '').trim().slice(0, 40); if (!YAZILIM && QS.get('q') === null) { const o = (sakla.al('guc') || '').split('|'); if (o[1] === EKRAN_KARTI && Date.now() - o[2] < 12096e5) GUC = +o[0]; else { GUC = gucOlc(g); if (GUC > (tel ? 100 : 1200)) sakla.yaz('guc', `${GUC}|${EKRAN_KARTI}|${Date.now()}`); } }
    g.getExtension('WEBGL_lose_context')?.loseContext(); if (tel || YAZILIM || /mali|adreno|powervr/i.test(a)) return 0; const guclu = /nvidia|geforce|radeon (rx|pro)|apple m\d+ (pro|max|ultra)/i.test(a); if (!GUC) return guclu ? 2 : 1;
    return GUC < 500 ? 0 : GUC > (guclu ? 2400 : 4200) ? 2 : 1; } catch (e) { return 1; }
}
let kaliteNo = kaliteSec(); if (QS.get('w') && QS.get('guc')) GUC = +QS.get('guc'); // denemede güç elle verilir
// Kendi seçimi yoksa ve son gezide cihaz zorlandıysa bir ay boyunca hafif sürüm açılır
const KALITE_ELLE = QS.get('q') || sakla.al('kalite'); if (KALITE_ELLE && KALITE[+KALITE_ELLE]) kaliteNo = +KALITE_ELLE; else { const [k, t] = (sakla.al('hafif') || '').split('|'); if (k && Date.now() - t < 2592e6) kaliteNo = Math.min(kaliteNo, +k); }
const Q = KALITE[kaliteNo];
const HAFIF = kaliteNo < 2; // düşük ve orta: bulut iki karede bir, sis daha seyrek, hareket bulanıklığı yok
