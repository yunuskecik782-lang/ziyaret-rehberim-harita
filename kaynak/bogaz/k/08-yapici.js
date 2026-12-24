// ─────────────────────────────────────────────────────────────
//  YAPICI: simge yapıları, tekneleri kuran küçük mimari dil
// ─────────────────────────────────────────────────────────────
const MZ = { TAS: 0, KURSUN: 1, ALTIN: 2, KEMER: 3, CAM: 4, ISIK: 5, CELIK: 6, YOL: 7, KIREMIT: 8, ALEV: 9, PENCERE: 10, BOYA: 11, SOFRA: 26, YAPRAK: 27, YELKEN: 28 };
class Yapici {
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; this.M = new M4(); this.N = new M4(); this.y = []; this.f = 0; this.k = null; this.h = []; }
  yer(x, y, z, r = 0, s = 1) { this.y.push(this.M.clone()); this.M.multiply(new M4().compose(new V3(x, y, z), new Quat().setFromAxisAngle(new V3(0, 1, 0), r), new V3(s, s, s))); return this; }
  geri() { this.M.copy(this.y.pop()); return this; }
  tri(a, b, c, na, nb, nc, renk, m, ua, ub, uc) {
    const v = new V3(), T = (q, w) => { v.set(q[0], q[1], q[2]).applyMatrix4(this.M); this.p.push(v.x, v.y, v.z); v.set(w[0], w[1], w[2]).transformDirection(this.M); this.n.push(v.x, v.y, v.z); this.c.push(renk[0], renk[1], renk[2]); };
    T(a, na); T(b, nb); T(c, nc); if (this.k) for (let i = 0; i < 3; i++) this.h.push(...this.k); this.u.push(ua[0], ua[1], m, this.f, ub[0], ub[1], m, this.f, uc[0], uc[1], m, this.f);
  }
  dort(a, b, c, d, renk, m = 0, w, h) { const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [d[0] - a[0], d[1] - a[1], d[2] - a[2]]; let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]; const l = Math.hypot(...n) || 1; n = n.map(x => x / l); w ??= Math.hypot(...e1); h ??= Math.hypot(...e2); this.tri(a, b, c, n, n, n, renk, m, [0, 0], [w, 0], [w, h]); this.tri(a, c, d, n, n, n, renk, m, [0, 0], [w, h], [0, h]); return this; }
  kutu(x, y, z, sx, sy, sz, renk, m = 0, mu) { // taban ortası (x,y,z)
    const a = x - sx / 2, b = x + sx / 2, c = z - sz / 2, d = z + sz / 2, e = y, f = y + sy; mu ??= m;
    this.dort([a, e, d], [b, e, d], [b, f, d], [a, f, d], renk, m); this.dort([b, e, c], [a, e, c], [a, f, c], [b, f, c], renk, m); this.dort([b, e, d], [b, e, c], [b, f, c], [b, f, d], renk, m); this.dort([a, e, c], [a, e, d], [a, f, d], [a, f, c], renk, m); this.dort([a, f, d], [b, f, d], [b, f, c], [a, f, c], renk, mu === m && m === MZ.KEMER ? 0 : mu); this.dort([a, e, c], [b, e, c], [b, e, d], [a, e, d], renk, 0); return this; }
  torna(x, y, z, pr, seg, renk, m = 0, o = {}) { // profil döndürme; o.duz: düz yüzeyli, o.a0..a1: açı aralığı
    const a0 = o.a0 ?? 0, a1 = o.a1 ?? TAU; let boy = 0;
    for (let i = 0; i + 1 < pr.length; i++) { const [r0, h0] = pr[i], [r1, h1] = pr[i + 1], dr = r1 - r0, dh = h1 - h0, l = Math.hypot(dr, dh); if (l < 1e-6) continue; const ny = -dr / l, nr = dh / l;
      let n0 = [nr, ny], n1 = [nr, ny]; if (o.yum) { const P = pr[i - 1], S = pr[i + 2]; const f = (a, b) => { const q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / q, -(b[0] - a[0]) / q]; }; if (P) { const g = f(P, pr[i]); n0 = [n0[0] + g[0], n0[1] + g[1]]; const L = Math.hypot(...n0) || 1; n0 = n0.map(q => q / L); } if (S) { const g = f(pr[i + 1], S); n1 = [n1[0] + g[0], n1[1] + g[1]]; const L = Math.hypot(...n1) || 1; n1 = n1.map(q => q / L); } }
      for (let k = 0; k < seg; k++) { const t0 = a0 + (a1 - a0) * k / seg, t1 = a0 + (a1 - a0) * (k + 1) / seg, tm = (t0 + t1) / 2; const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1), C0 = o.duz ? Math.cos(tm) : c0, S0 = o.duz ? Math.sin(tm) : s0, C1 = o.duz ? C0 : c1, S1 = o.duz ? S0 : s1; const R = Math.max(r0, r1);
        const A = [x + r0 * c0, y + h0, z + r0 * s0], B = [x + r0 * c1, y + h0, z + r0 * s1], C = [x + r1 * c1, y + h1, z + r1 * s1], D = [x + r1 * c0, y + h1, z + r1 * s0]; const uA = [R * t0, boy], uB = [R * t1, boy], uC = [R * t1, boy + l], uD = [R * t0, boy + l]; const nA = [C0 * n0[0], n0[1], S0 * n0[0]], nB = [C1 * n0[0], n0[1], S1 * n0[0]], nC = [C1 * n1[0], n1[1], S1 * n1[0]], nD = [C0 * n1[0], n1[1], S0 * n1[0]];
        if (r0 > 1e-4) this.tri(B, A, D, nB, nA, nD, renk, m, uB, uA, uD); if (r1 > 1e-4) this.tri(B, D, C, nB, nD, nC, renk, m, uB, uD, uC); } boy += l; } return this; }
  silindir(x, y, z, r0, r1, h, seg, renk, m = 0, o = {}) { return this.torna(x, y, z, [[r0, 0], [r1, h], [0, h]], seg, renk, m, o); }
  kubbe(x, y, z, r, yk = .8, seg = 28, m = MZ.KURSUN, renk = [.30, .33, .37], o = {}) { const pr = []; for (let i = 0; i <= 9; i++) { const t = i / 9 * PI / 2; pr.push([Math.cos(t) * r, Math.sin(t) * r * yk]); } return this.torna(x, y, z, pr, seg, renk, m, { yum: true, ...o }); }
  alem(x, y, z, s = 1) { this.torna(x, y, z, [[.14 * s, 0], [.14 * s, .8 * s], [.42 * s, 1.2 * s], [.14 * s, 1.6 * s], [.12 * s, 2 * s], [.3 * s, 2.3 * s], [.08 * s, 2.6 * s], [.05 * s, 3.6 * s]], 6, [.9, .62, .2], MZ.ALTIN, { yum: true }); return this.torna(x, y + 3.6 * s, z, [[.05 * s, 0], [.42 * s, .3 * s], [.42 * s, .5 * s], [0, .9 * s]], 6, [.9, .62, .2], MZ.ALTIN); }
  kirma(x, y, z, sx, sz, h, renk = [.36, .13, .07], m = MZ.KIREMIT, sac = .8) { sx += sac * 2; sz += sac * 2; const a = sx / 2, b = sz / 2; if (sx >= sz) { const r = a - b; this.dort([x - a, y, z + b], [x + a, y, z + b], [x + r, y + h, z], [x - r, y + h, z], renk, m); this.dort([x + a, y, z - b], [x - a, y, z - b], [x - r, y + h, z], [x + r, y + h, z], renk, m); this.dort([x + a, y, z + b], [x + a, y, z - b], [x + r, y + h, z], [x + r, y + h, z], renk, m); this.dort([x - a, y, z - b], [x - a, y, z + b], [x - r, y + h, z], [x - r, y + h, z], renk, m); } else { const r = b - a; this.dort([x + a, y, z + b], [x + a, y, z - b], [x, y + h, z - r], [x, y + h, z + r], renk, m); this.dort([x - a, y, z - b], [x - a, y, z + b], [x, y + h, z + r], [x, y + h, z - r], renk, m); this.dort([x - a, y, z + b], [x + a, y, z + b], [x, y + h, z + r], [x, y + h, z + r], renk, m); this.dort([x + a, y, z - b], [x - a, y, z - b], [x, y + h, z - r], [x, y + h, z - r], renk, m); } return this; }
  // üçgenleri konumlarına göre karelere ayırır: görünmeyen semt ekran kartına gitmez
  parcala(b) { const K = new Map(), n = this.p.length / 9; for (let i = 0; i < n; i++) { const o = i * 9, x = Math.floor((this.p[o] + this.p[o + 3] + this.p[o + 6]) / 3 / b), z = Math.floor((this.p[o + 2] + this.p[o + 5] + this.p[o + 8]) / 3 / b), k = x * 1000 + z; let l = K.get(k); if (!l) K.set(k, l = []); l.push(i); } const al = (a, u, l) => { const d = new Float32Array(l.length * u); l.forEach((i, j) => { for (let q = 0; q < u; q++) d[j * u + q] = a[i * u + q]; }); return new THREE.BufferAttribute(d, u / 3); }; return [...K.values()].map(l => { const g = new THREE.BufferGeometry(); g.setAttribute('position', al(this.p, 9, l)); g.setAttribute('normal', al(this.n, 9, l)); g.setAttribute('aC', al(this.c, 9, l)); g.setAttribute('aU', al(this.u, 12, l)); g.computeBoundingSphere(); return g; }).concat((this.p = this.n = this.c = this.u = [], [])); }
  geo() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('aC', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('aU', new THREE.Float32BufferAttribute(this.u, 4)); if (this.h.length) g.setAttribute('aH', new THREE.Float32BufferAttribute(this.h, 4)); g.computeBoundingSphere(); return g; }
}
const YM = []; // yapı malzemesi: 0 tekil, 1 çoğaltılan, 2 tam sayıya sıkıştırılmış (09b-anit.js), 3 yüksekliğine göre kesilebilen (09d-galata.js), 4 gemi (19a-gemiler.js)
function yapiMalzemesi(cok = 0, kes = null) {
  return cok > 2 ? yapiMlz(cok, kes) : YM[cok] ??= yapiMlz(cok);
}
function yapiMlz(cok, kes) { // cok 5: 3'ün aynısı, kesme yüksekliği yerden ölçülür (Rumeli Hisarı)
  const zem = cok === 5; if (zem) cok = 3;
  return malzeme({
    side: THREE.DoubleSide, uniforms: { uU: { value: cok === 2 ? new V4(1 / 64, 1 / 64, 1, 1 / 64) : new V4(1, 1, 1, 1) }, ...(kes ? { [cok === 4 ? 'uKurek' : 'uKes']: kes } : {}) },
    vertexShader: `in vec3 aC;in vec4 aU;uniform vec4 uU;${zem ? 'in float aZ;out float vZ;' : ''}${cok === 1 ? 'in vec4 iA;' : cok === 4 ? GEMI_GL.hareket : ''}out vec3 vP,vN,vC;out vec4 vU;void main(){${cok === 1 ? `float c=${Math.cos(KIBLE).toFixed(5)},s=${Math.sin(KIBLE).toFixed(5)};mat3 M=mat3(c,0.,-s,0.,1.,0.,s,0.,c);vec4 w=vec4(iA.xyz+M*position*iA.w,1.);vP=w.xyz;vN=M*normal;` : cok === 4 ? 'vec3 q=position,n=normal;hareket(q,n);vec4 w=modelMatrix*vec4(q,1.);vP=w.xyz;vN=mat3(modelMatrix)*n;' : 'vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;'}vC=aC;vU=aU*uU;${zem ? 'vZ=aZ;' : ''}gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: GL.fragBas + /* glsl */`in vec3 vN,vC;in vec4 vU;
    float kem(vec2 f,float w,float h,float e){float d=f.y<h?abs(f.x-.5)-w:length(vec2(f.x-.5,(f.y-h)*.8))-w;d=max(d,.16-f.y);return smoothstep(e,-e,d);}
    ${cok === 3 ? 'uniform vec2 uKes;' : ''}${zem ? 'in float vZ;' : ''}
    void main(){${cok === 3 ? (zem ? 'float yks=vP.y-vZ;' : 'float yks=vP.y;') + 'if(yks>uKes.y||yks<uKes.x)discard;' : ''}GOLGE_CIK vec3 N=normalize(vN),V=uCam-vP;float dist=length(V);V/=dist;if(!gl_FrontFacing)N=-N;int m=int(vU.z+.5);vec3 al=vC,em=vec3(0.),F0=vec3(.04);float ro=.85,ao=1.;vec2 gu=sehirGucu(vP.xz);float gec=smoothstep(.05,.8,uGece);
     float a=texture(tNoise,(vP.xz+vP.yx*.7)/19.).b,b=texture(tNoise,(vP.xz*.8+vP.yz)/73.).r;float g0=max(fwidth(vU.x),fwidth(vU.y));
     if(m==0||m==3||m==10){al*=.62+.5*a+.22*b;vec2 t=vU.xy/vec2(1.6,.8);t.x+=.5*mod(floor(t.y),2.);vec2 f=abs(fract(t)-.5);float dz=smoothstep(.44,.5,max(f.x,f.y*.98))*(1.-smoothstep(.1,.5,g0));al*=1.-.16*dz;al*=mix(.75,1.,smoothstep(.0,.6,texture(tNoise,vec2((vP.x+vP.z)*.06,vP.y*.009)).r));}
     if(m==28){float d=abs(fract(vU.y/1.15)-.5);al*=(.92+.12*b)*(1.-.10*smoothstep(.46,.49,d)*(1.-smoothstep(.1,.5,g0)));ro=.9;F0=vec3(.02);em+=al*uKeyCol*.085*sat(-dot(N,uKeyDir));}
     if(m==27){float tn=fract(al.r*97.);if(uMev.z>.02&&tn<.75){float g=min(abs(texture(tNoise,vec2(vP.x+vP.z*.7,vP.y*.42)*.37).b-.5),abs(texture(tNoise,vec2(vP.z-vP.x*.6,vP.y*.55)*.61+.3).g-.5));if(g>mix(.6,.055,uMev.z))discard;al=mix(al,vec3(.098,.086,.074),uMev.z);}al=mix(al,tn<.4?vec3(.27,.14,.025):vec3(.25,.19,.035),uMev.y*.85);al=mix(al,al*vec3(1.,1.2,.85),uMev.x);al*=.55+.9*a;ro=1.;F0=vec3(.012);}
     if(m==26){em+=al*vec3(1.,.70,.40)*gec*.15;}
     if(m==1){float s=smoothstep(.08,.0,abs(fract(vU.x/1.5)-.5))*(1.-smoothstep(.2,.7,g0));al*=(.7+.5*a)*(1.-.22*s);al*=1.12;F0=vec3(.085,.095,.11);ro=.60+.2*a;}
     if(m==2){F0=vec3(1.,.70,.28);al=vec3(0.);ro=.26;em+=vec3(1.,.6,.2)*gec*gu.x*.10;}
     if(m==3){vec2 c=vec2(3.6,5.4),g=vU.xy/c,f=fract(g);float e=max(g0/c.x*.8,.012),cz=smoothstep(.25,.8,g0/c.x);float w=kem(f,.20,.55,e);float ce=kem(f,.27,.56,e)-w;w=mix(w,.22,cz);al=mix(al*(1.+.25*ce*(1.-cz)),vec3(.03,.035,.04),w);F0=mix(F0,vec3(.09),w);ro=mix(ro,.2,w);em+=vec3(1.,.62,.26)*w*gec*(.05+gu.x*.42);}
     if(m==10){vec2 c=vec2(3.1,3.9),g=vU.xy/c,f=fract(g),id=floor(g);float cz=smoothstep(.25,.8,g0/c.x);vec2 k=smoothstep(vec2(.27,.22)-.02,vec2(.27,.22)+.02,f)*(1.-smoothstep(vec2(.73,.80)-.02,vec2(.73,.80)+.02,f));float w=mix(k.x*k.y,.26,cz);al=mix(al,vec3(.025,.03,.036),w);F0=mix(F0,vec3(.09),w);ro=mix(ro,.18,w);float y=mix(step(h12(id+floor(vP.xz/40.)),.62),.62,cz);em+=vec3(1.,.66,.32)*w*y*gec*(.04+gu.x*.42);}
     // almaşık duvar: kesme taş sıraları arasında tuğla hatıllar; 13'te kemerli küçük pencereler
     if(m==12||m==13){float y=vU.y/1.24,f=fract(y),e=max(g0/1.24,.02),tg=smoothstep(.40+e,.40-e,f)*smoothstep(-e,e,f)+smoothstep(1.-e,1.,f);float sr=smoothstep(.30,.5,abs(fract(vU.y/.138)-.5))*(1.-smoothstep(.02,.09,g0));vec2 t=vec2(vU.x/.95+.5*mod(floor(y),2.),f);float dz=smoothstep(.45,.5,abs(fract(t.x)-.5))*(1.-smoothstep(.05,.3,g0))*(1.-tg);tg=mix(tg,.40,smoothstep(.5,1.2,g0));vec3 tu=vec3(.45,.215,.135)*(1.-.30*sr);al=mix(al*(1.-.22*dz),tu,tg)*(.62+.5*a+.22*b);}
     if(m==13){vec2 c=vec2(3.5,5.2),g=vU.xy/c,f=fract(g);float e=max(g0/c.x*.8,.012),cz=smoothstep(.25,.8,g0/c.x);float w=kem(f,.135,.56,e),ce=kem(f,.215,.56,e)-w;w=mix(w,.12,cz);al=mix(al,vec3(.44,.21,.13)*(.8+.4*a),ce*(1.-cz)*.8);al=mix(al,vec3(.03,.035,.04),w);F0=mix(F0,vec3(.09),w);ro=mix(ro,.2,w);em+=vec3(1.,.62,.26)*w*gec*(.05+gu.x*.42);}
     // kara surları: kireçtaşı yüzey, aralarda beş sıralı tuğla kuşaklar, yer yer dökülmüş
     if(m==14){float f=fract(vU.y/3.1),e=max(g0/3.1,.01),tg=smoothstep(.20+e,.20-e,f)*smoothstep(0.,e,f);float n=texture(tNoise,vec2(vP.x+vP.z,vP.y*1.4)*.021).r;tg*=smoothstep(.34,.52,n);float sr=smoothstep(.25,.5,abs(fract(vU.y/.155)-.5))*(1.-smoothstep(.02,.1,g0));vec2 t=vU.xy/vec2(.8,.42);t.x+=.5*mod(floor(t.y),2.);vec2 q=abs(fract(t)-.5);float dz=smoothstep(.40,.5,max(q.x,q.y))*(1.-smoothstep(.06,.3,g0));al=mix(al*(1.-.25*dz),vec3(.42,.22,.15)*(1.-.3*sr),tg*.85)*(.50+.75*a+.25*b);al=mix(al,vec3(.115,.105,.06),smoothstep(.58,.78,texture(tNoise,vec2(vP.x-vP.z,vP.y*.6)*.013).b)*.55);}
     // revak: açık kemer dizisi; vU.x göz sayısı, vU.y 0..1
     if(m==16){vec2 f=vec2(fract(vU.x),vU.y*1.5);float e=max(fwidth(vU.x),.01),cz=smoothstep(.3,.9,fwidth(vU.x));float d=f.y<.86?abs(f.x-.5)-.39:length(vec2(f.x-.5,(f.y-.86)*.95))-.39,w=smoothstep(e,-e,d),k=smoothstep(e,-e,d-.10)-w;al*=(.66+.45*a+.2*b);float an=atan(f.x-.5,max(f.y-.86,0.)+.001);al=mix(al,mix(al*1.15,vec3(.40,.16,.12),step(.5,fract(an*2.4))),k*step(.86,f.y)*(1.-cz)*.75);w=mix(w,.62*step(f.y,1.25),cz);al=mix(al,vC*mix(.30,.08,sat(f.y*.8)),w);em+=vec3(1.,.60,.26)*w*gec*(.06+gu.x*.30)*(.4+.6*sat(1.2-f.y));}
     ${cok === 3 ? /* glsl */`// Galata Kulesi: sıra sıra kesme taş, her taşın rengi ve kabarığı ayrı; uzakta düz duvara döner
     if(m==17){float yk=1.-smoothstep(.10,.42,g0),row=floor(vU.y/.56);float gn=1.05+.5*h12(vec2(row,3.));vec2 t=vec2(vU.x/gn+.5*mod(row,2.)+h12(vec2(row,9.))*.4,vU.y/.56),id=floor(t),f=fract(t);vec2 q=min(f,1.-f)*vec2(gn,.56);float kn=min(q.x,q.y),dz=smoothstep(.055,.02,kn),h=h12(id+.5),h2=h12(id*1.7+4.);vec3 tas=al*mix(vec3(.74,.70,.66),vec3(1.22,1.14,1.02),h);tas=mix(tas,al*vec3(1.16,.92,.68),step(.82,h2)*.7);tas=mix(tas,al*.62,step(h2,.07)*.6);al=mix(al*.98,mix(tas,al*.60,dz*.8),yk)*(.60+.5*a+.24*b);float ka=smoothstep(.0,.13,kn)*.05+texture(tNoise,vU.xy*.23+h).b*.035;vec3 px=dFdx(vP),py=dFdy(vP),r1=cross(py,N),r2=cross(N,px);float dt=dot(px,r1);N=normalize(abs(dt)*N-sign(dt)*(dFdx(ka)*r1+dFdy(ka)*r2)*yk*1.3);al*=mix(.72,1.,smoothstep(.0,.6,texture(tNoise,vec2((vP.x+vP.z)*.05,vP.y*.008)).r));}
     if(m==18){vec2 q=vU.xy;float c=smoothstep(.055,.03,abs(q.x))+smoothstep(.05,.03,abs(fract(q.y*3.)-.5)*.34)*step(.02,q.y);c=clamp(c,0.,1.)*(1.-smoothstep(.15,.5,g0));al=mix(vec3(.025,.032,.038),vec3(.16,.11,.07),c);F0=vec3(mix(.10,.04,c));ro=mix(.10,.6,c);N=normalize(N+(h33(vec3(floor(q.y*3.),floor(q.x+3.),vC.r*40.))-.5)*.03*(1.-c));em+=vec3(1.,.64,.28)*(1.-c*.8)*gec*(.10+gu.x*.62)*(.75+.35*sin(q.y*2.));}
     {float ks=smoothstep(.9,.0,uKes.y-vP.y)*step(uKes.y,900.);em+=vec3(1.,.55,.20)*ks*.55;}` : ''}
     ${cok === 4 ? GEMI_GL.renk : ''}
     if(m==4){vec2 c=vec2(1.7,3.7),g=vU.xy/c,f=fract(g),id=floor(g);float cz=smoothstep(.25,.8,g0/c.x);float k=mix(max(smoothstep(.06,.02,f.x),smoothstep(.16,.10,f.y)),.18,cz);al=mix(vec3(.02,.03,.035),al*.5,k);F0=mix(vec3(.16,.19,.21),vec3(.05),k);ro=mix(.08+.24*cz,.6,k);N=normalize(N+(h33(vec3(id,1.))-.5)*.022*(1.-cz));float y=mix(step(h12(id*1.3+floor(vP.x/50.)),.05+.32*gu.x),(.02+.16*gu.x)*(.4+1.2*smoothstep(.4,.6,texture(tNoise,vU.xy/vec2(47.,31.)).b)),cz);em+=mix(vec3(1.,.78,.5),vec3(.7,.85,1.),h12(id.yy+3.))*(1.-k)*y*gec*.30;}
     if(m==5){em+=vC*(.03+gec*max(gu.x,.15))*3.;al=vec3(.3);}
     if(m==6||m==11){al*=.86+.25*b;F0=vec3(m==6?.10:.05);ro=.42;}
     if(m==7){al=vec3(.055,.055,.058)*(.8+.4*a);float s=smoothstep(.12,.08,abs(abs(vU.x)-3.6))*step(.5,fract(vU.y/12.))+smoothstep(.12,.08,abs(abs(vU.x)-7.3))+smoothstep(.10,.06,abs(abs(vU.x)-.35));al=mix(al,vec3(.6),s*(.8-.55*smoothstep(.12,.5,g0)));ro=.7;em+=al*vec3(1.,.66,.34)*gec*gu.x*1.1;}
     if(m==8){vec2 t=vU.xy*vec2(3.2,2.6);float ol=mix(.5+.5*sin(t.x*6.283),.5,smoothstep(.2,.7,g0*3.));al*=(.6+.5*ol)*(.6+.75*a);}
     if(m==9){em+=vC*(4.+2.*sin(uTime*9.+vP.y*2.));}
     // gece alttan aydınlatma
     em+=al*vec3(1.,.63,.30)*vU.w*gec*(gu.x*.36+gu.y*1.2)*(.35+.65*sat(.7-N.y*.5))*(.7+.5*a);
     STIL_SIMGE float sh=golge(vP,N,gl_FragCoord.xy)*bulutGolge(vP);vec3 r=isikla(vP,N,V,al,ro,F0,ao,sh)+em;
     if(uGecis==2.)r=mix(pusRenk(-V),r,exp(-pusOD(uCam,-V,dist)*.6));oC=vec4(min(r,vec3(80.)),1.);}`.replace('STIL_SIMGE', GL.stilSimge)
  });
}
// İnce teller: ekranda en az bir piksel kalır, uzakta kırpışmaz
class Teller {
  constructor() { this.p = []; this.d = []; this.k = []; this.c = []; this.ix = []; }
  ekle(a, b, r, renk, e = 0, t = 0) { const i = this.p.length / 3, d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; for (const [q, s] of [[a, -1], [a, 1], [b, 1], [b, -1]]) { this.p.push(...q); this.d.push(...d); this.k.push(s, r, e, t); this.c.push(...renk); } this.ix.push(i, i + 1, i + 2, i, i + 2, i + 3); return this; }
  mesh() {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('aD', new THREE.Float32BufferAttribute(this.d, 3)); g.setAttribute('aS', new THREE.Float32BufferAttribute(this.k, 4)); g.setAttribute('aC', new THREE.Float32BufferAttribute(this.c, 3)); g.setIndex(this.ix); g.computeBoundingSphere(); g.boundingSphere.radius += 5;
    const m = Teller.m ??= malzeme({ side: THREE.DoubleSide, uniforms: { uPx: Teller.px }, vertexShader: GL.temel + `uniform vec3 uCam;uniform float uPx,uGecis;in vec3 aD,aC;in vec4 aS;out vec3 vP,vN,vC;out vec3 vE;void main(){vec4 w=modelMatrix*vec4(position,1.);vec3 d=normalize(mat3(modelMatrix)*aD),v=uGecis==1.?vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):uCam*vec3(1.,uGecis==2.?-1.:1.,1.)-w.xyz;float D=length(v);v/=D;vec3 s=normalize(cross(d,v)+1e-5);float r0=aS.y,r=uGecis==1.?r0:max(r0,uPx*D*.62);vP=w.xyz+s*aS.x*r;vN=s*aS.x*.9+v*.45;vC=aC;vE=vec3(aS.z*r0/r,aS.w,r0/r);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
      fragmentShader: GL.fragBas + `in vec3 vN,vC,vE;void main(){GOLGE_CIK vec3 N=normalize(vN),V=normalize(uCam-vP);float sh=golge(vP,vec3(0.,1.,0.),gl_FragCoord.xy);vec3 r=isikla(vP,N,V,vC,.5,vec3(.06),1.,sh);if(vE.x>0.){vec2 gu=sehirGucu(vP.xz);float t=vE.y*3.-uTime*.35;vec3 k=mix(vec3(.10,.25,1.),vec3(1.,.06,.12),smoothstep(-.35,.35,sin(t)));k=mix(k,vec3(.65,.2,1.),smoothstep(.5,1.,sin(t*1.7+uTime*.2))*.7);r+=k*vE.x*smoothstep(.05,.8,uGece)*max(gu.x,gu.y)*2.2;}
      if(uGecis==2.)r=mix(pusRenk(-V),r,exp(-pusOD(uCam,-V,distance(uCam,vP))*.6));oC=vec4(r,1.);}` });
    return katman(new THREE.Mesh(g, m), 0, 1, 2);
  }
}
Teller.px = { value: .001 };
// Nokta ışıklar: mahya, köprü trafiği, fenerler (derinliğe yazan küçük parlak daireler)
class Isiklar {
  constructor() { this.a = []; this.b = []; this.c = []; }
  ekle(a, renk, boy = .35, o = {}) { const b = o.b || a; this.a.push(a[0], a[1], a[2], boy); this.b.push(b[0] - a[0], b[1] - a[1], b[2] - a[2], o.hiz || 0); this.c.push(renk[0], renk[1], renk[2], o.t ?? Math.random()); return this; }
  mesh(o = {}) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(this.a.length / 4 * 3), 3)); g.setAttribute('iA', new THREE.Float32BufferAttribute(this.a, 4)); g.setAttribute('iB', new THREE.Float32BufferAttribute(this.b, 4)); g.setAttribute('iC', new THREE.Float32BufferAttribute(this.c, 4));
    const m = malzeme({ uniforms: { uPx: Teller.px, uAc: o.ac || { value: 1 }, uSira: o.sira || { value: 1e9 }, uEn: { value: o.en || .10 } }, vertexShader: GL.temel + `uniform sampler2D tGeo;uniform vec4 uGeoR;uniform float uGuc,uPx,uTime,uGece,uAc,uSira,uEn;uniform vec3 uCam;in vec4 iA,iB,iC;out vec4 vC;
       void main(){float t=fract(iC.w+uTime*iB.w);vec3 p=iA.xyz+iB.xyz*(iB.w!=0.?t:0.);p=(modelMatrix*vec4(p,1.)).xyz;float g=uGuc;
       vec4 v=viewMatrix*vec4(p,1.);float D=max(-v.z,.1),r=iA.w,px=2.*r/(uPx*D),q=max(px,uEn>.2?2.6:1.9);float e=min(1.,px*px/(q*q)*2.+uEn/(1.+D*D*2e-7));vC=vec4(iC.rgb*e*uAc*smoothstep(.0,.55,uGece)*g*(iB.w==0.?(.85+.15*sin(uTime*7.+iC.w*99.))*smoothstep(iB.x,iB.x+.4,uSira):1.),1.);gl_Position=projectionMatrix*v;gl_PointSize=q;if(vC.r+vC.g+vC.b<.002)gl_Position=vec4(2.,2.,2.,1.);}`,
      fragmentShader: GL.temel + `layout(location=0) out vec4 oC;in vec4 vC;void main(){vec2 q=gl_PointCoord*2.-1.;if(dot(q,q)>1.)discard;oC=vC;}` });
    const s = katman(new THREE.Points(g, m), 0, 2); s.frustumCulled = false; return s;
  }
}
