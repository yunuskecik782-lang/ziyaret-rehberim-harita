/* Ramazan sayfası (/ramazan/): günün vakitleri, iftara ve yatsıya göre saati değişen akşam rotası, camilerde Ramazan ve İstanbul imsakiyesi.
   Bilgi site/ramazan.json'dadır; her yıl orası yenilenir (README, "Ramazan"). Gün seçimi ve harita site/ramazan-sayfa.js'tedir.
   Kural: saat ve bilgi kaynaksız yazılmaz. Geçen yılın bilgisi "geçen yıl" diye yazılır; açıklanmayan saat "daha açıklanmadı" diye kalır.
   Bu dosya yönetici panelinde tarayıcıda da çalışır: Node'a özgü hiçbir şey kullanılmaz. */
module.exports = function (S) {
  const { V, YURU, bul, yol, esc, ic, olc, sayfa, BILDIR, GEZI, SEYIR_BAK, DURAK, PLAN, UYDU_IC } = S;
  const GUN = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"], KISA = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];
  const ekle = (iso, n) => new Date(Date.parse(iso + "T00:00:00Z") + n * 864e5).toISOString().slice(0, 10), haftaGun = (iso) => new Date(iso + "T00:00:00Z").getUTCDay();
  const gunAy = (iso) => DURAK.tarihYaz(iso).split(" ").slice(0, 2).join(" "), dk = (s) => { const [a, b] = s.split(":"); return +a * 60 + +b; }, saat = (m) => String(Math.floor(m / 60) % 24).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
  const gunler = V.vakit.map((x, i) => { const [imsak, gunes, ogle, ikindi, iftar, yatsi] = x.split(" "), t = ekle(V.bas, i); return { t, n: i + 1, imsak, gunes, ogle, ikindi, iftar, yatsi }; }), ilk = gunler[0];
  const kay = (...k) => k.map((x) => `<a href="${esc(V.kaynak[x][1])}" target="_blank" rel="noopener nofollow">${esc(V.kaynak[x][0])}</a>`).join("; ");
  const mt = (m) => (m < 1000 ? Math.max(10, Math.round(m / 10) * 10) + " m" : (m / 1000).toFixed(1).replace(".", ",") + " km");

  /* ——— Rotanın yürüyüşü: site/yuruyus.json (kaynak/yuru-yol.py) ——— */
  const k5 = (p) => p[0].toFixed(5) + "," + p[1].toFixed(5), D = V.rota.durak;
  // Yan yana iki yer (aynı külliye) sokağa çıkılıp dolaşılmaz; doğrudan bağlanır.
  const YAN = 120, ara = D.slice(1).map((d, i) => olc(D[i].p, d.p)), bacak = D.slice(1).map((d, i) => (ara[i] < YAN ? null : YURU.bacak[k5(D[i].p) + ";" + k5(d.p)] || null)), toplam = bacak.reduce((s, b, i) => s + (b ? b[0] : ara[i] < YAN ? ara[i] : ara[i] * 1.3), 0);
  const kis = (k) => { const d = bul(k), c = d && d.saat ? PLAN.coz(d.saat) : null, l = c ? c.acik.filter((x) => !x.mev || x.mev === "kis") : []; return l.length ? PLAN.saat(l[0].b) + "–" + PLAN.saat(l[0].s) : "durağın sayfasında"; };

  /* ——— Çizim: iki minare arasında mahya. Yazı, TDV İslâm Ansiklopedisi'nin mahya maddesinde geçen "Hoş geldin ya Ramazan"dır. ——— */
  const HARF = { H: "10001/10001/10001/11111/10001/10001/10001", O: "01110/10001/10001/10001/10001/10001/01110", "Ş": "01111/10000/10000/01110/00001/00001/11110/00000/00100", G: "01110/10001/10000/10111/10001/10001/01110",
    E: "11111/10000/10000/11110/10000/10000/11111", L: "10000/10000/10000/10000/10000/10000/11111", D: "11110/10001/10001/10001/10001/10001/11110", "İ": "010/000/111/010/010/010/010/010/111", N: "10001/11001/10101/10011/10001/10001/10001",
    Y: "10001/10001/01010/00100/00100/00100/00100", A: "01110/10001/10001/11111/10001/10001/10001", R: "11110/10001/10001/11110/10100/10010/10001", M: "10001/11011/10101/10101/10001/10001/10001", Z: "11111/00001/00010/00100/01000/10000/11111" };
  function cizim() {
    const nokta = []; let x = 0;
    for (const h of "HOŞ GELDİN YA RAMAZAN") {
      if (h === " ") { x += 3; continue; }
      const s = HARF[h].split("/"), ust = h === "İ" ? -2 : 0;
      s.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === "1") nokta.push([x + i, j + ust]); });
      x += s[0].length + 1;
    }
    const en = x - 1, A = 3.06, sol = 240 - (en * A) / 2, sark = (px) => { const u = (px - 48) / 384; return 40 * u * (1 - u); };
    const grup = ["", "", ""]; nokta.forEach(([a, b], i) => { const px = sol + a * A; grup[(a * 7 + b * 3 + i) % 3] += `M${px.toFixed(1)} ${(112 + sark(px) + b * A).toFixed(1)}h0`; });
    const minare = (m) => `<path d="M${m} 34v8M${m - 4.5} 66L${m} 42l${4.5} 24M${m - 4.5} 66h9M${m - 4} 66v30M${m + 4} 66v30M${m - 9} 96h18l-3 6h-12zM${m - 5} 102v52M${m + 5} 102v52M${m - 10} 154h20l-3 6h-14zM${m - 6} 160v130M${m + 6} 160v130"/>`;
    return `<svg class="rm-cizim" viewBox="0 0 480 290" role="img" aria-label="İki minare arasında ışıkla yazılmış “Hoş geldin ya Ramazan” yazısı">
<g class="rm-hat">${minare(48)}${minare(432)}<path class="rm-ip" d="M57 97Q240 137 423 97"/>
<path d="M182 246a58 58 0 0 1 116 0M240 188v-11M176 246h128M180 246v11h120v-11M134 268a46 36 0 0 1 46-24M346 268a46 36 0 0 0-46-24M130 268h220M96 290v-10a18 15 0 0 1 36 0M348 290v-10a18 15 0 0 1 36 0M132 268v22M348 268v22M206 290v-9a10 11 0 0 1 20 0v9M230 290v-9a10 11 0 0 1 20 0v9M254 290v-9a10 11 0 0 1 20 0v9"/><circle cx="240" cy="174" r="2.4"/></g>
<path class="rm-ay" data-rm-ay d="${ay(2)}" transform="translate(372 44)"/>
<g class="rm-isik"><clipPath id="rm-ac"><rect class="rm-perde" x="0" y="90" width="480" height="80"/></clipPath><g clip-path="url(#rm-ac)">${grup.map((g, i) => `<path class="i${i}" d="${g}"/>`).join("")}</g></g></svg>`;
  }
  // Ay, seçilen günün yaşına göre çizilir (yeni ay 6 Şubat 2027). Aynı hesap ramazan-sayfa.js'te de vardır.
  function ay(yas, r = 15) {
    const x = Math.cos((2 * Math.PI * yas) / 29.53) * r, buyuyen = yas < 14.77 ? 1 : 0;
    return `M0 ${-r}A${r} ${r} 0 0 ${buyuyen} 0 ${r}A${Math.abs(x).toFixed(2)} ${r} 0 0 ${(x > 0) === !!buyuyen ? 0 : 1} 0 ${-r}Z`;
  }

  /* ——— Akşam rotası ——— */
  function adimlar() {
    let once = null;
    return V.rota.adim.map((a) => {
      const d = D[a.d], i = once !== null && a.d !== once ? once : -1, m = i < 0 ? 0 : bacak[i] ? bacak[i][0] : ara[i] * 1.3, u = d.k && bul(d.k); once = a.d;
      const ad = u ? `<a href="${u.b.u}">${esc(a.ad)}</a>` : esc(a.ad);
      return `${i >= 0 ? `<li class="rm-ara">${ic("walk")}${ara[i] < YAN ? "Yan yana, aynı külliyede" : `Yürüyerek ${mt(m)}, yaklaşık ${Math.max(1, Math.round(m / 75))} dakika`}</li>` : ""}
<li class="rm-adim${a.ana ? " ana" : ""}" data-b="${a.b}" data-f="${a.f}"><time>${saat(dk(ilk[a.b]) + a.f)}</time><i aria-hidden="true"></i><div><small>${esc(a.soz)}</small><h3>${ad}</h3><p>${esc(a.metin)}</p>${a.alt ? `<p class="ince">${esc(a.alt.replace("{kis}", a.kis ? kis(a.kis) : ""))}</p>` : ""}${a.hirka ? `<p class="ince rm-hirka" hidden></p>` : ""}</div></li>`;
    }).join("");
  }

  function ramazanSayfa() {
    const say = D.filter((d) => d.k).map((d) => d.k), hirka = D[0], var_ = (x) => (x ? `<span class="rm-var">${ic("check")}<span class="gizli">var</span></span>` : `<span class="rm-yok"><span class="gizli">listede yok</span></span>`);
    const veri = { bas: V.bas, son: V.son, bayram: V.bayram, kadir: V.kadir, durak: D.map((d) => ({ ad: d.ad, p: d.p })), cizgi: bacak.map((b) => (b ? b[1] : null)), yan: ara.map((m) => (m < YAN ? 1 : 0)) };
    return sayfa({
      dosya: "ramazan/index.html", s: "", id: "ramazan", baslik: `Ramazan’da İstanbul ${V.yil}`, harita: true, ekJs: "ramazan-sayfa.js", veri,
      ozet: `İstanbul ${V.yil} Ramazan imsakiyesi, gün gün iftar ve yatsı saatleri, teravih saatine göre kurulmuş akşam rotası, Hırka-i Şerif ziyareti ve mahya asılan camiler.`,
      bolumListe: [["#rota", "Bir Ramazan akşamı", "İftar ve teravih saatine göre rota"], ["#camiler", "Camilerde Ramazan", "Gece açık camiler, Enderun usulü teravih, mahya"], ["#hirka", "Hırka-i Şerif ziyareti", "Ne zaman ve kaçta açılır"], ["#imsakiye", `İstanbul imsakiyesi ${V.yil}`, "Gün gün iftar, imsak ve yatsı saatleri"]],
      govde: `<div class="kap rm"><header class="sayfa-bas"><h1>Ramazan’da İstanbul</h1><p class="ozet">${gunAy(V.bas)} – ${gunAy(V.son)} ${V.yil}. Gününü seç; akşam rotasının saatleri o günün iftarına ve teravihine göre değişsin.</p></header>
<section class="rm-gece" aria-label="Seçilen günün vakitleri">${cizim()}
<div class="rm-gun"><div class="rm-sec"><button type="button" data-rm="-1" aria-label="Önceki gün">${ic("once")}</button><label class="gizli" for="rm-gun">Gün seç</label><select id="rm-gun">${gunler.map((g) => `<option value="${g.t}">${gunAy(g.t)} ${GUN[haftaGun(g.t)]}</option>`).join("")}</select><button type="button" data-rm="1" aria-label="Sonraki gün">${ic("fwd")}</button></div>
<p class="rm-durum">Ramazan’ın 1. günü</p>
<dl class="rm-vakit"><div><dt>İmsak</dt><dd data-v="imsak">${ilk.imsak}</dd></div><div class="ana"><dt>İftar</dt><dd data-v="iftar">${ilk.iftar}</dd></div><div><dt>Yatsı</dt><dd data-v="yatsi">${ilk.yatsi}</dd></div></dl>
<p class="rm-dip">İstanbul saatleri. <a href="#imsakiye">Bütün ay</a></p></div></section>
<section class="bolum" id="rota"><div class="bolum-bas" data-g><h2>Bir Ramazan akşamı</h2><p>${esc(V.rota.ad)}: ${D.length} yer, yaklaşık ${mt(toplam)} yürüyüş.</p></div>
<div class="rm-iki"><ol class="rm-yol">${adimlar()}</ol>
<div class="rm-sag"><div class="harita-kart" id="harita-kart"><div class="harita" id="harita" role="application" aria-label="Ramazan akşamı rotasının haritası"></div>${UYDU_IC}</div>
<div class="dugmeler"><a class="btn kucuk koyu" href="${GEZI}&amp;${SEYIR_BAK}">${ic("oynat")}Mahyalı akşama havadan bak</a><a class="btn kucuk" href="${yol.olustur}#durak=${say.join(".")}">${ic("rota")}Durakları Rotam’da aç</a></div>
<p class="ince">Rotam’da ${say.length} durak açılır; ${esc(hirka.ad)} rehberde durak değildir, oraya <a href="https://www.google.com/maps/dir/?api=1&amp;destination=${hirka.p.join(",")}&amp;travelmode=transit" target="_blank" rel="noopener">yol tarifi al</a>. Rota saatleri öneridir; teravihin süresi camiye göre değişir.</p></div></div></section>
<section class="bolum" id="camiler"><div class="bolum-bas" data-g><h2>Camilerde Ramazan</h2><p>Geçen yılın (${V.yil - 1}) listelerinden. ${V.yil} listeleri Ramazan’a birkaç gün kala yayımlanır; o zaman yenilenecek.</p></div>
<div class="kart rm-tablo"><table><thead><tr><th scope="col">Cami</th><th scope="col">Gece gündüz açık</th><th scope="col">Enderun usulü teravih</th><th scope="col">Mahya</th></tr></thead><tbody>${V.cami.map((c) => { const u = c[1] && bul(c[1]); return `<tr><th scope="row">${u ? `<a href="${u.b.u}">${esc(c[0])}</a>` : esc(c[0])}</th>${[2, 3, 4].map((i) => `<td>${var_(c[i])}</td>`).join("")}</tr>`; }).join("")}</tbody></table>
<p class="ince">Boş kutu “yok” demek değildir; o cami okuduğumuz listede geçmiyor. Kaynak: ${kay("muftuluk", "gece", "enderun", "mahya")}.</p></div>
<div class="rm-kartlar"><section class="kart" id="hirka"><h2>Hırka-i Şerif ziyareti</h2><p><strong>${V.yil} saatleri daha açıklanmadı.</strong> Geçen yıl böyleydi:</p><ul class="dk-liste"><li>Ramazan’ın ilk cuma günü saat 10:00’da açıldı.</li><li>Hafta içi 10:00–17:00, hafta sonu 09:00–17:30 arasında ziyaret edildi.</li><li>Kadir Gecesi’nde teravihten sonra 03:00’e kadar açık kaldı.</li><li>Arife günü ikindi namazından sonra sona erdi.</li><li>Engelli, hasta, yaşlı ve hamile ziyaretçiler sıra beklemedi; asansör vardı.</li></ul><p class="ince">Kaynak: ${kay("hirka", "tdv-hirka")}.</p></section>
<section class="kart" id="mahya"><h2>Mahya nedir?</h2><p>İki minare arasına ışıkla yazılan yazıdır. İstanbul’da ne zaman başladığı bilinmiyor; 1578’de şehre gelen bir gezginin kitabında resmi vardır.</p><p>Tek minareli camilerde ipler şerefe ile kubbe arasına gerilirdi.</p><p class="ince">Kaynak: ${kay("tdv-mahya")}.</p><h3>Müzeler ve saraylar</h3><p>Ramazan’a özel bir ziyaret saati bulamadık. Bildiğimiz saatler <a href="${yol.ucret}">Ücretler ve Saatler</a> sayfasında.</p></section></div></section>
<section class="bolum" id="imsakiye"><div class="bolum-bas" data-g><h2>İstanbul imsakiyesi ${V.yil}</h2><p>İlk teravih ${gunAy(ekle(V.bas, -1))} ${GUN[haftaGun(ekle(V.bas, -1))]} akşamı. Bayram ${gunAy(V.bayram)} ${GUN[haftaGun(V.bayram)]}.</p></div>
<div class="kart rm-ims"><table><thead><tr><th scope="col"><span class="gizli">Gün</span></th><th scope="col">Tarih</th><th scope="col">İmsak</th><th scope="col">Güneş</th><th scope="col">Öğle</th><th scope="col">İkindi</th><th scope="col">İftar</th><th scope="col">Yatsı</th></tr></thead><tbody>${gunler.map((g) => `<tr data-t="${g.t}"${g.t === V.kadir ? ' class="kadir"' : ""}><td>${g.n}</td><th scope="row">${gunAy(g.t).replace(/ (...)(.*)$/, ' $1<i class="uz">$2</i>')} <span>${KISA[haftaGun(g.t)]}</span>${g.t === V.kadir ? " <small>Kadir Gecesi</small>" : ""}</th>${["imsak", "gunes", "ogle", "ikindi", "iftar", "yatsi"].map((k) => `<td${k === "iftar" ? ' class="if"' : ""} data-k="${k}">${g[k]}</td>`).join("")}</tr>`).join("")}</tbody></table>
<p class="ince">Saatler İstanbul içindir; ilçeye göre bir iki dakika değişebilir. Kaynak: ${kay("vakit", "vakit2", "gun")}. Son kontrol: <time datetime="${V.kontrol}">${DURAK.tarihYaz(V.kontrol)}</time>. <a href="${BILDIR("Ramazan sayfası")}">Bu bilgi yanlış mı?</a></p></div></section>
<section class="bolum rm-son"><p>Camide ve türbede nelere dikkat edileceği <a href="${yol.adab}">Ziyaret Âdâbı</a> sayfasında yazar.</p></section></div>`,
    });
  }
  /* Asistanın bilgisi (IC.asistan ile aynı biçim) */
  const asistan = () => [`Ramazan ${V.yil}, iftar ve teravih saatleri`, `Ramazan ${DURAK.tarihYaz(V.bas)} ${GUN[haftaGun(V.bas)]} başlar, ${DURAK.tarihYaz(V.son)} ${GUN[haftaGun(V.son)]} biter; bayram ${DURAK.tarihYaz(V.bayram)} ${GUN[haftaGun(V.bayram)]}. İstanbul'da gün gün imsak, iftar, yatsı: ${gunler.map((g) => `${gunAy(g.t)} ${g.imsak}, ${g.iftar}, ${g.yatsi}`).join("; ")}. Teravih yatsı namazından sonra kılınır. Hırka-i Şerif ziyaretinin ${V.yil} saatleri daha açıklanmadı; geçen yıl ilk cuma açıldı, hafta içi 10:00-17:00, hafta sonu 09:00-17:30 arasıydı. Geçen yıl Ramazan boyunca gece gündüz açık camiler arasında Eyüp Sultan, Şehzade, Hırka-i Şerif ve Büyük Çamlıca vardı.`, yol.ramazan];
  return { ramazanSayfa, asistan, gunler };
};
