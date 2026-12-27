// ─────────────────────────────────────────────────────────────
//  KUŞUN YETENEKLERİ: sürüyü çağırma, takla, balık yakalama, simit kapma, vapura konma
//  Balık ve simit yalnızca denizin üstünde, vapur yakındayken belirir; şehrin üstünde hiçbir şey çizilmez
// ─────────────────────────────────────────────────────────────
const MAR = { t: 0, n: 0, bal: null, balB: 9, simB: 4, tut: null, tutT: 0, m: {}, say: { suru: 0, takla: 0, balik: 0, simit: 0, vapur: 0, tikla: 0 }, hdf: null, dene: '' };
const denizKusu = () => D === MARTI && D.tur === 'marti', marSerbest = () => O.durum === 'uc' && !O.dur && !O.foto && !O.tarih && !O.seyir && !O.sefer && !(O.gezi && !O.gezi.serbest) && !COCUK.s;
function marSay(k) { MAR.say[k]++; kayit.yaz('marifet', JSON.stringify(MAR.say)); olay('m' + k); return MAR.say[k]; }
const _mr = new V3(), _mq = new Quat(), _mM = new M4(), _mI = new M4(), _mE = new THREE.Euler(0, 0, 0, 'YXZ'), _m1 = new V3(1, 1, 1);

// ── Sürü ── seslenince yakındaki martılar gelir, iki yanda kanat kanada uçar; her seslenişte sürü büyür
function suruCagir() {
  const M = CN.mr, ilk = MAR.t <= 0; if (ilk) { MAR.n = 0; for (const m of M) m.sr = -1; } const ek = ilk ? 14 : 8, hedef = Math.min(38, MAR.n + ek), L = M.filter(m => !(m.sr >= 0) && !m.sim).sort((a, b) => a.p.distanceToSquared(D.poz) - b.p.distanceToSquared(D.poz)); MAR.t = 48;
  while (MAR.n < hedef && L.length) { const m = L.shift(); m.sr = MAR.n++; if (m.p.distanceTo(D.poz) > 70) { const s = m.sr % 2 ? 1 : -1, y = D.yaw; m.p.set(D.poz.x + Math.sin(y) * (26 + m.k * 22) + Math.cos(y) * s * (24 + m.k2 * 26), Math.max(D.poz.y + 4 + m.k * 9, 5), D.poz.z + Math.cos(y) * (26 + m.k * 22) - Math.sin(y) * s * (24 + m.k2 * 26)); m.v.copy(D.hv); } }
  if (ilk) { marSay('suru'); sonra(() => SES?.marti?.(), 700); sonra(() => SES?.marti?.(), 1300); birKez('suru', 'Sürü geliyor', 'Martılar yanınızda uçar. Bir daha seslenin, sürü büyür', 4); }
}
// Kanat kanada düzen: kuşun iki yanında ve önünde açılan iki kol; ortası boş kalır, sürü ekrandan görünür
function suruYer(m, o, T) { const k = m.sr, s = k % 2 ? 1 : -1, r = k >> 1, kat = r > 8 ? 1 : 0, q = kat ? r - 9 : r, en = .42 + .58 * sat((innerWidth / innerHeight - .5) / .9), yan = s * (2.7 + q * 1.95 + (m.k - .5) * 1.1 + kat * 1.1) * (r ? en : 1), ara = 1.4 + q * 1.55 + (m.k2 - .5) * 1.6 + kat * 1.4, y = .2 + q * .2 + (r % 2 ? .75 : -.35) + (m.k - .5) * 1.3 + kat * 2.6, c = Math.cos(D.yaw), n = Math.sin(D.yaw), sal = Math.sin(T * (.7 + m.k * .5) + m.k2 * 9); return o.set(D.poz.x + c * yan - n * ara, Math.max(2.4, D.poz.y + y + sal * .55), D.poz.z - n * yan - c * ara + Math.sin(T * .5 + m.k * 7) * .5); }
const suruda = m => m.sr >= 0 && MAR.t > 0 && D === MARTI && !D.kon;

// ── Takla ── dönerken basılırsa o yana fıçı gibi yuvarlanır, düz uçarken geriye takla atar
function takla() {
  const u = D; if (D !== MARTI || !marSerbest() || u.kon || u.tk || u.irt < 3.4) { if (D === MARTI && !u.tk && !u.kon && marSerbest()) altyazi('Biraz yükselin', 'Takla için yer gerekir', 2); return; }
  const x = (TUS.KeyD || TUS.ArrowRight ? 1 : 0) - (TUS.KeyA || TUS.ArrowLeft ? 1 : 0) + DOK.x + (FARE.gx || 0), yan = Math.abs(x) > .22 ? Math.sign(x) : 0; u.tk = yan || 2; u.tkT = 0; u.tkS = (yan ? .85 : 1.15) * Math.sqrt(u.T.kam); SES?.kanat(.9); u.hiz = Math.max(u.hiz, 20); const n = marSay('takla'); if (n === 1) altyazi('İlk takla', DOK.var ? 'Yana kaydırırken dokunun, o yana yuvarlanır' : 'A ya da D basılıyken R o yana yuvarlar', 3.6);
}
function taklaAdim(u, dt) { // açı görünen gövdeye eklenir: kamera ve yol sakin kalır
  u.tkA = u.tkP = u.tkF = 0; if (!u.tk) return; u.tkT += dt / u.tkS; if (u.tkT >= 1) { u.tk = 0; return; } const t = u.tkT, e = t * t * (3 - 2 * t), s = Math.sin(PI * t); if (!u.tkk && t > .5) { u.tkk = 1; SES?.kanat(.7); } if (t < .5) u.tkk = 0;
  if (u.tk === 2) { u.tkP = TAU * e; u.tkF = .12 * s; const r = 1.25 * u.T.kam, a = TAU * e; u.poz.y += r * (1 - Math.cos(a)); u.poz.x += u.il.x * r * Math.sin(a); u.poz.z += u.il.z * r * Math.sin(a); u.hiz += 5 * dt; }
  else { u.tkA = -u.tk * TAU * e; u.tkF = .42 * s; const v = u.tk * 9 * s * dt; u.p.x += Math.cos(u.yaw) * v; u.p.z -= Math.sin(u.yaw) * v; u.hiz += 9 * dt; }
}

// ── Gagadaki av ──
function marAg(k) { // balık ve simit; ilk kez gerekince kurulur
  if (MAR.m[k]) return MAR.m[k]; const B = new Yapici(), P = []; if (k === 'simit') { if (!SIM.m) simitKur(); const m = katman(new THREE.Mesh(SIM.m[0].geometry, SIM.m[0].material), 0); m.visible = false; SAHNE.add(m); return MAR.m[k] = m; }
  for (let i = 0; i <= 12; i++) { const t = i / 12, z = (t - .42) * .62, h = .088 * Math.pow(Math.sin(PI * Math.pow(sat(t * 1.12), .72)), .8) + .008, w = h * .52, r = []; for (let j = 0; j <= 8; j++) { const a = j / 8 * TAU; r.push([Math.cos(a) * w, Math.sin(a) * h, z]); } P.push(r); } yuzeyOr(B, P, (j, i) => { const u = Math.sin(j / 8 * TAU); return u > .45 ? [.36, .48, .57] : u < -.4 ? [.88, .90, .91] : [.68, .76, .81]; });
  for (const s of [-1, 1]) yuzeyOr(B, [0, 1].map(q => [0, 1].map(p => [(s < 0 ? 1 : -1) * .004 * (p ? 1 : -1), s * (q ? .115 : .008), (q ? .47 + p * .06 : .34 + p * .05)])), () => [.22, .32, .40]);
  const m = katman(new THREE.Mesh(B.geo(), yapiMalzemesi()), 0); m.material.side = THREE.DoubleSide; m.visible = false; SAHNE.add(m); return MAR.m[k] = m;
}
function gagaYer(o) { const e = D.e, i = KID.kafa, p = e.KEM[i].p; return o.set(-p[0], .22 - p[1], (D.T.basZ?.[1] ?? -3.6) * 1.62 - p[2]).applyMatrix4(e.b[i].matrixWorld).applyMatrix4(e.M); }
function avTut(k) { MAR.tut = k; MAR.tutT = 5.2; marAg(k); }
// Kuş gizlenince ya da gezi dışında ekranda kalan av da görünmez
function avGor() { if (!MAR.m[MAR.tut]) return; MAR.m[MAR.tut].visible = !O.fGiz && O.durum === 'uc' && !O.seyir && !O.tarih && !O.oda && D === MARTI; }
const marDene = () => O.t < (MAR.dn || 0); // "Dene"den sonra bir süre başka ileti araya girmez
function avCiz(dt) {
  for (const k in MAR.m) if (MAR.m[k]) MAR.m[k].visible = false; if (!MAR.tut) return; if ((MAR.tutT -= dt) <= 0) { MAR.tut = null; D.guc = 9; SES?.kusSes?.(D.tur); birKez('guc', 'Karnı doydu', 'Kanatlar bir süre daha güçlü çırpar', 3); return; }
  const m = MAR.m[MAR.tut], kk = Math.min(1, MAR.tutT / .5) * (D.T.olcek / .105); m.visible = !O.fGiz; gagaYer(m.position); m.quaternion.copy(D.e.yon); if (MAR.tut === 'balik') { m.quaternion.multiply(_mq.setFromEuler(_mE.set(.12 * Math.sin(O.t * 21) * sat(MAR.tutT - 2.6), PI / 2 + .3 * Math.sin(O.t * 17) * sat(MAR.tutT - 2.6), 0))); m.scale.setScalar(1.25 * kk); } else { m.position.y -= .16 * kk; m.quaternion.multiply(_mq.setFromEuler(_mE.set(PI / 2, 0, 0))); m.scale.setScalar(1.05 * kk); }
}

// ── Balık ── denizde sürü kaynar, su pırıldar; dalıp değince kuş balığı kapar
function balikYeri(on = 0) { for (let i = 0; i < 9; i++) { const u = on || 90 + Math.random() * 70, a = D.yaw + (Math.random() - .5) * (i < 4 ? .7 : 2.4) * (on && !i ? 0 : 1), x = D.p.x - Math.sin(a) * u, z = D.p.z - Math.cos(a) * u; if (kiyi(x, z) < -16 && !konGemi({ x, z }, 14) && !KOPRULER.some(k => k.y.bul(x, z, 14))) return MAR.bal = { x, z, t: 46, d: 1e9 }; } return null; }
function balikAdim(dt) {
  const u = D, b = MAR.bal; if (!b) { if (u.deniz && !u.kon && u.p.y < 150 && !MAR.tut && (MAR.balB -= dt) <= 0) { MAR.balB = 3; balikYeri(); } return; }
  const dx = b.x - u.p.x, dz = b.z - u.p.z, d = b.d = Math.hypot(dx, dz); if ((b.t -= dt) <= 0 || d > 420) { MAR.bal = null; MAR.balB = d > 420 ? 6 : 14; return; }
  if (d < 260) { const rn = Math.random; if (rn() < dt * 7) { const a = rn() * TAU, r = Math.sqrt(rn()) * 7, x = b.x + Math.cos(a) * r, z = b.z + Math.sin(a) * r; DAL.ekle(x, z, .7 + rn() * .6, 2.6); for (let i = 0; i < 4; i++) PRC.ekle(PR.DAMLA, x, .2, z, (rn() - .5) * 2.4, 2.2 + rn() * 2.6, (rn() - .5) * 2.4, .55 + rn() * .3, .05, 0, .2, 9, 1.5); if (d < 90 && rn() < .3) SES?.sicrat(_mr.set(x, .3, z), .08); } if (rn() < dt * 16) { const a = rn() * TAU, r = Math.sqrt(rn()) * 8; PRC.ekle(PR.SERPINTI, b.x + Math.cos(a) * r, .12, b.z + Math.sin(a) * r, 0, .25, 0, .7, .30, .3, .8, 0, 1.6); } }
  if (d < 34 && u.fold > .3) u.yaw += clamp(angDiff(u.yaw, Math.atan2(-dx, -dz)), -1, 1) * 1.5 * dt; // dalan kuş sürüye doğru hafifçe döner
  if (d < 11 && u.poz.y < 4.6 && (u.fold > .16 || u.pitch < -.1) && !MAR.tut) { // kapış
    MAR.bal = null; MAR.balB = 16; avTut('balik'); const n = marSay('balik'), rn = Math.random; for (let i = 0; i < 4; i++) DAL.ekle(u.p.x + u.il.x * i * 1.4, u.p.z + u.il.z * i * 1.4, 1.6, 7); for (let i = 0; i < 34; i++) { const a = rn() * TAU, r = rn(); PRC.ekle(i % 3 ? PR.DAMLA : PR.SERPINTI, u.p.x, .3, u.p.z, Math.cos(a) * r * 5 + u.hv.x * .4, 3 + rn() * 6, Math.sin(a) * r * 5 + u.hv.z * .4, .7 + rn() * .4, i % 3 ? .06 : .7, i % 3 ? 0 : 1.6, .4, 9); }
    SES?.sicrat(u.p, .5); u.hiz *= .86; u.pv += 1.1; O.sars = Math.max(O.sars, .16); altyazi(n === 1 ? 'Balık yakaladınız' : `${n}. balık`, n === 1 ? 'Su pırıldayınca dalın, yine yakalayın' : '', 3);
  }
}

// ── Simit ── vapurun yanından uçarken yolcular simit atar, havada kapılır
const vapurYakin = r => { let b = null, d = r * r; for (const t of CN.t) if (t.boy > 30 && t.boy < 60 && !t.sabit) { const q = (t.x - D.p.x) ** 2 + (t.z - D.p.z) ** 2; if (q < d) { d = q; b = t; } } return b; };
function yolcuSimidi(t) { // kuşun az sonra geçeceği yere doğru atılır
  if (!SIM.m) simitKur(); if (SIM.L.length > 4) return; const T = 1.35, u = D, s = Math.sign((u.p.x - t.x) * -Math.sin(t.yon) + (u.p.z - t.z) * Math.cos(t.yon)) || 1, a = (Math.random() - .5) * t.boy * .4, x = t.x + Math.cos(t.yon) * a - Math.sin(t.yon) * s * 5, z = t.z + Math.sin(t.yon) * a + Math.cos(t.yon) * s * 5, y = 6.4, h = _mr.copy(u.p).addScaledVector(u.hv, T * .9); h.y = clamp(h.y + .6, 5, 24); const l = Math.hypot(h.x - x, h.z - z), k = Math.min(1, 30 / Math.max(l, 1)), q = { p: new V3(x, y, z), v: new V3((h.x - x) * k / T, clamp((h.y - y) / T + 7.4 * T / 2, 4, 17), (h.z - z) * k / T), t: 0, yol: 1 }; SIM.L.push(q);
  CN.mr.filter(m => !m.sim && !(m.sr >= 0)).sort((a, b) => a.p.distanceToSquared(q.p) - b.p.distanceToSquared(q.p)).slice(0, 2).forEach(m => { m.bek = q; }); return q;
}
function simitKap(dt) {
  const u = D, t = !u.kon && u.p.y < 46 ? vapurYakin(62) : null; if (t && !MAR.tut && (MAR.simB -= dt) <= 0 && u.hiz > 6) { MAR.simB = 4.2; yolcuSimidi(t); birKez('yolcu', 'Yolcular simit atıyor', 'Üstüne uçun, havada kapın', 3.6); }
  for (const q of SIM.L) { if (!q.yol || q.bit) continue; const d = _mr.copy(u.poz).sub(q.p), l = d.length(); if (q.t > .1 && q.t < 1.15 && l < 40 && !MAR.tut) { const r = 1.35 - q.t, g = Math.min(1, dt * (marDene() ? 7 : 1.6)); q.v.x += clamp((d.x + u.hv.x * r) / r - q.v.x, -30, 30) * g; q.v.z += clamp((d.z + u.hv.z * r) / r - q.v.z, -30, 30) * g; q.v.y += clamp(d.y / r + 3.7 * r - q.v.y, -8, 8) * g; } /* atış kuşun yoluna göre incelir; hızlanan kuş simidi arkada bırakmasın */ if (q.t > .3 && l < 9 && !MAR.tut) { const k = sat(1 - l / 9) * 26 * dt; q.p.addScaledVector(d, Math.min(1, k / Math.max(l, .01))); } /* yaklaşan simit gagaya doğru kayar */ if (l < 2.1 && q.t > .25 && !MAR.tut) { q.bit = 2; avTut('simit'); const n = marSay('simit'); SES?.kusSes?.(u.tur); altyazi(n === 1 ? 'Simidi kaptınız' : `${n}. simit`, n === 1 ? 'Vapurun yanında kalın, yenisi gelir' : '', 3); continue; } if (q.t > 1.5) for (const m of CN.mr) if (m.bek === q) { m.bek = null; m.sim = q; } } // kaçan simit öteki martılara kalır
}

// ── Vapura konma ── kuş vapurun damına iner, vapurla birlikte gider
const vapurM = (t, dt, o) => { const u = (t.u + t.hiz * (t.yv ?? 1) * dt / t.L) % 1, i = CN.t.indexOf(t), T = U.uTime.value; if (t.sabit) _mr.set(t.x, 0, t.z); else t.c.getPointAt(u, _mr); let y = t.yon; if (!t.sabit) { const w = _mV.copy(_mr); t.c.getPointAt((u + .0015) % 1, _mr); y = Math.atan2(_mr.z - w.z, _mr.x - w.x); _mr.copy(w); } const k = t.boy < 20 ? 1 : .22; _mr.y = Math.sin(T * .9 + i) * .28 * k; o.yon = y; return o.compose(_mr, _mq.setFromEuler(_mE.set(Math.sin(T * .8 + i * 2) * .055 * k, -y, Math.sin(T * .65 + i) * .045 * k)), _m1); }, _mV = new V3();
// Üstüne konulabilecek vapur: kuş yanında ya da üstünde, damından yukarıda
function vapurBul(p) { const t = vapurYakin(34); if (!t || p.y > 44 || p.y < 5) return null; const dx = p.x - t.x, dz = p.z - t.z, c = Math.cos(t.yon), s = Math.sin(t.yon), a = dx * c + dz * s, y = dz * c - dx * s; return Math.abs(a) < t.boy * .5 + 6 && Math.abs(y) < 16 ? t : null; }
function vapurTaze(t) { t.m.updateMatrixWorld(); if (CN.vpT === t) CN.vp?.updateMatrixWorld(); } // dam yoklanırken vapur kuşla aynı anda durmalı
// Damın yüksekliği eksen boyunca, karede bir nokta ölçülür ve saklanır: konma anında kare takılmaz. Aynı biçimdeki vapurların damı birdir
const VDAM = {}; function vapurYokla(t) { const q = VDAM[CN.vpT === t ? 'yakin' : t.tip + (t.boy | 0)] ??= []; if (q.length < 81) { const a = q.length % 27 - 13, e = [1.6, 2.6, .6][q.length / 27 | 0], c = Math.cos(t.yon), s = Math.sin(t.yon); vapurTaze(t); q.push(konYuzey(t.x + c * a - s * e, t.z + s * a + c * e, 26)); } return q; }
function vapuraKon(u, t) { // damın iki yanı da düz, kuşa en yakın yeri
  vapurYokla(t); const h = vapurYokla(t); if (h.length < 81) { u.vb = 0; return false; }
  const c = Math.cos(t.yon), s = Math.sin(t.yon), a0 = clamp((u.p.x - t.x) * c + (u.p.z - t.z) * s, -t.boy * .26, t.boy * .26), Y = []; for (let i = 1; i < 26; i++) if (Math.abs(i - 13) <= t.boy * .30 && h[i] > 3.5 && Math.abs(h[i] - h[i - 1]) < .25 && Math.abs(h[i] - h[i + 1]) < .25 && Math.abs(h[i] - h[i + 27]) < .25 && Math.abs(h[i] - h[i + 54]) < .25) Y.push([i - 13, h[i]]); if (!Y.length) return false;
  const uz = q => Math.abs(q[0] - a0), b = Y.reduce((m, q) => uz(q) < uz(m) ? q : m);
  u.kx = t.x + c * b[0] - s * 1.6; u.kz = t.z + s * b[0] + c * 1.6; u.ky = b[1]; u.kbz = 1; konBasla(u); u.kdr = 1; u.gem = t; vapurM(t, 0, _mM); _mI.copy(_mM).invert(); u.gl = _mr.copy(u.p).applyMatrix4(_mI).clone(); u.gh = _mr.set(u.kx, u.ky, u.kz).applyMatrix4(_mI).clone(); u.gy = t.yon; return true;
}
// Her karede önce kuş vapurla taşınır, sonra konma adımı işler, sonra yeni yeri vapura göre saklanır
function vapurTasi(u, dt) { const t = u.gem; if (!t) return; vapurTaze(t); vapurM(t, dt, _mM); u.p.copy(u.gl).applyMatrix4(_mM); _mr.copy(u.gh).applyMatrix4(_mM); u.kx = _mr.x; u.ky = _mr.y; u.kz = _mr.z; u.yaw -= angDiff(u.gy, _mM.yon); u.gy = _mM.yon; u.gM = _mI.copy(_mM).invert(); }
function vapurSakla(u) {
  const t = u.gem; if (!t) return; if (u.kon === 0 || u.kon === 3) { u.gem = null; u.hiz = Math.max(u.hiz, 4); return; } u.gl.copy(u.p).applyMatrix4(u.gM); if (u.kon === 2) u.gh.set(u.p.x, u.ky, u.p.z).applyMatrix4(u.gM); else u.gh.set(u.kx, u.ky, u.kz).applyMatrix4(u.gM);
  if (u.kon === 2 && !u.gvd) { u.gvd = 1; marSay('vapur'); O.gor.kondu = 1; altyazi('Vapura kondunuz', DOK.var ? 'Vapur sizi taşıyor. Kanat düğmesi havalandırır' : 'Vapur sizi taşıyor. W yürütür, Boşluk havalandırır', 5); } if (u.kon === 1) u.gvd = 0;
}

// ── Her kare ──
function marifetAdim(dt) {
  if (D !== MARTI) { marBirak(); return; } if (D.guc > 0) D.guc -= dt; if (MAR.t > 0 && (MAR.t -= dt) <= 0) { for (const m of CN.mr) m.sr = -1; MAR.n = 0; }
  if (denizKusu() && !O.eski) { if (marSerbest()) { balikAdim(dt); simitKap(dt); } } else MAR.bal = null; avCiz(dt); marIz(); if (CN.vpT && !D.kon && !O.eski && !(HUD.sayac % 3) && CN.vpT.d2 < 25600) vapurYokla(CN.vpT);
}
// Sürü hemen yerine geçer: hatıra karesinde kuşun yanında görünür
function suruDiz() { if (MAR.t > 0) for (const m of CN.mr) if (m.sr >= 0) { suruYer(m, m.p, U.uTime.value); if (HTR.ac) m.p.addScaledVector(D.il, 7); m.v.copy(D.il).multiplyScalar(18); } }
function marBirak() { MAR.bal = MAR.tut = null; if (MAR.t > 0) { MAR.t = 0; for (const m of CN.mr) m.sr = -1; } for (const k in MAR.m) MAR.m[k].visible = false; const e = $('marE'); if (!e.hidden) e.hidden = true; if (MAR.y) { MAR.y = false; document.body.classList.remove('marY'); } }
// Hedefin üstünde küçük işaret: balık sürüsü ya da havadaki simit
function marIz() {
  const e = $('marE'), s = SIM.L.find(q => q.yol && !q.bit), b = MAR.bal, v = s ? _mV.copy(s.p) : b && b.d < 260 && b.d > 9 && !MAR.tut ? _mV.set(b.x, 3.5, b.z) : null; let g = !!v && marSerbest() && gosterge() !== 2; if (g) { v.project(KAM); g = v.z < 1 && Math.abs(v.x) < .94 && Math.abs(v.y) < .86; } if (e.hidden === g) e.hidden = !g; { const y = g && (s || b.d < 150); if (MAR.y !== y) { MAR.y = y; document.body.classList.toggle('marY', y); HUD.pn = null; } } if (!g) return;
  const y = s ? 'Simit' : MAR.say.balik < 3 ? (b.d < 120 ? 'Balık, dalın' : 'Balık') : ''; if (e._y !== y) { e._y = y; e.lastElementChild.textContent = y; e.classList.toggle('kis', !y); } e.style.transform = `translate(${((v.x * .5 + .5) * innerWidth).toFixed(1)}px,${((.5 - v.y * .5) * innerHeight).toFixed(1)}px)`;
}

// ── Yetenekler kutusu ── her yetenek nasıl yapılır, kaç kez yapıldı; "Dene" kuşu uygun yere götürür
const MARIFET = [
  { k: 'suru', ad: 'Sürüyü çağır', tus: 'E', dok: 'Seslen düğmesi', soz: 'Martılar gelir, kanat kanada uçar', deniz: 1, yap() { D.kukre = 0; MAR.t > 0 && MAR.n > 30 ? 0 : kukret(); } },
  { k: 'takla', ad: 'Takla at', tus: 'R', dok: 'Takla düğmesi', soz: 'Düz uçarken geriye, dönerken yana', yap() { if (D.kon || D.irt < 8) { marGotur(null); } sonra(() => takla(), 350); } },
  { k: 'balik', ad: 'Balık yakala', tus: 'Shift', dok: 'Dal düğmesi', soz: 'Su pırıldayınca üstüne dalın', deniz: 1, yap() { marGotur(null); MAR.tut = null; MAR.bal = null; balikYeri(120); altyazi('Balık sürüsü önünüzde', DOK.var ? 'Yaklaşınca Dal düğmesine basılı tutun' : 'Yaklaşınca Shift’e basılı tutun', 4); } },
  { k: 'simit', ad: 'Simit kap', tus: '', dok: '', soz: 'Vapurun yanından uçun, yolcular atar', deniz: 1, yap() { marGotur('yan'); MAR.tut = null; MAR.simB = 2.4; altyazi('Vapurun yanındasınız', 'Yolcular simit atınca üstüne uçun, havada kapın', 4); } },
  { k: 'vapur', ad: 'Vapura kon', tus: 'S', dok: 'Dal düğmesi', soz: 'Vapurun üstünde basılı tutun', yap() { marGotur('ust'); O.konIst = 1; altyazi('Vapura konuyorsunuz', DOK.var ? 'Kendiniz denerken vapurun üstünde Dal düğmesine basılı tutun' : 'Kendiniz denerken vapurun üstünde S’ye basılı tutun', 4); } },
];
function marGotur(nasil) { // Boğaz'ın açığına ya da en yakın vapurun yanına
  O.asili = O.aski = O.konIst = 0; O.hdf = null; const M = MARTI, k = O.kam; M.kon = 0; M.gem = null; MAR.dn = O.t + 14; let x, y, z, yaw; if (nasil) { const t = CN.t.filter(t => t.tip === 'vapur' && kiyi(t.x, t.z) < -60).sort((a, b) => (a.x - D.p.x) ** 2 + (a.z - D.p.z) ** 2 - (b.x - D.p.x) ** 2 - (b.z - D.p.z) ** 2)[0] || CN.t.find(t => t.tip === 'vapur'), c = Math.cos(t.yon), s = Math.sin(t.yon), a = nasil === 'yan' ? -26 : -12, b = nasil === 'yan' ? 17 : 1.6; x = t.x + c * a - s * b; z = t.z + s * a + c * b; y = nasil === 'yan' ? 11 : 17; yaw = Math.atan2(-c, -s); }
  else if (kiyi(D.p.x, D.p.z) < -90 && !KOPRULER.some(q => q.y.bul(D.p.x, D.p.z, 60))) { ({ x, z } = D.p); y = 34; yaw = D.yaw; const u = 120; for (let i = 0; i < 12 && kiyi(x - Math.sin(yaw) * u, z - Math.cos(yaw) * u) > -20; i++) yaw += TAU / 12; } else { [x, z] = LL(41.0165, 28.9985); y = 34; yaw = -.35; }
  M.koy(x, y, z, yaw); M.hiz = nasil ? 13 : 24; k.yaw = yaw; k.pitch = k.roll = k.bx = k.by = 0; k.bq = null; k.gec = 1; k.zk = 0; O.kesme = true; O.kara = 1; O.elle = O.t; O.yb = O.t + 10;
}
function marPanel(a = $('marP').hidden) {
  if (a && (!marSerbest() || D !== MARTI)) return; if (a === !$('marP').hidden) return; if (a) { kilitBirak(); kesfetPanel(false); havaPanel(false); ucPanel(false); gorunumPanel(false); kartKapat(); bilgiKapat(); marYaz(); } $('marP').hidden = !a; document.body.classList.toggle('marA', a); HUD.pn = null; uyan();
}
function marYaz() {
  const L = $('marL'), dz = denizKusu(); L.replaceChildren(); for (const q of MARIFET) { const e = document.createElement('div'), n = MAR.say[q.k], var_ = dz || !q.deniz; e.innerHTML = `${simge('m_' + q.k)}<div><b></b><span></span></div><small></small><button type="button">Dene</button>`; e.querySelector('b').textContent = q.ad; e.querySelector('span').textContent = var_ ? q.soz + (DOK.var ? q.dok ? ` (${q.dok})` : '' : '') : 'Yalnızca martı yapar'; const y = e.querySelector('small'); if (!DOK.var && q.tus) y.innerHTML = `<kbd>${q.tus}</kbd>`; if (n) y.append(` ${n} kez`); const b = e.querySelector('button'); b.disabled = !var_; b.setAttribute('aria-label', q.ad + ', dene'); b.onclick = () => { marPanel(false); q.yap(); }; L.append(e); }
}
function marifetKur() { try { const q = JSON.parse(kayit.al('marifet') || '{}'); for (const k in MAR.say) if (Number.isFinite(q[k])) MAR.say[k] = Math.max(0, q[k] | 0); } catch (e) {} $('marX').onclick = () => marPanel(false); }
