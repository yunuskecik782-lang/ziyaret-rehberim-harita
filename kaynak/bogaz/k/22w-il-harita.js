// ─────────────────────────────────────────────────────────────
//  İLÇE VE MAHALLE SINIRLARI: haritada uzaklaşınca bütün il, sınırları ve adlarıyla görünür
// ─────────────────────────────────────────────────────────────
const ilSinirKutu = () => IL.hazir ? IL.sn ??= { x0: IL.KX + 3000, x1: IL.KX + IL.kx * IL.KB - 3000, z0: IL.KZ + 3000, z1: IL.KZ + IL.kz * IL.KB - 3000 } : G;
// Çizgilerin ekrandaki kalınlığı uzaklıkla değişmez. Göze doğru çok az çekilirler: arazinin kabası onları yutmaz
function ilCizgiAg(S, uz) {
  const A = [], Y = []; for (const [a, b, c, d] of S) { const n = Math.max(1, Math.ceil(Math.hypot(c - a, d - b) / uz)); for (let i = 0; i < n; i++) { const x = lerp(a, c, i / n), z = lerp(b, d, i / n), u = lerp(a, c, (i + 1) / n), v = lerp(b, d, (i + 1) / n), X = x + IL.KX, Z = z + IL.KZ; A.push(X, Z, u + IL.KX, v + IL.KZ); Y.push(Math.max(yuk(X, Z), 0) + 5, Math.max(yuk(u + IL.KX, v + IL.KZ), 0) + 5); } }
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('iA', new THREE.InstancedBufferAttribute(new Float32Array(A), 4)); g.setAttribute('iY', new THREE.InstancedBufferAttribute(new Float32Array(Y), 2)); g.instanceCount = Y.length / 2;
  const u = { uEn: { value: new V3(3, 1.6, 0) }, uRk: { value: new V4(1, 1, 1, 0) }, uKn: { value: new V4(0, 0, 0, .6) }, uEk: IL.uEk ??= { value: new V4(1, 1, 1, 1) } };
  // önce bütün çizginin koyu kenarı, sonra içi: ek yerlerinde kenar içi kapatmaz
  const M = [0, 1].map(ic => { const m = katman(new THREE.Mesh(g, malzeme({ side: THREE.DoubleSide, transparent: true, depthWrite: false, defines: { IC: ic }, uniforms: u,
    vertexShader: `in vec4 iA;in vec2 iY;uniform vec4 uEk;uniform vec3 uEn;out vec3 vP;out vec3 vQ;
     void main(){vec3 a=vec3(iA.x,iY.x,iA.y),b=vec3(iA.z,iY.y,iA.w);a=mix(a,cameraPosition,.012);b=mix(b,cameraPosition,.012);vP=a;vec4 A=projectionMatrix*viewMatrix*vec4(a,1.),B=projectionMatrix*viewMatrix*vec4(b,1.);if(A.w<1.||B.w<1.){gl_Position=vec4(2.,2.,2.,1.);return;}
     vec2 s=(B.xy/B.w-A.xy/A.w)*uEk.xy;float L=length(s);vec2 d=L>1e-3?s/L:vec2(1.,0.),n=vec2(-d.y,d.x);float r=uEn.x*.5+1.;bool son=position.x>.5;vec2 o=(son?d:-d)*r+n*position.y*r;vec4 P=son?B:A;P.xy+=o/uEk.xy*P.w;vQ=vec3(son?L+r:-r,position.y*r,L);gl_Position=P;}`,
    fragmentShader: GL.fragBas + `in vec3 vQ;uniform vec3 uEn;uniform vec4 uRk,uKn;void main(){if(uGecis>0.)discard;float d=length(vec2(max(max(-vQ.x,vQ.x-vQ.z),0.),vQ.y)),e=IC==1?uEn.y:uEn.x,a=smoothstep(e*.5+.6,e*.5-.6,d);vec3 is=duzIsik();vec3 c=(IC==1?uRk.rgb:uKn.rgb)*(uStil>1.5?vec3(.42):is);float A=(IC==1?1.:uKn.a)*a*uRk.a;if(A<.01)discard;oC=vec4(c,A);}` })), 0);
  m.frustumCulled = false; m.visible = false; SAHNE.add(m); return m; }); return { M, u, sira(n) { M[0].renderOrder = n; M[1].renderOrder = n + .05; } };
}
async function ilSinir() {
  const T = IL.T, kn = (x, z) => orn(T.SD, x + IL.KX, z + IL.KZ, T) < 130, P = [[], [], []]; for (const [t, a, b, c, d] of IL.parca) if (t || !(kn(a, b) && kn(c, d))) P[t].push([a, b, c, d]); IL.parca = null; IL.hs = [P[1], P[0]]; /* yer seçilen harita da bu sınırları çizer */ await soluk();
  const Y = [[], []]; for (const [t, Q] of IL.yol) for (let i = 2; i < Q.length; i += 2) Y[t ? 1 : 0].push([Q[i - 2] * 2, Q[i - 1] * 2, Q[i] * 2, Q[i + 1] * 2]);
  IL.cz = {}; for (const [k, S, uz] of [['yol1', Y[1], 400], ['yol0', Y[0], 400], ['mah', P[2], 150], ['ilce', P[1], 150], ['il', P[0], 150]]) { IL.cz[k] = ilCizgiAg(S, uz); await soluk(); }
  const B = IL.cz; B.yol1.sira(5.5); B.yol0.sira(5.6); B.mah.sira(6.1); B.ilce.sira(6.3); B.il.sira(6.4);
  B.yol0.u.uRk.value.set(.95, .62, .20, 0); B.yol0.u.uKn.value.set(.30, .20, .10, .55); B.yol1.u.uRk.value.set(.96, .92, .82, 0); B.yol1.u.uKn.value.set(.35, .32, .28, .35); B.mah.u.uRk.value.set(1, .99, .95, 0); B.mah.u.uKn.value.set(.20, .16, .16, .30); B.ilce.u.uRk.value.set(1.25, 1.24, 1.20, 0); B.ilce.u.uKn.value.set(.10, .045, .05, .85); B.il.u.uRk.value.set(1.3, 1.28, 1.2, 0); B.il.u.uKn.value.set(.05, .02, .03, .95);
}
function ilCizgi(hr, d) {
  const B = IL.cz; if (!B) return; /* dar ekranda bütün ile bakarken çizgiler incelir, merkezin küçük ilçeleri birbirine karışmaz */ const k = (SON ? SON.h / Math.max(innerHeight, 1) : 1) * lerp(1, clamp(innerWidth / 1000, .52, 1), smooth(3000, 26000, d)); IL.uEk.value.set(SON.w / 2, SON.h / 2, 1, 1);
  const kur = (c, g, en, ic) => { for (const m of c.M) m.visible = g > .01; c.u.uRk.value.w = g; c.u.uEn.value.set(en * k, ic * k, 0); }, s = hr ? 1 : 0, u = smooth(3000, 26000, d);
  if (HATLAR && hr) HATLAR.visible = (O.stil === 1 || O.stil === 2) && d < 9000;
  kur(B.ilce, s * smooth(1500, 2900, d), lerp(3.6, 5.4, u), lerp(1.7, 2.5, u)); kur(B.il, s * smooth(3500, 8000, d), lerp(4.6, 7.4, u), lerp(2.2, 3.6, u)); kur(B.mah, s * smooth(750, 1300, d) * (1 - smooth(9000, 15000, d)) * .85, 2.6, 1.15); kur(B.yol0, s * smooth(5200, 8200, d), lerp(2.6, 1.9, u), lerp(1.5, 1.1, u)); kur(B.yol1, s * smooth(5200, 8200, d) * (1 - smooth(22000, 40000, d)) * .8, 1.8, 1);
}
// ── Adlar ── ilçeler uzaktan, mahalleler yaklaşınca. Dokunulan ilçeye süzülünür
function ilAdlar() {
  IL.nk = IL.ilce.map((q, i) => ({ ad: q.ad, x: q.x, z: q.z, y: Math.max(0, yuk(q.x, q.z)) + 20, i, on: q.km, il: true })).concat(IL.mah.map((ad, m) => { if (!ad) return null; let P = null; for (const Q of IL.halka[m]) if (!P || Q.length > P.length) P = Q; let A = 0, x = 0, z = 0; for (let i = 0, k = P.length - 2; i < P.length; k = i, i += 2) { const c = P[k] * P[i + 1] - P[i] * P[k + 1]; A += c; x += (P[k] + P[i]) * c; z += (P[k + 1] + P[i + 1]) * c; } if (!A) return null; const X = x / (3 * A) + IL.KX, Z = z / (3 * A) + IL.KZ; return { ad, x: X, z: Z, y: Math.max(0, yuk(X, Z)) + 12, m, on: Math.abs(A) / 2 / OLCEK / OLCEK / 1e6 }; }).filter(Boolean));
  const e = IL.kap = document.createElement('div'); e.id = 'ilAd'; e.className = 'oyun arac'; $('adlar').after(e); $('zTum').onclick = ilTumu; e.addEventListener('click', o => { const m = o.target.closest('button')?._m; if (m && D.harita) ilceGit(m); });
}
// uçarken ayrıntılı alanın dışındaki mahallelerin adları
function ilYakinAd(C) {
  if (!IL.nk || Math.max(G.x0 - C.x, C.x - G.x1, G.z0 - C.z, C.z - G.z1) < -2600) return []; if (IL.yk && Math.hypot(IL.ykX - C.x, IL.ykZ - C.z) < 260) return IL.yk; IL.ykX = C.x; IL.ykZ = C.z;
  return IL.yk = IL.nk.filter(m => !m.il && !icG(m.x, m.z) && Math.hypot(m.x - C.x, m.z - C.z) < 3200).map(m => m.u ??= { ad: m.ad, x: m.x, z: m.z, y: m.y + 46, semt: true, on: 3 });
}
function ilceGit(m) { let a = 1e9, c = 1e9, d = -1e9, e = -1e9; IL.kutu.forEach((q, k) => { if (m.il ? IL.ait[k] === m.i : k === m.m) { a = Math.min(a, q[0]); c = Math.min(c, q[1]); d = Math.max(d, q[2]); e = Math.max(e, q[3]); } }); const t = Math.tan((KAM.aspect < 1 ? 52 : 38) * RAD / 2); O.elle = O.t; GEZGIN.git((a + d) / 2 + IL.KX, (c + e) / 2 + IL.KZ, clamp(Math.max((e - c) / (2 * t), (d - a) / (2 * t * KAM.aspect)) * 1.12, 700, GEZGIN.enUzak()), 0, m.il ? 1.2 : 1); const q = m.il ? IL.ilce[m.i] : null; altyazi(m.ad, q ? `${q.g ? 'Gölleriyle' : 'Yaklaşık'} ${Math.round(q.km).toLocaleString('tr')} kilometrekare, haritada ${q.bina.toLocaleString('tr')} bina` : IL.ilce[IL.ait[m.m]].ad, 5); }
// "Bütün İstanbul" düğmesi: ili ekrana sığdırır, ikinci basışta önceki yere döner
function ilAdEn(t) { const c = IL.olc ??= document.createElement('canvas').getContext('2d'); c.font = '700 15px ' + getComputedStyle(IL.kap).fontFamily; return c.measureText(t).width / 2 + t.length * .08 + 3; } // ilçe adının yarı eni
const ilUzakMi = () => GEZGIN.h.d > GEZGIN.enUzak() * .85;
const katKat = v => { const b = $('katB'); if (b.getAttribute('aria-expanded') === String(!v)) return false; b.click(); return true; }; // liste haritanın batısını örtmesin
function ilTumu() { const h = GEZGIN.h; O.elle = O.t; if (ilUzakMi()) { if (IL.katK) { katKat(false); IL.katK = false; } const g = IL.geri || { x: 0, z: 0, d: 1500, a: 0 }; GEZGIN.git(g.x, g.z, g.d, g.a); return; } IL.geri = { x: h.x, z: h.z, d: h.d, a: h.a }; IL.katK = katKat(true) && !matchMedia('(pointer:coarse) and (max-width:600px)').matches; let a = 1e9, c = 1e9, d = -1e9, e = -1e9; for (const q of IL.kutu) { a = Math.min(a, q[0]); c = Math.min(c, q[1]); d = Math.max(d, q[2]); e = Math.max(e, q[3]); } GEZGIN.git((a + d) / 2 + IL.KX, (c + e) / 2 + IL.KZ + (KAM.aspect < 1 ? 0 : GEZGIN.enUzak() * .04), GEZGIN.enUzak(), 0, 1.35); }
function ilAdAdim(dt) {
  if (IL.kap) { const b = $('zTum'), v = !(D.harita && !GEZGIN.izo && O.durum === 'uc'), y = v ? '' : ilUzakMi() ? 'Geri dön' : 'Bütün İstanbul'; if (b.hidden !== v) b.hidden = v; if (y && b.title !== y) { b.title = y; b.lastChild.textContent = y; document.body.classList.toggle('ilTum', y === 'Geri dön'); } if (v) document.body.classList.remove('ilTum'); const u = $('lejU'); if (u) { const g = !(D.harita && (O.katman === 1 || O.katman === 2) && D.y.d > IL_SON[kaliteNo] * .9); if (u.hidden !== g) u.hidden = g; } }
  if (!IL.kap) return; const hr = D.harita && O.durum === 'uc' && !O.tarih && !O.dur, d = D.harita ? D.y.d : 0, ac = hr && d > 850 && !document.body.classList.contains('adsiz'); IL.kap.hidden = !ac; if (!ac) return; const W = innerWidth, H = innerHeight;
  if ((IL.adB = (IL.adB || 0) - dt) <= 0) {
    IL.adB = .22; const pn = ['kat', 'bul', 'zum', 'mini', 'kartY', 'radarK', 'takim', 'altyazi', 'durB', 'tBir'].map(i => $(i)).filter(e => e?.offsetWidth && +getComputedStyle(e).opacity > .2 && (e.id !== 'kartY' || e.classList.contains('acik')) && (e.id !== 'altyazi' || e.classList.contains('gor'))).map(e => e.getBoundingClientRect()), L = [], ilceG = smooth(1900, 2600, d) > .5, mahG = d < 7500;
    for (const m of IL.nk) { if (m.il ? !ilceG : !mahG) continue; _hv.set(m.x, m.y, m.z).project(KAM); if (_hv.z > 1 || Math.abs(_hv.x) > .98 || Math.abs(_hv.y) > .95) continue; L.push({ m, x: (_hv.x * .5 + .5) * W, y: (-_hv.y * .5 + .5) * H, p: (m.il ? 1e6 : 0) + m.on * (m.il ? 1 : 10) + (m.e ? 40 : 0) - Math.hypot(_hv.x, _hv.y) * 3 }); }
    L.sort((a, b) => b.p - a.p); const S = [], en = Math.min(W * H / 9000, 70); for (const a of L) { if (S.length >= en) break; const w = (a.m.w ??= a.m.il ? ilAdEn(a.m.ad) : a.m.ad.length * 3.7 + 8) * (a.m.il && W < 600 && d > 26000 ? .82 : 1), h = a.m.il ? 13 : 10; if (a.x - w < 4 || a.x + w > W - 4 || pn.some(r => a.x + w > r.left && a.x - w < r.right && a.y + h > r.top && a.y - h < r.bottom) || S.some(b => Math.abs(a.x - b.x) < w + b.w && Math.abs(a.y - b.y) < h + b.h)) continue; a.w = w; a.h = h; S.push(a); }
    const V = new Set(S.map(a => a.m)); for (const m of IL.ad) if (!V.has(m)) { m.e.remove(); m.e = null; } for (const m of V) if (!m.e) { const b = m.e = document.createElement('button'); b.type = 'button'; b.tabIndex = m.il ? 0 : -1; b._m = m; b.textContent = m.ad; b.className = m.il ? 'ilce' : 'mah'; IL.kap.append(b); } IL.ad = [...V];
  }
  for (const m of IL.ad) { _hv.set(m.x, m.y, m.z).project(KAM); m.e.style.transform = `translate(-50%,-50%) translate3d(${((_hv.x * .5 + .5) * W).toFixed(1)}px,${((-_hv.y * .5 + .5) * H).toFixed(1)}px,0)`; }
}
