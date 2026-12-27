// ─────────────────────────────────────────────────────────────
//  COĞRAFYA: gerçek enlem/boylamdan Boğaz kıyısı, tepeler, yükseklik
// ─────────────────────────────────────────────────────────────
const OLCEK = .62;                                  // gerçek İstanbul'un yatay ölçeği
const LLt = (x, z) => [41.0211 - z / 111000 / OLCEK, 29.0041 + x / 83800 / OLCEK]; // LL'nin tersi
const LL = (lat, lon) => [(lon - 29.0041) * 83800 * OLCEK, -(lat - 41.0211) * 111000 * OLCEK]; // merkez: Kız Kulesi
// İstanbul verisi (istanbul.bin ve kuzey.bin, 4. biçim): bina biçimleri Overture Maps / OpenStreetMap, ağaçlar Meta-WRI 1 m ağaç boyu haritası,
// yükseklikler Terrain Tiles. Paketi kaynak/bogaz/veri/paket.py, bolge.py ve bilgi.py üretir; dizilerin sırası aşağıdadır.
// Şehir bölge bölge kurulur: gezi, orta ve güney bölge hazır olunca açılır; Boğaz'ın kuzeyi (z < -2700) arkadan iner ve yerine dizilir
let VERI;
const KUME = 'satir x z tur aci w d pu pv maske kat bil'.split(' '), VB = Object.fromEntries('yakin uzak yuk yesil yog ufukSD ufukH yol1 yol2 alan1 alan2 vap1 vap2 saha cami agac anit ust1 ust2 ust3 ust4 kiyi1 kiyi2 kiyi3 yapi1 yapi2 yapi3 nokta'.split(' ').map((k, i) => [k, i]));
function paketAc(buf) {
  const dv = new DataView(buf), u = o => dv.getUint32(o, true); if (u(0) !== 0x34545349) throw Error('İstanbul verisi okunamadı'); const m = u(4), bas = Array.from({ length: m }, (_, i) => u(8 + 4 * i)), h = 8 + 4 * m, n = u(h), b = []; let o = h + 4 + 4 * n; for (let i = 0; i < n; i++) { const l = u(h + 4 + 4 * i); b.push(new Uint8Array(buf, o, l)); o += l; }
  return { bas, b };
}
const kumeAl = (b, o, n, np, i0) => ({ A: Object.fromEntries(KUME.map((k, i) => [k, b[o + i]])), n, np, i0 });
function sehirAc(buf) { const { bas: [kuz, kn, kp, n, np, cami, satir], b } = paketAc(buf), al = k => b[24 + VB[k]], agac = new Uint8Array(AG.w * AG.h); agac.set(al('agac'), satir * AG.w); VERI = { cami, al, agac, kule: kumeAl(b, 0, kn, kp, 0), orta: kumeAl(b, 12, n, np, kuz) }; }
// Çizgi ve alanlar: her biri [tür, Int16Array(x, z, x, z…)], köşeler ızgaranın sol üstünden birim cinsinden
function cizgiler(k1, k2, Dizi = Int16Array) {
  const a = typeof k1 === 'string' ? VERI.al(k1) : k1, b = typeof k2 === 'string' ? VERI.al(k2) : k2, S = []; let o = 0, x = 0, z = 0; const v = () => { let r = 0, s = 0, q; do { q = b[o++]; r |= (q & 127) << s; s += 7; } while (q > 127); return r & 1 ? -(r + 1 >> 1) : r >> 1; };
  for (let i = 0; i < a.length; i += 2) { const n = a[i + 1], P = new Dizi(n * 2); for (let j = 0; j < n; j++) { x += v(); z += v(); P[j * 2] = x; P[j * 2 + 1] = z; } S.push([a[i], P]); } return S;
}
function duzlem(b, w, h, olc) { // düzlemsel öngörüyle sıkıştırılmış ızgara
  const n = w * h, a = new Int32Array(n), r = new Float32Array(n); for (let k = 0; k < n; k++) { const q = b[k] | b[k + n] << 8, d = q & 1 ? -(q + 1 >> 1) : q >> 1, i = k % w; a[k] = d + (k < w ? (i ? a[k - 1] : 0) : i ? a[k - 1] + a[k - w] - a[k - w - 1] : a[k - w]); r[k] = a[k] * olc; } return r;
}
const ikili = (A, w, h, x, y) => { x = clamp(x, 0, w - 1.001); y = clamp(y, 0, h - 1.001); const i = x | 0, j = y | 0, u = x - i, v = y - j, k = j * w + i; return (A[k] * (1 - u) + A[k + 1] * u) * (1 - v) + (A[k + w] * (1 - u) + A[k + w + 1] * u) * v; };
const DIKEY = .8; // tepelerin gerçek yüksekliğe oranı
const araziYuk = (d, e) => d <= 0 ? Math.max(-58, d * .32 - 1.2 * sat(-d / 6)) : .4 + Math.min(d * .34, 1.9) + Math.max(e - 2, 0) * DIKEY * smooth(3, 70, d);
// Harita ızgarası
const G = { x0: -5100, z0: -8700, c: 12, nx: 851, nz: 1051 };
G.x1 = G.x0 + (G.nx - 1) * G.c; G.z1 = G.z0 + (G.nz - 1) * G.c;
const IL = { var: 0, K: new Map(), KX: -55500, KZ: -39900, KB: 2400, kx: 44, kz: 23, T: { x0: -55500, z0: -39900, c: 120, nx: 881, nz: 461 } }; // bütün il (10d-il.js): ayrıntılı alanın dışı 120 birimlik kaba ızgaradan, yaklaşınca 2400 birimlik karolardan okunur
const icG = (x, z) => x >= G.x0 && x <= G.x1 && z >= G.z0 && z <= G.z1, ilNo = (x, z) => Math.floor((x - IL.KX) / IL.KB) * 64 + Math.floor((z - IL.KZ) / IL.KB);
let HM, SD, PM, DN, OBS;         // yükseklik, kıyıya uzaklık, yeşillik, yapı yoğunluğu, engel yüksekliği
function haritaKur() {
  const { nx, nz } = G, N = nx * nz, A = VERI.al, yk = duzlem(A('yakin'), nx, nz, .5), uw = 171, uh = 211, uz = duzlem(A('uzak'), uw, uh, 2), ew = 426, eh = 526, el = duzlem(A('yuk'), ew, eh, .25), yw = 213, yh = 263;
  HM = new Float32Array(N); SD = yk; PM = new Float32Array(N); DN = new Float32Array(N); OBS = new Float32Array(N);
  const Ye = A('yesil'), Yo = A('yog'), E = (i, j) => el[clamp(j, 0, eh - 1) * ew + clamp(i, 0, ew - 1)], kb = (a, b, c, d) => (9 * (b + c) - a - d) / 16;
  for (let j = 0; j < nz; j++) { const J = j >> 1; for (let i = 0; i < nx; i++) {
    const k = j * nx + i, I = i >> 1; let d = SD[k]; const a = Math.abs(d); if (a > 50) { const f = ikili(uz, uw, uh, i / 5, j / 5); d = SD[k] = lerp(d, f, smooth(50, 62, a)); }
    let e; if (i & 1) { const s = q => kb(E(I - 1, q), E(I, q), E(I + 1, q), E(I + 2, q)); e = j & 1 ? kb(s(J - 1), s(J), s(J + 1), s(J + 2)) : s(J); } else e = j & 1 ? kb(E(I, J - 1), E(I, J), E(I, J + 1), E(I, J + 2)) : E(I, J);
    HM[k] = OBS[k] = araziYuk(d, e);
    const x2 = Math.min(i / 2, ew - 1.001), y2 = Math.min(j / 2, eh - 1.001), xi = x2 | 0, yi = y2 | 0, uu = x2 - xi, vv = y2 - yi, q = yi * ew + xi, P = Ye, g = z => (P[z] & 15) / 15 + (P[z] >> 4) / 15 * .42; const p = Math.min(1, (g(q) * (1 - uu) + g(q + 1) * uu) * (1 - vv) + (g(q + ew) * (1 - uu) + g(q + ew + 1) * uu) * vv);
    PM[k] = p; DN[k] = d > 4 ? sat(ikili(Yo, yw, yh, i / 4, j / 4) / 40 * 1.9) * (1 - p * .7) : 0; } }
  statDuz(); Object.assign(G, { HM, SD, PM, DN, OBS });
}
// Zemin haritaları. YOL.tex her pikselde "en yakın yola, yaya yoluna, duvara kaç birim var" bilgisini tutar; kenarlar bu yüzden yakından da keskin kalır.
// kırmızı: taşıt yolu, yeşil: ana yol, mavi: yaya yolu, alfa: bina duvarı. YOL.alan: kırmızı yeşil alan, yeşil taş döşeme, mavi toprak ve su
const tuval = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
const YOL = { tex: null, uTex: { value: null }, R: new V4(), mini: null, alan: null, L: [], Lu: [], KAL: [9.2, 6.2, 5.6, 5, 3.2, 5, 1.7, 2.6], PAY: [.9, .9, .9, 0, 0, 0, 0, 0], cad: null, mez: null };
const yolHep = (Y, s) => Y.Lu[s].length ? Y.L[s].concat(Y.Lu[s]) : Y.L[s]; // haritalarda köprüdeki yollar da görünür
function yolKur() {
  const W0 = G.x1 - G.x0, H0 = G.z1 - G.z0; YOL.R.set(G.x0, G.z0, 1 / W0, 1 / H0); const L = YOL.L = Array.from({ length: 8 }, () => []); YOL.Lu = Array.from({ length: 8 }, () => []); if (VERI.al('ust1')) UST.L = ustCoz(VERI.al('ust1'), VERI.al('ust2'), VERI.al('ust3'), VERI.al('ust4'), G.x0, G.z0); if (VERI.al('kiyi1')) KIYI.G = kiyiCoz(VERI.al('kiyi1'), VERI.al('kiyi2'), VERI.al('kiyi3'), G.x0, G.z0); if (VERI.al('yapi1')) { YPT.G = yapiCoz(VERI.al('yapi1'), VERI.al('yapi2'), G.x0, G.z0); yapiSil(VERI.al('yapi3')); } YAKIN.nk = noktaCoz(VERI.al('nokta'), 2.5); hisarYeri(); /* t: 0-7 sınıf, 8 elle kurulan köprünün üstü, 16 üst yapıda çizilen köprü, 32 tek yön */ for (const [t, P0] of cizgiler('yol1', 'yol2')) for (const P of hisarYolu(P0)) { P.tek = t & 32; if (t & 16) { YOL.Lu[t & 7].push(P); continue; } P.kopru = t & 8; if ((t & 7) < 4) P.dar = cibDar(P); L[t & 7].push(P); }
  const AL = cizgiler('alan1', 'alan2'), tuval = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }, yolu = (g, P, k) => { g.moveTo(P[0] * k, P[1] * k); for (let i = 2; i < P.length; i += 2) g.lineTo(P[i] * k, P[i + 1] * k); g.closePath(); };
  // alanlar: park, meydan, otopark, şantiye, mezarlık; 3 beton saha, 7 düz asfalt (pist, sanayi, liman)
  YOL.su = AL.filter(q => q[0] === 10).map(q => q[1]); YOL.oto = AL.filter(q => q[0] === 5).map(q => q[1]); YOL.yes = AL.filter(q => q[0] === 1 || q[0] === 2 || q[0] === 11 || q[0] === 12);
  { YOL.alan = alanDoku([...AL, [0, HISAR.K.flatMap(q => [q[0] - G.x0, q[1] - G.z0])]], W0, H0); // hisarın avlusu çimendir
    // mezarlık: servi dikilecek yerler (24 birimlik ızgara)
    const m = tuval(426, 526), q = m.getContext('2d', { willReadFrequently: true }); q.fillStyle = '#f00'; for (const [t2, P] of AL) if (t2 === 2) { q.beginPath(); yolu(q, P, 1 / 24); q.fill(); } const d = q.getImageData(0, 0, 426, 526).data; YOL.mez = new Uint8Array(426 * 526); for (let i = 0; i < YOL.mez.length; i++) YOL.mez[i] = d[i * 4] > 90; }
  // cadde ızgarası: dükkânlar ve sokak lambaları buradan bilir (12 birim)
  { const C = YOL.cad = new Uint8Array(G.nx * G.nz); for (let s = 0; s < 3; s++) for (const P of L[s]) for (let i = 2; i < P.length; i += 2) { const dx = P[i] - P[i - 2], dz = P[i + 1] - P[i - 1], n = Math.ceil(Math.hypot(dx, dz) / 6); for (let j = 0; j <= n; j++) { const a = Math.round((P[i - 2] + dx * j / n) / 12), b = Math.round((P[i - 1] + dz * j / n) / 12); for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) { const q = (b + v) * G.nx + a + u; if (C[q] < 3 - s) C[q] = 3 - s; } } } }
  miniCiz(L, AL, tuval, yolu);
}
// Park, meydan, otopark, şantiye, mezarlık ve kumsalların dokusu
function alanDoku(AL, W0, H0) {
  const k = 1 / (kaliteNo ? 4.2 : 7), c = tuval(Math.round(W0 * k), Math.round(H0 * k)), g = c.getContext('2d', { alpha: false }); g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height); const RN = { 1: '#f00', 2: '#c10', 3: '#0f7', 4: '#0f0', 5: '#170', 7: '#077', 14: '#277', 6: '#007', 8: '#0f0', 9: '#006', 10: '#00f', 11: '#e00', 12: '#a02' };
  for (const [t, P] of AL) { g.fillStyle = t < 16 && RN[t] || '#000'; g.beginPath(); g.moveTo(P[0] * k, P[1] * k); for (let i = 2; i < P.length; i += 2) g.lineTo(P[i] * k, P[i + 1] * k); g.closePath(); g.fill(); }
  const t = new (Object.getPrototypeOf(THREE.DataTexture))(c); t.needsUpdate = true; t.flipY = false; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; t.onUpdate = () => { c.width = c.height = 1; }; return t;
}
// Mini harita ve büyük harita aynı çizimi kullanır
function miniCiz(L, AL, tuval, yolu) {
  const mk = kaliteNo ? .22 : .15, a0 = .085, W0 = G.x1 - G.x0, H0 = G.z1 - G.z0, M = tuval(Math.round(W0 * mk), Math.round(H0 * mk)), M0 = tuval(Math.round(W0 * a0), Math.round(H0 * a0)), m = M.getContext('2d'), m0 = M0.getContext('2d'), im = m0.createImageData(M0.width, M0.height);
  for (let j = 0; j < M0.height; j++) for (let i = 0; i < M0.width; i++) { const x = G.x0 + i / a0, z = G.z0 + j / a0, d = kiyi(x, z), p = orn(PM, x, z), o = (j * M0.width + i) * 4, y = orn(HM, x, z) / 260, su = smooth(2, -4, d), kr = smooth(-14, -2, d) * su; im.data[o] = lerp(lerp(222, 158, p) - y * 34, 38 + kr * 60, su); im.data[o + 1] = lerp(lerp(214, 186, p) - y * 30, 92 + kr * 62, su); im.data[o + 2] = lerp(lerp(200, 136, p) - y * 30, 128 + kr * 40, su); im.data[o + 3] = 255; } m0.putImageData(im, 0, 0);
  m.imageSmoothingQuality = 'high'; m.drawImage(M0, 0, 0, M.width, M.height); m.lineCap = m.lineJoin = 'round'; const RN = { 1: '#a9cf8f', 2: '#b9c79c', 3: '#dcd8cd', 4: '#e6dfd0', 5: '#d8d3c8', 7: '#d2cec6', 14: '#d5d0c4', 6: '#d9cbb0', 10: '#5d93b3', 11: '#98bf80', 12: '#b5c792' }; for (const [t, P] of AL) { const r = RN[t & 15]; if (!r || t > 15) continue; m.fillStyle = r; m.globalAlpha = .75; m.beginPath(); yolu(m, P, mk); m.fill(); } m.globalAlpha = 1;
  for (let s = 3; s >= 0; s--) { m.strokeStyle = s === 3 ? 'rgba(255,255,255,.55)' : s ? '#fbf7ec' : '#f2b84b'; m.lineWidth = Math.max([19, 12, 8.6, 5][s] * mk * (s === 3 ? .6 : s ? 1.1 : 1.6), .7); let i = 0; m.beginPath(); for (const P of yolHep(YOL, s)) { m.moveTo(P[0] * mk, P[1] * mk); for (let j = 2; j < P.length; j += 2) m.lineTo(P[j] * mk, P[j + 1] * mk); if (++i % 400 === 0) { m.stroke(); m.beginPath(); } } m.stroke(); }
  YOL.mini = M; YOL.mk = mk;
}
// Yol fırçası: parçaları uzaklık olarak boyar; bölgenin haritası da kameranın önündeki ince harita da bununla çizilir
function yolFircasi(gw, gh) {
  const mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, side: THREE.DoubleSide, transparent: true, blending: THREE.CustomBlending, blendEquation: 104 /* MAX */, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, uniforms: { uB: { value: new V4() }, uO: { value: new V4(0, 0, 1, 1) }, uW: { value: new V3() }, uK: { value: new V4() }, uT: { value: 1 } },
    vertexShader: `in vec4 iA;uniform vec4 uB,uO;uniform vec3 uW;out vec2 vP;flat out vec4 vS;void main(){vec4 s=iA*uO.z+uO.xyxy;vec2 d=s.zw-s.xy;float l=max(length(d),1e-3);d/=l;vec2 n=vec2(-d.y,d.x);float m=uW.x+uW.y;vec2 p=mix(s.xy-d*m,s.zw+d*m,position.x)+n*(position.y*2.-1.)*m;vP=p;vS=s;gl_Position=vec4(p*uB.xy*2.-1.,0.,1.);}`,
    fragmentShader: `precision highp float;in vec2 vP;flat in vec4 vS;uniform vec3 uW;uniform vec4 uK;uniform float uT;out vec4 o;void main(){vec2 a=vP-vS.xy,b=vS.zw-vS.xy;float d=length(a-b*clamp(dot(a,b)/max(dot(b,b),1e-4),0.,1.));o=uK*clamp(uW.z+(uW.x-d)/(uW.y/(uW.z>.6?1.:.5)),0.,1.);o.g=min(o.g,uT);}` });
  mat.uniforms.uB.value.set(1 / gw, 1 / gh, 0, 0);
  const kare4 = new THREE.BufferAttribute(new Float32Array([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0]), 3), sah = new THREE.Scene(), cam = new THREE.Camera(), mesh = new THREE.Mesh(new THREE.BufferGeometry(), mat); mesh.frustumCulled = false; sah.add(mesh);
  const ciz = (iA, n, ox, oz, olc, yari, pay, taban, K) => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', kare4); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('iA', iA); g.instanceCount = n; mesh.geometry = g; mat.uniforms.uO.value.set(ox, oz, olc, 0); mat.uniforms.uW.value.set(yari, pay, taban); mat.uniforms.uK.value.set(...K); mat.uniformsNeedUpdate = true; R.render(sah, cam); if (iA.paylas) g.deleteAttribute('iA'); g.deleteAttribute('position'); g.dispose(); };
  return { mat, mesh, sah, cam, ciz };
}
// Uzaklık haritası ekran kartında çizilir: her yol parçası ve her duvar bir dikdörtgen, pikselde en yakın olan kalır
function uzaklikHaritasi(duvarlar, K) {
  const px = kaliteNo > 1 ? 2.6 : kaliteNo ? 3.2 : 4.8, X0 = K ? K.kx : G.x0, Z0 = K ? K.kz : G.z0, gw = K ? IL.KB : G.x1 - G.x0, gh = K ? IL.KB : G.z1 - G.z0, mx = R.capabilities.maxTextureSize, W = Math.min(mx, Math.round(gw / px)), H = Math.min(mx, Math.round(gh / px));
  const rt = new THREE.WebGLRenderTarget(W, H, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, anisotropy: Math.min(8, R.capabilities.getMaxAnisotropy()) });
  const { mat, mesh, sah, cam, ciz } = yolFircasi(gw, gh);
  const ac = R.autoClear; R.setRenderTarget(rt); R.setClearColor(0, 0); R.clear(); R.autoClear = false; const gen = rt.texture.generateMipmaps; rt.texture.generateMipmaps = false;
  // köprüdeki yolun havada kalan kısmı zemine boyanmaz
  const yerde = K ? P => [P] : YOL.yerde = (P, alti = kopruAlti) => { if (!P.kopru) return [P]; const C = []; let c = null; for (let i = 2; i < P.length; i += 2) { const n = Math.ceil(Math.hypot(P[i] - P[i - 2], P[i + 1] - P[i - 1]) / 14); for (let j = 0; j < n; j++) { const x = lerp(P[i - 2], P[i], (j + .5) / n), z = lerp(P[i - 1], P[i + 1], (j + .5) / n); if (alti(x + G.x0, z + G.z0)) { c = null; continue; } if (!c) C.push(c = [lerp(P[i - 2], P[i], j / n), lerp(P[i - 1], P[i + 1], j / n)]); c.push(lerp(P[i - 2], P[i], (j + 1) / n), lerp(P[i - 1], P[i + 1], (j + 1) / n)); } } return C; };
  const boya = (l, s, KAL) => { l = l.flatMap(P => yerde(P)); let n = 0; for (const P of l) n += P.length / 2 - 1; const a = new Int16Array(n * 4); let o = 0; for (const P of l) for (let i = 2; i < P.length; i += 2) { a[o++] = P[i - 2]; a[o++] = P[i - 1]; a[o++] = P[i]; a[o++] = P[i + 1]; } n = o / 4; mat.uniforms.uT.value = s ? .52 : 1; /* kenar çizgisi yalnızca otoyolda: dar yolda bu çözünürlük halka halka gösterir */ if (n) ciz(new THREE.InstancedBufferAttribute(a, 4), n, 0, 0, 1, s > 4 ? Math.max(KAL / 2, px * .5) : Math.max(KAL / 2 + YOL.PAY[s], px * .6), s > 4 ? 8 : 16, .5, s > 4 ? [0, 0, 1, 0] : s < 3 ? [1, 1, 0, 0] : [1, 0, 0, 0]); }; (K || YOL).L.forEach((l, s) => { if (s === 7) return; boya(l, s, YOL.KAL[s]); }); { const l = refujBoya(K ? K.ust : UST.L, X0, Z0); if (l.length) boya(l, 0, 6); } // bölünmüş yolun iki yanı arasındaki dar boşluk asfaltla dolar, üstüne refüj oturur
  for (const q of duvarlar) q.a.paylas = true, ciz(q.a, q.n, q.x - X0, q.z - Z0, 1 / 32, 0, 6, 1, [0, 0, 0, 1]);
  const bitir = () => { rt.texture.generateMipmaps = gen; mesh.geometry = new THREE.BufferGeometry(); mesh.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3)); R.render(sah, cam); R.setRenderTarget(null); R.setClearColor(0, 1); R.autoClear = ac; }; bitir(); // boş çizim mip katmanlarını üretir
  if (K) { mat.dispose(); return rt; }
  YOL.tex = YOL.uTex.value = rt.texture;
  // sonradan inen bölgenin duvarları aynı haritaya eklenir
  YOL.duvarEkle = L => { R.setRenderTarget(rt); R.autoClear = false; rt.texture.generateMipmaps = false; for (const q of L) q.a.paylas = true, ciz(q.a, q.n, q.x - G.x0, q.z - G.z0, 1 / 32, 0, 6, 1, [0, 0, 0, 1]); bitir(); mat.dispose(); };
}
// Kameranın baktığı yerin ince yol haritası: geniş haritada bir pikselden dar kalan patikanın kenarı boncuk boncuk görünür, burada düzgündür
const YY = { u: { tYolY: { value: null }, uYolY: { value: new V4(0, 0, 1, 0) } }, rt: null, F: null, x: 1e9, z: 1e9, kn: -1, bek: 0, v: new V3() };
const yolKutu = P => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (let i = 0; i < P.length; i += 2) { a = Math.min(a, P[i]); c = Math.max(c, P[i]); b = Math.min(b, P[i + 1]); d = Math.max(d, P[i + 1]); } return [a, b, c, d]; };
const yolKutular = l => { if (l.kutu?.length === l.length * 4) return l.kutu; const k = l.kutu = new Float32Array(l.length * 4); l.forEach((P, i) => k.set(yolKutu(P), i * 4)); return k; };
function yakinYol(kamera, p = kamera.position) { // p: ayrıntı seçiminin baktığı göz
  const N = kaliteNo ? 1024 : 768, px = kaliteNo > 1 ? 1.1 : kaliteNo ? 1.25 : 1.6, B = N * px, d = kamera.getWorldDirection(YY.v), h = p.y - Math.max(0, yuk(p.x, p.z)); YY.u.uYolY.value.w = h < B * .55 ? 1 : 0; if (h >= B * .55) return;
  const l = Math.min(B * .36, h * Math.hypot(d.x, d.z) / Math.max(-d.y, .02)), m = Math.hypot(d.x, d.z) || 1, x = p.x + d.x / m * l, z = p.z + d.z / m * l; const uz = Math.hypot(x - YY.x, z - YY.z); if (YY.kn === (IL.kn || 0) && uz < B * .10) return;
  if (uz < B * .16 && R.info.render.calls > 40 && ++YY.bek < 5) return; YY.bek = 0; // yansımanın da çizildiği ağır kareye rastlarsa birkaç kare bekler
  YY.x = x; YY.z = z; YY.kn = IL.kn || 0; const x0 = Math.round(x - B / 2), z0 = Math.round(z - B / 2);
  if (!YY.rt) { YY.rt = new THREE.WebGLRenderTarget(N, N, { depthBuffer: false, generateMipmaps: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); YY.F = yolFircasi(B, B); YY.u.tYolY.value = YY.rt.texture; }
  const { mat, mesh, sah, cam, ciz } = YY.F, ac = R.autoClear, eski = R.getRenderTarget(), sy = R.getClearAlpha(); R.setRenderTarget(YY.rt); R.setClearColor(0, 0); R.clear(); R.autoClear = false;
  const boya = (l, s, K, X, Z) => {
    const a0 = x0 - X - 12, b0 = z0 - Z - 12, a1 = a0 + B + 24, b1 = b0 + B + 24, k = yolKutular(l), L = l.filter((P, i) => k[i *= 4] < a1 && k[i + 2] > a0 && k[i + 1] < b1 && k[i + 3] > b0).flatMap(P => K ? [P] : YOL.yerde(P)); let n = 0; for (const P of L) n += P.length / 2 - 1; if (!n) return;
    const a = new Float32Array(n * 4); let o = 0; for (const P of L) for (let i = 2; i < P.length; i += 2) { const u = P[i - 2], v = P[i - 1], r = P[i], t = P[i + 1]; if (Math.min(u, r) > a1 || Math.max(u, r) < a0 || Math.min(v, t) > b1 || Math.max(v, t) < b0) continue; a[o++] = u; a[o++] = v; a[o++] = r; a[o++] = t; } if (!o) return;
    mat.uniforms.uT.value = s < 3 ? 1 : .52; const KAL = YOL.KAL[s]; ciz(new THREE.InstancedBufferAttribute(a, 4), o / 4, X - x0, Z - z0, 1, s > 4 ? Math.max(KAL / 2, px * .95) : KAL / 2 + YOL.PAY[s], s > 4 ? 8 : 16, .5, s > 4 ? [0, 0, 1, 0] : s < 3 ? [1, 1, 0, 0] : [1, 0, 0, 0]);
  };
  const kaynak = [[null, YOL.L, UST.L, G.x0, G.z0, G.x1, G.z1]]; if (IL.K) for (const T of IL.K.values()) if (T.L && T.hazir) kaynak.push([T, T.L, T.ust, T.kx, T.kz, T.kx + IL.KB, T.kz + IL.KB]);
  for (const [K, L, U, X, Z, X1, Z1] of kaynak) { if (X > x0 + B || Z > z0 + B || X1 < x0 || Z1 < z0) continue; L.forEach((l, s) => { if (s !== 7) boya(l, s, K, X, Z); }); const r = U && refujBoya(U, X, Z); if (r?.length) boya(r, 0, K || 1, X, Z); }
  mesh.geometry = YY.bos ||= new THREE.BufferGeometry(); R.setRenderTarget(eski); R.setClearColor(0, sy); R.autoClear = ac; YY.u.uYolY.value.set(x0, z0, 1 / B, 1); return true;
}
function orn(A, x, z, T = G) { // çift doğrusal örnekleme
  const n = T.nx, fx = clamp((x - T.x0) / T.c, 0, n - 1.001), fz = clamp((z - T.z0) / T.c, 0, T.nz - 1.001), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * n + i;
  return (A[k] * (1 - u) + A[k + 1] * u) * (1 - v) + (A[k + n] * (1 - u) + A[k + n + 1] * u) * v;
}
const ilOrn = (ad, x, z) => { const T = IL.K.get(ilNo(x, z)); return T?.HM ? orn(T[ad], x, z, T) : orn(IL.T[ad], x, z, IL.T); };
const kiyi = (x, z) => IL.var && !icG(x, z) ? ilOrn('SD', x, z) : orn(SD, x, z), yuk = (x, z) => { const h = IL.var && !icG(x, z) ? ilOrn('HM', x, z) : orn(HM, x, z); return h < 2.3 && h > -6 && kiyi(x, z) > 5 ? 2.3 : h; }; // kıyı karesinde ara değer suya doğru çöker; rıhtımın arkası düzdür
function engel(x, z) { if (IL.var && !icG(x, z)) { const T = IL.K.get(ilNo(x, z)); if (!T?.HM) return yuk(x, z); const i = clamp(Math.round((x - T.x0) / 12), 0, T.nx - 1), j = clamp(Math.round((z - T.z0) / 12), 0, T.nz - 1); return T.OBS[j * T.nx + i]; } const i = clamp(Math.round((x - G.x0) / G.c), 0, G.nx - 1), j = clamp(Math.round((z - G.z0) / G.c), 0, G.nz - 1); return OBS[j * G.nx + i]; }
function engelYaz(x, z, r, h) { let T = G, A = OBS; if (IL.var && !icG(x, z)) { T = IL.K.get(ilNo(x, z)); if (!T?.HM) return; A = T.OBS; } const a = Math.ceil(r / T.c), ci = Math.round((x - T.x0) / T.c), cj = Math.round((z - T.z0) / T.c); for (let j = cj - a; j <= cj + a; j++) for (let i = ci - a; i <= ci + a; i++) if (i >= 0 && j >= 0 && i < T.nx && j < T.nz && Math.hypot(i - ci, j - cj) * T.c <= r + T.c * .6) { const k = j * T.nx + i; if (h > A[k]) A[k] = h; } }
function kiyiYon(x, z) { const e = 14, dx = kiyi(x + e, z) - kiyi(x - e, z), dz = kiyi(x, z + e) - kiyi(x, z - e); return Math.atan2(dz, dx); } // karaya bakan yön
