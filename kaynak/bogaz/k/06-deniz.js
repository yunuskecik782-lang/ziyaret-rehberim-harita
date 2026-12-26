// ─────────────────────────────────────────────────────────────
//  DENİZ: JONSWAP tayfı + GPU'da ters FFT, 3 ölçek
// ─────────────────────────────────────────────────────────────
class Okyanus {
  constructor() {
    const N = this.N = Q.fft; this.L = [347, 71, 14.7]; this.flip = 0;
    const sinir = [1e-4, TAU / this.L[1] * 5, TAU / this.L[2] * 5, 1e9], rnd = mulberry(77), gs = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(TAU * rnd());
    const g = 9.81, wp = 1.62, yon = Math.atan2(.80, -.55); let varT = 0; const H = [];
    for (let c = 0; c < 3; c++) {
      const L = this.L[c], dk = TAU / L, h = new Float32Array(N * N * 2);
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
        const kx = (i < N / 2 ? i : i - N) * dk, kz = (j < N / 2 ? j : j - N) * dk, k = Math.hypot(kx, kz), id = (j * N + i) * 2; if (k < sinir[c] || k >= sinir[c + 1] || k < 1e-6) continue;
        const w = Math.sqrt(g * k), s = w <= wp ? .07 : .09, r = Math.exp(-((w - wp) ** 2) / (2 * s * s * wp * wp));
        const S = .0081 * g * g / w ** 5 * Math.exp(-1.25 * (wp / w) ** 4) * 3.3 ** r; const th = Math.atan2(kz, kx) - yon, cs = Math.cos(th);
        const D = .72 * (cs > 0 ? cs * cs * cs * cs * .85 : 0) + .055 + .10 * cs * cs, A = Math.sqrt(S * D * (.5 * g / w) / k * 2) * dk * Math.exp(-k * k * .0004) / Math.SQRT2;
        h[id] = gs() * A; h[id + 1] = gs() * A; varT += (h[id] ** 2 + h[id + 1] ** 2);
      } H.push(h);
    }
    const olc = .92 / (4 * Math.sqrt(varT * 2)); // belirgin dalga boyu ≈ .9 m
    this.h0 = H.map(h => { const d = new Float32Array(N * N * 4); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = (j * N + i), b = ((N - j) % N) * N + (N - i) % N; d[a * 4] = h[a * 2] * olc; d[a * 4 + 1] = h[a * 2 + 1] * olc; d[a * 4 + 2] = h[b * 2] * olc; d[a * 4 + 3] = -h[b * 2 + 1] * olc; } return d; });
    { this.tayf = this.h0; const d = new Float32Array(N * N * 12); this.h0.forEach((h, c) => { for (let j = 0; j < N; j++) d.set(h.subarray(j * N * 4, (j + 1) * N * 4), (j * N * 3 + c * N) * 4); }); this.h0 = new THREE.DataTexture(d, N * 3, N, THREE.RGBAFormat, THREE.FloatType); this.h0.needsUpdate = true; }
    // üç ölçek yan yana tek dokuda durur; FFT geçişleri üçünü birden işler
    const ft = () => new THREE.WebGLRenderTarget(N * 3, N, { count: 2, type: THREE.FloatType, format: THREE.RGBAFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false });
    this.a = ft(); this.b = ft();
    const ct = () => new THREE.WebGLRenderTarget(N, N, { count: 2, type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, generateMipmaps: true, anisotropy: 16, depthBuffer: false });
    this.out = [0, 1, 2].map(() => [ct(), ct()]);
    this.mT = fsMat(GL.temel + `layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;uniform sampler2D tH;uniform vec3 uL;uniform float uTime,uN;vec2 mi(vec2 a){return vec2(-a.y,a.x);}
     void main(){ivec2 q=ivec2(gl_FragCoord.xy);int c_=q.x/int(uN);vec2 n=vec2(q.x-c_*int(uN),q.y);n-=step(uN*.5,n)*uN;vec2 k=n*2.*PI/uL[c_];float K=length(k);if(K<1e-5){o0=o1=vec4(0.);return;}
     float w=sqrt(9.81*K),c=cos(w*uTime),s=sin(w*uTime);vec4 h0=texelFetch(tH,q,0);vec2 h=vec2(h0.x*c-h0.y*s,h0.x*s+h0.y*c)+vec2(h0.z*c+h0.w*s,-h0.z*s+h0.w*c);
     vec2 ih=mi(h),u=k/K;vec2 Dx=ih*u.x,Dz=ih*u.y,Dy=h,xz=-h*k.x*u.y,yx=ih*k.x,yz=ih*k.y,xx=-h*k.x*u.x,zz=-h*k.y*u.y;
     o0=vec4(Dx+mi(Dz),Dy+mi(xz));o1=vec4(yx+mi(yz),xx+mi(zz));}`, { tH: { value: this.h0 }, uL: { value: new V3(...this.L) }, uN: { value: N } });
    this.mF = fsMat(GL.temel + `layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;uniform sampler2D tA,tB;uniform float uN,uSub;uniform int uYon;vec4 cm(vec4 a,vec2 w){return vec4(a.x*w.x-a.y*w.y,a.x*w.y+a.y*w.x,a.z*w.x-a.w*w.y,a.z*w.y+a.w*w.x);}
     void main(){ivec2 q=ivec2(gl_FragCoord.xy);int b_=q.x/int(uN)*int(uN);float i=float(uYon==0?q.x-b_:q.y),e=floor(i/uSub)*(uSub*.5)+mod(i,uSub*.5);ivec2 E=uYon==0?ivec2(int(e)+b_,q.y):ivec2(q.x,int(e)),O=uYon==0?E+ivec2(int(uN*.5),0):E+ivec2(0,int(uN*.5));
     float a=2.*PI*(i/uSub);vec2 w=vec2(cos(a),sin(a));o0=texelFetch(tA,E,0)+cm(texelFetch(tA,O,0),w);o1=texelFetch(tB,E,0)+cm(texelFetch(tB,O,0),w);}`, { tA: { value: null }, tB: { value: null }, uN: { value: N }, uSub: { value: 2 }, uYon: { value: 0 } });
    this.mO = fsMat(GL.temel + `layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;uniform sampler2D tA,tB,tP;uniform float uLam,uDt;uniform int uKay;void main(){ivec2 q=ivec2(gl_FragCoord.xy),q3=q+ivec2(uKay,0);vec4 a=texelFetch(tA,q3,0),b=texelFetch(tB,q3,0);
     float J=(1.+uLam*b.z)*(1.+uLam*b.w)-uLam*uLam*a.w*a.w;float f=texelFetch(tP,q,0).w;f=max(f*exp(-uDt*.55),sat((.62-J)*2.2));vec2 s=b.xy/max(vec2(1.)+uLam*b.zw,.35);o0=vec4(a.x*uLam,a.z,a.y*uLam,f);o1=vec4(s,s*s);}`, { tA: { value: null }, tB: { value: null }, tP: { value: null }, uLam: { value: 1.15 }, uDt: { value: .016 }, uKay: { value: 0 } });
    this.tD = [0, 1, 2].map(() => ({ value: null })); this.tS = [0, 1, 2].map(() => ({ value: null }));
  }
  guncelle(dt) {
    this.flip ^= 1; const N = this.N; fsCiz(this.mT, this.a); let s = this.a, d = this.b;
    for (let y = 0; y < 2; y++) for (let n = 2; n <= N; n *= 2) { const u = this.mF.uniforms; u.tA.value = s.textures[0]; u.tB.value = s.textures[1]; u.uSub.value = n; u.uYon.value = y; fsCiz(this.mF, d);[s, d] = [d, s]; }
    const u = this.mO.uniforms; u.tA.value = s.textures[0]; u.tB.value = s.textures[1]; u.uDt.value = dt;
    for (let c = 0; c < 3; c++) { const O = this.out[c][this.flip]; u.uKay.value = c * N; u.tP.value = this.out[c][this.flip ^ 1].textures[0]; fsCiz(this.mO, O); this.tD[c].value = O.textures[0]; this.tS[c].value = O.textures[1]; }
  }
}
// Martının çevresindeki etkileşimli su: halkalar, dümen suyu, köpük
class Dalgacik {
  constructor() {
    this.n = 512; this.boy = 300; this.a = hedef(512, 512); this.b = hedef(512, 512); this.m = new V2(); this.kaynak = Array.from({ length: 12 }, () => new V4()); this.kopuk = new Float32Array(12); this.nk = 0; this.ilk = 2;
    this.uM = { value: new V4(0, 0, 1 / this.boy, this.boy) }; this.tex = { value: this.a.texture };
    this.mat = fsMat(GL.temel + `in vec2 vUv;out vec4 o;uniform sampler2D tP;uniform vec2 uOff;uniform vec4 uM,uK[12];uniform float uVar;uniform vec3 uKir;uniform float uKf[12];uniform int uNk;uniform float uDt;
     void main(){vec2 px=vec2(1./512.),u=vUv+uOff;vec4 c=texture(tP,u)*uVar;float l=texture(tP,u-vec2(px.x,0.)).r+texture(tP,u+vec2(px.x,0.)).r+texture(tP,u-vec2(0.,px.y)).r+texture(tP,u+vec2(0.,px.y)).r;
     float fb=(texture(tP,u+px*1.5).b+texture(tP,u-px*1.5).b+texture(tP,u+px*vec2(-1.5,1.5)).b+texture(tP,u+px*vec2(1.5,-1.5)).b)*.25;
     float v=c.g+(l*.25-c.r)*.62;v*=.988;float h=(c.r+v)*.997,f=mix(c.b,fb,1.-exp(-uDt*1.6))*exp(-uDt*(.10+.42*sat(c.b)))-uDt*.012,av=mix(c.a,fb,uDt*.6)*exp(-uDt*.16)-uDt*.004;f+=sat((c.r-l*.25)*uKir.x-uKir.y)*uDt*uKir.z*smoothstep(.0,.1,c.r);
     vec2 w=(vUv-.5)*uM.w+uM.xy;for(int i=0;i<12;i++){if(i>=uNk)break;vec4 k=uK[i];float d=distance(w,k.xy)/k.z;float g=exp(-d*d*1.6);h-=g*k.w*uDt*(1.-d*d*.9);f+=g*uKf[i]*uDt*.55;av+=g*uKf[i]*uDt*.5;}
     float e=smoothstep(0.,.04,min(min(u.x,1.-u.x),min(u.y,1.-u.y)));o=vec4(clamp(h,-2.,2.)*e,clamp(v,-1.,1.)*e,clamp(f,0.,1.3)*e,clamp(av,0.,1.)*e);}`, { tP: { value: null }, uOff: { value: new V2() }, uM: this.uM, uK: { value: this.kaynak }, uVar: { value: 0 }, uKir: { value: new V3(26, 1.1, 1.1) }, uKf: { value: this.kopuk }, uNk: { value: 0 }, uDt: { value: .016 } });
  }
  // r yarıçap, g suyu itme gücü, f köpük (verilmezse itmeyle aynı)
  ekle(x, z, r, g, f = Math.abs(g)) { if (this.nk < 12) { this.kopuk[this.nk] = f; this.kaynak[this.nk++].set(x, z, r, g); } }
  guncelle(x, z, dt) {
    const t = this.boy / this.n, mx = Math.round(x / t) * t, mz = Math.round(z / t) * t, u = this.mat.uniforms; u.uOff.value.set((mx - this.uM.value.x) / this.boy, (mz - this.uM.value.y) / this.boy); this.uM.value.x = mx; this.uM.value.y = mz;
    u.tP.value = this.a.texture; u.uNk.value = this.nk; u.uVar.value = this.ilk-- > 0 ? 0 : 1; u.uDt.value = dt; fsCiz(this.mat, this.b);[this.a, this.b] = [this.b, this.a]; this.tex.value = this.a.texture; this.nk = 0;
  }
}
const TEKNE_N = 14;
function suKur(ok, dl) {
  const nr = Q.suHalka, na = Q.suDilim, p = new Float32Array((nr + 1) * na * 3), ix = new Uint32Array(nr * na * 6), k = Math.pow(16000, 1 / nr);
  for (let r = 0; r <= nr; r++) { const rr = r === 0 ? 0 : 2.4 * Math.pow(k, r); for (let a = 0; a < na; a++) { const o = (r * na + a) * 3, t = (a + (r & 1) * .5) / na * TAU; p[o] = Math.cos(t) * rr; p[o + 1] = rr * (k - 1); p[o + 2] = Math.sin(t) * rr; } }
  let q = 0; for (let r = 0; r < nr; r++) for (let a = 0; a < na; a++) { const b = (a + 1) % na, A = r * na + a, B = r * na + b, C = A + na, D = B + na; ix.set([A, B, C, B, D, C], q); q += 6; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setIndex(new THREE.BufferAttribute(ix, 1));
  const u = { tD0: ok.tD[0], tD1: ok.tD[1], tD2: ok.tD[2], tS0: ok.tS[0], tS1: ok.tS[1], tS2: ok.tS[2], uL: { value: new V3(...ok.L) }, uN: { value: ok.N }, tYans: { value: null }, uYM: { value: new M4() }, tDal: dl.tex, uDal: dl.uM, uTekne: { value: Array.from({ length: TEKNE_N }, () => new V4(0, 0, 0, 0)) }, uTekneH: { value: new Float32Array(TEKNE_N) }, ...IL.su };
  const m = malzeme({
    uniforms: u, side: THREE.DoubleSide,
    vertexShader: GL.temel + `uniform sampler2D tD0,tD1,tDal,tGeo;uniform vec3 uL,uCam;uniform float uN;uniform vec4 uDal,uGeoR;uniform float uSuB;out vec3 vP;out vec2 vQ;${GL.ilSu}
     void main(){vec3 w=vec3(uCam.x+position.x*uSuB,0.,uCam.z+position.z*uSuB);vQ=w.xz;float gr=max(position.y*uSuB,.4),d=length(w-uCam);vec2 gu=(w.xz-uGeoR.xy)*uGeoR.zw;float sd=all(lessThan(abs(gu-.5),vec2(.5)))?textureLod(tGeo,gu,0.).g:min(ilSd(w.xz),0.);float sk=mix(.18,1.,sat(-sd/120.));
     vec3 D=textureLod(tD0,w.xz/uL.x,max(0.,log2(gr*uN/uL.x)+.5)).xyz*(1.-smoothstep(900.,2600.,d))+textureLod(tD1,w.xz/uL.y,max(0.,log2(gr*uN/uL.y)+.5)).xyz*(1.-smoothstep(150.,520.,d));w+=D*sk;
     vec2 q=(vQ-uDal.xy)*uDal.z+.5;if(all(lessThan(abs(q-.5),vec2(.49))))w.y+=textureLod(tDal,q,0.).r*.9;vP=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
    fragmentShader: GL.hepsi + /* glsl */`layout(location=0) out vec4 oC;in vec3 vP;in vec2 vQ;uniform sampler2D tD0,tD1,tS0,tS1,tS2,tYans,tDal,tKop;uniform vec3 uL;uniform mat4 uYM;uniform vec4 uDal,uTekne[${TEKNE_N}];uniform float uTekneH[${TEKNE_N}];${GL.ilSu}
    vec4 yansi(vec3 P,vec3 r,float D){vec4 q=uYM*vec4(P+r*D,1.);vec2 u=q.xy/q.w;if(q.w<=0.)return vec4(0.);u=clamp(u,vec2(.002),vec2(.998));return textureLod(tYans,u,0.);}
    float suSd(vec2 p){vec2 g=(p-uGeoR.xy)*uGeoR.zw;return all(lessThan(abs(g-.5),vec2(.5)))?textureLod(tGeo,g,0.).g:ilSd(p);}
    // dümen suyu köpüğü: yoğunluk azaldıkça gözleri açılan dantel. x örtü, y kabartma ışığı
    vec2 dantel(vec2 p,float fo,float uz){vec2 w=(texture(tNoise,p/31.+uTime*.0035).rg-.5)*2.2;vec2 a=(p+w)/7.3,b=mat2(.8,.6,-.6,.8)*(p-w*.7)/19.;float yk=1.-smoothstep(30.,140.,uz),
      A=texture(tKop,a).g,B=texture(tKop,b).r,T=mix(B,A*.56+B*.44,.35+.65*yk),T2=texture(tKop,a+normalize(uKeyDir.xz+1e-4)*.010).g;float en=mix(.26,.09,yk)+fwidth(T)*.7;
      float m=smoothstep(T-en*.35,T+en,fo*1.12-.03);return vec2(m*smoothstep(.0,.07,fo),(T2-A)*yk);}
    void main(){
      vec3 V=uCam-vP;float dist=length(V);V/=dist;vec2 gu=(vP.xz-uGeoR.xy)*uGeoR.zw;vec4 ge=vec4(-40.,-400.,0.,0.);if(all(lessThan(abs(gu-.5),vec2(.5))))ge=texture(tGeo,gu);else{float is=ilSd(vP.xz);ge=vec4(is>40.?9.:min(is*.32,0.),is,0.,0.);}float sd=ge.g,dep=max(-ge.r,0.);if(ge.r>3.)discard;
      float sk=mix(.3,1.,sat(-sd/140.));
      // akıntı çizgileri ve rüzgâr yamaları: suyun parlak/mat bölgeleri
      float ya=texture(tNoise,vQ/2300.+uTime*.0006).r,yb=texture(tNoise,vec2(vQ.x*.0016+vQ.y*.0004,vQ.y*.00035)+uTime*.0004).r;float ruz=mix(.55,1.25,smoothstep(.3,.7,ya*.6+yb*.4));
      vec4 s0=texture(tS0,vQ/uL.x),s1=texture(tS1,vQ/uL.y),s2=texture(tS2,vQ/uL.z);
      float k2=ruz*(1.-.35*smoothstep(400.,3000.,dist));vec2 sl=(s0.xy*mix(1.,.75,smoothstep(500.,2500.,dist))+s1.xy*ruz+s2.xy*k2)*sk;
      vec2 va=((s0.zw-s0.xy*s0.xy)+(s1.zw-s1.xy*s1.xy)*ruz*ruz+(s2.zw-s2.xy*s2.xy)*k2*k2)*sk*sk;va=max(va,0.)+.00045*ruz+.0012*smoothstep(300.,4000.,dist);
      float kf=texture(tD0,vQ/uL.x).w*.9+texture(tD1,vQ/uL.y).w*.65;kf*=sk*smoothstep(.45,.8,ya*.55+yb*.5)*1.1;
      // etkileşimli halka
      vec2 q=(vQ-uDal.xy)*uDal.z+.5;float dk=0.,hav=0.;if(all(lessThan(abs(q-.5),vec2(.49)))){float e=1./512.;float hx=texture(tDal,q+vec2(e,0.)).r-texture(tDal,q-vec2(e,0.)).r,hz=texture(tDal,q+vec2(0.,e)).r-texture(tDal,q-vec2(0.,e)).r;vec2 ds=vec2(hx,hz)/(2.*300./512.);sl+=clamp(ds,-.7,.7);vec4 dq=texture(tDal,q);dk=dq.b;hav=dq.a;}
      // tekne izleri (Kelvin V + pervane köpüğü)
      float nT=texture(tNoise,vQ/19.).b,izU=smoothstep(170.,520.,dist),izE=mix(1.,.36,izU),nU=texture(tNoise,vQ/83.).b;for(int i=0;i<${TEKNE_N};i++){vec4 t=uTekne[i];vec2 r=vQ-t.xy;if(uTekneH[i]<.1||dot(r,r)>t.w*t.w*90.)continue;float c=cos(t.z),s=sin(t.z);vec2 l=vec2(r.x*c+r.y*s,-r.x*s+r.y*c);float L=t.w,b=-l.x+L*.42;if(b<0.||b>L*9.||abs(l.y)>b*.42+L*.25)continue;
        float z=b/(L*9.),n=nT;float ic=exp(-pow(abs(l.y)/(L*.10+b*.035*izE),2.))*exp(-z*3.)*smoothstep(0.,L*.2,b)*mix(1.,.45+.8*nU,izU);float arm=exp(-pow((abs(l.y)-b*.30-L*.06)/((L*.05+b*.03)*izE),2.))*exp(-z*mix(3.6,5.2,izU))*mix(1.,(.30+.55*smoothstep(.35,.68,nU))*(.65+.35*sin(b*28./L-abs(l.y)*22./L)),izU); // yukarıdan bakınca kollar ince ve kırık kırıktır
        dk+=uTekneH[i]*(ic*(.55+n*.8)+arm*(.25+n*.7));sl+=uTekneH[i]*arm*.35*sign(l.y)*vec2(-s,c)*sin(b*.5)*(1.-z);sl*=1.-.55*ic;}
      vec3 N=normalize(vec3(-sl.x,1.,-sl.y));float nv=max(dot(N,V),.02);if(dot(N,V)<0.02)N=normalize(N+V*(.02-dot(N,V)));
      float sg=sqrt(va.x+va.y);float F=.02+.98*pow(1.-nv,5.*exp(-2.69*sg))/(1.+22.7*pow(sg,1.5));
      float sh=golge(vP,vec3(0.,1.,0.),gl_FragCoord.xy)*bulutGolge(vP);
      // yansıma: düzlemsel şehir + gökyüzü kubbesi, dalga eğimine göre dikey çizgiler hâlinde
      vec2 vh=normalize(V.xz+1e-5);float D=clamp(dist*.5,14.,700.);vec3 rf=vec3(0.);float jt=ign(gl_FragCoord.xy)-.5;
      int nR=dist>900.?${HAFIF ? 3 : 5}:${HAFIF ? 5 : 7};float wR=0.;for(int i=0;i<nR;i++){float o=(float(i)+.5+jt)*2./float(nR)-1.;vec3 n=normalize(N+vec3(vh.x,0.,vh.y)*sg*o*1.5);vec3 r=reflect(-V,n);r.y=abs(r.y)+.004;r=normalize(r);float w=exp(-o*o*1.4);vec4 y=yansi(vP,r,D);rf+=w*y.rgb;if(y.a<.99)rf+=w*(1.-y.a)*kubbe(r,1.5+sg*9.);wR+=w;}rf/=wR;
      // suyun kendi rengi
      vec3 am=ambient(vec3(0.,1.,0.));vec3 derin=vec3(.0035,.026,.034),sig=vec3(.028,.125,.115);float sg2=exp(-dep*.28);vec3 wc=mix(derin,sig,sg2*.8+.12*smoothstep(-160.,0.,sd));wc=mix(wc,vec3(dot(wc,vec3(.25,.55,.2)))*vec3(.70,1.05,1.08),uHava.w*.62);wc=mix(wc,vec3(dot(wc,vec3(.25,.55,.2)))*vec3(.62,1.02,1.12),uMev.z*.45);
      vec3 up=(am+uKeyCol*max(uKeyDir.y,0.05)*sh)*wc;float tepe=sat(vP.y*.9+.15);up+=uKeyCol*sh*vec3(.012,.085,.07)*pow(sat(dot(V,-uKeyDir)*.5+.5),6.)*tepe*(.35+sat(dot(-uKeyDir.xz,sl)*2.))*sk;
      vec3 c=mix(up,rf,F);
      // güneş/ay yolu: eğim varyansından Cox–Munk
      {vec3 H=normalize(V+uKeyDir);vec2 z=-H.xz/H.y-sl;vec2 v2=va+.0009;float P=exp(-.5*(z.x*z.x/v2.x+z.y*z.y/v2.y))/(2.*PI*sqrt(v2.x*v2.y));float f=.02+.98*pow(1.-sat(dot(V,H)),5.);float hy=H.y*H.y;c+=uKeyCol*sh*min(f*P/(4.*nv*hy*hy),60.)*smoothstep(-.01,.03,uKeyDir.y);}
      // pervane suyunun kabarcığı: iz boyunca açık turkuaz
      {float hv=sat(hav*.8+dk*.25)*(1.-F)*sk;c=mix(c,(am+uKeyCol*sh*max(uKeyDir.y,.08))*vec3(.040,.118,.116),hv*.62);}
      // köpük
      float n1=texture(tNoise,vQ/9.+uTime*.012).b,n2=texture(tNoise,vQ/31.-uTime*.006).g;float kiyiK=smoothstep(-9.+n2*6.,-1.,sd)*(.45+.55*sin(sd*.75+uTime*1.1+n2*7.))*.8;
      if(sd>-10.){vec2 e=vec2(14.,0.),yo=vec2(suSd(vP.xz+e.xy)-suSd(vP.xz-e.xy),suSd(vP.xz+e.yx)-suSd(vP.xz-e.yx));kiyiK*=smoothstep(-20.,-36.,suSd(vP.xz-yo/max(length(yo),.001)*46.));} /* derede ve dar havuzda dalga kırılmaz */
      float fo=kf+max(kiyiK,0.);fo=sat(fo);float m=smoothstep(1.-fo,1.35-fo*.6,n1*.62+n2*.55)*smoothstep(0.,.08,fo);m=mix(m,fo*.6,smoothstep(150.,900.,dist));
      vec3 kc=vec3(.80,.86,.88)*(am*.9+uKeyCol*sh*max(uKeyDir.y,.12))/PI;c=mix(c,kc,m*.88);
      if(dk>.012){vec2 dn=dantel(vQ,sat(dk),dist);c=mix(c,kc*clamp(.90+dn.y*1.5+.16*sat(dk),.55,1.25),dn.x*.95);}
      STIL_SU oC=vec4(min(c,vec3(90.)),1.);}`.replace('STIL_SU', GL.stilSu)
  });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 5; mesh.layers.set(0); return mesh;
}
