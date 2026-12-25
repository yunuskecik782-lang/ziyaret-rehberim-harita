// ─────────────────────────────────────────────────────────────
//  ORTAK GLSL: ışık, gölge, sis, gökyüzü örnekleme
// ─────────────────────────────────────────────────────────────
const U = { // bütün malzemelerin paylaştığı değerler
  uTime: { value: 0 }, uGece: { value: 0 }, uGecis: { value: 0 }, uSuKes: { value: 0 },
  uCam: { value: new V3() }, uKeyDir: { value: new V3(0, 1, 0) }, uKeyCol: { value: new V3(1, 1, 1) },
  uSunDir: { value: new V3(0, 1, 0) }, uMoonDir: { value: new V3(0, 1, 0) }, uSunCol: { value: new V3() }, uCloudCol: { value: new V3() }, uCirrusCol: { value: new V3() },
  uYakin: { value: new V4(0, 0, 0, 1) }, uStil: { value: 0 }, uKatman: { value: 0 }, uIz: { value: new V4(0, 1, 1, 0) }, // izometrik bakış: maket ışığının gücü, çizgi payı, uzaklık payı
  uTakip: { value: new V4() },
  uGuc: { value: 0 }, uHava: { value: new V4() }, uMev: { value: new V4() }, // hava: yağmur, kar örtüsü, ıslaklık, kapalılık · mevsim: bahar, güz, kış, yağan kar
  tSky: { value: null }, tAmb: { value: null }, tDome: { value: null }, tNoise: { value: null }, tKop: { value: null }, tGeo: { value: null }, tShadow: { value: null },
  uShM: { value: [new M4(), new M4(), new M4()] }, uShTex: { value: new V3(.05, .4, 3) },
  uGeoR: { value: new V4() }, uBulut: { value: new V4(.62, 0, 0, 1) }, uSis: { value: new V4(1 / 9000, 260, 0, 0) },
};
const GL = {};
GL.temel = /* glsl */`
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler3D; precision highp sampler2DShadow;
#define PI 3.14159265359
#define sat(x) clamp(x,0.,1.)
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float remap(float x,float a,float b,float c,float d){return c+(x-a)/(b-a)*(d-c);}
`;
GL.gok = /* glsl */`
uniform sampler2D tSky,tAmb,tDome,tNoise; uniform vec3 uCam,uKeyDir,uKeyCol,uSunDir,uMoonDir,uSunCol,uCloudCol,uCirrusCol; uniform float uTime,uGece; uniform vec4 uBulut,uSis,uHava,uMev;
vec2 skyUV(vec3 d){float a=atan(d.x,-d.z)/(2.*PI)+.5,e=asin(clamp(d.y,-1.,1.));return vec2(a,.5+.5*sign(e)*sqrt(abs(e)/(PI*.5)));}
vec3 gokRenk(vec3 d){vec3 c=textureLod(tSky,skyUV(d),0.).rgb;return uHava.w>.01?mix(c,vec3(dot(c,vec3(.30,.45,.25)))*vec3(.97,1.,1.04),uHava.w*.85):c;}
vec2 domeUV(vec3 d){float a=atan(d.x,-d.z)/(2.*PI)+.5,e=asin(clamp(d.y,0.,1.));return vec2(a,clamp(sqrt(e/(PI*.5)),.01,.99));}
vec3 kubbe(vec3 d,float lod){return textureLod(tDome,domeUV(d),lod).rgb;}
vec3 ambient(vec3 n){vec3 s=n*n;vec3 c=s.x*texelFetch(tAmb,ivec2(n.x<0.?1:0,0),0).rgb+s.y*texelFetch(tAmb,ivec2(n.y<0.?3:2,0),0).rgb+s.z*texelFetch(tAmb,ivec2(n.z<0.?5:4,0),0).rgb;return uHava.w>.01?mix(c,vec3(dot(c,vec3(.30,.45,.25)))*vec3(.98,1.,1.03),uHava.w*.8):c;}
float bulutOrtu(vec2 xz){vec2 p=(xz+uBulut.yz)/8200.;float a=textureLod(tNoise,p,0.).r,b=textureLod(tNoise,p*2.3+.37,0.).r;return sat((a*.7+b*.3-(1.-uBulut.x))/.30);}
float bulutGolge(vec3 p){if(uKeyDir.y<.01)return 1.;vec3 q=p+uKeyDir*max(0.,(930.-p.y)/max(uKeyDir.y,.06));float f=exp(-length(q.xz-p.xz)/9000.);return 1.-.78*uBulut.w*f*smoothstep(.15,.75,bulutOrtu(q.xz));}
// yükseklikle seyrelen pus: optik derinlik kapalı formda
float pusOD(vec3 a,vec3 d,float t){float H=uSis.y,k=d.y/H;float e=abs(k*t)<1e-3?t:(1.-exp(-k*t))/k;return uSis.x*exp(-max(a.y,0.)/H)*min(e,1e6);}
vec3 pusRenk(vec3 d){vec3 c=gokRenk(normalize(vec3(d.x,max(d.y,.012),d.z)));return uSis.z>.01?mix(c,vec3(dot(c,vec3(.30,.45,.25)))*vec3(1.36,1.38,1.38),uSis.z*.78):c;}
`;
GL.golge = /* glsl */`
uniform sampler2DShadow tShadow; uniform mat4 uShM[3]; uniform vec3 uShTex;
const vec2 ATL[3]=vec2[3](vec2(0.),vec2(.5,0.),vec2(0.,.5));
float golgeTap(int i,vec3 c){return texture(tShadow,vec3(c.xy*.5+ATL[i],c.z));}
float golgeHizli(vec3 P){for(int i=1;i<3;i++){vec3 c=(uShM[i]*vec4(P,1.)).xyz;if(all(lessThan(abs(c.xy-.5),vec2(.49))))return golgeTap(i,c);}return 1.;}
// Vogel diski: önce dıştaki dört nokta; hepsi aynıysa nokta gölge kenarında değildir, kalan dördü okunmaz
const vec2 DISK[8]=vec2[8](vec2(-.7378,-.1354),vec2(.6974,-.4445),vec2(-.2342,.8705),vec2(-.4470,-.8590),vec2(.2500,0.),vec2(-.3193,.2925),vec2(.0489,-.5569),vec2(.4024,.5250));
float golge(vec3 P,vec3 N,vec2 fc){
  float j=ign(fc),sl=1.-sat(dot(N,uKeyDir));
  for(int i=0;i<3;i++){
    vec3 c=(uShM[i]*vec4(P+N*uShTex[i]*(1.+2.2*sl)*1.3,1.)).xyz; float m=max(abs(c.x-.5),abs(c.y-.5));
    if(m<.49-.05*j&&c.z<1.){ c.z-=i==0?.00004:.0001; float s=0.,a=j*6.2831; float r=i==0?2.6:i==1?1.7:1.3;
      float ca=cos(a)*r/2048.,sa=sin(a)*r/2048.;mat2 M=mat2(ca,sa,-sa,ca);
      for(int k=0;k<4;k++)s+=golgeTap(i,vec3(c.xy+M*DISK[k],c.z));if(s<.01||s>3.99)return s*.25;
      for(int k=4;k<8;k++)s+=golgeTap(i,vec3(c.xy+M*DISK[k],c.z));return s*.125; }
  } return 1.;}
`;
GL.isik = /* glsl */`
uniform float uGuc,uStil; uniform sampler2D tGeo; uniform vec4 uGeoR,uIz;
vec4 geo(vec2 xz){return texture(tGeo,(xz-uGeoR.xy)*uGeoR.zw);}
// şehir ışığı: x=güç, y=dalga cephesi (kullanılmıyor)
vec2 sehirGucu(vec2 xz){return vec2(uGuc,0.);}
float ggx(float nh,float a){float a2=a*a,d=nh*nh*(a2-1.)+1.;return a2/(PI*d*d);}
float gv(float nv,float nl,float a){float k=a*.5;return .25/((nv*(1.-k)+k)*(nl*(1.-k)+k));}
// kar ve ıslaklık bütün yüzeylere burada biner; karPay yolda azaltılır, kuşlarda eksidir (ne kar ne ıslaklık tutar)
float karPay=1.;
// Gravür ve minyatür görünümünde kendi sade rengini veren yüzey 1 yazar; öteki her yüzey (kuş, tekne, rıhtım, stat) burada sadeleşir
float stilHazir=0.;
vec3 isikla(vec3 P,vec3 N,vec3 V,vec3 alb,float ro,vec3 F0,float ao,float sh){
  if(uStil>2.5&&uStil<4.5&&stilHazir<.5){float g=dot(alb,vec3(.3,.5,.2));vec3 is=(uKeyCol*max(uKeyDir.y,0.)+ambient(vec3(0.,1.,0.)))/PI;
    if(uStil<3.5){ro=.9;F0=vec3(.03);alb=vec3(clamp(g*1.3,.02,.85));}else return clamp(mix(vec3(g),alb,1.5)*1.3,0.,.92)*is*(.60+.26*sat(dot(N,uKeyDir))*sh+.10*N.y)*mix(.75,1.,ao);}
  if(uIz.x>0.){float g=dot(alb,vec3(.3,.5,.2)),y=smoothstep(.02,.35,(alb.g-max(alb.r,alb.b))/max(alb.g,1e-4));alb=mix(alb,max(mix(vec3(g),alb,1.12)*mix(vec3(1.10),vec3(.98,1.22,.66),y),0.),uIz.x);ao=mix(ao,1.,.15*uIz.x);} // maket ışığı: gölgeler açılır, yeşiller canlanır
  if(uHava.y+uHava.z>.004){float n=textureLod(tNoise,P.xz*.083+P.y*.02,0.).g,n2=textureLod(tNoise,P.xz*.0137,0.).r;
    float k=smoothstep(.24,.52,N.y+(n-.5)*.22)*smoothstep(.95,.45,(n*.6+n2*.4)+(1.-uHava.y)*1.1-.1*N.y)*max(karPay,0.)*smoothstep(-.1,.5,P.y);alb=mix(alb,vec3(.74,.78,.84)*(.90+.14*n),k);ro=mix(ro,.82,k);F0=mix(F0,vec3(.03),k);
    float w=uHava.z*smoothstep(-.35,.5,N.y)*(1.-k)*step(0.,karPay);alb*=mix(1.,.58,w);ro=mix(ro,max(ro*.42,.16),w*(.55+.45*smoothstep(.40,.62,n2*.6+n*.4)*smoothstep(.8,.98,N.y)));}
  vec3 L=uKeyDir,H=normalize(L+V);float nl=sat(dot(N,L)),nv=max(dot(N,V),.03),nh=sat(dot(N,H)),vh=sat(dot(V,H)),a=max(ro*ro,.004);
  vec3 F=F0+(1.-F0)*pow(1.-vh,5.);
  vec3 c=uKeyCol*nl*sh*(alb/PI+F*min(ggx(nh,a)*gv(nv,nl,a),40.));
  vec3 am=ambient(N)*ao;am=mix(vec3(dot(am,vec3(.3,.5,.2))),am,.52)+uKeyCol*(.030+.022*N.y)*ao; c+=am*alb/PI*(1.+.42*uIz.x);
  vec3 R=reflect(-V,N); vec3 Fe=F0+(max(vec3(1.-ro),F0)-F0)*pow(1.-nv,5.);
  vec3 env=mix(ambient(vec3(0.,-1.,0.))/PI,kubbe(vec3(R.x,abs(R.y),R.z),1.+ro*5.),smoothstep(-.25,.1,R.y)); c+=env*Fe*ao*(1.-ro*.55);
  return c;}
`;
// Görünüm biçemleri. 0 gerçekçi · 1 harita: açık renkli kartografik maket · 2 ışıklı gece: siyah şehir, parlayan yollar
// 3 gravür: kâğıda tarama çizgisi · 4 minyatür: düz boya, altın gök, pullu deniz · 5 suluboya. Üçünde renk burada sadeleşir, çizgi ve kâğıt 16-son.js'te eklenir
GL.stilZemin = /* glsl */`if(uStil>.5){stilHazir=1.;float ry=smoothstep(-s1,s1,dY),ra=ry*smoothstep(-.6,.6,dA),pw=smoothstep(-s1,s1,dP),gr=max(smoothstep(.25,.6,an.r),smoothstep(.2,.6,park)),hv2=smoothstep(.66,.82,an.b);
  if(uStil<1.5){float ko=vP.y/8.,kw=max(fwidth(ko),.02),kl=smoothstep(kw*1.4,kw*.3,abs(fract(ko-.5)-.5))*step(3.,vP.y);al=mix(vec3(.47,.50,.35),vec3(.60,.575,.52),max(yk,.25));al=mix(al,vec3(.30,.45,.20)*(.92+.16*b),gr*.9);al*=1.-.20*kl*(1.-ry)*(1.-.6*yk);al=mix(al,vec3(.66,.63,.58),smoothstep(.55,.85,an.g));al=mix(al,vec3(.74,.70,.62),pw*.8);al=mix(al,vec3(.36,.56,.66),hv2);
   al=mix(al,vec3(.42,.40,.37),smoothstep(-.55-s1,-.55+s1,dY)*.55);al=mix(al,vec3(.88,.87,.84),ry);al=mix(al,vec3(.90,.60,.18),ra*.95);
   if(uKatman>.5){float g1=dot(al,vec3(.33));al=mix(vec3(g1),al,.25)*.92;if(uKatman>2.5&&uKatman<3.5)al=mix(al,vec3(.10,.52,.16)*(.85+.3*b),gr*.95);if(uKatman>3.5&&uKatman<4.5){al*=.72;al=mix(al,vec3(.93,.93,.90),ry);al=mix(al,vec3(.98,.42,.06),ra);}}
   if(uKatman>4.5){vec3 q;float yo=1.-.55*ry;if(uKatman<5.5){float m=(vP.y-2.3)/${DIKEY.toFixed(4)}+2.;q=yukTon(m);float c1=m/10.,c2=m/50.,w1=max(fwidth(c1),.02),w2=max(fwidth(c2),.006),k1=smoothstep(w1*1.3,w1*.3,abs(fract(c1-.5)-.5))*smoothstep(.5,.2,w1),k2=smoothstep(w2*2.,w2*.6,abs(fract(c2-.5)-.5));q*=1.-max(.26*k1,.55*k2)*step(2.,m);}
    else{vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));float e=length(n.xz)/max(abs(n.y),.05)*${(OLCEK / DIKEY).toFixed(4)}*100.;q=yokTon(e);yo=1.;}
    al=mix(al,q,yo*.95);al=mix(al,vec3(.36,.56,.66),hv2);}}
  else if(uStil<2.5){al=mix(vec3(.012,.016,.026),vec3(.010,.034,.028),gr);float gl=exp(-max(-dY,0.)*.55),kn=smoothstep(1.4+s1,0.,abs(dY));vec3 rk=mix(vec3(.05,.42,.85),vec3(1.,.40,.08),smoothstep(-2.,0.,dA));stE=rk*(ry*.030+kn*.16+gl*.022)*mix(1.,2.2,smoothstep(-2.,0.,dA))*mix(.35,1.,ry+gl*.4);stE+=vec3(.0,.10,.075)*gr*.05+vec3(.45,.35,.9)*pw*.018;al=mix(al,vec3(.006,.008,.012),ry);}
  else{float ke=smoothstep(.35+s1*1.4,.05,abs(dY)),n1=texture(tNoise,x/310.).r,n2=texture(tNoise,x/47.).b;
   if(uStil<3.5){float ko=vP.y/9.,kw=max(fwidth(ko),.02),kl=smoothstep(kw*1.5,kw*.3,abs(fract(ko-.5)-.5))*step(3.,vP.y);al=vec3(mix(.50,.62,max(yk,.25)))*(.86+.28*n2);al=mix(al,vec3(.26)*(.7+.7*b),gr*.75);al*=1.-.35*kl*(1.-ry)*(1.-.7*yk);al=mix(al,vec3(.76),max(ry,smoothstep(.55,.85,an.g)));al*=1.-.55*ke*yk;}
   else if(uStil<4.5){al=mix(vec3(.50,.58,.26),vec3(.74,.50,.40),smoothstep(.42,.60,n1));al=mix(al,vec3(.66,.60,.40),yk*.55);al=mix(al,vec3(.22,.44,.16),gr*.9);vec2 g=x/7.5,id=floor(g),f=fract(g)-.5-(h22(id)-.5)*.6;float r=length(f),cc=step(h12(id+3.),mix(.10,.42,gr))*smoothstep(700.,260.,dist)*smoothstep(12.,34.,dist)*(1.-yk);al=mix(al,vec3(.10,.28,.10),smoothstep(.20,.15,r)*cc);al=mix(al,h12(id+9.)<.5?vec3(.86,.22,.18):vec3(.92,.88,.80),smoothstep(.09,.06,r)*cc);al=mix(al,vec3(.86,.74,.50),max(max(ry,pw*.7),smoothstep(.55,.85,an.g)));al=mix(al,vec3(.90,.70,.34),ra);al=mix(al,vec3(.30,.14,.08),ke*yk*.75);vec3 is=duzIsik();stE=al*is*.78;al*=.24;}
   else{vec3 w=mix(vec3(.62,.66,.36),vec3(.74,.66,.46),smoothstep(.35,.65,n1));w=mix(w,vec3(.70,.66,.58),yk*.6);w=mix(w,vec3(.30,.48,.22),gr*.85);w=mix(w,vec3(.66,.63,.62),ry);w=mix(w,vec3(.36,.56,.66),hv2);al=mix(w,al*1.5,.25)*(.80+.40*n2);}}}`;
GL.stilYapi = /* glsl */`if(uStil>.5){stilHazir=1.;float ust=step(.5,kk);if(uStil<1.5){float g=dot(al,vec3(.3,.5,.2));vec3 t=ust>.5?(duz?vec3(.66,.645,.61):vec3(.66,.50,.40)):vec3(.70,.67,.61);if(tip==2)t*=vec3(.93,.96,1.02);if(tip==3)t*=vec3(1.02,.96,.86);al=mix(t,t*clamp(g/.30,.55,1.25),ust>.5?.35:.42);em*=.0;F0=vec3(.03);ro=.9;if(uKatman>.5){vec3 q=vec3(.62,.62,.60);if(uKatman<1.5){q=tip==1?vec3(.36,.36,.44):tip==2?vec3(.12,.40,.74):tip==3?vec3(.66,.16,.34):vec3(.86,.60,.20);if((int(vS.y+.5)&128)==0)q=mix(q,vec3(.74,.72,.67),.66);}else if(uKatman<2.5){float n=mod(vT.w,32.);q=n<3.5?vec3(.90,.84,.42):n<5.5?vec3(.96,.56,.14):n<9.5?vec3(.84,.17,.08):n<20.5?vec3(.42,.05,.27):vec3(.17,.06,.42);if(vT.w<32.)q=mix(q,vec3(.72,.71,.69),.50);}else if(uKatman<3.5)q*=1.05;else if(uKatman<4.5)q*=.70;else if(uKatman<5.5)q=mix(yukTon((vP.y-(ust>.5?vS.w:vU.y)-2.3)/${DIKEY.toFixed(4)}+2.),vec3(.95,.93,.88),.14);else{vec2 gu=(vP.xz-uGeoR.xy)*uGeoR.zw,e=uGeoR.zw*14.;float s=length(vec2(texture(tGeo,gu+vec2(e.x,0.)).r-texture(tGeo,gu-vec2(e.x,0.)).r,texture(tGeo,gu+vec2(0.,e.y)).r-texture(tGeo,gu-vec2(0.,e.y)).r))/28.*${(OLCEK / DIKEY).toFixed(4)}*100.;q=mix(yokTon(s),vec3(.93,.92,.89),.20);}al=q*mix(.82,1.,ust)*clamp(g/.30,.75,1.12);}}
  else if(uStil<2.5){float H=vS.w,ke=max(fwidth(vU.y)*1.2,.10),kn=ust<.5?smoothstep(ke*2.,0.,abs(vU.y-H+.2))+.55*smoothstep(ke*2.,0.,min(vU.x,vT.x-vU.x)):0.;vec3 rk=tip==2?vec3(1.,.36,.62):tip==3?vec3(1.,.62,.16):tip==1?vec3(.35,.45,.62):mix(vec3(.05,.46,.92),vec3(.10,.80,.74),step(.55,sd));al=vec3(.012,.016,.027);ro=mix(.35,.95,ust);F0=vec3(mix(.05,.004,ust));em=em*.55+rk*kn*(.10+.16*s2)*smoothstep(2600.,300.,dist)+rk*.0022*(ust<.5?1.:1.8);}
  else{float g=dot(al,vec3(.3,.5,.2));em=vec3(0.);F0=vec3(.03);ro=.92;
   if(uStil<3.5)al=ust>.5?vec3(.40)*clamp(g/.20,.6,1.45):vec3(.70)*clamp(g/.28,.10,1.12);
   else if(uStil<4.5){float h=h11(sd*37.3)*6.;vec3 q=h<1.4?vec3(.88,.80,.62):h<2.4?vec3(.82,.42,.40):h<3.2?vec3(.46,.62,.76):h<4.2?vec3(.90,.88,.82):h<5.2?vec3(.86,.62,.26):vec3(.52,.66,.48);if(ust>.5)q=duz?vec3(.84,.72,.52):mix(vec3(.74,.17,.10),vec3(.60,.27,.14),h11(sd*91.))*clamp(g/.17,.62,1.25);else q=mix(vec3(.06,.07,.15),q,smoothstep(.07,.17,g));vec3 is=duzIsik();em=q*is*(ust>.5?.80:.62+.16*N.x);al=q*.22;}
   else{al=mix(vec3(g),al,1.45)*1.25+.035;al*=.86+.28*texture(tNoise,vP.xz*.021+vP.y*.013).b;}}}`;
GL.stilAgac = /* glsl */`if(uStil>.5){stilHazir=1.;if(uStil<1.5){al=vU.x>.5?vec3(.35,.27,.19):mix(vec3(.24,.40,.15),vec3(.36,.52,.24),b)*(vC.r>.15?1.15:1.);if(uKatman>.5)al=uKatman>2.5&&uKatman<3.5?mix(vec3(.05,.44,.10),vec3(.16,.66,.20),b):mix(vec3(dot(al,vec3(.33))),al,.2)*1.15;}else if(uStil<2.5)al=vec3(.008,.040,.034);else if(uStil<3.5)al=vec3(vU.x>.5?.20:mix(.16,.44,b));else if(uStil<4.5)al=vU.x>.5?vec3(.42,.22,.12):mix(vec3(.10,.30,.12),vec3(.38,.60,.22),smoothstep(.35,.6,b))*1.15;else al=mix(vec3(dot(al,vec3(.33))),al,1.3)*1.7;}`;
GL.stilArac = /* glsl */`if(uStil>1.5&&uStil<2.5&&k<2)al*=.15;`;
GL.stilSimge = /* glsl */`if(uStil>.5){stilHazir=1.;if(uStil<1.5){al=mix(al,vec3(dot(al,vec3(.33)))*vec3(1.12,.98,.80),.35)*1.12;em*=.3;if(uKatman>.5)al=mix(al,uKatman<1.5?vec3(.05,.56,.52):uKatman>4.5?vec3(.80,.79,.76):vec3(.66,.65,.62),.72);}else if(uStil<2.5){al*=.30;em+=vec3(1.,.50,.14)*(.05+.10*smoothstep(.2,1.,abs(N.y)))*(.6+.6*a);}
  else{float g=dot(al,vec3(.3,.5,.2));em*=0.;if(uStil<3.5)al=vec3(clamp(g*1.45,.03,.80));else if(uStil<4.5){vec3 q=mix(vec3(g),al,1.6)*1.45;if(abs(al.r-al.b)<.09&&al.b>al.r+.02&&g<.36)q=vec3(.34,.50,.70)*clamp(g/.24,.6,1.3);q=clamp(q,.0,.92);em+=q*duzIsik()*.66;al=q*.26;}else al=clamp(mix(vec3(g),al,1.4)*1.25,0.,.9);}}`;
GL.stilSu = /* glsl */`if(uStil>.5){vec3 is=duzIsik();if(uStil<1.5)c=mix(vec3(.30,.50,.60)*is,c,.22);else if(uStil<2.5)c=c*.30+vec3(.0008,.004,.008);
  else if(uStil<3.5){float d=distance(uCam,vP),L=log2(max(d,70.)/70.),l0=floor(L),ar[2];for(int i=0;i<2;i++){float k=2.6*exp2(l0+float(i)),y=(vP.z*.96+vP.x*.28)/k+(texture(tNoise,vP.xz/(k*46.)).r-.5)*5.+(uTime*.10),w=clamp(fwidth(y),.02,1.),u=texture(tNoise,vec2(vP.x*.96-vP.z*.28,floor(y)*k*3.7)/(k*30.)).r;ar[i]=smoothstep(.10+w,.10-w*.2,abs(fract(y)-.5))*smoothstep(.44,.52,u)*smoothstep(.75,.35,w);}
   float y=mix(ar[0],ar[1],smoothstep(.5,.95,L-l0)),g=smoothstep(.02,.30,dot(c,vec3(.3,.5,.2))/max(dot(is,vec3(.33)),1e-3));float uz=-sd,kk=1.9*exp2(L),k0=1.9*exp2(l0),kc=0.;for(int i=0;i<2;i++){float k=k0*exp2(float(i)),a=uz/k,w=clamp(fwidth(a),.02,1.),n=floor(a);kc+=(i==0?1.-smoothstep(.3,.95,L-l0):smoothstep(.3,.95,L-l0))*smoothstep(.17+w*.5,.17-w*.4,abs(fract(a)-.5))*smoothstep(7.,3.,n)*step(0.,a)*smoothstep(.8,.4,w);}
   y=max(y*smoothstep(3.,7.,uz/kk),max(kc,smoothstep(.55,.30,abs(uz)/kk)*step(-1.,uz)));c=vec3(mix(.84,1.,g)*(1.-.94*y))*is*1.35;}
  else if(uStil<4.5){float d=distance(uCam,vP),L=log2(max(d,90.)/90.),l0=floor(L),ar[2];for(int i=0;i<2;i++){float k=11.*exp2(l0+float(i));vec2 g=vec2(vP.x+vP.z*.35,vP.z*.94-vP.x*.33)/k;float w=clamp(length(fwidth(g))*.7,.012,.5),r=pul(g);ar[i]=max(smoothstep(.030+w,.030-w*.3,abs(r-.455)),max(smoothstep(.022+w,.022-w*.3,abs(r-.32)),smoothstep(.022+w,.022-w*.3,abs(r-.19))))*smoothstep(.34,.10,w);}
   float y=mix(ar[0],ar[1],smoothstep(.55,.95,L-l0));c=mix(vec3(.075,.18,.32),vec3(.66,.74,.76),y*.60)*is;}
  else{float n=texture(tNoise,vP.xz/420.).r,m=texture(tNoise,vP.xz/90.).b;c=mix(mix(vec3(.10,.40,.52),vec3(.34,.64,.68),smoothstep(.3,.7,n))*(.82+.36*m)*is,min(c,is*1.1),.35);}}`;
GL.hepsi = GL.temel + GL.gok + GL.golge + GL.isik + `vec3 duzIsik(){return (uKeyCol*max(uKeyDir.y,.0)+ambient(vec3(0.,1.,0.)))/PI;} // düz bir yüzeye düşen ışık
vec3 yukTon(float m){vec3 q=mix(vec3(.36,.66,.32),vec3(.86,.84,.36),smoothstep(6.,30.,m));q=mix(q,vec3(.95,.62,.18),smoothstep(30.,70.,m));q=mix(q,vec3(.78,.30,.12),smoothstep(70.,130.,m));return mix(q,vec3(.46,.15,.16),smoothstep(130.,230.,m));}
vec3 yokTon(float e){vec3 q=mix(vec3(.16,.60,.26),vec3(.96,.80,.14),smoothstep(3.,5.,e));q=mix(q,vec3(.96,.42,.05),smoothstep(7.,10.,e));return mix(q,vec3(.76,.06,.08),smoothstep(11.5,15.,e));} // yüzde eğim
// iç içe balık pulu: minyatürlerdeki deniz. Öndeki sıra arkadakini örter
float pul(vec2 g){float j=ceil((g.y-.5)*4.);for(int i=0;i<3;i++,j+=1.){float r=length(vec2(fract(g.x-.5*mod(j,2.)+.5)-.5,g.y-j*.25));if(r<.5)return r;}return .5;}`;
// uGecis: 0 ana · 1 gölge · 2 yansıma
GL.fragBas = GL.hepsi + /* glsl */`uniform float uGecis,uSuKes,uKatman; layout(location=0) out vec4 oC; in vec3 vP;
#define GOLGE_CIK if(uGecis==1.){oC=vec4(1.);return;}
`;
function malzeme(o) {
  const m = new THREE.ShaderMaterial(Object.assign({ glslVersion: THREE.GLSL3 }, o));
  m.uniforms = Object.assign({}, U, o.uniforms || {}); return m;
}
// Tam ekran geçiş
const FS = (() => {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  const mesh = new THREE.Mesh(g); mesh.frustumCulled = false; const scene = new THREE.Scene(); scene.matrixWorldAutoUpdate = false; scene.add(mesh); const cam = new THREE.Camera();
  return { mesh, scene, cam };
})();
const FSV = `out vec2 vUv; void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
function fsMat(frag, uniforms = {}, extra = {}) { return malzeme({ vertexShader: FSV, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false, ...extra }); }
function fsCiz(mat, hedef, katman = 0) { FS.mesh.material = mat; R.setRenderTarget(hedef, katman); R.render(FS.scene, FS.cam); }
function hedef(w, h, o = {}) {
  return new THREE.WebGLRenderTarget(w, h, Object.assign({ type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, stencilBuffer: false, generateMipmaps: false }, o));
}
