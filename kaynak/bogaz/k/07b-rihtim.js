// ─────────────────────────────────────────────────────────────
//  RIHTIM: kıyının eş yükselti çizgisinden çıkarılan taş set. Parçalar uç uca eklenir; taş dizileri kıyı boyunca kesintisiz sürer
// ─────────────────────────────────────────────────────────────
const RIH = { H: 2.35, W: 7.5, L: [] }; // L: zincirler, her biri [{ x, z, gx, gz, s }…]; g karaya bakan yön, s kıyı boyunca yol
function rihtimZincir() {
  const { nx, nz, c, x0, z0 } = G, S = [], an = q => Math.round(q[0] * 16) + ',' + Math.round(q[1] * 16), gr = (x, z) => { const e = 10, a = kiyi(x + e, z) - kiyi(x - e, z), b = kiyi(x, z + e) - kiyi(x, z - e), L = 1 / (Math.hypot(a, b) || 1); return [a * L, b * L]; };
  for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const q = j * nx + i, a = SD[q], b = SD[q + 1], d = SD[q + nx], e = SD[q + nx + 1], m = (a > 0) + (b > 0) + (d > 0) + (e > 0); if (m === 0 || m === 4) continue; const x = x0 + i * c, z = z0 + j * c, P = [];
    if ((a > 0) !== (b > 0)) P.push([x + c * a / (a - b), z]); if ((d > 0) !== (e > 0)) P.push([x + c * d / (d - e), z + c]); if ((a > 0) !== (d > 0)) P.push([x, z + c * a / (a - d)]); if ((b > 0) !== (e > 0)) P.push([x + c, z + c * b / (b - e)]);
    for (let k = 0; k + 1 < P.length; k += 2) { let A = P[k], B = P[k + 1]; const g = gr((A[0] + B[0]) / 2, (A[1] + B[1]) / 2); if ((B[0] - A[0]) * g[1] - (B[1] - A[1]) * g[0] < 0) [A, B] = [B, A]; if (Math.hypot(B[0] - A[0], B[1] - A[1]) > .02) S.push([A, B]); }
  }
  const bas = new Map(S.map((s, i) => [an(s[0]), i])), son = new Set(S.map(s => an(s[1]))), gec = new Uint8Array(S.length);
  const yuru = i => { const Z = []; let s = 0; for (; i !== undefined && !gec[i]; i = bas.get(an(S[i][1]))) { gec[i] = 1; const [A, B] = S[i]; if (!Z.length) { const g = gr(...A); Z.push({ x: A[0], z: A[1], gx: g[0], gz: g[1], s }); } s += Math.hypot(B[0] - A[0], B[1] - A[1]); const g = gr(...B); Z.push({ x: B[0], z: B[1], gx: g[0], gz: g[1], s }); } if (Z.length > 1) RIH.L.push(Z); };
  S.forEach((s, i) => { if (!son.has(an(s[0]))) yuru(i); }); S.forEach((s, i) => { if (!gec[i]) yuru(i); });
}
function rihtimKur(grup) {
  rihtimZincir(); const p = [], no = [], uv = [], { H, W } = RIH, quad = (A, B, C, D, n, k, u0, u1, a, b) => { p.push(...A, ...B, ...C, ...B, ...D, ...C); for (let i = 0; i < 6; i++) no.push(...n); uv.push(k, u0, a, k, u0, b, k, u1, a, k, u0, b, k, u1, b, k, u1, a); };
  for (const Z of RIH.L) for (let i = 0; i + 1 < Z.length; i++) { const A = Z[i], B = Z[i + 1], n = [-(A.gx + B.gx) / 2, 0, -(A.gz + B.gz) / 2], o = (q, t, y) => [q.x + q.gx * t, y, q.z + q.gz * t]; quad(o(A, 0, -3), o(B, 0, -3), o(A, .25, H), o(B, .25, H), n, 0, -3, H, A.s, B.s); quad(o(A, .25, H), o(B, .25, H), o(A, W, H), o(B, W, H), [0, 1, 0], 1, .25, W, A.s, B.s); quad(o(A, W, H), o(B, W, H), o(A, W + .1, 0), o(B, W + .1, 0), [-n[0], 0, -n[2]], 2, H, 0, A.s, B.s); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', sikYon(no)); g.setAttribute('aK', new THREE.Float32BufferAttribute(uv, 3));
  const m = katman(new THREE.Mesh(g, malzeme({ side: THREE.DoubleSide, vertexShader: `in vec3 aK;out vec3 vP,vN,vK;void main(){vP=position;vN=normal;vK=aK;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
    fragmentShader: GL.fragBas + /* glsl */`in vec3 vN,vK;void main(){GOLGE_CIK vec3 N=normalize(vN),V=normalize(uCam-vP);float b=texture(tNoise,vP.xz/11.).b,c=texture(tNoise,vP.xz/90.).r,e=texture(tNoise,(vP.xz+vP.y*3.)/2.3).g,ro=.86,ao=.92;vec3 al=mix(vec3(.23,.21,.18),vec3(.34,.31,.27),b)*(.7+.5*c);
      float w=max(fwidth(vK.y),fwidth(vK.z)),yk=1.-smoothstep(.10,.42,w);
      if(vK.x<.5){ // yüz: sıra sıra kesme taş, su çizgisinde ıslaklık, yosun ve midye izi
        float r=floor(vK.y/.62);vec2 t=vec2(vK.z/1.55+.5*mod(r,2.)+.3*h11(r+3.),vK.y/.62),id=floor(t),f=fract(t),q=min(f,1.-f)*vec2(1.55,.62);float d=min(q.x,q.y),dz=smoothstep(.06,.015,d)*yk,h=h12(id+7.);al*=mix(1.,.80+.42*h,yk);al*=1.-.55*dz;al*=.86+.26*e;N=normalize(N+(h33(vec3(id,3.))-.5)*.10*yk);
        float ku=smoothstep(.35,.65,texture(tNoise,vec2(vK.z*.05,.3)).r);al*=1.-.30*ku*smoothstep(.8,2.2,vP.y);float isl=smoothstep(1.35+.35*b,.15,vP.y),yo=smoothstep(.95,.25,vP.y+.6*(e-.5))*smoothstep(-.9,.0,vP.y);al=mix(al,al*.38,isl);al=mix(al,vec3(.040,.062,.020)*(.6+.9*e),yo*.85);ro=mix(.86,.30,isl);ao=.80;}
      else if(vK.x<1.5){ // üst: kenarda uzun kapak taşları, ardından sıralı döşeme ve su yolu
        float kp=smoothstep(1.42+w,1.42-w,vK.y),su=smoothstep(.16+w,.16-w,abs(vK.y-5.9));vec2 t1=vec2(vK.y/1.2,vK.z/2.4),t2=vec2(vK.y/.62,vK.z/1.05+.5*mod(floor(vK.y/.62),2.)),t=mix(t2,t1,step(.5,kp)),o=mix(vec2(.62,1.05),vec2(1.2,2.4),step(.5,kp)),f=fract(t),q=min(f,1.-f)*o;float h=h12(floor(t)+vec2(3.,kp*9.)),dz=smoothstep(.05,.012,min(q.x,q.y))*yk;
        vec3 ka=mix(vec3(.36,.345,.315),vec3(.44,.42,.385),b)*(.74+.4*c),dos=mix(vec3(.235,.222,.200),vec3(.315,.298,.268),h)*(.72+.5*c);al=mix(dos,ka*(.90+.18*h),kp);al*=.88+.22*e;al*=1.-.42*dz;al=mix(al,vec3(.055,.056,.058),su*yk*.8);al*=1.-.24*smoothstep(.62,.80,texture(tNoise,vP.xz/6.1).b)*yk;al*=mix(1.,.72,smoothstep(.55,.25,vK.y));N=normalize(N+(h33(vec3(floor(t),1.))-.5)*.035*yk);ro=mix(.86,.62,smoothstep(1.,.2,vK.y));}
      float sh=golge(vP,N,gl_FragCoord.xy)*bulutGolge(vP);vec3 r=isikla(vP,N,V,al,ro,vec3(.04),ao,sh);vec2 gu=sehirGucu(vP.xz);float s=texture(tNoise,vP.xz/170.).g;r+=al*vec3(1.,.6,.27)*(gu.x*uGece*(.06+.9*s*s*s*s)+gu.y*uGece*1.4);r+=al*vec3(1.,.70,.38)*lambaIsik(vK)*uGece*gu.x*2.4;if(uGecis==2.){float d=distance(uCam,vP);r=mix(pusRenk(-V),r,exp(-pusOD(uCam,-V,d)*.6));}oC=vec4(r,1.);}`.replace('void main', RIH_LAMBA + 'void main') })), 0, 2); grup.add(m);
}
// Rıhtım lambaları 36 birimde birdir (10c-sahil.js aynı aralıkla dizer); altlarındaki taş gece aydınlanır
const RIH_AR = 36, RIH_LAMBA = `float lambaIsik(vec3 k){if(k.x>1.5)return 0.;float z=(fract(k.z/${RIH_AR}.+.5)-.5)*${RIH_AR}.,x=k.x<.5?5.4:k.y-5.4,y=k.x<.5?k.y-2.35:0.;return exp(-(z*z+x*x+y*y)*.045)*.9+.03;}\n`;
