// Parçaları tek sayfada birleştirir:
//  dist/ziyaret-rehberim-haritasi.html  → yayın parçası (şematik harita; önizleme ortamı dış harita görseli yükleyemediği için)
//  dist/gercek-harita.html              → gerçek haritalı tam belge (Leaflet gömülü; sokak haritası + uydu görüntüsü)
//  dist/sematik.html                    → şematik haritalı tam belge (yalnızca deneme için)
//  dist/index.html                      → web adresinde yayınlanan sürüm (gerçek harita; betik ve stil ayrı dosyada: harita/app.js, harita/app.css)
//  Depo düzeninde (üst klasörde .nojekyll varsa) dist/index.html ayrıca depoda harita/index.html olarak yazılır
//  (sitede /harita/ adresi; kökteki index.html sitenin ana sayfasıdır ve site/build.js tarafından üretilir).
//  Dosya işlemleri "io" üzerinden yapılır (Node'da site/io.js). Aynı betik yönetici panelinde tarayıcıda da çalışır.
function ZR_DERLE_HARITA(io) {
const rd = (f) => io.oku("kaynak/" + f);
const LF = "kaynak/vendor/leaflet/";
const fonts = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400..700&family=Plus+Jakarta+Sans:wght@500..800&display=swap">';
// Gerçek haritalı sürümlerde, betik çalışmadan önce görünen varsayılan metinler şematik çizimden söz etmesin.
const SITE = "https://ziyaretrehberim.com/";
// Sitenin (site/ klasöründen üretilir) bu alan adındaki yolu. Hesap, "Rotalarım" ve rota sayfası bağlantıları buraya gider.
const SITE_YOL = "/";
// Yayın sürümünde yazı tipleri sitenin kendi adresinden gelir (site/build.js kaynak/vendor/yazi/ içindekileri /a/ altına kopyalar).
const YAZI = '<link rel="preload" href="' + SITE_YOL + 'a/inter.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="' + SITE_YOL + 'a/plus-jakarta-sans.woff2" as="font" type="font/woff2" crossorigin>'
  + '<style>@font-face{font-family:"Inter";font-style:normal;font-weight:100 900;font-display:optional;src:url("' + SITE_YOL + 'a/inter.woff2") format("woff2")}@font-face{font-family:"Plus Jakarta Sans";font-style:normal;font-weight:200 800;font-display:optional;src:url("' + SITE_YOL + 'a/plus-jakarta-sans.woff2") format("woff2")}</style>';
// web sürümünde site bağlantıları aynı alan adına görelidir ve gömülü görünümde üst pencerede açılır.
const realBody = (h, web) => h
  .replace('<span class="brand">Ziyaret Rehberim</span>', `<a class="brand" href="${web ? SITE_YOL : SITE}"${web ? ' target="_top"' : ""} title="Ziyaret Rehberim sitesine dön">${web ? '<img src="/onizleme/zr-z.svg?s=2" alt="" width="28" height="28">' : ""}Ziyaret Rehberim</a>`)
  .replace('<button class="btn sm dark" type="button" id="info-x">Anladım</button>', `<span class="info-acts"><button class="btn sm dark" type="button" id="info-x">Anladım</button><a class="btn sm" href="${web ? SITE_YOL : SITE}"${web ? ' target="_top"' : ""}>Siteye dön</a></span>`)
  .replace("Şematik çizim · uydu ya da sokak haritası değil", "Harita yükleniyor…")
  .split("Önizleme hakkında").join("Harita hakkında")
  .replace("Bu, yeni düzenin çalışan bir örneği", "Gerçek harita ve uydu görüntüsü")
  .replace(/<li>Harita <b>şematik bir çizimdir<\/b>;[^\n]*<\/li>/, "<li>Duraklar <b>gerçek harita</b> üzerinde gösterilir. Sağdaki düğmeyle sokak haritası ile uydu görüntüsü arasında geçersin.</li>")
  .replace(/<li>Önizleme gerçek konumunu okuyamaz\.[^\n]*<\/li>/, "<li>“Konumumu bul”, tarayıcı izin verirse gerçek konumunu gösterir. Konumun bizde saklanmaz.</li>");
const page = (real) => `<title>Ziyaret Rehberim Haritası</title>
<meta name="claude:viewport-fit-sides" content="cover">
${fonts}
<style>
${real ? "/* Leaflet 1.9.4 · BSD-2-Clause · (c) Volodymyr Agafonkin */\n" + io.oku(LF + "leaflet.css").split("\n").filter((l) => !l.includes("url(")).join("\n") + "\n" : ""}${rd("app.css")}</style>
${real ? realBody(rd("body.html")) : rd("body.html")}
${real ? "<script>\n/* Leaflet 1.9.4 · BSD-2-Clause · (c) Volodymyr Agafonkin */\n" + io.oku(LF + "leaflet.js").replace(/\/\/# sourceMappingURL=.*$/m, "") + "</script>\n" : ""}<script>
${rd("data.js")}${DURAK()}</script>
${"<script>\n" + rd("plan.js") + rd("qr.js") + io.oku("site/ara.js") + "</script>\n"}${real ? "<script>\n" + rd("yol.js") + rd("hesap.js") + "</script>\n" : ""}<script>
${rd("app.js")}</script>
`;
const reset = ":root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}";
const full = (real) => `<!doctype html><html lang="tr" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>${reset}</style></head><body>${page(real)}</body></html>`;
// Yayın sürümünün betiği ve stili ayrı dosyalardır (harita/app.js, harita/app.css). Tarayıcı bunları saklar; harita ikinci açılışta yalnızca küçük
// sayfayı indirir. Leaflet, site sayfalarıyla ortak /a/ dosyasından gelir (site/build.js yazar). Adresteki damga, içerik değişince önbelleği kırar.
const ozet8 = (m) => { let h = 0x811c9dc5; for (let i = 0; i < m.length; i++) { h ^= m.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(16).padStart(8, "0"); };
const LEAFLET = "1.9.4";
/* Harita altyapısı: ekran kartıyla çizebilen cihazda MapLibre (kaynak/vendor/maplibre), diğerlerinde ya da dosya gelmezse Leaflet yüklenir; app.js en son çalışır.
   Deneme: adrese ?altyapi=leaflet ya da ?altyapi=maplibre eklenince seçim elle yapılır. */
const MAPLIBRE = "5.24.2", ML = "/kaynak/vendor/maplibre/maplibre-gl";
const YUKLE = `(function(){var d=document,q=/[?&]altyapi=(leaflet|maplibre)/.exec(location.search),g=0;
if(q)g=q[1]==="maplibre";else try{var c=d.createElement("canvas").getContext("webgl2",{failIfMajorPerformanceCaveat:true});g=!!c;if(c){var r=c.getExtension("WEBGL_debug_renderer_info");if(r&&/swiftshader|llvmpipe|software|basic render/i.test(c.getParameter(r.UNMASKED_RENDERER_WEBGL)))g=0;var x=c.getExtension("WEBGL_lose_context");x&&x.loseContext()}}catch(e){}
function y(u,ok,no){var s=d.createElement("script");s.src=u;s.onload=ok;s.onerror=no;d.head.appendChild(s)}
function son(){var b=function(){y("APPJS")};d.readyState==="loading"?d.addEventListener("DOMContentLoaded",b):b()}
function eski(){var l=d.createElement("link");l.rel="stylesheet";l.href="${SITE_YOL}a/leaflet.css?v=${LEAFLET}";d.head.appendChild(l);y("${SITE_YOL}a/leaflet.js?v=${LEAFLET}",son,son)}
g?y("${ML}.js?v=${MAPLIBRE}",son,eski):eski()})()`;
// Durakların saat kuralı, son kontrol günü ve sayfa adresi (site/durak-ek.json)
const DURAK = () => { const g = {}; new Function("globalThis", "module", rd("data.js"))(g, undefined); return "globalThis.ZR_DURAK = " + JSON.stringify(io.modul("site/durak.js").haritaOzeti(g.ZR_DATA.RAW.map((a) => ({ k: a[11], ad: a[2], saat: a[7] })), JSON.parse(io.oku("site/durak-ek.json")))) + ";\n"; };
const DUY = () => "const ZR_DUY = " + JSON.stringify({ sayac: JSON.parse(io.oku("site/sayac-ayar.json")).sayac || "", form: io.modul("site/icerik.js").iletisim }) + ";\n" + io.oku("site/duy.js"); // sayaç ve rota sonu yanıtı
const SAKLI_YOL = () => `globalThis.ZR_YOL_SAKLI = "${SITE_YOL}a/yuruyus.json?v=${JSON.parse(io.oku("site/yuruyus.json")).surum}";\n`; // hazır rotaların yürüyüş yolu; dosyayı site/build.js kopyalar
const ESITLE = () => (JSON.parse(io.oku("site/esitle-ayar.json")).acik ? `globalThis.ZR_ESITLE_AYAR = ${JSON.stringify({ proje: JSON.parse(io.oku("site/asistan-ayar.json")).projectId, api: rd("hesap.js").match(/const FB_API = "([^"]*)"/)[1] })};\n` + rd("esitle.js") : ""); // rotaların hesaba eşitlenmesi
const webJs = () => 'globalThis.ZR_SITE = location.origin + "' + SITE_YOL + '";\n' + [DUY(), rd("gl.js"), rd("data.js"), DURAK(), rd("plan.js"), rd("qr.js"), io.oku("site/ara.js"), SAKLI_YOL() + rd("yol.js"), rd("hesap.js"), ESITLE(), rd("app.js")].join("\n;\n");
const webCss = () => rd("app.css");
// Yayın sürümü (sitede /harita/). Tek başına bir araç sayfası olduğu için arama motorlarına kapalıdır (noindex); arananlar site sayfalarıdır.
const web = () => `<!doctype html>
<html lang="tr" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<script>/* Konum yalnızca güvenli (https) adreste çalışır; http ile gelen ziyaretçi, https adresi çalışıyorsa oraya alınır. */
(function(){var l=location;if(l.protocol==="http:"&&/(^|\\.)ziyaretrehberim\\.com$/.test(l.hostname)&&window.fetch)fetch("https://"+l.host+"/robots.txt?"+Date.now(),{mode:"no-cors",cache:"no-store"}).then(function(){l.replace("https://"+l.host+l.pathname+l.search+l.hash)}).catch(function(){})})();</script>
<title>Ziyaret Rehberim Haritası</title>
<meta name="description" content="İstanbul'da manevî ve tarihî ziyaret durakları gerçek harita ve uydu görüntüsü üzerinde: konumuna en yakın rotayı kur, kaydet, Google ya da Apple Haritalar'da aç.">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#F7FAFF">
<link rel="icon" href="/onizleme/zr-z.svg?s=2" type="image/svg+xml">
${YAZI}
<style>${reset}</style>
<link rel="stylesheet" href="${ML}.css?v=${MAPLIBRE}">
<link rel="stylesheet" href="/harita/app.css?v=${ozet8(webCss())}">
<link rel="preload" href="/harita/app.js?v=${ozet8(webJs())}" as="script">
<script>${YUKLE.replace("APPJS", "/harita/app.js?v=" + ozet8(webJs()))}</script>
</head>
<body>
${realBody(rd("body.html"), true)}
</body>
</html>
`;
io.yaz("kaynak/dist/ziyaret-rehberim-haritasi.html", page(false));
io.yaz("kaynak/dist/gercek-harita.html", full(true));
io.yaz("kaynak/dist/sematik.html", full(false));
io.yaz("kaynak/dist/index.html", web());
if (io.var(".nojekyll")) { io.yaz("harita/index.html", web()); io.yaz("harita/app.js", webJs()); io.yaz("harita/app.css", webCss()); }
return [page(false).length, full(true).length, web().length];
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = ZR_DERLE_HARITA;
  if (require.main === module) console.log("ok", ...ZR_DERLE_HARITA(require("../site/io.js")));
}
