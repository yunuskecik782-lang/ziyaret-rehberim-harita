/* Rehberin ek bölümleri: ana sayfadaki "Şimdi ne gezebilirim?", rota sayfasındaki "Bu rotayı kolaylaştır" (az yürüyüşlü kısa hâl, çocuk soruları, grup),
   tek sayfalık öğretmen çıktısı, "Hakkımızda ve kaynaklar" ve Ücretler sayfasının tabloları. site/build.js çağırır.
   Tablolardaki saat ve ücret durağın kendi saat notundan okunur (kaynak/data.js): aynı bilgi iki yerde yazılmaz, biri düzelince öteki eski kalmaz.
   Bu dosya yönetici panelinde tarayıcıda da çalışır: Node'a özgü hiçbir şey kullanılmaz. */
module.exports = function (S) {
  const { ROTALAR, yol, KOK, esc, ic, olc, sayfa, BILDIR, EK, PLAN, IC, DURAK, TOPLAM, grupBul, sinifta } = S;
  const buyuk = (t) => t.charAt(0).toLocaleUpperCase("tr") + t.slice(1), hepsi = ROTALAR.flatMap((r) => r.duraklar), bul = new Map(hepsi.map((d) => [d.k, d]));
  const mt = (m) => (m < 1000 ? Math.max(10, Math.round(m / 10) * 10) + " m" : (m / 1000).toFixed(1).replace(".", ",") + " km");
  const ara = (a, b) => olc([a.lat, a.lng], [b.lat, b.lng]) * 1.3; // sokak payıyla yürüyüş

  /* ——— Ücretler ve Saatler tabloları ——— */
  function ucretTablo(U) {
    const saatler = (c, mev) => [...new Set(c.acik.filter((x) => !x.mev || x.mev === mev).map((x) => PLAN.saat(x.b) + "–" + PLAN.saat(x.s)))].join(", ") || "—";
    // Türbeler: manevi rotalardaki saati bilinen duraklar, kapalı gününe göre gruplanır
    const grup = new Map([["Her gün açık", []]]);
    for (const r of ROTALAR) if (r.concept === "manevi") for (const d of r.duraklar) {
      const c = d.saat ? PLAN.coz(d.saat) : null; if (!c || !c.acik.length) continue;
      const g = c.kapali.length ? c.kapali[0].t : "Her gün açık"; if (!grup.has(g)) grup.set(g, []);
      grup.get(g).push([U.turbeAd[d.k] || d.ad, saatler(c, "yaz"), saatler(c, "kis")]);
    }
    const turbe = [...grup].filter(([, l]) => l.length);
    // Müze, saray, çarşı: [yer, kapalı gün, saatler, yerli, yabancı]. Satır bir durak anahtarıysa bilgi nottan okunur; nesnede yazan alanlar onun yerine geçer.
    const muze = U.muze.map((x) => {
      if (Array.isArray(x)) return x;
      const o = typeof x === "string" ? { k: x } : x, d = bul.get(o.k); if (!d) return null;
      const c = PLAN.coz(d.saat || ""), ucret = (kim) => (new RegExp(kim + " (?:ziyaretçi )?([\\d.,]+ (?:TL|€))").exec(d.saat) || [])[1] || "gişede";
      const saat = d.saat.split(" · ").filter((p) => /\d:\d\d/.test(p) && !/kapalı|TL|€/.test(p)).map((p) => p.replace(/^Her gün\s*/, "").replace(/^Pzt–Cmt\s*/, "").replace(/^dükkânlar\s*/, "").replace(/yaklaşık\s*/, "≈ ")).join(" · ");
      return [o.ad || d.ad, o.gun || (c.kapali.length ? buyuk(PLAN.GUN[c.kapali[0].g]) : "—"), o.saat || saat || "bilgi yok", o.yerli || ucret("yerli"), o.yabanci || ucret("yabancı")];
    }).filter(Boolean);
    return { turbe, muze };
  }

  /* ——— Az yürüyüşlü kısa hâl: rotanın art arda dört (olmazsa üç) durağından yürüyüşü en az olan bölüm ——— */
  const AZ_SINIR = 1400; // metre; bundan uzunsa "az yürüyüşlü" denmez, üç durağa inilir, o da uzunsa kutu hiç çıkmaz
  function kisaHal(r) {
    const L = r.duraklar;
    for (const n of [4, 3]) {
      let iyi = null;
      for (let i = 0; i + n <= L.length; i++) { let m = 0; for (let j = i + 1; j < i + n; j++) m += ara(L[j - 1], L[j]); if (!iyi || m < iyi.m) iyi = { m, l: L.slice(i, i + n) }; }
      if (iyi && iyi.m <= AZ_SINIR) return iyi;
    }
    return null;
  }

  /* ——— Rota sayfası: "Bu rotayı kolaylaştır" ——— */
  const ek = (id, simge, ad, alt, icerik) => `<details class="kart ek" id="${id}"><summary>${ic(simge)}<span><b>${ad}</b><small>${alt}</small></span>${ic("down")}</summary><div class="ek-ic">${icerik}</div></details>`;
  const tarihiYarimada = (r) => ["r3", "r4", "r5"].includes(r.id);
  function rotaEkleri(r) {
    const k = kisaHal(r), S_ = r.m.cocuk || [], ilk = r.duraklar[0], O = IC.grup, yer = `${ilk.ad}, ${ilk.yer.replace(/ · /g, ", ")}`;
    const kutu = [];
    if (k) kutu.push(ek("az-yuru", "walk", "Az yürüyüşlü hâli", `${k.l.length} durak, yaklaşık ${mt(k.m)} yürüyüş`,
      `<ol class="ek-l">${k.l.map((d) => `<li><a href="${d.b.u}">${esc(d.ad)}</a><small>${esc(d.b.kisa)}</small></li>`).join("")}</ol>
<div class="dugmeler"><a class="btn kucuk koyu" href="${yol.olustur}#durak=${k.l.map((d) => d.k).join(".")}">${ic("rota")}Haritada aç</a></div><p class="ince">Yaşlı yakınıyla ya da küçük çocukla gelenler için. Yokuşlar hesaba katılmadı.</p>`));
    if (S_.length) kutu.push(ek("cocuk", "ampul", "Çocuklarla", `${S_.length} kısa soru, öğretmene tek sayfa`,
      `<ol class="ek-l soru">${S_.map((x) => `<li><details><summary>${esc(x[0])}</summary><p>${esc(x[1])}</p></details></li>`).join("")}</ol>
<div class="dugmeler"><a class="btn kucuk koyu" href="${r.yol}ogretmen/">${ic("kitap")}Öğretmen sayfası</a></div><p class="ince">Cevabı görmek için soruya dokun.</p>`));
    kutu.push(ek("grup", "kisiler", "Grupla", "Buluşma noktası ve gruba mesaj",
      `<p><strong>Buluşma noktası.</strong> ${esc(yer)}</p>
<p><strong>Oraya ulaşım.</strong> ${r.m.how.start}</p>
<p><strong>Otobüsle gelen grup.</strong> ${esc(tarihiYarimada(r) ? O.yarimada : O.genel)}${tarihiYarimada(r) ? ` <a href="${esc(O.kaynak[1])}" target="_blank" rel="noopener nofollow">${esc(O.kaynak[0])}</a>` : ` <a href="${BILDIR(`Rota ${r.no}: otobüs iniş yeri`)}">Biliyorsan yaz</a>.`}</p>
<p><strong>Gitmeden önce birlikte bakın.</strong> Rota büyük ekranda havadan gezilir: yazılar büyüktür, gezi her durakta bekler, Boşluk tuşuyla sıradakine geçilir. <a href="${sinifta(r)}">Büyük ekranda aç</a></p>
<form class="form ek-grup" data-grup-not="${esc(yer)}"><div class="alan-iki"><div class="alan"><label for="gn-gun">Gün</label><input id="gn-gun" type="date"></div><div class="alan"><label for="gn-saat">Saat</label><input id="gn-saat" type="time"></div></div>
<div class="alan"><label for="gn-not">Grup notu</label><textarea id="gn-not" rows="2" maxlength="300" placeholder="ör. Avlunun kapısında buluşuyoruz, başörtüsü getirin"></textarea></div>
<div class="dugmeler"><button class="btn kucuk koyu" type="submit">${ic("paylas")}Gruba gönder</button></div><p class="ince">Yazdıkların siteye gönderilmez ve saklanmaz; telefonunda paylaşma ekranı, bilgisayarda kopyalama açılır.</p></form>`));
    return `<section class="bolum" id="kolaylastir"><div class="bolum-bas" data-g><h2>Bu rotayı kolaylaştır</h2></div><div class="ekler">${kutu.join("\n")}</div></section>`;
  }

  /* ——— Öğretmen sayfası (/guzergahlar/<rota>/ogretmen/): yazıcıdan tek A4 ——— */
  const ogretmenSayfa = (r) => {
    const k = kisaHal(r), kisa = new Set(k ? k.l.map((d) => d.k) : []), soru = r.m.cocuk || [];
    return sayfa({ dosya: r.yol.slice(KOK.length) + "ogretmen/index.html", s: "guz", id: "ogretmen", grup: grupBul(r).id, ust2: [r.name, r.yol], gorsel: `rota-${r.id}.jpg`, sinif: "ogretmen", baslik: `Öğretmen sayfası: ${r.name}`,
      ozet: `${r.name} rotasını sınıfıyla gezecek öğretmen için tek sayfa: duraklar, saatler, üç soru ve cevapları. Yazıcıdan çıkar.`,
      govde: `<div class="kap"><div class="og-ust"><a class="btn kucuk" href="${r.yol}">${ic("once")}Rotaya dön</a><a class="btn kucuk" href="${sinifta(r)}">${ic("oynat")}Sınıfta havadan gez</a><button class="btn kucuk koyu" type="button" data-yazdir>${ic("indir")}Yazdır</button></div>
<article class="og-kagit"><header><h1>${esc(r.name)}</h1><p>Öğretmen sayfası · ${r.duraklar.length} durak · ${esc(r.km)} · ${esc(r.sure)} · ziyaretrehberim.com</p></header>
<table class="og-bos"><tbody><tr><th>Gün ve saat</th><td></td><th>Sınıf</th><td></td></tr><tr><th>Buluşma</th><td>${esc(r.duraklar[0].ad)}, ${esc(r.duraklar[0].yer.split(" · ")[0])}</td><th>Görevliler</th><td></td></tr></tbody></table>
<h2>Duraklar${k ? ` <small>● işaretliler sınıf için kısa hâli: ${k.l.length} durak, yaklaşık ${mt(k.m)} yürüyüş</small>` : ""}</h2>
<table class="og-t"><thead><tr><th></th><th>Durak</th><th>Yer</th><th>Saat</th><th>✓</th></tr></thead><tbody>${r.duraklar.map((d) => `<tr><td>${d.n}${kisa.has(d.k) ? " ●" : ""}</td><td>${esc(d.ad)}${d.hon ? " " + esc(d.hon) : ""}</td><td>${esc(d.yer)}</td><td>${esc(d.saat ? d.saat.split(" · ").filter((p) => !/TL|€/.test(p)).join(" · ") : d.b.kural === "cami" ? "Cami; sabah erken kapalı olabilir" : d.b.kisa)}</td><td></td></tr>`).join("")}</tbody></table>
${soru.length ? `<h2>Yolda sorulacak üç soru</h2><ol class="og-s">${soru.map((x) => `<li>${esc(x[0])}<i></i></li>`).join("")}</ol>` : ""}
<h2>Unutma</h2><ul class="og-u"><li>Camide ve türbede alçak sesle konuşulur; ayakkabı çıkarılır, telefon sessize alınır.</li><li>Cuma öğle saatlerinde camiler ibadete ayrılır; geziyi başka saate al.</li><li>Saatler ${DURAK.tarihYaz(EK.kontrol)} tarihinde kontrol edildi; gitmeden önce yeniden bak.</li><li>Öğrenci adını ve telefonunu siteye yazma; çıktıya elle yaz.</li></ul>
${soru.length ? `<p class="og-c"><b>Cevaplar</b> ${soru.map((x, i) => `${i + 1}) ${esc(x[1])}`).join(" ")}</p>` : ""}</article></div>` });
  };

  /* ——— Ana sayfa: "Şimdi ne gezebilirim?" (hesap site/simdi.js) ——— */
  const simdiBolum = () => `<section class="bolum kap simdi" id="simdi" aria-labelledby="simdi-b"><div class="bolum-bas" data-g><h2 id="simdi-b">Şimdi ne gezebilirim?</h2><p>Kaç saatin olduğunu söyle; o saatte açık duraklardan kısa bir rota çıksın.</p></div>
<div class="sm-ust" data-g><div class="sm-sec" role="group" aria-label="Kaç saatin var?">${[1, 2, 3, 5].map((n) => `<button type="button" data-sm-saat="${n}" aria-pressed="${n === 2}">${n} saat</button>`).join("")}</div>
<div class="sm-sec ince-s" role="group" aria-label="Seçenekler"><button type="button" data-sm-yarin aria-pressed="false">Yarın 10:00</button><button type="button" data-sm-az aria-pressed="false">${ic("walk")}Az yürüyüş</button><button type="button" data-sm-yakin aria-pressed="false">${ic("loc")}Bana yakın</button></div></div>
<p class="sm-durum" role="status">Öneriler hazırlanıyor…</p><div class="sm-kartlar"></div>
<p class="ince sm-dip">Süreler tahmindir; ilk durağa gidişin dahil değildir. Saatini bilmediğimiz duraklar önerilmez.</p></section>`;
  const simdiVeri = () => ({ r: ROTALAR.map((r) => [r.id, r.name, r.yol]), d: ROTALAR.flatMap((r, i) => r.duraklar.map((d) => [i, d.k, d.ad, d.b.s, d.lat, d.lng, d.saat, d.b.kural, d.b.sure])) });

  /* ——— Hakkımızda ve kaynaklar ——— */
  function hakkimizdaSayfa() {
    const saatli = hepsi.filter((d) => d.saat && PLAN.coz(d.saat).acik.length).length, kural = hepsi.filter((d) => !(d.saat && PLAN.coz(d.saat).acik.length) && ["cami", "acik", "dis"].includes(d.b.kural)).length, yok = hepsi.length - saatli - kural;
    const rivayet = hepsi.filter((d) => d.b.rivayet), kaynak = Object.values(EK.kaynak);
    const say = (n, ad, alt) => `<div class="ozet-k"><small>${ad}</small><b>${n}</b><span>${alt}</span></div>`;
    return sayfa({ dosya: "hakkimizda/index.html", s: "", id: "hakkimizda", baslik: "Hakkımızda ve kaynaklar", ozet: "Ziyaret Rehberim nedir, bilgileri nereden alır, nasıl kontrol eder; saatlerin, haritanın ve anlatımların kaynakları.",
      bolumListe: [["#nasil", "Bilgileri nasıl kontrol ediyoruz?"], ["#kaynaklar", "Kaynaklar"], ["#rivayet", "Farklı rivayetler"]],
      govde: `<div class="kap"><header class="sayfa-bas orta"><h1>Hakkımızda ve kaynaklar</h1><p class="ozet">Ziyaret Rehberim, İstanbul’daki manevi ziyaretleri, tarihî rotaları ve tarihî camileri bir araya getiren bir rehberdir. Resmî bir kurumun sitesi değildir; bilet satmaz, reklam göstermez.</p></header>
<section class="bolum orta" id="nasil"><h2>Bilgileri nasıl kontrol ediyoruz?</h2><div class="ozet-sira uclu">${say(saatli, "Saati kaynaklı durak", "kaynağı durağın sayfasında")}${say(kural, "Genel kurala bağlı durak", "cami, açık alan ya da dışarıdan görülen")}${say(yok, "Saati bilinmeyen durak", "“gitmeden sor” yazar")}</div>
<div class="metin"><p>${TOPLAM} durağın hepsi son olarak <strong>${DURAK.tarihYaz(EK.kontrol)}</strong> tarihinde gözden geçirildi. Her durağın sayfasında kendi kontrol günü ve kaynağı yazar.</p><p>Güvenilir bir kaynakta bulamadığımız saati yazmayız. Bunun yerine “Saat bilgisi yok, gitmeden sor” deriz. Saat ve ücretler haber verilmeden değişebilir; yola çıkmadan önce ilgili yerden doğrula.</p><p>Yanlış bir şey görürsen durağın altındaki “Bu bilgi yanlış mı?” bağlantısından ya da <a href="${yol.iletisim}">İletişim</a> sayfasından yaz.</p></div></section>
<section class="bolum orta" id="kaynaklar"><h2>Kaynaklar</h2><div class="kart"><dl class="kay-l">
<div><dt>Sahâbe durakları</dt><dd><em>İstanbul’da Bulunan Ashâb-ı Kirâm Kabir ve Makamları</em> adlı eserdeki yirmi dokuz zat. Bir kısmının kabri başka şehirlerdedir; İstanbul’daki yerleri “makam” diye anılır.</dd></div>
<div><dt>Cami, türbe, saray anlatımları</dt><dd>Genel bilgilerden kısaltılarak yazıldı; tek tek kaynak notu henüz yok. Kaynağı eklenen durak kendi sayfasında gösterir.</dd></div>
<div><dt>Harita, yol ve kolaylıklar</dt><dd><a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a> katkıda bulunanlar (ODbL); tuvalet, çeşme ve bank kayıtları da oradandır. Uydu görüntüsü Esri’nindir. “Konum yaklaşık” yazan durakların kesin yeri kaynaklarda verilmez.</dd></div>
<div><dt>Seyr-i İstanbul</dt><dd>Üç boyutlu şehir açık harita verisinden çizilir; fotoğraf ya da uydu görüntüsü değildir. Kaynakları <a href="${yol.seyir}">gezinin sayfasında</a> yazar.</dd></div>
<div><dt>Fotoğraflar</dt><dd>Kapaktaki üç fotoğraf serbest kullanım lisanslıdır (Unsplash).</dd></div></dl></div>
<h3>Saat ve ücret kaynakları</h3><ul class="kay-u">${[...kaynak, IC.ucret.kaynak].map((x) => `<li><a href="${esc(x[1])}" target="_blank" rel="noopener nofollow">${esc(x[0])}</a></li>`).join("")}</ul></section>
<section class="bolum orta" id="rivayet"><h2>Farklı rivayetler</h2><div class="metin"><p>Bazı kabirlerin kime ait olduğu ve adının nasıl okunduğu kaynaktan kaynağa değişir. Bildiğimiz farkları durağın sayfasında “Farklı rivayet” satırında yazarız; hangisinin doğru olduğuna biz karar vermeyiz.</p>${rivayet.length ? `<ul>${rivayet.map((d) => `<li><a href="${d.b.u}">${esc(d.ad)}</a>: ${esc(d.b.rivayet[0])}</li>`).join("")}</ul>` : ""}</div></section></div>` });
  }

  return { ucretTablo, kisaHal, rotaEkleri, ogretmenSayfa, simdiBolum, simdiVeri, hakkimizdaSayfa };
};
