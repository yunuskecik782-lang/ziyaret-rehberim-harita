"use strict";
/* Durak sayfalarındaki camiler. Düzen durak.js ile aynı: +z giriş (avlu), −z kıble; sayıların kaynağı her yapının üstünde yazar, ölçüler verilmemişse yaklaşıktır. */
const P = require("./parca.js"), C = require("./cami.js"), { PI, TAU, kubbe, kasnak, goz, gozler, silme, minare, ara, kirma, besik, basamak, cinar, servi, zemin, yeniAile, kemerler } = P;
module.exports = (Y, { hucreler, sadirvan, rihtim, kara, sandal, bosluk, orgu, uzakEv }) => {
/* bir sıra taş, bir sıra tuğla: L yükseklikleri; bos [u0, v0, u1, v1] pencerelerin yeri, çizgi orada kesilir */
const kusak = (S, c, L, bos = [], u0 = 0, u1 = c.en) => { for (const v of L) { let u = u0; for (const b of [...bos.filter((q) => v > q[1] && v < q[3]).sort((p, q) => p[0] - q[0]), [u1, 0, u1]]) { if (b[0] - u > .35) S.cizgi([c.p(u, v, .02), c.p(b[0], v, .02)], 4, { dunya: 1, enaz: .9 }); u = Math.max(u, b[2]); } } };
const dizi = (a, b, adim, cift = 0) => { const L = []; for (let v = a; v < b; v += adim) { L.push(v); if (cift) L.push(v + cift); } return L; };
/* pencere sıraları ile aralarındaki taş ve tuğla sıraları: L [v, en, boy, biçim, adet, seçenekler] */
const sirali = (S, c, L, K, a = 0, b = c.en) => { const B = []; for (const [v, w, h, tip, n, o = {}] of L) { gozler(S, c, n, v, w, h, tip, { ...o, a, b }); B.push(...bosluk(c.en, n, v, w, h + (o.alin ? w * .8 : 0), a, b)); } kusak(S, c, K, B); };
const c0 = (c, u, v) => c.p(u, v, .025), sekiz = (S, x, y, z, L, ton) => S.torna(x, y, z, L, 8, { duz: 1, a0: PI / 8, a1: PI / 8 + TAU, ton });
/* dik kenarlı, kapaklı kiremit çatı altında oda dizisi; önü (yerel +z) ahşap direkli sundurma */
function odalar(S, x, z, r, n, o = {}) {
  const { b = 3.8, e = 4.4, y = 0, h = 3.8, rv = 2.2, baca = 1 } = o, w = n * b;
  S.yer(x, y, z, r, () => { const k = S.blok(0, -1, -e / 2, w, h + 1, e); gozler(S, k.arka, n, 2, 1, 1.5, "dik"); for (const c of [k.sag, k.sol]) gozler(S, c, 1, 2, 1, 1.5, "dik"); ara(0, w, n, (u) => { goz(S, k.on, u - .75, 1, 1, 2.1, "bas"); goz(S, k.on, u + .75, 1.8, .9, 1.2, "dik"); });
    besik(S, 0, h, -e / 2, w, e, 1.5, .4, "kiremit", { ara: 1.2 }); S.yuz([[-w / 2 - .4, h - .75, rv + .5], [w / 2 + .4, h - .75, rv + .5], [w / 2 + .4, h - .1, 0], [-w / 2 - .4, h - .1, 0]], "kiremit"); const f = yeniAile(); ara(-w / 2, w / 2, Math.round(w / 1.2), (X) => S.cizgi([[X, h - .72, rv + .5], [X, h - .07, 0]], 4, { aile: f, ara: 1.05, pay: .1 })); for (let i = 0; i <= n; i++) S.blok(-w / 2 + i * b, 0, rv, .22, h - .75, .22); if (baca) for (let i = 0; i < n; i++) S.blok(-w / 2 + (i + .5) * b + b * .3, h + .9, -e + .9, .6, 1.7, .6); });
}
/* sütunlu, konik çatılı köşk: r sütun halkası, h saçak kotu, sac taşma, r2 tepenin yarıçapı, cy çatı yüksekliği */
function kosk(S, x, y, z, r, h, n, sac, r2, cy, ton = "kiremit") { for (let i = 0; i < n; i++) { const t = ((i + .5) * TAU) / n; S.torna(x + Math.cos(t) * r, y, z + Math.sin(t) * r, [[.24, 0], [.24, .2], [.14, .28], [.13, h - .4], [.24, h]], 8, { kir: .9 }); } S.torna(x, y + h, z, [[r + sac, 0], [r + sac, .22], [r2, .22 + cy]], 32, { ton }); const f = yeniAile(); for (let i = 0; i < 24; i++) { const t = (i / 24) * TAU; S.cizgi([[x + Math.cos(t) * (r + sac), y + h + .25, z + Math.sin(t) * (r + sac)], [x + Math.cos(t) * r2, y + h + .25 + cy, z + Math.sin(t) * r2]], 4, { aile: f, ara: 1 }); } }
/* tel kafes kubbe */
function kafes(S, x, y, z, r, h, n = 8, L = [.35, .75], k = 4) { for (let i = 0; i < n; i++) { const t = (i / n) * PI; S.cizgi(Array.from({ length: 15 }, (_, j) => { const u = (j / 14) * PI; return [x + Math.cos(t) * Math.cos(u) * r, y + Math.sin(u) * h, z + Math.sin(t) * Math.cos(u) * r]; }), k, { dunya: 1 }); } for (const v of L) S.cizgi(Array.from({ length: 33 }, (_, j) => { const t = (j / 32) * TAU, q = r * Math.sqrt(1 - v * v); return [x + Math.cos(t) * q, y + v * h, z + Math.sin(t) * q]; }), k, { dunya: 1 }); }
/* on altı dilimli şemsiye kubbe: sekiz düz, sekiz dışa kabarık dilim almaşık dizilir */
function semsiye(S, x, y, z, r, o = {}) {
  const { yk = .62, kab = .07, n = 16, a0 = 0, al = 0 } = o, B = 5, m = n * B, q = TAU / n, R = (j) => { const i = Math.floor(j / B) % n, u = (j % B) / B, d = Math.cos(q / 2) / Math.cos((u - .5) * q); return i % 2 ? d + kab * Math.sin(PI * u) : d; }, nk = (j, t, ek = 0) => { const c = Math.cos(t), k = r * c * (1 + (R(j % m) - 1) * Math.min(1, c * 1.25)) + ek, a = a0 + (j / m) * TAU; return [x + Math.cos(a) * k, y + Math.sin(t) * r * yk + ek, z + Math.sin(a) * k]; };
  P.agYuz(S, Array.from({ length: 13 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => nk(j, (i / 12) * PI / 2))), "kursun"); const f = yeniAile(); for (let i = 0; i < n; i++) S.cizgi(Array.from({ length: 11 }, (_, k) => nk(i * B, (k / 10) * PI / 2 * .97, .03)), 3, { aile: f, ara: .8 }); for (let i = 0; i < n; i++) for (const u of [.33, .67]) S.cizgi(Array.from({ length: 8 }, (_, k) => nk(i * B + Math.round(u * B), (k / 10) * PI / 2, .03)), 4, { aile: f, ara: 1.2, orta: 2 });
  S.cizgi(Array.from({ length: m + 1 }, (_, j) => nk(j, .02, .03)), 3); if (al) P.alem(S, x, y + r * yk - .05, z, al); return y + r * yk;
}
/* saçağı pencerelerin üstünde kemer kemer yükselen (dalgalı) kasnak; acik(i) sağır olmayan pencere */
function dalgali(S, x, y, z, r, h, n, o = {}) {
  const { a0 = 0, a1 = TAU, yu = h * .3, acik = () => 1, pw = .52 } = o, B = 8, m = n * B, q = (a1 - a0) / n, tepe = (j) => { const u = (j % B) / B * 2 - 1; return h - yu + yu * Math.sqrt(Math.max(0, 1 - (u * .96) ** 2)); }, p = (j, k, v) => { const a = a0 + ((a1 - a0) * j) / m; return [x + Math.cos(a) * k, y + v, z + Math.sin(a) * k]; }, e1 = S.etiket({ ton: S.ton }), e2 = S.etiket({ ton: "kursun" });
  for (let j = 0; j < m; j++) { const a = tepe(j), b = tepe(j + 1); S.yuz([p(j, r, 0), p(j + 1, r, 0), p(j + 1, r, b), p(j, r, a)], undefined, e1); S.yuz([p(j, r + .28, a), p(j + 1, r + .28, b), p(j + 1, r + .28, b + .32), p(j, r + .28, a + .32)], undefined, e1); S.yuz([p(j, r + .28, a + .32), p(j + 1, r + .28, b + .32), p(j + 1, r - 1.1, h + .42), p(j, r - 1.1, h + .42)], "kursun", e2); S.yuz([p(j, r, a), p(j + 1, r, b), p(j + 1, r + .28, b), p(j, r + .28, a)], undefined, e1); }
  const c = S.silindir(x, y, z, r, a1, h), L = r * (a1 - a0), w = Math.min(1.5, (L / n) * pw); ara(0, L, n, (u, i) => { goz(S, c, u, h * .16, w, (h - yu) * .82, "yuv", acik(i) ? { soz: .16, k: 3 } : { ton: "kursun", soz: .16 }); const R = (r * q) / 2 * .86; S.cizgi(Array.from({ length: 13 }, (_, k) => { const t = PI - (k / 12) * PI; return c.p(u + Math.cos(t) * R, h - yu - .34 + Math.sin(t) * yu * .98, .02); }), 4, { dunya: 1 }); }); return y + h + .4;
}

/* Küçük Ayasofya. Düzgün olmayan dörtgenin içinde sekizgen orta mekân; kubbe on altı dilimli: sekiz düz, sekiz içbükey dilim almaşık, sekiz pencere (en.wikipedia "Little Hagia Sophia", archnet.org/sites/2002).
   Duvarlar taş-tuğla, kasnak sıvalı; batıda altı sütunlu, beş kubbeli, ortası yüksek son cemaat yeri; güneybatıda yapıdan ayrı, sekizgen kürsülü, tek şerefeli minare
   (kureansiklopedi.com "Küçük Ayasofya Külliyesi"). Çevre ölçüsü haritadan. */
Y.kucukayasofya = { goz: [-58, 25, 92], bak: [0, 0, 4], kur(S) {
  const W = 29, L = 28, h = 11, b = S.blok(0, -1, 0, W, h + 1, L, { ust: "kursun" }), K = dizi(1.6, 11.4, 1.5, .34); silme(S, 0, h - .35, 0, W, L, .25, .4);
  for (const c of [b.sol, b.sag]) sirali(S, c, [[2.4, 1.3, 2.2, "yuv", 6], [7.4, 1.4, 2.3, "yuv", 6]], K, 1, L - 1); sirali(S, b.on, [[2.2, 1.2, 2, "yuv", 6], [8.6, 1.3, 1.9, "yuv", 7]], K, 1, W - 1);
  S.blok(0, -1, -L / 2 - 2, 9, 10, 5, { ust: "kursun" });
  /* sekizgen kaide, pencereli kasnak, şemsiye kubbe */
  sekiz(S, 0, h - .2, 0, [[10.6, 0], [10.6, 1.5], [9.6, 2]], undefined); S.torna(0, h + 1.5, 0, [[9.2, 0], [9.2, 2.7], [9.55, 2.8], [9.55, 3.15], [8.9, 3.4]], 16, { duz: 1, a0: 0, a1: TAU }); P.yuzler(S, 0, h + 1.5, 0, 9.2, 2.7, 16, 0, (c, i, m, en) => { if (i % 2 === 0) goz(S, c, en / 2, .5, 1.35, 1.8, "yuv", { soz: .2 }); }); semsiye(S, 0, h + 4.7, 0, 9, { yk: .58, kab: .1, al: 3 });
  C.revak(S, { w: 26, z: L / 2, e: 5.4, h: 7.4, n: 5, orta: 1.5, orgu: .36 }); S.blok(0, -1, L / 2 + 3, 28, 1.3, 7.4); goz(S, S.cephe([-3, .3, L / 2 + .04], [3, .3, L / 2 + .04], 7), 3, 0, 1.9, 3.8, "bas", { soz: .4 });
  minare(S, 17.6, 12.6, { h: 34, r: 1.15, ser: [22], kare: 0, kaide: 1.9, kursu: 7.4 });
  zemin(S, [[-60, -40], [60, -40], [60, 60], [-60, 60]]); cinar(S, 27, 0, 18, 11, 4); cinar(S, -34, 0, 20, 9, 8); servi(S, -24, 0, -14, 13, 6); servi(S, -29, 0, -8, 10, 3); servi(S, 26, 0, 2, 12, 9); servi(S, 31, 0, 6, 9.6, 5);
} };

/* Kariye. Altı kubbe: ortada 7,70 m çaplı ve yüksek kasnaklı büyük kubbe, apsisin iki yanında iki, iç holün iki ucunda iki, güneydeki ek şapelde 4,50 m çaplı bir kubbe; almaşık taş ve tuğla
   (kureansiklopedi.com "Kariye (Chora) Camii"). Batıdaki dış hol ile güney şapelin yüzleri kör kemerli, bugün üstleri düz kesilmiş; minare güneybatı köşesindeki çıkıntının üstünde, 1894'ten sonra
   (TDV "Kariye Camii"). Yan kubbelerin kasnağı dilimli (columbia.edu "Restoring Byzantium"). Batıdaki kemer sayısı ve kasnak pencereleri temsilîdir. */
Y.kariye = { goz: [-46, 23, 84], bak: [0, 0, 0], kur(S) {
  const K = dizi(.9, 8, .95, .3);
  /* orta mekân: haç kolları, kasnak, kubbe */
  S.blok(0, -1, -2, 15, 12.4, 15, { ust: "kursun" }); for (const q of [0, 1, 2, 3]) S.yer(0, 0, -2, (q * PI) / 2, () => S.yer(0, 0, 6.6, 0, () => C.alinlik(S, 7.6, 5, { t: 1.1, sira: [[3, .16, .34]], kus: [.93] })));
  const kas = (x, y, z, r, h, n, yk = .8, al = 1.4) => { S.torna(x, y - .4, z, [[r * 1.12, 0], [r * 1.12, .5]], n, { duz: 1 }); S.torna(x, y, z, [[r, 0], [r, h]], n, { duz: 1 }); P.yuzler(S, x, y, z, r, h, n, 0, (c, i, m, en) => goz(S, c, en / 2, h * .16, en * .46, h * .66, "yuv", { soz: Math.min(.2, en * .12), k: 3 })); for (let i = 0; i < n; i++) { const t = (i / n) * TAU; S.torna(x + Math.cos(t) * r, y, z + Math.sin(t) * r, [[r * .055, 0], [r * .055, h]], 6); } S.torna(x, y + h - .05, z, [[r, 0], [r * 1.07, .12], [r * 1.07, .36], [r * .95, .46]], 40); kubbe(S, x, y + h + .3, z, r * .97, { yk, dil: n, etek: 0, al }); };
  kas(0, 12.4, -2, 4.6, 3.4, 16, .74, 2.4); for (const s of [-1, 1]) { S.blok(s * 8.6, -1, -10, 5, 9.6, 5.4, { ust: "kursun" }); kas(s * 8.4, 8.8, -9.6, 1.8, 1.9, 8, .8, 1.2); }
  /* apsis ve güneydeki şapel */
  S.torna(0, -1, -9, [[4.6, 0], [4.6, 9.4], [5, 9.6], [5, 10], [0, 11.6]], 8, { duz: 1, a0: PI, a1: TAU, ton: undefined }); { const g = S.blok(11.4, -1, -.6, 5.8, 9.4, 27, { ust: "kursun" }); sirali(S, g.sag, [[1.6, 1.4, 4.2, "yuv", 6]], K); kas(11.4, 8.6, -3, 2.5, 2, 12, .82, 1.4); }
  /* kuzeydeki iki katlı ek */
  { const g = S.blok(-10, -1, -1, 5.4, 8.6, 17, { ust: "kursun" }); sirali(S, g.sol, [[2, 1, 1.6, "yuv", 4], [5.4, 1, 1.5, "yuv", 4]], K, .6, 16.4); silme(S, -10, 7.3, -1, 5.4, 17, .18, .35); }
  /* iç hol ve iki ucundaki kubbeler; dış hol: kör kemerli batı yüzü */
  S.blok(0, -1, 7.4, 24.4, 10, 5, { ust: "kursun" }); silme(S, 0, 8.8, 7.4, 24.4, 5, .18, .35); for (const [x, r] of [[-8.6, 1.95], [8.4, 2.1]]) kas(x, 9.2, 7.4, r, 1.9, 9, .84, 1.3);
  { const zc = 14.6, w = 23, n = 5, b = w / n; S.blok(0, -1, 12, w, 9, 4, { ust: "kursun" }); const k = kemerler(S, [-w / 2, zc], [w / 2, zc], { y: 0, n, hs: 4.5, h: 7.9, kal: .8, kol: .95, tip: "yuv", ayak: "paye", K: 12, orgu: .5 }); S.blok(0, 7.7, zc - .4, w + .5, .5, 1.3, { ust: "kursun", alt: 1 });
    const c = S.cephe([-w / 2, 0, 14.02], [w / 2, 0, 14.02], 8); for (let i = 0; i < n; i++) { const u = (i + .5) * b; if (i === 2) { goz(S, c, u, 0, 1.9, 3.4, "dik", { soz: .32 }); goz(S, c, u, 4.3, 2.1, 1.7, "yuv", { kafes: [3, 1] }); } else { for (const t of [-1, 0, 1]) goz(S, c, u + t * .98, 2, .74, t ? 3 : 3.7, "yuv", { soz: .12 }); S.cizgi([c.p(u - 1.6, 1.8, .02), c.p(u + 1.6, 1.8, .02)], 4, { dunya: 1 }); } }
    for (let i = 0; i <= n; i++) { const u = i * b, a = Math.max(0, u - .47), e = Math.min(w, u + .47); for (const v of dizi(.8, 4.4, .82, .26)) S.cizgi([k.c.p(a, v, .02), k.c.p(e, v, .02)], 4, { dunya: 1, enaz: .7 }); } S.blok(0, -1, zc + .4, w + 1, 1.25, 1.6); }
  /* güneybatı köşesinin çıkıntısı ve minare */
  { const g = S.blok(13.6, -1, 12.2, 5, 10.6, 5.4, { ust: "kursun" }); kusak(S, g.on, dizi(1.8, 9.4, .95, .3), [[1.2, 1.6, 3.8, 7.4]]); goz(S, g.on, 2.5, 1.9, 2.1, 5, "yuv", { ton: "kursun", soz: .4 }); kusak(S, g.sol, dizi(1.8, 9.4, .95, .3)); silme(S, 13.6, 9.2, 12.2, 5, 5.4, .2, .4); minare(S, 13.6, 12.2, { y: 9.6, h: 23, r: .95, ser: [13.6], kaide: 1.6, kursu: 1.4, kul: 5.4, alemh: 2.4 }); }
  zemin(S, [[-50, -36], [50, -36], [50, 50], [-50, 50]]); cinar(S, 25, 0, 10, 10, 4); cinar(S, -28, 0, 14, 7.6, 8); servi(S, -20, 0, -10, 12, 6); servi(S, -24, 0, -5, 9.6, 3); servi(S, 23, 0, -4, 12, 9);
} };

/* Rum Mehmed Paşa. Kare orta mekân; kubbe yuvarlak kasnakta (eski fotoğraflarda on altı pencere, sekizi sağır), kıble yönünde yarım kubbe, iki yanda kubbeli ikişer küçük oda; kasnakların saçağı pencerelerin
   üstünde dalgalanır; altı sütuna oturan tuğla kemerli, beş kubbeli son cemaat yeri; altta kesme taş, kemerlerden sonra taş-tuğla örgü; batı duvarına bitişik minarenin gövdesi kalın ve silindirik, peteği ince
   ve çokgen (TDV "Rum Mehmed Paşa Külliyesi"). Türbe arkada kaldığı için bu bakışta görünmez. */
Y.rummehmedpasa = { goz: [-90, 30, 42], bak: [0, 0, 0], kur(S) {
  const K = dizi(5.4, 8, .8, .26), a = 6.6, hy = 7.6, h = 11.4; for (const s of [-1, 1]) for (const z of [-3.3, 3.3]) { const b = S.blok(s * (a + 2.9), -1, z, 5.8, hy + 1, 6.6, { ust: "kursun" }), c = s > 0 ? b.sag : b.sol; sirali(S, c, [[2.2, 1.2, 2, "dik", 2, { alin: 1 }], [6.1, .9, 1.5, "yuv", 2]], K); if (z > 0) sirali(S, b.on, [[2.2, 1.2, 2, "dik", 1, { alin: 1 }]], K); silme(S, s * (a + 2.9), hy - .3, z, 5.8, 6.6, .22, .36); sekiz(S, s * (a + 2.9), hy, z, [[2.7, 0], [2.7, .9]]); kubbe(S, s * (a + 2.9), hy + .85, z, 2.5, { yk: .74, dil: 14, al: 1.2 }); }
  const g = S.blok(0, -1, 0, 2 * a, h + 1, 2 * a, { ust: "kursun" }); silme(S, 0, h - .35, 0, 2 * a, 2 * a, .28, .42); for (const c of [g.on, g.sag, g.sol]) { sirali(S, c, [[9.1, 1, 1.9, "yuv", 3]], dizi(8.6, 11.6, .8, .26), 2, 2 * a - 2); }
  const u = dalgali(S, 0, h, 0, 6.1, 3.3, 16, { acik: (i) => i % 2, yu: .9 }); kubbe(S, 0, u - .15, 0, 5.75, { yk: .8, dil: 28, al: 2.6 });
  /* kıble yönündeki yarım kubbe */
  { const k = S.blok(0, -1, -a - 2.4, 11.4, 9, 5.4, { ust: "kursun" }); for (const c of [k.sag, k.sol]) sirali(S, c, [[2.2, 1.1, 2, "dik", 1, { alin: 1 }]], K); silme(S, 0, 7.7, -a - 2.4, 11.4, 5.4, .22, .36); S.yer(0, 0, -a + .3, 0, () => { const v = dalgali(S, 0, 8, 0, 5.1, 2.3, 8, { a0: PI, a1: TAU, yu: .7, acik: () => 1 }); kubbe(S, 0, v - .15, 0, 4.8, { yk: .62, dil: 20, a0: PI, a1: TAU }); }); }
  C.revak(S, { w: 24.6, z: a + .1, e: 5, h: 6.6, n: 5, orgu: .42, sr: .3 }); S.blok(0, -1, a + 2.8, 26, 1.35, 6.6); goz(S, S.cephe([-3, .35, a + .14], [3, .35, a + .14], 6), 3, 0, 1.7, 3.2, "bas", { soz: .4 });
  minare(S, 2 * a + 1.1, 5, { h: 31, r: 1.35, ser: [20], kaide: 1.7, kursu: 6.4, yuz: 12, kul: 5.6, petek: .72 });
  zemin(S, [[-50, -46], [60, -46], [60, 50], [-50, 50]]); servi(S, 3, 0, -30, 13, 6); servi(S, -4, 0, -27, 10.6, 3); cinar(S, 12, 0, 24, 9, 4); servi(S, 24, 0, 15, 12, 9); servi(S, 26, 0, 20, 9.4, 5); cinar(S, -16, 0, -24, 8.6, 8);
} };

/* Üç yarım kubbeli gövde: girişte (+z) yarım kubbe yerine pencereli kemer aynası; kubbenin önü kısa, arkası uzun */
function ucyarim(S, o) {
  const { D, H, W, on, arka, tb, y1, y2, kh, nk } = o, R = D / 2, tp = R * .82, yk = H - tp - kh - .9, L = on + arka, zc = (on - arka) / 2, b = S.blok(0, tb - 1, zc, W, y1 - tb + 1, L, { ust: "kursun" }), kx = W / 2 - .7, kz = arka - .7;
  silme(S, 0, y1 - .4, zc, W, L, .3, .45); for (const [c, n] of [[b.on, 6], [b.sag, 4], [b.sol, 4], [b.arka, 6]]) for (const [v, w, h, t, q] of [[2.2, 1.3, 2.5, "dik", { alin: 1 }], [7, 1.15, 2.3, "yuv", {}]]) gozler(S, c, n, v, w, h, t, q);
  const kol = (z, w, d) => { const q = S.blok(0, y1, z, w, y2 - y1, d, { ust: "kursun" }); silme(S, 0, y2 - .4, z, w, d, .24, .4); return q; }, q = kol(0, 2 * kx, R * 2.04), r = kol((R * 1.05 - kz) / 2, R * 2.04, kz + R * 1.05); for (const c of [q.sag, q.sol, r.arka]) gozler(S, c, 5, (y2 - y1) * .2, 1, (y2 - y1) * .5, "yuv");
  for (const i of [0, 1, 2]) S.yer(0, 0, 0, (i * PI) / 2, () => { const u = i === 1 ? kz : kx; S.yer(R * .98, 0, 0, 0, () => C.yarimKubbe(S, y2, Math.min(R * .97, u - R * .98), { tepe: yk - .6, eks: 0, n: 7 })); S.yer(R, 0, 0, PI / 2, () => C.kademe(S, y2, R * 1.02, yk)); });
  S.yer(0, 0, R * .98, 0, () => C.alinlik(S, y2 - 2.6, R * .99, { t: R * .16, sira: [[5, .1, .24], [5, .42, .22], [3, .7, .14]], kus: [.94] })); S.blok(0, y2, 0, R * 1.94, yk - y2, R * 1.94, { ust: "kursun" }); silme(S, 0, yk - .3, 0, R * 1.94, R * 1.94, .25, .4);
  for (const x of [-1, 1]) for (const z of [-1, 1]) for (const [dx, dz] of [[0, 0]]) { const X = x * (R * 1.03 + dx), Z = z * (R * 1.03 + dz), e = R * .17; sekiz(S, X, y1, Z, [[e, 0], [e, yk + .5 - y1]]); sekiz(S, X, yk + .3, Z, [[e * 1.16, 0], [e * 1.16, .35]]); kubbe(S, X, yk + .6, Z, e * 1.05, { yk: 1.0, dil: 10, al: 1.3 }); }
  const kr = R * 1.04, u = kasnak(S, 0, yk - .1, 0, kr, kh, { n: nk, pay: R * .08, ph: kh * .62, pv: kh * .18, pw: 1.1, sil: .3 }); kubbe(S, 0, u - .1, 0, R, { yk: tp / R, al: 2.8, dil: 32 }); return { yk, zon: zc + L / 2 };
}
/* Mihrimah Sultan Camii, Üsküdar. Ortada on altı pencereli kubbe, üç yönde yarım kubbe (girişte yok), kıble köşelerinde birer küçük kubbe; altı sütunlu, beş kubbeli son cemaat yeri; onu üç yandan saran
   eğimli ahşap çatılı ikinci revak, eksende uzayıp şadırvanı da örter; girişin iki yanında tek şerefeli birer minare (TDV "Mihrimah Sultan Külliyesi (Üsküdar)", archnet.org/sites/2768). */
Y.mihrimahuskudar = { goz: [-70, 38, 104], bak: [0, 0, 8], kur(S) {
  const tb = 2.6, W = 25, on = 7.4, arka = 13.6; ucyarim(S, { D: 11.4, H: 25.6, W, on, arka, tb, y1: 12, y2: 14.6, kh: 2.1, nk: 16 }); for (const s of [-1, 1]) { sekiz(S, s * 9.4, 11.9, -arka + 3, [[2.5, 0], [2.5, .8]]); kubbe(S, s * 9.4, 12.6, -arka + 3, 2.3, { yk: .76, dil: 14, al: 1.2 }); }
  S.blok(0, -2, 10, 43, tb + 2, 38); C.revak(S, { w: W, z: on, e: 4.6, y: tb, h: 7.2, n: 5, orgu: .34, sr: .28 }); for (const s of [-1, 1]) minare(S, s * (W / 2 + 1.7), on - 1.6, { y: tb, h: 33, r: 1.1, ser: [21.4], kaide: 1.65, kursu: 9.6 });
  C.sundurma(S, { w: W, z: on + 4.7, e: 4.8, y: tb, h0: 4, h1: 6.5, n: 9, yan: 4.6, boy: 9 });
  /* eksende uzayan çatı ve şadırvan */
  { const z0 = on + 9.6, e = 7.6, w = 9.4, h0 = tb + 4; S.yuz([[-w / 2 - .7, h0, z0 + e + .7], [w / 2 + .7, h0, z0 + e + .7], [w / 2 - 2.4, h0 + 2.4, z0 + e - 2.6], [-w / 2 + 2.4, h0 + 2.4, z0 + e - 2.6]], "kursun"); for (const s of [-1, 1]) S.yuz([[s * (w / 2 + .7), h0, z0 - .3], [s * (w / 2 + .7), h0, z0 + e + .7], [s * (w / 2 - 2.4), h0 + 2.4, z0 + e - 2.6], [s * (w / 2 - 2.4), h0 + 2.4, z0 - 3]], "kursun"); S.yuz([[-w / 2 + 2.4, h0 + 2.4, z0 - 3], [w / 2 - 2.4, h0 + 2.4, z0 - 3], [w / 2 - 2.4, h0 + 2.4, z0 + e - 2.6], [-w / 2 + 2.4, h0 + 2.4, z0 + e - 2.6]], "kursun");
    const f = yeniAile(); for (let i = 1; i < 8; i++) { const X = -w / 2 - .7 + ((w + 1.4) * i) / 8, t = Math.max(-w / 2 + 2.4, Math.min(w / 2 - 2.4, X * .52)); S.cizgi([[X, h0 + .03, z0 + e + .7], [t, h0 + 2.43, z0 + e - 2.6]], 4, { aile: f, ara: 1 }); } for (let i = 1; i < 7; i++) { const Z = z0 + ((e + .4) * i) / 7; S.cizgi([[-w / 2 - .7, h0 + .03, Z], [-w / 2 + 2.4, h0 + 2.43, Math.min(z0 + e - 2.6, Z - .8)]], 4, { aile: f + "b", ara: 1 }); }
    S.blok(0, h0 - .35, z0 + e + .55, w + 1.4, .35, .3); for (const s of [-1, 1]) S.blok(s * (w / 2 + .55), h0 - .35, z0 + e / 2 + .2, .3, .35, e + .9); for (const x of [-1, -.34, .34, 1]) S.torna(x * w / 2, tb, z0 + e, [[.36, 0], [.36, .3], [.24, .4], [.22, 3.1], [.4, 3.65]], 10, { kir: .9 }); for (const s of [-1, 1]) for (const z of [.33, .67]) S.torna(s * w / 2, tb, z0 + e * z, [[.36, 0], [.36, .3], [.24, .4], [.22, 3.1], [.4, 3.65]], 10, { kir: .9 });
    S.torna(0, tb, z0 + e / 2 + .4, [[2.3, 0], [2.3, .3], [1.9, .3], [1.9, 1.7], [2.1, 1.85], [2.1, 2.1], [0, 2.4]], 20, { kir: .8 }); }
  basamak(S, 0, 0, 29, 9, 8, tb / 8, .45); zemin(S, [[-60, -44], [60, -44], [60, 70], [-60, 70]]); cinar(S, 31, 0, 22, 9, 4); servi(S, 27, 0, -10, 13, 6); servi(S, 30, 0, -4, 10, 3); cinar(S, -38, 0, 14, 8.6, 8); servi(S, -30, 0, -14, 12, 9);
} };

/* Sinan Paşa, Beşiktaş. Bir sıra kesme taş, üç sıra tuğla; altı ayağa oturan 12,60 m çaplı kubbe, kasnakta on iki pencere, iki yanda ikişer kubbe ve aralarında küçük kubbe; beş açıklıklı son cemaat yerinin
   ortası aynalı tonoz, önünde meyilli çatılı ikinci revak (1749); sağda tek şerefeli minare; iki kapılı avluda dört sütunlu şadırvan, kiremit çatılı on iki medrese odası (TDV "Sinan Paşa Külliyesi"). */
Y.sinanpasa = { goz: [-62, 44, 100], bak: [0, 0, 14], kur(S) {
  const W = 30, L = 16.4, y1 = 9.8, K = dizi(.8, 9.4, 1.15, .42), k = C.cokgen(S, { W, L, D: 12.6, H: 22.6, n: 6, y1, a0: 0, kule: .62, nk: 12, yuzpen: 2, satir: [], kub: [[-10.8, -4, 3], [-10.8, 4, 3], [10.8, -4, 3], [10.8, 4, 3], [-8, 0, 1], [8, 0, 1]] });
  for (const [c, n] of [[k.b.on, 7], [k.b.arka, 7], [k.b.sag, 4], [k.b.sol, 4]]) sirali(S, c, [[2.3, 1.3, 2.5, "dik", n, { alin: 1 }], [7, 1.1, 2, "yuv", n]], K);
  { const z = L / 2, w = 27, e = 4.8, b = w / 5, yy = C.revak(S, { w, z, e, h: 7.2, n: 5, orgu: .4, kubbesiz: 1 }), r = 2.15; for (const i of [0, 1, 3, 4]) { const X = -w / 2 + (i + .5) * b; sekiz(S, X, yy, z + e / 2, [[r * 1.08, 0], [r * 1.08, .5]]); kubbe(S, X, yy + .45, z + e / 2, r, { yk: .74, dil: 14, etek: 0, al: 1.2 }); } kirma(S, 0, yy, z + e / 2, b - .6, e - .6, 1.1, 0, "kursun", 1.1); C.sundurma(S, { w, z: z + e + .1, e: 4.2, h0: 4, h1: 6.3, n: 9 }); }
  minare(S, W / 2 + 1.7, L / 2 - 1.8, { h: 35, r: 1.15, ser: [22.6], kaide: 1.75, kursu: 9.8 }); S.blok(0, -1, 21, 38, 1.25, 26);
  for (const s of [-1, 1]) odalar(S, s * 20.4, 25.6, (-s * PI) / 2, 4, { b: 3.9 }); odalar(S, 0, 37.4, PI, 4, { b: 4.2 });
  /* avlu kapıları iki yanda, caminin ucunda */
  for (const s of [-1, 1]) { S.blok(s * 20.6, -1, 13.6, 1, 4.8, 8); const g = S.blok(s * 20.6, -1, 13.6, 2, 6.4, 4); silme(S, s * 20.6, 5.2, 13.6, 2, 4, .25, .4); for (const c of [g.sag, g.sol]) goz(S, c, 2, 1, 2.1, 3.5, "bas", { ton: "golgelik" }); }
  for (const [x, z, w, e] of [[-16.6, 41.4, 16.4, .8], [16.6, 41.4, 16.4, .8], [-24.4, 37.4, .8, 8.8], [24.4, 37.4, .8, 8.8]]) { S.blok(x, -1, z, w, 4.4, e); silme(S, x, 3.2, z, w, e, .2, .3); }
  /* dört sütunlu şadırvan */
  for (const x of [-1, 1]) for (const z of [-1, 1]) S.torna(x * 1.9, .2, 25.6 + z * 1.9, [[.34, 0], [.34, .25], [.22, .34], [.2, 2.7], [.36, 3.1]], 10, { kir: .9 }); S.blok(0, 3.2, 25.6, 4.7, .45, 4.7, { alt: 1 }); kirma(S, 0, 3.65, 25.6, 4.7, 4.7, 1.5, .8, "kursun", 1); S.torna(0, .2, 25.6, [[1.5, 0], [1.5, .25], [1.15, .25], [1.15, 1.2], [1.3, 1.35], [0, 1.6]], 8, { duz: 1 });
  cinar(S, 7.6, .2, 31, 8.4, 4, { dis: 0 }); zemin(S, [[-60, -36], [60, -36], [60, 66], [-60, 66]]); cinar(S, 31, 0, 30, 9, 5); servi(S, -27, 0, 2, 12, 6); servi(S, -30, 0, -4, 9.6, 3); servi(S, 27, 0, -2, 13, 9);
} };

/* Azapkapı Sokollu, Haliç'ten: kıble yüzü öne bakar. Sekiz payeye oturan kubbe, dört tromp ve dört yarım kubbe; kareye yakın harimden yalnızca mihrap taşar; altında gözler hâlinde bodrum; kapalı son cemaat yeri
   tek meyilli çatılı; minare kuzey yanda, sivri kemerli köprüyle bağlı, tek şerefeli (TDV "Azapkapı Camii"). Pencere sayıları temsilîdir. */
Y.azapkapi = { goz: [52, 27, 96], bak: [0, 0, 0], deniz: 1, ufuk: -40, tepe: 8, taban: 5, cer: [[-17, -3.4, 24], [24, -3.4, 24], [16, 40, -12], [-14, 26, 0]], kur(S) {
  S.yer(0, 0, 0, PI, () => {
    const tb = 5.2, W = 21, L = 20, b = S.blok(0, -1, 1.6, W + 1, tb + 1, L + 4.2); silme(S, 0, tb - .3, 1.6, W + 1, L + 4.2, .3, .45); for (const [c, n] of [[b.arka, 4], [b.sag, 4], [b.sol, 4]]) gozler(S, c, n, 1, 3, 4.1, "yuv", { ton: "golgelik", soz: .4 });
    S.yer(0, tb, 0, 0, () => { const k = C.cokgen(S, { W, L, D: 11.8, H: 21.6, n: 8, y1: 8.8, a0: PI / 8, eks: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (i * PI) / 4), er: .4, eo: .98, en: 5, nk: 20, dil: 26, satir: [], kub: [[-8.6, -8, 1.3], [8.6, -8, 1.3], [-8.6, 8, 1.3], [8.6, 8, 1.3]] }); for (const c of [k.b.arka, k.b.sag, k.b.sol, k.b.on]) { gozler(S, c, 4, 2.4, 1.4, 2.6, "dik", { alin: 1 }); gozler(S, c, 4, 6.7, 1.1, 2, "yuv"); }
      const m = S.blok(0, -tb - 1, -L / 2 - 1.7, 6.2, tb + 8.6, 3.6, { ust: "kursun" }); silme(S, 0, 7.3, -L / 2 - 1.7, 6.2, 3.6, .25, .4); gozler(S, m.arka, 2, tb + 3.2, 1.2, 2.4, "dik", { alin: 1 }); gozler(S, m.arka, 2, tb + 6.3, 1, 1.3, "yuv"); for (const c of [m.sag, m.sol]) gozler(S, c, 1, tb + 3.2, 1.1, 2.4, "dik", { alin: 1 });
      /* kapalı son cemaat yeri ve minareye geçen köprü */
      const z = L / 2 + 2.4, n = S.blok(0, -1, z, W, 6.4, 4.8); for (const c of [n.on, n.sag, n.sol]) gozler(S, c, Math.round(c.en / 3), 2.6, 1.3, 2.2, "yuv"); S.yuz([[-W / 2 - .5, 5.2, z + 2.9], [W / 2 + .5, 5.2, z + 2.9], [W / 2 + .5, 7.6, L / 2], [-W / 2 - .5, 7.6, L / 2]], "kursun"); });
    { const X = -W / 2 - 5.6, Z = L / 2 + 2.2; S.yer((X - W / 2) / 2, 0, Z, 0, () => { const w = 5; kemerler(S, [-w / 2, 1.3], [w / 2, 1.3], { y: 0, n: 1, hs: 3.4, h: 7, kal: 2.6, kol: .5, tip: "siv", ayak: "paye", K: 12, orgu: .5 }); const g = S.blok(0, 7, 0, w, 3, 2.6); for (const c of [g.on, g.arka]) gozler(S, c, 2, .9, .9, 1.4, "yuv"); kirma(S, 0, 10, 0, w, 2.6, .9, .3, "kursun", 1); });
      minare(S, X - 1, Z, { h: 38, r: 1.2, ser: [24.6], kaide: 1.95, kursu: 11 }); }
  });
  kara(S, -230, 230, -120, 24, -3.4, -.4); { const c = S.cephe([-46, -3.4, 24], [54, -3.4, 24], 3); S.blok(0, -.85, 24.12, 460, .45, .25, { ust: "rihtim" }); P.taslar(S, c, 0, 0, 100, 2.6, .7, .5, 9); }
  for (const [x, z, h, t] of [[-22, 13, 8.6, 4], [-37, 10, 9.6, 7], [-56, 12, 9, 3], [34, 13, 8, 5], [30, -8, 9.4, 8], [-24, -14, 9, 2]]) cinar(S, x, -.4, z, h, t); for (const [x, z, w, dd, h, r, cu] of [[-40, -14, 13, 11, 10, .05, 1], [-58, -18, 13, 11, 12, -.05], [-26, -38, 13, 11, 12, .04, 1], [6, -46, 14, 11, 13, 0], [-6, -62, 14, 11, 14, .05], [30, -52, 13, 11, 11, 0, 1]]) P.ev(S, x, -.4, z, w, dd, h, r, { cumba: cu }); sandal(S, -9, -3.4, 38, 1.1, 8.4, { kurek: 1, sade: 1 });
} };

/* Çinili Cami, Üsküdar. İçi 9,12 × 9,16 m, kare ve tek kubbeli; üç yanını yirmi mermer sütunlu, geniş ahşap çatılı revak sarar, çatı önde iki, yanda üç sütunlu birer saçakla uzar; yüksek seti ve iki merdiveni var;
   ince minare sağ köşede, kürsüsünün yarısı duvarın içinde, tek şerefeli; üstte her duvarda ortası ince uzun, yanları alçak ve geniş üç sivri pencere; kesme taş ile yassı tuğla örgü; avludaki şadırvan sekiz
   sütunlu, konik çatılı, tepesi tel kafes kubbeli (sorularlaislamiyet.com "Çinili Cami Külliyesi", kaynağı TDV). */
Y.cinilicami = { goz: [-31, 21, 72], bak: [0, 0, 1], kur(S) {
  const tb = 1.7, a = 5.7, h = 8.6, R0 = a + 5, y = tb, sac = 1, h0 = 3.9, h1 = 5.9; const b = S.blok(0, tb - 1, 0, 2 * a, h + 1, 2 * a, { ust: "kursun" }), K = dizi(1.6, h + .8, .72, .24);
  for (const c of [b.on, b.sag, b.sol, b.arka]) { const B = []; for (const [u, w, q] of [[a - 3.1, 1.35, 1.7], [a, .95, 2.4], [a + 3.1, 1.35, 1.7]]) { goz(S, c, u, 6.6, w, q, "siv", { soz: .22 }); B.push([u - w / 2 - .35, 6.3, u + w / 2 + .35, 6.6 + q + .4]); } const n = c === b.on || c === b.arka ? 2 : 3; for (let i = 0; i < n; i++) { const u = (2 * a * (i + .5)) / n; goz(S, c, u, 1.8, 1.15, 1.9, "dik", { kafes: [4, 4], soz: .2 }); B.push([u - .95, 1.5, u + .95, 4]); } if (c === b.on) { goz(S, c, a, 1, 1.5, 2.9, "bas", { soz: .34 }); B.push([a - 1.2, .8, a + 1.2, 4.4]); } kusak(S, c, K, B); }
  silme(S, 0, tb + h - .3, 0, 2 * a, 2 * a, .3, .42); sekiz(S, 0, tb + h, 0, [[a + .1, 0], [a + .1, .9], [a - .5, 1.3]]); S.torna(0, tb + h + 1, 0, [[4.95, 0], [4.95, 1.2], [5.2, 1.3], [5.2, 1.65], [4.7, 1.8]], 64, { kir: .9 }); kubbe(S, 0, tb + h + 2.5, 0, 4.75, { yk: .8, dil: 28, al: 2.4 });
  /* üç yandan saran revak: önde sekiz, iki yanda altışar sütun */
  const X = R0, A = R0 + sac, c1 = yeniAile(), sut = (x, z) => S.torna(x, y, z, [[.32, 0], [.32, .22], [.2, .32], [.19, h0 - 1], [.24, h0 - .95], [.36, h0 - .45], [.36, h0 - .3]], 10, { kir: .9 });
  const dam = (P0, P1, Q1, Q0) => S.yuz([P0, P1, Q1, Q0], "kiremit"), y0 = y + h0, y2 = y + h1, arka = -a; dam([-A, y0, A], [A, y0, A], [a, y2, a], [-a, y2, a]); for (const s of [-1, 1]) dam([s * A, y0, A], [s * A, y0, arka], [s * a, y2, arka], [s * a, y2, a]);
  for (let i = 1; i < 26; i++) { const x = -A + (2 * A * i) / 26, t = Math.max(-a, Math.min(a, x)), q = Math.abs(x) > a ? (A - Math.abs(x)) / (A - a) : 1; S.cizgi([[x, y0 + .03, A], [t === x ? x : x, y0 + (y2 - y0) * q + .03, A - (A - a) * q]], 4, { aile: c1, ara: 1 }); } for (const s of [-1, 1]) for (let i = 1; i < 20; i++) { const z = A - ((A + a) * i) / 20, q = z > a ? (A - z) / (A - a) : 1; S.cizgi([[s * A, y0 + .03, z], [s * (A - (A - a) * q), y0 + (y2 - y0) * q + .03, z]], 4, { aile: c1 + s, ara: 1 }); }
  S.blok(0, y0 - .32, A - .12, 2 * A, .32, .26); for (const s of [-1, 1]) S.blok(s * (A - .12), y0 - .32, (A + arka) / 2, .26, .32, A - arka); for (let i = 0; i < 8; i++) sut(-X + (2 * X * i) / 7, X); for (const s of [-1, 1]) for (let i = 1; i <= 6; i++) sut(s * X, X - ((X + a - .5) * i) / 6);
  /* önde iki, sağ yanda üç sütunlu saçaklar */
  const sacak = (w, n) => { const e = 3.4, u = w / 2 + .5; S.yuz([[-u, y0 - .55, A + e], [u, y0 - .55, A + e], [u, y0 + .05, A - .3], [-u, y0 + .05, A - .3]], "kiremit"); S.blok(0, y0 - .85, A + e - .12, 2 * u, .3, .24); const f = yeniAile(); for (let i = 1; i < 2 * u; i++) S.cizgi([[-u + i, y0 - .52, A + e], [-u + i, y0 + .08, A - .3]], 4, { aile: f, ara: 1 }); for (let i = 0; i < n; i++) S.torna(-w / 2 + (w * i) / (n - 1), y, A + e - .7, [[.3, 0], [.3, .22], [.19, .32], [.18, h0 - 1.6], [.33, h0 - 1.05], [.33, h0 - .85]], 10, { kir: .9 }); }; sacak(4.4, 2); S.yer(0, 0, 0, PI / 2, () => sacak(7, 3));
  /* set ve merdivenler */
  S.blok(2, -1, 2, 2 * R0 + 8.4, tb + 1, 2 * R0 + 8.4); basamak(S, 0, 0, R0 + 6.2, 4.6, 6, tb / 6, .38); S.yer(R0 + 6.2, 0, 0, PI / 2, () => basamak(S, 0, 0, 0, 6, 6, tb / 6, .38));
  minare(S, a + .2, a + .2, { y: tb, h: 25, r: .78, ser: [16.6], kaide: 1.15, kursu: h + 1.2, kul: 5, yuz: 12, alemh: 2.2, tas: 1 });
  /* şadırvan */
  { const x = -21, z = 10; S.torna(x, 0, z, [[1.75, 0], [1.75, .25], [1.45, .3], [1.45, 1.3], [1.65, 1.45], [1.65, 1.65], [0, 1.9]], 14, { duz: 1 }); kosk(S, x, 0, z, 2.5, 3, 8, .8, 1, 1.55); kafes(S, x, 4.75, z, 1.02, 1.12); }
  zemin(S, [[-46, -36], [50, -36], [50, 50], [-46, 50]]); cinar(S, 24, 0, 8, 9, 4); servi(S, 20, 0, -8, 11, 6); servi(S, 23, 0, -12, 13, 3); cinar(S, -24, 0, -12, 9.4, 8); servi(S, -32, 0, -6, 11, 9);
} };

/* Cihangir. Kare planlı, dört kemere oturan tek kubbeli; köşelerde iki katlı barok kuleler; üst kısımda yelpaze gibi yayılan pencereler; üç bölümlü son cemaat yerinin iki ucunda birer minare
   (TDV "Cihangir Camii"; DergiPark 692035). Pencere sayıları ve ölçüler temsilîdir. */
Y.cihangir = { goz: [-17, 25, 100], bak: [0, 0, 1], kur(S) {
  const tb = 1.8, a = 8.2, k = 3.4, ys = 10.6, R = 6.1, yt = 18.4; S.blok(0, -2, 3, 26, tb + 2, 28); basamak(S, 0, 0, 17, 9, 6, tb / 6, .45);
  S.yer(0, tb, 0, 0, () => {
    S.blok(0, -1, 0, 2 * a - .8, ys + 1, 2 * a - .8, { ust: "kursun" }); S.blok(0, ys, 0, 2 * a - 2, 3, 2 * a - 2, { ust: "kursun" }); S.blok(0, ys + 3, 0, 9.6, 3.8, 9.6, { ust: "kursun" });
    for (let i = 0; i < 4; i++) S.yer(0, 0, 0, (i * PI) / 2, () => { S.yer(0, 0, a - 1.5, 0, () => C.alinlik(S, ys, R, { t: 1, sira: [], kus: [.93] })); const c = S.cephe([-a, 0, a - .4], [a, 0, a - .4], 20); silme(S, 0, ys - .45, a - .8, 2 * (a - k) + .2, .9, .3, .5);
      for (const q of [-1, 0, 1]) { goz(S, c, a + q * 3, 1.3, 1.5, 3.2, "yuv", { kafes: [3, 3], soz: .24 }); goz(S, c, a + q * 3, 5.9, 1.4, 2.9, "yuv", { kafes: [3, 3], soz: .24 }); } S.cizgi([c.p(k, 5.2, .02), c.p(2 * a - k, 5.2, .02)], 3, { dunya: 1 });
      /* kemer aynası: yelpaze pencereler */
      const N = (t, r) => c.p(a + Math.cos(t) * r, ys + .4 + Math.sin(t) * r, .5), m = 7, r0 = 1.5, r1 = 5; for (let j = 0; j < m; j++) { const t0 = PI * (.04 + (.92 * j) / m) + .028, t1 = PI * (.04 + (.92 * (j + 1)) / m) - .028; for (const [p, q] of [[r0, 2.9], [3.1, r1]]) S.leke([N(t0, p), ...Array.from({ length: 4 }, (_, u) => N(t0 + ((t1 - t0) * u) / 3, q)), N(t1, p)], "koyu", { dunya: 1 }); } S.cizgi(Array.from({ length: 21 }, (_, u) => N((u / 20) * PI, r1 + .24)), 4, { dunya: 1 }); S.cizgi(Array.from({ length: 13 }, (_, u) => N((u / 12) * PI, 1.1)), 4, { dunya: 1 }); });
    /* köşe kuleleri: iki katlı */
    for (const x of [-1, 1]) for (const z of [-1, 1]) { const X = x * (a - k / 2 + .5), Z = z * (a - k / 2 + .5), b = S.blok(X, -1, Z, k, 14.6, k); S.blok(X, -1, Z, k + .5, 1.9, k + .5); for (const y of [5, ys - .4]) silme(S, X, y, Z, k, k, .22, .4); silme(S, X, 13, Z, k, k, .4, .7); for (const c of [b.on, b.arka, b.sag, b.sol]) { for (const [v0, v1] of [[2.2, 5.6], [6.9, 10.8]]) S.cizgi([[.55, v0], [.55, v1], [k - .55, v1], [k - .55, v0], [.55, v0]].map(([u, v]) => c.p(u, v, .02)), 4, { dunya: 1 }); S.cizgi(Array.from({ length: 17 }, (_, i) => c.p(k / 2 + Math.cos((i / 16) * TAU) * .62, 12.8 + Math.sin((i / 16) * TAU) * .62, .02)), 4, { dunya: 1 }); }
      const q = 1.2, y = 13.7; S.blok(X, y, Z, 2.7, .5, 2.7); const g = S.blok(X, y + .4, Z, 2.2, 3.1, 2.2); for (const c of [g.on, g.arka, g.sag, g.sol]) goz(S, c, 1.1, .6, .8, 2, "yuv", { soz: .16 }); silme(S, X, y + 3.3, Z, 2.2, 2.2, .28, .45); kubbe(S, X, y + 3.8, Z, q, { yk: 1.1, dil: 10, etek: 0, al: 1.3 }); }
    S.torna(0, yt - 1.2, 0, [[R + .3, 0], [R + .3, .4], [R + .05, .5], [R + .05, 2.2], [R + .4, 2.4], [R + .4, 2.85], [R - .2, 3.05]], 72, { kir: .9 }); { const c = S.silindir(0, yt - .7, 0, R + .06, 0, 2), L = TAU * R; ara(0, L, 24, (u, i) => { if (i % 2) goz(S, c, u, .25, .85, 1.25, "yuv", { soz: .12, k: 3 }); else S.cizgi([c.p(u, .1, .02), c.p(u, 1.6, .02)], 4, { dunya: 1 }); }); } kubbe(S, 0, yt + 1.6, 0, R - .1, { yk: .84, dil: 32, al: 3 });
    /* son cemaat yeri: üç bölüm, iki ucunda minareler */
    const z = a + 2.6, b = S.blok(0, -1, z, 15.4, 8.4, 5.4, { ust: "kursun" }); silme(S, 0, 7, z, 15.4, 5.4, .35, .55); for (const [u, w] of [[2.7, 1.9], [7.7, 2.3], [12.7, 1.9]]) { goz(S, b.on, u, u === 7.7 ? 1 : 2, w, u === 7.7 ? 5 : 3.8, "yuv", { kafes: [3, 4], soz: .3 }); } for (const u of [.6, 4.8, 10.6, 14.8]) S.torna(-7.7 + u, 0, z + 2.8, [[.42, 0], [.42, .4], [.27, .5], [.25, 5.9], [.42, 6.5]], 10, { kir: .9 }); for (const c of [b.sag, b.sol]) gozler(S, c, 1, 2, 1.7, 3.6, "yuv", { kafes: [3, 3] }); for (const x of [-5, 0, 5]) { S.torna(x, 7.5, z, [[2, 0], [2, x ? .4 : .8]], 32); kubbe(S, x, x ? 7.8 : 8.2, z, 1.9, { yk: .7, dil: 14, etek: 0, al: 1.2 }); }
    for (const x of [-1, 1]) minare(S, x * 9.4, z, { h: 33, r: .82, ser: [21.4], kaide: 1.45, kursu: 8.6, yuz: 12, kul: 6, alemh: 2.4 });
  });
  zemin(S, [[-46, -36], [46, -36], [46, 46], [-46, 46]]); cinar(S, 25, 0, 13, 8.6, 4); cinar(S, -26, 0, 6, 9.4, 8); servi(S, -20, 0, -10, 13, 6); servi(S, 19, 0, -6, 12, 3); cinar(S, 28, 0, -12, 10, 5); servi(S, -25, 0, -14, 10, 9);
} };

/* Arap Camii, avludan. Uzun dikdörtgen yapı; kıble ucuna bitişik kare çan kulesi minare olmuş: üçüz pencereleri kısmen örülüp mazgala dönmüş, altından gotik kemerli bir geçit geçer; yan kapıların çerçevesi barok;
   son cemaat yeri 1913'te Arap üslubunda; avluda 1868-69 şadırvanı (TDV "Arap Camii"). Külahı konik, duvarlar tuğla ile küçük kesme taş sıralı, avlu kuzey yanda (en.wikipedia "Arap Mosque").
   Ölçüler ve pencere sayısı temsilîdir. */
Y.arapcamii = { goz: [-60, 24, 80], bak: [2, 0, 2], kur(S) {
  const x0 = -21, x1 = 24, D = 17, h = 11.4, xm = (x0 + x1) / 2, w = x1 - x0, b = S.blok(xm, -1, 0, w, h + 1, D), B = [], K = dizi(1.5, h + .6, 1.06, .34); silme(S, xm, h - .4, 0, w, D, .35, .5); kirma(S, xm, h + .1, 0, w, D, 3.6, .8, "kiremit", 1.35);
  const c = b.on, kapi = [12.4, 31.6]; for (const u of [4, 8.2, 16.6, 20.8, 25, 36, 40.4]) { goz(S, c, u, 2.4, 1.4, 2.7, "dik", { kafes: [3, 4], soz: .26 }); B.push([u - 1.1, 2, u + 1.1, 5.5]); } for (let i = 0; i < 10; i++) { const u = (w * (i + .5)) / 10; goz(S, c, u, 7.7, 1.35, 2.5, "yuv", { kafes: [3, 3], soz: .24 }); B.push([u - 1.05, 7.4, u + 1.05, 10.6]); }
  /* yan kapılar: dalgalı alınlıklı çerçeve */
  for (const u of kapi) { goz(S, c, u, 1.2, 1.9, 3.6, "yuv", { soz: .3 }); S.cizgi([[-1.55, 1.2], [-1.55, 4.9], [-1.9, 5.1], [-1.2, 5.5], [-.9, 6.1], [0, 6.45], [.9, 6.1], [1.2, 5.5], [1.9, 5.1], [1.55, 4.9], [1.55, 1.2]].map(([p, q]) => c.p(u + p, q, .03)), 3, { dunya: 1 }); B.push([u - 2, 1, u + 2, 6.6]); S.yer(x0 + u, 0, D / 2, 0, () => basamak(S, 0, -1, 0, 3.4, 3, .4, .4)); }
  kusak(S, c, K, B); sirali(S, b.sol, [[7.7, 1.35, 2.5, "yuv", 3]], K);
  /* son cemaat yeri: sivri kemerli, dendan tepelikli alçak kanat */
  { const X = x1 + 2.8, k = S.blok(X, -1, 0, 5.6, 7.8, D - 1.5); silme(S, X, 6.2, 0, 5.6, D - 1.5, .25, .4); for (const q of [k.on, k.sag]) { const n = q === k.on ? 1 : 3; for (let i = 0; i < n; i++) goz(S, q, (q.en * (i + .5)) / n, 1.4, 2.4, 4.4, "siv", { ton: "golgelik", soz: .34 }); } S.ince(() => { for (let i = 0; i < 6; i++) S.blok(X - 2.3 + i * .92, 6.6, (D - 1.5) / 2 + .05, .5, .7, .4); for (let i = 0; i < 15; i++) S.blok(X + 2.6, 6.6, (D - 1.5) / 2 - .4 - i * 1.02, .4, .7, .56); }); }
  /* çan kulesi minare */
  { const q = 5.6, X = x0 + .4, Z = D / 2 + q / 2 + .1, H = 25; for (const s of [-1, 1]) S.blok(X, -1, Z + s * (q / 2 - .75), q, 6.4, 1.5); S.yer(X, 0, Z, -PI / 2, () => kemerler(S, [-q / 2, q / 2], [q / 2, q / 2], { y: 0, n: 1, hs: 2.6, h: 6, kal: q, kol: 2.6, tip: "siv", ayak: "paye", K: 14, orgu: .5 }));
    const g = S.blok(X, 5.4, Z, q, H - 5.4, q); for (const v of [5.6, 17.4]) silme(S, X, v, Z, q, q, .16, .34); for (const f of [g.on, g.sol, g.sag, g.arka]) { const Bq = [[q / 2 - 1.9, 13.4, q / 2 + 1.9, 18.2]]; S.cizgi([c0(f, q / 2 - 1.75, 13.6), ...Array.from({ length: 13 }, (_, i) => { const t = PI - (i / 12) * PI; return c0(f, q / 2 + Math.cos(t) * 1.75, 16.2 + Math.sin(t) * 1.75); }), c0(f, q / 2 + 1.75, 13.6), c0(f, q / 2 - 1.75, 13.6)], 3, { dunya: 1 }); for (const t of [-1, 0, 1]) { goz(S, f, q / 2 + t * 1.08, 13.9, .8, t ? 2.7 : 3.2, "yuv", { ton: "kursun", soz: .1 }); goz(S, f, q / 2 + t * 1.08, 14.3, .24, 1.8, "dik", { soz: 0, d: .04 }); } for (const v of [3.4, 8.4]) { goz(S, f, q / 2, v, .3, 1.5, "dik", { soz: .12 }); Bq.push([q / 2 - .6, v - .3, q / 2 + .6, v + 1.9]); } kusak(S, f, dizi(1, H - 6, 1.06, .34), Bq); }
    silme(S, X, H - .5, Z, q, q, .4, .7); S.torna(X, H + .15, Z, [[q * .62, 0], [q * .4, 3.2], [.05, 9.6]], 32, { ton: "kursun", kir: .5 }); const f = yeniAile(); for (let i = 0; i < 18; i++) { const t = (i / 18) * TAU; S.cizgi([[X + Math.cos(t) * q * .62, H + .2, Z + Math.sin(t) * q * .62], [X + Math.cos(t) * q * .4, H + 3.35, Z + Math.sin(t) * q * .4], [X + Math.cos(t) * .2, H + 9, Z + Math.sin(t) * .2]], 4, { aile: f, ara: .9, pay: .1 }); } P.alem(S, X, H + 9.6, Z, 3); }
  /* avlu: şadırvan, duvar, ağaçlar */
  S.torna(9, 0, 22, [[2.1, 0], [2.1, .3], [1.75, .35], [1.75, 1.5], [1.95, 1.65], [1.95, 1.9], [0, 2.2]], 8, { duz: 1 }); kosk(S, 9, 0, 22, 3.1, 3.5, 8, 1.1, .12, 2, "kursun"); P.alem(S, 9, 5.7, 22, 1.2);
  zemin(S, [[-60, -36], [60, -36], [60, 60], [-60, 60]]); cinar(S, 22, 0, 16, 8.6, 4); cinar(S, -34, 0, 20, 9, 8); servi(S, 37, 0, 6, 12, 6); servi(S, -30, 0, -6, 13, 3); servi(S, -33, 0, -1, 10, 9); cinar(S, 40, 0, -6, 11, 5);
} };

/* Yeni Valide (Gülnûş Emetullah), Üsküdar. Sekizgen taşıyıcıya oturan merkezî kubbe, yan sahınlar kubbeli; son cemaat yerinin iki ucunda ikişer şerefeli birer minare; küçük kubbeli revaklarla çevrili kare avlu,
   ortasında sekizgen sütunlu şadırvan; mihrap duvarının solunda ahşap hünkâr kasrı, onun önünde sivri kemerlerle bağlanan sütunlardan oluşan, üstü kafes kubbeli açık türbe ile beş yüzlü, geniş saçaklı sebil
   (TDV "Yeni Vâlide Külliyesi"); türbe sekizgen (Daily Sabah). Ölçüler, avludaki kubbe sayısı ve pencereler temsilîdir. */
Y.yenivalide = { goz: [-66, 62, 133], bak: [0, 0, 10], kur(S) {
  C.cokgen(S, { W: 31, L: 23, D: 15, H: 31, n: 8, y1: 13.4, a0: PI / 8, eks: [PI / 4, -PI / 4, (3 * PI) / 4, (-3 * PI) / 4], er: .5, eo: .86, en: 5, kule: .85, nk: 24, dil: 32, yuzpen: 3, kub: [[-12.6, -7, 2.5], [-12.6, 0, 2.5], [-12.6, 7, 2.5], [12.6, -7, 2.5], [12.6, 0, 2.5], [12.6, 7, 2.5]], satir: [[1.4, 1.4, 2.7, "dik", 4.4, { alin: 1 }], [5.9, 1.2, 2.3, "yuv", 4.4], ["silme", 5.1], [9.6, 1.2, 2.2, "yuv", 4.4]] });
  C.avlu(S, { w: 37, d: 36, z0: 11.7, n: 7, m: 6, h: 7.6, on: 1.6, kh: 12, kw: 7.6, e: 5.4, sad: 0 }); for (const s of [-1, 1]) minare(S, s * 20.6, 14.6, { h: 46, r: 1.25, ser: [27.4, 34.4], kaide: 1.95, kursu: 11.6 });
  S.torna(0, .4, 31, [[2.4, 0], [2.4, .35], [2, .4], [2, 2.5]], 8, { duz: 1, a0: PI / 8, a1: PI / 8 + TAU }); kosk(S, 0, .4, 31, 2.7, 3.4, 8, 1.2, 1.7, .9, "kursun"); kubbe(S, 0, 4.7, 31, 1.75, { yk: .8, dil: 12, etek: 0, al: 1.2 });
  /* hünkâr kasrı: sütunlar üstünde ahşap kat */
  C.kasir(S, { x: -20.4, z: -7.4, w: 9.6, d: 11, h: 10.4, kat: 2, direk: 3, cati: 2, ara: 1.9, pw: 1.05, tip: "dik", sac: 1.1, ton: "kiremit" });
  /* açık türbe */
  { const X = -35, Z = -3, r = 4.5; sekiz(S, X, -1, Z, [[r + .6, 0], [r + .6, 1.7]]); const q = (i) => [X + Math.cos(PI / 8 + (i * TAU) / 8) * r, Z + Math.sin(PI / 8 + (i * TAU) / 8) * r]; for (let i = 0; i < 8; i++) { kemerler(S, q(i + 1), q(i), { y: .7, n: 1, hs: 3.5, h: 6, kal: .5, kol: .5, tip: "siv", ayak: "sutun", ucsuz: 1, K: 12, orgu: .3 }); const [a, b] = q(i); S.torna(a, .7, b, [[.44, 0], [.44, .3], [.3, .42], [.28, 2.9], [.46, 3.5]], 12, { kir: .9 }); const [e, f] = q(i + 1); S.yuz([[a, .7, b], [e, .7, f], [e, 1.9, f], [a, 1.9, b]]); }
    sekiz(S, X, 6.6, Z, [[r + .1, 0], [r + .5, .25], [r + .5, .7], [r - .2, .8]]); for (let i = 0; i < 8; i++) { const [a, b] = q(i); S.torna(a, 7.3, b, [[.22, 0], [.1, .5], [.2, .8], [0, 1.2]], 8); } kafes(S, X, 7.4, Z, r * .92, 3.6, 10, [.3, .58, .82], 3); P.alem(S, X, 11, Z, 1.8); }
  /* sebil: beş yüzlü, geniş saçaklı; çeşme duvarıyla */
  { const X = -33, Z = 9.6, r = 3; S.blok(X + 3.6, -1, Z, 6, 6.6, 5.4, { ust: "kursun" }); const y5 = (y, L, ton) => S.torna(X, y, Z, L, 8, { duz: 1, a0: PI / 8, a1: PI / 8 + TAU, ton }); y5(-1, [[r + .35, 0], [r + .35, 1.5], [r + .1, 1.7], [r, 1.8]]); y5(.6, [[r, 0], [r, 4.6]]); P.yuzler(S, X, .6, Z, r, 4.6, 8, PI / 8, (c, i, m, en) => { if (Math.cos(m) > .5) return; goz(S, c, en / 2, .7, en * .66, 3.1, "siv", { kafes: [4, 5], soz: .2 }); }); y5(5.1, [[r, 0], [r + .2, .1], [r + 2, .3], [r + 2, .55], [r + .4, 1.5]], "kursun"); kubbe(S, X, 6.4, Z, r + .2, { yk: .7, dil: 14, etek: 0, al: 1.5 }); }
  zemin(S, [[-70, -44], [70, -44], [70, 74], [-70, 74]]); cinar(S, -33, 0, 30, 9, 4); servi(S, -30, 0, -20, 14, 6); servi(S, -25, 0, -24, 11, 3); cinar(S, 32, 0, 34, 10, 8); servi(S, 28, 0, -6, 14, 9); cinar(S, -47, 0, 11, 9, 5);
} };

/* Büyük Çamlıca Camii. Ana kubbe 34 m çapında, 72 m yüksekte, çevresinde kubbe ve yarım kubbeler; altı minare: dördü ana kubbenin çevresinde, 107,1 m ve üç şerefeli, ikisi dış uçlarda, 90 m ve iki şerefeli; iç avlu
   üç yandan revaklı (en.wikipedia "Çamlıca Mosque"; uskudar.bel.tr "Çamlıca Camii"); tasarımı Sultan Ahmed Camii'ne yakın (DergiPark 4634642). Gövdenin ölçüleri ve revak kubbelerinin sayısı temsilîdir. */
Y.camlica = { goz: [-114, 190, 494], bak: [0, 0, 44], kur(S) {
  C.govde(S, { W: 92, L: 88, D: 34, H: 72, yr: 4, galeri: 1, y1: 27, y2: 37, kule: .16, nk: 32, gd: 6 }); C.avlu(S, { w: 96, d: 76, z0: 44, n: 11, m: 8, h: 15, on: 3, kh: 25, kw: 17, e: 10, sad: 5 });
  for (const s of [-1, 1]) { for (const z of [-46, 47]) minare(S, s * 50.6, z, { h: 107.1, r: 2.7, ser: [55, 67.5, 80], kaide: 4.2, kursu: 20, alemh: 5 }); minare(S, s * 50, 120, { h: 90, r: 2.5, ser: [52, 66], kaide: 3.9, kursu: 17, alemh: 4.6 }); }
  zemin(S, [[-210, -150], [210, -150], [210, 240], [-210, 240]]);
  for (const [x, z, h, t] of [[-100, 40, 17, 4], [-92, 112, 16, 8], [92, 78, 16, 5], [100, 16, 18, 9], [84, 140, 15, 3], [-122, -10, 18, 6], [-118, 84, 15, 7]]) cinar(S, x, 0, z, h, t); for (const [x, z, h, t] of [[-88, -50, 25, 6], [-97, -64, 20, 3], [92, -60, 26, 9], [-90, 72, 21, 5]]) servi(S, x, 0, z, h, t);
} };
return { kusak, dizi, sirali };
};
