// ─────────────────────────────────────────────────────────────
//  LEYLEK GÖÇÜ: ilkbaharda kuzeye, sonbaharda güneye. Sürü tepelerin üstünde döne döne yükselir, sonra Boğaz'ı süzülerek geçer
//  Her kuş aynı yolu biraz geriden izler; yeri zamandan hesaplanır, sürü böylece kendiliğinden sütun ve şerit olur
// ─────────────────────────────────────────────────────────────
const GOC_YOL = [[41.0830, 29.0300], [41.0520, 29.0230], [41.0285, 29.0660], [41.0010, 29.0470]], GOC_TC = 34, GOC_V = 24;
const GOC = { t: 0, n: 90, ag: null, kat: false, ben: 0, yakin: 1e9, yer: [{ ad: 'Leylek sürüsü', soz: '', x: 0, y: 0, z: 0, h: 0, on: 12 }], S: [], top: 0, yon: 0 };
function leylekAgi() { // uzaktan bakılan sade leylek: ak gövde, kara uçuş telekleri, kızıl gaga ve bacak
  const p = [], n = [], c = [], AK = [.84, .82, .77], KR = [.028, .028, .034], KZ = [.62, .075, .02], uc = (a, b, d, no, r) => { for (const q of [a, b, d]) { p.push(...q); n.push(...no); c.push(...r); } }, dort = (a, b, d, e, no, r) => { uc(a, b, d, no, r); uc(a, d, e, no, r); };
  const H = [[-1.50, .02, .006, KZ], [-1.06, .02, .030, KZ], [-1.05, .03, .060, AK], [-.86, .02, .048, AK], [-.46, -.01, .105, AK], [-.08, -.02, .160, AK], [.30, 0, .130, AK], [.62, .02, .050, AK], [.86, .03, .012, KR]];
  for (let i = 0; i + 1 < H.length; i++) for (let k = 0; k < 7; k++) { const a = k / 7 * TAU, b = (k + 1) / 7 * TAU, [z0, y0, r0] = H[i], [z1, y1, r1, r] = H[i + 1], w = i > 6 ? 2.6 : 1, q = (z, y, R, t) => [Math.cos(t) * R * w, y + Math.sin(t) * R, z], m = (a + b) / 2; dort(q(z0, y0, r0, a), q(z1, y1, r1, a), q(z1, y1, r1, b), q(z0, y0, r0, b), [Math.cos(m), Math.sin(m), 0], i === 0 ? KZ : r); }
  for (const s of [-1, 1]) dort([s * .04, -.05, .5], [s * .065, -.05, .5], [s * .055, -.02, 1.42], [s * .03, -.02, 1.42], [0, 1, 0], KZ);
  const K = [[.10, -.24, .08, .30], [.58, -.33, .02, .27], [1.16, -.24, .06, .30], [1.42, -.17, .10, .27]]; // x, ön kenar, örtü sınırı, arka kenar
  for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) { const a = K[i], b = K[i + 1], P = (q, z) => [s * q[0], .06, q[z]]; dort(P(a, 1), P(a, 2), P(b, 2), P(b, 1), [0, 1, 0], AK); dort(P(a, 2), P(a, 3), P(b, 3), P(b, 2), [0, 1, 0], KR); } for (let f = 0; f < 6; f++) { const a = -.24 + f * .235, l = .58 - Math.abs(f - 1.6) * .045, z0 = -.15 + f * .078, w = .040, dx = Math.cos(a), dz = Math.sin(a); dort([s * 1.40, .06, z0 - w], [s * 1.40, .06, z0 + w], [s * (1.40 + dx * l), .06, z0 + dz * l + w * .7], [s * (1.40 + dx * l), .06, z0 + dz * l - w * .5], [0, 1, 0], KR); } }
  return [p, n, c];
}
function gocKur() {
  const [p, n, c] = leylekAgi(), g = new THREE.InstancedBufferGeometry(), N = GOC.n; g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('aR', new THREE.Float32BufferAttribute(c, 3)); GOC.A = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4); GOC.B = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4); for (const a of [GOC.A, GOC.B]) a.setUsage(THREE.DynamicDrawUsage); g.setAttribute('iA', GOC.A); g.setAttribute('iB', GOC.B); g.instanceCount = N;
  const m = malzeme({ side: THREE.DoubleSide, vertexShader: `in vec3 aR;in vec4 iA,iB;out vec3 vP,vN,vC;void main(){vec3 l=position,n=normal;float x=abs(l.x);if(x>.095&&l.z<.7&&l.y>.055){float s=sign(l.x),e=iB.y,f=iB.x,a=.11+e*sin(f)*.55,b=-.05+e*sin(f-.9)*.5,x1=min(x,1.16),x2=max(x-1.16,0.);l.x=s*(x1*cos(a)+x2*cos(a+b));l.y+=x1*sin(a)+x2*sin(a+b)+max(x-1.42,0.)*.16;n=vec3(-s*sin(a),cos(a),0.);}l*=iB.w;float c=cos(iB.z),q=sin(iB.z);l.xy=mat2(c,q,-q,c)*l.xy;n.xy=mat2(c,q,-q,c)*n.xy;c=cos(iA.w);q=sin(iA.w);mat3 M=mat3(c,0.,-q,0.,1.,0.,q,0.,c);vP=iA.xyz+M*l;vN=M*n;vC=aR;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
    fragmentShader: GL.fragBas + `in vec3 vN,vC;void main(){GOLGE_CIK vec3 N=normalize(vN),V=normalize(uCam-vP);if(dot(N,V)<0.)N=-N;karPay=-1.;vec3 c=isikla(vP,N,V,vC,.8,vec3(.03),1.,golgeHizli(vP));c+=uKeyCol*vC*.10*sat(dot(-N,uKeyDir));oC=vec4(c,1.);}` });
  GOC.ag = katman(new THREE.Mesh(g, m), 0, 2); GOC.ag.frustumCulled = false; GOC.ag.visible = false; SAHNE.add(GOC.ag); const r = mulberry(871); GOC.K = Array.from({ length: N }, (_, i) => ({ lag: 17 * Math.pow(i / N, .8) + r() * 1.5, a: r() * TAU, r: 24 + r() * 40, l: (r() - .5) * 46, y: (r() - .5) * 13, f: r() * TAU, s: .92 + r() * .16, p: r() })); GOC.p = new V3(); GOC.q = new V3();
}
// Yol: ilkbaharda ters yönde. Her durakta yükselme, sonra bir sonrakine süzülüş
function gocYolu(kuzey, ek, bas = 0) { // ek: oyuncunun yakınında bir ilk durak; yol oradan bas numaralı tepeye bağlanır
  const nok = (x, z) => { const y = Math.max(0, yuk(x, z)); return { x, z, a: y + 95, b: y + 330 }; }; let P = (kuzey ? [...GOC_YOL].reverse() : GOC_YOL).map(q => nok(...LL(...q))); if (ek) P = [nok(...ek), ...P.slice(bas)]; let t = 0; GOC.S = []; P.forEach((q, i) => { GOC.S.push({ c: q, t0: t, t1: t += GOC_TC }); const w = P[i + 1]; if (w) { const L = Math.hypot(w.x - q.x, w.z - q.z); GOC.S.push({ q, w, L, t0: t, t1: t += L / GOC_V }); } }); GOC.top = t; GOC.yon = kuzey ? 1 : -1;
}
function gocYer(t, k, o) { // k: kuşun payları; dönüşte yatış miktarı döner
  const S = GOC.S; t = clamp(t, 0, GOC.top - .001); const s = S.find(q => t < q.t1) || S[S.length - 1], u = t - s.t0; let cx, cy, cz, B, tx = 1, tz = 0, at = t; if (s.c) { cx = s.c.x; cz = s.c.z; cy = lerp(s.c.a, s.c.b, u / GOC_TC); B = s === S[0] ? 1 : smooth(-3, 4, u); } else { const e = u / (s.t1 - s.t0); cx = lerp(s.q.x, s.w.x, e); cz = lerp(s.q.z, s.w.z, e); cy = lerp(s.q.b, s.w.a, e); B = Math.max(1 - smooth(0, 5, u), smooth(-5, 3, t - s.t1)); tx = (s.w.x - s.q.x) / s.L; tz = (s.w.z - s.q.z) / s.L; }
  const a = k.a + at * .42, r = k.r * B, l = k.l * (1 - B); o.set(cx + Math.cos(a) * r - tz * l, cy + k.y, cz + Math.sin(a) * r + tx * l); return B;
}
// Oyuncu leylekse sürü ona en yakın tepede, tepe uzaksa o yöndeki ilk sıcak havada başlar
function gocBasla(kuzey, yakin) { gocYolu(kuzey); GOC.kat = false; GOC.t = 12; if (yakin) { let d0 = 1e9, y; for (const s of GOC.S) if (s.c && s !== GOC.S[GOC.S.length - 1]) { const d = Math.hypot(s.c.x - D.p.x, s.c.z - D.p.z); if (d < d0) { d0 = d; GOC.t = s.t0 + 20; y = s; } } if (d0 > 1100) { const k = 620 / d0; gocYolu(kuzey, [lerp(D.p.x, y.c.x, k), lerp(D.p.z, y.c.z, k)], GOC.S.filter(q => q.c).indexOf(y)); GOC.t = 20; } } }
// Göçün yönü: ilkbaharda kuzeye (1), ağustos ve eylülde güneye (-1), öteki aylarda yok (0). Elle seçilen yaz ve sonbahar güz göçünü gösterir
function gocYonu() { const a = GELENEK_GUN().getMonth(); return HAVA.mev === 'oto' ? a > 1 && a < 5 ? 1 : a === 7 || a === 8 ? -1 : 0 : { bahar: 1, yaz: -1, guz: -1 }[HAVA.mev] || 0; }
// Leylek seçilince: göç ayı değilse mevsim ilkbahara alınır (kayıtlı seçim değişmez), sürünün yeri söylenir
function gocTarif() {
  if (O.durum !== 'uc' || O.tarih || O.foto || O.gezi || O.seyir || D.tur !== 'leylek' || D.gemi || GOC.kat) return; if (U.uGece.value > .55) return altyazi('Sürüyü gündüz görebilirsiniz', 'Saati Hava penceresinden değiştirin', 5); const y = GOC.yer[0]; if (y.y < 0) return; const a = angDiff(D.yaw, Math.atan2(-(y.x - D.p.x), -(y.z - D.p.z))), k = Math.abs(a); altyazi(`Göç sürüsü ${k < .5 ? 'önünüzde' : k > 2.5 ? 'arkanızda' : a > 0 ? 'solunuzda' : 'sağınızda'}, ${mesafe(Math.hypot(y.x - D.p.x, y.z - D.p.z) * METRE)}`, GOC.mevE ? 'Göç zamanı değil; mevsim geçici olarak ilkbahara alındı' : 'Ekrandaki adını izleyip yaklaşın', 7);
}
function gocAdim(dt) {
  const uc = O.durum === 'uc', ben = uc && !D.gemi && !D.harita && D.tur === 'leylek'; if (ben && !GOC.benM && !O.gorevE) { if (!gocYonu()) { const e = HAVA.mev; mevsimSec('bahar', true, true); GOC.mevE = e; } sonra(gocTarif, 7600); } else if (!ben && GOC.mevE) { const e = GOC.mevE; GOC.mevE = null; mevsimSec(e, true, true); } GOC.benM = ben && (GOC.benM || !O.gorevE); if (!ben) GOC.kat = false;
  const yn = gocYonu(), gor = uc && !D.harita && O.stil !== 1 && U.uGece.value < .55 && yn; if (!gor) { if (GOC.ag) GOC.ag.visible = false; GOC.kat = false; GOC.yer[0].y = -1e4; GOC.acik = false; return; }
  if (!GOC.ag) gocKur(); const kz = yn > 0; if (!GOC.acik || GOC.yon !== (kz ? 1 : -1) || ben && !GOC.benV) { GOC.acik = true; gocBasla(kz, ben); } GOC.benV = ben; GOC.ag.visible = true; GOC.t += dt;
  if (GOC.t > GOC.top + 18) { if (GOC.kat) altyazi(kz ? 'Sürü kuzeye devam etti' : 'Sürü güneye devam etti', 'Siz İstanbul’da kaldınız. Yeni sürü geliyor', 5); gocBasla(kz, false); GOC.t = 0; }
  const A = GOC.A.array, B = GOC.B.array, p = GOC.p, q = GOC.q; let en = 1e9, ox = 0, oy = 0, oz = 0; GOC.K.forEach((k, i) => {
    const t = GOC.t - k.lag, b = gocYer(t, k, p), j = i * 4; gocYer(t + .25, k, q); const yy = Math.atan2(q.x - p.x, q.z - p.z), gz = smooth(0, 2.5, t) * (1 - smooth(GOC.top - 3, GOC.top, t)), cir = sat((1 - b) * .25 + .30 * smooth(.72, .95, Math.sin(O.t * .35 + k.p * 40))); k.f += dt * (6.4 + k.p) * (.25 + cir); const u = D.poz.distanceTo(p); if (gz > .5 && u < en) en = u; ox += p.x; oy += p.y; oz += p.z;
    A[j] = p.x; A[j + 1] = p.y + .25 * Math.sin(k.f - .8) * cir; A[j + 2] = p.z; A[j + 3] = yy + PI; B[j] = k.f; B[j + 1] = .06 + cir * .75; B[j + 2] = b * .50 + .06 * Math.sin(O.t + k.a); B[j + 3] = k.s * gz;
  }); GOC.A.needsUpdate = GOC.B.needsUpdate = true; const n = GOC.n, y = GOC.yer[0]; y.x = ox / n; y.y = oy / n + 14; y.z = oz / n; GOC.yakin = en;
  if (D.gemi || O.foto || O.gezi || O.tarih || O.seyir) return; const m = Math.hypot(y.x - D.p.x, y.y - D.p.y, y.z - D.p.z);
  if (!GOC.kat && en < 34) { if (ben) { GOC.kat = true; GOC.bos = 0; olay('goc'); altyazi('Göç sürüsüne katıldınız', DOK.var ? 'Parmağınızı çekin, sürüyle birlikte süzülürsünüz' : 'Fareyi ve tuşları bırakın, sürüyle birlikte süzülürsünüz', 6); if (!O.gor.gocK) { O.gor.gocK = 1; sonra(() => GOC.kat && canliKart('goc', 1), 6500); } } else birKez('gocY', 'Göç eden leylekler', 'Katılmak için araçlardan leyleği seçin', 5); }
  if (GOC.kat && en > 150 && m > 260) { GOC.kat = false; altyazi('Sürüden ayrıldınız', 'Adını izleyip yeniden yaklaşabilirsiniz', 3.5); }
}
// Sürüdeyken komut verilmezse leylek kendi yerini korur
const gocBen = { a: 1.1, r: 46, l: 9, y: 3 };
function gocGudum(dt, g) {
  if (!GOC.kat || D.tur !== 'leylek') return g; const el = Math.abs(g.x) + Math.abs(g.y) > .05 || g.kanat || g.dal || g.fren || D.kon; GOC.bos = el ? 0 : GOC.bos + dt; if (GOC.bos < .8) return g; const h = new V3(); gocYer(GOC.t - 6.5, gocBen, h); return otopilot(D, h, { hiz: clamp(20 + D.p.distanceTo(h) * .25, 20, 46), yum: .9 });
}
