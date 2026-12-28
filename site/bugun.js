/* Ana sayfadaki "Bugün İstanbul'da" bölümü ve "Tarihte bugün İstanbul" sayfası (/tarihte-bugun/).
   Olaylar site/tarih.json'dadır. Çizimleri kaynak/cizim/yap.js kurar; burada yalnızca adları ve sürümü okunur (site/cizim.json). Hangi günün gösterileceği, güneş ve haftalık tatiller ziyaretçinin tarayıcısında belli olur (site.js, bugunKur).
   Kural: olayın günü kaynakta açıkça yazar, cümle kaynağın söylediğinden fazlasını söylemez. Yeni olay eklemek: README, "Bugün İstanbul'da".
   Bu dosya yönetici panelinde tarayıcıda da çalışır: Node'a özgü hiçbir şey kullanılmaz. */
module.exports = function (S) {
  const { V, CIZIM, BOLUM, ROTALAR, RAM, yol, KOK, esc, ic, sayfa, kod, PLAN } = S;
  const AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"], AY_KOD = ["ocak", "subat", "mart", "nisan", "mayis", "haziran", "temmuz", "agustos", "eylul", "ekim", "kasim", "aralik"];
  const DURAK = new Map(ROTALAR.flatMap((r) => r.duraklar.map((d) => [d.b.s, d]))), SAYFA = { ulasim: "Ulaşım" }, iki = (n) => String(n).padStart(2, "0");

  /* Durağın başındaki "~": olay orada değil yakınında geçti. "=": durak yerine sitenin bir sayfası. Durak sonradan silinirse olay kalır, bağlantısı yazılmaz. */
  const olaylar = V.gunler.map(([t, ciz, yer, m, k, yan]) => {
    const [g, a, y] = t.split(".").map(Number), s = yer.replace(/^[~=]/, ""), d = DURAK.get(s), [ad, ek] = k.split(":"), K = V.kaynak[ad];
    return { g, a, y, ciz, m, durakta: /\bdurakta\b/.test(yan), tarih: `${g} ${AY[a - 1]} ${y}`, yakin: yer[0] === "~", yer: yer[0] === "=" ? [SAYFA[s], yol[s]] : d ? [d.ad, d.b.u] : ["", ""], yan: /\byan\b/.test(yan), kaynak: [K[0], K[1] + (ek || "")] };
  }).sort((p, q) => p.a - q.a || p.g - q.g), genel = olaylar.filter((o) => !o.durakta); // "durakta": yalnızca durağın kendi sayfasında
  const surum = CIZIM.surum, cizimler = [...new Set([...genel.map((o) => o.ciz), ...Object.values(V.durak)])], resim = (k) => `${KOK}a/cizim/${k}.svg?v=${surum}`; for (const k of cizimler) if (!CIZIM.adlar.includes(k)) throw new Error(`site/tarih.json: "${k}" adında bir çizim yok (kaynak/cizim/yap.js)`);

  /* Haftalık tatiller durağın saat notundan okunur (kaynak/plan.js); 0 pazar, 1 pazartesi. İlk dörtte en çok sorulan yerler görünür. */
  const ONCE = ["dolmabahce-sarayi", "topkapi-sarayi", "kapalicarsi", "rumeli-hisari", "yildiz-sarayi", "beylerbeyi-sarayi", "kanuni-sultan-suleyman-turbesi", "sultan-birinci-ahmed-turbesi", "deniz-muzesi"], sira = (d) => (ONCE.includes(d.b.s) ? ONCE.indexOf(d.b.s) : 99);
  const tatil = ROTALAR.flatMap((r) => r.duraklar.map((d) => ({ d, r, g: d.saat ? PLAN.coz(d.saat).kapali.map((x) => x.g) : [] }))).filter((x) => x.g.length).sort((p, q) => sira(p.d) - sira(q.d)).map((x) => [x.d.ad, x.d.b.u, x.r.name, x.g]);

  /* Olayın çizimi, bağlandığı durağın kendi çizimiyse durağın kısa adı (sayfa geçişi için, site/gecis.js) */
  const kendi = (o) => { const s = (/\/durak\/([^/]+)\/$/.exec(o.yer[1]) || [])[1]; return s && !o.yakin && V.durak[s] === o.ciz ? s : ""; };
  const veri = JSON.stringify({ c: surum, o: genel.map((o) => [o.g, o.a, o.y, o.ciz, o.m, ...o.yer, o.yakin ? 1 : 0, ...o.kaynak, kendi(o)]), k: tatil });
  const ramazan = (() => { const s = new Date(Date.parse(RAM.bas + "T00:00:00Z") + (RAM.vakit.length - 1) * 864e5).toISOString().slice(0, 10); return `data-ram="${RAM.bas},${s}"`; })();

  /* Güneşin yolu: ufuk y = 150. Yay ve güneş site.js'te çizilir; kıyıdaki şehir ve dalgalar burada durur. */
  const SEHIR = "M0 150h84l3 -5h5v-23l3 -10l3 10v23h8v-9h7c0 -13 8 -20 18 -20s18 7 18 20h7v9h8v-23l3 -10l3 10v23h5l3 5h62l3 -5h6v-18h-2v-3.500h2.500l5.500 -14l5.500 14h2.500v3.500h-2v18h6l3 5h157";
  const bolum = () => `<section class="bolum kap bgn" id="bugun" aria-labelledby="bugun-b" data-veri="${KOK}a/bugun.json?v=${kod(veri)}" data-cizim="${KOK}a/cizim/" ${ramazan}>
<div class="bolum-bas" data-g><h2 id="bugun-b">Bugün İstanbul’da</h2><p class="bgn-gun">Tarihte bugün ne oldu, güneş ne zaman batıyor, hangi duraklar kapalı?</p></div>
<div class="bgn-k">
<article class="bgn-1" data-g><div class="bgn-u"><p class="bgn-e">Tarihte bugün</p><div class="bgn-n" hidden><button type="button" data-bgn="-1" aria-label="Önceki olay">${ic("once")}</button><button type="button" data-bgn="1" aria-label="Sonraki olay">${ic("fwd")}</button></div></div>
<div class="bgn-y"><h3>${genel.length} olay</h3><p class="bgn-m">İstanbul’un camilerinde, türbelerinde ve saraylarında hangi gün ne oldu? Kaynağıyla, günü gününe.</p><div class="bgn-d"><a class="btn kucuk bgn-yer" hidden></a><a class="btn kucuk yumusak" href="${yol.tarihte}">Bütün yılın olayları</a><a class="bgn-s" target="_blank" rel="noopener nofollow" hidden></a></div></div>
<div class="bgn-c"></div></article>
<article class="bgn-2" data-g><p class="bgn-e">Güneş</p><h3></h3><svg viewBox="0 36 420 150" aria-hidden="true"><path class="yol"/><path class="gd"/><circle r="11"/><path class="sh" d="${SEHIR}"/><path class="pn" d="M123 141v-5a3 3 0 0 1 6 0v5M133 141v-5a3 3 0 0 1 6 0v5M143 141v-5a3 3 0 0 1 6 0v5M131 116v-5M250 145v-6a3 3 0 0 1 6 0v6M250 126h6"/><path class="dn" d="M118 161h26M168 170h34M206 160h20M252 168h30M286 159h18M136 175h16"/><text x="46" y="180" text-anchor="middle"></text><text x="374" y="180" text-anchor="middle"></text></svg><p class="bgn-m"></p><p class="ince"></p></article>
<article class="bgn-3" data-g><div class="bgn-u"><p class="bgn-e">Haftalık tatil</p><div class="bgn-t" role="group" aria-label="Gün"><button type="button" data-gun="0" aria-pressed="true">Bugün</button><button type="button" data-gun="1" aria-pressed="false">Yarın</button></div></div><div class="bgn-l" aria-live="polite"></div></article>
<article class="bgn-4" id="bgn-hepsi" hidden></article>
</div></section>`;

  const ISO = (o) => `${String(o.y).padStart(4, "0")}-${iki(o.a)}-${iki(o.g)}`;

  /* ——— Bütün yıl: /tarihte-bugun/ ——— */
  const satir = (o) => `<li data-g data-ag="${iki(o.a)}-${iki(o.g)}"><img src="${resim("k/" + o.ciz)}" srcset="${resim("k/" + o.ciz)} 420w, ${resim(o.ciz)} 900w" sizes="(max-width: 640px) 104px, 340px" alt="" width="224" height="150" loading="lazy" decoding="async"${kendi(o) ? ` data-ck="${kendi(o)}" data-c="${resim(o.ciz)}"` : ""}><div><h3><time datetime="${ISO(o)}">${o.tarih}</time></h3><p>${esc(o.m)}</p><p class="ince">${o.yer[1] ? `<a href="${o.yer[1]}">${o.yakin ? "Yakınındaki durak: " : ""}${esc(o.yer[0])}</a>` : ""}<a href="${esc(o.kaynak[1])}" target="_blank" rel="noopener nofollow">Kaynak: ${esc(o.kaynak[0])}</a></p></div></li>`;
  const tarihteSayfa = () => sayfa({ dosya: "tarihte-bugun/index.html", s: "", id: "tarihte-bugun", gecis: true, baslik: "Tarihte bugün İstanbul", ozet: `İstanbul’un camileri, türbeleri, sarayları ve müzeleriyle ilgili ${genel.length} olay, günü gününe ve kaynağıyla.`,
    govde: `<div class="kap"><header class="sayfa-bas"><span class="goz">${genel.length} olay</span><h1>Tarihte bugün İstanbul</h1><p class="ozet">İstanbul’un camilerinde, türbelerinde ve saraylarında hangi gün ne oldu? Her olayın altında kaynağı yazar.</p>
<nav class="bgn-ay" aria-label="Aylar">${AY.map((a, i) => `<a href="#${AY_KOD[i]}">${a}</a>`).join("")}</nav></header>
${AY.map((a, i) => `<section class="bolum bgn-as" id="${AY_KOD[i]}"><h2>${a}</h2><ul class="bgn-ls">${genel.filter((o) => o.a === i + 1).map(satir).join("\n")}</ul></section>`).join("\n")}
<section class="bolum"><div class="ipucu" data-g><span class="menu-sim">${ic("ampul")}</span><p><strong>Yalnızca günü kaynakta açıkça yazan olayları aldık.</strong> 1582’den önceki günler Jülyen takvimine göredir. Çizimler temsilîdir. Yanlış gördüğün ya da eklenmesini istediğin bir olay varsa <a href="${yol.iletisim}">bize yaz</a>.</p></div></section></div>` });

  /* ——— Durak sayfası ——— Durağın kendi çizimi ve orada geçen olaylar, yıl sırasıyla. "Yakınında" geçenler alınmaz; "yan" olaylar uzun listede düğmeyle açılır (site.js durakSayfasi). */
  const durak = {
    /* Listelerdeki küçük çizim (rota sayfası, yakındaki duraklar, önceki ve sonraki durak): site.js kucukCizimler doldurur, sayfa geçişinde büyüyüp durak sayfasının çizimi olur (site/gecis.js). bag: kendisi bağlantı mı? */
    kucuk: (d, bag) => { const ad = V.durak[d.b.s]; return ad ? `<${bag ? `a href="${d.b.u}" tabindex="-1"` : "span"} class="dk-kz bgn-c" data-ck="${d.b.s}" data-c="${resim(ad)}" data-k="${resim("k/" + ad)}" aria-hidden="true"></${bag ? "a" : "span"}>` : ""; },
    /* Altında çizimin bölümleri: her düğme bölümün sınırını (data-y, 1/6 birim) ve işaretinin yerini taşır; dokununca öne çıkarma site.js durakCizimi */
    ciz: (d) => {
      const ad = V.durak[d.b.s]; if (!ad) return ""; const B = BOLUM[ad] || [];
      return `<div class="dk-cz" id="dk-cz"><div class="dk-gk">${CIZIM.ic.includes(ad) ? "" : `<div class="dk-is" role="group" aria-label="Çizimin ışığı">${[["sabah", "Sabah"], ["gunduz", "Gündüz"], ["aksam", "Akşam"], ["gece", "Gece"]].map(([k, t]) => `<button type="button" data-is="${k}" aria-pressed="false">${t}</button>`).join("")}</div>`}<div class="dk-ciz bgn-c" data-ciz="${resim(ad)}" role="img" aria-label="${esc(d.ad)}, temsilî çizim"><noscript><img src="${resim(ad)}" alt=""></noscript></div></div>${B.length ? `
<div class="dk-bl"><div class="dk-bd" role="group" aria-label="Çizimin bölümleri">${B.map(([b, , y, x1, y1]) => `<button type="button" aria-pressed="false" data-y="${y}" data-n="${x1} ${y1}">${esc(b)}</button>`).join("")}</div>
<div class="dk-by" aria-live="polite"><p class="dk-bi">Çizimde ya da düğmelerde bir bölüme dokun; öne çıksın, kısaca anlatalım.</p>${B.map(([b, m]) => `<p><b>${esc(b)}</b> ${esc(m)}</p>`).join("")}</div></div>` : ""}</div>`;
    },
    olay: (d) => {
      const L = olaylar.filter((o) => !o.yakin && o.yer[1] === d.b.u).sort((p, q) => p.y - q.y || p.a - q.a || p.g - q.g);
      if (!L.length) return "";
      return `<section class="kart" id="tarih"><h2>${ic("takvim")}Bu durağın tarihinden</h2>
<ol class="dk-ol">${L.map((o) => `<li data-ag="${iki(o.a)}-${iki(o.g)}"${o.yan ? ' class="dk-yan"' : ""}><time datetime="${ISO(o)}">${o.tarih}</time><p>${esc(o.m)}</p><p class="ince"><a href="${esc(o.kaynak[1])}" target="_blank" rel="noopener nofollow">Kaynak: ${esc(o.kaynak[0])}</a></p></li>`).join("")}</ol>${L.some((o) => o.yan) ? '<button class="btn kucuk yumusak" type="button" data-hepsi hidden></button>' : ""}
<p class="ince"><a href="${yol.tarihte}">Bütün İstanbul’un ${genel.length} olayı</a>${V.durak[d.b.s] ? ". Sayfadaki çizim temsilîdir." : ""}</p></section>`;
    },
  };

  // Arama ve asistan için: ay ay, tek metin
  const bilgi = () => AY.map((a, i) => [`Tarihte bugün: ${a}`, `${yol.tarihte}#${AY_KOD[i]}`, genel.filter((o) => o.a === i + 1).map((o) => `${o.tarih}: ${o.m}`).join(" ")]);
  return { bolum, tarihteSayfa, veri, cizimler, durak, bilgi, sayi: genel.length };
};
