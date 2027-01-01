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
