// ─────────────────────────────────────────────────────────────
//  GÜRÜLTÜ DOKULARI: hepsi açılışta GPU'da üretilir
// ─────────────────────────────────────────────────────────────
const GL_GUR = GL.temel + /* glsl */`
vec3 hp(vec3 p,float per){return h33(mod(p,per)+vec3(17.1,3.7,9.2))*2.-1.;}
float perlin(vec3 p,float per){vec3 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.);float r=0.;
 vec4 a,b;for(int k=0;k<8;k++){vec3 o=vec3(k&1,(k>>1)&1,(k>>2)&1);float v=dot(hp(i+o,per),f-o);if(k<4)a[k]=v;else b[k-4]=v;}
 vec4 m=mix(a,b,u.z);vec2 n=mix(m.xy,m.zw,u.y);return mix(n.x,n.y,u.x);}
float worley(vec3 p,float per){vec3 i=floor(p),f=fract(p);float d=1e9;for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 o=vec3(x,y,z);vec3 q=o+h33(mod(i+o,per))-f;d=min(d,dot(q,q));}return 1.-sat(sqrt(d));}
float pfbm(vec3 p,float per,int o){float s=0.,a=.5,n=0.;for(int i=0;i<o;i++){s+=a*perlin(p*per,per);n+=a;a*=.5;per*=2.;}return s/n;}
float wfbm(vec3 p,float per){return worley(p*per,per)*.625+worley(p*per*2.,per*2.)*.25+worley(p*per*4.,per*4.)*.125;}
`;
function gurultuKur() { // gölgelendiriciler hemen, çizimler ciz() çağrılınca yapılır
  const C = [], sonra = (...q) => C.push(q);
  const n2 = hedef(512, 512, { type: THREE.UnsignedByteType, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, anisotropy: 8 });
  sonra(fsMat(GL_GUR + `in vec2 vUv;out vec4 o;void main(){vec3 p=vec3(vUv,.5);float a=pfbm(p,4.,6)*.95+.5,b=wfbm(vec3(vUv,.2),7.);float c=pfbm(p,32.,3)*.9+.5,r=1.-abs(pfbm(vec3(vUv,.8),6.,5))*3.;o=vec4(sat(a),sat(b*1.1-.05),sat(c),sat(r));}`), n2);
  U.tNoise.value = n2.texture;
  const kp = hedef(512, 512, { type: THREE.UnsignedByteType, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, anisotropy: 8 });
  sonra(fsMat(GL_GUR + `in vec2 vUv;out vec4 o;
   float goz(vec2 p,float per,float s){p*=per;vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 u=vec2(x,y),q=u+.08+.84*h33(vec3(mod(i+u,per),s)).xy-f;float d=length(q);if(d<a){b=a;a=d;}else if(d<b)b=d;}return sat((b-a)*1.55);}
   void main(){vec2 w=vec2(pfbm(vec3(vUv,.13),5.,4),pfbm(vec3(vUv,.61),5.,4)),v=vUv+w*.10,z=vUv+w*.05+vec2(pfbm(vec3(vUv,.37),19.,2),pfbm(vec3(vUv,.83),19.,2))*.018;
   float A=goz(v,6.,3.),B=goz(z,15.,7.),C=goz(z,37.,11.),E=goz(vUv,80.,5.),n=sat(pfbm(vec3(vUv,.45),9.,4)*.9+.5);
   o=vec4(sat(A*.46+B*.30+C*.16+(n-.5)*.35),sat(B*.44+C*.34+E*.14+(n-.5)*.25),E,n);}`), kp);
  U.tKop.value = kp.texture;
  const vol = (n, frag) => {
    const t = new THREE.WebGL3DRenderTarget(n, n, n, { type: THREE.UnsignedByteType, format: THREE.RGBAFormat, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, depthBuffer: false, generateMipmaps: true });
    t.texture.wrapR = THREE.RepeatWrapping; const m = fsMat(GL_GUR + frag, { uZ: { value: 0 } });
    for (let i = 0; i < n; i++) { sonra(m, t, i, n); }
    return t.texture;
  };
  const N = kaliteNo > 0 ? 128 : 64;
  const tVol = vol(N, `in vec2 vUv;uniform float uZ;out vec4 o;void main(){vec3 p=vec3(vUv,uZ);float pn=pfbm(p,4.,5)*.5+.5;float w=wfbm(p,4.);float pw=remap(mix(1.,pn,.75)*1.,0.,1.,w*.62,1.);pw=sat(remap(pn*1.15,w*-.55+.42,1.,0.,1.));float dt=wfbm(p,8.);o=vec4(pw,dt,w,1.);}`);
  // pul dokusu: rgb = eğim, a = kabartma (3B hücre)
  const tPul = vol(96, `in vec2 vUv;uniform float uZ;out vec4 o;
   vec2 F(vec3 p){float per=12.;p*=per;vec3 i=floor(p),f=fract(p);float a=9.,b=9.;for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 u=vec3(x,y,z);vec3 q=u+.15+h33(mod(i+u,per))*.7-f;float d=length(q);if(d<a){b=a;a=d;}else if(d<b)b=d;}return vec2(a,b);}
   float K(vec3 p){vec2 f=F(p);float e=f.y-f.x;return smoothstep(0.,.32,e)*(.62+.38*(1.-f.x));}
   void main(){vec3 p=vec3(vUv,uZ);float e=.0055,h=K(p);vec3 g=vec3(K(p+vec3(e,0,0))-K(p-vec3(e,0,0)),K(p+vec3(0,e,0))-K(p-vec3(0,e,0)),K(p+vec3(0,0,e))-K(p-vec3(0,0,e)));o=vec4(g*.5+.5,h);}`);
  return { tVol, tPul, ciz() { for (const [m, h, i, n] of C) { if (n) { h.texture.generateMipmaps = i === 0 || i === n - 1; m.uniforms.uZ.value = (i + .5) / n; } fsCiz(m, h, i); } } };
}
