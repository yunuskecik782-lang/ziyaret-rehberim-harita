// ─────────────────────────────────────────────────────────────
//  KONAN KUŞLAR: vapur damında, rıhtım babasında, lambada martılar; meydanlarda güvercinler
//  Yaklaşınca havalanır, uzaklaşınca yerlerine dönerler
// ─────────────────────────────────────────────────────────────
const KON = { L: [], M: new Map(), n: -1, t: 0, m: null, EN: [90, 170, 260, 320][kaliteNo], R: [120, 170, 230, 280][kaliteNo], S: null, dam: new Map() };
const KON_MEYDAN = [[41.01705, 28.97185, 11, 60], [41.00625, 28.97640, 12, 40], [41.01060, 28.96480, 12, 60], [41.04790, 28.93450, 9, 44], [41.03690, 28.98510, 11, 50], [41.02655, 29.01590, 9, 40], [41.04720, 29.02690, 7, 40], [40.99050, 29.02380, 10, 44]];
function konGeo() {
  const f = (x, y, z) => { x = Math.abs(x); let d = elip(x, y, z, [0, .29, .06], [.135, .125, .30]); d = smin(d, kaps(x, y, z, [0, .34, -.13], [0, .49, -.21], .085, .062), .07); d = smin(d, elip(x, y, z, [0, .52, -.235], [.064, .062, .080]), .03); return smin(d, elip(x, y, z, [0, .305, .37], [.062, .022, .17]), .05); }, a = yuzeyAgi(f, [-.2, .1, -.42], [.2, .66, .62], .052), p = [], n = [], k = [], t3 = (A, B, C, no, t) => { for (const q of [A, B, C]) { p.push(...q); n.push(...no); k.push(t); } };
  for (const i of a.I) { p.push(a.P[i * 3], a.P[i * 3 + 1], a.P[i * 3 + 2]); n.push(a.N[i * 3], a.N[i * 3 + 1], a.N[i * 3 + 2]); k.push(0); }
  for (const s of [-1, 1]) { t3([s * .022, .515, -.30], [0, .535, -.30], [0, .495, -.415], [s * .8, .4, -.3], 3); t3([s * .022, .515, -.30], [0, .495, -.30], [0, .495, -.415], [s * .8, -.4, -.3], 3); for (const [x, z] of [[.012, 0], [0, .012]]) { t3([s * .05 - x, 0, .06 - z], [s * .05 + x, 0, .06 + z], [s * .05, .21, .06], [0, 0, 1], 4); } t3([s * .05 - .035, .004, -.02], [s * .05 + .035, .004, -.02], [s * .05, .004, .08], [0, 1, 0], 4);
    const u = (x, z) => [s * x, .36, z], y = [0, 1, 0]; t3(u(.08, -.12), u(.08, .16), u(.44, -.12), y, 1); t3(u(.08, .16), u(.44, .10), u(.44, -.12), y, 1); t3(u(.44, -.12), u(.44, .10), u(.92, .12), y, 2); }
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('aK', new THREE.Float32BufferAttribute(k, 1)); for (const q of ['iA', 'iB']) g.setAttribute(q, new THREE.InstancedBufferAttribute(new Float32Array(KON.EN * 4), 4).setUsage(THREE.DynamicDrawUsage)); g.instanceCount = 0; return g;
}
function konKur() {
  // iB: kanat evresi, açıklık (0 konmuş, 1 uçuyor), tür (0 martı, 1 güvercin), tohum
  const m = malzeme({ side: THREE.DoubleSide, vertexShader: GL.temel + /* glsl */`uniform float uTime;in float aK;in vec4 iA,iB;out vec3 vP,vN,vR;out float vK;flat out vec2 vT;void main(){vec3 l=position,n=normal;vR=l;vK=aK;vT=iB.zw;bool uc=iB.y>.5;
      if(aK>.5&&aK<2.5){if(!uc)l=vec3(0.,.3,0.);else{float s=sign(l.x),x=abs(l.x)-.08,a=sin(iB.x)*.80+.14,b=sin(iB.x-.9)*.7-.22,x1=min(x,.36),x2=max(x-.36,0.);l.x=s*(.08+x1*cos(a)+x2*cos(a+b));l.y+=x1*sin(a)+x2*sin(a+b);n=vec3(-s*sin(a),cos(a),0.);}}
      else if(aK>3.5){if(uc)l=vec3(0.,.3,.2);}
      else if(!uc){float t=uTime*.8+iB.w*60.;if(iB.z>.5){float g=smoothstep(.35,.75,sin(t*1.3))*(.55+.45*sin(uTime*9.+iB.w*20.))*.95,c=cos(g),q=sin(g);vec3 o=vec3(0.,.26,.04);l-=o;l.yz=mat2(c,-q,q,c)*l.yz;n.yz=mat2(c,-q,q,c)*n.yz;l+=o;}else{float w=smoothstep(.36,.46,l.y)*1.1*(smoothstep(-.3,.3,sin(t*.7))-.5+.35*sin(t*.23)),c=cos(w),q=sin(w);l.xz=mat2(c,q,-q,c)*(l.xz-vec2(0.,-.15))+vec2(0.,-.15);}}
      l*=iB.z>.5?.52:.72;float c=cos(iA.w),q=sin(iA.w);mat3 M=mat3(c,0.,-q,0.,1.,0.,q,0.,c);vP=iA.xyz+M*l;vN=M*n;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
    fragmentShader: GL.fragBas + /* glsl */`in vec3 vN,vR;in float vK;flat in vec2 vT;void main(){GOLGE_CIK vec3 N=normalize(vN),V=normalize(uCam-vP);if(dot(N,V)<0.)N=-N;int k=int(vK+.5);bool gv=vT.x>.5;float kn=smoothstep(.075,.10,abs(vR.x))*smoothstep(.24,.28,vR.y)*smoothstep(-.14,-.08,vR.z)*step(vR.y,.40);vec3 al;
      if(gv){float s=h11(vT.y*91.);vec3 gr=mix(vec3(.20,.225,.26),s<.2?vec3(.30,.20,.15):vec3(.34,.36,.40),step(.55,s));al=mix(gr,gr*.62,smoothstep(.42,.48,vR.y));al=mix(al,mix(vec3(.05,.17,.11),vec3(.17,.07,.20),step(.40,vR.y)),smoothstep(.34,.38,vR.y)*smoothstep(.47,.44,vR.y)*step(vR.z,-.06));float ku=smoothstep(.018,.012,abs(vR.z-.14))+smoothstep(.018,.012,abs(vR.z-.22));al=mix(al,vec3(.04),kn*ku*.8);if(k==1||k==2)al=gr*1.1;if(k==3)al=vec3(.06);if(k==4)al=vec3(.42,.08,.07);}
      else{al=vec3(.80,.80,.78);al=mix(al,vec3(.38,.41,.44),kn);al=mix(al,vec3(.025),smoothstep(.30,.36,vR.z)*max(kn,smoothstep(.40,.47,vR.z)));if(k==1)al=vec3(.44,.47,.50);if(k==2)al=mix(vec3(.44,.47,.50),vec3(.03),smoothstep(.70,.76,abs(vR.x)));if(k==3)al=vec3(.70,.42,.03);if(k==4)al=vec3(.62,.36,.06);}
      if(k==0)al=mix(al,vec3(.01),smoothstep(.013,.009,length(vR.yz-vec2(.532,-.262)))*step(.035,abs(vR.x)));karPay=-1.;oC=vec4(isikla(vP,N,V,al,.8,vec3(.03),1.,golgeHizli(vP)),1.);}` });
  KON.m = katman(new THREE.Mesh(konGeo(), m), 0); KON.m.frustumCulled = false; SAHNE.add(KON.m);
  KON.S = KON_MEYDAN.map(([a, b, r, n], i) => { const [x, z] = LL(a, b), L = []; for (let j = 0; j < n; j++) { const t = hash2(j, i + 40) * TAU, u = Math.sqrt(hash2(j + 77, i + 40)) * r, X = x + Math.cos(t) * u, Z = z + Math.sin(t) * u; if (kiyi(X, Z) < 2 || engel(X, Z) - yuk(X, Z) > 2 || YAKIN.ag && yolda(X - G.x0, Z - G.z0, .4) >= 0) continue; L.push([X, Math.max(yuk(X, Z), kiyi(X, Z) < RIH.W ? RIH.H : -9) + .02, Z, hash2(j * 3, i + 9)]); } return { x, z, L }; });
}
// Damdaki yer: ağın o noktasındaki en yüksek üçgen
function tepeBul(M, x, z) { let y = -1e9; for (const g of M) { const p = g.attributes.position.array; for (let i = 0; i < p.length; i += 9) { const ax = p[i], az = p[i + 2], bx = p[i + 3], bz = p[i + 5], cx = p[i + 6], cz = p[i + 8], d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(d) < 1e-6) continue; const u = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / d, v = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / d; if (u < 0 || v < 0 || u + v > 1) continue; const h = u * p[i + 1] + v * p[i + 4] + (1 - u - v) * p[i + 7]; if (h > y) y = h; } } return y; }
const vapurDam = () => damYerleri('ay', KON.dam.has('ay') ? null : CN.vp.children.filter(m => m.geometry?.attributes.aC && !m.geometry.index).map(m => m.geometry), 73.7, 5, 1); // vapurHazir'da, gövde dizileri ekran kartına gidip bırakılmadan bulunur
function damYerleri(ad, M, boy, en, on) { let L = KON.dam.get(ad); if (L) return L; L = []; for (let i = 0; i < 12; i++) { const u = (-.30 + .50 * hash2(i, 5)) * boy, s = (i & 1 ? 1 : -1) * (.62 + .22 * hash2(i, 8)) * en, x = on ? s : u, z = on ? -u : s, y = tepeBul(M, x, z); if (y > 4 && y < 14) L.push([x, y + .01, z, hash2(i, 13)]); } KON.dam.set(ad, L); return L; }
const konEkle = (id, y, tur, ta) => { let b = KON.M.get(id); if (!b) KON.M.set(id, b = { id, tur, h: y[3], d: 0, t: 0, p: new V3(y[0], y[1], y[2]), v: new V3(), f: y[3] * 20, w: y[3] * TAU, o: 0, ev: new V3(y[0], y[1], y[2]) }); b.ye = y; b.ta = ta; b.g = KON.t; return b; };
function konListe() {
  const K = KAM.position, R = KON.R, L = KON.L = []; KON.t++; if (K.y > R) return KON.M.clear();
  for (const t of CN.t) { if (t.tip !== 'vapur' && t.tip !== 'halic' || t.d2 > R * R) continue; const ay = CN.vp?.visible && CN.vpT === t, M = ay ? null : [t.m.geometry], Y = ay ? vapurDam() : damYerleri(t.tip, M, t.tip === 'vapur' ? 58 : 44, t.tip === 'vapur' ? 5 : 4.2, 0), i = CN.t.indexOf(t); Y.forEach((y, j) => { if (L.length < KON.EN) L.push(konEkle(i * 100 + j, y, 0, ay ? CN.vp : t.m)); }); }
  for (const q of SAH.tun) if (L.length < KON.EN && hip(q[0] - K.x, q[2] - K.z) < R) L.push(konEkle('r' + Math.round(q[0] * 2) + '_' + Math.round(q[2] * 2), q, 0)); KON.S.forEach((s, i) => { if (hip(s.x - K.x, s.z - K.z) < R) s.L.forEach((y, j) => { if (L.length < KON.EN) L.push(konEkle('m' + i + '_' + j, y, 1)); }); }); for (const [k, b] of KON.M) if (b.g !== KON.t) KON.M.delete(k);
}
function konAdim(dt) {
  if (!KON.m) return; const ac = !O.eski; KON.m.visible = ac; if (!ac || dt <= 0) return; if ((KON.s = (KON.s || 0) - dt) <= 0) { KON.s = .4; konListe(); }
  const A = KON.m.geometry.attributes, a = A.iA.array, b = A.iB.array, P = D.poz, E = O.durum === 'uc' && !D.harita ? D.gemi ? 11 : 13 : -1; let n = 0, kalk = 0; const _w = _kon;
  for (const q of KON.L) {
    const e = q.ev, y = q.ye; if (q.ta) e.set(y[0], y[1], y[2]).applyMatrix4(q.ta.matrixWorld); else e.set(y[0], y[1], y[2]); const u = E > 0 ? e.distanceTo(P) : 1e9;
    if (!q.d) { q.p.copy(e); const w0 = q.ta ? Math.atan2(-q.ta.matrixWorld.elements[q.ta === CN.vp ? 8 : 0] * (q.ta === CN.vp ? -1 : 1), -q.ta.matrixWorld.elements[q.ta === CN.vp ? 10 : 2] * (q.ta === CN.vp ? -1 : 1)) : 0; q.w = w0 + (q.h - .5) * (q.ta ? 1.4 : TAU); if (u < E + q.h * 5 && !(D.gemi && q.ta && u > 8)) { q.d = 1; q.t = 0; _w.copy(e).sub(P).setY(0).normalize(); q.v.set(_w.x * 5 + (q.h - .5) * 4, 3.6 + q.h * 2, _w.z * 5 + (hash2(q.h * 1e4 | 0, 3) - .5) * 4); kalk++; } }
    else if (q.d === 1) { q.t += dt; const h = hip(q.v.x, q.v.z) || 1, k = 1 + dt * (h < 10 ? 1.4 : 0), d = (q.h - .5) * 1.1 * dt, x = q.v.x * k, z = q.v.z * k; q.v.x = x * Math.cos(d) - z * Math.sin(d); q.v.z = x * Math.sin(d) + z * Math.cos(d); q.v.y = damp(q.v.y, .8, .7, dt); q.p.addScaledVector(q.v, dt); if (q.t > 6) { q.d = 2; q.t = 8 + q.h * 16; } }
    else if (q.d === 2) { q.t -= dt; if (q.t <= 0 && u > 48) { q.d = 3; const t = q.h * TAU * 7; q.p.set(e.x + Math.cos(t) * 40, e.y + 13 + q.h * 6, e.z + Math.sin(t) * 40); q.t = 0; } else if (q.t <= 0) q.t = 3; }
    else { q.t += dt; _w.copy(e).sub(q.p); const l = _w.length(); if (l < .35) { q.d = 0; } else { const s = Math.min(l * 1.1 + 1.2, 11); q.v.copy(_w).multiplyScalar(s / l); q.v.y += Math.min(1.5, l * .05); q.p.addScaledVector(q.v, Math.min(dt, l / s)); } if (u < E) { q.d = 1; q.t = 0; q.v.y = 4; } }
    if (q.d === 2 || n >= KON.EN) continue; if (q.d) { q.w = Math.atan2(-q.v.x, -q.v.z); q.f += dt * (q.tur ? 17 : 11) * (q.d === 1 && q.t < 1.2 ? 1.5 : 1); } const o = n * 4; a[o] = q.p.x; a[o + 1] = q.p.y; a[o + 2] = q.p.z; a[o + 3] = q.w; b[o] = q.f; b[o + 1] = q.d ? 1 : 0; b[o + 2] = q.tur; b[o + 3] = q.h; n++;
  }
  if (!n) { KON.m.visible = false; KON.m.geometry.instanceCount = 0; return; }
  for (const k of ['iA', 'iB']) { A[k].clearUpdateRanges(); A[k].addUpdateRange(0, n * 4); A[k].needsUpdate = true; } KON.m.geometry.instanceCount = n;
  if (kalk > 2 && !(KON.ses > O.t)) { KON.ses = O.t + 4; if (SES?.acik) SES.havalanis(.4, 0); }
}
const _kon = new V3();
