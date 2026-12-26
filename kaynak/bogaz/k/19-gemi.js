// ─────────────────────────────────────────────────────────────
//  GEMİ: tek sürüş, değişen gövde. Teknenin gövdesi ve sürüşü Karasu'dan; vapur ve saltanat kayığı 19a-gemiler.js'te, yelkenli 19c'de, kadırga ile Suhulet 19d'de
//  ileri = −Z. Tekne boyu ≈ 11 m, uygulamada 1,3 kat
// ─────────────────────────────────────────────────────────────
const GEMI_OLCEK = 1.3;
// Denizin işlemcideki karşılığı: ekran kartındaki aynı spektrumun en güçlü bileşenleri
class Dalga {
  constructor(ok, adet = 72) {
    const N = ok.N, hepsi = [];
    for (let c = 0; c < 2; c++) {
      const d = ok.tayf[c], dk = TAU / ok.L[c];
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
        const q = (j * N + i) * 4, e = d[q] ** 2 + d[q + 1] ** 2 + d[q + 2] ** 2 + d[q + 3] ** 2; if (e < 1e-9) continue;
        const kx = (i < N / 2 ? i : i - N) * dk, kz = (j < N / 2 ? j : j - N) * dk; hepsi.push([e, kx, kz, Math.sqrt(9.81 * Math.hypot(kx, kz)), d[q], d[q + 1], d[q + 2], d[q + 3]]);
      }
    }
    hepsi.sort((a, b) => b[0] - a[0]); this.k = hepsi.slice(0, adet); this.re = new Float64Array(adet); this.im = new Float64Array(adet);
  }
  zaman(t) { this.k.forEach((k, i) => { const c = Math.cos(k[3] * t), s = Math.sin(k[3] * t); this.re[i] = k[4] * c - k[5] * s + k[6] * c + k[7] * s; this.im[i] = k[4] * s + k[5] * c - k[6] * s + k[7] * c; }); }
  y(x, z) { let h = 0; const K = this.k; for (let i = 0; i < K.length; i++) { const f = K[i][1] * x + K[i][2] * z; h += this.re[i] * Math.cos(f) - this.im[i] * Math.sin(f); } return h * lerp(.18, 1, sat(-kiyi(x, z) / 120)); }
}
// gövde boyaları: Karasu'nun malzeme sırasıyla [kırmızı, yeşil, mavi, pürüz, metal]
const GEMI_BOYA = { 0: [.012, .040, .125, .26, .10], 1: [.80, .79, .75, .30, .03], 3: [.80, .79, .74, .36, .04], 4: [.030, .040, .052, .40, .5], 7: [.010, .022, .034, .07, .3], 15: [.235, .115, .050, .62, 0] };
function gemiAgi(ham) {
  const p = GEMI_PAKET, dv = new DataView(ham), P = new Float32Array(p.v * 3), N = new Float32Array(p.v * 3), A = new Float32Array(p.v), I = new Uint16Array(ham, p.v * 10, p.t); let o = 0;
  for (let i = 0; i < p.v; i++) { const x = dv.getInt16(o, true), y = dv.getInt16(o + 2, true), z = dv.getInt16(o + 4, true); o += 6; P[i * 3] = z * p.s; P[i * 3 + 1] = y * p.s; P[i * 3 + 2] = -x * p.s; }
  for (let i = 0; i < p.v; i++) { const x = dv.getInt8(o), y = dv.getInt8(o + 1), z = dv.getInt8(o + 2); o += 3; N[i * 3] = z / 126; N[i * 3 + 1] = y / 126; N[i * 3 + 2] = -x / 126; }
  for (let i = 0; i < p.v; i++) A[i] = dv.getUint8(o++);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('aM', new THREE.BufferAttribute(A, 1)); g.setIndex(new THREE.BufferAttribute(I, 1)); return g;
}
const GEMI_PAKET = {"v":31707,"t":142656,"s":0.0001843719482421875,"m":[[0.005,0.014,0.024,0.32,0.53,0,0,0],[1,0.095,0.002,0.33,0.25,0,0,0],[0.01,0.014,0.017,0.52,0.22,0,0,0],[1,0.863,0.617,0.4,0.34,0,0,0],[0.017,0.022,0.026,0.44,0.63,0,0,0],[0.008,0.011,0.014,0.61,0.1,0,0,0],[0.323,0.392,0.407,0.3,0.84,0,0,0],[0.005,0.02,0.033,0.143,0.64,0,0,0],[0.003,0.005,0.007,0.51,0.4,0,0,0],[1,0.015,0.002,0.52,0.22,3.2,0.048,0.0064],[1,0.413,0.01,0.42,0.33,0,0,0],[1,0.434,0.08,0.52,0.22,3.7,1.6058000000000001,0.29600000000000004],[0.002,1,0.216,0.52,0.22,0.0056,2.8,0.6048],[0.305,0.06,0.021,0.69,0.55,0,0,0],[1,0.913,0.73,0.52,0.22,6,5.478,4.38],[0.191,0.082,0.031,0.86,0,0,0,0]]};
// Tekne: Karasu'nun hazır ağı
function tekneKur(ham, uR) {
  const m = GEMI_PAKET.m.map((q, i) => GEMI_BOYA[i] ? [...GEMI_BOYA[i], ...q.slice(5)] : q), S = GEMI_OLCEK, K = new THREE.Group();
  const mat = malzeme({ side: THREE.DoubleSide, uniforms: { uA: { value: m.map(q => new V4(q[0], q[1], q[2], q[3])) }, uB: { value: m.map(q => new V4(q[4], q[5], q[6], q[7])) } },
    vertexShader: `in float aM;uniform vec4 uA[${m.length}],uB[${m.length}];out vec3 vP,vN,vL;flat out vec4 vA,vB;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vL=position;vN=mat3(modelMatrix)*normal;int i=int(aM+.5);vA=uA[i];vB=uB[i];gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: GL.fragBas + `in vec3 vN,vL;flat in vec4 vA,vB;void main(){GOLGE_CIK vec3 N=normalize(vN),V=normalize(uCam-vP);if(!gl_FrontFacing)N=-N;vec3 al=vA.rgb;float ro=vA.a,me=vB.x;
     float n=texture(tNoise,vL.zy*.9+vL.x*.3).b;al*=.93+.14*n;if(ro>.6&&al.r>al.b*2.){float t=abs(fract(vL.x*5.)-.5);al*=mix(.45,1.,smoothstep(.03,.09,t))*(.8+.4*texture(tNoise,vL.xz*vec2(3.,.35)).r);}
     float is=smoothstep(.25,-.05,vL.y);al*=1.-.35*is;ro=mix(ro,.12,is*.7);
     float sh=golge(vP,N,gl_FragCoord.xy)*bulutGolge(vP);vec3 c=isikla(vP,N,V,al*(1.-me),ro,mix(vec3(.045),max(al,vec3(.02)),me),1.,sh)+vB.yzw*mix(.06,.75,uGece);c+=al*(1.-me)*vec3(1.,.72,.42)*uGece*.16*exp(-max(length(vL-vec3(0.,1.6,1.6))-1.,0.)*.55);oC=vec4(min(c,vec3(60.)),1.);}` });
  const a = katman(new THREE.Mesh(gemiAgi(ham), mat), 0, 1, 2); a.scale.setScalar(S); a.frustumCulled = false; K.add(a);
  bayrakKur(K, uR, 1.55, 2.55 * S, 4.05 * S, .9 * S); K.anten = antenKur(K); return K;
}
const BAYRAK_FRAG = GL.fragBas + `in vec3 vN;in vec2 vQ;void main(){GOLGE_CIK vec3 N=normalize(vN),V=normalize(uCam-vP);if(!gl_FrontFacing)N=-N;float e=fwidth(vQ.x)*.8+.002;float ay=smoothstep(e,-e,length(vQ-vec2(.5,.5))-.25)*smoothstep(-e,e,length(vQ-vec2(.5625,.5))-.2);
       vec2 y=vec2(.8208-vQ.x,vQ.y-.5);float a=atan(y.y,y.x),k=PI*2./5.;a=mod(a+k*.5,k)-k*.5;vec2 q=length(y)*vec2(cos(a),abs(sin(a)));vec2 A=vec2(.125,0.),B=.125*.38197*vec2(cos(PI/5.),sin(PI/5.));vec2 d=B-A,r=q-A;float s=(r.x*d.y-r.y*d.x)/length(d);float yl=smoothstep(e,-e,s);
       vec3 al=mix(vec3(.72,.008,.014),vec3(.88),max(ay,yl));float sh=golge(vP,N,gl_FragCoord.xy)*bulutGolge(vP);vec3 c=isikla(vP,N,V,al,.85,vec3(.03),1.,sh);c+=uKeyCol*al*.10*sh*sat(dot(-N,uKeyDir));oC=vec4(c,1.);}`;
// Kıyıdan görünen dev direğin bayrağı: kumaş büyük olduğu için ağır dalgalanır. y bayrağın üst kenarı
function bayrakDik(x, y, z, boy) {
  const g = new THREE.PlaneGeometry(1.5, 1, 30, 8); g.translate(.75, -.5, 0); g.boundingSphere = new THREE.Sphere(new V3(.75, -.6, 0), 1.2); const f = malzeme({ side: THREE.DoubleSide, vertexShader: `uniform float uTime;out vec3 vP,vN;out vec2 vQ;void main(){vQ=uv*vec2(1.5,1.);float x=position.x,f=x*5.4-uTime*1.7+position.y*.9,a=.085*x;vec3 l=vec3(position.x*(1.-.05*x),position.y-x*x*.10-sin(f*.5+1.)*.02*x,sin(f)*a);vec4 w=modelMatrix*vec4(l,1.);vP=w.xyz;vN=mat3(modelMatrix)*normalize(vec3(-cos(f)*a*5.4,0.,1.));gl_Position=projectionMatrix*viewMatrix*w;}`, fragmentShader: BAYRAK_FRAG });
  const b = katman(new THREE.Mesh(g, f), 0, 1, 2); b.rotation.y = .5; b.scale.setScalar(boy); b.position.set(x + .4, y, z); b.updateMatrixWorld(); SAHNE.add(b); return b;
}
// Türk bayrağı: kıç direğinde, ölçüleri 2983 sayılı kanundaki oranlarla
function bayrakKur(K, uR, boy, y, z, dip) {
  const g = new THREE.PlaneGeometry(1.5, 1, 24, 10); g.translate(.75, 0, 0); const f = malzeme({ side: THREE.DoubleSide, uniforms: { uR }, vertexShader: `uniform float uTime,uR;out vec3 vP,vN;out vec2 vQ;void main(){vQ=uv*vec2(1.5,1.);float x=position.x,f=x*4.2-uTime*(5.+uR*5.),a=.13*x;vec3 l=vec3(position.x*(1.-.03*x),position.y-(1.-uR)*x*x*.16,sin(f)*a);vec4 w=modelMatrix*vec4(l,1.);vP=w.xyz;vN=mat3(modelMatrix)*normalize(vec3(-cos(f)*a*4.2,0.,1.));gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: BAYRAK_FRAG });
  const b = katman(new THREE.Mesh(g, f), 0, 1, 2); b.frustumCulled = false; b.rotation.y = -PI / 2 + .62; b.scale.setScalar(boy); b.position.set(0, y, z); const T = new Teller(); T.ekle([0, dip, z], [0, y + boy * .46, z], .045, [.7, .7, .68]); K.add(b, T.mesh());
}
// Sürüş ayarları, metre ve saniye. sonda: kıyıya bakılan noktalar (baş +), pay: kıyıya payı, don: [en az, eklenen, tam dönüş hızı], otur: dalgaya oturuşun örnek yerleri ve sertliği, kam: kameranın uzaklıkları
const GEMI_TUR = {
  tekne: { ad: 'Tekne', kur: tekneKur, boy: 14.3, trim: .62, iz: 17, cap: 21, turbo: .52, iv: .62, dur: .20, geri: 6, don: [.10, .62, 9], dumen: 4.4, yat: .36, kayma: 1, su: { kic: 6.1, mot: .95, bas: 3.2, en: 2.15, fis: .8 }, sonda: [6.9, 0, -5.7], pay: 7, en: 3.4, yan: 5.5, ust: 0,
    otur: { b: 5.46, k: -4.94, y: 1.95, bk: 1.15, yk: .75, hiz: 1 }, kam: { uz: 23, yuz: 16, y: 2.8, bak: 3.8, il: 11, yil: 4, guv: [0, 6.2, -1.2], foto: 28 } },
};
class Gemi {
  constructor(ham) {
    this.g = new THREE.Group(); this.g.rotation.order = 'YXZ'; this.ham = ham; this.kabuk = {}; this.uR = { value: .6 }; this.kurek = { value: new V4() }; this.kf = 0; this.kg = 0; this.selam = 0;
    SAHNE.add(this.g); this.dalga = new Dalga(OKY); this.gemi = true; this.poz = new V3(); this.p = new V3(); this.hv = new V3(); this.il = new V3(0, 0, -1); this.hiz = 0; this.v = 0; this.yaw = this.pitch = this.roll = 0; this.dumen = 0; this.gaz = 0; this.yat = 0; this.deniz = true; this.irt = 1; this.vurus = this.carpma = this.fold = this.fren = this.kukre = this.termal = 0; this.turbo = 0; this.kopruAlti = 0; this.top = [0, 0, 0]; this.turSec('tekne');
  }
  // gövde ilk seçildiğinde kurulur, sonra saklanır
  turSec(ad) { const T = GEMI_TUR[ad]; if (this.tur === ad) return; for (const k in this.kabuk) this.kabuk[k].visible = k === ad; if (!this.kabuk[ad]) this.g.add(this.kabuk[ad] = T.kur(this.ham, this.uR, this.kurek)); this.tur = ad; this.T = T; this.anten = this.kabuk[ad].anten; this.ilk = true; }
  goster(g) { this.g.visible = g; }
  koy(x, z, yaw, v = 0) { this.p.set(x, 0, z); this.yaw = yaw; this.v = this.hiz = v; this.kac = 0; this.dumen = this.yat = this.pitch = this.roll = 0; this.ilk = true; }
  adim(dt, g) { // g: x dümen (sağ+), y gaz (ileri+), kanat = turbo, fren
    const T = this.T, v = this.v; this.carpma = 0; this.kukre = Math.max(0, this.kukre - dt); this.turbo = damp(this.turbo, g.kanat ? 1 : 0, 2.2, dt); this.fren = damp(this.fren, g.fren ? 1 : 0, 5, dt);
    const gaz = g.kanat ? 1 : clamp(g.y, -1, 1); this.gaz = damp(this.gaz, gaz, 4, dt); const cap = T.cap * (1 + T.turbo * this.turbo) * (T.itis ? T.itis(this, dt, gaz) : 1);
    if (T.yelkenli) yelkenAdim(this, dt, g, gaz); else if (g.fren) this.v = damp(v, 0, 1.5, dt); else if (gaz > .05) this.v = damp(v, cap * gaz, v > cap * gaz ? T.iv * .8 : T.iv, dt); else if (gaz < -.05) this.v = damp(v, v > .5 ? -2 : T.geri * gaz, v > .5 ? T.iv * (T.kayma ? 1.05 : 1.77) : T.iv * 1.3, dt); else this.v = damp(v, 0, T.dur, dt);
    if (T.kurekli) this.kurekAdim(dt, gaz); else if (T.cark) { this.kf = (this.kf - this.v * dt / T.cark + TAU) % TAU; this.kurek.value.x = this.kf; }
    const D = T.don; this.dumen = damp(this.dumen, g.x, T.dumen, dt); const av = Math.abs(this.v), yr = -this.dumen * (D[0] + D[1] * sat(av / D[2])) * (1 - .30 * sat(av / 32)) * (this.v < -.3 ? -1 : 1); this.yaw += yr * dt; this.v -= Math.abs(yr) * av * .10 * dt * Math.sign(this.v); this.yat = damp(this.yat, yr * sat(av / 16) * T.yat + (T.yelkenli ? this.yan : 0), T.kayma ? 3.2 : 1.1, dt);
    this.il.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)); const p = this.p, kc = this.kac = T.kayma ? damp(this.kac || 0, clamp(yr * .40, -.36, .36) * sat(av / 14), 2.6, dt) : 0, vi = this.v * Math.cos(kc), vy0 = this.v * Math.sin(kc); p.x += (this.il.x * vi - this.il.z * vy0) * dt; p.z += (this.il.z * vi + this.il.x * vy0) * dt; // hafif tekne dönüşte dışa savrulur
    // kıyı: burun, orta ve kıç ayrı ayrı bakılır
    const vur = (nx, nz, k) => { p.x += nx * k; p.z += nz * k; const ic = nx * this.il.x + nz * this.il.z, s = this.v * ic; if (s < -1.2) { this.carpma = Math.min(1, -s / 14); this.v *= T.kayma ? -.22 : -.08; } else this.v *= 1 - .8 * dt; const kr = this.il.x * nz - this.il.z * nx; this.yaw -= Math.sign(kr || 1) * dt * .9 * sat(av / 5 + .2) * Math.min(1, 14 / T.boy); };
    for (const q of T.sonda) { const x = p.x + this.il.x * q, z = p.z + this.il.z * q, d = kiyi(x, z) + T.pay; if (d > 0) { const y = kiyiYon(x, z); vur(-Math.cos(y), -Math.sin(y), Math.min(d, 6)); } for (const c of CARP) if (c[3] < 0 && c[4] > 0 && c[5] !== 2) { const dx = x - c[0], dz = z - c[1], r = c[2] + T.en, u = Math.hypot(dx, dz); if (u < r) vur(dx / (u || 1), dz / (u || 1), r - u); }
      // alçak köprü: bacası sığmayan gemi köprüye yanaşınca geri itilir
      for (const k of KOPRULER) { const o = k.y.bul(x, z, 5); if (!o || o.k > -4 || o.y - k.y.kal > T.ust) continue; const m = k.y.oku(o.d), a = x - m.x, b = z - m.z, l = Math.hypot(a, b) || 1; vur(a / l, b / l, Math.min(3, k.y.w / 2 + 5 - Math.abs(o.s))); this.alcak = 1; } }
    for (const t of CN.t) { const dx = p.x - t.x, dz = p.z - t.z; if (dx * dx + dz * dz > (t.boy * .5 + 14 + T.boy * .5) ** 2) continue; const c = Math.cos(t.yon), s = Math.sin(t.yon); for (const q of T.kayma ? [0] : T.sonda) { const X = dx + this.il.x * q, Z = dz + this.il.z * q, a = X * c + Z * s, b = -X * s + Z * c, A = t.boy * .5 + T.yan + .5, B = t.boy * (t.boy > 30 ? .10 : .17) + T.yan, e = Math.hypot(a / A, b / B); if (e < 1) { const na = a / (A * A), nb = b / (B * B), l = Math.hypot(na, nb) || 1, nx = (na * c - nb * s) / l, nz = (na * s + nb * c) / l; vur(nx, nz, Math.min((1 - e) * B, 1.5)); } } }
    if (O.sefer) seferGemi(this, dt, vur);
    // dalgaya oturuş: baş, kıç, sancak, iskele yükseklikleri
    const D0 = this.dalga, W = T.otur; D0.zaman(U.uTime.value); const yx = -this.il.z, yz = this.il.x, h = (a, b) => D0.y(p.x + this.il.x * a + yx * b, p.z + this.il.z * a + yz * b), hb = h(W.b, 0), hk = h(W.k, 0), hr = h(0, W.y), hl = h(0, -W.y), ho = h(0, 0), kay = T.kayma * sat(av / 20), kR = this.ilk ? 1e3 : W.hiz;
    if (T.kayma) this.sekis(dt, (hb + hk + hr + hl + ho) / 5 + .10 + kay * .38 * (T.trim ?? 1), Math.atan2(hb - hk, W.b - W.k) * W.bk + .012 + .085 * kay * (1 - .55 * kay) * (T.trim ?? 1), Math.atan2(hr - hl, 2 * W.y) * W.yk + this.yat, av); this.ilk = false;
    if (!T.kayma) p.y = damp(p.y, (hb + hk + hr + hl + ho) / 5 + T.kayma * .10 + kay * .38, 5.5 * kR, dt), this.pitch = damp(this.pitch, Math.atan2(hb - hk, W.b - W.k) * W.bk + T.kayma * .012 + .075 * kay * (1 - .45 * kay) + this.gaz * .018 * T.kayma, 4.6 * kR, dt), this.roll = damp(this.roll, Math.atan2(hr - hl, 2 * W.y) * W.yk + this.yat, 4.4 * kR, dt);
    this.poz.copy(p); this.g.position.copy(p); this.g.rotation.set(this.pitch, this.yaw, this.roll); this.hiz = Math.abs(this.v); this.hv.set(this.il.x * vi - this.il.z * vy0, 0, this.il.z * vi + this.il.x * vy0); this.uR.value = damp(this.uR.value, sat(.35 + av / 22), 2, dt);
    for (const k of KOPRULER) { const q = k.y.bul(p.x, p.z); if (q && q.k < -4 && Math.abs(q.s) < 9) { this.kopruAlti = 9; this.kopruAd = k.ad; } }
    if (this.anten) this.anten.rotation.y -= dt * TAU / 2.5; T.iz2 ? T.iz2(this, dt, av) : this.iz(dt, av);
  }
  // Hafif teknenin sudaki oynayışı: yaylı oturuş, hızlanınca kalkan burun, dalga sırtından havalanıp suya vurma
  sekis(dt, h, pb, rb, av) {
    if (this.ilk) { this.p.y = this.hy = h; this.pitch = pb; this.roll = rb; this.vy = this.vp = this.vr = this.vh = this.ivme = 0; this.vo = this.v; this.vurma = 0; return; }
    const p = this.p, n = Math.max(1, Math.ceil(dt / .012)), d = dt / n, hiz = this.T.otur.hiz; this.vh = damp(this.vh, clamp((h - this.hy) / Math.max(dt, .004), -6, 6), 14, dt); this.hy = h; this.ivme = damp(this.ivme, clamp((this.v - this.vo) / Math.max(dt, .004), -14, 14), 5, dt); this.vo = this.v; pb += clamp(this.ivme * .014, -.07, .085) * (this.T.trim ?? 1);
    const w = 5.6 * hiz, wp = 5.2 * hiz, wr = 4.8 * hiz; let vur = 0;
    for (let i = 0; i < n; i++) {
      const u = p.y - h, te = sat(1 - (u - .03) / .26), v0 = this.vy - this.vh; if (this.hava && te > .55) { if (v0 < -.45 && this.vb > .45) { vur = sat((-v0 - .2) / 2); this.vb = 0; } this.hava = false; } else if (te < .4) this.hava = true; this.vb = (this.vb || 0) + d;
      this.vy += (te > 0 ? clamp(-w * w * u, -9.8, 46) - 2 * .40 * w * v0 * te : -9.8) * d; p.y += this.vy * d; this.vp += (wp * wp * (pb - this.pitch) * (.25 + .75 * te) - 2 * .46 * wp * this.vp) * d; this.pitch += this.vp * d; this.vr += (wr * wr * (rb - this.roll) - 2 * .50 * wr * this.vr) * d; this.roll += this.vr * d;
    }
    if (p.y < h - .55) { p.y = h - .55; this.vy = Math.max(this.vy, 0); } this.vurma = vur * sat(av / 9);
  }
  // Kürek çekişi: f evresi 0..π suda, π..2π havada. Tekne çekişte ilerler, toparlanışta süzülür
  kurekAdim(dt, gaz) {
    const cek = Math.abs(gaz) > .05, tm = (.36 + .22 * Math.abs(gaz) + .10 * this.turbo) * TAU * (this.T.tempo || 1), f0 = this.kf; this.selam = Math.max(0, this.selam - dt); this.kg = damp(this.kg, cek && !this.selam ? 1 : 0, 2.4, dt); this.kf = (this.kf + dt * tm * (this.kf < PI ? .92 : 1.08) * (this.kg > .04 ? 1 : 0)) % TAU;
    this.vurus = this.kg > .3 && f0 > this.kf ? 1 : 0; if (this.vurus) this.kurekSes = 1; this.v *= 1 + (Math.sin(this.kf) > 0 ? .20 : -.17) * this.kg * dt; this.kurek.value.set(this.kf, this.kg * (gaz < 0 ? -1 : 1), damp(this.kurek.value.z, this.selam > 0 ? 1 : 0, 3, dt), 0);
  }
  // pervane suyu, burundan iki yana açılan dalga ve su perdesi. Ölçüler T.su: kıç, pervane arası, suyun kesildiği yer, yarım en, kuyruk fıskiyesi
  iz(dt, av) {
    if (av < .5) return; const T = this.T, W = T.su, p = this.p, r = () => Math.random() - .5, il = this.il, yx = -il.z, yz = il.x, k = sat(av / 20), m = sat((av - 5) / 12), yon = Math.sign(this.v) || 1, yer = (a, b) => [p.x + il.x * a + yx * b, p.z + il.z * a + yz * b], say = n => { const q = n * dt; return Math.floor(q) + (Math.random() < q % 1 ? 1 : 0); };
    const t = this.izT = (this.izT || 0) + dt, e = W.en / 2.15, bas = lerp(W.bas * 1.5, W.bas * .55, m), hv = this.hv, da = this.hava ? .25 : 1, ic = Math.sign(this.roll) * sat(Math.abs(this.roll) * 3), V = this.vurma || 0;
    for (const s of [-1, 1]) { // iki pervane izi: hızla değişen, birbirinden bağımsız atımlar
      const a = .78 + .30 * Math.sin(t * 9.1 + s * 2) + .26 * Math.sin(t * 23.7 + s), [x, z] = yer(-W.kic * yon, W.mot * s + r() * .5 * e); DAL.ekle(x, z, 1.3 * e, (3 + 8 * k) * da, (3 + 13 * k) * a * da * (av > 21 ? av / 21 : 1));
      const [X, Z] = yer(bas, W.en * .86 * s); DAL.ekle(X, Z, 1.25 * e, 4 + 9 * k, (3 + 15 * k * k + 30 * V) * (.75 + .5 * Math.sin(t * 13.3 + s * 4)));
      const [A, B] = yer(bas - W.kic * .7, (W.en + 1.1 + 1.6 * m) * s); if (m > .15) DAL.ekle(A, B, .8 * e, 0, 5.5 * m * (.5 + .7 * Math.sin(t * 17.9 + s * 3)) * da); // savrulan suyun geri düştüğü şerit
    }
    for (const s of [-1, 1]) {
      const g = (1 + .8 * ic * s) * (.55 + .6 * m) + 2.6 * V; // yatan yan daha çok su atar
      for (let i = say(420 * k * k * g * e); i--;) { const a = bas + .8 - Math.random() * (W.kic * .95 + bas * .4), [x, z] = yer(a, W.en * s * (.94 + .08 * Math.random())), d = (2.6 + 6.5 * k * Math.random()) * (1 + V); PRC.ekle(PR.DAMLA, x, Math.max(.1, p.y - .1), z, hv.x * .62 + yx * s * d + r(), 1 + (3.6 * k + 3 * V) * Math.random(), hv.z * .62 + yz * s * d + r(), .8 + .5 * Math.random(), .009 + .017 * Math.random() ** 2, 0, .35, 9.8, .8); }
      for (let i = say(120 * k * k * g * e); i--;) { const a = bas + .5 - Math.random() * W.kic * .8, [x, z] = yer(a, W.en * s), d = 2.4 + 5 * k * Math.random(); PRC.ekle(PR.SERPINTI, x, Math.max(.05, p.y - .15), z, hv.x * .55 + yx * s * d + r(), .9 + (2.2 * k + 2.6 * V) * Math.random(), hv.z * .55 + yz * s * d + r(), .5 + Math.random() * .5, .20 * e, 1.35, .8, 7, .66 + .3 * k); }
      for (let i = say(190 * k * k * W.fis); i--;) { const [x, z] = yer(-W.kic - .3, W.mot * s + r() * .5); PRC.ekle(PR.DAMLA, x, .15, z, hv.x * (.30 + .25 * Math.random()) + r() * 2.4, (2 + 5 * Math.random()) * k * W.fis, hv.z * (.30 + .25 * Math.random()) + r() * 2.4, .9 + .4 * Math.random(), .010 + .018 * Math.random() ** 2, 0, .3, 9.8, .8); }
      for (let i = say(48 * k); i--;) { const [x, z] = yer(-W.kic - .2, W.mot * s + r() * .9); PRC.ekle(PR.SERPINTI, x, .12, z, hv.x * .28 + r() * 2, .7 + 2.6 * k * Math.random() * W.fis, hv.z * .28 + r() * 2, .5 + Math.random() * .5, .28 * e, 1.3, .8, 8, .6 * k + .12); }
    }
    if (V > .15) { for (let i = 26 * V * e; i-- > 0;) { const s = i % 2 ? 1 : -1, [x, z] = yer(bas + r() * 3, W.en * s), d = 4 + 6 * Math.random(); PRC.ekle(PR.SERPINTI, x, .2, z, hv.x * .6 + yx * s * d, 1.5 + 4 * V * Math.random(), hv.z * .6 + yz * s * d, .6 + .5 * Math.random(), .3 * e, 1.7, .9, 8, .85); } SES?.sicrat(p, .18 + .4 * V); }
  }
}
// açık denizde nokta: verilen konumu kıyıdan en az d metre açığa taşır
function aciga(la, lo, d) { let [x, z] = LL(la, lo); for (let i = 0; i < 40 && kiyi(x, z) > -d; i++) { const y = kiyiYon(x, z), s = Math.min(14, kiyi(x, z) + d + 1); x -= Math.cos(y) * s; z -= Math.sin(y) * s; } return [x, z]; }
const DURAK = [
  { ad: 'Kız Kulesi', lat: 41.0222, lon: 29.0012, d: 60, soz: 'Kız Kulesi', alt: 'Salacak açığında, suyun ortasında. Birinci fener yandı.' },
  { ad: 'Sarayburnu', lat: 41.0168, lon: 28.9915, d: 60, soz: 'Sarayburnu', alt: 'Topkapı Sarayı tam üstünde. İkinci fener yandı.' },
  { ad: 'Karaköy', lat: 41.0234, lon: 28.9815, d: 48, soz: 'Karaköy', alt: 'Tepede Galata Kulesi, 1348. Üçüncü fener yandı.' },
  { ad: 'Dolmabahçe', lat: 41.0372, lon: 29.0020, d: 60, soz: 'Dolmabahçe', alt: 'Sarayın rıhtım kapıları denize açılır. Dördüncü fener yandı.' },
  { ad: 'Ortaköy', lat: 41.0462, lon: 29.0290, d: 50, soz: 'Ortaköy', alt: 'Cami 1856’dan beri tam kıyıda. Beşinci fener yandı.' },
  { ad: 'Rumeli Hisarı', lat: 41.0838, lon: 29.0590, d: 55, soz: 'Rumeli Hisarı', alt: '1452’de, dört beş ayda yapıldı. Altıncı fener yandı.' },
  { ad: 'Anadolu Hisarı', lat: 41.0822, lon: 29.0650, d: 48, soz: 'Anadolu Hisarı', alt: 'Boğaz’ın en dar yeri. Yedi fener de yandı.' },
];
