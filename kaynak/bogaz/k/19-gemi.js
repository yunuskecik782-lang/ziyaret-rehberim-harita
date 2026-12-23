// ─────────────────────────────────────────────────────────────
//  GEMİ: Karasu'daki teknenin gövdesi ve sürüşü, Boğaz'ın dalgasına ve ölçeğine uyarlandı
//  ileri = −Z. Tekne boyu ≈ 11 m, uygulamada 1,3 kat
// ─────────────────────────────────────────────────────────────
const GEMI_OLCEK = 1.3;
// Denizin işlemcideki karşılığı: ekran kartındaki aynı spektrumun en güçlü bileşenleri
class Dalga {
  constructor(ok, adet = 72) {
    const N = ok.N, hepsi = [];
    for (let c = 0; c < 2; c++) {
      const d = ok.h0[c].image.data, dk = TAU / ok.L[c];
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
class Gemi {
  constructor(ham) {
    const m = GEMI_PAKET.m.map((q, i) => GEMI_BOYA[i] ? [...GEMI_BOYA[i], ...q.slice(5)] : q), S = GEMI_OLCEK; this.g = new THREE.Group(); this.g.rotation.order = 'YXZ';
    const mat = malzeme({ side: THREE.DoubleSide, uniforms: { uA: { value: m.map(q => new V4(q[0], q[1], q[2], q[3])) }, uB: { value: m.map(q => new V4(q[4], q[5], q[6], q[7])) } },
      vertexShader: `in float aM;uniform vec4 uA[${m.length}],uB[${m.length}];out vec3 vP,vN,vL;flat out vec4 vA,vB;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vL=position;vN=mat3(modelMatrix)*normal;int i=int(aM+.5);vA=uA[i];vB=uB[i];gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: GL.fragBas + `in vec3 vN,vL;flat in vec4 vA,vB;void main(){GOLGE_CIK vec3 N=normalize(vN),V=normalize(uCam-vP);if(!gl_FrontFacing)N=-N;vec3 al=vA.rgb;float ro=vA.a,me=vB.x;
       float n=texture(tNoise,vL.zy*.9+vL.x*.3).b;al*=.93+.14*n;if(ro>.6&&al.r>al.b*2.){float t=abs(fract(vL.x*5.)-.5);al*=mix(.45,1.,smoothstep(.03,.09,t))*(.8+.4*texture(tNoise,vL.xz*vec2(3.,.35)).r);}
       float is=smoothstep(.25,-.05,vL.y);al*=1.-.35*is;ro=mix(ro,.12,is*.7);
       float sh=golge(vP,N,gl_FragCoord.xy)*bulutGolge(vP);vec3 c=isikla(vP,N,V,al*(1.-me),ro,mix(vec3(.045),max(al,vec3(.02)),me),1.,sh)+vB.yzw*mix(.06,.75,uGece);c+=al*(1.-me)*vec3(1.,.72,.42)*uGece*.16*exp(-max(length(vL-vec3(0.,1.6,1.6))-1.,0.)*.55);oC=vec4(min(c,vec3(60.)),1.);}` });
    const a = katman(new THREE.Mesh(gemiAgi(ham), mat), 0, 1, 2); a.scale.setScalar(S); a.frustumCulled = false; this.g.add(a);
    // Türk bayrağı: kıç direğinde, ölçüleri 2983 sayılı kanundaki oranlarla
    { const g = new THREE.PlaneGeometry(1.5, 1, 24, 10); g.translate(.75, 0, 0); const f = malzeme({ side: THREE.DoubleSide, uniforms: { uR: this.uR = { value: .6 } }, vertexShader: `uniform float uTime,uR;out vec3 vP,vN;out vec2 vQ;void main(){vQ=uv*vec2(1.5,1.);float x=position.x,f=x*4.2-uTime*(5.+uR*5.),a=.13*x;vec3 l=vec3(position.x*(1.-.03*x),position.y-(1.-uR)*x*x*.16,sin(f)*a);vec4 w=modelMatrix*vec4(l,1.);vP=w.xyz;vN=mat3(modelMatrix)*normalize(vec3(-cos(f)*a*4.2,0.,1.));gl_Position=projectionMatrix*viewMatrix*w;}`,
        fragmentShader: GL.fragBas + `in vec3 vN;in vec2 vQ;void main(){GOLGE_CIK vec3 N=normalize(vN),V=normalize(uCam-vP);if(!gl_FrontFacing)N=-N;float e=fwidth(vQ.x)*.8+.002;float ay=smoothstep(e,-e,length(vQ-vec2(.5,.5))-.25)*smoothstep(-e,e,length(vQ-vec2(.5625,.5))-.2);
         vec2 y=vec2(.8208-vQ.x,vQ.y-.5);float a=atan(y.y,y.x),k=PI*2./5.;a=mod(a+k*.5,k)-k*.5;vec2 q=length(y)*vec2(cos(a),abs(sin(a)));vec2 A=vec2(.125,0.),B=.125*.38197*vec2(cos(PI/5.),sin(PI/5.));vec2 d=B-A,r=q-A;float s=(r.x*d.y-r.y*d.x)/length(d);float yl=smoothstep(e,-e,s);
         vec3 al=mix(vec3(.72,.008,.014),vec3(.88),max(ay,yl));float sh=golge(vP,N,gl_FragCoord.xy)*bulutGolge(vP);vec3 c=isikla(vP,N,V,al,.85,vec3(.03),1.,sh);c+=uKeyCol*al*.10*sh*sat(dot(-N,uKeyDir));oC=vec4(c,1.);}` });
      const b = katman(new THREE.Mesh(g, f), 0, 1, 2); b.frustumCulled = false; b.rotation.y = -PI / 2 + .62; b.scale.setScalar(1.55); b.position.set(0, 2.55 * S, 4.05 * S); const T = new Teller(); T.ekle([0, .9 * S, 4.05 * S], [0, 3.1 * S, 4.05 * S], .045, [.7, .7, .68]); this.g.add(b, T.mesh()); }
    this.anten = antenKur(this.g); SAHNE.add(this.g); this.dalga = new Dalga(OKY); this.gemi = true; this.poz = new V3(); this.p = new V3(); this.hv = new V3(); this.il = new V3(0, 0, -1); this.hiz = 0; this.v = 0; this.yaw = this.pitch = this.roll = 0; this.dumen = 0; this.gaz = 0; this.yat = 0; this.deniz = true; this.irt = 1; this.vurus = this.carpma = this.fold = this.fren = this.kukre = this.termal = 0; this.turbo = 0; this.kopruAlti = 0; this.top = [0, 0, 0];
  }
  goster(g) { this.g.visible = g; }
  koy(x, z, yaw, v = 0) { this.p.set(x, 0, z); this.yaw = yaw; this.v = this.hiz = v; this.dumen = this.yat = this.pitch = this.roll = 0; this.ilk = true; }
  adim(dt, g) { // g: x dümen (sağ+), y gaz (ileri+), kanat = turbo, fren
    const v = this.v, CAP = 21; this.carpma = 0; this.kukre = Math.max(0, this.kukre - dt); this.turbo = damp(this.turbo, g.kanat ? 1 : 0, 2.2, dt); this.fren = damp(this.fren, g.fren ? 1 : 0, 5, dt);
    const gaz = g.kanat ? 1 : clamp(g.y, -1, 1); this.gaz = damp(this.gaz, gaz, 4, dt); const cap = CAP * (1 + .52 * this.turbo);
    if (g.fren) this.v = damp(v, 0, 1.5, dt); else if (gaz > .05) this.v = damp(v, cap * gaz, v > cap * gaz ? .5 : .62, dt); else if (gaz < -.05) this.v = damp(v, v > .5 ? -2 : -6 * -gaz, v > .5 ? 1.1 : .8, dt); else this.v = damp(v, 0, .20, dt);
    this.dumen = damp(this.dumen, g.x, 4.4, dt); const av = Math.abs(this.v), yr = -this.dumen * (.10 + .62 * sat(av / 9)) * (1 - .30 * sat(av / 32)) * (this.v < -.3 ? -1 : 1); this.yaw += yr * dt; this.v -= Math.abs(yr) * av * .10 * dt * Math.sign(this.v); this.yat = damp(this.yat, yr * sat(av / 16) * .36, 3.2, dt);
    this.il.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)); const p = this.p, S = GEMI_OLCEK; p.x += this.il.x * this.v * dt; p.z += this.il.z * this.v * dt;
    // kıyı: burun, orta ve kıç ayrı ayrı bakılır
    const vur = (nx, nz, k) => { p.x += nx * k; p.z += nz * k; const ic = nx * this.il.x + nz * this.il.z, s = this.v * ic; if (s < -1.2) { this.carpma = Math.min(1, -s / 14); this.v *= -.22; } else this.v *= 1 - .8 * dt; const kr = this.il.x * nz - this.il.z * nx; this.yaw -= Math.sign(kr || 1) * dt * .9 * sat(av / 5 + .2); };
    for (const q of [5.3, 0, -4.4]) { const x = p.x + this.il.x * q * S, z = p.z + this.il.z * q * S, d = kiyi(x, z) + 7; if (d > 0) { const y = kiyiYon(x, z); vur(-Math.cos(y), -Math.sin(y), Math.min(d, 6)); } for (const c of CARP) if (c[3] < 0 && c[4] > 0) { const dx = x - c[0], dz = z - c[1], r = c[2] + 3.4, u = Math.hypot(dx, dz); if (u < r) vur(dx / (u || 1), dz / (u || 1), r - u); } }
    for (const t of CN.t) { const dx = p.x - t.x, dz = p.z - t.z; if (dx * dx + dz * dz > (t.boy * .5 + 14) ** 2) continue; const c = Math.cos(t.yon), s = Math.sin(t.yon), a = dx * c + dz * s, b = -dx * s + dz * c, A = t.boy * .5 + 6, B = t.boy * (t.boy > 30 ? .10 : .17) + 5.5, e = Math.hypot(a / A, b / B); if (e < 1) { const na = a / (A * A), nb = b / (B * B), l = Math.hypot(na, nb) || 1, nx = (na * c - nb * s) / l, nz = (na * s + nb * c) / l; vur(nx, nz, Math.min((1 - e) * B, 1.5)); } }
    // dalgaya oturuş: baş, kıç, sancak, iskele yükseklikleri
    const D0 = this.dalga; D0.zaman(U.uTime.value); const yx = -this.il.z, yz = this.il.x, h = (a, b) => D0.y(p.x + this.il.x * a * S + yx * b * S, p.z + this.il.z * a * S + yz * b * S), hb = h(4.2, 0), hk = h(-3.8, 0), hr = h(0, 1.5), hl = h(0, -1.5), ho = h(0, 0), kay = sat(av / 20), kR = this.ilk ? 1e3 : 1; this.ilk = false;
    p.y = damp(p.y, (hb + hk + hr + hl + ho) / 5 + .10 + kay * .38, 5.5 * kR, dt); this.pitch = damp(this.pitch, Math.atan2(hb - hk, 8 * S) * 1.15 + .012 + .075 * kay * (1 - .45 * kay) + this.gaz * .018, 4.6 * kR, dt); this.roll = damp(this.roll, Math.atan2(hr - hl, 3 * S) * .75 + this.yat, 4.4 * kR, dt);
    this.poz.copy(p); this.g.position.copy(p); this.g.rotation.set(this.pitch, this.yaw, this.roll); this.hiz = Math.abs(this.v); this.hv.copy(this.il).multiplyScalar(this.v); this.uR.value = damp(this.uR.value, sat(.35 + av / 22), 2, dt);
    for (const k of [YER.kopru1, YER.kopru2]) { const o = k.sonuc, a = o.pt(0, 0, 0), b = o.pt(1, 0, 0), ux = (b[0] - a[0]) / o.S, uz = (b[2] - a[2]) / o.S, rx = p.x - a[0], rz = p.z - a[2], t = (rx * ux + rz * uz) / o.S, s = -rx * uz + rz * ux; if (t > 0 && t < 1 && Math.abs(s) < 9) this.kopruAlti = 9; }
    this.anten.rotation.y -= dt * TAU / 2.5; this.iz(dt, av, hb);
  }
  iz(dt, av, hb) { // pruva dalgası, kıç köpüğü, serpinti
    if (av < .6) return; const S = GEMI_OLCEK, p = this.p, r = () => Math.random() - .5, il = this.il, yx = -il.z, yz = il.x, k = sat(av / 20), yer = (a, b) => [p.x + il.x * a * S + yx * b * S, p.z + il.z * a * S + yz * b * S];
    { const [x, z] = yer(-4.6 * Math.sign(this.v), 0); DAL.ekle(x, z, 2.5, 5 + 12 * k); } for (const s of [-1, 1]) { const [x, z] = yer(2.6, 1.7 * s); DAL.ekle(x, z, 1.7, 4 + 9 * k); }
    const carp = sat((hb - p.y + .3) * 1.2), say = n => { let q = n * dt; q = Math.floor(q) + (Math.random() < q % 1 ? 1 : 0); return q; };
    for (const s of [-1, 1]) { for (let i = say((46 + 90 * carp) * k * k); i--;) { const a = lerp(3.6, .8, Math.random()), [x, z] = yer(a, (1.2 + .5 * (1 - a / 4)) * s), d = 3 + 6 * k * Math.random(); PRC.ekle(PR.SERPINTI, x, p.y + .4, z, this.hv.x * .55 + yx * s * d + r() * 2, 1.2 + 3.4 * k * Math.random() + 2.5 * carp, this.hv.z * .55 + yz * s * d + r() * 2, .6 + Math.random() * .7, .32, 1.9, 1.2, 6, .55 + .4 * k); } for (let i = say(70 * k * k); i--;) { const [x, z] = yer(3 * Math.random() + .5, 1.45 * s), d = 4 + 8 * k * Math.random(); PRC.ekle(PR.DAMLA, x, p.y + .4, z, this.hv.x * .7 + yx * s * d, 2 + 5 * k * Math.random(), this.hv.z * .7 + yz * s * d, 1, .03 + .03 * Math.random(), 0, .25, 9.8, 1); } }
    for (let i = say(60 * k); i--;) { const [x, z] = yer(-4.7, r() * 1.7); PRC.ekle(PR.SERPINTI, x, p.y + .15, z, this.hv.x * .15 + r() * 4, 1 + 3.2 * k * Math.random(), this.hv.z * .15 + r() * 4, .7 + Math.random() * .8, .4, 2.2, 1.2, 5, .6 * k + .15); }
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
  { ad: 'Rumeli Hisarı', lat: 41.0838, lon: 29.0590, d: 55, soz: 'Rumeli Hisarı', alt: '1452’de, dört ayda yapıldı. Altıncı fener yandı.' },
  { ad: 'Anadolu Hisarı', lat: 41.0822, lon: 29.0650, d: 48, soz: 'Anadolu Hisarı', alt: 'Boğaz’ın en dar yeri. Yedi fener de yandı.' },
];
