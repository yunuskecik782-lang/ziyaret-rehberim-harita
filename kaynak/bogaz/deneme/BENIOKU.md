# Deneme ve çekim araçları

- `node tarayici.js PORT Q GENISLIKxYUKSEKLIK [tel]`: tek dosya sürümü (`TEK=/yol/tek.html`, `yap.py --tek` üretir) sınama kipinde (`?w=1`) açar ve bir kapıda bekler. Gövdesi `{"js": "...", "cik": "/yol/kare.jpg", "tam": true}` olan her POST, sayfada o kodu çalıştırır; kod `JPG` ile başlayan bir resim verirse dosyaya yazar. `"boy": [en, boy]` pencereyi yeniden boyutlar, `"yenile": true` sayfayı yeniden açar.
- `fragman.js`: tanıtım videolarının altı çekimi. Sayfaya yüklendikten sonra `FR('marti', i, 150)` i'nci kareyi çizer; 24 kare/sn ile birleştirilir (`ffmpeg -framerate 24 -i %03d.jpg -c:v libx264 -crf 24`).
- `ort.js`: altı mekânda sekiz karenin ortalama çizim ve üçgen sayısı. `gecis.js`: bir karedeki her çizim geçişinin yükü.
- `akis.js [adres]`: gerçek akış; Seyr-i sayfası açılır, ziyaret başlar, gemiye geçilir, hatalar yazılır. `ana.js yol GENISLIKxYUKSEKLIK [tel] [yavaşlatma]`: bir sayfanın LCP, CLS, uzun iş ve video durumu.
- `eski-sayfa.js [kaç kez]`: tarayıcıda kalan eski sayfanın yeni kodla karşılaşmasını taklit eder; gezi kendini yenileyip açılmalıdır.
- `esc.js ADRES 0|1`: gerçek pencerede, gerçek klavye tuşuyla Esc, tam ekran, M ve N denemesi (1: Seyr-i sayfasındaki çerçeve). Önce `Xvfb :77 -screen 0 1100x700x24` ve `DISPLAY=:77 openbox` açılır, `xdotool` kurulu olmalıdır. Başsız tarayıcı Esc'i tam ekrandan çıkmak için kullanmadığından öteki denemeler bunu yakalayamaz. `KILITSIZ=1` eski tarayıcıyı taklit eder, `FARE=1` fare kilidini açar, `EKR` ekran numarasıdır.
- `harita.js ADRES [tel] [resim klasörü]`: bütün ekranı kaplayan haritanın gerçek fare, tuş ve parmakla denemesi, on ekran boyunda (ADRES gezinin kendisi, `/bogaz/`). Şehrin çizimi boşa alınır, yarım dakikada açılır.
- `isinla.js`: haritadan seçilen yere ışınlanmayı dener (`node isinla.js ADRES/bogaz/ [tel] [k|g|s]`; k kuş, uzak ilçe ve kuş bakışı, g gemi ve yarıda kesme, s azaltılmış hareket). Haritanın geri parlamadan saydamlaştığına, kuşun ilk andan başlayarak ekranın ortasında durduğuna ve geçiş sürerken yeni iş açılmadığına bakar.
- `eminonu.js ADRES/bogaz/ [tel]`: Eminönü rıhtımı. Parçaların araç yoluna taşmadığını, vapur seferinin gemiyi sıçratmadan başlayıp bittiğini, kuşun bağlı teknenin içinde kalmadığını, kıyı insanlarının sınıra takılmadığını dener.
- `isit.js ADRES/bogaz/ [kalite] [tel]`: açılıştaki ekran kartı hazırlığının gerçekten çizildiğini, hiçbir çizimin geri çevrilmediğini dener.
- `kumanda.js`: klavye, fare, makine kolu, harita ve gezi düğmelerini dener.

## Ana sayfadaki tanıtım filmi

1. `python3 film-yap.py /yol/film.html`: gezinin yalnızca çekime yarayan, yüksek ayrıntılı sürümünü kurar. `k/` değişmez; değişiklikler geçici kopyada yapılır. Modüllerdeki bir satır değişmişse betik hangisi olduğunu söyleyip durur.
2. `TEK=/yol/film.html node tarayici.js 9201 3 2560x1440`, ardından `film.js` sayfaya yüklenir. `FILM.bak('kiz', 2)` tek kare önizler; `FILM.kare('kiz', i)` sırayla çizer, dosya adı `kiz-000.jpg` biçimindedir. Ekran kartsız makinede dört süreçle 876 kare bir saatten biraz uzun sürer.
3. `python3 film-kurgu.py /karelerin/klasörü`: erimeler, renk ve `onizleme/seyir-film*` dosyaları. Sitedeki dosya artık bunun devamlı hâlidir; bu betik tek başına çalıştırılırsa ikinci film kaybolur, ardından 4. adım gerekir.
4. `python3 devam-film.py /kareler /ilk-film`: ilk filmi bulutun içinden ikinci filme (`k1` … `k8`, 2560 × 1440 kareler) bağlar; `onizleme/seyir-film*` dosyalarını ve `site/film.json`'u yazar (bölümler, süre, sürüm). Ardından `yap.py`, `kaynak/build.js` ve `site/build.js` çalıştırılır. `/ilk-film` klasöründe ilk filmin tek başına, Ortaköy sahnesi değişmiş hâli (`seyir-film-2k.mp4`, `seyir-film-k.mp4`) durmalıdır: `python3 sahne-degistir.py /eski-ilk-film /ortakoy-kareleri /ilk-film` yazar (eski ilk film depoda `93ddc7f4` sürümünde). Köprü bu açıda görünmez. `--dene` özet, `--dene --gecis` bağlantı yerlerini küçük resimle yazar.
Seyr-i açılışında film oynamaz (2 Ocak 2027); `node acilis.js SİTE [tel]` bunu, başlangıç ekranını ve "Ziyarete başla" düğmesini dener.

## Seçim için on film

Bulut katmanı 2 Ocak 2027'den beri 2000-2850 metrededir; eski 600-1380 metreye göre yazılmış bulut sahneleri (`filmler.js`, `j` ve `k1`) yeniden çekilecekse kameranın yüksekliği de değişmelidir.

`filmler.js` aynı sürüme yüklenir ve on filmin elli çekimini tutar (`a1` … `j5`, çekim başına 3,5 saniye, saniyede 24 kare). `FILM.bak('c2', 1)` tek kare önizler, `FILM.kare('c2', i)` sırayla çizer. Ekran kartsız makinede dört tarayıcıyla 1600 × 900 bir kare yaklaşık 4 saniyedir; on film dört buçuk saat sürer.
`python3 filmler-kurgu.py /çekimler /çıktı [harfler]` çekimleri erimelerle birleştirir, rengi verir ve sitenin kendi müziğini ekler.

`python3 tek-film.py /çekimler çıktı.mp4 "10.1 3.1 1.1"` seçilen sahnelerden, verilen sırayla tek film kurar (numara: film.sahne).

**Kamera hareketleri değişik örnek film (31 Aralık 2026):** ilk sekiz sahnenin yeni çekimi `filmler.js` içinde `k1` … `k8`dir (dokuzuncu, köprü sahnesi 31 Aralık'ta site sahibinin isteğiyle çıkarıldı); her birinde kamera başka yerden başlar ve başka türlü gider. Saniyede 30 kare çizilir (`window.FILM_FPS = 30`, `filmler.js`den önce). `python3 gecisli-film.py /kareler çıktı.mp4` sahneleri yedi ayrı geçişle bağlar (bulut, yana savrulma, su, lomboz, yukarı savrulma, burgu, gün ışığı) ve kesmeleri müziğin vuruşuna denk getirir; `--dene` geçişlerin yalnızca ortasından kare yazar. `numpy` ve `opencv-python-headless` ister. Bir sahne baştan sona tek tarayıcıda çizilmelidir: ortadan başlatılırsa teknenin köpük izi kopar, bulutlar yerinden oynar, küreklerin sırası değişir (31 Aralık 2026 çekiminde görüldü). Sahneyi bölmek gerekirse önceki karelerin su ve bulut adımları şehir çizilmeden yürütülür, `uBulut` ilk parçadaki değere getirilir.

## Yaklaşınca açılan yer adları

`python3 ../yer-adlari.py`, `veri/rehber.json` ile `veri/havuz.json`'dan `k/22za-yeradlari.js` dosyasını üretir. Bu dosya elle değiştirilmez. Aynı yer iki adla görünüyorsa `ATLA` ya da listedeki `ad=yeni ad` yazımı düzeltilir.

## Rota tanıtım filmleri

1. `python3 ../yap.py --tek /yol/tek.html`, sonra `TEK=/yol/tek.html node tarayici.js 9201 1 1280x720` ("hazir" yazana kadar bir iki dakika).
2. `python3 tanitim-cek.py 9201 /kareler r1` (birden çok rota yazılabilir). Var olan kareyi atlar, yarıda kalırsa kaldığı yerden sürer. Ekran kartsız dört çekirdekte dört tarayıcı birlikte saniyede yaklaşık 0,8 kare çizer; sekiz rota 4 saat sürer.
3. `python3 tanitim-kur.py /kareler r1`: filmleri ve kapakları `onizleme/`ye, durakların saniyelerini `site/tanitim.json`a yazar. Ardından `node site/build.js`.

`tanitim.js` ışığın saatini rota rota tutar (`SAAT`); hız `HIZ`tedir. Kareler çekilirken `k/22zf-tanitim.js` değişmemelidir: yol değişirse eski ve yeni kareler birbirini tutmaz.
