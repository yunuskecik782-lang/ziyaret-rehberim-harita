// Pilot illerdeki mekânların OSM konumlarını Overpass'tan bulur. Kullanım: node konum.mjs  (aynı klasörde mekanlar.json olmalı)
// Çıktı: havuz/<il>.json (ilin ham yer havuzu) ve sonuc.json (her mekân için en iyi 2 aday).
import fs from "node:fs";
const M = JSON.parse(fs.readFileSync(new URL("./mekanlar.json", import.meta.url)));
const SUN = ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter", "https://maps.mail.ru/osm/tools/overpass/api/interpreter"];
const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
async function sor(q) {
  for (let d = 0; d < 9; d++) {
    const u = SUN[d % SUN.length];
    try {
      const r = await fetch(u, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded", "User-Agent": "rehber-konum/1.0" }, body: "data=" + encodeURIComponent(q) });
      if (r.ok) return (await r.json()).elements;
      console.error(" ", u, r.status);
    } catch (e) { console.error(" ", u, e.message); }
    await bekle(5000 * (d + 1));
  }
  throw new Error("Overpass yanıt vermedi");
}
const kucuk = (s) => s.replace(/İ/g, "i").replace(/I/g, "ı").toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i").replace(/[çğöşü]/g, (c) => ({ ç: "c", ğ: "g", ö: "o", ş: "s", ü: "u" }[c]));
const BOS = new Set("ve ile the of camii cami camisi kulliyesi kulliye turbe turbesi turbeleri kalesi kale muzesi muze antik kenti kent kilisesi kilise medresesi medrese hani han carsisi carsi koprusu kopru golu gol milli parki park tabiat sarayi saray evi konagi agasi tarihi sehitligi ani tiyatrosu magarasi magara selalesi yaylasi vadisi dagi adasi ulu ve buyuk eski yeni sultan hz".split(" "));
const kel = (s) => kucuk(s).replace(/\(.*?\)/g, " ").split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !BOS.has(w));
const kelHep = (s) => kucuk(s).split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !BOS.has(w));
const metre = (a, b, c, d) => { const x = (d - b) * Math.PI / 180 * Math.cos((a + c) / 2 * Math.PI / 180), y = (c - a) * Math.PI / 180; return Math.hypot(x, y) * 6371000; };
const yer = (e) => e.lat != null ? [e.lat, e.lon] : e.center ? [e.center.lat, e.center.lon] : null;
function puan(m, e) {
  const t = e.tags || {}, adlar = [t.name, t["name:tr"], t.alt_name, t.old_name, t.official_name].filter(Boolean);
  const k = kel(m[1]); if (!k.length) return 0;
  let en = 0;
  for (const a of adlar) { const s = new Set(kelHep(a)); const o = k.filter((w) => [...s].some((x) => x === w || (w.length > 4 && (x.startsWith(w.slice(0, 5)) || w.startsWith(x.slice(0, 5)))))).length / k.length; en = Math.max(en, o); }
  return en;
}
fs.mkdirSync(new URL("./havuz/", import.meta.url), { recursive: true });
const iller = [...new Set(M.map((m) => m[2]))], sonuc = {};
for (const il of iller) {
  const dosya = new URL(`./havuz/${il}.json`, import.meta.url);
  let H;
  if (fs.existsSync(dosya)) H = JSON.parse(fs.readFileSync(dosya));
  else {
    console.log("il:", il);
    const q = `[out:json][timeout:240];area["boundary"="administrative"]["admin_level"="4"]["name"="${il}"]->.a;(
nwr["historic"]["name"](area.a);nwr["tourism"~"^(attraction|museum|viewpoint|gallery)$"]["name"](area.a);
nwr["amenity"="place_of_worship"]["name"]["wikidata"](area.a);nwr["amenity"="place_of_worship"]["historic"](area.a);nwr["amenity"="place_of_worship"]["heritage"](area.a);
nwr["natural"~"^(waterfall|cave_entrance|peak|volcano|valley|gorge|wetland|bay)$"]["name"]["wikidata"](area.a);nwr["natural"="water"]["name"]["wikidata"](area.a);
nwr["boundary"="protected_area"]["name"](area.a);nwr["leisure"~"^(park|nature_reserve)$"]["name"]["wikidata"](area.a);
nwr["place"~"^(village|neighbourhood|quarter|island|islet|suburb|town)$"]["name"]["wikidata"](area.a);
nwr["building"~"^(mosque|church|castle|synagogue)$"]["name"](area.a);nwr["memorial"]["name"](area.a);nwr["man_made"~"^(tower|bridge)$"]["name"]["wikidata"](area.a);nwr["bridge"]["name"]["historic"](area.a););out center tags;`;
    const el = await sor(q);
    H = el.map((e) => { const p = yer(e); return p && { t: e.type[0] + e.id, lat: +p[0].toFixed(6), lng: +p[1].toFixed(6), tags: Object.fromEntries(Object.entries(e.tags || {}).filter(([k]) => /^(name|name:tr|alt_name|old_name|official_name|historic|tourism|amenity|religion|building|natural|place|wikidata|leisure|boundary|memorial|heritage|ruins)$/.test(k))) }; }).filter(Boolean);
    fs.writeFileSync(dosya, JSON.stringify(H)); console.log("  ", H.length, "yer"); await bekle(3000);
  }
  for (const m of M.filter((x) => x[2] === il)) {
    let ad = H.map((e) => ({ e, p: puan(m, e), d: metre(m[3], m[4], e.lat, e.lng) })).filter((x) => x.p > 0 && x.d < 40000);
    if (!ad.some((x) => x.p >= 0.99 && x.d < 15000)) {
      const k = kel(m[1]).sort((a, b) => b.length - a.length)[0];
      if (k) {
        const el = await sor(`[out:json][timeout:60];nwr["name"~"${k.slice(0, 6)}",i](around:12000,${m[3]},${m[4]});out center tags 40;`);
        await bekle(2500);
        for (const e of el) { const p = yer(e); if (!p) continue; const x = { t: e.type[0] + e.id, lat: +p[0].toFixed(6), lng: +p[1].toFixed(6), tags: e.tags || {} }; ad.push({ e: x, p: puan(m, x), d: metre(m[3], m[4], x.lat, x.lng), y: 1 }); }
      }
    }
    ad = ad.filter((x) => x.p > 0).sort((a, b) => (b.p - a.p) || (a.d - b.d));
    const g = new Set(); ad = ad.filter((x) => !g.has(x.e.t) && g.add(x.e.t));
    sonuc[m[0]] = ad.slice(0, 2).map((x) => [x.e.t, x.e.lat, x.e.lng, x.e.tags.name || "", +x.p.toFixed(2), Math.round(x.d)]);
    process.stdout.write(".");
  }
  console.log("");
}
fs.writeFileSync(new URL("./sonuc.json", import.meta.url), JSON.stringify(sonuc));
console.log("bitti:", Object.keys(sonuc).length, "mekân; adaylı:", Object.values(sonuc).filter((x) => x.length).length);
