// ─────────────────────────────────────────────────────────────
//  ATMOSFER: Hillaire (2020) — geçirgenlik, çoklu saçılma, gökyüzü tabloları
// ─────────────────────────────────────────────────────────────
const GUNES_E = 20, AY_E = .055;
const GL_ATM = GL.temel + /* glsl */`
const float RG=6360.,RT=6460.; uniform float uPus;
void ortam(float h,out vec3 sR,out float sM,out vec3 ext){float dR=exp(-h/8.),dM=exp(-h/1.2)*uPus,dO=max(0.,1.-abs(h-25.)/15.);
 sR=vec3(5.802,13.558,33.1)*1e-3*dR;sM=3.996e-3*dM;ext=sR+sM+.444e-3*dM+vec3(.650,1.881,.085)*1e-3*dO;}
float kure(vec3 o,vec3 d,float r){float b=dot(o,d),c=dot(o,o)-r*r,q=b*b-c;if(q<0.)return -1.;q=sqrt(q);float t=-b-q;return t>0.?t:-b+q;}
float kureYer(vec3 o,vec3 d){float b=dot(o,d),c=dot(o,o)-RG*RG,q=b*b-c;if(q<0.||b>0.)return -1.;return -b-sqrt(q);}
vec2 tUV(float h,float mu){return vec2(.5+.5*sign(mu)*sqrt(abs(mu)),h/(RT-RG));}
float fR(float c){return 3./(16.*PI)*(1.+c*c);}
float fM(float c,float g){return 3./(8.*PI)*(1.-g*g)*(1.+c*c)/((2.+g*g)*pow(max(1.+g*g-2.*g*c,1e-4),1.5));}
`;
class Atmosfer {
  constructor() {
    this.uPus = { value: 3.0 };
    this.tT = hedef(256, 64); this.tM = hedef(32, 32); this.tS = hedef(384, 192); this.tA = hedef(6, 1, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
    this.tS.texture.wrapS = THREE.RepeatWrapping;
    const tm = fsMat(GL_ATM + `in vec2 vUv;out vec4 o;void main(){float s=vUv.x*2.-1.,mu=sign(s)*s*s,h=vUv.y*(RT-RG);vec3 p=vec3(0.,RG+h,0.),d=vec3(sqrt(max(0.,1.-mu*mu)),mu,0.);
      if(kureYer(p,d)>0.){o=vec4(0.);return;}float T=kure(p,d,RT);vec3 od=vec3(0.);float t0=0.;for(int i=0;i<48;i++){float t1=T*pow(float(i+1)/48.,2.);vec3 q=p+d*(t0+t1)*.5;vec3 sR,e;float sM;ortam(length(q)-RG,sR,sM,e);od+=e*(t1-t0);t0=t1;}o=vec4(exp(-od),1.);}`, { uPus: this.uPus });
    const mm = fsMat(GL_ATM + `in vec2 vUv;out vec4 o;uniform sampler2D tT;void main(){float s=vUv.x*2.-1.,mu=sign(s)*s*s,h=max(vUv.y*(RT-RG),.02);vec3 sd=vec3(sqrt(max(0.,1.-mu*mu)),mu,0.),p=vec3(0.,RG+h,0.);vec3 L=vec3(0.),F=vec3(0.);
      for(int a=0;a<8;a++)for(int b=0;b<8;b++){float th=PI*2.*(float(a)+.5)/8.,ph=acos(1.-2.*(float(b)+.5)/8.);vec3 d=vec3(cos(th)*sin(ph),cos(ph),sin(th)*sin(ph));float g=kureYer(p,d),T=g>0.?g:kure(p,d,RT);vec3 tr=vec3(1.);float dt=T/20.;
       for(int i=0;i<20;i++){vec3 q=p+d*(float(i)+.3)*dt;float H=length(q)-RG;vec3 sR,e;float sM;ortam(H,sR,sM,e);vec3 st=exp(-e*dt),sc=sR+sM,sf=(sc-sc*st)/e;F+=tr*sf;vec3 up=normalize(q);L+=tr*sf*texture(tT,tUV(H,dot(up,sd))).rgb/(4.*PI);tr*=st;}
       if(g>0.){vec3 up=normalize(p+d*g);L+=tr*.12/PI*sat(dot(up,sd))*texture(tT,tUV(0.,dot(up,sd))).rgb;}}
      L/=64.;F/=64.;o=vec4(L/(1.-F),1.);}`, { uPus: this.uPus, tT: { value: this.tT.texture } });
    this.uSehir = { value: new V3() }; this.uE = { value: new V2(GUNES_E, 0) };
    this.sm = fsMat(GL_ATM + `in vec2 vUv;out vec4 o;uniform sampler2D tT,tM;uniform vec3 uSunDir,uMoonDir,uSehir;uniform vec2 uE;
      vec3 kat(vec3 q,vec3 d,vec3 l,vec3 sR,float sM,float H){float mu=dot(normalize(q),l),c=dot(d,l);vec2 uv=tUV(H,mu);return (sR*fR(c)+sM*fM(c,.8))*texture(tT,uv).rgb+(sR+sM)*texture(tM,uv).rgb;}
      void main(){float az=(vUv.x-.5)*2.*PI,s=vUv.y*2.-1.,el=sign(s)*s*s*PI*.5;vec3 d=vec3(sin(az)*cos(el),sin(el),-cos(az)*cos(el)),p=vec3(0.,RG+.28,0.);
      float g=kureYer(p,d),T=g>0.?g:kure(p,d,RT);vec3 L=vec3(0.),tr=vec3(1.);float t0=0.;
      for(int i=0;i<40;i++){float t1=T*pow(float(i+1)/40.,1.8),dt=t1-t0;vec3 q=p+d*(t0+dt*.4);float H=max(length(q)-RG,0.);vec3 sR,e;float sM;ortam(H,sR,sM,e);vec3 st=exp(-e*dt);vec3 S=kat(q,d,uSunDir,sR,sM,H)*uE.x+kat(q,d,uMoonDir,sR,sM,H)*uE.y;L+=tr*(S-S*st)/e;tr*=st;t0=t1;}
      L+=uSehir*exp(-max(el,0.)*5.5)+vec3(.00035,.0005,.001)*smoothstep(-.1,.4,el);o=vec4(L,1.);}`, { uPus: this.uPus, tT: { value: this.tT.texture }, tM: { value: this.tM.texture }, uSehir: this.uSehir, uE: this.uE });
    this.am = fsMat(GL.temel + `out vec4 o;uniform sampler2D tSky;uniform vec3 uKeyDir,uKeyCol;vec2 skyUV(vec3 d){float a=atan(d.x,-d.z)/(2.*PI)+.5,e=asin(clamp(d.y,-1.,1.));return vec2(a,.5+.5*sign(e)*sqrt(abs(e)/(PI*.5)));}
      void main(){int i=int(gl_FragCoord.x);vec3 n=vec3(i==0?1.:i==1?-1.:0.,i==2?1.:i==3?-1.:0.,i==4?1.:i==5?-1.:0.);vec3 S=vec3(0.),up=vec3(0.);
      for(int k=0;k<256;k++){float y=1.-2.*(float(k)+.5)/256.,a=float(k)*2.39996,r=sqrt(1.-y*y);vec3 d=vec3(cos(a)*r,y,sin(a)*r);vec3 c=d.y>0.?textureLod(tSky,skyUV(d),0.).rgb:vec3(0.);up+=c*max(d.y,0.);S+=c*max(dot(d,n),0.);}
      S*=4.*PI/256.;up*=4.*PI/256.;vec3 zem=(up+uKeyCol*max(uKeyDir.y,0.))*vec3(.16,.15,.13);S+=zem*(n.y<-.5?1.:n.y>.5?0.:.5);o=vec4(S,1.);}`);
    this.ilk = () => { fsCiz(tm, this.tT); fsCiz(mm, this.tM); }; U.tSky.value = this.tS.texture; U.tAmb.value = this.tA.texture;
  }
  gecirgen(h, mu) { // işlemci tarafında güneş rengi
    const RG = 6360, RT = 6460, r = RG + h, s = Math.sqrt(Math.max(0, 1 - mu * mu)); const b = r * mu, T = -b + Math.sqrt(b * b - r * r + RT * RT); const od = [0, 0, 0]; let t0 = 0;
    for (let i = 0; i < 60; i++) { const t1 = T * ((i + 1) / 60) ** 2, t = (t0 + t1) / 2, dt = t1 - t0, H = Math.max(0, Math.hypot(s * t, r + mu * t) - RG); const dR = Math.exp(-H / 8), dM = Math.exp(-H / 1.2) * this.uPus.value, dO = Math.max(0, 1 - Math.abs(H - 25) / 15); od[0] += (.005802 * dR + .00444 * dM + .00065 * dO) * dt; od[1] += (.013558 * dR + .00444 * dM + .001881 * dO) * dt; od[2] += (.0331 * dR + .00444 * dM + .000085 * dO) * dt; t0 = t1; }
    return od.map(x => Math.exp(-x));
  }
  guncelle() { fsCiz(this.sm, this.tS); fsCiz(this.am, this.tA); }
}
