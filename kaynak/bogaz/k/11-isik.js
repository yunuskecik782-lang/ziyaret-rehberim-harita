// ─────────────────────────────────────────────────────────────
//  GÜN IŞIĞI, AY, GÖLGE HARİTALARI, YANSIMA KAMERASI
// ─────────────────────────────────────────────────────────────
const RAD = PI / 180;
const yonVek = (el, az, v = new V3()) => v.set(Math.sin(az * RAD) * Math.cos(el * RAD), Math.sin(el * RAD), -Math.cos(az * RAD) * Math.cos(el * RAD));
class Isik {
  constructor(atm) {
    this.atm = atm; this.el = 9; this.az = 262; this.ayEl = -20; this.ayAz = 118; this.son = 1e9; this.poz = .2; this.sehir = 0;
    const n = Q.sh; const dt = new THREE.DepthTexture(n * 2, n * 2, THREE.UnsignedIntType); dt.compareFunction = THREE.LessEqualCompare; dt.minFilter = dt.magFilter = THREE.LinearFilter;
    this.rt = new THREE.WebGLRenderTarget(n * 2, n * 2, { format: THREE.RedFormat, type: THREE.UnsignedByteType, depthTexture: dt, depthBuffer: true, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); this.rt.scissorTest = true; U.tShadow.value = this.dt = dt; this.n = n; this.bos = new THREE.DepthTexture(1, 1, THREE.UnsignedIntType); this.bos.compareFunction = THREE.LessEqualCompare; this.bos.needsUpdate = true;
    this.cam = [0, 1, 2].map(() => { const c = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 7000); c.layers.set(1); return c; }); this.r = [58, 430, 2900]; U.uShTex.value.set(...this.r.map(r => 2 * r / n));
    this.B = new M4().set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1); this.kare = 0; this.yc = new THREE.PerspectiveCamera(); this.yc.layers.set(2); this.ilk = true; this.yeni = [false, false];
  }
  guncelle(zorla) {
    const { el, az } = this; yonVek(el, az, U.uSunDir.value); yonVek(this.ayEl, this.ayAz, U.uMoonDir.value);
    const A = this.atm, mu = Math.sin(el * RAD), T = A.gecirgen(.05, mu), f = smooth(-1.6, .6, el), g = smooth(-1.7, -5, el); U.uGece.value = smooth(2.5, -6.5, el);
    const ayG = g * smooth(-1, 6, this.ayEl), Tm = A.gecirgen(.05, Math.max(.02, Math.sin(this.ayEl * RAD)));
    U.uSunCol.value.set(...T).multiplyScalar(GUNES_E * f); A.uE.value.set(GUNES_E, AY_E * smooth(-3, 6, this.ayEl) * smooth(3, -5, el));
    if (el > -1.7) { U.uKeyDir.value.copy(U.uSunDir.value); if (el < .6) { U.uKeyDir.value.y = Math.max(U.uKeyDir.value.y, .0105); U.uKeyDir.value.normalize(); } U.uKeyCol.value.copy(U.uSunCol.value).multiplyScalar(1.3); }
    else { U.uKeyDir.value.copy(U.uMoonDir.value); U.uKeyDir.value.y = Math.max(U.uKeyDir.value.y, .05); U.uKeyDir.value.normalize(); U.uKeyCol.value.set(Tm[0] * .86, Tm[1] * .95, Tm[2] * 1.15).multiplyScalar(AY_E * 3.4 * ayG); }
    const Tb = A.gecirgen(1.1, mu), fb = smooth(-2.6, .2, el), Tc = A.gecirgen(8, mu), fc = smooth(-5.5, -1, el);
    U.uCloudCol.value.set(...Tb).multiplyScalar(GUNES_E * fb); if (el < -1.7) { const k = AY_E * 1.5 * ayG; U.uCloudCol.value.x += Tm[0] * k * .9; U.uCloudCol.value.y += Tm[1] * k; U.uCloudCol.value.z += Tm[2] * k * 1.2; }
    U.uCirrusCol.value.set(...Tc).multiplyScalar(GUNES_E * fc);
    const s = this.sehir * U.uGece.value; A.uSehir.value.set(.0017 * s, .0013 * s, .0012 * s);
    this.poz = Math.exp(lerp(Math.log(lerp(.36, .17, smooth(2, 25, el))), Math.log(8.4), smooth(2.4, -5.4, el)));
    this.poz *= HAVA.poz; U.uKeyCol.value.multiplyScalar(HAVA.isik); U.uCloudCol.value.multiplyScalar(1 - .35 * HAVA.kapali);
    const im = Math.abs(el - this.son) > .03 || zorla || this.sonS !== this.sehir; if (im) { A.guncelle(); this.son = el; this.sonS = this.sehir; } return im;
  }
  // esnek: yukarıdan bakarken alan kameranın yüksekliğini basamak basamak izler; yalnız alanı değişen gölge yenilenir, uzak gölge sırasını bekler
  menzil(a, b, esnek) {
    [a, b].forEach((e, i) => { const r = this.r[i]; if (esnek ? e <= r && e > r * .78 : e === r) return; this.r[i] = esnek && e > r ? e * 1.12 : e; this.yeni[i] = true; U.uShTex.value.setComponent(i, 2 * this.r[i] / this.n); });
  }
  golgeler(odak, cam, goz = cam.position) {
    this.kare++; U.uGecis.value = 1; U.tShadow.value = this.bos; const d = U.uKeyDir.value, ileri = new V3(); cam.getWorldDirection(ileri); ileri.y = 0; ileri.normalize(); const n = this.n;
    const ozSah = SAHNE.matrixWorldAutoUpdate; const gece = U.uGece.value > .5 ? 2 : 1; /* ay gölgesi soluktur, gece yarı sıklıkta yenilenir */ const ac = R.autoClear; R.autoClear = true; const yu = O.tarih?.yu && !this.ilk && !this.yeni[0] && !this.yeni[1], f = this.f ??= [], ye = this.yeni; const uzakta = kare % (8 * gece * (AYAR.yuk > 1 ? 3 : AYAR.yuk ? 2 : 1)) === 2; // uzak gölge en ağır geçiştir; orta gölge ve su yansıması başka karelere düşer
    for (let i = 0; i < 3; i++) {
      if (yu) { if (i ? !(this.kare & 1) || f.k === this.kare || f[i]?.dot(ileri) > .97 - i * .03 && this.kare % (i * 24) !== i * 12 - 11 : this.kare & 1) continue; if (i) f.k = this.kare; } // yürürken kamera yavaştır: yakın gölge iki karede bir, uzaktakiler dönünce ya da arada bir yenilenir
      else if (i === 2 && !this.ilk && !uzakta) continue; else if (i === 1 && !this.ilk && !ye[1] && (kaliteNo === 1 ? kare - this.orta < 3 * gece * (AYAR.yuk ? 2 : 1) || uzakta : uzakta || kare % ([4, 3, 2, 2][kaliteNo] * gece * (AYAR.yuk ? 2 : 1)))) continue; else if (!i && (gece > 1 || AYAR.yuk > 2) && !this.ilk && !ye[0] && this.kare & 1) continue;
      if (i === 1) this.orta = kare; if (i === 2) this.uzK = kare; const c = this.cam[i], r = this.r[i], m = i === 0 ? odak.clone() : goz.clone().addScaledVector(ileri, r * .72); if (i) m.y = i === 1 ? clamp(m.y, 0, 400) : 60;
      c.left = c.bottom = -r; c.right = c.top = r; c.position.copy(d); c.up.set(0, Math.abs(d.y) > .98 ? 0 : 1, Math.abs(d.y) > .98 ? 1 : 0); c.lookAt(0, 0, 0); c.updateMatrixWorld();
      const q = c.quaternion.clone().invert(), p = m.applyQuaternion(q), t = 2 * r / n; p.x = Math.round(p.x / t) * t; p.y = Math.round(p.y / t) * t; p.applyQuaternion(c.quaternion); c.position.copy(p).addScaledVector(d, 3200); c.updateProjectionMatrix(); c.updateMatrixWorld();
      const ox = i === 1 ? n : 0, oy = i === 2 ? n : 0; this.rt.viewport.set(ox, oy, n, n); this.rt.scissor.set(ox, oy, n, n); R.setRenderTarget(this.rt); if (!i) golgeKis(odak, 1); R.render(SAHNE, c); if (!i) golgeKis(odak, 0); f[i] = ileri.clone();
      U.uShM.value[i].copy(this.B).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    } this.ilk = ye[0] = ye[1] = false; U.uGecis.value = 0; U.tShadow.value = this.dt; R.autoClear = ac;
  }
  // Yansımada suyun altı, yakın kesme düzlemi su yüzeyine yatırılarak atılır (Lengyel, eğik yakın düzlem); gölgelendiricide piksel atmak ekran kartının gizli yüzey elemesini kapatır
  suKes(y) {
    const p = this.kp || (this.kp = [new THREE.Object3D(), new V4(), new V4()]), n = new V3(0, 1, 0).transformDirection(y.matrixWorldInverse), o = new V3(0, -.15, 0).applyMatrix4(y.matrixWorldInverse), k = p[1].set(n.x, n.y, n.z, -o.dot(n)), e = y.projectionMatrix.elements, q = p[2];
    q.set((Math.sign(k.x) + e[8]) / e[0], (Math.sign(k.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); k.multiplyScalar(2 / k.dot(q)); e[2] = k.x; e[6] = k.y; e[10] = k.z + 1; e[14] = k.w;
  }
  // Çok zorlanan cihazda yansıma kapanır: boş harita, denizin gökyüzünü yansıtması demektir
  yansimaSil(rt) { R.setRenderTarget(rt); R.setClearColor(0, 0); R.clear(); }
  yansit(cam, rt, su) {
    const y = this.yc; y.projectionMatrix.copy(cam.projectionMatrix); y.projectionMatrixInverse.copy(cam.projectionMatrixInverse); const f = new V3(); cam.getWorldDirection(f); const u = new V3(0, 1, 0).applyQuaternion(cam.quaternion);
    y.position.set(cam.position.x, -cam.position.y, cam.position.z); y.up.set(-u.x, u.y, -u.z); y.lookAt(y.position.x + f.x, y.position.y - f.y, y.position.z + f.z); y.updateMatrixWorld();
    su.uYM.value.copy(this.B).multiply(y.projectionMatrix).multiply(y.matrixWorldInverse); U.uGecis.value = 2; this.suKes(y); R.setRenderTarget(rt); R.setClearColor(0, 0); R.render(SAHNE, y); U.uGecis.value = 0; su.tYans.value = rt.texture;
  }
}
