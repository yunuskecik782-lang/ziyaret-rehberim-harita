// ─────────────────────────────────────────────────────────────
//  YELKENLİ: rüzgârla gider. Rüzgâr 22h-hava.js'ten gelir (RUZ); rüzgâra karşı dar açıda yelken dolmaz
// ─────────────────────────────────────────────────────────────
const YELKEN_AD = ['Geri', 'İnik', 'Az açık', 'Yarım', 'Çoğu', 'Tam'];
const YK = { dar: .60, direk: 14.6, bumba: 5.5, W: 1.72, L: 12.4 }; // dar: rüzgâra bu açıdan (radyan) yakın gidilmez
const ykEn = t => YK.W * Math.min(lerp(.66, 1, smooth(0, .42, t)), Math.pow(Math.max(0, 1 - Math.pow(sat((t - .42) / .58), 2.1)), .92)), ykSer = t => 1.02 + .52 * Math.pow(sat((t - .45) / .55), 1.8) + .16 * Math.pow(sat((.3 - t) / .3), 2), ykZ = t => lerp(YK.L / 2, -YK.L / 2, t);
// yelken yüzeyi: ön kenar A→B, arka alt köşe C. bom: karnının derinliği
function yelkenYuz(B, a, b, c, bom, renk, n = 14, m = 8) {
  const P = []; for (let i = 0; i <= n; i++) { const v = i / n, on = [0, 1, 2].map(k => lerp(a[k], b[k], v)), ar = [0, 1, 2].map(k => lerp(c[k], b[k], v)), r = [], roc = .42 * Math.sin(PI * v) * (1 - v * .3); for (let j = 0; j <= m; j++) { const u = j / m, d = Math.hypot(ar[1] - on[1], ar[2] - on[2]); r.push([bom * d * Math.sin(PI * Math.pow(u, .72)) * (1 - .25 * v) + lerp(on[0], ar[0], u), lerp(on[1], ar[1], u), lerp(on[2], ar[2] + roc, u)]); } P.push(r); }
  yuzeyOr(B, P, renk, MZ.YELKEN, (i, j) => [P[i][j][2], P[i][j][1]]);
}
function yelkenliKur(ham, uR, kurek) {
  const K = new THREE.Group(), M = yapiMalzemesi(0), B = new Yapici(), KR = [.82, .80, .74], CV = [.26, .125, .052], TK = [.44, .28, .15], kes = 40, ag = (B2, ust = K, mz = M) => { const m = katman(new THREE.Mesh(B2.geo(), mz), 0, 1, 2); m.frustumCulled = false; ust.add(m); return m; }; B.f = .15; B.k = [0, 0, 0, 0];
  // gövde: krem borda, ceviz küpeşte, yeşil karina
  for (const s of [1, -1]) { const D = [], I = []; for (let i = 0; i <= kes; i++) { const t = i / kes, e = ykEn(t), y = ykSer(t), z = ykZ(t) - .7 * sat((t - .9) / .1), dip = lerp(-.62, y - .5, Math.pow(sat(Math.abs(t * 2 - .96) * 1.06 - .06), 3)), r = []; for (let j = 0; j <= 8; j++) { const q = j / 8 * PI / 2; r.push([s * e * Math.pow(Math.sin(q), .7), lerp(dip, y - .12, 1 - Math.cos(q)), z]); } D.push(r); I.push([[s * e, y - .13, z], [s * (e + .05), y - .02, z], [s * (e + .03), y + .07, z], [s * Math.max(0, e - .10), y + .07, z], [s * Math.max(0, e - .10), y - .10, z]]); } yuzeyOr(B, D, j => j < 2 ? [.055, .15, .10] : j < 3 ? [.42, .035, .03] : KR); yuzeyOr(B, I, CV); }
  { const e = ykEn(0), y = ykSer(0), P = []; for (let j = 0; j <= 8; j++) { const q = j / 8 * PI / 2; P.push([[-e * Math.pow(Math.sin(q), .7), lerp(y - .5, y, 1 - Math.cos(q)), YK.L / 2], [e * Math.pow(Math.sin(q), .7), lerp(y - .5, y, 1 - Math.cos(q)), YK.L / 2]]); } yuzeyOr(B, P, CV); }
  { const P = []; for (let i = 0; i <= kes; i++) { const t = i / kes, e = Math.max(.02, ykEn(t) - .09), y = ykSer(t) - .06, z = ykZ(t) - .7 * sat((t - .9) / .1), hv = t < .30 && t > .06 ? .42 : 0; P.push([[-e, y, z], [-e * .74, y - hv, z], [0, y - hv + .03, z], [e * .74, y - hv, z], [e, y, z]]); } yuzeyOr(B, P, TK, MZ.TAHTA, (i, j) => [P[i][j][0], P[i][j][2]]); }
  // kamara, kaporta, havuzluk sıraları
  { const p = katPlani(-3.4, 1.7, .92, 1.5, .25), y = 1.02; duvarOr(B, p, y - .1, y + .62, KR, MZ.BOYA); dosemeOr(B, p.map(q => [q[0] * 1.06, q[1]]), y + .66, TK, MZ.TAHTA); duvarOr(B, p.map(q => [q[0] * 1.06, q[1]]), y + .58, y + .66, CV, MZ.BOYA); pencereOr(B, p, y + .18, y + .44, .52, 1.15, CV, q => q[1] > 1.3 || q[1] < -3); B.kutu(0, y + .66, 1.0, .8, .10, 1.1, CV, MZ.BOYA); }
  for (const s of [-1, 1]) B.kutu(s * .96, .92, 3.9, .44, .30, 3.0, TK, MZ.BOYA); B.kutu(0, .55, 5.3, .06, 1.05, .06, CV, MZ.BOYA); B.dort([-.03, 1.55, 5.3], [.03, 1.55, 5.3], [.03, 1.75, 4.1], [-.03, 1.75, 4.1], CV, MZ.BOYA); B.dort([-.03, 1.55, 6.2], [.03, 1.55, 6.2], [.03, -.7, 6.45], [-.03, -.7, 6.45], CV, MZ.BOYA);
  yolcu(B, .82, .82, 4.5, PI / 2 + .9, [.10, .16, .34], [.72, .68, .58], 1, [.86, .84, .78]); yolcu(B, -.86, .82, 3.2, -PI / 2, [.62, .10, .08], [.12, .14, .20], 1); yolcu(B, -.86, .82, 2.5, -PI / 2, [.80, .78, .72], [.20, .26, .34], 1, [.30, .10, .06]);
  B.kutu(0, 1.0, -6.4, .10, .62, .10, CV, MZ.BOYA); B.torna(0, 1.0, -1.05, [[.115, 0], [.115, 3], [.075, YK.direk - 1.0]], 10, TK, MZ.BOYA); B.kutu(0, YK.direk - 5, -1.05, 1.9, .06, .07, TK, MZ.BOYA); ag(B, K, yapiMalzemesi(4, kurek));
  // arma: çelik teller
  { const T = new Teller(), tp = [0, YK.direk - .5, -1.05]; T.ekle([0, 1.62, -6.45], [0, YK.direk - 2.4, -1.12], .022, [.72, .72, .70]); T.ekle([0, 1.2, 6.1], tp, .018, [.72, .72, .70]); for (const s of [-1, 1]) { T.ekle([s * 1.62, 1.1, -.95], [s * .95, YK.direk - 5, -1.05], .02, [.72, .72, .70]); T.ekle([s * .95, YK.direk - 5, -1.05], tp, .018, [.72, .72, .70]); } K.add(T.mesh()); }
  // ana yelken: direğin çevresinde bumbayla birlikte döner; flok: baş ıstralyadan döner
  const ana = K.ana = new THREE.Group(), flok = K.flok = new THREE.Group(); ana.position.set(0, 2.35, -1.05); flok.position.set(0, 1.75, -6.3); K.add(ana, flok);
  { const b = new Yapici(); b.f = .1; b.kutu(0, -.08, YK.bumba / 2 + .1, .13, .16, YK.bumba, TK, MZ.BOYA); ag(b, ana); const y = new Yapici(); y.f = 0; yelkenYuz(y, [0, .08, .12], [0, YK.direk - 2.9, .06], [0, .12, YK.bumba], .085, [.84, .81, .73]); for (let i = 1; i < 5; i++) { const v = i / 5, h = lerp(.08, YK.direk - 2.9, v), u = lerp(YK.bumba, .1, v); y.kutu(.02, h, u * .80, .05, .05, u * .42, [.70, .66, .56], MZ.BOYA); } K.anaY = ag(y, ana); }
  { const y = new Yapici(); y.f = 0; yelkenYuz(y, [0, .1, .05], [0, YK.direk - 5.0, 5.05], [0, .35, 5.7], .10, [.86, .83, .76]); K.flokY = ag(y, flok); }
  { const f = K.fors = new THREE.Group(), b = new Yapici(); f.position.set(0, YK.direk + .15, -1.05); b.f = 0; b.dort([0, 0, 0], [0, 0, 1.1], [0, .12, 1.1], [0, .34, 0], [.62, .03, .03], MZ.BOYA); b.kutu(0, -.4, 0, .04, .9, .04, TK, MZ.BOYA); ag(b, f); K.add(f); }
  bayrakKur(K, uR, .8, 2.2, 6.1, 1.0); K.scale.setScalar(1.12); return K;
}
// Rüzgârın gemiye göre açısı (+ sancaktan) ve o açıda yelkenin verebildiği hız payı
const ruzAci = D => { const r = RUZ.v, x = -r.x, z = -r.z, il = D.il; return Math.atan2(x * -il.z + z * il.x, x * il.x + z * il.z); };
const yelkenPay = a => { a = Math.abs(a); return smooth(YK.dar - .06, YK.dar + .24, a) * lerp(.70, 1, smooth(.7, 1.55, a)) * (1 - .20 * smooth(2.2, PI, a)); };
function yelkenAdim(D, dt, g, gaz) {
  const a = D.ruzA = ruzAci(D), ac = sat(gaz), u = Math.abs(a), pay = yelkenPay(a), guc = clamp(Math.sqrt(RUZ.guc / 8), .7, 1.3); D.acik = damp(D.acik ?? 0, ac, 1.4, dt);
  const hd = gaz < -.05 ? -D.T.geri : D.T.cap * pay * Math.pow(D.acik, .6) * guc * (1 + D.T.turbo * D.turbo); D.v = damp(D.v, g.fren ? 0 : hd, g.fren ? 1.2 : hd > D.v ? .42 : .26, dt); D.yelBos = D.acik > .1 ? 1 - smooth(YK.dar - .10, YK.dar + .16, u) : 0;
  // rüzgâra dik kalınca dümenci tekneyi kendiliğinden en yakın yana açar
  const kal = u < YK.dar + .12 && Math.abs(g.x) < .06 && ac > 0; D.ykT = kal ? (D.ykT || 0) + dt : 0; if (D.ykT > .9) { const y = Math.abs(D.dumen) > .2 ? -Math.sign(D.dumen) : Math.sign(a) || 1; D.yaw += y * dt * .34 * sat((D.ykT - .9) * 1.5); }
  D.yan = damp(D.yan || 0, Math.sign(a) * (.10 + .24 * Math.sin(Math.min(u, 2.2))) * D.acik * guc * (1 - D.yelBos * .85), 1.6, dt);
  // yelkenlerin açısı: hep rüzgârın öbür yanında
  const K = D.kabuk.yelkenli, t = O.t; D.ykS = damp(D.ykS ?? 1, u > 3.0 ? Math.sign(D.ykS || 1) : Math.sign(a) || 1, 3.4, dt); const s = D.ykS, cal = D.yelBos * Math.sin(t * 11) * .10 * (AZ < 1 ? .2 : 1), ang = clamp((u - .42) * .66, .06, 1.38), kr = (s < 0 ? 1 : -1) * Math.max(.18, Math.abs(s)) * (1 - .6 * D.yelBos);
  K.ana.rotation.y = -s * ang + cal; K.flok.rotation.y = -s * ang * .66 - cal * 1.6; K.anaY.scale.set(kr, .06 + .94 * D.acik, 1); K.anaY.visible = D.acik > .02; K.flokY.scale.set(kr * 1.1, .2 + .8 * smooth(.1, .75, D.acik), smooth(.05, .7, D.acik)); K.flokY.visible = D.acik > .06; const w = Math.atan2(RUZ.v.x, RUZ.v.z) - D.yaw; K.fors.rotation.y = w + .12 * Math.sin(t * 7);
}
Object.assign(GEMI_TUR, {
  yelkenli: { ad: 'Yelkenli', kur: yelkenliKur, boy: 14.6, iz: 9, cap: 13.6, turbo: .10, iv: .4, dur: .2, geri: 2.2, don: [.10, .40, 7], dumen: 2.6, yat: .10, kayma: 0, sonda: [6.8, 0, -6.4], pay: 5, en: 3, yan: 4, ust: 16.5, yelkenli: 1, iz2: yelkenIzi,
    otur: { b: 5.2, k: -5.0, y: 1.8, bk: .85, yk: .45, hiz: .7 }, kam: { uz: 30, yuz: 21, y: 4.6, bak: 6.2, il: 8, yil: 5, guv: [0, 3.3, 7.4], foto: 32 } },
});
function yelkenIzi(D, dt, av) {
  if (av < 1.5) return; const p = D.p, il = D.il, yx = -il.z, yz = il.x, k = sat(av / 13), yer = (a, b) => [p.x + il.x * a + yx * b, p.z + il.z * a + yz * b]; { const [x, z] = yer(-6.8, 0); DAL.ekle(x, z, 1.2, 7 * k); }
  for (const s of [-1, 1]) { const [x, z] = yer(5.2, .8 * s); DAL.ekle(x, z, .9, 7 * k); let n = 40 * k * k * dt; for (n = Math.floor(n) + (Math.random() < n % 1 ? 1 : 0); n--;) { const [X, Z] = yer(lerp(6.4, 4, Math.random()), 1.0 * s), d = 1.5 + 3 * k * Math.random(); PRC.ekle(PR.SERPINTI, X, .35, Z, D.hv.x * .5 + yx * s * d, .8 + 2 * k * Math.random(), D.hv.z * .5 + yz * s * d, .5 + Math.random() * .5, .24, 1.7, 1.1, 6, .5 * k); } }
}
// ── Rüzgâr saati ── radarın yerinde durur: tekne hep yukarı bakar, kırmızı dilim gidilemeyen yöndür
function ruzgarSaati() {
  const D = GEMI, a = D.ruzA || 0, u = Math.abs(a), der = (a / RAD).toFixed(0); $('yelO').setAttribute('transform', `rotate(${der})`); const s = D.ykS || 1; $('yelB').setAttribute('transform', `rotate(${(s * clamp((u - .42) * .66, .06, 1.38) / RAD).toFixed(0)} 0 -7)`);
  const y = a > 0 ? 'sağdan' : 'soldan', L = u < YK.dar ? ['Rüzgâr tam önde', 'Yelken dolmaz, sağa ya da sola açılın'] : u < 1.05 ? [`Rüzgâr önden, ${y}`, 'Orsa: rüzgâra en yakın gidiş'] : u < 1.95 ? [`Rüzgâr ${y}`, 'Apaz: en hızlı gidiş'] : u < 2.7 ? [`Rüzgâr arkadan, ${y}`, 'Geniş apaz: rahat ve hızlı gidiş'] : ['Rüzgâr arkada', 'Pupa: yelkenler sonuna kadar açık'];
  yazi('yelA', D.acik < .05 ? 'Yelken inik' : L[0]); yazi('yelN', D.acik < .05 ? 'Yelkeni açınca yola çıkarsınız' : L[1]); $('yelS').classList.toggle('dar', u < YK.dar && D.acik > .05); yazi('yelD', RUZGARLAR[RUZ.sec].ad);
}
function ruzgarDegis() { RUZ.sec = RUZ.sec === 'poyraz' ? 'lodos' : 'poyraz'; RUZ.guc *= .6; const R0 = RUZGARLAR[RUZ.sec]; yazi('yelD', R0.ad); altyazi(R0.ad, R0.soz, 4); }
