// ─────────────────────────────────────────────────────────────
//  DENEME: FATİH CAMİİ'NDE YÜRÜYÜŞ
//  Göz hizasında gezi. Duvarlar, yakın ayrıntılı modelin üçgenlerinden ve binaların ayak izlerinden çıkarılan ızgarayla durdurur.
// ─────────────────────────────────────────────────────────────
const YUR = { N: 640, c: .5, boy: 1.22, R: 150, z: null, d: null, m: null, x0: 0, z0: 0 };
const yurMerkez = () => YUR.m ??= (() => { const m = ANIT.F?.m.find(q => q.n === 'Fatih Camii'); return m && { x: m.x / 4, y: m.y, z: m.z / 4, r: m.r / 1000, w: m.w[0] / 4, l: m.w[1] / 4, a: m.a }; })();
function yurKur() {
  const { N, c } = YUR, M = yurMerkez(), x0 = YUR.x0 = M.x - N * c / 2, z0 = YUR.z0 = M.z - N * c / 2, zem = YUR.z = new Float32Array(N * N), dv = YUR.d = new Uint8Array(N * N), arz = new Float32Array(N * N), tut = [];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) zem[j * N + i] = arz[j * N + i] = yuk(x0 + (i + .5) * c, z0 + (j + .5) * c);
  const ornek = (P, o, f) => { const [ax, ay, az, bx, by, bz, cx, cy, cz] = P.slice(o, o + 9), n = Math.max(1, Math.ceil(Math.max(Math.hypot(bx - ax, by - ay, bz - az), Math.hypot(cx - ax, cy - ay, cz - az), Math.hypot(cx - bx, cy - by, cz - bz)) / .24)); for (let i = 0; i <= n; i++) for (let j = 0; j <= n - i; j++) { const u = i / n, v = j / n, w = 1 - u - v, X = Math.floor((ax * w + bx * u + cx * v - x0) / c), Z = Math.floor((az * w + bz * u + cz * v - z0) / c); if (X >= 0 && Z >= 0 && X < N && Z < N) f(Z * N + X, ay * w + by * u + cy * v); } };
  for (const q of ANIT.K) for (const e of q.l) {
    const ex = e.x ?? e.o.x / 4, ez = e.z ?? e.o.z / 4; if (Math.abs(ex - M.x) > N * c * .7 || Math.abs(ez - M.z) > N * c * .7) continue; const B = new Anit(true); e.f(B, e.o); const p = B.p, x = B.ix;
    for (let t = 0; t < x.length; t += 3) { const a = x[t] * 3, b = x[t + 1] * 3, d = x[t + 2] * 3, y = Math.min(p[a + 1], p[b + 1], p[d + 1]), ust = Math.max(p[a + 1], p[b + 1], p[d + 1]), mx = (p[a] + p[b] + p[d]) / 3, mz = (p[a + 2] + p[b + 2] + p[d + 2]) / 3, k = yuk(mx, mz); if (y > k + 4 || ust < k - 1.5) continue; const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[d] - p[a], vy = p[d + 1] - p[a + 1], vz = p[d + 2] - p[a + 2], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.hypot(nx, ny, nz); if (l < 1e-6) continue; tut.push([[p[a], p[a + 1], p[a + 2], p[b], p[b + 1], p[b + 2], p[d], p[d + 1], p[d + 2]], ny / l]); }
  }
  for (const [P, ny] of tut) if (ny > .8) ornek(P, 0, (k, y) => { if (y > zem[k] && y < arz[k] + 2.6) zem[k] = y; }); // kaldırım, sahanlık, basamak
  for (const [P] of tut) ornek(P, 0, (k, y) => { if (y > zem[k] + .42 && y < zem[k] + 1.35) dv[k] = 1; });
  const B = ortaBina(); for (let i = 0; i < B.n; i++) { const X = B.x[i], Z = B.z[i]; if (Math.abs(X - M.x) > N * c * .56 || Math.abs(Z - M.z) > N * c * .56) continue; const co = Math.cos(B.aci[i]), si = Math.sin(B.aci[i]); let a = 0; for (let p = B.ilk[i]; p < B.ilk[i + 1]; p++) { const o = B.po[p], n = B.pn[p]; for (let j = 0; j < n; j++) { const q = (j + 1) % n; a += B.k[o + j * 2] * B.k[o + q * 2 + 1] - B.k[o + q * 2] * B.k[o + j * 2 + 1]; } } if (!bosMu(X, Z, Math.min(6, Math.sqrt(Math.abs(a) / 32) * .35))) continue;
    for (let p = B.ilk[i]; p < B.ilk[i + 1]; p++) { const o = B.po[p], n = B.pn[p]; for (let j = 0; j < n; j++) { const q = (j + 1) % n, u0 = B.k[o + j * 2] / 4, v0 = B.k[o + j * 2 + 1] / 4, u1 = B.k[o + q * 2] / 4, v1 = B.k[o + q * 2 + 1] / 4, L = Math.ceil(Math.hypot(u1 - u0, v1 - v0) / .2) || 1; for (let s = 0; s <= L; s++) { const u = lerp(u0, u1, s / L), v = lerp(v0, v1, s / L), I = Math.floor((X + u * co - v * si - x0) / c), J = Math.floor((Z + u * si + v * co - z0) / c); if (I >= 0 && J >= 0 && I < N && J < N) dv[J * N + I] = 2; } } } }
  // Avlunun taç kapısı: modelde dolu duvardır, burada geçit olarak açılır (YUR.g = 1); geçerken görüntü kararıp açılır
  if (M.a) { const [u0, , u1, v1] = M.a.map(v => v / 4), cx = (u0 + u1) / 2, B = new Anit(true), T = [.74, .72, .67]; B.koy(M.x, M.y, M.z, M.r); B.f = .5; for (const q of [-1, 1]) B.blok(cx + q * 2.55, .4, v1 - .35, 1.1, 8.6, .9, T, 0); B.blok(cx, 6.4, v1 - .35, 4.1, 2.6, .9, T, 0); B.blok(cx, 9, v1 - .4, 6.6, .5, 1.1, T, 0);
    B.dort([cx + 2, .5, v1 - .28], [cx - 2, .5, v1 - .28], [cx - 2, 6.4, v1 - .28], [cx + 2, 6.4, v1 - .28], [.035, .03, .028], MZ.BOYA); B.geri(); B.paket(M.x, M.z); const m = YUR.kp = B.ag(M.x, M.z); m.visible = false; SAHNE.add(m); YUR.kyer = [yurEksen(cx, v1 - .4), yurEksen(cx, v1 + 8.4)]; }
  if (M.a) { const g = YUR.g = new Uint8Array(N * N), [u0, , u1, v1] = M.a.map(v => v / 4), cx = (u0 + u1) / 2, ic = yurEksen(cx, v1 - 1.6), ds = yurEksen(cx, v1 + 10.4), y0 = zem[yurK(ic[0], ic[1])], y1 = zem[yurK(ds[0], ds[1])];
    for (let v = v1 - 1.2; v < v1 + 10; v += .2) for (let u = -1.9; u <= 1.9; u += .2) { const q = yurEksen(cx + u, v), k = yurK(q[0], q[1]); dv[k] = 0; zem[k] = lerp(y0, y1, clamp((v - v1 + 1.2) / 11.2, 0, 1)); if (v > v1 - .4 && v < v1 + 8.6) g[k] = 1; } }
}
// Caminin kendi ekseni: a yana, b avlu yönüne (metre)
const yurEksen = (a, b) => { const M = yurMerkez(), c = Math.cos(M.r), s = Math.sin(M.r); return [M.x + (a * c + b * s) * AO, M.z + (-a * s + b * c) * AO]; };
const yurK = (x, z) => { const i = Math.floor((x - YUR.x0) / YUR.c), j = Math.floor((z - YUR.z0) / YUR.c); return i < 1 || j < 1 || i >= YUR.N - 1 || j >= YUR.N - 1 ? -1 : j * YUR.N + i; };
const YUR_CEV = Array.from({ length: 8 }, (_, i) => [Math.cos(i * PI / 4) * .36, Math.sin(i * PI / 4) * .36]);
// Ayağın bastığı yer: dört hücrenin ortalaması, merdivende kamera titremesin
const yurZemin = (x, z) => { const k = yurK(x, z); return k < 0 ? yuk(x, z) : YUR.z[k]; };
function yurBos(x, z, y) { const M = yurMerkez(); if (Math.hypot(x - M.x, z - M.z) > YUR.R) return false; for (const [a, b] of YUR_CEV) { const k = yurK(x + a, z + b); if (k < 0 || YUR.d[k] || YUR.z[k] - y > .55) return false; } return Math.abs(yurZemin(x, z) - y) < .95; }
// Verilen yere en yakın boş nokta
function yurYer(x, z) { for (let r = 0; r < 30; r += .5) for (let i = 0; i < Math.max(1, r * 8); i++) { const a = i / Math.max(1, r * 8) * TAU, X = x + Math.cos(a) * r, Z = z + Math.sin(a) * r, y = yurZemin(X, Z); if (yurBos(X, Z, y)) return new V3(X, y, Z); } return new V3(x, yurZemin(x, z), z); }
KY.osm = ['OpenStreetMap (yapıların yeri ve biçimi)', 'https://www.openstreetmap.org/copyright'];
// d: caminin ekseninde başlangıç yeri [yana, öne], b: bakılan yer [yana, öne, yükseklik]
const YUR_DURAK = [
  { e: 'Avlu', y: 'Avlu', ad: 'Şadırvanlı avluda', sa: 10.2, m: 'Fatih Camii’nin avlusundasınız. Yürümek için yere dokunun ya da tıklayın, bakmak için sürükleyin. Bilgisayarda W A S D tuşlarıyla da yürünür, Shift hızlandırır. Çıkış kapısı caminin tam karşısında; ekranda adıyla görünür.', k: ['osm'] },
  { e: 'Dış avlu', y: 'Dış avlu', ad: 'Caminin yanındaki geniş avluda', sa: 11.5, m: 'Caminin çevresindeki geniş avlu. Duvarların içinden geçilmez; şadırvanlı avluya, adı ekranda yazan taç kapıdan girilir.', k: ['osm'] },
  { e: 'Sokak', y: 'Sokak', ad: 'Fatih’in bir sokağı', sa: 16.2, m: 'Evlerin yeri, biçimi ve kat sayısı haritadan. Cepheler temsilîdir: gerçek kapı, dükkân ve tabela verisi yoktur.', k: ['osm'] },
];
KONULAR.yuru = {
  ad: 'Fatih Camii', dg: 'Yürüyerek gez (deneme)', S: YUR_DURAK, bugun: 0, ol: 'yuru', ic: 1, yur: 1, not: 'Bu bir denemedir. Yapıların yeri haritadan; cepheler, şadırvan ve kapılar temsilîdir, yakından bakınca sade görünür.', q: () => O.tarih?.yu ? O.tarih.yu.p : yurMerkez(), al: () => IC_BOS, ayni: () => true, yakin: [150, 0], otur: 0, aci: 0, eg: 0, by: 2,
  kapat() { document.body.classList.remove('yuru', 'yurKap'); if (YUR.kp) YUR.kp.visible = false; if (YUR.et) YUR.et.hidden = true; O.kesme = true; }, adim: yurAdim, kamera: yurKamera, ciz: () => false,
  bak(dx, dy) { yurKatla(); const S = O.tarih.yu, k = KAM.fov * RAD / innerHeight * 1.15; if (S) { S.yaw += dx * k; S.pit = clamp(S.pit + dy * k, -1.2, 1.45); } },
  dokun(x, y) { yurKatla(); const S = O.tarih.yu; if (!S) return; KAM.updateMatrixWorld(); const d = new V3(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2, .5).unproject(KAM).sub(KAM.position).normalize(), p = KAM.position.clone(); for (let t = 0; t < 60; t += .25) { p.addScaledVector(d, .25); if (p.y < yurZemin(p.x, p.z)) { S.hd = p.clone(); S.dur = 0; return; } } },
};
// Telefonda yazı kutusu yeri örter: ilk dokunuşta yalnızca başlığı kalır, başlığa dokununca yeniden açılır
function yurKatla(k = true) { if (innerWidth < 760) document.body.classList.toggle('yurKap', k); }
$('tarih').querySelector('header div').addEventListener('click', () => { if (O.tarih?.yu) yurKatla(!document.body.classList.contains('yurKap')); });
function yurBasla(i) { yurKatla(false); const T = O.tarih, M = yurMerkez(), q = YUR.yer?.[i] || [M.x, M.z, 0], S = T.yu, p = yurYer(q[0], q[1]); S.p.copy(p); S.y = p.y; S.yaw = q[2]; S.pit = q[3] ?? .12; S.vx = S.vz = 0; S.hd = null; O.kara = 1; O.kesme = true; YAKIN.ax = 1e9; }
function yurAdim(dt) {
  const T = O.tarih, F = SON.F; F.uHiz.value = F.uRuz.value = F.uIslak.value = 0; O.islak = 0; if (!YUR.z) { yurKur(); yurYerler(); } if (!T.yu) { T.yu = { p: new V3(), y: 0, yaw: 0, pit: 0, vx: 0, vz: 0, hd: null, dur: 0, ad: 0 }; T.oynat = false; document.body.classList.add('yuru'); }
  if (T.sonra !== null) { T.i = T.sonra; T.sonra = null; yurBasla(T.i); } const S = T.yu, i = (TUS.KeyW ? 1 : 0) - (TUS.KeyS ? 1 : 0), y = (TUS.KeyD ? 1 : 0) - (TUS.KeyA ? 1 : 0), s = Math.sin(S.yaw), k = Math.cos(S.yaw), hz = TUS.ShiftLeft || TUS.ShiftRight ? 5.6 : 2.9; let vx = 0, vz = 0;
  if (i || y) { S.hd = null; const l = hz / Math.hypot(i, y); vx = (-s * i + k * y) * l; vz = (-k * i - s * y) * l; } else if (S.hd) { const a = S.hd.x - S.p.x, b = S.hd.z - S.p.z, u = Math.hypot(a, b), v = Math.min(4, u * 1.6); if (u < .2 || S.dur > .8) S.hd = null; else { vx = a / u * v; vz = b / u * v; } }
  const gec = YUR.g?.[yurK(S.p.x, S.p.z)]; if (gec) { vx *= 2.6; vz *= 2.6; } S.vx = damp(S.vx, vx, 7, dt); S.vz = damp(S.vz, vz, 7, dt); const n = Math.ceil(Math.hypot(S.vx, S.vz) * dt / .2) || 1; let yol = 0; for (let a = 0; a < n; a++) { const dx = S.vx * dt / n, dz = S.vz * dt / n, y0 = S.p.y; for (const [u, v] of [[dx, dz], [dx, 0], [0, dz]]) if ((u || v) && yurBos(S.p.x + u, S.p.z + v, y0)) { S.p.x += u; S.p.z += v; S.p.y = yurZemin(S.p.x, S.p.z); yol += Math.hypot(u, v); break; } }
  S.dur = S.hd && yol < dt * .25 ? S.dur + dt : 0; S.y = damp(S.y, S.p.y, 9, dt); S.ad += yol; T.uz = damp(T.uz, T.uzh, 7, dt); ISIK.menzil(26, 300);
  yurKapi(); CN.guncelle(dt, MARTI, SU.material.uniforms); CN.duduk = null; CN.yunusGeldi = false; PRC.guncelle(dt); zamanAdim(dt); O.kara = gec ? damp(O.kara ?? 0, 1, 14, dt) : damp(O.kara ?? 0, 0, 2.2, dt); kamera(dt); F.uKara.value = O.kara < .004 ? 0 : Math.min(1, O.kara); SES?.guncelle(dt, { hiz: 0, irt: 8, alt: 8, gunduz: 1 - U.uGece.value, motor: null, ruz: 0, yat: 0 }); return dt;
}
// Kapının adı ekranda: avludayken çıkış, dışarıdayken giriş
function yurKapi() { if (!YUR.kp) return; YUR.kp.visible = true; const e = YUR.et ??= (() => { const e = document.createElement('div'); e.id = 'yurE'; document.body.append(e); return e; })(), S = O.tarih.yu, u = YUR.kyer.map(k => Math.hypot(k[0] - S.p.x, k[1] - S.p.z)), i = u[0] < u[1] ? 0 : 1, k = YUR.kyer[i], v = _yurV.set(k[0], S.p.y + 3.4, k[1]).project(KAM), g = v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 1 && u[i] < 45 && u[i] > 2; e.hidden = !g; if (g) { e.textContent = i ? 'Avlu kapısı' : 'Çıkış kapısı'; e.style.transform = `translate(-50%, -50%) translate(${((v.x + 1) * innerWidth / 2).toFixed(1)}px, ${((1 - v.y) * innerHeight / 2).toFixed(1)}px)`; } }
const _yurV = new V3();
function yurKamera(c) { const T = O.tarih, S = T.yu; if (!S) return; c.up.set(0, 1, 0); c.position.set(S.p.x, S.y + YUR.boy + Math.sin(S.ad * 4.4) * .018 * AZ, S.p.z); c.quaternion.setFromEuler(_icE.set(S.pit, S.yaw, 0, 'YXZ')); c.near = .12; c.fov = clamp((c.aspect < 1 ? 76 : 64) * (.45 + .55 * T.uz), 18, 84); c.updateProjectionMatrix(); O.kam.fov = c.fov; }
// Başlangıç yerleri: caminin kendi ekseninden (avlu +l yönünde) ve en yakın sokaktan bulunur
function yurYerler() {
  const M = yurMerkez(), n = yurEksen, [a0, a1, a2, a3] = M.a ? M.a.map(v => v / 4) : [-M.w / 2, 0, M.w / 2, M.l / 2], ox = (a0 + a2) / 2, bak = (p, q) => Math.atan2(-(q[0] - p[0]), -(q[1] - p[1])), A = n(ox + (a2 - a0) * .24, lerp(a1, a3, .84)), D = n(M.w * .95, M.l * .30), C = n(ox, 0);
  let en = 1e9, S = null; const g = YAKIN.seg; if (g) for (let i = 0; i < g.C.length; i++) { if (g.C[i] !== 3) continue; const ax = G.x0 + g.X[i * 4], az = G.z0 + g.X[i * 4 + 1], bx = G.x0 + g.X[i * 4 + 2], bz = G.z0 + g.X[i * 4 + 3], L = Math.hypot(bx - ax, bz - az), mx = (ax + bx) / 2, mz = (az + bz) / 2, d = Math.abs(Math.hypot(mx - M.x, mz - M.z) - 118); if (L > 24 && d - L * .25 < en && Math.hypot(mx - M.x, mz - M.z) < 136) { en = d - L * .25; S = [ax, az, bx, bz]; } }
  YUR.yer = [[A[0], A[1], bak(A, C), .20], [D[0], D[1], bak(D, C), .22], S ? [S[0], S[1], bak([S[0], S[1]], [S[2], S[3]]), .06] : [M.x + 120, M.z, 0]];
}
