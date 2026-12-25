// ─────────────────────────────────────────────────────────────
//  CİBALİ KIYISI: Kadir Has Caddesi, Unkapanı kavşağı, tramvay, park, sahil yolu, eski fabrika binaları, yatlar
//  Yer ve biçim haritadan (veri/cibali.py); şerit, yükseklik ve cephe türe göre çizilmiş temsildir
// ─────────────────────────────────────────────────────────────
const CIB = { x0: -2536, z0: -512, x1: -2092, z1: 52, u: { tCib: { value: null }, uCibR: { value: new V4(-2536, -512, 1 / 444, 1 / 564) }, uCibG: { value: 0 } }, hal: 0, yat: null, gecit: null };
const cibIc = (x, z, p = 0) => x > CIB.x0 - p && x < CIB.x1 + p && z > CIB.z0 - p && z < CIB.z1 + p;
// Çizgiye uzaklık (ek: çizgi boyunca nerede)
function cibUzak(P, x, z, o) { let en = 1e9, s = 0; for (let i = 2; i < P.length; i += 2) { const ax = P[i - 2], az = P[i - 1], ux = P[i] - ax, uz = P[i + 1] - az, l = Math.hypot(ux, uz) || 1, t = sat(((x - ax) * ux + (z - az) * uz) / (l * l)), d = Math.hypot(ax + ux * t - x, az + uz * t - z); if (d < en) { en = d; if (o) o.s = s + t * l; } s += l; } return en; }
// Unkapanı'nda bulvar kıyı caddesinin üstünden geçer: iki yandaki dolgu yükselir, alttaki cadde alçalır. Zemin kurulmadan önce çağrılır
const CIB_BULVAR = [-2150, -136, -2176, -119.5, -2206, -98.7, -2229, -81.7, -2257, -60], CIB_ALT = [-2262, -177, -2238, -146, -2234, -124, -2225, -103, -2214, -86, -2198, -72, -2180, -52, -2164, -30];
function cibZemin() {
  const o = {}, i0 = Math.floor((-2330 - G.x0) / G.c), i1 = Math.ceil((-2110 - G.x0) / G.c), j0 = Math.floor((-210 - G.z0) / G.c), j1 = Math.ceil((10 - G.z0) / G.c);
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    const k = j * G.nx + i, x = G.x0 + i * G.c, z = G.z0 + j * G.c, d = kiyi(x, z); if (d < 4) continue; let h = HM[k];
    const a = cibUzak(CIB_BULVAR, x, z, o); if (o.s < 84) h = Math.max(h, lerp(h, 7.3, smooth(34, 9, a) * smooth(6, 17, d)));
    const b = cibUzak(CIB_ALT, x, z), m = Math.hypot(x + 2217, z + 90); h = Math.min(h, lerp(h, 2.9, smooth(23, 9, b) * smooth(80, 34, m))); HM[k] = OBS[k] = h;
  }
}
// Haritadaki ana cadde çizgisi bölgenin tek yönlü caddelerinden biriyse dar çizilir; araçları cibSerit yürütür
const cibDar = P => { const m = P.length >> 2 << 1, x = (P[m] + P[Math.max(0, m - 2)]) / 2 + G.x0, z = (P[m + 1] + P[Math.max(1, m - 1)]) / 2 + G.z0; return cibIc(x, z, 420) && CIB_V.s.some(q => cibUzak(q[1], x, z) < 3); };
// Tek yönlü şeritlerin araç karelerine dağılımı: 10b-yakin.js okur
function cibSerit(T) {
  const M = new Map(); CIB_V.s.forEach(([t, P], n) => {
    const N = [], y = (x, z) => { if (t === 3) for (const k of KOPRULER) { const q = k.y.bul(x, z); if (q) return q.y; } return yuk(x, z); }; let L = 0; for (let i = 2; i < P.length; i += 2) { const l = Math.hypot(P[i] - P[i - 2], P[i + 1] - P[i - 1]), m = Math.max(1, Math.round(l / 9)); for (let j = i > 2 ? 1 : 0; j <= m; j++) { const x = lerp(P[i - 2], P[i], j / m), z = lerp(P[i - 1], P[i + 1], j / m); N.push({ x, z, y: y(x, z), d: L + l * j / m }); } L += l; }
    for (let i = 1; i < N.length; i++) { const a = N[i - 1], b = N[i], k = Math.floor(((a.x + b.x) / 2 - G.x0) / T) * 100 + Math.floor(((a.z + b.z) / 2 - G.z0) / T); let l = M.get(k); if (!l) M.set(k, l = []); l.push({ a, b, L, t, id: 9100 + n }); }
  }); return M;
}
// Bulvarın kıyı caddesini aştığı kısa geçit
function cibRampa(B, y, kd, son) { // kaldırımın köprüden zemine inen eğik ucu
  const q = son ? y.A[y.n] : y.A[0], t = son ? 3.6 : -3.6, h = y.w / 2, uc = (s, b, a) => { const x = q.x - q.uz * s + q.ux * b, z = q.z + q.ux * s + q.uz * b; return [x, a ?? yuk(x, z) + .03, z]; };
  for (const s of [-1, 1]) { const g = q.y + q.e * s * h + .24, a = uc(s * (h - kd), 0, g), b = uc(s * h, 0, g), c = uc(s * h, t), d = uc(s * (h - kd), t), e = uc(s * (h - kd), 0), f = uc(s * h, 0), R = [.50, .49, .47]; B.dort(a, b, c, d, R, 0); B.dort(d, c, b, a, R, 0); for (const [u, v, w] of [[a, e, d], [b, f, c]]) { B.dort(u, v, w, w, R, 0); B.dort(w, w, v, u, R, 0); } }
}
function cibGecit(B, T, ak) {
  cibRampa(B, ak, 2.6, ak.A[0].x > ak.A.at(-1).x);
  const y = CIB.gecit = new KopruYolu([[-2197, -105], [-2216, -91.8], [-2239, -74.5]], 15.6, [[0, null], [-1, null]], 1); tabliye(B, y, { renk: [.50, .49, .46], kaldirim: 1.5, T, kork: [.30, .33, .35] });
  for (const d of [9, y.L - 9]) { const q = y.oku(d), h = q.y - 1; B.yer(q.x, 0, q.z, y.aci(d)); B.kutu(0, 0, 0, 1.5, h, 15, [.50, .48, .45]); B.geri(); }
  { const q = y.oku(y.L / 2), h = q.y - 1; B.yer(q.x, 0, q.z, y.aci(y.L / 2)); for (const s of [-5, 0, 5]) B.torna(0, 0, s, [[.62, 0], [.62, h - .7], [.9, h]], 10, [.52, .50, .47], 0, { yum: true }); B.geri(); }
  cibRampa(B, y, 1.5, 0); cibRampa(B, y, 1.5, 1);
  for (const P of CIB_V.ray) for (let i = 2; i < P.length; i += 2) { const n = (x, z) => [x, yuk(x, z) + .05, z]; T.ekle(n(P[i - 2], P[i - 1]), n(P[i], P[i + 1]), .055, [.46, .45, .44]); } kopruEkle('Unkapanı geçidi', y, { pay: 2 });
}
// ── Zemin boyası ── [renk, en (0 dolgu), kesik, çizgiler]: taş, kaldırım, çim, patika, ray yatağı, ray, peron, asfalt, bordür, çizgi, ada kenarı, travers, beton
const CIB_RENK = ['#9b9386', '#8b8478', '#4f7a2e', '#968c7b', '#6b5b47', '#c9c6bf', '#a09a90', '#4b4b4d', '#b6b1a6', '#cfd3da', '#aaa498', '#7d7162', '#625f5a', '#4d742d', '#aaa599', '#8f887c']; // 13: mezar toprağı, 14: avlu mermeri, 15: parke yol
// Zemini ayrıntılı boyanan bölgeler: en yakın olan indirilir, uzaklaşınca bırakılır. k: ayara göre birim başına piksel; son: boyaya eklenen ince işler
const BOLGE = [{ ad: 'cibali', u: 1700, x: -2320, z: -240, k: [2, 3, 4.6, 4.6] }, { ad: 'karaca', u: 960, x: 1106, z: 803, k: [1.7, 2.6, 3.4, 4], son: (g, k, b, ara) => krcMezarBoya(g, k, b[0], b[1], ara) }];
async function cibBoya(j, k, ara, son) { // k: birim başına piksel
  const [x0, z0, x1, z1] = j.b, c = document.createElement('canvas'), g = c.getContext('2d'), s = k / 10; c.width = Math.round((x1 - x0) * k); c.height = Math.round((z1 - z0) * k); g.lineJoin = 'round'; g.lineCap = 'butt';
  const yol = (a, kapali) => { let x = a[0], z = a[1]; g.moveTo(x * s, z * s); for (let i = 2; i < a.length; i += 2) g.lineTo((x += a[i]) * s, (z += a[i + 1]) * s); if (kapali) g.closePath(); };
  for (const [r, en, kes, L] of j.k) { g.fillStyle = g.strokeStyle = CIB_RENK[r]; if (!en) for (const H of L) { g.beginPath(); for (const a of H) yol(a, true); g.fill('evenodd'); } else { g.lineWidth = Math.max(en * k, .8); g.setLineDash(kes ? kes.map(v => v * k) : []); g.beginPath(); for (const a of L) yol(a); g.stroke(); } if (ara) await ara(); } g.setLineDash([]); if (son) await son(g, k, j.b, ara || (() => {}));
  return c;
}
async function cibIndir(b = CIB.b || BOLGE[0]) {
  CIB.b = b; CIB.hal = 1; try {
    const j = JSON.parse(new TextDecoder().decode(await Promise.race([veri(b.ad), new Promise((r, h) => setTimeout(() => h(new Error('zaman aşımı')), 25e3))]))), c = await cibBoya(j, b.k[kaliteNo], () => new Promise(r => setTimeout(r, 0)), b.son), t = new (Object.getPrototypeOf(THREE.DataTexture))(c); t.needsUpdate = true; t.flipY = false; t.premultiplyAlpha = true; t.colorSpace = 'srgb'; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = Math.min(8, R.capabilities.getMaxAnisotropy()); t.onUpdate = () => { c.width = c.height = 1; };
    CIB.u.tCib.value = t; CIB.u.uCibR.value.set(j.b[0], j.b[1], 1 / (j.b[2] - j.b[0]), 1 / (j.b[3] - j.b[1])); CIB.hal = 2;
  } catch (e) { CIB.hal = 0; CIB.bek = 20; console.warn(b.ad + ' zemini inemedi', e); }
}
const bolgeUzak = b => Math.hypot(BAKAN.x - b.x, BAKAN.z - b.z, Math.max(0, BAKAN.y - 300));
function cibAdim(dt) {
  const b = BOLGE.find(b => bolgeUzak(b) < b.u), G = CIB.u.uCibG, birak = b && b !== CIB.b && CIB.hal === 2; if (CIB.bek > 0) CIB.bek -= dt; else if (!CIB.hal && b) cibIndir(b); if (birak && !G.value) { CIB.u.tCib.value.dispose(); CIB.u.tCib.value = null; CIB.hal = 0; }
  if (CIB.hal === 2) G.value = O.eski ? 0 : clamp(G.value + dt * (birak ? -3 : 1.4), 0, 1); if (CIB.yat) { const u = bolgeUzak(BOLGE[0]); for (const m of CIB.yat) m.visible = u < 1900 && !O.eski; }
}
GL.cibUni = `uniform sampler2D tCib;uniform vec4 uCibR;uniform float uCibG;`;
GL.cibZemin = /* glsl */`{vec2 cu=(x-uCibR.xy)*uCibR.zw;if(uCibG>0.&&cu.x>0.&&cu.y>0.&&cu.x<1.&&cu.y<1.){vec4 cb=texture(tCib,cu);vec2 ck=min(cu,1.-cu)/uCibR.zw;cb*=uCibG*smoothstep(0.,14.,min(ck.x,ck.y));if(cb.a>.004){vec3 cr=cb.rgb/cb.a;float cl=dot(cr,vec3(.3,.6,.1)),ye=smoothstep(.02,.07,cr.g-max(cr.r,cr.b)),ko=max(smoothstep(.12,.085,cl),smoothstep(.004,.03,cr.b-cr.r))*(1.-ye);if(uStil>.5){dY=mix(dY,(ko-.5)*4.,cb.a);park=mix(park,ye,cb.a);dP=mix(dP,-3.,cb.a);an.r=mix(an.r,ye,cb.a);an.g*=1.-cb.a;}
      vec2 ks=abs(fract(mat2(.848,.530,-.530,.848)*x/vec2(1.55,.78))-.5);vec3 ta=cr*(.80+.30*a+.10*b)*mix(1.,.86+.28*h12(floor(mat2(.848,.530,-.530,.848)*x/vec2(1.55,.78))),yak);ta*=1.-.20*smoothstep(.455,.5,max(ks.x,ks.y))*smoothstep(120.,30.,dist)*(1.-ko);
      vec3 cz=cim*mix(1.25,1.7,smoothstep(.3,.7,a))*mix(vec3(1.),vec3(.86,1.06,.8),e_);vec3 as=cr*(.74+.34*b+.16*c)*mix(1.,.86+.28*d_,yak);cr=mix(mix(ta,as,ko),cz,ye);al=al*(1.-cb.a)+cr*cb.a;karPay=mix(karPay,mix(1.,.30,ko),cb.a);dD=mix(dD,max(dD,2.6),cb.a);}}}`;
// ── Yapılar ── yerel ölçüler metre. o: { w en, d boy, g gizli yüzler, n sıra }
const CIB_KAT = [{ kh: 5, w: 1.7, h: 2.5, a: 1.3, k: 1, s: .22, bx: 3 }, { kh: 4.6, w: 1.6, h: 2.5, a: 1.1, k: 1, s: .20, bx: 2 }, { kh: 4.4, w: 1.6, h: 2.1, a: 1, k: 3, s: .18, bx: 2 }], CIB_DUVAR = [[.70, .61, .46], [.73, .66, .52], [.66, .55, .41], [.71, .64, .53]], CIB_KIRE = [.41, .165, .095];
function* cibFabrika(B, o) { // eski fabrika bloğu: kemerli pencereler, silmeler, kiremit çatı, sırtta camlı ışıklık
  const { w, d, n } = o, r = CIB_DUVAR[n % 4], K = w * d < 190 ? CIB_KAT.slice(0, 2) : CIB_KAT, H = K.reduce((a, k) => a + k.kh, 0), ch = Math.min(4.2, Math.min(w, d) * .21); B.f = .42; B.blok(0, -9, 0, w + .3, 9.05, d + .3, [.47, .44, .39], 0, [.4, .38, .34], 0);
  const T = yield* kutle(B, 0, 0, 0, w, d, Math.max(2, Math.round(w / 3.7)), Math.max(2, Math.round(d / 3.7)), K, r, { cat: ch, cm: MZ.KIREMIT, cr: CIB_KIRE, gizli: o.g, sil: .8, kose: 1, rs: [.60, .53, .43] }); B.f = 0;
  if (w > 24 && d > 12) { const L = w * .42, e = d * .30, y = H + ch * .52; B.blok(0, y, 0, L, ch * .52, e, [.62, .64, .64], MZ.CELIK, null); for (const s of [-1, 1]) for (let i = 0, m = B.s(1, Math.round(L / 2.2)); i < m; i++) { const a = -L / 2 + L * i / m, b = -L / 2 + L * (i + 1) / m; s > 0 ? B.dort([a, y + ch * .5, e / 2 + .2], [b, y + ch * .5, e / 2 + .2], [b, y + ch * .5 + 1.5, 0], [a, y + ch * .5 + 1.5, 0], [.50, .60, .64], MZ.CAM) : B.dort([b, y + ch * .5, -e / 2 - .2], [a, y + ch * .5, -e / 2 - .2], [a, y + ch * .5 + 1.5, 0], [b, y + ch * .5 + 1.5, 0], [.50, .60, .64], MZ.CAM); if (B.yk) B.blok(a, y + ch * .5, s * e / 4, .09, .8, e / 2, [.55, .57, .57], MZ.CELIK); } }
  if (B.yk) for (const s of [-1, 1]) if (w > 18) B.blok(s * w * .36, H + ch * .4, d * .16, .9, 2.4, .9, [.45, .25, .17], MZ.TAS, KRS, 0);
}
function* cibGecitCam(B, { w, d }) { // bloklar arasında ak iskeletli, camlı üst örtü
  const A = [.80, .81, .80], h = 9.4, n = B.s(2, Math.round(w / 3)); for (let i = 0; i < n; i++) { const a = -w / 2 + w * i / n, b = -w / 2 + w * (i + 1) / n; B.dort([a, h, d / 2], [b, h, d / 2], [b, h + 1.7, 0], [a, h + 1.7, 0], A, MZ.CELIK); B.dort([b, h, -d / 2], [a, h, -d / 2], [a, h + 1.7, 0], [b, h + 1.7, 0], A, MZ.CELIK); if (B.yk) { B.blok(a, h + .02, 0, .16, 1.75, .3, [.6, .62, .62], MZ.CELIK); for (const s of [-1, 1]) if (!(i & 1)) B.blok(a, 0, s * (d / 2 - .2), .22, h, .22, [.72, .73, .72], MZ.CELIK, null); } } if (B.yk) for (const s of [-1, 1]) B.blok(0, h - .35, s * d / 2, w, .4, .18, [.70, .71, .70], MZ.CELIK);
}
// Köşeleri haritadan gelen düz çatılı kütle: P köşeler, U çatı üçgenleri
function cibPrizma(B, P, U, y, h, r, m, cr, k = 1) { let a = 0; P.forEach((p, i) => { const q = P[(i + 1) % P.length]; a += p[0] * q[1] - q[0] * p[1]; }); const D = P.map(p => [p[0] * k, p[1] * k]); D.forEach((p, i) => { let q = D[(i + 1) % D.length]; if (a > 0) [p, q] = [q, p]; B.dort([p[0], y, p[1]], [q[0], y, q[1]], [q[0], y + h, q[1]], [p[0], y + h, p[1]], r, m); }); if (cr) for (const t of U) { let [i, j, l] = t; const x = (D[j][0] - D[i][0]) * (D[l][1] - D[i][1]) - (D[l][0] - D[i][0]) * (D[j][1] - D[i][1]); if (x > 0) [j, l] = [l, j]; const g = i => [D[i][0], y + h, D[i][1]], N = [0, 1, 0], u = i => [D[i][0], D[i][1]]; B.tri(g(i), g(j), g(l), N, N, N, cr, 0, u(i), u(j), u(l)); } }
function* cibSpor(B) { // spor salonu: ak sıvalı yüksek kütle, üstte bant pencere, açık renk çatı
  const A = [.74, .75, .74], P = CIB_V.spor; B.f = .3; cibPrizma(B, P, CIB_V.sporU, -8, 14.6, [.70, .69, .66], 0); cibPrizma(B, P, CIB_V.sporU, 6.6, 1.7, [.56, .60, .62], MZ.CAM); cibPrizma(B, P, CIB_V.sporU, 8.3, 1.5, A, MZ.CELIK, [.62, .63, .62]); yield; if (B.yk) { cibPrizma(B, P, CIB_V.sporU, 9.8, .5, [.66, .67, .66], MZ.CELIK, null, .992); B.yer(0, 9.8, 0, .52); for (const x of [-8, -3, 2]) B.blok(x, 0, -6, 3.2, 1.1, 1.8, [.52, .54, .55], MZ.CELIK); B.blok(7, 0, 4, 4.4, 1.7, 2.4, [.46, .48, .49], MZ.CELIK); for (const z of [-1.5, 1.5, 4.5]) B.blok(-4, 0, z, 12, .5, .9, [.40, .47, .50], MZ.CAM); B.geri(); } B.f = 0;
}
function* cibAcili(B) { // açılı kurşuni çatılı yapı, üstünde basamaklı teraslar
  const P = CIB_V.aci, m = P.reduce((a, p) => [a[0] + p[0] / P.length, a[1] + p[1] / P.length], [0, 0]); B.f = .4; cibPrizma(B, P, CIB_V.aciU, -8, 15, [.60, .60, .58], MZ.PENCERE); cibPrizma(B, P, CIB_V.aciU, 7, .5, [.45, .48, .50], MZ.CELIK, [.40, .44, .47], 1.03); yield;
  B.yer(m[0], 7.5, m[1], .42); B.kirma(-4, 0, -2, 11, 11, 2.6, [.36, .41, .45], MZ.CELIK, .3); B.blok(6, 0, 1, 7, 3, 11, [.70, .68, .64], MZ.PENCERE, [.66, .65, .62], 0); B.blok(2, 0, 7, 6, 1.5, 5, [.72, .70, .66], 0, [.68, .66, .62], 0); if (B.yk) { tirabzanH(B, 6, 3, 1, 7, 11, [.2, .21, .22], 1, MZ.PARMAK, 0); B.blok(-7, 0, 6, 2, 1.2, 1.6, [.5, .52, .53], MZ.CELIK); } B.geri(); B.f = 0;
}
function* cibLokanta(B, { w, d, n }) { // kıyıya bakan alçak lokanta: camlı ön yüz, ak saçak, tente
  const r = [[.76, .74, .69], [.70, .66, .58], [.74, .72, .70]][n % 3], t = [[.60, .59, .55], [.10, .22, .32], [.46, .12, .09], [.62, .60, .56]][n % 4], h = 4.4 + n % 2 * 2.6; B.f = .5; B.blok(0, -5, 0, w, 5.02, d, [.44, .42, .38]); if (B.yk) { B.dort([w / 2, 0, -d / 2], [-w / 2, 0, -d / 2], [-w / 2, h, -d / 2], [w / 2, h, -d / 2], r, 0); for (const s of [-1, 1]) B.dort(s > 0 ? [w / 2, 0, d / 2] : [-w / 2, 0, -d / 2], s > 0 ? [w / 2, 0, -d / 2] : [-w / 2, 0, d / 2], s > 0 ? [w / 2, h, -d / 2] : [-w / 2, h, d / 2], s > 0 ? [w / 2, h, d / 2] : [-w / 2, h, -d / 2], r, 0); const m = Math.max(2, Math.round(w / 2)); B.dort([-w / 2, 0, d / 2], [w / 2, 0, d / 2], [w / 2, h, d / 2], [-w / 2, h, d / 2], [.62, .60, .56], MZ.VITRIN, 0, 0, [0, 0], [m, 0], [m, h > 5 ? 3 : 2], [0, h > 5 ? 3 : 2]); } else B.blok(0, 0, 0, w, h, d, r, MZ.PENCERE, null);
  B.blok(0, h, 0, w + .7, .35, d + .7, [.80, .80, .78], MZ.CELIK, [.74, .74, .72], 0); if (B.yk) { B.dort([-w / 2, 2.5, d / 2 + 2], [w / 2, 2.5, d / 2 + 2], [w / 2, 3.2, d / 2], [-w / 2, 3.2, d / 2], t, MZ.BOYA); B.dort([w / 2, 2.48, d / 2 + 2], [-w / 2, 2.48, d / 2 + 2], [-w / 2, 3.18, d / 2], [w / 2, 3.18, d / 2], t, MZ.BOYA); for (let x = -w / 2 + 1; x < w / 2 - .5; x += 2.2) { B.blok(x, 0, d / 2 + 1, .75, .74, .75, [.72, .70, .66], MZ.BOYA); for (const s of [-1, 1]) B.blok(x + s * .72, 0, d / 2 + 1, .38, .46, .42, [.30, .19, .10], MZ.BOYA); } for (const s of [-1, 1]) B.blok(s * w * .22, h + .35, -d * .1, 1.3, .8, 1, [.56, .58, .58], MZ.CELIK); } B.f = 0;
}
function* cibKulube(B, { w, d }) { B.f = .4; B.blok(0, -3, 0, w, 3.05, d, [.45, .43, .40]); B.blok(0, 0, 0, w, 3.3, d, [.70, .68, .62], B.yk ? 0 : MZ.PENCERE, null); if (B.yk) { const m = Math.max(2, Math.round(w / 1.6)); for (const s of [1, -1]) { B.yer(0, 0, 0, s > 0 ? 0 : PI); B.dort([-w * .42, .8, d / 2 + .03], [w * .42, .8, d / 2 + .03], [w * .42, 2.7, d / 2 + .03], [-w * .42, 2.7, d / 2 + .03], [.34, .36, .36], MZ.VITRIN, 0, 0, [0, 0], [m, 0], [m, 1], [0, 1]); B.geri(); } } B.blok(0, 3.3, 0, w + 1.2, .3, d + 1.2, [.32, .34, .35], MZ.CELIK, [.42, .43, .43], 0); B.f = 0; }
function* cibCesme(B) { const M = [.72, .69, .62]; B.f = .3; B.blok(0, -2, 0, 3.4, 2.2, 2.6, [.52, .50, .46]); B.blok(0, .2, -.1, 2.9, 3.3, 1.9, M, B.yk ? MZ.MERMER : 0, null); if (B.yk) { B.yer(0, .2, .86, 0); goz(B, -1.45, 0, 2.9, 3.3, M, { w: 1.4, h: 1.5, a: .5, k: 2, d: .3, s: .18 }); B.geri(); B.blok(0, .2, 1.35, 1.7, .55, .8, M, MZ.MERMER, [.3, .36, .38], 0); } B.kirma(0, 3.5, -.1, 2.9, 1.9, .9, KRS, MZ.KURSUN, .55); B.f = 0; }
function* cibPeron(B, { w, d, n }) { // tramvay durağı: alçak peron, iki camlı sundurma
  B.blok(0, -1, 0, w, 1.32, d, [.52, .51, .48], 0, [.50, .485, .455], 0); if (!B.yk && n) return; const C = [.24, .27, .29], L = Math.min(13, w * .36); for (const s of w > 30 ? [-1, 1] : [0]) { const x = s * w * .24; B.blok(x, 3.05, -.1, L, .16, Math.min(d, 2.6), C, MZ.CELIK); if (B.yk) { for (const e of [-1, 0, 1]) B.blok(x + e * (L / 2 - .5), .32, -d * .2, .14, 2.75, .14, C, MZ.CELIK); B.dort([x - L / 2 + .5, .6, -d * .2], [x + L / 2 - .5, .6, -d * .2], [x + L / 2 - .5, 2.6, -d * .2], [x - L / 2 + .5, 2.6, -d * .2], [.40, .46, .48], MZ.CAM); B.dort([x + L / 2 - .5, .6, -d * .2 - .04], [x - L / 2 + .5, .6, -d * .2 - .04], [x - L / 2 + .5, 2.6, -d * .2 - .04], [x + L / 2 - .5, 2.6, -d * .2 - .04], [.40, .46, .48], MZ.CAM); for (const e of [-1, 1]) B.blok(x + e * L * .24, .32, -d * .2 + .45, 2, .45, .42, [.42, .27, .14], MZ.BOYA); } } if (B.yk) B.blok(0, .325, d / 2 - .35, w - .6, .012, .28, [.66, .52, .12], MZ.BOYA);
}
function* cibDurak(B, { w, d }) { const C = [.20, .22, .24]; B.blok(0, 2.5, 0, w, .14, d, C, MZ.CELIK); if (!B.yk) return; for (const s of [-1, 1]) B.blok(s * (w / 2 - .15), 0, -d * .35, .1, 2.5, .1, C, MZ.CELIK); for (const e of [1, -1]) B.dort([-e * w * .46, .4, -d * .38], [e * w * .46, .4, -d * .38], [e * w * .46, 2.3, -d * .38], [-e * w * .46, 2.3, -d * .38], [.40, .46, .48], MZ.CAM); B.blok(-w * .1, 0, -d * .2, 2.6, .46, .42, [.34, .35, .35], MZ.CELIK); B.blok(w * .42, .3, 0, .12, 1.9, 1.2, [.62, .63, .62], MZ.CELIK); }
// Bağlı yat: gövde, camlı kamara, güverte; uz: iki katlı büyük olan
function yatCiz(B, uz) {
  const A = [.82, .82, .80], K = [.022, .028, .034], T = [.40, .25, .13], G = [.66, .66, .64]; tekneGovde(B, 13, 3.9, 1.25, A, uz ? [.05, .07, .10] : [.10, .11, .12], -.6, T, 1.9); for (const s of [-1, 1]) B.kutu(-.4, .62, s * 1.86, 4.6, .26, .06, K, MZ.BOYA);
  B.kutu(-.6, .85, 0, 6.4, 1.15, 2.9, A, MZ.BOYA); B.kutu(-.5, 1.22, 0, 6.7, .52, 2.96, K, MZ.BOYA); B.dort([2.6, 2.0, 1.4], [2.6, 2.0, -1.4], [4.3, 1.2, -1.1], [4.3, 1.2, 1.1].map((v, i) => v), K, MZ.BOYA); B.dort([2.6, 2.0, -1.4], [2.6, 2.0, 1.4], [4.3, 1.2, 1.1], [4.3, 1.2, -1.1], K, MZ.BOYA); B.kutu(-.5, 2.0, 0, 6.9, .14, 3.1, A, MZ.BOYA);
  if (uz) { B.kutu(-.2, 2.14, 0, 3.6, .8, 2.3, A, MZ.BOYA); B.kutu(.1, 2.4, 0, 3.4, .42, 2.36, K, MZ.BOYA); B.kutu(-.6, 3.7, 0, 4.2, .12, 2.6, G, MZ.BOYA); for (const x of [-2.4, 1]) for (const s of [-1, 1]) cubuk(B, [x, 2.2, s * 1.1], [x, 3.72, s * 1.1], .04, G); cubuk(B, [-1.4, 3.8, 0], [-1.8, 5.4, 0], .04, G); } else { cubuk(B, [-1.6, 2.1, .9], [-2.2, 3.3, .7], .04, G); cubuk(B, [-1.6, 2.1, -.9], [-2.2, 3.3, -.7], .04, G); cubuk(B, [-2.2, 3.3, .7], [-2.2, 3.3, -.7], .05, G); }
  B.kutu(-4.9, .75, 0, 1.2, .4, 2.6, [.70, .68, .62], MZ.BOYA); B.kutu(3.6, 1.18, 0, 1.6, .16, 1.5, [.70, .68, .62], MZ.BOYA); for (const s of [-1, 1]) { cubuk(B, [.8, 1.95, s * 1.75], [5.7, 2.15, s * .55], .022, G); cubuk(B, [5.7, 1.6, s * .55], [5.7, 2.15, s * .55], .022, G); for (const x of [-3.6, -.6, 2]) B.torna(x, .15, s * 2.02, [[.04, 0], [.13, .08], [.13, .5], [.04, .58]], 6, uz ? [.04, .07, .16] : [.76, .76, .72], MZ.BOYA); }
}
function cibYatlar() {
  const m = sahilMlz(), L = CIB_V.yat; CIB.yat = [L.filter(y => y[3] < 15), L.filter(y => y[3] > 14)].map((l, u) => {
    const g0 = inceGeo(B => yatCiz(B, u)), g = new THREE.InstancedBufferGeometry(), a = new Float32Array(l.length * 4), b = new Float32Array(l.length * 4); for (const k in g0.attributes) g.setAttribute(k, g0.attributes[k]); if (g0.index) g.setIndex(g0.index);
    l.forEach(([x, z, y, boy, c], i) => { a.set([x, -.05, z, y / 1000], i * 4); b.set([boy / 13 * AO, c / 90, .8, 0], i * 4); CARP.push([x, z, boy * AO * .34, -99, 2.6, 1]); }); g.setAttribute('iA', new THREE.InstancedBufferAttribute(a, 4)); g.setAttribute('iB', new THREE.InstancedBufferAttribute(b, 4)); g.instanceCount = l.length; g.boundingSphere = new THREE.Sphere(new V3(-2335, 0, -330), 175); const e = katman(new THREE.Mesh(g, m), ...kaliteNo > 1 ? [0, 1, 2] : [0]); e.matrixAutoUpdate = false; SAHNE.add(e); return e;
  });
}
const cibYatta = (x, z) => cibIc(x, z) && CIB_V.yat.some(y => Math.hypot(y[0] - x, y[1] - z) < y[3] * AO * .5 + 3);
function cibYerlestir() {
  for (const [x, z, r = 1.5] of CIB_V.bos) BOSLUK.push([x, z, r]); const C = { u: cibFabrika, t: cibGecitCam, l: cibLokanta, k: cibKulube, c: cibCesme, p: cibPeron, d: cibDurak }, BOY = { u: 15.5, t: 11, l: 5, k: 3.5, c: 3, d: 2.6 }, ADIM = t => t === 'u' ? 5 : 7;
  CIB_V.y.forEach(([t, x, z, w, d, r, g = ''], n) => { r /= 1000; const c = Math.cos(r), s = Math.sin(r), nk = (a, b) => [x + (a * c + b * s) * AO, z + (-a * s + b * c) * AO], Y = [[0, 0], [-.45, -.45], [.45, -.45], [.45, .45], [-.45, .45]].map(([a, b]) => yuk(...nk(a * w, b * d))), y = t === 'p' || t === 'd' ? Math.max(...Y.slice(0, 1)) : t === 'u' || t === 't' ? 3.4 : Math.max(...Y); const Y0 = t === 'u' || t === 't' ? Math.max(y, Math.max(...Y) - 1.2) : y; basEkle(C[t], x, Y0 + .05, z, r, 1, { o: { w, d, g, n } });
    if (BOY[t]) for (let i = 0, m = Math.max(1, Math.ceil(w * AO / ADIM(t) - .3)); i < m; i++) for (let j = 0, q = Math.max(1, Math.ceil(d * AO / ADIM(t) - .3)); j < q; j++) engelYaz(...nk(((i + .5) / m - .5) * w, ((j + .5) / q - .5) * d), 3, Y0 + BOY[t] * AY); });
  basEkle(cibSpor, -2422, yuk(-2422, -308) + .3, -308, 0, 1, { o: {} }); basEkle(cibAcili, -2413, yuk(-2413, -290) + .3, -290, 0, 1, { o: {} }); for (const [x, z, h] of [[-2428, -312, 10], [-2418, -304, 10], [-2422, -308, 10], [-2414, -290, 9]]) engelYaz(x, z, 6, yuk(x, z) + h * AY);
  YER.cibali = { x: -2352, y: 8, z: -300 };
}
