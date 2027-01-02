// ─────────────────────────────────────────────────────────────
//  ANA DÖNGÜ
// ─────────────────────────────────────────────────────────────
let ATM, OKY, DAL, SU, BUL, SON, ISIK, ARAZI, kare = 0, dinOlcek = 1;
const pvp = new M4(), vp = new M4();
// Görüntü: '4k' 3840 x 2160, '2k' 2560 x 1440 piksel çizer (60 kare hedefler), 'akici' ekranın kendi hızını (120'ye kadar) hedefler
const TEL = matchMedia('(pointer:coarse)').matches; const GOR = TEL ? { '2k': ['Net', 'Kısa kenar 1080 piksel'], akici: ['Akıcı', 'Daha az piksel, daha çok kare'] } : { '4k': ['4K', 'En çok 3840 × 2160 piksel; güçlü ekran kartı ister'], '2k': ['2K', '2560 × 1440 piksel'], akici: ['Akıcı', 'Ekranınızın hızını hedefler, saniyede en çok 120 kare'] };
let GORUNTU = kayit.al('goruntu'), EKRAN_HZ = 60, EKRAN0 = 60; if (!GOR[GORUNTU]) GORUNTU = TEL ? '2k' : kaliteNo > 1 && Math.max(screen.width, screen.height) * (devicePixelRatio || 1) > 2600 ? '4k' : kaliteNo ? '2k' : 'akici';
const hedefMs = () => 1000 / (TEL ? Math.min(GORUNTU === '2k' ? 48 : 60, EKRAN_HZ) : GORUNTU !== 'akici' ? Math.min(60, EKRAN_HZ) : Math.min(120, EKRAN_HZ)); // telefonda önce netlik, sonra kare hızı. Düşük güç modunda tarayıcı 30 karede durur; hedef onun üstünde kalırsa ayar boşuna inip çıkar
function goruntuYaz() { const S = $('netS'); if (!S.childElementCount) for (const k in GOR) { const b = document.createElement('button'); b.type = 'button'; b.dataset.g = k; b.textContent = GOR[k][0]; b.onclick = () => goruntuSec(k); S.append(b); } for (const b of S.children) b.setAttribute('aria-pressed', b.dataset.g === GORUNTU); $('netA').textContent = GOR[GORUNTU][1] + '. Cihaz yetişemezse şehir daha az pikselle çizilip keskinleştirilir.'; }
function goruntuSec(k) { GORUNTU = k; kayit.yaz('goruntu', k); ayarSifirla(); goruntuYaz(); boyutla(); O.kesme = true; if (O.dur) { ciz(0, odakYer()); } else altyazi(GOR[k][0] + ' görüntü', GOR[k][1], 3); }
function goruntuGec() { const K = Object.keys(GOR); goruntuSec(K[(K.indexOf(GORUNTU) + 1) % K.length]); }
const GENIS = { '4k': [3840, 2160], '2k': [2560, 1440] };
let GENOR = 1; function genorAl() { const g = !TEL && GENIS[GORUNTU], dp = devicePixelRatio || 1, s = g ? Math.max(g[0] / Math.max(innerWidth, innerHeight), g[1] / Math.min(innerWidth, innerHeight) * .5) : 0; GENOR = dp >= 2 && s > dp ? s / dp : 1; } // istenen boyun, ekrana verilen boya oranı: retina ekranda görüntü ekranın kendi pikselinden büyük çizilmez, ekran fazlasını gösteremez
function boyutla() {
  if (!SON) return; const uz = Math.max(innerWidth, innerHeight), kis = Math.min(innerWidth, innerHeight), dp = devicePixelRatio || 1, g = GENIS[GORUNTU], cift = v => Math.round(v) & ~1;
  let s = TEL ? Math.min(dp, (GORUNTU === '2k' ? 1080 : 760) / kis) : g ? Math.max(g[0] / uz, g[1] / kis * .5) : Math.min(dp, 1.5), o = dinOlcek; if (QS.get('w') && !QS.get('ek')) { if (!QS.get('net')) s = 1; o = +(QS.get('olcek') || 1); }
  genorAl(); s /= GENOR; s *= O.buyut || 1; const hb = O.hatB, W = hb ? hb[0] : Math.max(320, cift(innerWidth * s)), H = hb ? hb[1] : Math.max(180, cift(innerHeight * s)), w = o > .985 ? W : Math.max(320, cift(W * o)), h = o > .985 ? H : Math.max(180, cift(H * o)); if (R.domElement.width !== W || R.domElement.height !== H) { R.setPixelRatio(1); R.setSize(W, H, false); }
  if (SON.w !== w || SON.h !== h || SON.W !== W || SON.H !== H) SON.boyut(w, h, W, H); KAM.aspect = W / H; KAM.updateProjectionMatrix();
}
// ─────────────────────────────────────────────────────────────
//  AKICILIK AYARI
//  Ekrana verilen boy (2K, 4K…) sabittir. Şehir bunun OLCEK katı kadar pikselle çizilir, sonra keskinleştirilerek büyütülür (16-son, byM).
//  Kare süresi hedefi aşarsa oran iner; oran inince hız artmıyorsa yük piksel değildir: önce uzak ayrıntı, sonra gölge, yansıma ve bulutun yenilenme sıklığı azalır; hiçbiri etki etmezse tarayıcı kareyi sınırlıyordur, görüntü geri yükselir.
//  En hafif hâli de yetmiyorsa bir sonraki açılış için hafif sürüm hazırlanır; o da yetmiyorsa görüntülü tur önerilir (22p, hafifKart).
// ─────────────────────────────────────────────────────────────
// Telefonun gücü (GUC, 01-temel): 1 zayıf, 2 orta ya da bilinmiyor, 3 güçlü. Yalnızca başlangıcı ve çıkılabilecek en yüksek ayrıntıyı belirler; gerisini kare süresi yönetir
const TELG = !TEL || !GUC ? 2 : GUC < 150 ? 1 : GUC > 800 ? 3 : 2, EN_UZAK = TEL && GUC > 500 ? -1 : 0; // -2, telefon sınırını aşar (denetim: 625 çizim, 2,5 milyon üçgen)
const ENAZ = () => TEL ? AYAR.yuk > 2 ? .5 : .64 : Math.min(.8, { '4k': .42, '2k': .5, akici: .5 }[GORUNTU] * GENOR), ILK = () => TEL ? [0, .74, .9, 1][TELG] : Math.min(1, { '4k': kaliteNo > 1 ? .7 : .55, '2k': kaliteNo > 1 ? .85 : .75, akici: .75 }[GORUNTU] * GENOR);
// Görüntü oranı bu basamaklarda durur. Her değişimde bütün çizim yüzeyleri yeniden kurulduğu için az ve belirgin adım atılır; iki kez yükselip geri inen ayar bir daha yükselmeyi denemez
const BASAMAK = [.42, .5, .59, .7, .83, 1], asagi = (v, o) => { const E = ENAZ(), L = BASAMAK.filter(b => b < o - .01 && b <= v + .03 && b >= E); return L.length ? L[L.length - 1] : E; }, yukari = o => BASAMAK.find(b => b > o + .01) ?? 1;
const AYAR = { L: [], bek: 0, kotu: 0, iyi: 0, sab: 6, dene: 0, kis: 0, hizli: 0, ilk: 0, yuk: 0, geri: null, sinir: false, olc: false, bos: 0 }, UZ0 = [Q.evMenzil, YAKIN.R];
const uzakSec = n => { AYAR.kis = n; Q.evMenzil = UZ0[0] * .8 ** n; YAKIN.R = UZ0[1] * .8 ** n; };
// Son gezide bulunan ayar; yoksa ekran kartının gücüne göre seçilen: [görüntü oranı, uzak ayrıntı, yük]
function olcekAl() { try { const k = JSON.parse(kayit.al('olcek2')); if (k && k.g === GORUNTU + kaliteNo && k.o > .3 && k.o <= 1) { const y = clamp(k.y | 0, 0, 3); return [Math.max(TEL && y < 3 ? .64 : .42, k.o), clamp(k.u | 0, EN_UZAK, 3), y]; } } catch (e) {} return [ILK(), TELG === 1 ? 1 : TELG === 3 ? -1 : 0, TELG === 1 ? 1 : 0]; }
const ayarYaz = () => kayit.yaz('olcek2', JSON.stringify({ g: GORUNTU + kaliteNo, o: +dinOlcek.toFixed(3), u: (O.gezi || O.seyir || O.tarih)?.kis ?? AYAR.kis, y: AYAR.yuk }));
const yukSec = n => { AYAR.yuk = n; O.kesme = true; }; // 1: gölge, yansıma ve bulut daha seyrek; 2: yansıma çok seyrek; 3: yansıma yok
function ayarSifirla(q) { genorAl(); const [o, u, y] = q ? [q, 0, 0] : olcekAl(); dinOlcek = o; uzakSec(u); yukSec(y); Object.assign(AYAR, { L: [], bek: 10, kotu: 0, iyi: 0, sab: 6, dene: 0, hizli: 14, ilk: 0, geri: null, sinir: false, bos: 0 }); Object.assign(TEMPO, { iki: false, n: 0, g: 0 }); }
// 120 karelik ekranda 2K ve 4K'nın hedefi 60'tır. Kart 120'ye yetişemiyorsa kareler bir kısa bir uzun gelir ve görüntü titrer; o zaman her ikinci yenilemede çizilir, aralık eşitlenir
const TEMPO = { iki: false, n: 0, g: 0 };
function tempo(ham) { if (TEMPO.iki || TEL || GORUNTU === 'akici' || EKRAN0 < 110 || ham > 100) return; /* 90-100 Hz ekranda yarısı 60'ın altında kalır */ TEMPO.n++; if (ham > 1500 / EKRAN0) TEMPO.g++; if (TEMPO.n < 90) return; if (TEMPO.g > 9) TEMPO.iki = true; TEMPO.n = TEMPO.g = 0; }
function ayarla(ham) {
  if (HTR.ac) { AYAR.bek = 20; AYAR.L = []; return; } /* hatırada tuval küçüktür: hız ölçüsü yanıltır */ if (AYAR.bek > 0) { AYAR.bek--; return; } if (ham > 400) return; AYAR.L.push(ham); const hz = AYAR.hizli > 0, N = hz || AYAR.dene ? 14 : 30; if (AYAR.L.length < N) return;
  const S = AYAR.L.sort((a, b) => a - b), kes = Math.ceil(N * .1); let o = 0; for (let i = 0; i < N - kes; i++) o += S[i]; o /= N - kes; AYAR.L = []; if (hz) AYAR.hizli--; if (!$('fps').hidden) yazi('fps', `${Math.round(1000 / o)} kare/sn · ${SON.w} × ${SON.h}`);
  const hd = hedefMs(), git = v => { dinOlcek = v; boyutla(); AYAR.bek = 6; };
  if (AYAR.kis < 0 && !AYAR.geri && !AYAR.dene && o > hd * .94) { uzakSec(AYAR.kis + 1); AYAR.iyi = AYAR.kotu = 0; AYAR.bek = 6; AYAR.sab = Math.min(240, AYAR.sab * 2); return; } // fazladan ayrıntı ancak hız bütünüyle rahatken durur
  if (o > hd * 1.1) {
    AYAR.iyi = 0; if (AYAR.dene) { git(AYAR.dene); AYAR.dene = 0; AYAR.bos++; AYAR.sab = Math.min(240, AYAR.sab * 2); return; } // az önce yükseltilmişti, olmadı
    if (AYAR.geri) { uzakSec(AYAR.geri[0]); yukSec(AYAR.geri[1]); AYAR.geri = null; AYAR.bek = 6; AYAR.sab = Math.min(240, AYAR.sab * 2); return; }
    if (++AYAR.kotu < (hz ? 1 : 2)) return; AYAR.kotu = 0; if (!AYAR.ilk && AYAR.yuk > 2 && AYAR.kis > 2 && dinOlcek < ENAZ() + .005) { AYAR.bek = 90; return hafifKart(o); } AYAR.ilk ||= o;
    if (o > hd * 2.2 && hz && dinOlcek > ENAZ() + .005) { uzakSec(Math.max(2, AYAR.kis)); return git(ENAZ()); } // çok geride: basamakları tek tek inmek bekletir
    if (dinOlcek > ENAZ() + .005) return git(asagi(dinOlcek * clamp(Math.sqrt(hd / o), .72, .94), dinOlcek));
    if (AYAR.kis < 3) { uzakSec(AYAR.kis + 1); AYAR.bek = 6; return; }
    if (AYAR.yuk < 3) { yukSec(AYAR.yuk + 1); AYAR.bek = 6; return; }
    // En hafif hâli de yetmedi: yük azalınca hız hiç artmadıysa kareyi tarayıcı sınırlıyordur, görüntü eski netliğine döner; arttıysa ulaşılan hız yeni hedef olur
    AYAR.sinir = o > AYAR.ilk * .93 && o < 43; // hiçbir tarayıcı 24 karenin altında sınır koymaz
    EKRAN_HZ = Math.max(24, Math.round(1000 / o)); if (AYAR.sinir) { uzakSec(0); yukSec(0); git(ILK()); } else { ayarYaz(); hafifKart(o); } AYAR.ilk = 0; return;
  }
  AYAR.kotu = 0; if (AYAR.dene && AYAR.iyi) AYAR.dene = 0; if (++AYAR.iyi === 4) { AYAR.ilk = 0; ayarYaz(); }
  if (o < 900 / EKRAN_HZ && EKRAN0 < 59) { EKRAN0 = EKRAN_HZ = 60; AYAR.sinir = false; } else if (o < 900 / EKRAN_HZ && AYAR.sinir) { EKRAN_HZ = EKRAN0; AYAR.sinir = false; } // sınır kalktı: Düşük Güç Modu kapandı
  if (o < hd * .8 && EKRAN_HZ < EKRAN0 && !AYAR.sinir) EKRAN_HZ = Math.min(EKRAN0, Math.round(1000 / o)); // geçici bir yük hedefi düşürmüştü
  if (AYAR.geri && AYAR.iyi > 1) AYAR.geri = null;
  if (AYAR.iyi >= AYAR.sab && (AYAR.yuk || AYAR.kis > 0 || AYAR.kis > EN_UZAK && dinOlcek > .985 && o < hd * .88) && dinOlcek > ILK() - .02 && !(AYAR.olc || O.tarih || O.seyir || O.gezi || O.tur)) { AYAR.iyi = 0; AYAR.geri = [AYAR.kis, AYAR.yuk]; if (AYAR.yuk) yukSec(AYAR.yuk - 1); else uzakSec(AYAR.kis - 1); AYAR.bek = 6; return; } // yer hafifledi: ayrıntı basamak basamak geri gelir
  if (AYAR.iyi >= AYAR.sab && dinOlcek < 1 && AYAR.bos < 2 && !AYAR.olc) { AYAR.iyi = 0; AYAR.dene = dinOlcek; git(yukari(dinOlcek)); }
}
// Ekranın ya da tarayıcının kare sınırı: çizim yokken art arda gelen karelerin aralığı
async function hzOlc(n = 24, enCok = 900) { const L = []; let o = 0; await new Promise(r => { const f = t => { if (o) L.push(t - o); o = t; L.length < n ? requestAnimationFrame(f) : r(); }; requestAnimationFrame(f); setTimeout(r, enCok); }); if (L.length < 6) return 0; L.sort((a, b) => a - b); return clamp(Math.round(1000 / L[L.length >> 2]), 24, 240); }
// Seyr-i sayfasına gömülüyken (aynı site) sayfa, ekranın rengini oda ışıklarına yansıtmak için kareleri buradan alır
const SALON = (() => { try { return parent !== window && parent.zrSalon || null; } catch (e) { return null; } })();
const odakYer = () => O.tarih ? tarihOdakYer() : O.seyir ? O.seyir.odak : D.odak || D.poz;
const BAKAN = new V3(); // ayrıntı seçiminin baktığı göz; izometrik bakışta kameradan yakındır
/* Kadraj dışındaki sabit parçalar sırayla ekran kartına yollanır (kare başına bir, telefonda açılışta üç parça; tek üçgen); işlemcideki kopyaları bırakılır */
const YUKLE = { L: [], t: 0, m: new V3(), ortak: new Set(), n: 0 };
function kadrajda(o) {
  const g = o.geometry.boundingSphere, c = YUKLE.m.copy(g.center).applyMatrix4(o.matrixWorld).applyMatrix4(KAM.matrixWorldInverse), r = g.radius * o.matrixWorld.getMaxScaleOnAxis() * 1.05 + 2;
  const b = KAM.fov * PI / 360, y = Math.atan(Math.tan(b) * KAM.aspect);
  return c.z < r && Math.abs(c.y) * Math.cos(b) + c.z * Math.sin(b) < r && Math.abs(c.x) * Math.cos(y) + c.z * Math.sin(y) < r;
}
function yukleSec() {
  if (!YUKLE.L.length) {
    if (--YUKLE.t > 0) return null; YUKLE.t = 45;
    const gorulen = new Set(); YUKLE.ortak.clear();
    const gez = o => {
      if (!o.visible) return; const g = o.geometry, a = g?.attributes.position; if (g) (gorulen.has(g) ? YUKLE.ortak : gorulen).add(g);
      if (o.isMesh && o.frustumCulled && !g.isInstancedBufferGeometry && a.array?.length > 3000 && a.onUploadCallback === diziBirak && o.layers.test(KAM.layers) && !g.drawRange.start && g.drawRange.count === 1 / 0 && g.boundingSphere) YUKLE.L.push(o);
      o.children.forEach(gez);
    };
    gez(SAHNE); YUKLE.L.sort((a, b) => a.geometry.attributes.position.array.length - b.geometry.attributes.position.array.length);
  }
  const o = YUKLE.L.pop(); if (!o || !o.visible || !o.parent || !o.geometry.attributes.position?.array) return null;
  o.frustumCulled = false; if (!YUKLE.ortak.has(o.geometry) && !kadrajda(o)) o.geometry.setDrawRange(0, 3); /* aynı ağı kullanan eşi kadrajda olabilir */
  const k = { o, cizildi: false, once: Object.hasOwn(o, 'onBeforeRender') ? o.onBeforeRender : null }; o.onBeforeRender = function (...q) { k.cizildi = true; k.once?.apply(this, q); }; return k;
}
function yukleBitir({ o, once, cizildi }) {
  const g = o.geometry; o.frustumCulled = true; g.setDrawRange(0, 1 / 0); if (once) o.onBeforeRender = once; else delete o.onBeforeRender;
  if (!cizildi) return; /* üst grubu gizlenmiş parça hiç yollanmadı, dizisi durur */
  for (const a of [...Object.values(g.attributes), g.index]) if (a?.onUploadCallback === diziBirak) diziBirak.call(a); /* açılışta kanca takılmadan yollananlar */
}
function ciz(dt, odak) {
  if (O.tarih?.K.ciz?.(dt)) return;
  avGor(); FLAS.value = HTR.ac ? .17 : 0; R.info.reset(); if (kare % 45 === 0) ekranBoyu(); KAM.updateMatrixWorld(); yerlesim(SAHNE, null, false); const izo = D.harita && D.iz > 0 && O.durum === 'uc' && !O.tarih && !O.seyir && !O.olc; if (izo) { D.goz(BAKAN); U.uIz.value.set(O.stil ? 0 : D.iz * (1 - U.uGece.value), D.olcek, 0, 0); } else { BAKAN.copy(KAM.position); U.uIz.value.set(0, 1, 0, 0); } U.uCam.value.copy(BAKAN); Teller.px.value = 2 * Math.tan(KAM.fov * PI / 360) / SON.h * (izo ? D.olcek : 1); U.uTime.value += dt; U.uBulut.value.y += dt * 9; U.uBulut.value.z += dt * 4;
  yagisAdim(dt); const degisti = ISIK.guncelle(); if (dt > 0) OKY.guncelle(dt); DAL.guncelle(odak.x, odak.z, dt); SU.visible = false; ilAdim(dt); ARAZI.lod(BAKAN.x, BAKAN.z); sehirLod(BAKAN); ustLod(BAKAN.x, BAKAN.z); kiyiLod(BAKAN.x, BAKAN.z); hatAdim(BAKAN, dt); seritGuncelle(BAKAN); yakinGuncelle(BAKAN); anitGuncelle(BAKAN); samAdim(BAKAN, dt); galataGuncelle(BAKAN); statAdim(dt); cibAdim(dt); krcAdim(); emnAdim(); sahilAdim(); konAdim(dt); canliAdim(BAKAN, dt); if (O.tarih || O.seyir) simitAdim(dt);
  ISIK.golgeler(odak, KAM, BAKAN); { const hz = Math.abs(ISIK.el - (O.elOnce ?? 99)); O.elOnce = ISIK.el; if (hz > .06) O.kubbeTam = 3; BUL.kubbe(kare < 2 || O.kubbeTam-- > 0); } if (!O.tarih?.yu && (O.kesme || AYAR.yuk < 3 && (kaliteNo > 2 || kare < 3 || (kare & 1 && (kare & 2 || !AYAR.yuk && (kaliteNo || BAKAN.y < 45) && kiyi(BAKAN.x, BAKAN.z) < 300) && (AYAR.yuk < 2 || kare & 4))))) { if (AYAR.yuk > 2) ISIK.yansimaSil(SON.yans); else ISIK.yansit(KAM, SON.yans, SU.material.uniforms); O.kesme = false; } SU.visible = true; const yolda_ = yakinYol(KAM, BAKAN); R.setRenderTarget(SON.ana); R.setClearColor(0, 1); const yk = []; for (let i = yolda_ ? 0 : YUKLE.n++ < 150 && !kaliteNo ? 3 : 1; i-- > 0;) { const k = yukleSec(); if (k) yk.push(k); } R.render(SAHNE, KAM); yk.forEach(yukleBitir); U.uCam.value.copy(KAM.position);
  vp.multiplyMatrices(KAM.projectionMatrix, KAM.matrixWorldInverse); BUL.guncelle(SON.ana.depthTexture, KAM, kare ? pvp : vp, kare); SON.birlestir(); PRC?.ciz();
  const g = U.uSunDir.value, s = g.clone().multiplyScalar(1e4).add(KAM.position), on = g.dot(KAM.getWorldDirection(new V3())) > .1; s.project(KAM); SON.F.uGS.value.set(s.x * .5 + .5, s.y * .5 + .5, on && g.y > -.03 ? 1 - smooth(1.1, 1.9, Math.max(Math.abs(s.x), Math.abs(s.y))) : 0); SON.F.uPoz.value = ISIK.poz; SON.F.uHedef.value = lerp(.32, .20, smooth(-3.5, -11, ISIK.el)) * (D?.harita && !O.stil ? 1 + 1.5 * smooth(5000, 26000, D.y.d) : 1); SON.bitir(dt || .001); pvp.copy(vp); kare++;
}
// Büyük dosyalar ayrı depodaysa (site/depo-ayar.json) ve oraya ulaşılamıyorsa aynı dosya sitenin kendisinden alınır
async function agirAl(u, o) { if (/^https:/.test(u)) try { const r = await fetch(u, o); if (r.ok) return r; } catch (e) { if (o?.signal?.aborted) throw e; } return fetch(u.replace(/^https:\/\/[^/]+/, ''), o); }
// Müzik ve gemi modeli: tek dosyalı sürümde gömülü, sitede ayrı dosya
async function veri(ad) { const v = window.SEYIR_VERI?.[ad] ; if (/^b64:/.test(v)) { const s = atob(v.slice(4)), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b.buffer; } const r = await agirAl(v); if (!r.ok) throw Error(ad + ' ' + r.status); return r.arrayBuffer(); }
const ac = b => new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer();
// Şehir dosyası inerken yapılabilecek işler: şehre bağlı olmayan gölgelendiriciler ve dokular
function onKur() {
  ATM = new Atmosfer(); const g = gurultuKur(); PUL = g.tPul; OKY = new Okyanus(); DAL = new Dalgacik(); BUL = new Bulutlar(g.tVol); SON = new SonIslem(g.tVol, BUL);
  SEHIR.eM = evMalzemesi(); SEHIR.aM = agacMalzemesi(); if (kaliteNo || YAKIN.R >= 1) sokakMalzemeleri(); yapiMalzemesi(); return () => { ATM.ilk(); g.ciz(); };
}
// Ekranın hızı açılış sürerken, boşta geçen karelerden okunur; ölçü tutarsızsa hzOlc ile ayrıca bakılır
function hzDinle() { const L = []; let o = 0, d = false; const f = t => { if (o) L.push(t - o); o = t; if (!d) requestAnimationFrame(f); }; requestAnimationFrame(f); return () => { d = true; L.sort((a, b) => a - b); const n = L.length, a = L[n * .1 | 0], b = L[n * .3 | 0]; return n > 23 && a > 3 && b < a * 1.12 ? clamp(Math.round(1000 / b), 24, 240) : 0; }; }
async function kur() {
  const bek = () => new Promise(r => setTimeout(r, 16)), say = acilisYaz;
  const cv = $('tuval'); try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false, depth: false }); } catch (e) { yedekAc('Bu tarayıcıda üç boyutlu gezi açılamadı. Gezinin videolarını izleyebilir, ziyaret yerlerine haritadan bakabilirsiniz.'); return; }
  if (YAZILIM && !QS.get('w') && !kayit.al('yine')) await new Promise(r => yedekAc('Bu cihazda üç boyutlu gezi çok yavaş çalışır. Gezinin videolarını izleyebilir, ziyaret yerlerine haritadan bakabilirsiniz.', () => { kayit.yaz('yine', '1'); r(); }, 'Yine de üç boyutlu aç'));
  const gl = R.getContext(); if (!gl.getExtension('EXT_color_buffer_float')) { yedekAc('Bu cihaz üç boyutlu geziye yetişmiyor. Gezinin videolarını izleyebilir, ziyaret yerlerine haritadan bakabilirsiniz.'); return; } gl.getExtension('OES_texture_float_linear'); if (QS.get('kose') !== '0') { const e = gl.getExtension('WEBGL_provoking_vertex'); e?.provokingVertexWEBGL(e.FIRST_VERTEX_CONVENTION_WEBGL); } /* düz renkli üçgenlerde Mac ve iPhone dizinleri her çizimde yeniden yazmasın */
  R.outputColorSpace = THREE.LinearSRGBColorSpace; R.toneMapping = THREE.NoToneMapping; R.shadowMap.enabled = false; R.info.autoReset = false; R.debug.checkShaderErrors = !!QS.get('w'); SAHNE = new THREE.Scene(); SAHNE.matrixWorldAutoUpdate = false; KAM = new THREE.PerspectiveCamera(58, 1, 1.2, 60000); KAM.layers.set(0);
  dinle(); const gemiVeri = veri('gemi').then(ac), sehirVeri = veri('sehir').then(ac); say('İstanbul haritası okunuyor', .06); const hzBak = hzDinle(), ilkCiz = onKur(); sehirAc(await sehirVeri); say('Kıyılar çiziliyor', .12); await bek(); haritaKur(); cibZemin(); geoDoku(); yolKur(); say('Hava ve bulut hazırlanıyor', .22); await bek(); ilkCiz(); ARAZI = araziKur(); say('Camiler, kuleler, köprüler kuruluyor', .38); await bek(); yapilarKur(); await soluk(); anitKur(); statKur(); say('Mahalleler diziliyor', .50); await bek(); await sehirKur(); if (QS.get('w') === '1') await kuzeyKur(); await ustKur(); await yakinKur(); sahilKur(); krcKur(); krcDuvar(); say('Deniz dolduruluyor', .62); await bek(); SU = suKur(OKY, DAL); SAHNE.add(SU); ISIK = new Isik(ATM); PRC = new Parcaciklar(); say('Martı uyanıyor', .76); await bek(); D = MARTI = new Ucus(); D.koy(260, 70, -260, 1.4); CN = new Canlilar(); konKur(); canliKur(); say('Tekne suya iniyor', .82); await bek(); GEMI = new Gemi(await gemiVeri); GEMI.koy(-170, 60, PI, 12); CN.vapurHazir(); GEZGIN = new Gezgin(); ayarSifirla(); boyutla(); say('Işık ayarlanıyor', .88); await bek();
  gelenekAc(); O.stil = O.sec.stil = stilOku(QS.get('stil') ?? (BAK ? 0 : kayit.al('stil'))); aracKur(); cocukKur(); stilSec(O.stil, true); if (!O.sec.yer) cekimAc(Math.floor(Math.random() * CEKIM.length)); try { SAHNE.traverse(m => { m._g = m.visible; m.visible = true; }); await Promise.race([R.compileAsync(SAHNE, KAM), new Promise(r => setTimeout(r, 12000))]); } catch (e) {} SAHNE.traverse(m => { if (m._g !== undefined) m.visible = m._g; }); O.durum = 'giris'; try { await isit(); } catch (e) { console.warn('Ekran kartı hazırlığı atlandı', e); } for (let i = 0; i < 3; i++) { adim(1 / 60); ciz(1 / 60, D.poz); await bek(); } say('', 1); if (!QS.get('w')) EKRAN_HZ = EKRAN0 = hzBak() || await hzOlc(40, 850) || 60; else hzBak(); if (!KUZEY.hazir) { solukMs = 5; isitArka(); setTimeout(() => { sesHazirla(); kuzeyKur().finally(() => { yuruHazirla(); isitYeni(); ilKur(); }); }, 400); } else ilKur(); if (!QS.get('w')) await acilisUc(); O.cekimT = 0; O.kara = 0; acilisBit(); salonAc();
  const tn = QS.get('tanit'), gz = tn || QS.get('gezi'); if (/^r\d+$/.test(gz || '')) await Promise.race([yerBilgiAl(), new Promise(r => setTimeout(r, 5000))]); const gR = REHBER.R.find(r => r.id === gz); if (gR || Object.hasOwn(GEZILER, gz || '')) { if (gR && tn && gR.D.length > 1) tanAc(gR); else if (gR) rotaGezi(gR); else geziAc(gz); addEventListener('pointerdown', sesAc, { once: true }); }
  if (!QS.get('w')) {
    DILIM.acik = true; let son = performance.now(); const oda = b => { try { SALON.kare({ data: b, width: 32, height: 20 }, ISIK.el, U.uStil.value); } catch (e) {} };
    const don = t => {
      requestAnimationFrame(don); dilimVer(); if (ISIT.L.length && kare % (O.durum === 'uc' ? 12 : 4) === 0 && ISIT.k0 !== kare) { ISIT.k0 = kare; isitBir(); } let dt = Math.min((t - son) / 1000, .05); if (document.hidden || O.yedek) { son = t; AYAR.bek = DNM.atla = 8; return; } if (t - son < (TEMPO.iki ? 1400 / Math.min(EKRAN0, 165) : 6.6)) return;
      if (O.dur) { son = t; AYAR.bek = DNM.atla = 8; semtAdim(dt); havaSesi(0); SES?.guncelle(dt, { hiz: 0, irt: 60, alt: 500, gunduz: 0, motor: null }); if (Math.abs(O.saat - O.saatH) > .02) { zamanAdim(dt); ciz(0, odakYer()); } return; }
      const ham = t - son, i0 = performance.now(); son = t; const d = adim(dt); if (O.tarih || O.seyir) { /* kendi adımları ayarlar */ } else if (D.harita) ISIK.menzil(clamp(D.y.d * .5, 58, 420), clamp(D.y.d * 1.2, 430, 2400), true); else ISIK.menzil(58, 430); ciz(d, odakYer()); { const ms = performance.now() - i0; DILIM.is += (ms - DILIM.is) * .1; donmaBak(ham, ms); }
      if (SALON && kare % 10 === 0) { if (SALON.surum > 1) SON.oda(oda); else SALON.kare(cv, ISIK.el, U.uStil.value); }
      tempo(ham); ayarla(ham); if (O.olc) { O.olc.t += dt; if (O.olc.t > O.olc.isin) { AYAR.olc = true; O.olc.L.push(ham); } if (O.olc.t > O.olc.sure) olcumBitir(); }
      if (O.hatCek) { O.hatCek = false; if (HTR.ac) hatCek(cv); }
      if (O.kaydet) { const pay = O.kaydet === 2; O.kaydet = false; const e = dinOlcek; dinOlcek = 1; O.buyut = O.cer ? clamp(Math.sqrt((TEL ? 2.4e6 : 4e6) / (cv.width * cv.height)), 1, 1.5) : 1; boyutla(); O.buyut = 1; /* kâğıdın penceresi karenin bir parçasıdır, kayıt için biraz daha büyük çizilir */ for (let i = 0; i < 6; i++) ciz(0, odakYer()); dinOlcek = e; AYAR.bek = 8; setTimeout(boyutla, 0); try { fotoOlay(cv); } catch (h) {} fotoVer(cv, pay); }
    }; requestAnimationFrame(don);
  }
  if (QS.get('w')) window.__seyir = { EMN, EMN_V, EMN_S, yolda, sahilAdim, ISIT, DILIM, isitTara, HUD, ISN, ANIT, YAKIN, isinGit, isinSil, TAM, tamBelge, noktaYap, haritaGit, ilYer, YKN, CPH, yuzey, CNL, UCAK, canliAdim, isikVer, ayarAc, DERS, dersAc, dersYeni, dersKapat, SINIF, sinifSec, sinifTus, BAK, bakBag, bakPaylas, SKN, hareketSec, olcumBitir, YY, yakinYol, otoparkKaresi, agacAt, yukleSec, yukleBitir, BAKAN, SERIT, seritGuncelle, UST, ustY, UstAg, ustCiz, KIYI, HAT, YPT, YAPI, IL, ilYer, icG, PARCA, KAP, konYuzey, cerSec, cerKagit, CER, cerAd, ardinda, engel, MAR, takla, suruCagir, balikYeri, marPanel, MARIFET, vapurBul, vapuraKon, yolcuSimidi, FLAS, HTR, hatAc, hatCek, hatYerSec, hatIsik, HATIRA_YER, CEV, BASY, YAD, yadYakin, STAT, SAH, KON, RIH, SIM, simitAt, GEMI_TUR, damYerleri, REHBER, HRT, haritaAc, haritaKapat, hrtSek, rotaGezi, rehberGit, rotalarim, adDokun, YUR, yurBos, yurYer, yurZemin, yurK, yurEksen, yurMerkez, LL, COCUK, SORU, cocukSec, cocukSor, cocukCevap, cocukGit, cocukBirak, mekanAl, SEFERLER, ISKELE, TAN, tanAc, tanYol, tanYer, tanKamera, tanGit, tanDur, tanSira, tanNo, get IYOL() { return IYOL; }, isikSec, rotaGeziKur, geziYol, iskeleYer, seferAc, seferKapat, seferDurum, AYA, KIZ, get IC() { return IC; }, IC_U, icYer, icDokun, SSES, semtUgultu, HAVA, RUZ, GOC, gocAdim, canliKart, KESIF, GOREV, gorevGit, kesifAc, kesifKapat, fotoOlay, olay, GEL, MINARE, gunSec, bugunOzel, havaSec, mevsimSec, havaPanel, KUZEY, BINA, KGZ, KNM, CIB, cibIndir, BOLGE, KRC, KBR, krcMezarVar, krcYakinYol, krcMezarda, konAcik, zemin, engelF: engel, odakYer, GEZILER, geziAc, geziGit, geziKapat, geziDon, geziSerbest, seyirAc, seyirKapat, seyirCek, kiyiF: kiyi, bilgiAc, bugunDurum, gemiYerles, turSecim, Grid: G, TARIH, tarihAc, tarihSec, tarihKapat, tarihOynat, tarihAdim, tarihOdakYer, hezarfenBasla, GALATA, HISAR, KONULAR, KULE_DONEM, kuleAg, KOPRULER, CARP, get CN() { return CN; }, ANIT, anitGuncelle, SEHIR, SAHNE, YAKIN, yuk, yakinGuncelle, YOL, VERI, Q, O, get D() { return D; }, DOK, MARTI, GEMI, GEZGIN, stilSec, katmanSec, SUZ, TIK, KTL, UYL, yolToplam, yolYaz, yolSoz, gecisBasla, git, tiklaKon, tikIsin, tikYer, krcGit, katilBasla, ynsDogur, krcKonmaz, sec, kademe, turGec, fotoGec, olcumBasla, olcumBitir, cekimAc, yerSec, aracSec, modSec, get RDR() { return RDR; }, binaBul, goruntuSec, Ses, get SES() { return SES; }, get olcek() { return dinOlcek; }, AYAR, ayarla, ayarSifirla, hafifKart, GUC, TELG, EN_UZAK, uzakSec, yukSec, olcekAl, yerlesim, kaliteNo, get hz() { return EKRAN_HZ; }, set hz(v) { EKRAN_HZ = v; }, boyutla, ISIK, U, SON, TUS, OKY, kukret, adim, ciz, basla, girise, duraklat, MEKAN, KAM, R, DAL, PRC, ARAZI, YER, HIS, gorusSec, ruzgarSec, gostergeSec, kesfetPanel, odaAc, odaSec, odaYan, odaAl, odaBirak, kaynak, yedekAc, yaklas, uyan, SU, CEKIM, saatYaz, kiyi, Dalga, kare: () => kare }; for (const t of CN.t) if (t.tip === 'vapur' || t.tip === 'halic') damYerleri(t.tip, [t.m.geometry], t.tip === 'vapur' ? 58 : 44, t.tip === 'vapur' ? 5 : 4.2, 0); /* damdaki yerler, dizi bırakılmadan bulunur */ let kk = SAHNE; kk.traverse(m => { const g = m.geometry; if (!g) return; if (!g.boundingSphere && g.attributes.position) g.computeBoundingSphere(); for (const a of [...Object.values(g.attributes), g.index]) if (a && a.array && !a.ortak && a.usage === 35044 /* STATIC_DRAW */ && a.array.length > 600 && !a.isInterleavedBufferAttribute) a.onUpload(diziBirak); });
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); O.kayip = true; if (O.tarih) tarihKapat(true); kesifKapat(); if (O.durum === 'uc') { document.body.classList.remove('hrt', 'olc', 'dnm'); duraklat(true); } const b = $('devam'); b.textContent = 'Yeniden aç'; b.onclick = () => yenile(); $('durK').querySelector('h2').textContent = 'Görüntü kesildi'; }); cv.addEventListener('webglcontextrestored', () => { if (O.durum !== 'uc') yenile(); });
  VERI.al = VERI.kule = VERI.orta = null; /* açılmış şehir dosyası kuruldu, belleği geri verilir */ window.__hazir = true;
}
kur().catch(e => { console.error(e); if (document.body.classList.contains('yukle')) yedekAc('Gezi bu kez açılamadı. Sayfayı yenileyip yeniden deneyebilir, bu arada videoları izleyebilirsiniz.'); });

})();