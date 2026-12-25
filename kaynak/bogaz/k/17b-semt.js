// ─────────────────────────────────────────────────────────────
//  SSES SESLERİ: yaklaşınca duyulan çarşı uğultusu, güvercin, kuş, cırcır böceği, çekiç ve tramvay çanı
//  Hepsi WebAudio ile üretilir, kayıt yoktur. Ezan ve çan gibi ibadet sesleri bilerek taklit edilmez
// ─────────────────────────────────────────────────────────────
// yer, menzil (birim), payları: k kalabalık, g güvercin, o ötücü kuş, c çekiç, t tramvay çanı
const SEMT_YER = [
  [41.0172, 28.9722, 420, { k: 1, g: .6 }], // Eminönü
  [41.0107, 28.9681, 300, { k: .9, c: 1 }], // Kapalıçarşı ve Bakırcılar
  [41.0104, 28.9640, 240, { k: .45, g: 1 }], // Beyazıt Meydanı
  [41.0479, 28.9339, 300, { k: .45, g: 1 }], // Eyüp Sultan
  [41.0062, 28.9768, 320, { k: .6, o: .5, g: .4 }], // Sultanahmet
  [41.0365, 28.9850, 300, { k: 1, t: .7, g: .5 }], // Taksim
  [41.0322, 28.9764, 330, { k: .9, t: 1 }], // İstiklal
  [41.0228, 28.9752, 260, { k: .7 }], // Karaköy
  [41.0421, 29.0062, 300, { k: .8 }], // Beşiktaş
  [40.9915, 29.0245, 340, { k: .9 }], // Kadıköy
  [41.0264, 29.0155, 280, { k: .7, g: .4 }], // Üsküdar
  [41.0476, 29.0268, 220, { k: .7, g: .5 }], // Ortaköy
  [41.0128, 28.9812, 300, { o: 1 }], // Gülhane
  [41.0492, 29.0148, 380, { o: 1 }], // Yıldız Parkı
  [41.1085, 29.0545, 380, { o: 1 }], // Emirgan
  [41.0276, 29.0690, 380, { o: 1 }], // Çamlıca
  [41.0537, 28.9335, 260, { o: .8 }], // Pierre Loti sırtı
];
const SSES = { L: null, w: { k: 0, g: 0, o: 0, c: 0, t: 0 }, b: {}, s: 0, z: { g: 2, o: 1, c: 3, t: 4, b: 1 }, n: null };
// Uğultu: yirmi altı ayrı "ses" hece hece konuşur, sözleri seçilmez. Bir kez üretilir, döngüde çalar
async function semtUgultu(C) {
  const sr = 24000, S = 11, X = 1.4, A = new OfflineAudioContext(2, Math.round((S + X) * sr), sr), r = mulberry(517), son = A.createGain(); son.gain.value = 3.2; son.connect(A.destination);
  for (let i = 0; i < 26; i++) {
    const kd = i % 2, f0 = (kd ? 185 : 105) * (.85 + r() * .35), o = A.createOscillator(), e = A.createGain(), p = A.createStereoPanner(), uz = .35 + r() * .65, lp = A.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = f0; e.gain.value = 0; p.pan.value = r() * 1.7 - .85; lp.type = 'lowpass'; lp.frequency.value = 900 + 1700 * uz; const F = [[520, 5, 1], [1250, 6, .5], [2500, 6, .16]].map(([f, q, a]) => { const b = A.createBiquadFilter(), g = A.createGain(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; g.gain.value = a; o.connect(b).connect(g).connect(e); return b; }); e.connect(lp).connect(p).connect(son);
    let t = r() * 1.5; while (t < S + X - .3) { const hece = 3 + Math.floor(r() * 9); for (let h = 0; h < hece && t < S + X - .3; h++) { const s = .11 + r() * .13, v = .16 * uz * (.6 + r() * .4); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v, t + .03); e.gain.linearRampToValueAtTime(v * .7, t + s * .6); e.gain.linearRampToValueAtTime(0, t + s); F[0].frequency.setTargetAtTime(330 + r() * 480, t, .02); F[1].frequency.setTargetAtTime(900 + r() * 1100, t, .02); o.frequency.setTargetAtTime(f0 * (1.12 - .22 * h / hece + r() * .1), t, .04); t += s + .015 + r() * .04; } t += .5 + r() * 2.6; } o.start();
  }
  const b = await A.startRendering(), n = Math.round(S * sr), x = Math.round(X * sr), y = C.createBuffer(2, n, sr); for (let c = 0; c < 2; c++) { const a = b.getChannelData(c), q = y.getChannelData(c); for (let i = 0; i < n; i++) q[i] = i < x ? a[i] * Math.sqrt(i / x) + a[n + i] * Math.sqrt(1 - i / x) : a[i]; } return y;
}
function semtKalabalik() {
  const C = SES.C, g = C.createGain(), f = C.createBiquadFilter(), r = C.createGain(); g.gain.value = 0; f.type = 'lowpass'; f.frequency.value = 2400; r.gain.value = .3; f.connect(g).connect(SES.g); g.connect(r).connect(SES.rv); SSES.n = { g, f };
  semtUgultu(C).then(b => { const s = C.createBufferSource(); s.buffer = b; s.loop = true; s.connect(f); s.start(); }).catch(() => {});
}
Object.assign(Ses.prototype, {
  zarf(o, t, a, s, v) { const e = this.C.createGain(); e.gain.setValueAtTime(.0001, t); e.gain.exponentialRampToValueAtTime(v, t + a); e.gain.exponentialRampToValueAtTime(.0001, t + s); e.connect(o); return e; },
  ton(e, t, s, F, tip = 'sine') { const q = this.C.createOscillator(); q.type = tip; q.frequency.setValueAtTime(F[0], t); for (let i = 1; i < F.length; i++) q.frequency.linearRampToValueAtTime(F[i], t + s * i / (F.length - 1)); q.connect(e); q.start(t); q.stop(t + s + .05); return q; },
  // güvercin: "gu, guruk, gu"; titreşimli tok ses
  guvercin(v, pan) { const C = this.C, o = this.cikis(v, pan, .35), f = .92 + Math.random() * .16; let t = C.currentTime + .02; for (const [s, a, b, tr] of [[.26, 300, 330, 0], [.62, 330, 420, 1], [.34, 390, 300, 0]]) { const e = this.zarf(o, t, .05, s, .9), m = C.createGain(); m.gain.value = tr ? .55 : .9; m.connect(e); if (tr) { const w = C.createOscillator(), wg = C.createGain(); w.frequency.value = 23; wg.gain.value = .45; w.connect(wg).connect(m.gain); w.start(t); w.stop(t + s); } this.ton(m, t, s, [a * f, b * f, a * f]); this.ton(this.zarf(o, t, .05, s, .12), t, s, [a * 2 * f, b * 2 * f, a * 2 * f]); t += s + .07; } },
  pat(v) { const o = this.cikis(v, 0, .1), t = this.C.currentTime + .01; this.gurultu(this.zarf(o, t, .004, .035, .8), t, .04, 2100, 700, 1.2, 'bandpass'); }, // perdeli ayağın yere değişi
  havalanis(v, pan) { const o = this.cikis(v, pan, .2); let t = this.C.currentTime + .02; for (let i = 0; i < 11; i++) { this.gurultu(this.zarf(o, t, .012, .07, .9 * (1 - i / 13)), t, .07, 1500, 600, 1, 'bandpass'); t += .078 + i * .004; } },
  otucu(v, pan) { const o = this.cikis(v, pan, .45); let t = this.C.currentTime + .02; const tip = Math.random(), n = 3 + Math.floor(Math.random() * 5), b = 2900 + Math.random() * 1500; for (let i = 0; i < n; i++) { const s = tip < .5 ? .09 : .16, u = b * (tip < .5 ? 1 + .12 * (i % 2) : 1 - .05 * i); this.ton(this.zarf(o, t, .012, s, .7), t, s, tip < .5 ? [u * .82, u * 1.16, u * .95] : [u, u * 1.3, u * .8, u * 1.1]); t += s + .05 + Math.random() * .05; } },
  circir(v, pan) { const o = this.cikis(v, pan, .1); let t = this.C.currentTime + .02; const f = 4100 + Math.random() * 500; for (let k = 0; k < 5; k++) { for (let i = 0; i < 3; i++) this.ton(this.zarf(o, t + i * .034, .006, .028, .5), t + i * .034, .028, [f, f]); t += .46; } },
  can(v, pan) { const o = this.cikis(v, pan, .6), t0 = this.C.currentTime + .02; for (const d of [0, .24]) for (const [h, a, s] of [[1, .6, 1.5], [2.01, .35, 1.0], [2.76, .28, .7], [5.4, .12, .3]]) this.ton(this.zarf(o, t0 + d, .003, s, a), t0 + d, s, [1180 * h, 1180 * h]); },
  cekic(v, pan) { const o = this.cikis(v, pan, .7); let t = this.C.currentTime + .02; const n = 4 + Math.floor(Math.random() * 5), f = 1500 + Math.random() * 500, d = .26 + Math.random() * .08; for (let i = 0; i < n; i++) { const w = i % 3 ? .55 : 1; for (const [h, a, s] of [[1, .5, .22], [1.52, .35, .16], [2.37, .25, .10], [3.9, .12, .05]]) this.ton(this.zarf(o, t, .002, s, a * w), t, s, [f * h * 1.01, f * h]); t += d; } },
});
// Yakındaki semtlerin payı: uzaklık, yükseklik, saat ve hava
function semtAdim(dt) {
  if (!SES?.C) return; const S = SSES, C = SES.C; if ((S.s -= dt) <= 0) {
    S.s = .25; S.L ||= SEMT_YER.map(([a, b, r, p]) => { const [x, z] = LL(a, b); return { x, z, y: Math.max(0, yuk(x, z)), r, p }; }); for (const k in S.w) S.w[k] = 0; S.b = {}; const p = KAM.position, ac = O.durum === 'uc' && !O.dur && !O.tarih && !O.foto && !O.olc && !(D.harita && !O.gezi) && SES.acik; if (ac) for (const q of S.L) { const d = Math.hypot(q.x - p.x, (p.y - q.y) * 1.35, q.z - p.z), w = Math.pow(sat(1 - d / q.r), 1.5); if (w > 0) for (const k in q.p) { const v = w * q.p[k]; if (v > S.w[k]) { S.w[k] = v; S.b[k] = q; } } }
    const h = O.saatH, gun = smooth(6.2, 8.5, h) * (1 - .82 * smooth(20.5, 23.5, h)), hava = 1 - .55 * Math.max(HAVA.yag, HAVA.kar); S.gun = gun; if (S.w.k > .01 && !S.n) semtKalabalik(); if (S.n) { S.n.g.gain.setTargetAtTime(S.w.k * Math.max(gun, .1) * hava * .62, C.currentTime, .5); S.n.f.frequency.setTargetAtTime(900 + 2600 * S.w.k, C.currentTime, .5); }
  }
  const w = S.w, gun = S.gun || 0, yag = Math.max(HAVA.yag, HAVA.kar), cal = (k, v, en, bo, f) => { if (v < .03) return; if ((S.z[k] -= dt) > 0) return; S.z[k] = en + Math.random() * bo; const q = S.b[k === 'b' ? 'o' : k], kn = q ? SES.konum(_kv3.set(q.x, q.y, q.z)).pan : 0; f(v, clamp(kn * .6 + Math.random() * .7 - .35, -.9, .9)); };
  cal('g', w.g * gun * (1 - yag), 1.6, 3.4, (v, p) => Math.random() < .16 ? SES.havalanis(.36 * v, p) : SES.guvercin(.20 * v, p)); const kis = mevsim() === 'kis';
  cal('o', w.o * gun * (1 - yag) * (kis ? .35 : 1), .7, 2.2, (v, p) => SES.otucu(.14 * v, p)); if (mevsim() === 'yaz') cal('b', w.o * U.uGece.value * (1 - yag), 1.9, .8, (v, p) => SES.circir(.13 * v, p));
  cal('c', w.c * gun, 4, 7, (v, p) => SES.cekic(.10 * v, p)); cal('t', w.t * Math.max(gun, .3), 9, 14, (v, p) => SES.can(.085 * v, p));
  statSes();
}
const _kv3 = new V3();
