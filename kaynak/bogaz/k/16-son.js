// ─────────────────────────────────────────────────────────────
//  SON İŞLEM: hava perspektifi, ışık huzmeleri, bloom, AgX, FXAA
// ─────────────────────────────────────────────────────────────
const GL_RAY = `uniform mat4 uInvP,uCamW;uniform vec2 uNF;vec3 isin(vec2 uv,out float cz){vec4 v=uInvP*vec4(uv*2.-1.,1.,1.);vec3 d=normalize(v.xyz/v.w);cz=-d.z;return normalize(mat3(uCamW)*d);}float dogr(float z){return uNF.x*uNF.y/(uNF.y-z*(uNF.y-uNF.x));}`;
class SonIslem {
  constructor(tVol, bulut) {
    this.bulut = bulut; const K = this.K = { tMain: { value: null }, tDepth: { value: null }, tBul: { value: null }, tFog: { value: null }, tVol: { value: tVol }, uInvP: bulut.K.uInvP, uCamW: bulut.K.uCamW, uNF: bulut.K.uNF, uFR: { value: new V2() }, uKar: bulut.K.uKar };
    this.fogM = fsMat(GL.hepsi + GL_RAY + `in vec2 vUv;out vec4 o;uniform sampler2D tDepth;void main(){float cz;vec3 d=isin(vUv,cz);float z=texture(tDepth,vUv).r,t=z>=1.?9000.:min(dogr(z)/cz,9000.);
      float j=ign(floor(gl_FragCoord.xy)),s=0.,w=0.,T=1.;const int N=${Q.sis};float t0=0.;for(int i=0;i<N;i++){float t1=t*pow(float(i+1)/float(N),1.8);float ts=mix(t0,t1,j);vec3 p=uCam+d*ts;float b=exp(-max(p.y,0.)/uSis.y*.8)*(t1-t0);float v=golgeHizli(p)*bulutGolge(p);float a=b*T;s+=v*a;w+=a;T*=exp(-uSis.x*b);t0=t1;}
      o=vec4(w>0.?s/w:1.,z>=1.?9000.:t,0.,1.);}`, K);
    this.compM = fsMat(GL_BUL + GL_CIRRUS + GL_RAY + /* glsl */`in vec2 vUv;out vec4 o;uniform sampler2D tMain,tDepth,tBul,tFog;uniform vec2 uFR;
      float yildiz(vec3 d){float s=0.;for(int k=0;k<2;k++){float R=k==0?190.:420.;vec3 q=d*R,i=floor(q);vec3 h=h33(i+float(k)*31.);if(h.x>(k==0?.972:.980)){vec3 f=fract(q)-.5-(h-.5)*.4;s+=smoothstep(.22,.0,length(f))*pow(h.y,5.)*(k==0?3.:1.2)*(.75+.25*sin(uTime*(2.+h.z*5.)+h.x*60.));}}return s;}
      void main(){ivec2 px=ivec2(gl_FragCoord.xy);vec4 m=texelFetch(tMain,px,0);float z=texelFetch(tDepth,px,0).r,cz;vec3 d=isin(vUv,cz);bool gk=z>=1.;float t=gk?1e5:dogr(z)/cz;vec3 c=m.rgb;
      if(gk){c=gokRenk(d);if(uGece>.02){float ho=smoothstep(.0,.25,d.y);c+=vec3(.8,.9,1.)*yildiz(d)*uGece*uGece*ho*.085;const vec3 ga=vec3(.6017,.5014,.6217);float gy=dot(d,ga);vec3 g1=normalize(cross(ga,vec3(0.,1.,0.))),g2=cross(ga,g1);vec2 gq=vec2(atan(dot(d,g1),dot(d,g2)),gy*1.1);float mn=texture(tNoise,gq*vec2(.33,.55)).r*.62+texture(tNoise,gq*vec2(.9,1.3)+.3).r*.38;float mw=exp(-gy*gy*16.)*smoothstep(.28,.78,mn)*(1.-.75*exp(-pow(gy*9.-(mn-.5)*3.,2.)));c+=vec3(.0085,.0090,.0125)*mw*uGece*uGece*ho*.42;}
        float ms=dot(d,uMoonDir);if(ms>.99985&&uGece>.0){float r=acos(min(ms,1.))/.0145;vec3 u=normalize(cross(uMoonDir,vec3(0.,1.,0.))),v=cross(u,uMoonDir);vec2 q=vec2(dot(d,u),dot(d,v))/.0145;float lb=sqrt(max(0.,1.-r*r));float cr=.62+.55*texture(tNoise,q*.16+.3).r-.35*smoothstep(.45,.62,texture(tNoise,q*.09+.7).r);c+=vec3(1.,.95,.86)*smoothstep(1.,.93,r)*cr*(.55+.45*lb)*.85*smoothstep(-.02,.05,uMoonDir.y);}
        c=sirrus(c,d);float ss=dot(d,uSunDir);if(ss>.9995){float r=acos(min(ss,1.))/.0105;c+=uSunCol*7.5*smoothstep(1.,.88,r)*(1.-.55*(1.-sqrt(max(0.,1.-r*r))));}}
      // huzmeler
      float V=0.,W=0.;vec2 fp=vUv*uFR-.5;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ivec2 q=clamp(ivec2(floor(fp+.5))+ivec2(x,y),ivec2(0),ivec2(uFR)-1);vec2 f=texelFetch(tFog,q,0).rg;float w=exp(-abs(f.g-min(t,9000.))/(min(t,9000.)*.12+2.))+1e-3;V+=f.r*w;W+=w;}V/=W;
      float od=pusOD(uCam,d,min(t,60000.));vec3 T=exp(-od*vec3(.80,1.,1.28));float hz=mix(.42,1.08,V);float ks=smoothstep(-.03,.08,uKeyDir.y);hz=mix(1.,hz,ks*(1.-uGece*.6)*(1.-.9*uHava.w)*(1.-.6*uSis.z));
      if(gk){c*=mix(1.,hz,1.-T.g);if(uSis.z>.01)c=mix(c,pusRenk(d),uSis.z*(1.-T.g));}else c=c*T+pusRenk(d)*hz*(1.-T);
      if(t>260.){vec4 b=texture(tBul,vUv);c=c*b.a+b.rgb;}
      else{float y=0.;for(int i=0;i<3;i++)y+=yog(uCam+d*min(t,60.)*(float(i)+.3)/3.,true,10.);if(y>0.){float a=1.-exp(-y/3.*.035*t);c=mix(c,(ambient(vec3(0.,1.,0.))*.5/PI+uCloudCol*.10)*.9,a);}}
      o=vec4(min(c,vec3(400.)),m.a);}`, K);
    this.mbM = fsMat(GL.temel + GL_RAY + `in vec2 vUv;out vec4 o;uniform sampler2D tMain,tDepth;uniform mat4 uPVP;uniform vec3 uCam;uniform float uGuc2;void main(){vec4 c=texture(tMain,vUv);float z=texture(tDepth,vUv).r;float cz;vec3 d=isin(vUv,cz);float t=z>=1.?20000.:dogr(z)/cz;
      vec4 q=uPVP*vec4(uCam+d*t,1.);vec2 v=(vUv-(q.xy/q.w*.5+.5))*uGuc2;float L=length(v);v*=min(1.,.035/max(L,1e-5));v*=c.a;if(L<.0006){o=c;return;}float j=ign(gl_FragCoord.xy)-.5;vec3 s=c.rgb;float w=1.;for(int i=0;i<8;i++){vec2 u=vUv+v*((float(i)+j+.5)/8.-.5);vec4 k=texture(tMain,u);float a=k.a;s+=k.rgb*a;w+=a;}o=vec4(s/w,c.a);}`, { ...K, uPVP: bulut.K.uPVP, uGuc2: { value: .5 } });
    this.dM = fsMat(GL.temel + `in vec2 vUv;out vec4 o;uniform sampler2D tMain;uniform vec2 uPx;uniform float uIlk;vec3 S(vec2 u){vec3 c=texture(tMain,u).rgb;return uIlk>.5?c/(1.+max(c.r,max(c.g,c.b))*.03):c;}void main(){vec2 p=uPx;vec3 a=S(vUv)*.125;a+=(S(vUv+p*vec2(-1,-1))+S(vUv+p*vec2(1,-1))+S(vUv+p*vec2(-1,1))+S(vUv+p))*.125;a+=(S(vUv+p*vec2(-2,0))+S(vUv+p*vec2(2,0))+S(vUv+p*vec2(0,2))+S(vUv+p*vec2(0,-2)))*.0625;a+=(S(vUv+p*vec2(-2,-2))+S(vUv+p*vec2(2,-2))+S(vUv+p*vec2(-2,2))+S(vUv+p*2.))*.03125;o=vec4(max(a,0.),1.);}`, { tMain: { value: null }, uPx: { value: new V2() }, uIlk: { value: 0 } });
    this.uM = fsMat(GL.temel + `in vec2 vUv;out vec4 o;uniform sampler2D tMain;uniform vec2 uPx;void main(){vec2 p=uPx;vec3 a=texture(tMain,vUv).rgb*4.;a+=(texture(tMain,vUv+vec2(p.x,0)).rgb+texture(tMain,vUv-vec2(p.x,0)).rgb+texture(tMain,vUv+vec2(0,p.y)).rgb+texture(tMain,vUv-vec2(0,p.y)).rgb)*2.;a+=texture(tMain,vUv+p).rgb+texture(tMain,vUv-p).rgb+texture(tMain,vUv+p*vec2(1,-1)).rgb+texture(tMain,vUv+p*vec2(-1,1)).rgb;o=vec4(a/16.,1.);}`, { tMain: { value: null }, uPx: { value: new V2() } }, { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation });
    this.eM = fsMat(GL.temel + `out vec4 o;uniform sampler2D tMain,tE;uniform float uDt,uBas;void main(){float l=0.;for(int i=0;i<36;i++){vec2 u=(vec2(i%6,i/6)+.5)/6.;vec3 c=texture(tMain,u).rgb;l+=log(max(dot(c,vec3(.25,.6,.15)),1e-4));}l=exp(l/36.);float p=texelFetch(tE,ivec2(0),0).r;o=vec4(uBas>.5||!(p>0.)?l:mix(p,l,1.-exp(-uDt*1.1)),0.,0.,1.);}`, { tMain: { value: null }, tE: { value: null }, uDt: { value: .016 }, uBas: { value: 1 } });
    this.e0 = hedef(1, 1, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); this.e1 = this.e0.clone();
    this.F = { tMain: { value: null }, tBl: { value: null }, tE: { value: null }, uPoz: { value: 1 }, uHedef: { value: .30 }, uBloom: { value: .038 }, uGS: { value: new V3() }, uAsp: { value: 1 }, uIslak: { value: 0 }, uHiz: { value: 0 }, uRuz: { value: 0 }, uKara: { value: 0 }, uKir: { value: 0 }, uFoto: { value: new V4(0, .5, 0, 0) }, uTane: { value: 1 }, tDepth: K.tDepth };
    this.sonM = fsMat(GL.temel + /* glsl */`in vec2 vUv;out vec4 o;uniform sampler2D tMain,tBl,tE,tDepth,tNoise;uniform float uPoz,uHedef,uBloom,uAsp,uIslak,uHiz,uRuz,uTime,uKara,uGece,uKir,uStil,uTane;uniform vec3 uGS,uSunCol;uniform vec4 uFoto;
      vec3 agx(vec3 c){const mat3 A=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859);const mat3 B=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405);
        c=A*max(c,1e-10);c=clamp((log2(c)+12.47393)/(4.026069+12.47393),0.,1.);vec3 x=c,x2=x*x,x4=x2*x2;c=15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232;
        float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c,0.),vec3(1.34));l=pow(max(l,0.),1.34);c=l+(c-l)*1.26;c=B*c;return pow(max(c,0.),vec3(2.2));}
      vec2 damla(vec2 uv,float s,float k){vec2 g=uv*vec2(uAsp,1.)*s;vec2 id=floor(g);vec3 h=h33(vec3(id,k));vec2 f=fract(g)-.5-(h.xy-.5)*.5;float yas=fract(h.z+uTime*.12);float r=(.10+.26*h.x)*smoothstep(1.,.3,yas);float d=length(f*vec2(1.,.8))/max(r,.001);return step(h.y,uIslak*.8)*f*pow(max(0.,1.-d*d),1.5)*2.2/s;}
      void main(){vec2 u=vUv;vec2 k=vec2(0.);if(uIslak>.01){k=damla(u,11.,1.)+damla(u,23.,2.);u-=k*1.6;}
       vec2 q=u-.5;float r2=dot(q*vec2(uAsp,1.),q*vec2(uAsp,1.));vec2 ca=q*r2*(.0012+.0035*uHiz);vec3 c=vec3(texture(tMain,u+ca).r,texture(tMain,u).g,texture(tMain,u-ca).b);
       // rüzgâr: ortası net kalır, kenarlar hızla dışa doğru akar
       if(uRuz>.01){float e=smoothstep(.09,.62,r2)*uRuz;if(e>.01){vec2 dv=q*e*.085;float j=h12(gl_FragCoord.xy);for(int i=0;i<6;i++)c+=min(texture(tMain,u-dv*((float(i)+j)/6.)).rgb,vec3(60.));c/=7.;}}
       if(uFoto.x>.001){float r=smoothstep(.06,.55,abs(vUv.y-uFoto.y))*uFoto.x*.016;float w=1.;for(int i=1;i<34;i++){float a=float(i)*2.39996,f=sqrt(float(i)/33.)*r;vec3 s=min(texture(tMain,u+vec2(cos(a)/uAsp,sin(a))*f).rgb,vec3(60.));c+=s;w+=1.;}c/=w;}
       vec3 b=texture(tBl,u).rgb;c=mix(c,b,uBloom);
       if(uGS.z>0.){float gor=0.;for(int i=0;i<8;i++){vec2 s=uGS.xy+vec2(cos(float(i)*.785),sin(float(i)*.785)*uAsp)*.006;gor+=step(1.,texture(tDepth,clamp(s,0.,1.)).r);}gor/=8.;vec2 e=max(abs(uGS.xy-.5)-.5,0.);gor*=exp(-length(e)*14.);vec2 l=(vec2(.5)-uGS.xy);vec3 F=vec3(0.);
         for(int i=0;i<5;i++){float f=.35+float(i)*.42;vec2 p=uGS.xy+l*f*1.25;float d=length((vUv-p)*vec2(uAsp,1.));float R=.02+.035*h11(float(i)*3.1);F+=smoothstep(R,R*.75,d)*(.35+.65*smoothstep(R*.4,R,d))*mix(vec3(1.,.45,.2),vec3(.25,.7,1.),h11(float(i)+.5))*.012;}
         vec2 sd=(vUv-uGS.xy)*vec2(uAsp,1.);F+=vec3(1.,.55,.28)*exp(-abs(sd.y)*190.)*exp(-abs(sd.x)*3.2)*.045;F+=vec3(1.,.7,.42)*exp(-length(sd)*5.)*.05;c+=F*gor*uSunCol*uGS.z;}
       float L=texelFetch(tE,ivec2(0),0).r;float ex=uPoz*clamp(pow(uHedef/max(L*uPoz,1e-4),.55),.5,3.2);c*=ex;
       c*=1.-smoothstep(.2,1.3,r2)*.45;c=agx(c);
       float l=dot(c,vec3(.2126,.7152,.0722));c=mix(c*vec3(.955,.995,1.06),c*vec3(1.035,1.,.955),smoothstep(.02,.55,l));
       if(uStil>.5&&uStil<1.5){ivec2 p=ivec2(gl_FragCoord.xy);float w=max(1.,floor(float(textureSize(tDepth,0).y)/1000.));int W=int(w);float z=texelFetch(tDepth,p,0).r,e=abs(texelFetch(tDepth,p+ivec2(W,0),0).r+texelFetch(tDepth,p-ivec2(W,0),0).r+texelFetch(tDepth,p+ivec2(0,W),0).r+texelFetch(tDepth,p-ivec2(0,W),0).r-4.*z)/max(1.-z,1e-7);c=mix(c,c*vec3(.34,.30,.30),smoothstep(.012,.05,e)*.62*step(z,.999999));c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,.94)*vec3(1.03,1.,.94);}
       if(uStil>1.5)c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,1.18);
       if(uStil>.5&&uStil<1.5&&texelFetch(tDepth,ivec2(gl_FragCoord.xy),0).r>.999999)c=mix(c,mix(vec3(.86,.85,.80),vec3(.56,.72,.80),smoothstep(.45,1.,vUv.y)),.78);
       if(uFoto.z>.5){float g=dot(c,vec3(.3,.59,.11));if(uFoto.z<1.5)c=mix(vec3(g),c,1.35);else if(uFoto.z<2.5)c=mix(vec3(g),c,.9)*vec3(1.14,1.,.80);else if(uFoto.z<3.5)c=mix(vec3(g),c,.85)*vec3(.84,.98,1.20);else c=vec3(g)*vec3(1.03,1.,.95)*1.05;}
       c=mix(c,vec3(0.),uKara);c=pow(max(c,0.),vec3(1./2.2));if(uTane>.5){float gr=h12(gl_FragCoord.xy+fract(uTime)*311.)-.5;c+=gr*(.011*(1.-l)+.004);}o=vec4(c,dot(c,vec3(.299,.587,.114)));}`, this.F);
    this.fxM = fsMat(GL.temel + `in vec2 vUv;out vec4 o;uniform sampler2D tMain;uniform vec2 uPx;void main(){vec4 M=texture(tMain,vUv);float m=M.a,nw=texture(tMain,vUv+vec2(-1,-1)*uPx).a,ne=texture(tMain,vUv+vec2(1,-1)*uPx).a,sw=texture(tMain,vUv+vec2(-1,1)*uPx).a,se=texture(tMain,vUv+uPx).a;float mn=min(m,min(min(nw,ne),min(sw,se))),mx=max(m,max(max(nw,ne),max(sw,se)));if(mx-mn<max(.05,mx*.11)){o=vec4(M.rgb,1.);return;}
      vec2 d=vec2(-((nw+ne)-(sw+se)),(nw+sw)-(ne+se));float r=max((nw+ne+sw+se)*.03125,.0078);float k=1./(min(abs(d.x),abs(d.y))+r);d=clamp(d*k,-8.,8.)*uPx;vec3 A=.5*(texture(tMain,vUv+d*(1./3.-.5)).rgb+texture(tMain,vUv+d*(2./3.-.5)).rgb),B=A*.5+.25*(texture(tMain,vUv-d*.5).rgb+texture(tMain,vUv+d*.5).rgb);float lb=dot(B,vec3(.299,.587,.114));o=vec4(lb<mn||lb>mx?A:B,1.);}`, { tMain: { value: null }, uPx: { value: new V2() } });
    // Akıllı büyütme: şehir daha az pikselle çizilir, burada ekran boyuna çıkar. Catmull-Rom (5 okuma) ve kontrasta göre sınırlanan keskinleştirme (4 okuma); film tanesi en son, tam boyda eklenir
    this.byM = fsMat(GL.temel + `in vec2 vUv;out vec4 o;uniform sampler2D tMain;uniform vec2 uPx;uniform float uTime,uKes;void main(){vec2 R=1./uPx,p=vUv*R,c=floor(p-.5)+.5,f=p-c,f2=f*f,f3=f2*f;vec2 a=-.5*f3+f2-.5*f,b=1.5*f3-2.5*f2+1.,d=-1.5*f3+2.*f2+.5*f,e=.5*f3-.5*f2,m=b+d,q0=(c-1.)*uPx,q1=(c+d/m)*uPx,q2=(c+2.)*uPx;
      float w0=m.x*a.y,w1=a.x*m.y,w2=m.x*m.y,w3=e.x*m.y,w4=m.x*e.y;vec3 s=(texture(tMain,vec2(q1.x,q0.y)).rgb*w0+texture(tMain,vec2(q0.x,q1.y)).rgb*w1+texture(tMain,q1).rgb*w2+texture(tMain,vec2(q2.x,q1.y)).rgb*w3+texture(tMain,vec2(q1.x,q2.y)).rgb*w4)/(w0+w1+w2+w3+w4);
      vec3 n0=texture(tMain,vUv+vec2(0.,-uPx.y)).rgb,n1=texture(tMain,vUv+vec2(-uPx.x,0.)).rgb,n2=texture(tMain,vUv+vec2(uPx.x,0.)).rgb,n3=texture(tMain,vUv+vec2(0.,uPx.y)).rgb;vec3 mn=min(min(min(n0,n1),min(n2,n3)),s),mx=max(max(max(n0,n1),max(n2,n3)),s);mn=max(mn,0.);
      vec3 k=sqrt(clamp(min(mn,1.-mx)/max(mx,1e-3),0.,1.))*uKes;vec3 r=clamp((s-(n0+n1+n2+n3)*k)/(1.-4.*k),0.,1.);float l=dot(r,vec3(.2126,.7152,.0722));l*=l;r+=(h12(gl_FragCoord.xy+fract(uTime)*311.)-.5)*(.011*(1.-l)+.004);o=vec4(r,1.);}`, { tMain: { value: null }, uPx: { value: new V2() }, uKes: { value: .12 } });
    // Oda ışığı: karenin 32 × 20 piksellik özeti; ekran kartı bitirince okunur, kimse beklemez
    this.odM = fsMat(GL.temel + `in vec2 vUv;out vec4 o;uniform sampler2D tMain;void main(){vec3 c=vec3(0.);for(int i=0;i<25;i++)c+=texture(tMain,vUv+(vec2(i%5,i/5)-2.)/vec2(160.,100.)).rgb;o=vec4(c/25.,1.);}`, { tMain: { value: null } });
  }
  // w × h: çizilen boy · W × H: ekrana verilen boy
  boyut(w, h, W = w, H = h) {
    this.W = W; this.H = H; this.F.uTane.value = W === w ? 1 : 0;
    for (const k of ['ana', 'comp', 'mb', 'ldr', 'ara', 'fog', 'yans']) this[k]?.dispose(); this.ana?.depthTexture?.dispose(); this.bl?.forEach(b => b.dispose());
    const dt = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); this.ana = hedef(w, h, { depthBuffer: true, samples: h > 1700 ? Math.min(2, Q.msaa) : Q.msaa, depthTexture: dt, ...(HAFIF ? { format: 1022, type: 35899 } : {}) }); this.comp = hedef(w, h); this.mb = HAFIF ? null : hedef(w, h); /* 1022, 35899: R11F_G11F_B10F, piksel başına yarı bellek */ this.ldr = hedef(w, h, { type: THREE.UnsignedByteType }); this.ara = W === w ? null : hedef(w, h, { type: THREE.UnsignedByteType });
    const fb = HAFIF ? 3 : 2, fw = Math.ceil(w / fb), fh = Math.ceil(h / fb); this.fog = hedef(fw, fh, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); this.yans = hedef(Math.round(w * Q.yans), Math.round(h * Q.yans), { depthBuffer: true, samples: kaliteNo > 1 ? 2 : 0 });
    this.bl = []; let a = w >> 1, b = h >> 1; for (let i = 0; i < 7 && b > 4; i++) { this.bl.push(hedef(a, b)); a >>= 1; b >>= 1; }
    this.w = w; this.h = h; this.K.uFR.value.set(fw, fh); this.F.uAsp.value = w / h; this.bulut.boyut(w, h);
  }
  birlestir() { const K = this.K; K.tMain.value = this.ana.texture; K.tDepth.value = this.ana.depthTexture; fsCiz(this.fogM, this.fog); K.tFog.value = this.fog.texture; K.tBul.value = this.bulut.g0.texture; fsCiz(this.compM, this.comp); }
  bitir(dt) {
    this.K.tMain.value = this.comp.texture; const s = this.mb || this.comp; if (this.mb) fsCiz(this.mbM, this.mb);
    let src = s; const D = this.dM.uniforms; this.bl.forEach((b, i) => { D.tMain.value = src.texture; D.uPx.value.set(1 / src.width, 1 / src.height); D.uIlk.value = i ? 0 : 1; fsCiz(this.dM, b); src = b; });
    const ac = R.autoClear; R.autoClear = false; const Uu = this.uM.uniforms; for (let i = this.bl.length - 1; i > 0; i--) { Uu.tMain.value = this.bl[i].texture; Uu.uPx.value.set(1 / this.bl[i].width, 1 / this.bl[i].height); fsCiz(this.uM, this.bl[i - 1]); } R.autoClear = ac;
    const E = this.eM.uniforms; E.tMain.value = s.texture; E.tE.value = this.e0.texture; E.uDt.value = dt; fsCiz(this.eM, this.e1);[this.e0, this.e1] = [this.e1, this.e0]; E.uBas.value = 0;
    const F = this.F; F.tMain.value = s.texture; F.tBl.value = this.bl[0].texture; F.tE.value = this.e0.texture; fsCiz(this.sonM, this.ldr); this.fxM.uniforms.tMain.value = this.ldr.texture; this.fxM.uniforms.uPx.value.set(1 / this.w, 1 / this.h); fsCiz(this.fxM, this.ara);
    if (this.ara) { const B = this.byM.uniforms; B.tMain.value = this.ara.texture; B.uPx.value.set(1 / this.w, 1 / this.h); fsCiz(this.byM, null); }
  }
  oda(ver) {
    if (this.odaMesgul) return; this.od ||= hedef(32, 20, { type: THREE.UnsignedByteType }); this.odB ||= new Uint8Array(32 * 20 * 4); this.odM.uniforms.tMain.value = this.ldr.texture; fsCiz(this.odM, this.od); this.odaMesgul = true;
    R.readRenderTargetPixelsAsync(this.od, 0, 0, 32, 20, this.odB).then(() => { this.odaMesgul = false; ver(this.odB); }, () => {});
  }
}
