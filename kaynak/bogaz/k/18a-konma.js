// ─────────────────────────────────────────────────────────────
//  KONMA: S basılı tutulunca kuş alçalır, altındaki dama, rıhtıma, çimene ya da suya konar
//  kon: 0 uçuyor · 1 iniyor · 2 konmuş (W ile yürür) · 3 havalanıyor
// ─────────────────────────────────────────────────────────────
const _kne = new THREE.Euler(0, 0, 0, 'YXZ'), KNM = { h: null, k: null, m: null, b: new Uint8Array(4), F: 90 };
// Noktanın altındaki çizilmiş en yüksek yüzey: tepeden bakan küçücük bir kameranın derinliği okunur. Araç ve yaya sayılmaz; açık suda -9 döner
function konYuzey(x, z, ust) {
  KNM.kare = kare; const k = kiyi(x, z), y0 = k < 0 ? -9 : Math.max(yuk(x, z), k < RIH.W ? RIH.H : -9);
  if (!KNM.h) {
    KNM.h = hedef(4, 4, { type: THREE.UnsignedByteType, format: THREE.RedFormat, /* gölge haritasıyla aynı biçim: ekran kartı hazırlığı ortak */ depthBuffer: true, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) }); KNM.o = hedef(1, 1, { type: THREE.UnsignedByteType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); KNM.k = new THREE.OrthographicCamera(-.3, .3, .3, -.3, .05, KNM.F);
    KNM.m = fsMat(`out vec4 o;uniform highp sampler2D tD;void main(){float c=texelFetch(tD,ivec2(2),0).r,m=c;for(int i=0;i<4;i++)for(int j=0;j<4;j++)m=min(m,texelFetch(tD,ivec2(i,j),0).r);float k=(c-m)*90.,d=k>.25&&k<.9?m:c;d*=.99999;vec3 e=fract(d*vec3(1.,255.,65025.));o=vec4(e.x-e.y/255.,e.y-e.z/255.,e.z,1.);}`, { tD: { value: KNM.h.depthTexture } });
  }
  const c = KNM.k, L = [YAKIN.mA, YAKIN.mY, SU.material, KRC.m?.[0].material].filter(Boolean), G0 = [MARTI.e.govde, MARTI.e.zar, GEMI.g], v = G0.map(m => m.visible), rt = R.getRenderTarget(); c.layers.mask = KAM.layers.mask; c.position.set(x, ust, z); c.up.set(0, 0, -1); c.lookAt(x, ust - 9, z); c.updateMatrixWorld(true);
  for (const m of L) m.visible = false; for (const m of G0) m.visible = false; R.setRenderTarget(KNM.h); R.setClearColor(0, 1); R.render(SAHNE, c); for (const m of L) m.visible = true; G0.forEach((m, i) => { m.visible = v[i]; });
  fsCiz(KNM.m, KNM.o); R.readRenderTargetPixels(KNM.o, 0, 0, 1, 1, KNM.b); R.setRenderTarget(rt); const B = KNM.b, d = B[0] / 255 + B[1] / 65025 + B[2] / 16581375, y = ust - .05 - d * (KNM.F - .05); return d > .995 ? y0 : k < RIH.W && y < -.05 ? -9 : Math.max(y, y0); // rıhtım dibindeki sığ taban sudur
}
const konGemi = (p, r) => CN.t.some(t => (t.x - p.x) ** 2 + (t.z - p.z) ** 2 < (t.boy * .5 + r) ** 2);
const suda = y => y < -5;
const konSu = (x, z) => { GEMI.dalga.zaman(U.uTime.value); return GEMI.dalga.y(x, z); };
// S basılıyken yaklaşma: zemine yakınsa iniş başlar
// Kuş damların arasındaki dar boşluğa girmesin: çevresindeki en yakın dam bulunur
function konDam(u) { // karede tek nokta denenir: her okuma ekran kartının elindeki işi bitirmesini bekletir; çevre bitince true: dam yoksa boşluğa inilir
  const p = u.p; { const i = u.kdi = ((u.kdi ?? -1) + 1) % 24, s = [2, 4, 6.5][i >> 3], a = (i & 7) * TAU / 8, x = p.x + Math.sin(a) * s, z = p.z + Math.cos(a) * s, y = konYuzey(x, z, p.y + .8); if (y > p.y - 4.4 && y > 0) { u.kx = p.x + Math.sin(a) * (s + .8); u.kz = p.z + Math.cos(a) * (s + .8); u.ky = Math.max(y, konYuzey(u.kx, u.kz, p.y + .8)); u.kdi = -1; return true; } if (i === 23) return true; } return false; }
function konmaBak(u, dt, g) {
  if (!(g.in > 0) || u.fren < .4 || u.irt > 60) { u.kb = 0; u.ky = null; return; }
  const p = u.p; if (u === MARTI && (u.vb = (u.vb || 0) - dt) <= 0) { u.vb = .3; const t = vapurBul(p); if (t && vapuraKon(u, t)) return; }
  if ((u.kb = (u.kb || 0) - dt) <= 0) { u.kb = .2; u.kx = p.x + u.hv.x * .15; u.kz = p.z + u.hv.z * .15; u.ky = konYuzey(u.kx, u.kz, p.y + .8); } // ince çatılar ve kubbeler yükseklik haritasında yoktur: altındaki yüzeye bakılır
  if (u.ky === null) return; const su = suda(u.ky), tb = su ? 0 : u.ky; if (!su && p.y < tb + 1.1) p.y = damp(p.y, tb + 1.1, 16, dt); if (u.hiz > 9) return; if (p.y > tb + 4.6) { if (su || p.y > zemin(p.x, p.z) + 2.2 || !konDam(u)) return; } if (kiyi(p.x, p.z) < 0 && konGemi(p, 6)) return;
  if (su && !u.T.ayak.perde) { if (O.konIst) O.konIst = 0; if (O.t > (O.konmazT || 0)) { O.konmazT = O.t + 12; altyazi(u.T.ad + ' suya konmaz', 'Kıyıya ya da bir dama inin', 4); } return; }
  konBasla(u);
}
// Mezarlıkta kuş mezarların üstüne ya da kabrin avlusuna değil, en yakın yola konar
function konYolda(u) { if (!krcKonmaz(u.kx, u.kz)) return; const q = krcYakinYol(u.kx, u.kz); if (!q) return; u.kx = q[0]; u.kz = q[1]; u.yl = q[2]; u.ky = konYuzey(q[0], q[1], yuk(q[0], q[1]) + 2.4); }
function konBasla(u) { u.yl = null; if (!u.kbz) konYolda(u); u.kbz = u.kb = 0; u.ko = u.kb3 = u.kdr = u.syv = 0; u.vardi = u.yl === null; u.kon = 1; u.kt = 0; u.kv = Math.min(3, u.hiz); u.kb2 = 0; u.tk = u.tkP = u.tkA = u.tkF = 0; u.yw = u.yh = u.yS = u.yH = u.ye = 0; u.kay = null; }
// Belli bir yere kondurur: kuş hedefin ardında, yukarıda belirir, süzülüp iner
function konHedef(u, x, z, bx, bz) { const l = hip(bx - x, bz - z), ix = (bx - x) / l, iz = (bz - z) / l, y = yuk(x, z); u.koy(x - ix * 13, y + 7, z - iz * 13, Math.atan2(-ix, -iz)); u.hiz = 6; u.kx = x; u.kz = z; u.ky = konYuzey(x, z, y + 3); u.kbz = 1; konBasla(u); }
// ── Yürüyüş ── yh hız, yf adım evresi, yw ayağın yere basma payı, ye yerin eğimi, yk önü kapalı
const ADM = { on: new V3(), b: new V3() };
// Önündeki yer: basamağa çıkar, alçak yerden iner; duvar, mezar taşı, su ya da dam kenarı durdurur. Bir seferde tek ölçüm: sırayla yüzey ve önündeki engel
function admBak(u) {
  const p = u.p, k = u.T.olcek / .105, tb = u.ky, t = u.yo = (u.yo || 0) + 1 & 1, m = (.34 + u.yh * .12) * k, eg = krcEngel(p.x + u.il.x * m, p.z + u.il.z * m); if (eg && !krcEngel(p.x, p.z)) return eg;
  if (t || u.yk) { const a = (.26 + u.yh * .10) * k, y = konYuzey(p.x + u.il.x * a, p.z + u.il.z * a, tb + 1.0 * k); if (suda(y)) return 2; if (y - tb > .42 * k) return 1; if (tb - y > .85) return 3; u.ye = damp(u.ye || 0, clamp((y - tb) / a, -.5, .5), 6, .12); u.ky = y; if (t && !u.yk) return 0; } /* önü kapalıysa ışın her seferinde yeniden atılır: açılmadan yürünmez */
  const a = (.42 + u.yh * .20) * k; ADM.b.set(p.x, u.ky + .50 * k, p.z); ADM.on.set(p.x + u.il.x * a, u.ky + .50 * k, p.z + u.il.z * a); return konAcik(ADM.b, ADM.on) ? 0 : 1;
}
function admYuru(u, dt, g, su) {
  const T = u.T, p = u.p, k = Math.sqrt(T.ayak.boy * T.olcek / .18), ist = g.yuru ? (su ? 1.1 : g.kosu ? 2.7 : 1.05) * k * g.yuru : 0, kay = u.kt < 1.3 && !g.yuru; u.yh = damp(u.yh || 0, ist, kay ? 2.4 : ist > u.yh ? 5 : 8, dt); if (u.yh < .03 && !ist) u.yh = 0;
  if (u.yh > 0) {
    if (su) { const x = p.x + u.il.x * .9, z = p.z + u.il.z * .9; if (kiyi(x, z) > -.8) u.yh = 0; else if (Math.random() < dt * 4) DAL.ekle(p.x, p.z, .8, 1.4); }
    else { if ((u.yb = (u.yb || 0) - (u.yk ? 1 : u.yh) * dt) <= 0) { u.yb = .10 + .05 * u.yh; u.yk = admBak(u); }
      if (u.yk) { u.yh = 0; if (g.yuru && O.t > (O.admT || 0)) { O.admT = O.t + 9; altyazi(['', 'Önü kapalı', 'Kıyıya geldi', 'Kenara geldi', 'Burası mezar, yoldan yürüyün', 'Burası kabrin avlusu, önünden yürüyün'][u.yk], DOK.var ? 'Yana dönün ya da kanat düğmesine dokunun' : 'A ve D ile dönün, Boşluk ile havalanın', 2.6); } } }
    p.x += u.il.x * u.yh * dt; p.z += u.il.z * u.yh * dt;
  } else { u.yb = 0; u.ye = damp(u.ye || 0, 0, 3, dt); }
  // adım sıklığı: basan ayak yerde kaymayacak kadar; yerinde dönerken küçük adımlar
  const h = u.yh / T.olcek / T.ayak.boy, don = su ? 0 : Math.abs(g.x), S = Math.min(.95, .42 + h * .09), b = lerp(.64, .42, sat((h - 5) / 9)), f0 = u.yf || 0, f = u.yh > .05 ? h * b / S : don > .1 ? 2.1 * don : 0; u.yS = damp(u.yS || 0, f ? u.yh > .05 ? S : .16 : 0, 9, dt); u.yB = b; u.yH = damp(u.yH || 0, f ? u.yh > .05 ? .30 + .10 * sat(h / 12) : .16 : 0, 9, dt);
  if (f) u.yf = (f0 + f * dt) % 1; else { const q = Math.round(f0 * 2) / 2; u.yf = damp(f0, q, 6, dt) % 1; } // durunca ayaklar yan yana gelir
  if (f && !su && Math.floor(f0 * 2) !== Math.floor(u.yf * 2) && u.yh > .3 && SES?.acik && SES.pat) SES.pat(.05 + .03 * sat(h / 10));
}
// Kuşun altındaki yumuşak gölge: gölge haritası bu kadar küçük bir gövdeyi yerde göstermez
function konGolge(u, su) {
  const m = KNM.gl ??= (() => { const g = new THREE.PlaneGeometry(2, 2).rotateX(-PI / 2), q = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8, uniforms: { uA: { value: 0 } }, vertexShader: 'out vec2 vU;void main(){vU=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'precision highp float;in vec2 vU;uniform float uA;out vec4 oC;void main(){float d=dot(vU,vU);oC=vec4(0.,0.,0.,uA*pow(max(1.-d,0.),1.6));}' })); q.renderOrder = 6; q.frustumCulled = false; SAHNE.add(q); return q; })();
  const h = u.poz.y - u.ky, a = su || u.kon === 0 || O.stil === 1 ? 0 : sat(1.25 - h / 3) * .62, s = u.T.olcek * (1 + h * .35); m.visible = a > .01 && h > -.2; if (!m.visible) return; m.material.uniforms.uA.value = a; const c = 1 / Math.sqrt(1 + (u.ye || 0) ** 2); m.position.set(u.poz.x, u.ky + .035, u.poz.z); m.rotation.set(Math.atan(u.ye || 0), u.yaw, 0, 'YXZ'); m.scale.set(2.3 * s, 1, 4.4 * s * c);
}
// Ayağın basacağı yer yoklanır: önü boşsa (dam kenarı, rıhtım) kuş olduğu yerde durur, altı boşsa sekiz yöne bakılıp dolu yana kayar; hiçbiri dolu değilse aşağıdaki yüzeye iner
function konKenar(u) {
  const p = u.p, k = u.ky, yz = (a, b) => krcMezarVar(p.x + a, p.z + b, .15) ? -99 : konYuzey(p.x + a, p.z + b, k + 1.5), iyi = y => y > k - 1.1 && y < k + .5, y0 = yz(0, 0), y1 = yz(u.il.x * .9, u.il.z * .9); if (iyi(y1)) { u.ky = y1; return; }
  u.kdr = 1; u.kv *= .3; if (iyi(y0)) { u.ky = y0; return; }
  for (const r of [.8, 1.6]) for (let i = 0; i < 8; i++) { const a = u.yaw + PI + (i + 1 >> 1) * (i & 1 ? 1 : -1) * PI / 4, dx = -Math.sin(a) * r, dz = -Math.cos(a) * r, y = yz(dx, dz); if (iyi(y)) { u.kox = dx / .3; u.koz = dz / .3; u.ko = .3; u.ky = y; return; } }
  if (suda(y0) && !u.T.ayak.perde) { u.kon = 3; u.kt = 0; u.hiz = 2; } else { u.ky = Math.max(y0, yuk(p.x, p.z)); u.kb3 = u.kdr = 0; }
}
// Mezarların üstünde inmek isteyen kuş, en yakın yola alçaktan süzülür; varınca true. A ya da D'ye basılırsa uçuşa döner
function yolaSuzul(u, dt, g) {
  const p = u.p, dx = u.kx - p.x, dz = u.kz - p.z, l = hip(dx, dz); if (l < 2.4 || u.kt > 16) { u.vardi = 1; u.kt = 0; u.kv = Math.min(u.kv, 3); return true; }
  if (Math.abs(g.x) > .35 && u.kt > .4) { u.kon = 0; u.hiz = Math.max(u.hiz, 9); u.pv = u.rv = u.fold = 0; O.aski = O.konIst = 0; return false; }
  const a = angDiff(u.yaw, Math.atan2(-dx, -dz)), h = Math.max(yuk(p.x, p.z), yuk(p.x + u.il.x * 6, p.z + u.il.z * 6), u.ky) + 2.8 + Math.min(l * .05, 2); u.yaw += clamp(a * 3, -2.6, 2.6) * dt; u.roll = damp(u.roll, clamp(-a, -.5, .5), 4, dt); u.kv = damp(u.kv, clamp(l * .9, 2.4, 11), 2.2, dt); u.hiz = u.kv * Math.max(.12, Math.cos(a)); u.syv = damp(u.syv || 0, clamp((h - p.y) * 1.8, -5, 6), 5, dt); return false;
}
function konmaAdim(u, dt, g) {
  vapurTasi(u, dt); const T = u.T, K = T.ucus, p = u.p, su = suda(u.ky); u.t += dt; u.kt += dt; u.vurus = u.carpma = 0; u.termal = 0; u.kukre = Math.max(0, u.kukre - dt);
  const tb = su ? konSu(p.x, p.z) - T.olcek * .4 : u.ky, ayak = su ? 0 : u.kay ??= u.e.durY(.24), hy = tb + ayak; let uzan = 0, kap = 0, amp = 0, fold = 1, ay = su ? .05 : T.dur?.[0] ?? .86, fr = 0, pit = T.dur?.[1] ?? .24, vy = 0;
  if (u.ko > 0) { u.ko -= dt; p.x += u.kox * dt; p.z += u.koz * dt; }
  if (u.kon < 3 && g.kanat && u.kt > .25) { u.kon = 3; u.kt = 0; u.hiz = 2; }
  if (u.kon === 1 && u.yl !== null && !u.vardi && !yolaSuzul(u, dt, g)) { amp = .75; fold = 0; ay = .5; fr = .35; pit = .16; vy = u.syv; if (u.kon === 0) return; }
  else if (u.kon === 1) { // iniş: gövde dikleşir, ayaklar uzanır, kanat son anda toplanır
    // yaklaşırken süzülür, son metrelerde gövde dikleşir, kanatlar geriye büyük vurur, bacaklar öne uzanır; birkaç koşar adımla durur
    const d = p.y - hy, s = sat(1 - d / 2.6); amp = lerp(.45, 1, smooth(0, .5, s)); fold = 0; ay = 1; uzan = smooth(.15, .8, s); fr = lerp(.6, 1, s); pit = lerp(.18, .62, smooth(.1, .85, s)) * (1 - .35 * smooth(.45, .05, d)); vy = -clamp(d * 1.9, .62, 7); u.kv = damp(u.kv, su ? .8 : u.kdr ? 0 : 1.7 * smooth(3, .4, d), 2.4, dt);
    if (!su && d > .9) { const x = u.kx - u.il.x * .7, z = u.kz - u.il.z * .7; const l = hip(x - p.x, z - p.z), a = Math.min(1 - Math.exp(-2.6 * dt), 6.5 * dt / Math.max(l, .001)); p.x += (x - p.x) * a; p.z += (z - p.z) * a; if (l > 1.2) vy = Math.max(vy, l > 4 ? -2.2 : -1.4); if (u.yl !== null) { const a = angDiff(u.yaw, u.yl), b = Math.abs(a) > PI / 2 ? angDiff(u.yaw, u.yl + PI) : a; u.yaw += clamp(b, -1, 1) * Math.min(1, 3.4 * dt); } /* yola konan kuş yol boyunca bakar */ } u.hiz = u.kv; if (d < 2.4 && !u.kb2) { u.kb2 = 1; const y = konYuzey(p.x + u.il.x * .3, p.z + u.il.z * .3, p.y + .8); if (su || Math.abs(y - u.ky) < 3) u.ky = y; } // son metrede bir kez daha bakılır
    if (!su && d < .5 && !u.kb3) { u.kb3 = 1; konKenar(u); }
    if (d < .035 || u.kt > 9) { u.kon = 2; u.kt = 0; u.hiz = 0; p.y = hy; vy = 0; u.yb = 0; u.yf = Math.random() < .5 ? .1 : .6; u.yh = su ? .7 : u.kdr ? 0 : Math.max(1.5, u.kv); u.silk = .95 + Math.random() * .3; if (krcMezarVar(p.x, p.z, .1)) { const q = krcYakinYol(p.x, p.z); u.yh = 0; u.ko = .5; u.kox = (q[0] - p.x) / .5; u.koz = (q[1] - p.z) / .5; } /* son adımda mezara değen kuş yola sıçrar */ if (!su) { u.yk = admBak(u); if (u.yk) u.yh = 0; } if (su) { DAL.ekle(p.x, p.z, 1.4, 5); SES?.sicrat(p, .25); } olay('kondu'); birKez('kondu', `${T.ad} kondu`, DOK.var ? `${su ? 'Yüzdürmek' : 'Yürütmek'} için ekranın solunda parmağınızı yukarı kaydırın. Kanat düğmesi havalandırır` : `W ile ${su ? 'yüzer' : 'yürür, Shift ile koşar'}, A ve D ile döner. Boşluk havalandırır`, 6); }
  } else if (u.kon === 2) { if (su && (u.kg = (u.kg || 0) - dt) < 0) { u.kg = .4; if (konGemi(p, 10)) { u.kon = 3; u.kt = 0; u.hiz = 2; } } /* üstüne gemi gelen kuş kalkar */ if (!su && !u.yh && (u.kg = (u.kg || 0) - dt) < 0) { u.kg = 1.6; const y = konYuzey(p.x, p.z, u.ky + (u.gem ? 3 : 1.2)); if (u.gem && y > 3.5 && y < u.ky + 2.6) u.ky = y; /* vapur yakından ayrıntılı gövdeye geçince dam yüksekliği değişir */ else if (y < u.ky - 1) { u.kon = 3; u.kt = 0; u.hiz = 2; } else if (y < u.ky + .4) u.ky = y; else if (u.kn !== IL.kn && !icG(p.x, p.z)) u.ky = Math.max(u.ky, yuk(p.x, p.z)); u.kn = IL.kn; /* altındaki zemin ayrıntılanınca kuş gömülmez */ } /* altındaki tekne giden kuş havada kalmaz */ u.yaw -= g.x * (u.yh > 1.6 ? 1.7 : 2.1) * dt; u.il.set(-Math.sin(u.yaw), 0, -Math.cos(u.yaw)); admYuru(u, dt, g, su); p.y = damp(p.y, hy, su ? 9 : 13, dt); u.hiz = 0;
    // inişten hemen sonra kanatlar açık kalır, koşu bitince toplanır; ardından tüylerini silkeler
    const ac = 1 - smooth(.12, .85, u.kt); kap = 1 - ac; fold = 1 - ac * .85; amp = .55 * (1 - smooth(0, .55, u.kt)); fr = .7 * ac; pit = lerp(pit, .46, ac) - .05 * sat(u.yh / 2); { const q = u.kt - u.silk; if (q > 0 && q < .75) { const e = Math.sin(q / .75 * PI); u.sl = e * Math.sin(q * 58); kap = 1 - .16 * e; } else u.sl = 0; } if (su && Math.abs(g.x) > .2 && Math.random() < dt * 5) DAL.ekle(p.x, p.z, .9, 1.6); }
  else { // havalanış: çömelir, sıçrar, dik yükselir, damların üstüne çıkınca ileri atılır
    const h = zemin(p.x + u.il.x * 7, p.z + u.il.z * 7), a = Math.max(zemin(p.x, p.z), h) + 2.4, ck = su ? 0 : .13, k = sat((u.kt - ck) * 3.4); amp = u.kt < ck ? .3 : 1; fold = 0; ay = sat(1 - (u.kt - ck) * 1.1); fr = .55 * (1 - sat(u.kt - .4)); pit = .55; vy = (3 + 6 * sat(u.kt * 1.4)) * k; u.yaw -= g.x * 1.6 * dt; u.hiz = damp(u.hiz, p.y > a - 1.5 ? 15 : 2.5, 2.6, dt);
    if (p.y > a && u.kt > .7 || u.kt > 5) { u.kon = 0; u.hiz = Math.max(u.hiz, 13); u.pitch = .38; u.pv = 0; u.rv = 0; u.amp = 1; u.fren = 0; u.fold = 0; }
  }
  u.il.set(-Math.sin(u.yaw), 0, -Math.cos(u.yaw)); u.hv.copy(u.il).multiplyScalar(u.hiz); u.hv.y = vy; p.addScaledVector(u.hv, dt); if (u.kon === 1 && p.y < (u.vardi ? hy : yuk(p.x, p.z) + 1.2)) p.y = u.vardi ? hy : yuk(p.x, p.z) + 1.2; if (u.kon === 3 && !su && u.kt < .13) p.y = hy - T.olcek * T.ayak.boy * .34 * Math.sin(sat(u.kt / .13) * PI * .5);
  u.amp = damp(u.amp, amp, amp ? 7 : 5, dt); u.fold = damp(u.fold, fold, fold ? 4.2 : 9, dt); u.fren = damp(u.fren, fr, 5, dt); u.pitch = damp(u.pitch, pit * (su ? .3 : 1), u.kon === 1 ? 6 : 5, dt); const yv = u.kon === 2 && !su ? sat(u.yh / .7) : 0, ev = (u.yf || 0) * TAU; u.roll = damp(u.roll, su && u.kon === 2 ? .05 * Math.sin(u.t * 1.1) : .075 * yv * Math.sin(ev), 10, dt); u.yuk = damp(u.yuk, 1, 4, dt); u.deniz = su; u.irt = p.y - tb;
  if (u.amp > .02) { const f0 = u.faz; u.faz += TAU * (K.cirp[0] + K.cirp[1] * u.amp + .5) * dt; if (u.faz >= TAU) u.faz -= TAU; if (u.amp > .3 && (f0 < .42 || f0 > 5.5) && u.faz >= .42 && u.faz < 2) u.vurus = u.amp; }
  // konmuşken arada başını çevirir, etrafına bakar
  if (u.kon === 2) { if ((u.kbt = (u.kbt || 0) - dt) <= 0) { u.kbt = 1.2 + Math.random() * 2.6; u.kbh = Math.random() < .3 ? 0 : (Math.random() - .5) * 2; u.kbx = (Math.random() - .5) * .5; } } else { u.kbh = 0; u.kbx = 0; }
  u.bakY = damp(u.bakY, clamp((u.kbh || 0) - g.x * .5, -1, 1), 4.5, dt); u.bakX = damp(u.bakX, u.kbx || 0, 4, dt); u.poz.copy(p); u.poz.y += T.olcek * .055 * yv * Math.cos(ev * 2); u.yw = damp(u.yw || 0, su ? 0 : u.kon === 2 ? 1 : u.kon === 3 ? 1 - smooth(.12, .26, u.kt) : 0, u.kon === 2 ? 22 : 30, dt);
  // yem arar gibi eğilme: dururken arada bir ya da S basılıyken
  if (u.kon === 2 && !u.yh && !su) { if ((u.ybt = (u.ybt ?? 5) - dt) < 0) { u.ybt = 5 + Math.random() * 8; u.ygt = 1.1; } } else u.ygt = 0; u.ygt = Math.max(0, (u.ygt || 0) - dt); u.yeg = damp(u.yeg || 0, u.kon === 2 && !u.yh && !su && (u.ygt > 0 || g.in) ? 1 : 0, 6, dt); const eg = u.yeg * (.85 + .15 * Math.sin(u.t * 9)), pt = u.pitch - eg * .42, rl = u.roll + (u.kon === 2 ? (u.sl || 0) * .09 : 0);
  u.e.yon.setFromEuler(_kne.set(pt, u.yaw + yv * .05 * Math.sin(ev), rl)); const cn = u.kukre > 0 ? sat(u.kukre * 2) * (.55 + .45 * Math.sin(u.kukre * 24)) : 0;
  u.e.guncelle(dt, { faz: u.faz, amp: u.amp < .03 ? 0 : u.amp, fold: u.fold, yuk: 1, donus: u.kon === 2 ? 0 : -g.x * .5, dikme: 0, cene: cn, bakY: u.bakY, bakX: u.bakX, ayak: ay, fren: u.fren, hiz: .02 + u.amp, hizMs: u.hiz, kR: 0, kL: 0, kap: u.kon === 2 ? kap : 0, uzan: u.kon === 1 ? uzan : 0, egil: eg, dik: u.dk = damp(u.dk || 0, u.kon === 2 ? su ? .8 : lerp(1, .55, sat((u.yh - 1.2) / 1.5)) : u.kon === 1 ? .35 * uzan : 0, 6, dt), bas: yv ? .20 * yv * Math.sin(ev * 2 + .6) : 0, yer: u.yw > .01 ? { w: u.yw, yv, f: u.yf || 0, S: (u.yS || 0) * T.ayak.boy, h: (u.yH || 0) * T.ayak.boy, b: u.yB || .62, y: u.poz.y - u.ky, eg: u.ye || 0, pit: pt, rol: rl } : null });
  if (u === D) konGolge(u, su); if (!su) u.kay = u.kon === 2 ? damp(u.kay, u.e.durY(pt, yv), 9, dt) : u.e.durY(.3); vapurSakla(u); // ayağın altı tam yüzeye değsin
}
// Menüden "Buraya kon": ziyaretçi başka komut verene ya da kuş konana kadar alçalır
// S'ye bir kez basınca kuş havada durur; W, Boşluk ya da dalış yeniden uçurur
function askiGudum(g) { if (!O.aski) return g; if (D.gemi || D.harita || D.kon || g.kanat || g.dal) { O.aski = 0; return g; } if (g.in) return g; birKez('aski', 'Havada duruyor', 'W ile ileri uçar, S’ye basılı tutunca konar', 4); return { ...g, y: Math.abs(g.y) < .3 ? 0 : g.y * .45, fren: true, bekle: 1 }; }
function konGudum(g) { if (!O.konIst) return g; if (D.gemi || D.harita || D.kon === 2 || g.kanat || g.dal || Math.abs(g.y) > .5) { O.konIst = 0; return g; } return { x: g.x, y: 0, kanat: false, dal: false, fren: true, in: 1 }; }
// ── Konmuş kuşa bakan göz ── kuşun başından kameraya doğru ışın atılır; duvar, ağaç ya da araç araya girerse kamera yükselir
const KGZ = { E: [.30, .56, .84, 1.12, 1.40], ok: [1, 1, 1, 1, 1], i: 0, t: 0, el: 0, n: 0, son: new V3(), y: new V3(), c: null };
function konAcik(b, c) { // b noktasından c noktasına kadar önü açık mı
  if (!KNM.h) return true; const k = KGZ.c ??= new THREE.OrthographicCamera(-.3, .3, .3, -.3, .1, 1), L = [SU.material, KRC.m?.[0].material].filter(Boolean), G0 = [MARTI.e.govde, MARTI.e.zar, GEMI.g], v = G0.map(m => m.visible), rt = R.getRenderTarget(), d = b.distanceTo(c); k.far = d + .5; k.updateProjectionMatrix(); k.layers.mask = KAM.layers.mask; k.position.copy(b); k.up.set(0, 1, 0); if (Math.abs(c.y - b.y) > d * .98) k.up.set(1, 0, 0); k.lookAt(c); k.updateMatrixWorld(true);
  for (const m of L) m.visible = false; for (const m of G0) m.visible = false; R.setRenderTarget(KNM.h); R.setClearColor(0, 1); R.render(SAHNE, k); for (const m of L) m.visible = true; G0.forEach((m, i) => { m.visible = v[i]; });
  fsCiz(KGZ.m ??= fsMat(`out vec4 o;uniform highp sampler2D tD;void main(){float d=1.;for(int i=0;i<4;i++)for(int j=0;j<4;j++)d=min(d,texelFetch(tD,ivec2(i,j),0).r);o=vec4(d>.995?1.:0.);}`, { tD: { value: KNM.h.depthTexture } }), KNM.o); R.readRenderTargetPixels(KNM.o, 0, 0, 1, 1, KNM.b); R.setRenderTarget(rt); return KNM.b[0] > 127;
}
function konBakis(dt, yer) { // yer(e, hedef): e kadar yükselmiş kameranın yeri. Her seferinde bir açı denenir
  const Z = KGZ; if ((Z.t -= dt) <= 0) { if (yer(.3, Z.y).distanceToSquared(Z.son) > .2) { Z.n = 0; Z.son.copy(Z.y); } Z.t = Z.n++ > 5 ? 1.2 : .12; /* bakış değişmiyorsa seyrek bakılır */ const i = Z.i; Z.i = (i + 1) % Z.E.length; const b = _knb.copy(D.poz); b.y += D.T.olcek * .9; Z.ok[i] = i === Z.E.length - 1 || konAcik(b, yer(Z.E[i], Z.y)) ? 1 : 0; }
  let h = 0; while (h < Z.E.length - 1 && !Z.ok[h]) h++; return Z.el = damp(Z.el, Z.E[h], 3.2, dt);
}
const _knb = new V3();
