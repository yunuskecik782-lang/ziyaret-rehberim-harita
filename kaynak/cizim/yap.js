"use strict";
/* node kaynak/cizim/yap.js [ad…]  →  her yapının ince çizgi resmini kurar: kaynak/cizim/svg/<ad>.svg ve küçük boyu svg/k/<ad>.svg.
   Sonunda site/cizim.json yazılır (sürüm, adlar ve içeriden görünen yapılar); site/build.js çizimleri a/cizim/ klasörüne kopyalar, yeniden kurmaz. Seçenek: --dene <klasör> yalnızca oraya yazar. */
const fs = require("fs"), path = require("path"), crypto = require("crypto"), { Sahne, cek, bolgeler, yolYaz, sade, kapaliSade, R, KEN, UST, IZ } = require("./motor.js"), { rast } = require("./parca.js"), BOLUM = require("./bolum.js");
const M = "var(--murekkep,#1F3B64)", G = 112, U = 134, A = 16, W = 420, y1 = (v) => Math.round(v * 10) / 10;
const TON = { kursun: .085, golge: .12, derin: .10, koyu: .62, golgelik: .22, kiremit: .10, agac: .05, govde: .3, soluk: .26, yelken: .04, rihtim: .035, yamac: .03, los: .42, duman: .02, sulu: .13 };
const kal = (n) => `calc(${n}px*var(--k,1))`;
const STIL = `<style>.bgn-svg path{fill:none;stroke-linejoin:round;stroke-linecap:round}.bgn-svg .yp{stroke:${M}}.bgn-svg .yp .f{fill:#fff;stroke:none}.bgn-svg .yp .t{fill:${M};stroke:none}.bgn-svg .c1{stroke-width:${kal(15)}}.bgn-svg .c2{stroke-width:${kal(11)}}.bgn-svg .c3{stroke-width:${kal(8)}}.bgn-svg .c4{stroke-width:${kal(5.4)};stroke-opacity:.72}.bgn-svg .c6{stroke-width:${kal(6.4)};stroke-opacity:.5}.bgn-svg .c5{stroke:#fff;stroke-width:${kal(6)}}.bgn-svg .gn{fill:#FFF6DE;stroke:#EBCF8A;stroke-width:.45}.bgn-svg .hl{fill:#FFEFC4;fill-opacity:.7;stroke:none;mix-blend-mode:multiply}.bgn-svg .al{fill:#FCE7B0;stroke:#E2BE6A;stroke-width:.5}.bgn-svg .yl{stroke:#7F93B4;stroke-width:.7}.bgn-svg .ks{stroke:#7F93B4;stroke-width:.6}.bgn-svg .tp{fill:#F7F6F1;stroke:#B9BFCB;stroke-width:.5}.bgn-svg .su{fill:#EAF2FE;stroke:#9FB0CC;stroke-width:.5}.bgn-svg .dl{stroke:#7F97BE;stroke-width:.6}.bgn-svg .kt{fill:#F4F6F3;stroke:#B5C1D4;stroke-width:.5}</style>`;
const KSTIL = `<style>path{fill:none;stroke-linejoin:round;stroke-linecap:round}.yp{stroke:#1F3B64}.f{fill:#fff;stroke:none}.t{fill:#1F3B64;stroke:none}.c1{stroke-width:7}.c2{stroke-width:5.2}.c3{stroke-width:3.4;stroke-opacity:.8}.c6{stroke-width:3;stroke-opacity:.5}.gn{fill:#FFF6DE;stroke:#EBCF8A;stroke-width:.8}.hl{fill:#FFEFC4;stroke:none;mix-blend-mode:multiply}.al{fill:#FCE7B0;stroke:#E2BE6A;stroke-width:.8}.yl{stroke:#7F93B4;stroke-width:1.1}.tp{fill:#F7F6F1;stroke:#B9BFCB;stroke-width:.8}.su{fill:#EAF2FE;stroke:#9FB0CC;stroke-width:.8}.dl{stroke:#7F97BE;stroke-width:.9}.kt{fill:#F4F6F3;stroke:#B5C1D4;stroke-width:.8}</style>`;

const uzun = (P) => { let l = 0; for (let i = 1; i < P.length; i++) l += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return l; }, alan = (P) => { let a = 0; for (let i = 0; i < P.length; i++) { const [x, y] = P[i], [p, q] = P[(i + 1) % P.length]; a += x * q - p * y; } return Math.abs(a) / 2; };
/* Çizginin kendini çizmesi için: pathLength bütün uzunluğun en uzun parçaya oranıdır, böylece 1 birim kesik en uzun parçayı örter (site.css, bgn-ciz) */
const cizgi = (k, L) => { const P = L.filter((q) => q.length > 1); if (!P.length) return ""; const u = P.map(uzun), t = u.reduce((a, b) => a + b, 0); return `<path class="c${k}"${k < 3 ? ` pathLength="${(t / Math.max(...u)).toFixed(2)}"` : ""} d="${yolYaz(P)}"/>`; };
const dolgu = (d, op, c = "t") => (d ? `<path class="${c}"${op ? ` fill-opacity="${op}"` : ""} fill-rule="evenodd" d="${d}"/>` : "");

function svg(o, ad = "") {
  const S = new Sahne(); S.bakis = Math.atan2(o.goz[0] - o.bak[0], o.goz[2] - o.bak[2]); o.kur(S); const r = cek(S, o), sec = (k) => r.Z.filter((z) => z.k === k).map((z) => z.P);
  const tonlar = [...Object.keys(r.D).filter((k) => k.startsWith("t_")).map((k) => [r.D[k], TON[k.slice(2)] ?? .08]), [r.D.golge, TON.golge], [r.D.derin, TON.derin], ...Object.keys(r.LK).map((k) => [r.LK[k], TON[k] ?? .5, 1])];
  const yer = (S.zeminler || []).map(r.izdus).filter(Boolean), uf = o.ufuk ?? (yer.length ? Math.max(-46, Math.min(...yer.map((p) => p[1]))) : -6), say = {}; for (const k of [1, 2, 3, 4, 5, 6]) say[k] = sec(k).length;
  const cev = (yp, stil, k) => `<svg class="bgn-svg" xmlns="http://www.w3.org/2000/svg" viewBox="-${G} -${U} ${2 * G} ${U + A}" aria-hidden="true">${stil}${gok(o)}${k ? "" : kuslar(o, r, ad)}${o.deniz ? deniz(uf, o, k) : ""}${o.ic || o.deniz ? "" : `<path class="tp" d="M-${W} ${A + 4}V${y1(uf + 9)}C-300 ${y1(uf + 8)} -170 ${y1(uf + 1)} -70 ${y1(uf)}H70C170 ${y1(uf + 1)} 300 ${y1(uf + 8)} ${W} ${y1(uf + 9)}V${A + 4}z"/>`}<g class="yp" transform="scale(${k ? (1 / KIZ).toFixed(5) : 1 / IZ})">${yp}</g>${isiklar(o, r)}</svg>`;
  const metin = cev(dolgu(yolYaz(r.D.kagit, 1), 0, "f") + tonlar.map(([L, t]) => dolgu(yolYaz(L, 1), t)).join("") + [6, 5, 4, 3, 2, 1].map((k) => cizgi(k, sec(k))).join(""), STIL);
  /* küçük boy: yalnızca belirgin çizgiler ve büyük lekeler, noktaları seyrek (sik: çizgisi kısa olan yapıda daha kısalar da kalır) */
  const yuvar = (L, t, a) => L.map((P) => kapaliSade([...P, P[0]], t)).filter((P) => P.length > 3 && alan(P) > a * R * R), hat = (L, t, l) => L.filter((P) => uzun(P) > l * R).map((P) => sade(P, t)), kd = (L, a) => yolYaz(yuvar(L, 5, a), 1, KIZ), kc = (k, l) => { const d = yolYaz(hat(sec(k), 5, l * (o.sik ?? 1)), 0, KIZ); return d ? `<path class="c${k}" d="${d}"/>` : ""; };
  const kucuk = cev(dolgu(kd(r.D.kagit, 2), 0, "f") + tonlar.map(([L, t, ince]) => dolgu(kd(L, ince ? .7 : 5), t)).join("") + kc(6, 8) + kc(3, 6) + kc(2, 3.4) + kc(1, 1.6), KSTIL, 1);
  /* dokunulan bölümler: [ad, açıklama, yol (1/6 birim), işaretin yeri x, y] */
  const bolum = BOLUM[ad] && bolgeler(S, r.nokta, BOLUM[ad]).map((b, i) => { if (!b.yol.length || b.pay < (BOLUM[ad][i].includes("alem") ? 2 : 12)) { console.error(`bolum.js: ${ad} çiziminde "${b.ad}" bölümü boş ya da çok küçük (${b.pay.toFixed(1)})`); process.exitCode = 1; } return [b.ad, BOLUM[ad][i][1], yolYaz(b.yol, 1, KIZ), y1(b.yer[0]), y1(b.yer[1])]; });
  return { say, ucgen: r.ucgen, metin, kucuk, bolum };
}
const KIZ = 6;
/* gökte güneş (gunes: [x, y] başka yer, 0 yok); gece hilal ve yıldızlar */
const gunesYeri = (o) => (Array.isArray(o.gunes) ? o.gunes : [88, -112]);
function gok(o) {
  if (o.gunes === 0) return ""; if (!o.gece) { const [x, y] = gunesYeri(o); return `<path class="gn" d="M${x - 10} ${y}a10 10 0 1 1 20 0a10 10 0 1 1 -20 0"/>`; }
  const r = rast(12); let d = ""; for (let i = 0; i < 30; i++) { const x = -104 + r() * 208, y = -129 + r() * 62, b = .7 + r() * r() * 2.1; if (Math.hypot(x - 84, y + 110) < 17) continue; d += b > 1.5 ? `M${y1(x)} ${y1(y - b)}V${y1(y + b)}M${y1(x - b)} ${y1(y)}H${y1(x + b)}M${y1(x - b * .4)} ${y1(y - b * .4)}L${y1(x + b * .4)} ${y1(y + b * .4)}M${y1(x + b * .4)} ${y1(y - b * .4)}L${y1(x - b * .4)} ${y1(y + b * .4)}` : `M${y1(x)} ${y1(y)}h.1`; }
  return `<path class="gn" d="M87.3 -120.3A10.4 10.4 0 1 0 95.2 -105.1A8.6 8.6 0 1 1 87.3 -120.3z"/><path class="yl" d="${d}"/>`;
}
/* martılar: göğün boş yerinde, yapıya değmeden (kus: başka bir yer dizilişi seçtiren sayı) */
function kuslar(o, r, ad) {
  if (o.ic || o.gece) return ""; const [gx, gy] = gunesYeri(o), N = []; for (const z of r.Z) if (z.k < 3 || z.k === 6) for (const p of z.P) N.push([p[0] / R - KEN, p[1] / R - UST]); let t = 7 + (o.kus ?? 0); for (const c of ad) t = (t * 31 + c.charCodeAt(0)) | 0; const f = rast(t), K = [];
  for (let i = 0; i < 400 && K.length < 3; i++) { const x = K.length ? K[0][0] + (f() - .5) * 46 : -88 + f() * 130, y = K.length ? K[0][1] + (f() - .5) * 24 : -120 + f() * 42; if (Math.abs(x) > 100 || y < -126 || y > -58 || Math.hypot(x - gx, y - gy) < 26 || K.some((k) => Math.hypot(k[0] - x, k[1] - y) < 11) || N.some((p) => Math.hypot(p[0] - x, p[1] - y) < 13)) continue; K.push([x, y, K.length ? .55 + f() * .3 : 1, f()]); }
  const d = K.map(([x, y, s, e]) => { const q = (a) => y1(a * s), h = e < .5 ? 1 : -1; return `M${y1(x)} ${y1(y)}m${q(-5.4)} ${q(-1 - h * .5)}c${q(1.5)} ${q(-1.7)} ${q(3.7)} ${q(-1.3 + h * .3)} ${q(5.4)} ${q(1.3 + h * .4)}c${q(1.4)} ${q(-1.8)} ${q(3.6)} ${q(-2.4)} ${q(5.6)} ${q(-1.2 + h * .5)}`; }).join(""); return d ? `<path class="ks" d="${d}"/>` : "";
}
/* mum ya da fener ışığı (mum: [x, y, z, yarıçap, alev]), çizginin üstüne hafifçe düşer; alev 0 ise yalnızca ışığı */
function isiklar(o, r) {
  let s = ""; for (const [x, y, z, q, alev = 1] of o.mum || []) { const p = r.izdus([x, y, z]); if (p) s += `<path class="gn hl" d="M${y1(p[0] - q)} ${y1(p[1])}a${q} ${q} 0 1 1 ${2 * q} 0a${q} ${q} 0 1 1 ${-2 * q} 0"/>`; if (p && alev) s += `<path class="gn al" d="M${y1(p[0])} ${y1(p[1] - q * .52)}q${y1(q * .3)} ${y1(q * .42)} ${y1(q * .16)} ${y1(q * .72)}q${y1(-q * .16)} ${y1(q * .2)} ${y1(-q * .32)} 0q${y1(-q * .14)} ${y1(-q * .3)} ${y1(q * .16)} ${y1(-q * .72)}z"/>`; }
  return s;
}
/* deniz: ufukta karşı kıyının tepeleri (kiyi: yükseklik), arkada yamaç (tepe) ve öne geldikçe büyüyen dalgalar */
function deniz(uf, o, kucuk) {
  const r = rast(Math.round(uf * 100) + 7), sirt = (h, f, k) => { let d = `M-420 ${y1(uf + 1)}`; for (let x = -420; x <= 420; x += kucuk ? 28 : 14) d += `L${x} ${y1(uf - h * (.62 + .24 * Math.sin(x / 47 + f) + .14 * Math.sin(x / 19 + f * 2) * k))}`; return `<path class="kt" d="${d}L420 ${y1(uf + 1)}z"/>`; }; let d = "";
  for (let i = 0; i < 190; i++) { const q = Math.pow(r(), 1.2), y = uf + 1.2 + q * (19 - uf), l = 2.4 + q * 10 * (.5 + r()), x = -418 + r() * 836, h = .25 + q * .8; if (kucuk && (Math.abs(x) > 112 || l < 5)) continue; d += `M${y1(x)} ${y1(y)}q${y1(l * .25)} ${y1(-h)} ${y1(l * .5)} 0t${y1(l * .5)} 0`; }
  return `${o.kiyi ? sirt(o.kiyi * 1.7, 1, .6) + sirt(o.kiyi, 2.4, 1) : ""}${o.tepe ? sirt(o.tepe * 1.5, .4, .5) + sirt(o.tepe, 3.1, .9) : ""}<path class="su" d="M-420 ${y1(uf)}H420V20H-420z"/><path class="dl" d="${d}"/>`;
}
module.exports = { svg };

if (require.main === module) {
  const { fork } = require("child_process"), a = process.argv.slice(2), i = a.indexOf("--dene"), dene = i >= 0 ? a.splice(i, 2)[1] : null, hedef = dene || path.join(__dirname, "svg"), Y = require("./yapilar.js"), adlar = a.length ? a : Object.keys(Y), yok = adlar.filter((k) => !Y[k]); if (yok.length) { console.error("Böyle bir çizim yok: " + yok.join(", ")); process.exit(1); }
  for (const k of ["k", "b"]) fs.mkdirSync(path.join(hedef, k), { recursive: true }); const kb = (s) => (Buffer.byteLength(s) / 1024).toFixed(1);
  const yap = (k) => { const t = Date.now(), r = svg(Y[k], k); fs.writeFileSync(path.join(hedef, k + ".svg"), r.metin); fs.writeFileSync(path.join(hedef, "k", k + ".svg"), r.kucuk); if (r.bolum) fs.writeFileSync(path.join(hedef, "b", k + ".json"), JSON.stringify(r.bolum)); console.log(k, kb(r.metin) + " KB, küçük " + kb(r.kucuk) + " KB", r.ucgen + " üçgen", JSON.stringify(r.say), Date.now() - t + " ms"); };
  if (process.send || adlar.length < 3) adlar.forEach(yap); // çok çizim varsa iş dört sürece bölünür
  if (!process.send) {
    const son = () => { if (dene) return; const H = crypto.createHash("sha256"), ad = Object.keys(Y).filter((k) => fs.existsSync(path.join(hedef, k + ".svg"))).sort(); for (const k of ad) for (const f of [k + ".svg", "k/" + k + ".svg"]) H.update(fs.readFileSync(path.join(hedef, f))); fs.writeFileSync(path.join(__dirname, "../../site/cizim.json"), JSON.stringify({ surum: H.digest("hex").slice(0, 8), adlar: ad, ic: ad.filter((k) => Y[k].ic) }) + "\n"); const B = ad.filter((k) => BOLUM[k]).map((k) => `${JSON.stringify(k)}:${fs.readFileSync(path.join(hedef, "b", k + ".json"), "utf8")}`); fs.writeFileSync(path.join(__dirname, "../../site/cizim-bolum.json"), `{\n${B.join(",\n")}\n}\n`); console.log(ad.length + " çizim, site/cizim.json ve site/cizim-bolum.json yazıldı"); };
    if (adlar.length < 3) son(); else { let acik = 0; for (let n = 0; n < 4; n++) { const L = adlar.filter((_, j) => j % 4 === n); if (!L.length) continue; acik++; fork(__filename, [...L, ...(dene ? ["--dene", dene] : [])]).on("exit", (k) => { if (k) process.exitCode = 1; if (!--acik && !process.exitCode) son(); }); } }
  }
}
