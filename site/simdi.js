/* "Şimdi ne gezebilirim?" (ana sayfa): verilen sürede, o saatte açık olduğu bilinen duraklardan kısa rotalar önerir.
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
