// ─────────────────────────────────────────────────────────────
//  HAVA VE MEVSİM: sis, yağmur, kar, dört mevsim. Bütün yüzeyler aynı iki değere bakar (uHava, uMev)
// ─────────────────────────────────────────────────────────────
// ortu bulut örtüsü · kapali güneşin kısılması · gorus pusun yoğunluğu (1/uzaklık) · tavan pusun yüksekliği
const HAVALAR = {
  acik: { ad: 'Açık', soz: 'Güneş ve seyrek bulut', ortu: .57, kapali: 0, sis: 0, yag: 0, kar: 0 },
  sis: { ad: 'Sisli', soz: 'Boğaz’ın üstüne sis çöktü, kubbeler sisin üstünde kalıyor', ortu: .50, kapali: .30, sis: 1, yag: 0, kar: 0 },
  yagmur: { ad: 'Yağmurlu', soz: 'Sokaklar ıslandı, çatılar parlıyor', ortu: 1, kapali: .86, sis: 0, yag: 1, kar: 0 },
  kar: { ad: 'Karlı', soz: 'Kubbeler ve çatılar beyaza bürünüyor', ortu: .95, kapali: .58, sis: 0, yag: 0, kar: 1 },
};
const MEVSIMLER = { oto: { ad: 'Bugün' }, bahar: { ad: 'İlkbahar', soz: 'Erguvanlar açtı', m: [1, 0, 0] }, yaz: { ad: 'Yaz', soz: 'Korular koyu yeşil', m: [0, 0, 0] }, guz: { ad: 'Sonbahar', soz: 'Yapraklar sarardı', m: [0, 1, 0] }, kis: { ad: 'Kış', soz: 'Çınarlar yaprağını döktü', m: [0, 0, 1] } };
const HAVA = { sec: 'acik', mev: 'oto', ortu: .57, kapali: 0, sis: 0, yag: 0, kar: 0, ortme: 0, islak: 0, m: [0, 0, 0], poz: 1, isik: 1, kv: new V3(), kp: new V3(), M: null, ses: null };
// "Bugün" seçiliyken mevsimin adı aydan gelir, ağaçların rengi takvimle yavaş döner: erguvan nisan ortasında açar, yaprak ekimde sararır, aralıkta dökülür
const bugunMevsim = (t = new Date()) => ['kis', 'kis', 'bahar', 'bahar', 'bahar', 'yaz', 'yaz', 'yaz', 'guz', 'guz', 'guz', 'kis'][t.getMonth()];
const bugunRenk = (t = new Date()) => { const a = t.getMonth() + (t.getDate() - 1) / 31; return [smooth(3.1, 3.5, a) * (1 - smooth(4.5, 4.9, a)), smooth(9, 10, a) * (1 - smooth(10.7, 11.6, a)), Math.max(1 - smooth(2, 3.3, a), smooth(10.7, 11.6, a))]; };
const YAZ_RENK = [0, 0, 0], mevsimRenk = () => O.eski ? YAZ_RENK : HAVA.mev === 'oto' ? HAVA.bugun ??= bugunRenk(GELENEK_GUN()) : MEVSIMLER[HAVA.mev].m;
const mevsimSoz = () => { const k = mevsim(), r = mevsimRenk(); return k === 'bahar' && r[0] < .4 ? 'Ağaçlar yapraklanıyor' : k === 'guz' && r[1] < .4 ? 'Günler kısalıyor' : MEVSIMLER[k].soz; };
const mevsim = () => HAVA.mev === 'oto' ? bugunMevsim(GELENEK_GUN()) : HAVA.mev;
// gecici: fotoğraf görevi gibi kısa süreli seçim, ziyaretçinin kayıtlı seçimini değiştirmez
function havaHemen() { const a = O.akan; O.akan = false; havaAdim(60); zamanAdim(30); O.akan = a; O.kesme = true; } // mola ekranında geçiş beklenmez
function havaSec(k, sessiz, gecici) { if (!Object.hasOwn(HAVALAR, k)) return; HAVA.sec = k; if (!gecici) kayit.yaz('hava', k); havaYaz(); if (O.dur) havaHemen(); if (!sessiz && O.durum === 'uc' && !O.dur && $('hvP').hidden) altyazi(HAVALAR[k].ad + ' hava', HAVALAR[k].soz, 3.4); }
function mevsimSec(k, sessiz, gecici) { if (!Object.hasOwn(MEVSIMLER, k)) return; HAVA.mev = k; if (!gecici) { kayit.yaz('mevsim', k); GOC.mevE = null; } havaYaz(); if (O.dur) havaHemen(); const m = MEVSIMLER[mevsim()]; if (!sessiz && O.durum === 'uc' && !O.dur && $('hvP').hidden) altyazi(m.ad, mevsimSoz(), 3); }
function havaYaz() { for (const [s, k] of [['.hvS', HAVA.sec], ['.mvS', HAVA.mev]]) for (const e of $$(s + ' button')) e.setAttribute('aria-pressed', e.dataset.k === k); for (const e of $$('.mvS button[data-k=oto]')) e.title = 'Bugünün mevsimi: ' + MEVSIMLER[bugunMevsim(GELENEK_GUN())].ad; }
function havaKur() {
  for (const [s, L, f] of [['.hvS', HAVALAR, havaSec], ['.mvS', MEVSIMLER, mevsimSec]]) for (const S of $$(s)) for (const k in L) { const b = document.createElement('button'); b.type = 'button'; b.dataset.k = k; b.textContent = L[k].ad; b.onclick = () => { if (O.stil) stilSec(0, true); f(k); if (O.dur) ciz(0, odakYer()); }; S.append(b); }
  const kendi = k => QS.get(k) ?? (BAK ? null : kayit.al(k)), h = kendi('hava'), m = kendi('mevsim'); /* gönderilen bakışta yazmayan ayar olağandır, alıcınınki karışmaz */ if (Object.hasOwn(HAVALAR, h || '')) HAVA.sec = h; if (Object.hasOwn(MEVSIMLER, m || '')) HAVA.mev = m; havaYaz(); havaAdim(60); $('hvX').onclick = () => havaPanel(false);
}
function havaPanel(a = $('hvP').hidden) { if (a && (O.durum !== 'uc' || O.dur || O.foto || O.tarih || O.seyir)) return; if (a) { kilitBirak(); kesfetPanel(false); } $('hvP').hidden = !a; document.body.classList.toggle('hvA', a); $('a_saat')?.setAttribute('aria-expanded', a); uyan(); if (a) { saatYaz(); havaYaz(); } }
// Her karede: seçilen havaya yumuşak geçiş. Örtü ve ıslaklık yağıştan yavaş gelir, yavaş gider
function havaAdim(dt) {
  const H = HAVALAR[O.eski ? 'acik' : HAVA.sec], st = U.uStil.value, d = (k, h, v) => { HAVA[k] = Math.abs(HAVA[k] - h) < .002 ? h : damp(HAVA[k], h, v, dt); };
  d('ortu', H.ortu, .8); d('kapali', H.kapali, .55); d('sis', H.sis, .45); d('yag', H.yag, .5); d('kar', H.kar, .5); d('ortme', H.kar * (HAVA.kar > .3 ? 1 : 0), H.kar ? .30 : .30); d('islak', Math.max(HAVA.yag > .2 ? 1 : 0, 0), H.yag ? .45 : .035);
  const m = mevsimRenk(); for (let i = 0; i < 3; i++) HAVA.m[i] = Math.abs(HAVA.m[i] - m[i]) < .002 ? m[i] : damp(HAVA.m[i], m[i], .8, dt);
  const a = st ? 0 : 1; U.uHava.value.set(HAVA.yag * a, HAVA.ortme * a, HAVA.islak * a * (1 - HAVA.ortme), HAVA.kapali * a); const b = D?.harita && HAVA.mev === 'oto' ? 1 - D.iz : 1; U.uMev.value.set(HAVA.m[0] * b, HAVA.m[1] * b, HAVA.m[2] * b, HAVA.kar * a); // izometrik bakışta mevsim seçilmediyse ağaçlar yapraklıdır
  HAVA.isik = 1 - .62 * HAVA.kapali * a; HAVA.poz = 1 + (.55 - .25 * HAVA.ortme) * HAVA.kapali * a * (1 - U.uGece.value);
}
// Pus: zamanAdim'in hesapladığı sabah pusunun üstüne havanın sisi biner
function havaPusu() {
  const s = U.uSis.value; s.z = 0; if (U.uStil.value) return; const k = D.harita && O.durum === 'uc' && !O.tarih ? .30 : 1;
  s.z = HAVA.sis; s.x = lerp(s.x, k / 210, HAVA.sis); s.y = lerp(s.y, 42, HAVA.sis); s.x = lerp(s.x, k / 3400, HAVA.yag); s.y = lerp(s.y, 700, Math.max(HAVA.yag, HAVA.kar)); s.x = lerp(s.x, k / 2300, HAVA.kar);
}
// Yağış: damlalar dünyada sabit durur, kameranın çevresindeki kutuda yinelenir; bütün hesap ekran kartında
class Yagis {
  constructor() {
    const n = this.n = [2400, 4800, 7000, 9000][kaliteNo], S = new Float32Array(n * 4), r = mulberry(5), M = PRC.m.uniforms; for (let i = 0; i < S.length; i++) S[i] = r();
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('iA', new THREE.InstancedBufferAttribute(S, 4)); g.instanceCount = n; this.g = g;
    this.m = malzeme({ side: THREE.DoubleSide, uniforms: { tDepth: M.tDepth, uNF: M.uNF, uRes: M.uRes, uYg: { value: new V4() }, uKv: { value: new V3() }, uZa: { value: 0 }, uCm: { value: new V4() }, uCd: { value: new V4() }, uCi: { value: new V4() }, uCy: { value: -1e4 } }, transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: GL.temel + /* glsl */`uniform vec3 uCam,uKv;uniform vec4 uYg;uniform vec2 uRes;uniform float uZa;uniform vec4 uCm,uCd,uCi;uniform float uCy;in vec4 iA;out vec2 vA;out float vZ,vG;void main(){bool kar=uYg.x>.5;vec3 K=kar?vec3(40.,28.,40.):vec3(40.,30.,40.);vec3 v=kar?vec3(uYg.z*.45,-2.3-1.5*iA.w,uYg.w*.45):vec3(uYg.z,-25.-8.*iA.w,uYg.w);
        vec3 p=iA.xyz*K+mod(v*uZa,K);if(kar)p.xz+=vec2(sin(uZa*(.5+iA.w)+iA.x*40.),cos(uZa*(.4+iA.w)+iA.z*40.))*.9;p=mod(p-uCam+K*.5,K)-K*.5+uCam;
        if(p.y<uCy){vec2 e=p.xz-uCm.xy,r=vec2(e.x*uCm.z-e.y*uCm.w,e.x*uCm.w+e.y*uCm.z);if(all(greaterThan(r,uCd.xy))&&all(lessThan(r,uCd.zw))&&(any(lessThan(r,uCi.xy))||any(greaterThan(r,uCi.zw))||distance(r,(uCi.xy+uCi.zw)*.5)<4.)){gl_Position=vec4(2.,2.,2.,1.);return;}} // yürüyüşte revağın altına yağmaz
        vec3 d=(v-uKv)*(kar?.011:.020);float L=length(d);if(L>2.4)d*=2.4/L;vec4 a=viewMatrix*vec4(p,1.),b=viewMatrix*vec4(p+d,1.);if(a.z>-.9||b.z>-.9||p.y<.3||iA.w*.999>uYg.y){gl_Position=vec4(2.,2.,2.,1.);return;}
        float pk=-a.z*2./(projectionMatrix[1][1]*uRes.y);float w=kar?.026+.026*iA.x:.0095,g=max(w,pk*.75);vec2 e=b.xy/-b.z-a.xy/-a.z;float l=length(e);e=l>1e-6?e/l:vec2(0.,1.);vec2 s=vec2(-e.y,e.x);vec4 q=mix(a,b,position.x);q.xy+=s*position.y*g;if(kar)q.xy+=e*(position.x*2.-1.)*g;
        vA=vec2(position.x*2.-1.,position.y);vG=min(1.,w/g)*smoothstep(26.,14.,-a.z)*smoothstep(.9,2.2,-a.z);vZ=-q.z;gl_Position=projectionMatrix*q;}`,
      fragmentShader: GL.hepsi + /* glsl */`layout(location=0) out vec4 oC;in vec2 vA;in float vZ,vG;uniform sampler2D tDepth;uniform vec2 uNF,uRes;uniform vec4 uYg;void main(){float z=texture(tDepth,gl_FragCoord.xy/uRes).r,sz=uNF.x*uNF.y/(uNF.y-z*(uNF.y-uNF.x));if(sz<vZ)discard;bool kar=uYg.x>.5;float k=kar?smoothstep(1.,.35,length(vA)):(1.-vA.y*vA.y)*(1.-vA.x*vA.x);float al=k*vG*(kar?.88:.42);if(al<.004)discard;vec3 l=ambient(vec3(0.,1.,0.))/PI*(kar?1.15:1.5)+uKeyCol*(kar?.10:.06);oC=vec4(l*al,al);}` });
    this.mesh = new THREE.Mesh(g, this.m); this.mesh.frustumCulled = false; this.mesh.visible = false; PRC.sahne.add(this.mesh);
  }
  adim(dt, g, kar) {
    this.mesh.visible = g > .02; if (!this.mesh.visible) return; const u = this.m.uniforms, r = RUZ.v; u.uZa.value = (u.uZa.value + dt) % 600; u.uYg.value.set(kar ? 1 : 0, g, r.x * (kar ? 1 : .45), r.z * (kar ? 1 : .45));
  }
}
function yagisAdim(dt) {
  gelenekAdim(dt); semtAdim(dt);
  if (!$('hvP').hidden && (O.durum !== 'uc' || O.foto || O.tarih || O.seyir)) havaPanel(false);
  const st = U.uStil.value, us = D.harita && O.durum === 'uc' && !O.tarih; const g = st || us ? 0 : Math.max(HAVA.yag, HAVA.kar); if (g > .02) HAVA.M ||= new Yagis(); if (!HAVA.M) return; HAVA.M.adim(dt, g, HAVA.kar > HAVA.yag); yurCati(HAVA.M.m.uniforms);
  const v = HAVA.kv, p = KAM.position; if (dt > 0) { const x = (p.x - HAVA.kp.x) / dt, y = (p.y - HAVA.kp.y) / dt, z = (p.z - HAVA.kp.z) / dt, l = Math.hypot(x, y, z); if (l < 260) v.set(damp(v.x, x, 8, dt), damp(v.y, y, 8, dt), damp(v.z, z, 8, dt)); } HAVA.kp.copy(p); HAVA.M.m.uniforms.uKv.value.copy(v);
  // suya düşen damlalar: kameranın önündeki suda küçük halkalar
  if (HAVA.yag > .3 && p.y < 40) for (let i = 0; i < 2; i++) { const a = Math.random() * TAU, r = 4 + Math.random() * 26, x = p.x + Math.sin(a) * r, z = p.z + Math.cos(a) * r; if (kiyi(x, z) < -2) DAL.ekle(x, z, .8, .9); }
  havaSesi(st || us ? 0 : HAVA.yag);
}
function havaSesi(yag) {
  if (!SES?.g) return; if (!HAVA.ses) { if (HAVA.yag < .05) return; const C = SES.C, s = C.createBufferSource(), a = C.createBiquadFilter(), b = C.createBiquadFilter(), g = C.createGain(); s.buffer = SES.gr; s.loop = true; a.type = 'highpass'; a.frequency.value = 700; b.type = 'lowpass'; b.frequency.value = 6200; g.gain.value = 0; s.connect(a).connect(b).connect(g).connect(SES.g); s.start(); HAVA.ses = g; }
  HAVA.ses.gain.setTargetAtTime(SES.acik ? yag * .085 : 0, SES.C.currentTime, .5);
}
// ── Rüzgâr ── Yağış, bayraklar ve yelken aynı rüzgâra bakar. yon: rüzgârın geldiği yön, derece; guc: metre bölü saniye
const RUZGARLAR = { poyraz: { ad: 'Poyraz', yon: 38, guc: 8, soz: 'Kuzeydoğudan eser, soğuktur' }, lodos: { ad: 'Lodos', yon: 212, guc: 11, soz: 'Güneybatıdan eser, sıcaktır' } };
const RUZ = { sec: 'poyraz', yon: 38, guc: 8, v: new V3(), t: 0 };
function ruzgarVer(dt) { const R0 = RUZGARLAR[RUZ.sec]; RUZ.t += dt; const lod = RUZ.sec === 'lodos', es = 1 + (lod ? .34 : .16) * (vnoise(RUZ.t * (lod ? .22 : .12), 3) * 2 - 1); RUZ.yon += angDiff(RUZ.yon * RAD, (R0.yon + (lod ? 14 : 7) * (vnoise(RUZ.t * .07, 9) * 2 - 1)) * RAD) / RAD * Math.min(1, dt * .8); RUZ.guc = damp(RUZ.guc, R0.guc * es, 1.2, dt); const a = RUZ.yon * RAD; RUZ.v.set(-Math.sin(a) * RUZ.guc, 0, Math.cos(a) * RUZ.guc); }
