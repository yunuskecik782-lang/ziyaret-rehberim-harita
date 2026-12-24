// ─────────────────────────────────────────────────────────────
//  BULUTLAR: içinden uçulabilen hacimsel katman
// ─────────────────────────────────────────────────────────────
const BY0 = 600, BY1 = 1380;
const GL_CIRRUS = /* glsl */`
// yüksek ince bulut: güneş battıktan sonra bile alttan kızarır
vec3 sirrus(vec3 c,vec3 d){if(d.y<.015)return c;vec2 p=(uCam.xz*.2+d.xz/(d.y+.045)*6200.);vec2 w=vec2(texture(tNoise,p/52000.).r,texture(tNoise,p/47000.+.4).r)-.5;p+=w*2600.;p+=uBulut.yz*2.;
 float a=textureLod(tNoise,vec2(p.x*.32+p.y*.2,p.y-p.x*.3)/21000.,0.).r,b=textureLod(tNoise,vec2(p.x*.5+p.y*.4,p.y*1.3-p.x*.6)/7600.,0.).a,e=textureLod(tNoise,p/60000.,0.).r;float k=smoothstep(.50,.98,a*.66+b*.12+e*.34)*smoothstep(.015,.16,d.y);
 float m=dot(d,uKeyDir);vec3 l=uCirrusCol*(mix(.045,.13,smoothstep(.1,.6,uGece))+.10*pow(sat(m*.5+.5),6.)+.35*pow(sat(m),60.))+gokRenk(vec3(0.,1.,0.))*.9;return mix(c,l,k*.72);}
`;
const GL_BUL = GL.hepsi + /* glsl */`
uniform sampler3D tVol; const float Y0=${BY0}.,Y1=${BY1}.;
float yog(vec3 p,bool ince,float uz){float h=(p.y-Y0)/(Y1-Y0);if(h<=0.||h>=1.)return 0.;float o=bulutOrtu(p.xz);if(o<=.02)return 0.;
 float ust=.30+.68*o;float prof=smoothstep(0.,.07,h)*(1.-smoothstep(ust*.45,ust,h));if(prof<=0.)return 0.;vec3 q=vec3(p.x+uBulut.y,p.y*1.1,p.z+uBulut.z);float n=textureLod(tVol,q/2300.,0.).r,m=textureLod(tVol,q/1130.+.31,0.).b;n=sat((n*.72+m*.42-.30)/.52);
 float d=sat(remap(n*(.35+.65*prof),1.-o,1.,0.,1.))*prof;if(d<=0.)return 0.;
 if(ince){float w=textureLod(tVol,q/520.+vec3(0.,-uTime*.0012,0.),0.).g,w2=textureLod(tVol,q/170.+.5,0.).g;float e=w*.60+w2*.40;if(uz<4200.){float w3=textureLod(tVol,q/61.+vec3(uTime*.004,.2,0.),0.).g;e=mix(e,w3,.34*smoothstep(4200.,900.,uz));}e=mix(1.-e,e,sat(h*5.))*.52;d=sat(remap(d,e*(1.-d*.55),1.,0.,1.));}
 return d;}
float hg(float c,float g){float g2=g*g;return (1.-g2)/(4.*PI*pow(1.+g2-2.*g*c,1.5));}
vec4 yuruyus(vec3 ro,vec3 rd,float tm,float j,int adim,float mz){
 float a=(Y0-ro.y)/rd.y,b=(Y1-ro.y)/rd.y;float t0=max(min(a,b),0.),t1=min(max(a,b),min(tm,mz));if(abs(rd.y)<1e-4){if(ro.y<Y0||ro.y>Y1)return vec4(0.,0.,0.,1.);t0=0.;t1=min(tm,mz);}if(t1<=t0)return vec4(0.,0.,0.,1.);
 float T=1.;vec3 S=vec3(0.);float c=dot(rd,uKeyDir);vec3 au=ambient(vec3(0.,1.,0.))/PI,ad=ambient(vec3(0.,-1.,0.))/PI;vec3 puf=pusRenk(rd);
 float ds0=24.;float t=t0+j*ds0*(1.+t0/1400.)*2.2;
 bool ince=false;int bos=0;
 for(int i=0;i<adim;i++){if(t>t1||T<.012)break;vec3 p=ro+rd*t;float ds=ds0*(1.+t/1400.);float d=yog(p,ince,t);
  if(!ince){if(d>0.){ince=true;bos=0;t=max(t-ds*2.05,t0);}else t+=ds*2.2;continue;}
  if(d<=.001){if(++bos>3)ince=false;t+=ds;continue;}bos=0;
  float od=0.,st=26.;vec3 q=p;for(int k=0;k<5;k++){q+=uKeyDir*st;od+=yog(q,k<2,1e4)*st;st*=1.75;}od*=.052;
  float h=(p.y-Y0)/(Y1-Y0);vec3 L=vec3(1.,.76,.62)*uGuc*uGece*.0050*(1.-h)*(1.-h);float A=1.,B=1.,C=1.;for(int k=0;k<3;k++){L+=uCloudCol*A*(hg(c,.78*C)*.65+hg(c,-.22*C)*.35)*exp(-od*B);A*=.55;B*=.32;C*=.5;}
  L*=mix(1.,1.-exp(-d*26.),.55)*2.5;vec3 gk=mix(ad*.9,au*1.35,sat(h*1.35+.12));gk=mix(vec3(dot(gk,vec3(.3,.5,.2))),gk,.75);L+=gk*mix(vec3(1.),vec3(.40,.47,.60),uGece*uGece*uGece)*(.45+.55*exp(-d*3.))*.86;
  float af=exp(-pusOD(ro,rd,t)*.9-t*2.4e-5);L=mix(puf,L,af);
  float sg=d*.052*ds,tr=exp(-sg);S+=T*(1.-tr)*L;T*=tr;t+=ds;}
 T=T<.02?0.:T;return vec4(S,T);}
`;
class Bulutlar {
  constructor(tVol) {
    this.sira = 0; this.tVol = { value: tVol }; const K = this.K = { tVol: this.tVol, tDepth: { value: null }, uInvP: { value: new M4() }, uCamW: { value: new M4() }, uPVP: { value: new M4() }, uNF: { value: new V2() }, tGec: { value: null }, uKar: { value: 0 }, uSifir: { value: 1 }, uAtla: { value: 0 }, uRes: { value: new V2() } };
    this.mat = fsMat(GL_BUL + `in vec2 vUv;out vec4 o;uniform sampler2D tDepth;uniform mat4 uInvP,uCamW;uniform vec2 uNF;uniform float uKar;
     void main(){vec4 v=uInvP*vec4(vUv*2.-1.,1.,1.);vec3 vd=normalize(v.xyz/v.w);vec3 rd=normalize(mat3(uCamW)*vd);float z=texture(tDepth,vUv).r;float tm=1e9;if(z<1.){float vz=uNF.x*uNF.y/(uNF.y-z*(uNF.y-uNF.x));tm=vz/-vd.z;if(tm<260.)tm=1e9;}
     float j=fract(ign(gl_FragCoord.xy)+uKar*.61803);o=yuruyus(uCam,rd,tm,j,${Q.bAdim},19000.);}`, K);
    this.tem = fsMat(GL_BUL + `in vec2 vUv;out vec4 o;uniform sampler2D tDepth,tGec;uniform mat4 uInvP,uCamW,uPVP;uniform float uSifir,uAtla;uniform vec2 uRes;
     vec4 kesk(sampler2D t,vec2 u,vec2 R){vec2 p=u*R,c=floor(p-.5)+.5,f=p-c,f2=f*f,f3=f2*f;vec2 a=-.5*f3+f2-.5*f,b=1.5*f3-2.5*f2+1.,d=-1.5*f3+2.*f2+.5*f,e=.5*f3-.5*f2,m=b+d;vec2 q0=(c-1.)/R,q1=(c+d/m)/R,q2=(c+2.)/R;vec4 s=texture(t,vec2(q1.x,q0.y))*(m.x*a.y)+texture(t,vec2(q0.x,q1.y))*(a.x*m.y)+texture(t,q1)*(m.x*m.y)+texture(t,vec2(q2.x,q1.y))*(e.x*m.y)+texture(t,vec2(q1.x,q2.y))*(m.x*e.y);float w=m.x*a.y+a.x*m.y+m.x*m.y+e.x*m.y+m.x*e.y;return max(s/w,0.);}
     void main(){vec4 c=texture(tDepth,vUv);if(uSifir>.5){o=c;return;}vec4 a=c,b=c,m1=c,m2=c*c;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){if(x==0&&y==0)continue;vec4 s=texture(tDepth,vUv+vec2(x,y)/uRes);m1+=s;m2+=s*s;}m1/=9.;m2/=9.;vec4 sd=sqrt(max(m2-m1*m1,0.));a=m1-sd*1.6;b=m1+sd*1.6;
     vec4 v=uInvP*vec4(vUv*2.-1.,1.,1.);vec3 rd=normalize(mat3(uCamW)*(v.xyz/v.w));float t=5000.;if(uCam.y<Y0)t=(Y0+150.-uCam.y)/max(rd.y,.03);else if(uCam.y>Y1)t=(uCam.y-Y1+150.)/max(-rd.y,.03);else t=900.;t=clamp(t,200.,12000.);
     vec4 q=uPVP*vec4(uCam+rd*t,1.);vec2 u=q.xy/q.w*.5+.5;if(q.w<=0.||any(lessThan(u,vec2(0.)))||any(greaterThan(u,vec2(1.)))){o=m1;return;}vec4 h=kesk(tGec,u,uRes);if(uAtla>.5){o=vec4(h.rgb,min(h.a,1.));return;}o=mix(clamp(h,a,b),c,${HAFIF ? '.14' : '.09'});}`, K);
    // su ve pul yansımaları için gökyüzü kubbesi
    this.kub = hedef(768, 192, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, wrapS: THREE.RepeatWrapping }); U.tDome.value = this.kub.texture; this.dilim = 0;
    this.kubM = fsMat(GL_BUL + GL_CIRRUS + `in vec2 vUv;out vec4 o;void main(){float az=(vUv.x-.5)*2.*PI,el=vUv.y*vUv.y*PI*.5;vec3 d=vec3(sin(az)*cos(el),sin(el),-cos(az)*cos(el));vec3 c=gokRenk(d);c=sirrus(c,d);vec4 b=yuruyus(vec3(uCam.x,min(uCam.y,500.),uCam.z),d,1e9,.5,48,15000.);o=vec4(c*b.a+b.rgb,1.);}`, { tVol: this.tVol });
  }
  boyut(w, h) { // çözünürlük değişince biriken bulut görüntüsü yeni boya taşınır, gökyüzü kumlanmaz
    const W = Math.max(64, Math.round(w * Q.bulut)), H = Math.max(36, Math.round(h * Q.bulut)), e = this.g0; if (e && e.width === W && e.height === H) return; this.ham?.dispose(); this.g1?.dispose(); for (const k of ['ham', 'g0', 'g1']) this[k] = hedef(W, H); this.K.uRes.value.set(W, H);
    if (e && !this.K.uSifir.value) { this.kopM ||= fsMat(GL.temel + `in vec2 vUv;out vec4 o;uniform sampler2D tMain;void main(){o=texture(tMain,vUv);}`, { tMain: { value: null } }); this.kopM.uniforms.tMain.value = e.texture; fsCiz(this.kopM, this.g0); fsCiz(this.kopM, this.ham); } else this.K.uSifir.value = 1; e?.dispose();
  }
  kubbe(hepsi) {
    const n = hepsi ? 1 : 8, w = 768 / n; this.kub.scissorTest = !hepsi; this.kub.scissor.set(this.dilim * w, 0, w, 192); this.kub.texture.generateMipmaps = hepsi || this.dilim === n - 1 || this.dilim === 3;
    fsCiz(this.kubM, this.kub); this.dilim = (this.dilim + 1) % n; }
  guncelle(depth, cam, pvp, kare) {
    const u = this.K; u.uKar.value = kare % 64; u.uInvP.value.copy(cam.projectionMatrixInverse); u.uCamW.value.copy(cam.matrixWorld); u.uNF.value.set(cam.near, cam.far); u.uPVP.value.copy(pvp);
    const atla = (HAFIF || AYAR.yuk) && this.sira++ & 1 && !u.uSifir.value; u.uAtla.value = atla ? 1 : 0; u.tDepth.value = depth; if (!atla) fsCiz(this.mat, this.ham); u.tDepth.value = this.ham.texture; u.tGec.value = this.g0.texture; fsCiz(this.tem, this.g1);[this.g0, this.g1] = [this.g1, this.g0]; u.uSifir.value = 0; }
}
