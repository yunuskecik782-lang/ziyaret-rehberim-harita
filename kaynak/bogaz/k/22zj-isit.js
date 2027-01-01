// ─────────────────────────────────────────────────────────────
//  EKRAN KARTINI ISITMA
//  Ekran kartı, bir gölgelendiriciyi bir köşe düzeniyle ve bir hedef biçimiyle ilk kez çizerken durup hazırlık yapar; sayfa o an donar.
//  Her birleşim perde arkasında, aynı düzendeki tek üçgenle 4 × 4 piksellik hedeflere bir kez çizilir. Gerçek parçalar yollanmaz, bellek dolmaz.
//  Yetişmeyenler film ve giriş ekranı sürerken, sonra da gezide on iki karede bir teker teker çizilir. ?isit=0 kapatır (ölçüm için)
// ─────────────────────────────────────────────────────────────
const ISIT = { L: [], g: new Set(), ad: new Map(), H: null, S: null, n: 0, kapali: QS.get('isit') === '0' };
const isitNo = s => { let n = ISIT.ad.get(s); if (n === undefined) ISIT.ad.set(s, n = ISIT.ad.size); return n; };
function isitHedef() { // asıl hedeflerin küçük eşleri: biçim ve örnek sayısı aynı
  const es = (r, t) => { const q = new THREE.WebGLRenderTarget(4, 4, { type: r.texture.type, format: r.texture.format, samples: r.samples, depthBuffer: true, stencilBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, generateMipmaps: false, ...(t ? { depthTexture: new THREE.DepthTexture(4, 4, t) } : {}) }); return q; };
  ISIT.H?.forEach(h => { h.depthTexture?.dispose(); h.dispose(); }); ISIT.o = SON.ana.samples; ISIT.H = [es(SON.ana, SON.ana.depthTexture.type), es(ISIK.rt, ISIK.rt.depthTexture.type), es(SON.yans, 0)];
}
// Aynı düzende boş bir üçgen: öznitelik adı, türü, boyu ve adımı gerçeğiyle birdir
function isitAg(g) {
  const q = g.isInstancedBufferGeometry ? new THREE.InstancedBufferGeometry() : new THREE.BufferGeometry(), B = new Map();
  for (const k in g.attributes) {
    const a = g.attributes[k]; if (a.isInterleavedBufferAttribute) { let d = B.get(a.data); if (!d) { const T = a.data.array?.constructor || Float32Array; d = a.data.isInstancedInterleavedBuffer ? new THREE.InstancedInterleavedBuffer(new T(a.data.stride * 3), a.data.stride, a.data.meshPerAttribute) : new THREE.InterleavedBuffer(new T(a.data.stride * 3), a.data.stride); B.set(a.data, d); } q.setAttribute(k, new THREE.InterleavedBufferAttribute(d, a.itemSize, a.offset, a.normalized)); continue; }
    const T = a.array?.constructor || a.tur || Float32Array; q.setAttribute(k, a.isInstancedBufferAttribute ? new THREE.InstancedBufferAttribute(new T(a.itemSize * 3), a.itemSize, a.normalized, a.meshPerAttribute) : new THREE.BufferAttribute(new T(a.itemSize * 3), a.itemSize, a.normalized)); q.attributes[k].gpuType = a.gpuType;
  }
  if (g.index) q.setIndex(new THREE.BufferAttribute(new Uint16Array(3), 1)); if (q.isInstancedBufferGeometry) q.instanceCount = 1; q.boundingSphere = new THREE.Sphere(new V3(), 1); return q;
}
// Sahnedeki (gizli olanlar da) her parçanın gölgelendirici, köşe düzeni ve geçiş birleşimi; daha önce görülmemiş olanlar sıraya girer
function isitTara(kok) {
  const say = ISIT.L.length; kok.traverse(o => {
    const g = o.geometry; if (!g || !o.material || !(o.isMesh || o.isLine || o.isPoints)) return; const kat = o.layers.mask & 7; if (!kat) return;
    for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
      if (!m.vertexShader) continue; let d = o.type + kat + (g.index ? 'd' : ''); for (const k in g.attributes) { const a = g.attributes[k], q = a.isInterleavedBufferAttribute ? a.data : a; d += `,${k}${a.itemSize}${a.normalized ? 'n' : ''}${(q.array?.constructor || q.tur || Float32Array).name}${a.isInterleavedBufferAttribute ? a.offset + '/' + q.stride : ''}${q.meshPerAttribute || ''}`; }
      const k = [isitNo(m.vertexShader), isitNo(m.fragmentShader), isitNo(JSON.stringify(m.defines || 0)), m.side, m.transparent, m.blending, m.blendSrc, m.blendDst, m.blendEquation, m.blendSrcAlpha, m.blendDstAlpha, m.premultipliedAlpha, m.colorWrite, m.alphaToCoverage, m.forceSinglePass, d].join('|');
      if (ISIT.g.has(k)) continue; ISIT.g.add(k); if (kat & 1) ISIT.L.push({ o, m, g, h: 0 }); if (kat & 2) ISIT.L.push({ o, m, g, h: 1 }); if (kat & 4) ISIT.L.push({ o, m, g, h: 2 }); if (kat & 1) ISIT.L.push({ o, m, g, h: 3 });
    }
  }); return ISIT.L.length - say;
}
// h: 0 ana görüntü, 1 gölge, 2 su yansıması, 3 konma yoklaması (gölgeyle aynı biçim, gölgelendirici bütünüyle çalışır)
function isitCiz({ o, m, g, h }) {
  if (ISIT.o !== SON.ana.samples) isitHedef(); const q = isitAg(g), S = ISIT.S ??= new THREE.Scene(), w = ISIT.k ??= new THREE.PerspectiveCamera(60, 1, 1, 100), e = o.isInstancedMesh ? new THREE.InstancedMesh(q, m, 1) : new (o.isPoints ? THREE.Points : o.isLineSegments ? THREE.LineSegments : o.isLineLoop ? THREE.LineLoop : o.isLine ? THREE.Line : THREE.Mesh)(q, m);
  S.matrixWorldAutoUpdate = false; w.layers.enableAll(); e.layers.enableAll(); e.frustumCulled = false; S.add(e); const rt = R.getRenderTarget(), ge = U.uGecis.value, go = U.tShadow.value, [ana, golge, yans] = ISIT.H, ciz = (r, gecis, t) => { U.uGecis.value = gecis; U.tShadow.value = t; R.setRenderTarget(r); R.render(S, w); };
  const gor = m.visible; m.visible = true; if (h === 0) ciz(ana, 0, ISIK.dt); else if (h === 2) ciz(yans, 2, ISIK.dt); else ciz(golge, h === 1 ? 1 : 0, h === 1 ? ISIK.bos : ISIK.dt); m.visible = gor;
  U.uGecis.value = ge; U.tShadow.value = go; R.setRenderTarget(rt); S.remove(e); q.dispose(); ISIT.n++;
}
const isitBir = () => { const i = ISIT.L.shift(); if (i) isitCiz(i); };
// Ekran kartı verilen işi bitirene kadar bekler; sayfa bu sırada yaşar
async function isitBekle(enCok = 2500) {
  const gl = R.getContext(), f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0), t0 = performance.now(); if (!f) return; gl.flush();
  do await new Promise(r => setTimeout(r, 4)); while (gl.clientWaitSync(f, 0, 0) === gl.TIMEOUT_EXPIRED && performance.now() - t0 < enCok); gl.deleteSync(f);
}
// Açılışta: ilk karede görünenler önce; süre dolunca kalanlar arkada sürer
async function isit(sure = TEL ? 1800 : 2500) {
  if (ISIT.kapali) return; const t0 = performance.now(); for (const h of [ISIK.rt, SON.ana, SON.yans]) R.initRenderTarget(h); /* gölge dokusu kartta kurulu değilse tarayıcı hazırlık çizimlerini geri çevirir */ isitTara(SAHNE); const on = q => (q.o.visible ? 2 : 0) + (q.h < 3 ? 1 : 0); ISIT.L.sort((a, b) => on(b) - on(a)); ISIT.top = ISIT.L.length;
  while (ISIT.L.length && performance.now() - t0 < sure) { const t1 = performance.now(); while (ISIT.L.length && performance.now() - t1 < 24) isitBir(); await isitBekle(); } konYuzey(D.p.x, D.p.z, D.p.y + .8); ISIT.on = ISIT.n; ISIT.sn = performance.now() - t0;
}
function isitArka() { if (ISIT.ark) return; ISIT.ark = true; const f = () => { if (DILIM.acik || !ISIT.L.length) { ISIT.ark = false; return; } isitBir(); setTimeout(f, O.durum === 'giris' ? 90 : 40); }; f(); }
// Sonradan kurulan parçalar (ilin tamamı, hatlar, kuzey) görünmeden önce ısıtılır
async function isitYeni() { if (!ISIT.kapali && isitTara(SAHNE) && !DILIM.acik) isitArka(); }
// Gezi sürerken sahneye eklenen yeni türde parçalar: hazırlığı arka planda bitene kadar görünmez, böylece ilk çizimi beklenmez
async function isitHazir(...kok) {
  if (ISIT.kapali) return; const n = ISIT.L.length; for (const k of kok) isitTara(k); const Y = ISIT.L.splice(n); if (!Y.length) return; const O_ = []; for (const k of kok) k.traverse(o => { O_.push([o, o.layers.mask]); o.layers.mask = 0; });
  try { const S = new THREE.Scene(); for (const y of Y) { const e = new THREE.Mesh(isitAg(y.g), y.m); S.add(e); } await Promise.race([R.compileAsync(S, KAM), new Promise(r => setTimeout(r, 6000))]); S.traverse(e => e.geometry?.dispose()); for (const y of Y) { sonSoluk = 0; await soluk(); isitCiz(y); } } catch (e) { console.warn('Hazırlık atlandı', e); }
  for (const [o, m] of O_) o.layers.mask = m;
}
// f'nin sahneye eklediklerini hazır olunca gösterir
async function isitEkle(f) { const a = new Set(SAHNE.children), b = new Set(ARAZI.grup.children); f(); await isitHazir(...SAHNE.children.filter(c => !a.has(c)), ...ARAZI.grup.children.filter(c => !b.has(c))); }
