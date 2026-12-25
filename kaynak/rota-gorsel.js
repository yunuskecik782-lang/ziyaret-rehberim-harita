/* Rota haritalarının görselleri (ana sayfa kapağı, rota kartları, paylaşım önizlemesi).
   node kaynak/rota-gorsel.js [r1 r3 …]   (Playwright ve Python Pillow gerekir; karolar OpenFreeMap'ten iner)
   Harita uygulamasıyla aynı biçim (gl.js, bicim) ve data.js'teki duraklar kullanılır; durak değişince yeniden çalıştırılır.
   Her görsel, ekranda durduğu ölçünün üç katı çözünürlükte çizilir ki Retina ekranda da net olsun. Çıktı, onizleme/:
     kapak-<rota>-<genişlik>.webp  19:18, kapaktaki rota slaytı (bilgisayar)
     rota-<rota>-<genişlik>.webp   16:9, rota kartı ve telefonda kapak
     rota-<rota>.jpg               16:9, paylaşım önizlemesi (kaynak yazısı üstünde) */
const { chromium } = require("playwright"), fs = require("fs"), os = require("os"), path = require("path"), { execFileSync } = require("child_process");
const D = require("./data.js"), K = __dirname, CIKTI = path.join(K, "..", "onizleme"), oku = (f) => fs.readFileSync(path.join(K, f), "utf8");
const gl = oku("gl.js"), bicim = gl.slice(gl.indexOf("  const OFM ="), gl.indexOf("  /* ——— Olaylar"));
const RENK = { /* site.css, --r1…--r6 */ r1: "#2E5AAC", r2: "#B8862F", r3: "#B04A62", r4: "#2F8A73", r5: "#5B6FB8", r6: "#A9773A" };
// en, boy (CSS pikseli); kenar payı üst, sağ, alt, sol: duraklar kırpılan kenarlara ve slayt düğmelerinin altına düşmez
const BOY = { kapak: [760, 720, [110, 70, 130, 70], [760, 1140, 1520, 2280]], rota: [800, 450, [50, 70, 50, 70], [640, 960, 1600, 2400]] };
const sayfa = (w, h) => `<!doctype html><meta charset="utf-8"><style>${oku("vendor/maplibre/maplibre-gl.css")}
body{margin:0}#h{width:${w}px;height:${h}px}.d{display:grid;place-items:center;width:27px;height:27px;border-radius:50%;border:2.5px solid #fff;box-sizing:border-box;box-shadow:0 1px 4px rgba(16,36,66,.45);color:#fff;font:700 13px/1 "Inter",system-ui,sans-serif}
#k{position:absolute;right:10px;bottom:10px;padding:4px 9px;border-radius:99px;background:rgba(255,255,255,.94);font:600 11px/1.2 system-ui,sans-serif;color:#3D4A5C}</style><div id="h"></div><div id="k" hidden>© OpenMapTiles © OpenStreetMap</div>`;
(async () => {
  const gecici = fs.mkdtempSync(path.join(os.tmpdir(), "rota-")), secili = process.argv.slice(2);
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  for (const [ad, [w, h, pay]] of Object.entries(BOY)) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 3 });
    for (const [i, r] of D.ROUTES.entries()) {
      if (secili.length && !secili.includes(r.id)) continue;
      const d = D.RAW.filter((a) => a[0] === i).sort((a, c) => a[1] - c[1]).map((a) => [a[10], a[9], a[1]]);
      await p.setContent(sayfa(w, h)); await p.addScriptTag({ content: oku("vendor/maplibre/maplibre-gl.js") });
      await p.addScriptTag({ content: `function BICIM(){${bicim}\nreturn bicim()}` });
      await p.evaluate(({ d, renk, pay }) => new Promise((coz, hata) => {
        const s = BICIM(), yer = s.layers.findIndex((k) => k.id === "yazi-su"), cizgi = { type: "line", source: "rota", layout: { "line-cap": "round", "line-join": "round" } };
        s.sources.rota = { type: "geojson", data: { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: d.map((x) => [x[0], x[1]]) } } };
        s.layers.splice(yer, 0, { id: "rota-k", ...cizgi, paint: { "line-color": "#fff", "line-width": 7, "line-opacity": 0.85 } }, { id: "rota", ...cizgi, paint: { "line-color": renk, "line-width": 3.6, "line-dasharray": [0.1, 2] } });
        const X = d.map((x) => x[0]), Y = d.map((x) => x[1]);
        const g = new maplibregl.Map({ container: "h", style: s, attributionControl: false, interactive: false, fadeDuration: 0, bounds: [[Math.min(...X), Math.min(...Y)], [Math.max(...X), Math.max(...Y)]], fitBoundsOptions: { padding: { top: pay[0], right: pay[1], bottom: pay[2], left: pay[3] }, maxZoom: 16 } });
        for (const x of [...d].reverse()) { const e = document.createElement("div"); e.className = "d"; e.style.background = renk; e.textContent = x[2]; new maplibregl.Marker({ element: e }).setLngLat([x[0], x[1]]).addTo(g); }
        g.on("error", (e) => hata(new Error(String(e.error && e.error.message)))); g.once("idle", () => setTimeout(coz, 60));
      }), { d, renk: RENK[r.id], pay });
      await p.screenshot({ path: path.join(gecici, `${ad}-${r.id}.png`) });
      if (ad === "rota") { await p.evaluate(() => { document.getElementById("k").hidden = false; }); await p.screenshot({ path: path.join(gecici, `paylas-${r.id}.png`) }); }
    }
    await p.close();
  }
  await b.close();
  execFileSync("python3", ["-c", `import sys,json,glob,os
from PIL import Image
g,c,boy=sys.argv[1],sys.argv[2],json.loads(sys.argv[3])
for f in glob.glob(g+"/*.png"):
    ad,r=os.path.basename(f)[:-4].split("-"); im=Image.open(f).convert("RGB")
    if ad=="paylas": im.resize((1600,900),Image.LANCZOS).save(f"{c}/rota-{r}.jpg",quality=84,progressive=True); continue
    for w in boy[ad]: im.resize((w,round(w*im.height/im.width)),Image.LANCZOS).save(f"{c}/{ad}-{r}-{w}.webp",quality=82,method=6)`, gecici, CIKTI, JSON.stringify(Object.fromEntries(Object.entries(BOY).map(([a, x]) => [a, x[3]])))]);
  fs.rmSync(gecici, { recursive: true }); console.log("ok");
})();
