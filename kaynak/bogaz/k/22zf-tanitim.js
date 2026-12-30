// ─────────────────────────────────────────────────────────────
//  ROTA TANITIMI: kamera şehrin üstünden duraktan durağa süzülür, sonunda rota gezmeye çağırır
//  Kameranın yolu baştan hesaplanır (tanYol); aynı yol hem burada canlı uçulur hem rota sayfasındaki filmin çekiminde kullanılır (deneme/tanitim.js)
//  Seyir modunun düzenini paylaşır (O.seyir, tip 'ucus'): göstergeler gizlenir, dünya aynı adımla yürür
// ─────────────────────────────────────────────────────────────
const TAN = { hz: 30, hiz: .8 }; // hz: yolun saniyedeki örneği; hiz: canlı izlerken yolun akışı (film 1 ile çekilir)
// Birbirine değecek kadar yakın duraklar tek duruştur: kamera bir kez durur, adları birlikte yazar
function tanDurus(R) {
  const L = []; for (const [i, d] of R.D.entries()) {
    const s = L.at(-1), a = Math.hypot(...s ? [d.x - s.x, d.z - s.z] : [1e9]); if (s && a < 34 && !d.M && !s.D[0].M) { s.D.push(d); s.n1 = i + 1; s.x = s.D.reduce((t, q) => t + q.x, 0) / s.D.length; s.z = s.D.reduce((t, q) => t + q.z, 0) / s.D.length; continue; }
    L.push({ D: [d], x: d.x, z: d.z, n0: i + 1, n1: i + 1 });
  }
  for (const s of L) {
    const M = s.D[0].M; s.zy = Math.max(0, yuk(s.x, s.z)); let t = 0; for (let i = 0; i < 9; i++) t = Math.max(t, engel(s.x + (i % 3 - 1) * 12, s.z + ((i / 3 | 0) - 1) * 12) - s.zy);
    s.h = M ? clamp(M.h * .62, 10, 70) : clamp(t, 7, 34); s.r = M ? clamp(M.h * 2.1 + 78, 125, 300) : clamp(s.h * 2.4 + 58, 80, 135); s.e = M ? .40 : .56;
  } return L;
}
// İki uçtan geçen, uçlarda hızı sınırlı yumuşak eğri: uzun geçişin hızı kısa duruşa taşmaz
function tanEgri(K, ts, n) {
  const m = K.map((k, i) => { if (!i || i === K.length - 1) return k.p.map(() => 0); const a = K[i - 1], b = K[i + 1], h0 = k.t - a.t, h1 = b.t - k.t, d0 = k.p.map((v, j) => (v - a.p[j]) / h0), d1 = k.p.map((v, j) => (b.p[j] - v) / h1), v = d0.map((q, j) => (q * h1 + d1[j] * h0) / (h0 + h1)), l = Math.hypot(...v), s = 1.6 * Math.min(Math.hypot(...d0), Math.hypot(...d1)); return l > s ? v.map(q => q * s / l) : v; });
  const P = []; let i = 0; for (let j = 0; j < n; j++) { const t = j * ts; while (i < K.length - 2 && K[i + 1].t < t) i++; const a = K[i], b = K[i + 1], h = b.t - a.t, u = sat((t - a.t) / h), u2 = u * u, u3 = u2 * u; P.push(a.p.map((v, c) => (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * h * m[i][c] + (3 * u2 - 2 * u3) * b.p[c] + (u3 - u2) * h * m[i + 1][c])); } return P;
}
function tanYumusat(A, s) { const r = Math.ceil(s * 2.6), w = []; let t = 0; for (let i = -r; i <= r; i++) t += w[i + r] = Math.exp(-i * i / (2 * s * s)); return A.map((_, j) => { let v = 0; for (let i = -r; i <= r; i++) v += w[i + r] * A[clamp(j + i, 0, A.length - 1)]; return v / t; }); }
// Kameranın bütün yolu. dik: dik ekranda biraz geriden bakar
function tanYol(R, dik = false) {
  const S = tanDurus(R), K = [], yn = (ax, az, bx, bz) => Math.atan2(ax - bx, az - bz), gr = dik ? 1.22 : 1, X = R.D.map(d => d.x), Z = R.D.map(d => d.z), cx = (Math.min(...X) + Math.max(...X)) / 2, cz = (Math.min(...Z) + Math.max(...Z)) / 2, cap = Math.max(260, Math.hypot(Math.max(...X) - Math.min(...X), Math.max(...Z) - Math.min(...Z)) / 2);
  const ek = (t, x, y, z) => K.push({ t, p: [x, y, z] }), goz = (s, a, r) => { const q = r * Math.cos(s.e), x = s.x + Math.sin(a) * q, z = s.z + Math.cos(a) * q; return [x, Math.max(s.zy + s.h * .5 + Math.sin(s.e) * r, engel(x, z) + 16), z]; };
  // giriş: yüksekten, ilk durağa doğru iniş; şehir ve rotanın gerisi kadrajdadır
  const s0 = S[0], a0 = S.length > 1 ? yn(s0.x, s0.z, ...R.D.length > 2 ? [cx, cz] : [S[1].x, S[1].z]) : .6, g0 = goz(s0, a0, s0.r * gr); let t = 3.4, ex = g0[0] + Math.sin(a0) * 620, ez = g0[2] + Math.cos(a0) * 620; ek(0, ex, g0[1] + 330, ez);
  S.forEach((s, i) => {
    let a = i ? yn(ex, ez, s.x, s.z) : a0; const r = s.r * gr; if (i) { const b = acikYon(s, r * Math.cos(s.e), s.zy + s.h * .5 + Math.sin(s.e) * r, a), f = angDiff(a, b); a += clamp(f, -.7, .7) * (Math.abs(f) < 1.6 ? 1 : 0); }
    const n = S[i + 1], q = n ? angDiff(a, yn(s.x, s.z, n.x, n.z)) : .6, y = Math.sign(q) || 1, sp = clamp(Math.abs(q), .35, .8) * y, dur = (s.D[0].M ? 1.7 : 1.35) + .45 * (s.D.length - 1), A = goz(s, a, r * 1.04), B = goz(s, a + sp, r * .92);
    if (i) { const o = S[i - 1], d = Math.hypot(A[0] - ex, A[2] - ez), dn = Math.abs(angDiff(yn(ex, ez, o.x, o.z), a)), T = .75 + .85 * Math.log2(1 + d / 230) + .42 * dn, e0 = K.at(-1).p; if (d > 420) ek(t + T / 2, (A[0] + ex) / 2, Math.max(A[1], e0[1]) + clamp(d * .13, 40, 330), (A[2] + ez) / 2); s.t0 = t + T * .62; t += T; }
    else s.t0 = 2.1; ek(t, ...A); s.ta = t; t += dur; ek(t, ...B); s.t1 = t; [ex, , ez] = B;
  });
  // bitiş: geri ve yukarı çekilip bütün rotayı gösterir
  const l = S.at(-1), ac = Math.hypot(ex - cx, ez - cz) > 60 ? yn(ex, ez, cx, cz) : l ? yn(ex, ez, l.x, l.z) : 0, ru = clamp(cap * (dik ? 3 : 1.7) + 260, 460, dik ? 7400 : 5200), us = clamp(cap * (dik ? .9 : .62) + 200, 300, 860), son = t; // bulutların altında kalır
  t += 3.6; ek(t, cx + Math.sin(ac) * ru * .8, us, cz + Math.cos(ac) * ru * .8); const bit = t; t += 1.6; ek(t, cx + Math.sin(ac + .05) * ru * .83, us + 14, cz + Math.cos(ac + .05) * ru * .83);
  const n = Math.round(t * TAN.hz) + 1, P = tanEgri(K, 1 / TAN.hz, n);
  // çatıların ve tepelerin üstünde kalır: engel iki yana yayılır, sonra bütün eksenler yumuşar
  const F = P.map(p => { let q = 0; for (let i = 0; i < 9; i++) q = Math.max(q, engel(p[0] + (i % 3 - 1) * 14, p[2] + ((i / 3 | 0) - 1) * 14)); return Math.max(q, 0) + 15; }), W = Math.round(TAN.hz * .7); P.forEach((p, i) => { let y = p[1]; for (let j = -W; j <= W; j++) y = Math.max(y, F[clamp(i + j, 0, n - 1)] - Math.abs(j) * .5); p[3] = y; });
  const px = tanYumusat(P.map(p => p[0]), 9), py = tanYumusat(P.map(p => p[3]), 12), pz = tanYumusat(P.map(p => p[2]), 9);
  // bakış: iki durağın arasında açı açı döner; hedefin tam üstünden geçerken savrulmasın diye ayrıca yumuşatılır
  const H = S.map(s => ({ x: s.x, y: s.zy + s.h * .5, z: s.z, r: s.r })), M = { x: cx, y: Math.max(0, yuk(cx, cz)), z: cz, r: ru }, y_ = [], e_ = [], hx = [], hy = [], hz = [], hr = []; let on = null, kk = -1, dd = 0;
  for (let i = 0; i < n; i++) {
    const s = i / TAN.hz; let k = 0; while (k < S.length - 1 && s > S[k + 1].ta) k++; const A = H[k], B = s < S[0].ta ? A : k < S.length - 1 ? H[k + 1] : M, b0 = S[k].t1 - .25, b1 = k < S.length - 1 ? S[k + 1].ta - .15 : bit, u = s < S[0].ta ? 0 : smooth(b0, Math.max(b0 + .5, b1), s), ac_ = q => { const x = q.x - px[i], z = q.z - pz[i], g = Math.hypot(x, z); return [Math.atan2(-x, -z), Math.atan2(q.y - py[i], Math.max(g, 30))]; }, [ya, ea] = ac_(A), [yb, eb] = ac_(B);
    let f = angDiff(ya, yb); if (kk === k && B !== A) f = dd + angDiff(dd, f); kk = B === A ? -1 : k; dd = f; let y = ya + f * u; // dönüşün yönü geçiş boyunca değişmez
    if (on !== null) y = on + angDiff(on, y); on = y; y_.push(y); e_.push(lerp(ea, eb, u)); hx.push(lerp(A.x, B.x, u)); hy.push(lerp(A.y, B.y, u)); hz.push(lerp(A.z, B.z, u)); hr.push(lerp(A.r, B.r, u));
  }
  return tanKule(tanSakin({ R, S, n, sure: t, bit, son, x: px, y: py, z: pz, yon: tanYumusat(y_, 11), eg: tanYumusat(e_, 11), hx: tanYumusat(hx, 12), hy: tanYumusat(hy, 12), hz: tanYumusat(hz, 12), hr: tanYumusat(hr, 12) }));
}
// Boğaz köprülerinin kulelerinin üstünden sıyırmadan, yüksekten geçer
function tanKule(Y) {
  const E = tanYumusat(Y.x.map((x, i) => ASMA_KULE.reduce((q, c) => Math.max(q, (c[2] + 85 - Y.y[i]) * smooth(230, 60, Math.hypot(x - c[0], Y.z[i] - c[1]))), 0)), 10); return { ...Y, y: Y.y.map((y, i) => y + E[i]) };
}
// Dönüşün ya da yere göre akışın hızlandığı yerde zaman uzar: göz hiçbir yerde savrulmaz
function tanSakin(Y) {
  const h = 1 / TAN.hz, A = ['x', 'y', 'z', 'yon', 'eg', 'hx', 'hy', 'hz', 'hr'], F = Y.x.map((_, i) => { if (!i) return 1; const j = i - 1, w = Math.hypot(Y.yon[i] - Y.yon[j], Y.eg[i] - Y.eg[j]) / h, v = Math.hypot(Y.x[i] - Y.x[j], Y.y[i] - Y.y[j], Y.z[i] - Y.z[j]) / h, g = Math.max(45, Y.y[i] - Math.max(0, yuk(Y.x[i], Y.z[i]))); return Math.max(1, w / .66, v / g / 1.9); });
  const G_ = tanYumusat(F.map((_, i) => { let q = 1; for (let j = -8; j <= 8; j++) q = Math.max(q, F[clamp(i + j, 0, Y.n - 1)]); return q; }), 8), T = [0]; for (let i = 1; i < Y.n; i++) T.push(T[i - 1] + h * G_[i]);
  const yeni = t => { const f = clamp(t / h, 0, Y.n - 1), i = Math.min(f | 0, Y.n - 2); return lerp(T[i], T[i + 1], f - i); }, n = Math.round(T.at(-1) / h) + 1, C = Object.fromEntries(A.map(k => [k, []])); let i = 0;
  for (let j = 0; j < n; j++) { const t = j * h; while (i < Y.n - 2 && T[i + 1] < t) i++; const u = sat((t - T[i]) / (T[i + 1] - T[i])); for (const k of A) C[k].push(lerp(Y[k][i], Y[k][i + 1], u)); }
  for (const s of Y.S) for (const k of ['t0', 'ta', 't1']) s[k] = yeni(s[k]); return { ...Y, ...C, n, sure: (n - 1) * h, bit: yeni(Y.bit), son: yeni(Y.son) };
}
const _ty = {}; function tanYer(Y, t) { const f = clamp(t * TAN.hz, 0, Y.n - 1.001), i = f | 0, u = f - i; for (const k of ['x', 'y', 'z', 'yon', 'eg', 'hx', 'hy', 'hz', 'hr']) _ty[k] = lerp(Y[k][i], Y[k][i + 1], u); return _ty; }
// Şu an adı yazan duruş: varmadan biraz önce başlar, sonraki duruşa yaklaşınca değişir
const tanSira = (Y, t) => { let k = -1; for (let i = 0; i < Y.S.length; i++) if (t >= Y.S[i].t0) k = i; return k; };
const tanNo = s => s.n1 > s.n0 ? `${s.n0}-${s.n1}. duraklar` : `${s.n0}. durak`;

function tanAc(R) {
  if (!R || !R.D.length || O.durum === 'yukle' || O.olc) return; rotaGeziKur(R); const G_ = GEZILER[R.id]; if (O.durum !== 'uc' || D !== MARTI) { basla('marti', { ad: '', soz: '', h: 20, x: R.D[0].x, z: R.D[0].z, y: 30 }); O.basM = null; } haritaKapat(); seyirAc(); const T = O.seyir; if (!T) return;
  const Y = tanYol(R, KAM.aspect < 1); T.tan = { Y, R, t: 0, dur: false, k: -2, son: false }; T.tip = 'ucus'; T.s = 1e9; T.t = 0; T.yaz = true; T.m = { x: Y.S[0].x, z: Y.S[0].z, y: Y.S[0].zy + Y.S[0].h, h: Y.S[0].h }; O.akan = false; geziYol(G_); isikSec(G_); IYOL.visible = true; tanYolIsik(1); tanIsaret().visible = true; clearTimeout(O.ayT); $('altyazi').classList.remove('gor'); document.body.classList.add('tan'); document.body.classList.remove('tanS'); O.kara = 1; O.kesme = true; tanKur(); tanYaz();
}
// Durağın üstündeki ışık direği ve yerdeki halka: küçük bir türbe de evlerin arasında hemen bulunur
let TANIS = null;
function tanIsaret() {
  if (TANIS) return TANIS; const p = [], d = [], s = [], ix = [], ek = (a, y, k) => { for (const e of [-1, 1]) { p.push(...a); d.push(...y); s.push(e, 0, k); } }, bag = () => { const o = p.length / 3; ix.push(o - 4, o - 3, o - 2, o - 3, o - 1, o - 2); };
  for (let i = 0; i <= 12; i++) { ek([0, i / 12, 0], [0, 1, 0], [.1, .95][+(i > 0)] * (1 - i / 12) ** .8); if (i) bag(); } for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU; ek([Math.cos(a) * 15, 0, Math.sin(a) * 15], [-Math.sin(a), 0, Math.cos(a)], 1); if (i) bag(); }
  const g = new THREE.BufferGeometry(); for (const [ad, L] of [['position', p], ['aD', d], ['aS', s]]) g.setAttribute(ad, new THREE.Float32BufferAttribute(L, 3)); g.setIndex(ix); const m = isikMalzeme(); m.vertexShader = m.vertexShader.replace('vec3 q=position+uYer', 'vec3 q=position*vec3(1.,uYon,1.)+uYer').replace('uniform vec3 uCam,uYer;', 'uniform vec3 uCam,uYer;uniform float uYon;'); m.uniforms.uKal.value = 3.4; m.uniforms.uUz.value = 1; m.uniforms.uGor.value = .5;
  TANIS = new THREE.Mesh(g, m); TANIS.frustumCulled = false; PRC.sahne.add(TANIS); return TANIS;
}
// Işıklı yol, seçilen güzergâhınkiyle değişir (rehberli gezi de kullanır)
function isikSec(R) { if (IYOL?.R === R) return; const o = IYOL; IYOL = isikYolu(R); if (o) { o.removeFromParent(); o.geometry.dispose(); o.material.dispose(); } }
function tanKur() {
  const T = O.seyir.tan, L = $('tanL'); $('tanR').textContent = rotaAdi(T.R.ad); $('tanO').textContent = [`${T.R.D.length} durak`, T.R.km && `${T.R.km} yürüyüş`, T.R.sure].filter(Boolean).join(' · ');
  L.replaceChildren(...T.Y.S.map((s, i) => { const b = document.createElement('button'), n = document.createElement('i'); b.type = 'button'; b.setAttribute('aria-label', `${tanNo(s)}: ${s.D.map(d => d.ad).join(', ')}`); b.title = s.D.map(d => d.ad).join(', '); b.append(n); b.onclick = e => { if (e.detail) b.blur(); tanGit(i); }; return b; })); const a = $('tanG'); a.hidden = !T.R.no; a.href = 'https://ziyaretrehberim.com/rota-olustur/#rota=' + T.R.id;
}
function tanYaz() {
  const T = O.seyir?.tan; if (!T) return; const k = T.son ? T.Y.S.length : tanSira(T.Y, T.t); $('tanD').textContent = T.dur ? 'Sürdür' : 'Durdur'; $('tanD').setAttribute('aria-pressed', T.dur); document.body.classList.toggle('tanS', T.son); if (k === T.k) return; T.k = k; const s = T.Y.S[k], bit = T.t > T.Y.son + .8;
  $('tanA').classList.toggle('gor', !!s && !bit); if (s) { $('tanN').textContent = tanNo(s); $('tanB').textContent = s.D.map(d => d.ad).join(' · '); $('tanY').textContent = [...new Set(s.D.map(d => d.soz))].join(' · '); } [...$('tanL').children].forEach((b, i) => { b.className = i < k ? 'gec' : ''; if (i === k) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
}
function tanGit(i) { const T = O.seyir?.tan; if (!T) return; i = clamp(i, 0, T.Y.S.length - 1); T.t = Math.max(0, T.Y.S[i].ta - (i ? .5 : 0)); T.son = false; T.dur = false; T.k = -2; O.kara = 1; O.kesme = true; tanYaz(); }
function tanDur(v) { const T = O.seyir?.tan; if (!T || T.son) return; T.dur = v ?? !T.dur; tanYaz(); }
// Tanıtımda yol daha kalındır ve uzaktan da görünür; rehberli gezide eski inceliğine döner
function tanYolIsik(v) { const u = IYOL.material.uniforms; u.uKal.value = v ? 4.6 : 2.6; u.uUz.value = v; u.uGor.value = v ? .3 : 0; }
function tanSok() { if (IYOL) tanYolIsik(0); if (TANIS) TANIS.visible = false; document.body.classList.remove('tan', 'tanS'); if (IYOL && !O.gezi) IYOL.visible = false; }
function tanAdim(dt) {
  const S = O.seyir, T = S.tan, Y = T.Y; if (!T.dur && !T.son) { // hareketi azaltan ayarda kamera süzülmez, duraktan durağa kararıp geçer
    if (AZ < 1 || SKN.ac) { T.az = (T.az ?? 99) + dt; if (T.az > 4.2) { T.az = 0; T.ai = (T.ai ?? -1) + 1; if (T.ai < Y.S.length) { T.t = (Y.S[T.ai].ta + Y.S[T.ai].t1) / 2; O.kara = 1; O.kesme = true; } else { T.t = Y.sure; T.son = true; O.kara = 1; O.kesme = true; } } } else { T.t += dt * TAN.hiz; if (T.t >= Y.sure) { T.t = Y.sure; T.son = true; } }
    if (T.son) setTimeout(() => { if (O.seyir?.tan?.son) $('tanG').focus({ preventScroll: true }); }, 700);
  } else if (T.son && AZ === 1 && !SKN.ac) T.ek = (T.ek || 0) + dt; tanYaz();
  const q = tanYer(Y, T.t), u = IYOL.material.uniforms, s = Y.S[clamp(T.k, 0, Y.S.length - 1)]; S.d = Math.max(60, Math.hypot(q.x - q.hx, q.y - q.hy, q.z - q.hz)); S.odak.set(q.hx, q.hy, q.hz); S.m = { x: s.x, z: s.z, y: s.zy + s.h, h: s.h }; u.uGuc3.value = damp(u.uGuc3.value, T.t > Y.son ? 1 : .8, 1.4, dt); u.uSu.value = T.t > Y.son ? 0 : GEZILER[Y.R.id].N[GEZILER[Y.R.id].D[s.n0 - 1].s]?.u ?? 0; u.uYon.value = 1;
  const w = tanIsaret().material.uniforms, var_ = T.t < Y.son + .8 && T.t > s.t0 - .4; w.uGuc3.value = damp(w.uGuc3.value, var_ ? .95 : 0, 5, dt); if (w.k !== s && (w.uGuc3.value < .06 || T.t > s.t0)) { w.k = s; w.uGuc3.value = 0; w.uYer.value.set(s.x, s.zy + 1.2, s.z); w.uYon.value = s.h + 34; } // uYon burada direğin boyudur
}
function tanKamera(c, q = null) {
  const T = O.seyir?.tan; q ||= tanYer(T.Y, T.t); c.up.set(0, 1, 0); c.near = .8; c.fov = c.aspect < 1 ? 62 : 46; const don = T?.ek ? .012 * T.ek : 0; let x = q.x, z = q.z; if (don) { const a = Math.sin(don), b = Math.cos(don), dx = q.x - q.hx, dz = q.z - q.hz; x = q.hx + dx * b + dz * a; z = q.hz - dx * a + dz * b; }
  c.position.set(x, q.y, z); const t = Math.tan(c.fov * RAD / 2); c.quaternion.setFromEuler(new THREE.Euler(q.eg - Math.atan((c.aspect < 1 ? .16 : .10) * t), q.yon + don, 0, 'YXZ')); c.updateProjectionMatrix();
}
// Boşluk durdurur, oklar durak değiştirir, Esc çıkar; ötekiler geziyi bozmaz
function tanTus(e) { const k = O.seyir.tan.k, f = { Escape: seyirKapat, Space: () => { if (!document.activeElement?.closest?.('#tan')) tanDur(); }, ArrowRight: () => tanGit(k + 1), ArrowLeft: () => tanGit(k - 1), KeyN: sesGec, KeyM: () => { O.seyir.tam = false; seyirKapat(); haritaAc(); }, KeyF: tamEkran }[e.code]; if (e.code === 'KeyF') O.seyir.tam = false; f?.(); }
function tanDinle() { $('tanD').onclick = e => { if (e.detail) e.currentTarget.blur(); tanDur(); }; $('tanX').onclick = seyirKapat; $('tanT').onclick = () => { const T = O.seyir?.tan; if (!T) return; T.t = 0; T.ek = 0; T.ai = -1; T.az = 99; T.son = T.dur = false; T.k = -2; O.kara = 1; O.kesme = true; tanYaz(); }; $('tanH').onclick = () => { const R = O.seyir?.tan?.R; seyirKapat(); if (R) rotaGezi(R); }; $('tanZ').onclick = seyirKapat; }
