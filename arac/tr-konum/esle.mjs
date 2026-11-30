// OSM Türkiye özetinden (osmium ile süzülmüş, geojsonseq) mekânlara aday bulur.
// Kullanım: node esle.mjs yerler.geojsonseq mekanlar.json mekanlar2.json  → sonuc.json
import fs from "node:fs";
import readline from "node:readline";
const [, , GJ, ...MD] = process.argv;
const M = MD.flatMap((f) => JSON.parse(fs.readFileSync(f)));
const kucuk = (s) => s.replace(/İ/g, "i").replace(/I/g, "ı").toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i");
const BOS = new Set("ve ile the of camii cami camisi kulliyesi kulliye turbe turbesi turbeleri kalesi kale muzesi muze antik kenti kent kilisesi kilise medresesi medrese hani han carsisi carsi koprusu kopru golu gol milli parki park tabiat sarayi saray evi konagi agasi tarihi sehitligi ani tiyatrosu magarasi magara selalesi yaylasi vadisi dagi adasi ulu ve buyuk eski yeni sultan hz".split(" "));
const kel = (s) => kucuk(s).replace(/\(.*?\)/g, " ").split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !BOS.has(w));
const kelHep = (s) => kucuk(s).split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !BOS.has(w));
const metre = (a, b, c, d) => { const x = (d - b) * Math.PI / 180 * Math.cos((a + c) / 2 * Math.PI / 180), y = (c - a) * Math.PI / 180; return Math.hypot(x, y) * 6371000; };
function puan(k, t) {
  if (!k.length) return 0;
  let en = 0;
  for (const a of [t.name, t["name:tr"], t.alt_name, t.old_name, t.official_name].filter(Boolean)) {
    const s = [...new Set(kelHep(a))];
    const o = k.filter((w) => s.some((x) => x === w || (w.length > 4 && (x.startsWith(w.slice(0, 5)) || w.startsWith(x.slice(0, 5)))))).length / k.length;
    en = Math.max(en, o);
  }
  return en;
}
function merkez(g) {
  let a = 1e9, b = -1e9, c = 1e9, d = -1e9;
  const gez = (x) => { if (typeof x[0] === "number") { a = Math.min(a, x[1]); b = Math.max(b, x[1]); c = Math.min(c, x[0]); d = Math.max(d, x[0]); } else x.forEach(gez); };
  gez(g.coordinates); return [(a + b) / 2, (c + d) / 2];
}
const H = [];
const rl = readline.createInterface({ input: fs.createReadStream(GJ) });
for await (let l of rl) {
  l = l.replace(/^\x1e/, ""); if (!l.trim()) continue;
  const f = JSON.parse(l), t = f.properties || {}; if (!t.name) continue;
  const [lat, lng] = merkez(f.geometry);
  H.push({ t: (t["@type"] || "x")[0] + (t["@id"] ?? ""), lat: +lat.toFixed(6), lng: +lng.toFixed(6), tags: t });
}
console.log("havuz:", H.length);
const sonuc = {};
for (const m of M) {
  const k = kel(m[1]);
  let ad = [];
  for (const e of H) {
    if (Math.abs(e.lat - m[3]) > 0.4 || Math.abs(e.lng - m[4]) > 0.5) continue;
    const p = puan(k, e.tags); if (!p) continue;
    const d = metre(m[3], m[4], e.lat, e.lng); if (d < 40000) ad.push({ e, p, d });
  }
  ad.sort((a, b) => (b.p - a.p) || (a.d - b.d));
  const g = new Set(); ad = ad.filter((x) => !g.has(x.e.t) && g.add(x.e.t));
  sonuc[m[0]] = ad.slice(0, 3).map((x) => [x.e.t, x.e.lat, x.e.lng, x.e.tags.name, +x.p.toFixed(2), Math.round(x.d), x.e.tags.historic || x.e.tags.tourism || x.e.tags.amenity || x.e.tags.natural || x.e.tags.building || x.e.tags.place || ""]);
}
fs.writeFileSync("sonuc.json", JSON.stringify(sonuc));
console.log("bitti:", M.length, "mekân; adaylı:", Object.values(sonuc).filter((x) => x.length).length, "; tam eşleşen:", Object.values(sonuc).filter((x) => x[0] && x[0][4] >= 0.99).length);
