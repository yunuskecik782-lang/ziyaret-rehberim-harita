// ─────────────────────────────────────────────────────────────
//  ARAZİ (rıhtım 07b-rihtim.js'te)
// ─────────────────────────────────────────────────────────────
// katmanlar: 0 ana görüntü · 1 gölge düşüren · 2 suda yansıyan
function katman(m, ...l) { m.layers.disableAll(); for (const k of l) m.layers.enable(k); return m; }
let PUL;
const GZ = G; // ayrıntılı alanın ızgarası
// Çizilen zeminin köşesi [x, y, z, kaydı mı]. Kıyıya düşen köşe, rıhtım taşının altına (kıyıdan 4 birim içeri) kaydırılır: rıhtımın arkasında çukur kalmaz
function araziKose(i, j) {
  const q = j * G.nx + i, sd = SD[q], x = G.x0 + i * G.c, z = G.z0 + j * G.c; if (sd > -2.7 && sd < 9.5) { const e = 10, gx = (kiyi(x + e, z) - kiyi(x - e, z)) / 20, gz = (kiyi(x, z + e) - kiyi(x, z - e)) / 20, m = gx * gx + gz * gz; if (m > .4 || sd > 0) { /* aralık bir hücreden geniş olmalı: yoksa kıyıya düşen köşe bulunmayan yerde çukur kalır */ const t = m > .4 ? (4 - sd) / Math.sqrt(m) : 0; // dar burunda köşe yerinde kalır, yalnızca yükselir
    return [x + gx * t, 2.2, z + gz * t, 1]; } } return [x, HM[q], z, 0];
}
// Ayağın bastığı yüzey: yuk() ızgaranın yumuşak ara değeridir, çizilen zemin ise düz üçgenlerden kurulu ve kıyıda biraz alçaktır; aradaki fark insanı havada gösterir
function yuzey(x, z) {
  const il = IL.var && !icG(x, z), T = il ? IL.K.get(ilNo(x, z)) : G; if (!T?.HM) return yuk(x, z); if (!il) { const d = kiyi(x, z); if (d > -.5 && d < RIH.W) return RIH.H; }
  const fx = clamp((x - T.x0) / T.c, 0, T.nx - 1.001), fz = clamp((z - T.z0) / T.c, 0, T.nz - 1.001), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * T.nx + i, uc = (a, b, d, e, p, r) => p + r <= 1 ? a + p * (b - a) + r * (d - a) : e + (1 - p) * (d - e) + (1 - r) * (b - e);
  if (il || Math.min(SD[k], SD[k + 1], SD[k + T.nx], SD[k + T.nx + 1]) >= 9.5) return uc(T.HM[k], T.HM[k + 1], T.HM[k + T.nx], T.HM[k + T.nx + 1], u, v);
  let en = -1e9; const bak = (A, B, C) => { const D = (B[2] - C[2]) * (A[0] - C[0]) + (C[0] - B[0]) * (A[2] - C[2]); if (Math.abs(D) < 1e-6) return; const p = ((B[2] - C[2]) * (x - C[0]) + (C[0] - B[0]) * (z - C[2])) / D, r = ((C[2] - A[2]) * (x - C[0]) + (A[0] - C[0]) * (z - C[2])) / D; if (p > -.001 && r > -.001 && p + r < 1.001) en = Math.max(en, p * A[1] + r * B[1] + (1 - p - r) * C[1]); };
  for (let b = Math.max(j - 1, 0); b <= Math.min(j + 1, T.nz - 2); b++) for (let a = Math.max(i - 1, 0); a <= Math.min(i + 1, T.nx - 2); a++) { const P = araziKose(a, b), Q = araziKose(a + 1, b), R = araziKose(a, b + 1), S = araziKose(a + 1, b + 1); bak(P, R, Q); bak(Q, R, S); }
  return en > -1e8 ? en : yuk(x, z);
}
function araziKur() {
  const grup = new THREE.Group();
  // u: yol, alan ve yer; kaba: uzak karolar. Kabada yol ve parsel yoktur, kıyının ötesi hiç çizilmez
  const malz = (u, kaba) => malzeme({ defines: kaba ? { KABA: 1 } : {}, uniforms: { ...u, ...CIB.u, ...IL.u, ...YY.u },
    vertexShader: `in vec3 aGeo;out vec3 vP,vN,vG;void main(){vP=position;vN=normal;vG=aGeo;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
    fragmentShader: GL.fragBas + /* glsl */`in vec3 vN,vG;uniform sampler2D tYol,tAlan,tYolY;uniform vec4 uYolR,uYolY;CIB_UNI ILCE_UNI
    void main(){
#ifdef KABA
     if(vG.x<0.)discard;
     vec2 kn_=min(vP.xz-vec2(${IL.KX}.,${IL.KZ}.),vec2(${IL.KX + IL.kx * IL.KB}.,${IL.KZ + IL.kz * IL.KB}.)-vP.xz);float kenar=min(kn_.x,kn_.y)-900.*texture(tNoise,vP.xz/5200.).b;if(kenar<250.)discard;kenar=smoothstep(250.,3600.,kenar); // verinin bittiği yer denize karışır
#endif
     GOLGE_CIK vec3 N=normalize(vN),V=uCam-vP;float dist=length(V);V/=dist;vec2 x=vP.xz;float sd=vG.x,park=max(vG.y,0.),yogun=max(vG.z,0.),gol=smoothstep(.25,.6,-vG.y),tarla=max(-vG.z,0.);
     float a=texture(tNoise,x/137.).r,b=texture(tNoise,x/23.).b,c=texture(tNoise,x/760.).r;
     
#ifdef KABA
     bool ice=false;vec4 yo=vec4(0.);vec3 an=vec3(0.);
#else
     vec2 yu=(x-uYolR.xy)*uYolR.zw;bool ice=yu.x>0.&&yu.y>0.&&yu.x<1.&&yu.y<1.;vec4 yo=ice?texture(tYol,yu):vec4(0.);vec3 an=ice?texture(tAlan,yu).rgb:vec3(0.);
     if(ice&&uYolY.w>0.){vec2 yy=(x-uYolY.xy)*uYolY.z,yk_=abs(yy-.5);float yw=smoothstep(.497,.44,max(yk_.x,yk_.y));if(yw>0.)yo.rgb=mix(yo.rgb,textureLod(tYolY,yy,0.).rgb,yw);}
#endif
    
     float dY=(yo.r-.5)*32.,dA=(yo.g-.5)*32.,dP=(yo.b-.5)*16.,dD=(1.-yo.a)*6.,ay=max(fwidth(x.x),fwidth(x.y)),yak=smoothstep(900.,120.,dist),s1=max(ay,.12);
#ifndef KABA
     // yan yana iki yolun arasında kalan daracık ada: iki yanında da yol varsa asfalt sayılır, yoksa asfaltın ortasında taş lekesi görünür
     if(ice&&dY<.15&&dY>-1.8&&dist<900.){vec2 o=1.7*uYolR.zw,o2=o*vec2(.71,-.71),o1=o*.71;
#define YR(u) max(textureLod(tYol,yu+(u),0.).r,textureLod(tYol,yu+(u)*1.95,0.).r)
       float q=max(max(min(YR(vec2(o.x,0.)),YR(vec2(-o.x,0.))),min(YR(vec2(0.,o.y)),YR(vec2(0.,-o.y)))),max(min(YR(o1),YR(-o1)),min(YR(o2),YR(-o2))));dY=mix(dY,max(dY,1.),smoothstep(.505,.52,q));}
#endif
     float d_=texture(tNoise,x/7.3).g,e_=texture(tNoise,x/2.9).b;
     vec3 cim=mix(vec3(.030,.052,.016),vec3(.085,.088,.032),smoothstep(.35,.7,a*.6+c*.4))*(.7+.6*b);cim*=mix(1.,.72+.56*e_,yak);cim=mix(cim,vec3(.022,.042,.014),park*.65);cim*=1.+uMev.x*vec3(-.12,.14,-.05)+uMev.y*vec3(.34,.02,-.10);cim=mix(cim,dot(cim,vec3(.3,.6,.1))*vec3(1.06,1.,.66),uMev.z*.62);
     // tarlalar: bölgeden bölgeye yönü değişen uzun parseller; ekin, sürülmüş toprak, çayır. Çok uzakta renkleri birleşir
     if(tarla>.01){float r=floor(c*5.)*.6;mat2 M=mat2(cos(r),-sin(r),sin(r),cos(r));vec2 g=M*x/vec2(150.,84.);float sr_=floor(g.y);g.x=g.x*(.62+.7*h12(vec2(sr_,3.)))+h12(vec2(sr_,11.));vec2 id=floor(g),u_=fract(g);float bn=1.+floor(h12(id+77.)*2.99),ks=floor(u_.y*bn);vec2 f=abs(vec2(u_.x,fract(u_.y*bn))-.5);id+=vec2(ks*17.,ks*5.); /* sıralar kaydırılır, bazı tarlalar şeritlere bölünür: dama tahtası gibi durmasın */ float h=h12(id+31.),w=clamp(ay/74.,0.,1.);vec3 ek=h<.34?vec3(.115,.135,.045):h<.62?vec3(.205,.175,.085):h<.82?vec3(.130,.095,.062):vec3(.075,.105,.036);ek*=.82+.36*h12(id+5.);ek*=mix(1.,.90+.20*step(.5,fract((M*x).y/3.1)),smoothstep(700.,150.,dist));ek=mix(ek,cim*.8,smoothstep(.465-w*.1,.49,max(f.x,f.y)));ek=mix(ek,vec3(.137,.131,.058),smoothstep(.25,.9,w));ek=mix(ek,dot(ek,vec3(.3,.6,.1))*vec3(1.05,.98,.80),uMev.z*.5);cim=mix(cim,ek,smoothstep(.15,.6,tarla)*(1.-smoothstep(.1,.5,park)));}
     // yapı adasının içi: beton avlu, toprak, küçük bahçeler; her parsel kendi yüzeyini seçer
     vec2 pc=x/11.+(vec2(a,c)-.5)*1.4;float ph=h12(floor(pc)),pz=h12(floor(pc)+17.);vec2 pf=abs(fract(pc)-.5);float cz_=smoothstep(.5,.47,max(pf.x,pf.y));
     vec3 bet=mix(vec3(.150,.143,.132),vec3(.232,.219,.197),b)*(.74+.42*a)*(.86+.28*pz);bet*=mix(1.,.80+.38*d_,yak);vec2 kg=abs(fract(x/2.2)-.5);bet*=1.-.20*smoothstep(.47,.5,max(kg.x,kg.y))*smoothstep(200.,50.,dist);
     vec3 top_=mix(vec3(.135,.105,.072),vec3(.20,.165,.12),d_)*(.7+.5*b);float bah=smoothstep(.02,.10,dD/6.-.10)*cz_;
     vec3 kent=mix(bet,mix(top_,cim*1.25,smoothstep(.35,.62,b*.6+d_*.4)),bah*step(.46,ph)*(.55+.45*step(.72,ph)));kent*=mix(1.,.86,(1.-cz_)*yak);
     float yk=smoothstep(.04,.26,yogun)*(1.-.9*smoothstep(.25,.7,park));vec3 al=mix(cim,kent,yk);al=mix(al,vec3(.17,.14,.105)*(.7+.5*b),smoothstep(.80,.62,N.y)*.7);
     // park, meydan, otopark, şantiye, havuz
     float hv=0.;{ float cz2=smoothstep(.25,.6,an.r+(b-.5)*.12);al=mix(al,mix(cim,mix(vec3(.052,.095,.026),vec3(.068,.078,.044),uMev.z)*(.65+.6*b)*(.8+.35*e_),.62),cz2);
       vec2 tg=fract(x/1.9),tb=fract(x/vec2(3.8,7.6));vec3 tas=mix(vec3(.27,.255,.235),vec3(.36,.345,.315),h12(floor(x/1.9)))*(.72+.45*a);tas*=1.-.22*smoothstep(.07,.0,min(tg.x,tg.y))*smoothstep(160.,40.,dist);float tp=smoothstep(.18,.38,an.b)*(1.-smoothstep(.55,.7,an.b));vec2 bs=abs(fract(x/6.2)-.5);vec3 blk=mix(vec3(.205,.200,.188),vec3(.275,.268,.250),h12(floor(x/6.2)))*(.72+.45*a);blk*=1.-.34*smoothstep(.485,.5,max(bs.x,bs.y))*smoothstep(200.,50.,dist);blk*=1.-.30*smoothstep(.62,.80,d_);al=mix(al,mix(tas,blk,tp),smoothstep(.30,.62,an.g));
       float ot=smoothstep(.2,.35,an.g)*smoothstep(.62,.5,an.g)*mix(smoothstep(.02,.05,an.r)*smoothstep(.24,.13,an.r),1.,tp); /* otoparkın kırmızısı .067: meydanla çimin arasındaki geçiş otopark sanılmasın */ vec3 as=vec3(.078,.079,.082)*(.75+.5*b);float cg=smoothstep(.42,.47,abs(fract(x.x/3.)-.5))*step(.35,fract(x.y/11.));as=mix(as,vec3(.42),cg*smoothstep(240.,70.,dist)*.55*(1.-tp));as*=mix(1.,.86+.5*smoothstep(.45,.75,d_)*yak,tp);float sn=smoothstep(.05,.11,an.r)*(1.-smoothstep(.19,.25,an.r))*ot*tp;as=mix(as,mix(vec3(.150,.148,.143),vec3(.182,.177,.167),smoothstep(.40,.60,d_))*(.86+.16*b+.10*e_)*(1.-.16*smoothstep(.485,.5,max(bs.x,bs.y))*smoothstep(200.,50.,dist)),sn);al=mix(al,as,ot*.9);al=mix(al,cim*1.1,sn*.55*smoothstep(.70,.80,c*.7+b*.3));
       tp*=1.-smoothstep(.10,.30,an.g);al=mix(al,mix(top_*1.25,bet,.3+.4*a),tp*.85);hv=smoothstep(.62,.80,an.b);al=mix(al,mix(vec3(.018,.050,.056),vec3(.030,.066,.062),b*.6+a*.4),hv); }
     karPay=1.-.72*smoothstep(-s1,s1,dY)*yk;
     // uzak mahalleler: gerçek ev çizilmeyen yerde çatı mozaiği
     
#ifdef KABA
     float uz=yk*mix(.55,1.,smoothstep(1.5,8.,ay));
#else
     float uz=smoothstep(4200.,7000.,dist)*yk*smoothstep(300.,900.,sd)*(ice?smoothstep(5200.,7600.,dist):1.);uz=max(uz,yk*uIlce.z*mix(.55,1.,smoothstep(1.5,8.,ay)));
#endif
     if(uz>0.){float r=.5+floor(c*4.)*.35;mat2 M=mat2(cos(r),-sin(r),sin(r),cos(r));vec2 g=M*x/15.;vec2 id=floor(g),f=abs(fract(g)-.5);float h=h12(id);vec3 ca=h<.55?vec3(.36,.13,.065):h<.8?vec3(.38,.34,.30):vec3(.22,.21,.21);ca*=.6+.7*h12(id+7.);float ic=smoothstep(.46,.38,max(f.x,f.y)),or=smoothstep(3.,11.,ay);al=mix(al,mix(mix(vec3(.05),ca,ic),vec3(.232,.128,.088)*(.8+.4*a),or),uz*.85);}
     // yaya yolu ve parkların patikaları
     { float g=smoothstep(-s1,s1,dP);vec2 tt=fract(x/vec2(1.1,.7)+vec2(floor(x.y/.7)*.5,0.));vec3 py=mix(vec3(.25,.232,.205),vec3(.335,.315,.285),b)*(.78+.4*a);py*=1.-.25*smoothstep(.10,.0,min(tt.x,tt.y))*smoothstep(70.,20.,dist);al=mix(al,py,g*.92); }
     // uzak orman: ağaçların tek tek çizilmediği uzaklıkta tepe çıplak kalmaz, tepeden görünen taçlar zemine işlenir
     { float oz=smoothstep(.30,.60,park)*(1.-yk);
#ifndef KABA
       oz*=smoothstep(1300.,3400.,dist);
#endif
       if(oz>.01){vec2 g=x/9.,id=floor(g);float h=h12(id+53.),k7=fract(h*7.7),w=smoothstep(.25,1.1,ay/9.);vec2 q=g-id-.5-(vec2(h,k7)-.5)*.5;float ic=smoothstep(.60,.22,length(q)),ys=dot(q,uKeyDir.xz);
         vec3 ye_=mix(vec3(.032,.052,.018),vec3(.050,.074,.026),k7),ku=vec3(.062,.058,.040)*(.8+.6*h),ta=mix(ye_,h<.72?ku:ye_*.8,uMev.z);ta=mix(ta,h<.30?vec3(.24,.12,.020):h<.52?vec3(.20,.065,.016):h<.80?vec3(.21,.155,.030):ta,uMev.y);
         float lk=max(0.,log2(ay*1.5/11.)),lf=floor(lk),lS=11.*exp2(lf);vec2 lx=mat2(.8,.6,-.6,.8)*x/lS;float le=mix(h12(floor(lx)+91.),h12(floor(lx*.5)+91.),lk-lf); /* çok uzakta leke büyüklüğü piksele göre seçilir, doku düz renge dönmez */
         vec3 or_=mix(mix(vec3(.040,.058,.021),vec3(.052,.056,.034),uMev.z),mix(vec3(.060,.070,.024),vec3(.128,.082,.024),smoothstep(.15,.75,le)),uMev.y);ta=mix(ta*(.34+.86*ic)*(1.+1.1*ys),or_*(.46+.92*le),w)*(.72+.5*b)*(1.+uMev.x*vec3(.12,.62,.02));al=mix(al,ta,oz*(.80+.15*w));} }
     // kaldırım, bordür, asfalt; ana yolda şerit çizgisi
     { float kd=smoothstep(-2.5-s1,-2.5+s1,dY)*yk*(1.-smoothstep(.5,.8,an.r))*(1.-.7*uIlce.z);vec2 kf=abs(fract(x/1.25)-.5);vec3 kl=mix(vec3(.255,.245,.228),vec3(.315,.302,.280),h12(floor(x/1.25)))*(.76+.4*a);kl*=1.-.22*smoothstep(.45,.5,max(kf.x,kf.y))*smoothstep(110.,30.,dist);al=mix(al,kl,kd);
       float bo=smoothstep(-.42-s1,-.42+s1,dY);al=mix(al,vec3(.40,.385,.36)*(.8+.3*b),bo*yk*smoothstep(500.,150.,dist));
       float ro=smoothstep(-s1*.8,s1*.8,dY);float an_=smoothstep(-.6,.6,dA);vec3 as=mix(vec3(.088,.087,.087),vec3(.060,.062,.066),an_)*(.72+.52*b);as*=mix(1.,.82+.34*d_,yak);as=mix(as,vec3(.125,.118,.108)*(.75+.5*e_),(1.-an_)*smoothstep(.56,.62,c)*.7);as=mix(as,as*.72,smoothstep(.9,.1,dY)*.6);
       float cl=smoothstep(.16+s1*.6,.10,abs(dA-1.15))*smoothstep(.7,.95,dA);as=mix(as,vec3(.50,.49,.46)*(.7+.4*e_),cl*.75*smoothstep(520.,160.,dist));al=mix(al,as,ro*mix(1.,.45+.55*an_,uIlce.z)); }
     CIB_ZEMIN
     al=mix(al,mix(vec3(.30,.255,.18),vec3(.36,.32,.245),e_)*(.75+.4*b),uKum*smoothstep(9.5,4.,sd)*(1.-smoothstep(-2.5,-1.,dY))); // karoların kıyısı: kumsal
     {float yi=smoothstep(2.05,1.5,vP.y)*smoothstep(12.,9.5,sd)*(1.-uKum);al=mix(al,mix(vec3(.050,.050,.042),vec3(.030,.042,.020),e_)*(.7+.6*b),yi*.9);} // rıhtım duvarının dibi: ıslak, yosunlu taş
     al=mix(al,vec3(.016,.055,.062),gol);
     // duvar dibi koyulaşır: binalar zemine oturur
     float dip=mix(1.,mix(.58,1.,smoothstep(0.,3.4,dD)),yk*smoothstep(1800.,500.,dist));vec2 yol=vec2(smoothstep(-.4,.4,dY),smoothstep(-.4,.4,dA));vec3 stE=vec3(0.);STIL_ZEMIN
     ILCE_BOYA
#ifdef KABA
     al=mix(vec3(.035,.085,.105),al,kenar);
#endif
     float sh=golge(vP,N,gl_FragCoord.xy)*bulutGolge(vP);vec3 r=isikla(vP,N,V,al,mix(.93,.16,max(gol,hv*(1.-yol.r))),vec3(.03),mix(1.,.66,yk)*dip,sh)+stE;
     // sokak lambaları
     vec2 gu=sehirGucu(x);vec2 sg=x/34.;vec2 sid=floor(sg);vec2 sf=fract(sg)-.5-(h22(sid)-.5)*.6;float sl=exp(-dot(sf,sf)*70.)*2.6+.07;vec3 lr=mix(vec3(1.,.50,.17),vec3(1.,.74,.42),step(.6,h12(sid)));
     r+=al*lr*sl*yk*(gu.x*uGece*.85)+lr*gu.y*yk*.35*uGece*(.2+sl*.3);{float n=texture(tNoise,x/61.).r;n*=n;vec3 uz=vec3(1.,.60,.24)*(yol.g*(.10+.34*n)+yol.r*.030),yk3=al*vec3(1.,.70,.40)*(yol.g*(.36+1.25*n)+yol.r*.32+smoothstep(-6.,0.,dY)*.24);r+=mix(uz,yk3,smoothstep(1300.,280.,dist))*uGece*gu.x;} // uzaktan ışıklı yol ağı, yakından lambanın aydınlattığı asfalt
     if(uGecis==2.)r=mix(pusRenk(-V),r,exp(-pusOD(uCam,-V,dist)*.6));oC=vec4(r,1.);}`.replace('CIB_UNI', GL.cibUni).replace('ILCE_UNI', GL.ilUni).replace('ILCE_BOYA', GL.ilZemin).replace('CIB_ZEMIN', GL.cibZemin).replace('STIL_ZEMIN', GL.stilZemin)
  }), mat = malz({ tYol: YOL.uTex, tAlan: { value: YOL.alan }, uYolR: { value: YOL.R }, uKum: { value: 0 } });
  const kur = (ci, cj, ad, G = GZ, C = 50, et2 = 14) => {
    const { HM, SD, PM, DN } = G, n = C / ad + 1, tot = n * n + n * 4, p = new Float32Array(tot * 3), no = new Float32Array(tot * 3), ge = new Float32Array(tot * 3), ix = []; let mx = -1e9, mn = 1e9, k = 0;
    const koy = (i, j, dy) => { i = Math.min(i, G.nx - 1); j = Math.min(j, G.nz - 1); const q = j * G.nx + i, h = HM[q], sd = SD[q];
      const Y = G === GZ ? araziKose(i, j) : null; if (Y?.[3]) { p.set([Y[0], Y[1] - dy, Y[2]], k * 3); no.set([0, 1, 0], k * 3); ge.set([4, PM[q], DN[q]], k * 3); if (mx < 2.2) mx = 2.2; if (mn > 2.2) mn = 2.2; return k++; } const l = HM[j * G.nx + Math.max(i - 1, 0)], r = HM[j * G.nx + Math.min(i + 1, G.nx - 1)], u = HM[Math.max(j - 1, 0) * G.nx + i], d = HM[Math.min(j + 1, G.nz - 1) * G.nx + i]; let a = (l - r) / (2 * G.c), b = (u - d) / (2 * G.c); const L = 1 / hip(a, 1, b); p.set([G.x0 + i * G.c, h - dy, G.z0 + j * G.c], k * 3); no.set([a * L, L, b * L], k * 3); ge.set([SD[q], PM[q], DN[q]], k * 3); if (h > mx) mx = h; if (h < mn) mn = h; return k++; };
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) koy(ci + i * ad, cj + j * ad, 0);
    for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i; ix.push(a, a + n, a + 1, a + 1, a + n, a + n + 1); }
    if (mx < -14) return null;
    const et = (f, g2) => { let o = -1; for (let i = 0; i < n; i++) { const t = f(i), s = koy(ci + t[0] * ad, cj + t[1] * ad, et2); if (o >= 0) { const a = g2(i - 1), b = g2(i); ix.push(a, b, o, b, s, o, a, o, b, b, o, s); } o = s; } };
    et(i => [i, 0], i => i); et(i => [i, n - 1], i => (n - 1) * n + i); et(i => [0, i], i => i * n); et(i => [n - 1, i], i => i * n + n - 1);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(no, 3)); g.setAttribute('aGeo', new THREE.BufferAttribute(ge, 3)); g.setIndex(ix); g.computeBoundingSphere(); return g;
  };
  // Yakında 1'er hücrelik parçalar, uzakta 5 hücrede bir örneklenen kaba parçalar. Kaba parçalar 4 × 4'lük öbekler hâlinde tek seferde de çizilir (çizim çağrısı azalır).
  const parcalar = [], obek = new Map(), OB = 4;
  const birles = L => { let nv = 0, ni = 0; for (const g of L) { nv += g.attributes.position.count; ni += g.index.count; } const g = new THREE.BufferGeometry(), ix = new Uint32Array(ni); for (const k of ['position', 'normal', 'aGeo']) { const a = new Float32Array(nv * 3); let o = 0; for (const q of L) { a.set(q.attributes[k].array, o); o += q.attributes[k].array.length; } g.setAttribute(k, new THREE.BufferAttribute(a, 3)); } let o = 0, b = 0; for (const q of L) { const A = q.index.array; for (let i = 0; i < A.length; i++) ix[o + i] = A[i] + b; o += A.length; b += q.attributes.position.count; } g.setIndex(new THREE.BufferAttribute(ix, 1)); g.computeBoundingSphere(); return g; };
  const C = 50; for (let j = 0; j < G.nz - 1; j += C) for (let i = 0; i < G.nx - 1; i += C) {
    const a = kur(i, j, 1); if (!a) continue; const b = kur(i, j, 5); const ma = katman(new THREE.Mesh(a, mat), 0, 1, 2), mb = katman(new THREE.Mesh(b, mat), 0, 1, 2); grup.add(ma, mb); const q = { x: G.x0 + (i + C / 2) * G.c, z: G.z0 + (j + C / 2) * G.c, ma, mb }; parcalar.push(q);
    const k = Math.floor(i / C / OB) * 100 + Math.floor(j / C / OB); let o = obek.get(k); if (!o) obek.set(k, o = []); o.push(q);
  }
  const obekler = [...obek.values()].map(L => { const m = katman(new THREE.Mesh(birles(L.map(q => q.mb.geometry)), mat), 0, 1, 2); grup.add(m); return { L, m }; }), ufuk = [];
  // binalar önce çizilir, arazi onların kapattığı pikselleri boşuna hesaplamaz
  for (const m of grup.children) m.renderOrder = 2;
  // ufka kadar kaba arazi
  { const n = 251, s = 230, p = [], no = [], ge = [], ix = []; const ox = 600, oz = -2400, H = new Float32Array(n * n), D = duzlem(VERI.al('ufukSD'), n, n, 4), EL = duzlem(VERI.al('ufukH'), n, n, 1); const px = i => ox + (i - (n - 1) / 2) * s, ic = (x, z, m) => x > G.x0 + m && x < G.x1 - m && z > G.z0 + m && z < G.z1 - m;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = px(i), z = oz + (j - (n - 1) / 2) * s, q = j * n + i, d = D[q], h = araziYuk(d, EL[q]); H[q] = ic(x, z, 60) ? -60 : h - (ic(x, z, -260) ? 1.5 : 0); }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const q = j * n + i, I = clamp(i, 1, n - 2), J = clamp(j, 1, n - 2); const a = clamp((H[J * n + I - 1] - H[J * n + I + 1]) / (2 * s), -.5, .5), b = clamp((H[(J - 1) * n + I] - H[(J + 1) * n + I]) / (2 * s), -.5, .5), L = 1 / hip(a, 1, b); const x = px(i), z = oz + (j - (n - 1) / 2) * s; p.push(x, H[q], z); no.push(a * L, L, b * L); const pk = Math.max(smooth(.5, .62, fbm(x / 900, z / 900, 3)), smooth(-8200, -9800, z) * .9); ge.push(D[q], pk, D[q] > 30 && z > -11000 ? (1 - pk) * .8 : 0); if (i < n - 1 && j < n - 1 && Math.max(H[q], H[q + 1], H[q + n], H[q + n + 1]) > -20) ix.push(q, q + n, q + 1, q + 1, q + n, q + n + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(no, 3)); g.setAttribute('aGeo', new THREE.Float32BufferAttribute(ge, 3)); g.setIndex(ix); const m = katman(new THREE.Mesh(g, mat), 0, 2); m.frustumCulled = false; m.renderOrder = 3; grup.add(m); ufuk.push(m); }
  rihtimKur(grup);
  SAHNE.add(grup);
  // Bütün il: T karosunun 16 parçası ve uzaktan görünen tek parçası sahneye eklenir, uzaklaşınca silinir
  const karo = async (T, u) => {
    const mt = malz(u), L = []; for (let b = 0; b < 4; b++) for (let a = 0; a < 4; a++) { const x = T.kx + a * 600 + 300, z = T.kz + b * 600 + 300; if (icG(x, z)) continue; const g = kur(1 + a * 50, 1 + b * 50, 1, T, 50, 26); if (!g) continue; const ma = katman(new THREE.Mesh(g, mt), 0, 1, 2), mb = katman(new THREE.Mesh(kur(1 + a * 50, 1 + b * 50, 5, T, 50, 26) || kur(1 + a * 50, 1 + b * 50, 1, T, 50, 26), mt), 0, 1, 2); ma.renderOrder = mb.renderOrder = 2; L.push({ x, z, ma, mb }); await soluk(); }
    const o = { L, m: L.length ? katman(new THREE.Mesh(birles(L.map(q => q.mb.geometry)), mt), 0, 1, 2) : null }; if (o.m) o.m.renderOrder = 2; return o;
  };
  const ekle = o => { if (!o.m) return; o.m.visible = false; for (const q of o.L) { q.ma.visible = q.mb.visible = false; grup.add(q.ma, q.mb); } grup.add(o.m); obekler.push(o); }, cikar = o => { if (!o.m) return; const i = obekler.indexOf(o); if (i >= 0) obekler.splice(i, 1); for (const m of [o.m, ...o.L.flatMap(q => [q.ma, q.mb])]) { grup.remove(m); m.geometry.dispose(); } o.m.material.dispose(); };
  return { mat, malz, kur, birles, grup, ufuk, karo, ekle, cikar, lod(x, z) { for (const o of obekler) { let y = false; for (const q of o.L) { q.ma.visible = Math.max(Math.abs(q.x - x), Math.abs(q.z - z)) < 1700; if (q.ma.visible) y = true; } o.m.visible = !y; for (const q of o.L) q.mb.visible = y && !q.ma.visible; } } };
}
function geoDoku() {
  const N = G.nx * G.nz, d = new Uint16Array(N * 4), h = THREE.DataUtils.toHalfFloat; for (let i = 0; i < N; i++) { d[i * 4] = h(HM[i]); d[i * 4 + 1] = h(clamp(SD[i], -3000, 3000)); d[i * 4 + 2] = h(PM[i]); d[i * 4 + 3] = h(DN[i]); }
  const t = new THREE.DataTexture(d, G.nx, G.nz, THREE.RGBAFormat, THREE.HalfFloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; U.tGeo.value = t;
  const w = G.nx * G.c, H = G.nz * G.c; U.uGeoR.value.set(G.x0 - G.c / 2, G.z0 - G.c / 2, 1 / w, 1 / H);
}
