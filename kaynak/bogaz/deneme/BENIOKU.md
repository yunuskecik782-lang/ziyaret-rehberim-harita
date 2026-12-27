# Deneme ve çekim araçları

- `node tarayici.js PORT Q GENISLIKxYUKSEKLIK [tel]`: tek dosya sürümü (`TEK=/yol/tek.html`, `yap.py --tek` üretir) sınama kipinde (`?w=1`) açar ve bir kapıda bekler. Gövdesi `{"js": "...", "cik": "/yol/kare.jpg", "tam": true}` olan her POST, sayfada o kodu çalıştırır; kod `JPG` ile başlayan bir resim verirse dosyaya yazar. `"boy": [en, boy]` pencereyi yeniden boyutlar, `"yenile": true` sayfayı yeniden açar.
- `fragman.js`: tanıtım videolarının altı çekimi. Sayfaya yüklendikten sonra `FR('marti', i, 150)` i'nci kareyi çizer; 24 kare/sn ile birleştirilir (`ffmpeg -framerate 24 -i %03d.jpg -c:v libx264 -crf 24`).
- `ort.js`: altı mekânda sekiz karenin ortalama çizim ve üçgen sayısı. `gecis.js`: bir karedeki her çizim geçişinin yükü.
- `akis.js [adres]`: gerçek akış; Seyr-i sayfası açılır, ziyaret başlar, gemiye geçilir, hatalar yazılır. `ana.js yol GENISLIKxYUKSEKLIK [tel] [yavaşlatma]`: bir sayfanın LCP, CLS, uzun iş ve video durumu.
- `eski-sayfa.js [kaç kez]`: tarayıcıda kalan eski sayfanın yeni kodla karşılaşmasını taklit eder; gezi kendini yenileyip açılmalıdır.
- `kumanda.js`: klavye, fare, makine kolu, harita ve gezi düğmelerini dener.

## Ana sayfadaki tanıtım filmi

1. `python3 film-yap.py /yol/film.html`: gezinin yalnızca çekime yarayan, yüksek ayrıntılı sürümünü kurar. `k/` değişmez; değişiklikler geçici kopyada yapılır. Modüllerdeki bir satır değişmişse betik hangisi olduğunu söyleyip durur.
2. `TEK=/yol/film.html node tarayici.js 9201 3 2560x1440`, ardından `film.js` sayfaya yüklenir. `FILM.bak('kiz', 2)` tek kare önizler; `FILM.kare('kiz', i)` sırayla çizer, dosya adı `kiz-000.jpg` biçimindedir. Ekran kartsız makinede dört süreçle 876 kare bir saatten biraz uzun sürer.
3. `python3 film-kurgu.py /karelerin/klasörü`: erimeler, renk ve `onizleme/seyir-film*` dosyaları. Yazdığı bölüm başlangıçları `site/build.js` içindeki `FILM` ile aynı olmalıdır; film yenilenince `site/site.js` içindeki `?v=` artırılır.

## Seçim için on film

`filmler.js` aynı sürüme yüklenir ve on filmin elli çekimini tutar (`a1` … `j5`, çekim başına 3,5 saniye, saniyede 24 kare). `FILM.bak('c2', 1)` tek kare önizler, `FILM.kare('c2', i)` sırayla çizer. Ekran kartsız makinede dört tarayıcıyla 1600 × 900 bir kare yaklaşık 4 saniyedir; on film dört buçuk saat sürer.
`python3 filmler-kurgu.py /çekimler /çıktı [harfler]` çekimleri erimelerle birleştirir, rengi verir ve sitenin kendi müziğini ekler.

## Yaklaşınca açılan yer adları

`python3 ../yer-adlari.py`, `veri/rehber.json` ile `veri/havuz.json`'dan `k/22za-yeradlari.js` dosyasını üretir. Bu dosya elle değiştirilmez. Aynı yer iki adla görünüyorsa `ATLA` ya da listedeki `ad=yeni ad` yazımı düzeltilir.
