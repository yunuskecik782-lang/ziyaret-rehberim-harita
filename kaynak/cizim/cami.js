"use strict";
/* Selatin camileri: kademeli kubbe düzeni, avlu, minareler. Ölçüler metre; +z avlu (giriş), −z kıble yönü, zemin y = 0. */
const P = require("./parca.js"), { PI, TAU, kubbe, kasnak, goz, gozler, silme, minare, kemerler, taslar, ara } = P;

/* yarım kubbe ve eksedraları: merkez (0, y, 0), +x yönüne açılır */
function yarimKubbe(S, y, r, o = {}) {
  const kh = o.kh ?? r * .17, a = PI / 2, n = o.n ?? (r > 9 ? 11 : r > 6 ? 9 : 7);
  kasnak(S, 0, y, 0, r, kh, { n, a0: -a, a1: a, ph: kh * .7, pv: kh * .14, sil: .28, pay: o.pay ?? 0 }); kubbe(S, 0, y + kh + .4, 0, r * .985, { a0: -a, a1: a, yk: (o.tepe - y - kh - .4) / (r * .985), dil: o.dil ?? 34 });
  if (o.eks !== 0) for (const q of o.eksaci ?? [-1, 1]) { const e = r * (o.er ?? .40), x = Math.cos(q * (o.ea ?? .92)) * r * .86, z = Math.sin(q * (o.ea ?? .92)) * r * .86, yy = y - r * .30; S.torna(x, yy - r * .3, z, [[e, 0], [e, r * .3]], 40); kasnak(S, x, yy, z, e, r * .13, { n: 12, sil: .22, ph: r * .1, pv: r * .02 }); kubbe(S, x, yy + r * .13 + .4, z, e, { yk: .8, dil: 20 }); }
}
/* yarım kubbe olmayan yönde büyük kemer ve pencereli alınlık; yüz +z'ye bakar */
function alinlik(S, y, R, o = {}) {
  const t = o.t ?? 1.6, K = 26, yk = o.yk ?? .98, E = Array.from({ length: K + 1 }, (_, i) => { const a = PI - (i / K) * PI; return [Math.cos(a) * R, Math.sin(a) * R * yk]; }), e1 = S.etiket({ ton: S.ton }), e2 = S.etiket({ ton: "kursun" }), y0 = o.alt ?? 0;
  for (let i = 0; i < K; i++) { const [a, b] = E[i], [c, d] = E[i + 1]; S.yuz([[a, y + y0, t], [c, y + y0, t], [c, y + d, t], [a, y + b, t]]); S.yuz([[a, y + b, t], [c, y + d, t], [c, y + d, -3], [a, y + b, -3]], "kursun", e2); }
  const q = R * .87, f = [[-R, y + y0, t], [R, y + y0, t]], c = S.cephe(f[0], f[1], R); const J = Array.from({ length: K + 1 }, (_, i) => { const a = PI - (i / K) * PI; return c.p(R + Math.cos(a) * q, Math.max(.02, Math.sin(a) * q * yk - y0), .03); }); S.cizgi(J, 3, { dunya: 1 }); if (o.kus) for (const q2 of o.kus) S.cizgi(Array.from({ length: K + 1 }, (_, i) => { const a = PI - (i / K) * PI; return c.p(R + Math.cos(a) * R * q2, Math.max(.02, Math.sin(a) * R * q2 * yk - y0), .03); }), 4, { dunya: 1 });
  for (const [n, v, h] of o.sira ?? [[7, .06, .2], [5, .34, .19], [3, .60, .17]]) { const w = Math.min(1.9, R * .115), gen = Math.sqrt(Math.max(0, 1 - ((v + h) / yk) ** 2)) * q * .94; for (let i = 0; i < n; i++) { const u = n === 1 ? 0 : -gen + w + ((2 * gen - 2 * w) * i) / (n - 1); goz(S, c, R + u, v * R - y0, w, h * R, "yuv"); } }
}
/* kubbeye tırmanan basamaklı kemer sırtı: +z yüzünde, iki yandan ortaya yükselir */
function kademe(S, y, R, y1, o = {}) { const n = o.n ?? 4, t = o.t ?? 2.2; for (const s of [-1, 1]) for (let i = 0; i < n; i++) { const a = R * (1.0 - i * .17), b = R * (1.0 - (i + 1) * .17), h = (y1 - y) * (.30 + .70 * Math.sin(((i + 1) / n) * PI / 2)); S.blok(s * (a + b) / 2, y, 0, a - b, h, t, { ust: "kursun" }); } }

function gövde(S, o) {
  const { W, L, D, H, yr = 4, tb = 0 } = o, R = D / 2, tp = R * (o.tp ?? .80), kh = o.kh ?? R * .33, yk = H - tp - kh - .9, y2 = o.y2 ?? yk - R * 1.0, y1 = o.y1 ?? Math.min(y2 * .78, 19), hx = W / 2, hz = L / 2, acik = (i) => yr === 4 || (yr === 2 && i % 2 === 1); // 0: +x, 1: −z kıble, 2: −x, 3: +z giriş
  S.blok(0, -2, 0, W + 4, 2 + tb + .3, L + 4); const b = S.blok(0, tb, 0, W, y1 - tb, L, { ust: "kursun" }); silme(S, 0, y1 - .5, 0, W, L, .4, .6);
  /* cephe pencereleri: altta dikdörtgen, üstte kemerli */
  const kat = (c, n) => { if (o.satir) return satirlar(S, c, o.satir); gozler(S, c, n, 1.3, 1.6, 2.9, "dik", { alin: 1, kafes: 0 }); if (y1 - tb > 12) gozler(S, c, n, (y1 - tb) * .47, 1.25, 2.6, "yuv"); gozler(S, c, n, (y1 - tb) * .77, 1.15, 2.3, "yuv"); S.cizgi([c.p(0, (y1 - tb) * .42, .03), c.p(c.en, (y1 - tb) * .42, .03)], 3, { dunya: 1 }); };
  if (o.cephe !== 0) { for (const c of [b.arka, b.on]) kat(c, Math.max(4, Math.round(W / 5.6))); if (o.galeri === 0) for (const c of [b.sag, b.sol]) kat(c, Math.max(4, Math.round(L / 5.6))); }
  /* yan revaklar (iki katlı galeri) ve aralarındaki payandalar */
  if (o.galeri !== 0) for (const s of [-1, 1]) { const gd = o.gd ?? Math.min(4.6, W * .085), gh = Math.min((y1 - tb) * .62, 11.5), x = s * hx, np = o.np ?? 4, gz = L * .86; for (const c of [s > 0 ? b.sag : b.sol]) { gozler(S, c, Math.round(L / 4.4), (y1 - tb) * .74, 1.2, 2.6, "yuv"); }
    const A = s > 0 ? [[hx + gd, gz / 2], [hx + gd, -gz / 2]] : [[-hx - gd, -gz / 2], [-hx - gd, gz / 2]], iki = gh > 8.5, y3 = iki ? tb + gh * .54 : tb; const kn = Math.round(gz / (iki ? 3.3 : 3.7));
    if (iki) { kemerler(S, A[0], A[1], { y: tb, n: Math.round(kn / 1), hs: gh * .30, h: gh * .54, kal: .7, kol: .7, sr: .26, basit: 1, K: 6 }); S.blok(x + s * gd / 2, y3 - .3, 0, gd + .5, .35, gz); }
    kemerler(S, A[0], A[1], { y: y3, n: kn, hs: iki ? gh * .22 : gh * .56, h: iki ? gh * .46 : gh, kal: .7, kol: .7, sr: .24, basit: 1, K: 6 }); S.yuz([[x + s * (gd + .9), tb + gh, -gz / 2], [x + s * (gd + .9), tb + gh, gz / 2], [x, tb + gh + 1.7, gz / 2], [x, tb + gh + 1.7, -gz / 2]], "kursun"); S.blok(x + s * (gd / 2 + .3), tb + gh - .3, 0, gd + .9, .35, gz);
    for (let i = 0; i < np; i++) { const z = (i / (np - 1) - .5) * gz, pw = 2.5; S.blok(x + s * (gd + .3) / 2, tb, z, gd + .3, y1 - tb - 1.2, pw, { ust: "kursun" }); S.blok(x + s * (gd * .3) / 2, y1 - 1.2, z, gd * .3 + 1, 1.6, pw * .9, { ust: "kursun" }); } }
  else if (o.payanda) for (const s of [-1, 1]) for (let i = 0; i <= o.payanda; i++) { const z = (i / o.payanda - .5) * (L - 2); S.blok(s * (hx + .7), tb, z, 1.4, (y1 - tb) * .82, 1.8, { ust: "kursun" }); }
  /* ikinci kademe: yarım kubbe kolları ve köşe kubbeleri */
  const kx = yr === 4 ? Math.min(hx - .8, R * 2.0) : Math.min(hx - .8, R * 1.14), kz = yr ? Math.min(hz - .8, R * 2.0) : Math.min(hz - .8, R * 1.14), kol = (w, d) => { const q = S.blok(0, y1, 0, w, y2 - y1, d, { ust: "kursun" }); silme(S, 0, y2 - .45, 0, w, d, .28, .5); return q; };
  if (y2 - y1 > .8) { const q = kol(kx * 2, R * 2.1), v = (y2 - y1) * .2, h = Math.min(2.6, (y2 - y1) * .6); for (const c of [q.sag, q.sol]) gozler(S, c, Math.round(R / 1.5), v, 1.15, h, "yuv"); if (yr) { const r = kol(R * 2.1, kz * 2); for (const c of [r.on, r.arka]) gozler(S, c, Math.round(R / 1.5), v, 1.15, h, "yuv"); for (const c of [r.sag, r.sol]) gozler(S, c, Math.round(kz / 2.2), v, 1.05, h, "yuv"); } }
  const cx = (R * 1.06 + hx) / 2, cz = (R * 1.06 + hz) / 2, cr = o.cr ?? Math.min((hx - R) * .45, (hz - R) * .45, R * .44); if (cr > 1.2) for (const a of [-1, 1]) for (const q of [-1, 1]) { S.torna(a * cx, y1, q * cz, [[cr * 1.12, 0], [cr * 1.12, cr * .3]], 8, { duz: 1 }); kasnak(S, a * cx, y1 + cr * .3, q * cz, cr * 1.03, cr * .42, { n: 14, sil: .2 }); kubbe(S, a * cx, y1 + cr * .72 + .4, q * cz, cr, { al: cr > 3 ? 1.7 : 0 }); }
  if (yr !== 4 && hx - R > 5) { const n = o.yanK ?? 5, q = Math.min((hx - R * 1.1) * .43, 4.2); for (const a of [-1, 1]) for (let i = 0; i < n; i++) { const buyuk = (i + (n > 3 ? 0 : 1)) % 2 === 0 ? 1 : .8, z = ((i - (n - 1) / 2) * (R * 2.0)) / n, r = Math.min(q, (R * 1.0) / n * 1.02) * buyuk; if (Math.abs(z) > cz - cr - r) continue; kasnak(S, a * (R * 1.14 + hx) / 2, y1, z, r * 1.03, .9, { n: 10, sil: .2, ph: .6, pv: .14 }); kubbe(S, a * (R * 1.14 + hx) / 2, y1 + 1.3, z, r, { al: 1.5 }); } }
  /* büyük kemerler, yarım kubbeler */
  const yt = yk - .2; for (let i = 0; i < 4; i++) { const t = (i * PI) / 2; S.yer(0, 0, 0, t, () => { // +x yönü sıradaki yöne döner
    if (acik(i)) { const bz = i % 2 ? kz : kx, r = Math.min(R * .97, bz - R * .98); S.yer(R * .98, 0, 0, 0, () => yarimKubbe(S, y2, r, { tepe: yt - .4, eks: o.eks, er: o.er, ea: o.ea })); S.yer(R * 1.0, 0, 0, PI / 2, () => kademe(S, y2, R * 1.02, yk)); }
    else S.yer(R * .98, 0, 0, PI / 2, () => alinlik(S, y2, R * .99, { t: o.kt ?? R * .14, sira: o.sira, kus: o.kus })); }); }
  /* kare kaide, ağırlık kuleleri */
  S.blok(0, y2, 0, R * 1.94, yk - y2, R * 1.94, { ust: "kursun" }); silme(S, 0, yk - .35, 0, R * 1.94, R * 1.94, .3, .5);
  if (o.kule !== 0) for (const a of [-1, 1]) for (const b2 of [-1, 1]) { const q = R * (o.kule ?? .15), u = yk + (o.kuleh ?? R * .10); S.torna(a * R * 1.04, y2 - .4, b2 * R * 1.04, [[q, 0], [q, u - y2]], 8, { duz: 1 }); S.torna(a * R * 1.04, u - .4, b2 * R * 1.04, [[q * 1.16, 0], [q * 1.16, .45]], 8, { duz: 1 }); kubbe(S, a * R * 1.04, u, b2 * R * 1.04, q * 1.05, { yk: o.kuleyk ?? 1.0, dil: 12, al: 1.6 }); }
  const kr = R * 1.045, nk = o.nk ?? (R > 11 ? 28 : R > 8 ? 24 : 20), u = kasnak(S, 0, yk - .1, 0, kr, kh, { n: nk, pay: R * .075, ph: kh * .62, pv: kh * .18, pw: Math.min(1.7, (TAU * kr) / nk * .40), sil: .35 }); kubbe(S, 0, u - .1, 0, R * 1.0, { yk: tp / R, al: Math.max(3.4, R * .34), dil: o.dil ?? 48 });
  return { y1, y2, yk, hx, hz, R, u };
}
/* Revaklı avlu: dıştan pencereli duvar, içten kemerler, üstte küçük kubbeler. z0: avlunun caminin önündeki başlangıcı */
function avlu(S, o) {
  const { w, d, z0, e = 6.4, h = 8.6, n = 7, m = 5, on = 1.8, kapi = 1 } = o, x1 = w / 2, z1 = z0 + d, ix = x1 - e, iz0 = z0 + e, iz1 = z1 - e, r = o.r ?? Math.min(e * .43, (w - e) / n * .46, (d - e) / m * .47);
  const D = S.blok(0, -1.5, (z0 + z1) / 2, w, 1.9, d); void D; const dis = [[[x1, z1], [x1, z0], m + 1], [[-x1, z0], [-x1, z1], m + 1], [[-x1, z1], [x1, z1], n]];
  for (const [A, B, k] of dis) { const c = S.cephe([A[0], .4, A[1]], [B[0], .4, B[1]], h), p = (u, v, q) => c.p(u, v, q); void p; const T = 1.1, L = c.en, ux = (B[0] - A[0]) / L, uz = (B[1] - A[1]) / L, q = (u, v, t) => [A[0] + ux * u + uz * t, .4 + v, A[1] + uz * u - ux * t]; S.yuz([q(0, 0, 0), q(L, 0, 0), q(L, h, 0), q(0, h, 0)]); S.yuz([q(0, 0, T), q(L, 0, T), q(L, h, T), q(0, h, T)]); S.yuz([q(0, h, 0), q(L, h, 0), q(L, h, T), q(0, h, T)]);
    const kk = Math.round(L / 5.4); gozler(S, c, kk, 1.2, 1.5, 2.7, "dik", { alin: 1, atla: (i, t) => kapi && A[1] === B[1] && Math.abs(i - (t - 1) / 2) < 1 }); gozler(S, c, kk, h * .62, 1.05, 1.9, "yuv", { atla: (i, t) => kapi && A[1] === B[1] && Math.abs(i - (t - 1) / 2) < 1 }); void k; }
  /* örtü ve silme */
  const ort = (x, z, a, b, y, t = .55) => S.blok(x, y - t, z, a, t, b, { ust: "kursun", alt: 1 }); ort(0, z1 - e / 2, w + .8, e + .4, h + .4); for (const s of [-1, 1]) ort(s * (x1 - e / 2), (z0 + z1) / 2, e + .4, d, h + .4); ort(0, z0 + e / 2, w - 2 * e + 1, e, h + .4 + on);
  /* iç kemerler: açık avluya bakar */
  const kh = h - 3.6, K = { hs: kh, h: h - .1, kal: .8, kol: .7, sr: .36, tip: "siv", basit: 1, K: 8 }; kemerler(S, [ix, iz1], [-ix, iz1], { ...K, y: .4, n: n - 2 }); kemerler(S, [-ix, iz1], [-ix, iz0], { ...K, y: .4, n: m - 1 }); kemerler(S, [ix, iz0], [ix, iz1], { ...K, y: .4, n: m - 1 }); kemerler(S, [-ix, iz0], [ix, iz0], { ...K, y: .4, n: n - 2, hs: kh + on, h: h - .1 + on });
  /* küçük kubbeler */
  const kb = (x, z, y, q = 1) => { S.torna(x, y, z, [[r * q * 1.08, 0], [r * q * 1.08, .5]], 8, { duz: 1 }); kubbe(S, x, y + .45, z, r * q, { yk: .72, dil: 14, etek: 0, al: q > 1 ? 1.6 : 1.1 }); };
  for (let i = 0; i < n; i++) { const x = -x1 + e / 2 + ((w - e) * i) / (n - 1), og = i === (n - 1) / 2; kb(x, z1 - e / 2, h + .4, 1); if (i && i < n - 1) kb(x, z0 + e / 2, h + .4 + on, og ? 1.12 : 1); else kb(x, z0 + e / 2, h + .4, 1); }
  for (let i = 1; i < m - 0; i++) { const z = z0 + e / 2 + ((d - e) * i) / m; for (const s of [-1, 1]) kb(s * (x1 - e / 2), z, h + .4); }
  /* taçkapı */
  if (kapi) { const kw = o.kw ?? 9, H = o.kh ?? h + 5.4, c = S.blok(0, -.6, z1 + .2, kw, H + .6, 3.4, { ust: "kursun" }).on; silme(S, 0, H - .5, z1 + .2, kw, 3.4, .3, .6); goz(S, c, kw / 2, .9, kw * .5, H * .74, "siv", { ton: "golgelik", soz: .5 }); goz(S, c, kw / 2, .9, kw * .27, H * .36, "yuv", { d: .04, soz: 0 }); for (const s of [.13, .87]) goz(S, c, kw * s, 1.6, kw * .09, H * .24, "siv", { ton: "golgelik" }); S.cizgi([c.p(.45, 1, .02), c.p(.45, H - .3, .02), c.p(kw - .45, H - .3, .02), c.p(kw - .45, 1, .02)], 4, { dunya: 1 }); P.basamak(S, 0, -1.6, z1 + 1.9, kw * .8, 6, .33, .6); }
  /* şadırvan */
  if (o.sad !== 0) { const z = (iz0 + iz1) / 2, q = o.sad ?? 3; S.torna(0, .4, z, [[q, 0], [q, .4]], 8, { duz: 1 }); S.torna(0, .8, z, [[q * .8, 0], [q * .8, 2.9]], 8, { duz: 1 }); S.torna(0, 3.6, z, [[q * 1.05, 0], [q * 1.05, .5]], 8, { duz: 1 }); kubbe(S, 0, 4.1, z, q * .92, { yk: .7, dil: 14, al: 1.1 }); }
}
/* pencere sıraları: [yükseklik, en, boy, biçim, aralık, seçenekler] */
function satirlar(S, c, L) { for (const [v, w, h, tip = "yuv", ara = 5.4, q = {}] of L) { if (v === "silme") { S.cizgi([c.p(0, w, .03), c.p(c.en, w, .03)], 3, { dunya: 1 }); continue; } gozler(S, c, q.n ?? Math.max(1, Math.round((c.en - (q.bos ?? 0) * 2) / ara)), v, w, h, tip, { ...q, a: q.bos ?? 0, b: c.en - (q.bos ?? 0) }); } }
/* Dört büyük kemere oturan tek kubbeli cami */
const tek = (S, o) => { const R = o.D / 2, tp = R * (o.tp ?? .80), kh = o.kh ?? R * .33, yk = o.H - tp - kh - .9, y2 = o.y2 ?? yk - R * 1.0; return gövde(S, { yr: 0, galeri: 0, cr: 0, y2, y1: y2, ...o }); };
/* Son cemaat yeri: sütunlar üstünde kubbeli revak. z: duvarın önü, e: derinliği, h: örtü yüksekliği */
function revak(S, o) {
  const { x = 0, w, z, e = 5.6, y = 0, h, n, tip = "siv", kal = .7, kol = .55, sr = .3, sil = .4 } = o, x0 = x - w / 2, x1 = x + w / 2, z1 = z + e, b = w / n, r = o.r ?? Math.min(b, e) * .43, hs = o.hs ?? h - .55 - (tip === "siv" ? .6 : .5) * (b - kol), ort = { y, h: h - .1, kal, kol, sr, tip, basit: o.basit ?? 1, K: 8, orgu: o.orgu };
  kemerler(S, [x0, z1], [x1, z1], { ...ort, n, hs }); const m = o.yan ?? 1, hy = Math.min(hs, h - .55 - (tip === "siv" ? .6 : .5) * (e / m - kol)); if (o.yanlar !== 0) { kemerler(S, [x1, z1], [x1, z], { ...ort, n: m, hs: hy }); kemerler(S, [x0, z], [x0, z1], { ...ort, n: m, hs: hy }); }
  S.blok(x, y + h - .1, z + e / 2, w + 2 * sil, .5, e + 2 * sil, { ust: "kursun", alt: 1 }); const yy = y + h + .4;
  if (o.kubbesiz) return yy; for (let i = 0; i < n; i++) { const cx = x0 + (i + .5) * b, og = o.orta && i === (n - 1) / 2 ? o.orta : 0; S.torna(cx, yy, z + e / 2, [[r * 1.08, 0], [r * 1.08, .5 + og]], 8, { duz: 1 }); kubbe(S, cx, yy + .45 + og, z + e / 2, r, { yk: .72, dil: 14, etek: 0, al: og ? 1.7 : 1.2 }); } return yy;
}
/* Eğimli kurşun çatılı dış revak: üç yandan sarar. (z, h1) duvardaki üst kenar, h0 saçak yüksekliği */
function sundurma(S, o) {
  const { x = 0, w, z, e, y = 0, h0, h1, n, yan = 0, sr = .24, ton = "kursun" } = o, x0 = x - w / 2, x1 = x + w / 2, z1 = z + e, sac = .8, d = yan; // yan: iki yana dolanan bölümün eni
  const A = [x0 - d - sac, y + h0, z1 + sac], B = [x1 + d + sac, y + h0, z1 + sac], C = [x1, y + h1, z], D = [x0, y + h1, z]; S.yuz([A, B, C, D], ton); const f = P.yeniAile(), nn = Math.round((w + 2 * d) / 1.5); for (let i = 1; i < nn; i++) { const t = i / nn; S.cizgi([[A[0] + (B[0] - A[0]) * t, A[1] + .03, A[2]], [D[0] + (C[0] - D[0]) * t, D[1] + .03, D[2]]], 4, { aile: f, ara: 1.05, pay: .12 }); }
  const L = o.boy ?? e; for (const s of [-1, 1]) { const X = s > 0 ? x1 : x0, dis = X + s * (d + sac); if (d) S.yuz([[dis, y + h0, z1 + sac], [dis, y + h0, z - L], [X, y + h1, z - L], [X, y + h1, z]], ton); else S.yuz([[X + s * sac, y + h0, z1 + sac], [X, y + h1, z], [X, y + h0 - .3, z]], ton); }
  S.blok(x, y + h0 - .35, z1 + sac - .15, w + 2 * (d + sac), .35, .3); for (let i = 0; i <= n; i++) { const X = x0 - d + ((w + 2 * d) * i) / n; S.torna(X, y, z1, [[sr * 1.5, 0], [sr * 1.5, .3], [sr, .4], [sr * .92, h0 - .9], [sr * 1.7, h0 - .35]], 10, { kir: .9 }); }
  if (d) for (const s of [-1, 1]) { const m = Math.max(1, Math.round((L + e) / 3.6)); for (let i = 1; i <= m; i++) S.torna(s > 0 ? x1 + d : x0 - d, y, z1 - ((L + e) * i) / m, [[sr, 0], [sr, h0 - .3]], 8); }
}
/* Hünkâr kasrı ya da başka iki katlı kanat: pencereli kütle, saçak, alçak kırma çatı; direk: alt katı sütunlu */
function kasir(S, o) {
  const { x, z, w, d, y = 0, h, kat = 2, cati = 1.8, ton = "kursun", pw = 1.25, ara: ar = 2.9, tip = "yuv", direk = 0, sac = .7 } = o, kh = h / kat, yb = direk ? y + kh : y;
  const b = S.blok(x, yb - (direk ? 0 : 1), z, w, h - (yb - y) + (direk ? 0 : 1), d, { ust: "kursun", alt: 1 }), ek = direk ? 0 : 1; for (const c of [b.on, b.sag, b.sol, b.arka]) { const n = Math.max(1, Math.round(c.en / ar)); for (let k = direk ? 1 : 0; k < kat; k++) { const v = ek + (k - (direk ? 1 : 0)) * kh + kh * .2; gozler(S, c, n, v, pw, kh * .58, k === 0 && kat > 1 ? o.alt ?? "dik" : tip); if (k > (direk ? 1 : 0)) S.cizgi([c.p(0, v - kh * .2, .03), c.p(c.en, v - kh * .2, .03)], 3, { dunya: 1 }); } }
  if (direk) { for (const s of [-1, 1]) for (let i = 0; i <= direk; i++) S.torna(x + s * (w / 2 - .4), y, z - d / 2 + .4 + ((d - .8) * i) / direk, [[.42, 0], [.42, .3], [.28, .42], [.26, kh - .7], [.45, kh - .2], [.45, kh]], 10, { kir: .9 }); const m = Math.max(1, Math.round(w / 3)); for (let i = 1; i < m; i++) S.torna(x - w / 2 + .4 + ((w - .8) * i) / m, y, z + d / 2 - .4, [[.42, 0], [.42, .3], [.28, .42], [.26, kh - .7], [.45, kh - .2], [.45, kh]], 10, { kir: .9 }); }
  silme(S, x, y + h - .3, z, w, d, sac * .6, .5); if (cati) P.kirma(S, x, y + h + .2, z, w, d, cati, sac, ton, 1.5);
}
/* Altı ya da sekiz ayağa oturan kubbe: gövde, çokgen ikinci kademe, köşelerde yarım kubbeler */
function cokgen(S, o) {
  const { W, L, D, H, n = 8, y1, tb = 0, eks = [] } = o, R = D / 2, tp = R * (o.tp ?? .78), kh = o.kh ?? R * .36, yk = H - tp - kh - .8, a0 = o.a0 ?? 0, rp = R * (o.rp ?? 1.13);
  const b = S.blok(0, tb - 1, 0, W, y1 - tb + 1, L, { ust: "kursun" }); silme(S, 0, y1 - .5, 0, W, L, .35, .55); const LL = (o.satir ?? [[1.4, 1.4, 2.6, "dik", 4.2, { alin: 1 }], [(y1 - tb) * .62, 1.15, 2.2, "yuv", 4.2]]).map((q) => (q[0] === "silme" ? ["silme", q[1] + 1] : [q[0] + 1, ...q.slice(1)])); for (const c of [b.on, b.arka, b.sag, b.sol]) satirlar(S, c, LL);
  S.torna(0, y1 - .3, 0, [[rp, 0], [rp, yk - y1 + .3]], n, { duz: 1, a0, a1: a0 + TAU }); S.torna(0, yk - .1, 0, [[rp + .3, 0], [rp + .3, .45], [R * .9, .75]], n, { duz: 1, a0, a1: a0 + TAU, ton: "kursun" });
  for (let i = 0; i < n; i++) { const m = a0 + ((i + .5) * TAU) / n, ac = eks.some((e) => Math.cos(e - m) > .999), en = 2 * rp * Math.sin(PI / n), ap = rp * Math.cos(PI / n); if (ac) continue; const t = [-Math.sin(m), Math.cos(m)], c = S.cephe([Math.cos(m) * ap + t[0] * en / 2, y1, Math.sin(m) * ap + t[1] * en / 2], [Math.cos(m) * ap - t[0] * en / 2, y1, Math.sin(m) * ap - t[1] * en / 2], yk - y1), q = (yk - y1); const kk = o.yuzpen ?? 3; if (q > 2.4) gozler(S, c, kk, q * .22, Math.min(1.3, en / kk * .42), q * .5, "yuv", { a: en * .1, b: en * .9 }); }
  for (const a of eks) S.yer(0, 0, 0, -a, () => S.yer(R * (o.eo ?? .84), 0, 0, 0, () => { const r = R * (o.er ?? .56), ye = o.ye ?? y1 + 1; S.torna(0, y1 - .3, 0, [[r, 0], [r, ye - y1 + .3]], 40, { a0: -PI / 2, a1: PI / 2 }); yarimKubbe(S, ye, r, { eks: 0, n: o.en ?? 5, tepe: Math.min(yk - .3, ye + r * 1.05), dil: 24 }); }));
  if (o.kule) for (let i = 0; i < n; i++) { const t = a0 + (i * TAU) / n, q = o.kule, X = Math.cos(t) * (rp + q * .1), Z = Math.sin(t) * (rp + q * .1), u = yk + (o.kuleh ?? .9); S.torna(X, y1 - .3, Z, [[q, 0], [q, u - y1 + .3]], 8, { duz: 1 }); S.torna(X, u - .2, Z, [[q * 1.15, 0], [q * 1.15, .35]], 8, { duz: 1 }); kubbe(S, X, u + .1, Z, q * 1.05, { yk: .95, dil: 10, al: 1.2 }); }
  for (const [x, z, r, yy = y1] of o.kub ?? []) { S.torna(x, yy - .2, z, [[r * 1.1, 0], [r * 1.1, .8]], 8, { duz: 1 }); kubbe(S, x, yy + .6, z, r, { yk: .74, dil: 16, al: 1.2 }); }
  const u = kasnak(S, 0, yk + .4, 0, R * 1.04, kh, { n: o.nk ?? 24, pay: o.pay ?? R * .07, ph: kh * .62, pv: kh * .18, sil: .3 }); kubbe(S, 0, u - .1, 0, R, { yk: tp / R, al: Math.max(3, R * .36), dil: o.dil ?? 44 }); return { yk, R, b };
}
/* basamaklı kaide: dört yanı ya da önü merdivenli set */
const set = (S, x, z, w, d, h, m = {}) => { const c = S.blok(x, -2, z, w, h + 2, d); if (m.on) P.basamak(S, x + (m.x ?? 0), 0, z + d / 2, m.on, m.n ?? Math.round(h / .3), h / (m.n ?? Math.round(h / .3)), m.bd ?? .45); return c; };
module.exports = P.adli({ govde: gövde, avlu, yarimKubbe, alinlik, kademe, satirlar, tek, revak, sundurma, kasir, cokgen, set });
