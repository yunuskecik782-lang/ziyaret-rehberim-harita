// ─────────────────────────────────────────────────────────────
//  KONMA: S basılı tutulunca kuş alçalır, altındaki dama, rıhtıma, çimene ya da suya konar
//  kon: 0 uçuyor · 1 iniyor · 2 konmuş · 3 havalanıyor
// ─────────────────────────────────────────────────────────────
const _kne = new THREE.Euler(0, 0, 0, 'YXZ'), KNM = { h: null, k: null, m: null, b: new Uint8Array(4), F: 90 };
// Noktanın altındaki çizilmiş en yüksek yüzey: tepeden bakan küçücük bir kameranın derinliği okunur. Araç ve yaya sayılmaz; açık suda -9 döner
function konYuzey(x, z, ust) {
  const k = kiyi(x, z), y0 = k < 0 ? -9 : Math.max(yuk(x, z), k < RIH.W ? RIH.H : -9); if (O.stil === 1) return y0;
  if (!KNM.h) {
    KNM.h = hedef(4, 4, { type: THREE.UnsignedByteType, depthBuffer: true, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) }); KNM.o = hedef(1, 1, { type: THREE.UnsignedByteType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); KNM.k = new THREE.OrthographicCamera(-.12, .12, .12, -.12, .05, KNM.F);
    KNM.m = fsMat(`out vec4 o;uniform highp sampler2D tD;void main(){float d=texelFetch(tD,ivec2(2),0).r*.99999;vec3 e=fract(d*vec3(1.,255.,65025.));o=vec4(e.x-e.y/255.,e.y-e.z/255.,e.z,1.);}`, { tD: { value: KNM.h.depthTexture } });
  }
  const c = KNM.k, L = [YAKIN.mA, YAKIN.mY, SU.material].filter(Boolean), G0 = [MARTI.e.govde, MARTI.e.zar, GEMI.g], v = G0.map(m => m.visible), rt = R.getRenderTarget(); c.layers.mask = KAM.layers.mask; c.position.set(x, ust, z); c.up.set(0, 0, -1); c.lookAt(x, ust - 9, z); c.updateMatrixWorld(true);
  for (const m of L) m.visible = false; for (const m of G0) m.visible = false; R.setRenderTarget(KNM.h); R.setClearColor(0, 1); R.render(SAHNE, c); for (const m of L) m.visible = true; G0.forEach((m, i) => { m.visible = v[i]; });
  fsCiz(KNM.m, KNM.o); R.readRenderTargetPixels(KNM.o, 0, 0, 1, 1, KNM.b); R.setRenderTarget(rt); const B = KNM.b, d = B[0] / 255 + B[1] / 65025 + B[2] / 16581375, y = ust - .05 - d * (KNM.F - .05); return d > .995 ? y0 : Math.max(y, y0);
}
const konGemi = (p, r) => CN.t.some(t => (t.x - p.x) ** 2 + (t.z - p.z) ** 2 < (t.boy * .5 + r) ** 2);
const suda = y => y < -5;
const konSu = (x, z) => { GEMI.dalga.zaman(U.uTime.value); return GEMI.dalga.y(x, z); };
// S basılıyken yaklaşma: zemine yakınsa iniş başlar
function konmaBak(u, dt, g) {
  if (!(g.in > 0) || u.fren < .5 || u.irt > 45) { u.kb = 0; return; }
  const p = u.p; if ((u.kb = (u.kb || 0) - dt) > 0) return; u.kb = .3; const tak = Math.abs(p.y - (u.ko ?? 1e9)) < .12; u.ko = p.y; if (u.hiz > 9 || !tak && p.y > zemin(p.x, p.z) + 3) return; // tak: köprü ya da çıkıntı üstünde alçalamıyor
  if (kiyi(p.x, p.z) < 0 && konGemi(p, 6)) return; const y = konYuzey(p.x, p.z, p.y + .3), su = suda(y); u.ky = y;
  if (su && !u.T.ayak.perde) { birKez('konmaz', u.T.ad + ' suya konmaz', 'Kıyıya ya da bir dama inin', 4); return; }
  if (p.y - (su ? 0 : y) < 26) { u.kon = 1; u.kt = 0; u.kv = Math.min(3, u.hiz); u.kb2 = 0; }
}
function konmaAdim(u, dt, g) {
  const T = u.T, K = T.ucus, p = u.p, su = suda(u.ky); u.t += dt; u.kt += dt; u.vurus = u.carpma = 0; u.termal = 0; u.kukre = Math.max(0, u.kukre - dt);
  const tb = su ? konSu(p.x, p.z) - T.olcek * .4 : u.ky, ayak = su ? 0 : u.kay ??= T.olcek * 3, hy = tb + ayak; let amp = 0, fold = 1, ay = su ? .05 : T.dur?.[0] ?? .86, fr = 0, pit = T.dur?.[1] ?? .24, vy = 0;
  if (u.kon < 3 && g.kanat && u.kt > .25) { u.kon = 3; u.kt = 0; u.hiz = 2; }
  if (u.kon === 1) { // iniş: gövde dikleşir, ayaklar uzanır, kanat son anda toplanır
    const d = p.y - hy; amp = .95; fold = 0; ay = 1; fr = 1; pit = .42 * sat(d / 1.2) + .1; vy = -clamp(d * 1.9, .55, 7); u.kv = damp(u.kv, 0, 2.4, dt); u.hiz = u.kv; if (d < .9 && !u.kb2) { u.kb2 = 1; u.ky = konYuzey(p.x, p.z, p.y + .3); } // son metrede bir kez daha bakılır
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
function konGudum(g) { if (!O.konIst) return g; if (D.gemi || D.harita || D.kon === 2 || g.kanat || g.dal || Math.abs(g.y) > .5) { O.konIst = 0; return g; } return { x: g.x, y: 0, kanat: false, dal: false, fren: true, in: 1 }; }
