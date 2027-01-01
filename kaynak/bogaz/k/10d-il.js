// ─────────────────────────────────────────────────────────────
//  BÜTÜN İSTANBUL
//  Ayrıntılı alanın (G) dışı iki katmandır. il.bin: ilin tamamı 120 birimlik kaba ızgarada, 39 ilçe ve 963 mahalle sınırı, ana yollar;
//  gezi açıldıktan sonra iner. il/i-j.bin: 2400 birimlik karolar; yalnızca yaklaşılan yer iner, uzaklaşınca silinir.
//  Veriyi kaynak/bogaz/veri/il_*.py üretir. Bina biçimi ve yol yine Overture Maps / OpenStreetMap, sınırlar OpenStreetMap
// ─────────────────────────────────────────────────────────────
GL.ilUni = `uniform sampler2D tIlce;uniform vec4 uIlce;uniform float uKum;`;
// Uzaktan bakınca her ilçe kendi soluk rengini alır, ilin dışı söner. uIlce: x güç, y ilin dışı
GL.ilZemin = `if(uIlce.x+uIlce.y>.004){vec4 iq=texture(tIlce,(x-vec2(${IL.KX}.,${IL.KZ}.))/vec2(${IL.kx * IL.KB}.,${IL.kz * IL.KB}.));vec3 ir=iq.rgb/max(iq.a,.004);ir*=ir;float ig=mix(dot(al,vec3(.3,.6,.1)),.135,yk*.8),ic_=smoothstep(.0,.5,iq.a)*(1.-gol);al=mix(al,uStil>1.5?ir*.05+al*.5:ir*(.43+ig*1.10)+al*.28,uIlce.x*ic_);al=mix(al,vec3(ig)*vec3(.98,.97,.94)*.8,uIlce.y*(1.-smoothstep(.1,.6,iq.a))*(1.-gol));}`;
// Suyun kıyıya uzaklığı: ayrıntılı alanın dışında kaba ızgara, göz yakınındaysa 12 birimlik pencere (aynı dokunun alt yarısı)
GL.ilSu = `uniform sampler2D tIlSu;uniform vec4 uIlSu;float ilSd(vec2 p){if(uIlSu.w<.5)return -400.;vec2 a=(p-uIlSu.xy)/12.;if(uIlSu.z>.5&&all(greaterThan(a,vec2(2.)))&&all(lessThan(a,vec2(398.))))return textureLod(tIlSu,(a+vec2(.5,461.5))/vec2(881.,862.),0.).r;a=(p-vec2(${IL.KX}.,${IL.KZ}.))/120.;if(any(lessThan(a,vec2(0.)))||any(greaterThan(a,vec2(880.,460.))))return -4000.;vec2 kn=min(a,vec2(880.,460.)-a);float s=textureLod(tIlSu,(a+.5)/vec2(881.,862.),0.).r;return min(kn.x,kn.y)<23.?min(s,-200.):s;}`;
IL.u = { tIlce: { value: null }, uIlce: { value: new V4(0, 0, 0, 0) } };
IL.su = { tIlSu: { value: null }, uIlSu: { value: new V4(0, 0, 0, 0) }, uSuB: { value: 1 } };
Object.assign(IL, { hazir: false, hata: 0, var2: null, is: null, bek: 0, grup: [], cz: null, ad: [], EN: [5, 9, 14, 20][kaliteNo], son: 0 });
// Yumuşak, birbirinden ayrılan ilçe renkleri: komşu iki ilçe aynı rengi almaz
const IL_RENK = ['#e8b48a', '#a9c98f', '#8fb8d6', '#d9a3b4', '#e6cf86', '#a7a3d2', '#8fc9bd', '#d8b2d6'];
async function ilKur() {
  if (QS.get('il') === '0' || !window.SEYIR_VERI?.ilK) { IL.yok = true; return; }
  for (;;) try { await ilOku(paketAc(await veri('il').then(ac))); return; } catch (e) { if (IL.var2) { console.warn('Bütün İstanbul kurulamadı', e); IL.yok = true; return; } ++IL.hata; await new Promise(r => { const f = () => { removeEventListener('online', f); clearTimeout(t); r(); }, t = setTimeout(f, Math.min(12e4, 2500 * 2 ** IL.hata)); addEventListener('online', f); }); }
}
async function ilOku({ bas: [nx, nz, np], b }) {
  const T = IL.T, N = nx * nz, SDk = duzlem(b[0], nx, nz, 4), E = duzlem(b[1], nx, nz, 1), HK = new Float32Array(N), PK = new Float32Array(N), DK = new Float32Array(N), oy = b[2], yg = b[3]; IL.var2 = b; await soluk();
  for (let k = 0; k < N; k++) { const d = SDk[k], o = (oy[k] & 15) / 15, g = (yg[k] >> 5) / 7, yo = (yg[k] & 31) / 40; HK[k] = araziYuk(d, E[k]); PK[k] = g > .3 ? -g : o; DK[k] = d < 4 ? 0 : (oy[k] >> 4) / 15 > yo * 3 ? -(oy[k] >> 4) / 15 * (1 - o) : sat(yo * 1.9) * (1 - o * .7); if (!(k & 65535)) await soluk(); }
  Object.assign(T, { HM: HK, SD: SDk, PM: PK, DN: DK }); IL.sayi = b[9] ? new Uint16Array(b[9].slice().buffer) : null; const J = JSON.parse(new TextDecoder().decode(b[8])); IL.ilce = J.ilce; IL.mah = J.mah; IL.ait = J.ait;
  // halkalar: her mahalle parçasının sınırı, birer birimlik köşelerle
  { const s = new Uint16Array(b[4].slice().buffer), v = b[5]; let o = 0, q = 0, x = 0, z = 0; const al = () => { let r = 0, k = 0, c; do { c = v[o++]; r |= (c & 127) << k; k += 7; } while (c > 127); return r & 1 ? -(r + 1 >> 1) : r >> 1; }; IL.halka = Array.from({ length: np }, () => { const H = [], n = s[q++]; for (let i = 0; i < n; i++) { const m = s[q++], P = new Int32Array(m * 2); for (let j = 0; j < m; j++) { x += al(); z += al(); P[j * 2] = x; P[j * 2 + 1] = z; } H.push(P); } return H; }); }
  IL.kutu = IL.halka.map(H => { let a = 1e9, c = 1e9, d = -1e9, e = -1e9; for (const P of H) for (let i = 0; i < P.length; i += 2) { a = Math.min(a, P[i]); d = Math.max(d, P[i]); c = Math.min(c, P[i + 1]); e = Math.max(e, P[i + 1]); } return [a, c, d, e]; }); await soluk();
  IL.yol = cizgiler(b[6], b[7], Int32Array); await soluk(); await ilRenkler(); await soluk(); await ilceDoku(); ilSuDoku(); IL.var = 1; await soluk(); await ilAg(); await ilSinir(); await ilDerle(...IL.cz.ilce.M.map(m => m.material)); ilMini(); await soluk(); ilAdlar(); await soluk(); for (const m of ARAZI.ufuk) { ARAZI.grup.remove(m); m.geometry.dispose(); } ARAZI.ufuk.length = 0; await soluk(); await isitEkle(ilYapitlar); await soluk(); await isitEkle(() => hatlarKur(b[10], b[11])); await soluk(); await isitYeni(); IL.hazir = true; if (ISIK) ISIK.ilk = true; const m = IL.git; IL.git = null; if (m && O.durum === 'uc' && !O.tarih && !O.gezi && !O.foto && !D.gemi && performance.now() - IL.gitT < 45000) git(m);
}
// Komşu ilçeler farklı renk alsın diye sırayla, komşularda olmayan ilk renk seçilir
async function ilRenkler() {
  const S = new Map(), n = IL.ilce.length, K = Array.from({ length: n }, () => new Set()); IL.parca = [];
  for (let m = 0; m < IL.halka.length; m++) { const H = IL.halka[m]; if (!(m & 31)) await soluk(); for (const P of H) for (let i = 0, k = P.length - 2; i < P.length; k = i, i += 2) { const a = P[k], b = P[k + 1], c = P[i], d = P[i + 1]; if (a === c && b === d) continue; const an = a < c || a === c && b < d ? a + ',' + b + ',' + c + ',' + d : c + ',' + d + ',' + a + ',' + b; const e = S.get(an); if (e) e.push(m); else S.set(an, [m, a, b, c, d]); } }
  // tür: 0 ilin dışı ya da kıyı, 1 ilçe sınırı, 2 mahalle sınırı
  for (const e of S.values()) { const [m, a, b, c, d, r] = e, i = IL.ait[m], j = r === undefined ? -1 : IL.ait[r]; if (j >= 0 && j !== i) { K[i].add(j); K[j].add(i); } IL.parca.push([j < 0 ? 0 : j === i ? 2 : 1, a, b, c, d]); }
  const R = new Int8Array(n).fill(-1); for (const i of [...K.keys()].sort((a, b) => K[b].size - K[a].size)) { const u = new Set([...K[i]].map(j => R[j])); let c = i % IL_RENK.length; for (let t = 0; t < IL_RENK.length && u.has(c); t++) c = (c + 3) % IL_RENK.length; R[i] = c; } IL.renk = R;
}
const ilYolu = (g, P, k) => { g.moveTo(P[0] * k, P[1] * k); for (let i = 2; i < P.length; i += 2) g.lineTo(P[i] * k, P[i + 1] * k); g.closePath(); };
// İlçe renkleri: içi soluk, sınıra yaklaştıkça koyulaşan bant (eski atlaslardaki gibi)
async function ilceDoku() {
  const w = kaliteNo ? 2816 : 1408, h = w * 23 / 44, k = w / (IL.kx * IL.KB), c = tuval(w, h), g = c.getContext('2d'); g.lineJoin = 'round';
  for (let i = 0; i < IL.ilce.length; i++) { const Y = new Path2D(), D = { moveTo: (x, y) => Y.moveTo(x, y), lineTo: (x, y) => Y.lineTo(x, y), closePath: () => Y.closePath() }; IL.halka.forEach((H, m) => { if (IL.ait[m] === i) for (const P of H) ilYolu(D, P, k); }); g.fillStyle = IL_RENK[IL.renk[i]]; g.fill(Y, 'evenodd'); await soluk(); }
  // sınır bandı: her ilçenin sınırı kendi renginin koyusuyla içeri doğru üç kat çizilir
  const B = {}; for (const [t, a, b, x, z] of IL.parca) if (t === 1) (B.x ??= []).push(a, b, x, z); g.globalCompositeOperation = 'source-atop'; g.strokeStyle = 'rgba(70,52,44,.13)'; for (const e of [22, 13, 6]) { g.lineWidth = e * w / 2816; g.beginPath(); for (let i = 0; i < B.x.length; i += 4) { g.moveTo(B.x[i] * k, B.x[i + 1] * k); g.lineTo(B.x[i + 2] * k, B.x[i + 3] * k); } g.stroke(); await soluk(); }
  const t = new (Object.getPrototypeOf(THREE.DataTexture))(c); t.flipY = false; t.premultiplyAlpha = true; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; await dokuSerit(t, c); IL.u.tIlce.value = t;
}
function ilSuDoku() {
  const { nx, nz, SD } = IL.T, d = IL.suD = new Uint16Array(881 * 862), h = THREE.DataUtils.toHalfFloat; for (let i = 0; i < nx * nz; i++) d[i] = h(clamp(SD[i], -4000, 4000)); for (let i = nx * nz; i < d.length; i++) d[i] = h(-400);
  const t = new THREE.DataTexture(d, 881, 862, THREE.RedFormat, THREE.HalfFloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; IL.su.tIlSu.value = t; IL.su.uIlSu.value.w = 1;
}
// Göz çevresindeki 4800 birimlik pencere 12 birimlik karolardan doldurulur: köpük ve sığlık kıyıya tam oturur
async function ilSuPencere(x, z) {
  if (IL.pen) return; IL.pen = true; const kn = IL.kn; const x0 = Math.round((x - 2400) / 600) * 600, z0 = Math.round((z - 2400) / 600) * 600, d = IL.suD, h = THREE.DataUtils.toHalfFloat, y = new Uint16Array(401 * 401); for (let j = 0; j < 401; j++) { for (let i = 0; i < 401; i++) y[j * 401 + i] = h(clamp(kiyi(x0 + i * 12, z0 + j * 12), -4000, 4000)); if (!(j & 7)) await soluk(4); }
  for (let j = 0; j < 401; j++) d.set(y.subarray(j * 401, j * 401 + 401), (461 + j) * 881); IL.su.tIlSu.value.needsUpdate = true; IL.su.uIlSu.value.set(x0, z0, 1, 1); IL.penY = [x0 + 2400, z0 + 2400, kn]; IL.pen = false;
}
// ── Kaba arazi ── dört karoluk öbekler tek çizimdir; içinden biri ayrıntılı açılınca öbek karolara ayrılır
// Uzaktan bakılan kaba arazi: iki gözde bir köşe. Öbeğin kenarında bütün köşeler durur, komşusuyla arasında çatlak kalmaz
function kabaSeyrek(w, h, vr) {
  const r = []; for (let j = 0; j < h - 1; j += 2) for (let i = 0; i < w - 1; i += 2) {
    const o = j * w + i; if (!(vr[o] || vr[o + 1] || vr[o + w] || vr[o + w + 1])) continue; const L = [], ek = (q, orta) => L.push([q, orta]);
    ek(o); if (!i) ek(o + w, 1); ek(o + 2 * w); if (j === h - 3) ek(o + 2 * w + 1, 1); ek(o + 2 * w + 2); if (i === w - 3) ek(o + w + 2, 1); ek(o + 2); if (!j) ek(o + 1, 1);
    const b = Math.max(0, L.findIndex(q => q[1])), n = L.length; for (let k = 1; k < n - 1; k++) r.push(L[b][0], L[(b + k) % n][0], L[(b + k + 1) % n][0]);
  } return r;
}
function kabaLod(x, z, hr) { for (const g of IL.grup) { const q = g.m.geometry; if (!q._uz) continue; const s = q.boundingSphere, u = hr ? 0 : hip(s.center.x - x, s.center.z - z) - 6800, i = u > (q.index === q._uz ? 4600 : 5200) ? q._uz : q._ix; if (q.index !== i) q.index = i; } }
function kabaAg(i0, j0, n, m) {
  const T = IL.T, { nx, nz, c, HM, SD, PM, DN } = T, w = Math.min(n * 20, nx - 1 - i0 * 20) + 1, h = Math.min(m * 20, nz - 1 - j0 * 20) + 1, p = new Float32Array(w * h * 3), no = new Float32Array(w * h * 3), ge = new Float32Array(w * h * 3), ix = [], vr = new Uint8Array(w * h), Y = q => SD[q] > 0 ? Math.max(HM[q], 1.4) : 1.4; let top = 0, ic = false;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const I = i0 * 20 + i, J = j0 * 20 + j, q = J * nx + I, k = (j * w + i) * 3, x = T.x0 + I * c, z = T.z0 + J * c, y = icG(x, z) ? Math.max(yuk(x, z), .5) : Y(q), l = Y(J * nx + Math.max(I - 1, 0)), r = Y(J * nx + Math.min(I + 1, nx - 1)), u = Y(Math.max(J - 1, 0) * nx + I), d = Y(Math.min(J + 1, nz - 1) * nx + I), a = (l - r) / (2 * c), b = (u - d) / (2 * c), L = 1 / hip(a, 1, b);
    p[k] = x; p[k + 1] = y; p[k + 2] = z; no[k] = a * L; no[k + 1] = L; no[k + 2] = b * L; ge[k] = SD[q]; ge[k + 1] = PM[q]; ge[k + 2] = DN[q]; if (y > top) top = y; if (i === w - 1 || j === h - 1) continue; if (SD[q] <= 0 && SD[q + 1] <= 0 && SD[q + nx] <= 0 && SD[q + nx + 1] <= 0 || icG(x + 60, z + 60)) { if (icG(x + 60, z + 60)) ic = true; continue; } const o = j * w + i; vr[o] = 1; ix.push(o, o + w, o + 1, o + 1, o + w, o + w + 1); }
  if (!ix.length) return null; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(no, 3)); g.setAttribute('aGeo', new THREE.BufferAttribute(ge, 3)); g.setIndex(ix); if (n > 1 && !ic && w & 1 && h & 1) { g._ix = g.index; g._uz = new THREE.BufferGeometry().setIndex(kabaSeyrek(w, h, vr)).index; } const x = T.x0 + (i0 * 20 + (w - 1) / 2) * c, z = T.z0 + (j0 * 20 + (h - 1) / 2) * c; g.boundingSphere = new THREE.Sphere(new V3(x, top / 2, z), hip(w * c, h * c, top) / 2); return g;
}
const kabaKat = g => { const m = katman(new THREE.Mesh(g, IL.km), 0, 2); m.renderOrder = 3; ARAZI.grup.add(m); return m; };
// gölgelendiriciyi ekrana çıkmadan derler, ilk karede takılma olmaz
async function ilDerle(...M) { for (const m of M) try { await Promise.race([R.compileAsync(new THREE.Mesh(new THREE.BufferGeometry(), m), KAM, SAHNE), new Promise(r => setTimeout(r, 8000))]); } catch (e) {} }
async function ilAg() {
  IL.km = ARAZI.malz({ tYol: { value: null }, tAlan: { value: null }, uYolR: { value: new V4() }, uKum: { value: 1 } }, true); await ilDerle(IL.km);
  for (let j = 0; j < IL.kz; j += 4) for (let i = 0; i < IL.kx; i += 4) { const g = kabaAg(i, j, 4, 4); if (g) { const m = kabaKat(g); IL.grup.push({ i, j, m, p: null }); if (IL.grup.length === 1) await isitHazir(m); } await soluk(); }
}
function ilGrup() { // ayrıntılı açılan karonun kabası gizlenir
  for (const g of IL.grup) { let v = false; for (const T of IL.K.values()) if (T.hazir && T.i >= g.i && T.i < g.i + 4 && T.j >= g.j && T.j < g.j + 4) v = true; if (v && !g.p) { g.p = []; for (let b = 0; b < 4; b++) for (let a = 0; a < 4; a++) { if (g.i + a >= IL.kx || g.j + b >= IL.kz) continue; const q = kabaAg(g.i + a, g.j + b, 1, 1); if (q) g.p.push({ no: (g.i + a) * 64 + g.j + b, m: kabaKat(q) }); } } g.m.visible = !v; if (g.p) for (const q of g.p) q.m.visible = v && !IL.K.get(q.no)?.hazir; }
}
// ── Karolar ──
const ilYol = (i, j) => { const v = window.SEYIR_VERI?.ilK; return v ? v.replace('@', i + '-' + j) : null; };
async function karoAc(T) {
  T.ag = new AbortController(); const sn = setTimeout(() => T.ag.abort(), 25000); let v; try { const r = await agirAl(ilYol(T.i, T.j), { signal: T.ag.signal }); if (!r.ok) throw Error('karo ' + r.status); v = await r.arrayBuffer(); } finally { clearTimeout(sn); T.ag = null; }
  const { bas: [nb, np, nc], b } = paketAc(await ac(v)); await soluk(5); if (T.iptal) return;
  const n = T.nx = T.nz = 203, N = n * n, sd = duzlem(b[12], n, n, .5), E = duzlem(b[13], 103, 103, .25), HM = new Float32Array(N), PM = new Float32Array(N), DN = new Float32Array(N), ye = b[14], yo = b[15], kb = (a, c, d, e) => (9 * (c + d) - a - e) / 16, e2 = (i, j) => E[clamp(j, 0, 102) * 103 + clamp(i, 0, 102)], K = IL.T; T.c = 12; T.x0 = T.kx - 12; T.z0 = T.kz - 12;
  for (let j = 0; j < n; j++) { for (let i = 0; i < n; i++) {
    const k = j * n + i, x = T.x0 + i * 12, z = T.z0 + j * 12, I = i + 1 >> 1, J = j + 1 >> 1; let d = sd[k]; const a = Math.abs(d); if (a > 50) d = lerp(d, orn(K.SD, x, z, K), smooth(50, 62, a));
    let e; if (!(i & 1)) { const s = q => kb(e2(I - 1, q), e2(I, q), e2(I + 1, q), e2(I + 2, q)); e = j & 1 ? s(J) : kb(s(J - 1), s(J), s(J + 1), s(J + 2)); } else e = j & 1 ? e2(I, J) : kb(e2(I, J - 1), e2(I, J), e2(I, J + 1), e2(I, J + 2));
    let h = araziYuk(d, e); const dg = Math.max(G.x0 - x, x - G.x1, G.z0 - z, z - G.z1); if (dg < 168) { const cx = clamp(x, G.x0, G.x1), cz = clamp(z, G.z0, G.z1), t = 1 - smooth(0, 168, dg); h = lerp(h, orn(G.HM, cx, cz), t); d = lerp(d, orn(G.SD, cx, cz), t); } /* ayrıntılı alanla dikişsiz birleşir */
    sd[k] = d; HM[k] = h; const u = clamp((i - 1) / 2, 0, 99.99), v = clamp((j - 1) / 2, 0, 99.99), q = (v | 0) * 101 + (u | 0), f = (ye[q] & 15) / 15, g = (ye[q] >> 4) / 15 * .42, p = Math.min(1, f + g), gl = orn(K.PM, x, z, K), tr = Math.max(0, -orn(K.DN, x, z, K)), y2 = ikili(yo, 51, 51, u / 2, v / 2) / 40 * 1.9; PM[k] = gl < -.15 ? gl : p; DN[k] = d < 4 ? 0 : tr > .2 && y2 < .12 ? -tr : sat(y2) * (1 - p * .7);
  } if (!(j & 31)) await soluk(5); }
  if (T.iptal) return; Object.assign(T, { HM, SD: sd, PM, DN, OBS: HM.slice() });
  // yollar ve alanlar
  if (b[21]?.length) T.ust = ustCoz(b[21], b[22], b[23], b[24], T.kx, T.kz); if (b[25]?.length || b[27]?.length) T.kiyi = kiyiCoz(b[25], b[26], b[27], T.kx, T.kz); if (b[28]?.length) T.ypt = yapiCoz(b[28], b[29], T.kx, T.kz); T.nk = noktaCoz(b[30], 20);
  const L = T.L = Array.from({ length: 8 }, () => []); T.Lu = Array.from({ length: 8 }, () => []); for (const [t, P] of cizgiler(b[16], b[17])) { P.tek = t & 32; (t & 16 ? T.Lu : L)[t & 7].push(P); } const AL = cizgiler(b[18], b[19]); for (const q of AL) if (q[0] === 5 && adaMi(T.kx + q[1][0], T.kz + q[1][1])) q[0] = 4; /* Adalar'da çizgili otopark olmaz */ T.oto = AL.filter(q => q[0] === 5).map(q => q[1]); T.alan = alanDoku(AL, IL.KB, IL.KB); await soluk(5);
  T.cad = new Uint8Array(201 * 201); const dol = new Uint8Array(300 * 300), iz = (P, f, ad) => { for (let i = 2; i < P.length; i += 2) { const dx = P[i] - P[i - 2], dz = P[i + 1] - P[i - 1], m = Math.ceil(hip(dx, dz) / ad); for (let j = 0; j <= m; j++) f(P[i - 2] + dx * j / m, P[i - 1] + dz * j / m); } };
  for (let s = 0; s < 3; s++) for (const P of L[s]) iz(P, (x, z) => { const a = Math.round(x / 12), c = Math.round(z / 12); for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) if (a + u >= 0 && a + u < 201 && c + v >= 0 && c + v < 201) T.cad[(c + v) * 201 + a + u] = 1; }, 6);
  for (let s = 0; s < 5; s++) for (const P of yolHep(T, s)) { const r = YOL.KAL[s] / 2 + 1.5; iz(P, (x, z) => { for (let u = -r; u <= r; u += 5) for (let v = -r; v <= r; v += 5) { const a = (x + u) / 8 | 0, c = (z + v) / 8 | 0; if (a >= 0 && a < 300 && c >= 0 && c < 300) dol[c * 300 + a] = 1; } }, 5); }
  if (AL.some(([t]) => t === 10)) { const m = tuval(300, 300), q = m.getContext('2d', { willReadFrequently: true }); q.fillStyle = q.strokeStyle = '#f00'; for (const [t, P] of AL) if (t === 10) { q.beginPath(); ilYolu(q, P, 1 / 8); q.fill(); q.stroke(); } const d = q.getImageData(0, 0, 300, 300).data; for (let i = 0; i < 9e4; i++) if (d[i * 4] > 60) dol[i] = 1; } /* dere ve havuz: içine ağaç dikilmez */ await soluk(5);
  // binalar
  let duv = []; const uG = new THREE.DataTexture(Uint16Array.from(HM, THREE.DataUtils.toHalfFloat), n, n, THREE.RedFormat, THREE.HalfFloatType); uG.minFilter = uG.magFilter = THREE.LinearFilter; uG.needsUpdate = true; T.geo = uG; T.eM = turet(SEHIR.eM, { tGeo: { value: uG }, uGeoR: { value: new V4(T.x0 - 6, T.z0 - 6, 1 / (n * 12), 1 / (n * 12)) } });
  if (nb) { const B = T.B = binaCoz(kumeAl(b, 0, nb, np, 2e6 + T.no * 16384), T); B.g = { x0: T.kx, z0: T.kz, w: 75, h: 75 }; for (let i = 0; i < nb; i++) { const a = (B.x[i] - T.kx) / 8 | 0, c = (B.z[i] - T.kz) / 8 | 0; for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) if (a + u >= 0 && a + u < 300 && c + v >= 0 && c + v < 300) dol[(c + v) * 300 + a + u] = 1; } await soluk(5); duv = await bolgeKur(B, T); }
  if (T.iptal) return karoSil(T); T.rt = uzaklikHaritasi(duv, T); await soluk(5);
  if (nc) { const u = new Uint16Array(b[20].slice().buffer), l = [], s = Math.cos(KIBLE), q = Math.sin(KIBLE); for (let i = 0; i < nc; i++) { const x = T.kx + u[i], z = T.kz + u[i + nc], r = u[i + 2 * nc] / 100, y = yuk(x, z), k = r / 4.6; if (kiyi(x, z) < 6) continue; l.push(x, y + .3, z, k); engelYaz(x, z, r * 1.4, y + r * 4); T.carp.push([x, z, r * 1.2, -99, y + r * 3.4]); T.min.push([x + (s * 7.2 + q * 5.6) * k, y + .3 + 24.2 * k, z + (s * 5.6 - q * 7.2) * k, 1.45 * k]); const c = (z - T.kz) / 8 | 0, a = (x - T.kx) / 8 | 0; for (let v = -2; v < 3; v++) for (let w = -2; w < 3; w++) if (a + v >= 0 && a + v < 300 && c + w >= 0 && c + w < 300) dol[(c + w) * 300 + a + v] = 1; } if (l.length) { T.cm = camiDiz(l); T.cm.visible = false; CARP.push(...T.carp); MINARE.push(...T.min); } }
  // ağaçlar: ormanda sık, parkta ve mezarlıkta seyrek, sokak aralarında tek tük. Tek tek ağaç haritası yalnızca ayrıntılı alanda var
  { const m = tuval(100, 100), q = m.getContext('2d', { willReadFrequently: true }); q.fillStyle = '#f00'; for (const [t, P] of AL) if (t === 2) { q.beginPath(); ilYolu(q, P, 1 / 24); q.fill(); }
    // meydan, otopark, pist ve kumsala ağaç dikilmez; pist gibi uzun alanların çevresi de açık kalır
    q.globalCompositeOperation = 'lighter'; q.fillStyle = q.strokeStyle = '#00f'; q.lineWidth = 9; for (const [t, P] of AL) if (t > 3 && t < 10 && t !== 7) { q.beginPath(); ilYolu(q, P, 1 / 24); q.fill(); let a = 1e9, b = -1e9, c = 1e9, e = -1e9; for (let i = 0; i < P.length; i += 2) { a = Math.min(a, P[i]); b = Math.max(b, P[i]); c = Math.min(c, P[i + 1]); e = Math.max(e, P[i + 1]); } if (t < 6 && hip(b - a, e - c) > 620) q.stroke(); }
    const d = q.getImageData(0, 0, 100, 100).data, mez = new Uint8Array(1e4), D = new Uint8Array(9e4); for (let i = 0; i < 1e4; i++) mez[i] = d[i * 4] > 90;
    for (let j = 0; j < 300; j++) { for (let i = 0; i < 300; i++) { const k = j * 300 + i; if (dol[k]) continue; const x = T.kx + i * 8 + 4, z = T.kz + j * 8 + 4; if (icG(x, z)) continue; const o = (Math.min(j, 299) / 3 | 0) * 101 + (i / 3 | 0), f = (ye[o] & 15) / 15, g = (ye[o] >> 4) / 15, a = Math.round((x - T.x0) / 12), c = Math.round((z - T.z0) / 12), kk = c * n + a; if (sd[kk] < 7 || PM[kk] < 0) continue; const mq = (j / 3 | 0) * 100 + (i / 3 | 0); if (d[mq * 4 + 2] > 120) continue; const me = mez[mq], tr = DN[kk] < 0, h = hash2(i + T.no * 7, j + 3), pr = Math.max(f * .86, me ? .42 : g * .26, tr ? .010 : .055); if (h > pr) continue; const v = vnoise(x / 260 + 4, z / 260), s = f > .4 ? 3 + Math.floor(v * 3 + hash2(i, j + 51) * 1.6) : 1 + Math.floor(hash2(i, j + 51) * 4.4); D[k] = clamp(s, 1, 7) | Math.floor(hash2(i + 5, j) * 4) << 3; } if (!(j & 31)) await soluk(5); }
    const yer = await sokakAgaci(T, D); if (T.iptal) return karoSil(T); const A = { w: 300, h: 300, b: 8, x0: T.kx, z0: T.kz, D, mez, yer, T, BOY: AG.BOY, pi: Math.round((T.kx - G.x0) / PB), pj: Math.round((T.kz - G.z0) / PB) }; const o = []; for (let tur = 0; tur < 2; tur++) for (let j = 0; j < 300; j++) for (let i = 0; i < 300; i++) { const k = j * 300 + i; if (D[k] && !yer.has(k) && agacAt(i, j, o, A) && yer.binada?.(o[0] - T.kx, o[1] - T.kz)) D[k] = 0; } delete yer.binada; await soluk(5); await agacKur(0, 1e9, A); if (YAKIN.rA) { T.AG = A; YAKIN.ax = 1e9; } }
  if (T.iptal) return karoSil(T); karoMini(T); if (T.ust || T.kiyi || T.ypt) { await ustKaro(T); await soluk(5); if (T.iptal) return karoSil(T); }
  T.ar = await ARAZI.karo(T, { tYol: { value: T.rt.texture }, tAlan: { value: T.alan }, uYolR: { value: new V4(T.kx, T.kz, 1 / IL.KB, 1 / IL.KB) }, uKum: { value: 1 } }); if (T.iptal) return karoSil(T);
  ARAZI.ekle(T.ar); if (T.cm) T.cm.visible = true; for (const q of T.parca()) q.gizli = false; if (T.ustM) T.ustM.visible = true; T.hazir = true; IL.kn = (IL.kn || 0) + 1; ilYapiAc(T); ilGrup(); if (!ILY.kesin && T.kx <= 5593 && T.kx + IL.KB > 5593 && T.kz <= -12524 && T.kz + IL.KB > -12524) { ILY.kesin = true; yssKur(); } ARAZI.lod(BAKAN.x, BAKAN.z); if (ISIK) ISIK.ilk = true;
}
// Kaldırım ağaçları: cadde ve sokakların iki yanında aralıklı dizilir; yapının ve başka bir yolun üstüne gelen yer boş bırakılır. Yerleri temsilîdir
async function sokakAgaci(T, D) {
  const N = kaliteNo ? 1200 : 600, o1 = N / IL.KB, m = tuval(N, N), q = m.getContext('2d', { willReadFrequently: true }), B = T.B, yer = new Map(), n = B ? B.n : 0; q.scale(o1, o1); q.fillStyle = q.strokeStyle = '#f00'; q.lineJoin = 'round';
  const bosalt = async () => { q.getImageData(0, 0, 1, 1); await soluk(5); }; /* tuval çizimleri biriktirir, hepsini son okumada bir anda yapardı */
  for (let i = 0; i < n; i += 600) { q.beginPath(); for (let b = i; b < Math.min(n, i + 600); b++) { const x = B.x[b] - T.kx, z = B.z[b] - T.kz, c = Math.cos(B.aci[b]) / 4, s = Math.sin(B.aci[b]) / 4; for (let p = B.ilk[b]; p < B.ilk[b + 1]; p++) for (let j = 0, o = B.po[p]; j < B.pn[p]; j++, o += 2) { const u = x + B.k[o] * c - B.k[o + 1] * s, v = z + B.k[o] * s + B.k[o + 1] * c; j ? q.lineTo(u, v) : q.moveTo(u, v); } } q.fill('nonzero'); q.lineWidth = 2; q.stroke(); await bosalt(); if (T.iptal) return yer; }
  q.globalCompositeOperation = 'lighter'; q.strokeStyle = '#0f0'; for (let s = 0; s < 5; s++) { q.lineWidth = YOL.KAL[s] + .4; q.beginPath(); for (const P of yolHep(T, s)) for (let i = 0; i < P.length; i += 2) i ? q.lineTo(P[i], P[i + 1]) : q.moveTo(P[i], P[i + 1]); q.stroke(); await bosalt(); }
  const d = q.getImageData(0, 0, N, N).data, dolu = (x, z, u) => { const o = ((z * o1 | 0) * N + (x * o1 | 0)) * 4; return d[o] > u || d[o + 1] > u; }; m.width = m.height = 1; await soluk(5);
  yer.binada = (x, z) => x > 0 && z > 0 && x < IL.KB && z < IL.KB && d[((z * o1 | 0) * N + (x * o1 | 0)) * 4] > 200; // kırmızı kanal yapı, yeşil yol
  for (let s = 1; s < 4; s++) { const r = YOL.KAL[s] / 2 + 1.9, ad = s < 3 ? 8.5 : 11.5; for (const P of T.L[s]) { let kal = ad * .4; for (let i = 2; i < P.length; i += 2) { const dx = P[i] - P[i - 2], dz = P[i + 1] - P[i - 1], l = hip(dx, dz); if (l < .1) continue; let t = kal; for (; t < l; t += ad) for (const y of [-1, 1]) {
    const x = P[i - 2] + (dx * t - dz * y * r) / l, z = P[i - 1] + (dz * t + dx * y * r) / l; if (x < 2 || z < 2 || x > IL.KB - 2 || z > IL.KB - 2 || dolu(x, z, 110)) continue; const X = T.kx + x, Z = T.kz + z, h = hash2(X * 3 | 0, Z * 3 | 0), k = (z >> 3) * 300 + (x >> 3); if (h > (s < 3 ? .74 : .16 + .7 * smooth(.35, .65, vnoise(X / 210 + 7, Z / 210))) || icG(X, Z) || kiyi(X, Z) < 7) continue;
    D[k] = 2 + Math.floor(hash2(k, 5) * 2.6); yer.set(k, (Math.floor((x - (x >> 3) * 8) * 32) | Math.floor((z - (z >> 3) * 8) * 32) << 8) || 1); } kal = t - l; } } if (!(s & 1)) await soluk(5); }
  return yer;
}
const turet = (m, u) => { const n = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: m.vertexShader, fragmentShader: m.fragmentShader, side: m.side }); n.uniforms = { ...m.uniforms, ...u }; return n; };
function karoSil(T) {
  T.iptal = true; T.hazir = false; IL.K.delete(T.no); ilYapiSil(T); ustSil(T); if (T.ar) ARAZI.cikar(T.ar); const S = new Set(T.parca());
  const sok = m => { if (!m?.geometry) return; SAHNE.remove(m); const g = m.geometry; for (const k of Object.keys(g.attributes)) if (!g.attributes[k].isInstancedBufferAttribute) g.deleteAttribute(k); g.setIndex(null); g.dispose(); }; // ortak ağın dizileri kalır, yalnızca karonun kendi dizileri silinir
  for (const q of S) { for (const k of ['eY', 'eU', 'aY', 'aO', 'aU', 'cati']) sok(q[k]); SEHIR.parca.delete(q.k); } if (S.size) { let k = 0; for (const q of PARCA) if (!S.has(q)) PARCA[k++] = q; PARCA.length = k; }
  if (T.cm) { sok(T.cm); for (const [A, L] of [[CARP, T.carp], [MINARE, T.min]]) { const s = new Set(L); let k = 0; for (const q of A) if (!s.has(q)) A[k++] = q; A.length = k; } } T.eM?.dispose(); T.geo?.dispose(); T.alan?.dispose(); T.rt?.dispose(); T.mini = null; ilGrup();
}
const karoVar = (i, j) => window.SEYIR_VERI?.ilK && i >= 0 && j >= 0 && i < IL.kx && j < IL.kz && (!IL.sayi || IL.sayi[j * IL.kx + i] > 0);
// Hangi karolar açık kalsın: kuşta ve teknede gözün çevresi, haritada bakılan yer. Uzaktan bakınca karo inmez
const IL_SON = [5000, 6200, 7200, 7200]; // haritada bu uzaklıktan ötede binalar çizilmez: merkezde de ilçelerde de birlikte zemine çekilirler
function ilBat(v) { IL.bat = v; IL.u.uIlce.value.z = v / 70; for (const q of PARCA) for (const k of ['eY', 'eU', 'aY', 'aO', 'aU']) { const m = q[k]; if (!m || (m._bt || 0) === v) continue; const e = m.matrix.elements; m._bt = v; m._y0 ??= e[13]; e[13] = m.matrixWorld.elements[13] = m._y0 - v; } }
function ilAdim(dt) {
  if (!IL.hazir) return; const hr = D?.harita && O.durum === 'uc' && !O.tarih, d = hr ? D.y.d : 0, us = IL_SON[kaliteNo]; ilBat(hr ? smooth(us * .82, us, d) * 70 : 0); IL.u.uIlce.value.x = damp(IL.u.uIlce.value.x, hr && !O.katman ? smooth(4200, 9500, d) * lerp(.40, .80, smooth(9000, 28000, d)) : 0, 5, dt); IL.u.uIlce.value.y = damp(IL.u.uIlce.value.y, hr ? smooth(5200, 12000, d) : 0, 5, dt); IL.su.uSuB.value = Math.max(1, KAM.position.y / 5200); ilCizgi(hr, d);
  if ((IL.bek -= dt) > 0) return; IL.bek = .25; const cx = hr ? D.y.x : BAKAN.x + D.il.x * 700, cz = hr ? D.y.z : BAKAN.z + D.il.z * 700, EN = hr ? [8, 12, 16, 20][kaliteNo] : IL.EN, R0 = hr ? d > us ? 0 : clamp(d * .95, 1500, 4200) : [2100, 2900, 3600, 4400][kaliteNo], uz = (i, j) => hip(Math.max(0, Math.abs(IL.KX + (i + .5) * IL.KB - cx) - IL.KB / 2), Math.max(0, Math.abs(IL.KZ + (j + .5) * IL.KB - cz) - IL.KB / 2));
  kabaLod(cx, cz, hr); for (const T of [...IL.K.values()]) { T.u = uz(T.i, T.j); if (T.u > (hr && !R0 ? 9000 : R0 + 2200)) { if (T.calis) { T.iptal = T.vaz = true; T.ag?.abort(); } else karoSil(T); } }
  if (R0 && !IL.is) { const L = [], a = Math.floor((cx - R0 - IL.KX) / IL.KB), b = Math.floor((cx + R0 - IL.KX) / IL.KB), c = Math.floor((cz - R0 - IL.KZ) / IL.KB), e = Math.floor((cz + R0 - IL.KZ) / IL.KB); for (let i = a; i <= b; i++) for (let j = c; j <= e; j++) { const no = i * 64 + j, u = uz(i, j); if (u < R0 && karoVar(i, j) && !IL.K.has(no) && !(IL.kotu?.get(no) > O.t)) L.push([u, i, j]); }
    if (L.length) { L.sort((x, y) => x[0] - y[0]); if (IL.K.size >= EN) { let q = null; for (const T of IL.K.values()) if (!q || T.u > q.u) q = T; if (q && q.u > L[0][0] + 600 && !q.calis) karoSil(q); } if (IL.K.size < EN) karoIste(L[0][1], L[0][2]); } }
  if (!hr || d < 5000) { const p = IL.penY; if (Math.max(G.x0 - cx, cx - G.x1, G.z0 - cz, cz - G.z1) > -2600 && (!p || p[2] !== IL.kn || hip(p[0] - cx, p[1] - cz) > 900)) ilSuPencere(cx, cz); }
}
function karoIste(i, j) {
  const T = { i, j, no: i * 64 + j, kx: IL.KX + i * IL.KB, kz: IL.KZ + j * IL.KB, u: 0, carp: [], min: [], calis: true }; T.parca = () => PARCA.filter(q => q.T === T); IL.K.set(T.no, T);
  return IL.is = karoAc(T).catch(e => { karoSil(T); if (T.vaz) return; console.warn('Karo açılamadı', i, j, e); (IL.kotu ??= new Map()).set(T.no, O.t + 20); if (!(IL.uyari > O.t)) { IL.uyari = O.t + 120; altyazi('Bu bölgenin ayrıntısı yüklenemedi', 'Bağlantı düzelince kendiliğinden tamamlanır', 5); } }).finally(() => { T.calis = false; IL.is = null; if (T.iptal) karoSil(T); });
}
// Bir nokta hangi mahallede? Kutusu tutan halkalarda ışın sayılır
function ilYer(x, z) {
  if (!IL.hazir) return null; const X = x - IL.KX, Z = z - IL.KZ, ic = P => { let s = false; for (let i = 0, k = P.length - 2; i < P.length; k = i, i += 2) { const a = P[i], b = P[i + 1], c = P[k], d = P[k + 1]; if (b > Z !== d > Z && X < (c - a) * (Z - b) / (d - b) + a) s = !s; } return s; };
  for (let m = 0; m < IL.halka.length; m++) { const q = IL.kutu[m]; if (X < q[0] || Z < q[1] || X > q[2] || Z > q[3]) continue; let s = false; for (const P of IL.halka[m]) if (ic(P)) s = !s; if (s) return { mah: IL.mah[m], ilce: IL.ilce[IL.ait[m]].ad, m, i: IL.ait[m] }; } return null;
}
// Radarın altındaki küçük harita: kaba ızgaradan boyanır, ana yollar ve ilçe sınırları üstüne çizilir
function ilBoya({ nx, nz, SD, PM, DN, HM }, kn) {
  const a = tuval(nx, nz), g = a.getContext('2d'), im = g.createImageData(nx, nz); for (let k = 0; k < nx * nz; k++) { const d = SD[k], su = smooth(kn, -kn, d), p = Math.max(0, PM[k]), t = Math.max(0, -DN[k]), gl = PM[k] < -.3, y = Math.max(HM[k], 0) / 260, o = k * 4; im.data[o] = gl ? 93 : lerp(lerp(lerp(222, 214, t), 158, p) - y * 34, 38, su); im.data[o + 1] = gl ? 147 : lerp(lerp(lerp(214, 208, t), 186, p) - y * 30, 92, su); im.data[o + 2] = gl ? 179 : lerp(lerp(lerp(200, 168, t), 136, p) - y * 30, 128, su); im.data[o + 3] = 255; } g.putImageData(im, 0, 0); return a;
}
// Açık karonun radar haritası: kıyısı ve sokakları belli
function karoMini(T) {
  const c = tuval(480, 480), g = c.getContext('2d'), k = 480 / IL.KB; g.imageSmoothingQuality = 'high'; g.drawImage(ilBoya(T, 5), 1.5, 1.5, 200, 200, 0, 0, 480, 480); g.lineJoin = g.lineCap = 'round';
  for (const [s, en, r] of [[4, 1.1, '#f4efe2'], [3, 1.4, '#fbf7ec'], [2, 2, '#fffdf6'], [1, 2.8, '#f7d98b'], [0, 3.4, '#f2b84b']]) { g.strokeStyle = r; g.lineWidth = en; g.beginPath(); for (const P of yolHep(T, s)) { g.moveTo(P[0] * k, P[1] * k); for (let i = 2; i < P.length; i += 2) g.lineTo(P[i] * k, P[i + 1] * k); } g.stroke(); }
  T.mini = c;
}
function ilMini() {
  const { nx, nz } = IL.T, a = ilBoya(IL.T, 30);
  const c = IL.mini = tuval(nx * 2, nz * 2), m = c.getContext('2d'), k = c.width / (IL.kx * IL.KB + 120); m.imageSmoothingQuality = 'high'; m.drawImage(a, 0, 0, c.width, c.height); m.lineJoin = m.lineCap = 'round'; for (const t of [1, 0]) { m.strokeStyle = t ? '#fbf7ec' : '#f2b84b'; m.lineWidth = t ? .8 : 1.1; m.beginPath(); for (const [s, P] of IL.yol) if (s === t) { m.moveTo(P[0] * 2 * k, P[1] * 2 * k); for (let i = 2; i < P.length; i += 2) m.lineTo(P[i] * 2 * k, P[i + 1] * 2 * k); } m.stroke(); }
}
