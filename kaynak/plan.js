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
