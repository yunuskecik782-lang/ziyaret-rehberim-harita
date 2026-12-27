/* Aylık kontrol listesi: hangi bilginin hangi kaynaktan yeniden bakılacağını yazar. Hiçbir dosyayı değiştirmez.
     node kaynak/aylik.js           saat ve ücret kaynakları, tarifeler, takvim, geçici uyarılar, kırık bağlantılar
     node kaynak/aylik.js --canli   ayrıca yayındaki siteyi dener: sitemap'teki sayfalar ve iletişim formunun adresi
   Sonuna "Bakılacak" başlığıyla kendiliğinden bulunan sorunları koyar. Adımlar README'de, "Aylık kontrol" bölümünde. */
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const KOK = path.join(__dirname, ".."), oku = (f) => fs.readFileSync(path.join(KOK, f), "utf8"), json = (f) => JSON.parse(oku(f));
const D = require("./data.js"), I = require("../site/icerik.js"), EK = json("site/durak-ek.json"), RAM = json("site/ramazan.json"), OLANAK = json("site/olanak.json");
const BAYRAM = JSON.parse(oku("kaynak/plan.js").match(/const BAYRAM = (\[\[.*?\]\]);/)[1]);

const bugun = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(new Date()), [yil, ay] = bugun.split("-").map(Number);
const gunFark = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
const sorun = [], uyar = (t) => sorun.push(t), bas = (t) => console.log(`\n${t}\n${"—".repeat(t.length)}`), yaz = (t) => console.log(t);

const DURAK = D.RAW.map((s) => ({ ad: s[2], not: s[7], k: s[s.length - 1] })), kayit = (k) => EK.durak[k] || {};
yaz(`AYLIK KONTROL · ${bugun} · rehberin son kontrol günü ${EK.kontrol} (${gunFark(EK.kontrol, bugun)} gün önce)`);

bas("1. Saat ve ücret kaynakları");
const grup = new Map(), yazildi = new Set();
for (const d of DURAK) { const k = (kayit(d.k).kaynak || []).join(" + "); if (!grup.has(k)) grup.set(k, []); grup.get(k).push(d); }
for (const [k, l] of grup) {
  if (!k) continue;
  for (const x of k.split(" + ")) { yaz(`[${x}] ${EK.kaynak[x][0]}${yazildi.has(x) ? " (yukarıda)" : `\n  ${EK.kaynak[x][1]}`}`); yazildi.add(x); }
  const notlu = l.filter((d) => d.not); for (const d of notlu) yaz(`  ${d.k}  ${d.ad}: ${d.not}`);
  if (notlu.length < l.length) yaz(`  ${l.length - notlu.length} durağın saat notu yok; "kural" alanı konuşur.`);
}
const bos = grup.get("") || [];
yaz(`\nKaynağı olmayan ${bos.length} durak: ${bos.map((d) => d.ad).join("; ")}`);
for (const d of DURAK) { const g = kayit(d.k).kontrol; if (g && gunFark(g, bugun) > 60) uyar(`${d.k} ${d.ad}: kendi kontrol günü ${g}`); }
if (gunFark(EK.kontrol, bugun) > 45) uyar(`Rehberin son kontrol günü ${EK.kontrol}; kaynaklar karşılaştırılınca site/durak-ek.json "kontrol" yenilenir`);

bas("2. Elle yazılan ücret satırları (site/icerik.js, ucret)");
for (const m of I.ucret.muze) if (typeof m !== "string") yaz("  " + (Array.isArray(m) ? m.join(" | ") : [m.k, m.ad, m.gun, m.saat, m.yerli, m.yabanci].filter(Boolean).join(" | ")));

bas("3. Ulaşım tarifesi ve duyurular");
yaz(`${I.ucret.kaynak.join("\n  ")}\n${I.ucret.kartNot}`);
for (const [a, b] of I.ucret.kart) yaz(`  ${a}: ${b}`);
yaz("Havalimanı:"); for (const h of I.ulasim.hava.tablo) yaz(`  ${h.join(" | ")}`);
yaz(`Tur otobüsü: ${I.grup.yarimada}\n  ${I.grup.kaynak[1]}`);

bas("4. Takvim");
yaz(`Bayram günleri (kaynak/plan.js): ${BAYRAM.map((b) => b.join(" / ")).join(", ")}`);
yaz(`Ramazan sayfası: ${RAM.yil}, ${RAM.bas} / ${RAM.son}, son kontrol ${RAM.kontrol}`);
yaz(`Yakındaki tuvalet ve çeşme kayıtları: ${OLANAK.surum}`);
if (!BAYRAM.some((b) => b[1] >= bugun) || (ay >= 10 && !BAYRAM.some((b) => b[0].startsWith(yil + 1)))) uyar("Bayram günleri: gelecek yılın günleri kaynak/plan.js BAYRAM listesine eklenmeli");
if (bugun > RAM.bayram) uyar(`Ramazan sayfası ${RAM.yil} yılının; README "Ramazan" bölümündeki "Her yıl" adımları yapılmalı`);
else if (gunFark(bugun, RAM.bas) <= 14) uyar("Ramazan'a iki haftadan az var: cami listeleri, Hırka-i Şerif saatleri ve imsakiye yeniden bakılmalı");
if (ay >= 5 && ay <= 9 && !EK.kaynak["kultur-yaz"][0].includes(yil)) uyar(`Türbe ve müzelerin yaz listesi ${yil} yılının değil`);
if (ay >= 10 && !EK.kaynak["kultur-kis"][0].includes(`1 Ekim ${yil}`)) uyar(`Türbe ve müzelerin kış listesi ${yil} yılının değil`);
if (gunFark(OLANAK.surum.slice(0, 10), bugun) > 180) uyar("Tuvalet ve çeşme kayıtları altı aydan eski: python3 kaynak/olanak.py <sürüm>");

bas("5. Geçici uyarılar (günü geçen kendiliğinden kalkar)");
for (const d of DURAK) { const u = kayit(d.k).uyari; if (u) yaz(`  ${d.k} ${d.ad}: ${u[0]} (${u[1]}${u[1] < bugun ? ", süresi doldu; satır silinebilir" : ""})`); }

bas("6. Sitenin içi");
const sayfa = [...oku("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]), kirik = new Map();
for (const u of sayfa) {
  const s = new URL(u).pathname, f = path.join(KOK, s, s.endsWith("/") ? "index.html" : ""); if (!fs.existsSync(f)) { uyar(`Sitemap'te var, dosyası yok: ${s}`); continue; }
  for (const m of fs.readFileSync(f, "utf8").matchAll(/\s(?:href|src)="(\/[^"#?]*)/g)) {
    const h = decodeURI(m[1]), p = path.join(KOK, h); if (!h.startsWith("//") && !fs.existsSync(h.endsWith("/") ? path.join(p, "index.html") : p)) kirik.set(h, s);
  }
}
yaz(`${sayfa.length} sayfanın iç bağlantıları tarandı, ${kirik.size} kırık.`);
for (const [h, s] of kirik) uyar(`Kırık bağlantı: ${h} (${s} sayfasında)`);
const agir = (d) => fs.readdirSync(path.join(KOK, d)).filter((f) => /\.(mp4|bin|mp3)$/.test(f)).map((f) => `${f} ${(fs.statSync(path.join(KOK, d, f)).size / 1e6).toFixed(1)}`).join(", ");
yaz(`Büyük dosyalar, MB: ${agir("onizleme")}, ${agir("bogaz")}\n  README'deki "Büyük dosyalar ve aylık sınır" tablosuyla karşılaştır.`);
const derle = execFileSync("node", ["-e", "const io=Object.assign({},require('./site/io.js'),{yaz(){},sil(){},kopya(){}});console.log(require('./site/build.js')(io))"], { cwd: KOK, encoding: "utf8" });
for (const s of derle.split("\n").slice(1)) if (s.trim()) uyar(s.trim());

if (process.argv.includes("--canli")) {
  bas("7. Yayındaki site");
  const curl = (...a) => execFileSync("curl", ["-s", "-m", "20", ...a], { encoding: "utf8" });
  const y = curl("--parallel", "--parallel-max", "8", "-w", "%{http_code} %{url_effective}\n", ...sayfa.flatMap((u) => ["-o", "/dev/null", u])).trim().split("\n"), kotu = y.filter((s) => !s.startsWith("200 "));
  yaz(`${y.length - kotu.length}/${sayfa.length} sayfa açıldı.`); for (const s of kotu) uyar(`Açılmayan sayfa: ${s}`);
  const form = curl("-o", "/dev/null", "-w", "%{http_code}", I.iletisim.adres);
  yaz(`İletişim formunun adresi: ${form}`); if (form !== "200") uyar("Form mesajları kaydedilmiyor: WordPress'in ana adresi ziyaretrehberim.com (sahibi 27 Aralık 2026'da şimdilik böyle kalsın dedi)");
}

bas("Bakılacak");
yaz(sorun.length ? sorun.map((t) => "• " + t).join("\n") : "Kendiliğinden bulunan sorun yok; 1, 2 ve 3. başlıktaki kaynaklar açılıp karşılaştırılır.");
