// ─────────────────────────────────────────────────────────────
//  KENDİ GİDEN KUŞ: seçilen mekâna havadan geçiş ve tıklanan yere konma
//  İkisi de aynı yolu kullanır: kuşun baktığı yönden başlayan, damların üstünden aşan bir eğri. Bir uçuş tuşu yolu keser
// ─────────────────────────────────────────────────────────────
const SUZ = { q: null, n: 160, vardi: 0 }; // vardi: git() çağrısı yolun sonunda mı (1 kararmadan, 2 yol yarıda kesildi)
// p0'dan p1'e eğri. tepe: ortadaki yükselme, pay: damlardan aşma payı, k: uçların yönünü koruduğu uzaklık
function suzYol(p0, y0, p1, y1, tepe, pay, k) {
  const N = SUZ.n, d = Math.hypot(p1.x - p0.x, p1.z - p0.z), a = Math.min(d * .7, k), b = Math.min(d * .7, k), P = [], F = []; let L = 0;
  for (let i = 0; i <= N; i++) {
    const t = i / N, t2 = t * t, t3 = t2 * t, h0 = 2 * t3 - 3 * t2 + 1, h1 = t3 - 2 * t2 + t, h2 = 3 * t2 - 2 * t3, h3 = t3 - t2, x = h0 * p0.x - h1 * Math.sin(y0) * a * 2 + h2 * p1.x - h3 * Math.sin(y1) * b * 2, z = h0 * p0.z - h1 * Math.cos(y0) * a * 2 + h2 * p1.z - h3 * Math.cos(y1) * b * 2;
    if (i) L += Math.hypot(x - P[i - 1].x, z - P[i - 1].z); P.push({ x, z, s: L, y: lerp(p0.y, p1.y, h2) + tepe * smooth(0, .38, t) * (1 - smooth(.52, 1, t)) }); F.push(Math.max(engel(x, z), kopruUstu(x, z) ? 150 : 0, 0) + pay);
  }
  const Y = P.map((q, i) => { let y = q.y; for (let j = 0; j <= N; j++) y = Math.max(y, F[j] - Math.abs(P[j].s - q.s) * .5); return y; });
  for (let n = 0; n < 6; n++) for (let i = 1; i < N; i++) Y[i] = Math.max(F[i], (Y[i - 1] + 2 * Y[i] + Y[i + 1]) / 4);
  P.forEach((q, i) => { const t = i / N; q.y = lerp(p0.y, lerp(p1.y, Y[i], 1 - smooth(.86, 1, t)), smooth(0, .12, t)); });
  P.forEach((q, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(N, i + 1)], l = Math.max(b.s - a.s, .001); q.yon = Math.atan2(a.x - b.x, a.z - b.z); q.eg = (b.y - a.y) / l; }); P[0].yon = y0; P[N].yon = y1; return { P, L };
}
const _sz = { x: 0, y: 0, z: 0, yon: 0, eg: 0 };
function suzYer(q, s) { const P = q.P; s = clamp(s, 0, q.L); let i = q.i || 0; while (i < P.length - 2 && P[i + 1].s < s) i++; q.i = i; const a = P[i], b = P[i + 1], t = sat((s - a.s) / Math.max(b.s - a.s, .001)); _sz.x = lerp(a.x, b.x, t); _sz.y = lerp(a.y, b.y, t); _sz.z = lerp(a.z, b.z, t); _sz.yon = a.yon + angDiff(a.yon, b.yon) * t; _sz.eg = lerp(a.eg, b.eg, t); return _sz; }
function suzBirak() { SUZ.q = null; }
// Kuşu yolun üstüne koyar; kanat, gövde ve kamera her zamanki uçuş adımından gelir
function suzKoy(u, dt, o, v, dx, dz, fren) {
  const yr = clamp(angDiff(u.yaw, o.yon) / dt, -2.4, 2.4); u.yaw += yr * dt; u.roll = damp(u.roll, clamp(yr * .7, -.62, .62), 4, dt); u.pitch = damp(u.pitch, clamp(o.eg * .7, -.5, .5), 5, dt); u.rv = u.pv = 0; u.hiz = clamp(v, 9, 38); u.p.set(o.x + dx, Math.max(o.y, 2.2), o.z + dz);
  u.adim(dt, { x: 0, y: 0, kanat: o.eg > .06, dal: false, fren }); u.carpma = 0; u.kopruAlti = 0; O.yb = Math.max(O.yb || 0, O.t + 2);
}
// Uçuş adımının yerine geçer; yol yoksa false döner. Kuş başka bir işle yerinden alındıysa yol bırakılır; fotoğrafta yol da durur
function suzAdimi(dt) {
  const q = SUZ.q; if (!q) return false; if (D !== MARTI || Math.hypot(D.p.x - q.px, D.p.z - q.pz) > 12 || O.tarih || O.seyir || O.gezi || D.kon) { suzBirak(); return false; } if (!(dt > 0)) return true; q.t += dt;
  const s = q.tip === 'git' ? gecisAdim(q, dt) : tikAdim(q, dt); q.px = D.p.x; q.pz = D.p.z; return s;
}

// ── Havadan geçiş ── kuş yükselir, şehrin üstünden süzülür, mekânın önüne iner. Uzak ilçede, zayıf cihazda ve hareketi azaltan ayarda kısa kararma kalır
const gecisOlur = d => AZ === 1 && !SKN.ac && !DERS.ac && !(QS.get('w') && !QS.get('gecis')) && (QS.get('gecis') || kaliteNo > 0 && AYAR.yuk < 2) && d > 70 && d < 6200;
function gecisBasla(m) {
  const u = MARTI; if (D !== u || O.durum !== 'uc' || O.tarih || O.seyir || O.foto || O.oda || COCUK.ac || m.bak || !icG(m.x, m.z) || !icG(u.p.x, u.p.z) || !gecisOlur(Math.hypot(m.x - u.p.x, m.z - u.p.z))) return false;
  gorevBirak(); cocukBirak(); geziKapat(); katilBirak(); O.asili = O.aski = O.konIst = 0; O.tur = null; O.tarihIste = 0; const p0 = u.p.clone(), y0 = u.yaw, S = [u.pitch, u.roll, u.kon === 2 ? 4 : u.hiz]; gitKus(m, kiyi(m.x, m.z), kiyiYon(m.x, m.z)); const p1 = u.p.clone(), y1 = u.yaw; u.koy(p0.x, p0.y, p0.z, y0); [u.pitch, u.roll, u.hiz] = S; u.e.atIlk = false;
  const d = Math.hypot(p1.x - p0.x, p1.z - p0.z); if (d < 60 || !icG(p1.x, p1.z)) return false; const Y = suzYol(p0, y0, p1, y1, clamp(d * .13, 26, 360), 26, 520), T = clamp(3 + Y.L / 720, 3.4, 9);
  SUZ.q = { tip: 'git', m, y1, ...Y, T, t: 0, px: p0.x, pz: p0.z, m0: S[2] * T / Y.L, m1: 24 * T / Y.L }; O.kam.bx = O.kam.by = 0; kartKapat(); bilgiKapat(); haritaKapat(); O.hdf = null; altyazi(m.ad, DOK.var ? 'Oraya uçuluyor. Dokunursanız hemen varırsınız' : 'Oraya uçuluyor. Bir uçuş tuşuna basarsanız hemen varırsınız', Math.min(T - .6, 4)); return true;
}
function gecisBitir(q, kis) { SUZ.q = null; SUZ.vardi = kis ? 2 : 1; const z = O.kam.zh ?? 1; git(q.m); SUZ.vardi = 0; O.kam.zum = z; }
function gecisAdim(q, dt) {
  const t = Math.min(1, q.t / q.T), e = t * t * (3 - 2 * t) + q.m0 * t * (1 - t) ** 2 - q.m1 * t * t * (1 - t); AYAR.bek = Math.max(AYAR.bek, 12); AYAR.L = [];
  if (t >= 1 || q.t > .7 && kumandada()) { gecisBitir(q, t < 1); return true; }
  const o = suzYer(q, e * q.L), c = smooth(0, .3, t) * (1 - smooth(.62, 1, t)); o.yon += angDiff(o.yon, q.y1) * smooth(.76, .96, t); suzKoy(MARTI, dt, o, 38, 0, 0, false); O.kam.zum = (O.kam.zh ?? 1) * (1 + 1.7 * c); O.kam.by = .17 * c; O.kam.bx = 0; O.bakT = O.t; return true;
}

// ── Tıkla ve kon ── kısa bir tıklama ya da dokunuş: kuş görünen çatıya, rıhtıma, suya ya da giden vapura kendisi konar
const TIK = { UZ: 470, b: null, sk: false, m: null, c: null };
const tikOlur = () => D === MARTI && !DERS.ac && marSerbest() && !O.gezi && !COCUK.ac && !O.eski && !O.olc && !O.oda && O.mod === 'marti';
// Ekrandaki noktanın gösterdiği yer: gözden o yöne bakan ince bir kameranın derinliği okunur
function tikIsin(ex, ey) {
  if (!KNM.h) konYuzey(D.p.x, D.p.z, D.p.y); const c = TIK.c ??= new THREE.OrthographicCamera(-.12, .12, .12, -.12, .05, TIK.UZ), g = new V3(ex / innerWidth * 2 - 1, 1 - ey / innerHeight * 2, .5).unproject(KAM).sub(KAM.position).normalize(), b = KAM.position, L = [YAKIN.mA, YAKIN.mY, SU.material].filter(Boolean), G0 = [MARTI.e.govde, MARTI.e.zar, GEMI.g], v = G0.map(m => m.visible), rt = R.getRenderTarget();
  c.layers.mask = KAM.layers.mask; c.position.copy(b); c.up.set(0, 1, 0); if (Math.abs(g.y) > .98) c.up.set(1, 0, 0); c.lookAt(b.x + g.x, b.y + g.y, b.z + g.z); c.updateMatrixWorld(true); for (const m of L) m.visible = false; for (const m of G0) m.visible = false; R.setRenderTarget(KNM.h); R.setClearColor(0, 1); R.render(SAHNE, c); for (const m of L) m.visible = true; G0.forEach((m, i) => { m.visible = v[i]; });
  fsCiz(TIK.m ??= fsMat(`out vec4 o;uniform highp sampler2D tD;void main(){float d=texelFetch(tD,ivec2(2),0).r*.99999;vec3 e=fract(d*vec3(1.,255.,65025.));o=vec4(e.x-e.y/255.,e.y-e.z/255.,e.z,1.);}`, { tD: { value: KNM.h.depthTexture } }), KNM.o); R.readRenderTargetPixels(KNM.o, 0, 0, 1, 1, KNM.b); R.setRenderTarget(rt);
  const B = KNM.b, d = B[0] / 255 + B[1] / 65025 + B[2] / 16581375, l = d > .995 ? 1e9 : .05 + d * (TIK.UZ - .05), s = g.y < -.001 ? -b.y / g.y : 1e9, sx = b.x + g.x * s, sz = b.z + g.z * s; if (s < l + .5 && s < TIK.UZ && kiyi(sx, sz) < -.5) return { x: sx, y: 0, z: sz, g, su: true }; return l > 1e8 ? (g.y < -.03 ? { uzak: true } : null) : { x: b.x + g.x * l, y: b.y + g.y * l, z: b.z + g.z * l, g };
}
// Konulacak düz yer: tıklanan nokta, duvarsa üstündeki dam; dik kubbe ya da saçaksa çevresindeki en yakın düzlük
function tikYer(h) {
  if (h.su) return konGemi(h, 4) ? null : { x: h.x, z: h.z, y: -9, su: true }; let x = h.x, z = h.z, y = konYuzey(x, z, h.y + 1.2); const l = Math.hypot(h.g.x, h.g.z) || 1;
  if (Math.abs(y - h.y) > 1) { x += h.g.x / l * 1.8; z += h.g.z / l * 1.8; y = konYuzey(x, z, h.y + 62); }
  if (krcKonmaz(x, z)) { const q = krcYakinYol(x, z); return q ? { x: q[0], z: q[1], y: konYuzey(q[0], q[1], yuk(q[0], q[1]) + 2.4), krc: true } : null; }
  const duz = (a, b, k) => !suda(k) && [[.8, 0], [-.4, .7], [-.4, -.7]].every(e => Math.abs(konYuzey(a + e[0], b + e[1], k + 2) - k) < .5); if (duz(x, z, y)) return { x, z, y };
  for (const r of [1.6, 3.4]) for (let i = 0; i < 6; i++) { const a = x + Math.cos(i * PI / 3) * r, b = z + Math.sin(i * PI / 3) * r, k = konYuzey(a, b, y + 5); if (Math.abs(k - y) < 5 && !krcKonmaz(a, b) && duz(a, b, k)) return { x: a, z: b, y: k }; } return suda(y) ? null : { x, z, y };
}
const tikGemi = h => CN.t.find(t => { const dx = h.x - t.x, dz = h.z - t.z, c = Math.cos(t.yon), s = Math.sin(t.yon); return !t.sabit && Math.abs(dx * c + dz * s) < t.boy * .5 + 2 && Math.abs(dz * c - dx * s) < Math.max(4, t.boy * .14); });
function tiklaKon(ex, ey) {
  const u = MARTI; if (!tikOlur()) return false; const h = tikIsin(ex, ey); if (!h) return false; const yer = (b, a) => { altyazi(b, a, 2.8); return false; }; if (h.uzak || Math.hypot(h.x - u.p.x, h.z - u.p.z) > 400) return yer('Orası uzak', DOK.var ? 'Biraz yaklaşıp yeniden dokunun' : 'Biraz yaklaşıp yeniden tıklayın');
  const vp = !h.su && h.y > .4 && tikGemi(h); if (vp && !(vp.boy > 30 && vp.boy < 60)) return yer('Buraya konulmaz', 'Giden gemilerden yalnızca vapurlara konabilirsiniz'); if (h.su && !u.T.ayak.perde) return yer(u.T.ad + ' suya konmaz', 'Kıyıda bir yer ya da bir dam seçin');
  const k = vp ? { x: vp.x, z: vp.z, y: 9 } : tikYer(h); if (!k) return yer('Buraya konulmaz', 'Yakınındaki bir çatıyı ya da rıhtımı seçin'); if (k.krc) altyazi('Mezarların üstüne konulmaz', 'Kuş en yakın yola iniyor', 3.4);
  katilBirak(); O.asili = O.aski = O.konIst = O.sT = 0; u.gem = null; const hz = u.kon ? 3 : u.hiz, y0 = u.yaw, S = [u.pitch, u.roll]; u.kon = 0; u.tk = 0; const dx = k.x - u.p.x, dz = k.z - u.p.z, d = Math.hypot(dx, dz), ix = d > .5 ? dx / d : -Math.sin(y0), iz = d > .5 ? dz / d : -Math.cos(y0), ge = vp ? 0 : Math.min(k.su ? 2.5 : 11, d * .5), p1 = { x: k.x - ix * ge, y: Math.max(k.su ? 0 : k.y, 0) + (vp ? 5 : 4.6), z: k.z - iz * ge };
  const Y = suzYol(u.p, y0, p1, Math.atan2(-ix, -iz), clamp(d * .03, 0, 6), 2.4, clamp(d * .4, 4, 60)); [u.pitch, u.roll] = S; SUZ.q = { tip: 'kon', ...Y, t: 0, px: u.p.x, pz: u.p.z, s: 0, v: hz, k, vp: vp || null, x0: vp?.x, z0: vp?.z, bek: 0 }; TIK.iz = { ...k, vp }; marSay('tikla'); return true;
}
function tikAdim(q, dt) {
  const u = MARTI, v = q.vp, dx = v ? v.x - q.x0 : 0, dz = v ? v.z - q.z0 : 0; if (q.t > .35 && kumandada() || q.t > 26) { SUZ.q = null; TIK.iz = null; return false; } if (v) vapurYokla(v);
  q.v = damp(q.v, Math.min(clamp(17 + q.L * .08, 18, 40), 5 + (q.L - q.s) * .8), 2, dt); q.s = Math.min(q.L, q.s + q.v * dt); const o = suzYer(q, q.s), e = smooth(0, 1, q.s / q.L); suzKoy(u, dt, o, Math.max(q.v, 9), dx * e, dz * e, q.L - q.s < 16); if (q.s < q.L - .3) return true;
  if (v) { if ((q.bek += dt) > .1 && vapuraKon(u, v)) { SUZ.q = null; return true; } if (q.bek > 5) { SUZ.q = null; TIK.iz = null; altyazi('Vapura konulamadı', 'Yanından geçip yeniden deneyin', 3); } return true; }
  SUZ.q = null; u.hiz = 5; const k = q.k; u.kx = k.x; u.kz = k.z; u.ky = k.y; u.kbz = k.krc ? 0 : 1; konBasla(u); return true;
}
// Hedefin üstündeki halka: bakış açısına göre yassılır, kuş konunca silinir
function tikIz() {
  const e = $('tikE'), k = TIK.iz; let g = !!k && O.durum === 'uc' && !O.foto && D === MARTI && (SUZ.q?.tip === 'kon' || D.kon === 1); if (k && !g) TIK.iz = null; if (g) { const x = k.vp ? k.vp.x : k.x, z = k.vp ? k.vp.z : k.z, y = k.su ? 0 : k.y; _mV.set(x, y, z); const d = _mV.distanceTo(KAM.position), a = clamp(Math.abs(KAM.position.y - y) / Math.max(d, 1), .2, 1); _mV.project(KAM); g = _mV.z < 1 && Math.abs(_mV.x) < 1.05 && Math.abs(_mV.y) < 1.05; if (g) e.style.transform = `translate(${((_mV.x * .5 + .5) * innerWidth).toFixed(1)}px,${((.5 - _mV.y * .5) * innerHeight).toFixed(1)}px) scale(1,${a.toFixed(3)})`; } if (e.hidden === g) e.hidden = !g;
}
function tikDinle() {
  const cv = $('tuval'), B = TIK; let c = 0; cv.addEventListener('pointerdown', e => { c = e.isPrimary ? 1 : 2; B.b = null; if (SUZ.q?.tip === 'git' && SUZ.q.t > .5 && marSerbest()) { gecisBitir(SUZ.q, true); return; } if (e.button || c > 1 || FARE.kilit || KILIT && !DOK.var || B.sk && DOK.var) return; B.b = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId }; });
  addEventListener('pointerup', e => { const b = B.b; B.b = null; if (!b || c > 1 || b.id !== e.pointerId || performance.now() - b.t > 260 || Math.hypot(e.clientX - b.x, e.clientY - b.y) > (DOK.var ? 12 : 6)) return; if (tikOlur()) TIK.ist = [b.x, b.y]; }); addEventListener('pointercancel', () => { B.b = null; });
}
// Tıklama çizimin arasında değil, kare adımında işlenir
function tikKare() { TIK.sk = !!O.sakin; if (TIK.ist) { const q = TIK.ist; TIK.ist = null; FARE.sol = false; FARE.et = FARE.yol = 0; tiklaKon(...q); } tikIz(); if ($('tikY').hidden !== (KILIT && !DOK.var)) $('tikY').hidden = $('tikY2').hidden = KILIT && !DOK.var; if (!MAR.say.tikla && (!KILIT || DOK.var) && tikOlur() && !D.kon && !SUZ.q && !KTL.tip && D.irt < 90 && !D.deniz) { if ((TIK.sr = (TIK.sr || 0) + 1 / 60) > 70 && O.t > (O.yb || 0)) birKez('tikla', DOK.var ? 'Bir çatıya dokunun' : 'Bir çatıya tıklayın', 'Kuş oraya kendisi konar', 5); } }
