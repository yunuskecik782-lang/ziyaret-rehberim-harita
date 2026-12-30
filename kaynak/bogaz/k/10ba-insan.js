// ─────────────────────────────────────────────────────────────
//  İNSANLAR: halka halka örülen gövde, eklemli yürüyüş, giysi ve kişi çeşitleri
//  Üç sadelik: insanGeo (yakın), YAKIN.gY (orta), YAKIN.gYu (uzak). Üçü de aynı gölgelendiriciyle yürür,
//  aynı kimlik her sadelikte aynı kişidir: yaklaşınca kıyafeti değişmez.
//  Parça türleri: 0 gövde · 1.3 yüz ve boyun · 2, 3 bacaklar (kesirlisi ayakkabı) · 4 saç, örtü ya da kasket · 5, 6 kollar (kesirlisi el)
//  7 örtünün omzu · 8 uzun manto · 9 sırt çantası · 10 el çantası · 11 kasket siperi · 12 ceket eteği · 13 uzun saç
// ─────────────────────────────────────────────────────────────
function halkaGeo(yap) {
  const p = [], n = [], a = [], ix = [], q = new V3();
  // H: aşağıdan yukarı halkalar [y, x, z, rx, rz]; sg: dilim; us: 1'den küçükse köşeli kesit
  const or = (H, sg, t, us = 1) => {
    const o = a.length, m = H.length; H.forEach(([y, x, z, rx, rz], i) => { const A = H[Math.max(0, i - 1)], B = H[Math.min(m - 1, i + 1)], dy = B[0] - A[0] || 1e-3; for (let k = 0; k <= sg; k++) { const u = (k + .5) / sg * TAU, c0 = Math.cos(u), s0 = Math.sin(u), c = Math.sign(c0) * Math.abs(c0) ** us, s = Math.sign(s0) * Math.abs(s0) ** us, L = Math.hypot(c * (rz + .004), s * (rx + .004)) || 1; q.set(c * (rz + .004) / L, -((B[3] - A[3]) * c0 * c0 + (B[4] - A[4]) * s0 * s0 + (B[1] - A[1]) * c0 + (B[2] - A[2]) * s0) / dy, s * (rx + .004) / L).normalize(); p.push(x + c * rx, y, z + s * rz); n.push(q.x, q.y, q.z); a.push(t); } });
    for (let i = 0; i + 1 < m; i++) for (let k = 0; k < sg; k++) { const b = o + i * (sg + 1) + k, c = b + sg + 1, sf = H[i][3] + H[i][4] < 1e-5, ss = H[i + 1][3] + H[i + 1][4] < 1e-5; if (!ss) ix.push(b, c, c + 1); if (!sf) ix.push(b, ss ? c : c + 1, b + 1); }
  };
  yap(or); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('aK', new THREE.Float32BufferAttribute(a, 1)); g.setIndex(ix); return g;
}
const insanGeo = () => halkaGeo(or => {
  or([[.50, -.004, 0, .076, .112], [.55, -.006, 0, .092, .130], [.61, -.004, 0, .094, .130], [.68, 0, 0, .088, .121], [.76, .004, 0, .100, .140], [.83, .002, 0, .104, .158], [.88, -.004, 0, .092, .168], [.912, -.008, 0, .070, .134], [.936, -.008, 0, .050, .074], [.955, -.006, 0, .043, .048]], 10, 0, .88);
  or([[.925, -.002, 0, .038, .041], [.975, .004, 0, .040, .042], [.988, .024, 0, .052, .036], [1.012, .020, 0, .068, .055], [1.045, .016, 0, .077, .064], [1.085, .013, 0, .076, .066], [1.12, .008, 0, .066, .058], [1.145, 0, 0, 0, 0]], 11, 1.3);
  or([[1.026, .090, 0, .012, .014], [1.038, .098, 0, .017, .013], [1.070, .089, 0, .007, .007]], 5, 1.3); for (const s of [1, -1]) or([[1.03, .006, s * .066, .012, .006], [1.055, .004, s * .070, .017, .008], [1.078, .002, s * .068, .010, .006]], 5, 1.3);
  or([[.985, -.050, 0, .030, .046], [1.03, -.026, 0, .068, .067], [1.075, -.012, 0, .086, .075], [1.115, -.006, 0, .080, .071], [1.146, -.004, 0, .054, .050], [1.166, -.004, 0, 0, 0]], 9, 4);
  or([[.868, -.006, 0, .118, .186], [.900, -.006, 0, .106, .168], [.938, 0, 0, .082, .112], [.975, .006, 0, .066, .070], [1.01, .008, 0, .074, .072], [1.05, -.002, 0, .080, .077]], 9, 7);
  or([[.13, 0, 0, .138, .172], [.22, 0, 0, .134, .168], [.33, 0, 0, .124, .160], [.44, 0, 0, .114, .150], [.57, -.004, 0, .102, .140]], 10, 8);
  or([[.615, -.130, 0, .012, .070], [.63, -.150, 0, .044, .098], [.72, -.166, 0, .066, .108], [.82, -.162, 0, .060, .104], [.885, -.140, 0, .034, .082], [.905, -.130, 0, 0, 0]], 8, 9, .7);
  or([[.225, .020, .236, .012, .012], [.235, .020, .236, .062, .026], [.40, .020, .236, .072, .030], [.405, .020, .236, .058, .004], [.485, .020, .218, .020, .004]], 8, 10, .6);
  or([[1.094, .062, 0, .078, .056], [1.102, .060, 0, .080, .058], [1.112, .040, 0, .060, .050]], 10, 11);
  or([[.44, -.002, 0, .112, .152], [.52, -.003, 0, .107, .146], [.62, -.003, 0, .099, .136]], 10, 12, .9);
  or([[.84, -.088, 0, .018, .060], [.90, -.082, 0, .030, .072], [.98, -.060, 0, .044, .076], [1.05, -.032, 0, .062, .079], [1.10, -.016, 0, .074, .076]], 8, 13);
  for (const s of [1, -1]) {
    const b = s > 0 ? 2 : 3, k = s > 0 ? 5 : 6, z = s * .070;
    or([[.045, -.014, z, .036, .035], [.12, -.018, z, .042, .039], [.20, -.022, z, .052, .046], [.285, -.004, z, .050, .047], [.40, .004, z, .066, .060], [.53, -.002, z, .080, .070]], 7, b); or([[0, .034, z, 0, 0], [0, .034, z, .096, .038], [.026, .032, z, .097, .041], [.052, .012, z, .070, .039], [.085, -.012, z, .038, .036]], 7, b + .3, .85);
    or([[.548, .016, s * .211, .030, .027], [.62, .004, s * .210, .038, .035], [.70, -.004, s * .206, .041, .038], [.79, -.006, s * .198, .046, .042], [.865, -.008, s * .184, .050, .045], [.905, -.008, s * .152, .034, .032]], 6, k); or([[.446, .030, s * .210, .008, .007], [.470, .028, s * .211, .026, .014], [.515, .022, s * .212, .030, .019], [.555, .016, s * .211, .022, .021]], 5, k + .3);
  }
});
// Orta: 60 birimden 200 birime; uzak: birkaç piksellik kişi
const insanOrta = () => halkaGeo(or => {
  or([[.50, 0, 0, .086, .125], [.70, 0, 0, .090, .125], [.86, 0, 0, .098, .180], [.945, -.004, 0, .040, .050]], 6, 0); or([[.93, 0, 0, .040, .042], [1.02, .022, 0, .070, .058], [1.11, .012, 0, .070, .060]], 5, 1.3); or([[1.00, -.040, 0, .050, .062], [1.09, -.012, 0, .086, .076], [1.165, -.004, 0, 0, 0]], 6, 4);
  or([[.14, 0, 0, .134, .168], [.56, 0, 0, .104, .142]], 6, 8); for (const s of [1, -1]) { or([[0, .010, s * .072, .055, .036], [.285, -.004, s * .072, .050, .047], [.53, 0, s * .070, .080, .072]], 4, s > 0 ? 2 : 3); or([[.47, .024, s * .212, .026, .022], [.70, -.004, s * .206, .040, .036], [.90, -.008, s * .165, .044, .040]], 3, s > 0 ? 5 : 6); }
});
const insanUzak = () => halkaGeo(or => { or([[.48, 0, 0, .084, .13], [.88, 0, 0, .098, .20], [.94, 0, 0, .05, .06]], 4, 0); or([[.94, 0, 0, .05, .05], [1.03, .006, 0, .082, .072], [1.15, -.004, 0, 0, 0]], 4, 1.3); for (const s of [1, -1]) or([[0, .008, s * .072, .055, .036], [.52, 0, s * .070, .078, .070]], 3, s > 0 ? 2 : 3); });
// Yaya yolcusunun yeri. Komşu iki sıranın bir bölümü yan yana yürüyen çifttir; yan: kişinin yol ekseninden kaçıklığı
GL.yoldaYaya = /* glsl */`uniform float uTime;in float aK;in vec4 iA,iB,iC;in vec2 iD;
vec4 yolda(out vec2 yon,out float id,out float yan){vec2 a=iA.xy+modelMatrix[3].xz,b=iA.zw+modelMatrix[3].xz;float len=max(distance(a,b),.01),s=iC.x,ok=1.;yon=(b-a)/len;id=iD.y;yan=0.;
 if(iC.y>0.){float n=floor((iB.z-iC.z*uTime)/iC.y)+iC.x,m=mod(n,1014.),p=floor(m*.5),e=m-2.*p,g=h11(p*1.3+iD.x+5.);id=h11(m+iD.x);bool es=g<.44;float j=es?(e<.5?1.-.10/iC.y:.10/iC.y):.62*h11(m*1.7+iD.x+3.);
  yan=es?(h11(p*3.1+iD.x)-.5)*.5+(e-.5)*.46:(fract(id*51.3)-.5)*.9;s=(n+j)*iC.y+iC.z*uTime-iB.z;ok=step(0.,s)*step(s,len)*step(h11((es?p:m)*2.3+iD.x+9.),iD.y);ok*=smoothstep(0.,.35,min(iB.z+s,iB.w-iB.z-s));}
 return vec4(a+yon*s+vec2(-yon.y,yon.x)*iC.w,mix(iB.x,iB.y,s/len),ok);}
`;
GL.kisi = /* glsl */`uniform float uTime;in float aK;in vec4 iA,iB;
vec4 yolda(out vec2 yon,out float id,out float yan){yon=vec2(cos(iA.w),sin(iA.w));id=iB.y;yan=0.;return vec4(iA.xy+modelMatrix[3].xz,iA.z,1.);}
`;
// uAra: kare ağları ile yakın kümeler (10bc-yakinda.js) aynı kişiyi iki kez çizmesin diye görünen halka [merkez x, z, iç, dış]; uIc: gölgeye iç halka da düşer
GL.halka = /* glsl */`uniform vec4 uAra;uniform float uIc,uGecis;float halkada(vec2 p){float d=distance(p,uAra.xy);return step(uGecis==1.&&uIc>.5?0.:uAra.z,d)*step(d,uAra.w-.001);}
`;
// ic: yeri dışarıdan verilen kişi (iA: x, z, y, yön; iB: adım, kimlik, yürüyor mu, duruş: 1 elinde olta, 2 oturuyor). ince: yüz ve giysi ayrıntısı
function insanMalzemesi(ic, ince, ara = { value: new V4(0, 0, 0, 1e9) }, icG = 0) {
  return malzeme({ uniforms: { uIns: YAKIN.uIns, uAra: ara, uIc: { value: icG } }, vertexShader: GL.temel + (ic ? GL.kisi : GL.yoldaYaya + GL.halka) + /* glsl */`uniform float uIns;uniform vec3 uCam;out vec3 vP,vN;flat out vec3 vC;flat out float vBel;${ince ? 'out vec3 vM;flat out vec3 vH,vI;flat out vec4 vK;' : ''}
   const vec3 UST[14]=vec3[14](vec3(.018,.028,.065),vec3(.020,.020,.022),vec3(.060,.062,.068),vec3(.20,.20,.20),vec3(.34,.22,.11),vec3(.075,.085,.040),vec3(.15,.018,.022),vec3(.06,.11,.19),vec3(.52,.47,.38),vec3(.60,.59,.56),vec3(.42,.25,.035),vec3(.36,.035,.028),vec3(.03,.13,.14),vec3(.20,.28,.36));
   const vec3 ALT[6]=vec3[6](vec3(.030,.045,.085),vec3(.08,.13,.21),vec3(.016,.016,.018),vec3(.10,.10,.10),vec3(.23,.18,.115),vec3(.020,.026,.045));
   const vec3 ORT[8]=vec3[8](vec3(.55,.49,.40),vec3(.42,.24,.22),vec3(.03,.045,.10),vec3(.25,.30,.36),vec3(.26,.30,.22),vec3(.025,.025,.028),vec3(.20,.12,.075),vec3(.32,.26,.36));
   const vec3 MNT[8]=vec3[8](vec3(.020,.020,.022),vec3(.32,.21,.11),vec3(.020,.030,.065),vec3(.15,.15,.16),vec3(.12,.018,.026),vec3(.075,.085,.050),vec3(.40,.33,.24),vec3(.27,.17,.16));
   void don(inout vec3 p,inout vec3 n,vec2 c,float a){float s=sin(a),k=cos(a);vec2 e=p.xy-c;p.xy=c+vec2(e.x*k-e.y*s,e.x*s+e.y*k);n.xy=vec2(n.x*k-n.y*s,n.x*s+n.y*k);}
   void main(){vec2 d;float id,yan;vec4 q=yolda(d,id,yan);${ic ? '' : 'q.w*=step(uIns,distance(q.xy,uCam.xz))*halkada(q.xy);'}vBel=q.w;if(q.w<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
    float t=fract(id*7.9),u=fract(id*23.7),w=fract(id*51.3),h=fract(id*91.7),e=fract(id*131.9),yr=${ic ? 'iB.z' : 'step(.001,iC.y)'},poz=${ic ? 'iB.w' : 'iC.y>0.?0.:iC.z'};
    // tur: 0 erkek · 1 örtülü kadın · 2 saçı açık kadın · 3 çocuk
    int tur=poz==1.?0:w<.46?0:w<.80?1:w<.93?2:3,k=int(aK);float yas=tur==0?smoothstep(.76,.84,u):0.;bool cocuk=tur==3,canta=tur!=1&&h<(cocuk?.55:.20)&&poz<1.5,torba=!cocuk&&e<.24&&poz<.5,sapka=tur==0&&(yas>.5&&e>.4||h>.86)||cocuk&&h>.7,palto=e>.38&&e<.72&&!cocuk,tel=poz>2.5||!torba&&poz<.5&&e>.90;
    vec3 p=position,n=normal;bool yok=k==7||k==8?tur!=1:k==9?!canta:k==10?!torba:k==11?!sapka:k==12?tur==1||poz>1.5&&poz<2.5:k==13?tur!=2:false;if(yok){gl_Position=vec4(2.,2.,2.,1.);return;}
    ${ince ? 'vM=p;' : ''}bool bas=k==1||k==4||k==7||k==11||k==13;if(cocuk&&bas)p=vec3(0.,.94,0.)+(p-vec3(0.,.94,0.))*1.30;else if(cocuk&&k==0)p.xz*=.90;
    float en=cocuk?1.:mix(.94,1.10,e*e);if(k==0||k==8||k==12)p.xz*=vec2(mix(1.,en,smoothstep(.94,.74,p.y)),mix(1.,en,smoothstep(.94,.80,p.y)));if((tur==1||tur==2)&&!bas)p.z*=p.y>.72?.92:1.;if(k==4&&(sapka||tur==1))p.xz*=1.05;if(bas)p.xz*=vec2(.92,.86);else{p.z*=.79;p.x*=.88;n=normalize(n*vec3(.88,1.,.79));}/* yatay ölçek dikeyden küçüktür: insan eni ona göre daralır */if(k==12&&palto){p.y=.62-(.62-p.y)*1.95;p.xz*=1.+(.62-p.y)*.55;}if((k==2||k==3)&&(palto||tur==1)&&p.y>.28)p.xz=mix(p.xz,vec2(0.,p.z>0.?.062:-.062),.28);
    ${ic ? 'float f=iB.x;' : 'float f=iC.z*uTime*(cocuk?8.6:tur==1?7.6:6.5)+id*40.;'}float ad=yr*(tur==1?.31:palto?.35:.42)*(1.-.3*yas);bool sag=k==2||k==5||k==10;float g=f+(sag?0.:PI);
    // bacak: diz savrulurken bükülür, basan ayak yerde düz durur; oturanın dizleri önde
    if(k==2||k==3||(k==8&&poz>1.5&&poz<2.5)){bool ot=poz>1.5&&poz<2.5;float th=ot?1.50:ad*sin(g),fi=ot?1.46:yr*(.10+.95*pow(max(cos(g),0.),2.))*(ad*2.4);if(!ot)don(p,n,vec2(-.012,.065),fi*.55*smoothstep(.125,.05,p.y));don(p,n,vec2(-.004,.285),-fi*smoothstep(.325,.245,p.y));don(p,n,vec2(0.,.545),th*smoothstep(.57,.49,p.y));}
    else if(k==8||k==12){float y=max(.56-p.y,0.);p.x+=ad*.62*y*sin(f)*clamp(p.z/.08,-1.,1.);p.z*=1.+yr*.10*y*abs(sin(f));}
    if(k==5||k==6)p.z-=sign(p.z)*.030*smoothstep(.88,.60,p.y);if(k==5||k==6||k==10){float om=-ad*.92*sin(g)+.03,di=.20+yr*.16+yr*.22*max(-sin(g),0.);if(poz==1.){om=.95;di=.55;}else if(poz>1.5&&poz<2.5){om=.42;di=.95;}else if(tel&&sag){om=.50;di=1.75;}else if(yr<.5&&h>.55){float j=.5+.5*sin(uTime*1.1+id*70.);om=.35*j*j;di=.3+1.1*j*j;}else if(torba&&sag)om*=.35;
     if(k==10)p.x+=sin(om)*.41;else{don(p,n,vec2(-.004,.705),di*smoothstep(.745,.665,p.y));don(p,n,vec2(-.008,.885),om);}if(canta&&k!=10)p.z*=1.02;}
    if(bas){float b=(sin(uTime*.37+id*50.)*.28+(yr<.5?sin(uTime*.23+id*90.)*.25:0.)),s=sin(b),c=cos(b);p.xz=vec2(c*p.x-s*p.z,s*p.x+c*p.z);n.xz=vec2(c*n.x-s*n.z,s*n.x+c*n.z);if(tel){p.x+=.03*smoothstep(.95,1.15,p.y);}}
    if(p.y>.545&&k!=2&&k!=3)p.x+=(p.y-.545)*(yr*.035+yas*.16);if(poz>1.5&&poz<2.5)p.y-=.24;else p.y-=yr*.545*(1.-cos(ad*abs(sin(f))));p.y=max(p.y,0.);
    p*=(cocuk?.66+.20*fract(id*77.7):tur==0?1.07+.13*u:1.00+.12*u);
    vec3 ust=UST[int(pow(t,1.55)*13.99)],alt=ALT[int(fract(t*37.3)*5.99)],ten=mix(vec3(.50,.32,.215),vec3(.33,.195,.125),fract(u*7.3)),ort=ORT[int(fract(u*11.7)*7.99)],sac=mix(mix(vec3(.018,.013,.010),vec3(.09,.05,.028),fract(h*5.1)*fract(h*5.1)),vec3(.34,.33,.32),yas);
    if(tur==1){ust=MNT[int(t*7.99)];alt=mix(ust,vec3(.02),.6);}if(cocuk)ust=mix(ust,vec3(dot(ust,vec3(.33)))+(ust-.12)*1.6+.05,.5);ust=max(ust,.012);vec3 ba=sapka?mix(vec3(.05,.05,.055),alt,.4):tur==1?ort:sac,can=fract(e*17.)<.5?vec3(.03,.03,.035):fract(e*31.)<.5?vec3(.05,.08,.16):vec3(.28,.05,.03),tr=fract(e*23.)<.5?vec3(.55,.53,.48):vec3(.30,.17,.08);float kr=fract(aK);
    vec3 c=k==1?ten:k==2||k==3?(kr>.2?(fract(e*9.)<.35?vec3(.45):vec3(.022,.018,.016)):alt):k==4||k==11?ba:k==5||k==6?(kr>.2?ten:ust):k==7?ort:k==9?can:k==10?tr:k==13?sac:ust;${ince ? '' : 'if(k==1&&normal.x<.25)c=ba;if((k==2||k==3)&&p.y<.05)c*=.5;'}
    ${ince ? 'vH=ba;vI=tur==0&&t>.3?vec3(.45,.45,.44):mix(ust,ten,.7);vK=vec4(aK,float(tur),tur==0?h:-1.,canta?1.:0.);' : ''}
    ${ic || ince ? '' : 'if(uGecis==1.&&p.y<.62)p.xz+=normalize(n.xz+.001)*.055;/* ince bacak gölge haritasında kaybolmasın */'}vec3 X=vec3(d.x,0.,d.y),Z=vec3(-d.y,0.,d.x);vP=vec3(q.x,q.z-.015+p.y,q.y)+X*p.x+Z*(p.z+yan);vN=X*n.x+vec3(0.,n.y,0.)+Z*n.z;vC=c;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
    fragmentShader: GL.fragBas + /* glsl */`in vec3 vN;flat in vec3 vC;flat in float vBel;${ince ? 'in vec3 vM;flat in vec3 vH,vI;flat in vec4 vK;' : ''}void main(){if(vBel<.99&&ign(gl_FragCoord.xy)>vBel)discard;GOLGE_CIK vec3 N=normalize(vN),V=normalize(uCam-vP),al=vC;float ao=.85,ro=.82;${ince ? /* glsl */`
     int k=int(vK.x);float z=abs(vM.z),y=vM.y;bool on=vM.x>.02;
     if(k==1){// yüz: göz çukuru, göz, kaş, yanak, ağız; erkeklerin bir bölümünde sakal
      if(vM.x>.03&&y>.985){float e=length(vec2((z-.026)*.75,y-1.062));al*=1.-.30*smoothstep(.024,.008,e);al=mix(al,vec3(.55,.52,.48),smoothstep(.0105,.0085,length(vec2((z-.026)*.62,(y-1.062)*1.5))));al=mix(al,vec3(.02,.014,.01),smoothstep(.0052,.0038,length(vec2(z-.026,y-1.062))));al=mix(al,vC*.16,smoothstep(.0045,.003,abs(y-1.0795+z*z*3.))*smoothstep(.040,.036,z)*smoothstep(.010,.014,z));al*=1.+.12*smoothstep(.02,.006,length(vec2(z-.036,y-1.036)));if(vK.z>.45)al=mix(al,vec3(.045,.032,.024),(vK.z>.75?.85:.42)*smoothstep(1.026,1.016,y+z*z*-6.));al=mix(al,vC*vec3(.62,.34,.32),smoothstep(.0042,.0026,abs(y-1.0105))*smoothstep(.021,.016,z));al=mix(al,vH,vK.y==1.?smoothstep(.96,1.02,length(vec2(z/.049,(y-1.048)/.056))):smoothstep(-.002,.002,max(y-1.101+z*z*5.,min(z-.054,y-1.035))));}else if(vK.y==1.)al=vH;ro=.62;}
     else if(k==0||k==5||k==6||k==8||k==12||k==2||k==3){float kv=sin(y*88.+sin(vM.z*46.+vM.x*31.)*1.7)*sin(vM.z*53.+y*19.);al*=1.+.10*kv*(k==0?.6:1.);ao*=k==2||k==3?mix(.62,1.,smoothstep(.56,.36,y)):k==5||k==6?1.:mix(.72,1.,smoothstep(.0,.10,abs(vM.x)+.05));
      if(k==0&&on){float yk=min((.940-y)*.62,.024)*smoothstep(.835,.865,y);if(vK.y!=1.){al=mix(al,vI,smoothstep(.003,-.003,z-yk)*step(.84,y));al*=1.-.45*smoothstep(.006,.003,abs(z-yk))*step(.84,y);}al*=1.-.5*smoothstep(.0045,.002,z)*step(y,.81);if(vK.w>.5)al=mix(al,vec3(.03),smoothstep(.015,.012,abs(z-.082))*step(.70,y));}
      if((k==8||k==12)&&on)al*=1.-.45*smoothstep(.005,.002,z);if(k==12||k==8)al*=mix(.75,1.,smoothstep(0.,.02,y-(k==8?.13:.44)));}
     else if(k==4||k==13)al*=vK.y==1.?1.+.08*sin(y*140.+vM.x*60.):.85+.3*sin(atan(vM.z,vM.x)*46.+y*30.)*.5;else if(k==7)al*=1.+.12*sin(y*110.+sin(vM.z*40.)*2.5);else if(k==9)al*=1.-.5*smoothstep(.006,.003,abs(y-.76));else if(k==10)al*=y>.41?.4:1.;` : ''}
     float sh=golge(vP,N,gl_FragCoord.xy)*bulutGolge(vP);ao*=mix(.75,1.,sat((N.y+1.)*.8));vec3 r=isikla(vP,N,V,al,ro,vec3(.03),ao,sh)+vC*vec3(1.,.6,.3)*uGece*.10;oC=vec4(r,1.);}` });
}
