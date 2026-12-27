/* İngilizce sayfalar: /en/ ve üç rota (/en/<adres>/). Metinler site/en.json'dadır; durakların sırası, saati, ücreti, uyarısı ve yürüyüşü
   Türkçe sayfayla aynı yerden okunur, elle yazılmaz.
   Kural: İngilizcede Türkçe sayfada yazmayan saat, ücret ya da dinî bilgi bulunmaz. Saat satırı aşağıdaki sözlükle çevrilir; sözlükte olmayan bir söz geçerse
   o satır çevrilmez, ziyaretçi Türkçe sayfaya yollanır ve yapım çıktısı bunu söyler. Türkçe metin değişince çevirinin kodu tutmaz: eski çeviri kalır,
   altında "The Turkish page is newer" yazar ve yapım çıktısı yeni kodu verir.
   Sayfalar kendi küçük betiğiyle çalışır (site/en-sayfa.js); hesap, kayıt ve asistan yoktur.
   Bu dosya yönetici panelinde tarayıcıda da çalışır: Node'a özgü hiçbir şey kullanılmaz. */
const AY = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const AY_TR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
const GUN = ["Sundays", "Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays"], GUN_TR = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
const KISA = { Paz: "Sun", Pzt: "Mon", Sal: "Tue", Çar: "Wed", Per: "Thu", Cum: "Fri", Cmt: "Sat" };
const tarih = (iso) => { const [y, a, g] = iso.split("-").map(Number); return `${g} ${AY[a - 1]} ${y}`; };
// Türkçede binlik nokta, ondalık virgüldür; İngilizcede tersi.
const sayi = (t) => t.replace(/\d[\d.]*(?:,\d+)?/g, (x) => x.replace(/[.,]/g, (c) => (c === "." ? "," : ".")));
const para = (t) => (t.endsWith("€") ? "€" + sayi(t.slice(0, -2)) : sayi(t));

/* ——— Saat ve ücret sözlüğü ——— Her parça bütünüyle bir kalıba uymalıdır: [kalıp, İngilizcesi, kapalı gün (0 pazar)] */
const R = (s) => new RegExp("^" + s.replace(/SS/g, "(\\d\\d:\\d\\d–\\d\\d:\\d\\d)").replace(/S1/g, "(\\d\\d:\\d\\d)").replace(/PP/g, "(\\d[\\d.,]* (?:TL|€))").replace(/GG/g, "(" + GUN_TR.join("|") + ")") + "$");
const kimse = { yerli: "Turkish citizens", yabancı: "foreign visitors" }, zaman = { yaz: "summer", kış: "winter", "hafta içi": "weekdays", "hafta sonu": "weekends" };
const SOZ = [
  [R("SS"), (m) => m[1]], [R("PP"), (m) => para(m[1])], [R("[Üü]cretsiz"), () => "free"],
  [R("Her gün(?: (yaklaşık ))?(?: ?SS)?"), (m) => "open daily" + (m[2] ? (m[1] ? " about " : " ") + m[2] : "")],
  [R("GG kapalı"), (m) => "closed on " + GUN[GUN_TR.indexOf(m[1])], (m) => GUN_TR.indexOf(m[1])],
  [R("(yaz|kış|hafta içi|hafta sonu) SS(?: \\(gişe S1\\))?"), (m) => `${zaman[m[1]]} ${m[2]}${m[3] ? ` (last tickets ${m[3]})` : ""}`],
  [R("(kışın )?gişe S1"), (m) => `last tickets ${m[2]}${m[1] ? " in winter" : ""}`], [R("gişe SS"), (m) => "ticket office " + m[1]],
  [R("(kombine bilet: )?(yerli|yabancı) PP"), (m) => `${m[1] ? "combined ticket: " : ""}${kimse[m[2]]} ${para(m[3])}`],
  [R("PP \\((" + AY_TR.join("|") + ") (\\d{4})\\)"), (m) => `${para(m[1])} (${AY[AY_TR.indexOf(m[2])]} ${m[3]})`],
  [R("T\\.C\\. kimliğiyle SS arası PP"), (m) => `${para(m[2])} with a Turkish ID between ${m[1].replace("–", " and ")}`],
  [R("(Pzt|Sal|Çar|Per|Cum|Cmt|Paz)–(Pzt|Sal|Çar|Per|Cum|Cmt|Paz) (yaklaşık )?SS"), (m) => `${KISA[m[1]]}–${KISA[m[2]]} ${m[3] ? "about " : ""}${m[4]}`],
  [R("pazar ve dinî bayramlarda kapalı"), () => "closed on Sundays and religious holidays", () => 0], [R("dinî bayramlarda kapalı"), () => "closed on religious holidays"],
  [R("dükkânlar yaklaşık SS"), (m) => "shops about " + m[1]], [R("güncel ücret gişede"), () => "ask the current price at the ticket office"],
  [R("ibadet ve T\\.C\\. vatandaşları ücretsiz"), () => "free for worship and for Turkish citizens"], [R("İbadet ücretsiz"), () => "free for worship"],
  [R("cuma turistik ziyarete kapalı"), () => "closed to sightseeing on Fridays", () => 5], [R("ziyaretçi galerisi PP"), (m) => "visitor gallery " + para(m[1])],
  [R("cuma SS galeri kapalı"), (m) => `gallery closed on Fridays ${m[1]}`], [R("Namaz vakitleri dışında ziyaret"), () => "visits outside prayer times"],
  [R("Müzekart geçerli; tekne ücreti ayrı"), () => "Müzekart accepted; the boat fare is separate"],
];
/** Saat satırının İngilizcesi: { t, kapali } ya da çevrilemezse null */
function saatEn(t) {
  let kapali = -1, iyi = true;
  const c = t.split(" · ").map((p) => p.split(", ").map((x) => { for (const [k, f, g] of SOZ) { const m = k.exec(x); if (m) { if (g) kapali = g(m); return f(m); } } iyi = false; return x; }).join(", ")).join(" · ");
  return iyi ? { t: c[0].toUpperCase() + c.slice(1), kapali } : null;
}
// Saati yazmayan duraklar: site/durak.js'teki genel kuralların İngilizcesi
const KURAL = {
  cami: "General rule: opens one hour before the noon prayer at the latest and closes after the night prayer. Visit outside prayer times.",
  dis: "Seen from the outside", acik: "Open area, can be seen at any hour", yok: "It may be closed. Ask before you go.", "": "Opening hours not confirmed. Ask before you go.",
};
const sureEn = (t) => t.replace("≈ ", "about ").replace(/,(\d)/, ".$1").replace("saat", "hours").replace("dk", "min");

module.exports = function (S) {
  const { V, ROTALAR, yol, KOK, TAM, esc, ic, zLogo, kod, YURU, IC, KONTROL, UCRET_TARIH, kabuk, gorsel, googleYol } = S;
  const EN = KOK + "en/", ESKI = [], rotalar = Object.keys(V.rota).map((id) => ({ r: ROTALAR.find((x) => x.id === id), v: V.rota[id] })).filter((x) => x.r).map((x) => ({ ...x, u: EN + x.v.s + "/" }));
  const k5 = (d) => d.lat.toFixed(5) + "," + d.lng.toFixed(5), mt = (m) => (m < 1000 ? Math.max(10, Math.round(m / 10) * 10) + " m" : (m / 1000).toFixed(1) + " km");
  const tr = (t) => `<span lang="tr">${esc(t)}</span>`, eski = (k, yeni, eskisi) => { if (yeni === eskisi) return false; ESKI.push(`${k}: ${yeni}`); return true; };
  const rotaKod = (r) => kod([r.name, r.lede, ...r.m.about, r.m.how.start, r.m.how.along, r.m.how.back, ...r.m.tip].join("|")), durakKod = (d) => kod([d.ad, d.acik, d.b.ek].join("|"));
  const adabKod = (id) => kod(IC.adab.gruplar.flatMap((g) => g.maddeler).filter((m) => m[0] === id).map((m) => m[1] + "|" + m[2]).join());

  /* ——— Ortak parçalar ——— */
  const haplar = (r) => `<div class="haplar"><span class="hap">${ic("pin")}${r.duraklar.length} stops</span><span class="hap">${ic("clock")}${sureEn(r.sure)}</span><span class="hap">${ic("walk")}${sayi(r.km)} on foot</span>${r.tasit.length ? `<span class="hap">${ic("tram")}${r.tasit.length === 1 ? "1 transit ride" : r.tasit.length + " transit rides"}</span>` : ""}</div>`;
  const ust = (trYol) => `<header class="ust"><div class="ust-ic"><a class="marka" href="${EN}" aria-label="Ziyaret Rehberim, English home">${zLogo("ust")}<span class="marka-y"><b>Ziyaret</b> Rehberim</span></a>
<nav class="en-gezin" aria-label="Main menu"><a href="${EN}#routes">Routes</a><a href="${EN}#before-you-go">Before you go</a><a class="en-dil" href="${trYol}" hreflang="tr" lang="tr">Türkçe</a></nav></div></header>`;
  const alt = (trYol) => `<footer class="alt"><div class="kap en-alt"><nav aria-label="English pages"><a href="${EN}">English home</a>${rotalar.map((x) => `<a href="${x.u}">${esc(x.v.ad)}</a>`).join("")}</nav>
<nav aria-label="Turkish pages"><a href="${trYol}" hreflang="tr">This page in Turkish</a><a href="${yol.iletisim}" hreflang="tr">Tell us about a mistake (form in Turkish)</a><a href="${yol.gizlilik}" hreflang="tr">Privacy (in Turkish)</a></nav></div>
<div class="alt-taban"><div class="kap"><p>Maps and walking paths © <a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a> contributors · Satellite images: Esri</p><p>Opening hours, prices and timetables can change. Check them before you set out.</p></div></div></footer>`;
  const sayfaYaz = ({ dosya, baslik, ozet, govde, trYol, img, veri, harita, iz }) => {
    const adres = TAM + EN + dosya, ld = [{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: iz.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x[0], item: TAM + x[1] })) }];
    return kabuk({ dosya: "en/" + dosya + "index.html", adres, dil: "en", yerel: "en_US", baslik, ozet, img, trAdres: TAM + trYol, enAdres: adres, ld, harita, veri,
      govde: `<a class="gizli" href="#content">Skip to content</a>\n${S.ZEMIN}\n${ust(trYol)}\n<main id="content">\n${iz.length > 1 ? `<nav class="kirinti kap" aria-label="Breadcrumb"><ol>${iz.map((x, i) => `<li>${i === iz.length - 1 ? `<span aria-current="page">${esc(x[0])}</span>` : `<a href="${x[1]}">${esc(x[0])}</a>`}</li>`).join("")}</ol></nav>\n` : ""}${govde}\n</main>\n${alt(trYol)}` });
  };
  const adab = () => V.adab.map((m) => { eski("adab " + m[0], adabKod(m[0]), m[4]); return `<li>${ic(m[1])}<span><b>${m[2]}</b>${m[3]}</span></li>`; }).join("");

  /* ——— Rota sayfası ——— */
  function durakYaz(r, d, k) {
    const v = V.durak[d.k], s = d.saat ? saatEn(d.saat) : { t: KURAL[d.b.kural] || KURAL[""], kapali: -1 }, u = d.b.uyari, sonra = r.duraklar[k + 1], ad = v ? v.ad : d.ad, sira = r.duraklar.indexOf(d);
    if (!s) ESKI.push(`${d.k} saat satırı çevrilemedi: ${d.saat}`);
    if (!v) ESKI.push(`${d.k} (${d.ad}) İngilizcesi yok, kodu ${durakKod(d)}`);
    const eskidi = v && eski(d.k, durakKod(d), v.kod), uy = u ? (v && v.uyari && v.uyari[1] === kod(u[0]) ? v.uyari[0] : "There is a temporary notice for this stop. See the Turkish page.") : "";
    if (u && !(v && v.uyari && v.uyari[1] === kod(u[0]))) ESKI.push(`${d.k} uyarı: ${kod(u[0])}`);
    let ileri = "";
    if (sonra) {
      const b = YURU.bacak[k5(d) + ";" + k5(sonra)], e = V.durak[sonra.k], ad2 = esc(e ? e.ad : sonra.ad);
      ileri = r.tasit.includes(sira) ? `<p class="en-ileri">${ic("tram")}<span>To ${ad2}: <a href="https://www.google.com/maps/dir/?api=1&amp;origin=${d.lat},${d.lng}&amp;destination=${sonra.lat},${sonra.lng}&amp;travelmode=transit" target="_blank" rel="noopener">by public transport${ic("ext")}</a></span></p>`
        : `<p class="en-ileri">${ic("walk")}<span>To ${ad2}: ${b ? `${mt(b[0])}, about ${Math.max(1, Math.round(b[0] / 75))} min on foot` : "on foot"}</span></p>`;
    }
    return { kapali: s ? s.kapali : -1, ad, html: `<article class="durak" id="stop-${d.n}"${s && s.kapali >= 0 ? ` data-kapali="${s.kapali}"` : ""}><span class="no">${d.n}</span><div class="durak-y"><h3>${esc(ad)}</h3>
<div class="durak-m"><span class="etiket" lang="tr">${esc(d.ad)}</span>${v && v.yer ? `<span>${esc(v.yer)}</span>` : tr(d.yer)}</div>
${v ? `<p class="durak-a">${esc(v.m)}</p>` : ""}<div class="durak-s">${ic("clock")}<span>${s ? esc(s.t) : `See the <a href="${d.b.u}" hreflang="tr">Turkish page</a> for the current hours.`}${v && v.ek ? " · " + esc(v.ek) : ""}</span></div>${uy ? `<p class="dk-uyari" data-son="${esc(u[1] || "")}">${ic("bilgi")}<span>${esc(uy)}${u[1] ? ` (until ${tarih(u[1])})` : ""}</span></p>` : ""}
<div class="dugmeler"><button class="btn kucuk yumusak" type="button" data-goster="${k}">${ic("pin")}Show on map</button><a class="btn kucuk" href="${googleYol(d)}" target="_blank" rel="noopener">Directions${ic("ext")}</a></div>${ileri}
<p class="durak-k"><a href="${d.b.u}" hreflang="tr">Page in Turkish</a><span>Checked: ${tarih(d.b.kontrol)}</span></p>${eskidi ? `<p class="durak-k">The Turkish page is newer than this translation.</p>` : ""}</div></article>` };
  }
  function rotaSayfa({ r, v, u }) {
    const n = r.duraklar.length, D = r.duraklar.map((d, k) => durakYaz(r, d, k)), eskidi = eski(r.id, rotaKod(r), v.kod), cami = r.id === "r4";
    const cizgi = r.duraklar.slice(1).map((d, i) => { const b = r.tasit.includes(i) ? null : YURU.bacak[k5(r.duraklar[i]) + ";" + k5(d)]; return b ? b[1] : null; });
    const govde = `<div class="kap">
<header class="rota-bas"><span class="goz">${esc(v.tur)}</span><h1>${esc(v.ad)}</h1><p class="ozet">${esc(v.soz)}</p>${haplar(r)}
<nav class="atla" aria-label="On this page"><a href="#getting-there">${ic("tram")}Getting there</a><a href="#stops">${ic("pin")}Stops</a>${cami ? `<a href="#mosques">${ic("kalp")}Visiting mosques</a>` : ""}</nav></header>
<div class="harita-kart" id="harita-kart"><div class="harita" id="harita" role="application" aria-label="Map of the route ${esc(v.ad)}"></div>
<div class="h-dugme"><button type="button" data-h="buyut" aria-pressed="false">${ic("buyut")}<span>Enlarge</span></button><button type="button" data-h="uydu" aria-pressed="false">${ic("layers")}<span>Satellite</span></button><button type="button" class="kare" data-h="konum" aria-label="Show my location" title="Show my location">${ic("loc")}</button></div>
<div class="harita-alt"><span id="h-kaynak">© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors</span><span class="sag" id="h-durum" role="status">${r.tasit.length ? "Solid line on foot, dashed line by public transport" : "Stops are numbered in order"}</span></div></div>

<section class="once" aria-label="Before you set out"><div class="ipucu bugun" id="bugun-not" hidden><span class="menu-sim">${ic("clock")}</span><p></p></div>
<div class="ipucu"><span class="menu-sim">${ic("ampul")}</span><p><strong>Tip</strong> ${esc(v.ipucu)}</p></div></section>

<section class="bolum" id="stops"><div class="bolum-bas"><span class="kicker">Stops</span><h2>${n} stops, in order</h2></div>
<div class="duraklar">${D.map((x) => x.html).join("\n")}</div></section>

<section class="bolum bilgi">
<div class="kart"><h2>About this route</h2>${v.hakkinda.map((p) => `<p>${esc(p)}</p>`).join("")}${eskidi ? `<p class="ince">The Turkish page is newer than this translation.</p>` : ""}</div>
<div class="kart" id="getting-there"><h2>Getting there</h2><div class="uclu"><div class="nasil"><b>${ic("pin")}Start</b><p>${esc(v.basla)}</p></div><div class="nasil"><b>${ic("walk")}Along the way</b><p>${esc(v.boyunca)}</p></div><div class="nasil"><b>${ic("tram")}Getting back</b><p>${esc(v.donus)}</p></div></div></div>
${cami ? `<div class="kart" id="mosques"><h2>Visiting mosques</h2><ul class="en-adab">${adab()}</ul></div>` : ""}
<div class="dugmeler">${rotalar.filter((x) => x.r !== r).map((x) => `<a class="btn" href="${x.u}">${esc(x.v.ad)}${ic("fwd")}</a>`).join("")}<a class="btn yumusak" href="${EN}#before-you-go">Before you go</a></div>
</section></div>`;
    return { kapali: D, boy: sayfaYaz({ dosya: v.s + "/", baslik: v.ad, ozet: `${v.soz} ${n} stops, ${sayi(r.km)} on foot, ${sureEn(r.sure)}, with a map, opening hours and prices.`, govde, trYol: r.yol, img: `rota-${r.id}.jpg`, harita: true, iz: [["English home", EN], [v.ad, u]],
      veri: { d: r.duraklar.map((d, i) => [d.n, D[i].ad, d.lat, d.lng]), c: cizgi } }) };
  }

  /* ——— /en/ ——— */
  function anaSayfa(kapaliListe) {
    const one = (ad) => { const x = IC.ucret.one.find((y) => y[0] === ad); return x ? sayi(x[1]) : ""; }, bin = one("Tam biniş"), kart = one("İstanbulkart"), banka = one("Banka kartı"), tg = UCRET_TARIH;
    const gunler = GUN.map((g, i) => [g, [...new Set(kapaliListe.filter((x) => x.kapali === i).map((x) => x.ad))], i]).filter((x) => x[1].length).sort((a, b) => ((a[2] + 6) % 7) - ((b[2] + 6) % 7));
    const hava = IC.ulasim.hava.tablo.map((x) => [x[0].replace("İstanbul Hvl.", "Istanbul Airport").replace("Sabiha Gökçen", "Sabiha Gökçen Airport"), x[1].replace("havalimanı otobüsü", "airport bus"), sayi(x[2])]);
    const govde = `<div class="kap"><header class="sayfa-bas"><span class="goz">English pages</span><h1>Istanbul, route by route</h1><p class="ozet">Three routes from this Turkish visiting and sightseeing guide, in English: the stops in order, a map with the walking path, opening hours and prices.</p></header>
<section class="bolum" id="routes" style="padding-top:clamp(20px,3vw,34px)"><h2 class="gizli">Routes</h2><div class="rkartlar">${rotalar.map(({ r, v, u }) => `<article class="rkart ${r.id}"><div class="rkart-g">${gorsel(r, v.ad)}</div>
<div class="rkart-y"><span class="kicker">${esc(v.tur)}</span><h3><a href="${u}">${esc(v.ad)}</a></h3><p>${esc(v.soz)}</p>${haplar(r)}<div class="dugmeler"><a class="btn kucuk koyu" href="${u}">Open the route${ic("fwd")}</a></div></div></article>`).join("\n")}</div></section>
<section class="bolum bilgi" id="before-you-go"><div class="bolum-bas"><span class="kicker">Practical</span><h2>Before you go</h2></div>
<div class="kart"><h3>Closing days</h3><dl class="en-gun">${gunler.map((x) => `<div><dt>${x[0]}</dt><dd>${esc(x[1].join(", "))}</dd></div>`).join("")}</dl><p class="ince">Only the stops of these three routes are listed. Hours were checked on ${tarih(KONTROL)}; the date is also written at every stop.</p></div>
<div class="kart"><h3>Trams, metro and ferries</h3><ul class="yalin-liste">${bin && kart ? `<li>One full-fare ride costs ${bin} with an Istanbulkart. The card itself costs ${kart}.</li>` : ""}<li>The card is sold at the Biletmatik machines in stations and at piers, and at kiosks. Several people can use one card, one after the other.</li>${banka ? `<li>With a contactless bank card a ride costs ${banka}, without a transfer discount.</li>` : ""}<li>On the Marmaray the highest fare is taken at the entrance. Tap your card again when you leave and the difference is refunded.</li></ul>${tg ? `<p class="ince">Fares of ${tarih(tg)}, from the <a href="${esc(IC.ucret.kaynak[1])}" target="_blank" rel="noopener nofollow" hreflang="tr">official fare list (PDF, in Turkish)</a>.</p>` : ""}</div>
<div class="kart"><h3>From the airports</h3><table class="tablo kartla en-hava"><thead><tr><th>Where to</th><th>Bus</th><th>Fare</th></tr></thead><tbody>${hava.map((x) => `<tr><td data-b="Where to">${esc(x[0])}</td><td data-b="Bus">${esc(x[1])}</td><td data-b="Fare">${esc(x[2])}</td></tr>`).join("")}</tbody></table>
<p class="ince">By rail: from Istanbul Airport take the M11 metro to Gayrettepe (change to the M2) or to Halkalı (change to the Marmaray). From Sabiha Gökçen take the M4 metro to Ayrılık Çeşmesi, then the Marmaray to Sirkeci.</p></div>
<div class="kart" id="mosques"><h3>Visiting mosques</h3><ul class="en-adab">${adab()}</ul></div></section>
<section class="bolum"><div class="ipucu"><span class="menu-sim">${ic("dunya")}</span><p><strong>The rest of the guide is in Turkish.</strong> <a href="${yol.olustur}" hreflang="tr">The route map</a>, <a href="${yol.guz}" hreflang="tr">all ${ROTALAR.length} routes</a> and <a href="${yol.seyir}" hreflang="tr">Istanbul in 3D</a> are open to you as well.</p></div></section></div>`;
    return sayfaYaz({ dosya: "", baslik: "Istanbul visiting and sightseeing routes", ozet: "Three Istanbul routes in English with a map, the walking path, opening hours, closing days and prices: Topkapı to Vefa, the mosques of Fatih and Eyüp, Galata and the Bosphorus.", govde, trYol: yol.ana, img: "kapak-paylasim.jpg", iz: [["English home", EN]] });
  }

  return {
    en: EN, bul: (r) => { const x = rotalar.find((y) => y.r === r); return x ? x.u : ""; }, adlar: rotalar.map((x) => [x.v.ad, x.u, x.v.soz]),
    sayfalar() { const L = rotalar.map(rotaSayfa); return [anaSayfa(L.flatMap((x) => x.kapali)), ...L.map((x) => x.boy)]; },
    eski: () => [...new Set(ESKI)],
  };
};
