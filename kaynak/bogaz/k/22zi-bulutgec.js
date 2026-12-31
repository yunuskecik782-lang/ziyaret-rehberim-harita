// ─────────────────────────────────────────────────────────────
//  BULUTLU GEÇİŞ: haritada seçilen yere uçmadan, iki saniyenin altında varılır
//  Harita o noktaya dalar, bulutlar kapanır; arkalarında kuş, gemi ya da kuş bakışı yerine konur ve sokaklar kurulur. Bulutlar açılırken kamera tepeden iner
//  Yalnızca transform ve opacity oynar: tarayıcı bunları kendi yürütür, şehir kurulurken de takılmaz. Hareketi azaltan ayarlarda eski kısa kararma kalır
// ─────────────────────────────────────────────────────────────
const BGC = { faz: 0, e: null, B: [], L: [], A: [], t: 1, y: 0, no: 0 }; // faz: 1 kapanıyor, 2 kapalı (arkada varılıyor), 3 açılıyor. t: kameranın inişi (0 tepede, 1 yerinde)
// Bulutların kapalıyken durduğu yer: [ekranın enine ve boyuna oranı, büyüklük]. Dıştakiler önce gelir, ortadakiler önce açılır
const BGC_YER = [[.02, .06, 66], [.98, .10, 68], [.50, -.04, 62], [.04, .94, 70], [.96, .92, 66], [.50, 1.04, 64], [-.03, .50, 58], [1.03, .52, 58], [.30, .30, 60], [.72, .32, 60], [.30, .72, 60], [.70, .70, 62], [.50, .50, 66]];
const BGC_SURE = { kapan: 480, ac: 1050, in: 1.6 };
// Bir kümülüs: üst üste binen yuvarlak tepeler, düze yakın gölgeli taban; ışık soldan ve üstten vurur
function bulutPamuk(tohum) {
  const w = 480, h = 320, tb = 266, c = tuvalYap(w, h), g = c.getContext('2d'), r = mulberry(tohum), P = [], tepe = 118 + r() * 40, kay = (r() - .5) * .5, ek = (a, u, R) => { const q = Math.max(0, 1 - Math.abs(a - kay * (1 - Math.abs(a))) ** 1.7), y = tb - R * .8 - u * q * (tepe + 34); P.push([240 + a * (222 - R * .8), Math.max(R + 12, y), R]); };
  for (let i = 0; i < 9; i++) { const a = (i + .5) / 9 * 2 - 1; ek(a, .06 + r() * .16, 58 - 26 * a * a + r() * 10); } for (let i = 0; i < 12; i++) ek((r() * 2 - 1) * .74, .42 + r() * .34, 32 + r() * 20); for (let i = 0; i < 26; i++) ek((r() * 2 - 1) * .8, .55 + r() * .45, 15 + r() * 19);
  const puf = (x, y, R, t, a, ic = .1) => { const f = g.createRadialGradient(x, y, R * ic, x, y, R); f.addColorStop(0, `rgba(${t},${a})`); f.addColorStop(.62, `rgba(${t},${a * .62})`); f.addColorStop(1, `rgba(${t},0)`); g.fillStyle = f; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill(); };
  for (const [x, y, R] of P) puf(x, y, R * 1.14, '250,252,255', .96, .5); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(226,235,248,.8)'; g.fillRect(0, 0, w, h);
  for (const [x, y, R] of P.sort((a, b) => a[1] - b[1])) { puf(x + R * .30, y + R * .50, R * 1.0, '136,163,204', .42); puf(x - R * .18, y - R * .27, R * .84, '255,255,255', .92); }
  const t = g.createLinearGradient(0, tb - 92, 0, tb + 8); t.addColorStop(0, 'rgba(134,161,202,0)'); t.addColorStop(1, 'rgba(134,161,202,.62)'); g.fillStyle = t; g.fillRect(0, 0, w, h); return c;
}
// Harita açıkken boş vakitte hazırlanır ki ilk seçimde beklenmesin
function bulutHazirla() { const sira = () => { if (BGC.B.length > 3) return bulutKat(); BGC.B.push(bulutPamuk(31 + BGC.B.length * 7)); window.requestIdleCallback ? requestIdleCallback(sira, { timeout: 250 }) : setTimeout(sira, 60); }; if (!BGC.e) sira(); }
function bulutKat() {
  if (BGC.e) return; while (BGC.B.length < 4) BGC.B.push(bulutPamuk(31 + BGC.B.length * 7)); const e = BGC.e = document.createElement('div'), yap = (t, c, u) => { const q = document.createElement(t); q.className = c; u.append(q); return q; }; e.id = 'bgc'; e.hidden = true; e.setAttribute('aria-hidden', 'true');
  BGC.zem = yap('i', 'zem', e); BGC.hal = yap('i', 'hal', e); BGC.kum = yap('div', 'kum', e); BGC.L = BGC_YER.filter((q, i) => !TEL || i !== 2).map(([x, y, s], i) => { const c = tuvalYap(480, 320); BGC.kum.append(c); c.style.cssText = `left:${x * 100}%;top:${y * 100}%;width:${s}vmax;margin:-${s / 3}vmax 0 0 -${s / 2}vmax`; return { c, x, y, i }; }); BGC.ad = yap('b', '', e); document.body.append(e);
}
// Bulutlar günün ışığını alır: gün batımında sıcak, gece koyu mavi. Işığın rengi bulutla çarpılır, kıvrımları kaybolmaz
function bulutBoya() {
  const n = sat(U.uGece.value), b = smooth(-9, -1, ISIK.el) * (1 - smooth(5, 13, ISIK.el)) * (1 - n * .7), im = `${n.toFixed(1)}|${b.toFixed(1)}`; BGC.e.classList.toggle('gece', n > .5); if (BGC.im === im) return; BGC.im = im;
  const R = [[255, 225, 203], [98, 112, 150]], K = [255, 255, 255].map((v, i) => lerp(lerp(v, R[0][i], b), R[1][i], n)), renk = a => `rgb(${a.map((v, i) => Math.round(v * K[i] / 255))})`; BGC.zem.style.background = `linear-gradient(${renk([244, 249, 255])},${renk([200, 216, 237])})`;
  for (const { c, i } of BGC.L) { const g = c.getContext('2d'), ciz = () => { g.save(); if (i & 2) g.setTransform(-1, 0, 0, 1, 480, 0); g.drawImage(BGC.B[i % 4], 0, 0); g.restore(); }; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, 480, 320); ciz(); if (n + b > .05) { g.globalCompositeOperation = 'multiply'; g.fillStyle = renk([255, 255, 255]); g.fillRect(0, 0, 480, 320); g.globalCompositeOperation = 'destination-in'; ciz(); } }
}
const bulutOyna = (e, K, o) => { const a = e.animate(K, { fill: 'both', ...o }); BGC.A.push(a); return a; };
function bulutSil() { BGC.no++; BGC.faz = 0; for (const a of BGC.A) a.cancel(); BGC.A = []; if (BGC.e) { BGC.e.hidden = true; BGC.e.className = ''; } }
// Bir bulutun ekrana girdiği ve çıktığı yön: ortadan dışarı, ortadakiler kendi yönünde
function bulutYon({ x, y, i }) { let dx = x - .5, dy = y - .5; if (Math.hypot(dx, dy) < .1) { dx = i & 1 ? .3 : -.3; dy = -.2; } const l = Math.hypot(dx, dy); return [dx / l, dy / l, l]; }
function bulutVar(m) { if (O.mod === 'gemi' && gemiGitmez(m)) { haritaKapat(); basla('marti', m); } else git(m); }
// Haritadan (ve güzergâh listesinden) seçilen yere gidiş
function bulutGit(m) {
  if (BGC.faz === 1 || BGC.faz === 2) return; if (O.durum !== 'uc' || AZ < 1 || SKN.ac || !Element.prototype.animate || !icG(m.x, m.z) && !IL.hazir) return bulutVar(m); // hareket istemeyene ve inmemiş bölgeye eski yol
  bulutSil(); bulutKat(); bulutBoya(); const no = BGC.no, S = BGC_SURE, v = HRT.v, C = $('hrtC').getBoundingClientRect(), px = v ? clamp((m.x - v.x) * v.k / HRT.W, .03, .97) : .5, py = v ? clamp((m.z - v.z) * v.k / HRT.H, .03, .97) : .5; BGC.faz = 1; BGC.m = m; HRT.an = null; HRT.uz = null; BGC.ad.textContent = m.ad; BGC.e.hidden = false;
  for (const i of ['hrtZ', 'hrtA']) { $(i).style.transformOrigin = `${px * 100}% ${py * 100}%`; bulutOyna($(i), [{ transform: 'none' }, { transform: 'scale(4)' }], { duration: S.kapan + 160, easing: 'cubic-bezier(.5,0,.8,.55)' }); } bulutOyna($('hrtT'), [{ opacity: 1 }, { opacity: 0 }], { duration: 190 });
  BGC.hal.style.left = C.left + px * C.width + 'px'; BGC.hal.style.top = C.top + py * C.height + 'px'; bulutOyna(BGC.hal, [{ transform: 'scale(.25)', opacity: 0 }, { transform: 'scale(.6)', opacity: 1, offset: .25 }, { transform: 'scale(2.6)', opacity: 0 }], { duration: S.kapan - 60, easing: 'ease-out' });
  const ort = bulutOyna(BGC.zem, [{ opacity: 0 }, { opacity: 0, offset: .42 }, { opacity: 1 }], { duration: S.kapan }); bulutOyna(BGC.kum, [{ transform: 'scale(1)' }, { transform: 'scale(1.5)' }], { duration: 9000 });
  for (const q of BGC.L) { const [dx, dy, l] = bulutYon(q), ic = l < .4, u = ic ? 46 : 62; bulutOyna(q.c, [{ transform: `translate(${dx * u}vmax,${dy * u}vmax) scale(${ic ? .5 : .9})`, opacity: 0 }, { opacity: 1, offset: .5 }, { transform: 'none', opacity: 1 }], { duration: S.kapan - (ic ? 110 : 40), delay: ic ? 90 + (q.i % 3) * 10 : (q.i % 4) * 12, easing: 'cubic-bezier(.2,.75,.3,1)' }); }
  SES?.bulut(); const sur = () => BGC.no === no && BGC.faz === 1; ort.finished.then(() => { if (sur()) bulutKapandi(m); }, () => {}); setTimeout(() => { if (sur()) ort.finish(); }, S.kapan + 500);
}
// Ekran bulutla kaplı: yerine konur. Uzak ilçede karo inene kadar burada beklenir
function bulutKapandi(m) {
  BGC.faz = 2; BGC.t = 0; BGC.y = 0; kartKapat(); bilgiKapat(); SUZ.vardi = 1; try { bulutVar(m); } finally { SUZ.vardi = 0; }
  if (!D.harita && !D.gemi && !O.tarih && !icG(m.x, m.z)) IL.varis ||= { m, d: kiyi(m.x, m.z), y: kiyiYon(m.x, m.z), t: O.t + 5 }; O.kara = O.perde = 0; O.kesme = true; O.kam.gec = 1; BGC.t0 = BGC.t1 = performance.now(); BGC.k0 = kare; const no = BGC.no;
  const bak = () => {
    if (BGC.no !== no) return; const t = performance.now(), dur = O.dur || O.durum !== 'uc'; AYAR.bek = Math.max(AYAR.bek, 12); AYAR.L = []; if (D.harita) { const h = D.h; Object.assign(D.y, { x: h.x, z: h.z, d: Math.min(h.d * 3.2, D.enUzak()), a: h.a - .6, e: Math.min(1.4, h.e + .6) }); D.zy = Math.max(0, yuk(h.x, h.z)); D.yk = 2.6; D.yaz(); }
    if (IL.varis && !dur) { BGC.t1 = t; BGC.k0 = kare; } if (t - BGC.t0 > 520) BGC.e.classList.add('bek'); const n = kare - BGC.k0, g = t - BGC.t1;
    if (dur || g > 1300 || n > 4 && g > 170 && (D.harita || !YAKIN.seg || YAKIN.bos > 2)) return bulutAc(); requestAnimationFrame(bak);
  }; requestAnimationFrame(bak);
}
function bulutAc() {
  const no = BGC.no, S = BGC_SURE; BGC.faz = 3; BGC.e.className = BGC.e.classList.contains('gece') ? 'gece ac' : 'ac'; O.kara = 0; for (const i of ['hrtZ', 'hrtA', 'hrtT']) for (const a of $(i).getAnimations()) a.cancel();
  bulutOyna(BGC.zem, [{ opacity: 1 }, { opacity: 0 }], { duration: S.ac * .42, easing: 'ease-out' });
  for (const q of BGC.L) { const [dx, dy, l] = bulutYon(q), ic = l < .4, u = ic ? 50 : 46; bulutOyna(q.c, [{ transform: 'none', opacity: 1 }, { opacity: ic ? .85 : 1, offset: ic ? .4 : .55 }, { transform: `translate(${dx * u}vmax,${dy * u}vmax) scale(${ic ? 1.9 : 1.5})`, opacity: 0 }], { duration: S.ac - (ic ? 180 : 60), delay: ic ? 0 : 50 + (q.i % 3) * 14, easing: 'cubic-bezier(.45,.05,.55,.95)' }); }
  setTimeout(() => { if (BGC.no === no) bulutSil(); }, S.ac + 60);
}
// Kameranın inişi: bulutlar kapalıyken tepede bekler, açılınca kuşun ya da geminin arkasına yerleşir. Kumanda bu sırada da ziyaretçidedir
const _bp = new V3(), _bq = new Quat(), _bm = new M4(), _bu = new V3(0, 1, 0);
function bulutKamera(c, dt) {
  const B = BGC; if (B.t >= 1) return; if (D.harita || O.foto || O.dur) { B.t = 1; return; } if (B.faz !== 2) B.t = Math.min(1, B.t + dt / BGC_SURE.in); const k = (1 - B.t) ** 3, m = B.m, g = D.gemi ? .8 : 1;
  c.position.x += Math.sin(D.yaw) * 130 * g * k; c.position.z += Math.cos(D.yaw) * 130 * g * k; c.position.y += 165 * g * k; B.y = damp(B.y, Math.max(0, engel(c.position.x, c.position.z) + 5 - c.position.y), 9, dt); c.position.y += B.y * Math.min(1, k * 40);
  _bp.set(lerp(D.p.x, m.x, .6), Math.max(0, m.y - (m.h || 0)) + (m.h || 0) * .3, lerp(D.p.z, m.z, .6)); _bm.lookAt(c.position, _bp, _bu); _bq.setFromRotationMatrix(_bm); c.quaternion.slerp(_bq, 1 - (1 - k) ** 1.6);
}
// Kapanırken basılan tuş haritayı ya da menüyü açıp geçişi yarıda bırakmaz
addEventListener('keydown', e => { if (BGC.faz === 1) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
