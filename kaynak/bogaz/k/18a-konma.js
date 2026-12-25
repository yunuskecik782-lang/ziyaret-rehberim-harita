// ─────────────────────────────────────────────────────────────
//  KONMA: S basılı tutulunca kuş alçalır, altındaki dama, rıhtıma, çimene ya da suya konar
//  kon: 0 uçuyor · 1 iniyor · 2 konmuş · 3 havalanıyor
// ─────────────────────────────────────────────────────────────
const _kne = new THREE.Euler(0, 0, 0, 'YXZ'), KNM = { h: null, k: null, m: null, b: new Uint8Array(4), F: 90 };
// Noktanın altındaki çizilmiş en yüksek yüzey: tepeden bakan küçücük bir kameranın derinliği okunur. Araç ve yaya sayılmaz; açık suda -9 döner
function konYuzey(x, z, ust) {
  const k = kiyi(x, z), y0 = k < 0 ? -9 : Math.max(yuk(x, z), k < RIH.W ? RIH.H : -9); if (O.stil === 1) return y0;
  if (!KNM.h) {
    KNM.h = hedef(4, 4, { type: THREE.UnsignedByteType, depthBuffer: true, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) }); KNM.o = hedef(1, 1, { type: THREE.UnsignedByteType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); KNM.k = new THREE.OrthographicCamera(-.3, .3, .3, -.3, .05, KNM.F);
    KNM.m = fsMat(`out vec4 o;uniform highp sampler2D tD;void main(){float c=texelFetch(tD,ivec2(2),0).r,m=c;for(int i=0;i<4;i++)for(int j=0;j<4;j++)m=min(m,texelFetch(tD,ivec2(i,j),0).r);float k=(c-m)*90.,d=k>.25&&k<.9?m:c;d*=.99999;vec3 e=fract(d*vec3(1.,255.,65025.));o=vec4(e.x-e.y/255.,e.y-e.z/255.,e.z,1.);}`, { tD: { value: KNM.h.depthTexture } });
  }
  const c = KNM.k, L = [YAKIN.mA, YAKIN.mY, SU.material].filter(Boolean), G0 = [MARTI.e.govde, MARTI.e.zar, GEMI.g], v = G0.map(m => m.visible), rt = R.getRenderTarget(); c.layers.mask = KAM.layers.mask; c.position.set(x, ust, z); c.up.set(0, 0, -1); c.lookAt(x, ust - 9, z); c.updateMatrixWorld(true);
  for (const m of L) m.visible = false; for (const m of G0) m.visible = false; R.setRenderTarget(KNM.h); R.setClearColor(0, 1); R.render(SAHNE, c); for (const m of L) m.visible = true; G0.forEach((m, i) => { m.visible = v[i]; });
  fsCiz(KNM.m, KNM.o); R.readRenderTargetPixels(KNM.o, 0, 0, 1, 1, KNM.b); R.setRenderTarget(rt); const B = KNM.b, d = B[0] / 255 + B[1] / 65025 + B[2] / 16581375, y = ust - .05 - d * (KNM.F - .05); return d > .995 ? y0 : k < RIH.W && y < -.05 ? -9 : Math.max(y, y0); // rıhtım dibindeki sığ taban sudur
}
const konGemi = (p, r) => CN.t.some(t => (t.x - p.x) ** 2 + (t.z - p.z) ** 2 < (t.boy * .5 + r) ** 2);
const suda = y => y < -5;
const konSu = (x, z) => { GEMI.dalga.zaman(U.uTime.value); return GEMI.dalga.y(x, z); };
// S basılıyken yaklaşma: zemine yakınsa iniş başlar
// Kuş damların arasındaki dar boşluğa girmesin: çevresindeki en yakın dam bulunur
function konDam(u) { // karede iki nokta denenir ki telefon takılmasın; çevre bitince true: dam yoksa boşluğa inilir
  const p = u.p; for (let n = 0; n < 2; n++) { const i = u.kdi = ((u.kdi ?? -1) + 1) % 24, s = [2, 4, 6.5][i >> 3], a = (i & 7) * TAU / 8, x = p.x + Math.sin(a) * s, z = p.z + Math.cos(a) * s, y = konYuzey(x, z, p.y + .8); if (y > p.y - 4.4 && y > 0) { u.kx = p.x + Math.sin(a) * (s + .8); u.kz = p.z + Math.cos(a) * (s + .8); u.ky = Math.max(y, konYuzey(u.kx, u.kz, p.y + .8)); u.kdi = -1; return true; } if (i === 23) return true; } return false; }
function konmaBak(u, dt, g) {
  if (!(g.in > 0) || u.fren < .4 || u.irt > 60) { u.kb = 0; u.ky = null; return; }
  const p = u.p; if ((u.kb = (u.kb || 0) - dt) <= 0) { u.kb = .2; u.kx = p.x + u.hv.x * .15; u.kz = p.z + u.hv.z * .15; u.ky = konYuzey(u.kx, u.kz, p.y + .8); } // ince çatılar ve kubbeler yükseklik haritasında yoktur: altındaki yüzeye bakılır
  if (u.ky === null) return; const su = suda(u.ky), tb = su ? 0 : u.ky; if (!su && p.y < tb + 1.1) p.y = damp(p.y, tb + 1.1, 16, dt); if (u.hiz > 9) return; if (p.y > tb + 4.6) { if (su || p.y > zemin(p.x, p.z) + 2.2 || !konDam(u)) return; } if (kiyi(p.x, p.z) < 0 && konGemi(p, 6)) return;
  if (su && !u.T.ayak.perde) { if (O.konIst) O.konIst = 0; if (O.t > (O.konmazT || 0)) { O.konmazT = O.t + 12; altyazi(u.T.ad + ' suya konmaz', 'Kıyıya ya da bir dama inin', 4); } return; }
  u.kon = 1; u.kt = 0; u.kv = Math.min(3, u.hiz); u.kb2 = 0;
}
function konmaAdim(u, dt, g) {
  const T = u.T, K = T.ucus, p = u.p, su = suda(u.ky); u.t += dt; u.kt += dt; u.vurus = u.carpma = 0; u.termal = 0; u.kukre = Math.max(0, u.kukre - dt);
  const tb = su ? konSu(p.x, p.z) - T.olcek * .4 : u.ky, ayak = su ? 0 : u.kay ??= T.olcek * 3, hy = tb + ayak; let amp = 0, fold = 1, ay = su ? .05 : T.dur?.[0] ?? .86, fr = 0, pit = T.dur?.[1] ?? .24, vy = 0;
  if (u.kon < 3 && g.kanat && u.kt > .25) { u.kon = 3; u.kt = 0; u.hiz = 2; }
  if (u.kon === 1) { // iniş: gövde dikleşir, ayaklar uzanır, kanat son anda toplanır
    const d = p.y - hy; amp = .95; fold = 0; ay = 1; fr = 1; pit = .42 * sat(d / 1.2) + .1; vy = -clamp(d * 1.9, .55, 7); u.kv = damp(u.kv, 0, 2.4, dt); if (!su) { p.x = damp(p.x, u.kx, 2.6, dt); p.z = damp(p.z, u.kz, 2.6, dt); if (Math.hypot(p.x - u.kx, p.z - u.kz) > 1.2) vy = Math.max(vy, -1); } u.hiz = u.kv; if (d < 2.4 && !u.kb2) { u.kb2 = 1; const y = konYuzey(p.x, p.z, p.y + .8); if (su || Math.abs(y - u.ky) < 3) u.ky = y; } // son metrede bir kez daha bakılır
    if (d < .035 || u.kt > 9) { u.kon = 2; u.kt = 0; u.hiz = 0; p.y = hy; vy = 0; if (su) { DAL.ekle(p.x, p.z, 1.4, 5); SES?.sicrat(p, .25); } olay('kondu'); birKez('kondu', `${T.ad} kondu`, DOK.var ? 'Kanat düğmesiyle yeniden havalanın' : 'A ve D ile dönün, W ya da Boşluk ile havalanın', 5); }
  } else if (u.kon === 2) { if (su && (u.kg = (u.kg || 0) - dt) < 0) { u.kg = .4; if (konGemi(p, 10)) { u.kon = 3; u.kt = 0; u.hiz = 2; } } /* üstüne gemi gelen kuş kalkar */ p.y = damp(p.y, hy, su ? 9 : 14, dt); u.hiz = 0; u.yaw -= g.x * 2.1 * dt; if (su && Math.abs(g.x) > .2 && Math.random() < dt * 5) DAL.ekle(p.x, p.z, .9, 1.6); }
  else { // havalanış: önce dik yükselir, damların üstüne çıkınca ileri atılır
    const h = zemin(p.x + u.il.x * 7, p.z + u.il.z * 7), a = Math.max(zemin(p.x, p.z), h) + 2.4, k = sat(u.kt * 3); amp = 1; fold = 0; ay = sat(1 - u.kt * 1.2); fr = .55 * (1 - sat(u.kt - .4)); pit = .55; vy = (3 + 6 * sat(u.kt * 1.4)) * k; u.yaw -= g.x * 1.6 * dt; u.hiz = damp(u.hiz, p.y > a - 1.5 ? 15 : 2.5, 2.6, dt);
    if (p.y > a && u.kt > .7 || u.kt > 5) { u.kon = 0; u.hiz = Math.max(u.hiz, 13); u.pitch = .38; u.pv = 0; u.rv = 0; u.amp = 1; u.fren = 0; u.fold = 0; }
  }
  u.il.set(-Math.sin(u.yaw), 0, -Math.cos(u.yaw)); u.hv.copy(u.il).multiplyScalar(u.hiz); u.hv.y = vy; p.addScaledVector(u.hv, dt); if (u.kon === 1 && p.y < hy) p.y = hy;
  u.amp = damp(u.amp, amp, amp ? 7 : 5, dt); u.fold = damp(u.fold, fold, fold ? 4.2 : 9, dt); u.fren = damp(u.fren, fr, 5, dt); u.pitch = damp(u.pitch, pit * (su ? .3 : 1), 5, dt); u.roll = damp(u.roll, su && u.kon === 2 ? .05 * Math.sin(u.t * 1.1) : 0, 5, dt); u.yuk = damp(u.yuk, 1, 4, dt); u.deniz = su; u.irt = p.y - tb;
  if (u.amp > .02) { const f0 = u.faz; u.faz += TAU * (K.cirp[0] + K.cirp[1] * u.amp + .5) * dt; if (u.faz >= TAU) u.faz -= TAU; if (u.amp > .3 && (f0 < .42 || f0 > 5.5) && u.faz >= .42 && u.faz < 2) u.vurus = u.amp; }
  // konmuşken arada başını çevirir, etrafına bakar
  if (u.kon === 2) { if ((u.kbt = (u.kbt || 0) - dt) <= 0) { u.kbt = 1.2 + Math.random() * 2.6; u.kbh = Math.random() < .3 ? 0 : (Math.random() - .5) * 2; u.kbx = (Math.random() - .5) * .5; } } else { u.kbh = 0; u.kbx = 0; }
  u.bakY = damp(u.bakY, clamp((u.kbh || 0) - g.x * .5, -1, 1), 4.5, dt); u.bakX = damp(u.bakX, u.kbx || 0, 4, dt); u.poz.copy(p); u.e.yon.setFromEuler(_kne.set(u.pitch, u.yaw, u.roll)); const cn = u.kukre > 0 ? sat(u.kukre * 2) * (.55 + .45 * Math.sin(u.kukre * 24)) : 0;
  u.e.guncelle(dt, { faz: u.faz, amp: u.amp < .03 ? 0 : u.amp, fold: u.fold, yuk: 1, donus: u.kon === 2 ? 0 : -g.x * .5, dikme: 0, cene: cn, bakY: u.bakY, bakX: u.bakX, ayak: ay, fren: u.fren, hiz: .02 + u.amp, hizMs: u.hiz, kR: 0, kL: 0, kap: u.kon === 2 ? 1 : 0 });
  if (u.kon === 2 && !su) u.kay = damp(u.kay, u.poz.y - u.e.ayakP.y, 6, dt); // ayağın ucu tam yüzeye değsin
}
// Menüden "Buraya kon": ziyaretçi başka komut verene ya da kuş konana kadar alçalır
// S'ye bir kez basınca kuş havada durur; W, Boşluk ya da dalış yeniden uçurur
function askiGudum(g) { if (!O.aski) return g; if (D.gemi || D.harita || D.kon || g.kanat || g.dal) { O.aski = 0; return g; } if (g.in) return g; birKez('aski', 'Havada duruyor', 'W ile ileri uçar, S’ye basılı tutunca konar', 4); return { ...g, y: Math.abs(g.y) < .3 ? 0 : g.y * .45, fren: true, bekle: 1 }; }
function konGudum(g) { if (!O.konIst) return g; if (D.gemi || D.harita || D.kon === 2 || g.kanat || g.dal || Math.abs(g.y) > .5) { O.konIst = 0; return g; } return { x: g.x, y: 0, kanat: false, dal: false, fren: true, in: 1 }; }
// ── Konmuş kuşa bakan göz ── kuşun başından kameraya doğru ışın atılır; duvar, ağaç ya da araç araya girerse kamera yükselir
const KGZ = { E: [.30, .56, .84, 1.12, 1.40], ok: [1, 1, 1, 1, 1], i: 0, t: 0, el: 0, n: 0, son: new V3(), y: new V3(), c: null };
function konAcik(b, c) { // b noktasından c noktasına kadar önü açık mı
  if (!KNM.h || O.stil === 1) return true; const k = KGZ.c ??= new THREE.OrthographicCamera(-.3, .3, .3, -.3, .1, 1), L = [SU.material], G0 = [MARTI.e.govde, MARTI.e.zar, GEMI.g], v = G0.map(m => m.visible), rt = R.getRenderTarget(), d = b.distanceTo(c); k.far = d + .5; k.updateProjectionMatrix(); k.layers.mask = KAM.layers.mask; k.position.copy(b); k.up.set(0, 1, 0); if (Math.abs(c.y - b.y) > d * .98) k.up.set(1, 0, 0); k.lookAt(c); k.updateMatrixWorld(true);
  for (const m of L) m.visible = false; for (const m of G0) m.visible = false; R.setRenderTarget(KNM.h); R.setClearColor(0, 1); R.render(SAHNE, k); for (const m of L) m.visible = true; G0.forEach((m, i) => { m.visible = v[i]; });
  fsCiz(KGZ.m ??= fsMat(`out vec4 o;uniform highp sampler2D tD;void main(){float d=1.;for(int i=0;i<4;i++)for(int j=0;j<4;j++)d=min(d,texelFetch(tD,ivec2(i,j),0).r);o=vec4(d>.995?1.:0.);}`, { tD: { value: KNM.h.depthTexture } }), KNM.o); R.readRenderTargetPixels(KNM.o, 0, 0, 1, 1, KNM.b); R.setRenderTarget(rt); return KNM.b[0] > 127;
}
function konBakis(dt, yer) { // yer(e, hedef): e kadar yükselmiş kameranın yeri. Her seferinde bir açı denenir
  const Z = KGZ; if ((Z.t -= dt) <= 0) { if (yer(.3, Z.y).distanceToSquared(Z.son) > .2) { Z.n = 0; Z.son.copy(Z.y); } Z.t = Z.n++ > 5 ? 1.2 : .12; /* bakış değişmiyorsa seyrek bakılır */ const i = Z.i; Z.i = (i + 1) % Z.E.length; const b = _knb.copy(D.poz); b.y += D.T.olcek * .9; Z.ok[i] = i === Z.E.length - 1 || konAcik(b, yer(Z.E[i], Z.y)) ? 1 : 0; }
  let h = 0; while (h < Z.E.length - 1 && !Z.ok[h]) h++; return Z.el = damp(Z.el, Z.E[h], 3.2, dt);
}
const _knb = new V3();
