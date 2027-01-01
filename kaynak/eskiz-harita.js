/* Kapaktaki ve kartlardaki eskiz haritalar: kara siyah beyaz, deniz açık mavi ve kıyıya paralel ince mavi çizgilerle dolu (eski deniz haritalarındaki gibi).
   node kaynak/eskiz-harita.js [r1 r3 manevi …]   (Playwright; Python'da numpy, scipy, Pillow; karolar OpenFreeMap'ten iner)
   Harita gerçektir, yalnızca çizimi değişir. Duraklar ve rota çizgisi görsele basılmaz: görselin ölçeği eskiz.json'a yazılır, site/build.js durakların
   yerini ondan hesaplayıp SVG olarak üstüne koyar (net kalır, canlanır, durak değişse de doğru kalır). Rotaya uzak bir durak eklenip görselin dışında
   kalırsa yeniden çalıştırılır, ardından site/build.js. Çıktı, onizleme/:
     <rota>, site/gruplar.json'daki birden çok rotalı grubun kimliği de olabilir (ana sayfa).
     eskiz-<rota>-<genişlik>.webp    19:18, bilgisayarda kapak
     eskiz-<rota>-y-<genişlik>.webp  16:9, telefonda kapak ve rota kartı */
const { chromium } = require("playwright"), fs = require("fs"), os = require("os"), path = require("path"), { execFileSync } = require("child_process");
const D = require("./data.js"), K = __dirname, CIKTI = path.join(K, "..", "onizleme"), JSN = path.join(K, "eskiz.json"), oku = (f) => fs.readFileSync(path.join(K, f), "utf8");
// en, boy (CSS pikseli), çözünürlük katı, kenar payı (üst, sağ, alt, sol), genişlikler
const BOY = { "": [760, 720, 3, [116, 84, 88, 84], [760, 1140, 1520, 2280]], "-y": [560, 315, 4, [62, 46, 40, 46], [640, 960, 1120, 1600, 2240]] };
const KAGIT = "#FBFAF6", MUREKKEP = "#2B3038", SU_YAZI = "#1F5D8C", SU_HALE = "#D3E5F1";
function bicim({ kagit, murekkep, kat, noktalar }) {
  const L = [], ad = ["coalesce", ["get", "name:tr"], ["get", "name"]], sinif = (...l) => ["match", ["get", "class"], l, true, false], cizgi = ["match", ["geometry-type"], ["LineString", "MultiLineString"], true, false];
  const g = (...a) => ["interpolate", ["exponential", 1.4], ["zoom"], ...a], ekle = (id, type, k, o) => L.push({ id, type, source: "ofm", "source-layer": k, ...o }), yuv = { "line-cap": "round", "line-join": "round" };
  const yerUstu = ["!=", ["get", "brunnel"], "tunnel"], kopru = ["==", ["get", "brunnel"], "bridge"];
  const YOL = [["ara", ["minor", "service"], g(12, .35, 14, 1.3, 16, 4), 13], ["orta", ["secondary", "tertiary"], g(11, .8, 13, 2, 16, 7), 10], ["ana", ["motorway", "trunk", "primary"], g(10, 1.2, 13, 3.4, 16, 10), 8]];
  if (kat === "maske") {
    L.push({ id: "z", type: "background", paint: { "background-color": "#000" } });
    ekle("yesil", "fill", "park", { paint: { "fill-color": "#0f0" } }); ekle("yesil2", "fill", "landcover", { filter: sinif("wood", "grass"), paint: { "fill-color": "#0f0" } }); ekle("yesil3", "fill", "landuse", { filter: sinif("cemetery"), paint: { "fill-color": "#0f0" } });
    ekle("su", "fill", "water", { filter: yerUstu, paint: { "fill-color": "#f00" } });
  } else if (kat === "zemin") {
    L.push({ id: "z", type: "background", paint: { "background-color": kagit } });
    ekle("bina", "fill", "building", { minzoom: 14, paint: { "fill-color": "#DEDBD3", "fill-outline-color": "#A9A69E" } });
    ekle("su", "fill", "water", { filter: yerUstu, paint: { "fill-color": kagit } });
    ekle("ray", "line", "transportation", { minzoom: 12, filter: ["all", sinif("rail"), yerUstu], paint: { "line-color": "#7C7F85", "line-width": .8 } });
  } else if (kat === "yol") {
    for (const [ust, f] of [["", ["all", yerUstu, ["!", kopru]]], ["k", kopru]]) {
      for (const [id, l, w, z] of YOL) ekle(ust + id + "-k", "line", "transportation", { minzoom: z, filter: ["all", cizgi, sinif(...l), f], layout: ust ? { "line-cap": "butt", "line-join": "round" } : yuv, paint: { "line-color": id === "ara" ? "#B9B6AE" : id === "orta" ? "#8B8D90" : "#4A4F57", "line-width": ["interpolate", ["exponential", 1.4], ["zoom"], ...w.slice(3).map((v, i) => (i % 2 ? v + (id === "ara" ? .7 : 1.3) : v))] } });
      for (const [id, l, w, z] of YOL) ekle(ust + id, "line", "transportation", { minzoom: z, filter: ["all", cizgi, sinif(...l), f], layout: yuv, paint: { "line-color": kagit, "line-width": w } });
    }
  } else {
    const yazi = (id, k, f, font, boy, o = {}, renk = murekkep, hale = kagit) => ekle(id, "symbol", k, { filter: f, layout: { "text-field": ad, "text-font": [font], "text-size": boy, "text-max-width": 7, "text-padding": 6, ...o }, paint: { "text-color": renk, "text-halo-color": hale, "text-halo-width": 2 } });
    const BUYUK = { "text-transform": "uppercase", "text-letter-spacing": .16 };
    yazi("su-c", "water_name", cizgi, "Noto Sans Italic", 14, { "symbol-placement": "line", "text-letter-spacing": .22 }, SU_YAZI, SU_HALE); yazi("su-n", "water_name", ["!", cizgi], "Noto Sans Italic", 14, { "text-letter-spacing": .22 }, SU_YAZI, SU_HALE);
    yazi("mahalle", "place", sinif("neighbourhood", "quarter"), "Noto Sans Italic", 11.5); yazi("semt", "place", sinif("suburb", "village", "town"), "Noto Sans Regular", 12, BUYUK);
    // Görünmez noktalar: yer adları durak numaralarının altında kalmasın
    L.push({ id: "bos", type: "symbol", source: "durak", layout: { "text-field": "●", "text-font": ["Noto Sans Regular"], "text-size": 30, "text-allow-overlap": true }, paint: { "text-opacity": 0 } });
  }
  const O = "https://tiles.openfreemap.org";
  return { version: 8, glyphs: O + "/fonts/{fontstack}/{range}.pbf", sources: { ofm: { type: "vector", url: O + "/planet", attribution: "" }, durak: { type: "geojson", data: { type: "Feature", properties: {}, geometry: { type: "MultiPoint", coordinates: noktalar } } } }, layers: L };
}
(async () => {
  const gecici = fs.mkdtempSync(path.join(os.tmpdir(), "eskiz-")), secili = process.argv.slice(2), yerler = fs.existsSync(JSN) ? JSON.parse(fs.readFileSync(JSN)) : {};
  const durak = (i) => D.RAW.filter((a) => a[0] === i).sort((a, c) => a[1] - c[1]).map((a) => [a[10], a[9]]), hepsi = D.ROUTES.map((r, i) => durak(i));
  const gruplar = JSON.parse(oku("../site/gruplar.json")).filter((g) => g.rota.length > 1).map((g) => [g.id, D.ROUTES.flatMap((r, i) => (g.rota.includes(r.id) ? hepsi[i] : []))]);
  const isler = [...D.ROUTES.map((r, i) => [r.id, hepsi[i]]), ...gruplar].flatMap(([id, n]) => [["", id, n], ["-y", id + "-y", n]]).filter(([, , n]) => n.length).filter(([, ad]) => !secili.length || secili.includes(ad.replace("-y", "")));
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  for (const [tur, ad, n] of isler) {
    const [w, h, kat, pay] = BOY[tur], X = n.map((x) => x[0]), Y = n.map((x) => x[1]);
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: kat, locale: "tr-TR" }); // büyük harfte İ ve I doğru çıksın
    await p.setContent(`<!doctype html><style>${oku("vendor/maplibre/maplibre-gl.css")}html,body{margin:0;background:transparent}#h{width:${w}px;height:${h}px}</style><div id="h"></div>`); await p.addScriptTag({ content: oku("vendor/maplibre/maplibre-gl.js") });
    for (const k of ["zemin", "yol", "maske", "yazi"]) {
      yerler[ad] = await p.evaluate(({ s, X, Y, pay, w, h }) => new Promise((coz, hata) => {
        if (window.g) window.g.remove();
        const g = (window.g = new maplibregl.Map({ container: "h", style: s, attributionControl: false, interactive: false, fadeDuration: 0, bounds: [[Math.min(...X), Math.min(...Y)], [Math.max(...X), Math.max(...Y)]], fitBoundsOptions: { padding: { top: pay[0], right: pay[1], bottom: pay[2], left: pay[3] }, maxZoom: 15.5 } }));
        g.on("error", (e) => hata(new Error(String(e.error && e.error.message))));
        g.once("idle", () => setTimeout(() => { const a = g.unproject([0, 0]), b = g.unproject([w, h]); coz([w, h, a.lng, a.lat, b.lng, b.lat].map((x) => +x.toFixed(6))); }, 60));
      }), { s: bicim({ kagit: KAGIT, murekkep: MUREKKEP, kat: k, noktalar: n }), X, Y, pay, w, h });
      await p.screenshot({ path: path.join(gecici, `${ad}.${k}.png`), omitBackground: true });
    }
    await p.close();
  }
  await b.close();
  fs.writeFileSync(JSN, "{\n" + Object.entries(yerler).map(([a, v]) => `${JSON.stringify(a)}: ${JSON.stringify(v)}`).join(",\n") + "\n}\n");
  execFileSync("python3", ["-c", `import sys,json
import numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt as uzak, map_coordinates, gaussian_filter, zoom
g,c,isler=sys.argv[1],sys.argv[2],json.loads(sys.argv[3])
for ad,k,boy in isler:
    ac=lambda n,m: Image.open(f"{g}/{ad}.{n}.png").convert(m)
    zemin=ac("zemin","RGB"); yol=ac("yol","RGBA"); zemin.paste(yol,(0,0),yol)
    A=np.asarray(zemin,np.float32); yolA=np.asarray(yol)[...,3]/255.; M=np.asarray(ac("maske","RGB")); H,W=M.shape[:2]
    su=M[...,0]>127; ye=(M[...,1]>127).astype(np.float32); d=(uzak(su)/k).astype(np.float32); kara=(uzak(~su)/k).astype(np.float32)
    # el titremesi: bütün çizgiler aynı yumuşak gürültüyle yarım pikselden az kayar
    r=np.random.default_rng(7); n=lambda: (lambda q:q/np.abs(q).max())(zoom(gaussian_filter(r.standard_normal((H//(4*k)+2,W//(4*k)+2)),2.2),4*k+.0,order=1)[:H,:W]).astype(np.float32)
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32); K=[yy+n()*k*1.1,xx+n()*k*1.1]; kay=lambda a: map_coordinates(a,K,order=1,mode="nearest")
    A=np.stack([kay(A[...,i]) for i in range(3)],-1); yolA=kay(yolA.astype(np.float32)); d=kay(d); kara=kay(kara); ye=kay(ye)
    ink=np.array([43,48,56],np.float32); koy=np.zeros((H,W),np.float32)
    mavi=np.array([36,104,158],np.float32); sig=np.array([219,234,244],np.float32); derin=np.array([190,216,234],np.float32)
    # deniz: kıyıda açık, açıkta bir ton koyu mavi; köprü ve yollar boyanmaz
    t=(1-np.exp(-d/70))[...,None]; ort=(np.clip(d*k,0,1)*(1-yolA))[...,None]; A=A*(1-ort)+(sig*(1-t)+derin*t)*ort
    cz=lambda u,en: np.clip(en/2+.5/k-u,0,1/k)*k
    kiyi=2.6; ara=2.6; s=0
    while kiyi<150:
        koy=np.maximum(koy,cz(np.abs(d-kiyi),.85)*max(.30,.80*np.exp(-kiyi/40))); ara=min(ara*1.13,9); kiyi+=ara; s+=1
    koy*=1-yolA                       # köprü ve yollar çizgilerin üstünde
    A=A*(1-koy[...,None])+mavi*koy[...,None]; koy[:]=0
    tara=np.abs(((xx+yy)/k)%7-3.5); koy=np.maximum(koy,cz(tara,.6)*.26*ye*(kara>0))*(1-yolA)
    koy=np.maximum(koy,cz(np.abs(d-kara+(d>0)*.0),1.5)*.95*(1-yolA))
    A=A*(1-koy[...,None])+ink*koy[...,None]
    im=Image.fromarray(np.clip(A,0,255).astype(np.uint8)); ya=ac("yazi","RGBA"); im.paste(ya,(0,0),ya)
    for w in boy: im.resize((w,round(w*H/W)),Image.LANCZOS).save(f"{c}/eskiz-{ad}-{w}.webp",quality=80,method=6)
`, gecici, CIKTI, JSON.stringify(isler.map(([t, ad]) => [ad, BOY[t][2], BOY[t][4]]))], { stdio: "inherit" });
  fs.rmSync(gecici, { recursive: true }); console.log("ok", isler.length);
})();
