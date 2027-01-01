/* Ziyaret Rehberim · sayfa betiği. kaynak/plan.js, site/simdi.js, site/ara.js, site/duy.js ve site/site.js dosyalarından üretilir. */
const ZR_YER = {"kok":"/","harita":"/harita/","asUcretsiz":true,"ana":"/","olustur":"/rota-olustur/","guz":"/guzergahlar/","ulasim":"/ulasim/","ucret":"/ucretler-ve-saatler/","adab":"/ziyaret-adabi/","hesap":"/hesabim/","rotalarim":"/rotalarim/","gizlilik":"/gizlilik/","erisim":"/erisilebilirlik/","haklar":"/haklarim/","yardim":"/yardim/","iletisim":"/iletisim/","seyir":"/seyr-i-istanbul/","hakkimizda":"/hakkimizda/","ramazan":"/ramazan/","tarihte":"/tarihte-bugun/","bogaz":"/bogaz/","yonetim":"/yonetim/"};
const ZR_KALKAN = {"r6-1":"Yedikule Hisarı","r6-2":"Silivri Kapı","r6-3":"Mevlanakapı","r6-4":"Topkapı ve Panorama 1453","r6-5":"Edirnekapı","r6-7":"Tekfur Sarayı"};
const ZR_IC = {"paylas":"<circle cx=\"6.5\" cy=\"12\" r=\"2.4\"/><circle cx=\"17\" cy=\"6\" r=\"2.4\"/><circle cx=\"17\" cy=\"18\" r=\"2.4\"/><path d=\"M8.6 10.9l6.3-3.7M8.6 13.1l6.3 3.7\"/>","indir":"<path d=\"M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14\"/>","geri2":"<path d=\"M8.5 5.5L4.5 9.5l4 4\"/><path d=\"M4.5 9.5H14a5 5 0 0 1 0 10H9\"/>","fwd":"<path d=\"M9.5 6l6 6-6 6\"/>","down":"<path d=\"M6 9.5l6 6 6-6\"/>","x":"<path d=\"M6.5 6.5l11 11M17.5 6.5l-11 11\"/>","ext":"<path d=\"M14 5h5v5M19 5l-8 8M11 6H6.5A1.5 1.5 0 0 0 5 7.5v10A1.5 1.5 0 0 0 6.5 19h10a1.5 1.5 0 0 0 1.5-1.5V13\"/>","trash":"<path d=\"M5 7h14M10 7V4.5h4V7M7 7l1 12.5h8L17 7\"/>","rota":"<circle cx=\"6\" cy=\"18\" r=\"2.2\"/><circle cx=\"18\" cy=\"5\" r=\"2.2\"/><path d=\"M8.2 18H15a3.25 3.25 0 0 0 0-6.5H9A3.25 3.25 0 0 1 9 5h6.8\"/>","mark":"<path d=\"M7 4.5h10a1 1 0 0 1 1 1V20l-6-4-6 4V5.5a1 1 0 0 1 1-1z\"/>","user":"<circle cx=\"12\" cy=\"8.5\" r=\"3.6\"/><path d=\"M4.8 20c.9-3.6 3.7-5.4 7.2-5.4s6.3 1.8 7.2 5.4\"/>","loc":"<circle cx=\"12\" cy=\"12\" r=\"7\"/><circle cx=\"12\" cy=\"12\" r=\"2.6\"/><path d=\"M12 2v3M12 19v3M2 12h3M19 12h3\"/>","pin":"<path d=\"M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11z\"/><circle cx=\"12\" cy=\"10\" r=\"2.3\"/>","clock":"<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7.5V12l3 2\"/>","walk":"<circle cx=\"13\" cy=\"4.6\" r=\"1.7\"/><path d=\"M10 21l1.8-5.5-2.3-3 1-4.5 3 1 1.8 3 3 1M10.5 8L7.3 9.6 6.5 13M12.3 15.5L15 21\"/>","tram":"<rect x=\"5.5\" y=\"4.5\" width=\"13\" height=\"12.5\" rx=\"2.2\"/><path d=\"M5.5 11h13M9 17l-1.5 3M15 17l1.5 3M9.5 14h.01M14.5 14h.01M10 2.5h4\"/>","bilgi":"<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 11v5M12 7.8v.01\"/>","sag":"<path d=\"M7 20v-8a3 3 0 0 1 3-3h8M14.5 5l4 4-4 4\"/>","sol":"<path d=\"M17 20v-8a3 3 0 0 0-3-3H6M9.5 5l-4 4 4 4\"/>","duz":"<path d=\"M12 20V5M6.5 10.5L12 5l5.5 5.5\"/>","geri":"<path d=\"M8 20V9a4 4 0 0 1 8 0v3M12.5 9.5L16 13l3.5-3.5\"/>","basla":"<circle cx=\"12\" cy=\"12\" r=\"3.2\"/><circle cx=\"12\" cy=\"12\" r=\"8\"/>","buyut":"<path d=\"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5\"/>","kucult":"<path d=\"M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5\"/>","check":"<path d=\"M5 12.5l4.5 4.5L19 7.5\"/>","spark":"<path d=\"M11 3l1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9z\"/><path d=\"M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z\"/>","plus":"<path d=\"M12 5v14M5 12h14\"/>"};
const ZR_DUY = {"sayac":"","form":{"adres":"https://ziyaretrehberim.wordpress.com/iletisim-formu/","gizli":{"contact-form-id":"83","action":"grunion-contact-form","contact-form-hash":"d50ce4ce7f7a2a49b4032d19081dff5d6c6c2211"},"alan":{"konu":"konu","mesaj":"mesaj","yer":"yer","ad":"ad","eposta":"eposta"},"konular":["İstek","Öneri","Şikâyet","Sorun veya hata","Geliştirme fikri"]}};
/* Saat notu ve gün planı: durağın saat notunu ("Pazartesi kapalı · yaz 08:30–20:00, kış 08:30–18:00") çözer, "o gün, o saatte açık mı" sorusunu
   cevaplar; durakta geçen süreyi ve taşıtla geçişi tahmin eder. Harita uygulaması, site betiği (site/simdi.js) ve üretim betiği (site/durak.js) aynı dosyayı kullanır.
   İki ayrı soru vardır: durum() yalnızca notun kesin "kapalı" dediği yerde uyarır; acikMi() yalnızca kesin "açık" dediği yerde true döner. Arada kalan null'dur.
   Süreler tahmindir. Durak başına varsayılan ziyaret süresi, rota sayfalarında yazan toplam süreden çıkarıldı; ziyaretçi her durak için değiştirebilir. */
globalThis.ZR_PLAN = (() => {
  "use strict";
  const ZIYARET = { r1: 8, r2: 8, r3: 12, r4: 22, r5: 35, r7: 20, r8: 20, r9: 45 };
  const TASIT_ESIK = 1500, TASIT_HIZ = 250, TASIT_BEKLE = 10; // metre · dakikada metre (15 km/sa) · durağa yürüme ve bekleme
  const GUN = ["pazar", "pazartesi", "salı", "çarşamba", "perşembe", "cuma", "cumartesi"];
  /* Dinî bayramların ilk ve son günü: o günlerde saatler değişir, hiçbir yer için "açık" denmez. Her yıl Diyanet takviminden eklenir. */
  const BAYRAM = [["2027-03-09", "2027-03-11"], ["2027-05-16", "2027-05-19"]];
  const HARF = "a-zçğıöşüâîû", gunVar = (gun, t) => new RegExp("(^|[^" + HARF + "])" + gun + "(?![" + HARF + "])").test(t);
  const dk = (s) => { const m = /(\d{1,2}):(\d{2})/.exec(s); return m ? +m[1] * 60 + +m[2] : null; };
  const araliklar = (t) => [...t.matchAll(/(\d{1,2}:\d{2})\s*[–-]\s*(\d{1,2}:\d{2})/g)].map((m) => [dk(m[1]), dk(m[2])]);
  const yaz = (m) => { const t = ((Math.round(m) % 1440) + 1440) % 1440; return String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0"); };
  const buyuk = (t) => t.charAt(0).toLocaleUpperCase("tr") + t.slice(1);
  const gunNo = (tarih) => { const [y, a, g] = tarih.split("-").map(Number); return new Date(Date.UTC(y, a - 1, g)).getUTCDay(); };
  /* Resmî listelerin dönemleri: yaz 1 Mayıs–1 Ekim, kış 1 Ekim–1 Nisan. Nisan ikisinde de yoktur; o ay mevsim belirsizdir. */
  const mevsim = (tarih) => { const a = +tarih.slice(5, 7); return a >= 5 && a <= 9 ? "yaz" : a === 4 ? "" : "kis"; };

  /* Notun çözülmüş hâli. kapali: [{ g: gün numarası, t }] · mola: [{ g: günler, b, s }] · acik: [{ mev, hs, b, s, gise }] · gise: [{ mev, s }] */
  const BELLEK = new Map();
  function coz(not) {
    if (BELLEK.has(not)) return BELLEK.get(not);
    const c = { kapali: [], mola: [], acik: [], gise: [], liste: false };
    for (const p of not.toLocaleLowerCase("tr").split(" · ")) {
      if (/ziyarete kapalı görün/.test(p)) { c.liste = true; continue; }
      if (p.includes("kapalı")) {
        const g = GUN.map((x, i) => (gunVar(x, p) ? i : -1)).filter((i) => i >= 0), ar = araliklar(p);
        if (ar.length) for (const [b, s] of ar) c.mola.push({ g, b, s }); else for (const i of g) c.kapali.push({ g: i, t: buyuk(p) });
        continue;
      }
      let mev = "";
      for (const x of p.split(/[,(]/)) {
        if (/ arası/.test(x)) continue; // saate göre değişen ücret, açılış saati değil
        const gise = /gişe/.test(x), m = /(^|\s)yaz(ın)?\s/.test(x) ? "yaz" : /(^|\s)kış(ın)?\s/.test(x) ? "kis" : gise ? mev : "", hs = /hafta içi/.test(x) ? 1 : /hafta sonu/.test(x) ? 2 : 0, ar = araliklar(x);
        for (const [b, s] of ar) c.acik.push({ mev: m, hs, b, s, gise });
        if (!ar.length && dk(x) != null) { if (gise) c.gise.push({ mev: m, s: dk(x) }); else if (m === "yaz") c.acik.push({ mev: m, hs, b: null, s: dk(x), gise: false }); }
        mev = m;
      }
    }
    for (const a of c.acik) if (a.b == null) a.b = Math.min(...c.acik.map((x) => (x.b == null ? 1440 : x.b)));
    BELLEK.set(not, c); return c;
  }
  // O gün geçerli olabilecek açılış aralıkları: Nisan'da yaz da kış da listededir.
  function gecerli(c, tarih) {
    const m = mevsim(tarih), g = gunNo(tarih), hs = g === 0 || g === 6 ? 2 : 1, u = (x) => !x.mev || !m || x.mev === m;
    return { acik: c.acik.filter((x) => u(x) && (!x.hs || x.hs === hs)), gise: c.gise.filter(u) };
  }

  /* not: durağın saat notu · tarih: "2026-12-21" · m: varış (gece yarısından dakika) · sure: kalınacak süre.
     Sonuç: null (uyarı yok) ya da { tur: "gun" | "saat", t: kısa uyarı }. */
  function durum(not, tarih, m, sure = 0) {
    if (!not || !tarih) return null;
    const c = coz(not), g = gunNo(tarih), k = c.kapali.find((x) => x.g === g);
    if (c.liste) return { tur: "gun", t: "Listede ziyarete kapalı görünüyor" };
    if (k) return { tur: "gun", t: k.t };
    const o = c.mola.find((x) => (!x.g.length || x.g.includes(g)) && m < x.s && m + sure > x.b);
    if (o) return { tur: "saat", t: `${yaz(o.b)}–${yaz(o.s)} arası kapalı` };
    const L = gecerli(c, tarih).acik; if (!L.length) return null;
    const ilk = Math.min(...L.map((x) => x.b)), son = Math.max(...L.map((x) => x.s));
    if (m < ilk) return { tur: "saat", t: `Açılış ${yaz(ilk)}` };
    if (m >= son) return { tur: "saat", t: `Kapanış ${yaz(son)}` };
    return null;
  }

  /* Gün doğumu, gün batımı ve öğle: güneşin o günkü yerinden, İstanbul için (dakika olarak; NOAA hesabıyla farkı yarım dakikayı geçmez).
     "isik": güneşin 6 dereceye indiği an, akşamın yumuşak ışığı başlar. Yatsı kabacadır ve yalnızca "camiler öğleden bir saat önce açılır, yatsıdan sonra kapanır" kuralını işletir; öğle ve yatsı namaz vakti olarak hiçbir yerde yazılmaz. */
  function gunes(tarih) {
    const [y, a, g] = tarih.split("-").map(Number), n = Date.UTC(y, a - 1, g, 9) / 864e5 - 10957.5, R = Math.PI / 180, fi = 41.02 * R; // n: 1 Ocak 2000 öğlesinden bu yana gün
    const M = (357.529 + 0.98560028 * n) * R, q = 280.459 + 0.98564736 * n, L = (q + 1.915 * Math.sin(M) + 0.02 * Math.sin(2 * M)) * R, e = (23.439 - 0.00000036 * n) * R;
    const dekl = Math.asin(Math.sin(e) * Math.sin(L)), sag = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)) / R, fark = ((q - sag) % 360 + 540) % 360 - 180, ogle = 900 - 4 * 28.97 - 4 * fark;
    const yay = (h) => (Math.acos((Math.sin(h * R) - Math.sin(fi) * Math.sin(dekl)) / (Math.cos(fi) * Math.cos(dekl))) / R) * 4;
    return { ogle, dogus: ogle - yay(-0.83), isik: ogle + yay(6), batis: ogle + yay(-0.83), yatsi: ogle + yay(-17) };
  }
  /* Çizimlerin ışığı: verilen gün ve dakikada "sabah" | "gunduz" | "aksam" | "gece". Sabah gün doğmadan 35 dakika önce başlar, akşam gün battıktan 35 dakika sonra biter.
     "yuk": güneşin gökteki yeri; ufukta 0, doğumdan iki buçuk saat sonra (ve batımdan iki buçuk saat öncesine kadar) 1, ufkun altında eksi. */
  function isik(tarih, m) {
    const g = gunes(tarih), yuk = Math.max(-0.2, Math.min(1, Math.min(m - g.dogus, g.batis - m) / 150));
    return { ad: m < g.dogus - 35 || m > g.batis + 35 ? "gece" : m < g.dogus + 100 ? "sabah" : m < g.batis - 75 ? "gunduz" : "aksam", yuk };
  }
  /* Ayın o andaki evresi: 0 yeni ay, 90 ilk dördün, 180 dolunay, 270 son dördün (derece; ay ile güneş arasındaki açı) */
  function ay(tarih, m = 1260) {
    const [y, a, g] = tarih.split("-").map(Number), n = Date.UTC(y, a - 1, g, 0, m - 180) / 864e5 - 10957.5, R = Math.PI / 180, D = 297.85 + 12.19074912 * n, M = 357.529 + 0.98560028 * n, A = 134.963 + 13.06499295 * n, S = (x) => Math.sin(x * R);
    return (((D + 6.289 * S(A) - 2.1 * S(M) + 1.274 * S(2 * D - A) + 0.658 * S(2 * D)) % 360) + 360) % 360;
  }
  /* Saatlerin değiştiği günler: "bayram", "yilbasi" ya da "". 1 Ocak'ta Milli Saraylar'ın bazı yerleri kapalıdır, müzelerin saati de ayrıca duyurulur; hangisinin açık olduğu notlardan bilinemez. */
  const ozelGun = (tarih) => (BAYRAM.some(([a, b]) => tarih >= a && tarih <= b) ? "bayram" : tarih.endsWith("-01-01") ? "yilbasi" : "");

  /* d: { saat, kural }. Kesin açıksa true, kesin kapalıysa false, bilinmiyorsa null.
     kural: "cami" (genel kural) · "acik" (açık alan) · "dis" (dışarıdan görülür) · "avlu" ya da boş (bilgi yok). */
  function acikMi(d, tarih, m, sure = 0) {
    if (d.saat) {
      if (durum(d.saat, tarih, m, sure)) return false;
      const { acik: L, gise } = gecerli(coz(d.saat), tarih);
      if (L.length) {
        if (ozelGun(tarih)) return null;
        // Birden çok aralık yazıyorsa (Nisan'da yaz ve kış) hepsine uymalıdır; gişe saati varsa varış ondan önce olmalıdır.
        return L.every((x) => m >= x.b && (x.gise ? m + Math.min(sure, 30) <= x.s : m + sure <= x.s)) && gise.every((x) => m <= x.s) ? true : null;
      }
    }
    if (d.kural === "acik") return m >= 420 && m + sure <= 1320 ? true : null;
    const v = gunes(tarih);
    if (d.kural === "dis") return m >= v.dogus && m + sure <= v.batis ? true : null;
    if (d.kural === "cami") return gunNo(tarih) === 5 && m < 870 && m + sure > 720 ? null : m >= v.ogle - 60 && m + sure <= v.yatsi ? true : null;
    return null;
  }
  /* Durak sayfasındaki "şu an" satırı: { tur: "acik" | "kapali", t } ya da söylenecek kesin bir şey yoksa null. */
  function simdi(d, tarih, m) {
    if (!d.saat || ozelGun(tarih)) return null;
    const u = durum(d.saat, tarih, m), c = coz(d.saat), { acik: L, gise } = gecerli(c, tarih);
    if (u && u.tur === "gun") return { tur: "kapali", t: "Bugün kapalı" };
    if (!L.length) return null;
    if (u) return { tur: "kapali", t: u.t.startsWith("Kapanış") ? "Bugün kapandı" : "Şu an kapalı · " + u.t.charAt(0).toLocaleLowerCase("tr") + u.t.slice(1) };
    if (!L.every((x) => m >= x.b && m < x.s)) return null;
    const son = Math.min(...L.map((x) => x.s)), g = gise.length ? Math.min(...gise.map((x) => x.s)) : null;
    if (g != null && m > g) return { tur: "kapali", t: `Gişe kapandı · ${yaz(g)}` };
    return { tur: "acik", t: L.some((x) => x.gise) ? `Şu an açık · gişe ${yaz(son)} saatine kadar` : `Şu an açık · kapanış ${yaz(son)}` + (g != null ? `, gişe ${yaz(g)}` : "") };
  }
  const tasitMi = (kusUcusu, a, b) => kusUcusu > TASIT_ESIK && !(a === "r6" && b === "r6");
  const tasitDk = (m) => TASIT_BEKLE + Math.max(1, Math.round(m / TASIT_HIZ));
  return { ZIYARET, GUN, durum, acikMi, simdi, coz, gunes, isik, ay, mevsim, gunNo, ozelGun, tasitMi, tasitDk, saat: yaz, dk };
})();

/* "Kaç saatin var?" (Güzergâhlar): verilen sürede, o saatte açık olduğu bilinen duraklardan kısa rotalar önerir.
   Hesap tamamen tarayıcıda yapılır; veri a/simdi.json. Öneri, hazır bir rotanın sırasını bozmadan art arda gelen açık duraklarından oluşur.
   Saati bilinmeyen durak önerilmez (ZR_PLAN.acikMi yalnızca kesin açıkken true döner). Süreler tahmindir. */
globalThis.ZR_SIMDI = (() => {
  "use strict";
  const P = globalThis.ZR_PLAN, RAD = Math.PI / 180, SOKAK = 1.3, EN_COK = 7;
  const olc = (a, b) => { const x = (b[1] - a[1]) * RAD * Math.cos(((a[0] + b[0]) / 2) * RAD), y = (b[0] - a[0]) * RAD; return Math.hypot(x, y) * 6371000; };

  function hazirla(v) {
    const R = v.r.map((r) => ({ id: r[0], ad: r[1], yol: r[2], d: [] }));
    for (const x of v.d) R[x[0]].d.push({ k: x[1], ad: x[2], s: x[3], p: [x[4], x[5]], saat: x[6], kural: x[7], sure: x[8] || P.ZIYARET[R[x[0]].id] || 15 });
    return R;
  }

  // Rotanın i. durağından başlayıp süre dolana kadar açık durakları sırayla toplar.
  function kur(r, i, o) {
    const L = r.d, bitis = o.dk + o.saat * 60, sec = []; let t = o.dk, yuru = 0, yolda = 0, tasit = 0;
    for (let j = i; j < L.length && sec.length < EN_COK; j++) {
      const d = L[j], once = sec.length ? sec[sec.length - 1].d : null; let yol = 0, m = 0, arac = false;
      if (once) { const k = olc(once.p, d.p); arac = P.tasitMi(k, r.id, r.id); m = k * SOKAK; yol = arac ? P.tasitDk(m) : m < 20 ? 0 : Math.max(1, Math.round(m / 75)); }
      if (o.az && (arac || m > 450 || yuru + m > 300 + 220 * o.saat)) break;
      if (t + yol + d.sure > bitis) { if (d.sure > 40 && once) continue; break; }
      if (P.acikMi(d, o.gun, t + yol, d.sure) !== true) { if (!once) return null; continue; }
      sec.push({ d, varis: t + yol, m: arac ? 0 : m, arac }); t += yol + d.sure; yolda += yol; if (arac) tasit++; else yuru += m;
    }
    if (sec.length < (o.saat > 1 ? 3 : 2)) return null;
    const sure = t - o.dk, uzak = o.ben ? olc(o.ben, sec[0].d.p) * SOKAK : 0;
    return { r, sec, sure, bitis: t, yuru, tasit, uzak, skor: Math.min(1, sure / (o.saat * 60)) - 0.55 * (yolda / sure) - 0.14 * tasit + 0.03 * sec.length - Math.min(1.2, uzak / 5000) };
  }

  /* o: { saat, gun: "2026-12-28", dk, az, ben: [enlem, boylam] | null } → puan sırasıyla öneriler. Önce her rotanın en iyisi, sonra ondan farklı ikincisi. */
  function oner(R, o) {
    const ilk = [], iki = [];
    for (const r of R) {
      const a = r.d.map((_, i) => kur(r, i, o)).filter(Boolean).sort((x, y) => y.skor - x.skor); if (!a.length) continue;
      ilk.push(a[0]); const var_ = new Set(a[0].sec.map((x) => x.d.k)), b = a.find((x) => x.sec.filter((y) => var_.has(y.d.k)).length <= 1); if (b) iki.push(b);
    }
    const s = (x, y) => y.skor - x.skor;
    return [...ilk.sort(s), ...iki.sort(s)];
  }
  return { hazirla, oner };
})();

/* Arama motoru: hem sitenin arama penceresi (site.js) hem haritadaki durak araması (kaynak/app.js) kullanır. Tamamen tarayıcıda çalışır.
   Her sözcük için sırayla denenir: yazıldığı gibi, eş anlamlısı (wc → tuvalet), ek atılmış hâli (türbelerde → türbe), yazım düzeltmesi (sultn → sultan).
   Kayıt: { ad, bil, ek, metin } ; ad başlık, bil halkın bildiği öteki ad ("Eyüp Sultan Türbesi"), ek yer ve tür gibi kısa bilgi, metin sayfanın yazısıdır. Sonuç kaydın kendisidir. */
const ZR_ARA = (() => {
  // Türkçe harfler ve şapkalar eşit sayılır: "eyup" yazan "Eyüp"ü, "ebu" yazan "Ebû"yu bulur.
  const katla = (t) => String(t || "").toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i").replace(/[’'`.,·:;()“”"!?/–-]/g, " ").replace(/\s+/g, " ").trim();
  const BOS = new Set("ve ile bir bu su o da de mi mu ne surer nerede neresi nasil hangi icin var yok en cok ya veya olan gibi acaba bana ben sen istiyorum ariyorum bul goster".split(" "));
  // Türkçe ekler (katlanmış hâlde), uzundan kısaya. Kökte en az dört harf kalırsa atılır.
  const EK = "lerinde larinda lerinden larindan lerine larina lerin larin leri lari lerde larda lerden lardan lere lara ler lar sinda sinde inda inde unda nda nde dan den tan ten da de ta te nin nun in un yi yu ya ye si su i u a e".split(" ");
  const kokler = (w) => EK.filter((e) => w.endsWith(e) && w.length - e.length >= 4).map((e) => w.slice(0, -e.length));
  const hak = (w) => (w.length < 4 ? 0 : w.length < 7 ? 1 : 2);
  // İki sözcük arasındaki hata sayısı: harf değişmesi, eksiği, fazlası ya da yer değiştirmesi. Sınır aşılırsa 9 döner.
  function uzaklik(a, b, sinir) {
    if (Math.abs(a.length - b.length) > sinir) return 9;
    let e2 = null, e1 = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const s = [i]; let en = i;
      for (let j = 1; j <= b.length; j++) {
        let v = Math.min(e1[j] + 1, s[j - 1] + 1, e1[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, e2[j - 2] + 1);
        s.push(v); if (v < en) en = v;
      }
      if (en > sinir) return 9;
      e2 = e1; e1 = s;
    }
    return e1[b.length] <= sinir ? e1[b.length] : 9;
  }
  /* kayitlar: aranacak liste, es: eş anlamlı öbekleri ([["tuvalet", "wc"], …]). Dönen ara(q):
     { soz: aranan sözcükler, tam: bütün sözcüklere uyanlar, yakin: hiçbiri tam uymadıysa en çok sözcüğe uyanlar, duzeltme: [[yazılan, aranan], …] } */
  function kur(kayitlar, es = []) {
    const L = kayitlar.map((o) => ({ o, a: ` ${katla(o.ad)}${o.bil ? " " + katla(o.bil) : ""} `, n: [o.ad, o.bil].filter(Boolean).map(katla), e: ` ${katla(o.ek)} `, m: ` ${katla(o.metin)} ` }));
    const tamSoz = (w) => (w.length < 4 ? w + " " : w); // kısa eş anlamlı yalnızca tek başına sözcükse sayılır ("wc", "WCAG" içinde aranmaz)
    const ES = es.map((g) => g.map(katla)), sozluk = new Map();
    for (const x of L) for (const [alan, p] of [[x.a, 3], [x.e, 2], [x.m, 1]]) for (const w of alan.split(" ")) if (w.length > 3 && (sozluk.get(w) || 0) < p) sozluk.set(w, p);
    const varMi = (w) => L.some((x) => x.a.includes(w) || x.e.includes(w) || x.m.includes(w));
    const basi = (w) => L.some((x) => x.a.includes(" " + w) || x.e.includes(" " + w) || x.m.includes(" " + w));
    function duzelt(w) {
      const h = hak(w); let en = h + 1, l = [];
      if (!h) return [];
      for (const [t, p] of sozluk) {
        // Yarım yazılmış sözcük de düzeltilir: "suleymn" yazan "süleymaniye"yi bulur.
        const d = Math.min(uzaklik(w, t, h), t.length > w.length ? Math.min(uzaklik(w, t.slice(0, w.length), h), uzaklik(w, t.slice(0, w.length + 1), h)) : 9);
        if (d > h || (t[0] !== w[0] && (d > 1 || (w.length < 6 && (t.slice(1) === w.slice(1) || t === w.slice(1)))))) continue; // kısa sözcükte yalnız ilk harfi farklı olan başka bir sözcüktür (telli, belli, elli)
        if (d < en) { en = d; l = []; }
        if (d === en) l.push([t, p]);
      }
      return l.sort((x, y) => y[1] - x[1] || Math.abs(x[0].length - w.length) - Math.abs(y[0].length - w.length)).slice(0, 5).map((x) => x[0]);
    }
    const bellek = new Map();
    // Bir sözcüğün aranacak biçimleri: [[biçim, ceza], …]
    function bicimler(w, duzeltme) {
      let v = bellek.get(w);
      if (!v) {
        const obek = ES.filter((g) => g.some((x) => x === w || kokler(w).includes(x))), l = [[obek.length ? tamSoz(w) : w, 0]];
        for (const g of obek) for (const x of g) if (x !== w) l.push([tamSoz(x), 2]);
        if (!l.some(([x]) => varMi(x))) for (const k of kokler(w)) if (basi(k)) { l.push([k, 3]); break; }
        let d = null;
        if (!l.some(([x]) => varMi(x))) { const y = duzelt(w); if (y.length) { d = [w, y[0]]; for (const x of y) l.push([x, 6]); } }
        bellek.set(w, (v = { l, d }));
      }
      if (v.d && duzeltme) duzeltme.push(v.d);
      return v.l;
    }
    function puan(x, bic) {
      let en = 0;
      for (const [w, ceza] of bic) {
        const p = x.a.startsWith(" " + w) ? 30 : x.a.includes(" " + w) ? 20 : x.a.includes(w) ? 12 : x.e.includes(" " + w) ? 9 : x.e.includes(w) ? 6 : x.m.includes(" " + w) ? 4 : w.length > 3 && x.m.includes(w) ? 2 : 0;
        if (p) en = Math.max(en, Math.max(1, p - ceza));
      }
      return en;
    }
    return (q) => {
      // Yazılan söz bütün hâlde bir adın kendisiyse o kayıt en önde, adın başıysa ("eyüp sultan" → "Eyüp Sultan Camii") hemen ardında gelir.
      const s = katla(q), butun = (x) => Math.max(0, ...x.n.map((n) => (n === s ? 60 : n.startsWith(s + " ") ? 30 : s.includes(" ") && ` ${n} `.includes(` ${s} `) ? 15 : 0)));
      const hep = s.split(" ").filter(Boolean), soz = hep.some((w) => !BOS.has(w)) ? hep.filter((w) => !BOS.has(w)) : hep, duzeltme = [];
      if (!soz.length) return { soz, tam: [], yakin: [], duzeltme };
      const bic = soz.map((w) => bicimler(w, duzeltme)), tam = [], yakin = [];
      for (const x of L) {
        const p = bic.map((b) => puan(x, b)), n = p.filter(Boolean).length; if (!n) continue;
        const t = p.reduce((a, b) => a + b, 0) + (x.o.onde || 0) + butun(x);
        if (n === soz.length) tam.push([t, x.o]); else if (p.some((v, i) => v >= 9 && soz[i].length > 2)) yakin.push([n * 100 + t, x.o]);
      }
      const sirala = (l) => l.sort((a, b) => b[0] - a[0] || a[1].ad.localeCompare(b[1].ad, "tr")).map((y) => y[1]);
      return { soz, bic: bic.map((b) => b.map((y) => y[0])), tam: sirala(tam), yakin: tam.length ? [] : sirala(yakin), duzeltme };
    };
  }
  // Metinden, aranan sözcüğün geçtiği kısa parça: [[yazı, işaretli mi], …]; sözcük yoksa null.
  function parca(metin, bic, en = 16) {
    const l = String(metin || "").split(/\s+/), hepsi = bic.flat(), uy = (t) => { const k = ` ${katla(t)} `; return hepsi.some((w) => k.includes(" " + (w.endsWith(" ") ? w : w.split(" ")[0]))); };
    const i = l.findIndex(uy); if (i < 0) return null;
    const a = Math.max(0, i - 5), b = Math.min(l.length, a + en);
    return [...(a ? [["… ", false]] : []), ...l.slice(a, b).map((t) => [t + " ", uy(t)]), ...(b < l.length ? [["…", false]] : [])];
  }
  return { katla, kur, parca, uzaklik };
})();
if (typeof module !== "undefined" && module.exports) module.exports = ZR_ARA;

/* Ziyaretçiyi duymak: adsız sayaç ve sayfadan ayrılmadan giden kısa yanıt. Site (site.js) ve harita uygulaması (kaynak/app.js) birlikte kullanır.
   ZR_DUY ayarlarını derleme yazar: sayac (site/sayac-ayar.json) ve form (site/icerik.js, iletisim). */

/* Sayaç: ayar boşken hiçbir istek çıkmaz. Açıkken yalnızca üç şey sayılır: açılan sayfa, sonuç çıkmayan arama ve bitirilen rota (yanıtıyla).
   Çerez, kimlik, konum, gelinen site, ekran boyu gönderilmez; "ns" sayaca ziyaretçileri birbirine bağlamamasını söyler.
   Tarayıcısı izlenmek istemediğini bildiren ya da Haklarım sayfasından kapatan ziyaretçi sayılmaz. */
const ZR_SAY = (() => {
  const KOD = /^[a-z0-9-]{2,60}$/.test(ZR_DUY.sayac || "") ? ZR_DUY.sayac : "", ANAHTAR = "zr.sayac";
  const kapatti = () => { try { return localStorage.getItem(ANAHTAR) === "0"; } catch (e) { return false; } };
  const acik = () => !!KOD && /(^|\.)ziyaretrehberim\.com$/.test(location.hostname) && !navigator.globalPrivacyControl && navigator.doNotTrack !== "1" && !kapatti();
  function yolla(p, olay) {
    if (!acik()) return false;
    const q = new URLSearchParams({ p: String(p).slice(0, 120), ns: "true", rnd: Math.random().toString(36).slice(2, 8) }); if (olay) q.set("e", "true");
    try { fetch(`https://${KOD}.goatcounter.com/count?${q}`, { mode: "no-cors", credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", keepalive: true }).catch(() => {}); } catch (e) {}
    return true;
  }
  const sayildi = new Set();
  return {
    kod: KOD, acik, kapatti,
    ayarla: (say) => { try { if (say) localStorage.removeItem(ANAHTAR); else localStorage.setItem(ANAHTAR, "0"); return true; } catch (e) { return false; } },
    sayfa: () => yolla(location.pathname),
    // Aynı olay bir sayfada bir kez sayılır.
    olay: (ad) => (sayildi.has(ad) ? false : (sayildi.add(ad), yolla(ad, true))),
    // Sonuç çıkmayan arama: yalnızca harflerden oluşan, en çok 40 harflik sözcükler; ötekiler sözcüğü yazılmadan sayılır.
    bosArama(q) { const t = String(q).trim().toLocaleLowerCase("tr").replace(/\s+/g, " "); return this.olay("arama-bos/" + (/^[\p{L}’' ]{2,40}$/u.test(t) ? t : "diger")); },
  };
})();

/* Kısa yanıt: iletişim formunun gittiği yere (WordPress) görünmez çerçeveyle gider. WordPress'in cevabı başka adresten geldiği için okunamaz;
   kayıt kabul edilirse çerçeve /iletisim/alindi/ sayfasına yönlenir ve o sayfa haber verir. Haber gelmeden "alındı" denmez. */
const ZR_FORM = (() => {
  const F = ZR_DUY.form;
  function gonder({ konu, mesaj, yer = "" }, bekle = 15000) {
    return new Promise((res) => {
      const c = document.createElement("iframe"), f = document.createElement("form");
      c.name = "zr-yanit"; c.hidden = true; c.title = "Yanıt gönderimi"; f.method = "post"; f.action = F.adres; f.acceptCharset = "utf-8"; f.target = c.name; f.hidden = true;
      for (const [k, v] of Object.entries({ ...F.gizli, [F.alan.konu]: konu, [F.alan.mesaj]: mesaj, [F.alan.yer]: yer })) { const i = document.createElement("input"); i.type = "hidden"; i.name = k; i.value = v; f.append(i); }
      const bitir = (ok) => { clearTimeout(t); removeEventListener("message", dinle); c.remove(); f.remove(); res(ok); };
      const dinle = (e) => { if (e.origin === location.origin && e.data === "zr-iletisim-alindi" && e.source === c.contentWindow) bitir(true); };
      const t = setTimeout(() => bitir(false), bekle);
      addEventListener("message", dinle); document.body.append(c, f); f.submit();
    });
  }
  return { gonder };
})();

/* Sayfa davranışları: üst şerit, telefon menüsü, giriş animasyonları, rota haritası ve sokak tarifi,
   konuma göre ulaşım önerisi, hesap ve kayıtlı rotalar. ZR_YER ve ZR_IC değerlerini site/build.js bu dosyanın başına ekler. */
(() => {
  "use strict";
  window.ZR_HAZIR = 1;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ic = (n) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ZR_IC[n] || ""}</svg>`;
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const sayfa = document.body.dataset.sayfa, HESAP = globalThis.ZR_HESAP, YOL = globalThis.ZR_YOL;
  const genis = matchMedia("(min-width: 900px)"), dokunmatik = matchMedia("(pointer: coarse)").matches;
  const veri = (() => { try { return JSON.parse($("#veri").textContent); } catch (e) { return null; } })();
  const RAD = Math.PI / 180, olc = (a, b) => { const x = (b[1] - a[1]) * RAD * Math.cos(((a[0] + b[0]) / 2) * RAD), y = (b[0] - a[0]) * RAD; return Math.hypot(x, y) * 6371000; };
  const fmtD = (m) => (m < 995 ? Math.max(10, Math.round(m / 10) * 10) + " m" : (m / 1000).toFixed(1).replace(".", ",") + " km");
  const dkYuru = (m) => Math.max(1, Math.round(m / 75)); // dakikada 75 m: sitedeki sürelerle aynı ölçü
  // İstanbul'da şu an: { gun: "2026-12-27", dk: gece yarısından dakika }. Ziyaretçi başka ülkede olsa da saatler İstanbul'a göredir.
  const istanbul = (t = new Date()) => { const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(t).map((x) => [x.type, x.value])); return { gun: `${p.year}-${p.month}-${p.day}`, dk: +p.hour * 60 + +p.minute }; };
  const fmtDk = (t) => (t < 60 ? t + " dk" : Math.floor(t / 60) + " sa" + (t % 60 ? " " + (t % 60) + " dk" : ""));

  /* ——— Bildirim ——— */
  const bil = $(".bildirim"); let bilT;
  // geriAl verilirse bildirimde "Geri al" düğmesi çıkar ve bildirim daha uzun kalır.
  const bildir = (m, geriAl) => {
    bil.textContent = m; bil.classList.toggle("eylem", !!geriAl); bil.classList.add("gor"); clearTimeout(bilT);
    const kapat = () => bil.classList.remove("gor", "eylem");
    if (geriAl) { const b = document.createElement("button"); b.type = "button"; b.textContent = "Geri al"; b.addEventListener("click", () => { clearTimeout(bilT); kapat(); geriAl(); }, { once: true }); bil.append(b); }
    bilT = setTimeout(() => { kapat(); if (bil.lastElementChild) bil.lastElementChild.remove(); }, geriAl ? 7000 : 3400);
  };
  // Geri alınamayan işler için onay penceresi. Esc ve "Vazgeç" hayır demektir.
  const onayla = (bas, yazi, evet) => new Promise((coz) => {
    if (typeof HTMLDialogElement !== "function") return coz(confirm(bas));
    const d = document.createElement("dialog"); d.className = "onay"; d.setAttribute("aria-labelledby", "onay-b");
    d.innerHTML = `<h2 id="onay-b">${esc(bas)}</h2><p>${esc(yazi)}</p><div class="dugmeler"><button class="btn" type="button" value="" autofocus>Vazgeç</button><button class="btn tehlike dolu" type="button" value="1">${esc(evet)}</button></div>`;
    d.addEventListener("click", (e) => { if (e.target === d) d.close(); const b = e.target.closest("button"); if (b) d.close(b.value); });
    d.addEventListener("close", () => { d.remove(); coz(d.returnValue === "1"); });
    document.body.append(d); d.showModal();
  });

  /* ——— Ana sayfa: kayan kapak ———
     Kaydırma tarayıcının kendisinindir (scroll-snap); betik sekmeleri ve 8 saniyede bir geçişi ekler. Saat, seçili sekmenin üstündeki çizgidir:
     çizgi dolunca sıradaki duyuru gelir. Ziyaretçi kapağa dokununca, kaydırınca ya da bir alana girince otomatik geçiş tamamen durur;
     hareketi azaltan cihazda hiç başlamaz. */
  const kser = $("#kapak-ser");
  if (kser) {
    const ray = $(".kapak-ray", kser), sek = $(".kapak-sek", kser), slayt = [...ray.children], nk = $$("[data-kapak]", kser), dur = $(".kapak-dur", kser);
    const az = matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.hareket === "az";
    // İlk slaytın fotoğrafları: slayt açıkken ve otomatik geçiş çalışırken 6 saniyede bir değişir. İkinci ve üçüncü fotoğraf sayfa yüklendikten sonra iner.
    const fg = $(".foto-gor", kser), fr = $$("img", fg), fb = $$("button", fg); const yavas = navigator.connection || {}, az3 = yavas.saveData || /2g|3g/.test(yavas.effectiveType || ""); let fi = 0, fs = 0;
    const foto = (i) => { i %= fr.length; if (!fr[i].src || !fr[i].complete) return; fi = i; fr.forEach((x, k) => { x.classList.toggle("on", k === i); if (k !== i) x.setAttribute("aria-hidden", "true"); else x.removeAttribute("aria-hidden"); }); fb.forEach((b, k) => { if (k === i) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); }); };
    const fotoSaat = () => { clearInterval(fs); if (calis && slayt[su]?.classList.contains("kapak-foto") && !az3) fs = setInterval(() => { if (gorunur && !document.hidden && !ustunde) foto(fi + 1); }, 6000); };
    const fotoIn = () => fr.forEach((x) => { if (x.dataset.src) { x.srcset = x.dataset.srcset; x.src = x.dataset.src; x.removeAttribute("data-src"); } });
    fb.forEach((b, i) => b.addEventListener("click", () => { fotoIn(); if (fr[i].complete) foto(i); else fr[i].addEventListener("load", () => foto(i), { once: true }); }));
    $(".foto-bol", fg).hidden = false; foto(0); if (!az3) { if (document.readyState === "complete") fotoIn(); else addEventListener("load", fotoIn, { once: true }); }
    let su = -1, saat = null, calis = false, ustunde = false, gorunur = true, bekle = 0;
    const git = (i) => ray.scrollTo({ left: ((i + slayt.length) % slayt.length) * ray.clientWidth, behavior: az ? "auto" : "smooth" });
    const beklet = () => { if (saat) { if (ustunde || !gorunur || document.hidden) saat.pause(); else if (saat.playState === "paused") saat.play(); } };
    // data-tur: slayt kaç geçiş boyunca yerinde kalır (tanıtım videoları sırayla görünsün diye)
    const kur = () => { if (saat) saat.cancel(); saat = null; if (!calis) return; saat = $("i", nk[su]).animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], 8000 * (+slayt[su].dataset.tur || 1)); saat.onfinish = () => git(su + 1); beklet(); };
    const yaz = () => {
      bekle = 0; const y = Math.min(slayt.length - 1, Math.max(0, Math.round(ray.scrollLeft / (ray.clientWidth || 1)))); if (y === su) return; su = y;
      slayt.forEach((x, i) => { x.inert = i !== su; x.classList.toggle("acik", i === su); });
      nk.forEach((b, i) => (i === su ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current")));
      sek.scrollTo({ left: nk[su].offsetLeft - (sek.clientWidth - nk[su].offsetWidth) / 2, behavior: az ? "auto" : "smooth" }); kur(); fotoSaat();
    };
    // Düğme yerinde kalır, yalnızca simgesi değişir: gizlenseydi basılan düğme parmağın altından kayardı.
    const calistir = (c) => { calis = c; dur.classList.toggle("durdu", !c); dur.setAttribute("aria-label", c ? "Otomatik geçişi durdur" : "Otomatik geçişi başlat"); kur(); fotoSaat(); };
    const durdur = () => { if (calis) calistir(false); };
    ray.addEventListener("scroll", () => { if (!bekle) bekle = requestAnimationFrame(yaz); }, { passive: true });
    kser.addEventListener("click", (e) => { const b = e.target.closest("[data-kapak],[data-kapak-git]"); if (b) { durdur(); git(b.dataset.kapak ? +b.dataset.kapak : su + +b.dataset.kapakGit); } });
    addEventListener("resize", () => ray.scrollTo({ left: su * ray.clientWidth, behavior: "instant" }));
    yaz();
    if (!az) {
      kser.classList.add("hareketli"); dur.hidden = false; dur.addEventListener("click", () => calistir(!calis));
      for (const o of ["pointerdown", "wheel"]) for (const k of [ray, sek]) k.addEventListener(o, durdur, { passive: true });
      kser.addEventListener("focusin", (e) => { if (e.target !== dur) durdur(); });
      kser.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { ustunde = true; beklet(); } }); kser.addEventListener("pointerleave", () => { ustunde = false; beklet(); });
      document.addEventListener("visibilitychange", beklet);
      if (window.IntersectionObserver) new IntersectionObserver((l) => { gorunur = l[l.length - 1].isIntersecting; beklet(); }, { threshold: .5 }).observe(kser);
      calistir(true);
    }
  }

  /* ——— Martı: "Ziyaret Rehberim" yazısından kalkar, menünün üstünden süzülür, "Seyr-i İstanbul"un üstünden geçerken yazı hafifçe esner,
     sayfanın sağ ucuna kadar uçup gözden kaybolur; ardından iki küçük martı gelir. Hiçbir yere konmaz. Baştan başlar.
     Telefonda aynısı açılan menüde oynar. Hareketi azaltan cihazda martı yoktur. ——— */
  const MARTI = (() => {
    const g = (sinif, ic_) => `<svg class="${sinif}" viewBox="0 0 40 32">${ic_}</svg>`, C = 'stroke="#23406E" stroke-width="1" stroke-linejoin="round"';
    const govde = `<path d="M3 21C8 20 9 15.5 17 13.8C22 12.8 26 14 28 12.4C30 10.6 33.6 10.8 34.8 13.4C35.4 17.4 30 22.6 20 22.8C13 23 8 21.6 3 21Z" fill="#fff" ${C}/><path d="M34.6 12.9L39 15L34.7 15.7Z" fill="#F29A2E"/><circle cx="32.2" cy="13.4" r="1" fill="#14284A"/>`;
    const kanat = (r) => `<path d="M26 16C24 8 17 2 6 0C8 8 11 14 17 18Z" fill="${r}" ${C}/><path d="M6 0C7 4 8 7 9.6 10L13.4 3.4C11 1.8 8.6.6 6 0Z" fill="#23406E"/>`;
    return g("m-kanat m-arka", kanat("#8EA5C6")) + g("m-ucan", govde) + g("m-kanat m-on", kanat("#B9CAE2"));
  })();
  function marti(kap, ad, bas) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.hareket === "az") return () => {};
    const kat = document.createElement("span"); kat.className = "marti-kat"; kat.setAttribute("aria-hidden", "true"); kap.append(kat);
    const k = kap.getBoundingClientRect(), a = ad.getBoundingClientRect(), punto = parseFloat(getComputedStyle(ad).fontSize), L = [], T = 15000;
    const oynat = (el, l) => L.push(el.animate(l.map(({ t, ...o }) => ({ ...o, offset: t / T })), { duration: T, iterations: Infinity }));
    // Yol: logonun sağ üstü, yazının hemen üstü, ekranın sağ ucu. Son kısımda yükselip solar; sayfa yana taşmaz.
    const ust_ = a.top + a.height / 2 - punto * .4 - k.top - 22, X0 = bas ? bas.right - k.left - 14 : -6, Y0 = bas ? bas.top - k.top - 18 : ust_ + 8, XA = a.left + a.width / 2 - k.left - 15, X1 = (bas ? document.documentElement.clientWidth : k.right) - k.left - 40;
    const uc = (sinif, t0, sure, dy, cirpma) => {
      const m = document.createElement("span"); m.className = sinif; m.innerHTML = MARTI; kat.append(m);
      const N = 40, yer = (u) => { const x = X0 + (X1 - X0) * (u * u * (3 - 2 * u) * .35 + u * .65), kal = Math.min(1, u / .14), son = Math.max(0, (u - .72) / .28); return [x, Y0 + (ust_ + dy - Y0) * kal * (2 - kal) + Math.sin(u * 17 + dy) * 2.2 - 4 * son * son]; };
      const yol = [{ t: 0, transform: `translate3d(${X0}px,${Y0}px,0)`, opacity: 0 }];
      for (let i = 0; i <= N; i++) { const u = i / N, [x, y] = yer(u), [x2, y2] = yer(Math.min(1, u + .01)), aci = Math.max(-16, Math.min(10, Math.atan2(y2 - y, x2 - x || 1) * 57.3)); yol.push({ t: t0 + sure * u, transform: `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${aci.toFixed(1)}deg)`, opacity: +Math.min(1, u / .04, (1 - u) / .1).toFixed(2) }); }
      yol.push({ t: T, transform: `translate3d(${X1}px,${Y0}px,0)`, opacity: 0 }); oynat(m, yol);
      // Kanat: kalkışta hızlı çırpar, yolda iki kez kısa süzülür
      for (const [q, gec] of [[".m-on", 0], [".m-arka", 40]]) {
        const l = [{ t: 0, transform: "scaleY(1)" }, { t: t0, transform: "scaleY(1)" }]; let yon = 1;
        for (let t = t0 + cirpma + gec; t < t0 + sure; t += cirpma) { yon = -yon; const u = (t - t0) / sure, suz = (u > .36 && u < .47) || (u > .7 && u < .8); l.push({ t, transform: `scaleY(${suz ? .5 : yon > 0 ? 1 : -.62})` }); }
        l.push({ t: T, transform: "scaleY(1)" }); oynat($(q, m), l);
      }
    };
    const SURE = 7800; uc("marti", 500, SURE, 0, 140); uc("marti-k", 1500, SURE - 300, 5, 165); uc("marti-k", 2050, SURE - 500, -3, 155);
    // Martı üstünden geçerken yazı hafifçe esner
    const gecis = 500 + SURE * Math.max(.1, Math.min(.9, (XA - X0) / (X1 - X0 || 1)));
    oynat(ad, [[0, 0], [gecis - 260, 0], [gecis, 2.2], [gecis + 220, -.9], [gecis + 440, 0], [T, 0]].map(([t, y]) => ({ t, transform: `translateY(${y}px)` })));
    return () => { L.forEach((x) => x.cancel()); kat.remove(); };
  }

  /* ——— Tanıtım videoları ve oda ışıkları (/seyr-i-istanbul/) ———
     Videolar sayfa tamamen açıldıktan sonra sırayla iner, ekrandan çıkınca durur. Veri tasarrufunda, yavaş bağlantıda ve hareketi azaltan cihazda hiç inmez; yerinde görüntü kalır. */
  const ag = navigator.connection || {}, tutumlu = ag.saveData || /2g|3g/.test(ag.effectiveType || ""), azH = matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.hareket === "az";
  const masa = matchMedia("(min-width: 900px) and (hover: hover) and (pointer: fine)").matches;
  const bosta = (f) => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 3000 }) : setTimeout(f, 900)), acildi = (f) => (document.readyState === "complete" ? bosta(f) : addEventListener("load", () => bosta(f), { once: true }));
  // Videolar ayrı depodan geliyorsa (site/depo-ayar.json) ve oraya ulaşılamıyorsa aynı dosya sitenin kendisinden alınır
  const yerelden = (v) => { const u = new URL(v.src || location.href); if (u.origin === location.origin) return false; v.src = u.pathname + u.search; return true; };
  function fragman(kutu, { sekme = [], kare } = {}) {
    const L = JSON.parse(kutu.dataset.fragman), V = $$("video", kutu); let su = -1, on = 0, gorunur = false, bitti = false, sayac = 0;
    const kaynak = (v, i) => { const u = kutu.dataset.yol + L[i][0] + (innerWidth < 600 ? "-k" : "") + ".mp4?v=2"; if (v.dataset.u !== u) { v.dataset.u = u; v.src = u; v.style.objectPosition = (innerWidth < innerHeight ? L[i][3] : 50) + "% 50%"; } };
    const uygula = () => { const v = V[on]; if (su < 0) return; if (gorunur && !bitti && !document.hidden) v.play().catch(() => {}); else V.forEach((x) => x.pause()); };
    const oynat = (i) => {
      su = i; on ^= 1; const v = V[on]; kaynak(v, i); v.currentTime = 0; sekme.forEach((b, j) => { if (j === i) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); b.firstElementChild.style.transform = ""; }); if (kare) kare(null, L[i]); uygula();
    };
    V.forEach((v, n) => {
      v.addEventListener("playing", () => { if (n !== on) return; v.classList.add("oynuyor"); const o = V[n ^ 1]; setTimeout(() => { if (n === on) { o.classList.remove("oynuyor"); o.pause(); } }, 720); });
      v.addEventListener("ended", () => { if (n === on) oynat((su + 1) % L.length); });
      v.addEventListener("error", () => { if (yerelden(v) && n === on) uygula(); });
      // sıradaki video, oynayanın sonuna yaklaşırken iner
      v.addEventListener("timeupdate", () => { if (n === on && v.duration && v.currentTime > v.duration * .55) kaynak(V[n ^ 1], (su + 1) % L.length); });
    });
    sekme.forEach((b, i) => b.addEventListener("click", () => { gorunur = true; oynat(i); }));
    const don = () => { const v = V[on]; if (gorunur && !bitti && v.readyState > 1 && !v.paused) { const c = sekme[su]; if (c) c.firstElementChild.style.transform = `scaleX(${(v.currentTime / v.duration || 0).toFixed(3)})`; if (kare) kare(v); } sayac = bitti ? 0 : setTimeout(don, 90); };
    const g = new IntersectionObserver((l) => { gorunur = l[l.length - 1].isIntersecting; if (gorunur && su < 0) { oynat(Math.floor(Math.random() * L.length)); don(); } else uygula(); }, { threshold: .3 }); g.observe(kutu);
    document.addEventListener("visibilitychange", uygula);
    return { bitir() { bitti = true; clearTimeout(sayac); g.disconnect(); V.forEach((v) => { v.pause(); v.removeAttribute("src"); v.load(); }); } };
  }
  // Gezinin dosyaları önceden iner: düğmenin üstüne gelince. Adresleri (?v=) gezinin kendi sayfasından okunur.
  let indi = false;
  const onIndir = () => { if (indi || tutumlu) return; indi = true; fetch($("[data-seyir-git]")?.getAttribute("href") || "/bogaz/").then((r) => r.text()).then((h) => { for (const u of new Set(h.match(/(?:https:\/\/[\w.-]+)?\/bogaz\/(?:oyun\.js|tekne\.bin|istanbul\.bin)\?v=\w+/g) || [])) { const l = document.createElement("link"); l.rel = "prefetch"; l.href = u; l.as = /js/.test(u) ? "script" : "fetch"; if (l.as === "fetch") l.crossOrigin = ""; document.head.append(l); } }).catch(() => { indi = false; }); };
  /* Sayfanın arkasında Seyr-i İstanbul: gezinin beş görüntüsü çok soluk durur, 14 saniyede bir yumuşakça değişir. Arada hiçbir şey çizilmez;
     sayfa yüklendikten sonra iner, veri tasarrufunda hiç inmez, hareketi azaltan cihazda tek görüntü kalır. */
  const zs = $(".z-seyir");
  if (zs && !tutumlu && document.body.dataset.sayfa !== "seyir") acildi(() => {
    const Z = ["gunbatimi", "kizkulesi", "surici", "ortakoy", "galata"], dik = innerWidth < innerHeight ? "-y" : ""; let i = 0;
    const koy = () => { const im = new Image(); im.decoding = "async"; im.alt = ""; im.src = `/onizleme/zemin-${Z[i]}${dik}.webp`; im.decode().then(() => { const eski = [...zs.children]; zs.append(im); im.getBoundingClientRect(); im.classList.add("on"); setTimeout(() => eski.forEach((x) => x.remove()), 3200); }).catch(() => {}); };
    koy(); if (!azH) setInterval(() => { if (document.hidden) return; i = (i + 1) % Z.length; koy(); }, 14000);
  });
  /* Ana sayfadaki tanıtım filmi: tek dosya. Sürümü seçip başlatan, sayfanın içindeki kısa koddur (site/build.js, FILM_BAS); kapak resmi iner inmez çalışır. Akmaya başlayana kadar ilk karesi olan resim durur.
     Görünmeyince durur, dönünce kaldığı yerden sürer; bölüm düğmeleri o ana atlar. */
  const film = $("[data-film]");
  if (film && !tutumlu && !azH) {
    const v = $("video", film), bol = $(".film-bol", film), B = $$("button", bol), S = B.map((b) => +b.dataset.sn), kaynak = () => window.ZR_FILM?.(); let acik = null, sayac = 0, son = -1, istek = false;
    v.addEventListener("timeupdate", () => { if (v.currentTime > .25 && !v.paused) v.classList.add("oynuyor"); });
    v.addEventListener("error", () => { if (!yerelden(v)) { const u = v.src.replace(/-2k|-av/, ""); if (u === v.src) return; v.src = u; } if (acik) v.play().catch(() => {}); });
    const ciz = () => {
      clearTimeout(sayac); if (!acik || document.hidden) return;
      const t = v.currentTime, su = Math.max(0, S.filter((x) => t >= x).length - 1), bit = S[su + 1] || v.duration || S[su] + 5;
      if (su !== son) { son = su; B.forEach((b, i) => { if (i === su) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); b.firstElementChild.style.transform = `scaleX(${i < su ? 1 : 0})`; }); }
      B[su].firstElementChild.style.transform = `scaleX(${Math.min(1, (t - S[su]) / (bit - S[su])).toFixed(3)})`; sayac = setTimeout(ciz, 90);
    };
    const oynat = () => { Promise.resolve(kaynak()).then(() => { if (acik && !document.hidden) v.play().catch(() => {}); }); ciz(); };
    B.forEach((b, i) => b.addEventListener("click", () => Promise.resolve(kaynak()).then(() => { v.currentTime = S[i] + .05; acik = istek = true; oynat(); }))); bol.hidden = false;
    const gozcu = new IntersectionObserver((l) => { const e = l[l.length - 1]; if (!e.isIntersecting) istek = false; const g = istek || e.intersectionRatio >= .4; if (g === acik) return; acik = g; if (g) oynat(); else v.pause(); }, { threshold: [0, .4] });
    gozcu.observe(film);
    document.addEventListener("visibilitychange", () => { if (!acik) return; if (document.hidden) v.pause(); else oynat(); });
  }

  /* Uçarak rota tanıtımı (rota sayfaları): film, sayfa yüklenince görünürken bir kez kendiliğinden oynar. Veri tasarrufunda, mobil veride, hareketi azaltan cihazda,
     sayfanın bir bölümüne bağlantıyla gelene ve filmi daha önce izleyene kendiliğinden başlamaz; düğmesi bekler. Durak adları ve ilerleme çizgisi filmin saniyelerini izler. */
  const uc = $("[data-ucus]");
  if (uc) {
    const v = $("video", uc), ad = $(".uc-ad", uc), dur = $(".uc-dur", uc), B = $$(".uc-ray button", uc), T = B.map((b) => +b.dataset.t), SON = +uc.dataset.son, id = uc.dataset.ucus; let gorunur = false, ister = false, su = -2, sayac = 0, git = null;
    v.defaultPlaybackRate = v.playbackRate = +uc.dataset.hiz; // çekimden biraz yavaş akar, adlar rahat okunur
    const izlendi = () => { try { const l = (localStorage.getItem("zr.tanitim") || "").split(" ").filter(Boolean); if (!l.includes(id)) localStorage.setItem("zr.tanitim", [...l, id].join(" ")); } catch (e) {} };
    const hal = (h) => { uc.dataset.hal = h; dur.textContent = h === "durdu" ? "Sürdür" : "Durdur"; };
    // AV1 açan tarayıcı 720 satırlık filmi, ötekiler (eski iPhone ve Mac'ler) 540 satırlık H.264 sürümünü alır
    const kaynak = () => { if (v.src) return; const av = v.canPlayType('video/mp4; codecs="av01.0.05M.08"') === "probably"; v.src = `${uc.dataset.yol}${av ? "-av" : ""}.mp4?v=${uc.dataset.v}`; };
    const ciz = () => {
      clearTimeout(sayac); const t = git ?? v.currentTime, k = t >= SON ? T.length : T.filter((x) => t >= x).length - 1;
      if (k !== su) { su = k; const b = B[k]; ad.classList.toggle("gor", !!b); if (b) { ad.firstElementChild.textContent = b.dataset.no; ad.lastElementChild.textContent = b.dataset.ad; } B.forEach((x, i) => { if (i === k) x.setAttribute("aria-current", "step"); else x.removeAttribute("aria-current"); x.firstElementChild.style.transform = i < k ? "scaleX(1)" : ""; }); if (k >= T.length / 2) izlendi(); }
      if (B[k]) B[k].firstElementChild.style.transform = `scaleX(${Math.min(1, (t - T[k]) / ((T[k + 1] || SON) - T[k])).toFixed(3)})`;
      if (!v.paused && t > v.duration - 3 && uc.dataset.hal === "oynuyor") { izlendi(); hal("bitti"); } // çağrı, kamera hâlâ süzülürken belirir
      if (!v.paused && !v.ended) sayac = setTimeout(ciz, 80);
    };
    const uygula = () => { if (ister && gorunur && !document.hidden) v.play().catch((e) => { if (e.name === "NotAllowedError") { ister = false; hal("bekle"); } }); else v.pause(); };
    const oynat = (t) => { uc.classList.remove("kisa"); kaynak(); if (t != null) { git = t; su = -2; if (v.readyState) v.currentTime = t; } ister = true; hal("oynuyor"); uygula(); ciz(); };
    v.addEventListener("loadedmetadata", () => { if (git) v.currentTime = git; else git = null; });
    v.addEventListener("seeked", () => { git = null; ciz(); });
    v.addEventListener("playing", () => { uc.classList.add("acik"); ciz(); });
    v.addEventListener("ended", () => { ister = false; izlendi(); hal("bitti"); ciz(); });
    v.addEventListener("error", () => { const s = v.src; if (yerelden(v)) uygula(); else if (s.includes("-av.mp4")) { v.src = s.replace("-av.mp4", ".mp4"); uygula(); } else { ister = false; uc.classList.remove("acik"); hal("bekle"); } });
    const durdur = () => { if (uc.dataset.hal === "oynuyor") { ister = false; hal("durdu"); uygula(); } else oynat(); };
    dur.addEventListener("click", durdur); v.addEventListener("click", () => { if (uc.dataset.hal !== "bitti") durdur(); });
    for (const b of [$(".uc-bas", uc), $('[data-uc="bastan"]', uc)]) b.addEventListener("click", () => { gorunur = true; oynat(0); });
    B.forEach((b) => b.addEventListener("click", () => { gorunur = true; oynat(Math.max(0, +b.dataset.git - .4)); }));
    const kendi = !uc.classList.contains("kisa") && !tutumlu && !azH && ag.type !== "cellular"; hal("bekle");
    new IntersectionObserver((l) => { gorunur = l[l.length - 1].isIntersecting; uygula(); }, { threshold: .35 }).observe(uc); document.addEventListener("visibilitychange", uygula);
    if (kendi) acildi(() => { if (uc.dataset.hal === "bekle") oynat(0); });
  }

  /* Oda: bilgisayarda gezi, ekranın içinde kendiliğinden açılır (iframe). Telefonda, veri tasarrufunda ve hareketi azaltan cihazda düğme bekler. */
  const salon = $("[data-salon]"); let odadaAc = null;
  if (salon) {
    const cam = $(".salon-cam", salon), kutu = $("[data-fragman]", salon), tam = $(".salon-tam", salon), I = $(".salon-isik", salon), Y = $(".salon-yansi", salon), ci = I.getContext("2d"), cy = Y.getContext("2d");
    // Oda ışıkları: ekrandaki kare 64 × 40 piksele küçültülür, kenarlara doğru söner; masadaki yansı aynı karenin tersidir. Piksel okunmaz, ekran kartını bekletmez.
    const w = I.width, h = I.height, sonuk = ci.createRadialGradient(0, 0, 0, 0, 0, 1); sonuk.addColorStop(.42, "rgba(0,0,0,.92)"); sonuk.addColorStop(.72, "rgba(0,0,0,.34)"); sonuk.addColorStop(1, "rgba(0,0,0,0)");
    const inis = cy.createLinearGradient(0, 0, 0, Y.height); inis.addColorStop(0, "rgba(0,0,0,.9)"); inis.addColorStop(.55, "rgba(0,0,0,.25)"); inis.addColorStop(1, "rgba(0,0,0,0)");
    const yanlar = cy.createLinearGradient(0, 0, Y.width, 0); [[0, 0], [.14, 1], [.86, 1], [1, 0]].forEach((q) => yanlar.addColorStop(q[0], `rgba(0,0,0,${q[1]})`));
    const isik = (k) => {
      const gn = k.videoWidth || k.naturalWidth || k.width, yk = k.videoHeight || k.naturalHeight || k.height; if (!gn) return;
      ci.globalCompositeOperation = "copy"; ci.drawImage(k, 0, 0, gn, yk, 0, 0, w, h); ci.globalCompositeOperation = "destination-in"; ci.setTransform(w / 2, 0, 0, h / 2, w / 2, h / 2); ci.fillStyle = sonuk; ci.fillRect(-1, -1, 2, 2); ci.setTransform(1, 0, 0, 1, 0, 0);
      cy.globalCompositeOperation = "copy"; cy.setTransform(1, 0, 0, -1, 0, Y.height); cy.drawImage(k, 0, yk * .62, gn, yk * .38, 0, 0, Y.width, Y.height); cy.setTransform(1, 0, 0, 1, 0, 0); cy.globalCompositeOperation = "destination-in"; cy.fillStyle = inis; cy.fillRect(0, 0, Y.width, Y.height); cy.fillStyle = yanlar; cy.fillRect(0, 0, Y.width, Y.height);
      salon.classList.add("yanik");
    };
    let renk = ""; const boya = (a, b) => { if (renk === a + b) return; renk = a + b; salon.style.setProperty("--sol", a); salon.style.setProperty("--sag", b); };
    // Boruların rengi gezideki saate ve görünüme uyar: güneşin yüksekliği (derece) ve görünüm (0 gerçekçi, 1 harita, 2 ışıklı gece)
    const saatRengi = (g, s) => (s === 2 ? ["#19C9FF", "#FF4FA8"] : s === 1 ? ["#4AB8FF", "#FFC46B"] : g < -6 ? ["#2F6BFF", "#8A62FF"] : g < 9 ? ["#FF7D45", "#FF5C86"] : g < 24 ? ["#FFB868", "#55B4FF"] : ["#38BDFF", "#52E6CF"]);
    let fr = null, cerceve = null;
    // Gezi, karesinin 32 × 20 piksellik özetini verir (alttan üste sıralı); eski sürüm tuvalin kendisini verirdi
    const oz = document.createElement("canvas"); let oc = null;
    const ozet = (k) => { if (!k.data) return k; if (!oc) { oz.width = k.width; oz.height = k.height; oc = oz.getContext("2d"); } const m = oc.createImageData(k.width, k.height), sr = k.width * 4; for (let y = 0; y < k.height; y++) m.data.set(k.data.subarray(y * sr, y * sr + sr), (k.height - 1 - y) * sr); oc.putImageData(m, 0, 0); return oz; };
    window.zrSalon = {
      surum: 2,
      kare(k, g, s) { isik(ozet(k)); boya(...saatRengi(g, s)); },
      hazir() { salon.classList.add("acik"); if (document.activeElement === document.body || document.activeElement === cerceve) cerceve.focus({ preventScroll: true }); },
    };
    odadaAc = () => {
      if (cerceve) return; salon.classList.remove("elle"); salon.classList.add("oto"); if (fr) { fr.bitir(); fr = null; }
      cerceve = document.createElement("iframe"); cerceve.title = "Seyr-i İstanbul: üç boyutlu gezi"; cerceve.allow = "fullscreen; autoplay; gamepad"; cerceve.src = salon.dataset.salon + location.search.replace("?", "&");
      cerceve.addEventListener("load", () => { tam.hidden = !cam.requestFullscreen; }, { once: true }); cam.querySelector(".salon-perde").inert = true;
      cam.append(cerceve); requestAnimationFrame(() => cerceve.classList.add("yuklu")); // gezinin kendi açılışı ilk andan görünür
    };
    // Tam ekranı gezi açar: Esc orada önce menüyü getirir (kaynak/bogaz/k/22zg-tamekran.js)
    tam.addEventListener("click", () => (cerceve?.contentWindow?.zrTam?.(cam) || cam.requestFullscreen()).then(() => cerceve.focus()).catch(() => {}));
    if (masa && !tutumlu && !azH && (navigator.deviceMemory || 8) >= 4) { salon.classList.add("oto"); setTimeout(odadaAc, 450); }
    else { salon.classList.add("elle"); const im = $("img", kutu), ilk = () => { if (!salon.classList.contains("yanik")) isik(im); }; boya("#FFB36B", "#5FB2FF"); if (im.complete && im.naturalWidth) ilk(); else im.addEventListener("load", ilk, { once: true });
      if (!tutumlu && !azH) acildi(() => { fr = fragman(kutu, { kare(v, f) { if (v) isik(v); else boya(f[1], f[2]); } }); }); }
    addEventListener("pagehide", () => { if (cerceve && document.fullscreenElement) document.exitFullscreen().catch(() => {}); });
  }
  // Seyr-i sayfasını açan telefon kablosuz ağdaysa gezinin dosyaları (yaklaşık 3,5 MB) sayfa boştayken iner, düğmeye basınca bekletmez.
  // Ağın türünü söylemeyen tarayıcıda (iPhone) ve mobil veride kendiliğinden inmez; orada indirme parmak düğmeye değince başlar.
  if (!masa && document.body.dataset.sayfa === "seyir" && /wifi|ethernet/.test(ag.type || "")) acildi(() => setTimeout(onIndir, 1500));
  for (const a of $$("[data-seyir-git]")) {
    if (masa && a.dataset.masa) a.href = a.dataset.masa;
    for (const o of ["pointerenter", "touchstart", "focus"]) a.addEventListener(o, onIndir, { once: true, passive: true });
    a.addEventListener("click", (e) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (odadaAc && masa) { e.preventDefault(); return odadaAc(); } if (azH) return;
      e.preventDefault(); const p = document.createElement("div"); p.className = "seyir-perde"; document.body.append(p); p.offsetWidth; p.classList.add("kapandi"); setTimeout(() => { location.href = a.href; }, 330);
    });
  }
  addEventListener("pageshow", (e) => { if (e.persisted) $$(".seyir-perde").forEach((p) => p.remove()); });

  /* ——— Üst şerit ve telefon menüsü ——— */
  const ust = $(".ust"), mb = $(".menu-btn"), menu = $("#menu");
  // Aşağı okurken telefonda yuvarlak "Rehbere sor" düğmesi çekilir (fiyat ve saatleri örtüyordu); yukarı kaydırınca ve sayfanın sonunda döner (site.css, as-cekik)
  let kayik = null, cekik = document.body.dataset.sayfa === "ucretler" && innerWidth < 900, oncekiY = scrollY; if (cekik) document.documentElement.classList.add("as-cekik"); const kaydi = () => { const y = scrollY, k = y > 8; if (k !== kayik) ust.classList.toggle("kaydi", (kayik = k));
    if (Math.abs(y - oncekiY) < 12) return; const c = (y < 200 ? document.body.dataset.sayfa === "ucretler" || (cekik && y > oncekiY) : y > oncekiY && y + innerHeight < document.documentElement.scrollHeight - 120); oncekiY = y; if (c !== cekik) document.documentElement.classList.toggle("as-cekik", (cekik = c)); };
  addEventListener("scroll", kaydi, { passive: true }); kaydi();
  function menuAc(a) {
    document.body.classList.toggle("menu-acik", a); mb.setAttribute("aria-expanded", a); mb.setAttribute("aria-label", a ? "Menüyü kapat" : "Menü");
    menu.inert = !a; document.documentElement.style.overflow = a ? "hidden" : "";
    if (martiSok || a) setTimeout(martiKur, 60);
  }
  mb.addEventListener("click", () => menuAc(!document.body.classList.contains("menu-acik")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a") || e.target.classList.contains("menu-zemin")) menuAc(false); });
  // Martının yolu ekrandaki yerlerden hesaplanır; yazı tipi yüklenince ve pencere değişince yeniden kurulur. Telefonda menü açılınca başlar.
  let martiSok = null, martiBekle = 0;
  function martiKur() {
    if (martiSok) martiSok(); martiSok = null; const u = $(".gezin .seyir-ad"), m = $(".menu-ic .seyir-ad");
    if (u && u.offsetParent) martiSok = marti($(".ust-ic"), u, $(".ust .marka-y").getBoundingClientRect()); else if (m && document.body.classList.contains("menu-acik")) martiSok = marti(m.closest(".m"), m, null);
  }
  addEventListener("resize", () => { clearTimeout(martiBekle); martiBekle = setTimeout(martiKur, 200); });
  Promise.resolve(document.fonts && document.fonts.ready).then(() => setTimeout(martiKur, 500));
  addEventListener("keydown", (e) => { if (e.key === "Escape") menuAc(false); });
  genis.addEventListener("change", () => menuAc(false));
  addEventListener("pageshow", (e) => { if (e.persisted) menuAc(false); });

  /* ——— Geniş ekran: sol sütun. "Menü" düğmesi sütunun en başındadır; sütun kapalıyken soldaki ince şeritteki düğme açar.
     1480 pikselden geniş ekranda sütun sabit durur (kapatılırsa tercih saklanır), daha dar masaüstünde sayfanın üstüne açılır.
     Tam ekran harita sayfasında hep üstüne açılır. ——— */
  const yan = $("#yan"), ac = $(".yan-ac"), kapa = $(".yan-kapa"), kok = document.documentElement;
  if (yan && ac && kapa) {
    const sabit = matchMedia("(min-width: 1480px)"), sabitMi = () => sabit.matches && sayfa !== "rota-olustur";
    const acikMi = () => (sabitMi() ? !kok.classList.contains("yan-kapali") : kok.classList.contains("yan-acik"));
    const kay = $(".yan-kay");
    const yaz = () => { const a = acikMi(); ac.setAttribute("aria-expanded", a); kapa.setAttribute("aria-expanded", a); yan.inert = !a; };
    const ayarla = (a, odak) => {
      if (sabitMi()) {
        kok.classList.toggle("yan-kapali", !a); try { localStorage.setItem("zr.yan", a ? "1" : "0"); } catch (e) {}
      } else kok.classList.toggle("yan-acik", a);
      yaz();
      if (odak) (a ? kapa : ac).focus({ preventScroll: true });
    };
    ac.addEventListener("click", () => ayarla(true, true));
    kapa.addEventListener("click", () => ayarla(false, true));
    // Şeritteki kısayol: sütunu açar, o grubu açıp başa getirir
    $$(".yan-ray [data-grup]").forEach((b) => b.addEventListener("click", () => {
      const g = document.getElementById(b.dataset.grup); ayarla(true);
      if (g) { g.open = true; kay.scrollTo({ top: Math.max(0, g.offsetTop - 64), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }
    }));
    $(".yan-perde").addEventListener("click", () => ayarla(false));
    addEventListener("keydown", (e) => { if (e.key === "Escape" && !sabitMi() && acikMi()) ayarla(false, true); });
    yan.addEventListener("click", (e) => { if (e.target.closest("a") && !sabitMi()) ayarla(false); });
    const dar = () => { kok.classList.remove("yan-acik"); yaz(); };
    sabit.addEventListener("change", dar); genis.addEventListener("change", dar);
    addEventListener("pageshow", (e) => { if (e.persisted) dar(); });
    // Sayfa değişince sütun kaldığı yerden devam etsin
    try { const y = +sessionStorage.getItem("zr.yan.y"); if (y) kay.scrollTop = y; } catch (e) {}
    addEventListener("pagehide", () => { try { sessionStorage.setItem("zr.yan.y", kay.scrollTop); } catch (e) {} });
    yaz();
  }
  // Üst şeritteki "Güzergâhlar" listesi: fareyle üstüne gelince açılır; dokunmatik ekranda ve klavyede düğmeyle açılıp kapanır
  $$(".acilir").forEach((d) => {
    const b = $("button", d), yaz = (a) => { d.classList.toggle("acik", a); b.setAttribute("aria-expanded", a); };
    b.addEventListener("click", (e) => { e.preventDefault(); yaz(!d.classList.contains("acik")); });
    d.addEventListener("mouseleave", () => yaz(false));
    d.addEventListener("focusout", (e) => { if (!d.contains(e.relatedTarget)) yaz(false); });
    addEventListener("keydown", (e) => { if (e.key === "Escape" && d.classList.contains("acik")) { yaz(false); b.focus(); } });
  });

  /* ——— Site içi arama: duraklar, rotalar ve sayfa bölümleri ———
     Dizin (a/ara.json) site/build.js ile üretilir; pencere ilk açıldığında bir kez yüklenir. Arama tamamen tarayıcıda yapılır,
     yazılan hiçbir şey bir yere gönderilmez. Yazım hatası, eş anlamlı ve sayfa metni araması site/ara.js içindedir. */
  // Tarayıcısı Türkçe olmayan ziyaretçiye görünen "English" bağlantısı (.en-ac): kapatılırsa bu cihazda bir daha çıkmaz.
  const enK = $(".en-ac button"); if (enK) enK.addEventListener("click", () => { document.documentElement.classList.remove("yabanci"); try { localStorage.setItem("zr.en", "0"); } catch (e) {} });
  const asD = $(".as-ac"), asistanVar = () => !!asD && !asD.hidden; let asistanSor = () => {}; // asistan bu betiğin sonunda bağlanır
  const araK = $("#ara"), araQ = $("#ara-q"), araS = $("#ara-sonuc"), araN = $("#ara-say");
  if (araK && araQ && typeof araK.showModal === "function") {
    let dizin = null, motor = null, yukleniyor = null, sonQ = null, bosT = 0;
    const uye = () => !!(HESAP && HESAP.aktif());
    const yukle = () => yukleniyor || (yukleniyor = fetch(ZR_YER.kok + "a/ara.json", { cache: "no-cache" }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((v) => {
      const og = [];
      v.r.forEach((r) => og.push({ t: "rota", ad: r[2], ust: `Rota ${r[1]} · ${r[5]} durak`, alt: r[4], u: r[3], rid: r[0], no: r[1], metin: r[6], onde: 4 }));
      v.d.forEach((d) => { const r = v.r[d[0]]; og.push({ t: "durak", ad: d[2], hon: d[3], bil: d[8], ust: `Rota ${r[1]} · ${r[2]}`, alt: [d[4], d[5]].filter(Boolean).join(" · "), u: ZR_YER.kok + "durak/" + d[7] + "/", rid: r[0], no: d[1], metin: d[6], onde: 2 }); });
      v.s.forEach((x) => og.push({ t: "sayfa", ad: x[0], ust: x[3] || "Sayfa", alt: x[1], u: x[2], onde: 1, giris: x[2].startsWith(ZR_YER.kok + "hesabim/#") && !x[2].endsWith("#profil") })); // ayar bölümleri aramada da girişten sonra çıkar
      const sayfaAd = new Map(v.s.filter((x) => !x[3]).map((x) => [x[2], x[0]]));
      v.p.forEach((x) => og.push({ t: "sayfa", ad: x[0], ust: sayfaAd.get(x[1].split("#")[0]) || "Sayfa", alt: "", u: x[1], metin: x[2] }));
      og.forEach((o) => { if (o.bil) o.alt = [o.bil, o.alt].join(" · "); o.ek = [o.hon, o.alt, o.ust].join(" "); });
      motor = ZR_ARA.kur(og, v.es);
      return (dizin = og);
    }).catch((e) => { yukleniyor = null; throw e; }));
    // Sözcük başlıkta ya da yer bilgisinde değil de sayfanın metninde geçiyorsa o cümle gösterilir.
    function altYazi(o, bic) {
      const gorunen = " " + ZR_ARA.katla([o.ad, o.ek].join(" ")), eksik = bic.filter((b) => !b.some((w) => gorunen.includes(w)));
      const p = eksik.length || !o.alt ? ZR_ARA.parca(o.metin, eksik.length ? eksik : bic) : null;
      return p ? p.map(([t, v]) => (v ? `<mark>${esc(t.trim())}</mark> ` : esc(t))).join("") : esc(o.alt || String(o.metin || "").slice(0, 120));
    }
    const satir = (o, bic) => { const alt = bic ? altYazi(o, bic) : esc(o.alt); return `<li><a class="ara-o a-${o.t}" href="${esc(o.u)}"><span class="ara-sim">${o.t === "sayfa" ? ic("bilgi") : `<b>${esc(o.no)}</b>`}</span><span class="ara-y"><small>${esc(o.ust)}</small><b>${esc(o.ad)}${o.hon ? ` <em>${esc(o.hon)}</em>` : ""}</b>${alt ? `<span${alt.includes("<mark>") ? ' class="parca"' : ""}>${alt}</span>` : ""}</span>${ic("fwd")}</a></li>`; };
    // Aradığını bulamayan ziyaretçi boş dönmez: soruyu asistana taşır ya da eksik yeri form ile önerir. Öneri bağlantısındaki yazı "#" sonrasındadır, sunucuya gitmez.
    const care = (q) => `<div class="ara-care">${asistanVar() ? `<button class="btn kucuk koyu" type="button" data-sor>${ic("spark")}Rehbere sor</button>` : ""}<a class="btn kucuk" href="${ZR_YER.iletisim}#konu=oneri&yer=${encodeURIComponent(q.trim().slice(0, 80))}">${ic("plus")}Bu yeri öner</a></div>`;
    function ara() {
      const q = araQ.value;
      if (q === sonQ && araS.childElementCount) return;
      sonQ = q;
      if (!dizin) {
        araS.innerHTML = '<p class="ara-bos">Dizin yükleniyor…</p>';
        yukle().then(() => { sonQ = null; ara(); }, () => { araS.innerHTML = '<p class="ara-bos">Arama şu an açılamadı. Sayfayı yenileyip yeniden dene.</p>'; araN.textContent = ""; });
        return;
      }
      const s = motor(q); clearTimeout(bosT);
      if (!s.soz.length) {
        araS.innerHTML = `<p class="ara-bas">Hazır rotalar</p><ul class="ara-liste">${dizin.filter((o) => o.t === "rota").map((o) => satir(o)).join("")}</ul><p class="ara-ipucu"><span>Örnek:</span><button type="button">Eyüp</button><button type="button">Süleymaniye</button><button type="button">ücretsiz</button><button type="button">İstanbulkart</button></p>`;
        araN.textContent = "";
        return;
      }
      const gor = new Set(), sec = (l) => l.filter((o) => { const k = o.t + ZR_ARA.katla(o.ad) + (o.t === "durak" ? o.u : ""); if ((o.giris && !uye()) || gor.has(k)) return false; gor.add(k); return true; });
      const tam = sec(s.tam), yakin = tam.length ? [] : sec(s.yakin).slice(0, 6), ilk = (tam.length ? tam : yakin).slice(0, 24);
      const duz = s.duzeltme.length && ilk.length ? `<p class="ara-not2">${s.duzeltme.map(([a, b]) => `“${esc(a)}” yerine “${esc(b)}”`).join(", ")} arandı.</p>` : "";
      if (!tam.length) {
        clearTimeout(bosT); bosT = setTimeout(() => ZR_SAY.bosArama(q), 1800); // yazmayı bitirince sayılır (sayaç kapalıysa hiçbir şey olmaz)
        araS.innerHTML = `<div class="ara-bos"><b>“${esc(q.trim())}” rehberde bulunamadı.</b><p>${yakin.length ? "Aşağıda yakın sonuçlar var. " : ""}İstersen sorabilir ya da eksik bir yeri bize önerebilirsin.</p>${care(q)}</div>${yakin.length ? `<p class="ara-bas">Yakın sonuçlar</p>${duz}<ul class="ara-liste">${yakin.map((o) => satir(o, s.bic)).join("")}</ul>` : ""}`;
        araN.textContent = yakin.length ? `Tam sonuç yok, ${yakin.length} yakın sonuç var.` : "Sonuç yok.";
        return;
      }
      araS.innerHTML = `${duz}<ul class="ara-liste">${ilk.map((o) => satir(o, s.bic)).join("")}</ul>${tam.length > ilk.length ? `<p class="ara-not2">İlk ${ilk.length} sonuç gösteriliyor; aramayı daralt.</p>` : ""}<div class="ara-son"><span>Aradığın bu değil mi?</span>${care(q)}</div>`;
      araN.textContent = tam.length + " sonuç";
    }
    const sonucLinkleri = () => $$(".ara-o", araS);
    function araAc(q) {
      if (!araK.open) { menuAc(false); araK.showModal(); document.documentElement.classList.add("ara-acik"); }
      if (q != null) araQ.value = q;
      sonQ = null; ara(); araQ.focus();
      if (q != null) { const n = araQ.value.length; try { araQ.setSelectionRange(n, n); } catch (e) {} }
    }
    araK.addEventListener("close", () => document.documentElement.classList.remove("ara-acik"));
    araK.addEventListener("click", (e) => {
      if (e.target === araK || e.target.closest(".ara-kapa")) { araK.close(); return; }
      if (e.target.closest("[data-sor]")) { const q = araQ.value.trim(); araK.close(); asistanSor(q); return; }
      const ip = e.target.closest(".ara-ipucu button");
      if (ip) { araQ.value = ip.textContent; ara(); araQ.focus(); return; }
      const a = e.target.closest("a");
      if (a) { const h = new URL(a.href, location.href); if (h.pathname === location.pathname && h.hash) araK.close(); }
    });
    araQ.addEventListener("input", ara);
    $(".ara-ust", araK).addEventListener("submit", (e) => { e.preventDefault(); const a = sonucLinkleri()[0]; if (a) a.click(); });
    araK.addEventListener("keydown", (e) => {
      // Esc her zaman kapatır (arama türündeki alanda tarayıcı önce yazıyı silmeye çalışır)
      if (e.key === "Escape") { e.preventDefault(); araK.close(); return; }
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      const l = sonucLinkleri();
      if (!l.length) return;
      const i = l.indexOf(document.activeElement);
      e.preventDefault();
      if (e.key === "ArrowDown") (l[i + 1] || l[0]).focus();
      else if (i <= 0) araQ.focus();
      else l[i - 1].focus();
    });
    $$(".ara-ac, [data-ara-ac]").forEach((b) => b.addEventListener("click", () => araAc()));
    $$("form[data-ara]").forEach((f) => {
      const g = $("input", f);
      f.addEventListener("submit", (e) => { e.preventDefault(); araAc(g.value); g.value = ""; });
      g.addEventListener("input", () => { const v = g.value; g.value = ""; araAc(v); });
    });
    addEventListener("keydown", (e) => {
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || araK.open) return;
      const t = e.target;
      if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName))) return;
      e.preventDefault(); araAc();
    });
    // Aramadan gelinen durak kartı kısa süre vurgulanır (rota sayfası)
    const durakVurgu = () => { const d = /^#durak-\d+$/.test(location.hash) && $(location.hash); if (d) { d.classList.add("vurgu"); setTimeout(() => d.classList.remove("vurgu"), 2600); } };
    addEventListener("hashchange", durakVurgu); durakVurgu();
  } else {
    $$(".ara-ac, [data-ara-ac]").forEach((b) => (b.hidden = true));
    $$("form[data-ara]").forEach((f) => (f.hidden = true));
  }

  /* ——— Hesap durumu: "Giriş yap" yerine kullanıcı adı ——— */
  function hesapYaz() {
    const a = HESAP && HESAP.aktif();
    $$("[data-hesap-ad]").forEach((el) => { el.textContent = a ? (a.ad.length > 16 ? a.ad.slice(0, 15) + "…" : a.ad) : el.dataset.hesapAd; });
    // Yuvarlak düğme: girişte adın baş harfi, girişsiz kişi simgesi. Menünün başında ad ve hesap türü.
    const harf = a ? esc(a.ad.trim().charAt(0).toLocaleUpperCase("tr") || "?") : ic("user");
    $$("[data-kisi-yuz]").forEach((el) => { el.innerHTML = harf; });
    $$(".ust .giris").forEach((b) => { b.classList.toggle("girisli", !!a); b.title = a ? a.ad + " · Hesabım ve ayarlar" : "Giriş yap ya da üye ol"; });
    $$("[data-kisi-ad]").forEach((el) => { el.textContent = a ? a.ad : "Giriş yapmadın"; });
    $$("[data-kisi-alt]").forEach((el) => { el.textContent = a ? (a.eposta || (a.tur === "wp" ? "WordPress.com hesabı" : "Bu cihazdaki hesap")) : "Rotalarını hesabında saklamak için giriş yap"; });
    $$("[data-kisi-giris]").forEach((el) => { el.hidden = !!a; });
    // Ayarlar yalnızca giriş yapana görünür: kişi menüsündeki bağlantı ve Hesabım sayfasındaki bölümler
    $$("[data-giris-gerek]").forEach((el) => { el.hidden = !a; }); $$("[data-cikis-gerek]").forEach((el) => { el.hidden = !!a; });
    $$("[data-kisi-profil], [data-kisi-cikis]").forEach((el) => { el.hidden = !a; });
  }
  hesapYaz(); if (HESAP) HESAP.dinle(hesapYaz);
  (() => {
    const kisi = $(".ust .kisi"); if (!kisi) return;
    const b = $(".giris", kisi), m = $("#kisi-menu", kisi);
    const ac = (a) => { m.hidden = !a; b.setAttribute("aria-expanded", a); };
    b.addEventListener("click", () => ac(m.hidden));
    document.addEventListener("click", (e) => { if (!m.hidden && !kisi.contains(e.target)) ac(false); });
    addEventListener("keydown", (e) => { if (e.key === "Escape" && !m.hidden) { ac(false); b.focus(); } });
    m.addEventListener("click", (e) => {
      if (e.target.closest("a")) ac(false);
      if (e.target.closest("[data-kisi-cikis]") && HESAP) { HESAP.cikis(); ac(false); bildir("Çıkış yapıldı."); }
    });
  })();

  /* ——— "Ziyaret ettim": durak düğmeleri, rota ilerlemesi ve ziyaret defteri ———
     İşaretler ZR_HESAP içindedir (bu cihaz); harita uygulaması aynı kaydı okur, orada işaretlenen durak burada da hemen görünür. */
  function ziyaretCiz() {
    const o = HESAP.ziyaretler();
    $$("[data-ziyaret]").forEach((b) => {
      const v = !!o[b.dataset.ziyaret], k = b.closest(".durak"); b.setAttribute("aria-pressed", v); if (k) k.classList.toggle("gidildi", v);
      b.title = v ? "Ziyaret edildi: " + new Date(o[b.dataset.ziyaret]).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }) + ". Kaldırmak için dokun." : "";
    });
    let top = 0;
    $$("[data-ilerleme]").forEach((el) => {
      const l = el.dataset.ilerleme.split(" "), n = l.filter((k) => o[k]).length; if (el.classList.contains("hep")) top += n;
      el.hidden = !n && !el.classList.contains("hep"); el.style.setProperty("--o", n / l.length);
      $("small", el).textContent = n + " / " + l.length + (el.classList.contains("buyuk") ? (n === l.length ? " · rotayı tamamladın" : " durak ziyaret edildi") : "");
    });
    const d = $("[data-defter]"); if (d) d.textContent = top;
  }
  if (HESAP) {
    ziyaretCiz(); HESAP.dinle(ziyaretCiz);
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-ziyaret]"); if (!b) return;
      const k = b.dataset.ziyaret, once = HESAP.ziyaretler()[k];
      if (!HESAP.ziyaretIsle(k, !once)) return bildir("Kaydedilemedi. Tarayıcının gizli penceresinde kayıt kapalı olabilir.");
      if (once) bildir("Ziyaret işareti kaldırıldı.", () => HESAP.ziyaretIsle(k, true, once)); else bildir("Ziyaret ettiklerine eklendi.");
    });
  }

  /* ——— Alt bilgideki logo: ekrana gelince bir kez çizilir ——— */
  const altLogo = $(".alt .zlogo");
  if (altLogo && "IntersectionObserver" in window) { const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { altLogo.classList.add("oynat"); io.disconnect(); } }, { threshold: 0.6 }); io.observe(altLogo); }

  /* ——— Haritayı bekleme ekranı: çerçeve yüklenince kalkar, internet yoksa ne olduğunu söyler ——— */
  function cerceveBekle(kutu, fr) {
    const y = $(".h-bekle p", kutu);
    if ("IntersectionObserver" in window) new IntersectionObserver((es) => kutu.classList.toggle("gorunur", es[es.length - 1].isIntersecting)).observe(kutu); else kutu.classList.add("gorunur");
    // İnternet yokken tarayıcının hata sayfası da "load" bildirir; çerçevede gerçekten bizim harita açıldıysa bekleme ekranı kalkar.
    const acildi = () => { try { return !!fr.contentDocument && !!fr.contentDocument.getElementById("app"); } catch (e) { return false; } };
    fr.addEventListener("load", () => { if (fr.getAttribute("src") && acildi()) kutu.classList.add("yuklendi"); });
    const durum = () => { y.textContent = navigator.onLine === false ? "İnternet bağlantın yok. Bağlantı gelince harita açılır." : "Harita hazırlanıyor…"; };
    addEventListener("offline", durum); addEventListener("online", () => { durum(); if (!kutu.classList.contains("yuklendi") && fr.getAttribute("src")) fr.src = fr.src; }); durum();
  }

  /* ——— Aşağı indikçe beliren kartlar ———
     Sayfa açıldığında ekranda olan her şey olduğu gibi görünür (ikinci bir belirme, titreme olmaz). Yalnızca ekranın altında kalan kartlar
     gizlenir; ziyaretçi oraya inince yumuşakça yükselip belirir. Gizleme ekran dışında yapıldığı için göze görünmez. */
  const gz = $$("[data-g]");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target; io.unobserve(el);
      el.classList.add("acil"); el.classList.remove("bekle");
      setTimeout(() => el.classList.remove("acil"), 1400);
    }), { rootMargin: "0px 0px -4% 0px", threshold: 0.04 });
    const alt = innerHeight * 0.98;
    gz.forEach((el) => { if (el.getBoundingClientRect().top > alt) { el.classList.add("bekle"); io.observe(el); } });
  }

  /* ——— Sayfa içi bağlantı şeridi (Ücretler ve Saatler) ——— */
  const capa = $(".capa");
  if (capa) {
    const ba = $$("a", capa), he = ba.map((a) => $(a.getAttribute("href")));
    // Konumlar kaydırma sırasında karede en çok bir kez okunur; sınıf yalnızca seçim değişince yazılır.
    let sira = -1, bekleyen = 0;
    const sec = () => { bekleyen = 0; let s = 0; he.forEach((h, i) => { if (h && h.getBoundingClientRect().top < innerHeight * 0.45) s = i; }); if (s !== sira) { sira = s; ba.forEach((a, i) => a.classList.toggle("secili", i === s)); capa.scrollTo({ left: ba[s].offsetLeft - (capa.clientWidth - ba[s].offsetWidth) / 2, behavior: "smooth" }); } };
    const iste = () => { if (!bekleyen) bekleyen = requestAnimationFrame(sec); };
    addEventListener("scroll", iste, { passive: true }); addEventListener("resize", iste, { passive: true }); iste();
  }

  /* ——— Gömülü harita uygulamasına komut: #kategori=… · #rota=r3 · #kayit=2 ——— */
  function haritaHash(fr, h) {
    try {
      const w = fr.contentWindow;
      if (w.location.hash === "#" + h) { w.location.hash = ""; setTimeout(() => { w.location.hash = h; }, 70); } else w.location.hash = h;
    } catch (e) { fr.src = fr.dataset.src + "#" + h; }
  }

  /* ——— Ana sayfa: kategori ve "Haritada başlat" düğmeleri aynı sayfadaki haritayı sürer ——— */
  function ana() {
    const kutu = $(".cerceve"), fr = $("iframe", kutu); let yuklu = false; cerceveBekle(kutu, fr);
    const yukle = (h) => { if (!yuklu) { fr.src = fr.dataset.src + (h ? "#" + h : ""); yuklu = true; } else if (h) haritaHash(fr, h); };
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting) && genis.matches) { yukle(""); io.disconnect(); } }, { rootMargin: "200px" });
      // Harita, sayfanın kendisi yüklenip tarayıcı boşa çıkınca başlar; böylece ilk açılışta kaydırma takılmaz. Kategoriye basan beklemez.
      const izle = () => (window.requestIdleCallback ? requestIdleCallback(() => io.observe(kutu), { timeout: 1500 }) : setTimeout(() => io.observe(kutu), 300));
      if (document.readyState === "complete") izle(); else addEventListener("load", izle, { once: true });
    }
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[data-hash]"); if (!a || !genis.matches) return; // telefonda bağlantı tam ekran harita sayfasına gider
      e.preventDefault(); yukle(a.dataset.hash);
      $$(".kat a, .yan-ic a[data-hash]").forEach((k) => k.classList.toggle("secili", k.dataset.hash === a.dataset.hash));
      if (a.closest(".yan")) { // Sol sütundan seçilince harita ekrana tam otursun (giriş animasyonu ölçümü kaydırmasın diye yerleşim konumu kullanılır)
        let y = 0; for (let el = kutu; el; el = el.offsetParent) y += el.offsetTop;
        scrollTo({ top: y - ust.offsetHeight - 14, behavior: "smooth" });
      } else $(".kat").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  /* ——— Yapı çizimi (kaynak/cizim/): ana sayfada ve durak sayfasında aynı ———
     Çizim katlara ayrılır: gök ve deniz, dalgalar, martılar, yapının içi, yapının ana çizgileri. Böylece dalga kımıldarken yapı her karede yeniden boyanmaz. Kutu ekrana girince çizgiler kendini çizer. */
  function cizimKutusu(kutu) {
    const gunIsigi = isikKur(kutu); let gorunur = !("IntersectionObserver" in window);
    const ciz = () => { if (gorunur && kutu.firstElementChild && !kutu.classList.contains("var")) { void kutu.offsetWidth; kutu.classList.add("var"); } };
    if (!gorunur) new IntersectionObserver((es) => { gorunur = es[es.length - 1].isIntersecting; kutu.classList.toggle("gor", gorunur); ciz(); }, { threshold: .25 }).observe(kutu);
    return (s) => {
      kutu.classList.remove("bos"); if (!kutu.classList.contains("geldi")) kutu.classList.remove("var"); kutu.innerHTML = s; const a = $(".bgn-svg", kutu), yp = a && $(".yp", a); if (!yp) return; gunIsigi(a);
      for (const [ad, sec] of [["k-dl", ".dl"], ["k-ks", ".ks"]]) { const q = $(sec, a); if (q) cizimKati(kutu, a, ad, q); }
      yapiKatlari(kutu, a, yp); ciz();
    };
  }
  const cizimKati = (kutu, a, ad, ...E) => { const y = a.cloneNode(false); y.classList.add(ad); y.append(...E); kutu.append(y); };
  const yapiKatlari = (kutu, a, yp) => { const isik = $$(".hl, .al", a), ana = yp.cloneNode(false); ana.append(...$$(".c2, .c1", yp)); cizimKati(kutu, a, "k-ic", yp); cizimKati(kutu, a, "k-ana", ana, ...isik); };

  /* Listelerdeki küçük çizimler (site/bugun.js durak.kucuk): ekrana yaklaşınca az çizgili küçük boyu iner. Durağın büyük çizimiyle aynı ışıkta ve aynı katlarda durur; sayfa geçişi (site/gecis.js) katları birbirine eşler. */
  function kucukCizimler() {
    const L = $$(".dk-kz"); if (!L.length) return;
    const doldur = (k) => fetch(k.dataset.k).then((y) => { if (!y.ok) throw new Error(y.status); return y.text(); }).then((s) => (k.firstElementChild ? gecisBitince : (is) => is())(() => {
      const yaz = isikKur(k); k.innerHTML = s.replace(/<style>.*?<\/style>/s, ""); const a = $(".bgn-svg", k), yp = $(".yp", a); a.classList.add("kb"); yaz(a); // biçimi site.css'te (.kb): dosyadaki biçim yalnızca resim olarak açılınca geçerlidir
      yapiKatlari(k, a, yp); k.classList.add("var", "geldi");
    })).catch(() => k.classList.add("bos"));
    if (!("IntersectionObserver" in window)) return L.forEach(doldur);
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); doldur(e.target); } }), { rootMargin: "500px 0px" }); L.forEach((k) => io.observe(k));
  }
  /* Geçiş oynarken taşınan çizimin parçaları sayfadan alınırsa tarayıcı geçişi keser; bu yüzden çizim değişecekse geçişin bitmesi beklenir */
  const gecisBitince = (is) => (window.ZR_GECIS ? ZR_GECIS.son : Promise.resolve()).then(is);

  /* Günün ışığı: çizim İstanbul'un o anki saatine göre sabah, gündüz, akşam ya da gece görünür (ZR_PLAN.isik). Renkler site.css'te, kutudaki data-isik'e bağlıdır; güneş gerçek yerine göre alçalır,
     gece ay o günkü evresiyle çıkar. Durak sayfasındaki dört düğme öteki saatleri gösterir; şimdiki saatin düğmesi canlı hâle döner. Yapının içini gösteren çizimde gök yoktur, ışık değişmez. */
  function isikKur(kutu) {
    const P = ZR_PLAN, dis = kutu.closest(".dk-gk") || kutu, B = $$(".dk-is button", dis); let a = null, gunes = null, sec = null, hepGece = false, simdiki = "";
    const ayYolu = (e, r) => { const x = Math.cos((e * Math.PI) / 180) * r, b = e < 180 ? 1 : 0; return `M0 ${-r}A${r} ${r} 0 0 ${b} 0 ${r}A${Math.abs(x).toFixed(2)} ${r} 0 0 ${x > 0 === !!b ? 0 : 1} 0 ${-r}z`; };
    const yaz = () => {
      const t = istanbul(), c = P.isik(t.gun, t.dk), ad = hepGece ? "gece" : sec || c.ad, yuk = sec ? { sabah: .3, gunduz: 1, aksam: .3, gece: -.2 }[ad] : c.yuk;
      if (simdiki !== c.ad) { simdiki = c.ad; B.forEach((b) => { const s = $("small", b); if (b.dataset.is !== c.ad) { if (s) s.remove(); } else if (!s) b.insertAdjacentHTML("beforeend", " <small>şimdi</small>"); }); }
      B.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.is === ad)));
      if (a ? !gunes : !B.length) return delete dis.dataset.isik; dis.dataset.isik = ad;
      if (gunes) { dis.style.setProperty("--gy", `${((1 - yuk) * gunes.yol).toFixed(1)}px`); $(".ay path", a).setAttribute("d", ayYolu(P.ay(t.gun, t.dk), 9)); }
    };
    B.forEach((b) => b.addEventListener("click", () => { sec = b.dataset.is === simdiki ? null : b.dataset.is; yaz(); }));
    setInterval(() => { if (!document.hidden) yaz(); }, 30000); document.addEventListener("visibilitychange", () => { if (!document.hidden) yaz(); }); yaz();
    return (svg) => {
      const pir = "gn-pir" + document.querySelectorAll(".pir").length; a = svg; gunes = null; const g = $(".gn:not(.hl, .al)", a), yer = $(".su", a) || $(".tp", a); hepGece = !!$(".yl", a);
      if (g && yer) {
        const k = g.getBBox(), x = k.x + k.width / 2, y = k.y + k.height / 2; gunes = { yol: Math.max(0, yer.getBBox().y - y) }; let r = 7, d = ""; const rast = () => (r = (r * 16807) % 2147483647) / 2147483647;
        for (let i = 0; i < 90; i++) { const u = rast() * 400 - 200, v = rast() * 125 - 165; if (Math.hypot(u - x, v - y) > 17) d += `M${u.toFixed(1)} ${v.toFixed(1)}h.01`; if (i === 64) d += "|"; }
        const [az, cok] = d.split("|");
        a.insertAdjacentHTML("afterbegin", `<defs><radialGradient id="${pir}"><stop offset="0" stop-color="var(--pir)" stop-opacity=".85"/><stop offset=".35" stop-color="var(--pir)" stop-opacity=".34"/><stop offset="1" stop-color="var(--pir)" stop-opacity="0"/></radialGradient></defs>${hepGece ? "" : `<g class="yz"><path d="${az}"/><path class="p" d="${cok}"/></g>`}<circle class="pir" cx="${x}" cy="${y}" r="62" fill="url(#${pir})"/>`);
        g.insertAdjacentHTML("afterend", `<g class="ay" transform="translate(${x} ${y})"><circle r="9"/><path/></g>`); a.classList.toggle("hep-gece", hepGece);
      }
      yaz();
    };
  }

  /* Dokununca canlanan çizim: bölümlerin sınırı düğmelerde durur (site/bugun.js durak.ciz, kaynak/cizim/bolum.js). Seçilen bölümün kopyası öne çıkar, gerisi solar, kısa yazısı açılır.
     Aynı bölüme ya da boş yere dokununca, Esc ile kapanır. */
  function bolumKur(kutu, metin) {
    const kok = kutu.closest(".dk-cz"), B = $$(".dk-bd button", kok), yazi = $(".dk-by", kok); if (!B.length) return;
    const NS = "http://www.w3.org/2000/svg", R = 1 / 6, el = (ad, o, ...E) => { const e = document.createElementNS(NS, ad); for (const k in o) e.setAttribute(k, o[k]); e.append(...E); return e; };
    const kat = (ad, ...E) => { const y = el("svg", { class: "bgn-svg " + ad, viewBox: "-112 -134 224 150", "aria-hidden": "true" }, ...E); kutu.append(y); return y; };
    const olcek = { transform: `scale(${R})` }, perde = el("path", { d: "M-900-300H900V300H-900z" }), hat = el("path", { class: "bl-u", ...olcek }), nokta = B.map((b) => { const [cx, cy] = b.dataset.n.split(" "); return el("circle", { cx, cy }); });
    kat("k-pr", perde); const on = kat("k-on"), ust = kat("k-nk", hat, ...nokta), tuval = document.createElement("canvas").getContext("2d");
    const yol = B.map((b) => new Path2D(b.dataset.y)); let P = null, secili = -1;
    const kutular = () => (P = P || B.map((b) => { const p = el("path", { d: b.dataset.y }); ust.append(p); const k = p.getBBox(); p.remove(); return k; }));
    /* öne çıkan kopya ilk seçimde kurulur: gölge, altın kenar ve bölümün sınırıyla kesilmiş çizim */
    let kes, golge, kenar;
    const kur = () => {
      const q = document.createElement("div"); q.innerHTML = metin; kes = el("path", { "clip-rule": "evenodd", ...olcek }); golge = el("path", { class: "bl-g", transform: `translate(1.4 2.2) scale(${R})` }); kenar = el("path", { class: "bl-k", ...olcek });
      on.append(el("defs", {}, el("clipPath", { id: "dk-kes" }, kes)), golge, kenar, el("g", { "clip-path": "url(#dk-kes)" }, ...$$(".yp, .hl, .al", q).filter((e) => !e.parentElement.closest(".yp"))));
    };
    const sec = (i) => {
      if (i === secili) i = -1; secili = i; hat.removeAttribute("d");
      B.forEach((b, n) => { b.setAttribute("aria-pressed", String(n === i)); nokta[n].classList.toggle("sec", n === i); }); [...yazi.children].forEach((p, n) => p.classList.toggle("sec", n === i + 1));
      kutu.classList.toggle("secili", i >= 0); on.classList.remove("ac"); if (i < 0) return;
      if (!kes) kur(); yazi.classList.add("acik"); const k = kutular()[i], d = B[i].dataset.y, x = (k.x + k.width / 2) * R, y = (k.y + k.height / 2) * R;
      for (const p of [kes, golge, kenar]) p.setAttribute("d", d);
      /* küçük bölüm daha çok büyür; büyüyünce resmin dışına taşacaksa içeri kayar */
      const b = 1 + Math.min(.28, 12 / (Math.max(k.width, k.height) * R)), yer = (orta, boy, az, cok) => { const y = (boy * R * b) / 2; return 2 * y > cok - az ? 0 : Math.max(0, az - orta + y) + Math.min(0, cok - orta - y); };
      on.style.setProperty("--bs", `translate(${(yer(x, k.width, -110, 110) / 2.24).toFixed(2)}%, ${(yer(y, k.height, -132, 14) / 1.5).toFixed(2)}%) scale(${b.toFixed(3)})`); on.style.transformOrigin = `${((x + 112) / 2.24).toFixed(1)}% ${((y + 134) / 1.5).toFixed(1)}%`;
      void on.getBoundingClientRect(); on.classList.add("ac");
      const s = B[i].parentElement; if (s.scrollWidth > s.clientWidth) s.scrollTo({ left: B[i].offsetLeft - (s.clientWidth - B[i].offsetWidth) / 2, behavior: "smooth" });
      const kr = kok.getBoundingClientRect(), a = Math.min(yazi.getBoundingClientRect().bottom - innerHeight + (innerWidth < 761 ? 140 : 24), kr.top - 80); if (a > 0) window.scrollBy({ top: a, behavior: "smooth" }); // yazı alttaki çubuğun arkasında kalmasın
    };
    /* dokunulan yer: önce içinde olduğu en küçük bölüm, yoksa parmağın yakınındaki */
    const bul = (e, pay) => {
      const r = ust.getBoundingClientRect(), o = 224 / r.width, x = ((e.clientX - r.left) * o - 112) / R, y = ((e.clientY - r.top) * o - 134) / R, K = kutular(), alan = (i) => K[i].width * K[i].height;
      const ic = yol.map((_, i) => i).filter((i) => tuval.isPointInPath(yol[i], x, y, "evenodd")).sort((a, b) => alan(a) - alan(b)); if (ic.length) return ic[0];
      for (let g = 4; g <= pay; g += 4) { tuval.lineWidth = (2 * g * o) / R; const i = yol.findIndex((p) => tuval.isPointInStroke(p, x, y)); if (i >= 0) return i; } return -1;
    };
    B.forEach((b, i) => b.addEventListener("click", () => sec(i)));
    kutu.addEventListener("click", (e) => { const i = bul(e, e.pointerType === "mouse" ? 4 : 20); if (i >= 0 || secili >= 0) sec(i < 0 ? secili : i); });
    kok.addEventListener("keydown", (e) => { if (e.key === "Escape" && secili >= 0) { e.stopPropagation(); sec(secili); } });
    let son = -1; const ustunde = (i) => { if (i === son) return; son = i; kutu.style.cursor = i < 0 ? "" : "pointer"; if (i < 0 || i === secili) hat.removeAttribute("d"); else hat.setAttribute("d", B[i].dataset.y); };
    kutu.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") ustunde(bul(e, 4)); }); kutu.addEventListener("pointerleave", () => ustunde(-1));
    kok.classList.add("hazir");
  }

  /* ——— Ana sayfa: "Bugün İstanbul'da" ———
     Güneş ve hangi günde olduğumuz burada hesaplanır (ZR_PLAN.gunes, İstanbul saati). Olaylar ve haftalık tatiller a/bugun.json'dan, yapıların çizimi a/cizim/ klasöründen
     bölüm yaklaşınca gelir (site/bugun.js). Bugüne düşen olay yoksa en yakın yıl dönümü gösterilir; oklarla bütün yıl gezilir. */
  function bugunKur() {
    const kok = $("#bugun"); if (!kok) return;
    const P = ZR_PLAN, [k1, k2, k3, k4] = $$("article", kok), kutu = $(".bgn-c", k1), svg = $("svg", k2), sakin = matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.hareket === "az";
    const ertesi = (g, n = 1) => new Date(Date.parse(g + "T12:00:00Z") + n * 864e5).toISOString().slice(0, 10), gunAd = (g) => P.GUN[P.gunNo(g)], S = (m) => P.saat(m);
    const uzun = (g, o) => new Date(g + "T12:00:00Z").toLocaleDateString("tr-TR", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric", ...o }), kalan = (m) => [m >= 60 && Math.floor(m / 60) + " saat", m % 60 && (m % 60) + " dakika", "var"].filter(Boolean).join(" ").replace(/ /g, "\u00a0");
    let V = null, simdi = istanbul(), i = 0, yarin = simdi.dk >= 17 * 60 ? 1 : 0; const C = new Map(), cizdir = cizimKutusu(kutu);

    /* Güneş: yay gün doğumundan batımına; geçen kısmı dolu çizgi. Ufkun altındayken saatin yanında durur. */
    function gunes() {
      const { gun, dk } = simdi, g = P.gunes(gun), y = P.gunes(ertesi(gun)), t = (dk - g.dogus) / (g.batis - g.dogus), gunduz = dk >= Math.round(g.dogus) && dk < Math.round(g.batis), gece = !gunduz && t > .5;
      const nk = (u) => [46 + 328 * u, 150 - 384 * u * (1 - u)], yay = (b) => Array.from({ length: 41 }, (_, n) => (n ? "L" : "M") + nk((b * n) / 40).map((v) => v.toFixed(1)).join(" ")).join(""), yer = gunduz ? nk(t) : [gece ? 330 : 90, 175];
      const uzar = y.batis - y.dogus > g.batis - g.dogus ? "uzuyor" : "kısalıyor", [h3, , alt, not] = $$("h3, svg, .bgn-m, .ince", k2), R = kok.dataset.ram.split(",");
      $(".yol", svg).setAttribute("d", yay(1)); $(".gd", svg).setAttribute("d", gunduz ? yay(t) : ""); const c = $("circle", svg); c.setAttribute("cx", yer[0].toFixed(1)); c.setAttribute("cy", yer[1].toFixed(1)); svg.classList.toggle("gece", !gunduz);
      const [a, b] = $$("text", svg); a.textContent = S(g.dogus); b.textContent = S(g.batis);
      h3.textContent = gunduz ? `Gün batımına ${kalan(Math.round(g.batis) - dk)}` : `Bugün gün ${gece ? "batımı: " + S(g.batis) : "doğumu: " + S(g.dogus)}`;
      alt.textContent = gunduz ? (dk < g.batis - 5 ? `Fotoğraf için yumuşak ışık: ${S(Math.max(dk, g.isik))}–${S(g.batis)}. ` : "") + `Günler ${uzar}.` : gece ? `Yarın gün doğumu ${S(y.dogus)}, gün batımı ${S(y.batis)}. Günler ${uzar}.` : `Gün batımı ${S(g.batis)}. Günler ${uzar}.`;
      if (gun >= R[0] && gun <= R[1]) not.innerHTML = `Güneşin hesabıdır, iftar vakti değildir. İftar saati <a href="${ZR_YER.ramazan}#imsakiye">imsakiyede</a>.`; else not.textContent = "Güneşin hesabıdır, namaz vakti değildir.";
    }

    /* Haftalık tatiller */
    function tatil() {
      const g = ertesi(simdi.gun, yarin), n = P.gunNo(g), L = V.k.filter((x) => x[3].includes(n)), say = P.GUN.map((_, m) => V.k.filter((x) => x[3].includes(m)).length), cok = say.indexOf(Math.max(...say)), ad = `${yarin ? "Yarın" : "Bugün"}, ${gunAd(g)}`, ozel = P.ozelGun(g);
      $(".bgn-e", k3).textContent = ad; $$(".bgn-t button", k3).forEach((b, m) => b.setAttribute("aria-pressed", m === yarin));
      const satir = (x) => `<li><a href="${x[1]}">${esc(x[0])}</a><span>${esc(x[2])}</span></li>`;
      $(".bgn-l", k3).innerHTML = ozel ? `<h3>${ozel === "bayram" ? "Bayramda saatler değişir" : "Yılbaşında saatler değişebilir"}</h3><p>${ozel === "bayram" ? "" : "1 Ocak’ta bazı saraylar kapalıdır. "}Gitmeden önce durağın kendisinden sor.</p>` : `<h3>${L.length ? L.length + " durak kapalı" : "Haftalık tatili olan durak yok"}</h3>${L.length ? `<ul>${L.slice(0, 4).map(satir).join("")}</ul>` : ""}${n === 5 ? "<p>Camiler cuma günü öğle vakti ibadete ayrılır; gezmek için başka bir saat seç.</p>" : ""}${n !== cok ? `<p>En çok durak ${P.GUN[cok]} kapanır: ${say[cok]} durak.</p>` : ""}${L.length > 4 ? `<button class="btn kucuk" type="button" aria-expanded="${!k4.hidden}" aria-controls="bgn-hepsi">${k4.hidden ? `${L.length} durağın hepsini gör` : "Listeyi kapat"}</button>` : `<a class="btn kucuk" href="${ZR_YER.ucret}">Bütün saatler</a>`}`;
      if (ozel || L.length <= 4) k4.hidden = true;
      const R = [...new Set(L.map((x) => x[2]))].map((r) => [r, L.filter((x) => x[2] === r)]).sort((a, b) => b[1].length - a[1].length);
      k4.innerHTML = `<h3>${ad}: kapalı duraklar</h3><div>${R.map(([r, l]) => `<section><h4>${esc(r)}</h4><ul>${l.map((x) => `<li><a href="${x[1]}">${esc(x[0])}</a></li>`).join("")}</ul></section>`).join("")}</div>`;
    }

    /* Olay: bugüne göre en yakın yıl dönümü kaç gün uzakta (geçmişse eksi) */
    const uzak = (o) => { const y = +simdi.gun.slice(0, 4), b = Date.parse(simdi.gun); return [y - 1, y, y + 1].map((n) => Math.round((Date.UTC(n, o[1] - 1, o[0]) - b) / 864e5)).sort((p, q) => Math.abs(p) - Math.abs(q))[0]; };
    const enYakin = () => V.o.map((o, n) => [Math.abs(uzak(o)) - (uzak(o) > 0 ? .5 : 0), n]).sort((p, q) => p[0] - q[0] || p[1] - q[1])[0][1];
    const tarih = (o) => uzun(`2000-${String(o[1]).padStart(2, "0")}-${String(o[0]).padStart(2, "0")}`, { year: undefined }) + " " + o[2];
    const cizim = (k) => { if (!C.has(k)) C.set(k, fetch(`${kok.dataset.cizim}${k}.svg?v=${V.c}`).then((y) => { if (!y.ok) throw new Error(y.status); return y.text(); }).catch((e) => { C.delete(k); throw e; })); return C.get(k); };
    function olay(n, once) {
      const L = V.o, o = L[(i = (n + L.length) % L.length)], f = uzak(o), yil = +simdi.gun.slice(0, 4) - o[2], yer = $(".bgn-yer", k1), kay = $(".bgn-s", k1);
      $(".bgn-e", k1).textContent = !f ? "Tarihte bugün" : f === 1 ? "Tarihte yarın" : f === -1 ? "Tarihte dün" : f > 0 ? `Yıl dönümüne ${f} gün var` : `Yıl dönümü ${-f} gün önceydi`;
      $("h3", k1).textContent = tarih(o); $(".bgn-m", k1).innerHTML = esc(o[4]) + (f ? "" : ` <b>Üzerinden tam ${yil.toLocaleString("tr-TR")} yıl geçti.</b>`);
      yer.hidden = !o[6]; yer.href = o[6]; yer.innerHTML = ic(/^\/durak/.test(o[6]) ? "pin" : "tram") + esc((o[7] ? "Yakınındaki durak: " : "") + o[5]); kay.hidden = false; kay.href = o[9]; kay.textContent = "Kaynak: " + o[8];
      $$(".bgn-n button", k1).forEach((b, m) => b.setAttribute("aria-label", `${m ? "Sonraki" : "Önceki"} olay: ${tarih(L[(i + (m ? 1 : -1) + L.length) % L.length])}`));
      const metin = $(".bgn-y", k1); if (!once) { metin.classList.remove("yeni"); void metin.offsetWidth; metin.classList.add("yeni"); }
      if (kutu.dataset.k !== o[3]) { kutu.dataset.k = o[3]; if (o[10]) { kutu.dataset.ck = o[10]; kutu.dataset.c = `${kok.dataset.cizim}${o[3]}.svg?v=${V.c}`; } else delete kutu.dataset.ck; cizim(o[3]).then((s) => { if (kutu.dataset.k === o[3]) cizdir(s); }).catch(() => { delete kutu.dataset.k; kutu.innerHTML = ""; kutu.classList.add("bos"); }); }
      cizim(L[(i + 1) % L.length][3]).catch(() => {}); // sonraki hazır beklesin
    }

    const gunYaz = () => { $(".bgn-gun", kok).textContent = `${uzun(simdi.gun)}, ${gunAd(simdi.gun)}`; $("a.yumusak", k1).hash = ["ocak", "subat", "mart", "nisan", "mayis", "haziran", "temmuz", "agustos", "eylul", "ekim", "kasim", "aralik"][+simdi.gun.slice(5, 7) - 1]; };
    gunYaz(); gunes();
    setInterval(() => { const y = istanbul(); if (document.hidden || (y.dk === simdi.dk && y.gun === simdi.gun)) return; const gun = y.gun !== simdi.gun; simdi = y; gunes(); if (gun) { yarin = 0; gunYaz(); if (V) { tatil(); olay(enYakin()); } } }, 5000);
    kok.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b || !V) return;
      if (b.dataset.bgn) { $(".bgn-y", k1).setAttribute("aria-live", "polite"); olay(i + +b.dataset.bgn); } // ekran okuyucu yalnızca ziyaretçinin geçtiği olayı okur
      else if (b.dataset.gun) { yarin = +b.dataset.gun; tatil(); }
      else if (b.getAttribute("aria-controls")) { k4.hidden = !k4.hidden; tatil(); $(".bgn-l button", k3).focus({ preventScroll: true }); if (!k4.hidden) k4.scrollIntoView({ behavior: sakin ? "auto" : "smooth", block: "nearest" }); }
    });
    const yukle = () => fetch(kok.dataset.veri).then((y) => { if (!y.ok) throw new Error(y.status); return y.json(); }).then((v) => { V = v; $(".bgn-n", k1).hidden = false; tatil(); olay(enYakin(), true); }).catch(() => kok.classList.add("yok"));
    if (!("IntersectionObserver" in window)) return yukle();
    acildi(() => { const io = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) { io.disconnect(); yukle(); } }, { rootMargin: "700px" }); io.observe(kok); }); // önce kapağın kendi resimleri insin
  }

  /* ——— Tarihte bugün: bugünün ya da sıradaki olay işaretlenir ——— */
  function tarihte() {
    const g = istanbul().gun.slice(5), L = $$("[data-ag]"), s = L.find((x) => x.dataset.ag >= g) || L[0], ayni = L.filter((x) => x.dataset.ag === s.dataset.ag), ay = $$(".bgn-ay a")[+g.slice(0, 2) - 1];
    ayni.forEach((x) => { x.classList.add("on"); $("h3", x).insertAdjacentHTML("beforeend", `<em>${x.dataset.ag === g ? "Bugün" : "Sıradaki"}</em>`); }); ay.setAttribute("aria-current", "true");
  }

  /* ——— Güzergâhlar: "Kaç saatin var?" ———
     Hesap site/simdi.js'te, duraklar a/simdi.json'da. Bölüm ekrana yaklaşınca yüklenir. Konum yalnızca "Bana yakın" düğmesiyle istenir, tarayıcıdan çıkmaz. */
  function simdiKur() {
    const kok = $("#kac-saat"); if (!kok) return;
    const durum = $(".sm-durum", kok), kutu = $(".sm-kartlar", kok), bes = (m) => Math.round(m / 5) * 5, S = (m) => ZR_PLAN.saat(bes(m)), sec = { saat: 2, yarin: false, az: false, ben: null }; let R = null, istek = null, L = [], ilk = 0, zaman = null;
    // Seçimler bu sayfanın geçmiş kaydında durur: haritadan geri dönünce aynı öneriler karşılar. Konum oraya yazılmaz.
    const hatirla = () => { try { history.replaceState({ ...history.state, sm: [sec.saat, sec.yarin, sec.az, ilk] }, ""); } catch (e) {} };
    const once = (history.state || {}).sm; if (Array.isArray(once)) { [sec.saat, sec.yarin, sec.az, ilk] = once; }
    const ertesi = (g) => new Date(Date.parse(g + "T12:00:00Z") + 864e5).toISOString().slice(0, 10);
    const gunAd = (g) => new Date(g + "T12:00:00Z").toLocaleDateString("tr-TR", { timeZone: "UTC", weekday: "long" }).toLocaleLowerCase("tr");
    const sureYaz = (m) => { const t = bes(m), s = Math.floor(t / 60), d = t % 60; return [s ? s + " saat" : "", d ? d + " dakika" : ""].filter(Boolean).join(" "); }; // tahmin olduğu için beş dakikaya yuvarlanır
    const kart = (o, i) => {
      const k = `durak=${o.sec.map((x) => x.d.k).join(".")}&gun=${zaman.gun}&cikis=${zaman.dk}`;
      return `<article class="kart sm-kart" style="--i:${i}"><header><a href="${esc(o.r.yol)}">${esc(o.r.ad)}</a><h3>${o.sec.length} durak, ${sureYaz(o.sure)}</h3></header>
<ol>${o.sec.map((x) => `<li${x.arac ? ' class="arac"' : ""}><time>${S(x.varis)}</time><span>${x.arac ? `<small>${ic("tram")}taşıtla</small>` : ""}<a href="${ZR_YER.kok}durak/${esc(x.d.s)}/">${esc(x.d.ad)}</a></span></li>`).join("")}</ol>
<footer><p>${ic("walk")}<span>${fmtD(o.yuru)} yürüyüş, bitiş ${S(o.bitis)}${sec.ben ? `<br>İlk durak sana yaklaşık ${fmtD(o.uzak)}` : ""}</span></p><a class="btn kucuk koyu" href="${ZR_YER.olustur}#${esc(k)}">Haritada aç</a></footer></article>`;
    };
    function ciz(sifirla = true) {
      if (!R) return;
      const t = istanbul(), yarin = { gun: ertesi(t.gun), dk: 600 }, sabah = { gun: t.gun, dk: 600 }, hesap = (z) => ZR_SIMDI.oner(R, { ...z, saat: sec.saat, az: sec.az, ben: sec.ben });
      if (sifirla) {
        if (sifirla !== "don") ilk = 0; let z = sec.yarin ? yarin : { gun: t.gun, dk: Math.min(1435, Math.ceil((t.dk + 1) / 5) * 5) }; L = hesap(z); let on = "";
        // Gece yarısından sonra ve sabah erkenden önce aynı günün 10.00'u denenir; akşam ise ertesi gün.
        if (!L.length && !sec.yarin) for (const s of t.dk < 600 ? [sabah, yarin] : [yarin]) { const y = hesap(s); if (y.length) { L = y; z = s; on = `Bu saatte yeterince açık durak yok; ${s === yarin ? "yarın" : "bugün"} için öneriyoruz. `; break; } }
        zaman = z; if (ilk >= L.length) ilk = 0;
        durum.textContent = L.length ? `${on}${z === yarin ? "Yarın" : "Bugün"}, ${gunAd(z.gun)} ${S(z.dk)} ile ${S(z.dk + sec.saat * 60)} arası:` : "Bu seçimle öneri çıkmadı. Süreyi uzat ya da “Az yürüyüş” seçimini kaldır.";
      }
      const g = L.slice(ilk, ilk + 3); kutu.innerHTML = g.map(kart).join(""); kutu.scrollLeft = 0; baska.hidden = L.length <= 3;
    }
    const baska = document.createElement("button"); baska.type = "button"; baska.className = "btn kucuk sm-baska"; baska.textContent = "Başka öneri"; baska.hidden = true; kutu.after(baska);
    baska.addEventListener("click", () => { ilk = ilk + 3 >= L.length ? 0 : ilk + 3; ciz(false); hatirla(); });
    const yukle = () => (istek = istek || fetch(ZR_YER.kok + "a/simdi.json", { cache: "no-cache" }).then((y) => { if (!y.ok) throw new Error(y.status); return y.json(); }).then((v) => { R = ZR_SIMDI.hazirla(v); ciz("don"); })
      .catch(() => { istek = null; durum.textContent = "Öneriler yüklenemedi. İnternetini denetleyip bir süre seç."; }));
    const isaret = (b, a) => b.setAttribute("aria-pressed", a);
    kok.addEventListener("click", (e) => {
      const b = e.target.closest(".sm-sec button"); if (!b) return;
      if (b.dataset.smSaat) { sec.saat = +b.dataset.smSaat; $$("[data-sm-saat]", kok).forEach((x) => isaret(x, x === b)); }
      else if ("smYarin" in b.dataset) isaret(b, (sec.yarin = !sec.yarin));
      else if ("smAz" in b.dataset) isaret(b, (sec.az = !sec.az));
      else if (sec.ben) { sec.ben = null; isaret(b, false); }
      else {
        b.disabled = true;
        konumAl((p) => {
          b.disabled = false;
          if (R && Math.min(...R.flatMap((r) => r.d.map((d) => olc(p, d.p)))) > 40000) return bildir("İstanbul’dan uzakta görünüyorsun; yakınlık hesaba katılmadı.");
          sec.ben = p; isaret(b, true); ciz();
        }, (m) => { b.disabled = false; bildir(m); });
        return;
      }
      R ? ciz() : yukle(); hatirla();
    });
    if (once) { $$("[data-sm-saat]", kok).forEach((x) => isaret(x, +x.dataset.smSaat === sec.saat)); $$("[data-sm-yarin]", kok).forEach((x) => isaret(x, sec.yarin)); $$("[data-sm-az]", kok).forEach((x) => isaret(x, sec.az)); }
    if ("IntersectionObserver" in window) { const io = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) { io.disconnect(); yukle(); } }, { rootMargin: "300px" }); io.observe(kok); } else yukle();
  }

  /* ——— Rota sayfası, "Grupla": buluşma mesajı. Yazılanlar siteye gönderilmez; paylaşma ekranı ya da pano kullanılır. ——— */
  function grupKur() {
    const f = $(".ek-grup"); if (!f || !veri) return;
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      const g = $("#gn-gun", f).value, s = $("#gn-saat", f).value, n = $("#gn-not", f).value.trim(), d = veri.duraklar[0];
      const gun = g ? new Date(g + "T12:00:00Z").toLocaleDateString("tr-TR", { timeZone: "UTC", day: "numeric", month: "long", weekday: "long" }) : "";
      const metin = [`${veri.ad}: ${veri.duraklar.length} durak, ${veri.sure}`, gun || s ? `Zaman: ${[gun, s].filter(Boolean).join(", ")}` : "", `Buluşma: ${f.dataset.grupNot}`, `https://www.google.com/maps/search/?api=1&query=${d.lat},${d.lng}`, n, `Rota: ${location.origin + location.pathname}`].filter(Boolean).join("\n");
      if (navigator.share && dokunmatik) { try { await navigator.share({ text: metin }); return; } catch (h) { if (h.name === "AbortError") return; } }
      try { await navigator.clipboard.writeText(metin); bildir("Mesaj kopyalandı. Gruba yapıştırabilirsin."); } catch (h) { prompt("Gruba gönderilecek mesaj:", metin); }
    });
  }
  document.addEventListener("click", (e) => { if (e.target.closest("[data-yazdir]")) print(); });

  /* ——— Rota oluştur: tam sayfa harita ——— */
  function olustur() {
    const fr = $(".tam iframe"); cerceveBekle($(".tam"), fr);
    fr.src = fr.dataset.src + location.hash;
    addEventListener("hashchange", () => haritaHash(fr, location.hash.slice(1)));
  }

  /* ——— Ortak harita kurulumu ——— */
  // Haritalar sokak haritasıyla açılır. Ziyaretçi düğmeyle uydu görüntüsüne geçerse bu tercih saklanır (harita uygulamasıyla ortak anahtar).
  const KATMAN = "zr.katman.2", UYDU_K = "Uydu görüntüsü: Esri, Maxar, Earthstar Geographics", SOKAK_K = '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> katkıda bulunanlar';
  const KARO = { maxZoom: 19, updateWhenZooming: false }; // yakınlaşma sürerken ara ölçeklerin karoları istenmez
  function haritaKur(host, ipucuMetni, dugme, kaynak, ilkUydu) { // ilkUydu: ziyaretçi seçim yapmadıysa uyduyla açılır
    const map = L.map(host, { zoomControl: false, attributionControl: false, scrollWheelZoom: false, dragging: !dokunmatik, touchZoom: true, minZoom: 10, maxZoom: 19, zoomSnap: 0.5, maxBounds: [[40.85, 28.6], [41.25, 29.35]], maxBoundsViscosity: 0.6 });
    L.control.zoom({ position: "bottomright", zoomInTitle: "Yakınlaştır", zoomOutTitle: "Uzaklaştır" }).addTo(map);
    const sokak = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { ...KARO, referrerPolicy: "strict-origin-when-cross-origin" });
    const uydu = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", KARO);
    const uyduAd = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}", { ...KARO, zIndex: 2 });
    function katman(a, sakla) {
      if (a) { map.removeLayer(sokak); uydu.addTo(map); uyduAd.addTo(map); } else { map.removeLayer(uydu); map.removeLayer(uyduAd); sokak.addTo(map); }
      host.classList.toggle("uydu", a);
      if (dugme) { dugme.setAttribute("aria-pressed", a); dugme.lastElementChild.textContent = a ? "Harita" : "Uydu"; dugme.title = a ? "Sokak haritasına geç" : "Uydu görüntüsüne geç"; }
      if (kaynak) kaynak.innerHTML = a ? UYDU_K : SOKAK_K;
      if (sakla) try { localStorage.setItem(KATMAN, a ? "uydu" : "sokak"); } catch (e) {}
    }
    let ilk = !!ilkUydu; try { const k = localStorage.getItem(KATMAN); if (k) ilk = k === "uydu"; } catch (e) {}
    katman(ilk);
    if (dugme) dugme.addEventListener("click", () => katman(!map.hasLayer(uydu), true));
    // Bilgisayarda fare tekerleği sayfayı kaydırır; haritaya bir kez tıklanınca yakınlaştırmaya geçer.
    map.on("click", () => map.scrollWheelZoom.enable()); host.addEventListener("mouseleave", () => map.scrollWheelZoom.disable());
    // Kutu genişleyip daralınca (sol sütun açılıp kapanınca, pencere büyüyünce) harita yeni boyuta oturur.
    if ("ResizeObserver" in window) { let rt; new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(() => map.invalidateSize({ pan: false }), 140); }).observe(host); }
    // Telefonda tek parmak sayfayı kaydırır, harita iki parmakla oynar.
    if (dokunmatik) {
      const ip = document.createElement("div"); ip.className = "h-ipucu"; ip.textContent = ipucuMetni; host.appendChild(ip); let t;
      host.addEventListener("touchmove", (e) => { if (e.touches.length === 1 && !map.dragging.enabled()) { ip.classList.add("gor"); clearTimeout(t); t = setTimeout(() => ip.classList.remove("gor"), 1400); } else ip.classList.remove("gor"); }, { passive: true });
    }
    return { map };
  }
  // "Büyüt": harita kartı bütün ekranı kaplar; aynı düğme ya da Esc küçültür.
  function buyutKur(kart, dugme, map, sigdir) {
    const yap = (a) => {
      kart.classList.toggle("buyuk", a); dugme.setAttribute("aria-pressed", a); dugme.innerHTML = ic(a ? "kucult" : "buyut") + `<span>${a ? "Küçült" : "Büyüt"}</span>`;
      document.documentElement.style.overflow = a ? "hidden" : "";
      if (dokunmatik) map.dragging[a ? "enable" : "disable"]();
      setTimeout(() => { map.invalidateSize(); sigdir(); }, 60);
    };
    dugme.addEventListener("click", () => yap(!kart.classList.contains("buyuk")));
    addEventListener("keydown", (e) => { if (e.key === "Escape" && kart.classList.contains("buyuk")) yap(false); });
    return yap;
  }
  const imk = (sinif, yazi, stil) => L.divIcon({ className: "imk " + sinif, html: `<span${stil ? ` style="${stil}"` : ""}>${yazi}</span>`, iconSize: [0, 0] });
  function konumAl(tamam, hata) {
    if (!navigator.geolocation) return hata("Bu tarayıcı konum özelliğini desteklemiyor.");
    navigator.geolocation.getCurrentPosition((p) => tamam([p.coords.latitude, p.coords.longitude], p.coords.accuracy), (e) => hata(e.code === 1 ? "Konum izni verilmedi. Tarayıcının adres çubuğundaki izinlerden açabilirsin." : "Konum alınamadı. Açık havada ya da konum servisi açıkken yeniden dene."), { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
  }

  /* ——— Bugün kapalı olan duraklar ———
     Durağın saat notunda bugünün adı ile "kapalı" aynı parçada geçiyorsa ("Pazartesi kapalı", "cuma turistik ziyarete kapalı") o parça
     kartta belirginleşir ve durak listesinin üstünde kısa bir not çıkar. Yeni bilgi üretilmez; yalnızca sayfadaki not öne alınır.
     Gün İstanbul saatine göre belirlenir. */
  function bugunKapali(toplam) {
    let gun; try { gun = new Intl.DateTimeFormat("tr-TR", { weekday: "long", timeZone: "Europe/Istanbul" }).format(new Date()).toLocaleLowerCase("tr-TR"); } catch (e) { return; }
    const harf = "a-zçğıöşüâîû", re = new RegExp("(^|[^" + harf + "])" + gun + "(?![" + harf + "])"), kapali = [];
    $$(".durak").forEach((k) => {
      const s = k.querySelector(".durak-s span"); if (!s) return;
      const par = s.textContent.split(" · "), i = par.findIndex((p) => { const kucuk = p.toLocaleLowerCase("tr-TR"); return kucuk.includes("kapalı") && re.test(kucuk); });
      if (i < 0) return;
      const r = document.createElement("em"); r.className = "bugun-r"; r.textContent = "Bugün"; s.textContent = ""; s.append(r, " ");
      par.forEach((p, j) => { if (j) s.append(" · "); if (j === i) { const b = document.createElement("strong"); b.className = "bugun-p"; b.textContent = p; s.append(b); } else s.append(p); });
      k.classList.add("bugun-k"); kapali.push(+k.id.replace("durak-", ""));
    });
    const not = $("#bugun-not"); if (!not || !kapali.length) return;
    const p = not.querySelector("p"), b = document.createElement("strong"); b.textContent = "Bugün " + gun + ".";
    p.append(b, " Bu rotadaki " + (kapali.length === toplam ? "durakların" : kapali.length + " durağın") + " saat notunda bugün için “kapalı” yazıyor: ");
    kapali.forEach((no, j) => { const a = document.createElement("a"); a.href = "#durak-" + no; a.textContent = no + ". durak"; if (j) p.append(", "); p.append(a); });
    p.append(". Saatler değişebilir; gitmeden önce doğrula.");
    not.hidden = false;
  }

  /* Süreli uyarı ("30 Aralık'a kadar kapalı") günü geçince kendiliğinden kalkar. */
  const simdi = istanbul();
  $$("[data-son]").forEach((el) => { if (el.dataset.son && el.dataset.son < simdi.gun) el.hidden = true; });
  // Süreli duyuru ve bağlantı (Ramazan) yalnızca kendi günlerinde görünür.
  $$("[data-bas]").forEach((el) => { el.hidden = simdi.gun < el.dataset.bas || simdi.gun > el.dataset.son; });

  /* ——— Durak sayfası: durağın çizimi, harita, "şu an açık mı" ve paylaşma ——— */
  function durakSayfasi() {
    const kutu = $(".dk-ciz"); // çizim inmezse başlık tek sütuna döner
    if (kutu) { const cizdir = cizimKutusu(kutu), G = window.ZR_GECIS, koy = (s) => { cizdir(s); bolumKur(kutu, s); };
      // Listeden geçişle gelindiyse (site/gecis.js) çizim kendini baştan çizmez, hazır durur
      if (G && G.veri && G.veri.b) kutu.classList.add("geldi");
      if (G && G.veri && G.veri.m && !$(".bgn-svg", kutu)) { kutu.classList.add("var"); koy(G.veri.m); }
      else fetch(kutu.dataset.ciz).then((y) => { if (!y.ok) throw new Error(y.status); return y.text(); }).then((s) => gecisBitince(() => koy(s))).catch(() => { const h = kutu.closest(".dk-res"); kutu.closest(".dk-cz").hidden = true; if (h) h.classList.remove("dk-res"); }); }
    $$(".dk-ol li").forEach((x) => { if (x.dataset.ag === simdi.gun.slice(5)) { x.className = "dk-bugun"; $("time", x).insertAdjacentHTML("afterend", "<em>Bugün yıl dönümü</em>"); } });
    const hepsi = $("[data-hepsi]"), yan = $$(".dk-ol .dk-yan"); // uzun listede (Ayasofya) yan olaylar düğmeyle açılır
    if (hepsi && yan.length) {
      const ol = yan[0].parentElement; ol.classList.add("kisa"); hepsi.textContent = `${yan.length} olay daha`; hepsi.hidden = false;
      hepsi.addEventListener("click", () => { ol.classList.remove("kisa"); hepsi.hidden = true; yan[0].tabIndex = -1; yan[0].focus({ preventScroll: true }); });
    }
    const D = veri, yer = [D.lat, D.lng], saat = $("#saat"), s = ZR_PLAN.simdi({ saat: saat.dataset.saat, kural: saat.dataset.kural }, simdi.gun, simdi.dk);
    if (s) $$(".dk-simdi").forEach((satir) => { satir.innerHTML = `<i></i>${esc(s.t)}`; satir.classList.add(s.tur); satir.hidden = false; }); // çizimli sayfada telefonda başlıkta da durur
    const { map } = haritaKur($("#harita"), "Haritayı kaydırmak için iki parmağını kullan ya da “Büyüt”e dokun", $('[data-h="uydu"]'), $("#h-kaynak"));
    const ortala = () => map.setView(yer, D.yak ? 16 : 17, { animate: false });
    ortala(); buyutKur($("#harita-kart"), $('[data-h="buyut"]'), map, ortala);
    if (D.yak) L.circle(yer, { radius: 130, className: "dk-cevre", interactive: false }).addTo(map);
    // Aynı yerdeki iki durağın işareti üst üste binmesin: çok yakındakiler yalnızca listede kalır.
    D.yakin.forEach((y) => { if (olc(yer, [y.lat, y.lng]) > 12) L.marker([y.lat, y.lng], { icon: imk("kucuk", ""), title: y.ad }).addTo(map).bindTooltip(y.ad, { direction: "top", offset: [0, -6] }).on("click", () => { location.href = y.u; }); });
    L.marker(yer, { icon: imk("sec", D.n), title: D.ad, zIndexOffset: 500 }).addTo(map);
    $("[data-durak-paylas]").addEventListener("click", async () => {
      const url = location.origin + location.pathname;
      if (navigator.share && dokunmatik) { try { await navigator.share({ title: D.ad + " · Ziyaret Rehberim", url }); return; } catch (e) { if (e.name === "AbortError") return; } }
      try { await navigator.clipboard.writeText(url); bildir("Durağın bağlantısı kopyalandı."); } catch (e) { prompt("Durağın bağlantısı:", url); }
    });
  }

  /* ——— Rota sayfası: geniş harita, numaralı duraklar, sokaklardan yürüyüş yolu ve dönüş tarifi ——— */
  function rotaSayfa() {
    const R = veri, DU = R.duraklar, n = DU.length, host = $("#harita"), kart = $("#harita-kart");
    bugunKapali(n);
    const { map } = haritaKur(host, "Haritayı kaydırmak için iki parmağını kullan ya da “Büyüt”e dokun", $('[data-h="uydu"]'), $("#h-kaynak"));
    const pts = DU.map((d) => [d.lat, d.lng]), sinir = L.latLngBounds(pts).pad(0.14);
    // Rotada uzak ilçelerden (Sarıyer, Şile, Silivri…) durak varsa haritanın gezilebilen alanı onları da kapsar.
    map.setMaxBounds(L.latLngBounds([[40.85, 28.6], [41.25, 29.35]]).extend(sinir.pad(0.2)));
    map.fitBounds(sinir);
    const cizgi = L.layerGroup().addTo(map);
    const isaret = DU.map((d) => {
      const m = L.marker([d.lat, d.lng], { icon: imk("", d.n), title: d.n + ". " + d.ad, riseOnHover: true, zIndexOffset: 400 - d.n }).addTo(map);
      m.bindPopup(`<b>${d.n}. ${esc(d.ad)}${d.hon ? " " + esc(d.hon) : ""}</b>${d.tur ? esc(d.tur) + " · " : ""}<a href="#durak-${d.n}">Açıklamayı oku</a>`, { offset: [0, -12], closeButton: false, maxWidth: 240 });
      m.on("popupopen", () => sec(d.n)); return m;
    });
    const gidilen = () => { const o = HESAP.ziyaretler(); isaret.forEach((m, i) => { const el = m.getElement(); if (el) el.classList.toggle("gidildi", !!o[DU[i].k]); }); };
    if (HESAP) { gidilen(); HESAP.dinle(gidilen); }
    function sec(no) { isaret.forEach((m, i) => { const el = m.getElement(); if (el) el.classList.toggle("sec", DU[i].n === no); }); }

    // Aralar: taşıtla geçilenler noktalı çizgi; yürünenler sokak yolu gelince dolu çizgi.
    // Sokak yolu beklenirken düz çizgi çizilmez; kuş uçuşu kesik çizgi yalnızca yol alınamazsa görünür.
    const tasit = new Set(R.tasit), ara = [];
    for (let k = 0; k < n - 1; k++) ara.push({ tasit: tasit.has(k), d: olc(pts[k], pts[k + 1]), pts: null, adim: null });
    const kosular = []; let bas = 0, bekle = true;
    for (let k = 0; k < n; k++) if (k === n - 1 || tasit.has(k)) { if (k > bas) kosular.push([bas, k]); bas = k + 1; }
    function ciz() {
      cizgi.clearLayers();
      ara.forEach((a, k) => {
        if (a.tasit) L.polyline([pts[k], pts[k + 1]], { className: "yl-tasit", interactive: false }).addTo(cizgi);
        else if (a.pts) { L.polyline(a.pts, { className: "yl-kasa", interactive: false }).addTo(cizgi); L.polyline(a.pts, { className: "yl-ana", interactive: false }).addTo(cizgi); }
        else if (!bekle) L.polyline([pts[k], pts[k + 1]], { className: "yl-kesik", interactive: false }).addTo(cizgi);
      });
    }
    ciz();

    const durum = $("#tarif-durum"), tarif = $("#tarif"), hYol = $("#h-yol");
    // Yürüyüş mesafesi sayfada tek sayıdır: başlıktaki bilgi satırı ile haritanın altındaki satır aynı sayıyı gösterir.
    // Sokak yolu ölçülünce ikisi de ölçülen sayıyı yazar; ölçülemezse ikisi de sayfadaki kayıtlı sayıyı (R.km) gösterir.
    const hapKm = $(".rota-bas .hap[data-yuru]"), hapYazi = hapKm && [...hapKm.childNodes].find((x) => x.nodeType === 3);
    function tarifYaz() {
      const yuru = ara.filter((a) => !a.tasit), sokakli = yuru.length && yuru.every((a) => a.pts);
      const top = yuru.reduce((s, a) => s + (a.pts ? a.d : a.d * 1.3), 0), km = sokakli || !R.km ? fmtD(top) : R.km;
      hYol.textContent = (sokakli ? "Yürüyüş yolu sokaklardan · " : "Yürüyüş yaklaşık · ") + km + (tasit.size ? " + " + tasit.size + " taşıt geçişi" : "");
      if (sokakli && hapYazi) hapYazi.nodeValue = km + " yürüyüş";
      tarif.innerHTML = ara.map((a, k) => {
        const b = DU[k + 1], bas2 = `<span class="ar"><span class="no">${DU[k].n}</span>${ic("fwd")}<span class="no">${b.n}</span></span><span class="ad">${esc(b.ad)}</span>`;
        if (a.tasit) return `<details><summary>${bas2}<small>taşıtla · ${fmtD(a.d)}</small>${ic("down")}</summary><ol><li>${ic("tram")}<span>Bu iki durak arası uzun; tramvay, metro ya da vapurla geçilir. Hangi hattı kullanacağını <a href="${R.ulasim}">Ulaşım</a> sayfası gösterir.</span></li></ol></details>`;
        const d = a.pts ? a.d : a.d * 1.3, adim = a.adim && a.adim.length ? a.adim : null;
        return `<details><summary>${bas2}<small>${d < 15 ? "aynı yerde" : fmtD(d) + " · " + fmtDk(dkYuru(d))}</small>${ic("down")}</summary><ol>${adim ? adim.map((s) => `<li>${ic(s.k)}<span>${esc(s.t)}</span><small>${s.d >= 10 ? fmtD(s.d) : ""}</small></li>`).join("") : `<li>${ic("walk")}<span>${d < 15 ? "Bir önceki durakla aynı yerde." : a.pts ? "Kısa bir yürüyüş; durak hemen yakında." : "Sokak tarifi alınamadı. Mesafe kuş uçuşu ölçüden tahmin edildi."}</span></li>`}</ol></details>`;
      }).join("");
    }
    // Sokak yolu sitede saklıdır (kaynak/yol.js). Sitede olmayan bir bacak sunucudan alınırsa 30 gün bu cihazda tutulur; her açılışta yeniden sorulmaz.
    const ozet = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); };
    // Anahtardaki sayı, yol hesabının kuralı değişince artırılır (2: aynı avludaki duraklar doğrudan bağlanır); eski ve süresi dolmuş kayıtlar silinir.
    const CK = "zr.yolc.2." + R.id + ".";
    try { for (let i = localStorage.length - 1; i >= 0; i--) { const k = localStorage.key(i); if (!k || !k.startsWith("zr.yolc.")) continue; const t = k.startsWith("zr.yolc.2.") && +(/^\{"t":(\d+)/.exec(localStorage.getItem(k)) || [])[1]; if (!t || Date.now() - t > 30 * 864e5) localStorage.removeItem(k); } } catch (e) {}
    const saklaAl = (k) => { try { const v = JSON.parse(localStorage.getItem(CK + k) || "null"); if (v && Date.now() - v.t < 30 * 864e5) return v.l; } catch (e) {} return null; };
    const saklaYaz = (k, l) => { try { localStorage.setItem(CK + k, JSON.stringify({ t: Date.now(), l: l.map((x) => ({ d: Math.round(x.d), pts: x.pts.map((p) => [+p[0].toFixed(5), +p[1].toFixed(5)]), adim: x.adim })) })); } catch (e) {} };
    async function yolGetir() {
      if (!YOL || !kosular.length) { durum.hidden = true; bekle = false; ciz(); return tarifYaz(); }
      await YOL.yukle(); // hazır rotanın yolu sitede saklı
      durum.hidden = false; durum.className = "tarif-durum bekle"; durum.textContent = "Sokak sokak yürüyüş yolu hazırlanıyor…";
      const son = await Promise.allSettled(kosular.map(async ([a, b]) => {
        const p = pts.slice(a, b + 1), k = ozet(YOL.anahtar(p)); let l = (YOL.hazir(p) || {}).legs || saklaAl(k);
        if (!l) { l = (await YOL.yol(p)).legs; saklaYaz(k, l); }
        l.forEach((x, i) => { Object.assign(ara[a + i], { d: x.d, pts: x.pts, adim: x.adim }); });
      }));
      bekle = false; ciz(); tarifYaz();
      if (son.some((s) => s.status === "rejected")) {
        durum.className = "tarif-durum"; durum.innerHTML = `Sokak tarifi şu an alınamadı; haritadaki kesik çizgi durakları kuş uçuşu birleştirir. <button class="btn kucuk" type="button" id="yol-yeniden">Yeniden dene</button>`;
        $("#yol-yeniden").addEventListener("click", yolGetir);
      } else durum.hidden = true;
    }
    tarifYaz(); const yolIsi = yolGetir();

    // Rotayı belge (PDF) olarak indirme: kaynak/belge.js, düğmeye ilk basışta yüklenir. Sokak yolu geliyorsa beklenir, alınamazsa düz çizgi çizilir.
    let belgeJs = null;
    document.addEventListener("click", async (e) => {
      if (!e.target.closest("[data-belge]")) return;
      try { await (belgeJs ||= new Promise((ok, no) => { const s = document.createElement("script"); s.src = "/a/belge.js"; s.onload = ok; s.onerror = no; document.head.append(s); })); }
      catch (err) { belgeJs = null; return bildir("Belge aracı yüklenemedi. Bağlantını kontrol edip yeniden dene."); }
      ZR_BELGE.ac({ ad: R.ad, hazirla: async () => {
        await yolIsi; const yuru = ara.filter((a) => !a.tasit), sokakli = yuru.every((a) => a.pts), top = yuru.reduce((s, a) => s + a.d, 0);
        return { ad: R.ad, rid: R.id, keys: DU.map((d) => d.k), url: "https://ziyaretrehberim.com" + location.pathname, ara: ara.map((a) => ({ tasit: a.tasit, d: a.pts || a.tasit ? a.d : a.d * 1.3, pts: a.pts })), kmYazi: (sokakli || !R.km ? fmtD(top) : R.km) + " yürüyüş", sureYazi: R.sure };
      } });
    });

    // Düğmeler: büyüt, uydu, konum
    const bKonum = $('[data-h="konum"]'), buyut = buyutKur(kart, $('[data-h="buyut"]'), map, () => map.fitBounds(sinir));
    let ben, benC;
    bKonum.addEventListener("click", () => {
      bKonum.disabled = true;
      konumAl((p, hassas) => {
        bKonum.disabled = false;
        if (ben) { ben.setLatLng(p); benC.setLatLng(p).setRadius(Math.min(hassas || 30, 400)); } else { benC = L.circle(p, { radius: Math.min(hassas || 30, 400), color: "#2F6FED", weight: 1, fillOpacity: 0.12, interactive: false }).addTo(map); ben = L.marker(p, { icon: imk("ben", ""), interactive: false, keyboard: false, zIndexOffset: 900 }).addTo(map); }
        map.flyToBounds(L.latLngBounds(pts.concat([p])).pad(0.12), { duration: 0.8 });
        bildir("Konumun haritada mavi noktayla gösteriliyor. Konum bu sayfadan dışarı çıkmaz.");
      }, (m) => { bKonum.disabled = false; bildir(m); });
    });

    // Durak kartı ↔ harita
    document.addEventListener("click", (e) => {
      const g = e.target.closest("[data-goster]");
      if (g) {
        const i = DU.findIndex((d) => d.n === +g.dataset.goster); if (i < 0) return;
        kart.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(() => { map.flyTo(pts[i], Math.max(map.getZoom(), 17), { duration: 0.8 }); isaret[i].openPopup(); }, 350);
        return;
      }
      const a = e.target.closest('.leaflet-popup a[href^="#durak-"]');
      if (a) {
        if (kart.classList.contains("buyuk")) buyut(false);
        const h = $(a.getAttribute("href")); if (h) { $$(".durak.vurgu").forEach((x) => x.classList.remove("vurgu")); h.classList.add("vurgu"); h.classList.remove("bekle"); }
      }
    });
  }

  /* ——— Ulaşım: "Neredesin, nereye gideceksin?" sorusuna tek cevap ———
     Hesap site/ulasim.js içinde. Haritada yalnızca seçilen yol görünür: bir kez kendini çizer, taşıtın adı üstünde ilerler, sonra durur. */
  function ulasim() {
    const HAT = veri.hat, ROT = veri.rotalar, YER = veri.yerler, U = ZR_ULASIM.kur(HAT);
    const { map } = haritaKur($("#harita"), "Haritayı kaydırmak için iki parmağını kullan", $('[data-h="uydu"]'), $("#h-kaynak"), true);
    map.setMaxBounds([[40.7, 28.3], [41.45, 29.6]]);
    const kat = L.layerGroup().addTo(map), sonuc = $("#o-sonuc"), devam = $("#o-devam"), perde = $("#o-perde"), tekrar = $("#o-tekrar"), ara = $("#o-ara"), oneri = $("#o-liste"), bKonum = $("#o-konum");
    const az = () => matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.hareket === "az";
    let bas = { ad: YER[0][0], p: [YER[0][1], YER[0][2]] }, rota = null, yollar = [], secili = 0, kare = 0, sinir = null;
    map.setView(bas.p, 13, { animate: false });
    const m1 = (a) => a.kod === "M1A" && a.ortak.includes("M1B") || a.kod === "M1B" && a.ortak.includes("M1A");
    const kodlar = (a) => (m1(a) ? ["M1"] : HAT[a.kod].tur === "vapur" ? ["Vapur"] : [a.kod, ...a.ortak]);
    const rozet = (a) => kodlar(a).map((k) => `<span class="hatr" style="--hc:${HAT[a.kod].renk}">${esc(k)}</span>`).join(" ");
    const binE = (a) => (m1(a) ? "M1 metrosuna" : a.ortak.length ? `${[a.kod, ...a.ortak].join(" ya da ")} ${{ otobus: "otobüsüne", metro: "metrosuna", tren: "trenine" }[HAT[a.kod].tur] || "hattına"}` : HAT[a.kod].e);
    const yonu = (a) => (m1(a) && a.yon > 0 ? "Atatürk Havalimanı ya da Kirazlı" : a.uc);
    // "Eminönü durağından", "Üsküdar iskelesinden", "Taksim istasyonunda"
    const durak = (ad, a, ek) => { const v = HAT[a.kod].tur, isk = / İskelesi$/.test(ad); return `<b>${esc(ad.replace(/ İskelesi$/, ""))}</b> ` + (isk ? (ek ? "iskelesinde" : "iskelesinden") : (v === "metro" || v === "tren" || v === "funikuler") ? (ek ? "istasyonunda" : "istasyonundan") : ek ? "durağında" : "durağından"); };
    const yurE = (ad, b) => `<b>${esc(ad.replace(/ İskelesi$/, ""))}</b> ` + (/ İskelesi$/.test(ad) ? "iskelesine" : ["metro", "tren", "funikuler"].includes(HAT[b.kod].tur) ? "istasyonuna" : "durağına");
    const binisler = (y) => y.adim.filter((a) => a.tur === "bin");
    const yuruTop = (y) => y.adim.reduce((n, a) => n + (a.tur === "bin" ? 0 : a.dk), 0);

    function cumle(y) {
      const l = binisler(y);
      return l.map((a, i) => `<p>${l.length > 1 ? `<i>${i + 1}</i>` : ""}<span>${i ? "Sonra " : ""}${durak(a.a, a)} <strong>${esc(binE(a))}</strong> bin, ${durak(a.b, a, 1)} in.</span></p>`).join("");
    }
    function adimlar(y) {
      return y.adim.map((a, i) => {
        const bas2 = a.tur === "bin"
          ? `${rozet(a)}<span>${durak(a.a, a)} bin, ${durak(a.b, a, 1)} in.<small>${esc(yonu(a))} yönü · ${a.n} durak · yaklaşık ${a.dk} dk</small></span>`
          : `${ic("walk")}<span>${a.tur === "son" ? `Rotanın ilk durağına yürü: <b>${esc(rota.ilk)}</b>` : `${yurE(a.ad, y.adim[i + 1])} yürü`}<small>${fmtD(a.d)} · yaklaşık ${a.dk} dk</small></span>`;
        return `<li><button type="button" data-adim="${i}">${bas2}</button></li>`;
      }).join("");
    }
    const notlar = (y) => {
      const l = [], tur = binisler(y).map((a) => a.kod);
      if (tur.includes("Haliç vapuru")) l.push("Haliç vapuru yaklaşık saatte bir kalkar; saatini gitmeden önce Şehir Hatları’ndan öğren.");
      if (simdi.dk < 345) l.push("Şu an gece. Metro, tramvay ve vapurların çoğu 06.00 dolaylarında başlar.");
      return l.map((t) => `<p class="ov-not">${ic("clock")}<span>${esc(t)}</span></p>`).join("");
    };
    const duzMetin = (h) => { const e = document.createElement("div"); e.innerHTML = h.replace(/<small>/g, " (").replace(/<\/small>/g, ")"); return e.textContent.replace(/\s+/g, " ").trim(); };
    const metin = (y) => `${bas.ad} → ${rota.ad}\n` + (y.yuru ? `Yürüyerek yaklaşık ${fmtDk(y.dk)} (${fmtD(y.d)}).` : `Yaklaşık ${fmtDk(y.dk)}\n` + [...devam.querySelectorAll(".ov-adim li")].map((li, i) => `${i + 1}. ${y.adim[i].tur === "bin" ? HAT[y.adim[i].kod].ad + ": " : ""}${duzMetin(li.querySelector("span:last-child").innerHTML)}`).join("\n")) + `\n${location.origin + location.pathname}#rota=${rota.id}`;

    function yaz() {
      if (!rota) return;
      const y = yollar[secili], hd = `${rota.lat},${rota.lng}`, bp = bas.p.map((x) => x.toFixed(5)).join(",");
      const secenek = yollar.length > 1 ? `<div class="ov-sec" role="group" aria-label="Seçenekler">${yollar.map((s, i) => `<button type="button" data-yol="${i}" aria-pressed="${i === secili}"><b>${binisler(s).map((a) => kodlar(a)[0]).join(" + ")}</b><small>${fmtDk(s.dk)} · ${s.aktarma ? s.aktarma + " aktarma" : "aktarmasız"} · ${yuruTop(s)} dk yürüyüş</small></button>`).join("")}</div>` : "";
      const govde = y.yuru
        ? `<div class="ov-cumle"><p><span>Araca gerek yok. <b>${esc(rota.ilk)}</b> yürüyerek yaklaşık <strong>${fmtDk(y.dk)}</strong> (${fmtD(y.d)}).</span></p></div>`
        : `<div class="ov-cumle">${cumle(y)}</div><p class="ov-ozet"><b>Yaklaşık ${fmtDk(y.dk)}</b><span>${y.aktarma ? y.aktarma + " aktarma" : "Aktarmasız"}</span><span>${yuruTop(y)} dk yürüyüş</span></p>${y.uzak ? `<p class="ov-not">${ic("bilgi")}<span>Yakınında bu ağdan bir durak yok. Önce ${esc(y.adim[0].ad || binisler(y)[0].a)} durağına ulaş.</span></p>` : ""}${notlar(y)}`;
      sonuc.innerHTML = `<div class="ov"><p class="ov-bas">${esc(bas.ad)}<i aria-hidden="true">${ic("fwd")}</i><span class="gizli">noktasından</span>${esc(rota.ad)}</p>${govde}${secenek}</div>`;
      devam.innerHTML = `<div class="ov">${y.yuru ? "" : `<ol class="ov-adim">${adimlar(y)}</ol>`}<div class="dugmeler ov-is"><button class="btn kucuk koyu" type="button" data-cikti="paylas">${ic("paylas")}${dokunmatik && navigator.share ? "Paylaş" : "Tarifi kopyala"}</button><button class="btn kucuk" type="button" data-cikti="yazdir">Yazdır</button><a class="btn kucuk" href="https://www.google.com/maps/dir/?api=1&amp;origin=${bas.konum ? "" : bp}&amp;destination=${hd}&amp;travelmode=transit" target="_blank" rel="noopener">Google Haritalar${ic("ext")}</a><a class="btn kucuk" href="https://maps.apple.com/?${bas.konum ? "" : `saddr=${bp}&amp;`}daddr=${hd}&amp;dirflg=r" target="_blank" rel="noopener">Apple Haritalar${ic("ext")}</a><a class="btn kucuk" href="${rota.yol}">Rotanın sayfası${ic("fwd")}</a></div>
        <p class="ince">Süre, bekleme payıyla kaba bir tahmindir. Canlı sefer bilgisi değildir; hat ve saatler değişebilir.</p></div>`;
    }

    const etiket = (sinif, html, p, z) => L.marker(p, { icon: L.divIcon({ className: "ov-et " + sinif, html: `<span>${html}</span>`, iconSize: [0, 0] }), interactive: false, keyboard: false, zIndexOffset: z || 600 });
    let etiketler = [];
    // Etiketler haritanın kenarından taşmaz; üst üste binerse aradaki aktarmanın yalnızca hat adı kalır.
    function duzenle() {
      const k = $("#harita").getBoundingClientRect(), kutu = [], l = etiketler.map((m) => m.getElement()).filter(Boolean).map((e) => e.firstElementChild);
      l.forEach((e) => { e.style.setProperty("--kay", "0px"); e.classList.remove("dar"); });
      [...new Set([l[0], l[l.length - 1], ...l])].forEach((e) => {
        if (!e) return; let r = e.getBoundingClientRect();
        if (kutu.some((o) => r.left < o.right + 4 && r.right > o.left - 4 && r.top < o.bottom + 4 && r.bottom > o.top - 4) && e.querySelector("b")) { e.classList.add("dar"); r = e.getBoundingClientRect(); }
        const kay = Math.max(0, k.left + 8 - r.left) + Math.min(0, k.right - 8 - r.right); if (Math.abs(kay) < r.width) e.style.setProperty("--kay", kay + "px");
        kutu.push(e.getBoundingClientRect());
      });
    }
    map.on("moveend zoomend", duzenle);
    // Yol, harita ekrana girince çizilmeye başlar (telefonda harita cevabın altındadır).
    let gorunur = !("IntersectionObserver" in window); if (!gorunur) new IntersectionObserver((e) => { gorunur = e[e.length - 1].isIntersecting; }, { threshold: 0.35 }).observe($("#harita"));
    function isaretle(i) { devam.querySelectorAll("[data-adim]").forEach((b) => b.classList.toggle("on", +b.dataset.adim === i)); }
    function ciz(oynat) {
      cancelAnimationFrame(kare); kat.clearLayers(); etiketler = []; isaretle(-1);
      const y = yollar[secili], parca = y.yuru ? [{ tur: "son", cizgi: y.cizgi, dk: y.dk }] : y.adim, hedef = [rota.lat, rota.lng];
      sinir = L.latLngBounds([bas.p, hedef]); for (const a of parca) a.cizgi.forEach((p) => sinir.extend(p));
      const sigdir = (h) => { const d = map.getSize().x < 560, o = { paddingTopLeft: [d ? 34 : 70, 74], paddingBottomRight: [d ? 34 : 70, 46], maxZoom: 16 }; h ? map.flyToBounds(sinir, { ...o, duration: 0.8 }) : map.fitBounds(sinir, { ...o, animate: false }); };
      L.marker(bas.p, { icon: imk("ben", ""), interactive: false, keyboard: false, zIndexOffset: 500 }).addTo(kat);
      L.marker(hedef, { icon: imk("sec", rota.no), title: rota.ilk, zIndexOffset: 700 }).addTo(kat);
      // Her bölümün çizgisi, uzunluğu ve ekranda alacağı süre
      const B = parca.map((a) => {
        const bin = a.tur === "bin", renk = bin ? HAT[a.kod].renk : "#fff", l = a.cizgi, kum = [0]; for (let i = 1; i < l.length; i++) kum.push(kum[i - 1] + olc(l[i - 1], l[i]));
        const hatlar = bin ? [L.polyline([], { className: "ov-kasa", interactive: false }), L.polyline([], { className: "ov-hat", color: renk, interactive: false })] : [L.polyline([], { className: "ov-yaya-k", interactive: false }), L.polyline([], { className: "ov-yaya", interactive: false })];
        hatlar.forEach((h) => h.addTo(kat));
        return { a, bin, l, kum, boy: kum[kum.length - 1], hatlar, ms: bin ? Math.min(3200, 1300 + a.dk * 55) : Math.min(1100, 450 + a.dk * 40) };
      });
      const kes = (b, u) => { const h = b.boy * u, o = [b.l[0]]; for (let i = 1; i < b.l.length; i++) { if (b.kum[i] <= h) { o.push(b.l[i]); continue; } const k = (h - b.kum[i - 1]) / (b.kum[i] - b.kum[i - 1] || 1); o.push([b.l[i - 1][0] + (b.l[i][0] - b.l[i - 1][0]) * k, b.l[i - 1][1] + (b.l[i][1] - b.l[i - 1][1]) * k]); break; } return o; };
      const son = B.filter((b) => b.bin).pop();
      const adEt = (ad) => esc(ad.replace(/ İskelesi$/, " iskelesi"));
      // Aktarmada yalnızca yeni binilen yer yazılır; "İn" etiketi son durakta çıkar ve varış işaretinin öbür yanında durur.
      const basla = (b) => { if (b.bin) etiketler.push(etiket("bin", `<b style="--hc:${HAT[b.a.kod].renk}">${esc(kodlar(b.a)[0])}</b><em>Bin: ${adEt(b.a.a)}</em>`, b.a.ap, 800).addTo(kat)); duzenle(); };
      const bitir = (b) => { if (b === son) etiketler.push(etiket(hedef[0] < b.a.bp[0] ? "in ust-y" : "in", `<em>İn: ${adEt(b.a.b)}</em>`, b.a.bp, 790).addTo(kat)); duzenle(); };
      if (!oynat || az()) { sigdir(false); B.forEach((b) => { b.hatlar.forEach((h) => h.setLatLngs(b.l)); basla(b); bitir(b); }); tekrar.hidden = az(); return; }
      sigdir(true); tekrar.hidden = true;
      const tasit = etiket("tasit", "", bas.p, 900); let i = 0, t0 = 0;
      const adim = (t) => {
        if (!t0) { if (gorunur) t0 = t + 850; kare = requestAnimationFrame(adim); return; } // önce harita yerine oturur
        if (t < t0) { kare = requestAnimationFrame(adim); return; }
        const b = B[i], u = Math.min(1, (t - t0) / b.ms), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
        if (!b.on) { b.on = true; basla(b); isaretle(y.yuru ? -1 : i); tasit.addTo(kat); const el = tasit.getElement().firstElementChild; el.innerHTML = b.bin ? esc(kodlar(b.a)[0]) : ic("walk"); el.style.setProperty("--hc", b.bin ? HAT[b.a.kod].renk : "#1F3B64"); }
        const p = kes(b, e); b.hatlar.forEach((h) => h.setLatLngs(p)); tasit.setLatLng(p[p.length - 1]);
        if (u >= 1) { bitir(b); i++; t0 = t + 160; if (i >= B.length) { tasit.remove(); isaretle(-1); tekrar.hidden = false; return; } }
        kare = requestAnimationFrame(adim);
      };
      kare = requestAnimationFrame(adim);
    }

    function goster(kaydir) {
      if (!rota) { kat.clearLayers(); L.marker(bas.p, { icon: imk("ben", ""), interactive: false, keyboard: false }).addTo(kat); map.setView(bas.p, 13, { animate: false }); return; }
      yollar = U.yollar(bas.p, [rota.lat, rota.lng]); secili = 0; perde.hidden = true; yaz(); ciz(true);
      if (kaydir && (innerWidth < 901 || $("#o-cevap").getBoundingClientRect().top > innerHeight - 520)) $("#o-cevap").scrollIntoView({ behavior: az() ? "auto" : "smooth", block: "start" });
    }
    function rotaSec(id, kaydir) {
      rota = ROT.find((r) => r.id === id) || rota; if (!rota) return;
      $$("[data-rota]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.rota === rota.id)); goster(kaydir);
    }
    function basSec(b) {
      bas = b; $$("[data-yer]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.yer === b.ad)); bKonum.setAttribute("aria-pressed", !!b.konum); oneriKapat();
      $("#o-bas").textContent = b.ad; if (!$$("[data-yer]").some((x) => x.dataset.yer === b.ad)) ara.value = b.konum ? "" : b.ad; else ara.value = "";
      goster(false);
    }
    $("#oneri").addEventListener("click", (e) => {
      const t = e.target.closest("[data-rota],[data-yer],[data-yol],[data-adim],[data-cikti]"); if (!t) return; const d = t.dataset;
      if (d.rota) return rotaSec(d.rota, true);
      if (d.yer) { const y = YER.find((x) => x[0] === d.yer); return basSec({ ad: y[0], p: [y[1], y[2]] }); }
      if (d.yol) { secili = +d.yol; yaz(); return ciz(true); }
      if (d.adim) { if (tekrar.hidden && !az()) ciz(false); isaretle(+d.adim); const a = yollar[secili].adim[+d.adim]; map.flyToBounds(L.latLngBounds(a.cizgi).pad(0.25), { duration: az() ? 0 : 0.7, maxZoom: 17 }); return; }
      if (d.cikti === "yazdir") { document.documentElement.classList.add("ov-yazdir"); map.invalidateSize({ pan: false }); ciz(false); setTimeout(() => print(), 700); return; }
      const m = metin(yollar[secili]);
      if (navigator.share && dokunmatik) return navigator.share({ title: "Yol tarifi · Ziyaret Rehberim", text: m }).catch(() => {});
      navigator.clipboard.writeText(m).then(() => bildir("Yol tarifi kopyalandı."), () => prompt("Yol tarifi:", m));
    });
    addEventListener("afterprint", () => { const k = document.documentElement.classList; if (!k.contains("ov-yazdir")) return; k.remove("ov-yazdir"); map.invalidateSize({ pan: false }); ciz(false); });
    tekrar.addEventListener("click", () => ciz(true));

    // Durak arama: yazdıkça ağdaki duraklar çıkar
    const sade = (s) => s.toLocaleLowerCase("tr").replace(/[âîûçğıöşü]/g, (c) => "aiucgiosu"["âîûçğıöşü".indexOf(c)]), LISTE = [];
    for (const y of YER) LISTE.push({ ad: y[0], p: [y[1], y[2]], k: [], s: sade(y[0]) });
    for (const d of U.duraklar) { const v = LISTE.find((x) => x.ad === d.ad && olc(x.p, d.p) < 700); if (v) { if (!v.k.includes(d.kod)) v.k.push(d.kod); } else LISTE.push({ ad: d.ad, p: d.p, k: [d.kod], s: sade(d.ad) }); }
    let bulunan = [], im = -1;
    function oneriKapat() { oneri.hidden = true; ara.setAttribute("aria-expanded", "false"); ara.removeAttribute("aria-activedescendant"); im = -1; }
    function oneriYaz() {
      const q = sade(ara.value.trim()); if (!q) return oneriKapat();
      bulunan = LISTE.filter((x) => x.s.includes(q)).sort((a, b) => a.s.indexOf(q) - b.s.indexOf(q) || a.s.length - b.s.length).slice(0, 7); im = bulunan.length ? 0 : -1;
      oneri.innerHTML = bulunan.length ? bulunan.map((x, i) => `<li role="option" id="o-l${i}" data-i="${i}" aria-selected="${i === im}"><b>${esc(x.ad)}</b><small>${esc(x.k.slice(0, 4).join(" · "))}</small></li>`).join("") : '<li class="yok">Bu adla durak bulunamadı. Yakındaki bir semti ya da istasyonu dene.</li>';
      oneri.hidden = false; ara.setAttribute("aria-expanded", "true"); if (im === 0) ara.setAttribute("aria-activedescendant", "o-l0");
    }
    const al = (i) => { const x = bulunan[i]; if (x) { basSec({ ad: x.ad, p: x.p }); ara.blur(); } };
    ara.addEventListener("input", oneriYaz); ara.addEventListener("focus", () => ara.select());
    ara.addEventListener("keydown", (e) => {
      if (e.key === "Escape") return oneriKapat(); if (e.key === "Enter") { e.preventDefault(); return al(im); }
      if ((e.key !== "ArrowDown" && e.key !== "ArrowUp") || oneri.hidden || !bulunan.length) return;
      e.preventDefault(); im = (im + (e.key === "ArrowDown" ? 1 : -1) + bulunan.length) % bulunan.length; [...oneri.children].forEach((li, i) => li.setAttribute("aria-selected", i === im)); ara.setAttribute("aria-activedescendant", "o-l" + im);
    });
    ara.addEventListener("blur", () => setTimeout(oneriKapat, 150));
    oneri.addEventListener("pointerdown", (e) => { const li = e.target.closest("[data-i]"); if (li) { e.preventDefault(); al(+li.dataset.i); } });
    bKonum.addEventListener("click", () => {
      const durum = $("#o-durum"); bKonum.disabled = true; durum.textContent = "Konumun alınıyor…";
      konumAl((p) => {
        bKonum.disabled = false;
        if (olc(p, [41.02, 28.96]) > 60000) { durum.textContent = "Şu an İstanbul’dan uzaktasın. Varacağın yeri seç, oradan tarif edelim."; return; }
        durum.textContent = ""; basSec({ ad: "Konumun", p, konum: true });
      }, (m) => { bKonum.disabled = false; durum.textContent = m + " Bulunduğun yeri yazarak da seçebilirsin."; });
    });
    const karma = () => { const h = /^#rota=(r\d+)$/.exec(location.hash); if (!h || !ROT.some((r) => r.id === h[1])) return false; $("#oneri").scrollIntoView({ block: "start" }); rotaSec(h[1]); return true; };
    addEventListener("hashchange", karma);
    if (!karma()) goster();
  }

  /* ——— Kayıtlı rotalar listesi (Rotalarım ve Hesabım) ——— */
  // Rota bağlantısı yalnızca durak anahtarlarını taşır; konum ve ad yer almaz. Harita uygulaması bağlantıyı "#durak=" ile açar.
  async function paylas(ad, keys) {
    const url = location.origin + ZR_YER.olustur + "#durak=" + keys.join(".");
    if (navigator.share && dokunmatik) { try { await navigator.share({ title: ad + " · Ziyaret Rehberim", url }); return; } catch (e) { if (e.name === "AbortError") return; } }
    try { await navigator.clipboard.writeText(url); bildir("Rota bağlantısı kopyalandı."); } catch (e) { prompt("Rota bağlantısı:", url); }
  }
  function kayitListesi(el) {
    function ciz() {
      const l = HESAP.rotalar();
      if (!l.length) { el.innerHTML = `<div class="bos"><span class="menu-sim">${ic("mark")}</span><b>Henüz kayıtlı rotan yok</b><p>Haritada bir rota kur, “Kaydet”e dokun; burada görünür. Kaydetmek için giriş gerekmez.</p><div class="dugmeler"><a class="btn altin" href="${ZR_YER.olustur}">${ic("rota")}Rota oluştur</a><a class="btn" href="${ZR_YER.guz}">Hazır rotalar</a></div></div>`; return; }
      el.innerHTML = `<div class="kayitlar">${l.map((r, i) => {
        const t = r.t ? new Date(r.t).toLocaleDateString("tr-TR", { day: "numeric", month: "long" }) : "";
        const eksik = r.keys.filter((k) => ZR_KALKAN[k]).map((k) => ZR_KALKAN[k]); // rehberden kaldırılmış duraklar adıyla söylenir
        const parca = [r.keys.length - eksik.length + " durak", r.km ? String(+(+r.km).toFixed(1)).replace(".", ",") + " km" + (r.sokak ? "" : " (tahmini)") : "", r.start && r.start.label ? "başlangıç: " + r.start.label : "", t].filter(Boolean);
        return `<article class="kayit" style="--i:${i}"><span class="menu-sim">${ic("rota")}</span><div><b>${esc(r.name)}</b><small>${esc(parca.join(" · "))}</small>${eksik.length ? `<small class="kayit-eksik">Artık rehberde yok: ${esc(eksik.join(", "))}</small>` : ""}</div><div class="dugmeler"><a class="btn kucuk koyu" href="${ZR_YER.olustur}#kayit=${i}">Haritada aç</a><button class="btn kucuk" type="button" data-paylas="${i}">${ic("paylas")}Paylaş</button><button class="btn kucuk" type="button" data-sil="${i}">${ic("trash")}Sil</button></div></article>`;
      }).join("")}</div>`;
    }
    el.addEventListener("click", (e) => {
      const p = e.target.closest("[data-paylas]");
      if (p) { const r = HESAP.rotalar()[+p.dataset.paylas]; if (r) paylas(r.name, r.keys); return; }
      const b = e.target.closest("[data-sil]"); if (!b) return;
      const once = HESAP.rotalar(), l = once.slice(), r = l.splice(+b.dataset.sil, 1)[0]; if (!r) return;
      HESAP.rotalariYaz(l); bildir(`“${r.name}” silindi.`, () => HESAP.rotalariYaz(once));
    });
    HESAP.dinle(ciz); ciz();
  }

  /* ——— Hesabım › Görünüm ———
     Giriş yapan ziyaretçi sitenin ve haritanın görünümünü kendine göre ayarlar: sayı rozetlerinin rengi, zemin deseni, rota çizgisinin rengi ve
     biçimi, harita işaretlerinin biçimi, hareket. Seçim anında uygulanır; kaydı ve uygulaması kaynak/hesap.js içindedir. */
  const G_AD = {
    rozet: ["Sayı rozetleri", { altin: "Altın", lacivert: "Lacivert", zumrut: "Zümrüt", gul: "Gül", gumus: "Gümüş" }],
    desen: ["Arka plan deseni", { yildiz: "Selçuklu yıldızı", semse: "Şemse (Osmanlı)", yok: "Desensiz" }],
    cizgi: ["Rota çizgisinin rengi", { varsayilan: "Varsayılan", altin: "Altın", turkuaz: "Turkuaz", gul: "Gül", yesil: "Yeşil" }],
    stil: ["Rota çizgisinin biçimi", { nokta: "Akan noktalar", kesik: "Akan çizgiler", duz: "Düz çizgi" }],
    isaret: ["Harita işaretleri", { karisik: "Konum işareti", daire: "Yuvarlak" }],
    hareket: ["Hareket", { acik: "Açık", az: "Azaltılmış" }],
  };
  const G_CIZGI = { varsayilan: ["#FFE08A", "#0E1B2E", "#0E1B2E"], altin: ["#F5C451", "#0E1B2E", "#0E1B2E"], turkuaz: ["#22C3D6", "#0B2A3A", "#fff"], gul: ["#E4577F", "#fff", "#fff"], yesil: ["#2FAE72", "#fff", "#fff"] };
  const G_YOL = "M4 25C12 25 13 9 21 9s9 16 17 16", G_IGNE = "M0 14.6C0 14.6-7.4 6.6-7.4.3a7.4 7.4 0 0 1 14.8 0C7.4 6.6 0 14.6 0 14.6z";
  function gOrnek(g, v, sec) {
    if (g === "rozet") return `<span class="g-on"><span class="no" data-rozet="${v}">1</span></span>`;
    if (g === "desen") return `<span class="g-on do-${v}"></span>`;
    if (g === "cizgi") { const c = G_CIZGI[v]; return `<span class="g-on uydu"><svg viewBox="0 0 42 34" aria-hidden="true"><path d="${G_YOL}" fill="none" stroke="${c[1]}" stroke-width="7" stroke-linecap="round"/><path d="${G_YOL}" fill="none" stroke="${c[0]}" stroke-width="3.4" stroke-linecap="round"/><path d="${G_YOL}" fill="none" stroke="${c[2]}" stroke-width="2" stroke-linecap="round" stroke-dasharray=".1 7"/></svg></span>`; }
    if (g === "stil") { const c = G_CIZGI[sec.cizgi]; return `<span class="g-on uydu"><svg viewBox="0 0 42 34" aria-hidden="true"><path d="${G_YOL}" fill="none" stroke="${c[1]}" stroke-width="7" stroke-linecap="round"/><path d="${G_YOL}" fill="none" stroke="${c[0]}" stroke-width="3.4" stroke-linecap="round"/>${v === "duz" ? "" : `<path class="g-akis" d="${G_YOL}" fill="none" stroke="${c[2]}" stroke-width="2" stroke-linecap="round" stroke-dasharray="${v === "kesik" ? "4 6" : ".1 7"}"/>`}</svg></span>`; }
    if (g === "isaret") { const igne = (x, r) => `<g transform="translate(${x} 13)"><path d="${G_IGNE}" fill="${r}" stroke="#fff" stroke-width="1.4"/><circle cy=".4" r="2.7" fill="#fff"/></g>`, daire = (x, r) => `<circle cx="${x}" cy="17" r="6.6" fill="${r}" stroke="#fff" stroke-width="1.4"/><ellipse cx="${x - 2.4}" cy="13.8" rx="2.8" ry="1.3" transform="rotate(-34 ${x - 2.4} 13.8)" fill="#fff" fill-opacity=".6"/>`;
      return `<span class="g-on uydu"><svg viewBox="0 0 42 34" aria-hidden="true">${v === "daire" ? daire(13, "#fff") + daire(29, "#1F3B64") : igne(13, "#fff") + igne(29, "#1F3B64")}</svg></span>`; }
    return `<span class="g-on">${ic(v === "az" ? "basla" : "spark")}</span>`;
  }
  function gorunumHtml() {
    const sec = HESAP.gorunum();
    return `<div class="kart gorunum" id="gorunum"><p class="ince" style="margin-top:0">Seçimin anında uygulanır ve bu cihazda saklanır; çıkış yapınca site varsayılan görünümüne döner.</p>
${Object.keys(G_AD).map((g) => `<fieldset class="g-grup"><legend>${G_AD[g][0]}</legend><div class="g-sec">${HESAP.G_SEC[g].map((v) => `<button class="g-s" type="button" data-g="${g}" data-v="${v}" aria-pressed="${sec[g] === v}">${gOrnek(g, v, sec)}<b>${G_AD[g][1][v]}</b></button>`).join("")}</div></fieldset>`).join("")}
<div class="dugmeler" style="margin-top:20px"><a class="btn kucuk yumusak" href="${ZR_YER.olustur}">${ic("rota")}Haritada gör</a><button class="btn kucuk" type="button" data-is="g-sifirla">Varsayılana dön</button></div></div>`;
  }

  /* ——— Hesabım ——— */
  // Rotaların hesaba eşitlenmesi (kaynak/esitle.js) açıksa durumunu tek satırda yazar; kapalıysa hiçbir şey yazmaz.
  const ESIT = globalThis.ZR_ESITLE || null;
  const esitSatir = () => (ESIT ? `<p class="ince esit" data-esit role="status">${esc(ESIT.yazi())}</p>` : "");
  if (ESIT) ESIT.dinle(() => $$("[data-esit]").forEach((e) => { const y = ESIT.yazi(); if (e.textContent !== y) e.textContent = y; }));
  function hesabim() {
    const kok = $("#hesap-kok"), pro = $("#hesap"), gYer = $("#gorunum-yer"), guvYer = $("#guvenlik-yer");
    let sek = location.hash === "#kayit" ? "kayit" : "giris", mesaj = "";
    // WordPress.com ile giriş (hesap.js, WP bölümü): açıksa asıl giriş yolu odur; bu cihazda eski hesap varsa onun girişi katlanmış olarak kalır.
    const WPG = HESAP.wp && HESAP.wp.acik() ? HESAP.wp : null; let wpBekle = !!(WPG && WPG.bekliyor()), wpHata = "", silOnay = 0;
    // E-posta ve şifreyle üyelik (hesap.js, Firebase bölümü): açıksa asıl yol odur; WordPress.com ile giriş altta ikinci seçenek olarak kalır.
    const FBG = HESAP.fb && HESAP.fb.acik() ? HESAP.fb : null; let fbBilgi = "";
    const wpDugme = () => (wpBekle ? '<p class="tamam" role="status">Girişin tamamlanıyor…</p>' : `${wpHata ? `<div class="hata" role="alert" style="margin-bottom:14px">${esc(wpHata)}</div>` : ""}<div class="dugmeler"><button class="btn${FBG ? "" : " koyu"}" type="button" data-is="wp">${ic("user")}WordPress.com ile giriş yap</button></div>`);
    const eskiGiris = () => (HESAP.cihazHesabiVar() ? `<details class="katla"><summary>${ic("fwd")}Bu cihazdaki eski hesabımla gir</summary><form class="form" data-form="giris" novalidate>
<div class="alan"><label for="h-ad">Kullanıcı adı</label><input id="h-ad" name="ad" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="24" required></div>
<div class="alan"><label for="h-sifre">Şifre</label><input id="h-sifre" name="sifre" type="password" autocomplete="current-password" required></div>
<div class="hata" role="alert" hidden></div>
<button class="btn" type="submit">Giriş yap</button></form></details>` : "");
    function fbGirisHtml(mis) {
      const k = sek === "kayit", u = sek === "unut";
      const eposta = (id, oto) => `<div class="alan"><label for="${id}">E-posta adresi</label><input id="${id}" name="eposta" type="email" autocomplete="${oto}" inputmode="email" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="120" required></div>`;
      const ust = u ? `<h2>Şifremi unuttum</h2><p class="giris-y">E-posta adresini yaz. Bu adrese kayıtlı bir hesap varsa şifreni yenilemen için bir bağlantı göndeririz.</p>
<form class="form" data-form="fb-unut" novalidate>${eposta("f-eposta", "email")}<div class="hata" role="alert" hidden></div><button class="btn koyu" type="submit">Yenileme bağlantısı gönder</button></form>
<p class="ince" style="margin-top:14px"><button class="baglanti" type="button" data-sek="giris">Giriş ekranına dön</button></p>`
        : `<div class="sekmeler" data-s="${k ? "kayit" : "giris"}" role="tablist"><button type="button" role="tab" aria-selected="${!k}" data-sek="giris">Giriş yap</button><button type="button" role="tab" aria-selected="${k}" data-sek="kayit">Üye ol</button></div>
<form class="form" data-form="${k ? "fb-kayit" : "fb-giris"}" novalidate>
${k ? '<div class="alan"><label for="f-ad">Adın</label><input id="f-ad" name="ad" autocomplete="name" maxlength="60" required><small>Sitede “Giriş yap” yazısının yerinde bu ad görünür.</small></div>' : ""}
${eposta("f-eposta", k ? "email" : "username")}
<div class="alan"><label for="f-sifre">Şifre</label><input id="f-sifre" name="sifre" type="password" autocomplete="${k ? "new-password" : "current-password"}" required>${k ? "<small>En az 8 karakter.</small>" : ""}</div>
${k ? '<div class="alan"><label for="f-sifre2">Şifre (tekrar)</label><input id="f-sifre2" name="sifre2" type="password" autocomplete="new-password" required></div>' : ""}
<div class="hata" role="alert" hidden></div>
${k ? "" : '<div class="dugmeler" data-dogrula hidden style="margin:0 0 12px"><button class="btn kucuk" type="button" data-is="fb-tekrar">Doğrulama e-postasını yeniden gönder</button></div>'}
<button class="btn koyu" type="submit">${k ? "Üye ol" : "Giriş yap"}</button>
${k ? "" : '<p class="ince" style="margin:12px 0 0"><button class="baglanti" type="button" data-sek="unut">Şifremi unuttum</button></p>'}</form>
<p class="ince" style="margin-top:14px">${k ? `Üye olunca e-postana bir doğrulama bağlantısı gelir. Bağlantıya dokunduktan sonra buradan giriş yaparsın. Hesabın Google Firebase’de tutulur; ayrıntısı <a href="${ZR_YER.kok}gizlilik/#giris">Gizlilik</a> sayfasında.` : ESIT ? "Kayıtlı rotaların hesabında saklanır; başka cihazda giriş yapınca orada da çıkar." : "Kayıtlı rotaların bu cihazda durur."}</p>`;
      return `<div class="kart">${fbBilgi ? `<p class="tamam" role="status" style="margin-bottom:16px">${esc(fbBilgi)}</p>` : ""}${ust}
${WPG && !u ? `<div class="ya-da"><span>ya da</span></div>${wpDugme()}<p class="ince" style="margin-top:10px">WordPress.com hesabın varsa onunla da girebilirsin.</p>` : ""}
${mis ? `<p class="ince" style="margin-top:12px">Giriş yapmadan kaydedilmiş ${mis} rotan var. Giriş yapınca hesabına taşıyabilirsin.</p>` : ""}
${u ? "" : eskiGiris()}</div>`;
    }
    function ciz() {
      const a = HESAP.aktif(), mis = HESAP.misafirRotalari().length;
      // Girişsiz: yalnızca giriş formu; ayar bölümlerini hesapYaz gizler
      if (!a) { guvYer.innerHTML = ""; gYer.innerHTML = ""; }
      if (!a && FBG) { pro.innerHTML = fbGirisHtml(mis); return; }
      if (!a && WPG) {
        pro.innerHTML = `<div class="kart"><h2>Giriş yap</h2>
<p class="giris-y">WordPress.com hesabınla giriş yaparsın. Hesabın yoksa aynı ekranda e-posta adresinle ücretsiz açarsın; şifreni unutursan orada e-postayla yenilersin.</p>
${wpBekle ? '<p class="tamam" role="status">Girişin tamamlanıyor…</p>' : `${wpHata ? `<div class="hata" role="alert" style="margin-bottom:14px">${esc(wpHata)}</div>` : ""}<div class="dugmeler"><button class="btn koyu" type="button" data-is="wp">${ic("user")}WordPress.com ile giriş yap</button></div>`}
<p class="ince" style="margin-top:14px">Giriş için WordPress.com’a gidip geri dönersin. Sitemiz yalnızca adını ve kullanıcı adını alır; şifren ve e-posta adresin bize gelmez. Kayıtlı rotaların bu cihazda durur.</p>
${mis ? `<p class="ince" style="margin-top:8px">Giriş yapmadan kaydedilmiş ${mis} rotan var. Giriş yapınca hesabına taşıyabilirsin.</p>` : ""}
${HESAP.cihazHesabiVar() ? `<details class="katla"><summary>${ic("fwd")}Bu cihazdaki eski hesabımla gir</summary><form class="form" data-form="giris" novalidate>
<div class="alan"><label for="h-ad">Kullanıcı adı</label><input id="h-ad" name="ad" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="24" required></div>
<div class="alan"><label for="h-sifre">Şifre</label><input id="h-sifre" name="sifre" type="password" autocomplete="current-password" required></div>
<div class="hata" role="alert" hidden></div>
<button class="btn" type="submit">Giriş yap</button></form></details>` : ""}</div>`;
        return;
      }
      if (!a) {
        const k = sek === "kayit";
        pro.innerHTML = `<div class="kart"><div class="sekmeler" data-s="${sek}" role="tablist"><button type="button" role="tab" aria-selected="${!k}" data-sek="giris">Giriş yap</button><button type="button" role="tab" aria-selected="${k}" data-sek="kayit">Hesap oluştur</button></div>
<form class="form" data-form="${sek}" novalidate>
<div class="alan"><label for="h-ad">Kullanıcı adı</label><input id="h-ad" name="ad" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="24" required>${k ? "<small>3–24 karakter; harf, rakam, nokta, alt çizgi ve tire.</small>" : ""}</div>
<div class="alan"><label for="h-sifre">Şifre</label><input id="h-sifre" name="sifre" type="password" autocomplete="${k ? "new-password" : "current-password"}" required>${k ? "<small>En az 6 karakter.</small>" : ""}</div>
${k ? '<div class="alan"><label for="h-sifre2">Şifre (tekrar)</label><input id="h-sifre2" name="sifre2" type="password" autocomplete="new-password" required></div>' : ""}
<div class="hata" role="alert" hidden></div>
<button class="btn koyu" type="submit">${k ? "Hesabımı oluştur" : "Giriş yap"}</button></form>
${mis ? `<p class="ince" style="margin-top:14px">Giriş yapmadan kaydedilmiş ${mis} rotan var. ${k ? "Hesabını oluşturunca" : "Giriş yapınca"} hesabına taşıyabilirsin.</p>` : ""}</div>`;
        return;
      }
      const n = HESAP.rotalar().length, wpH = a.tur === "wp", fbH = a.tur === "fb";
      const eskiTasi = `${HESAP.cihazHesabiVar() ? `<details class="katla"><summary>${ic("fwd")}Eski hesabımdaki rotaları taşı</summary><form class="form" data-form="eski" novalidate><p class="ince">Bu cihazda daha önce kullanıcı adı ve şifreyle açtığın hesabın rotalarını bu hesaba taşır. Eski hesap silinmez.</p><div class="alan"><label for="e-ad">Eski kullanıcı adı</label><input id="e-ad" name="ad" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="24" required></div><div class="alan"><label for="e-sifre">Eski şifre</label><input id="e-sifre" name="sifre" type="password" autocomplete="off" required></div><div class="hata" role="alert" hidden></div><button class="btn koyu" type="submit">Rotaları taşı</button></form></details>` : ""}`;
      const hesapIsleri = wpH ? `<details class="katla"><summary>${ic("fwd")}Şifre ve e-posta</summary><div class="form"><p class="ince">Şifreni ve e-posta adresini WordPress.com’da değiştirirsin. Şifreni unutursan WordPress.com’un giriş ekranındaki şifre yenileme bağlantısı e-postana bir bağlantı yollar.</p><div class="dugmeler"><a class="btn" href="https://wordpress.com/me/security" target="_blank" rel="noopener">WordPress.com hesap ayarları</a></div></div></details>
${eskiTasi}
<details class="katla"${silOnay ? " open" : ""}><summary>${ic("fwd")}Bu cihazdaki kayıtlarımı sil</summary><div class="form"><p class="ince">Bu hesabın bu cihazda duran rotaları ve görünüm ayarları silinir. Geri alınamaz. WordPress.com hesabın silinmez.</p><div class="dugmeler"><button class="btn" type="button" data-is="wp-sil">${silOnay ? "Emin misin? Silmek için yeniden dokun" : "Bu cihazdaki kayıtlarımı sil"}</button></div></div></details>`
        : fbH ? `<details class="katla"><summary>${ic("fwd")}Şifre değiştir</summary><div class="form"><p class="ince">Şifreni e-postana gelen bağlantıyla değiştirirsin. Bağlantı ${esc(a.eposta)} adresine gider.</p><div class="dugmeler"><button class="btn" type="button" data-is="fb-yenile">Şifre yenileme bağlantısı gönder</button></div></div></details>
${eskiTasi}
<details class="katla"><summary>${ic("fwd")}Hesabı sil</summary><form class="form" data-form="fb-sil" novalidate><p class="ince">Hesabın${ESIT ? " ve hesabındaki rotalar" : ""} Firebase’den silinir; bu cihazdaki rotaların ve görünüm ayarların da silinir. Geri alınamaz.</p><div class="alan"><label for="x-sifre">Şifre</label><input id="x-sifre" name="sifre" type="password" autocomplete="current-password" required></div><div class="hata" role="alert" hidden></div><button class="btn" type="submit">Hesabımı sil</button></form></details>` : "";
      pro.innerHTML = `<div class="kart">${mesaj ? `<p class="tamam" style="margin-bottom:16px">${esc(mesaj)}</p>` : ""}
<div class="profil"><span class="harf">${esc(a.ad.charAt(0).toLocaleUpperCase("tr"))}</span><div><h2>${esc(a.ad)}</h2><p class="ince">${wpH ? "WordPress.com hesabı" + (a.kullanici ? " · @" + esc(a.kullanici) : "") + " · " : fbH ? esc(a.eposta) + " · " : "Bu cihazdaki hesap · "}${n ? n + " kayıtlı rota" : "Henüz kayıtlı rota yok"}</p>${fbH ? esitSatir() : ""}</div></div>
${mis ? `<div class="uyari-serit" style="margin:16px 0 0"><span>Giriş yapmadan kaydettiğin ${mis} rota var.</span><button class="btn kucuk koyu" type="button" data-is="tasi">Hesabıma taşı</button></div>` : ""}
<div class="dugmeler" style="margin-top:18px"><a class="btn altin" href="${ZR_YER.rotalarim}">${ic("mark")}Rotalarım${n ? ` <span class="sayi">${n}</span>` : ""}</a><a class="btn" href="${ZR_YER.olustur}">${ic("rota")}Rota oluştur</a><button class="btn" type="button" data-is="cikis">Çıkış yap</button></div></div>`;
      guvYer.innerHTML = `<div class="kart guvenlik">${wpH || fbH ? hesapIsleri : `<details class="katla"><summary>${ic("fwd")}Şifre değiştir</summary><form class="form" data-form="sifre" novalidate><div class="alan"><label for="s-eski">Şimdiki şifre</label><input id="s-eski" name="eski" type="password" autocomplete="current-password" required></div><div class="alan"><label for="s-yeni">Yeni şifre</label><input id="s-yeni" name="yeni" type="password" autocomplete="new-password" required><small>En az 6 karakter.</small></div><div class="hata" role="alert" hidden></div><button class="btn koyu" type="submit">Şifreyi değiştir</button></form></details>
<details class="katla"><summary>${ic("fwd")}Hesabı sil</summary><form class="form" data-form="sil" novalidate><p class="ince">Hesap ve bu hesaba kayıtlı rotalar silinir. Geri alınamaz.</p><div class="alan"><label for="x-sifre">Şifre</label><input id="x-sifre" name="sifre" type="password" autocomplete="current-password" required></div><div class="hata" role="alert" hidden></div><button class="btn" type="submit">Hesabımı sil</button></form></details>`}</div>`;
      gYer.innerHTML = gorunumHtml();
    }
    kok.addEventListener("click", (e) => {
      const s = e.target.closest("[data-sek]"); if (s) { sek = s.dataset.sek; fbBilgi = ""; ciz(); const g = $("form input", kok); if (g) g.focus(); return; }
      const g = e.target.closest(".g-s"); if (g) { HESAP.gorunumYaz({ [g.dataset.g]: g.dataset.v }); const y = $(`.g-s[data-g="${g.dataset.g}"][data-v="${g.dataset.v}"]`, kok); if (y) y.focus({ preventScroll: true }); return; }
      const b = e.target.closest("[data-is]"); if (!b) return;
      if (b.dataset.is === "g-sifirla") { HESAP.gorunumYaz(Object.fromEntries(Object.keys(HESAP.G_SEC).map((k) => [k, HESAP.G_SEC[k][0]]))); bildir("Varsayılan görünüme dönüldü."); return; }
      if (b.dataset.is === "cikis") { mesaj = ""; silOnay = 0; HESAP.cikis(); bildir("Çıkış yapıldı."); ciz(); }
      if (b.dataset.is === "fb-tekrar") { b.disabled = true; FBG.dogrulamaTekrar().then((s) => { b.disabled = false; bildir(s.ok ? "Doğrulama e-postası yeniden gönderildi." : s.hata); }); return; }
      if (b.dataset.is === "fb-yenile") { const a = HESAP.aktif(); b.disabled = true; FBG.sifreYenile(a && a.eposta).then((s) => { b.disabled = false; bildir(s.ok ? "Şifre yenileme bağlantısı e-postana gönderildi." : s.hata); }); return; }
      if (b.dataset.is === "wp") { wpHata = ""; b.disabled = true; const s = WPG.basla(); if (!s.ok) { wpHata = s.hata; ciz(); } return; }
      // İki adımlı silme: ilk dokunuş sorar, 8 saniye içindeki ikinci dokunuş siler.
      if (b.dataset.is === "wp-sil") {
        if (Date.now() - silOnay > 8000) { silOnay = Date.now(); ciz(); const y = $('[data-is="wp-sil"]', kok); if (y) y.focus({ preventScroll: true }); return; }
        silOnay = 0; mesaj = ""; HESAP.hesabiSil("").then((s) => { bildir(s.ok ? "Bu cihazdaki kayıtların silindi." : s.hata); ciz(); scrollTo({ top: 0, behavior: "smooth" }); });
      }
      if (b.dataset.is === "tasi") { const k = HESAP.misafiriTasi(); bildir(k ? k + " rota hesabına taşındı." : "Rotalar zaten hesabında."); ciz(); }
    });
    kok.addEventListener("submit", async (e) => {
      e.preventDefault(); const f = e.target, v = Object.fromEntries(new FormData(f)), hata = $(".hata", f), btn = $('[type="submit"]', f);
      const yaz = (m) => { hata.hidden = false; hata.textContent = m; hata.style.animation = "none"; void hata.offsetWidth; hata.style.animation = ""; };
      hata.hidden = true; btn.disabled = true; let s;
      try {
        if (f.dataset.form === "kayit") s = v.sifre !== v.sifre2 ? { ok: false, hata: "Şifreler aynı değil." } : await HESAP.kayit(v.ad, v.sifre);
        else if (f.dataset.form === "giris") s = await HESAP.giris(v.ad, v.sifre);
        else if (f.dataset.form === "sifre") s = await HESAP.sifreDegis(v.eski, v.yeni);
        else if (f.dataset.form === "eski") s = await HESAP.eskidenTasi(v.ad, v.sifre);
        else if (f.dataset.form === "fb-kayit") s = v.sifre !== v.sifre2 ? { ok: false, hata: "Şifreler aynı değil." } : await FBG.kayit(v.ad, v.eposta, v.sifre);
        else if (f.dataset.form === "fb-giris") s = await FBG.giris(v.eposta, v.sifre);
        else if (f.dataset.form === "fb-unut") s = await FBG.sifreYenile(v.eposta);
        else if (f.dataset.form === "fb-sil") s = await FBG.sil(v.sifre);
        else s = await HESAP.hesabiSil(v.sifre);
      } catch (err) { s = { ok: false, hata: "Bir şey ters gitti. Sayfayı yenileyip yeniden dene." }; }
      btn.disabled = false;
      if (!s.ok) { if (s.dogrulanmadi) { const d = $("[data-dogrula]", f); if (d) d.hidden = false; } return yaz(s.hata); }
      if (f.dataset.form === "fb-kayit" || f.dataset.form === "fb-unut") {
        sek = "giris";
        fbBilgi = f.dataset.form === "fb-unut" ? "Bu adrese kayıtlı bir hesap varsa şifre yenileme bağlantısını gönderdik. Gelen kutunu, gerekirse gereksiz (spam) klasörünü kontrol et."
          : s.mail ? `Hesabın açıldı. ${s.eposta} adresine bir doğrulama bağlantısı gönderdik. Bağlantıya dokunduktan sonra buradan giriş yap. Mail birkaç dakikada gelmezse gereksiz (spam) klasörüne bak.`
          : `Hesabın açıldı ama doğrulama e-postası gönderilemedi (${s.hata}). Giriş yapmayı dene; ekranda yeniden gönderme düğmesi çıkar.`;
        ciz(); const g = $("#f-eposta", kok); if (g && s.eposta) g.value = s.eposta;
        scrollTo({ top: 0, behavior: "smooth" }); return;
      }
      if (f.dataset.form === "fb-giris") { fbBilgi = ""; mesaj = s.ilk ? "Giriş yapıldı. Hoş geldin!" : "Yeniden hoş geldin!"; }
      else if (f.dataset.form === "fb-sil") { mesaj = ""; bildir("Hesabın silindi."); }
      else if (f.dataset.form === "kayit") mesaj = "Hesabın oluşturuldu. Hoş geldin!";
      else if (f.dataset.form === "giris") mesaj = "Giriş yapıldı. Hoş geldin!";
      else if (f.dataset.form === "sifre") { mesaj = "Şifren değiştirildi."; }
      else if (f.dataset.form === "eski") { mesaj = s.n ? s.n + " rota bu hesaba taşındı." : "Taşınacak yeni rota yoktu; eski hesaptaki rotalar zaten burada."; }
      else { mesaj = ""; bildir("Hesabın silindi."); }
      ciz(); scrollTo({ top: 0, behavior: "smooth" });
    });
    HESAP.dinle(() => { const o = document.activeElement; if (!o || !kok.contains(o) || !(o.tagName === "INPUT" && o.closest("form"))) ciz(); });
    ciz();
    // WordPress.com'dan dönüş: jeton hesap.js yüklenirken adres çubuğundan alınıp silindi; burada kimlik sorulur ve oturum açılır.
    if (wpBekle) WPG.tamamla().then((s) => { wpBekle = false; if (s && s.ok) mesaj = s.ilk ? "Giriş yapıldı. Hoş geldin!" : "Yeniden hoş geldin!"; else if (s) wpHata = s.hata; ciz(); }, () => { wpBekle = false; wpHata = "WordPress.com girişi tamamlanamadı. Yeniden dene."; ciz(); });
  }

  /* ——— Hesabım › Ayarlar: bu cihazın ayarları ve veri araçları ———
     Düğmeler localStorage anahtarını yazar (site/build.js, AYAR). İlk seçenek varsayılandır: seçilince anahtar silinir.
     Okuma ayarları (yazı boyutu, kontrast) anında html etiketine uygulanır; harita ayarlarını harita uygulaması açılışta okur. */
  const AYAR_K = ["zr.katman.2", "zr.navkatman", "zr.navyon", "zr.ses", "zr.yol.izin", "zr.yazi", "zr.kontrast", "zr.yan", "zr.gorunum.v1"];
  // Bütün veriler tek dosyada. Şifre özeti ve oturum bilgisi dosyaya yazılmaz.
  function veriIndir() {
    const l = HESAP ? HESAP.rotalar() : [], z = HESAP ? HESAP.ziyaretler() : {}, a = HESAP && HESAP.aktif(), ayar = {}; let n = 0;
    for (const k of AYAR_K) { try { const v = localStorage.getItem(k); if (v != null) { ayar[k] = v; n++; } } catch (e) {} }
    if (!l.length && !Object.keys(z).length && !n) return bildir("Bu cihazda indirilecek bir kayıt yok.");
    const v = { tur: "ziyaret-rehberim-rotalar", surum: 2, tarih: new Date().toISOString(), hesap: a ? { ad: a.ad, eposta: a.eposta || undefined } : null, rotalar: l, ziyaretler: z, ayarlar: ayar };
    const el = document.createElement("a"); el.href = URL.createObjectURL(new Blob([JSON.stringify(v, null, 2)], { type: "application/json" })); el.download = "ziyaret-rehberim-verilerim-" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(el); el.click(); setTimeout(() => { URL.revokeObjectURL(el.href); el.remove(); }, 1000);
    bildir(`Dosyaya yazıldı: ${l.length} rota, ${Object.keys(z).length} ziyaret işareti.`);
  }
  function ayarlar(kok = $("#hesap-kok")) {
    const ls = { al(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, yaz(k, v) { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); return true; } catch (e) { return false; } } };
    if (!kok) return;
    const anahtarlar = [...new Set($$("[data-ayar]", kok).map((b) => b.dataset.ayar))];
    const ilk = (k) => $(`[data-ayar="${k}"]`, kok).dataset.v;
    function goster() {
      for (const k of anahtarlar) { const v = ls.al(k) || ilk(k), var_ = $$(`[data-ayar="${k}"]`, kok).some((b) => b.dataset.v === v); $$(`[data-ayar="${k}"]`, kok).forEach((b) => b.setAttribute("aria-pressed", b.dataset.v === (var_ ? v : ilk(k)))); }
      const n = HESAP ? HESAP.rotalar().length : 0, sayi = $("[data-veri-sayi]", kok);
      if (sayi) sayi.textContent = (n ? n + " kayıtlı rotanı" : "Rotalarını") + ", ziyaret işaretlerini ve ayarlarını bir dosya (JSON) olarak cihazına kaydeder; başka bir telefona ya da bilgisayara taşımak için kullanabilirsin.";
      const ob = $("[data-veri-onbellek]", kok); let c = 0; try { for (let i = 0; i < localStorage.length; i++) if ((localStorage.key(i) || "").startsWith("zr.yolc.")) c++; } catch (e) {}
      if (ob) ob.textContent = `Daha önce çizilen yürüyüş yolları 30 gün saklanır; rota sayfaları böylece daha hızlı açılır. Şu an ${c ? c + " yol kayıtlı" : "boş"}.`;
    }
    const uygula = () => { const d = document.documentElement, y = ls.al("zr.yazi"), o = ls.al("zr.kontrast"), uy = ls.al("zr.katman.2") === "uydu";
      if (y === "buyuk" || y === "cokbuyuk") d.setAttribute("data-yazi", y); else d.removeAttribute("data-yazi");
      if (o === "yuksek") d.setAttribute("data-kontrast", o); else d.removeAttribute("data-kontrast");
      d.classList.toggle("h-uydu", uy); };
    kok.addEventListener("click", (e) => {
      const b = e.target.closest("[data-ayar]");
      if (b) { const k = b.dataset.ayar, v = b.dataset.v; ls.yaz(k, v === ilk(k) ? "" : v); uygula(); goster(); b.focus({ preventScroll: true }); bildir("Kaydedildi: " + $(`#${CSS.escape("a-" + k.replace(/\W/g, "-"))}`).textContent + " · " + b.textContent + "."); return; }
      const d = e.target.closest("[data-veri]"); if (!d || d.tagName === "INPUT") return;
      if (d.dataset.veri === "indir") {
        veriIndir(); return;
      }
      if (d.dataset.veri === "onbellek") { let c = 0; try { for (let i = localStorage.length - 1; i >= 0; i--) { const k = localStorage.key(i); if (k && k.startsWith("zr.yolc.")) { localStorage.removeItem(k); c++; } } } catch (e) {} goster(); bildir(c ? c + " kayıtlı yol silindi." : "Önbellek zaten boş."); return; }
      if (d.dataset.veri === "sifirla") { for (const k of anahtarlar) ls.yaz(k, ""); uygula(); goster(); bildir("Bu cihazdaki ayarlar ilk hâline döndü."); }
    });
    // Dosyadan geri yükleme: yalnızca beklenen alanlar alınır, değerler denetlenir; var olan rotalar korunur, aynı rota iki kez eklenmez.
    const temiz = (r) => {
      if (!r || typeof r !== "object" || typeof r.name !== "string" || !Array.isArray(r.keys) || !r.start) return null;
      const keys = r.keys.filter((k) => typeof k === "string" && /^[\w.-]{1,40}$/.test(k)).slice(0, 80), lat = +r.start.lat, lng = +r.start.lng;
      if (!keys.length || !(lat > 40.7 && lat < 41.6 && lng > 27.9 && lng < 30)) return null;
      const o = { name: r.name.trim().slice(0, 80) || "Rotam", keys, start: { lat, lng, label: typeof r.start.label === "string" ? r.start.label.slice(0, 80) : "", acik: !!r.start.acik, ...(r.start.yok ? { yok: 1 } : {}) } };
      if (typeof r.km === "number" && isFinite(r.km) && r.km >= 0 && r.km < 500) o.km = r.km;
      if (typeof r.sokak === "boolean") o.sokak = r.sokak;
      if (typeof r.t === "number" && isFinite(r.t)) o.t = r.t;
      return o;
    };
    kok.addEventListener("change", (e) => {
      const g = e.target.closest('input[data-veri="yukle"]'); if (!g || !g.files || !g.files[0]) return;
      const f = g.files[0]; g.value = "";
      if (f.size > 2e6) { bildir("Dosya çok büyük. Ziyaret Rehberim’den indirdiğin rota dosyasını seç."); return; }
      f.text().then((m) => {
        let v; try { v = JSON.parse(m); } catch (err) { bildir("Bu dosya okunamadı. Ziyaret Rehberim’den indirdiğin rota dosyasını seç."); return; }
        const gelen = (Array.isArray(v) ? v : v && Array.isArray(v.rotalar) ? v.rotalar : []).map(temiz).filter(Boolean);
        const z = HESAP.ziyaretler(), once = Object.keys(z).length;
        if (v && v.ziyaretler && typeof v.ziyaretler === "object") for (const k of Object.keys(v.ziyaretler).slice(0, 500)) { const t = v.ziyaretler[k]; if (/^[\w-]{1,40}$/.test(k) && k !== "__proto__" && typeof t === "number" && isFinite(t) && t > 0 && !z[k]) z[k] = t; }
        const zn = Object.keys(z).length - once; if (zn) HESAP.ziyaretYaz(z);
        if (!gelen.length) { bildir(zn ? zn + " ziyaret işareti eklendi." : "Dosyada eklenecek yeni bir kayıt bulunamadı."); return; }
        const l = HESAP.rotalar(), imza = (r) => r.name + "|" + r.keys.join(","), var_ = new Set(l.map(imza));
        const yeni = gelen.filter((r) => !var_.has(imza(r)) && (var_.add(imza(r)), true));
        if (!yeni.length) { bildir(zn ? zn + " ziyaret işareti eklendi; rotalar zaten kayıtlı." : "Bu dosyadaki rotalar zaten kayıtlı."); return; }
        HESAP.rotalariYaz([...yeni, ...l].slice(0, 200)); goster(); bildir(yeni.length + " rota" + (zn ? " ve " + zn + " ziyaret işareti" : "") + " eklendi.");
      }, () => bildir("Dosya okunamadı."));
    });
    if (HESAP) HESAP.dinle(goster); goster();
    addEventListener("storage", (e) => { if (!e.key || e.key.startsWith("zr.")) { uygula(); goster(); } });
  }

  /* ——— Haklarım ve verilerim ———
     Liste, bu tarayıcıdaki "zr." ile başlayan gerçek kayıtlardan çizilir. Yeni bir kayıt türü eklenirse VERI listesine de eklenmelidir;
     listede olmayan kayıt "Diğer" satırında görünür, gizli kalmaz. */
  function haklarim() {
    const yer = $("#veri-liste");
    const hepsi = (d) => { const l = []; try { for (let i = 0; i < d.length; i++) { const k = d.key(i); if (k && k.startsWith("zr.")) l.push(k); } } catch (e) {} return l; };
    const depo = (ad) => { try { return ad === "s" ? sessionStorage : localStorage; } catch (e) { return { length: 0, removeItem() {}, getItem() { return null; } }; } };
    const sil = (l, d) => { for (const k of l) try { d.removeItem(k); } catch (e) {} };
    const uzunluk = (k) => { try { const v = JSON.parse(localStorage.getItem(k)); return Array.isArray(v) ? v.length : 0; } catch (e) { return 0; } };
    function gruplar() {
      const L = hepsi(depo("l")), O = hepsi(depo("s")), a = HESAP.aktif(), benim = a ? "zr.rotalar.u." + a.id : "zr.rotalar.v1", say = (re) => L.filter((k) => re.test(k));
      const rota = HESAP.rotalar(), z = HESAP.ziyaretler(), zn = Object.keys(z).length, baska = say(/^zr\.rotalar\./).filter((k) => k !== benim && uzunluk(k)), yol = say(/^zr\.yolc\./), ayar = say(/^zr\.(katman|nav|ses|yol\.izin|yazi|kontrast|yan$|gorunum|sayac$|en$|tanitim$|bogaz\.)/), hes = say(/^zr\.(hesaplar|oturum|wp|esit)/), taslak = O.filter((k) => k === "zr.taslak.1"), sohbet = O.filter((k) => k === "zr.asistan.1"), yolda = say(/^zr\.(devam|cevrimdisi)\./);
      const bilinen = new Set([...say(/^zr\.rotalar\./), "zr.ziyaret.v1", ...yol, ...ayar, ...hes, ...yolda]), diger = L.filter((k) => !bilinen.has(k));
      return [
        { id: "rota", ad: "Kayıtlı rotaların", acik: "Rota adı, durakları, başlangıç noktası ve kayıt günü.", n: rota.length, birim: "rota", sil: () => HESAP.rotalariYaz([]), geri: () => HESAP.rotalariYaz(rota) },
        { id: "baska", ad: a ? "Bu hesaba ait olmayan rotalar" : "Bu cihazdaki hesapların rotaları", acik: "Aynı tarayıcıda girişsiz ya da başka hesapla kaydedilmiş. Sahibi giriş yapıp silebilir; “Hepsini sil” bunları da siler.", n: baska.reduce((t, k) => t + uzunluk(k), 0), birim: "rota", gizle: !baska.length },
        { id: "ziyaret", ad: "Ziyaret işaretlerin", acik: "“Ziyaret ettim” dediğin duraklar ve günü.", n: zn, birim: "durak", sil: () => HESAP.ziyaretYaz({}), geri: () => HESAP.ziyaretYaz(z) },
        { id: "taslak", ad: "Yarım kalan rota taslağın", acik: "Haritada kurduğun ama kaydetmediğin rota. Sekme kapanınca kendiliğinden silinir.", n: taslak.length, birim: "taslak", sil: () => sil(taslak, depo("s")) },
        { id: "asistan", ad: "Asistanla sohbetin", acik: "“Rehbere sor” penceresindeki konuşma. Sekme kapanınca kendiliğinden silinir.", n: sohbet.length, birim: "sohbet", gizle: !sohbet.length, sil: () => { sil(sohbet, depo("s")); location.reload(); } },
        { id: "yolda", ad: "Yoldaki rotan", acik: "Yarım kalan yol tarifinde kaçıncı durakta kaldığın ve internetsiz kullanıma hazırladığın rota. Konumun yazılmaz.", n: yolda.length, birim: "kayıt", sil: () => sil(yolda, depo("l")) },
        { id: "ayar", ad: "Ayarların", acik: "Harita katmanı, yol tarifi, yazı boyutu, kontrast, görünüm ve Boğaz gezisi seçimlerin; havadan tanıtımını izlediğin rotalar.", n: ayar.length, birim: "ayar", sil: () => { sil(ayar, depo("l")); location.reload(); } },
        { id: "yol", ad: "Yürüyüş yolu önbelleği", acik: "Çizilen yollar 30 gün saklanır; sayfa böylece hızlı açılır. Kişisel bilgi değildir.", n: yol.length, birim: "yol", sil: () => sil(yol, depo("l")) },
        { id: "hesap", ad: "Hesap bilgin", acik: a ? `“${a.ad}” olarak giriş yaptın. Ad${a.eposta ? ", e-posta" : ""} ve oturum kaydı.` : "Bu tarayıcıda açılmış hesap kaydı. Şifre saklanmaz, yalnızca geri çevrilemeyen özeti tutulur.", n: Object.keys((() => { try { return JSON.parse(localStorage.getItem("zr.hesaplar.v1")) || {}; } catch (e) { return {}; } })()).length, birim: "hesap", bag: [ZR_YER.hesap + (a ? "#guvenlik" : ""), "Hesabım"] },
        { id: "diger", ad: "Diğer", acik: "Sitenin eski sürümlerinden kalan kayıtlar.", n: diger.length, birim: "kayıt", gizle: !diger.length, sil: () => sil(diger, depo("l")) },
      ].filter((g) => !g.gizle);
    }
    let G = [];
    function ciz() {
      G = gruplar();
      yer.innerHTML = G.map((g) => `<div class="ayar-satir"><div class="ayar-y"><b>${esc(g.ad)} <span class="rozet notr">${g.n ? g.n + " " + g.birim : "kayıt yok"}</span></b><small>${esc(g.acik)}</small></div><div class="ayar-is">${!g.n ? "" : g.bag ? `<a class="btn kucuk" href="${g.bag[0]}">${g.bag[1]}</a>` : g.sil ? `<button class="btn kucuk" type="button" data-veri-sil="${g.id}" aria-label="${esc(g.ad)}: sil">${ic("trash")}Sil</button>` : ""}</div></div>`).join("");
      const a = HESAP.aktif(); $("#durum-yazi").textContent = a ? `Şu an “${a.ad}” olarak giriş yapmış durumdasın.` : "Şu an giriş yapmadın. Çoğu özellik için hesap gerekmez.";
    }
    const sd = $("#sayac-dugme");
    if (sd) {
      const yazS = () => { const k = ZR_SAY.kapatti(); $("#sayac-durum").textContent = k ? "Kapalı" : "Açık"; $("#sayac-durum").classList.toggle("kapali", k); sd.textContent = k ? "Aç" : "Kapat"; };
      sd.addEventListener("click", () => { ZR_SAY.ayarla(ZR_SAY.kapatti()); yazS(); bildir(ZR_SAY.kapatti() ? "Bu tarayıcıda sayaç kapatıldı." : "Bu tarayıcıda sayaç açıldı."); }); yazS();
    }
    document.addEventListener("click", async (e) => {
      const b = e.target.closest("[data-veri-sil]");
      if (b) { const g = G.find((x) => x.id === b.dataset.veriSil); if (!g) return; g.sil(); ciz(); bildir(g.ad + " silindi.", g.geri && (() => { g.geri(); ciz(); })); return; }
      const h = e.target.closest("[data-hak]"); if (!h) return;
      if (h.dataset.hak === "indir") return veriIndir();
      if (!(await onayla("Bu cihazdaki her şey silinsin mi?", "Rotalar, ziyaret işaretleri, ayarlar ve bu tarayıcıdaki bütün hesap kayıtları silinir, oturumun kapanır. Geri alınamaz. Çevrimiçi hesabın varsa o kapanmaz.", "Hepsini sil"))) return;
      sil(hepsi(depo("l")), depo("l")); sil(hepsi(depo("s")), depo("s"));
      try { for (const k of await caches.keys()) if (k.startsWith("zr-")) await caches.delete(k); } catch (e2) {}
      location.hash = "veri"; location.reload();
    });
    HESAP.dinle(ciz); addEventListener("focus", ciz); ciz();
    ayarlar($("#izinler"));
    // Konum izni: yalnızca durumu okunur, izin istenmez.
    const r = $("#izin-konum"), y = $("#izin-konum-y"), ilk = y.textContent;
    const yaz = (d) => {
      r.className = "rozet" + (d === "granted" ? "" : d === "denied" ? " kapali" : " notr");
      r.textContent = { granted: "Açık", denied: "Kapalı", prompt: "Henüz sorulmadı" }[d] || "Tarayıcından bak";
      y.textContent = ilk + (d === "granted" ? " Geri almak için adres çubuğundaki kilit ya da ayar simgesine dokun, Konum iznini kapat." : d === "denied" ? " Açmak istersen adres çubuğundaki kilit ya da ayar simgesinden izin ver." : "");
    };
    if (navigator.permissions && navigator.permissions.query) navigator.permissions.query({ name: "geolocation" }).then((p) => { yaz(p.state); p.addEventListener("change", () => yaz(p.state)); }, () => yaz("")); else yaz("");
  }

  /* ——— Rotalarım ——— */
  function rotalarim() {
    const mis = $("#misafir");
    const yaz = () => { const a = HESAP.aktif(), n = HESAP.rotalar().length; mis.innerHTML = a ? `<p class="ince" style="margin-bottom:14px"><b>${esc(a.ad)}</b> hesabına kayıtlı rotalar.</p>${a.tur === "fb" ? esitSatir() : ""}` : n ? `<div class="uyari-serit"><span>Bu rotalar giriş yapmadan kaydedilmiş. Giriş yapınca hesabına taşıyabilirsin.</span><a class="btn kucuk" href="${ZR_YER.hesap}">Giriş yap ya da hesap oluştur</a></div>` : ""; $("#kayitlar").nextElementSibling.hidden = !n; };
    HESAP.dinle(yaz); yaz(); kayitListesi($("#kayitlar"));
  }

  // İnternetsiz kullanım (sw.js, kökte): sayfalar önce internetten gelir, bağlantı yoksa son kopya açılır.
  if ("serviceWorker" in navigator && window.isSecureContext) addEventListener("load", () => {
    const ilk = !navigator.serviceWorker.controller;
    // İlk açılan sayfa sw.js'ten önce indiği için saklanmıyordu: sayfa ve kendi dosyaları (tarayıcının belleğinden) bir kez eklenir.
    navigator.serviceWorker.register("/sw.js").then(async () => {
      if (!ilk || tutumlu) return; await navigator.serviceWorker.ready;
      const c = await caches.open("zr-1"), l = [location.pathname, ...performance.getEntriesByType("resource").map((x) => new URL(x.name)).filter((u) => u.origin === location.origin && u.pathname.startsWith("/a/") && u.search.startsWith("?v=")).map((u) => u.pathname + u.search)];
      for (const k of new Set(l)) if (!(await c.match(k))) { const y = await fetch(k); if (y.ok && !y.redirected) await c.put(k, y); }
    }).catch(() => {});
  });

  /* ——— Yapay zekâ asistanı: düğme burada, pencere ilk tıklamada yüklenen a/asistan.js içinde ———
     Gemini'nin ücretsiz sürümü Avrupa Ekonomik Alanı, İsviçre ve Birleşik Krallık'taki kullanıcılara sunulamaz (Google şartı); saat dilimi orayı gösteriyorsa düğme çıkmaz. */
  if (asD) {
    let dilim = ""; try { dilim = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
    const ucretsizDisi = /^(Europe\/(?!Istanbul|Moscow|Kaliningrad|Samara|Volgograd|Saratov|Astrakhan|Ulyanovsk|Kirov|Simferopol|Kiev|Kyiv|Minsk|Chisinau|Belgrade|Sarajevo|Skopje|Podgorica|Tirane)|Atlantic\/(Reykjavik|Canary|Madeira|Azores)|Asia\/(Nicosia|Famagusta)|Africa\/Ceuta|Arctic\/Longyearbyen)/.test(dilim);
    asD.hidden = !!ZR_YER.asUcretsiz && ucretsizDisi;
    const ac = (soru) => globalThis.ZR_ASISTAN ? ZR_ASISTAN.ac(soru) : new Promise((ol, olmaz) => { const s = document.createElement("script"); s.src = ZR_YER.kok + "a/asistan.js" + new URL($('script[src*="/a/site.js"]').src).search; s.onload = ol; s.onerror = () => { s.remove(); olmaz(); }; document.head.append(s); }).then(() => ZR_ASISTAN.ac(soru), () => bildir("Asistan şu an açılamadı. İnternetini denetleyip yeniden dene."));
    asistanSor = ac;
    asD.addEventListener("click", () => ac());
    // Oturumda bir kez, sayfa yerleştikten sonra kısa bir davet çıkar; kendiliğinden kaybolur, odağı almaz.
    let selamVar = asD.hidden || document.body.dataset.sayfa === "ucretler"; try { selamVar = selamVar || !!sessionStorage.getItem("zr.asistan.selam"); } catch (e) { selamVar = true; }
    // Telefonda ana sayfanın ilk ekranındaki düğmeleri örtmez: kapak ekrandan çıkana kadar bekler.
    const kapakVar = () => { const k = !genis.matches && $(".kapak-ser"); return !!k && k.getBoundingClientRect().bottom > 120; };
    const selam = () => {
      if (kapakVar() || (!genis.matches && document.documentElement.classList.contains("as-cekik"))) return void addEventListener("scroll", () => setTimeout(selam, 1200), { once: true, passive: true });
      if (document.hidden || document.documentElement.classList.contains("as-acik")) return;
      try { sessionStorage.setItem("zr.asistan.selam", "1"); } catch (e) {}
      const k = document.createElement("div"); k.className = "as-selam";
      k.innerHTML = `<button type="button">Aklına takılanı bana sor, hemen cevaplayayım</button><button type="button" aria-label="Kapat">${ic("x")}</button>`;
      const sil = () => k.remove(), t = setTimeout(sil, 9000);
      k.firstChild.addEventListener("click", () => { clearTimeout(t); sil(); ac(); }); k.lastChild.addEventListener("click", sil); asD.addEventListener("click", sil, { once: true });
      document.body.append(k);
    };
    if (!selamVar) setTimeout(selam, 5000);
  }

  /* ——— İletişim formu ———
     WordPress'in cevabı başka adresten geldiği için okunamaz. Bu yüzden form görünmez çerçeveye gönderilir; WordPress gönderiyi kaydederse
     çerçeveyi bu sitedeki /iletisim/alindi/ sayfasına yönlendirir ve o sayfa haber verir. Haber gelmeden "alındı" denmez. */
  function iletisim() {
    const f = $("#iletisim-form"), hata = $(".hata", f), dugme = $("button[type=submit]", f), BEKLE = 15000;
    let cerceve = null, sure = 0, acik = false;
    /* Aramadan ve durak kartlarından gelen bağlantı konuyu ve yeri hazır yazar: #konu=hata&yer=… ("#" sonrası sunucuya gitmez).
       Ziyaretçinin yazdığı bir şeyin üstüne yazılmaz. */
    const HAZIR = {
      oneri: ["Öneri", (y) => `Rehbere eklenmesini öneririm: ${y}`, "Biliyorsan semtini ve neden gezilmesi gerektiğini de yaz."],
      hata: ["Sorun veya hata", () => "", "Yanlış olanı ve doğrusunu yaz. Kapıdaki levhada ya da resmî bir sayfada gördüysen onu da belirt."],
    };
    function hazirla() {
      const h = new URLSearchParams(location.hash.slice(1)), t = HAZIR[h.get("konu")]; if (!t) return;
      const y = (h.get("yer") || "").trim().slice(0, 160), m = $("#i-mesaj"), r = $$("input[type=radio]", f).find((x) => x.value === t[0]);
      if (r) r.checked = true;
      if (y && !$("#i-yer").value) $("#i-yer").value = y;
      if (!m.value.trim() && y) m.value = t[1](y);
      $("#i-mesaj-y").textContent = t[2];
      m.focus({ preventScroll: true }); m.setSelectionRange(m.value.length, m.value.length);
      $("#iletisim-kutu").scrollIntoView({ block: "start" });
    }
    addEventListener("hashchange", hazirla); hazirla();
    const yaz = (m) => { hata.textContent = m; hata.hidden = !m; };
    const bitir = () => { clearTimeout(sure); if (cerceve) cerceve.remove(); cerceve = null; dugme.disabled = false; dugme.textContent = "Gönder"; };
    f.addEventListener("submit", (e) => {
      yaz("");
      const m = f.querySelector("textarea");
      if (!m.value.trim()) { e.preventDefault(); m.value = ""; yaz("Mesaj boş görünüyor. Birkaç kelime yazıp yeniden gönder."); m.focus(); return; }
      if (navigator.onLine === false) { e.preventDefault(); yaz("İnternet bağlantın yok. Yazdıkların duruyor; bağlanınca yeniden gönder."); return; }
      if (cerceve) { e.preventDefault(); return; }
      if (acik) { acik = false; f.target = "_blank"; return; }
      cerceve = document.createElement("iframe"); cerceve.name = "iletisim-cerceve"; cerceve.hidden = true; cerceve.title = "Form gönderimi"; document.body.append(cerceve);
      f.target = cerceve.name; dugme.disabled = true; dugme.textContent = "Gönderiliyor…";
      sure = setTimeout(() => { bitir(); yaz("Mesajının ulaştığına dair onay gelmedi. Yazdıkların duruyor. ");
        // WordPress bazen önce tarayıcıyı denetler; bu denetim görünmez çerçevede bitmeyebilir, yeni sekmede biter.
        const b = document.createElement("button"); b.type = "button"; b.className = "btn kucuk"; b.textContent = "Yeni sekmede gönder"; b.addEventListener("click", () => { acik = true; f.requestSubmit(); }); hata.append(b); }, BEKLE);
    });
    addEventListener("message", (e) => {
      if (e.origin !== location.origin || e.data !== "zr-iletisim-alindi" || !cerceve || e.source !== cerceve.contentWindow) return;
      bitir(); f.reset();
      const k = $("#iletisim-kutu");
      k.innerHTML = `<div class="alindi" tabindex="-1" role="status">${ic("check")}<h2>Mesajın alındı</h2><p>Yazdığın için teşekkürler.</p><div class="dugmeler"><button class="btn" type="button">Yeni mesaj yaz</button></div></div>`;
      k.querySelector("button").addEventListener("click", () => { k.replaceChildren(f); $("input", f).focus(); });
      k.firstElementChild.focus();
    });
  }

  if (sayfa === "yok") ZR_SAY.olay("bulunamayan-sayfa" + location.pathname); else if (sayfa !== "alindi") ZR_SAY.sayfa();

  const SAYFA = { iletisim, ana: () => { bugunKur(); ana(); }, guzergahlar: simdiKur, "tarihte-bugun": tarihte, "rota-olustur": olustur, rota: () => { grupKur(); rotaSayfa(); }, durak: durakSayfasi, ulasim, ramazan: () => ZR_RAMAZAN({ $, $$, veri, istanbul, haritaKur, buyutKur, imk, esc }), hesabim: () => { hesabim(); ayarlar(); }, rotalarim, haklarim };
  try { kucukCizimler(); if (SAYFA[sayfa]) SAYFA[sayfa](); } catch (e) { console.error(e); }
})();
