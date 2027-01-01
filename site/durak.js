/* Durak bilgisi ve durak sayfaları (/durak/<ad>/).
   Durağın saati, adı ve yeri kaynak/data.js'tedir; burada ona eklenenler durur: kalıcı adres, kaynak, son kontrol günü, genel kural, kolaylıklar (site/durak-ek.json)
   ve yakındaki tuvalet, su, bank kayıtları (site/olanak.json, kaynak/olanak.py üretir).
   Kural: kaynağı olmayan saat yazılmaz; bilinmeyen "bilgi yok" diye kalır.
   Bu dosya yönetici panelinde tarayıcıda da çalışır: Node'a özgü hiçbir şey kullanılmaz. */
const AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
const tarihYaz = (iso) => { const [y, a, g] = iso.split("-").map(Number); return `${g} ${AYLAR[a - 1]} ${y}`; };

/* Saati bilinmeyen durakta ne yazılacağı: [kısa satır, durak sayfasındaki açıklama]. Durağın kuralı durak-ek.json'daki "kural" alanıdır. */
const KURAL = {
  "": ["Saat bilgisi yok, gitmeden sor", "Bu durağın saatini güvenilir bir kaynakta bulamadık. Biliyorsan yaz, ekleyelim."],
  cami: ["Genel kural: öğleden en geç bir saat önce açılır, yatsıdan sonra kapanır", "Bu, bütün camiler için genel kuraldır; bu caminin kendi saati ayrıca doğrulanmadı. Sabah erken saatte kapalı olabilir. Gezmek için namaz vakitlerinin dışını seç."],
  avlu: ["Saat bilgisi yok, gitmeden sor", "Kabir caminin avlusundadır; avlu kapalıysa görülemez."],
  dis: ["Dışarıdan görülür", "Dışarıdan görüldüğü için belirli bir ziyaret saati yoktur."],
  acik: ["Açık alan, her saat görülür", ""],
  yok: ["Kapalı olabilir, gitmeden sor", "Resmî kış listesindeki açık türbeler arasında yok."],
};

/* Ziyaretçiye görünen adresler kalıcıdır: ad değişse de adres değişmez, çünkü adres durak-ek.json'da yazar. Yazılmamışsa addan türetilir. */
const HARF = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u", "’": "", "'": "" };
const slugla = (ad) => String(ad).toLocaleLowerCase("tr").replace(/[çğıöşüâîû’']/g, (c) => HARF[c]).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "durak";

/* duraklar: [{ k, ad, saat }] · EK: durak-ek.json → Map(k → { s, bil (halkın bildiği öteki ad), u, kural, kisa, kontrol, kaynak, ek, tel, rivayet, uyari, olanak, sure }) */
function bilgi(duraklar, EK, kok = "/") {
  const m = new Map(), var_ = new Set(Object.values(EK.durak).map((x) => x.s).filter(Boolean));
  for (const d of duraklar) {
    const e = EK.durak[d.k] || {}, kural = KURAL[e.kural] ? e.kural : ""; let s = e.s;
    if (!s) { const t = slugla(d.ad); s = t; for (let i = 2; var_.has(s); i++) s = t + "-" + i; var_.add(s); }
    m.set(d.k, { s, bil: e.bil || "", u: kok + "durak/" + s + "/", kural, kisa: d.saat || KURAL[kural][0], acik: KURAL[kural][1], kontrol: e.kontrol || EK.kontrol,
      kaynak: (e.kaynak || []).map((x) => (Array.isArray(x) ? x : EK.kaynak[x])).filter(Boolean), ek: e.ek || "", tel: e.tel || "", rivayet: e.rivayet ? [e.rivayet[0], EK.kaynak[e.rivayet[1]] || null] : null, uyari: e.uyari || null, olanak: e.olanak || {}, sure: e.sure || 0 });
  }
  return m;
}

/* durak-ek.json'un yazılışı: her durak ve her kaynak kendi satırında. Panel de bunu kullanır; değişmeyen satır depoda değişmiş görünmez. */
function ekYaz(E) {
  const sat = (o) => Object.entries(o).map(([k, v]) => ` ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(",\n");
  return `{\n"kontrol": ${JSON.stringify(E.kontrol)},\n"kaynak": {\n${sat(E.kaynak)}\n},\n"durak": {\n${sat(E.durak)}\n}\n}\n`;
}

/* Harita uygulamasına giden küçük özet (kaynak/build.js) */
function haritaOzeti(duraklar, EK) {
  const b = bilgi(duraklar, EK), d = {};
  for (const [k, x] of b) d[k] = [x.s, x.kural, x.kontrol === EK.kontrol ? 0 : tarihYaz(x.kontrol), x.sure, ...(x.bil ? [x.bil] : [])];
  return { kural: Object.fromEntries(Object.entries(KURAL).map(([k, v]) => [k, v[0]])), kontrol: tarihYaz(EK.kontrol), d };
}

/* Durağın uzun yazısı: site/durak-yazi.json. Alanlar: kim, tarih, mimari (paragraflar), hikaye ([tür, metin]), bak (gezerken bakılacaklar), kaynak (dosyanın başındaki ortak listeden).
   Her cümle kaynağında yazar; belgeye dayanmayan anlatı "hikaye" alanında türüyle (Rivayet, Efsane, Söylenti…) durur. */
const yaziMetni = (y) => (y ? [...(y.kim || []), ...(y.tarih || []), ...(y.mimari || []), ...(y.hikaye || []).map((x) => x[0] + ": " + x[1]), ...y.bak].join(" ") : "");

/* Yakındaki kolaylıklar. Uzaklık kuş uçuşunun 1,3 katıdır (sokak payı), 10 metreye yuvarlanır. */
const YAKIN = { tuvalet: 270, su: 200, bank: 120 }; // kuş uçuşu metre
function yakinlar(p, OL, olc) {
  const c = {};
  for (const t of ["tuvalet", "su", "bank"]) {
    let iyi = null, n = 0;
    for (const x of OL[t]) { const m = olc(p, x); if (m > YAKIN[t]) continue; n++; if (!iyi || m < iyi.m) iyi = { m, x }; }
    if (iyi) c[t] = { m: Math.max(10, Math.round((iyi.m * 1.3) / 10) * 10), p: [iyi.x[0], iyi.x[1]], osm: iyi.x[2] || "", ek: iyi.x[3] || "", n };
  }
  return c;
}

/* ——— Durak sayfaları ——— S: site/build.js'in ortak parçaları */
function sayfalar(S) {
  const { ROTALAR, yol, GEZI, SEYIR, esc, ic, olc, sayfa, BILDIR, AG, EK, OL, KITAP, BUGUN, YAZILAR } = S;
  const hepsi = ROTALAR.flatMap((r) => r.duraklar.map((d) => ({ r, d }))), mt = (m) => (m < 995 ? Math.max(10, Math.round(m / 10) * 10) + " m" : (m / 1000).toFixed(1).replace(".", ",") + " km"), dk = (m) => Math.max(1, Math.round(m / 75));
  const git = (p) => `https://www.google.com/maps/dir/?api=1&amp;destination=${p[0]},${p[1]}&amp;travelmode=walking`;
  const hatlar = {}; for (const [kod, h] of Object.entries(AG.hat)) for (const ad of h.sira) if (typeof ad === "string") (hatlar[ad] = hatlar[ad] || []).push(kod);
  const seyir = Object.fromEntries(Object.entries(SEYIR).map(([ad, k]) => [k, ad]));
  const VAR = { var: "Var", yok: "Yok" };

  function saatKart({ d }) {
    const b = d.b, satir = d.saat ? d.saat.split(" · ") : [];
    const kaynak = b.kaynak.length ? ` Kaynak: ${b.kaynak.map((x) => (x[1] ? `<a href="${esc(x[1])}" target="_blank" rel="noopener nofollow">${esc(x[0])}</a>` : esc(x[0]))).join("; ")}.` : "";
    return `<section class="kart dk-saat" id="saat" data-saat="${esc(d.saat)}" data-kural="${b.kural}"><h2>${ic("clock")}Ziyaret saati</h2>
<p class="dk-simdi" role="status" hidden></p>
${b.uyari ? `<p class="dk-uyari" data-son="${esc(b.uyari[1] || "")}">${ic("bilgi")}<span>${esc(b.uyari[0])}</span></p>` : ""}
${satir.length ? `<ul class="dk-liste">${satir.map((x) => `<li>${esc(x.charAt(0).toLocaleUpperCase("tr") + x.slice(1))}</li>`).join("")}</ul>` : `<p class="dk-yok">${esc(b.kisa)}</p>`}
${satir.length && b.kural === "cami" ? `<p>${esc(b.kisa === d.saat ? KURAL.cami[0] : b.kisa)}.</p>` : ""}${!satir.length || b.kural === "cami" ? (b.acik ? `<p>${esc(b.acik)}</p>` : "") : ""}${b.ek ? `<p>${esc(b.ek)}</p>` : ""}${b.tel ? `<p>Telefon: <a href="tel:+9${b.tel.replace(/\D/g, "")}">${esc(b.tel)}</a></p>` : ""}
<p class="ince">Son kontrol: <time datetime="${b.kontrol}">${tarihYaz(b.kontrol)}</time>.${kaynak}</p>
<p class="ince"><a href="${BILDIR(`${d.ad} (durak sayfası)`)}">Bu bilgi yanlış mı?</a></p></section>`;
  }

  function kolaylikKart({ d }) {
    const y = yakinlar([d.lat, d.lng], OL, olc), o = d.b.olanak, uz = (t) => `<a href="${git(y[t].p)}" target="_blank" rel="noopener">yaklaşık ${y[t].m} m ötede${ic("ext")}</a>`;
    const tu = y.tuvalet ? "En yakını " + uz("tuvalet") + ({ u: ", ücretli", b: ", ücretsiz" }[y.tuvalet.ek[0]] || "") + (y.tuvalet.ek.includes("s") ? ", tekerlekli sandalyeye uygun" : y.tuvalet.ek.includes("n") ? ", tekerlekli sandalyeye uygun değil" : "") : "";
    const sat = [
      ["Tuvalet", o.tuvalet ? VAR[o.tuvalet] + (tu && o.tuvalet === "yok" ? ". " + tu : "") : tu],
      ["Abdest yeri", o.abdest ? VAR[o.abdest] : ""],
      ["Rampa", o.rampa ? VAR[o.rampa] : ""],
      ["Oturma yeri", o.oturma ? VAR[o.oturma] : y.bank ? "Bank " + uz("bank") : ""],
      ["İçme suyu", y.su ? "Çeşme " + uz("su") : ""],
    ], bilinmeyen = sat.filter((x) => !x[1]).map((x) => x[0]);
    const osm = y.tuvalet || y.su || y.bank;
    return `<section class="kart" id="kolaylik"><h2>${ic("kisiler")}Kolaylıklar</h2>
${sat.some((x) => x[1]) ? `<dl class="dk-kol">${sat.filter((x) => x[1]).map((x) => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join("")}</dl>` : ""}${o.not ? `<p>${esc(o.not)}</p>` : ""}
${bilinmeyen.length ? `<p class="ince">Bilgi yok: ${bilinmeyen.join(", ").toLocaleLowerCase("tr")}. <a href="${BILDIR(`${d.ad}: kolaylıklar`)}">Biliyorsan yaz</a>, başkalarına yarasın.</p>` : ""}
${osm ? `<p class="ince">Yakındaki yerler <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> kayıtlarındandır; kapalı ya da taşınmış olabilir. Uzaklık yaklaşıktır.</p>` : ""}</section>`;
  }

  function gidisKart({ r, d }) {
    const [ad, m] = Object.entries(AG.durak).filter(([x]) => hatlar[x]).map(([x, p]) => [x, olc([d.lat, d.lng], p) * 1.3]).sort((a, b) => a[1] - b[1])[0];
    return `<section class="kart" id="nasil"><h2>${ic("tram")}Nasıl gidilir?</h2>
<p>${m < 1900 ? `En yakın raylı durak <strong>${esc(ad.replace(/ \(.*/, ""))}</strong> (${hatlar[ad].join(", ")}); yürüyerek yaklaşık ${dk(m)} dakika.` : "Yürüme mesafesinde raylı durak yok; otobüs ya da vapur gerekir."} <a href="${yol.ulasim}#rota=${r.id}">Bulunduğun yerden nasıl gideceğini gör</a>.</p>
<div class="dugmeler"><a class="btn kucuk koyu" href="${git([d.lat, d.lng])}" target="_blank" rel="noopener">Yol tarifi${ic("ext")}</a><a class="btn kucuk yumusak" href="${yol.olustur}#durak=${d.k}">${ic("rota")}Haritada aç</a></div>
${d.yak ? `<p class="ince" style="margin-top:12px">Konum yaklaşıktır; son adımları çevredekilere sorman gerekebilir.</p>` : ""}</section>`;
  }

  function kaynakKart({ d }) {
    const kitap = /^r[12]-/.test(d.k) && KITAP.includes(d.k), rv = d.b.rivayet;
    if (!kitap && !rv) return "";
    return `<section class="kart" id="kaynak"><h2>${ic("kitap")}Kaynak ve rivayet</h2>${kitap ? `<p>Bu durak, <em>İstanbul’da Bulunan Ashâb-ı Kirâm Kabir ve Makamları</em> adlı eserdeki yirmi dokuz zattan biridir.</p>` : ""}
${rv ? `<p><strong>Farklı rivayet:</strong> ${esc(rv[0])}${rv[1] ? ` <a href="${esc(rv[1][1])}" target="_blank" rel="noopener nofollow">${esc(rv[1][0].split(",")[0])}</a>` : ""}</p>` : ""}</section>`;
  }

  /* Durağın tarihi, mimarisi, hikâyesi ve gezerken bakılacaklar. Yazısı olmayan (panelden yeni eklenmiş) durakta bölüm çıkmaz. */
  function hikayeKart({ d }) {
    const y = YAZILAR.durak[d.k];
    if (!y) return "";
    const p = (L) => L.map((x) => `<p>${esc(x)}</p>`).join(""), bol = (ad, ic_) => (ic_ ? `<div class="dk-b"><h3>${ad}</h3>${ic_}</div>` : "");
    return `<section class="dk-yazi kart" id="hikaye" aria-labelledby="dk-hb"><h2 id="dk-hb">${ic("kitap")}Yakından tanı</h2>
<div class="dk-yi"><div class="dk-metin">${bol("Kimdir?", y.kim && p(y.kim))}${bol("Tarihi", y.tarih && p(y.tarih))}${bol("Mimarisi", y.mimari && p(y.mimari))}${bol("Hikâyesi", y.hikaye && y.hikaye.map((x) => `<p><em>${esc(x[0])}</em>${esc(x[1])}</p>`).join(""))}</div>
<div class="dk-bak"><h3>Gezerken bak</h3><ol>${y.bak.map((x) => `<li>${esc(x)}</li>`).join("")}</ol></div></div>
<p class="ince">Kaynaklar: ${y.kaynak.map((x) => YAZILAR.kaynak[x]).map((x) => `<a href="${esc(x[1])}" target="_blank" rel="noopener nofollow">${esc(x[0])}</a>`).join("; ")}. <a href="${BILDIR(`${d.ad}: tarihi ve hikâyesi`)}">Yanlış ya da eksik mi?</a></p></section>`;
  }

  const altKart = (x) => { const k = BUGUN.olay(x.d) + kaynakKart(x); return k ? `\n<div class="dk-sol dk-alt">${k}</div>` : ""; };

  const komsu = (r, d, yon) => { const k = r.duraklar[r.duraklar.indexOf(d) + yon]; return k ? `<a class="rg${yon > 0 ? " ileri" : ""}${BUGUN.kucuk(k) ? " cz" : ""}" href="${k.b.u}">${BUGUN.kucuk(k)}<span class="no">${k.n}</span><span class="rg-y"><small>${yon > 0 ? "Sonraki durak" : "Önceki durak"}</small><b>${esc(k.ad)}</b><i>${mt(olc([d.lat, d.lng], [k.lat, k.lng]) * 1.3)}</i></span>${ic("fwd")}</a>` : "<span></span>"; };

  return hepsi.map((x) => {
    const { r, d } = x, b = d.b, p = [d.lat, d.lng], ad3 = seyir[d.k], ciz = BUGUN.ciz(d); // durağın kendi çizimi varsa başlığın yanında durur
    const yakin = hepsi.filter((y) => y.d !== d).map((y) => ({ ...y, m: olc(p, [y.d.lat, y.d.lng]) })).sort((a, c) => a.m - c.m).slice(0, 4);
    const ozet = `${d.ad}${d.hon ? " " + d.hon : ""}, ${d.yer.replace(/ · /g, ", ")}. ${d.saat ? "Ziyaret: " + d.saat.split(" · ").slice(0, 2).join(", ") + ". " : ""}${d.acik}`;
    const govde = `<div class="kap durak-s-sayfa">
<header class="rota-bas${ciz ? " dk-res" : ""}">${ciz ? '<div class="dk-yz">' : ""}<span class="goz">Rota ${r.no} · ${d.n}. durak</span><h1>${esc(d.ad)}${d.hon ? ` <em>${esc(d.hon)}</em>` : ""}</h1>
${b.bil ? `<p class="dk-bil">${esc(b.bil)}</p>` : ""}
<div class="durak-m">${d.tur ? `<span class="etiket">${esc(d.tur)}</span>` : ""}<span>${esc(d.yer)}</span>${d.yak ? '<span class="etiket yak">Konum yaklaşık</span>' : ""}${ciz ? '<span class="dk-simdi" aria-hidden="true" hidden></span>' : ""}</div><p class="ozet">${esc(d.acik)}</p>
<div class="dugmeler"><button class="btn kucuk ziyaret" type="button" data-ziyaret="${d.k}" aria-pressed="false">${ic("check")}<span>Ziyaret ettim</span></button><button class="btn kucuk" type="button" data-durak-paylas>${ic("paylas")}Paylaş</button>${YAZILAR.durak[d.k] ? `<a class="btn kucuk" href="#hikaye">${ic("kitap")}Yakından tanı</a>` : ""}${ad3 ? `<a class="btn kucuk" href="${GEZI}&amp;yer=${encodeURIComponent(ad3)}">${ic("oynat")}Üç boyutlu gör</a>` : ""}<a class="btn kucuk" href="${r.yol}#durak-${d.n}">Rotanın sayfası${ic("fwd")}</a></div>${ciz ? "</div>" + ciz : ""}</header>
<div class="dk-iki"><div class="dk-sol">${saatKart(x)}
${gidisKart(x)}
${kolaylikKart(x)}</div>
<div class="dk-sag"><div class="harita-kart" id="harita-kart"><div class="harita" id="harita" role="application" aria-label="${esc(d.ad)} haritası"></div>
<div class="h-dugme"><button type="button" data-h="buyut" aria-pressed="false">${ic("buyut")}<span>Büyüt</span></button><button type="button" data-h="uydu" aria-pressed="false">${ic("layers")}<span>Uydu</span></button></div>
<div class="harita-alt"><span id="h-kaynak">© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> katkıda bulunanlar</span></div></div>
<section class="dk-yakin" aria-labelledby="dk-yb"><h2 id="dk-yb">Yakındaki duraklar</h2><ul>${yakin.map((y) => `<li><a href="${y.d.b.u}">${BUGUN.kucuk(y.d)}<span class="dk-yk"><b>${esc(y.d.ad)}</b><small>${y.m < 35 ? "hemen yanında" : "yaklaşık " + mt(y.m * 1.3)} · ${esc(y.r.name)}</small></span>${ic("fwd")}</a></li>`).join("")}</ul></section></div>
${hikayeKart(x)}${altKart(x)}</div>
<nav class="rota-gec dk-gec" aria-label="Rotadaki öteki duraklar">${komsu(r, d, -1)}${komsu(r, d, 1)}</nav></div>`;
    return sayfa({ dosya: `durak/${b.s}/index.html`, s: "guz", id: "durak", grup: S.grupBul(r).id, ust2: [r.name, r.yol], gorsel: `rota-${r.id}.jpg`, aramaDisi: true, harita: true, gecis: ciz ? "dk-cz" : true, baslik: b.bil && /^r1-/.test(d.k) ? `${b.bil}: ${d.ad}` : d.ad, ozet: ozet.length > 300 ? ozet.slice(0, 297).replace(/\s\S*$/, "") + "…" : ozet, govde,
      ld2: { "@context": "https://schema.org", "@type": "TouristAttraction", name: d.ad, ...(b.bil ? { alternateName: b.bil } : {}), description: d.acik, url: S.TAM + b.u, inLanguage: "tr", address: { "@type": "PostalAddress", streetAddress: d.yer, addressLocality: "İstanbul", addressCountry: "TR" }, geo: { "@type": "GeoCoordinates", latitude: d.lat, longitude: d.lng } },
      veri: { k: d.k, ad: d.ad, n: d.n, lat: d.lat, lng: d.lng, yak: d.yak, yakin: yakin.map((y) => ({ ad: y.d.ad, u: y.d.b.u, n: y.d.n, lat: y.d.lat, lng: y.d.lng })) } });
  });
}
module.exports = { KURAL, bilgi, ekYaz, haritaOzeti, yakinlar, sayfalar, slugla, yaziMetni, tarihYaz };
