// ─────────────────────────────────────────────────────────────
//  HİS: görüş açısı, rüzgâr, kendiliğinden gizlenen göstergeler, yakınlaştırma
// ─────────────────────────────────────────────────────────────
const secenek = (k, n, v) => { const q = kayit.al(k); return q !== null && /^\d$/.test(q) && +q < n ? +q : v; };
// Görüş açısı, derece (dikey): [arkadan, hızla eklenen, gözden, eklenen, gemi, eklenen, güverte, eklenen, dik ekranda en az, kameranın uzaklığı]
const GORUS = [
  { ad: 'Dar', a: [60, 15, 66, 12, 52, 10, 62, 10, 70, 5] },
  { ad: 'Normal', a: [68, 17, 74, 14, 60, 13, 69, 12, 80, 5.3] },
  { ad: 'Geniş', a: [77, 16, 83, 13, 70, 13, 78, 11, 88, 5.6] },
  { ad: 'Çok geniş', a: [86, 14, 91, 11, 80, 12, 87, 10, 96, 5.9] },
];
const RUZGAR = [{ ad: 'Kapalı', k: 0, bul: 0 }, { ad: 'Az', k: .5, bul: .35 }, { ad: 'Tam', k: 1, bul: .55 }];
const GOSTERGE = ['Kendiliğinden', 'Hep açık', 'Kapalı'];
const HIS = { gorus: secenek('gorus', 4, 1), ruzgar: secenek('ruzgar', 3, AZ < 1 ? 0 : 2), iz: null };
const gorus = () => GORUS[HIS.gorus].a, ruz = () => SKN.ac ? 0 : RUZGAR[HIS.ruzgar].k;
const gosterge = () => ({ 1: 2, 2: 1 })[kayit.al('sade')] || 0; // kayıtta '1' kapalı, '2' hep açık
function dilimKur(id, L, al, sec) { const S = $(id), y = () => [...S.children].forEach((b, i) => b.setAttribute('aria-pressed', i === al())); L.forEach((q, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = q.ad || q; b.onclick = () => { sec(i); y(); if (O.dur) ciz(0, odakYer()); }; S.append(b); }); y(); return y; }
function gorusSec(n) { HIS.gorus = (n + GORUS.length) % GORUS.length; kayit.yaz('gorus', HIS.gorus); O.kam.anlik = O.dur; if (O.dur) kamera(0); HIS.gy?.(); }
function ruzgarSec(n) { HIS.ruzgar = n; kayit.yaz('ruzgar', n); }
if (kayit.al('gsyok') === '1') document.documentElement.setAttribute('data-gsyok', '');
function gostergeSec(n) { if (document.documentElement.hasAttribute('data-gsyok')) gosGizle(false); kayit.yaz('sade', ['0', '2', '1'][n]); document.body.classList.toggle('sade', n === 2); uyan(); }
// ── Sade ekran: dört saniye dokunulmayınca göstergeler silinir, ilk harekette döner ──
const DINGIN = 4;
function uyan() { O.dkn = Math.max(O.dkn || 0, O.t); if (O.sakin) { O.sakin = false; document.body.classList.remove('sakin'); } }
// klavyeyle bir düğmeye gelinmişse göstergeler silinmez
const tusOdagi = () => { const e = document.activeElement; return !!e && e !== document.body && e.matches(':focus-visible') && (e.id === 'durB' || !!e.closest('.oyun')); };
function sakinAdim() {
  const bekle = !O.seyir && (gosterge() === 1 || O.durum !== 'uc' || O.dur || !$('hvP').hidden || !$('bul').hidden || !$('ucP').hidden || !$('gorP').hidden || !$('marP').hidden || !$('hfK').hidden || DERS.ac || O.oda || O.foto || O.olc || O.tarih || $('kartY').classList.contains('acik') || O.mod === 'gemi' && $('radarH').classList.contains('uyar') || tusOdagi());
  if (bekle || TUS.Yakin || TUS.Uzak) return uyan(); if (!O.sakin && O.t - (O.dkn || 0) > DINGIN) { O.sakin = true; document.body.classList.add('sakin'); }
}
// ── Yakınlaştırma: tekerlek, iki parmak, + − tuşları ve düğmeler aynı yere yazar ──
const ZUM = [.45, 5];
function yaklas(k) {
  if (O.durum !== 'uc' || O.dur || O.olc || O.seyir || O.oda) return; if (O.tarih) { O.tarih.uzh = clamp(O.tarih.uzh * k, .36, 1.9); O.tarih.el = O.t; } else if (O.foto) { if (D.harita) D.yaklas(k); else O.fk.d = clamp(O.fk.d * k, D.gemi ? 9 : 1.4, 160); }
  else if (D.harita) { O.elle = O.t; turBirak(); D.yaklas(k); } else O.kam.zh = clamp((O.kam.zh ?? 1) * k, ...ZUM); }
const tekerlek = e => Math.exp(clamp(e.deltaY * (e.deltaMode ? 30 : 1) * (e.ctrlKey ? 6 : 1), -240, 240) * .0014);
function yaklasAdim(dt) { const d = (TUS.Uzak ? 1 : 0) - (TUS.Yakin ? 1 : 0); if (d) yaklas(Math.exp(d * dt * 1.5)); O.kam.zum = damp(O.kam.zum ?? 1, O.kam.zh ?? 1, O.t < O.girT ? 1.3 : 9, dt); }
// Tuşun üstünde yazana bakılır: Türkçe klavyede + ve − başka yerdedir
const yakTus = e => e.key === '+' || e.key === '=' || e.code === 'NumpadAdd' || e.code === 'PageUp' ? 'Yakin' : e.key === '-' || e.key === '_' || e.code === 'NumpadSubtract' || e.code === 'PageDown' ? 'Uzak' : null;
function hisKur() {
  HIS.gy = dilimKur('gorS', GORUS, () => HIS.gorus, gorusSec); dilimKur('ruzS', RUZGAR, () => HIS.ruzgar, ruzgarSec); HIS.gsy = dilimKur('gosS', GOSTERGE, gosterge, gostergeSec); muzikKur();
  for (const [b, k] of [['zYak', 'Yakin'], ['zUzak', 'Uzak']]) { const e = $(b), ac = () => { TUS[k] = true; yaklas(k === 'Yakin' ? .86 : 1.16); }, kapa = () => { TUS[k] = false; }; e.addEventListener('pointerdown', q => { q.preventDefault(); ac(); }); for (const o of ['pointerup', 'pointercancel', 'pointerleave']) e.addEventListener(o, kapa); e.onclick = q => { if (!q.detail) yaklas(k === 'Yakin' ? .7 : 1.4); e.blur(); }; }
  // silinmiş göstergeleri geri getiren dokunuş, altında kalan düğmeye basmış sayılmaz
  let yut = 0; addEventListener('pointerdown', e => { yut = O.sakin && e.pointerType !== 'mouse' && !e.target.closest?.('button,a,#bilgi,#kartY,#gz') ? Infinity : 0; }, { capture: true, passive: true }); for (const o of ['pointerup', 'pointercancel']) addEventListener(o, () => { if (yut) yut = performance.now() + 400; }, { capture: true, passive: true });
  addEventListener('click', e => { if (yut > performance.now() && e.detail) { e.stopPropagation(); e.preventDefault(); } yut = 0; }, true);
  for (const t of ['keydown', 'pointerdown', 'touchstart', 'touchmove', 'wheel', 'focusin']) addEventListener(t, uyan, { passive: true, capture: true });
  addEventListener('mousemove', e => { if (Math.abs(e.movementX) + Math.abs(e.movementY) > 1) uyan(); }, { passive: true });
  // dizüstü dokunmatik yüzeyinde iki parmak: tarayıcı sayfayı değil, gezi görüntüyü büyütür
  addEventListener('wheel', e => { if (e.ctrlKey) e.preventDefault(); }, { passive: false }); let g0 = 1, r0 = 0; for (const t of ['gesturestart', 'gesturechange', 'gestureend']) addEventListener(t, e => { e.preventDefault(); if (TEL) return; if (t === 'gesturechange') { yaklas(clamp(g0 / e.scale, .5, 2)); if (D.harita && O.durum === 'uc' && !O.dur && !O.tarih) D.don((e.rotation - r0) * RAD, 0); } g0 = e.scale; r0 = e.rotation; }, { passive: false });
}
// ── Rüzgâr ──
// Kanat ucu buğusu: sert dönüşte ve dalışta iki kanadın ucundan çıkan ince şerit
class KanatIzi {
  constructor(n = 44) {
    this.n = n; this.P = [0, 1].map(() => Array.from({ length: n }, () => ({ p: new V3(), a: 9, g: 0 }))); this.i = 0; this.son = 0; const g = this.g = new THREE.BufferGeometry(), v = n * 4, I = []; for (const [ad, k] of [['position', 3], ['aD', 3], ['aS', 3]]) { const a = new THREE.BufferAttribute(new Float32Array(v * k), k); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(ad, a); }
    for (let s = 0; s < 2; s++) for (let i = 0; i + 1 < n; i++) { const o = (s * n + i) * 2; I.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); } g.setIndex(I); const M = PRC.m.uniforms;
    const m = malzeme({ side: THREE.DoubleSide, uniforms: { tDepth: M.tDepth, uNF: M.uNF, uRes: M.uRes }, transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: GL.temel + `uniform vec3 uCam;in vec3 aD,aS;out vec2 vA;out float vZ;void main(){vec3 s=normalize(cross(aD+1e-5,uCam-position));vec3 p=position+s*aS.x*aS.y;vA=vec2(aS.x,aS.z);vec4 v=viewMatrix*vec4(p,1.);vZ=-v.z;gl_Position=projectionMatrix*v;}`,
      fragmentShader: GL.hepsi + `layout(location=0) out vec4 oC;in vec2 vA;in float vZ;uniform sampler2D tDepth;uniform vec2 uNF,uRes;void main(){float z=texture(tDepth,gl_FragCoord.xy/uRes).r,sz=uNF.x*uNF.y/(uNF.y-z*(uNF.y-uNF.x));float al=vA.y*(1.-vA.x*vA.x)*sat((sz-vZ)*4.+.5)*smoothstep(1.2,5.,vZ);if(al<=.002)discard;vec3 l=ambient(vec3(0.,1.,0.))/PI*1.5+uKeyCol*.09;oC=vec4(l*al,al);}` });
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.visible = false; PRC.sahne.add(this.mesh);
  }
  adim(dt, L, k) { // L: iki uç noktası, k: 0..1 kuvvet
    let c = 0; for (const D of this.P) for (const q of D) { q.a += dt; if (q.a < 1.1 && q.g > .01) c = 1; } this.son += dt; if (this.son > .024) { this.son = 0; this.i = (this.i + 1) % this.n; } for (let s = 0; s < 2; s++) { const q = this.P[s][this.i]; q.p.copy(L[s]); q.a = 0; q.g = k; }
    this.mesh.visible = c > 0 || k > .01; if (!this.mesh.visible) return; const A = this.g.attributes, p = A.position.array, d = A.aD.array, w = A.aS.array; let o = 0;
    for (let s = 0; s < 2; s++) for (let j = 0; j < this.n; j++) { const q = this.P[s][(this.i - j + this.n) % this.n], r = this.P[s][(this.i - j - 1 + this.n * 2) % this.n], u = j === this.n - 1 ? q : r, dx = q.p.x - u.p.x, dy = q.p.y - u.p.y, dz = q.p.z - u.p.z, al = q.g * sat(1 - q.a / 1.05) ** 1.4 * sat(j / 3) * .5, en = .018 + q.a * .10; for (const y of [-1, 1]) { p[o] = q.p.x; p[o + 1] = q.p.y; p[o + 2] = q.p.z; d[o] = dx; d[o + 1] = dy; d[o + 2] = dz; w[o] = y; w[o + 1] = en; w[o + 2] = al; o += 3; } }
    for (const k of ['position', 'aD', 'aS']) A[k].needsUpdate = true;
  }
}
function ruzgarAdim(dt, uc) {
  SON.mbM.uniforms.uGuc2.value = SKN.ac ? 0 : RUZGAR[HIS.ruzgar].bul;
  const K = uc && !D.gemi && !D.harita && !O.tarih ? ruz() : 0; HIS.k = K; if (!K) { if (HIS.iz) HIS.iz.mesh.visible = false; return; }
  const rn = Math.random, u = D, n = sat((u.hiz - 34) / 74), dal = u.fold, yat = Math.abs(u.roll);
  // akıp geçen hava çizgileri: hızla sıklaşır, uzar
  if (n > .02 && O.kam.mod !== 1 || n > .25) for (let i = n * n * dt * 230 * K + n * dt * 26 * K; i > 0; i--) if (rn() < i) { const a = rn() * TAU, r = 1.6 + rn() * rn() * 26, q = _hv.copy(u.p).addScaledVector(u.il, 26 + rn() * 46), v = 13 + 26 * n; q.x += Math.cos(u.yaw) * Math.cos(a) * r; q.z -= Math.sin(u.yaw) * Math.cos(a) * r; q.y += Math.sin(a) * r * .8; if (q.y > .6) PRC.ekle(PR.RUZGAR, q.x, q.y, q.z, -u.il.x * v, -u.il.y * v, -u.il.z * v, .34 + rn() * .3, .016 + r * .0016, 0, 0, 0, (.7 + 1.5 * n) * (.5 + .5 * K)); }
  // kanat ucu buğusu
  HIS.iz ||= new KanatIzi(); HIS.iz.adim(dt, [u.e.ucR, u.e.ucL], u.tk ? .85 * K : K * sat((u.hiz - 30) / 34) * Math.max(smooth(.42, 1, yat), smooth(.3, .85, dal), smooth(82, 118, u.hiz) * .7));
  // suya yakın hızlı uçuş: kanat altından iki yana savrulan su
  if (u.deniz && u.p.y < 8 && u.hiz > 34) { const k = (1 - u.p.y / 8) * sat((u.hiz - 34) / 40) * K, sx = Math.cos(u.yaw), sz = -Math.sin(u.yaw); DAL.ekle(u.p.x, u.p.z, 1.8, 7 * k); for (const s of [-1, 1]) for (let i = k * dt * 95; i > 0; i--) if (rn() < i) { const g = s * (.5 + rn() * .9), b = rn() * 3; PRC.ekle(PR.SERPINTI, u.p.x + sx * g - u.il.x * b, .25, u.p.z + sz * g - u.il.z * b, u.hv.x * .45 + sx * s * (3 + rn() * 4), 1.6 + rn() * 3.4 * k, u.hv.z * .45 + sz * s * (3 + rn() * 4), .5 + rn() * .5, .22, 2.4, 1.3, 5, .8 * k); } if (k > .5) O.islak = Math.min(.7, (O.islak || 0) + dt * .25 * k); }
}
