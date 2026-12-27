/* Gün planı: durakta geçen süre, taşıtla geçiş ve saat notundan "o gün, o saatte açık mı" hesabı.
   Süreler tahmindir. Durak başına varsayılan ziyaret süresi, rota sayfalarında yazan toplam süreden çıkarıldı; ziyaretçi her durak için değiştirebilir.
   Saat notu olmayan ya da notu kesin bir şey söylemeyen durak için hiçbir uyarı üretilmez. */
globalThis.ZR_PLAN = (() => {
  "use strict";
  const ZIYARET = { r1: 8, r2: 8, r3: 12, r4: 22, r5: 35, r7: 20, r8: 20, r9: 45 };
  const TASIT_ESIK = 1500, TASIT_HIZ = 250, TASIT_BEKLE = 10; // metre · dakikada metre (15 km/sa) · durağa yürüme ve bekleme
  const GUN = ["pazar", "pazartesi", "salı", "çarşamba", "perşembe", "cuma", "cumartesi"];
  const HARF = "a-zçğıöşüâîû", gunVar = (gun, t) => new RegExp("(^|[^" + HARF + "])" + gun + "(?![" + HARF + "])").test(t);
  const dk = (s) => { const m = /(\d{1,2}):(\d{2})/.exec(s); return m ? +m[1] * 60 + +m[2] : null; };
  const araliklar = (t) => [...t.matchAll(/(\d{1,2}:\d{2})\s*[–-]\s*(\d{1,2}:\d{2})/g)].map((m) => [dk(m[1]), dk(m[2])]);
  const yaz = (m) => { const t = ((Math.round(m) % 1440) + 1440) % 1440; return String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0"); };

  /* not: durağın saat notu · tarih: "2026-12-21" · m: varış (gece yarısından dakika) · sure: kalınacak süre.
     Sonuç: null (uyarı yok) ya da { tur: "gun" | "saat", t: kısa uyarı }. */
  function durum(not, tarih, m, sure = 0) {
    if (!not || !tarih) return null;
    const [y, a, g] = tarih.split("-").map(Number), gun = GUN[new Date(Date.UTC(y, a - 1, g)).getUTCDay()], par = not.toLocaleLowerCase("tr").split(" · ");
    let ilk = Infinity, son = -Infinity;
    for (const p of par) {
      if (/ziyarete kapalı görün/.test(p)) return { tur: "gun", t: "Listede ziyarete kapalı görünüyor" };
      if (p.includes("kapalı")) {
        if (!gunVar(gun, p)) continue;
        const ar = araliklar(p);
        if (!ar.length) return { tur: "gun", t: p.charAt(0).toLocaleUpperCase("tr") + p.slice(1) };
        const c = ar.find((x) => m < x[1] && m + sure > x[0]); if (c) return { tur: "saat", t: `${yaz(c[0])}–${yaz(c[1])} arası kapalı` };
        continue;
      }
      // Yaz ve kış saatleri birlikte yazılıysa en geniş aralık alınır: kesin olmayan durumda uyarı verilmez.
      for (const [b, s] of araliklar(p)) { ilk = Math.min(ilk, b); son = Math.max(son, s); }
      const ek = /yazın (\d{1,2}:\d{2})/.exec(p); if (ek) son = Math.max(son, dk(ek[1]));
    }
    if (son < 0) return null;
    if (m < ilk) return { tur: "saat", t: `Açılış ${yaz(ilk)}` };
    if (m >= son) return { tur: "saat", t: `Kapanış ${yaz(son)}` };
    return null;
  }
  const tasitMi = (kusUcusu, a, b) => kusUcusu > TASIT_ESIK && !(a === "r6" && b === "r6");
  const tasitDk = (m) => TASIT_BEKLE + Math.max(1, Math.round(m / TASIT_HIZ));
  return { ZIYARET, durum, tasitMi, tasitDk, saat: yaz, dk };
})();
