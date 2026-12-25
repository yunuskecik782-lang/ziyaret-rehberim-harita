// ─────────────────────────────────────────────────────────────
//  SEYİR ŞAMANDIRALARI: Kız Kulesi'nin açığında dalgayla sallanan, ışığı yanıp sönen iki duba. Yerleri temsilîdir
// ─────────────────────────────────────────────────────────────
// a: ışığın bir turu (sn), y: yanma anları [başı, süresi], u ve z: Kız Kulesi'ne göre yeri
const SAM = { L: [{ u: -96, z: 34, renk: [.62, .035, .022], isik: [1, .10, .05], a: 5, y: [[0, .5], [1.1, .5]] }, { u: 6, z: 84, renk: [.03, .30, .10], isik: [.10, 1, .35], a: 4, y: [[0, .7]] }], D: null };
function samGovde(c) {
  const B = new Yapici(), k = [.09, .095, .10], bz = [.80, .80, .77]; B.k = [0, 0, 0, 0]; B.f = .12;
  B.torna(0, -1.5, 0, [[.5, 0], [1.25, .5], [1.42, 1.0], [1.42, 2.15], [1.30, 2.32], [0, 2.36]], 20, c, MZ.BOYA); B.torna(0, .10, 0, [[1.45, 0], [1.53, .10], [1.53, .30], [1.45, .40]], 20, k, MZ.BOYA); B.torna(0, -.62, 0, [[1.44, 0], [1.44, .5]], 20, [.13, .17, .10], MZ.BOYA); // su çizgisinde yosun
  for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + PI / 4; B.yer(Math.cos(a) * 1.05, .85, Math.sin(a) * 1.05, -a); B.torna(0, 0, 0, [[.05, 0], [.05, .28]], 6, k, MZ.CELIK); B.kutu(0, .24, 0, .12, .1, .34, k, MZ.CELIK); B.geri(); }
  const n = 4, r0 = .92, r1 = .34, y0 = .86, y1 = 3.7, p = (i, t) => { const a = i / n * TAU, r = lerp(r0, r1, t); return [Math.cos(a) * r, lerp(y0, y1, t), Math.sin(a) * r]; }, cu = (a, b, e) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), s = Math.abs(d[1]) / l > .9 ? [1, 0, 0] : [0, 1, 0], x = [d[1] * s[2] - d[2] * s[1], d[2] * s[0] - d[0] * s[2], d[0] * s[1] - d[1] * s[0]], lx = Math.hypot(...x), X = x.map(q => q / lx * e), Y = [d[1] * X[2] - d[2] * X[1], d[2] * X[0] - d[0] * X[2], d[0] * X[1] - d[1] * X[0]].map(q => q / l), K = o => [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([u, v]) => [o[0] + X[0] * u + Y[0] * v, o[1] + X[1] * u + Y[1] * v, o[2] + X[2] * u + Y[2] * v]), A = K(a), Z = K(b); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; B.dort(A[i], A[j], Z[j], Z[i], c, MZ.BOYA); } };
  for (let i = 0; i < n; i++) { cu(p(i, 0), p(i, 1), .05); for (const t of [.33, .66, 1]) cu(p(i, t), p(i + 1, t), .03); cu(p(i, 0), p(i + 1, .33), .022); cu(p(i + 1, .33), p(i, .66), .022); }
  B.torna(0, 1.55, 0, [[.46, 0], [.40, .10], [.30, .42], [.16, .56], [0, .6]], 14, [.46, .33, .10], MZ.CELIK, { yum: true }); // çan
  for (const [x, z] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const w = lerp(r0, r1, .5) + .06; B.yer(x * w, 2.35, z * w, x ? PI / 2 : 0); B.kutu(0, 0, 0, .50, .62, .04, [.05, .06, .10], MZ.CAM); B.geri(); } // güneş gözeleri
  B.torna(0, 3.7, 0, [[.46, 0], [.46, .07], [.18, .10], [.18, .22]], 12, k, MZ.BOYA); B.torna(0, 4.22, 0, [[.22, 0], [.20, .05], [.05, .12], [0, .3]], 12, k, MZ.BOYA); B.kutu(0, 4.6, 0, .05, .5, .05, bz, MZ.BOYA); return B.geo();
}
// fenerin camı: ince uzun bir silindir
function samCam(n = 12, r = .155, y = .15) {
  const P = [], N = [], I = []; for (let i = 0; i <= n; i++) { const a = i / n * TAU, c = Math.cos(a), q = Math.sin(a); P.push(c * r, -y, q * r, c * r, y, q * r); N.push(c, 0, q, c, 0, q); if (i < n) { const k = i * 2; I.push(k, k + 1, k + 2, k + 2, k + 1, k + 3); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(N), 3)); g.setIndex(I); return g;
}
function samKur() {
  const q = YER.kiz; if (!q) return; const bil = new THREE.BufferGeometry(); bil.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); bil.setIndex([0, 1, 2, 0, 2, 3]);
  SAM.D = SAM.L.map(s => {
    const x = q.x + s.u, z = q.z + s.z, G = new THREE.Group(), g = katman(new THREE.Mesh(samGovde(s.renk), yapiMalzemesi()), 0, 1, 2), uI = { value: new V4(...s.isik, 0) }; G.add(g); G.rotation.order = 'YXZ'; G.position.set(x, 0, z); SAHNE.add(G);
    // ışık: camlı fener, uzaktan da seçilen parıltı ve suya düşen renk
    const hale = malzeme({ uniforms: { uI, uTur: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, side: THREE.DoubleSide,
      vertexShader: GL.temel + `uniform vec3 uCam;out vec2 vQ;out float vD;void main(){vQ=position.xy;vec4 w=modelMatrix*vec4(0.,0.,0.,1.);vec4 v=viewMatrix*w;vD=-v.z;float r=mix(.55,.013*vD+.4,smoothstep(20.,160.,vD));v.xyz*=1.-min(.5,.9/max(vD,1.));v.xy+=position.xy*min(r*3.,26.);gl_Position=projectionMatrix*v;}`,
      fragmentShader: GL.hepsi + `layout(location=0) out vec4 oC;in vec2 vQ;in float vD;uniform vec4 uI;void main(){float r=length(vQ);if(r>1.)discard;float c=exp(-r*r*70.)*2.6+exp(-r*9.)*.55+exp(-r*3.6)*.05*uGece;c*=smoothstep(1.,.7,r);oC=vec4((uI.rgb+exp(-r*r*160.)*.8)*c*uI.w*mix(1.6,1.0,uGece)*smoothstep(5200.,2600.,vD),0.);}` });
    const h = katman(new THREE.Mesh(bil, hale), 0, 1); h.position.set(0, 4.06, 0); h.frustumCulled = false; h.renderOrder = 9; G.add(h);
    const gl = samCam(), cam = katman(new THREE.Mesh(gl, malzeme({ uniforms: { uI }, vertexShader: `out vec3 vN;void main(){vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}`, fragmentShader: GL.hepsi + `layout(location=0) out vec4 oC;in vec3 vN;uniform vec4 uI;void main(){vec3 l=ambient(normalize(vN))/PI*.5+uKeyCol*.05;oC=vec4(uI.rgb*(l+uI.w*5.),1.);}` })), 0, 1); cam.position.set(0, 4.06, 0); G.add(cam);
    const su = malzeme({ uniforms: { uI }, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, vertexShader: `out vec2 vQ;void main(){vQ=position.xy;gl_Position=projectionMatrix*viewMatrix*vec4(modelMatrix[3].x+position.x*17.,.45,modelMatrix[3].z-position.y*17.,1.);}`, fragmentShader: GL.hepsi + `layout(location=0) out vec4 oC;in vec2 vQ;uniform vec4 uI;void main(){float r=length(vQ);float n=texture(tNoise,vQ*.7+uTime*.02).b;oC=vec4(uI.rgb*exp(-r*r*5.)*smoothstep(1.,.5,r)*(.4+.9*n)*uI.w*.028*uGece,0.);}`, side: THREE.DoubleSide }), sm = katman(new THREE.Mesh(bil, su), 0); sm.frustumCulled = false; sm.renderOrder = 8; G.add(sm);
    CARP.push([x, z, 1.7, -99, 3]); return { ...s, G, uI, sm, x, z, yaw: s.u, f: 0, cn: 3 };
  });
}
function samAdim(k, dt) {
  if (!SAM.D) { if (!GEMI || !YER.kiz) return; samKur(); if (!SAM.D) return; } const gor = !O.eski && !(O.tarih && O.tarih.K === KONULAR.kiz), t = U.uTime.value;
  for (const s of SAM.D) {
    const d = Math.hypot(s.x - k.x, s.z - k.z); s.G.visible = gor && d < 5200; if (!s.G.visible) continue; s.G.children[0].visible = d < 1900; s.sm.visible = d < 900 && U.uGece.value > .15;
    const e = (t + s.z) % s.a; let w = 0; for (const [b, u] of s.y) if (e >= b - .06 && e < b + u + .25) w = Math.max(w, e < b ? (e - b) / .06 + 1 : e < b + u ? 1 : 1 - (e - b - u) / .25); s.uI.value.w = w;
    if (d < 1200 && dt > 0) { // dalgaya geç ve ağır uyar
      const D0 = GEMI.dalga; D0.zaman(t); const y = D0.y(s.x, s.z), a = D0.y(s.x + 2.2, s.z) - y, b = D0.y(s.x, s.z + 2.2) - y; s.G.position.y = damp(s.G.position.y, y * .9 + .08, 4.2, dt); s.yaw += dt * .02; s.G.rotation.set(damp(s.G.rotation.x, clamp(b * .62, -.32, .32) + .035 * Math.sin(t * 1.7), 2.6, dt), s.yaw, damp(s.G.rotation.z, clamp(-a * .62, -.32, .32) + .035 * Math.sin(t * 1.35 + 1), 2.6, dt));
      if (d < 140 && (s.cn -= dt * (1 + 2 * Math.abs(s.G.rotation.x) * 6)) < 0) { s.cn = 4 + Math.random() * 5; if (SES?.acik && !O.dur) SES.can(.05 * (1 - d / 140), SES.konum(s.G.position).pan); }
    }
  }
}
