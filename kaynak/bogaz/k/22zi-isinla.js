// ─────────────────────────────────────────────────────────────
//  IŞINLANMA: haritada seçilen yere uçmadan varılır
//  Harita ekranda kalır ve seçilen noktaya usulca yaklaşır; altında kuş, gemi ya da kuş bakışı yerine konur, çevredeki sokaklar ve yapılar bütünüyle kurulur.
//  Sonra harita saydamlaşır ve hazır bekleyen şehir görünür. Yalnızca transform ve opacity oynar: tarayıcı bunları kendi yürütür, şehir kurulurken de takılmaz
//  Hareketi azaltan ayarlarda eski kısa kararma kalır
// ─────────────────────────────────────────────────────────────
const ISN = { faz: 0, e: null, A: [], t: 1, fov: 0, yan: 0, bk: 1, yk: 1, sus: 0, no: 0 }; // faz: 1 seçildi, 2 haritanın altında yer kuruluyor, 3 harita saydamlaşıyor. t: kameranın yerleşmesi (0 kuşun yanında, 1 arkasında)
const ISN_SURE = { on: 90, enAz: 560, enCok: 1700, gec: 1000, kam: 2.8 };
function isinKat() { if (ISN.e) return; const e = ISN.e = document.createElement('div'); e.id = 'isn'; e.hidden = true; e.setAttribute('aria-hidden', 'true'); for (const [q, t] of [['tul', 'i'], ['par', 'i'], ['hal', 'i'], ['ad', 'b']]) { const x = ISN[q] = document.createElement(t); x.className = q; e.append(x); } document.body.append(e); }
const isinOyna = (e, K, o) => { const a = e.animate(K, { fill: 'both', ...o }); ISN.A.push(a); return a; };
function isinSil() {
  ISN.no++; if (ISN.faz === 2) { ANIT.acele = !!ANIT.yur; document.body.classList.remove('vrs'); } ISN.faz = 0; if (ISN.e) { ISN.e.hidden = true; ISN.e.className = ''; } const h = $('hrt'), kal = h.classList.contains('isin'); if (kal) { h.style.transition = 'none'; h.classList.remove('isin'); } for (const a of ISN.A) a.cancel(); ISN.A = []; if (kal) { void h.offsetWidth; h.style.transition = ''; } // harita geri parlamasın
}
function isinVar(m) { if (O.mod === 'gemi' && gemiGitmez(m)) { haritaKapat(); basla('marti', m); } else git(m); }
// Haritadan (ve güzergâh listesinden) seçilen yere gidiş
function isinGit(m) {
  if (ISN.faz === 1 || ISN.faz === 2) return; if (O.durum !== 'uc' || AZ < 1 || SKN.ac || !Element.prototype.animate || !icG(m.x, m.z) && !IL.hazir) return isinVar(m); // hareket istemeyene ve inmemiş bölgeye eski yol
  isinSil(); isinKat(); const no = ISN.no, h = $('hrt'), tam = h.classList.contains('tam'), v = tam && HRT.v, C = $('hrtC').getBoundingClientRect(), px = v ? clamp((m.x - v.x) * v.k / HRT.W, .03, .97) : .5, py = v ? clamp((m.z - v.z) * v.k / HRT.H, .03, .97) : .5, X = C.width ? C.left + px * C.width : innerWidth / 2, Y = C.height ? C.top + py * C.height : innerHeight / 2;
  ISN.faz = 1; ISN.m = m; ISN.tam = tam; ISN.tk = performance.now(); HRT.an = HRT.uz = null; h.classList.add('isin'); ISN.ad.textContent = m.ad; ISN.e.className = !tam || U.uGece.value > .5 ? 'gece' : ''; /* güzergâh listesi koyudur, perde de koyu olur */ ISN.e.hidden = false; for (const q of [ISN.hal, ISN.par]) { q.style.left = X + 'px'; q.style.top = Y + 'px'; }
  if (tam) { for (const i of ['hrtZ', 'hrtA']) { $(i).style.transformOrigin = `${px * 100}% ${py * 100}%`; isinOyna($(i), [{ transform: 'scale(1)' }, { transform: 'scale(1.16)' }], { duration: 1700, easing: 'cubic-bezier(.3,.1,.2,1)' }); } isinOyna($('hrtT'), [{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease-out' }); } else isinOyna(ISN.tul, [{ opacity: 0 }, { opacity: 1 }], { duration: 280, easing: 'ease-in-out' });
  isinOyna(ISN.par, [{ transform: 'scale(.12)', opacity: 0 }, { transform: 'scale(.5)', opacity: .9 }], { duration: 800, easing: 'cubic-bezier(.3,0,.2,1)' }); ISN.hAn = isinOyna(ISN.hal, [{ transform: 'scale(.2)', opacity: 0 }, { opacity: .95, offset: .3 }, { transform: 'scale(1.5)', opacity: 0 }], { duration: 1300, easing: 'ease-out', iterations: Infinity });
  SES?.isin(); setTimeout(() => { if (ISN.no === no) isinKon(m); }, tam ? ISN_SURE.on : 320);
}
// Harita ekranda dururken altında yerine konur. Yakın sokaklar, damlar ve yapılar burada, kareden artan vakitte arka arkaya kurulur ki harita açılınca takılmasın. Uzak ilçede karo inene kadar burada beklenir
function isinKon(m) {
  ISN.faz = 2; ISN.p = null; kartKapat(); bilgiKapat(); SUZ.vardi = 1; try { isinVar(m); } finally { SUZ.vardi = 0; } if (!D.harita && !D.gemi && !O.tarih && !icG(m.x, m.z)) IL.varis ||= { m, d: kiyi(m.x, m.z), y: kiyiYon(m.x, m.z), t: O.t + 5 };
  O.kara = O.perde = 0; O.kesme = true; O.kam.gec = 1; isinKamera(null, 0); document.body.classList.add('vrs'); const no = ISN.no; let t0 = performance.now(), k0 = kare;
  const bak = () => {
    if (ISN.no !== no) return; requestAnimationFrame(bak); AYAR.bek = Math.max(AYAR.bek, 12); AYAR.L = []; if (ISN.faz === 3) return; const t = performance.now(), dur = O.dur || O.durum !== 'uc';
    if (D.harita) { const h = D.h; Object.assign(D.y, { x: h.x, z: h.z, d: Math.min(h.d * 1.5, D.enUzak()), a: h.a - .28, e: Math.min(1.4, h.e + .2) }); D.zy = Math.max(0, yuk(h.x, h.z)); D.yk = 2.6; D.yaz(); }
    if (IL.varis && !dur) { t0 = t; k0 = kare; ISN.p = null; } else if (!D.harita) { ISN.p ? D.p.copy(ISN.p) : ISN.p = D.p.clone(); } /* görünmeden yol almaz */ if (t - ISN.tk > 1100) ISN.e.classList.add('bek');
    const n = kare - k0, yk = !D.harita && YAKIN.seg, aq = ANIT.is?.q, an = aq && Math.min(Math.hypot(aq.cx - D.p.x, aq.cz - D.p.z), Math.hypot(aq.cx - m.x, aq.cz - m.z)) < 260; ANIT.acele = true; if (n > 0 && yk) { for (let i = 0; i < 6 && SERIT.is; i++) seritGuncelle(BAKAN); while (YAKIN.bos < 3 && performance.now() - t < 18) yakinGuncelle(BAKAN); }
    if (dur || t - t0 > ISN_SURE.enCok || n > 4 && t - ISN.tk > ISN_SURE.enAz && !(yk && (YAKIN.bos < 3 || SERIT.is)) && !an) isinAc();
  }; requestAnimationFrame(bak);
}
// Harita saydamlaşır, şehir görünür. İkisi de aynı yöne, içeri doğru süzülür
function isinAc() {
  const no = ISN.no, g = ISN_SURE.gec, e = 'cubic-bezier(.45,.05,.35,1)'; ISN.faz = 3; ANIT.acele = !!ANIT.yur; O.kara = 0; ISN.sus = O.t + 2.1; setTimeout(() => document.body.classList.remove('vrs'), 1900); /* adlar ve bildirimler kuş yerleşince gelir */ ISN.e.classList.add('ac'); ISN.hAn?.cancel();
  if (ISN.tam) for (const i of ['hrtZ', 'hrtA']) isinOyna($(i), [{ transform: getComputedStyle($(i)).transform }, { transform: 'scale(1.42)' }], { duration: g, easing: e });
  isinOyna($('hrt'), [{ opacity: 1 }, { opacity: 0 }], { duration: g, easing: e }); isinOyna(ISN.tul, ISN.tam ? [{ opacity: 0 }, { opacity: .5, offset: .42 }, { opacity: 0 }] : [{ opacity: 1 }, { opacity: 0 }], { duration: g, easing: ISN.tam ? 'ease-in-out' : e });
  isinOyna(ISN.par, [{ transform: 'scale(.5)', opacity: .9 }, { opacity: .8, offset: .35 }, { transform: 'scale(2.4)', opacity: 0 }], { duration: g, easing: 'cubic-bezier(.4,0,.5,1)' }); isinOyna(ISN.hal, [{ transform: 'scale(.3)', opacity: 0 }, { opacity: .8, offset: .25 }, { transform: 'scale(9)', opacity: 0 }], { duration: g * .9, easing: 'cubic-bezier(.3,.2,.5,1)' });
  setTimeout(() => { if (ISN.no === no) isinSil(); }, g + 40);
}
// Varınca kamera kuşun yanında ve yakınındadır, kuş ekranın ortasında, üstünde yumuşak bir ışıkla durur; sonra yumuşakça arkasına geçer. Çevreye bakmaya başlayan ziyaretçiye kamera hemen bırakılır. Her karede kameranın yerinden sonra çağrılır, bir sonraki kareyi ayarlar
function isinKamera(c, dt) {
  const I = ISN, k = O.kam; if (!c) { I.t = D.harita || k.mod === 1 ? 1 : 0; I.fov = 0; VARIS_ISIK.value = D.harita || D.gemi ? 0 : 1; if (I.t) return; const y = D.yaw, h = q => engel(D.p.x + Math.cos(y) * q, D.p.z - Math.sin(y) * q); I.yan = (D.gemi ? .3 : KAM.aspect < 1 ? .46 : .6) * (h(5) > h(-5) ? -1 : 1); }
  VARIS_ISIK.value = Math.max(I.faz === 2 ? VARIS_ISIK.value : VARIS_ISIK.value - dt / 4.5, .45 * sat(U.uGece.value)); /* gece karanlık damların üstünde de seçilsin */ if (I.t >= 1) return; if (D.harita || O.foto || O.dur || k.mod === 1 || I.faz !== 2 && (FARE.sag || DOK.bak || D.gemi && FARE.sol)) { I.t = 1; return; } if (I.faz === 3 || !I.faz) I.t = Math.min(1, I.t + dt / ISN_SURE.kam); const t = I.t, e = 1 - t * t * t * (t * (t * 6 - 15) + 10); k.bx = I.yan * e; k.by = -.09 * e; O.bakT = O.t; I.bk = (1 - e) ** 4; I.yk = lerp(1, KAM.aspect < 1 ? .9 : .68, e); I.fov = 5 * (1 - t) ** 3;
}
// Harita daha ekrandayken basılan tuş haritayı ya da menüyü açıp geçişi yarıda bırakmaz; uzak ilçe uzun sürerse Esc yine çalışır
addEventListener('keydown', e => { if ((ISN.faz === 1 || ISN.faz === 2 && performance.now() - ISN.tk < 3500) && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
