/* Siteyi üretir: "node site/build.js" → depo kökünde index.html, 404.html, sitemap.xml, robots.txt ve aşağıdaki KLASOR listesindeki klasörler.
   Kaynaklar: kaynak/data.js (rotalar, duraklar), site/rota-metin.json (rota açıklamaları), site/icerik.js (Ulaşım, Ücretler, Âdâb metinleri),
   site/site.css ve site/site.js. Üretilen dosyalar elle düzenlenmez; her çalıştırmada baştan yazılır. */
/* Dosya işlemleri "io" üzerinden yapılır (Node'da site/io.js). Aynı betik yönetici panelinde tarayıcıda da çalışır;
   bu yüzden burada Node'a özgü hiçbir şey (fs, path, crypto, Buffer) kullanılmaz. */
function ZR_DERLE_SITE(io) {
/* Adresler. Site alan adının kökünde, harita uygulaması /harita/ altında durur (kaynak/build.js içindeki SITE_YOL ile birlikte).
   18 Kasım 2026'ya kadar site /yeni/ altında önizlemedeydi; o adresler 404.html içinden yeni yerlerine yönlenir. */
const KOK = "/", HARITA = "/harita/", GORSEL = "/onizleme/", ALAN = "ziyaretrehberim.com", TAM = "https://" + ALAN;
const ONIZLEME = false; // true iken bütün sayfalar arama motorlarına kapalıdır (noindex)
// Bu dosyanın ürettiği klasörler. Her çalıştırmada yalnızca bunlar silinip baştan yazılır; depodaki başka hiçbir şeye dokunulmaz.
const KLASOR = ["a", "rota-olustur", "guzergahlar", "ulasim", "ucretler-ve-saatler", "ziyaret-adabi", "hesabim", "rotalarim", "yonetim", "gizlilik", "erisilebilirlik", "haklarim", "yardim", "iletisim", "seyr-i-istanbul", "durak", "hakkimizda", "ramazan", "tarihte-bugun", "en"];
// Yönetim panelinin (/yonetim/) değişiklikleri kaydettiği depo ve dallar. Panel ikisini birlikte aynı kayda taşır.
const DEPO_AD = "yunuskecik782-lang/ziyaret-rehberim-harita", DALLAR = ["main", "gh-pages"];
const BUGUN = new Date().toISOString().slice(0, 10);
const AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
const IST = new Date(Date.now() + 3 * 3600000), GUNCEL_ISO = IST.toISOString().slice(0, 10), GUNCEL = `${IST.getUTCDate()} ${AYLAR[IST.getUTCMonth()]} ${IST.getUTCFullYear()}`;

const oku = (f) => io.oku(f);
const g = {}; new Function("globalThis", "module", oku("kaynak/data.js"))(g, undefined);
const D = g.ZR_DATA, METIN = JSON.parse(oku("site/rota-metin.json")), IC = io.modul("site/icerik.js");
// Sürüm damgası için kısa özet (FNV-1a, 32 bit). Yalnızca önbellek kırmak içindir, güvenlik amacı yoktur.
const ozet8 = (m) => { let h = 0x811c9dc5; for (let i = 0; i < m.length; i++) { h ^= m.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(16).padStart(8, "0"); };

/* ——— Simgeler (24×24, çizgi) ——— */
const ICON = {
  ev: '<path d="M4 11.5 12 4.5l8 7"/><path d="M6.5 10v9.5h11V10"/><path d="M10 19.5v-5h4v5"/>',
  rota: '<circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="5" r="2.2"/><path d="M8.2 18H15a3.25 3.25 0 0 0 0-6.5H9A3.25 3.25 0 0 1 9 5h6.8"/>',
  mark: '<path d="M7 4.5h10a1 1 0 0 1 1 1V20l-6-4-6 4V5.5a1 1 0 0 1 1-1z"/>',
  user: '<circle cx="12" cy="8.5" r="3.6"/><path d="M4.8 20c.9-3.6 3.7-5.4 7.2-5.4s6.3 1.8 7.2 5.4"/>',
  tram: '<rect x="5.5" y="4.5" width="13" height="12.5" rx="2.2"/><path d="M5.5 11h13M9 17l-1.5 3M15 17l1.5 3M9.5 14h.01M14.5 14h.01M10 2.5h4"/>',
  etiket: '<path d="M4 12.2V5.5A1.5 1.5 0 0 1 5.5 4h6.7l7.9 7.9a1.5 1.5 0 0 1 0 2.1l-6 6a1.5 1.5 0 0 1-2.1 0z"/><path d="M8.5 8.5h.01"/>',
  kalp: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  // Kategori simgeleri: hilal ve yıldız (sahâbe), kubbeli türbe (padişah), kubbe ve minare (cami), kule (tarihî mekân), burçlu sur, pusula gülü (hepsi)
  yildiz: '<path d="M11.5 3.5a6.3 6.3 0 0 0 9 8.6 8.6 8.6 0 1 1-9-8.6z"/><path d="M17.6 3.2l.75 1.75 1.75.75-1.75.75-.75 1.75-.75-1.75-1.75-.75 1.75-.75z"/>',
  tac: '<path d="M12 2.6v2.2"/><path d="M5.8 12.2a6.2 6.2 0 0 1 12.4 0"/><path d="M4.6 12.2h14.8"/><path d="M6.4 12.2v8.3h11.2v-8.3"/><path d="M10 20.5v-3.6a2 2 0 0 1 4 0v3.6"/><path d="M3.5 20.5h17"/>',
  sutun: '<path d="M8.6 20.5V10.2l3.4-6.4 3.4 6.4v10.3"/><path d="M7.6 10.2h8.8"/><path d="M8.6 14.2h6.8"/><path d="M10.9 20.5v-2.8a1.1 1.1 0 0 1 2.2 0v2.8"/><path d="M5.5 20.5h13"/>',
  fincan: '<path d="M6 9h10v5a5 5 0 0 1-10 0z"/><path d="M16 10.5h1.5a2.2 2.2 0 0 1 0 4.4H16M5 20h12M9 3.5v2M12.5 3.5v2"/>',
  damla: '<path d="M12 3.5s6 6.2 6 10.5a6 6 0 0 1-12 0c0-4.3 6-10.5 6-10.5z"/>',
  balon: '<path d="M5 6.5A1.5 1.5 0 0 1 6.5 5h11A1.5 1.5 0 0 1 19 6.5v8a1.5 1.5 0 0 1-1.5 1.5H11l-4 3.5V16H6.5A1.5 1.5 0 0 1 5 14.5z"/>',
  sessiz: '<path d="M5 9.5h3l4-3.5v12l-4-3.5H5z"/><path d="M16 9.5l4 5M20 9.5l-4 5"/>',
  yasak: '<circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/>',
  kisiler: '<circle cx="9" cy="8" r="3"/><path d="M3.5 19c.6-3 2.7-4.6 5.5-4.6s4.9 1.6 5.5 4.6"/><path d="M15.5 5.3a3 3 0 0 1 0 5.4M17.5 14.7c1.6.6 2.6 2 3 4.3"/>',
  tabela: '<path d="M12 3v18M12 5h6l2 2.5-2 2.5h-6M12 12H6l-2 2.5L6 17h6"/>',
  kitap: '<path d="M5 5.5A1.5 1.5 0 0 1 6.5 4H19v14H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19"/>',
  kamera: '<path d="M4 8.5A1.5 1.5 0 0 1 5.5 7H8l1.5-2.5h5L16 7h2.5A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="13" r="3.2"/>',
  ampul: '<path d="M9.5 18h5M10.5 21h3"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.3 1 2.2h5.2c0-.9.4-1.7 1-2.2A6 6 0 0 0 12 3z"/>',
  bilgi: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 7.8v.01"/>',
  buyut: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  kucult: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  spark: '<path d="M11 3l1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
  loc: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.6"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
  pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  cami: '<path d="M5.5 20v-6.2a6.5 6.5 0 0 1 13 0V20"/><path d="M3.5 20h17M12 7.3V4.5M10 20v-2.8a2 2 0 0 1 4 0V20"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  walk: '<circle cx="13" cy="4.6" r="1.7"/><path d="M10 21l1.8-5.5-2.3-3 1-4.5 3 1 1.8 3 3 1M10.5 8L7.3 9.6 6.5 13M12.3 15.5L15 21"/>',
  fwd: '<path d="M9.5 6l6 6-6 6"/>',
  down: '<path d="M6 9.5l6 6 6-6"/>',
  x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  ext: '<path d="M14 5h5v5M19 5l-8 8M11 6H6.5A1.5 1.5 0 0 0 5 7.5v10A1.5 1.5 0 0 0 6.5 19h10a1.5 1.5 0 0 0 1.5-1.5V13"/>',
  trash: '<path d="M5 7h14M10 7V4.5h4V7M7 7l1 12.5h8L17 7"/>',
  layers: '<path d="M12 4l8.5 4.5L12 13 3.5 8.5z"/><path d="M3.5 12.5L12 17l8.5-4.5"/><path d="M3.5 16.5L12 21l8.5-4.5"/>',
  sag: '<path d="M7 20v-8a3 3 0 0 1 3-3h8M14.5 5l4 4-4 4"/>',
  sol: '<path d="M17 20v-8a3 3 0 0 0-3-3H6M9.5 5l-4 4 4 4"/>',
  duz: '<path d="M12 20V5M6.5 10.5L12 5l5.5 5.5"/>',
  geri: '<path d="M8 20V9a4 4 0 0 1 8 0v3M12.5 9.5L16 13l3.5-3.5"/>',
  basla: '<circle cx="12" cy="12" r="3.2"/><circle cx="12" cy="12" r="8"/>',
  dunya: '<circle cx="12" cy="12" r="8.5"/><path d="M3.8 9.4h16.4M3.8 14.6h16.4"/><path d="M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5s1.2-6.1 3.6-8.5z"/>',
};
const ic = (n) => { if (!ICON[n]) throw new Error("Simge yok: " + n); return `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`; };
// Sayfa betiğinin (site.js) çalışırken ürettiği parçalarda kullandığı simgeler
const JS_SIMGE = ["paylas", "indir", "geri2", "fwd", "down", "x", "ext", "trash", "rota", "mark", "user", "loc", "pin", "clock", "walk", "tram", "bilgi", "sag", "sol", "duz", "geri", "basla", "buyut", "kucult", "check", "spark", "plus"];
ICON.soru = '<circle cx="12" cy="12" r="8.6"/><path d="M9.6 9.6a2.5 2.5 0 1 1 3.5 2.3c-.8.4-1.1.9-1.1 1.8M12 16.6v.01"/>';
ICON.paylas = '<circle cx="6.5" cy="12" r="2.4"/><circle cx="17" cy="6" r="2.4"/><circle cx="17" cy="18" r="2.4"/><path d="M8.6 10.9l6.3-3.7M8.6 13.1l6.3 3.7"/>';
ICON.geri2 = '<path d="M8.5 5.5L4.5 9.5l4 4"/><path d="M4.5 9.5H14a5 5 0 0 1 0 10H9"/>';
ICON.takvim = '<rect x="4.5" y="5.5" width="15" height="14" rx="2"/><path d="M4.5 10h15M8.5 3.5v4M15.5 3.5v4M8.5 14.5h3"/>';
ICON.check = '<path d="M5 12.5l4.5 4.5L19 7.5"/>';
ICON.ara = '<circle cx="10.7" cy="10.7" r="6.2"/><path d="M15.3 15.3L20 20"/>';
ICON.kilit = '<rect x="5.5" y="10.5" width="13" height="9.5" rx="1.6"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/><path d="M12 14.3v2"/>';
ICON.erisim = '<circle cx="12" cy="4.8" r="1.8"/><path d="M5 8.6l7 1.4 7-1.4M12 10v4.6M12 14.6l-3.4 6M12 14.6l3.4 6"/>';
ICON.kup = '<path d="M12 3.5l7.5 4.2v8.6L12 20.5l-7.5-4.2V7.7z"/><path d="M4.5 7.7L12 12l7.5-4.3M12 12v8.5"/>';
ICON.tamekran = '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>';
ICON.oynat = '<path d="M8.5 5.8v12.4L18.5 12z"/>';
ICON.beklet = '<path d="M9 6v12M15 6v12"/>';
ICON.menu = '<path d="M4 6.5h16M4 12h16M4 17.5h10"/>';
ICON.filtre = '<path d="M4 6.5h16M7 12h10M10 17.5h4"/>';
ICON.once = '<path d="M14.5 6l-6 6 6 6"/>';
ICON.ayar = '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/>';
ICON.cikis = '<path d="M14 4.5H6.5A1.5 1.5 0 0 0 5 6v12a1.5 1.5 0 0 0 1.5 1.5H14"/><path d="M10.5 12H20M16.5 8.5 20 12l-3.5 3.5"/>';
ICON.palet = '<path d="M12 3.5a8.5 8.5 0 0 0 0 17c1.3 0 1.9-.8 1.9-1.7 0-1.3-1.1-1.6-1.1-2.7 0-.9.7-1.6 1.6-1.6h2.1a4 4 0 0 0 4-4c0-3.9-3.8-7-8.5-7z"/><circle cx="7.8" cy="11" r="1.1"/><circle cx="10.6" cy="7.4" r="1.1"/><circle cx="15" cy="7.6" r="1.1"/>';
ICON.tekrar = '<path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5"/><path d="M4.5 4.5v4h4"/>';
ICON.harita = '<path d="M3.5 6.5 9 4.5l6 2 5.5-2v13l-5.5 2-6-2-5.5 2z"/><path d="M9 4.5v13M15 6.5v13"/>';
ICON.yazi = '<path d="M3.5 18.5 8 6l4.5 12.5M5.2 14h5.6"/><path d="M14.6 12.4c.6-.9 1.5-1.4 2.7-1.4 1.8 0 2.7 1 2.7 2.8v4.7M20 15.3c-2.8 0-5.6.4-5.6 2 0 .9.7 1.4 1.8 1.4 1.9 0 3.8-1.2 3.8-3.4"/>';
ICON.veri = '<ellipse cx="12" cy="6" rx="7" ry="2.5"/><path d="M5 6v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6M5 12v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6"/>';
ICON.kalkan = '<path d="M12 3.5 5 6v5.5c0 4.4 3 7.8 7 9 4-1.2 7-4.6 7-9V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>';
ICON.indir = '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/>';
ICON.yukle = '<path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M5 19.5h14"/>';
ICON.liste ='<path d="M9 6.5h11M9 12h11M9 17.5h11"/><circle cx="4.8" cy="6.5" r=".9"/><circle cx="4.8" cy="12" r=".9"/><circle cx="4.8" cy="17.5" r=".9"/>';
/* Sol sütunun simgeleri: iki tonlu çizim (24×24). "t" parçaları rengin açık tonuyla dolar, gerisi 1,6 kalınlıkta çizgidir.
   Bu sözlükte olmayan ad için düz simge kullanılır. */
const ICON2 = {
  cami: '<path class="t" d="M6.6 20.5V15h10.8v5.5z"/><path class="t" d="M7.6 15a4.4 4.4 0 0 1 8.8 0z"/><path d="M6.6 20.5V15h10.8v5.5"/><path d="M7.6 15a4.4 4.4 0 0 1 8.8 0"/><path d="M12 10.6V9"/><path d="M3.6 20.5V9.8l.9-2.6.9 2.6v10.7"/><path d="M18.6 20.5V9.8l.9-2.6.9 2.6v10.7"/><path d="M3.2 12.4h2.6M18.2 12.4h2.6"/><path d="M10.7 20.5v-2.1a1.3 1.3 0 0 1 2.6 0v2.1"/><path d="M2.6 20.5h18.8"/>',
  sur: '<path class="t" d="M3.6 20.5V8.4h4.6v12.1zM15.8 20.5V8.4h4.6v12.1z"/><path class="t" d="M8.2 20.5v-7.6h7.6v7.6z"/><path d="M3.6 20.5V6.6h1.2v1.3h1.1V6.6h1.1v1.3h1.2V6.6h0v13.9"/><path d="M15.8 20.5V6.6h1.2v1.3h1.1V6.6h1.1v1.3h1.2V6.6v13.9"/><path d="M8.2 12.9h1.1v-1.2h1.3v1.2h1.4v-1.2h1.3v1.2h1.3v-1.2h1.2v1.2"/><path d="M10.4 20.5v-3a1.6 1.6 0 0 1 3.2 0v3"/><path d="M2.6 20.5h18.8"/>',
  hepsi: '<circle class="t" cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="8.6"/><path class="k" d="M12 4.9l1.7 5.4L12 12l-1.7-1.7z"/><path d="M12 4.9l1.7 5.4L12 19.1l-1.7-8.8z"/><path d="M4.9 12l5.4-1.7L19.1 12l-8.8 1.7z"/>',
  tram: '<rect class="t" x="5.5" y="5" width="13" height="12" rx="2.4"/><rect x="5.5" y="5" width="13" height="12" rx="2.4"/><path d="M5.5 11h13"/><path d="M9 17l-1.6 3M15 17l1.6 3"/><path d="M9.2 14h.01M14.8 14h.01"/><path d="M10 2.8h4M12 2.8V5"/>',
  clock: '<circle class="t" cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="8.6"/><path d="M12 7.4V12l3.1 2"/>',
  kalp: '<path class="t" d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  mark: '<path class="t" d="M7 4.5h10a1 1 0 0 1 1 1V20l-6-4-6 4V5.5a1 1 0 0 1 1-1z"/><path d="M7 4.5h10a1 1 0 0 1 1 1V20l-6-4-6 4V5.5a1 1 0 0 1 1-1z"/>',
  menu: '<path d="M4.5 7h15M4.5 12h15M4.5 17h9"/>',
  filtre: '<path class="t" d="M4 5.5h16l-6.2 7.2v5.6l-3.6 1.9v-7.5z"/><path d="M4 5.5h16l-6.2 7.2v5.6l-3.6 1.9v-7.5z"/>',
  pin: '<path class="t" d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11z"/><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  liste: '<rect class="t" x="4" y="4.5" width="16" height="15" rx="2.4"/><rect x="4" y="4.5" width="16" height="15" rx="2.4"/><path d="M8 9h8M8 12h8M8 15h5"/>',
  bilgi: '<circle class="t" cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="8.6"/><path d="M12 11v5M12 7.9v.01"/>',
  ampul: '<path class="t" d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.3 1 2.2h5.2c0-.9.4-1.7 1-2.2A6 6 0 0 0 12 3z"/><path d="M9.5 18h5M10.5 21h3"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.3 1 2.2h5.2c0-.9.4-1.7 1-2.2A6 6 0 0 0 12 3z"/>',
  kilit: '<rect class="t" x="5.5" y="10.5" width="13" height="9.5" rx="1.6"/><rect x="5.5" y="10.5" width="13" height="9.5" rx="1.6"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/><path d="M12 14.3v2"/>',
};
const ic2 = (n) => (ICON2[n] ? `<svg class="ic iki" viewBox="0 0 24 24" aria-hidden="true">${ICON2[n]}</svg>` : ic(n));

/* ——— Başlık simgeleri (48×48, tek mürekkep, ince çizgi) ———
   Kutu ve renk yoktur (site sahibinin isteği, 27 Aralık 2026). Sayfa açılırken çizgi çizgi belirir (pathLength="1"), sonra her birinde tek bir şey kımıldar:
   servi salınır (manevi), kulenin yanından martı geçer (tarihî), minarelerin arasından kuşlar kalkar (cami), sur taşları yerine konur (suriçi).
   "d" sınıfı ayrıntıdır, küçük boyda gizlenir. Haritadaki işaretler aynı çizginin sadesini taşır (kaynak/app.js, MK_SIMGE). */
const cz = (d, s) => `<path pathLength="1"${s ? ` class="${s}"` : ""} d="${d}"/>`;
const KUS = "M0 0c1.300-1.700 2.800-1.700 3.700.200.900-1.900 2.400-1.900 3.700-.200";
const SIMGE = {
  manevi: cz("M4 42.500h40") + cz("M12 42.500 10.200 25.600c0-1.900 1.500-3 3.500-3h7.600c2 0 3.500 1.100 3.500 3L23 42.500") + cz("M15 22.600v-2.200M20 22.600v-2.200")
    + cz("M10 16.400c0-3.500 3.300-5.300 7.500-5.300s7.500 1.800 7.500 5.300c0 2.500-3 4-7.500 4s-7.500-1.500-7.500-4z") + cz("M12.900 11.900c.2-4.300 1.900-6.700 4.600-6.700s4.400 2.400 4.600 6.700") + cz("M17.500 5.200v5.900M15.200 6.300c-.6 1.400-.9 3-.9 5M19.800 6.300c.6 1.400.9 3 .9 5M10.200 17.300c4.700.9 9.700-1.200 12.200-5.300M12.700 19.500c5-.2 9.300-2.200 11.900-5.300", "d")
    + cz("M14.300 27.800h6.400M14.600 31.300h5.800M14.900 34.800h5.200M15.900 38.300h3.200", "d")
    + `<g class="sal">${cz("M36 3.500c2.800 5.500 4.500 13.500 4.500 21.500 0 6.800-1.700 11.300-4.500 12.800-2.800-1.500-4.500-6-4.500-12.800 0-8 1.700-16 4.500-21.500z")}${cz("M36 37.800v4.700")}${cz("M36 9.500c-1.500 4.500-2.200 10-2.100 16M36.300 13.500c1.300 4.500 1.900 9.300 1.800 14.500M36 21.500c-.6 3.700-.7 7.500-.3 11.500", "d")}</g>`,
  tarihi: cz("M3 42.500h42") + cz("M24 2v4.500M24 6.500 31 17H17z") + cz("M15.300 17h17.400v3H15.300z") + cz("M17 20v6.500M31 20v6.500") + cz("M15.300 26.500h17.400")
    + cz("M19 26.500v-2.200a1.500 1.500 0 0 1 3 0v2.200M26 26.500v-2.200a1.500 1.500 0 0 1 3 0v2.200", "d") + cz("M17.200 26.500 16 42.500M30.800 26.500 32 42.500") + cz("M24 30.500V33M20.300 33.500v2.300M27.700 33.500v2.300", "d") + cz("M21.800 42.500v-2.800a2.200 2.200 0 0 1 4.400 0v2.800")
    + cz("M4.800 42.500v-8L9 31.300l4.200 3.200v8M34.800 42.500v-6l3.700-2.900 3.700 2.900v6") + `<g class="uc">${cz(KUS)}</g>`,
  cami: cz("M3 42.500h42") + cz("M24 4.800v3.700") + cz("M13 22.500c.4-7.700 4.800-12.700 11-14 6.200 1.300 10.600 6.300 11 14") + cz("M11.500 22.500h25v3.200h-25z") + cz("M12.500 25.700v16.800M35.500 25.700v16.800")
    + cz("M20.300 42.500v-6.300a3.700 3.700 0 0 1 7.400 0v6.300") + cz("M15 36v-3.200a1.300 1.300 0 0 1 2.600 0V36zM30.400 36v-3.200a1.300 1.300 0 0 1 2.600 0V36zM19.500 29.300h9", "d") + cz("M18.800 22c.2-5 2-9.300 5.200-13.200 3.200 3.900 5 8.200 5.200 13.200", "d")
    + cz("M6.500 4.500 8 11v7H5v-7zM4 18h5v2H4zM5 20v22.500M8 20v22.500") + cz("M41.500 4.500 43 11v7h-3v-7zM39 18h5v2h-5zM40 20v22.500M43 20v22.500")
    + `<g class="kal">${cz(KUS)}</g><g class="kal iki">${cz(KUS)}</g>`,
  sur: cz("M3 42.500h42") + cz("M5 42.500V14h2.800v3h2.300v-3h2.800v3h2.300v-3H18v28.500") + cz("M30 42.500V14h2.800v3h2.300v-3h2.800v3h2.300v-3H43v28.500") + cz("M18 23.500h2.300v2.300h2.400v-2.300h2.600v2.300h2.400v-2.300H30") + cz("M20.500 42.500v-7a3.500 3.500 0 0 1 7 0v7")
    + ["M7.500 22.500h4v2.800h-4z", "M33 22.500h4v2.800h-4z", "M11.500 28h4v2.800h-4z", "M37 28h4v2.800h-4z", "M7.500 33.500h4v2.800h-4z", "M33 33.500h4v2.800h-4z"].map((d, i) => `<path class="d tas" style="--n:${i}" d="${d}"/>`).join(""),
};
const ks = (n) => `<span class="sim sim-${n}"><svg viewBox="0 0 48 48" aria-hidden="true">${SIMGE[n]}</svg></span>`;

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const R6 = 6371000, RAD = Math.PI / 180;
const olc = (a, b) => { const x = (b[1] - a[1]) * RAD * Math.cos(((a[0] + b[0]) / 2) * RAD), y = (b[0] - a[0]) * RAD; return Math.hypot(x, y) * R6; };

/* ——— Veri ——— */
// Duraklara eklenen bilgi: kalıcı adres, saat kuralı, kaynak, son kontrol günü (site/durak.js, site/durak-ek.json). "acikMi" hesabı harita uygulamasıyla ortaktır (kaynak/plan.js).
const DURAK = io.modul("site/durak.js"), EK = JSON.parse(oku("site/durak-ek.json")), OL = JSON.parse(oku("site/olanak.json")), YAZILAR = JSON.parse(oku("site/durak-yazi.json")); // YAZILAR: durakların tarihi, mimarisi, hikâyesi
// Ramazan sayfasının bilgisi ve hazır rotaların önceden hesaplanmış yürüyüş yolu (kaynak/yuru-yol.py). Ramazan duyurusu ve alt bilgideki bağlantı yalnızca "duyuru" günleri arasında görünür (data-bas, data-son; site.js).
const RAM = JSON.parse(oku("site/ramazan.json")), YURU = JSON.parse(oku("site/yuruyus.json")), RAM_GUN = `data-bas="${RAM.duyuru[0]}" data-son="${RAM.duyuru[1]}" hidden`;
new Function("globalThis", oku("kaynak/plan.js"))(g); const PLAN = g.ZR_PLAN;
const DEK = DURAK.bilgi(D.RAW.map((a) => ({ k: a[11], ad: a[2], saat: a[7] })), EK, KOK);
// Yürüyüş mesafesi tek yerden gelir: rotanın "km" alanı (sokaktan ölçülen toplam). Rota sayfasındaki bilgi satırı da onu yazar;
// sayfa açılınca harita yolu yeniden ölçer ve satırı ölçtüğü sayıyla eşitler (site.js, tarifYaz).
const KM_HAP = /km yürüyüş$/;
const HEPSI = D.ROUTES.map((r, i) => {
  const duraklar = D.RAW.filter((a) => a[0] === i).sort((a, b) => a[1] - b[1]).map((a) => ({ n: a[1], ad: a[2], hon: a[3], tur: a[4], yer: a[5], acik: a[6], saat: a[7], yak: !!a[8], lat: a[9], lng: a[10], k: a[11], b: DEK.get(a[11]) }));
  // Uzun etaplar taşıtla geçilir (rota sayfalarındaki "taşıt geçişi" sayılarıyla aynı): kuş uçuşu 1,5 km'yi aşan aralar.
  const tasit = [];
  duraklar.forEach((d, k) => { if (k && olc([duraklar[k - 1].lat, duraklar[k - 1].lng], [d.lat, d.lng]) > 1500) tasit.push(k - 1); });
  const m0 = METIN[r.id], m = { ...m0, pills: m0.pills.map((p) => (/^\d+ durak$/.test(p) ? duraklar.length + " durak" : /^\d+ taşıt geçişi$/.test(p) ? (tasit.length ? tasit.length + " taşıt geçişi" : "") : KM_HAP.test(p) && r.km ? r.km + " yürüyüş" : p)).filter(Boolean) };
  return { ...r, yol: KOK + "guzergahlar/" + r.slug + "/", duraklar, tasit, m };
});
// "bekle" işaretli rota hazırlanıyordur: durakları ve sayıları hiçbir yerde görünmez, sayfasında "Yükleniyor" yazar.
const ROTALAR = HEPSI.filter((r) => !r.bekle).sort((a, b) => a.no - b.no);
// Ziyaretlerin dört başlığı (site/gruplar.json): her başlığın kendi sayfası vardır ve altındaki rotaları kategori kategori gösterir.
const GRUPLAR = JSON.parse(oku("site/gruplar.json")).map((g) => { const rotalar = g.rota.map((id) => HEPSI.find((r) => r.id === id)), bekle = rotalar.every((r) => r.bekle); return { ...g, bekle, rotalar: rotalar.filter((r) => !r.bekle), yol: bekle ? rotalar[0].yol : KOK + "guzergahlar/" + g.slug + "/" }; });
const grupSay = (g) => g.rotalar.reduce((n, r) => n + r.duraklar.length, 0);
const grupBul = (r) => GRUPLAR.find((g) => g.rotalar.includes(r));
const YUKLENIYOR = `<span class="yukleniyor">Yükleniyor<i></i><i></i><i></i></span>`;
// Durak sayıları veriden hesaplanır; panelden durak eklenip çıkarılınca kendiliğinden güncellenir.
const TOPLAM = ROTALAR.reduce((n, r) => n + r.duraklar.length, 0);
const yol = { ana: KOK, olustur: KOK + "rota-olustur/", guz: KOK + "guzergahlar/", ulasim: KOK + "ulasim/", ucret: KOK + "ucretler-ve-saatler/", adab: KOK + "ziyaret-adabi/", hesap: KOK + "hesabim/", rotalarim: KOK + "rotalarim/", gizlilik: KOK + "gizlilik/", erisim: KOK + "erisilebilirlik/", haklar: KOK + "haklarim/", yardim: KOK + "yardim/", iletisim: KOK + "iletisim/", seyir: KOK + "seyr-i-istanbul/", hakkimizda: KOK + "hakkimizda/", ramazan: KOK + "ramazan/", tarihte: KOK + "tarihte-bugun/", bogaz: KOK + "bogaz/", yonetim: KOK + "yonetim/" };

// Başlığın durakları haritada (rota oluşturma sayfası); hazırlanan başlık kendi sayfasına gider
const grupAc = (g) => (g.bekle ? `href="${g.yol}"` : `href="${yol.olustur}#kategori=${g.rotalar[0].concept}" data-hash="kategori=${g.rotalar[0].concept}"`);

/* ——— Zemin ———
   Beyaza yakın zemin, iki yumuşak ışık ve çok soluk bir desen; hiçbiri hareket etmez. Desen küçük bir karo olarak CSS içinde durur,
   tarayıcı onu bir kez çizer ve yan yana dizer.
   Varsayılan desen Selçuklu çinilerindeki sekiz köşeli yıldız ve haç düzenidir (Kubadabad çinilerindeki gibi): yıldızların uçları birbirine
   değer, aradaki boşluk haç biçimini verir; karo 200×200.
   Hesabım › Görünüm’den seçilebilen ikinci desen şemsedir: Osmanlı cilt ve kapı süslemesindeki dilimli madalyon, altında ve üstünde salbek;
   karo 240×380, yarım kaydırmalı tekrar. Üçüncü seçenek desensizdir. Lale kafesi 19 Kasım 2026'da site sahibinin isteğiyle kaldırıldı. */
const f1 = (v) => v.toFixed(1);
const svgUrl = (s) => `url("data:image/svg+xml,${s.replace(/\s+/g, " ").replace(/"/g, "'").replace(/%/g, "%25").replace(/#/g, "%23").replace(/</g, "%3C").replace(/>/g, "%3E")}")`;
const Z_STIL = (dolgu) => `<style>*{fill:none;stroke:rgba(96,116,146,.42);stroke-width:1.15;stroke-linecap:round;stroke-linejoin:round}.y{fill:rgba(96,116,146,${dolgu})}.i{stroke-width:.8}</style>`;
// Sekiz köşeli yıldız: iç içe iki karenin dış çizgisi (16 köşe).
const zYildiz = (x, y, R, don = 0) => { const r = (R * Math.SQRT1_2) / Math.cos(Math.PI / 8); let d = ""; for (let k = 0; k < 16; k++) { const a = (k * Math.PI) / 8 + don, q = k % 2 ? r : R; d += `${k ? "L" : "M"}${f1(x + Math.cos(a) * q)} ${f1(y + Math.sin(a) * q)}`; } return d + "Z"; };
// Yapraklı gül: merkezden çıkan n yaprak.
const zGul = (x, y, R, n = 8) => { let d = ""; for (let k = 0; k < n; k++) { const a = (k * 2 * Math.PI) / n, b = a + Math.PI / n, c = a - Math.PI / n; d += `M${f1(x)} ${f1(y)}Q${f1(x + Math.cos(c) * R * 0.62)} ${f1(y + Math.sin(c) * R * 0.62)} ${f1(x + Math.cos(a) * R)} ${f1(y + Math.sin(a) * R)}Q${f1(x + Math.cos(b) * R * 0.62)} ${f1(y + Math.sin(b) * R * 0.62)} ${f1(x)} ${f1(y)}`; } return d; };
const Z_KOSE = (w, h) => [[0, 0], [w, 0], [0, h], [w, h]];
const Z_YILDIZ = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${Z_STIL(".055")}<path class="y" d="${zYildiz(100, 100, 100)}"/><path class="i" d="${zYildiz(100, 100, 88)}"/><path d="${zYildiz(100, 100, 50)}"/><path class="y" d="${zGul(100, 100, 30)}"/><path class="i" d="${Z_KOSE(200, 200).map(([x, y]) => zYildiz(x, y, 17, Math.PI / 8) + zGul(x, y, 9, 4)).join("")}"/></svg>`;
// Dilimli çerçeve: elipsin çevresinde n dilim.
const zDilimli = (x, y, rx, ry, n, tas, don) => { let d = ""; for (let k = 0; k <= n; k++) { const a = (k * 2 * Math.PI) / n + don, px = x + Math.cos(a) * rx, py = y + Math.sin(a) * ry; if (!k) { d += `M${f1(px)} ${f1(py)}`; continue; } const m = a - Math.PI / n; d += `Q${f1(x + Math.cos(m) * rx * tas)} ${f1(y + Math.sin(m) * ry * tas)} ${f1(px)} ${f1(py)}`; } return d + "Z"; };
const zSalbek = (x, y, yon) => `<path class="y" d="M${x} ${y}C${x - 9} ${y + 7 * yon} ${x - 9} ${y + 17 * yon} ${x} ${y + 27 * yon}C${x + 9} ${y + 17 * yon} ${x + 9} ${y + 7 * yon} ${x} ${y}Z"/><path class="i" d="M${x} ${y + 6 * yon}C${x - 4} ${y + 10 * yon} ${x - 4} ${y + 16 * yon} ${x} ${y + 20 * yon}C${x + 4} ${y + 16 * yon} ${x + 4} ${y + 10 * yon} ${x} ${y + 6 * yon}Z"/>`;
const zSemse = (x, y) => `<path class="y" d="${zDilimli(x, y, 30, 44, 16, 1.2, Math.PI / 16)}"/><path class="i" d="${zDilimli(x, y, 22, 34, 12, 1.16, Math.PI / 12)}"/><path d="${zGul(x, y, 13)}"/><path class="i" d="M${x} ${y - 17}v-6M${x} ${y + 17}v6M${x - 12} ${y}h-4M${x + 12} ${y}h4"/><path d="M${x} ${y - 52}v-6M${x} ${y + 52}v6"/>${zSalbek(x, y - 58, -1)}${zSalbek(x, y + 58, 1)}`;
const Z_SEMSE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 380">${Z_STIL(".06")}${zSemse(120, 190)}${Z_KOSE(240, 380).map(([x, y]) => zSemse(x, y)).join("")}<path class="i" d="M120 0v20M120 360v20M0 170v40M240 170v40"/><path class="y" d="${zGul(120, 0, 7, 4)}${zGul(120, 380, 7, 4)}${zGul(0, 190, 7, 4)}${zGul(240, 190, 7, 4)}"/></svg>`;
const ZEMIN_CSS = `/* ——— Zemin deseni (site/build.js üretir): Selçuklu yıldızı ve şemse karoları ——— */
.z-desen, .do-yildiz { background-image: ${svgUrl(Z_YILDIZ)}; }
[data-desen="semse"] .z-desen, .g-on.do-semse { background-image: ${svgUrl(Z_SEMSE)}; }
`;
/* Ziyaretçi bir bağlantının üstüne geldiğinde ya da dokunduğunda sayfa arka planda indirilir; tıklama anında açılır. Desteklemeyen tarayıcı satırı yok sayar. */
const ONYUKLE = `<script type="speculationrules">${JSON.stringify({ prefetch: [{ where: { and: [{ href_matches: "/*" }, { not: { href_matches: "/yonetim/*" } }] }, eagerness: "moderate" }] })}</script>`;
const ZEMIN = `<div class="zemin" aria-hidden="true"><i class="z-desen"></i><i class="z-sis"></i><i class="z-seyir"></i><i class="isik i1"></i><i class="isik i2"></i></div>`;

/* ——— Ortak parçalar ——— */
/* Logo: katlanan bir şerit gibi üç parçada çizilen "Z" ve alt kolun üstünde duran altın konum iğnesi. Adı altında iki renkle yazar.
   İğnenin çevresindeki beyaz boşluk, küçük boyutta da Z ile iğneyi ayırır. Hareketi site.css yönetir: oturumun ilk sayfasında şerit sırayla
   çizilir ve iğne yerine konar, üstüne gelince yeniden oynar; hareketi azaltan cihazda durağandır.
   Aynı çizim onizleme/zr-z.svg ve ondan üretilen simgelerde de kullanılır. Her kopyanın renk geçişi kendi adını taşır (kod). */
const Z_IGNE = "M0 0C-1.6-3-7-7.4-7-13a7 7 0 0 1 14 0C7-7.4 1.6-3 0 0Z";
const zLogo = (kod, sinif = "") => {
  const gecis = (ad, x1, y1, x2, y2, ...renk) => `<linearGradient id="${ad}-${kod}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" gradientUnits="userSpaceOnUse">${renk.map((r, i) => `<stop offset="${i / (renk.length - 1)}" stop-color="${r}"/>`).join("")}</linearGradient>`;
  const kol = (n, ad, d) => `<path class="zl-z zl-${n}" pathLength="1" d="${d}" stroke="url(#${ad}-${kod})"/>`;
  const igne = (ic) => `<g class="zl-p"><g transform="translate(50 44.6) scale(1.5)">${ic}</g></g>`;
  return `<svg class="zlogo${sinif ? " " + sinif : ""}" viewBox="3 6 58 52" aria-hidden="true"><defs>${gecis("zu", 8, 0, 50, 0, "#3F86FF", "#2360D8")}${gecis("zk", 46, 14, 14, 50, "#0E2C66", "#1B4CAF", "#12387F")}${gecis("zt", 10, 0, 56, 0, "#2360D8", "#3F86FF")}${gecis("za", 0, -20, 0, 0, "#FFD66B", "#D8921B")}</defs>`
    + kol(2, "zk", "M44 13L14 51") + kol(1, "zu", "M10 13H44") + igne(`<path class="zl-b" d="${Z_IGNE}"/>`) + kol(3, "zt", "M14 51H54")
    + `<path class="zl-i" pathLength="1" d="M10 13H44L14 51H54"/>` + igne(`<path d="${Z_IGNE}" fill="url(#za-${kod})"/><circle cy="-13" r="2.9" fill="#fff"/>`) + "</svg>";
};
const marka = (kod) => `<a class="marka" href="${KOK}" aria-label="Ziyaret Rehberim ana sayfa">${zLogo(kod)}<span class="marka-y"><b>Ziyaret</b> Rehberim</span></a>`;
// Harita gelene kadar çerçevede görünen bekleme ekranı (iframe açılınca altında kalır). İnternet yoksa site.js yazıyı değiştirir.
const haritaBekle = (kod) => `<div class="h-bekle" role="status">${zLogo(kod, "surekli")}<p>Harita hazırlanıyor…</p></div>`;
const MENU = [
  ["ana", yol.ana, "Ana Sayfa", "ev", "Rehberin girişi"],
  ["olustur", yol.olustur, "Rota oluştur", "rota", "Haritada kendi rotanı kur"],
  ["guz", yol.guz, "Güzergâhlar", "pin", "Hazır ziyaret rotaları"],
  ["seyir", yol.seyir, "Seyr-i İstanbul", "kup", "Boğaz’da martı ya da kaptan ol"],
  ["ulasim", yol.ulasim, "Ulaşım", "tram", "Buradan nasıl giderim?"],
  ["ucret", yol.ucret, "Ücretler ve Saatler", "clock", "İstanbulkart, türbe ve müze saatleri"],
  ["adab", yol.adab, "Ziyaret Âdâbı", "kalp", "Ziyaretin incelikleri"],
  ["iletisim", yol.iletisim, "İletişim", "balon", "İstek, öneri, şikâyet ya da sorun yaz"],
];
/* Üst menüdeki "Seyr-i İstanbul": logodan kalkan küçük bir martı gelip yazının üstüne konar, arada küçük martılar üstünden geçer (site.js, "Martı"). */
const SEYIR_AD = `<span class="seyir-ad">Seyr-i İstanbul</span>`;
const cur = (a, b) => (a === b ? ' aria-current="page"' : "");
function ust(s, gid) {
  return `<header class="ust"><div class="ust-ic">${marka("ust")}
<nav class="gezin" aria-label="Ana menü"><a href="${yol.ana}"${cur(s, "ana")}>Ana Sayfa</a>
<div class="acilir${s === "guz" ? " secili" : ""}"><button type="button" aria-haspopup="true" aria-expanded="false">Güzergâhlar${ic("down")}</button><div class="acilir-kutu">
${GRUPLAR.map((g) => `<a href="${g.yol}"${g.id === gid ? ' aria-current="page"' : ""}>${ks(g.simge)}<span>${esc(g.ad)}</span>${g.bekle ? YUKLENIYOR : ""}</a>`).join("")}
<a class="ayri" href="${yol.olustur}">${ic("rota")}<span>Kendi rotanı oluştur</span></a></div></div>
<a href="${yol.seyir}"${cur(s, "seyir")}>${SEYIR_AD}</a><a href="${yol.ulasim}"${cur(s, "ulasim")}>Ulaşım</a><a href="${yol.ucret}"${cur(s, "ucret")}>Ücretler ve Saatler</a><a href="${yol.adab}"${cur(s, "adab")}>Ziyaret Âdâbı</a><a href="${yol.iletisim}"${cur(s, "iletisim")}>İletişim</a></nav>
<button class="ara-ac" type="button" aria-haspopup="dialog" aria-controls="ara" title="Sitede ara (kısayol: /)">${ic("ara")}<span>Ara</span></button>
<div class="kisi"><button class="giris" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="kisi-menu" title="Giriş yap ya da üye ol"><span class="kisi-yuz" data-kisi-yuz>${ic("user")}</span><span class="gizli" data-hesap-ad="Giriş yap">Giriş yap</span></button>
<div class="kisi-menu" id="kisi-menu" hidden><div class="kisi-bas"><span class="kisi-yuz buyuk" data-kisi-yuz>${ic("user")}</span><span><b data-kisi-ad>Giriş yapmadın</b><small data-kisi-alt>Rotalarını hesabında saklamak için giriş yap</small></span></div>
<a href="${yol.hesap}#profil" data-kisi-giris>${ic("user")}<span>Giriş yap ya da üye ol</span></a><a href="${yol.hesap}#profil" data-kisi-profil hidden>${ic("user")}<span>Profil</span></a>
<a href="${yol.hesap}#ayarlar" data-giris-gerek hidden>${ic("ayar")}<span>Ayarlar</span></a><a href="${yol.rotalarim}">${ic("mark")}<span>Rotalarım</span></a>
<a href="${yol.haklar}">${ic("kalkan")}<span>Haklarım ve verilerim</span></a><a href="${yol.yardim}">${ic("soru")}<span>Yardım</span></a>
<button type="button" data-kisi-cikis hidden>${ic("cikis")}<span>Çıkış yap</span></button></div></div>
<button class="menu-btn" type="button" aria-label="Menü" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button>
</div></header>
<div class="menu" id="menu" inert><div class="menu-zemin"></div><nav class="menu-ic" aria-label="Menü">
${MENU.slice(0, 2).map((m, i) => `<a class="m" style="--i:${i}" href="${m[1]}"${cur(s, m[0])}>${m[2]}</a>`).join("")}
<details class="m-grup${s === "guz" ? " secili" : ""}" style="--i:2"><summary>Güzergâhlar${ic("down")}</summary><div class="m-alt">
${GRUPLAR.map((g) => `<a href="${g.yol}"${g.id === gid ? ' aria-current="page"' : ""}>${ks(g.simge)}<span>${esc(g.ad)}</span>${g.bekle ? YUKLENIYOR : ""}</a>`).join("")}</div></details>
<a class="m" style="--i:3" href="${yol.seyir}"${cur(s, "seyir")}>${SEYIR_AD}</a>
<p class="menu-k" style="--i:4">Bilgi</p>
${MENU.slice(4).map((m, i) => `<a class="m" style="--i:${5 + i}" href="${m[1]}"${cur(s, m[0])}>${m[2]}</a>`).join("")}
<p class="menu-k" style="--i:9">Hesap</p>
<a class="m" style="--i:10" href="${yol.rotalarim}"${cur(s, "rotalarim")}>Rotalarım</a>
<a class="m" style="--i:11" href="${yol.hesap}"${cur(s, "hesap")}><span data-hesap-ad="Giriş yap ya da hesap oluştur">Giriş yap ya da hesap oluştur</span></a>
<a class="m" style="--i:12" href="${yol.haklar}"${cur(s, "haklar")}>Haklarım ve verilerim</a>
<a class="m" style="--i:13" href="${yol.yardim}"${cur(s, "yardim")}>Yardım</a>
</nav></div>`;
}
/* ——— Geniş ekranda sol sütun: iki açılır liste (Ne görmek istersin?, Pratik bilgi) ve kısa bilgi metni.
   Güzergâhlar ve "Bu sayfada" listesi 25 Aralık 2026'da yunus'un isteğiyle kaldırıldı; güzergâhlar üst menüdedir.
   1480 pikselden geniş ekranda sabit durur, daha dar masaüstünde "Menü" düğmesiyle açılır; telefonda yoktur (orada tam ekran menü var). ——— */
/* "Menü" düğmesi üst şeritte değil, sütunun en başındadır. Sütun kapalıyken solda ince bir şerit kalır: en üstte menüyü açan düğme,
   altında gruplara giden kısayollar. Telefonda ikisi de yoktur (orada üstteki düğmeyle açılan tam ekran menü var). */
const yanGrup = (id, ad, simge, icerik, acik) => `<details class="yan-grup" id="${id}"${acik ? " open" : ""}><summary>${ic2(simge)}<span>${ad}</span>${ic("down")}</summary><div class="yan-ic">${icerik}</div></details>`;
function yanCubuk(s) {
  const filtre = GRUPLAR.map((g) => `<a ${grupAc(g)}>${ks(g.simge)}<span>${esc(g.ad)}</span>${g.bekle ? YUKLENIYOR : `<em>${grupSay(g)}</em>`}</a>`).join("");
  const bilgi = [...MENU.slice(4), ["rotalarim", yol.rotalarim, "Rotalarım", "mark", "Kaydettiğin rotalar"]].map((m) => `<a href="${m[1]}"${cur(s, m[0])}><span class="yan-sim">${ic2(m[3])}</span><span>${m[2]}<small>${m[4]}</small></span></a>`).join("");
  const kisa = [["yg-filtre", "Ne görmek istersin?", "filtre"], ["yg-bilgi", "Pratik bilgi", "bilgi"]];
  return `<nav class="yan-ray" aria-label="Menü kısayolları"><button class="yan-ac" type="button" aria-controls="yan" aria-expanded="false" title="Menüyü aç">${ic("menu")}<span class="gizli">Menüyü aç</span></button><span class="yan-ray-c"></span>
${kisa.map((k) => `<button type="button" data-grup="${k[0]}" aria-controls="yan" title="${esc(k[1])}">${ic2(k[2])}<span class="gizli">${esc(k[1])}</span></button>`).join("")}</nav>
<aside class="yan" id="yan" aria-label="Menü"><div class="yan-kay">
<div class="yan-bas"><button class="yan-kapa" type="button" aria-controls="yan" aria-expanded="true" title="Menüyü kapat">${ic("menu")}<span>Menü</span>${ic("once")}</button></div>
${yanGrup("yg-filtre", "Ne görmek istersin?", "filtre", filtre, true)}
${yanGrup("yg-bilgi", "Pratik bilgi", "bilgi", bilgi, true)}
<p class="yan-ince">Konumun yalnızca iznin olursa kullanılır ve hiçbir yere kaydedilmez.</p>
</div></aside><div class="yan-perde"></div>`;
}
const sekme = (s) => `<nav class="sekme" aria-label="Alt menü">${[["ana", yol.ana, "Ana sayfa", "ev"], ["olustur", yol.olustur, "Rota oluştur", "rota"], ["rotalarim", yol.rotalarim, "Rotalarım", "mark"], ["hesap", yol.hesap, "Hesabım", "user"]].map((m) => `<a href="${m[1]}"${cur(s, m[0])}>${ic(m[3])}<b>${m[2]}</b></a>`).join("")}</nav>`;
/* Alt bilgi (kurumsal sitelerdeki gibi): marka ve kısa tanım, dört sütun bağlantı, en altta kaynaklar ve son güncelleme tarihi. */
const alt = `<footer class="alt"><div class="kap alt-ic">
<div class="alt-marka">${marka("alt")}<p>İstanbul’da manevi ziyaretler, tarihî rotalar ve tarihî camiler için ziyaret ve gezi rehberi: ${ROTALAR.length} güzergâh, ${TOPLAM} durak.</p><p class="alt-tarih">Son güncelleme: <time datetime="${GUNCEL_ISO}">${GUNCEL}</time></p></div>
<nav class="alt-sutun" aria-labelledby="alt-g"><h2 id="alt-g">Güzergâhlar</h2>${GRUPLAR.map((g) => `<a href="${g.yol}">${esc(g.ad)}</a>`).join("")}</nav>
<nav class="alt-sutun" aria-labelledby="alt-p"><h2 id="alt-p">Gezini planla</h2><a href="${yol.olustur}">Rota oluştur</a><a href="${yol.seyir}">Seyr-i İstanbul</a><a href="${yol.ulasim}">Ulaşım</a><a href="${yol.ucret}">Ücretler ve Saatler</a><a href="${yol.adab}">Ziyaret Âdâbı</a><a href="${yol.ramazan}" ${RAM_GUN}>Ramazan’da İstanbul</a></nav>
<nav class="alt-sutun" aria-labelledby="alt-s"><h2 id="alt-s">Hesap ve veriler</h2><a href="${yol.rotalarim}">Rotalarım</a><a href="${yol.hesap}">Hesabım</a><a href="${yol.haklar}">Haklarım ve verilerim</a><a href="${yol.gizlilik}">Gizlilik ve kişisel veriler</a></nav>
<nav class="alt-sutun" aria-labelledby="alt-y"><h2 id="alt-y">Rehber</h2><a href="${yol.hakkimizda}">Hakkımızda ve kaynaklar</a><a href="${yol.yardim}">Yardım ve sık sorulanlar</a><a href="${yol.iletisim}">İletişim</a><a href="${yol.erisim}">Erişilebilirlik</a><a href="${KOK}en/" hreflang="en" lang="en">English</a><a href="${yol.yonetim}" rel="nofollow">Yönetim</a></nav>
</div><div class="alt-taban"><div class="kap"><p>Haritalar © <a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a> katkıda bulunanlar · Uydu görüntüsü: Esri · Yürüyüş yolu: OpenStreetMap; özel rotalarda FOSSGIS yol tarifi</p><p>Saatler, ücretler ve sefer bilgileri değişebilir; yola çıkmadan önce kontrol et.</p></div></div></footer>`;
/* Site içi arama penceresi (site.js açar). Dizin a/ara.json dosyasındadır; aşağıda ARA_S sayfa ve bölüm adlarını toplar. */
const ARA_KUTU = `<dialog class="ara" id="ara" aria-labelledby="ara-b"><div class="ara-ic"><form class="ara-ust" role="search"><h2 class="gizli" id="ara-b">Sitede ara</h2>${ic("ara")}<label class="gizli" for="ara-q">Durak, rota ya da sayfa ara</label><input id="ara-q" type="search" autocomplete="off" spellcheck="false" enterkeyhint="go" placeholder="Durak, semt ya da konu ara"><button class="ara-kapa" type="button" aria-label="Aramayı kapat">${ic("x")}</button></form><p class="gizli" id="ara-say" role="status" aria-live="polite"></p><div class="ara-sonuc" id="ara-sonuc"></div><p class="ara-alt"><span><kbd>↑</kbd><kbd>↓</kbd> seç</span><span><kbd>Enter</kbd> aç</span><span><kbd>Esc</kbd> kapat</span></p></div></dialog>`;
const ARA_S = [];
/* Yapay zekâ asistanı (site/asistan.js). Ayarları site/asistan-ayar.json dosyasındadır; üç değerden biri boşken sitede hiç görünmez. */
const AS = JSON.parse(oku("site/asistan-ayar.json")), AS_ACIK = !!(AS.projectId && AS.appId && AS.recaptcha);
/* Adsız sayaç (site/duy.js). GoatCounter kodu boşken sitede sayaç yoktur ve Gizlilik metni de öyle der; kod girilince ikisi birlikte değişir. */
const SAYAC = JSON.parse(oku("site/sayac-ayar.json")).sayac || "", SAYAC_ACIK = /^[a-z0-9-]{2,60}$/.test(SAYAC);
/* Büyük dosyalar (tanıtım videoları; Seyr-i'nin şehir verisi ve müziği) başka bir adresten sunulabilir: site/depo-ayar.json. Boşken hepsi sitenin kendisindedir.
   Seyr-i tarafını aynı dosyadan kaynak/bogaz/yap.py okur. O adrese ulaşılamazsa dosya sitenin kendisinden alınır (README, "Büyük dosyalar"). */
const TARIFE = (ad) => `<a href="${esc(IC.ucret.kaynak[1])}" target="_blank" rel="noopener nofollow">${ad}</a>`; // ulaşım ücretlerinin resmî belgesi
const DEPO = JSON.parse(oku("site/depo-ayar.json")).adres || "", DEPO_ACIK = /^https:\/\/[a-z0-9.-]+$/.test(DEPO), AGIR = (DEPO_ACIK ? DEPO : "") + GORSEL;
const BILDIR = (yer) => `${yol.iletisim}#konu=hata&amp;yer=${encodeURIComponent(yer)}`; // "Bu bilgi yanlış mı?": form, yeri hazır yazılı açılır
/* Ek bölümler (site/ekler.js). Ücretler sayfasındaki iki tablo duraklardan hesaplanır; IC.ucret'e eklenince sayfa, arama ve asistan aynı tabloyu kullanır. */
const EKLER = io.modul("site/ekler.js")({ ROTALAR, yol, KOK, esc, ic, olc, sayfa, BILDIR, EK, PLAN, IC, DURAK, TOPLAM, grupBul, sinifta: (r) => `${GEZI}&amp;gezi=${r.id}&amp;sinif=1` });
{ const t = EKLER.ucretTablo(IC.ucret); IC.ucret.turbe = t.turbe; IC.ucret.muze = t.muze; IC.ucret.dip = IC.ucret.dip.replace("{kontrol}", DURAK.tarihYaz(EK.kontrol)); }
const asistanAc = () => (AS_ACIK ? `<button class="as-ac" type="button" aria-haspopup="dialog" aria-expanded="false" hidden>${ic("spark")}<span>Rehbere sor</span></button>\n` : "");

// Leaflet değişmez; kendi sürüm damgasıyla sunulur ki site güncellenince ziyaretçi 147 KB'ı yeniden indirmesin. kaynak/build.js aynı adresi kullanır.
const LEAFLET = "1.9.4";
let SURUM = "0";
/* Yazı tipleri sitenin kendi adresinden gelir (Inter ve Plus Jakarta Sans; Türkçe harfleri de içeren tek parça, değişken kalınlık).
   Sayfanın en başında önceden istenir; site.css içindeki @font-face "optional" kullanır: yazı tipi hazırsa ilk çizimde kullanılır,
   değilse o sayfa sistem yazısıyla açılır ve sonradan yazı değişip sayfa kaymaz. Sonraki sayfalar önbellekten gelir. */
const YAZI = ["inter.woff2", "plus-jakarta-sans.woff2"];
const FONT = YAZI.map((f) => `<link rel="preload" href="${KOK}a/${f}" as="font" type="font/woff2" crossorigin>`).join("");
/* Sayfa geçişi (site/gecis.js) sayfanın içine yazılır; baştaki açıklama, satır başı boşlukları ve satır içi notlar atılır */
const GECIS = oku("site/gecis.js").replace(/\/\*[\s\S]*?\*\//g, "").replace(/ \/\/ .*$/gm, "").replace(/^\s+/gm, "").trim();
const HARITA_SAYFALARI = []; // sitemap.xml için: arama motorlarına açık sayfaların adresleri
/* http ile gelen ziyaretçi, https adresi çalışıyorsa oraya alınır (konum yalnızca https adreste sorulabilir).
   Önce https adresi denenir: güvenlik sertifikası henüz hazır değilse ziyaretçi hata sayfasına itilmez, http'de kalır. */
const HTTPS = `(function(){var l=location;if(l.protocol==="http:"&&/(^|\\.)${ALAN.replace(/\./g, "\\.")}$/.test(l.hostname)&&window.fetch)fetch("https://"+l.host+"${KOK}robots.txt?"+Date.now(),{mode:"no-cors",cache:"no-store"}).then(function(){l.replace("https://"+l.host+l.pathname+l.search+l.hash)}).catch(function(){})})();`;
function sayfa({ dosya, s, id, baslik, ozet, govde, ust2, sinif = "", veri, harita, yolJs, ekJs, altsiz, yalin, gizli, gorsel = "kapak-paylasim.jpg", onBetik = "", bolumListe, renk = "#FFFFFF", grup = "", ld2, aramaDisi, gecis, ing = "" }) { // gecis: çizimli sayfa (site/gecis.js); metinse ilk çizimin bekleyeceği bölümün adı · // ing: bu sayfanın İngilizcesi varsa adresi
  const a = (f) => `${KOK}a/${f}?v=${/^leaflet/.test(f) ? LEAFLET : SURUM}`;
  const adres = TAM + KOK + dosya.replace(/index\.html$/, ""), kapali = ONIZLEME || gizli;
  const tamBaslik = esc(baslik) + (id === "ana" ? "" : " · Ziyaret Rehberim");
  if (!kapali) HARITA_SAYFALARI.push(adres);
  // Arama dizini: rota sayfaları dışındaki sayfalar ve onların bölümleri (bolumListe) (rotalar ve duraklar ayrıca eklenir)
  if (id !== "ana" && id !== "yok" && !aramaDisi && !/^r\d$/.test(sinif)) {
    const u = KOK + dosya.replace(/index\.html$/, "");
    ARA_S.push([baslik, ozet, u]);
    if (bolumListe) for (const o of bolumListe) ARA_S.push([o[1], o[2] || "", u + o[0], baslik]);
  }
  // Sayfa yolu (ekmek kırıntısı): ana sayfa, harita ve 404 dışında her sayfanın başında; arama motorları için aynısı JSON-LD olarak da yazılır.
  const iz = id === "ana" || id === "yok" || altsiz ? null : [["Ana Sayfa", yol.ana], ...(ust2 ? [ust2] : []), [baslik, adres.slice(TAM.length)]];
  const kirinti = iz && !yalin ? `<nav class="kirinti kap${/^\s*<div class="kap">\s*<header class="sayfa-bas orta/.test(govde) ? " orta-k" : ""}" aria-label="Sayfa yolu"><ol>${iz.map((x, i) => `<li>${i === iz.length - 1 ? `<span aria-current="page">${esc(x[0])}</span>` : `<a href="${x[1]}">${esc(x[0])}</a>`}</li>`).join("")}</ol></nav>\n` : "";
  const ld = kapali ? null : id === "ana" ? { "@context": "https://schema.org", "@type": "WebSite", name: "Ziyaret Rehberim", url: TAM + KOK, inLanguage: "tr", description: ozet, image: TAM + GORSEL + "zr-z-512.png" }
    : iz ? { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: iz.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x[0], item: TAM + x[1] })) } : null;
  const html = `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
${FONT}${typeof gecis === "string" ? `<link rel="expect" href="#${gecis}" blocking="render">` : ""}
<script>${onBetik}${HTTPS}(function(){var d=document.documentElement;d.className="js";try{if(localStorage.getItem("zr.yan")==="0")d.className+=" yan-kapali";if(localStorage.getItem("zr.katman.2")==="uydu")d.className+=" h-uydu";if(!/^tr/i.test(navigator.language||"tr")&&localStorage.getItem("zr.en")!=="0")d.className+=" yabanci";var y=localStorage.getItem("zr.yazi"),o=localStorage.getItem("zr.kontrast");if(y==="buyuk"||y==="cokbuyuk")d.setAttribute("data-yazi",y);if(o==="yuksek")d.setAttribute("data-kontrast",o);if(localStorage.getItem("zr.oturum.v1")){var g=JSON.parse(localStorage.getItem("zr.gorunum.v1")||"{}");for(var k in g)if(/^(rozet|desen|cizgi|stil|isaret|hareket)$/.test(k)&&/^[a-z]{2,12}$/.test(g[k]))d.setAttribute("data-"+k,g[k])}}catch(e){}try{if(!sessionStorage.getItem("zr.ilk")){d.className+=" ilk";sessionStorage.setItem("zr.ilk","1")}}catch(e){}setTimeout(function(){if(!window.ZR_HAZIR)d.classList.remove("js")},3500)})();</script>
<style>@view-transition{navigation:auto}</style>
${gecis ? `<script>${GECIS}</script>\n` : ""}<title>${tamBaslik}</title>
<meta name="description" content="${esc(ozet)}">
${kapali ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${adres}">${ing ? DIL_BAG(adres, TAM + ing) : ""}
<meta property="og:type" content="website"><meta property="og:site_name" content="Ziyaret Rehberim"><meta property="og:locale" content="tr_TR">
<meta property="og:title" content="${tamBaslik}"><meta property="og:description" content="${esc(ozet)}"><meta property="og:url" content="${adres}">
<meta property="og:image" content="${TAM}${GORSEL}${gorsel}"><meta name="twitter:card" content="summary_large_image">`}
<meta name="theme-color" content="${renk}">
${ld ? `<script type="application/ld+json">${JSON.stringify(ld2 ? [ld, ld2] : ld).replace(/</g, "\\u003c")}</script>\n` : ""}<link rel="icon" href="${GORSEL}zr-z.svg?s=2" type="image/svg+xml"><link rel="icon" href="${GORSEL}zr-z-192.png?s=2" sizes="192x192" type="image/png"><link rel="apple-touch-icon" href="${GORSEL}zr-z-180.png?s=2">
<link rel="manifest" href="${KOK}manifest.webmanifest"><meta name="apple-mobile-web-app-title" content="Ziyaret Rehberim">
${harita ? `<link rel="stylesheet" href="${a("leaflet.css")}">\n` : ""}<link rel="stylesheet" href="${a("site.css")}">
${harita ? `<script defer src="${a("leaflet.js")}"></script>\n` : ""}${yolJs ? `<script defer src="${a("yol.js")}"></script>\n` : ""}${ekJs ? `<script defer src="${a(ekJs)}"></script>\n` : ""}<script defer src="${a("hesap.js")}"></script>
<script defer src="${a("site.js")}"></script>
${ONYUKLE}
</head>
<body data-sayfa="${id}">
<a class="gizli" href="#icerik">İçeriğe geç</a>
${ZEMIN}
${ust(s, grup)}
${ARA_KUTU}
${yanCubuk(s)}
<main id="icerik"${sinif ? ` class="${sinif}"` : ""}>
${kirinti}${govde}
</main>
${altsiz || yalin ? "" : alt}
${sekme(s)}
${altsiz || yalin ? "" : asistanAc() + enAc(ing)}<div class="bildirim" role="status" aria-live="polite"></div>
${veri ? `<script type="application/json" id="veri">${JSON.stringify(veri).replace(/</g, "\\u003c")}</script>\n` : ""}</body>
</html>
`;
  io.yaz(dosya, html);
  return html.length;
}

/* ——— İngilizce sayfalar (/en/): site/en.js, metinleri site/en.json ———
   Aynı yazı tipi ve aynı site.css; menü, hesap, arama ve asistan yok, kendi küçük betiği var (site/en-sayfa.js). */
const DIL_BAG = (tr, en) => `\n<link rel="alternate" hreflang="tr" href="${tr}"><link rel="alternate" hreflang="en" href="${en}">`;
// Tarayıcısı Türkçe olmayan ziyaretçiye, Türkçe sayfaların altında küçük bir "English" bağlantısı görünür (sınıfı sayfanın başındaki betik koyar). Kapatılırsa bu cihazda bir daha çıkmaz.
const enAc = (ing) => `<div class="en-ac" lang="en"><a href="${ing || KOK + "en/"}" hreflang="en">${ic("dunya")}${ing && ing !== KOK + "en/" ? "This page in English" : "English pages"}</a><button type="button" aria-label="Hide this link">${ic("x")}</button></div>\n`;
const kabukEn = ({ dosya, adres, baslik, ozet, img, trAdres, ld, harita, veri, govde }) => {
  const a = (f) => `${KOK}a/${f}?v=${/^leaflet/.test(f) ? LEAFLET : SURUM}`, tamBaslik = esc(baslik) + " · Ziyaret Rehberim";
  if (!ONIZLEME) HARITA_SAYFALARI.push(adres);
  const html = `<!doctype html>
<html lang="en" class="en yan-kapali">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
${FONT}
<script>${HTTPS}(function(){try{var d=document.documentElement,y=localStorage.getItem("zr.yazi"),o=localStorage.getItem("zr.kontrast");if(y==="buyuk"||y==="cokbuyuk")d.setAttribute("data-yazi",y);if(o==="yuksek")d.setAttribute("data-kontrast",o)}catch(e){}})();</script>
<style>@view-transition{navigation:auto}</style>
<title>${tamBaslik}</title>
<meta name="description" content="${esc(ozet)}">
${ONIZLEME ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${adres}">${DIL_BAG(trAdres, adres)}
<meta property="og:type" content="website"><meta property="og:site_name" content="Ziyaret Rehberim"><meta property="og:locale" content="en_US">
<meta property="og:title" content="${tamBaslik}"><meta property="og:description" content="${esc(ozet)}"><meta property="og:url" content="${adres}">
<meta property="og:image" content="${TAM}${GORSEL}${img}"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>`}
<meta name="theme-color" content="#FFFFFF">
<link rel="icon" href="${GORSEL}zr-z.svg?s=2" type="image/svg+xml"><link rel="icon" href="${GORSEL}zr-z-192.png?s=2" sizes="192x192" type="image/png"><link rel="apple-touch-icon" href="${GORSEL}zr-z-180.png?s=2">
${harita ? `<link rel="stylesheet" href="${a("leaflet.css")}">\n` : ""}<link rel="stylesheet" href="${a("site.css")}">
${harita ? `<script defer src="${a("leaflet.js")}"></script>\n` : ""}<script defer src="${a("en-sayfa.js")}"></script>
</head>
<body data-sayfa="en">
${govde}
${veri ? `<script type="application/json" id="veri">${JSON.stringify(veri).replace(/</g, "\\u003c")}</script>\n` : ""}</body>
</html>
`;
  io.yaz(dosya, html);
  return html.length;
};
ARA_S.push(["İngilizce sayfalar (English)", "Üç rotanın İngilizcesi: duraklar, harita, saatler ve ücretler", KOK + "en/"]);

/* ——— Rota kartları (ana sayfa ve Güzergâhlar) ——— */
const hapSim = (t) => (/durak/.test(t) ? "pin" : /saat|dk/.test(t) ? "clock" : /taşıt/.test(t) ? "tram" : "walk");
const haplar = (r) => `<div class="haplar">${r.m.pills.map((p) => `<span class="hap"${KM_HAP.test(p) ? " data-yuru" : ""}>${ic(hapSim(p))}${esc(p)}</span>`).join("")}</div>`;
// "Ziyaret ettim" ilerlemesi: hangi durakların sayılacağı data-ilerleme içinde anahtarlarıyla durur; site.js bu cihazdaki işaretlerden doldurur.
const anahtarlar = (r) => r.duraklar.map((d) => d.k).join(" ");
const ilerleme = (r, sinif = "") => `<div class="ilerleme${sinif ? " " + sinif : ""}" data-ilerleme="${anahtarlar(r)}" hidden><span class="il-yol"><i></i></span><small></small></div>`;
// Eskiz haritaları kaynak/eskiz-harita.js çizer (-y: 16:9). Görselde yalnızca harita vardır; rota çizgisi ve duraklar burada, güncel konumlardan SVG olarak konur.
const ESKIZ = JSON.parse(oku("kaynak/eskiz.json"));
const eskizSet = (ad) => (ad.endsWith("-y") ? [640, 960, 1120, 1600, 2240] : [760, 1140, 1520, 2280]).map((g) => `${GORSEL}eskiz-${ad}-${g}.webp ${g}w`).join(", ");
const eskizNokta = (r, ad) => {
  const [w, h, x0, y0, x1, y1] = ESKIZ[ad], mer = (l) => Math.log(Math.tan(Math.PI / 4 + (l * Math.PI) / 360));
  return r.duraklar.map((d) => [((d.lng - x0) / (x1 - x0)) * w, ((mer(d.lat) - mer(y0)) / (mer(y1) - mer(y0))) * h].map((v) => +v.toFixed(1)));
};
const eskizSvg = (ad, ek, ic) => `<svg class="eskiz-yol${ek ? " y" : ""}" viewBox="0 0 ${ESKIZ[ad][0]} ${ESKIZ[ad][1]}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ic}</svg>`;
// Noktalı çizgi, kalın bir maske çizgisinin açılmasıyla baştan sona çizilir
const eskizCizgi = (id, ad, n) => { const yol = "M" + n.map((p) => p.join(" ")).join("L"); return `<mask id="em-${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="${ESKIZ[ad][0]}" height="${ESKIZ[ad][1]}"><path class="em" pathLength="1" d="${yol}"/></mask><path class="ey" mask="url(#em-${id})" d="${yol}"/>`; };
const eskizYol = (r, ek = "") => {
  const ad = r.id + ek, k = ek ? 10 : 14.5, say = r.duraklar.length, n = eskizNokta(r, ad);
  return eskizSvg(ad, ek, eskizCizgi(ad, ad, n) + n.map((p, i) => ({ p, i })).reverse().map(({ p, i }) => `<g transform="translate(${p.join(" ")})"><g class="ed" style="--t:${+(i / say).toFixed(2)}"><circle r="${k}"/><text y="${ek ? 3.7 : 4.9}">${r.duraklar[i].n}</text></g></g>`).join(""));
};
// Başlık haritasında duraklar numarasız noktadır: birinci rotanınki dolu, ikincininki içi boş, üçüncününki halkalı; yazıdaki satırların başında aynı işaret durur
const ISARET = ["", "ikinci", "ucuncu"];
const eskizGrup = (g, ek = "") => {
  const ad = g.id + ek, k = ek ? 6.2 : 8.5, N = g.rotalar.map((r) => eskizNokta(r, ad));
  return eskizSvg(ad, ek, N.map((n, q) => eskizCizgi(ad + q, ad, n)).join("") + N.map((n, q) => n.map((p, i) => `<g transform="translate(${p.join(" ")})"><g class="ed ${ISARET[q]}" style="--t:${+(i / n.length).toFixed(2)}"><circle r="${k}"/>${q === 2 ? `<circle class="ic-n" r="${+(k * .42).toFixed(1)}"/>` : ""}</g></g>`).join("")).join(""));
};
const HARITA_ATIF = "© OpenMapTiles © OpenStreetMap";
const rkart = (r, i, once) => `<article class="rkart ${r.id}" data-g style="--i:${i % 3}"><div class="rkart-g"><img src="${GORSEL}eskiz-${r.id}-y-960.webp" srcset="${eskizSet(r.id + "-y")}" sizes="(max-width: 640px) 92vw, (max-width: 1040px) 46vw, 420px" decoding="async" alt="${esc(r.name)} güzergâhının harita önizlemesi" width="960" height="540" ${once === true && !i ? 'fetchpriority="high"' : 'loading="lazy"'}>${eskizYol(r, "-y").replaceAll("em-" + r.id, "ek-" + r.id)}<i>${HARITA_ATIF}</i></div>
<div class="rkart-y"><span class="kicker">Rota ${r.no} · ${esc(r.kicker)}</span><h3><a href="${r.yol}">${esc(r.name)}</a></h3><p>${esc(r.lede)}</p>${haplar(r)}${ilerleme(r)}
<div class="dugmeler"><a class="btn kucuk koyu" href="${r.yol}">Rotayı aç${ic("fwd")}</a><a class="btn kucuk yumusak" href="${yol.olustur}#rota=${r.id}" data-hash="rota=${r.id}">${ic("rota")}Haritada gör</a></div></div></article>`;

const grupSatir = (g) => `<div class="grup-r">${g.rotalar.map((r, q) => `<a href="${r.yol}"><i class="${ISARET[q]}"></i><span><b>${esc(r.name)}</b><small>${r.duraklar.length} durak · ${r.km} · ${r.sure.replace("≈ ", "")}</small></span>${ic("fwd")}</a>`).join("")}</div>`;
const grupDugme = (g, sinif) => `<a class="btn ${sinif}" href="${g.yol}">Rotaları gör${ic("fwd")}</a><a class="btn ${sinif.replace("koyu", "yumusak")}" ${grupAc(g)}>${ic("rota")}Haritada gör</a>`;
// Hazırlanan başlık: harita yerine sakin bir çizim ve "Yükleniyor" yazısı
const bekleGor = (g) => `<div class="bekle-gor">${ks(g.simge)}${YUKLENIYOR}</div>`;
const gkart = (g, i, once) => (g.bekle ? `<article class="rkart grup hazirlik" data-g style="--i:${i % 2}">${bekleGor(g)}
<div class="rkart-y"><span class="kicker">Hazırlanıyor</span><h3>${esc(g.ad)}</h3><p>${esc(g.soz)}</p></div></article>` : `<article class="rkart grup" data-g style="--i:${i % 2}"><div class="rkart-g"><img src="${GORSEL}eskiz-${g.id}-y-960.webp" srcset="${eskizSet(g.id + "-y")}" sizes="(max-width: 640px) 92vw, (max-width: 1040px) 46vw, 420px" decoding="async" alt="${esc(g.ad)}: rotaların harita önizlemesi" width="960" height="540" ${once === true && !i ? 'fetchpriority="high"' : 'loading="lazy"'}>${eskizGrup(g, "-y").replaceAll("em-" + g.id, "ek-" + g.id)}<i>${HARITA_ATIF}</i></div>
<div class="rkart-y"><span class="kicker">${g.rotalar.length} rota · ${grupSay(g)} durak</span><h3><a href="${g.yol}">${esc(g.ad)}</a></h3><p>${esc(g.soz)}</p>${grupSatir(g)}
<div class="dugmeler">${grupDugme(g, "kucuk koyu")}</div></div></article>`);

/* ——— Seyr-i İstanbul (/seyr-i-istanbul/) ———
   Sayfada yalnızca uygulama vardır: karanlık bir oda, ışıklı bir ekran ve içinde gezinin kendisi (/bogaz/, bu betikle üretilmez; README, "Boğaz gezisi").
   Bilgisayarda gezi ekranın içinde kendiliğinden açılır; telefonda ve veri tasarrufunda "Ziyarete başla" ile açılır. Araç, mekân, saat ve görünüm gezinin içinde seçilir.
   Görseller ve videolar gezinin kendi çiziminden alınmıştır, fotoğraf değildir. */
const TAM_BOY = "(max-width: 899px) 100vw, 1280px";
// Başlık harf harf yanar. Ekran okuyucu ve arama motoru düz metni görür; harfler yalnızca süstür.
let harfNo = 0;
const harfler = (t) => `<span class="gizli">${t}</span><span class="harfler" aria-hidden="true">${t.split(" ").map((k, i) => `<span class="sz${i}">${[...k].map((h) => `<i style="--h:${harfNo++}">${h}</i>`).join("")}</span>`).join(" ")}</span>`;
const seyirAd = () => { harfNo = 0; return harfler("Seyr-i İstanbul"); };
// Tanıtım videoları: [dosya, ad, sol ışık, sağ ışık]. Sayfa açıldıktan sonra, yalnızca görünürken ve sırayla iner (site/site.js, "Tanıtım videoları")
const FRAGMAN = [["marti", "Martı", "#FFB36B", "#5FB2FF", 52], ["gemi", "Gemi ve radar", "#38C6FF", "#3FF0B4", 52], ["harita", "Harita", "#4AB8FF", "#FFC46B", 50], ["gece", "Işıklı gece", "#19C9FF", "#FF4FA8", 50], ["gun", "Bir gün", "#FF8A4A", "#6B7DFF", 66], ["ortakoy", "Ortaköy", "#41C4FF", "#7FE0C0", 38]];
// Ana sayfadaki tanıtım filmi (onizleme/seyir-film*.mp4): süresi, sürümü ve bölümleri [adı, başladığı saniye] site/film.json'dadır; ikisini de kaynak/bogaz/deneme/devam-film.py yazar
const FILM = JSON.parse(oku("site/film.json"));
// Film, kapak resmi iner inmez başlar; site.js'i beklemez. HEVC açan tarayıcı (Safari) 2560 piksellik sürümü, AV1'i rahat açan yarı ağırlıktakini (-av), ötekiler H.264'ü, telefon dik kadrajı (-k) alır. Oynatma ve durdurma site/site.js'te
const FILM_BAS = `(function(w,n){var f=document.querySelector("[data-film]"),v=f.querySelector("video"),i=f.querySelector("img"),c=n.connection||{},k=innerWidth<600,h=innerWidth>781&&v.canPlayType('video/mp4; codecs="hvc1.2.4.L150.B0"')==="probably",a=false,z=0;if(c.saveData||/2g|3g/.test(c.effectiveType||"")||document.documentElement.dataset.hareket==="az"||matchMedia("(prefers-reduced-motion: reduce)").matches)return;try{z=h||n.mediaCapabilities.decodingInfo({type:"file",video:{contentType:'video/mp4; codecs="av01.0.08M.10"',width:k?960:1920,height:k?1200:1080,bitrate:2e6,framerate:30}}).then(function(q){a=q.supported&&q.smooth&&(q.powerEfficient||n.hardwareConcurrency>5)},function(){})}catch(e){}z=Promise.race([z,new Promise(function(o){setTimeout(o,300)})]);w.ZR_FILM=function(){return z.then(function(){if(v.src)return;v.preload="auto";v.src=v.dataset.yol+(k?"-k":h?"-2k":"")+(a?"-av":"")+".mp4?v=${FILM.surum}"})};var b=function(){var r=f.getBoundingClientRect();if(Math.min(r.bottom,innerHeight)-Math.max(r.top,0)<r.height*.4)return;w.ZR_FILM().then(function(){var p=v.play();p&&p.catch(function(){})})};if(i.complete)setTimeout(b,30);else{i.addEventListener("load",b,{once:true});i.addEventListener("error",b,{once:true})}})(window,navigator)`;
const seyirVideo = `<video class="seyir-v" muted playsinline preload="none" disablepictureinpicture aria-hidden="true" tabindex="-1"></video>`;
const seyirGor = (boyut, ek) => `<div class="seyir-gor" data-fragman="${esc(JSON.stringify(FRAGMAN.map((f) => [f[0], f[2], f[3], f[4]])))}" data-yol="${AGIR}seyir-"><img src="${GORSEL}seyir-marti.jpg" srcset="${[640, 1280, 2560].map((g) => `${GORSEL}seyir-marti-${g}.webp ${g}w`).join(", ")}" sizes="${boyut}" alt="Geziden görüntü: Haliç’in üstünde uçan bir martı, arkada Boğaz ve Üsküdar kıyısı" width="1280" height="720" decoding="async"${ek}>${seyirVideo}${seyirVideo}</div>`;
HARITA_SAYFALARI.push(TAM + yol.bogaz); ARA_S.push(["Boğaz gezisi (3B)", "Martı ol, tekneyi sür ya da şehre haritadan bak; İstanbul’u üç boyutlu gez.", yol.bogaz]);
// Adresteki sürüm, tarayıcının sakladığı eski gezi sayfasının yeni kodla buluşmasını önler
// Gezideki bilgi kartının verisi: mekân adı → durağın anahtarı, saati ve konumu; en yakın durak için raylı hat durakları. Panelden yayın yapılınca da yenilenir
const SEYIR_DURAK = { "Eyüp Sultan Camii": "r4-1", "Edirnekapı Mihrimah Camii": "r4-2", "Yavuz Selim Camii": "r4-3", "Fatih Camii": "r4-4", "Şehzade Camii": "r4-5", "Süleymaniye Camii": "r4-6", "Rüstem Paşa Camii": "r4-7", "Yeni Cami": "r4-8", "Nuruosmaniye Camii": "r4-9", "Beyazıt Camii": "r4-10", "Sultanahmet Camii": "r4-11", "Sokullu Mehmet Paşa Camii": "r4-12", "Küçük Ayasofya Camii": "r4-13", "Topkapı Sarayı": "r5-1", "İstanbul Arkeoloji Müzesi": "r5-2", "Ayasofya": "r5-4", "At Meydanı": "r5-6", "Çemberlitaş": "r5-8", "Kapalıçarşı": "r5-9", "Mısır Çarşısı": "r5-10", "Galata Kulesi": "r5-11", "Dolmabahçe Sarayı": "r5-13", "Yedikule Hisarı": "r6-1", "Silivrikapı": "r6-2", "Mevlanakapı": "r6-3", "Topkapı Surları": "r6-4", "Edirnekapı": "r6-5", "Kariye Camii": "r6-6", "Tekfur Sarayı": "r6-7",
  "Bozdoğan Kemeri": "r5-16", "Sirkeci Garı": "r5-18", "Kılıç Ali Paşa Camii": "r7-3", "Nusretiye Camii": "r7-4", "Yıldız Hamidiye Camii": "r7-8", "Ortaköy Camii": "r7-9", "Mihrimah Sultan Camii": "r8-1", "Yeni Valide Camii": "r8-2", "Şemsi Paşa Camii": "r8-3", "Büyük Selimiye Camii": "r8-6", "Büyük Çamlıca Camii": "r8-10", "Rumeli Hisarı": "r9-3", "Beylerbeyi Sarayı": "r9-4", "Kız Kulesi": "r9-5" };
{ const ag = IC.ulasim.ag, hat = {}; for (const [k, h] of Object.entries(ag.hat)) for (const ad of h.sira) if (typeof ad === "string") (hat[ad] = hat[ad] || []).push(k);
  // Seyr-i İstanbul durağı kalıcı anahtarıyla bulur: anahtar onuncu alandadır (kaynak/bogaz/k/22r-rota.js).
  const SEYIR_KALICI = true, sirali = (q) => `${D.ROUTES[q[0]].id}-${D.RAW.filter((x) => x[0] === q[0] && x[1] <= q[1]).length}`;
  const yer = {}; for (const [ad, dk] of Object.entries(SEYIR_DURAK)) { const r = D.RAW.find((q) => q[11] === dk); if (r) yer[ad] = { dk: SEYIR_KALICI ? dk : sirali(r), saat: r[7] || undefined, la: r[9], lo: r[10] }; }
  io.yaz("bogaz/yerler.json", JSON.stringify({ sayac: SAYAC_ACIK ? SAYAC : undefined, durak: Object.entries(ag.durak).filter(([ad]) => hat[ad]).map(([ad, k]) => [ad.replace(/ \(.*/, ""), hat[ad].join(", "), k[0], k[1]]), yer,
    // Gezinin içindeki güzergâhlar: durakların sırası data.js'teki sıradır; her satırın onuncu alanı durağın kalıcı anahtarıdır
    rota: D.ROUTES.map((r, i) => (r.bekle ? null : { id: r.id, no: r.no, ad: r.name, km: r.km, tasit: HEPSI[i].tasit.length || undefined, sure: r.sure, soz: r.lede, url: r.url, d: D.RAW.filter((q) => q[0] === i).sort((a, b) => a[1] - b[1]).map((q) => q.slice(2, SEYIR_KALICI ? 12 : 11)) })).filter(Boolean).sort((a, b) => a.no - b.no) }) + "\n"); }
const GEZI = yol.bogaz + "?s=" + JSON.parse(oku("kaynak/bogaz/surum.json")).surum;
/* Ramazan sayfası (site/ramazan.js) */
const INGILIZCE = io.modul("site/en.js")({ V: JSON.parse(oku("site/en.json")), ROTALAR, yol, KOK, TAM, ZEMIN, esc, ic, zLogo, kod: ozet8, YURU, IC, KONTROL: EK.kontrol, kabuk: kabukEn,
  UCRET_TARIH: IC.ucret.tarih.replace(/^(\d\d)\.(\d\d)\.(\d{4}).*$/, "$3-$2-$1"), googleYol: (d) => `https://www.google.com/maps/dir/?api=1&amp;destination=${d.lat},${d.lng}&amp;travelmode=walking`,
  gorsel: (r, ad) => `<img src="${GORSEL}eskiz-${r.id}-y-960.webp" srcset="${eskizSet(r.id + "-y")}" sizes="(max-width: 781px) 92vw, 640px" decoding="async" alt="Map preview of the route ${esc(ad)}" width="960" height="540" loading="lazy">${eskizYol(r, "-y")}<i>${HARITA_ATIF}</i>` });
const RAMAZAN = io.modul("site/ramazan.js")({ V: RAM, YURU, bul: (k) => ROTALAR.flatMap((r) => r.duraklar).find((d) => d.k === k), yol, esc, ic, olc, sayfa, BILDIR, GEZI, SEYIR_BAK: "ozel=ramazan&amp;bak=41.01756,28.96225,72,138,19.6", DURAK, PLAN,
  UYDU_IC: `<div class="h-dugme"><button type="button" data-h="buyut" aria-pressed="false">${ic("buyut")}<span>Büyüt</span></button><button type="button" data-h="uydu" aria-pressed="false">${ic("layers")}<span>Uydu</span></button></div>
<div class="harita-alt"><span id="h-kaynak">© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> katkıda bulunanlar</span></div>` });
const seyirSayfa = () => sayfa({ dosya: "seyr-i-istanbul/index.html", s: "seyir", id: "seyir", yalin: true, renk: "#05070C", gorsel: "seyir-marti.jpg", baslik: "Seyr-i İstanbul", ozet: "İstanbul’u üç boyutlu gez: gerçek sokakların üstünde martı olup uç, teknenin dümenine geç ya da şehre haritadan bak. Tarayıcıda açılır, kurulum istemez.",
  govde: `<section class="salon" data-salon="${GEZI}" aria-label="Seyr-i İstanbul">
<canvas class="salon-isik" width="64" height="40" aria-hidden="true"></canvas><i class="salon-tup sol" aria-hidden="true"></i><i class="salon-tup sag" aria-hidden="true"></i>
<div class="salon-ekran"><div class="salon-cam">${seyirGor(TAM_BOY, ' fetchpriority="high"')}
<div class="salon-perde"><h1>Seyr-i İstanbul</h1>
<p>Bir martının kanadında, gerçek sokakların üstünde.</p>
<a class="btn seyir-btn" href="${GEZI}" data-seyir-git>${ic("oynat")}Ziyarete başla</a></div></div>
<div class="salon-cene"><i class="salon-led" aria-hidden="true"></i><button type="button" class="salon-tam" hidden>${ic("tamekran")}Tam ekran</button></div></div>
<canvas class="salon-yansi" width="64" height="16" aria-hidden="true"></canvas>
<div class="salon-not"><span>© 2026 Ziyaret Rehberim</span><details class="salon-kay"><summary>Kaynaklar</summary><p>Şehir, herkese açık harita verisinden çizildi. Binalar ve yollar: © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap katkıda bulunanlar</a>, <a href="https://overturemaps.org">Overture Maps Foundation</a>. Ağaçlar: <a href="https://registry.opendata.aws/dataforgood-fb-forests/">Meta ve World Resources Institute</a>. Tepeler: <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">Terrain Tiles</a>.</p></details><a href="${yol.gizlilik}">Gizlilik</a></div></section>` });

/* ——— Ana sayfa ——— */
// Sayfanın en altındaki sade liste. Yalnızca ziyaretçinin işine yarayan haber yazılır: kapanan yer, değişen saat, yeni bir kolaylık. Alanlar: etiket, başlık, adres, metin, süreliyse gün aralığı (RAM_GUN gibi).
/* Ana sayfadaki "Bugün İstanbul'da" ve /tarihte-bugun/ (site/bugun.js; olaylar site/tarih.json, çizimler kaynak/cizim/) */
const BUGUNDE = io.modul("site/bugun.js")({ V: JSON.parse(oku("site/tarih.json")), CIZIM: JSON.parse(oku("site/cizim.json")), BOLUM: JSON.parse(oku("site/cizim-bolum.json")), ROTALAR, RAM, yol, KOK, esc, ic, sayfa, kod: ozet8, PLAN });
const DUYURU = [["Yeni", "Seyr-i İstanbul", yol.seyir, "Gideceğin yeri önce üç boyutlu haritada gör."], [DURAK.tarihYaz(RAM.bas).split(" ").slice(0, 2).join(" "), "Ramazan’da İstanbul", yol.ramazan, "İftar ve teravih saatine göre akşam rotası, imsakiye ve gece açık camiler.", RAM_GUN], ["Yeni", "Rotayı havadan gör", yol.guz, "Rotanın sayfasını aç; kamera duraktan durağa uçar, gideceğin yerleri önceden görürsün."], ["Yeni", "Kaç saatin var?", yol.guz + "#kac-saat", "Süreni söyle; o saatte açık duraklardan kısa bir rota çıksın."], [DURAK.tarihYaz(EK.kontrol).split(" ").slice(0, 2).join(" "), "Saatler ve ücretler yenilendi", yol.ucret, "Türbe, müze ve saray saatleri yeniden kontrol edildi; kaynağı her durağın sayfasında."], ["Kasım 2026", "Kapalı yerler", yol.ucret, IC.ucret.muzeIpucu.find((x) => x[0] === "Kapalı ve restorasyonda")[1]], ["Cuma", "Camiler öğle vakti ibadete ayrılır", yol.adab, "Gezmek için geliyorsan başka bir saat seç."], ["Yeni", "Rotanı belge olarak indir", yol.guz, "Harita, duraklar ve ulaşım bilgisi PDF olarak telefonunda dursun."]];
// Kapakta her başlık bir slayttır: harita, tanıtım ve rotaları. Metinler rota verisinden gelir; hazırlanan başlık kapağa girmez.
const kapakGrup = (g) => `<div class="kapak-ic kapak-rota"><div class="kapak-rh"><picture><source media="(max-width: 781px)" srcset="${eskizSet(g.id + "-y")}" sizes="100vw"><img src="${GORSEL}eskiz-${g.id}-1140.webp" srcset="${eskizSet(g.id)}" sizes="max(60vw, 740px)" alt="${esc(g.ad)}: rotaların haritası" width="760" height="720" loading="lazy" decoding="async"></picture>${eskizGrup(g)}${eskizGrup(g, "-y")}<i>${HARITA_ATIF}</i></div>
<div class="kapak-ry"><span class="kapak-et">${g.rotalar.length} rota · ${grupSay(g)} durak</span><h2 aria-label="${esc(g.ad)}">${g.ad.split(" ").map((w, i) => `<span class="kw" aria-hidden="true"><span style="--i:${i}">${esc(w)}</span></span>`).join(" ")}</h2><p>${esc(g.soz)}</p>${grupSatir(g)}
<div class="dugmeler">${grupDugme(g, "koyu")}</div></div></div>`;
const KAPAK_GRUP = GRUPLAR.filter((g) => !g.bekle);
// Kapaktaki gerçek fotoğraflar: [dosya, düğme yazısı, betimleme, en, boy, kırpma yeri]. Kaynak ve lisans README'de; yeni fotoğraf ancak lisansı açıksa ve ad belirtme şartı yoksa eklenir
const KAPAK_FOTO = [
  ["suleymaniye-halic", "Haliç’ten Süleymaniye", "Haliç kıyısından Süleymaniye Camii; önde tekneler, üstte bulutlu gök", 1200, 750, "30% 50%"],
  ["suleymaniye-kubbe", "Süleymaniye Camii", "Süleymaniye Camii’nin kubbesi ve avlu kapısı, akşam ışığında", 1200, 652, "50% 50%"],
  ["sultanahmet", "Sultanahmet Camii", "Kurşun kaplı kubbelerin arasından Sultanahmet Camii", 1200, 800, "50% 35%"],
];
// Başlığın altındaki yol: açılışta çizilir, durakları sırayla konar, sonunda konum işareti iner (site.css, "Açılış")
const ACILIS_YOL = (() => { const d = "M8 34C40 10 66 44 104 28S168 6 204 22S262 42 306 30", n = [[8, 34, 0], [104, 28, .33, "b"], [204, 22, .66, "b"]]; return `<svg class="acilis-yol" viewBox="0 0 330 46" aria-hidden="true"><mask id="em-ac" maskUnits="userSpaceOnUse" x="0" y="0" width="330" height="46"><path class="em" pathLength="1" d="${d}"/></mask><path class="ey" mask="url(#em-ac)" d="${d}"/>${n.map((x) => `<g transform="translate(${x[0]} ${x[1]})"><g class="ed ${x[3] || ""}" style="--t:${x[2]}"><circle r="5"/></g></g>`).join("")}<g transform="translate(306 30)"><g class="ed p" style="--t:1"><path d="M0 0C-1.8-3.4-8.5-9-8.5-16a8.5 8.5 0 0 1 17 0C8.5-9 1.8-3.4 0 0Z"/><circle cy="-16" r="3.2"/></g></g></svg>`; })();
function anaSayfa() {
  const govde = `<section class="kapak kap"><div class="kapak-ser" id="kapak-ser"><div class="kapak-ray"><div class="kapak-ic film-sahne" data-film data-tur="${(FILM.sure / 8).toFixed(2)}"><div class="film-gor"><img src="${GORSEL}seyir-film-1280.webp" srcset="${[640, 1280, 2560].map((g) => `${GORSEL}seyir-film-${g}.webp ${g}w`).join(", ")}" sizes="(max-width: 781px) 160vw, (max-width: 1479px) 96vw, calc(100vw - 368px)" alt="Geziden görüntü: Haliç’in üstünde uçan bir martı, arkada akşam güneşinde İstanbul" width="1280" height="720" fetchpriority="high" decoding="async"><video class="film-v" muted playsinline loop preload="none" disablepictureinpicture aria-hidden="true" tabindex="-1" data-yol="${AGIR}seyir-film"></video></div><script>${FILM_BAS}</script>
<div class="kapak-kart film-kart"><h2 aria-label="Seyr-i İstanbul">${["Seyr-i", "İstanbul"].map((w, i) => `<span class="kw" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`).join(" ")}</h2>
<p>İstanbul’u üç boyutlu gez: martı olup uç, teknenin dümenine geç ya da şehre haritadan bak.</p>
<div class="dugmeler"><a class="btn koyu" href="${GEZI}" data-masa="${yol.seyir}" data-seyir-git>${ic("oynat")}Ziyarete başla</a></div></div>
<div class="film-bol" role="group" aria-label="Filmin bölümleri" hidden>${FILM.bolum.map((f) => `<button type="button" data-sn="${f[1]}"><i></i><span>${f[0]}</span></button>`).join("")}</div></div>
<div class="kapak-ic kapak-foto" data-tur="2.4"><div class="foto-gor">${KAPAK_FOTO.map((f, k) => { const set = [800, 1200, 2000].map((g) => `${GORSEL}kapak-${f[0]}-${g}.webp ${g}w`).join(", "), src = `${GORSEL}kapak-${f[0]}-1200.webp`; return `<img ${k ? `data-src="${src}" data-srcset="${set}"` : `class="on" loading="lazy" src="${src}" srcset="${set}"`} sizes="(max-width: 781px) 100vw, 62vw" alt="${f[2]}" width="${f[3]}" height="${f[4]}" style="object-position:${f[5]}" decoding="async">`; }).join("")}
<div class="film-bol foto-bol" role="group" aria-label="Fotoğraf seçimi" hidden>${KAPAK_FOTO.map((f) => `<button type="button"><i></i><span>${f[1]}</span></button>`).join("")}</div></div>
<div class="kapak-kart"><span class="goz">İstanbul · ${ROTALAR.length} rota · ${TOPLAM} durak</span><h1 aria-label="İstanbul Ziyaret Rehberi">${["İstanbul", "Ziyaret", "Rehberi"].map((w, i) => `<span class="kw" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`).join(" ")}</h1>${ACILIS_YOL}
<p>Manevi ziyaretler, tarihî rotalar ve tarihî camiler. Haritada seç, rotanı oluştur, yola çık.</p>
<form class="kapak-ara" role="search" data-ara><label class="gizli" for="kapak-q">Durak, rota ya da sayfa ara</label>${ic("ara")}<input id="kapak-q" type="search" autocomplete="off" placeholder="Durak, cami, türbe ara"><button type="submit">Ara</button></form>
<div class="dugmeler"><a class="btn altin" href="#rota-olustur">${ic("rota")}Rotanı oluştur</a><a class="btn" href="#hazir-rotalar">Ziyaretler</a></div></div></div>
${KAPAK_GRUP.map(kapakGrup).join("\n")}</div>
<div class="kapak-kon" role="group" aria-label="Duyuru seçimi"><button type="button" data-kapak-git="-1" aria-label="Önceki">${ic("once")}</button><div class="kapak-sek">${["Seyr-i İstanbul", "Ziyaret Rehberi", ...KAPAK_GRUP.map((g) => g.ad)].map((x, i) => `<button class="kapak-nk" type="button" data-kapak="${i}"${i ? "" : ' aria-current="true"'}><i></i>${esc(x)}</button>`).join("")}</div><button type="button" data-kapak-git="1" aria-label="Sonraki">${ic("fwd")}</button><button class="kapak-dur" type="button" aria-label="Otomatik geçişi durdur" hidden>${ic("beklet")}${ic("oynat")}</button></div></div></section>

${BUGUNDE.bolum()}

<section class="bolum kap" id="rota-olustur"><div class="bolum-bas" data-g><span class="kicker">Harita</span><h2 class="vurgulu">Ziyaret <em>rotanı</em> oluştur</h2><p>Ne görmek istediğini seç; duraklar gerçek harita üzerinde açılır. En yakın rotayı tek dokunuşla kur ya da durakları kendin seç.</p></div>
<div class="kat" role="group" aria-label="Ne görmek istersin?">${GRUPLAR.map((g, i) => `<a data-g style="--i:${i}" ${grupAc(g)}>${ks(g.simge)}<span>${esc(g.ad)}<small>${g.bekle ? YUKLENIYOR : grupSay(g) + " durak"}</small></span></a>`).join("")}</div>
<div class="cer" data-g="buyu"><i class="u"></i><i class="a"></i><i class="so"></i><i class="sa"></i><b></b><b></b><b></b><b></b><div class="cerceve">${haritaBekle("ana")}<iframe title="Rota oluşturma haritası" data-src="${HARITA}?gomulu=1" allow="geolocation"></iframe>
<a class="cerceve-on" href="${yol.olustur}"><img src="${GORSEL}ana-harita-2-900.webp" alt="" width="900" height="562" loading="lazy" decoding="async"><b>${TOPLAM} durak gerçek harita üzerinde</b><span class="btn altin">${ic("rota")}Haritayı aç</span></a></div></div>
<ol class="uc-adim"><li data-g style="--i:0"><span><b>Başlığını seç</b>Manevi ziyaretler, tarihî rotalar ya da tarihî camiler.</span></li><li data-g style="--i:1"><span><b>Rotanı kur</b>En yakın rotayı oluştur ya da durakları tek tek ekle; yol sokaklardan çizilir.</span></li><li data-g style="--i:2"><span><b>Yola çık</b>Rotayı kaydet, dönüş tarifini oku, Google ya da Apple Haritalar’da aç.</span></li></ol>
<p class="ince" style="margin-top:14px">Konumun yalnızca iznin olursa kullanılır ve hiçbir yere kaydedilmez.</p></section>

<section class="bolum kap" id="hazir-rotalar"><div class="bolum-bas" data-g><span class="kicker">Güzergâhlar</span><h2>Ziyaretler</h2><p>${ROTALAR.length} hazır rota. Süresine ve yürüyüş mesafesine göre seç. Durakların saatleri ve yol tarifi rotanın sayfasında.</p></div>
<div class="rkartlar">${GRUPLAR.map(gkart).join("\n")}</div></section>

<section class="bolum kap" id="yola-cikmadan"><div class="bolum-bas" data-g><span class="kicker">Pratik bilgi</span><h2>Yola çıkmadan önce</h2></div>
<div class="dortlu">
<a class="bkart" data-g style="--i:0" href="${yol.ulasim}"><span class="menu-sim">${ic("tram")}</span><b>Buradan nasıl giderim?</b><span>Konumuna göre hangi tramvaya, hangi duraktan bineceğini haritada gör.</span><em>Ulaşım →</em></a>
<a class="bkart" data-g style="--i:1" href="${yol.ucret}"><span class="menu-sim">${ic("etiket")}</span><b>İstanbulkart</b><span>Tam biniş ${IC.ucret.kart[0][1]}; 120 dakika içindeki aktarmalar indirimli (${IC.ucret.tarih}).</span><em>Ücretler →</em></a>
<a class="bkart" data-g style="--i:2" href="${yol.ucret}#turbeler"><span class="menu-sim">${ic("clock")}</span><b>Pazartesi</b><span>Bazı türbeler ve müzeler kapalıdır; rotandaki durakların saatine bak.</span><em>Saatler →</em></a>
<a class="bkart" data-g style="--i:3" href="${yol.adab}"><span class="menu-sim">${ic("kalp")}</span><b>Ziyaret âdâbı</b><span>Türbede, camide ve mahallede dikkat edilecek ${IC.adab.gruplar.reduce((s, x) => s + x.maddeler.length, 0)} incelik.</span><em>Ziyaret âdâbı →</em></a>
</div>
<p class="ince" style="margin-top:18px">Durak bilgileri son olarak ${DURAK.tarihYaz(EK.kontrol)} tarihinde kontrol edildi; her durağın sayfasında kaynağı yazar. Saatler, ücretler ve sefer bilgileri değişebilir; yola çıkmadan önce doğrula.</p></section>

<section class="bolum kap duyurular" id="duyurular" aria-labelledby="duyuru-b"><h2 id="duyuru-b">Duyurular</h2><ul>${DUYURU.map((x) => `<li${x[4] ? " " + x[4] : ""}><a href="${x[2]}"><small>${x[0]}</small><span><b>${x[1]}</b>${x[3]}</span>${ic("fwd")}</a></li>`).join("")}</ul></section>`;
  // Harita uygulaması eskiden kökte duruyordu: /#kategori=…, /#rota=r3, /#kayit=2, /#rotam, /#rotalarim bağlantıları yeni yerlerine alınır. /#simdi: "Kaç saatin var?" 27 Aralık 2026'ya kadar ana sayfadaydı.
  const onBetik = `(function(){var h=location.hash;if(/^#(kategori=|rota=r[1-9]$|kayit=\\d|rotam$)/.test(h))location.replace("${yol.olustur}"+h);else if(h==="#rotalarim")location.replace("${yol.rotalarim}");else if(h==="#simdi")location.replace("${yol.guz}#kac-saat")})();`;
  return sayfa({ gecis: true, bolumListe: [["#bugun", "Bugün İstanbul’da", "Tarihte bugün, güneş, kapalı duraklar"], ["#rota-olustur", "Rotanı oluştur", "Harita ve kategoriler"], ["#hazir-rotalar", "Ziyaretler", "Hazır rotalar"], ["#yola-cikmadan", "Yola çıkmadan önce", "Ulaşım, ücretler, âdâb"]], onBetik, ing: KOK + "en/", dosya: "index.html", s: "ana", id: "ana", baslik: "Ziyaret Rehberim · İstanbul ziyaret ve gezi rehberi", ozet: `İstanbul’da manevi ziyaretler, tarihî rotalar ve tarihî camiler: ${ROTALAR.length} rota, ${TOPLAM} durak. Haritada seç, rotanı oluştur, yola çık.`, govde });
}

/* ——— Rota oluştur (tam sayfa harita) ——— */
const olusturSayfa = () => sayfa({ dosya: "rota-olustur/index.html", s: "olustur", id: "rota-olustur", baslik: "Rota oluştur", ozet: "Durakları gerçek harita üzerinde seç, konumuna en yakın yürüyüş rotasını kur ve kaydet.", altsiz: true, sinif: "tam",
  govde: `<h1 class="gizli">Rota oluştur</h1>${haritaBekle("tam")}<iframe title="Rota oluşturma haritası" data-src="${HARITA}?gomulu=1" allow="geolocation"></iframe>` });

/* ——— Güzergâhlar ——— */
const guzSayfa = () => sayfa({ dosya: "guzergahlar/index.html", s: "guz", id: "guzergahlar", baslik: "Güzergâhlar", ozet: `İstanbul’da ${ROTALAR.length} hazır ziyaret ve gezi rotası: manevi ziyaretler, tarihî rotalar ve tarihî camiler.`,
  govde: `<div class="kap"><header class="sayfa-bas"><span class="goz">${ROTALAR.length} rota · ${TOPLAM} durak</span><h1>Güzergâhlar</h1><p class="ozet">Her rotanın sayfasında geniş bir harita, sırasıyla duraklar ve yürüyüş tarifi var. Dilersen rotayı doğrudan haritada başlat.</p></header>
<section class="bolum" style="padding-top:clamp(20px,3vw,34px)"><div class="rkartlar">${GRUPLAR.map((g, i) => gkart(g, i, true)).join("\n")}</div></section>
${EKLER.simdiBolum()}
<section class="bolum"><div class="ipucu" data-g><span class="menu-sim">${ic("ampul")}</span><p><strong>Kendi rotanı mı kurmak istiyorsun?</strong> Durakları karıştırıp konumuna en yakın sırayla dizebilirsin. <a href="${yol.olustur}">Rota oluştur</a> sayfasını aç.</p></div></section></div>` });

/* ——— Başlık sayfası: altındaki rotalar kategori kategori ——— */
const grupSayfa = (g) => sayfa({ ust2: ["Güzergâhlar", yol.guz], dosya: g.yol.slice(KOK.length) + "index.html", s: "guz", id: "guzergahlar", grup: g.id, baslik: g.ad, ozet: g.soz, gizli: g.bekle,
  govde: `<div class="kap"><header class="sayfa-bas"><span class="goz">${g.bekle ? "Hazırlanıyor" : `${g.rotalar.length} rota · ${grupSay(g)} durak`}</span><h1>${esc(g.ad)}</h1><p class="ozet">${esc(g.soz)}</p></header>
<section class="bolum" style="padding-top:clamp(20px,3vw,34px)">${g.bekle ? bekleGor(g) + `<div class="dugmeler" style="margin-top:18px"><a class="btn" href="${yol.guz}">Öteki ziyaretlere bak</a></div>` : `<div class="rkartlar">${g.rotalar.map((r, i) => rkart(r, i, true)).join("\n")}</div><div class="dugmeler" style="margin-top:22px"><a class="btn koyu" ${grupAc(g)}>${ic("rota")}Haritada gör</a></div>`}</section></div>` });

/* ——— Rota sayfası ——— */
// Sayfanın sonunda bir önceki ve bir sonraki rotaya geçiş; ilk rotada "önceki", son rotada "sonraki" boş kalır.
const komsu = (r, yon, etiket) => { const k = ROTALAR[ROTALAR.indexOf(r) + yon]; return k ? `<a class="rg ${k.id}${yon > 0 ? " ileri" : ""}" href="${k.yol}"><span class="no">${k.no}</span><span class="rg-y"><small>${etiket}</small><b>${esc(k.name)}</b><i>${esc(k.m.pills.slice(0, 3).join(" · "))}</i></span>${ic("fwd")}</a>` : "<span></span>"; };
/* Uçarak rota tanıtımı: kamera Seyr-i İstanbul'un şehrinde duraktan durağa süzülür. Filmler ve durakların saniyeleri çekimden gelir
   (kaynak/bogaz/deneme/tanitim-cek.py ve tanitim-kur.py; README, "Uçarak rota tanıtımı"). Rotanın durakları ya da yerleri değişirse film eski yolu
   gösterir; o zaman film kendiliğinden kalkar, yerine her zaman güncel olan canlı uçuşun düğmesi gelir. */
const TANITIM = JSON.parse(oku("site/tanitim.json")).rota;
const TANITIM_HIZ = 0.9;
const tanitimGuncel = (r) => { const t = TANITIM[r.id]; return !!t && t.yer.length === r.duraklar.length && r.duraklar.every((d, i) => d.k === t.yer[i][0] && olc([d.lat, d.lng], t.yer[i].slice(1)) < 25); };
const tanitimAdres = (r) => `${GEZI}&amp;tanit=${r.id}`;
function tanitimBol(r) {
  if (!tanitimGuncel(r)) return `<div class="ucus-yok"><a class="btn" href="${tanitimAdres(r)}">${ic("oynat")}Rotayı havadan izle</a></div>`;
  const t = TANITIM[r.id], g = `${GORSEL}tanitim-${r.id}`, v = "?v=" + t.v, ad = (x) => r.duraklar.slice(x[2] - 1, x[3]).map((d) => d.ad).join(" · "), no = (x) => (x[3] > x[2] ? `${x[2]}-${x[3]}. duraklar` : `${x[2]}. durak`);
  return `<section class="ucus" id="ucus" data-ucus="${r.id}" data-yol="${AGIR}tanitim-${r.id}" data-v="${t.v}" data-son="${t.son}" data-hiz="${TANITIM_HIZ}" aria-label="Rotanın uçarak tanıtımı"><script>try{if((localStorage.getItem("zr.tanitim")||"").split(" ").includes("${r.id}")||location.hash.length>1)document.getElementById("ucus").classList.add("kisa")}catch(e){}</script>
<div class="uc-gor"><picture><source media="(max-width: 620px)" srcset="${g}-k.webp${v}"><img src="${g}.webp${v}" alt="Rotanın havadan görünüşü: ${r.duraklar.length} durak, ışıklı bir çizgiyle birbirine bağlı" width="1280" height="720" decoding="async" fetchpriority="high"></picture><video muted playsinline preload="none" disablepictureinpicture aria-hidden="true" tabindex="-1"></video>
<button class="uc-bas" type="button">${ic("oynat")}<span><b>Rotayı havadan izle</b><small>${Math.round(t.s / TANITIM_HIZ)} saniye</small></span></button>
<div class="uc-ad" aria-hidden="true"><span></span><b></b></div>
<div class="uc-son"><b>${esc(r.name)}</b><div class="dugmeler"><a class="btn altin" href="${yol.olustur}#rota=${r.id}">${ic("rota")}Bu rotayı gez</a><button class="btn" type="button" data-uc="bastan">${ic("tekrar")}Yeniden izle</button><a class="btn" href="${tanitimAdres(r)}">${ic("oynat")}Şehirde kendin uç</a></div></div>
<button class="uc-dur" type="button">Durdur</button></div>
<div class="uc-ray" role="group" aria-label="Filmde durağa git">${t.d.map((x) => `<button type="button" data-t="${x[0]}" data-git="${x[1]}" data-no="${no(x)}" data-ad="${esc(ad(x))}" aria-label="${no(x)}: ${esc(ad(x))}" title="${esc(ad(x))}"><i></i></button>`).join("")}</div>
<p class="uc-not"><span>Seyr-i İstanbul’dan çizim, uydu görüntüsü değil</span> <span>© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> katkıda bulunanlar</span></p></section>`;
}
function rotaSayfa(r) {
  const m = r.m, n = r.duraklar.length;
  // Ortak cami kuralı üç ve daha çok durakta yineleniyorsa kartlarda değil, listenin başında bir kez yazar
  const genel = r.duraklar.filter((d) => !d.saat && !d.tur && d.b.kural === "cami" && /^Genel kural: /.test(d.b.kisa)), ortak = genel.length > 2;
  const durak = (d, k) => `<article class="durak" id="durak-${d.n}" data-g style="--i:${k % 2}"><span class="no">${d.n}</span><div class="durak-y">${BUGUNDE.durak.kucuk(d, 1)}<h3><a href="${d.b.u}">${esc(d.ad)}</a>${d.hon ? `<em>${esc(d.hon)}</em>` : ""}</h3>
<div class="durak-m">${d.tur ? `<span class="etiket">${esc(d.tur)}</span>` : ""}<span>${esc(d.yer)}</span>${d.yak ? '<span class="etiket yak">Konum yaklaşık</span>' : ""}</div>
<p class="durak-a">${esc(d.acik)} <a class="durak-dv" href="${d.b.u}" aria-label="${esc(d.ad)}: ayrıntılı bilgi">Ayrıntılı bilgi</a></p>${ortak && genel.includes(d) ? "" : `<div class="durak-s${d.saat ? "" : " yok"}">${ic("clock")}<span>${esc(d.b.kisa)}</span></div>`}${d.b.uyari ? `<p class="dk-uyari" data-son="${esc(d.b.uyari[1] || "")}">${ic("bilgi")}<span>${esc(d.b.uyari[0])}</span></p>` : ""}
</div><div class="dugmeler"><button class="btn kucuk yumusak" type="button" data-goster="${d.n}">${ic("pin")}<span>Haritada<i> göster</i></span></button><a class="btn kucuk yumusak" href="https://www.google.com/maps/dir/?api=1&amp;destination=${d.lat},${d.lng}&amp;travelmode=walking" target="_blank" rel="noopener">Yol tarifi${ic("ext")}</a><button class="btn kucuk yumusak ziyaret" type="button" data-ziyaret="${d.k}" aria-pressed="false" aria-label="${esc(d.ad)}: ziyaret ettim">${ic("check")}<span>Ziyaret ettim</span></button></div></article>`;
  const govde = `<div class="kap">
<header class="rota-bas"><span class="goz">Rota ${r.no} · ${esc(r.kicker)}</span><h1>${esc(m.h1)}</h1><p class="ozet">${esc(r.lede)}</p>${haplar(r)}</header>
${tanitimBol(r)}
<nav class="atla" aria-label="Bu sayfada"><a href="#nasil">${ic("tram")}Nasıl gidilir?</a><a class="genis" href="#duraklar">${ic("pin")}Duraklar</a><a href="#yuruyus">${ic("walk")}Yürüyüş tarifi</a><a href="#kolaylastir">${ic("kisiler")}Çocukla, grupla</a><a href="${yol.adab}">${ic("kalp")}Ziyaret âdâbı</a><a href="${GEZI}&amp;gezi=${r.id}">${ic("oynat")}Üç boyutlu gez</a><button type="button" data-belge>${ic("indir")}Belge olarak indir (PDF)</button>${INGILIZCE.bul(r) ? `<a href="${INGILIZCE.bul(r)}" hreflang="en" lang="en">${ic("dunya")}English</a>` : ""}</nav>
<div class="harita-kart" id="harita-kart"><div class="harita" id="harita" role="application" aria-label="${esc(r.name)} güzergâh haritası"></div>
<div class="h-dugme"><button type="button" data-h="buyut" aria-pressed="false">${ic("buyut")}<span>Büyüt</span></button><button type="button" data-h="uydu" aria-pressed="false">${ic("layers")}<span>Uydu</span></button><button type="button" class="kare" data-h="konum" aria-label="Konumumu göster" title="Konumumu göster">${ic("loc")}</button></div>
<div class="h-ipucu" aria-hidden="true">Haritayı kaydırmak için iki parmağını kullan ya da “Büyüt”e dokun</div>
<div class="harita-alt"><span id="h-kaynak">© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> katkıda bulunanlar</span><span class="sag" id="h-yol">Duraklar sırasıyla numaralı</span></div></div>

<section class="once" id="once" aria-label="Yola çıkmadan">
<div class="ipucu bugun" id="bugun-not" hidden><span class="menu-sim">${ic("clock")}</span><p></p></div>
${m.tip.map((t) => `<div class="ipucu" data-g><span class="menu-sim">${ic("ampul")}</span><p>${t.replace("</strong>", "</strong> ")}</p></div>`).join("")}</section>

<section class="bolum" id="duraklar"><div class="bolum-bas" data-g><span class="kicker">Duraklar</span><h2>${n} durak, sırasıyla</h2><p class="isaret-not"><i>${ic("check")}</i>Gittiğin durağı bu işaretle kaydet; rotada nerede kaldığını görürsün.</p>${ortak ? `<p class="isaret-not kural"><i>${ic("clock")}</i>Saati yazmayan camilerde genel kural: ${esc(genel[0].b.kisa.replace(/^Genel kural: /, ""))}.</p>` : ""}</div>
${ilerleme(r, "buyuk")}
<div class="duraklar">${r.duraklar.map(durak).join("\n")}</div></section>

${EKLER.rotaEkleri(r)}

<section class="bolum bilgi" id="aciklama">
<div class="kart" data-g><h2>Güzergâh hakkında</h2>${m.about.map((p) => `<p>${p}</p>`).join("")}</div>
<div class="kart" id="nasil" data-g><h2>Nasıl gidilir?</h2><div class="uclu"><div class="nasil"><b>${ic("pin")}Başlangıç</b><p>${m.how.start}</p></div><div class="nasil"><b>${ic("walk")}Rota boyunca</b><p>${m.how.along}</p></div><div class="nasil"><b>${ic("tram")}Dönüş</b><p>${m.how.back}</p></div></div>
<p class="ince" style="margin-top:14px">Bulunduğun yerden buraya nasıl gideceğini <a href="${yol.ulasim}#rota=${r.id}">Ulaşım</a> sayfası gösterir.</p></div>
<div class="kart" id="yuruyus" data-g><h2>Duraklar arası yürüyüş</h2><p class="tarif-durum bekle" id="tarif-durum">Sokak sokak yürüyüş yolu hazırlanıyor…</p><div class="tarif" id="tarif"></div>
<p class="ince" style="margin-top:14px">Yürüyüş yolu ve dönüşler OpenStreetMap verisiyle hesaplanır; süreler dakikada 75 metre yürüyüşe göre yaklaşıktır. Sahada tabelalara ve kapalı yollara dikkat et.</p></div>
<div class="dugmeler" data-g><a class="btn altin" href="${yol.olustur}#rota=${r.id}">${ic("rota")}Rotayı haritada gör</a><button class="btn" type="button" data-belge>${ic("indir")}Belge olarak indir (PDF)</button><a class="btn" href="${GEZI}&amp;gezi=${r.id}">${ic("oynat")}Üç boyutlu gez</a><a class="btn" href="${yol.guz}">Tüm güzergâhlar</a></div>
<nav class="rota-gec" data-g aria-label="Diğer rotalar">${komsu(r, -1, "Önceki rota")}${komsu(r, 1, "Sonraki rota")}</nav>
</section></div>`;
  return sayfa({ ing: INGILIZCE.bul(r), grup: grupBul(r).id, ust2: [grupBul(r).ad, grupBul(r).yol], gorsel: `rota-${r.id}.jpg`, dosya: `guzergahlar/${r.slug}/index.html`, s: "guz", id: "rota", sinif: r.id, gecis: true, baslik: m.h1, ozet: r.lede + " " + m.pills.join(", ") + ".", govde, harita: true, yolJs: true,
    veri: { id: r.id, no: r.no, ad: r.name, km: r.km, sure: r.sure, tasit: r.tasit, ulasim: yol.ulasim, duraklar: r.duraklar.map((d) => ({ n: d.n, ad: d.ad, hon: d.hon, tur: d.tur, lat: d.lat, lng: d.lng, k: d.k })) } });
}

/* ——— Durak sayfaları (/durak/<ad>/): site/durak.js ——— */
// Kitaptaki yirmi dokuz zatın durakları: sonradan panelden eklenen duraklar kitaba bağlanmaz.
const KITAP = [...Array.from({ length: 15 }, (_, i) => "r1-" + (i + 1)), ...Array.from({ length: 14 }, (_, i) => "r2-" + (i + 1))];
const durakSayfalari = () => DURAK.sayfalar({ ROTALAR, yol, TAM, GEZI, SEYIR: SEYIR_DURAK, esc, ic, olc, sayfa, BILDIR, AG: IC.ulasim.ag, EK, OL, KITAP, grupBul, BUGUN: BUGUNDE.durak, YAZILAR });

/* ——— Ulaşım ——— */
function ulasimSayfa() {
  const U = IC.ulasim;
  const hat = (h) => `<details style="--hc:${h.renk}"><summary><span class="hatr">${esc(h.kod)}</span><span>${esc(h.ad)}</span>${ic("down")}</summary><div class="ic-govde"><p>${esc(h.acik)}</p>${h.duraklar.length ? `<ul>${h.duraklar.map((d) => `<li><strong>${esc(d[0])}</strong> · ${esc(d[1])}</li>`).join("")}</ul>` : ""}</div></details>`;
  const govde = `<div class="kap">
<header class="sayfa-bas"><span class="goz">Tramvay · metro · Marmaray · vapur</span><h1>Ulaşım</h1><p class="ozet">${esc(U.ozet)}</p></header>

<section class="bolum" id="oneri" style="padding-top:clamp(20px,3vw,34px)"><div class="oneri" data-g="buyu">
<div class="oneri-sor">
<div class="os-k"><h2 class="os-b"><i>1</i>Neredesin? <span id="o-bas">${esc(U.yerler[0][0])}</span></h2>
<div class="os-ara">${ic("ara")}<input id="o-ara" type="search" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="false" aria-controls="o-liste" aria-autocomplete="list" aria-label="Bulunduğun semt ya da durak" placeholder="Semt ya da durak yaz"><ul id="o-liste" role="listbox" aria-label="Duraklar" hidden></ul></div>
<div class="os-yer" role="group" aria-label="Sık kullanılan yerler"><button type="button" id="o-konum" aria-pressed="false">${ic("loc")}Konumum</button>${U.yerler.map((y, i) => `<button type="button" data-yer="${esc(y[0])}" aria-pressed="${!i}">${esc(y[0])}</button>`).join("")}</div>
<p class="ince" id="o-durum" role="status"></p></div>
<div class="os-k"><h2 class="os-b"><i>2</i>Nereye gideceksin?</h2>
<div class="os-rota" role="group" aria-label="Rotalar">${ROTALAR.map((r) => `<button type="button" data-rota="${r.id}" aria-pressed="false"><b>${r.no}</b><span>${esc(r.name)}</span></button>`).join("")}</div></div>
</div>
<div class="oneri-c" id="o-cevap"><div class="oneri-sonuc" id="o-sonuc" aria-live="polite"><div class="ov-bos">${ic("tram")}<b>Rotanı seç, yolunu söyleyelim</b><p>Hangi hatta, hangi duraktan bineceğin ve nerede ineceğin burada yazar.</p></div></div>
<div class="oneri-d" id="o-devam"></div>
<div class="oneri-h"><div class="harita" id="harita" role="application" aria-label="Seçtiğin yolun haritası"></div><p class="ov-perde" id="o-perde">Rotanı seçince yolun burada çizilir</p><div class="h-dugme"><button type="button" id="o-tekrar" hidden>${ic("tekrar")}<span>Tekrar göster</span></button><button type="button" data-h="uydu" aria-pressed="false">${ic("layers")}<span>Uydu</span></button></div><div class="harita-alt"><span id="h-kaynak"></span><span class="sag">Hat ve duraklar: © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a></span></div></div></div>
</div></section>

<section class="bolum" id="nasil"><div class="bolum-bas" data-g><span class="kicker">Rota rota</span><h2>Rotalara nasıl gidilir?</h2></div>
<div class="gidis">${ROTALAR.map((r, i) => `<article class="gidis-k ${r.id}" data-g style="--i:${i % 3}"><header><span class="no">${r.no}</span><h3>${esc(r.name)}</h3></header><dl><div><dt>Başlangıç</dt><dd>${r.m.how.start}</dd></div><div><dt>Rota boyunca</dt><dd>${r.m.how.along}</dd></div><div><dt>Dönüş</dt><dd>${r.m.how.back}</dd></div></dl><div class="dugmeler"><a class="btn kucuk koyu" href="#rota=${r.id}">Yolu göster</a><a class="btn kucuk yumusak" href="${r.yol}">Rotayı aç${ic("fwd")}</a></div></article>`).join("\n")}</div>
<div class="ipucu" data-g style="margin-top:18px"><span class="menu-sim">${ic("ampul")}</span><p><strong>En kolay aktarma</strong> ${esc(U.aktarma)}</p></div></section>

<section class="bolum" id="hatlar"><div class="bolum-bas" data-g><span class="kicker">Ayrıntı</span><h2>Hatlar ve önemli duraklar</h2><p>Bir hatta dokun; rehberdeki duraklara yakın istasyonlar açılır.</p></div>
<div class="hatlar" data-g>${U.hatlar.map(hat).join("\n")}</div></section>

<section class="bolum" id="otobus"><div class="ikili">
<div class="kart" data-g><h2>Otobüsler</h2><div class="tablo-sar"><table class="tablo kartla"><thead><tr><th>Hat</th><th>Yön</th><th>Not</th></tr></thead><tbody>${U.otobus.map((o) => `<tr><td>${esc(o[0])}</td><td data-b="Yön">${esc(o[1])}</td><td data-b="Not">${esc(o[2])}</td></tr>`).join("")}</tbody></table></div><p class="ince" style="margin-top:12px">Hat numaraları ve güzergâhlar değişebilir; İETT’nin kendi kanallarından kontrol et.</p></div>
<div class="kart" data-g><h2>Sefer saatleri</h2><div class="liste">${U.sefer.map((s) => `<div><span>${esc(s[0])}</span><b>${esc(s[1])}</b></div>`).join("")}</div><p class="ince" style="margin-top:12px">${esc(U.seferNot)}</p></div>
</div></section>

<section class="bolum" id="havalimani"><div class="kart" data-g><h2>Havalimanından merkeze</h2><p>${U.hava.metin}</p>
<div class="tablo-sar" style="margin-top:14px"><table class="tablo kartla"><thead><tr><th>Nereden nereye</th><th>Hat</th><th class="sayi">Ücret</th></tr></thead><tbody>${U.hava.tablo.map((o) => `<tr><td>${esc(o[0])}</td><td data-b="Hat">${esc(o[1])}</td><td class="sayi" data-b="Ücret">${esc(o[2])}</td></tr>`).join("")}</tbody></table></div>
<p class="ince" style="margin-top:12px">Ücretler: ${TARIFE("resmî ulaşım tarifesi (PDF)")}. ${esc(U.hava.not)}</p></div></section>
</div>`;
  return sayfa({ bolumListe: [["#oneri", "Buradan nasıl giderim?", "Hangi hat, hangi durak"], ["#nasil", "Rotalara nasıl gidilir?"], ["#hatlar", "Hatlar ve önemli duraklar"], ["#otobus", "Otobüsler ve sefer saatleri"], ["#havalimani", "Havalimanından merkeze"]], dosya: "ulasim/index.html", s: "ulasim", id: "ulasim", baslik: "Ulaşım", ozet: U.ozet + " Konumuna göre hangi hatta, hangi duraktan bineceğini haritada gör.", govde, harita: true, ekJs: "ulasim.js",
    veri: { hat: JSON.parse(oku("site/ulasim-ag.json")), yerler: U.yerler, rotalar: ROTALAR.map((r) => ({ id: r.id, no: r.no, ad: r.name, yol: r.yol, lat: r.duraklar[0].lat, lng: r.duraklar[0].lng, ilk: r.duraklar[0].ad })) } });
}

/* ——— Ücretler ve Saatler ——— */
function ucretSayfa() {
  const C = IC.ucret;
  const notlar = (l) => `<div class="notlar">${l.map((n) => `<div class="not">${ic("bilgi")}<p><strong>${esc(n[0])}</strong> · ${esc(n[1])}</p></div>`).join("")}</div>`;
  const saat = (l) => `<div class="liste yaz-kis"><div class="bas"><span>Türbe</span><i>Yaz</i><i>Kış</i></div>${l.map((t) => `<div><span>${esc(t[0])}</span><i>${esc(t[1])}</i><i>${esc(t[2])}</i></div>`).join("")}</div>`;
  const govde = `<div class="kap">
<header class="sayfa-bas"><span class="goz">${esc(C.tarih)}</span><h1>Ücretler ve Saatler</h1><p class="ozet">${esc(C.ozet)}</p></header>
<div class="ozet-sira" style="margin-top:clamp(18px,2.6vw,28px)">${C.one.map((o, i) => `<div class="ozet-k" data-g style="--i:${i}"><small>${esc(o[0])}</small><b>${esc(o[1])}</b><span>${esc(o[2])}</span></div>`).join("")}</div>
<nav class="capa" aria-label="Sayfa içi"><a href="#kart">İstanbulkart</a><a href="#turbeler">Türbe saatleri</a><a href="#muzeler">Müzeler ve çarşılar</a></nav>

<section class="bolum" id="kart" style="padding-top:clamp(22px,3vw,36px)"><div class="ikili">
<div class="kart" data-g><h2>İstanbulkart ve ulaşım ücretleri</h2><div class="liste">${C.kart.map((k) => `<div><span>${esc(k[0])}</span><b>${esc(k[1])}</b></div>`).join("")}</div><p class="ince" style="margin-top:12px">${esc(C.kartNot)} ${TARIFE("Resmî tarife (PDF)")}</p></div>
<div class="kart" data-g style="--i:1"><h2>Bilmen gerekenler</h2>${notlar(C.kartIpucu)}<div class="dugmeler" style="margin-top:16px"><a class="btn kucuk yumusak r1" href="${yol.ulasim}">${ic("tram")}Ulaşım sayfası</a></div></div>
</div></section>

<section class="bolum" id="turbeler"><div class="bolum-bas" data-g><span class="kicker">Ziyaret saatleri</span><h2>Türbeler</h2><p>${esc(C.turbeNot)}</p></div><div class="ikili">
${C.turbe.map((t, i) => `<div class="kart" data-g style="--i:${i % 2}"><h3>${esc(t[0])}</h3>${saat(t[1])}</div>`).join("\n")}
</div></section>

<section class="bolum" id="muzeler"><div class="bolum-bas" data-g><span class="kicker">Gezi durakları</span><h2>Müzeler, saraylar ve çarşılar</h2></div>
<div class="kart" data-g><div class="tablo-sar"><table class="tablo kartla"><thead><tr><th>Yer</th><th>Kapalı gün</th><th>Saatler</th><th class="sayi">Yerli</th><th class="sayi">Yabancı</th></tr></thead><tbody>${C.muze.map((z) => `<tr><td>${esc(z[0])}</td><td data-b="Kapalı gün">${z[1] === "—" ? '<span class="rozet">Her gün açık</span>' : `<span class="rozet kapali">${esc(z[1])}</span>`}</td><td data-b="Saatler">${esc(z[2])}</td><td class="sayi" data-b="Yerli">${esc(z[3])}</td><td class="sayi" data-b="Yabancı">${esc(z[4])}</td></tr>`).join("")}</tbody></table></div></div>
<div class="kart" data-g style="margin-top:clamp(14px,1.8vw,20px)"><h2>Bilmen gerekenler</h2>${notlar(C.muzeIpucu)}</div>
<p class="ince" style="margin-top:16px">${esc(C.dip)}</p></section>
</div>`;
  return sayfa({ bolumListe: [["#kart", "İstanbulkart ve ücretler"], ["#turbeler", "Türbe saatleri"], ["#muzeler", "Müzeler, saraylar ve çarşılar"]], dosya: "ucretler-ve-saatler/index.html", s: "ucret", id: "ucretler", baslik: "Ücretler ve Saatler", ozet: C.ozet, govde });
}

/* ——— Ziyaret Âdâbı ——— */
const ADAB_SIM = { niyet: "kalp", su: "damla", ortu: "user", saat: "clock", ayak: "walk", selam: "balon", dua: "spark", sessiz: "sessiz", el: "yasak", mum: "yasak", sira: "kisiler", cami: "cami", hali: "layers", bolum: "tabela", kitap: "kitap", foto: "kamera", mahalle: "ev", cop: "trash", cocuk: "kisiler", yardim: "fincan" };
function adabSayfa() {
  const A = IC.adab; let say = 0;
  const toplam = A.gruplar.reduce((s, x) => s + x.maddeler.length, 0);
  const govde = `<div class="kap">
<header class="sayfa-bas"><span class="goz">${toplam} madde · ${A.gruplar.length} başlık</span><h1>Ziyaret Âdâbı</h1><p class="ozet">${esc(A.ozet)}</p></header>
${A.gruplar.map((gr, gi) => { const bas = say; say += gr.maddeler.length; return `<section class="adab-grup" id="adab-${gi + 1}"><header data-g="sol"><span class="kicker">${String(gi + 1).padStart(2, "0")}</span><h2>${esc(gr.baslik)}</h2><p>${esc(gr.not)}</p></header>
<div class="adab-liste" style="--bas:${bas}">${gr.maddeler.map((m, i) => `<article class="madde" data-g style="--i:${i % 2}"><span class="menu-sim">${ic(ADAB_SIM[m[0]] || "spark")}</span><div><b>${esc(m[1])}</b><p>${esc(m[2])}</p></div></article>`).join("")}</div></section>`; }).join("\n")}
<section class="bolum"><div class="ikili">
<div class="kart" data-g><h2>Kısaltmalar</h2><ul class="kisalt">${A.kisaltmalar.map((k) => `<li><b>${esc(k[0])}</b><span>${esc(k[1])}</span></li>`).join("")}</ul></div>
<div class="kart" data-g style="--i:1" id="hakkinda"><h2>Bu rehber hakkında</h2>${A.hakkinda.map((p) => `<p>${p}</p>`).join("")}<p class="ince" style="margin-top:12px">${esc(A.ince)}</p></div>
</div></section></div>`;
  return sayfa({ bolumListe: [...A.gruplar.map((gr, gi) => ["#adab-" + (gi + 1), gr.baslik, gr.maddeler.length + " madde", String(gi + 1).padStart(2, "0")]), ["#hakkinda", "Bu rehber hakkında"]], dosya: "ziyaret-adabi/index.html", s: "adab", id: "adab", baslik: "Ziyaret Âdâbı", ozet: A.ozet, govde });
}

/* ——— Hesabım ve Rotalarım (içerik tarayıcıda, cihazdaki kayıtlardan çizilir) ——— */
/* Ayar kategorileri: ana sayfadaki "Ne görmek istersin?" kutuları gibi. Her kutu aşağıdaki bölüme götürür.
   Ayarların hepsi yalnızca giriş yapınca görünür (data-giris-gerek, site.js açar); giriş yapmayan yalnızca giriş ve üyelik formunu görür (yunus'un isteği, 25 Aralık 2026). */
const AYAR_KAT = [
  ["profil", "Profil", "user", "Adın, hesabın ve kayıtlı rotaların"],
  ["gorunum-b", "Görünüm", "palet", "Rozet rengi, desen, rota çizgisi"],
  ["harita-ayar", "Harita ve yol tarifi", "harita", "Katman, harita yönü, sesli tarif"],
  ["okuma", "Okuma ve erişilebilirlik", "yazi", "Yazı boyutu ve kontrast"],
  ["veriler", "Verilerin", "veri", "İndir, geri yükle, temizle"],
  ["guvenlik", "Hesap ve güvenlik", "kalkan", "Şifre ve hesabı silme"],
];
/* Bu cihazın ayarları. [localStorage anahtarı, ad, açıklama, seçenekler]; ilk seçenek varsayılandır ve seçilince anahtar silinir.
   Harita uygulaması (kaynak/app.js) bu anahtarları açılışta okur: zr.katman.2, zr.navkatman, zr.navyon, zr.ses, zr.yol.izin. */
const AYAR = {
  harita: [
    ["zr.katman.2", "Harita açılınca", "Haritanın ilk hangi görünümle açılacağı.", [["sokak", "Sokak haritası"], ["uydu", "Uydu"]]],
    ["zr.navkatman", "Yol tarifinde harita", "“Rotayı başlat” dediğinde adım adım tarifte kullanılan harita.", [["sokak", "Sokak haritası"], ["uydu", "Uydu"]]],
    ["zr.navyon", "Harita yönü", "Yol tarifinde harita gittiğin yöne göre mi dönsün, kuzey hep yukarıda mı kalsın?", [["yon", "Gittiğim yön yukarı"], ["kuzey", "Kuzey yukarı"]]],
    ["zr.ses", "Sesli yönlendirme", "Rotayı başlattığında dönüşleri telefonun sesiyle söyler.", [["acik", "Açık"], ["kapali", "Kapalı"]]],
    ["zr.yol.izin", "Yürüyüş yolu konumumdan başlasın", "Bunun için başlangıç noktanın konumu yol tarifi sunucusuna gider; biz saklamayız. “Hayır” dersen yol yalnızca duraklar arasında çizilir.", [["", "Her seferinde sor"], ["evet", "Evet"], ["hayir", "Hayır"]]],
  ],
  okuma: [
    ["zr.yazi", "Yazı boyutu", "Sitedeki yazıların hepsini büyütür. Telefonda da geçerlidir.", [["", "Normal"], ["buyuk", "Büyük"], ["cokbuyuk", "Çok büyük"]]],
    ["zr.kontrast", "Kontrast", "Soluk yazıları ve ince çizgileri koyulaştırır; güneş altında okumayı kolaylaştırır.", [["", "Normal"], ["yuksek", "Yüksek"]]],
  ],
};
const ayarSatir = (a) => { const id = "a-" + a[0].replace(/\W/g, "-"); return `<div class="ayar-satir"><div class="ayar-y"><b id="${id}">${a[1]}</b><small>${a[2]}</small></div><div class="ayar-sec" role="group" aria-labelledby="${id}">${a[3].map((o, i) => `<button type="button" data-ayar="${a[0]}" data-v="${o[0]}" aria-pressed="${i === 0}">${o[1]}</button>`).join("")}</div></div>`; };
const ayarBas = (id, kicker, h2, p) => `<section class="ayar-bolum" id="${id}" data-giris-gerek hidden><div class="bolum-bas"><span class="kicker">${kicker}</span><h2>${h2}</h2>${p ? `<p>${p}</p>` : ""}</div>`;
const hesapSayfa = () => sayfa({ gizli: true, dosya: "hesabim/index.html", s: "hesap", id: "hesabim", baslik: "Hesabım", ozet: "Profilin, görünüm ve harita ayarların, kayıtlı verilerin.",
  bolumListe: AYAR_KAT.map((k) => ["#" + k[0], k[1], k[3]]),
  govde: `<div class="kap"><header class="sayfa-bas orta"><span class="goz">Hesap</span><h1>Hesabım</h1><p class="ozet" data-cikis-gerek>Giriş yap ya da üye ol. Ayarların giriş yapınca burada açılır.</p><p class="ozet" data-giris-gerek hidden>Profilin, ayarların ve kayıtlı verilerin bir arada.</p></header>
<div id="hesap-kok" class="orta">
<section class="ayar-bolum ilk" id="profil"><div id="hesap"><noscript><p class="kart">Hesap sayfası için tarayıcında JavaScript açık olmalı.</p></noscript></div></section>
<section class="ayar-bolum" id="ayarlar" data-giris-gerek hidden><div class="bolum-bas"><span class="kicker">Ayarlar</span><h2>Ne ayarlamak istersin?</h2></div>
<nav class="ayar-kat" aria-label="Ayar kategorileri">${AYAR_KAT.map((k, i) => `<a href="#${k[0]}" style="--i:${i}"><span class="ayar-sim">${ic(k[2])}</span><span>${k[1]}<small>${k[3]}</small></span></a>`).join("")}</nav></section>
${ayarBas("gorunum-b", "Ayarlar", "Görünüm", "Sitenin ve haritanın görünümü. Seçimin hesabına bağlıdır.")}<div id="gorunum-yer"></div></section>
${ayarBas("harita-ayar", "Ayarlar", "Harita ve yol tarifi", "Rota haritası ve “Rotayı başlat” ile açılan adım adım tarif için. Bu cihazda saklanır.")}<div class="kart ayar-liste">${AYAR.harita.map(ayarSatir).join("")}</div></section>
${ayarBas("okuma", "Ayarlar", "Okuma ve erişilebilirlik", "Seçimin anında uygulanır ve bu cihazdaki bütün sayfalarda geçerli olur.")}<div class="kart ayar-liste">${AYAR.okuma.map(ayarSatir).join("")}</div></section>
${ayarBas("veriler", "Ayarlar", "Verilerin", "")}<div class="kart ayar-liste">
<div class="ayar-satir"><div class="ayar-y"><b>Verilerini indir</b><small data-veri-sayi>Rotalarını bir dosya (JSON) olarak cihazına kaydeder; başka bir telefona ya da bilgisayara taşımak için kullanabilirsin.</small></div><div class="ayar-is"><button class="btn kucuk" type="button" data-veri="indir">${ic("indir")}Dosyayı indir</button></div></div>
<div class="ayar-satir"><div class="ayar-y"><b>Dosyadan geri yükle</b><small>Daha önce indirdiğin dosyadaki rotaları ve ziyaret işaretlerini ekler. Var olanlar silinmez, aynı rota iki kez eklenmez.</small></div><div class="ayar-is"><label class="btn kucuk dosya">${ic("yukle")}Dosya seç<input type="file" accept="application/json,.json" data-veri="yukle"></label></div></div>
<div class="ayar-satir"><div class="ayar-y"><b>Yürüyüş yolu önbelleği</b><small data-veri-onbellek>Daha önce çizilen yürüyüş yolları 30 gün saklanır; rota sayfaları böylece daha hızlı açılır.</small></div><div class="ayar-is"><button class="btn kucuk" type="button" data-veri="onbellek">Temizle</button></div></div>
<div class="ayar-satir"><div class="ayar-y"><b>Bu cihazdaki ayarları sıfırla</b><small>Harita, yol tarifi ve okuma ayarlarını ilk hâline döndürür. Hesabın ve rotaların silinmez.</small></div><div class="ayar-is"><button class="btn kucuk" type="button" data-veri="sifirla">Sıfırla</button></div></div>
<p class="ayar-not">${ESITLE_ACIK ? "Bu sayfadaki ayarların yalnızca bu cihazda saklanır; rotaların, e-postayla üye olduysan hesabında da durur." : "Bu sayfadaki ayarlar ve rotaların yalnızca bu cihazda saklanır."} Hepsini tek tek görmek ya da silmek için <a href="${yol.haklar}">Haklarım ve verilerim</a> sayfasını aç.</p></div></section>
${ayarBas("guvenlik", "Hesap", "Hesap ve güvenlik", "")}<div id="guvenlik-yer"></div></section>
</div></div>` });
const rotalarimSayfa = () => sayfa({ gizli: true, dosya: "rotalarim/index.html", s: "rotalarim", id: "rotalarim", baslik: "Rotalarım", ozet: "Haritada kurup kaydettiğin ziyaret rotaları ve ziyaret ettiğin duraklar.",
  govde: `<div class="kap"><header class="sayfa-bas orta"><span class="goz">Kayıtlı rotalar</span><h1>Rotalarım</h1><p class="ozet">Haritada kurup kaydettiğin rotalar. Birine dokun, haritada kaldığın yerden aç.</p></header>
<section class="bolum orta" style="padding-top:clamp(18px,2.6vw,28px)"><div id="misafir"></div><div id="kayitlar"><noscript><p class="kart">Bu sayfa için tarayıcında JavaScript açık olmalı.</p></noscript></div>
<div class="dugmeler" style="margin-top:18px"><a class="btn altin" href="${yol.olustur}">${ic("rota")}Yeni rota oluştur</a><a class="btn" href="${yol.guz}">Hazır rotalar</a></div></section>
<section class="bolum orta" id="defter"><div class="bolum-bas"><span class="kicker">Ziyaret ettiklerin</span><h2>Ziyaret defterin</h2><p>Rota sayfalarında ya da haritada “Ziyaret ettim” dediğin duraklar burada toplanır. Giriş gerekmez; işaretler bu cihazda durur.</p></div>
<div class="kart defter"><div class="defter-top"><b data-defter>0</b><span>/ ${TOPLAM} durak ziyaret edildi</span></div>
<div class="defter-l">${ROTALAR.map((r) => `<a class="${r.id}" href="${r.yol}#duraklar"><span class="no">${r.no}</span><span class="defter-y"><b>${esc(r.name)}</b>${ilerleme(r, "hep")}</span>${ic("fwd")}</a>`).join("")}</div></div></section></div>` });

/* ——— Gizlilik ve Erişilebilirlik (40 kurumsal site incelemesinde hemen hepsinin alt bilgisinde bulunan iki sayfa) ———
   Metinler sitenin bugün gerçekte yaptığını anlatır. Yeni bir veri işlemi eklenirse (örneğin e-postayla üyelik) önce bu metin güncellenir. */
// E-postayla üyelik (Firebase) açık mı: kaynak/hesap.js içindeki FB_API değeri doluysa açıktır.
const FB_ACIK = /const FB_API = "[^"]+"/.test(oku("kaynak/hesap.js"));
const ESITLE_ACIK = FB_ACIK && JSON.parse(oku("site/esitle-ayar.json")).acik === true; // rotaların hesaba eşitlenmesi (kaynak/esitle.js)
const metinSayfa = ({ dosya, s, baslik, goz, ozet, bolumler }) => sayfa({ bolumListe: bolumler.map((b) => ["#" + b[0], b[1]]), dosya, s, id: s, baslik, ozet,
  govde: `<div class="kap"><header class="sayfa-bas orta"><span class="goz">${goz}</span><h1>${baslik}</h1><p class="ozet">${ozet}</p></header>
<div class="metin orta">${bolumler.map((b, i) => `<section class="kart" id="${b[0]}" data-g style="--i:${i % 2}"><h2>${b[1]}</h2>${b[2]}</section>`).join("\n")}
<p class="ince">Son güncelleme: <time datetime="${GUNCEL_ISO}">${GUNCEL}</time></p></div></div>` });

const ROTA_YERI = ESITLE_ACIK ? "senin cihazında, e-postayla üye olduysan hesabında da" : "senin cihazında";
const gizlilikSayfa = () => metinSayfa({ dosya: "gizlilik/index.html", s: "gizlilik", baslik: "Gizlilik ve kişisel veriler", goz: "Kişisel veriler",
  ozet: SAYAC_ACIK ? `Bu rehber seni tanımak için yapılmadı. Çerez ve reklam yok; yalnızca adsız bir sayaç var. Kaydettiğin rotalar ${ROTA_YERI} durur.` : `Bu rehber seni tanımak için yapılmadı. Çerez, reklam ya da ziyaretçi izleme kullanmıyoruz; kaydettiğin rotalar ${ROTA_YERI} durur.`,
  bolumler: [
    ["kisaca", "Kısaca", `<ul class="yalin-liste">
${SAYAC_ACIK ? `<li>Sitede çerez ve reklam yoktur. Adsız bir sayaç yalnızca açılan sayfayı, sonuç çıkmayan aramayı ve bitirilen rotayı sayar; <a href="#sayac">ayrıntısı aşağıda</a>, istersen kapatırsın.</li>` : "<li>Sitede çerez, reklam ya da ziyaretçi sayacı (izleme) yoktur.</li>"}
<li>Kaydettiğin rotalar ve ayarların bu tarayıcıda, cihazının hafızasında durur; bize gelmez.${ESITLE_ACIK ? " E-postayla üye olduysan yalnızca rotaların hesabında da saklanır (aşağıda)." : ""}</li>
<li>Konumun yalnızca sen izin verirsen ve yalnızca o sayfada kullanılır; saklanmaz.</li>
${FB_ACIK ? "<li>E-postayla üye olursan e-posta adresin ve şifren Google’ın Firebase hizmetinde tutulur (aşağıda).</li>" : ""}
<li>İletişim formunu gönderirsen yazdıkların bize ulaşır ve WordPress.com’da saklanır (aşağıda).</li></ul>`],
    ["cihazda", "Cihazında tutulanlar", `<p>Aşağıdakiler yalnızca bu tarayıcıda, tarayıcının yerel hafızasında (localStorage) durur. Başka bir telefonda ya da tarayıcıda görünmezler.${ESITLE_ACIK ? " Tek ayrık durum: e-postayla üye olduysan kaydettiğin rotalar, giriş yaptığın öteki cihazlarına da gelir." : ""}</p>
<ul class="yalin-liste">
<li>Kaydettiğin rotalar (varsa ziyaret süresi ve taşıt seçimlerinle) ve yarım kalan rota taslağın.</li>
<li>“Rotayı başlat” dediğin rotanın durakları ve kaçıncı durakta kaldığın; 18 saat sonra kullanılmaz. Konumun yazılmaz.</li>
<li>İstersen, internetsiz kullanıma hazırladığın rotanın durakları ve yol çizgisi. Ayrıca açtığın sayfaların bir kopyası, bağlantı kesilince açılabilsin diye tarayıcının önbelleğinde durur.</li>
<li>“Ziyaret ettim” diye işaretlediğin duraklar ve işaretlediğin gün.</li>
<li>Bu cihazda açtığın hesap: kullanıcı adın ve şifrenin geri çevrilemeyen özeti. Şifrenin kendisi saklanmaz.</li>
<li>Görünüm ayarların, harita ve yol tarifi ayarların (katman, harita yönü, sesli yönlendirme), yazı boyutu ve kontrast seçimin, sol menünün açık ya da kapalı olması.</li>
<li>Havadan tanıtımını izlediğin rotalar; film ikinci gelişinde kendiliğinden başlamasın diye.</li>
<li>Boğaz gezisinde seçtiğin görüntü, kumanda ve ekrandaki araç tercihlerin (kuş ve gemi seçimi, ayrıntı düzeyi, 4K, 2K ya da Akıcı, görünüm, kumanda hassasiyeti, fare kilidi, mekân adları, göstergeler, görüş açısı, rüzgâr hissi, kare sayacı, hava, mevsim, çocuk modu, sınıf düzeni, sakin hareket) ve ilk uçuş adımlarını görüp görmediğin.</li>
<li>Boğaz gezisindeki keşif defterin (gördüğün yerler, fotoğraf görevlerinin küçük resimleri), kuşla bugüne kadar uçtuğun toplam yol ve çocuk modunda toplanan yıldızlar. Çocuk modu ad ya da yaş sormaz.</li>
<li>Daha önce çizilen yürüyüş yolları (30 gün); rota sayfaları böylece daha hızlı açılır.</li>
</ul>
<p><a href="${yol.haklar}">Haklarım ve verilerim</a> sayfası bunların şu an hangisinin kayıtlı olduğunu gösterir; oradan indirebilir, tek tek ya da hepsini birden silebilirsin. İndirilen dosya yalnızca senin cihazında oluşur, bize gelmez.</p>`],
    ["konum", "Konum", `<ul class="yalin-liste">
<li>Rota oluşturma haritası açılınca tarayıcın konum iznini sorar. İzin vermezsen konumun alınmaz; başlangıç noktanı kendin seçersin.</li>
<li>Diğer sayfalarda konumun yalnızca “Konumumu kullan” gibi bir düğmeye bastığında alınır.</li>
<li>Verdiğin izni istediğin zaman tarayıcından geri alabilirsin; <a href="${yol.haklar}#izinler">izin durumunu buradan gör</a>.</li>
<li>Ulaşım sayfasındaki öneri ve ana sayfadaki “Bana yakın” seçimi konumunu yalnızca tarayıcında kullanır, hiçbir yere göndermez.</li>
<li>Haritada yürüyüş yolunu konumundan başlatırsan, başlangıç noktasının ve ilk durağın enlem ve boylamı yol tarifi sunucusuna gider. Bunu ilk seferde ayrıca sorarız.</li>
</ul>`],
    ["hizmetler", "Kullandığımız hizmetler", `<ul class="yalin-liste">
<li><b>Harita:</b> rota oluşturma haritasının sokakları OpenFreeMap’ten (tiles.openfreemap.org), diğer sokak haritaları OpenStreetMap’ten (tile.openstreetmap.org), uydu görüntüsü Esri’den (server.arcgisonline.com) gelir. Harita açıldığında tarayıcın bu sunuculara bağlanır; IP adresin ve istediğin harita parçaları onlara görünür.</li>
${DEPO_ACIK ? `<li><b>Videolar ve üç boyutlu gezi:</b> büyük dosyalar ${new URL(DEPO).hostname} adresinden (Cloudflare) iner. Dosyayı gönderebilmek için o sunucu IP adresini görür; başka bir bilgi gitmez.</li>
` : ""}<li><b>Yürüyüş yolu:</b> Hazır rotaların yolu bu sitede saklıdır; onlar için başka bir yere sorulmaz. Kendi kurduğun rotada, sitede olmayan aralar FOSSGIS’in OpenStreetMap yol tarifi sunucusunda (routing.openstreetmap.de) hesaplanır. Oraya yalnızca o aradaki noktaların enlem ve boylamı gider.</li>
<li><b>Rotayı belge olarak indirme:</b> PDF dosyası tarayıcında oluşur, bize gelmez. Harita ve uydu görüntüsü için yukarıdaki harita sunucularına bağlanılır. Konumun belgeye yazılmaz.</li>
<li><b>Yayın:</b> site GitHub Pages üzerinde yayınlanır. GitHub, sunucu kayıtlarında IP adresini tutabilir.</li>
<li><b>Yazı tipleri</b> sitenin kendi adresinden gelir; başka bir yazı tipi hizmeti kullanılmaz.</li>
</ul>`],
    ...(AS_ACIK ? [["asistan", "Yapay zekâ asistanı", `<ul class="yalin-liste">
<li>“Rehbere sor” penceresine yazdığın soru, o sohbetteki son mesajlar ve sitenin ilgili bilgileri Google’ın Gemini hizmetine gönderilir; cevap oradan gelir. Pencereyi açmazsan hiçbir şey gönderilmez.</li>
${AS.ucretsiz ? "<li>Google, yazılanları hizmetini geliştirmek için kullanabilir ve görevlileri okuyabilir. Adını, telefonunu, sağlık bilgini ya da başka kişisel bilgini yazma.</li>" : "<li>Adını, telefonunu, sağlık bilgini ya da başka kişisel bilgini yazma.</li>"}
${AS.arama === "vikipedi" ? "<li>Tarih ve mimari sorularında yapay zekâ, sorundan çıkardığı arama sözcüklerini tarayıcın üzerinden Vikipedi’ye (tr.wikipedia.org) sorar; IP adresin Vikipedi’ye görünür.</li>\n" : ""}<li>Kötüye kullanımı önlemek için pencere açılınca Google reCAPTCHA çalışır; IP adresin ve tarayıcı bilgin Google’a görünür.</li>
<li>Konumun ve hesap bilgin gönderilmez. Sohbet bize gelmez; yalnızca bu sekmede tutulur, sekme kapanınca ya da “Yeni sohbet” deyince silinir.</li>
<li>Cevaplar yapay zekâ ile üretilir ve yanlış olabilir. Saat ve ücretleri ilgili kurumdan doğrula.</li>
</ul>`]] : []),
    ["iletisim-formu", "İletişim formu", `<ul class="yalin-liste">
<li><a href="${yol.iletisim}">İletişim</a> formunda yazdığın konu, mesaj ve istersen eklediğin ad, e-posta ve sayfa bilgisi “Gönder”e bastığında bize gelir. Göndermeden hiçbir şey iletilmez.</li>
<li>Haritada bir rotayı bitirince çıkan “Bu rota nasıldı?” yanıtın da, “Gönder”e dokunursan, aynı yere gider. Yanıta rotanın adı eklenir; adın ve konumun eklenmez.</li>
<li>Gönderiler sitenin WordPress.com hesabında (Automattic) saklanır. WordPress.com, istenmeyen iletileri ayıklamak için IP adresini ve tarayıcı bilgini de kaydeder.</li>
<li>Bu bilgiler yalnızca mesajını değerlendirmek ve istediysen sana dönmek için kullanılır. Silinmesini yine aynı formdan isteyebilirsin.</li>
</ul>`],
    ...(SAYAC_ACIK ? [["sayac", "Adsız sayaç", `<ul class="yalin-liste">
<li>Üç şey sayılır: açtığın sayfanın adresi, sonuç çıkmayan arama sözcüğü (yalnızca harf, en çok 40) ve haritada bitirdiğin rota ile “Bu rota nasıldı?” seçimin.</li>
<li>Seyr-i İstanbul’daki Akıcılık testinin sonucu yalnızca “Sonucu gönder” düğmesine basarsan gider: telefon mu bilgisayar mı olduğu, saniyedeki kare aralığı ve ayrıntı düzeyi.</li>
<li>Çerez konmaz. Adın, hesabın, konumun, kaydettiğin rotalar ve geldiğin site gönderilmez; iki ziyaretin aynı kişiye ait olduğu bilinmez.</li>
<li>Sayım GoatCounter hizmetinde (${SAYAC}.goatcounter.com) tutulur. Tarayıcın bu hizmete bağlanırken IP adresin ona görünür, kayda yazılmaz.</li>
<li>İstemezsen <a href="${yol.haklar}#izinler">buradan kapatabilirsin</a>. Tarayıcın izlenmek istemediğini bildiriyorsa zaten sayılmazsın.</li>
</ul>`]] : []),
    ["giris", "Hesap ve giriş", `<ul class="yalin-liste">
${FB_ACIK ? "<li><b>E-postayla üyelik:</b> e-posta adresin ve şifren Google’ın Firebase Authentication hizmetinde tutulur. Doğrulama ve şifre yenileme e-postalarını bu hizmet gönderir. Şifren bize görünmez; Firebase onu özet olarak saklar.</li>" : ""}
<li><b>WordPress.com ile giriş:</b> giriş WordPress.com’un kendi sayfasında yapılır. Bize yalnızca görünen adın ve kullanıcı adın gelir; e-posta adresin ve giriş anahtarı saklanmaz.</li>
<li><b>Bu cihazda hesap:</b> kullanıcı adın ve şifrenin özeti yalnızca bu tarayıcıda durur (yukarıda).</li>
</ul>
${ESITLE_ACIK ? `<p><b>Rotaların hesabında:</b> e-postayla üye olduysan kaydettiğin rotalar (adı, durakları, uzunluğu, kayıt günü, ziyaret süresi seçimlerin) Google’ın Firebase veritabanında hesabınla birlikte saklanır; yalnızca sen okuyabilirsin. Kendi konumundan başlattığın rotada başlangıç noktan gönderilmez. Eşitleme sürsün diye bu cihazda bir oturum anahtarı durur, çıkış yapınca silinir. Hesabını silince oradaki rotaların da silinir.</p>
<p>WordPress.com ile ya da bu cihazdaki eski hesapla girdiysen rotaların yalnızca bu cihazda kalır; Hesabım › Verilerin bölümünden dosya olarak taşıyabilirsin.</p>` : "<p>Hangi yolla girersen gir, kaydettiğin rotalar bu cihazda kalır; kendiliğinden başka cihaza taşınmaz. İstersen Hesabım › Verilerin bölümünden dosya olarak taşıyabilirsin.</p>"}`],
  ] });

const erisimSayfa = () => metinSayfa({ dosya: "erisilebilirlik/index.html", s: "erisim", baslik: "Erişilebilirlik", goz: "Erişilebilirlik beyanı",
  ozet: "Rehberin herkesçe kullanılabilmesini istiyoruz. Hedefimiz Web İçeriği Erişilebilirlik Yönergeleri (WCAG) 2.2’nin AA düzeyi; site bugün bu düzeye kısmen uyumlu.",
  bolumler: [
    ["yapilan", "Neler yapıldı", `<ul class="yalin-liste">
<li>Her sayfanın başında “İçeriğe geç” bağlantısı var; Tab tuşuna basınca görünür.</li>
<li>Menüler, düğmeler ve arama klavyeyle kullanılabilir. Odaklanan öğe kalın lacivert bir çerçeveyle belirir.</li>
<li>Yazı ve zemin renkleri en az 4,5:1 kontrast oranını sağlayacak şekilde seçildi.</li>
<li>Telefonda sayfalar tek sütuna iner, yazılar yakınlaştırılabilir.</li>
<li>Giriş yaptıktan sonra Hesabım › Okuma ve erişilebilirlik bölümünden yazıları büyütebilir (Büyük, Çok büyük) ve kontrastı yükseltebilirsin; seçim her sayfada geçerlidir. Giriş yapmadan da tarayıcının kendi yakınlaştırmasıyla yazılar büyür.</li>
<li>Cihazında “hareketi azalt” ayarı açıksa kayan ve beliren animasyonlar durur.</li>
<li>Haritadaki her durak, rota sayfalarında sırasıyla yazılı olarak da var.</li>
<li>Arama Türkçe harfleri ve şapkaları eşit sayar: “eyup” yazınca “Eyüp” bulunur.</li>
</ul>`],
    ["eksikler", "Bilinen eksikler", `<ul class="yalin-liste">
<li>Harita ekran okuyucuyla tam kullanılamıyor. Aynı bilgiler rota sayfalarındaki durak listelerinde var.</li>
<li>Bazı durakların konumu yaklaşık; bunlar “Konum yaklaşık” etiketiyle gösterilir.</li>
<li>Bağımsız bir erişilebilirlik denetimi henüz yapılmadı. Bu beyan kendi denemelerimize dayanıyor.</li>
</ul>`],
    ["nasil", "Nasıl denedik", `<p>Sayfalar telefon ve bilgisayar genişliğinde, klavyeyle ve hareketi azaltma ayarıyla denendi; renk kontrast oranları hesaplandı. Yeni bir bölüm eklendiğinde aynı denemeler tekrarlanır.</p>`],
  ] });

/* ——— Haklarım ve verilerim ———
   Ziyaretçinin kendi verisi üzerindeki denetimi: ne tutulduğunu görme, indirme, tek tek ya da hepsini silme, izinleri yönetme.
   Listeyi site.js bu tarayıcıdaki gerçek kayıtlardan çizer; sayfa hiçbir yere veri göndermez. Yeni bir kayıt türü eklenirse site.js içindeki VERI listesine de eklenir. */
const HAK = [
  ["bilgi", "Bilme", "Hangi verinin neden tutulduğunu öğrenirsin.", "#veri", "Listeyi gör"],
  ["indir", "Alma ve taşıma", "Rotalarını ve işaretlerini dosya olarak indirir, başka cihaza taşırsın.", "#veri", "Verilerimi indir"],
  ["trash", "Silme", "Kayıtlarını tek tek ya da hepsini birden silersin.", "#veri", "Silme seçenekleri"],
  ["loc", "İzni geri alma", "Konum iznini ve yol tarifi onayını istediğin zaman değiştirirsin.", "#izinler", "İzinlerim"],
  ["user", "Girişsiz kullanma", "Rotaları, haritayı ve yol tarifini hesap açmadan kullanırsın.", "#hesapsiz", "Neler girişsiz?"],
  ["kalkan", "Hesabını kapatma", "Hesabını kimseye yazmadan, kendin silersin.", "#hesap-sil", "Hesap işlemleri"],
];
const haklarSayfa = () => sayfa({ dosya: "haklarim/index.html", s: "haklar", id: "haklarim", baslik: "Haklarım ve verilerim", ozet: "Bu sitede senin hakkında ne tutulduğunu gör, indir, sil; izinlerini yönet.",
  bolumListe: [["#haklar", "Haklarım"], ["#veri", "Bu cihazdaki verilerim", "Gör, indir, sil"], ["#izinler", "İzinlerim", "Konum ve yol tarifi"], ["#hesapsiz", "Hesapsız ve hesapla"], ["#hesap-sil", "Hesabını kapatma"], ["#basvuru", "Yasal haklar ve başvuru"]],
  govde: `<div class="kap"><header class="sayfa-bas orta"><span class="goz">Kullanıcı hakları</span><h1>Haklarım ve verilerim</h1><p class="ozet">Verilerin sana aittir. Bu sayfada ne tutulduğunu görür, indirir ve silersin; bunun için hesap açman ya da birine yazman gerekmez.</p></header>
<section class="bolum orta" id="haklar" style="padding-top:clamp(18px,2.6vw,28px)"><h2 class="gizli">Haklarım</h2><div class="haklar">${HAK.map((h, i) => `<a class="hak" href="${h[3]}" data-g style="--i:${i % 3}"><span class="ayar-sim">${ic(h[0])}</span><b>${h[1]}</b><span>${h[2]}</span><em>${h[4]}</em></a>`).join("")}</div></section>
<section class="bolum orta" id="veri"><div class="bolum-bas"><span class="kicker">Bu cihaz</span><h2>Bu cihazdaki verilerim</h2><p>Liste şu an bu tarayıcıda kayıtlı olanı gösterir. Bu kayıtlar bize gelmez.</p></div>
<div class="kart ayar-liste" id="veri-liste"><noscript><p>Bu liste için tarayıcında JavaScript açık olmalı.</p></noscript></div>
<div class="dugmeler" style="margin-top:16px"><button class="btn koyu" type="button" data-hak="indir">${ic("indir")}Hepsini indir</button><button class="btn tehlike" type="button" data-hak="sil">${ic("trash")}Hepsini sil</button></div></section>
<section class="bolum orta" id="izinler"><div class="bolum-bas"><span class="kicker">İzinler</span><h2>İzinlerim</h2></div><div class="kart ayar-liste">${SAYAC_ACIK ? `
<div class="ayar-satir"><div class="ayar-y"><b>Adsız sayaç <span class="rozet" id="sayac-durum">Açık</span></b><small>Açılan sayfayı, sonuç çıkmayan aramayı ve bitirilen rotayı kimlik olmadan sayar. <a href="${yol.gizlilik}#sayac">Ayrıntı</a></small></div><div class="ayar-is"><button class="btn kucuk" type="button" id="sayac-dugme">Kapat</button></div></div>` : ""}
<div class="ayar-satir"><div class="ayar-y"><b>Konum izni <span class="rozet" id="izin-konum">Denetleniyor</span></b><small id="izin-konum-y">Konumun haritada yerini göstermek ve durakları sana göre sıralamak için kullanılır; saklanmaz.</small></div></div>
${ayarSatir(AYAR.harita.find((a) => a[0] === "zr.yol.izin"))}</div></section>
<section class="bolum orta" id="hesapsiz"><div class="bolum-bas"><span class="kicker">Kullanıcı durumu</span><h2>Hesapsız ve hesapla neler yapılır?</h2><p id="durum-yazi">Çoğu özellik için hesap gerekmez.</p></div>
<div class="kart"><table class="tablo durum-t"><thead><tr><th>Özellik</th><th>Hesapsız</th><th>Hesapla</th></tr></thead><tbody>${[["Güzergâhlar, saatler, ulaşım ve arama", 1], ["Haritada rota kurma ve yol tarifi", 1], ["Kurduğun rotayı bağlantıyla paylaşma", 1], ["“Ziyaret ettim” işaretleri", 1], ["Harita ve okuma ayarları", 0], ["Rotayı kaydetme", 1], ["Rozet rengi, desen ve çizgi seçimi", 0]].map((x) => `<tr><td>${x[0]}</td><td>${x[1] ? `<span class="var">${ic("check")}<span class="gizli">Var</span></span>` : '<span class="yok">Giriş gerekir</span>'}</td><td><span class="var">${ic("check")}<span class="gizli">Var</span></span></td></tr>`).join("")}</tbody></table></div></section>
<section class="bolum orta" id="hesap-sil"><div class="kart"><h2>Hesabını kapatma</h2><p>${FB_ACIK ? (ESITLE_ACIK ? "E-postayla açtığın hesabı silince hesabın ve hesabındaki rotalar Google Firebase’den, bu cihazdaki rotaların ve görünüm ayarların da bu cihazdan silinir. " : "E-postayla açtığın hesabı silince hesabın Google Firebase’den, rotaların ve görünüm ayarların bu cihazdan silinir. ") : ""}WordPress.com ile girdiysen buradaki kayıtların silinir; WordPress.com hesabın durur.</p><p class="ince">“Hepsini sil” düğmesi yalnızca bu cihazdaki kayıtları siler, çevrimiçi hesabı kapatmaz.</p><div class="dugmeler" style="margin-top:14px"><a class="btn" href="${yol.hesap}#guvenlik">${ic("kalkan")}Hesap ve güvenlik</a></div></div></section>
<section class="bolum orta" id="basvuru"><div class="kart"><h2>Yasal haklar ve başvuru</h2><p>6698 sayılı Kişisel Verilerin Korunması Kanunu’nun 11. maddesi, verinin işlenip işlenmediğini öğrenme, bilgi isteme, düzeltilmesini ve silinmesini isteme gibi haklar tanır.</p><p>Bu site için yazılı başvuru adresi henüz yayımlanmadı; yayımlanınca burada ve <a href="${yol.gizlilik}">Gizlilik</a> sayfasında yer alacak. O zamana kadar <a href="${yol.iletisim}">İletişim</a> formundan yazabilirsin. Yukarıdaki düğmeler başvuru gerektirmeden çalışır.</p></div></section>
</div>` });

/* ——— Yardım ———  Metinler sitenin bugünkü davranışını anlatır; bir düğmenin adı değişirse burası da değişir. */
const YARDIM = [
  ["harita", "Harita ve rota", [
    ["Az vaktim var, nereye gideyim?", `Güzergâhlar sayfasındaki <a href="${yol.guz}#kac-saat">Kaç saatin var?</a> bölümünde süreni seç. O saatte açık olduğunu bildiğimiz duraklardan kısa rotalar çıkar. Az yürümeyi ya da konumuna yakın olmasını da isteyebilirsin.`],
    ["Çocuklarla ya da bir grupla geziyorum, ne yapayım?", "Her rota sayfasındaki “Bu rotayı kolaylaştır” bölümünde az yürüyüşlü kısa hâli, çocuklar için üç soru, tek sayfalık öğretmen çıktısı ve gruba gönderilecek buluşma mesajı var."],
    ["Rotamı nasıl kurarım?", `<a href="${yol.olustur}">Rota oluştur</a> sayfasını aç. Üstteki kategorilerden birini seç, haritadaki işarete ya da listedeki “+” düğmesine dokunarak durak ekle. “Rotam” durakları sıralar, yürüyüş yolunu çizer; geniş ekranda sağda hep açık durur.`],
    ["Durakların sırasını nasıl değiştiririm?", "Satırın solundaki noktalı tutamaktan sürükle. Sürüklemek istemezsen satırın sağındaki üç noktaya dokun; yukarı, aşağı, sona al ve çıkar oradadır. Telefonda satırı sola kaydırmak da durağı çıkarır. Klavyede Alt ile ok tuşları taşır, Delete çıkarır, Ctrl+Z geri alır."],
    ["Kaçta nerede olacağımı görebilir miyim?", "Evet. “Rotam”da “Gün ve saat seç”e dokun. Her durağın tahmini varış saati çıkar; saat notu o güne ya da saate uymayan duraklar turuncu işaretlenir. Bir durakta kalacağın süreyi üç noktadan değiştirebilirsin."],
    ["Bazı aralar neden taşıtla görünüyor?", "1,5 kilometreden uzun aralar yürüyüş toplamına katılmaz ve toplu taşıma tarifi önerilir. Yürümek istersen o arayı aç, “Yürüyeceğim”e dokun."],
    ["Rotayı internetsiz kullanabilir miyim?", "“Rotam”da “Yazdır, indir, başka haritada aç” bölümünden “İnternetsiz kullanıma hazırla”ya dokun. Duraklar, bilgiler ve yol çizgisi internetsiz açılır; harita resmi internet ister. Yazıcıdan tek sayfa çıktı da alabilirsin."],
    ["Rotayı belge olarak indirebilir miyim?", "Evet. Hazır bir güzergâhın sayfasında “Belge olarak indir (PDF)”, kendi rotanda “Rotam”daki “Belge indir (PDF)” düğmesine dokun. 3-4 sayfalık belgede rotanın haritası, istersen uydu görüntüsü, ulaşım ve duraklar bulunur. Belge senin cihazında oluşur; konumun içine yazılmaz."],
    ["Haritada bir durağı nasıl bulurum?", "“Keşfet” sekmesinin başındaki arama kutusuna durağın ya da semtin adını yaz. “eyup” yazman “Eyüp” sonucunu bulur."],
    ["Haritadaki sayılı daireler ne?", "Birbirine yakın durakların toplandığı kümelerdir; sayı kaç durak olduğunu gösterir. Dokununca harita yaklaşır ve duraklar ayrılır."],
    ["Yanlışlıkla sildim, geri alabilir miyim?", "Evet. Bir durağı, rotayı ya da ziyaret işaretini sildiğinde birkaç saniye “Geri al” düğmesi görünür."],
    ["Yürüyüş yolu neden kesik çizgi?", "Yol tarifi sunucusuna o an ulaşılamamıştır. Kesik çizgi durakları kuş uçuşu birleştirir, mesafe de tahminidir. İnternetini denetleyip yeniden dene."],
  ]],
  ["konum", "Konum", [
    ["Konumum neden bulunamıyor?", "Tarayıcın izin vermemiş ya da cihazının konum servisi kapalı olabilir. Adres çubuğundaki kilit ya da ayar simgesinden bu site için konuma izin ver, sonra haritadaki konum düğmesine dokun."],
    ["Konumumu vermek zorunda mıyım?", "Hayır. Başlangıç noktasını haritadan ya da hazır noktalardan seçebilirsin."],
  ]],
  ["kayit", "Kaydetme ve paylaşma", [
    ["Rotamı nasıl kaydederim?", `“Rotam”da rotaya bir ad verip “Kaydet”e dokun; giriş gerekmez. Kaydettiklerin <a href="${yol.rotalarim}">Rotalarım</a> sayfasında ve bu cihazda durur.${ESITLE_ACIK ? " E-postayla üye olduysan hesabına da kaydedilir; başka cihazda giriş yapınca orada da çıkar." : ""}`],
    ["Rotamı başkasına nasıl gönderirim?", "“Rotam” sekmesindeki “Paylaş” düğmesi bir bağlantı oluşturur, “Telefona gönder” karekod açar. Bağlantıda yalnızca duraklar vardır; konumun ve adın yer almaz."],
    ["Rotalarımı başka telefona nasıl taşırım?", `<a href="${yol.haklar}#veri">Haklarım ve verilerim</a> sayfasından dosyayı indir; öbür cihazda giriş yapıp <a href="${yol.hesap}#veriler">Hesabım › Verilerin</a> bölümünden geri yükle.`],
    ["“Ziyaret ettim” ne işe yarar?", `Gittiğin durakları işaretler. Haritada ve rota sayfasında işaretli görünür; toplamı <a href="${yol.rotalarim}#defter">Ziyaret defterinde</a> izlersin.`],
  ]],
  ["bilgi-dogru", "Bilgilerin doğruluğu", [
    ["Saatler ve ücretler güncel mi?", `Durakların saat ve ücretleri son olarak ${DURAK.tarihYaz(EK.kontrol)} tarihinde kontrol edildi, ulaşım ücretleri ${esc(IC.ucret.tarih)}. Kaynağı ve kontrol günü her durağın sayfasında yazar. Değişebilir; yola çıkmadan önce ziyaret edeceğin yerin kendi kanalından doğrula.`],
    ["“Saat bilgisi yok, gitmeden sor” ne demek?", `O durağın saatini güvenilir bir kaynakta bulamadık, uydurmak yerine böyle yazdık. Biliyorsan <a href="${yol.iletisim}">İletişim</a> sayfasından yaz.`],
    ["Yakında tuvalet var mı?", "Durağın sayfasındaki “Kolaylıklar” bölümünde en yakın tuvalet, çeşme ve bank yazar. Bu kayıtlar OpenStreetMap’tendir; kapalı ya da taşınmış olabilir."],
    ["Otopark var mı?", `Sitede otopark bilgisi yok. Durakların çoğu tramvay, metro ya da Marmaray’a yürüme mesafesindedir; <a href="${yol.ulasim}">Ulaşım</a> sayfasından bakabilirsin.`],
    ["Bilgiler nereden geliyor?", `<a href="${yol.hakkimizda}">Hakkımızda ve kaynaklar</a> sayfasında hepsi yazar.`],
    ["“Konum yaklaşık” ne demek?", "O durağın yeri kesinleştirilememiştir; işaret yakın çevreyi gösterir."],
    ["Yabancı misafirim var, sitenin İngilizcesi var mı?", `Üç rotanın İngilizcesi var: <a href="${KOK}en/" hreflang="en">English</a>. Duraklar, harita, saatler ve ücretler Türkçe sayfayla aynı yerden gelir.`],
  ]],
];
const yardimSayfa = () => sayfa({ dosya: "yardim/index.html", s: "yardim", id: "yardim", baslik: "Yardım", ozet: "Haritayı kullanma, rota kurma, konum, kaydetme ve paylaşma: sık sorulanlar ve kısa cevapları.",
  bolumListe: YARDIM.map((b) => ["#" + b[0], b[1], b[2].length + " soru"]),
  govde: `<div class="kap"><header class="sayfa-bas orta"><span class="goz">Yardım merkezi</span><h1>Nasıl yardımcı olalım?</h1><p class="ozet">Sık sorulanların kısa cevapları. Aradığın yer ya da bilgi için sitede arama da yapabilirsin.</p>
<div class="dugmeler" style="margin-top:16px"><button class="btn koyu ara-ac2" type="button" data-ara-ac>${ic("ara")}Sitede ara</button><a class="btn" href="${yol.olustur}">${ic("rota")}Haritayı aç</a></div></header>
<ol class="uc-adim orta yardim-adim"><li><span><b>Seç</b>Kategori seç ya da durağı ara.</span></li><li><span><b>Kur</b>Durak ekle; yol sokaklardan çizilsin.</span></li><li><span><b>Yürü</b>“Rotayı başlat” de, sesli tarifi izle.</span></li></ol>
<div class="metin orta">${YARDIM.map((b) => `<section id="${b[0]}" class="sss"><h2>${b[1]}</h2><div class="kart">${b[2].map((x) => `<details class="katla"><summary>${ic("fwd")}${x[0]}</summary><p>${x[1]}</p></details>`).join("")}</div></section>`).join("\n")}
<section class="kart yaz-bize"><div><h2>Cevabını bulamadın mı?</h2><p>Yaşadığın sorunu ya da önerini bize yaz.</p></div><a class="btn koyu" href="${yol.iletisim}">${ic("balon")}İletişim formu</a></section></div></div>` });

/* ——— İletişim ———
   Form WordPress.com'daki "İletişim Formu" sayfasına (Jetpack formu) gönderilir; gönderiler orada Form gönderileri bölümüne düşer.
   Gönderim görünmez bir çerçevede yapılır. WordPress kaydı kabul edince çerçeveyi /iletisim/alindi/ adresine yönlendirir, o sayfa da
   "alındı" haberini verir; haber gelmezse ziyaretçiye gönderildi denmez, yazdıkları formda kalır (site/site.js, iletisim()).
   Alan adları ve gizli alanlar WordPress'teki sayfanın kaynağından alınır; o sayfadaki form değişirse burası da güncellenir. */
const FORM = IC.iletisim;
const iletisimSayfa = () => sayfa({ dosya: "iletisim/index.html", s: "iletisim", id: "iletisim", baslik: "İletişim", ozet: "Ziyaret Rehberim’e istek, öneri ve şikâyetini yaz; yaşadığın sorunu ya da eksik bulduğun bilgiyi bildir.",
  govde: `<div class="kap"><header class="sayfa-bas orta"><span class="goz">Bize yaz</span><h1>İletişim</h1><p class="ozet">İsteğini, önerini ya da şikâyetini yaz. Yanlış bir bilgi gördüysen veya sitede bir sorun yaşadıysan onu da buradan anlatabilirsin.</p></header>
<section class="bolum orta" style="padding-top:clamp(18px,2.6vw,28px)"><div class="kart" id="iletisim-kutu">
<form class="form" id="iletisim-form" method="post" action="${esc(FORM.adres)}" accept-charset="utf-8">
${Object.entries(FORM.gizli).map(([k, v]) => `<input type="hidden" name="${esc(k)}" value="${esc(v)}">`).join("")}
<fieldset class="konu"><legend>Konu</legend><div class="konu-sec">${FORM.konular.map((k, i) => `<label><input type="radio" name="${FORM.alan.konu}" value="${esc(k)}"${i ? "" : " required"}><span>${esc(k)}</span></label>`).join("")}</div></fieldset>
<div class="alan"><label for="i-mesaj">Mesajın</label><textarea id="i-mesaj" name="${FORM.alan.mesaj}" rows="7" maxlength="4000" required aria-describedby="i-mesaj-y"></textarea><small id="i-mesaj-y">Sorun bildiriyorsan ne yaptığını, ne olduğunu ve hangi telefonu ya da bilgisayarı kullandığını yazman işimizi kolaylaştırır.</small></div>
<div class="alan"><label for="i-yer">İlgili sayfa ya da durak <i>isteğe bağlı</i></label><input id="i-yer" name="${FORM.alan.yer}" maxlength="160" autocomplete="off"></div>
<div class="alan-iki"><div class="alan"><label for="i-ad">Adın <i>isteğe bağlı</i></label><input id="i-ad" name="${FORM.alan.ad}" maxlength="80" autocomplete="name"></div>
<div class="alan"><label for="i-eposta">E-posta adresin <i>isteğe bağlı</i></label><input id="i-eposta" name="${FORM.alan.eposta}" type="email" inputmode="email" maxlength="120" autocomplete="email" autocapitalize="none" spellcheck="false" aria-describedby="i-eposta-y"><small id="i-eposta-y">Cevap beklersen yaz.</small></div></div>
<div class="hata" role="alert" hidden></div>
<div class="dugmeler"><button class="btn koyu" type="submit">Gönder</button></div>
<p class="ince">Yazdıkların WordPress.com’daki hesabımızda saklanır. Ayrıntı: <a href="${yol.gizlilik}#iletisim-formu">Gizlilik</a>.</p>
</form></div></section></div>` });
const alindiSayfa = () => sayfa({ gizli: true, dosya: "iletisim/alindi/index.html", s: "iletisim", id: "alindi", baslik: "Mesajın alındı", ozet: "İletişim formu gönderildi.",
  onBetik: `if(window.parent!==window)try{window.parent.postMessage("zr-iletisim-alindi",location.origin)}catch(e){}`,
  govde: `<div class="kap"><header class="sayfa-bas dar"><span class="goz">İletişim</span><h1>Mesajın alındı</h1><p class="ozet">Yazdığın için teşekkürler.</p></header>
<section class="bolum dar" style="padding-top:clamp(18px,2.6vw,28px)"><div class="dugmeler"><a class="btn koyu" href="${yol.ana}">${ic("ev")}Ana sayfa</a><a class="btn" href="${yol.iletisim}">Yeni mesaj yaz</a></div></section></div>` });

/* ——— Bulunamayan adresler (GitHub Pages olmayan her adreste 404.html dosyasını gösterir) ———
   Önizleme adresleri (/yeni/…), eski WordPress "Hakkında" sayfası ve WordPress paneli adresleri doğru yere yönlenir; kalanı için kısa bir yol gösterici çıkar. */
const yokSayfa = () => sayfa({ gizli: true, dosya: "404.html", s: "", id: "yok", baslik: "Sayfa bulunamadı", ozet: "Aradığın sayfa burada değil.",
  onBetik: `(function(){var l=location,p=l.pathname,e=l.search+l.hash;if(p==="/yeni"||p.indexOf("/yeni/")===0){l.replace((p.slice(5)||"/")+e);return}var q=p.replace(/\\/+$/,"");if(q==="/hakkinda"||q==="/kaynaklar")l.replace("${yol.hakkimizda}");else if(q==="/anasayfa"||q==="/index.php")l.replace("${yol.ana}");else if(q==="/harita.html"||q==="/rota")l.replace("${yol.olustur}"+l.hash);else if(q.indexOf("/wp-admin")===0||q==="/wp-login.php")l.replace("https://wordpress.com/home/${ALAN}")})();`,
  govde: `<div class="kap"><header class="sayfa-bas dar">${zLogo("yok", "oynat buyuk")}<span class="goz">404</span><h1>Sayfa bulunamadı</h1><p class="ozet">Aradığın sayfa taşınmış ya da hiç olmamış olabilir. Aşağıdan devam edebilirsin.</p></header>
<section class="bolum dar" style="padding-top:clamp(18px,2.6vw,28px)"><div class="dugmeler"><a class="btn altin" href="${yol.ana}">${ic("ev")}Ana sayfa</a><a class="btn" href="${yol.guz}">${ic("pin")}Güzergâhlar</a><a class="btn" href="${yol.olustur}">${ic("rota")}Rota oluştur</a></div></section></div>` });

/* ——— Dosyalar ——— */
for (const k of KLASOR) io.sil(k);
const LF = "kaynak/vendor/leaflet/";
// İndirilen rota belgesinin (kaynak/belge.js) verisi. jspdf ve maplibre: dosya sürümleri; maplibre, kaynak/build.js içindeki MAPLIBRE ile aynı olmalı.
const BELGE_V = { jspdf: "4.2.1", maplibre: "5.24.2", ag: IC.ulasim.ag, ucret: IC.ucret.kart, tarih: IC.ucret.tarih, sefer: IC.ulasim.sefer,
  rota: Object.fromEntries(ROTALAR.map((r) => [r.id, { no: r.no, kicker: r.kicker, lede: r.lede, how: r.m.how, tip: r.m.tip, varis: IC.ulasim.varis[r.id], k: r.duraklar.map((d) => d.k).join() }])),
  durak: Object.fromEntries(ROTALAR.flatMap((r) => r.duraklar.map((d) => [d.k, { ad: d.ad, hon: d.hon, tur: d.tur, yer: d.yer, acik: d.acik, saat: d.b.kisa, yak: d.yak, p: [d.lat, d.lng] }]))) };
const dosyalar = {
  "site.css": oku("site/site.css") + "\n" + ZEMIN_CSS,
  "site.js": `/* Ziyaret Rehberim · sayfa betiği. kaynak/plan.js, site/simdi.js, site/ara.js, site/duy.js ve site/site.js dosyalarından üretilir. */\nconst ZR_YER = ${JSON.stringify({ kok: KOK, harita: HARITA, asUcretsiz: AS.ucretsiz, ...yol })};\nconst ZR_KALKAN = ${JSON.stringify(D.KALKAN)};\nconst ZR_IC = ${JSON.stringify(Object.fromEntries(JS_SIMGE.map((k) => [k, ICON[k]])))};\n` + `const ZR_DUY = ${JSON.stringify({ sayac: SAYAC, form: IC.iletisim })};\n` + oku("kaynak/plan.js") + "\n" + oku("site/simdi.js") + "\n" + oku("site/ara.js") + "\n" + oku("site/duy.js") + "\n" + oku("site/site.js"),
  "yol.js": `globalThis.ZR_YOL_SAKLI = "${KOK}a/yuruyus.json?v=${YURU.surum}";\n` + oku("kaynak/yol.js"),
  "yuruyus.json": oku("site/yuruyus.json"), // hazır rotaların yürüyüş yolu (kaynak/yuru-yol.py)
  "ulasim.js": oku("site/ulasim.js"),
  "ramazan-sayfa.js": oku("site/ramazan-sayfa.js"),
  "en-sayfa.js": oku("site/en-sayfa.js"),
  "hesap.js": oku("kaynak/hesap.js") + (ESITLE_ACIK ? `\n;globalThis.ZR_ESITLE_AYAR = ${JSON.stringify({ proje: AS.projectId, api: oku("kaynak/hesap.js").match(/const FB_API = "([^"]*)"/)[1] })};\n` + oku("kaynak/esitle.js") : ""),
  // Rotayı PDF belge yapan araç; yalnızca düğmeye basılınca yüklenir. Harita biçimini gl.js'ten, karekodu qr.js'ten alır.
  "belge.js": `globalThis.ZR_BELGE_V = ${JSON.stringify(BELGE_V).replace(/</g, "\\u003c")};\n` + oku("kaynak/gl.js").replace(/^if \(globalThis\.maplibregl\).*$/m, "") + "\n" + oku("kaynak/qr.js") + "\n" + oku("kaynak/belge.js"),
  "leaflet.js": "/* Leaflet 1.9.4 · BSD-2-Clause · (c) Volodymyr Agafonkin */\n" + oku(LF + "leaflet.js").replace(/\/\/# sourceMappingURL=.*$/m, ""),
  "leaflet.css": "/* Leaflet 1.9.4 · BSD-2-Clause · (c) Volodymyr Agafonkin */\n" + oku(LF + "leaflet.css").split("\n").filter((l) => !l.includes("url(")).join("\n"),
};
/* Sitede yayınlanan metinler, konu konu: hem site içi arama (a/ara.json) hem asistan (a/asistan.json) kullanır.
   Yalnızca ziyaretçinin sitede de görebildiği bilgi girer; panelde bekleyen notlar (veri/rehber.json) girmez. */
const duz = (h) => String(h || "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const rotaMetni = (r) => duz(`${r.lede} ${r.m.about.join(" ")} Başlangıç: ${r.m.how.start} Yol boyunca: ${r.m.how.along} Dönüş: ${r.m.how.back} ${r.m.tip.join(" ")}`);
const BILGI = [];
{
  const ekle = (ad, u, metin, aramada = true) => BILGI.push({ ad: duz(ad), u, metin: duz(metin), aramada }), U = IC.ucret, T = IC.ulasim;
  ekle("Ulaşım ücretleri ve İstanbulkart", yol.ucret, `${U.kart.map((x) => x.join(": ")).join("; ")}. ${U.kartNot} ${U.kartIpucu.map((x) => x.join(": ")).join(" ")}`);
  ekle("Türbe ziyaret saatleri", yol.ucret, `${U.turbe.map((t) => `${t[0]} türbeler (yaz; kış): ${t[1].map((x) => `${x[0]} ${x[1]}; ${x[2]}`).join(" · ")}.`).join(" ")} ${U.turbeNot} ${U.dip}`);
  ekle("Müze saatleri ve ücretleri", yol.ucret, `Sıra: müze, kapalı gün, saat, yerli ücreti, yabancı ücreti. ${U.muze.map((x) => x.join(" | ")).join("; ")}. ${U.muzeIpucu.map((x) => x.join(": ")).join(" ")} ${U.dip}`);
  for (const h of T.hatlar) ekle(`${h.kod} ${h.ad}`, yol.ulasim, `${h.acik} Duraklar: ${h.duraklar.map((x) => x.filter(Boolean).join(": ")).join("; ")}`);
  ekle("Otobüs hatları", yol.ulasim, T.otobus.map((x) => x.join(", ")).join("; "));
  ekle("Toplu taşıma sefer saatleri ve aktarma", yol.ulasim, `${T.sefer.map((x) => x.join(": ")).join("; ")}. ${T.seferNot} ${T.aktarma}`);
  ekle("Havalimanından ulaşım", yol.ulasim, T.hava.metin);
  for (const a of IC.adab.gruplar) ekle("Ziyaret âdâbı: " + a.baslik, yol.adab, a.maddeler.map((x) => `${x[1]}: ${x[2]}`).join(" "));
  for (const b of YARDIM) for (const x of b[2]) ekle(x[0], yol.yardim + "#" + b[0], x[1]);
  { const x = RAMAZAN.asistan(); ekle(x[0], x[2], x[1]); }
  for (const x of IC.asistan) ekle(x[0], x[2], x[1], false); // bu bilgi bağlantıdaki sayfada yazmaz; yalnızca asistan kullanır
  for (const x of BUGUNDE.bilgi()) ekle(x[0], x[1], x[2]);
  ekle("Kaç saatin var?", yol.guz + "#kac-saat", "Güzergâhlar sayfasında kaç saatin olduğunu (1, 2, 3 ya da 5) seçersin; o saatte, bugün açık olduğu bilinen duraklardan kısa rotalar önerilir. Az yürüyüşlü ya da konumuna yakın öneri istenebilir.", false);
  ekle("Seyr-i İstanbul", yol.seyir, "Üç boyutlu Boğaz gezisi: tarayıcıda martı ya da kaptan olarak İstanbul Boğazı gezilir.", false);
  ekle("İletişim", yol.iletisim, "İstek, öneri, şikâyet ve hata bildirimi için form.", false);
}
/* Asistanın bilgisi: aynı metinler rotalar ve duraklarla birlikte numaralanır, asistan soruya uyanları seçip Gemini'ye verir. */
if (AS_ACIK) {
  const parca = [], ekle = (ad, u, metin) => parca.push({ id: parca.length + 1, ad: duz(ad), u, metin: duz(metin) });
  for (const r of ROTALAR) {
    ekle(`Rota ${r.no}: ${r.name}`, r.yol, `${r.duraklar.length} durak, ${r.km}, ${r.sure}. ${rotaMetni(r)} Duraklar sırayla: ${r.duraklar.map((d) => d.ad).join(", ")}.`);
    for (const d of r.duraklar) ekle(d.ad, d.b.u, `Rota ${r.no} (${r.name}), ${d.n}. durak. ${[d.tur, d.yer, d.acik, "Ziyaret: " + d.b.kisa, d.b.ek, "Son kontrol: " + DURAK.tarihYaz(d.b.kontrol), d.yak && "Haritadaki konumu yaklaşıktır"].filter(Boolean).join(". ")}`);
    for (const d of r.duraklar) if (YAZILAR.durak[d.k]) ekle(`${d.ad}: tarihi, mimarisi, hikâyesi`, d.b.u + "#hikaye", DURAK.yaziMetni(YAZILAR.durak[d.k]));
  }
  for (const b of BILGI) ekle(b.ad, b.u, b.metin);
  const ozetM = ROTALAR.map((r) => `Rota ${r.no} ${r.name} (${r.duraklar.length} durak, ${r.km}, ${r.sure}): ${r.duraklar.map((d) => [d.ad, d.yer, d.saat].filter(Boolean).join(" · ")).join("; ")}`).join("\n");
  io.yaz("a/asistan.json", JSON.stringify({ ozet: duz(ozetM.replace(/\n/g, " ¶ ")).replace(/ ¶ /g, "\n"), parca }));
  io.kopya("kaynak/vendor/firebase/firebase-ai.mjs", "a/firebase-ai.mjs");
  dosyalar["asistan.js"] = `const ZR_AS = ${JSON.stringify({ ...AS, apiKey: oku("kaynak/hesap.js").match(/const FB_API = "([^"]*)"/)[1], sdk: KOK + "a/firebase-ai.mjs?v=13.5.1", gizlilik: yol.gizlilik, ucret: yol.ucret, ic: { spark: ICON.spark, x: ICON.x, fwd: ICON.fwd },
    ornek: ["Eyüp Sultan’a nasıl giderim?", "Pazartesi hangi türbeler kapalı?", "Yarım günde hangi rotayı gezebilirim?"] })};\n` + oku("site/asistan.js");
}
SURUM = ozet8(Object.values(dosyalar).join("\n"));
for (const [ad, ic2] of Object.entries(dosyalar)) io.yaz("a/" + ad, ic2);
// Yazı tipleri (SIL Open Font License 1.1; lisans metinleri kaynak/vendor/yazi/ içinde). Site ve harita uygulaması aynı iki dosyayı kullanır.
for (const ad of [...YAZI, "belge-inter-400.ttf", "belge-inter-650.ttf", "belge-jakarta-800.ttf"]) io.kopya("kaynak/vendor/yazi/" + ad, "a/" + ad);
io.kopya("kaynak/vendor/jspdf/jspdf.umd.min.js", "a/jspdf.js");
/* Yönetim paneli (/yonetim/). Tek başına bir araç sayfasıdır, arama motorlarına kapalıdır; kendi dosyaları site sürüm damgasına katılmaz.
   İçerik güvenlik kuralı sayfanın yalnızca bu siteye ve api.github.com adresine bağlanmasına izin verir (GitHub anahtarı başka yere gidemez).
   'unsafe-eval' gerekir: panel, yayınlarken site/build.js ve kaynak/build.js betiklerini tarayıcıda çalıştırır. */
const YON = { "yonetim.js": `globalThis.ZR_YONETIM = ${JSON.stringify({ depo: DEPO_AD, dallar: DALLAR, bildirim: new URL("/wp-admin/edit.php?post_type=feedback", IC.iletisim.adres).href, sayac: SAYAC_ACIK ? `https://${SAYAC}.goatcounter.com` : "" })};\n` + oku("site/yonetim.js"), "yonetim.css": oku("site/yonetim.css"), "veri-yaz.js": oku("site/veri-yaz.js") };
const YSUR = ozet8(Object.values(YON).join("\n"));
for (const [ad, ic2] of Object.entries(YON)) io.yaz("a/" + ad, ic2);
io.yaz("yonetim/index.html", `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self' 'unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: https://server.arcgisonline.com https://tile.openstreetmap.org; connect-src 'self' https://api.github.com; base-uri 'none'; form-action 'none'">
<title>Yönetim · Ziyaret Rehberim</title>
<meta name="theme-color" content="#12223F">
<link rel="icon" href="${GORSEL}zr-z.svg?s=2" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400..700&family=Plus+Jakarta+Sans:wght@500..800&display=swap">
<link rel="stylesheet" href="${KOK}a/leaflet.css?v=${LEAFLET}">
<link rel="stylesheet" href="${KOK}a/yonetim.css?v=${YSUR}">
</head>
<body>
<div id="kok"><noscript><p style="padding:24px">Yönetim paneli için tarayıcıda JavaScript açık olmalı.</p></noscript></div>
<script src="${KOK}a/leaflet.js?v=${LEAFLET}"></script>
<script src="${KOK}a/veri-yaz.js?v=${YSUR}"></script>
<script src="${KOK}a/yonetim.js?v=${YSUR}"></script>
</body>
</html>
`);
const boy = [anaSayfa(), olusturSayfa(), guzSayfa(), ...GRUPLAR.map(grupSayfa), ...ROTALAR.map(rotaSayfa), ...durakSayfalari(), seyirSayfa(), ulasimSayfa(), ucretSayfa(), adabSayfa(), EKLER.hakkimizdaSayfa(), RAMAZAN.ramazanSayfa(), BUGUNDE.tarihteSayfa(), ...INGILIZCE.sayfalar(), ...ROTALAR.map(EKLER.ogretmenSayfa), gizlilikSayfa(), erisimSayfa(), haklarSayfa(), yardimSayfa(), iletisimSayfa(), alindiSayfa(), hesapSayfa(), rotalarimSayfa(), yokSayfa()];
io.yaz("a/simdi.json", JSON.stringify(EKLER.simdiVeri()));
io.yaz("a/bugun.json", BUGUNDE.veri); for (const k of BUGUNDE.cizimler) for (const f of [k, "k/" + k]) io.kopya(`kaynak/cizim/svg/${f}.svg`, `a/cizim/${f}.svg`);
ARA_S.push(["Kaç saatin var?", "Bugün açık duraklardan 1 saat, 2 saat, 3 saat ya da yarım gün (5 saat) süren kısa rotalar", yol.guz + "#kac-saat"]);
// Arama dizini: rotalar, duraklar, sayfa ve bölüm adları (s), konu konu sayfa metinleri (p) ve eş anlamlılar (es).
io.yaz("a/ara.json", JSON.stringify({
  r: ROTALAR.map((r) => [r.id, r.no, r.name, r.yol, r.kicker, r.duraklar.length, rotaMetni(r)]),
  d: ROTALAR.flatMap((r, ri) => r.duraklar.map((d) => [ri, d.n, d.ad, d.hon || "", d.tur || "", d.yer || "", [d.acik, d.b.kisa, d.b.ek, DURAK.yaziMetni(YAZILAR.durak[d.k])].filter(Boolean).join(" "), d.b.s, ...(d.b.bil ? [d.b.bil] : [])])),
  s: ARA_S, p: BILGI.filter((b) => b.aramada).map((b) => [b.ad, b.u, b.metin]), es: IC.araEs }));
io.yaz("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${HARITA_SAYFALARI.map((u) => `<url><loc>${u}</loc><lastmod>${BUGUN}</lastmod></url>`).join("\n")}\n</urlset>\n`);
/* İnternetsiz kullanım: açılan sayfalar ve sitenin kendi betikleri tarayıcıda bir kopya bırakır. Sayfalarda her zaman önce internete bakılır,
   kopya yalnızca bağlantı yoksa açılır; böylece panelden yapılan yayın hemen görünür. Yönetim paneli ve başka sitelerin dosyaları (harita karoları,
   yol sunucusu) hiç ele alınmaz. Geri almak için bu dosyanın yerine kendini kaldıran boş bir sw.js yayımlanır. */
io.yaz("sw.js", `const D="zr-1";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",(e)=>e.waitUntil(caches.keys().then((l)=>Promise.all(l.filter((k)=>k.startsWith("zr-")&&k!==D).map((k)=>caches.delete(k)))).then(()=>self.clients.claim())));
const koy=async(k,y)=>{const c=await caches.open(D),u=new URL(k,self.location.origin);if(u.search)for(const o of await c.keys()){const p=new URL(o.url);if(p.pathname===u.pathname&&p.search!==u.search)await c.delete(o)}await c.put(u.href,y)};
const yok=()=>new Response('<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>İnternet yok</title><body style="font:17px/1.5 system-ui;padding:12vh 24px;text-align:center;color:#12305E"><b>İnternet bağlantın yok</b><p>Bu sayfa daha önce açılmamış. Hazırladığın rota için <a href="/harita/">haritayı aç</a>.</p>',{status:503,headers:{"Content-Type":"text/html; charset=utf-8"}});
self.addEventListener("fetch",(e)=>{const r=e.request,u=new URL(r.url);
if(r.method!=="GET"||u.origin!==self.location.origin||u.pathname.startsWith("/yonetim/")||u.pathname==="/a/yonetim.js"||u.pathname==="/a/yonetim.css"||r.headers.has("range"))return;
if(r.mode==="navigate"){e.respondWith(fetch(r).then((y)=>{if(y.ok&&!y.redirected)e.waitUntil(koy(u.pathname,y.clone()).catch(()=>{}));return y},async()=>(await caches.match(u.origin+u.pathname))||yok()));return}
if(!/^\\/(a|bogaz|harita|kaynak\\/vendor\\/maplibre)\\//.test(u.pathname)&&!u.pathname.startsWith("/onizleme/zr-z"))return;
if(u.search.startsWith("?v="))e.respondWith(caches.match(r.url).then((v)=>v||fetch(r).then((y)=>{if(y.ok)e.waitUntil(koy(r.url,y.clone()).catch(()=>{}));return y})));
else e.respondWith(fetch(r).then((y)=>{if(y.ok)e.waitUntil(koy(r.url,y.clone()).catch(()=>{}));return y},async()=>(await caches.match(r.url))||Response.error()))});
`);
io.yaz("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${TAM}${KOK}sitemap.xml\n`);
return `${boy.length} sayfa, ${Math.round(boy.reduce((a, b) => a + b, 0) / 1024)} KB · sürüm ${SURUM} · taşıt geçişleri ${ROTALAR.map((r) => r.id + ":" + r.tasit.length).join(" ")}${INGILIZCE.eski().length ? "\nİngilizcesi yenilenecek (site/en.json): " + INGILIZCE.eski().join(" · ") : ""}`;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = ZR_DERLE_SITE;
  if (require.main === module) console.log("ok", ZR_DERLE_SITE(require("./io.js")));
}
