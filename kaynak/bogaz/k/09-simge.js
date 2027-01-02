// ─────────────────────────────────────────────────────────────
//  SİMGE YAPILAR
// ─────────────────────────────────────────────────────────────
const YER = {}; // oyunun kullandığı noktalar
let OYNAR = {}; const CARP = []; // çarpma kapsülleri: [x,z,r,yAlt,yUst]
const TASR = [.62, .55, .44], KIREC = [.72, .66, .55], AKMER = [.80, .78, .72];
function minare(B, x, y, z, h, r = 1.7, ser = 2, renk = KIREC) {
  B.f = .8; const pr = [[r * 1.7, 0], [r * 1.7, h * .16], [r * 1.05, h * .21]]; const ust = h * .80; for (let i = 0; i < ser; i++) { const q = lerp(h * .44, h * .74, ser === 1 ? 1 : i / (ser - 1)), k = r * (1 - i * .09); const sv = new V3(x, y + q + 1.35, z).applyMatrix4(B.M); MINARE.push([sv.x, sv.y, sv.z, k * 1.8 * OLCEK]); pr.push([k, q - 2.2], [k * 1.35, q - 1.2], [k * 1.75, q - .3], [k * 1.85, q], [k * 1.85, q + 1.15], [k * 1.72, q + 1.15], [k * 1.72, q + .1], [k * .92, q + .1]); } pr.push([r * .80, ust], [r * 1.0, ust + .3], [r * 1.0, ust + .8]);
  B.torna(x, y, z, pr, 14, renk, MZ.TAS); B.torna(x, y + ust + .8, z, [[r * 1.05, 0], [r * .55, h * .10], [.06, h * .185]], 14, [.27, .30, .34], MZ.KURSUN); B.f = 0; B.alem(x, y + ust + h * .183, z, .8); CARP.push([...new V3(x, 0, z).applyMatrix4(B.M).toArray().filter((_, i) => i !== 1), r * 1.6, -99, new V3(0, y + h, 0).applyMatrix4(B.M).y]);
}
function cami(B, o) { // o: r kubbe yarıçapı, h gövde yüksekliği, min: [[x,z,h,şerefe]], yarim: yarım kubbe sayısı, avlu
  const { r, h, renk = KIREC, yarim = 4, tam = false } = o, W = r * 2.75; B.f = .75;
  B.kutu(0, -14, 0, W + 7, 15.2, W + 7, TASR); B.kutu(0, 1, 0, W, h * .52, W, renk, MZ.KEMER, 0); B.kutu(0, 1 + h * .52, 0, W * .80, h * .22, W * .80, renk, MZ.KEMER, 0);
  for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { B.torna(a * W * .40, h * .52, b * W * .40, [[r * .30, 0], [r * .30, r * .22]], 10, renk, MZ.TAS, { duz: true }); B.kubbe(a * W * .40, h * .52 + r * .22, b * W * .40, r * .31, .85, 16); B.torna(a * W * .30, h * .5, b * W * .30, [[r * .20, 0], [r * .20, r * .95], [0, r * 1.25]], 8, renk, MZ.TAS, { duz: true }); }
  const yk = h * .72; for (let i = 0; i < 4; i++) { if (yarim === 2 && i % 2) { const t = i * PI / 2; B.yer(0, 0, 0, t); B.kutu(0, h * .55, r * .98, r * 2.0, r * .95, r * .34, renk, MZ.KEMER, 0); B.geri(); continue; } const t = i * PI / 2, c = Math.cos(t), s = Math.sin(t); B.yer(c * r * .92, yk, s * r * .92, -t); B.torna(0, -r * .28, 0, [[r * .80, 0], [r * .80, r * .28]], 18, renk, MZ.KEMER); B.kubbe(0, 0, 0, r * .82, .80, 24); for (const q of [-1, 0, 1]) { B.kubbe(Math.cos(q * .95) * r * .86, -r * .42, Math.sin(q * .95) * r * .86, r * .34, .85, 14); } B.geri(); }
  B.torna(0, yk, 0, [[r * 1.10, 0], [r * 1.10, r * .22], [r * 1.02, r * .24], [r * 1.02, r * .52], [r * 1.06, r * .54]], 32, renk, MZ.KEMER, { duz: true }); for (let i = 0; i < 24; i++) { const t = i / 24 * TAU; B.yer(Math.cos(t) * r * 1.05, yk + r * .2, Math.sin(t) * r * 1.05, -t); B.kutu(0, 0, 0, r * .10, r * .36, r * .07, renk); B.geri(); }
  B.kubbe(0, yk + r * .54, 0, r * 1.02, o.basik || .80, 40); B.f = 0; B.alem(0, yk + r * .54 + r * 1.02 * (o.basik || .80) - .2, 0, r / 8);
  if (o.avlu) { B.f = .5; const L = W * .95, D = W * .72, z0 = W / 2 + D / 2; B.kutu(-L / 2, -10, z0, 1.2, 16.5, D, renk, MZ.KEMER, 0); B.kutu(L / 2, -10, z0, 1.2, 16.5, D, renk, MZ.KEMER, 0); B.kutu(0, -10, W / 2 + D, L, 16.5, 1.2, renk, MZ.KEMER, 0); B.kutu(0, -10, z0, L, 11, D, TASR); const k = Math.round(L / 6.4); for (let i = 0; i <= k; i++) { const x = lerp(-L / 2 + 3, L / 2 - 3, i / k); B.kubbe(x, 6.3, W / 2 + D - 3.2, 2.9, .7, 12); B.kubbe(x, 6.3, W / 2 + 3.2, 2.9, .7, 12); } const m = Math.round(D / 6.4); for (let i = 1; i < m; i++) { const z = lerp(W / 2 + 3, W / 2 + D - 3, i / m); B.kubbe(-L / 2 + 3.2, 6.3, z, 2.9, .7, 12); B.kubbe(L / 2 - 3.2, 6.3, z, 2.9, .7, 12); } B.torna(0, 1, z0, [[2.4, 0], [2.4, 4], [2.8, 4.2]], 6, AKMER, 0, { duz: true }); B.kubbe(0, 5.2, z0, 2.8, .6, 12); B.f = 0; }
  for (const q of o.min) minare(B, q[0], 0, q[1], q[2], q[4] || r * .125, q[3], renk);
  const v = new V3().applyMatrix4(B.M); CARP.push([v.x, v.z, W * .55, -99, v.y + yk + r * .5], [v.x, v.z, r * .8, -99, v.y + yk + r * 1.3]);
}

// Semt camileri: haritadaki 900'den fazla cami, gerçek yerinde; sade model, hepsi kıbleye döner
const KIBLE = -2.42;
let CAMI_G = null; // semt camisinin ağı: karoların camileri de bunu kullanır
function camilerKur() {
  const c = VERI.al('cami').slice(), u = new Uint16Array(c.buffer), n = VERI.cami, B = new Yapici(), P = [.58, .53, .44]; B.f = .55;
  B.kutu(0, -7, 0, 14.6, 8, 14.6, TASR); B.kutu(0, 1, 0, 13, 7.4, 13, P, MZ.KEMER, 0); B.kutu(0, 8.4, 0, 10.6, 2.6, 10.6, P, MZ.PENCERE, 0); B.torna(0, 11, 0, [[5.1, 0], [5.1, 1.7]], 12, P, MZ.KEMER); B.torna(0, 12.7, 0, [[5.2, 0], [4.9, 1.7], [3.7, 3.3], [1.9, 4.2], [0, 4.5]], 12, [.30, .33, .37], MZ.KURSUN, { yum: true }); B.kutu(0, 1, 8.6, 13, 4.6, 4.2, P, MZ.KEMER, MZ.KURSUN);
  B.torna(7.2, 0, 5.6, [[1.5, 0], [1.5, 6], [.92, 7.6], [.88, 22], [1.5, 22.9], [1.5, 24], [.74, 24], [.7, 29]], 7, P, MZ.TAS); B.torna(7.2, 29, 5.6, [[.95, 0], [.06, 6.8]], 7, [.27, .30, .34], MZ.KURSUN); B.f = 0;
  const g0 = CAMI_G = B.geo(), D = new Map(); const tam = [];
  for (let i = 0; i < n; i++) { const x = G.x0 + u[i], z = G.z0 + u[i + n], r = u[i + 2 * n] / 100; if (!bosMu(x, z, 6)) continue; if (r > 4.6 && kiyi(x, z) < 620 && tam.length < (kaliteNo > 1 ? 90 : 40)) { tam.push([x, z, r]); continue; } const k = Math.floor(x / 1500) * 100 + Math.floor(z / 1500); let l = D.get(k); if (!l) D.set(k, l = []); l.push(x, yuk(x, z) + .3, z, r / 4.6); const y = yuk(x, z); engelYaz(x, z, r * 1.4, y + r * 4); CARP.push([x, z, r * 1.2, -99, y + r * 3.4]); { const s = r / 4.6, c = Math.cos(KIBLE), q = Math.sin(KIBLE); MINARE.push([x + (c * 7.2 + q * 5.6) * s, y + .3 + 24.2 * s, z + (c * 5.6 - q * 7.2) * s, 1.45 * s]); } }
  for (const l of D.values()) camiDiz(l);
  return tam;
}
function camiDiz(l) { // l: x, y, z, ölçek…
  const g0 = CAMI_G; { const g = new THREE.InstancedBufferGeometry(); for (const k in g0.attributes) g.setAttribute(k, g0.attributes[k]); g.setAttribute('iA', new THREE.InstancedBufferAttribute(new Float32Array(l), 4)); g.instanceCount = l.length / 4; let a = 1e9, b = -1e9, e = 1e9, f = -1e9; for (let i = 0; i < l.length; i += 4) { a = Math.min(a, l[i]); b = Math.max(b, l[i]); e = Math.min(e, l[i + 2]); f = Math.max(f, l[i + 2]); } g.boundingSphere = new THREE.Sphere(new V3((a + b) / 2, 90, (e + f) / 2), hip(b - a, f - e) / 2 + 160); const m = katman(new THREE.Mesh(g, yapiMalzemesi(1)), 0, 1, 2); SAHNE.add(m); return m; }
}
// Haritada yüksekliği yazan 40 metreden yüksek binalar: gerçek yerinde, gerçek boyunda cam kuleler
function gokdelenler(B, T, L, gr, CR) {
  for (const V of [binaCoz(VERI.kule), ortaBina()]) for (let i = 0; i < V.n; i++) { const k = V.kat[i]; if (k < 128) continue; const hm = (k - 128) * 2.5, h = hm * .78; if (Math.round(hm / 3.1) <= 17) continue;
    const x = V.x[i], z = V.z[i]; if (!bosMu(x, z, 0)) continue; const sd = gr(), c = CR[Math.floor(sd * 4.99)], m = sd < .72 || h > 120 ? MZ.CAM : MZ.PENCERE, rk = m === MZ.CAM ? c : AKMER.map(v => v * (.8 + sd * .2)), np = V.ilk[i + 1] - V.ilk[i], y = yuk(x, z); let en = null;
    for (let p = V.ilk[i]; p < V.ilk[i + 1]; p++) { const E = eksenBul(V.k, V.po[p], V.pn[p]).slice(), w = E[4] / 4, d = E[5] / 4, co = Math.cos(V.aci[i]), si = Math.sin(V.aci[i]), px = x + (E[0] * co - E[1] * si) / 4, pz = z + (E[0] * si + E[1] * co) / 4, r = -(V.aci[i] + Math.atan2(E[3], E[2])), kis = np > 1 && p > V.ilk[i] ? .99 : 1; if (w < 3 || d < 2) continue; if (!en || w * d > en) en = w * d;
      B.yer(px, y - 6, pz, r); B.kutu(0, 0, 0, w, (h + 6) * kis, d, rk, m, 0); if (p === V.ilk[i]) { if (w > 9 && d > 7) B.kutu(0, h + 6, 0, w * .55, 3.4, d * .55, rk, 0); if (h > 125) T.ekle(new V3(0, h + 8, 0).applyMatrix4(B.M).toArray(), new V3(0, h * 1.13 + 8, 0).applyMatrix4(B.M).toArray(), .35, [.6, .6, .6]); if (h > 80) L.ekle([px, y + h + 5, pz], [6, .3, .2], .8); } B.geri(); CARP.push([px, pz, Math.max(w, d) * .5, -99, y + h]); engelYaz(px, pz, Math.max(w, d) * .5, y + h); } }
}
// Kıyıdan ve havadan görünen öteki yapılar
function ekYapilar(B, L, kon) {
  const ku = (x, y, z, w, h, d, c, m = MZ.PENCERE) => { B.kutu(x, y, z, w, h, d, c, m, 0); }, kursun = (x, y, z, w, d, h) => B.kirma(x, y, z, w, d, h, [.30, .33, .37], MZ.KURSUN, .5), kiremit = (x, y, z, w, d, h) => B.kirma(x, y, z, w, d, h);
  const yer = (ad, x, z, r, bos, o = {}) => { const y = yuk(x, z); for (const b of bos) BOSLUK.push([x + Math.cos(r) * b[0] + Math.sin(r) * b[1], z - Math.sin(r) * b[0] + Math.cos(r) * b[1], b[2]]); YER[ad] = { x, y, z }; B.yer(x, y - .5, z, r, o.s); B.f = o.f ?? .6; return y; }, bit = () => { B.f = 0; B.geri(); };
  // Beşiktaş stadı ve Kadıköy stadı: dış duvar ve saçak; içi 09h-stat.js'te
  for (const [ad, x, z, r, w, d, c] of [['besiktas', -503, -1262, -.87, 128, 100, [.62, .63, .65]], ['kadikoystat', 1707, 2303, -1.13, 124, 100, [.10, .14, .34]], ['seyrantepe', -682, -5661, .92, 150, 133, [.50, .51, .53]]]) { const bk = w / 128; yer(ad, x, z, r, [[0, 0, 56 * bk], [-34, 0, 44 * bk], [34, 0, 44 * bk]], { f: .4 }); const n = 40; for (let i = 0; i < n; i++) { const t0 = i / n * TAU, t1 = (i + 1) / n * TAU, p = (t, a, b, y) => { const u = Math.cos(t), v = Math.sin(t), k = Math.pow(Math.pow(Math.abs(u), 3.4) + Math.pow(Math.abs(v), 3.4), -1 / 3.4); return [u * k * a, y, v * k * b]; }, h = ad === 'besiktas' ? 24 : 27; const a = w / 2, b = d / 2; B.dort(p(t1, a, b, -8), p(t0, a, b, -8), p(t0, a, b, h), p(t1, a, b, h), c, i % 2 ? MZ.CAM : MZ.CELIK); B.dort(p(t0, a + 1, b + 1, h), p(t0, a * .80, b * .775, h + 3), p(t1, a * .80, b * .775, h + 3), p(t1, a + 1, b + 1, h), [.80, .81, .83], MZ.CELIK); } bit(); }
  // Atatürk Kültür Merkezi, İstanbul Modern
  yer('akm', -823, -1065, -.26, [[-16, 0, 26], [16, 0, 26]], { f: .2 }); ku(0, -8, 0, 72, 32, 40, [.40, .42, .45], MZ.CAM); B.torna(-6, 8, 0, [[12, -8], [12, 6], [9, 13], [0, 16]], 24, [.55, .05, .035], MZ.CELIK, { yum: true }); bit();
  yer('modern', -1105, -335, -2.59 + PI, [[-18, 0, 18], [18, 0, 18]], { f: .2 }); ku(0, -5, 0, 66, 17, 25, [.55, .58, .60], MZ.CAM); bit();
}
function yapilarKur() {
  const B = new Yapici(), T = new Teller(), L = new Isiklar(); const kon = (ad, lat, lon, r, o = {}) => { const [x, z] = LL(lat, lon), X = x + (o.dx || 0), Z = z + (o.dz || 0); if (r) BOSLUK.push([X, Z, r]); const y = o.y ?? yuk(X, Z); return YER[ad] = { x: X, y, z: Z }; };
  let q;
  // KIZ KULESİ
  kizKur(kon('kiz', 41.02109, 29.00414, 30, { y: 0 })); // 09f-donem.js
  // GALATA KULESİ
  q = kon('galata', 41.02563, 28.97421, 20); CARP.push([q.x, q.z, 11, -99, q.y + 60], [q.x, q.z, 4, -99, q.y + 76]); galataKur(q);
  // TARİHİ YARIMADA: camiler, saray ve surlar 09b-anit.js'te; burada yalnızca oyunun kullandığı noktalar
  for (const [ad, la, lo] of [['sultanahmet', 41.00538, 28.97665], ['ayasofya', 41.00851, 28.97996], ['suleymaniye', 41.01624, 28.96382], ['yenicami', 41.01695, 28.97208], ['fatih', 41.01975, 28.94976], ['yavuz', 41.02661, 28.9513], ['topkapi', 41.0122, 28.9837], ['rustem', 41.01767, 28.96872], ['beyazit', 41.01028, 28.9653], ['nuruosmaniye', 41.01034, 28.97039], ['sehzade', 41.01388, 28.95709], ['kapalicarsi', 41.0107, 28.9681], ['misir', 41.01648, 28.9714], ['ayairini', 41.00988, 28.9811], ['bozdogan', 41.016, 28.9558]]) kon(ad, la, lo, 0);
  // BOĞAZ'IN BAŞYAPITLARI
  basYerlestir(kon); semtYerlestir(kon); cibYerlestir(); krcYerlestir(); emnYerlestir(); basKur(); emnYaziKur(); mntKur(); // 09i-saray.js, 09j-semt.js
  // RUMELİ HİSARI (09e-hisar.js)
  { hisarHazirla(); ayaHazirla(); hisarKur(); }
  // ÇAMLICA: cami + televizyon kulesi
  q = kon('kule', 41.01637, 29.06554, 40); B.yer(q.x, q.y, q.z); B.f = .25; const kpr = []; for (let i = 0; i <= 30; i++) { const t = i / 30; let r = lerp(13, 5.4, Math.pow(t, .5)); if (t > .5) r += 10.5 * Math.pow(Math.sin(sat((t - .5) / .34) * PI), .8) * (1 - (t - .5) * .4); kpr.push([Math.max(r, 3.2), t * 205]); } B.torna(0, -8, 0, kpr, 28, [.62, .64, .66], MZ.CAM, { yum: true }); B.torna(0, 197, 0, [[3.2, 0], [2.4, 30], [1.5, 32], [1.1, 78], [.4, 80], [.3, 108]], 10, [.75, .75, .75], MZ.CELIK); for (let i = 0; i < 4; i++) L.ekle([q.x, q.y + 200 + i * 34, q.z], [7, .4, .3], 1.1); B.f = 0; B.geri(); CARP.push([q.x, q.z, 18, -99, q.y + 200]);
  // LEVENT + MASLAK gökdelenleri, Süzer Plaza
  const gr = mulberry(34), CR = [[.30, .36, .40], [.24, .27, .30], [.42, .44, .46], [.26, .33, .38], [.5, .46, .40]]; gokdelenler(B, T, L, gr, CR);
  kopruleriKur(B, T, L, mulberry(5));
  // öteki camiler ve yapılar: yerleri, yönleri haritadan
  ekYapilar(B, L, kon);
  for (const [x, z, r] of camilerKur()) { BOSLUK.push([x, z, r * 1.5]); B.yer(x, yuk(x, z) + .5, z, KIBLE); const g = hash2(x | 0, z | 0); cami(B, { r, h: 13 + r * .6, yarim: g < .5 ? 2 : 4, renk: g < .5 ? KIREC : AKMER, min: r < 6 ? [[r * 1.5, r * 1.3, 30 + g * 10, 1, .95]] : [[r * 1.5, r * 1.3, 38, 1, .95], [-r * 1.5, r * 1.3, 38, 1, .95]] }); B.geri(); }
  // bayrak direği: Çamlıca
  { const [x, z] = LL(41.0276, 29.0688), y = yuk(x, z); BOSLUK.push([x, z, 14]); T.ekle([x, y, z], [x, y + 96, z], .5, [.8, .8, .8]); SEHIR.byr = bayrakDik(x, y + 95.5, z, 15); }
  { const anM = (x, z, r) => new M4().compose(new V3(x, yuk(x, z), z), new Quat().setFromAxisAngle(new V3(0, 1, 0), r), new V3(OLCEK, .78, OLCEK)); GEL.yer = [{ M: anM(-1426, 1080, -2.335), x0: 30, x1: -31, y: 47, z: 56 }, { M: anM(-2093, 334, -2.405), x0: 33, x1: -34, y: 49, z: 50.5 }]; } // mahyanın asıldığı yerler (22i-gelenek.js)
  for (const g of B.parcala(620)) SAHNE.add(katman(new THREE.Mesh(g, yapiMalzemesi()), 0, 1, 2)); SAHNE.add(T.mesh(), L.mesh()); OYNAR.uc = B.p.length / 9;
}
