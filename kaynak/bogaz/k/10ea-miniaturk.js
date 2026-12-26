// ─────────────────────────────────────────────────────────────
//  MİNİATÜRK: yaya yolları, göletin üstünden geçen köprü maketi ve küçültülmüş yapılar. Yollar OSM'den; maketlerin seçimi ve sırası temsilîdir.
//  Maketler şehirdeki yapıların kendi çizenleriyle, sade hâlleriyle kurulur (09b-anit.js, 09i-saray.js). Yer verisi: 10ea-miniaturk-veri.js
// ─────────────────────────────────────────────────────────────
const MNT_TAS = [.50, .46, .39], MNT_YOL = [.36, .335, .295], MNT_YES = [.040, .080, .022], MNT = MNT_V.o;
for (let i = 0; i < MNT_V.m.length; i += 4) BOSLUK.push([MNT[0] + MNT_V.m[i] / 4, MNT[1] + MNT_V.m[i + 1] / 4, MNT_V.m[i + 2] / 4 + .8]);
// sade küçük yapılar, metre
const mntEv = (B, i) => { const a = [[.80, .77, .69], [.70, .52, .34], [.74, .66, .50]][i % 3]; B.blok(0, -3, 0, 9, 6, 11, [.52, .49, .43], MZ.TAS); B.blok(0, 3, 0, 10.6, 5.6, 12.6, a, MZ.PENCERE); B.kirma(0, 8.6, 0, 10.6, 12.6, 3.4); };
const mntKumbet = B => { B.blok(0, -3, 0, 11, 5, 11, TASR, MZ.TAS); B.torna(0, 2, 0, [[4.6, 0], [4.6, 9], [5, 9.3], [5, 10]], 12, KFK, MZ.TAS, { duz: true }); B.torna(0, 12, 0, [[5.2, 0], [0, 7.5]], 12, [.46, .43, .38], MZ.TAS, { duz: true }); };
const mntKule = B => { B.torna(0, -4, 0, [[8.6, 0], [8.2, 6], [8.2, 45], [9, 46], [9, 47.5], [8.2, 48], [7.6, 48], [7.6, 55]], 20, [.55, .50, .42], MZ.TAS); B.torna(0, 51, 0, [[8.6, 0], [0, 15]], 20, [.21, .23, .25], MZ.BOYA); };
const mntHan = B => { for (const s of [-1, 1]) { B.blok(s * 17, -3, 0, 9, 11, 44, KFK, MZ.KEMER); B.blok(0, -3, s * 17.5, 25, 11, 9, KFK, MZ.KEMER); for (let i = -2; i <= 2; i++) { B.kub(s * 17, 8, i * 8.6, 3.4); if (Math.abs(i) < 2) B.kub(i * 8.6, 8, s * 17.5, 3.4); } } B.blok(0, -3, 23, 9, 16, 4, ALM, MZ.TAS); };
const mntTiyatro = B => { const P = []; for (let i = 0; i < 9; i++) P.push([13 + i * 3, i * 1.7], [16 + i * 3, i * 1.7]); P.push([41, 0]); B.torna(0, 0, 0, P, 22, [.60, .56, .48], MZ.TAS, { duz: true, a0: PI, a1: TAU }); B.blok(0, -3, 9, 44, 11, 6, [.62, .58, .50], MZ.KEMER); };
const mntKemer = B => { for (let i = -4; i <= 4; i++) { B.blok(i * 10 + 5, -4, 0, 3, 16, 4.4, TASK, MZ.TAS); if (i > -5 && i < 5) for (const [a, b] of [[12, 1.6], [24, 2]]) B.blok(i * 10, a, 0, 10, b, 4.4, TASK, MZ.TAS); B.blok(i * 10 + 5, 13.6, 0, 2.4, 10.6, 3.8, TASK, MZ.TAS); for (const y of [9.4, 21.4]) for (const s of [-1, 1]) B.blok(i * 10 + s * 2.6, y, 0, 2, 2.7, 4, TASK, MZ.TAS); } };
const mntSutun = B => { B.blok(0, -3, 0, 7, 5, 7, TASR, MZ.TAS); B.torna(0, 2, 0, [[1.9, 0], [1.6, 1], [1.4, 14], [2.2, 15.6], [2.2, 16.4], [0, 16.4]], 10, AKMER, MZ.MERMER); };
// [çizen, yarı genişlik]; şehirdeki anıtlar adıyla bulunur
function mntListe() {
  const c = ANIT.F ? ANIT.F.m.filter(m => BUYUK[m.n]).map(m => [B => camiCiz(B, m), Math.max(...m.w) / 8]) : [], sv = [B => ayasofya(B, AYA.o), 52], bk = (W, H, mh, kw) => [B => bogazCami(B, { W, H, mh, kw }), 28]; if (AYA.o) c.unshift(sv);
  return [[[dolmabahce, 152], [mntKemer, 50], [haydarpasa, 48], [B => yaliSaray(B, { W: 112, D: 30, cik: [-44, 0, 44], r: [.82, .79, .72] }), 62], [B => yaliSaray(B, { W: 65, D: 40, cik: [-22, 22], kosk: 1 }), 42]],
    [...c.slice(0, 11), [mntTiyatro, 41], [mntHan, 27], bk(17, 15, 34, 30), [saatKulesi, 13], [mntKule, 21], [B => kilise(B, { w: 16, l: 30, sd: .3 }), 18], bk(24, 19, 42, 42), [mntHan, 27]],
    [[mntKumbet, 9], [B => mntEv(B, 0), 9], [B => turbe(B, 14, 14, .4, 0), 9], [B => kucukCami(B, { w: 13, l: 15, sd: .3, tip: 1, mn: [[8, 5]] }), 13], [B => mntEv(B, 1), 9], [mntSutun, 8], [B => kucukCami(B, { w: 11, l: 14, sd: .9, tip: 0, mn: [[7, 5]] }), 12], [B => mntEv(B, 2), 9], [mntKule, 24], [B => hamamKucuk(B), 12]]];
}
const hamamKucuk = B => { B.blok(0, -3, 0, 14, 8, 20, KFK, MZ.TAS); B.kub(0, 5, -4, 5.4); B.kub(-3.2, 5, 5.6, 2.8); B.kub(3.2, 5, 5.6, 2.8); };
function mntYol(B) { // köşeler yuvarlanır, kenarlar komşu parçaların ortalama yönüyle birleşir
  for (const P of MNT_V.y) { let L = []; for (let i = 0; i < P.length; i += 2) L.push([MNT[0] + P[i] / 4, MNT[1] + P[i + 1] / 4]);
    for (let k = 0; k < 2; k++) { const Y = [L[0]]; for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i]; if (i > 1) Y.push([lerp(a[0], b[0], .25), lerp(a[1], b[1], .25)]); if (i < L.length - 1) Y.push([lerp(a[0], b[0], .75), lerp(a[1], b[1], .75)]); } Y.push(L[L.length - 1]); L = Y; }
    const K = [L[0]]; for (let i = 1; i < L.length; i++) { const a = K[K.length - 1], b = L[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < .3) continue; const n = Math.ceil(l / 4); for (let j = 1; j <= n; j++) K.push([lerp(a[0], b[0], j / n), lerp(a[1], b[1], j / n)]); }
    let on = null; for (let i = 0; i < K.length; i++) { const a = K[Math.max(0, i - 1)], b = K[Math.min(K.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l * 1.25, nz = (b[0] - a[0]) / l * 1.25, [x, z] = K[i], q = s => [x + nx * s, yuk(x + nx * s, z + nz * s) + .09, z + nz * s], e = [q(1), q(-1)]; if (on) B.dort(on[1], on[0], e[0], e[1], MNT_YOL, MZ.BOYA); on = e; } }
}
// göletin üstündeki asma köprü maketi: iki ayak, ana kablo, askılar
function mntKopru(B) {
  const a = [MNT[0] - 38.1, MNT[1] - 55.8], b = [MNT[0] - 5.1, MNT[1] - 8.1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), r = Math.atan2(-(b[1] - a[1]), b[0] - a[0]), y0 = yuk(...a), y1 = yuk(...b), R = [.62, .64, .66], N = 24, Y = t => lerp(y0, y1, t) + .1 + 1.5 * Math.sin(PI * t) ** .8, p = (t, s, y) => { const c = Math.cos(r), e = Math.sin(r), d = t * L; return [a[0] + c * d + e * s, y, a[1] - e * d + c * s]; };
  const ip = (A, C, k) => { B.dort([A[0], A[1] - k, A[2]], [C[0], C[1] - k, C[2]], [C[0], C[1] + k, C[2]], [A[0], A[1] + k, A[2]], R, MZ.BOYA); B.dort([C[0], C[1] - k, C[2]], [A[0], A[1] - k, A[2]], [A[0], A[1] + k, A[2]], [C[0], C[1] + k, C[2]], R, MZ.BOYA); };
  for (let i = 0; i < N; i++) { const t = i / N, u = (i + 1) / N, h = Y(t), k = Y(u); B.dort(p(t, 1, h), p(u, 1, k), p(u, -1, k), p(t, -1, h), [.40, .39, .37], MZ.BOYA); B.dort(p(t, -1, h - .28), p(u, -1, k - .28), p(u, 1, k - .28), p(t, 1, h - .28), R, MZ.BOYA); for (const s of [-1, 1]) { B.dort(p(s > 0 ? t : u, s, (s > 0 ? h : k) - .28), p(s > 0 ? u : t, s, (s > 0 ? k : h) - .28), p(s > 0 ? u : t, s, (s > 0 ? k : h) + .05), p(s > 0 ? t : u, s, (s > 0 ? h : k) + .05), R, MZ.BOYA); ip(p(t, s, h + .62), p(u, s, k + .62), .025); } }
  const A = .24, C = .76, H = 4.2; for (const t of [A, C]) for (const s of [-1, 1]) { const q = p(t, s * 1.12, 0); B.yer(q[0], 0, q[2], r); B.kutu(0, Y(t) - 4, 0, .34, H + 4, .26, R, MZ.BOYA); B.geri(); if (s > 0) for (const h of [1.5, 2.8, 4]) { const o = p(t, 0, 0); B.yer(o[0], 0, o[2], r); B.kutu(0, Y(t) + h, 0, .26, .22, 2.3, R, MZ.BOYA); B.geri(); } }
  const K = t => t < A ? lerp(Y(0) + .7, Y(A) + H, t / A) : t > C ? lerp(Y(C) + H, Y(1) + .7, (t - C) / (1 - C)) : lerp(Y(A), Y(C), (t - A) / (C - A)) + 1.2 + (H - 1.2) * (2 * (t - A) / (C - A) - 1) ** 2; for (const s of [-1.1, 1.1]) for (let i = 0; i < 40; i++) { const t = i / 40, u = (i + 1) / 40; ip(p(t, s, K(t)), p(u, s, K(u)), .045); if (t > A && t < C) { const q = p(t, s, Y(t)), c = Math.cos(r) * .02, e = Math.sin(r) * .02; B.dort([q[0] - c, q[1], q[2] + e], [q[0] + c, q[1], q[2] - e], [q[0] + c, K(t), q[2] - e], [q[0] - c, K(t), q[2] + e], R, MZ.BOYA); B.dort([q[0] + c, q[1], q[2] - e], [q[0] - c, q[1], q[2] + e], [q[0] - c, K(t), q[2] + e], [q[0] + c, K(t), q[2] - e], R, MZ.BOYA); } }
}
function* mntCiz(B) {
  B.f = .4; mntYol(B); mntKopru(B); const M = MNT_V.m, yk = B.yk, F = yk ? mntListe() : null, say = [0, 0, 0]; yield;
  for (let i = 0; i < M.length; i += 4) {
    const x = MNT[0] + M[i] / 4, z = MNT[1] + M[i + 1] / 4, R = M[i + 2] / 4, k = R > 4 ? 0 : R > 2.4 ? 1 : 2, y = yuk(x, z) + .16, e = R * 1.36; B.yer(x, y, z, M[i + 3] / 100);
    // çim yastık, taş kenar
    B.kutu(0, -1.6, 0, e, 1.62, e, MNT_TAS, MZ.BOYA); B.kutu(0, -.5, 0, e - .36, .56, e - .36, MNT_YES, MZ.BOYA);
    if (yk) { const [f, h] = F[k][say[k]++ % F[k].length], s = Math.min(k > 1 ? .055 : .04, R * .66 / h), n = MINARE.length; B.yk = false; B.yer(0, .06, 0, 0, s); try { const g = f(B, {}); if (g?.next) for (const _ of g); } catch (h) { console.warn('Maket kurulamadı', i, h); } B.geri(); B.yk = true; MINARE.length = n; B.f = .4; }
    B.geri(); if (yk && i % 8 === 4) yield;
  }
  if (yk) for (let i = 0; i < 34; i++) { const P = MNT_V.y[(hash2(i, 5) * MNT_V.y.length) | 0], j = 2 * ((hash2(i, 9) * (P.length / 2 - 1)) | 0), t = hash2(i, 13), x = MNT[0] + lerp(P[j], P[j + 2], t) / 4 + hash2(i, 3) - .5, z = MNT[1] + lerp(P[j + 1], P[j + 3], t) / 4 + hash2(i, 4) - .5; B.koy(x, yuk(x, z) + .09, z, hash2(i, 8) * TAU); insan(B, 0, 0, 0, i); B.geri(); }
}
function mntKur() { const B = new Anit(false); for (const _ of mntCiz(B)); const uz = B.ag(...MNT); if (!uz) return; SAHNE.add(uz); ANIT.K.push({ cx: MNT[0], cz: MNT[1], l: [{ f: mntCiz, o: 0 }], uz, yk: null, y: uz.geometry.boundingSphere.center.y / 64, T: 110, son: 1300 }); }
