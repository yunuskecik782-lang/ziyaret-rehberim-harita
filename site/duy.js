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
