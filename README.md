# Ziyaret Rehberim

İstanbul ziyaret ve gezi rehberi (8 rota, 98 durak): https://ziyaretrehberim.com/

Bu depo sitenin kendisidir: ana sayfa, üç başlık ve sekiz rota sayfası, Ulaşım (nereden binilir, nerede inilir: tek cevap ve hareketli harita), Ücretler ve Saatler,
Ziyaret Âdâbı, Hesabım, Rotalarım ve harita uygulaması. Ziyaretçi konumunu görür, bir başlık seçer (Manevi Ziyaretler, Tarihî Rotalar,
Tarihî Camiler), kendine en yakın rotayı kurar, "Rotayı başlat" ile adım adım tarif alır, giriş yaptıysa rotayı kaydeder
ya da Google Haritalar / Apple Haritalar'da açar.

## Yayın

Adres: https://ziyaretrehberim.com/ (kökteki `CNAME` dosyası bu adresi belirler). Alan adında kök için GitHub Pages'in dört A kaydı
(185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) ve `www` için `yunuskecik782-lang.github.io` CNAME kaydı vardır.
Site 18 Kasım 2026 akşamı bu adrese bağlandı; öncesinde aynı adreste WordPress sayfaları duruyordu, bu depo da
`harita.ziyaretrehberim.com` adresinde (site `/yeni/` altında önizleme olarak) yayınlanıyordu.

Site GitHub Pages ile `gh-pages` dalından yayınlanır. `main` ve `gh-pages` aynı içeriği taşır;
her güncellemede ikisi birlikte gönderilir: `git push origin main main:gh-pages`.
Yönetim paneli de (aşağıda) iki dalı aynı kayda taşır. Panelden yayın yapılmış olabileceği için depoda çalışmaya başlamadan önce
`git pull` yapılır.

Geri almak için: alan adında kökteki dört A kaydı silinip WordPress.com'un varsayılan A kayıtları geri getirilir, `www` kaydı
yeniden `ziyaretrehberim.com` yapılır. WordPress sayfaları silinmedi; alan adı geri dönünce eskisi gibi açılır.

## Dosyalar

Üretilen dosyalar elle düzenlenmez; kaynak değişir, sonra iki komut çalışır: `node kaynak/build.js && node site/build.js`.

- `index.html`, `404.html`, `sitemap.xml`, `robots.txt` ve `a/`, `rota-olustur/`, `guzergahlar/`, `ulasim/`, `ucretler-ve-saatler/`,
  `ziyaret-adabi/`, `hesabim/`, `rotalarim/`, `yonetim/`, `durak/`, `hakkimizda/`, `ramazan/`, `tarihte-bugun/`, `en/` klasörleri: site sayfaları. `node site/build.js` yalnızca bunları
  (`KLASOR` listesi) silip baştan yazar.
- `harita/index.html`: harita uygulaması; betiği `harita/app.js`, stili `harita/app.css` dosyasındadır (tarayıcı saklasın diye ayrı). Üçünü `node kaynak/build.js` üretir. Leaflet ortak `/a/` dosyasından gelir. Site sayfalarına `?gomulu=1` ile gömülür.
- `404.html`: olmayan adreslerde çıkar. Eski önizleme adreslerini (`/yeni/…`) ve eski "Hakkında" sayfasını yeni yerlerine yönlendirir.
- `site/build.js`: sayfaları üretir. Adres sabitleri (`KOK`, `HARITA`, `ALAN`) en üsttedir. Rota ve durak sayıları veriden hesaplanır.
- `site/io.js`: iki üretim betiğinin dosya okuma ve yazma katmanı. Betikler dosyaya doğrudan dokunmaz; böylece aynı betikler
  yönetim panelinde, tarayıcının içinde de çalışır. Bu yüzden betiklerde `require`, `fs`, `path` kullanılmaz.
- `site/veri-yaz.js`: `kaynak/data.js` içindeki `PANEL:BAS` … `PANEL:SON` bölümünü (rotalar, konseptler, duraklar) yeniden yazar.
  Paneli de bu işlev kullanır. `node site/veri-yaz.js` dosyayı aynı biçime getirir.
- `site/yonetim.js`, `site/yonetim.css`: yönetim paneli (`/yonetim/`).
- `site/icerik.js`: Ulaşım, Ücretler ve Saatler, Ziyaret Âdâbı metinleri. Bir maddeyi değiştirmek ya da eklemek için yalnızca bu dosya düzenlenir.
- `site/rota-metin.json`: rota sayfalarındaki açıklamalar ("Güzergâh hakkında", "Nasıl gidilir?", ipucu) ve çocuk soruları (`cocuk`).
- `site/durak-ek.json`: durağın kaynağı, son kontrol günü, saat kuralı, kolaylıkları ve sayfa adresi; `site/durak.js` durak sayfalarını üretir.
- `site/ekler.js`: ücret ve saat tabloları, "Bu rotayı kolaylaştır" bölümü, öğretmen sayfası, "Kaç saatin var?" ve Hakkımızda sayfası.
- `site/simdi.js`: "Kaç saatin var?" hesabı (Güzergâhlar sayfası). `kaynak/plan.js`: saat notunu çözen, "şu an açık mı" sorusunu cevaplayan ve güneşi hesaplayan ortak dosya.
- `site/durak-yazi.json`: durağın uzun yazısı (kimdir, tarihi, mimarisi, hikâyesi, gezerken bak) ve kaynakları; durak sayfasında "Yakından tanı" bölümü.
- `site/tarih.json`, `site/bugun.js`: ana sayfadaki "Bugün İstanbul'da", `/tarihte-bugun/` sayfası, durak sayfasındaki çizim ve "Bu durağın tarihinden" kartı.
- `kaynak/cizim/`: yapıların ince çizgi resimleri. `node kaynak/cizim/yap.js` kurar (`kaynak/cizim/svg/`, `site/cizim.json`, bölümler `site/cizim-bolum.json`); `node site/build.js` yalnızca `a/cizim/` klasörüne kopyalar.
- `site/cizim.js`: aynı yapıların ilk, düz ön görünüşlü çizimleri. Kullanılmaz, karşılaştırma için durur; site sahibi onaylarsa silinir.
- `site/ramazan.json`, `site/ramazan.js`, `site/ramazan-sayfa.js`: Ramazan sayfası (bilgi, sayfa, tarayıcıdaki gün seçimi).
- `site/yuruyus.json`: hazır rotaların ve Ramazan akşamı rotasının önceden hesaplanmış yürüyüş yolu; `kaynak/yuru-yol.py` üretir.
- `site/olanak.json`: yakındaki tuvalet, çeşme ve banklar (OpenStreetMap); `kaynak/olanak.py` üretir.
- `kaynak/aylik.js`: aylık kontrol listesi (saat, ücret ve tarife kaynakları, kırık bağlantı, eskiyen bilgi). Hiçbir dosyayı değiştirmez.
- `site/site.css`, `site/site.js`: görünüm ve davranış (harita, sokak tarifi, ulaşım önerisi, hesap).
- `site/ara.js`: arama motoru. Sitenin arama penceresi ve haritadaki durak araması aynı dosyayı kullanır.
- `site/gecis.js`: listedeki durak çiziminin durak sayfasına büyümesi (sayfa geçişi); çizimli sayfaların başına yazılır.
- `site/duy.js`, `site/sayac-ayar.json`: adsız sayaç (kod boşken kapalı) ve rota sonu yanıtının gönderimi; site ve harita birlikte kullanır.
  Masaüstünde (900 pikselden geniş) sayfa pencereyi doldurur: logo en solda, "Giriş yap" en sağda; üst şeritte menü düğmesi yoktur.
  Sol kenarda hep görünen 60 piksellik ince bir şerit vardır: en üstte menü düğmesi, altında bölüm kısayolları. Menü düğmesi sol sütunu
  açar: filtreler ve pratik bilgi (`yanCubuk` işlevi, `site/build.js`). Sütunun başındaki koyu "Menü"
  çubuğu onu kapatır. Sütun 1480 pikselden geniş ekranda sabit durur; kapatılırsa tercih o tarayıcıda saklanır (`zr.yan`), daha dar
  ekranda sayfanın üstüne açılır. Telefonda sütun ve ince şerit yoktur, tam ekran menü vardır:
  kutusuz ve simgesiz bir yazı listesi; Güzergâhlar başta kapalıdır, dokununca başlıklar açılır.
  Görünüm (21 Kasım 2026'dan beri) ATLAS'ın "Kurumsal Lacivert" düzenini örnek alır: soğuk açık gri zemin, beyaz kart, hafif gölge, lacivert
  yazı ve düğme (`--ink`, `--koyu`), küçük köşeler (kart 14-16, kutu 8-10 piksel), altın yalnızca ince çizgi ve
  rakam rozetinde. Renkli zeminler ve renkli yazılar yoktur; bütün rotalar tek mürekkep rengindedir (`--murekkep`).
  22 Kasım 2026'da 40 kurumsal sitenin (e-Devlet, bakanlıklar, GOV.UK ve benzerleri) incelemesine göre sadeleştirildi: düğmeler düz
  lacivert (parlama ve geçiş rengi yok), kart gölgeleri ince, etiketler büyük harf yerine cümle düzeninde, odak halkası 3 piksel lacivert
  (lacivert zeminde beyaz), başlıklardaki altın alt çizgi kaldırıldı. Bu kurallar `site/site.css` ve `kaynak/app.css` sonundaki
  "Kurumsal sadeleştirme" bölümündedir.
  22 Kasım 2026'dan beri sol sütun ve ince şerit beyazdır (Stripe'taki sade düzenden ilham): ince kenar çizgisi, gri bölüm başlıkları,
  açık mavi kutuda iki tonlu simgeler (`ICON2` ve `ic2`, `site/build.js`; dolgu parçaları `.t` sınıfıyla rengin açık tonudur), seçili satırda
  açık mavi zemin ve solda lacivert çizgi. Sayfanın başı maviden beyaza geçer (`body::after`, sayfayla kayar), sayfanın sonu alt bilginin
  üstündeki şeritte beyazdan laciverte geçer (`.alt::before`).
  Üst şeridin sağındaki kişi düğmesi yuvarlaktır (`.kisi`, `.giris`): girişliyken adın baş harfi lacivert dairede görünür. Dokununca
  küçük bir menü açılır (`#kisi-menu`: Profil ya da Giriş, Ayarlar, Rotalarım, Çıkış; davranışı `site/site.js` içinde `hesapYaz` ve
  menü bloğu). Hesabım sayfası (`hesapSayfa`, `AYAR_KAT`, `AYAR`) ana sayfadaki gibi kutularla kategorilere ayrılır: Profil, Görünüm,
  Harita ve yol tarifi, Okuma ve erişilebilirlik, Verilerin, Hesap ve güvenlik. Profil dışındakiler yalnızca girişliyken görünür. Harita ve okuma ayarları
  bu cihazda saklanır ve harita uygulamasıyla aynı anahtarları kullanır (`zr.katman.2`, `zr.navkatman`, `zr.navyon`,
  `zr.ses`, `zr.yol.izin`); yazı boyutu `zr.yazi` ve kontrast `zr.kontrast` sayfa başındaki betikle `html` etiketine yazılır. Üst şerit
  bu ayardan etkilenmez. Verilerin bölümü rotaları JSON dosyası olarak indirir ve geri yükler (alanlar denetlenir, aynı rota iki kez
  eklenmez), yürüyüş yolu önbelleğini (`zr.yolc.*`) ve ayarları siler.
  Site içi arama: üst şeritteki "Ara" düğmesi (kısayol `/`) ve ana sayfa kapağındaki alan aynı pencereyi açar (`ARA_KUTU`, `site/build.js`;
  davranışı `site/site.js`). Dizin `a/ara.json` her üretimde yazılır: rotalar, duraklar (`#durak-<n>` bağlantısıyla) ve sayfaların
  sayfaların bölümleri (`bolumListe`). Arama tarayıcıda yapılır, Türkçe harfler ve şapkalar eşit sayılır.
  Alt bilgi lacivert ve sütunludur (Güzergâhlar, Pratik bilgi, Site); en altta kaynaklar ve "Son güncelleme" (üretim günü, İstanbul saati).
  Gizlilik (`/gizlilik/`) ve Erişilebilirlik (`/erisilebilirlik/`) sayfaları `metinSayfa` ile üretilir; metinler sitenin gerçekte yaptığını
  anlatır. Yeni bir veri işlemi eklenirse önce bu metinler güncellenir.
  "Güzergâhlar" açılır menüsü küçük ve düz bir listedir: başlıklar ve altlarında rotalar.
  Rakam rozetleri (`.no`, `.sira.altin`, `.guz-no`): açılan soluk altın zemin, koyu rakam. Renkleri `--altin-gr`, `--altin-yazi` ve `--rozet-*`
  değişkenlerinden gelir. Altın yazı rengi olarak kullanılmaz, yalnızca zemin ve çizgidir. Harita uygulamasındaki sıra kutusu (`.bdg`) açık
  gridir; altındaki ince çizgi durağın haritadaki işaret rengidir.
  Kategori simgeleri (`RESIM` ve `rs()`, `site/build.js`) gerçek yapılardan sadeleştirilmiş tek renk çizimlerdir: kavuklu mezar taşı ve servi,
  Kanuni Türbesi gibi revaklı türbe, Süleymaniye gibi dört minareli cami, Galata Kulesi, kara surları, pusula. Fotoğraf değildir, dışarıdan dosya yüklenmez.
  Sayfa geçişinde bilerek efekt yoktur: tarayıcı eski sayfayı yeni sayfa çizilene kadar tutar, tek karede değiştirir (titreme olmasın diye).
  Aşağıdaki bölümler kaydırınca belirir; açılışta ekranda olan içerik hiç gizlenmez.
  Arka plan (`.zemin`; `ZEMIN` ve `ZEMIN_CSS`, `site/build.js`): beyaza yakın zemin, çok soluk, durağan Selçuklu yıldızı deseni (`.z-desen`;
  sekiz köşeli yıldız ve haç), ortayı açık tutan beyaz bir örtü (`.z-sis`) ve iki yumuşak ışık. Desen karosu betikte
  çizilir; ikinci seçenek şemsedir (Osmanlı cilt süslemesindeki dilimli madalyon). Lale kafesi site sahibinin isteğiyle kaldırıldı; üçgen ya da
  soyut geometrik dolgu kullanılmaz.
  Zemin hareket etmez (21 Aralık 2026, bkz. "Hız").
- `kaynak/data.js`: rotalar, duraklar, koordinatlar, hazır başlangıç noktaları. Her durağın son alanı kalıcı anahtarıdır
  (`r1-4` gibi); sıra ya da rota değişse de aynı kalır, ziyaretçilerin kayıtlı rotaları bozulmaz. Elle durak eklerken yeni,
  benzersiz bir anahtar verilir ve var olan anahtarlar değiştirilmez.
- `kaynak/app.css`, `kaynak/body.html`, `kaynak/app.js`: harita uygulamasının arayüzü, rota hesabı, kaydetme ve dışa aktarma.
  Panelde üç sekme vardır: Hazır rotalar (her rota tek satırlık kart), Keşfet (üstte tek satırlık rota özeti ve başlangıç noktası,
  iki satıra sığan kategori düğmeleri, sonra yakından uzağa durak listesi) ve Rotam. "Rotayı başlat" çubuğu yalnızca Rotam sekmesinde
  görünür (`syncGo`); Keşfet'teki "Rotama git" oraya götürür. Rota çizgisinin üstünde gidiş yönüne doğru küçük noktalar akar (`.rt-akis`).
  Keşfet'te en yakın beş durak görünür (`LISTE_KISA`), kurulan rota hemen altındadır (`rotaKisaHtml`); haritanın üstünde kategori düğmesi, sağında
  sütun yoktur (site sahibinin isteği, 27 Aralık 2026). "Tümü" düğmesi hiçbir yerde yoktur.
  Harita işaretleri renksizdir (site sahibinin isteği, 27 Aralık 2026): beyaz gövde, ince mürekkep kenar, içinde yerin türünü söyleyen çizgi simge
  (`MK_TUR`, `MK_SIMGE`). Rotadaki ve seçili işaret tersine döner; seçilince çizim yeniden çizilir. Yeri yaklaşık olanların kenarı kesiklidir.
- `kaynak/build.js`: harita uygulamasının parçalarını birleştirir. Sitenin bu alan adındaki yolu `SITE_YOL` sabitindedir.
- `kaynak/yol.js`: sokakları izleyen yürüyüş yolu ve dönüş tarifi. Hazır rotaların yolu sitede saklıdır (`site/yuruyus.json`, "Büyümeye hazırlık"
  bölümü); yalnızca orada olmayan bacaklar OpenStreetMap verisiyle çalışan açık yol tarifi sunucusuna (FOSSGIS · routing.openstreetmap.de) sorulur.
  Sunucuya yalnızca o bacakların uçlarındaki enlem ve boylam gider. Ziyaretçinin kendi konumu,
  ekranda sorulup "evet" denmedikçe gönderilmez. Sunucu yanıt vermezse çizgi kuş uçuşuna döner. Ücretsiz bir topluluk hizmetidir, garanti vermez.
- `kaynak/hesap.js`: kullanıcı adı ve şifreyle hesap. Sunucu yoktur: hesap ve kayıtlı rotalar yalnızca o cihazda, o tarayıcıda durur;
  şifrenin kendisi saklanmaz (rastgele tuzla PBKDF2-SHA-256 özeti tutulur). Şifre sıfırlanamaz. Rota kaydetmek için giriş gerekir.
  Görünüm ayarları da buradadır (Hesabım sayfasındaki "Görünüm" kartı): rozet rengi, arka plan deseni, rota çizgisinin rengi ve biçimi,
  harita işaretlerinin biçimi, hareket. Seçenekler `G_SEC` içindedir (ilk değer varsayılandır); kart `gorunumHtml()` ile çizilir (`site/site.js`).
  Seçim hesaba bağlıdır ve o cihazda durur (`zr.gorunum.u.<hesap>`); giriş yapınca etkin kopyaya (`zr.gorunum.v1`) alınır, çıkışta silinir.
  Sayfa, seçimi `<html>` üzerine `data-rozet`, `data-desen`, `data-cizgi`, `data-stil`, `data-isaret`, `data-hareket` olarak yazar;
  renkler ve biçimler bu niteliklere bağlı CSS ile değişir. Sayfa başındaki küçük betik bunu ilk çizimden önce uygular.
  Yeni bir seçenek eklemek için: `G_SEC`'e değer, `site/site.js` içindeki `G_AD`'a ad, CSS'e o değerin kuralı eklenir.
- WordPress.com hesabıyla giriş (`kaynak/hesap.js`, "WP" bölümü): `WP_ISTEMCI` sabitine developer.wordpress.com/apps üzerinde açılan
  uygulamanın "Client ID" sayısı yazılınca açılır; boşken Hesabım sayfası eski hâliyle (kullanıcı adı ve şifre) çalışır. "Client Secret"
  kullanılmaz ve depoya yazılmaz. Uygulamanın "Redirect URLs" alanı `https://ziyaretrehberim.com/hesabim/`, "Javascript Origins" alanı
  `https://ziyaretrehberim.com` olmalıdır; adres değişirse ikisi de orada güncellenir. Akış: ziyaretçi WordPress.com'un ekranına gider
  (hesabı yoksa orada e-postasıyla açar, şifresini orada yeniler), onay verince `/hesabim/` adresine kısa ömürlü bir jetonla döner.
  Jeton adres çubuğundan hemen silinir, hiç saklanmaz; onunla yalnızca kimlik sorulur (kapsam `auth`) ve ad ile kullanıcı adı alınır,
  e-posta adresi alınmaz. Hesap o cihazda `wp:<WordPress.com kullanıcı numarası>` kimliğiyle tutulur. Kayıtlı rotalar ve görünüm ayarları
  bu yolda da yalnızca o cihazda durur; üye listesi tutulmaz. Giriş açıkken yeni "cihaz" hesabı açılmaz; cihazdaki eski hesapla giriş ve
  eski hesabın rotalarını taşıma (eski şifre sorulur) yerinde kalır. WordPress.com bu tarayıcı akışını "eski" (legacy) diye anar; kaldırırsa
  giriş için küçük bir sunucu gerekir.
- E-posta ve şifreyle üyelik (`kaynak/hesap.js`, Firebase bölümü; 22 Kasım 2026'dan beri asıl giriş yolu): Google Firebase
  Authentication'ın herkese açık REST adresleri kullanılır, kütüphane yüklenmez. `FB_API` sabiti Firebase projesinin ("ziyaret-rehberim")
  web yapılandırmasındaki `apiKey` değeridir; herkese açık bir değerdir, koruma Firebase'deki yetkili alan adı listesinden gelir
  (Authentication > Settings > Authorized domains: `ziyaretrehberim.com`). Hizmet hesabı anahtarı gibi gizli değerler depoya yazılmaz.
  Akış: üye olunca adına doğrulama maili gider; doğrulanmamış adresle giriş yapılmaz (ekranda "yeniden gönder" düğmesi çıkar).
  "Şifremi unuttum" yenileme bağlantısı yollar; kayıtlı olmayan adrese de aynı yanıtı verir. Maillerin dili `X-Firebase-Locale: tr`
  başlığıyla Türkçe istenir; gönderen adı ve metinler Firebase'de Authentication > Templates bölümünden değişir.
  Şifre ve Firebase jetonu saklanmaz; hesap o cihazda `fb:<Firebase kullanıcı kimliği>` olarak, adı ve e-posta adresiyle tutulur.
  Hesap silme şifreyi yeniden sorar ve hesabı Firebase'den de siler. `FB_API` boşken bu yol görünmez; WordPress.com ile giriş açıksa
  e-postayla üyeliğin altında "ya da" diye ikinci seçenek olarak durur. Gizlilik sayfası `FB_API` doluysa Firebase paragraflarını ekler.
  Yerel denemede (localhost) `ZR_FB_API` ve `ZR_FB_TABAN` ile taklit bir sunucuya bağlanır; gerçek Firebase'e gidilmez.
- Rota sayfalarının düzeni (`rotaSayfa`, `site/build.js`): başlık ve bilgi hapları, altında sayfa içi kısa yollar (`.atla`: Nasıl gidilir,
  Duraklar, Yürüyüş tarifi, Ziyaret âdâbı), harita, sonra "yola çıkmadan" notları (`.once`: rotanın ipuçları durak listesinden önce durur),
  duraklar, Güzergâh hakkında, Nasıl gidilir, Duraklar arası yürüyüş ve en altta önceki ile sonraki rotaya geçiş (`komsu`, `.rota-gec`).
  "Bugün kapalı" notu (`bugunKapali`, `site/site.js`): bir durağın saat notunda bugünün adı ile "kapalı" aynı parçada geçiyorsa
  ("Pazartesi kapalı", "cuma turistik ziyarete kapalı") o parça kartta "Bugün" etiketiyle belirginleşir ve durak listesinin üstünde
  hangi durakların etkilendiğini söyleyen kısa bir not çıkar. Yeni bilgi üretilmez, yalnızca sayfadaki saat notu okunur; gün İstanbul
  saatine göre belirlenir. Saat notunun yazımı değişirse (gün adı ve "kapalı" aynı " · " parçasında olmalı) not çıkmaz, sayfa bozulmaz.
  Telefonda durak kartındaki iki düğme tek satırda durur.
- Yürüyüş mesafesi tek sayıdır ve tek yerden gelir: rotanın `km` alanı (`ROUTES`, `kaynak/data.js`). Ana sayfa kartları, harita uygulamasındaki
  hazır rotalar, rota sayfasının başlığındaki bilgi satırı ve önceki/sonraki rota kartları bu alanı yazar (`KM_HAP`, `site/build.js`;
  `rota-metin.json` içindeki "… km yürüyüş" satırı yalnızca yer tutar). Alandaki sayılar sokaktan ölçülen toplamlardır: yürünen etapların
  yol tarifi hizmetindeki uzunluğu ile durağın yola uzaklığı toplanır, taşıtla geçilen aralar sayılmaz (19 Kasım 2026 ölçümü: 5,3 · 2,9 · 6,9 ·
  10,1 · 6,5 · 6,5 km). Rota sayfası açılınca harita yolu yeniden ölçer; başlıktaki satır ve haritanın altındaki satır ölçülen sayıyla eşitlenir
  (`tarifYaz`, `site/site.js`), yol alınamazsa ikisi de `km` alanını gösterir. Durak eklenir, çıkarılır ya da yeri değişirse `km` alanı
  rota sayfasının haritasının altında yazan sayıyla güncellenmelidir.
  Aynı avlu kuralı (`iste`, `kaynak/yol.js`): art arda iki durak birbirine, bağlandıkları sokaklardan daha yakınsa (aynı hazire, aynı yapı)
  sokağa çıkıp geri dönen yol yerine doğrudan bağlanır; aynı yerdeki duraklar "aynı yerde" görünür. Bu kural değişirse rota sayfasının
  cihazdaki yol kaydı anahtarındaki sayı (`zr.yolc.2.`) artırılır.
- `kaynak/vendor/leaflet/`: Leaflet 1.9.4 (BSD-2-Clause, lisansı klasörün içinde).
- `kaynak/vendor/maplibre/`: MapLibre GL JS 5.24.2 (BSD-3-Clause, lisansı klasörün içinde). Derlemeye girmez, sayfa dosyayı doğrudan buradan yükler. Sürüm değişirse
  `kaynak/build.js` içindeki `MAPLIBRE` de değişir.
- `kaynak/gl.js`: `/harita/` uygulamasının akıcı altyapısı. Leaflet'in app.js'te kullanılan adlarını MapLibre üzerinde karşılar; harita biçimi (renkler, yollar, yazılar) da buradadır.
  Sokak verisi OpenFreeMap'ten gelir (tiles.openfreemap.org, anahtarsız, ücretsiz). Harita düzdür, eğim kapalıdır. Yedekler: vektör karoları gelmezse OpenStreetMap resim karoları;
  cihaz ekran kartıyla çizemiyorsa Leaflet. Deneme için `/harita/?altyapi=leaflet` ya da `?altyapi=maplibre`. Rota ve ulaşım sayfalarındaki küçük haritalar ile panel Leaflet kullanır.
- `kaynak/vendor/yazi/`: sitenin ve harita uygulamasının iki yazı tipi, Inter ve Plus Jakarta Sans (SIL Open Font License 1.1,
  lisansları ve kaynak notu klasörün içinde). Yalnızca sitede geçen harflerle küçültülmüş tek dosyalardır; site kendi sunucusundan
  verir (`a/`); site sayfaları ve harita uygulaması Google'a yazı tipi isteği göndermez (yalnızca yönetim paneli hâlâ Google Fonts kullanır). `font-display: optional`: yazı tipi hemen hazır değilse sayfa yedek yazı tipiyle açılır ve
  sonradan değişip kaymaz.
- "Rotayı başlat" (adım adım tarif) aynı düz (2B) Leaflet haritasında çalışır; ek kütüphane yüklenmez, dokununca hemen açılır.
- `onizleme/`: sitede kullanılan görseller. Ana sayfa kapağındaki üç gerçek fotoğraf (`kapak-*.webp`, liste `site/build.js` içinde `KAPAK_FOTO`) Unsplash'tandır; üçünün sayfasında da "Free to use under the Unsplash License" yazar (ticari kullanım serbest, ad belirtme şartı yok; 25 Aralık 2026'da okundu): `suleymaniye-halic` https://unsplash.com/photos/2uemAqyp9rk (gök rengi doğal maviye çekildi), `suleymaniye-kubbe` https://unsplash.com/photos/ukXyJKPg94s (alttaki hat yazısı düğmelerin altında kalmasın diye kırpıldı), `sultanahmet` https://unsplash.com/photos/_63Z9xUczLU . `kapak-paylasim.jpg` paylaşım görselidir. Lisansı bilinmeyen eski kapak (`ana-kapak*`) site sahibinin onayıyla silindi, geri konmaz;
  kaynağı ve lisansı henüz yazılmadı. `ana-harita.jpg` ve telefondaki `ana-harita-2-900.webp` OpenStreetMap haritası üzerinde üretilmiştir
  (© OpenStreetMap katkıda bulunanlar). `rota-r*` ve `kapak-r*` görsellerini `node kaynak/rota-gorsel.js` çizer (OpenFreeMap karoları, © OpenMapTiles © OpenStreetMap);
  bir rotanın durakları değişince yeniden çalıştırılır, `site/build.js` içindeki `rotaSet` sayısı (`?v=`) artırılır. `zr-simgeler.png` simge şerididir: Lucide (ISC) ve Tabler Icons (MIT) simgelerinden derlenmiştir.

Arama motorları: site sayfaları açıktır (`sitemap.xml`). Hesabım, Rotalarım, 404, yönetim paneli ve tek başına harita uygulaması (`/harita/`) kapalıdır (`noindex`).

## Aydınlık tema (20 Aralık 2026)

Site sahibinin isteğiyle koyu zeminler kaldırıldı. `site/site.css` ve `kaynak/app.css` dosyalarının sonundaki "Aydınlık tema" bölümleri
renk değişkenlerini ve birkaç yüzeyi değiştirir; sayfa düzeni ve üst şerit aynıdır. Geri almak için bu iki bölümü silip iki üretim komutunu
çalıştırmak (ya da 04a67e4 kaydına dönmek) yeterlidir.

- Ana renk açık lacivert (`--koyu: #2459B8`, düğmede `#3470D6` tonundan başlar; beyaz yazıyla en az 4,7:1 kontrast). Yazı rengi koyu lacivert kalır (`--ink`).
- Altın daha parlak (`--altin: #D4A537`); yine yalnızca çizgi ve rakam rozetinde, yazı rengi olarak kullanılmaz.
- Kartlar yarı saydam camdır (`--cam`), bulanıklık kullanılmaz; "Yüksek kontrast" seçiliyken düz beyaz kalır.
- Alt bilgi koyu lacivert yerine açık cam zemindir; üstünde ince altın çizgi vardır.
- Sayfalar arası geçiş tarayıcının kendi yumuşak geçişidir (`@view-transition`); desteklemeyen tarayıcıda eskisi gibi anında değişir. "Hareketi azalt" seçiliyse kapalıdır.
- Harita uygulaması telefonun karanlık kipinde de açık renkte kalır (`kaynak/build.js`, `<html data-theme="light">`).
- Simge: `onizleme/zr-simge.svg` (konum işareti içinde altın kubbe) ve 180, 192, 512 piksellik PNG kopyaları. Eski çizim `onizleme/zr-logo.jpg` depoda durur. 21 Aralık’ta yerini `zr-z.svg` aldı.
  `manifest.webmanifest` telefonda "Ana ekrana ekle" için ad, simge ve renkleri verir.

## Yönetim paneli

Adres: https://ziyaretrehberim.com/yonetim/ (alt bilgide "Yönetim" bağlantısı). Durakların adı, türü, yeri, açıklaması, saati ve konumu,
durak sırası, rota bilgileri ve rota sayfası metinleri buradan değiştirilir; haritaya dokunarak yeni durak eklenir, durak silinir.

Durak formunda "Bugün kontrol ettim" düğmesi ile "Kolaylıklar, kaynak ve uyarı" bölümü, rota formunda "Çocuklar için sorular" vardır. Saat
değiştirilince kontrol günü kendiliğinden bugün olur.

Nasıl çalışır: sunucu yoktur. Panel depoyu GitHub'ın arayüzünden okur, değişiklikleri `kaynak/data.js`, `site/rota-metin.json` ve
`site/durak-ek.json` dosyalarına yazar, iki üretim betiğini tarayıcıda çalıştırır ve değişen dosyaları tek bir kayıt olarak `main` ile `gh-pages`
dallarına birlikte gönderir. Yayın bir iki dakikada siteye yansır. Her yayın depoda bir kayıttır; eski hâl kayıt geçmişinden geri alınır.
Paneli açtıktan sonra depo başka bir yerden değiştiyse panel yayınlamaz, sayfayı yenilemeyi ister.

Giriş: panel anahtarsız açılır ("Paneli aç"); depo herkese açık olduğu için bilgiler okunur ve düzenlenir, ama anahtar bağlanmadan hiçbir şey
yayınlanamaz. İlk yayında üç adımlı pencere açılır (`anahtarBagla`): GitHub'da anahtar oluştur (Fine-grained token; yalnızca bu depo; yalnızca
"Contents: Read and write"), yapıştır (yazma izni hemen denenir), bu cihaz için ad ve şifre belirle ya da yalnızca bu sefer kullan. Saklanan anahtar
o tarayıcıda şifreyle şifrelenir (AES-GCM; PBKDF2-SHA-256, 600.000 tur), açık hâli diske yazılmaz. Şifre unutulursa "Bu cihazdaki kaydı sil" ile
kayıt silinip anahtar yeniden bağlanır. Anahtar GitHub'dan silinirse panel hiçbir cihazda yazamaz.

Mekân rehberi ve Türkiye: `veri/rehber.json` panelin "Mekân rehberi", "Kategoriler", "Padişahlar", "Tarihî hikâyeler" ve
"Türkiye" bölümlerinin verisidir; sitenin ziyaretçi sayfaları bu dosyayı okumaz. Her mekânın bir ili (`il`) vardır. `iller` alanı
81 ilin durumunu (`yayinda`, `pilot`, `sonra`), il notunu ve ilin tarihî rotalarını (mekân kimliklerinin sırası) tutar.
Sitede şimdilik yalnızca İstanbul yayındadır; diğer illerin mekânları ve rotaları yalnızca panelde hazırlanır. İl sınırları
`veri/turkiye.json` dosyasındadır (OpenStreetMap katkıda bulunanlar, ODbL; github.com/cihadturhan/tr-geojson üzerinden alınıp sadeleştirildi).

Panelde henüz olmayanlar: yeni rota açmak ya da rota silmek (rotalar renklere, konseptlere, görsellere ve metinlere bağlıdır),
Ulaşım, Ücretler ve Saatler ve Ziyaret Âdâbı metinleri (`site/icerik.js`), görseller.

## Harita kaynakları

- Sokak haritası: © [OpenStreetMap](https://www.openstreetmap.org/copyright) katkıda bulunanlar.
- Uydu görüntüsü ve yer adları: Esri World Imagery (Esri, Maxar, Earthstar Geographics). 20 Aralık 2026'dan beri bütün haritalar
  sokak haritasıyla açılır; ziyaretçi "Uydu" düğmesiyle uydu görüntüsüne geçerse seçimi o tarayıcıda hatırlanır. Sağlayıcının
  kullanım şartları henüz netleştirilmedi.

## Konum

Konum yalnızca tarayıcıda, ziyaretçinin izniyle kullanılır ve hiçbir yerde saklanmaz. Sokak yolu çizilirken başlangıç noktası,
yalnızca ziyaretçi ekrandaki soruya "evet" derse yol tarifi sunucusuna gider; "hayır" derse ilk etap düz çizgiyle gösterilir.
Soru bir kez sorulur (`izinSor`, `zr.yol.izin`); "Rotayı başlat" aynı yanıtı kullanır. "Hayır" diyen ziyaretçi de adım adım tarifi başlatabilir:
konumu gönderilmez, ilk durağa yön gösterilir, duraklar arasında sokak yolu çizilir (`navGizli`). Sunucunun adresi yalnızca Gizlilik sayfasında yazar. Kurulmakta olan rota sekme kapanana kadar
tarayıcıda tutulur (durakların sırası; ziyaretçinin konumu tutulmaz).
Yürüyüş süreleri dakikada 75 m üzerinden hesaplanır; sokak yolu alınamazsa mesafe kuş uçuşu × 1,3 ile tahmin edilir.

## Z logosu, küme, ziyaret işareti ve Haklarım (21 Aralık 2026)

- **Logo:** `site/build.js` içindeki `zLogo()` (21 Aralık gecesi yenilendi: katlanan şerit gibi üç parçalı Z, alt kolda duran büyük altın iğne, iğnenin çevresinde beyaz boşluk). Üst şeritte adı altında yazar. Hareketi `site/site.css` sonundaki "Z logosu" bölümündedir: oturumun ilk sayfasında çizilir, üstüne gelince yeniden oynar, hareketi azaltan cihazda ve `data-hareket="az"` seçiliyken durağandır. Simge değişirse bağlantılardaki `?s=2` sayısı artırılır (tarayıcı eskisini tutmasın). Simge dosyaları: `onizleme/zr-z.svg` ve `zr-z-180/192/512.png`. Eski `zr-simge*` dosyaları depoda durur, kullanılmaz.
- **Harita:** 16. yakınlığa kadar birbirine değen işaretler sayılı kümede toplanır (`kumele()`, `kaynak/app.js`); rotadaki ve seçili durak kümeye girmez. Keşfet'te durak araması, durakları ekrana sığdırma düğmesi, silme işlerinde "Geri al" vardır. Kategoriler ana sayfadaki başlıklardan ve Keşfet'teki süzgeçten seçilir.
- **Paylaşma:** `/rota-olustur/#durak=r1-1.r1-4` yalnızca durak anahtarlarını taşır; konum ve ad yazılmaz.
- **Ziyaret ettim:** `zr.ziyaret.v1` (durak anahtarı ve işaretlenme anı), `ZR_HESAP.ziyaretler / ziyaretIsle / ziyaretYaz`. Hesaba bağlı değildir, cihazda durur. Toplam "Rotalarım › Ziyaret defterin" bölümündedir.
- **`/haklarim/`:** bu tarayıcıdaki `zr.` kayıtlarını gerçek durumuyla listeler; indirme, tek tek ya da hepsini silme, izin durumu. Yeni bir `zr.` anahtarı eklenirse `site/site.js` içindeki `haklarim()` listesine ve Gizlilik metnine de eklenir. İndirilen dosyada şifre özeti ve oturum bilgisi yoktur.
- **`/yardim/`:** sık sorulanlar (`YARDIM`, `site/build.js`). Düğme adları değişirse burası da güncellenir.

## Hız (21 Aralık 2026)

- **`backdrop-filter` ve sonsuz zemin hareketi kullanılmaz.** İkisi birlikte, sayfa boştayken bile her kareyi yeniden çizdiriyordu; takılmanın ana nedeni buydu. Yerine daha dolu zeminler var.
- Rota çizgisindeki akan noktalar 20 saniye oynar, harita kaydırılırken durur (`akisOynat`). Yol çizilirken az noktayla, bitince bütün noktalarla çizilir.
- Kaydırma, panel sürükleme ve arama işleri karede en çok bir kez çalışır (`requestAnimationFrame`).
- Ana sayfadaki harita, sayfa yüklenip tarayıcı boşa çıkınca başlar; kategoriye basılırsa hemen açılır.
- Görseller: kapak, `ana-harita` ve rota kartları WebP olarak sunulur (`onizleme/*-<genişlik>.webp`). JPEG'ler paylaşım önizlemesi (og:image) ve üretim kaynağı olarak durur; JPEG değişirse WebP kopyaları da yeniden üretilir.
- Leaflet adresi kendi sürümünü taşır (`?v=1.9.4`; `LEAFLET` sabiti iki build dosyasında da aynı olmalı).
- Bağlantının üstüne gelince sayfa önceden indirilir (`speculationrules`; yönetim paneli dışında).

## Rota düzenleme, gün planı ve yolda kullanım (21 Aralık 2026, gece)

- **Rotam** (`kaynak/app.js`, "Rotam" ve sonrası): tutamaktan sürükleyerek sıralama, sola kaydırarak çıkarma, üç nokta menüsü, klavye (Alt+ok, Delete, Ctrl/Cmd+Z). Her değişiklik `degistir()` üzerinden geçer. Yeni durak `enIyiYer()` ile yolu en az uzatan yere girer.
- **Geniş ekran** (1280 piksel ve üstü): Rotam sağda kendi sütununda (`#yan`), liste solda; listeden rotaya sürüklenebilir. Durumu `rotaAcik()` söyler.
- **Gün planı** (`kaynak/plan.js`): durak başına varsayılan ziyaret süresi `ZIYARET` içinde (rota kartlarındaki toplam süreden çıkarıldı, tahmindir), 1,5 km üstü aralar taşıtla sayılır, saat notundan kapalı uyarısı üretilir. Notu olmayan durak için uyarı çıkmaz.
- **Karekod** (`kaynak/qr.js`): kendi üreticimiz, dışarıya istek gitmez.
- **Yol**: hesaplanan bacaklar tutulur (`kaynak/yol.js`, `bacak`); düzenlemede bilinen bacaklar yeniden istenmez, yalnızca değişen bacak altın renkle vurgulanır (`vurgula()`).
- **Geri tuşu**: `geriEsle()` ve `popstate`; açık olan en üstteki şeyi kapatır. Yeni bir açılır ekran eklenirse `katman()` listesine de eklenir.
- **İnternetsiz**: kökte `sw.js` (site/build.js yazar). Sayfalar önce internetten gelir, kopya yalnızca bağlantı yoksa açılır. Harita karoları saklanmaz: tile.openstreetmap.org çevrimdışı indirmeye izin vermiyor.
- **Yeni kayıtlar**: `zr.devam.1` (yarım kalan tarif, konum yok) ve `zr.cevrimdisi.1` (hazırlanan rota). İkisi de Haklarım listesinde ve Gizlilik metninde.
- Rota kaydetmek için giriş gerekmez.

## İletişim formu (22 Aralık 2026)

- `/iletisim/`: konu, mesaj ve isteğe bağlı alanlar (`iletisimSayfa`, `site/build.js`). Üst menüde "Ara"nın solunda, telefonda menüde, alt bilgide ve Yardım sayfasında bağlantısı vardır.
- Gönderi, WordPress.com sitesindeki (258698533) "İletişim Formu" sayfasına (sayfa 83, Jetpack formu) gider ve panelde Form gönderileri bölümüne düşer. Adres, alan adları ve konu listesi `site/icerik.js` içindeki `iletisim` bölümündedir; WordPress'teki form değişirse burası da güncellenir.
- Çalışması için o WordPress sitesinin herkese açık olması ve ana adresinin `ziyaretrehberim.com` olmaması gerekir (o ad GitHub Pages'e bakar).
- Gönderim görünmez bir çerçevede yapılır. WordPress kaydı kabul edince `/iletisim/alindi/` sayfasına yönlendirir, o sayfa forma haber verir. 15 saniyede haber gelmezse ziyaretçiye "onay gelmedi" denir, yazdıkları silinmez ve "Yeni sekmede gönder" düğmesi çıkar (WordPress.com bazı bağlantılarda önce tarayıcıyı denetler; denetim çerçevede bitmeyebilir).
- WordPress.com istenmeyen saydığı gönderileri "Spam" sekmesine koyar; ziyaretçi yine "alındı" görür. O sekmeye de bakılmalıdır.

## Seyr-i İstanbul ve kayan kapak (23 Aralık 2026)

- `/seyr-i-istanbul/` (`seyirSayfa`, `site/build.js`): sayfada yalnızca uygulama vardır (site sahibinin isteği; rota kartları ve anlatım bölümleri kaldırıldı). Siyah bir oda, iki ışık borusu ve bir ekran; gezi (`/bogaz/`) bilgisayarda ekranın içinde kendiliğinden açılır (`iframe`). Telefonda, veri tasarrufunda, 4 GB'tan az bellekte ve hareketi azaltan cihazda "Ziyarete başla" düğmesi bekler. Düğmenin adı da site sahibinin isteğidir; "oyun" sözü ziyaretçiye gösterilmez.
- **Oda ışıkları** (`site/site.js`, `zrSalon`): gezi her beşinci kareyi sayfaya verir; sayfa onu 64 × 40 piksele küçültüp ekranın arkasına ve masaya yansıtır. Piksel okunmaz, ekran kartı beklemez. Boruların rengi gezideki saate ve görünüme uyar.
- Sayfaya `?yer=Ayasofya` eklenirse başlangıç ekranında o mekân seçili gelir (ad, gezideki listedekiyle aynı olmalı).
- **Ana sayfadaki tanıtım filmi** (`FILM`, `onizleme/seyir-film*`): 48 saniyelik tek dosya. İlk 22 saniyesi 22 Aralık'taki kurgudur (Haliç'te martı, Kız Kulesi, Suriçi, Ortaköy, Galata, gün batımı); bulutun içinden ikinci filme geçer (site sahibinin isteği, 31 Aralık 2026): sekiz sahne, her birinde kamera başka yerden başlar, yedi ayrı geçişle bağlanır. 15 Temmuz Şehitler Köprüsü filmde görünmez (site sahibinin isteği, 31 Aralık 2026): son sahnesi çıkarıldı, Ortaköy köprünün kadraja girmediği açıdan, vapur Sarayburnu önünde yeniden çekildi. Sonu yeniden Haliç'e erir. Süresi, sürümü ve on dört bölümü `site/film.json` dosyasındadır; kapak slaytı film bitene kadar bekler. Safari 2560 piksellik HEVC, AV1'i rahat açan tarayıcı yarı ağırlıktaki sürümü (`-av`), ötekiler 1920 piksellik H.264'ü, telefon dik kadrajlı 960 × 1200 sürümü alır. Sürümü sayfanın içindeki kısa kod seçer (`site/build.js`, `FILM_BAS`): kapak resmi iner inmez film başlar, `site.js` ve sayfanın kalanı beklenmez. Film akmaya başlayana kadar ilk karesi olan resim durur; ekrandan çıkınca film durur, dönünce kaldığı yerden sürer. En yüksek akış saniyede 3,6 Mbit ile sınırlıdır (30 Aralık 2026); veri tasarrufunda ve hareketi azaltan cihazda yalnızca ilk kare görünür. Yeniden çekim: `kaynak/bogaz/deneme/BENIOKU.md`.
- **Seyr-i sayfasının tanıtım videoları** (`FRAGMAN`, `onizleme/seyir-<ad>.mp4`, telefon için `-k`): altı ayrı çekim sırayla oynar, her açılışta başka birinden başlar. Sayfa açıldıktan sonra, görünürken ve teker teker iner; veri tasarrufunda, 2G/3G'de ve hareketi azaltan cihazda hiç inmez. Video değişirse `site/site.js` içindeki `.mp4?v=` sayısı artırılır. Çekim betiği: `kaynak/bogaz/deneme/fragman.js`.
- Ana sayfa kapağı beş slaytlıdır (`#kapak-ser`): önce site tanıtımı ve arama, sonra üç başlık (`KAPAK_GRUP`), en sonda Seyr-i İstanbul (site sahibinin isteği, 25 Aralık 2026). Geçiş 8 saniyede birdir; son slayt `data-tur="4"` ile dört geçiş boyunca kalır. Ziyaretçi dokununca ya da odaklanınca tamamen durur, hareketi azaltan cihazda hiç başlamaz. Altındaki sade sekme şeridi (telefonda üstte) slaytların adını gösterir; geçişin saati, seçili sekmenin ince çizgisidir. Gelen slaytın yazıları sırayla belirir, rota çizgisi haritada çizilir (`.hareketli`). Görünüm kâğıt rengi ve tek mürekkeptir; koyu zemin, büyük numara ve rota renkleri site sahibi istemediği için kaldırıldı, geri konmaz.
- **Seyr-i açılışında film yoktur** (site sahibinin isteği, 2 Ocak 2027; 31 Aralık 2026'da konan film kaldırıldı): martı uçup çıkınca doğrudan başlangıç ekranı gelir. Ana sayfadaki film durur. Denetim: `kaynak/bogaz/deneme/acilis.js`.
- Eskiz haritalar: `node kaynak/eskiz-harita.js` çizer (`onizleme/eskiz-r*`; Playwright, numpy, scipy, Pillow). Gerçek harita siyah beyaz çizilir, deniz kıyıya paralel çizgilerle dolar. Görselde durak yoktur; `site/build.js` (`eskizYol`) durakları `kaynak/eskiz.json` içindeki köşe koordinatlarından hesaplayıp SVG olarak koyar, bu yüzden panelden değişen durak da doğru yerde çıkar. Kapak ve rota kartları bunu kullanır. `onizleme/kapak-r*` ve `rota-r*.webp` artık kullanılmaz, silinmedi; `rota-r*.jpg` paylaşım önizlemesidir.
- "Duyurular" sayfanın en altında sade bir listedir (`DUYURU`). Yalnızca ziyaretçinin işine yarayan haber yazılır (kapanan yer, değişen saat, yeni kolaylık); kalıp tanıtım sözü yazılmaz.
- Martı (`site.js`, `marti`): logodan kalkar, menünün üstünden geçip sayfanın sağ ucuna kadar uçar ve çıkar; ardından iki küçük martı geçer. Hiçbir harfe konmaz (site sahibinin isteği, 27 Aralık 2026). Hareketi azaltan cihazda görünmez.
- **Başlıklar** (`site/gruplar.json`, `GRUPLAR`): Manevi Ziyaretler (Eyüp ve Ayvansaray; Balat, Karaköy ve Fatih; Padişah Türbeleri), Tarihî Rotalar (camisiz ve türbesiz), Tarihî Camiler (Fatih ve Eyüp; Beyoğlu ve Beşiktaş; Üsküdar) ve Suriçi Ziyaretleri. Rotası `bekle:true` olan başlık "Yükleniyor" yazar; durak girilip `bekle` kaldırılınca açılır. Her başlığın sayfası vardır (`grupSayfa`). "Sahâbe-i Kirâm" başlık adı olarak kullanılmaz.
- Arka plan (`.z-seyir`): Seyr-i İstanbul filminden beş kare (`onizleme/zemin-*.webp`, açılmış tonlarla) çok soluk durur, 14 saniyede bir değişir. Film değişirse yeniden alınır. Arada çizim yoktur; sürekli kayan zemin sayfayı takıyordu.
- Harita çerçevesi (`.cer`): kıl kadar ince tek çizgi; görününce çizilir, sonra bir mürekkep izi kenarları dolaşır. Kalın, şeritli çerçeve beğenilmedi, geri konmaz.
- Başlık simgeleri (`SIMGE`): kutusuz ve renksiz ince çizim; servi salınır, martı geçer, kuşlar kalkar, sur taşları dizilir. Hareketi azaltan cihazda durur.
- Sol sütunda yalnızca "Ne görmek istersin?" ve "Pratik bilgi" vardır. Sayfaların bölüm listesi (`bolumListe`) artık yalnızca site içi arama içindir.
- Ayarlar yalnızca giriş yapana görünür: `data-giris-gerek` taşıyan her öğeyi `site/site.js` (`hesapYaz`) açar, `data-cikis-gerek` tersidir. Ayar bölümleri aramada da girişten sonra çıkar.
- Artık kullanılmayan görseller: `onizleme/bogaz-*`, `onizleme/yer-*`, `onizleme/seyir-kapak*`. Silinmedi, duruyor.

## Boğaz gezisi (`/bogaz/`, 23 Aralık 2026)

- WebGL2 uygulaması. Kaynağı `kaynak/bogaz/` içindedir. Bir kez `cd kaynak/bogaz && npm ci` (küçültme aracı esbuild, sürümü sabit); sonra `python3 kaynak/bogaz/yap.py` `/bogaz/index.html` ve `/bogaz/oyun.js` dosyalarını üretir, `?v=` damgalarını içerikten hesaplar. `--tek dosya.html` sunucusuz çalışan tek dosya, `--acik dosya.js` hata ararken okunacak küçültülmemiş kopya verir. `/bogaz/` içindeki `istanbul.bin` (şehir), `tekne.bin` (tekne) ve `muzik.mp3` (bu gezi için yapılmış beste) hazır durur. `kuzey.bin` gezi açıldıktan sonra iner. İlk açılışta yaklaşık 3,8 MB iner; müzik ancak gezi başlayınca yüklenir.
- **Şehir verisi** (`kaynak/bogaz/veri/`): 257.171 bina, 77.994 yol parçası, 10.611 alan, 1.072 saha, 72 vapur hattı OpenStreetMap ve Overture Maps Foundation'dan (ODbL); 702.428 ağaç Meta ve World Resources Institute'un 1 metrelik ağaç yüksekliği haritasından (CC BY 4.0); Fatih dışındaki 746 cami OpenStreetMap'ten; tepeler Terrain Tiles'tan. Atıf Seyr-i sayfasında ve gezinin "Mekânlar" penceresinde durur, kaldırılmamalıdır. Önceki sürümdeki tahminî evler kaldırıldı.
- **Fatih ilçesi** (`k/09b-anit.js`, veri `veri/fatih.py`; site sahibinin isteği): 597 tarihî yapı (camiler, medreseler, hamamlar, hanlar, türbeler, kiliseler, Topkapı Sarayı), kara, deniz ve saray surları, Bozdoğan Kemeri ve dikili taşlar gerçek yerinde ve yönündedir. Ayak izi, yön, ad ve minare yerleri haritadan gelir; yükseklik, kubbe düzeni ve cephe türe göre kurulur, büyük camilerin ölçüsü `BUYUK`, Bizans yapılarınınki `BIZANS` tablosundadır. Rölöve değildir. Her yapı iki kez kurulur: uzak hâli açılışta, yakın hâli yaklaşınca birkaç milisaniyelik parçalar hâlinde (`anitGuncelle`); uzaklaşınca bellekten düşer. Eski semtlerin renkli ve ahşap evleri `10-sehir.js` içindeki `ESKI` tablosundan, cumbalar `10b-yakin.js` içindeki `cikmaKaresi` işlevinden gelir; ev renkleri gerçek renk değildir.
- Haritada adı yazan 499 yapının adı yaklaşınca ekranda çıkar (`anitAdlari`), harita aracında dokununca kartı açılır. Büyük duraklar `22-ekran.js` içindeki `MEKAN` listesindedir.
- **Kat ve tür doğruluğu** (`veri/bilgi.py`, 25 Aralık 2026; site sahibinin isteği: "tahmini olarak da yapabiliriz, yalan olmasın"): 257.182 binanın 10.145'inde kat haritada yazıyor, 423'ünde haritadaki yükseklikten hesaplanıyor, gerisi tahmin. Ayrılan 10.775 binada tahmin %59'unda en çok bir, %77'sinde en çok iki kat şaşıyor; ortalama hata 1,96 kat (kuleler dâhil). Yer tutucu görünen kayıtlar bilinen sayılmaz: "1 kat" yazılmış 752 geniş bina (çoğu Sahrayıcedit, 19 Mayıs ve Kozyatağı'nda) ve Zeytinburnu'nda iki günde toplu girilmiş, hepsi "4 kat, 13 metre" olan 3.333 bina. Bağımsız sınama: Kadıköy Belediyesi'nin 2021 kat sayımıyla (CC BY 4.0) on iki mahallede dağılım farkı ortalama %14; tahminler bu sayıma uydurulmaz, çünkü denendi ve tek tek binalarda hatayı azaltmadı. İBB'nin mahalle sayımı bulut ortamından açılamadı.
- Tür üç yoldan gelir: binanın kendi kaydı (39.637), adı (143), içinde durduğu alan (122.356). 95.046 binanın türü bilinmiyor, konut diye çizilir. "Şehri incele" katmanlarında haritada yazan bilgi canlı, tahmin soluk renktedir; binaya dokununca kart hangisinin yazılı, hangisinin tahmin olduğunu söyler. Okul, hastane, ibadethane, müze gibi 2.240 yapının adı `donati.json` dosyasındadır (`veri/ad_sec.py` günümüz kişilerinin adını taşıyan 1.134 yapının adını çıkarır; bunlar yalnızca türüyle anlatılır), harita aracı açılınca iner; şirket, blok, kulüp ve askerî adlar yazılmaz. Kulelerin çizim boyu yükseklikten gelir; haritada yazan kat bundan farklıysa (19 kule) kart aynı dosyadaki yazılı sayıyı gösterir. İmar planları açık veri değildir, kullanılmadı.
- **Cibali kıyısı** (`k/09l-cibali.js`, veri `veri/cibali.py`; site sahibinin isteği): fabrika yapısından dönüşen kampüs, cadde, tramvay yolu ve durağı, lokantalar, park, yat rıhtımı, Unkapanı geçidi ve kavşak halkaları. Yer ve biçim haritadan, cephe ve yükseklik türe göre temsildir; uydu görüntüsü kullanılmadı. Kampüsün kuzeyindeki taş ve sıvalı yapı ile yanındaki spor salonu `k/09lb-cibali-yapi.js` dosyasında tek tek modellendi (29 Aralık 2026): dış cepheleri site sahibinin fotoğraflarından, oturduğu yer uydu görüntüsüne bakılarak ölçüldü; fotoğraf ve uydu görüntüsü siteye konmadı. Avluya bakan yüzler ve arka ayrıntılar tahmindir. **Yapının özel adı modele de siteye de yazılmaz.** Zemin boyası (`cibali.json`) kuş yaklaşınca iner. Üç nokta menüsündeki "Cibali" düğmesi kuşu oraya götürür.
- **Eminönü rıhtımı** (`k/09n-eminonu.js`, zemin boyası `veri/eminonu.py` → `bogaz/eminonu.json`; site sahibinin isteği, 2 Ocak 2027): Hezarfen Ahmet Çelebi, Evliya Çelebi, Eminönü ve Sirkeci iskeleleri, güverteleri, yanaşmış vapur, motorlar ve arabalı vapur, balık ekmek tekneleri, büfeler, simit arabaları, çardaklar, altgeçit, tramvay ve otobüs durakları. **Dört iskele binasının ve tramvay durağının yeri, boyu ve yönü haritadandır (OpenStreetMap). Büfe, otobüs durağı, altgeçit ağzı, çardak ve teknelerin yeri, sitenin haritasında da kullanılan uydu görüntüsüne (Esri World Imagery) bakılarak yaklaşık kondu ve araç yoluna taşanlar kaldırıma çekildi; görüntünün kendisi hiçbir dosyada yoktur. Cepheler, yükseklikler, tekneler ve küçük parçalar temsilîdir**, bu, yerin kartında da yazar. Fotoğraf kullanılmadı; teknelerde ve büfelerde işletme adı yoktur.
  - Ölçüler dosyanın başındaki `EMN_V` (yapılar), `EMN_T` ve `EMN_S` (tekneler), `EMN_YAZI` (levhalar) tablolarındadır. İnsanlar kıyı insanlarının düzenine (`k/10c-sahil.js`) katılır; en düşük ayrıntıda yaklaşık beşte biri çizilir.
  - Vapur seferinin iskelesi (`ISKELE.eminonu`) Sirkeci iskelesinin yerine kurulduğu için sefer sürerken oradaki sundurma, iki motor ve arabalı vapur (`EMN_S`, `EMN_ST`) gizlenir; sefer bitince, sefer gemisi uzaklaşınca geri gelir. Bağlı tekneler kuşu yana itmez, güvertelerinin üstüne çıkarır (`CARP` kaydında tür 3). Geçmiş dönem sahnelerinde bugünün iskeleleri görünmez.
  - Aynı işte merkezin bütün rıhtımlarında duvarın dibindeki toprak şeridi yosunlu, ıslak taş rengine çekildi (`k/07-arazi.js`).
- **Bütün İstanbul** (`k/10d-il.js`, `k/10e-il-yapit.js`, `k/22w-il-harita.js`; veri `veri/il_*.py`; site sahibinin isteği, 25 Aralık 2026): 39 ilçe, 974 mahalle sınırı (942'sinin adı yazılır), merkezin dışında 841 bin bina. `bogaz/il.bin` (504 KB) ilin kaba arazisini, sınırlarını ve adlarını taşır, gezi açıldıktan sonra iner; `bogaz/il/i-j.bin` karoları (443 adet, toplam 12 MB) yalnızca yakınına gelince iner, uzaklaşınca bellekten çıkar. Haritada "Bütün İstanbul" düğmesi ili ekrana sığdırır; ilçe adına dokununca o ilçeye gidilir; 5-7 bin birimden ötede binalar zemine çekilir, renkli ilçe haritası kalır. Uzak ilçelerde on üç yapı elle modellendi (ölçüler kartlardaki kaynaklardan; havalimanı kulesi ve Yoros duvarları temsilî). Yakın dönem siyasetçilerinin adını taşıyan mahallelerin adı yazılmaz (`il_taban.py`, `ADSAK`). `?il=0` bu bölümü kapatır; `--tek` derlemesinde yoktur.
- **Karacaahmet Mezarlığı** (`k/09m-karacaahmet.js`, veri `veri/karacaahmet.py`; site sahibinin isteği, 25 Aralık 2026): sınır, yollar ve kapılar haritadan; mezarlar kıble yönünde kurguyla dizilir, hiçbir mezar taşında yazı ya da ad yoktur. Şakirin Camii ve kubbeli açık türbe ayrı ayrı modellendi. **Türbenin adı site sahibinin isteğiyle (26 Aralık 2026) hiçbir yerde yazmaz; çevresindeki aile mezarlarının adı ve levhası da konmaz, taşına yazı eklenmez.** Zemin boyası `karaca.json`, Cibali ile aynı düzende (`BOLGE`) yaklaşınca iner. Bilgi kartlarındaki kısa metin `YERNOT` (`k/22e-bilgi.js`), kaynağı kartta yazar. Ekrandaki süslü adlar `MEKAN` listesinde `ust` alanı olanlardır.
- **Bulut katmanı** (`k/13-bulut.js`; yüksekliği `k/03-glsl.js` içinde `BY0`, `BY1`): 2 Ocak 2027'de 600-1380 metreden 2000-2850 metreye çıkarıldı, açık havada örtü 0,57'den 0,52'ye indi (site sahibi "bulutlar yere çok yakın" dedi). Yerdeki bulut gölgesi ve martının tavanı aynı iki sayıdan hesaplanır. Bulut geçişinin yükü ekran kartsız makinede aynı bakışta 189-263 milisaniyeden 45-68'e indi.
- **Konma ve yürüme** (`k/18a-konma.js`, bacaklar `k/12-marti.js` içinde `bacaklar`): kuş inerken dikleşir, geriye kanat vurur, birkaç adımda durur, tüylerini silkeler. Konunca W yürütür, Shift koşturur, A ve D döndürür, Boşluk havalandırır; telefonda sol yarıda yukarı kaydırılır. Ayağın basma payı ve adım boyu hıza bağlıdır, basan ayak yerde kaymaz; duvar, su ve dam kenarı durdurur (`admBak`; ölçüm zamana değil gidilen yola bağlıdır, duran kuş ölçmez). Mezarlıkta kuş mezarlara ve kabrin avlusuna konmaz, en yakın yola iner (`konYolda`); mezarların yeri ölçülmez, listeden bilinir (`krcMezarVar`). Telefonda kendiliğinden açılan bilgi kartı alçaktır, "Devamı" ile büyür (`#bilgi.kisa`). Deneme: `asama6.js`.
- **Haritayı çevirme** (`k/22x-cevir.js`, el hareketleri `k/22b-gezgin.js`; site sahibinin isteği, 26 Aralık 2026): sağdaki halka sürüklenince harita döner, ortasındaki düğme kuzeye çevirir, yanlardaki oklar adım adım (izometrikte 90, ötekinde 45 derece), basılı tutulunca sürekli döndürür. Parmakla iki parmak burularak, farede sağ tuşla ya da Shift basılıyken sürüklenerek, klavyede Q ve E ile de döner; izometrik bakışta ve "Bütün İstanbul"da aynıdır.
- **Hatıra kartpostalı** (`k/22y-hatira.js`; site sahibinin isteği, 26 Aralık 2026): alt barda üç noktanın solunda, U tuşu. Yer ("Buradayım", on iki yer ya da listeden), ışık (şu an, gündüz, gün batımı, gece) ve kısa not seçilir; 1800 × 1200 piksel pullu, damgalı kart JPEG olarak iner ya da paylaşılır. Tuval kartın penceresine küçültülür (`O.hatB`), kare bakış yönü çevrilerek kurulur; kaydırılmış pencere (`setViewOffset`) ufukta dikey çizgiler yaptığı için kullanılmaz. Kapanınca saat, ışık ve görünüm eski hâline döner. Kartta harita atfı durur, hiçbir yere gönderilmez. "Buradayım" seçilince ve pencere kapanınca kuş hatıradan önceki yerine, yönüne ve hızına döner (`hatSakla`, `hatDon`); giden vapurda konmuşsa vapurla taşınır. Gece kartında kuşa yumuşak bir ışık vurur (`FLAS`).
- **Martının yetenekleri** (`k/18c-marifet.js`; site sahibinin isteği, 26 Aralık 2026): E sürüyü çağırır, R takla attırır (dönerken yana), pırıldayan suya dalınca balık yakalanır, vapurun yanında uçarken yolcuların attığı simit kapılır, vapurun üstünde S basılı tutulunca vapura konulur ve vapur kuşu taşır. Üç nokta menüsündeki "Yetenekler" kutusu hepsini anlatır, "Dene" kuşu uygun yere götürür. Balık ve simit yalnızca tutulunca çizilir, uzak bakışta çizim yükü eklenmez. Sayaçlar yalnızca cihazda durur (`zr.bogaz.marifet`). Deneme: `asama11.js`.
- isometricistanbul.com ve Cities: Skylines II yalnızca ilham için incelendi; hiçbir dosyaları alınmadı.
- **Tekne ekranı** (site sahibinin isteği, 25 Aralık 2026: "ekranda çok bilgi var"): radar martıdaki küçük haritayla aynı boyda bir dairedir, dokununca ya da R tuşuyla menzili değişir, yazıyla yalnızca çarpışma tehlikesini bildirir. Hız düğmeleri alt barın üstünde yatay ince bir şerittir (telefonda sağ altta dikey kalır). Bilgi kartı teknede kendiliğinden açılmaz, yerin adına dokununca açılır.
- **Araçlar:** martı (gerçek boyunda), gemi (dönen radar, makine kolu), harita (serbest kamera; bina, gemi ve mekâna dokununca bilgi). **Görünümler:** yalnızca Gerçekçi ve Işıklı gece (site sahibinin isteği, 26 Aralık 2026; "Harita" çizimi `O.stil` 1 olarak yalnızca "Şehri incele" katmanlarının altında çalışır). **Katmanlar:** bina türü, kat sayısı, yeşil alan, ulaşım.
- Radar uydurma değildir: kıyı, yamaç, köprü ve gemi yankıları gerçek yerlerinden hesaplanır (`k/19b-radar.js`). Her ışın kendi yönünde kıyı uzaklığını ve arazi yüksekliğini okur; önündeki yükseltinin gölgesinde kalan kara sönük görünür. En yakın gemi köşeli çerçeveyle işaretlenir, altında uzaklığı ve en yakın geçişi yazar. Dört menzil: 500 m, 1, 2 ve 4 km.
- **Yerleşim (site sahibi, 24 Aralık 2026):** radar ve martının mini haritası bilgisayarda **sağ altta**, kısayol yardımı ve bilgi kartı sol üstte. Telefonda sağ alt başparmağın düğmelerine ait olduğu için ikisi sol üstte küçük durur. Küçük radarın koşulu `RADAR_DAR` ile `stil.css` içinde aynı olmalıdır.
- **Görüntü:** bilgisayarda 4K (3840 × 2160), 2K (2560 × 1440) ya da Akıcı (ekranın hızı, en çok 120 kare); telefonda Net (kısa kenar 1080) ya da Akıcı. Ekrana verilen boy sabittir; şehir bunun bir katı kadar pikselle çizilir (Mac'te 2K için 1920 × 1080 ile başlar) ve `16-son.js` içindeki `byM` geçişiyle keskinleştirilerek büyütülür. Oranı `23-dongu.js` içindeki `ayarla` kare süresine bakarak seçer, cihazda `zr.bogaz.olcek2` olarak saklar; oran en alta inince uzaktaki ayrıntı azalır (telefonun gücü için aşağıda "Seyr-i İstanbul'un hızı"), o da hızı artırmazsa kareyi tarayıcının sınırladığı kabul edilir. `HAFIF` (telefon ve Mac'in temel ekran kartları) hareket bulanıklığını kapatır, bulutları iki karede bir çizer. Mola penceresindeki "Akıcılık testi" cihazın gerçek kare hızını ölçer.
- **Aşama 1 (24 Aralık 2026):**
  - `k/22a-his.js`: dört görüş açısı, rüzgâr hissi (hava çizgisi, kanat izi, hızla açılan görüş), dört saniyede gizlenen göstergeler, her araçta yakınlaştırma. Göstergeler gizliyken ilk dokunuş yalnızca onları getirir.
  - `k/09c-kopru.js`: köprüler; uçlar zeminin eğimine uyar (`kopruUstu` bir noktanın köprü altında olup olmadığını söyler). Haliç vapurları ve gemi köprülerin altından geçer.
  - `k/09d-galata.js`: Galata Kulesi'nin on dönemi (`KULE_DONEM`, ölçüler metre; sahnede 1,12 kat büyütülür). Giriş kapısının yönü kurgudur.
  - `k/22c-tarih.js`: kulenin tarih çizgisi ve Hezarfen uçuşu. Her sahne `TARIH` dizisinde, kaynak bağlantıları `KY` içindedir. Kaynakların ayrıldığı yerde `iki` alanına iki görüş yazılır. Kural: kaynağın sayfasında görülmeyen iddia yazılmaz, sahnede hangi kaynak gösteriliyorsa iddia onda bulunur. Yeni bir yapıya tarih eklemek için aynı üçlü gerekir: dönem modelleri, `TARIH` benzeri metin dizisi, yapının kendi ağının birleşik ağdan ayrılması.
  - Kule başlangıçta ya da Mekânlar'dan ilk seçildiğinde tarihi kendiliğinden açılır (site sahibinin isteği). Sınama kipinde bunun için `?w=1&tarih=1` gerekir.
  - Yayından önce `/mnt/project-files/seyr-i-istanbul/denetim/denetle.js` çalıştırılır; `--yalniz-ozellik` bu aşamanın kontrolleridir.
- **Aşama 2 (24 Aralık 2026):**
  - `k/22d-arac.js`: araç türleri. Kuş: martı, leylek, yelkovan (`k/12b-kuslar.js`). Gemi: gezi teknesi, şehir vapuru, saltanat kayığı (`k/19a-gemiler.js`). Hepsi kodla çizilir, ek dosya inmez; ölçüler ve süsler rölöve değil, temsilîdir. Başlangıç ekranında seçilir, Mola ekranından ya da 1 ve 2 tuşlarıyla değişir. Vapur alçak köprülerin altından geçmez, Haliç'te açık suya alınır. Adresle deneme: `?tur=leylek|yelkovan|vapur|kayik`.
  - `k/22e-bilgi.js`: mekâna yaklaşınca açılan bilgi kartı. Saatler, durak anahtarları ve ulaşım durakları `bogaz/yerler.json` dosyasından gelir; onu `site/build.js` site verisinden üretir (`SEYIR_DURAK` eşlemesi). "Rotaya ekle" sitenin rota taslağına (`sessionStorage`, `zr.taslak.1`) yazar, aynı sekmede Rota oluştur sayfası oradan okur. Kesin olmayan saat yazısında "açık" denmez, yazının kendisi gösterilir.
  - `k/22f-rehber.js`: rehberli gezi. Duraklar `GEZILER`, kaynaklar `GK` içindedir; sıra, ad ve yer `kaynak/data.js` ile aynı olmalıdır (denetim karşılaştırır). Yeni rota eklemek için aynı yapıda bir kayıt yeter. Silivri Kapı ve Mevlanakapı'nın kapıları `k/09b-anit.js` içindeki `SUR_KAPI` ile çizilir; yerleri haritadan, biçimleri temsilîdir. Rota sayfasından `?gezi=surici` ile açılır.
  - `k/22g-seyir.js`: seyir modu (O tuşu, Seyret düğmesi). Çekim sırası `SEYIR_DUZEN` içindedir. Gün akar, ekran uyumaz, bir tuş ya da dokunuş geziye döndürür.
  - Yapım tarihleri şu sayfalarda görülerek doğrulandı: TDV İslâm Ansiklopedisi (Topkapı Sarayı, Anadolu Hisarı, Rüstem Paşa, Fatih, Edirnekapı ve Kapalıçarşı maddeleri), İngilizce Vikipedi (Çamlıca Camii, Galata Köprüsü, Selimiye, Eyüp Sultan, Tekfur Sarayı, Kuleli, İstanbul Modern, Hipodrom, Sokullu, Feriye, Kariye), Üsküdar Belediyesi (Şemsi Paşa), islamveihsan.com (Kız Kulesi), Yeni Şafak (Çamlıca Kulesi), Milliyet (AKM), TDV Selimiye Kışlası maddesi, İstanbul Tarihi (Kuleli Kışlası, istanbultarihi.ist). Araç tanıtımlarının kaynakları: Evrim Ağacı ve OSME (leylek), TÜBİTAK Bilim Genç (yelkovan), basın (Paşabahçe vapuru), Deniz Müzesi (saltanat kayığı).
  - Denetim: `--yalniz-ikinci` bu aşamanın kontrolleridir.
- **Kişi adı kuralı (25 Aralık 2026):** ziyaretçinin gördüğü hiçbir metinde günümüz kişilerinin adı ve haber kuruluşu adı geçmez; tarihî kişiler ve yerler geçebilir. Kaynak olarak kurum, ansiklopedi, müze ya da dergi gösterilir. `yap.py` bilinen haber kuruluşu adlarını ve unvanlı adları bulursa derlemeyi durdurur.
- **Aşama 3 (24 Aralık 2026):**
  - **Şehir iki parçada iner:** `istanbul.bin` (zemin, yollar, güney ve orta bölge) açılıştan önce, `kuzey.bin` (Boğaz'ın kuzeyindeki binalar, z < -2700) gezi açıldıktan sonra arkadan. İkisini `veri/bolge.py` üretir. Bağlantı kesilirse kuzey bölge kendiliğinden yeniden denenir (`kuzeyKur`).
  - `k/22h-hava.js`: açık, yağmur, kar, sis ve mevsimler. "Bugün" seçiliyken mevsimin adı aydan, ağaçların rengi takvimden gelir (`bugunRenk`). Rüzgâr da buradadır (poyraz, lodos). Adresle deneme: `?hava=`, `?mevsim=`. Kışın yaprağını döken ağaçlarda tacın üçgenleri köşe gölgelendiricisinde dala dönüşür (`agacMalzemesi`, `anaDal`, `yanDal`); üçgen sayısı artmaz. Hisar avlusundaki ağaçların dalları gerçek ağdır (`hDallar`).
  - `k/22i-gelenek.js`: özel gün olarak **yalnızca Ramazan-ı Şerif** vardır; resmî bayram konmaz (site sahibi, 24 Aralık 2026). 2027 Ramazan günleri `RAMAZAN` dizisinde elle yazılıdır, öteki yıllar tarayıcının Ümmülkura takviminden bulunur. Ramazan, ilk günden önceki akşam 18.00'de başlar, son gün 20.00'de biter. "Sultanahmet'e git" gündüz basılırsa saat akşama alınır, kuş yazı okunana kadar havada bekler. Deneme: `?gun=2027-02-20`. Mahya yazıları `MAHYA` dizisindedir, TDV İslâm Ansiklopedisi'nin mahya maddesinden alındı. Ezan taklit edilmez, sesli Ramazan kaydı yoktur.
  - `k/09e-hisar.js` ve `TARIH_HISAR`: Rumeli Hisarı'nın yedi dönemi. Kulelerin ölçüsü TDV'den, avlu temsilîdir. Son dönem bugünkü hâlidir (mescidin yılı için iki görüş yazılır); ziyarete kapalı olduğu bilgisi Eylül 2026 haberinden gelir, hisar açılınca metin güncellenmelidir. Eski dönemlerde araçlar, yürüyenler ve büyük gemiler gizlenir (`O.eski`).
  - `k/19c-yelken.js`: yelkenli. Hızı rüzgâra göre değişir, rüzgâra karşı gidemez; radarın yerinde rüzgâr saati durur. Deneme: `?tur=yelkenli`.
  - `k/15b-goc.js`: leylek göçü. Mart, nisan, mayısta kuzeye, ağustos ve eylülde güneye; elle seçilen yaz ve sonbahar güz göçünü gösterir. Göç zamanı değilken leylek seçilirse mevsim geçici olarak ilkbahara alınır.
  - `k/22j-kesif.js`: keşif defteri ve beş fotoğraf görevi. Yalnızca cihazda saklanır (`zr.bogaz.kesif`), hiçbir yere gönderilmez. Görev bitince ziyaretçinin havası, mevsimi ve saati geri gelir.
  - `k/17b-semt.js`: semt sesleri; hepsi kodla üretilir, kayıt kullanılmaz.
  - Denetim: `--yalniz-ucuncu` bu aşamanın kontrolleridir.
- **Aşama 4 (24 Aralık 2026):**
  - `k/09f-donem.js`, `TARIH_AYA` ve `TARIH_KIZ` (`k/22c-tarih.js`): Ayasofya'nın on, Kız Kulesi'nin dokuz dönemi. Ayasofya'nın önceki kiliseleri ve Kız Kulesi'nin eski hâlleri temsilîdir, sahnede öyle yazar.
  - `k/22l-ic.js`, `k/22k-bezeme.js`: Süleymaniye'nin içi. Kendi sahnesinde, gerçek metreyle kuruludur; girince kurulur, çıkınca bellekten düşer. Sekiz durak `IC_DURAK` dizisindedir. Ölçüler TDV'den, yerleşim ve süsler temsilîdir. **Hat yazısı çizilmez**, yerine çiçekli bezeme konur; gerçek hat metni ancak site sahibi onaylarsa eklenir. Caminin kendi avizesi durur, dışarıya süs kandili konmaz.
  - `k/19d-tarihi.js`: Kadırga (yelken ve kürek) ve 1872 araba vapuru Suhulet. "Dünyanın ilk araba vapuru" sözü ekranda "söylenir" diye geçer. Deneme: `?tur=kadirga`, `?tur=suhulet`.
  - `k/22m-sefer.js`: iki sefer (`SEFERLER`). Vapurla Eminönü'nden Üsküdar'a, Suhulet'le Üsküdar'dan Kabataş'a. Yol `ara` noktalarından geçer, `seferKaptan` gemiyi kendi götürebilir. İskelelerin yeri `ISKELE` içindedir, biçimleri temsilîdir; yalnızca sefer sırasında sahnededir. Değme hızı 1,35 m/sn altındaysa "Yolcular memnun" yazar.
  - `k/22n-cocuk.js`: çocuk modu. Kuş önündeki en yüksek yapının üstünden aşar (`cocukKomut`), hiçbir yere çarpmaz. On iki soru `SORU` dizisindedir; her bilginin kaynağı yanındadır ve sayfasında görülerek yazıldı. Yıldızlar cihazda kalır (`zr.bogaz.yildiz`), ad ya da yaş sorulmaz. "Sesli oku" düğmesi yalnızca cihazın kendi Türkçe sesi varsa görünür. Adresle açma: `?cocuk=1`.
  - `k/22o-yuru.js`, `k/09g-avlu.js`: Fatih Camii'nde göz hizasında yürüyüş (24 Aralık 2026). Yedi durak `YUR_DURAK` dizisindedir; yerler caminin ekseninde metredir. Açık revaklı avlu yalnızca yürüyüşte kurulur, çıkınca bellekten düşer. Duvarlar modelin üçgenlerinden çıkarılan ızgarayla durdurur; `YUR.tp` engelin tepesidir, dokunulan yer duvarın arkasında kalıyorsa duvarın önünde durulur. Yürüyenler haritadaki kaldırım ve yaya yollarını izler. Sütun, kubbe sayıları ve cümleler TDV ile İstanbul Ansiklopedisi'nden; ölçüler, cepheler ve sütunların sırası temsilîdir. Yazıların (hat) yeri boş bırakıldı. Denetimi: `denetle.js --yalniz-besinci`.
  - `oyun.js` artık esbuild ile küçültülür; ilk açılış sınırı 6,5 MB'dir (`bogaz/` içindeki dosyaların toplamı).
  - Denetim: `--yalniz-dorduncu` bu aşamanın kontrolleridir.
- Dosya değişirse `yap.py` yeniden çalıştırılır; `sw.js` damgalı dosyaları cihazda saklar.
- Eski sayfa ile yeni kod karşılaşmasın diye sayfa ve `oyun.js` aynı sürüm damgasını taşır (`k/00a-surum.js`). Uymazsa saklanan kopyalar atılır ve sayfa kendini yeniler. `yap.py` damgayı `kaynak/bogaz/surum.json` dosyasına da yazar; `site/build.js` gezi bağlantılarına `?s=` olarak ekler. Sıra: önce `yap.py`, sonra `site/build.js`.
- Kalite cihaza göre seçilir: dokunmatik cihazda Düşük, bilgisayarda Orta ya da Yüksek. Adresle deneme: `?q=0` ile `?q=3`, `?mod=marti|gemi|harita`, `?stil=0..2`, `?yer=Ad`, `?tur=`, `?gezi=`.
- Bellek: ekran kartına giden sabit diziler JavaScript tarafında bırakılır. Bu yüzden ekran kartı bağlantısı koparsa sayfa yeniden açılır ("Görüntü kesildi" kutusu).
- `getGamepads()` izin verilmeyen çerçevelerde hata atar; korumalı okunur. İlk sürümdeki siyah ekranın nedeni buydu.
- Cihazda tuttuğu kayıtlar `zr.bogaz.` ile başlar (`marifet`, `kalite`, `goruntu`, `stil`, `hassas`, `ters`, `kilit`, `adlar`, `sade`, `gorus`, `ruzgar`, `sayac`, `yardim`, `kus`, `tekne`, `olcek2`, `hava`, `mevsim`, `kesif`, `cocuk`, `yildiz`, `yol`); Haklarım sayfasında "Ayarların" satırında sayılır ve silinir. Yeni kayıt eklenirse Gizlilik metnine de yazılır.

## Rotayı belge olarak indirme (25 Aralık 2026)

- **Ne yapar:** rota sayfalarındaki "Belge olarak indir (PDF)" ve Rotam'daki "Belge indir (PDF)" düğmesi rotayı A4 belge olarak indirir: 1) başlık, harita ve durak adları,
  2) uydu görüntüsü ya da sade (yazıcı dostu) harita, istenirse atlanır, 3) ulaşım, 4) duraklar. Çok duraklı rotada sayfa sayısı artar.
- **Kod:** `kaynak/belge.js`. `site/build.js` onu `gl.js`, `qr.js` ve belge verisiyle (`BELGE_V`) `a/belge.js` olarak yazar; yalnızca düğmeye basılınca yüklenir.
  PDF'i `kaynak/vendor/jspdf` (jsPDF 4.2.1, MIT) yazar; sürüm değişirse `BELGE_V.jspdf`, MapLibre değişirse `BELGE_V.maplibre` de değişir.
- **Harita:** sokak haritası ekran dışında MapLibre ile çizilir; çizilemezse OpenStreetMap resim karoları kullanılır (en çok 40 karo). Rota çizgisi, numaralar ve yazılar resim değil, gerçek çizgi ve yazıdır.
- **Ulaşım:** hazır rotada `rota-metin.json` metinleri, kendi rotasında en yakın raylı hat durakları. "Nereden, nasıl" ve taşıtla geçilen aralar `icerik.js` içindeki hat ağından hesaplanır (`ulas`); kaba tahmindir.
- **Gizlilik:** belge paylaşılabildiği için ziyaretçinin konumu girmez. Başlangıç yalnızca hazır bir nokta ya da durak seçildiyse yazılır (`belgeVeri`, `kaynak/app.js`).

## Yapay zekâ asistanı (25 Aralık 2026)

- "Rehbere sor" düğmesi ve sohbet penceresi: `site/asistan.js` (ilk tıklamada yüklenir), stil `site/site.css` sonunda, düğme `asistanAc` (`site/build.js`). Harita ve Seyr-i İstanbul sayfalarında yoktur.
- **Açıp kapama:** `site/asistan-ayar.json`. `projectId`, `appId` ve `recaptcha` (App Check'e kayıtlı reCAPTCHA Enterprise site anahtarı) doluysa görünür; biri boşsa sitede hiçbir izi yoktur. Üçü de herkese açık değerlerdir. Gemini API anahtarı ya da gizli anahtar bu depoya yazılmaz.
- **Bağlantı:** Firebase AI Logic, Gemini Developer API. `modeller` sırayla denenir (sınır dolunca ya da model yoğunken sıradaki). Hiçbiri cevap vermezse ziyaretçiye sitedeki ilgili sayfalar gösterilir.
- **Bilgi:** derleme, sitede yayınlanan metinleri `a/asistan.json` içine bölümler hâlinde yazar; panelden yapılan yayınla kendiliğinden güncellenir. Soruya uyan 14 bölüm ve bütün durakların kısa listesi Gemini'ye gider. `veri/rehber.json` içindeki notlar gözden geçirilmediği için girmez. Kurallar `TALIMAT` içindedir.
- **`ucretsiz`:** `true` iken Google yazılanları kullanabilir (Gizlilik metni ve pencere bunu söyler) ve düğme Avrupa Ekonomik Alanı, İsviçre ve Birleşik Krallık saat dilimlerinde çıkmaz (Gemini API şartı). Projede faturalandırma açılırsa `false` yapılır.
- **`arama`:** `"vikipedi"` (yunus'un seçimi, 25 Aralık 2026): site bilgisi yetmezse Gemini `vikipedi_ara` işlevini çağırır, tarayıcı Türkçe Vikipedi'ye sorar, bulunan metin ikinci istekle Gemini'ye verilir ve madde bağlantısı cevabın altında gösterilir. Vikipedi'den fotoğraf alınmaz. `"google"`: Gemini'nin kendi Google araması; kaynaklar ve Google'ın arama önerisi gösterilir. Ücretsiz planda kapalıdır (denendi, 429), faturalandırma ister. `""`: arama yok.
- Ücretsiz plan `gemini-3.5-flash-lite` için dakikada 15 istek verir; Vikipedi'ye bakan soru iki istek sayılır.
- Sohbet yalnızca sekmede durur (`zr.asistan.1`, sessionStorage); Haklarım sayfasında listelenir.
- Kütüphane: `kaynak/vendor/firebase/firebase-ai.mjs`. Yenilemek için `npm i firebase esbuild`; `initializeApp`, `initializeAppCheck`, `ReCaptchaEnterpriseProvider`, `getAI`, `getGenerativeModel`, `GoogleAIBackend` dışa aktaran bir dosya `esbuild --bundle --minify --format=esm --target=es2020` ile birleştirilir; `site/build.js` içindeki `sdk` sürümü artırılır.

## Güven veren düzeltmeler (27 Aralık 2026)

- **Arama** (`site/ara.js`): her sözcük sırayla yazıldığı gibi, eş anlamlısıyla (`araEs`, `site/icerik.js`), eki atılarak ve yazım hatası düzeltilerek aranır. Dizinde (`a/ara.json`) sayfaların metni de vardır (`p`, asistanla aynı `BILGI` listesi). Bütün sözcüklere uyan yoksa en yakınlar "Yakın sonuçlar" başlığıyla çıkar. Her durumda "Rehbere sor" (soru asistana taşınır, gönderilmez) ve "Bu yeri öner" düğmeleri vardır.
- **İletişim formuna hazır bağlantı:** `/iletisim/#konu=oneri&yer=…` ya da `#konu=hata&yer=…` konuyu ve yeri doldurur (`hazirla`, `site/site.js`). Bilgi `#` sonrasında durduğu için sunucuya gitmez.
- **Kaldırılan duraklar** (`KALKAN`, `kaynak/data.js`): kalıcı anahtar ve ad. Panel bir durağı silince `site/veri-yaz.js` bu listeye yazar; satır silinmez. Eski bağlantı, kayıtlı rota ya da taslak açılınca eksik duraklar adıyla söylenir (`durakBul`, `kaynak/app.js`).
- **Seyr-i telefon düzeni:** 820 pikselden kısa dik ekranda yakınlaştırma düğmeleri araç çubuğunun soluna geçer; yoksa "Takla" ile üst üste biner. Keşfet'teki rota sayısı `bogaz/yerler.json`'dan gelir.

## Ziyaretçiyi duymak (27 Aralık 2026)

- **"Bu bilgi yanlış mı?"**: rota sayfasındaki her durak kartında ve haritadaki durak ayrıntısında. İletişim formunu durağın adıyla açar (`BILDIR`, `site/build.js`).
- **"Bu rota nasıldı?"** (`rotaBitti`, `kaynak/app.js`): yalnızca gerçekten yürünmüş rotada (konumla ilerlenmiş ya da başlayalı 20 dakika olmuş) çıkar. "Bitir" ile yarıda bırakana da, en az iki durak gezdiyse sorulur. "Gönder"e dokunulmadan yazı gitmez. Yanıt iletişim formunun kayıt yerine, rotanın adıyla gider; ziyaretçinin rotasına verdiği ad gönderilmez.
- **Yanıtın ulaştığı** ancak `/iletisim/alindi/` sayfası haber verince söylenir (`ZR_FORM`, `site/duy.js`). 15 saniyede haber gelmezse form bağlantısı gösterilir.
- **Adsız sayaç** (GoatCounter): `site/sayac-ayar.json` içindeki `sayac` kodu boşken istek çıkmaz ve Gizlilik sayfası "sayaç yoktur" der. Kod girilip yeniden üretilince ikisi birlikte değişir, Haklarım'a kapatma düğmesi gelir. Sayılanlar: sayfa adresi, sonuç çıkmayan arama (yalnız harf, en çok 40), bitirilen rota ve yanıtı. Hesap açılınca GoatCounter ayarlarında Referrer, User-Agent, Size, Country, Region ve Sessions kutuları kapatılmalıdır; metin buna göre yazıldı.
- **Panel:** başlangıç sayfasındaki "Gelen bildirimleri aç" WordPress'teki form gönderilerine gider. Gönderiler panelin içine alınmaz, çünkü panel sayfası GitHub anahtarını taşır; yabancı metin orada işlenmez.

## Durak bilgisi (27 Aralık 2026)

- **Kural:** kaynağı olmayan saat yazılmaz. Durağın saat notu `kaynak/data.js`'tedir; not boşsa `site/durak-ek.json` içindeki `kural` konuşur (`cami`, `avlu`, `dis`, `acik`; boşsa "Saat bilgisi yok, gitmeden sor"). 27 Aralık 2026'da 32 durağın saati kaynaklı, 44'ü genel kurala bağlı, 22'si bilinmiyordu.
- **`site/durak-ek.json`:** `kaynak` ortak kaynak listesidir (kısa ad → [görünen ad, adres]). Durak alanları: `s` sayfa adresi (yayınlandıktan sonra değişmez), `kural`, `kaynak`, `kontrol` (yoksa dosyanın başındaki gün geçerlidir), `ek` (saate ek cümle), `tel`, `rivayet`, `uyari` ([metin, son gün]; günü geçince kendiliğinden kalkar), `sure` (durakta geçen dakika), `olanak` (yerinde görülen tuvalet, abdest yeri, rampa, oturma yeri). Her durak tek satırdır; dosyayı `ekYaz` (`site/durak.js`) yazar. Basın kuruluşlarının adı görünen adlara yazılmaz.
- **Saat notunun yazımı** hesaba girer: parçalar ` · ` ile ayrılır, ör. `Pazartesi kapalı · yaz 08:30–20:00, kış 08:30–18:00`. "Şu an açık", ücret tabloları, "Kaç saatin var?" ve ana sayfadaki kapalı duraklar bu nottan hesaplanır; yaz 1 Mayıs–1 Ekim, kış 1 Ekim–1 Nisan, nisanda "gitmeden sor".
- **Her yıl eklenecek:** `BAYRAM` (`kaynak/plan.js`), dinî bayramların ilk ve son günü. O günlerde ve 1 Ocak'ta (Milli Saraylar'ın bazı yerleri kapalıdır) hiçbir yer için "açık" denmez (`ozelGun`).
- **Durağın çizimi ve tarihi:** ikisi de `site/tarih.json`'dan gelir. `durak` listesinde adresi yazan durağın çizimi başlığın yanında görünür; yalnızca o yerin kendisi çizilmişse yazılır (70 durak; resimsiz kalan 28 kabir ve makamın görünüşü kaynaktan doğrulanamadı), benzer bir yapının resmi konmaz. "Bu durağın tarihinden" kartı o durağa bağlı olaylardan kurulur (46 durak); "yakınında" geçenler girmez. Çizim telefonda saat kartını aşağı ittiği için "şu an açık mı" satırı orada başlıkta da görünür. Çizim inmezse başlık tek sütuna döner.
- **Dokununca canlanan çizim:** durak sayfasındaki çizimde kubbe, minare, avlu gibi bölümler (69 çizimde 296 bölüm) dokununca öne çıkar, gerisi solar ve altta kısa yazısı açılır; aynı bölüme, boş yere ya da Esc ile kapanır. Düğmeler aynı işi klavyeyle ve ekran okuyucuyla yapar. Adlar, yazılar ve yer kuralları `kaynak/cizim/bolum.js`; `node kaynak/cizim/yap.js` bölümün sınırını modelden hesaplayıp `site/cizim-bolum.json` dosyasına yazar (bölüm boş kalırsa hata verir). Yazıdaki her bilgi `site/durak-yazi.json` ya da modelin başındaki kaynaktan gelir. Üretim `site/bugun.js` (`durak.ciz`), davranış `site/site.js` (`bolumKur`). Yazı elle değişirse `yap.js` yeniden çalıştırılır; panel bu dosyayı yalnızca okur.
- **Günün ışığı** (28 Aralık 2026): dışarıdan görünen çizimler İstanbul'un o anki saatine göre sabah, gündüz, akşam ya da gece görünür; durak sayfasında ve ana sayfadaki "Bugün İstanbul'da" bölümünde aynıdır. Saat aralıkları `ZR_PLAN.isik` (`kaynak/plan.js`): sabah gün doğmadan 35 dakika önce başlar ve doğumdan 100 dakika sonra biter, akşam batımdan 75 dakika önce başlar ve 35 dakika sonra biter. Güneş saate göre alçalır, gece ay o günkü evresiyle çıkar (`ZR_PLAN.ay`; ayın gökteki yeri temsilîdir), pencereler yanar. Durak sayfasındaki dört düğme öteki saatleri gösterir. Renkler `site.css` "Günün ışığı" bölümünde, kutudaki `data-isik`'e bağlıdır; çizim dosyaları değişmez, sonradan yapılan çizim de kendiliğinden ışık alır. Pencere rengi `yap.js`'teki `koyu` tonundan (`fill-opacity="0.62"`) tanınır; o sayı değişirse `site.css` de değişir. Yapının içini gösteren çizimlerde (`site/cizim.json` `ic`) ışık değişmez. Yazdırırken çizim düz kalır. Davranış `isikKur` (`site/site.js`).
- **"Yakından tanı"** (28 Aralık 2026): 98 durağın hepsinde vardır, yazılar `site/durak-yazi.json`'dadır. Baştaki `kaynak` ortak listedir (kısa ad → [görünen ad, adres]). Durak anahtarıyla (`r4-6` gibi) `kim`, `tarih`, `mimari` paragraf listesi; `hikaye` [tür, metin] listesi; `bak` gezerken bakılacaklar; `kaynak` kısa adlar. `bak` ve `kaynak` zorunludur, ötekiler yoksa başlığı çıkmaz. Panel bu dosyayı okur ama yazmaz; panelden yeni eklenen durakta yazı olmaz ve bölüm görünmez.
- **Yazının kuralı:** cümle kaynağın söylediğinden fazlasını söylemez. Belgeye dayanmayan anlatı yalnızca `hikaye` içinde türüyle durur (Rivayet, Efsane, Söylenti, Halk arasında). Makam ile kabir ayrılır; kimliği bilinmeyen zat için bu açıkça yazılır. Günümüz kişilerinin adı ve haber kuruluşu adı yazılmaz. Günü belli olaylar `site/tarih.json` ile aynı olmalıdır.
- Yazılar site aramasına (durağın metni, `a/ara.json`) ve asistana (ayrı bölüm, `#hikaye` bağlantısıyla) da girer; ikisi de ancak açılınca yüklenir.
- **Durakta geçen süre** (`sure`, yoksa rotanın `ZIYARET` değeri) tahmindir. Değişirse rota sayfasında yazan toplam süreyle uyumuna bakılır.
- **"Kaç saatin var?"** (`/guzergahlar/#kac-saat`): yalnızca o saatte açık olduğu bilinen duraklardan, hazır rotanın sırasını bozmadan kısa rota önerir. "Bana yakın" konumu tarayıcıda kullanır, hiçbir yere göndermez. 27 Aralık 2026'ya kadar ana sayfada "Şimdi ne gezebilirim?" adıyla duruyordu; site sahibi başlığı garip buldu ve oraya rota dışında bir bilgi istedi. Eski `/#simdi` adresi buraya gelir.
- **Az yürüyüşlü hâl** (`kisaHal`, `site/ekler.js`): rotanın art arda gelen dört durağından (olmazsa üç) en az yürütenleri; 1,4 kilometreyi aşarsa kutu çıkmaz.
- **Öğretmen sayfası** (`/guzergahlar/<rota>/ogretmen/`): çocuk sorusu olan rotada üretilir, tek A4'e sığar. Soruların cevabı sitenin kendi durak metninde geçmelidir.
- **Gruba mesaj:** gün, saat ve not yalnızca mesajı kurar; saklanmaz, gönderilmez.
- **Kolaylık kayıtları:** `python3 kaynak/olanak.py` ile yenilenir (OpenStreetMap, ODbL). Uzaklıklar kuş uçuşu uzaklıktan tahmindir.

## Bugün İstanbul'da (27 Aralık 2026)

Ana sayfada kapağın altındaki bölüm. Site sahibi dört taslaktan bunu seçti. Üç kart vardır: tarihte bugün, güneş, haftalık tatilde olan duraklar.

- **Olaylar `site/tarih.json`'dadır** (80 olay, 73 gün). Satır: `["27.12.0537", çizim, durak, cümle, kaynak]`. Durağın başındaki `~` "yakınındaki durak", `=` sitenin bir sayfası demektir. Kaynak `ad:ek` biçimindedir; `tdv:ayasofya`, TDV İslâm Ansiklopedisi'nin o maddesini açar. Altıncı alan işarettir, boşlukla ikisi birden yazılabilir: `"yan"` olay durağın sayfasında "olay daha" düğmesiyle açılır (dörtten çok olayı olan durakta), `"durakta"` olay yalnızca durağın kendi sayfasında görünür. Site sahibi 27 Aralık 2026'da "Ayasofya'yı kaldıralım" dediği için Ayasofya'nın sekiz olayı `"durakta"` işaretlidir: ana sayfadaki bölümde, `/tarihte-bugun/` listesinde, aramada ve asistanda çıkmaz. 29 Mayıs 1453 (fetih) kalmıştır.
- **Olay eklerken:** gün kaynakta açıkça yazmalı, cümle kaynağın söylediğinden fazlasını söylememeli (en çok 165 harf). Kaynaklar günde ayrılıyorsa olay konmaz; bu yüzden Sirkeci Garı'nın açılışı, 22 Mayıs 1766 depremi ve II. Selim'in vefatı yoktur. Resmî bayram ve günümüz kişilerinin adı konmaz. Satır takvim sırasına yazılır, sonra `node site/build.js` çalışır; ana sayfa, `/tarihte-bugun/`, arama ve asistan aynı dosyadan beslenir.
- **Hangi olay görünür:** o güne düşen; yoksa en yakın yıl dönümü. Oklar bütün yılı gezdirir. Seçim ziyaretçinin tarayıcısında, İstanbul saatiyle yapılır (`bugunKur`, `site/site.js`); bölüm yaklaşınca `a/bugun.json` ve tek çizim yüklenir.
- **Çizimler üç boyutlu modelden kurulur** (`kaynak/cizim/`, 80 yapı). Site sahibi düz ön görünüşü yetersiz buldu ("çizimler geliştirilmeli"); her yapı gerçek oranlarına yakın modellendi, minare, şerefe ve kubbe sayıları kaynağından denetlendi. Resimler temsilîdir; Ayasofya'nın iki hâli vardır, minare ve hilal yalnızca fetihten sonrakinde çizilir; minaresiz hâli ile ilk bazilika bugün sitede kullanılmıyor.
  - `motor.js` modeli görüntüye çevirir: görünmeyen çizgiyi atar, kalınlığı seçer (1 dış çizgi, 2 kenar, 3 ayrıntı, 6 uzak), gölgeyi ve tonu alana dönüştürür. `parca.js` kubbe, kemer, pencere, ağaç gibi parçalar; `cami.js` minare ve avlu; `yapilar.js`, `sinan.js`, `saray.js`, `esya.js` ana sayfadaki yapılar; `durak.js`, `turbeler.js`, `camiler.js` ve `mekanlar.js` durak sayfaları için çizilen yerler (her modelin başında ölçü ve sayıların kaynağı yazar).
  - **Yeni çizim:** bu dosyalardan birine `Y.ad = { goz, bak, kur(S) { … }, en, boy }` yazılır (isteğe bağlı: `gunes: [x, y]` güneşin yeri, `0` güneşsiz; `kus: n` martı sayısı; `golge` gölge haritasının yarıçapı ya da uzun yapıda kapladığı noktalar; `ufuk` yüksek bakışta ufkun yeri). `node kaynak/cizim/yap.js ad --dene /tmp/x` yalnızca denemeyi yazar; beğenilince `node kaynak/cizim/yap.js` hepsini kurar (bir dakika) ve sürümü yeniler. İki tam üretim aynı anda çalıştırılmaz. Sonra `node site/build.js`.
  - **İki boy vardır:** ana sayfa ve durak sayfası için tam çizim (ağda 7-53 KB), liste sayfasında telefon için `k/` altında az çizgili küçük boy. Tarayıcı ikisinden birini `srcset` ile seçer.
  - **Canlanma** (`cizimKutusu`, `site.css` `bgn-ciz`): tarayıcı çizimi üst üste katmanlara ayırır. Ana çizgiler kendini çizer (yoldaki `pathLength` en uzun parçaya göredir), iç ayrıntı ve güneş ardından gelir, martı ve dalga yavaşça kımıldar; ekran dışındayken durur. "Sakin hareket"te ve cihazda hareket azaltılmışsa resim olduğu gibi durur. İşlemci dört kat yavaşlatıldığında giriş saniyede 46 kare ölçüldü.
  - Yönetim paneli `kaynak/cizim/` klasörünü okumaz; çizim panelden değişmez.
- **Güneş** `ZR_PLAN.gunes` ile hesaplanır (`kaynak/plan.js`). 2026-2029 arasındaki her gün NOAA hesabıyla karşılaştırıldı, fark 0,1 dakikayı geçmedi; Diyanet'in İstanbul iftar vakitleri hep bundan 6-7 dakika sonradır (temkin payı). Bu yüzden kartta "namaz vakti değildir" yazar; Ramazan'da imsakiyeye bağlanır. "Yumuşak ışık" güneşin 6 dereceye indiği andan batımına kadardır.
- **Kapalı duraklar** durağın saat notundaki haftalık tatilden gelir, ayrıca yazılmaz. Saat 17.00'den sonra yarın gösterilir. Bayramda ve 1 Ocak'ta sayı verilmez.

## Seyr-i İstanbul'da beş kolaylık (27 Aralık 2026)

Site sahibi istanbulsimulator.com incelemesindeki on fikirden ilk beşini seçti. Yalnızca fikir alındı; kod, model, ses, metin ve görünüş bizimdir.

- **Mola menüsü (`k/22ze-mola.js`):** solda liste (`#molA`), sağda şehir. Oklar gezdirir, Enter seçer, Esc geziye döndürür (tam ekrandayken tam ekrandan çıkarır, aşağıda "Esc, tam ekran ve harita"). Bütün ayarlar "Ayarlar" sayfasındadır (`#molB`); orada Esc listeye döner. Tekne ve haritada olmayan satırlar gizlenir.
- **Havadan geçiş (`k/22zc-suzul.js`, `gecisBasla`):** harita dışındaki bir düğmeden (Keşfet, mekân kartı, görev) mekân seçilince kuş damların üstünden aşan bir eğriyle 3,4-9 saniyede oraya uçar; bir tuş ya da dokunuş hemen vardırır. Uzak ilçede, hafif ayarda, "Sakin hareket"te, çocuk modunda, derste ve "Buradan bak"ta eski kısa kararma kalır. Sınama kipinde (`?w=`) yalnızca `&gecis=1` ile çalışır, çünkü denetimler anında varışı bekler.
- **Tıkla ve kon (aynı dosya, `tiklaKon`):** 260 milisaniyeden kısa tıklama ya da dokunuş, görünen dama, rıhtıma, suya ya da giden vapura kondurur; basılı tutmak kanat çırpar. Mezarın üstü seçilirse kuş en yakın yola iner.
- **Sürüye katıl (`k/22zd-katil.js`):** denizde uçarken beş ile sekiz dakikada bir yunus sürüsü geçer (yunus'un isteğiyle 27 Aralık 2026'da seyrekleşti; alçak uçana ya da tekneye eşlik edenler de on altı saniye kalır, dört ile yedi dakika görünmez, `k/15-hayat.js` `yBek`); ilkbahar ve sonbaharda leylek göçü. "Katıl" (Enter) denince kuş sürüyü 48-80 saniye izler, bir uçuş tuşu bırakır.
- **Uçulan yol (`k/22zb-yol.js`):** `zr.bogaz.yol`, metre. Mola'da ve keşif defterinde yazar. Sıralama yoktur, hiçbir yere gönderilmez. Havadan geçiş ve tekne sayılmaz.

Denetim: `bes.js <adres> yol|gecis|kon|katil|mola [tel]`.

## Seyr-i İstanbul'da ilk dakika (27 Aralık 2026)

Kod `kaynak/bogaz/k/22zb-ilk.js`, düğmeler `arayuz/govde.html` (`#gIki`, `#ders`), görünüm `stil.css` içinde "İlk dakika" bölümü.

- **Üç başlangıç:** "Ziyarete başla" (2 Ocak 2027'ye kadar "Serbest uç"), "5 dakikada Suriçi" (`geziAc('surici')`, ölçülen süre 4 dakika 47 saniye) ve "Bir rotayı havadan gez" (rota listesini açar). Bağlantı bir yer ya da araç söylüyorsa yalnızca büyük düğme görünür.
- **İlk uçuş (`DERS`):** sağa dön, alçal, Kız Kulesi'ne kon. Adım yapılınca sıradaki gelir; "Geç" hep durur. İlk "Ziyarete başla"da bir kez açılır (`zr.bogaz.ders`), "Diğer" ve Mola'daki "İlk adımlar" yeniden açar. Çocuk ve sınıf düzeninde, seçilmiş bir yerle başlayınca açılmaz.
  Kuş rıhtımdaki dört boş yerden (`DERS_YER`) yaklaşılan yana en yakın olanına iner; Kız Kulesi'nin modeli değişirse bu yerler yeniden bakılır.
- **"Buradan bak":** `/bogaz/?bak=enlem,boylam,yükseklik,yön,saat`. Araç, hava, mevsim ve Ramazan akşamı yalnızca değiştirilmişse eklenir. Bağlantı o anki yeri taşır, kimin gönderdiğini taşımaz.
- **Sınıf ve grup düzeni:** `/bogaz/?sinif=1` (rotayla birlikte `&gezi=r1`). Yazı büyür, çubukta yalnızca Keşfet ve Harita kalır, gezi her durakta bekler. Boşluk, sağ ok ve Page Down sonraki durağa, sol ok ve Page Up öncekine geçirir. Öğretmen sayfası ve rota sayfasındaki "Grupla" kutusu buraya bağlanır.
- **Sakin hareket (`SKN`):** kamera sallanmaz, yana yatmaz, dönüşler yumuşar. Cihaz "hareketi azalt" diyorsa açık başlar.
- **Akıcılık testinin sonucu** yalnızca ziyaretçi "Sonucu gönder"e basarsa adsız sayaca gider (araç türü, kare aralığı, ayrıntı düzeyi). Sayaç kapalıyken düğme hiç çıkmaz; kod `bogaz/yerler.json` ile taşınır. Gerçek telefonlarda kare hızı görülene kadar yeni bina ve doku eklenmez.

## Ulaşım sayfası ve hazır rota önizlemesi (27 Aralık 2026)

- **Ulaşım:** ziyaretçi "Neredesin?" ve "Nereye gideceksin?" sorularını yanıtlar; sayfa tek cümlelik cevap verir ("Taksim Tünel durağından 55T otobüsüne bin,
  Eyüpsultan durağında in"), uydu haritada yalnızca o yolu bir kez çizer ve varsa ikinci bir seçenek gösterir. `/ulasim/#rota=r1` rotayı seçili açar.
  Hazır yerler `site/icerik.js` içindeki `ulasim.yerler` listesindedir.
- **Dosyalar:** hesap `site/ulasim.js` (yalnızca bu sayfada yüklenir), ekran `site/site.js` (`ulasim`), hatlar `site/ulasim-ag.json`.
  `icerik.js` içindeki eski `ulasim.ag` durak sayfaları ve rota belgesi için durur.
- **Hat verisi:** `python3 kaynak/ulasim-ag.py` üretir (yaklaşık 3 dakika). Konum ve çizgiler OpenStreetMap'ten (OpenFreeMap karoları, 20 Aralık 2026). Durak sıraları:
  otobüsler (55T, 99Y, 87, 28) haberturk.com İETT sayfaları, metrobüs cnnturk.com (2022), Haliç vapuru e-yasamrehberi.com (2026-27 kış tarifesi),
  Üsküdar ve Beşiktaş vapurları feribotseferleri.com.tr (Temmuz 2026). Süreler uzunluk, ortalama hız ve bekleme payından tahmindir; canlı sefer bilgisi değildir.
  Bir hat değişirse betikteki `HAT` listesi düzeltilip yeniden çalıştırılır. Kuş uçuşu yakın ama suyun öbür yanında kalan duraklar `SU` çizgileriyle elenir.
- **Hazır rotalar (`/harita/`):** rotaya dokununca önce önizleme açılır (`onizle`, `kaynak/app.js`); Rotam ancak "Rotama ekle" denince değişir. Rotam doluysa
  "Sonuna ekle" ya da "Yerine aç" sorulur. Sitedeki `#rota=r3` bağlantıları da önizlemeyi açar.

## Ramazan (27 Aralık 2026)

`/ramazan/` sayfası: gün seçince saatleri değişen akşam rotası, camilerde Ramazan tablosu, Hırka-i Şerif ziyareti ve İstanbul imsakiyesi. Bilgi yalnızca
`site/ramazan.json`'dadır; sayfayı `site/ramazan.js` üretir, gün seçimi ve harita `site/ramazan-sayfa.js`'tedir.

- **Saatler:** `vakit` satırları Diyanet verisini yayımlayan iki ayrı imsakiyeden alındı ve 29 gün boyunca birbirini tuttu. Ramazan ve bayram günleri Diyanet'in dinî
  günler listesindendir. Diyanet'in kendi vakit sayfası bulut ortamından açılmıyor; Ramazan'a yakın bir kez daha karşılaştırılır.
- **Kural:** geçen yılın bilgisi "geçen yıl" diye yazılır, açıklanmayan saat "daha açıklanmadı" diye kalır. Dinî açıklama (Enderun usulü nedir, hırkanın kime ait
  olduğu, teravih âdâbı) sahibinin kontrolünden geçmeden sayfaya eklenmez. Mahya ve cami bilgisinin kaynağı TDV İslâm Ansiklopedisi'dir.
- **Rota:** `rota.adim` satırları iftara (`"b": "iftar"`) ya da yatsıya (`"yatsi"`) göre dakika farkıyla (`f`) yazılır; bu yüzden her gün kendi saatini gösterir.
  Hırka-i Şerif Camii rehberde durak değildir, yalnızca bu sayfadadır. Yürüyüş çizgisi `site/yuruyus.json`'dan gelir, sunucuya sorulmaz.
- **Duyuru:** ana sayfadaki satır ve alt bilgideki bağlantı `duyuru` alanındaki iki gün arasında görünür (`data-bas`, `data-son`; gün İstanbul'a göre). Sayfanın kendisi
  her zaman açıktır ve aramada çıkar.
- **Seyr-i İstanbul:** "Mahyalı akşama havadan bak" düğmesi `?ozel=ramazan&bak=…` ile Süleymaniye'deki mahyanın karşısında açılır; kuş on beş saniye havada bekler.
- **Her yıl:** `yil`, `bas`, `son`, `bayram`, `kadir`, `duyuru`, `kontrol` ve `vakit` yenilenir; `cami` tablosu ile Hırka-i Şerif saatleri, listeler yayımlanınca
  (Ramazan'a birkaç gün kala) güncellenir. Ay çiziminin yaşı `ay(i + 2)` satırındadır: Ramazan'ın birinci akşamında ay iki günlüktür. Seyr-i'deki `RAMAZAN` listesi
  (`k/22i-gelenek.js`) ayrıca yazılır.
- `#gun=2027-02-20` bağlantısı o günü açar.

## Büyümeye hazırlık (27 Aralık 2026)

### Saklanan yürüyüş yolları

Hazır rotaların ve Ramazan akşamı rotasının durakları arasındaki sokak yolu önceden hesaplanır (`kaynak/yuru-yol.py`) ve `site/yuruyus.json` dosyasında durur.
Site ve harita bu dosyayı ilk gerektiğinde bir kez indirir (`YOL.yukle`); hazır rotada yol tarifi sunucusuna hiç sorulmaz.

- **Anahtar:** bacak, iki durağın konumuyla bulunur (`enlem,boylam;enlem,boylam`). Panelden bir durağın yeri ya da sırası değişirse eski bacak kendiliğinden
  kullanılmaz olur ve o ara eskisi gibi sunucudan gelir. Sonra betik yeniden çalıştırılır ve rotanın yürüyüş kilometresi (`km`, `kaynak/data.js`) sayfadaki
  ölçüyle eşitlenir.
- **Özel rota:** `YOL.yol` yalnızca bilinmeyen bacakları sorar, art arda gelenleri tek istekte yollar. Ziyaretçinin konumundan başlayan rotada sunucuya bütün rota değil,
  yalnızca ilk ara gider.
- **Denetim:** 49 bacak, Kasım'da sunucudan okunan ölçülerle karşılaştırıldı; 43'ü 25 metreden az farklı. En büyük fark Eyüp'te (1.029 metre, sunucuda 1.526): sunucu tek yönlü
  sokaklardaki lastik dişlerinde yürüyeni de durduruyor.
- **Dosya inmezse** her şey eskisi gibi sunucudan gelir; sunucu da yanıt vermezse çizgi kuş uçuşuna döner.
- **Durak yeri düzeltilince (28 Aralık 2026 denetimi):** Padişah Türbeleri'nin 1, 2, 5, 6 ve 9. durakları gerçek yapının üstüne taşındı (OpenStreetMap kayıtları ve uydu görüntüsüyle). Aynı yerler
  `veri/rehber.json` içinde de düzeltilir; Seyr-i'deki adlar için `python3 kaynak/bogaz/yer-adlari.py` ve `python3 kaynak/bogaz/yap.py`, paylaşım görseli için `node kaynak/rota-gorsel.js r3` çalıştırılır.

### Rotaların hesaba eşitlenmesi (kapalı bekliyor)

E-postayla üye olan ziyaretçinin kayıtlı rotaları Cloud Firestore'da tek belgede durur ve giriş yaptığı her cihaza gelir. Kod hazırdır (`kaynak/esitle.js`), ama
`site/esitle-ayar.json` içinde `"acik": false` olduğu sürece siteye hiç konmaz; ekranlarda ve Gizlilik metninde de iz bırakmaz.

- **Açmak için:** Firebase konsolunda (proje `ziyaret-rehberim`) Firestore Database oluşturulur (üretim kipi, bölge Avrupa), Kurallar bölümüne `kaynak/firestore.rules` yapıştırılır,
  sonra `"acik": true` yazılıp iki üretim betiği çalıştırılır. Gizlilik, Haklarım, Ayarlar ve Yardım metinleri kendiliğinden açık hâline geçer.
- **Neler gider:** rotanın adı, durakları, uzunluğu, kayıt günü ve ziyaret süresi seçimleri. Ziyaretçinin kendi konumundan başlayan rotada başlangıç noktası gönderilmez (`start.yok`); öteki
  cihaz rotayı o anda seçili başlangıçla açar.
- **Birleştirme:** rota adıyla tanınır, son değişiklik geçerlidir. Silinen rotanın adı altı ay saklanır, böylece uzun süre açılmamış bir cihaz onu geri getirmez. İki cihaz aynı anda yazarsa
  belge zamanı tutmaz, sonradan yazan baştan okuyup birleştirir.
- **Oturum:** yalnızca bu özellik açıkken Firebase'in yenileme jetonu bu cihazda tutulur (`zr.esit.<üye>`), çıkışta silinir. Hesap silinince önce uzaktaki belge silinir.
- **Deneme:** sahte sunucuyla iki cihazda on altı durum denendi (aynı anda yazma, internetsiz kalma, oturumun düşmesi, hesap silme). Gerçek Firestore ile denenmedi.
- Firestore'un ücretsiz sınırı günde 50.000 okuma ve 20.000 yazmadır; açık bir sayfa en çok beş dakikada bir okur.

### İngilizce sayfalar (`/en/`)

Üç rotanın İngilizcesi vardır: Topkapı'dan Vefa'ya (r5), Fatih ve Eyüp Camileri (r4), Galata ve Boğaz (r9). Sayfaları `site/en.js` kurar, metinler `site/en.json` dosyasındadır,
harita ve "Closed today" satırı `site/en-sayfa.js` ile çalışır. Aynı `site.css` kullanılır; menü, hesap, arama ve asistan yoktur, `site.js` yüklenmez.

- **Elle yazılmayanlar:** durakların sırası, saat, ücret, uyarı, yürüyüş yolu ve kapalı günler Türkçe sayfayla aynı yerden okunur. Panelde bir saat değişirse İngilizce sayfa da değişir.
- **Saat satırı** `site/en.js` içindeki sözlükle (`SOZ`) çevrilir. Sözlükte olmayan bir söz geçerse satır çevrilmez, ziyaretçi Türkçe sayfaya yollanır ve yapım çıktısı durağı yazar.
- **Türkçe metin değişince** çevirinin kodu tutmaz: eski çeviri kalır, altında "The Turkish page is newer than this translation" yazar, yapım çıktısı da "İngilizcesi yenilenecek" diye
  listeler. İngilizcesi `site/en.json`'da düzeltilir, sonra `node site/build.js | python3 kaynak/en-kod.py r5-1` o kaydın kodunu yazar.
- **Yeni rota eklemek için** `site/en.json` içine `rota` ve `durak` kayıtları yazılır; adres (`s`) sonradan değiştirilmez. Metni olmayan durak Türkçe adıyla ve Türkçe sayfasının bağlantısıyla görünür.
- **Dinî içerik:** camide davranış maddeleri Ziyaret Âdâbı sayfasında yayımlanmış maddelerin çevirisidir; İngilizcede yeni bir dinî bilgi yazılmaz.
- **Ziyaretçi nasıl bulur:** tarayıcısının dili Türkçe olmayana Türkçe sayfaların altında "English pages" bağlantısı görünür (`.en-ac`); kapatırsa bu cihazda bir daha çıkmaz (`zr.en`).
  Tarayıcısı Türkçe olan bunu görmez. Üç rotanın sayfasında ve alt bilgide "English" bağlantısı herkese açıktır. Arama motorları için sayfalar `hreflang` ile birbirine bağlıdır.

### Büyük dosyalar ve aylık sınır

GitHub Pages ayda 100 GB'a kadar gönderir (kesin olmayan bir sınırdır; aşılınca site bir süre açılmayabilir ya da GitHub yazar). 27 Aralık 2026'da canlı sitede ölçülen ilk ziyaretler:

| İlk ziyaret | İnen | 100 GB kaç ziyarete yeter |
|---|---|---|
| Telefon, ana sayfa (film sonuna kadar) | 6,2 MB | 16.000 |
| Telefon, ana sayfa ve Seyr-i İstanbul | 12,6 MB | 7.900 |
| Bilgisayar, ana sayfa (film sonuna kadar) | 13,6 MB | 7.300 |
| Bilgisayar, ana sayfa ve Seyr-i İstanbul | 20 MB | 5.000 |

En ağırı ana sayfadaki tanıtım filmidir (30 Aralık 2026'dan beri bilgisayarda 6,1 ile 10,3 MB, telefonda 3,6 ya da 5,9 MB; yukarıdaki tablo önceki dosyalarla ölçüldü); Seyr-i'nin ilk açılışı 6,4 MB'tır. Filmi yarıda bırakan ziyaretçi daha az indirir. İkinci ziyarette dosyaların
çoğu tarayıcıdan gelir. Rota sayfasındaki tanıtım filmi (28 Aralık 2026) sonuna kadar izlenirse 8-13 MB daha iner; yarıda bırakan yalnızca izlediği kadarını indirir. **Uyarı eşiği: ayda 4.000 ilk ziyaret.** Sayı adsız sayaç açılınca GoatCounter'da görünür.

Eşiğe yaklaşınca büyük dosyalar (`onizleme/*.mp4`, `bogaz/*.bin`, `bogaz/il/`, `bogaz/*.mp3`) başka bir adresten sunulur; GitHub'dan ziyaret başına yaklaşık 1,2 MB iner ve sınır 80.000 ziyarete çıkar.
Ayar `site/depo-ayar.json` dosyasındadır, boşken her şey sitenin kendisindedir.

1. **Yer:** Cloudflare Pages'in ücretsiz planı yeter: durağan dosyada istek sınırı yok, dosya başına 25 MB, site başına 20.000 dosya (27 Aralık 2026'da kendi belgelerinden okundu). Hesabı yunus açar.
   Workers & Pages > Create > Pages > Connect to Git ile bu depo seçilir: dal `main`, yapım komutu boş, çıktı klasörü `/`. Settings > Build > Build watch paths alanına
   `bogaz/*`, `onizleme/*` ve `_headers` yazılır; böylece ayda 500 yapımlık sınır dolmaz. Kökteki `_headers` dosyası oradaki kopyayı arama motorlarına kapatır ve dosyaların siteden okunmasına izin verir.
2. **Kontrol:** `curl -I https://<ad>.pages.dev/bogaz/istanbul.bin` 200 dönmeli ve `access-control-allow-origin: *` satırı olmalı.
3. **Açmak:** `{"adres": "https://<ad>.pages.dev"}` yazılır (sonda eğik çizgi yok), sonra `python3 kaynak/bogaz/yap.py` ve `node site/build.js`. Gizlilik sayfasına Cloudflare satırı kendiliğinden eklenir.
4. **Kapatmak:** adres boşaltılır, aynı iki betik çalışır.

O adrese ulaşılamazsa film, tanıtım videoları ve Seyr-i dosyayı sitenin kendisinden alır (`yerelden`, `site/site.js`; `agirAl`, `kaynak/bogaz/k/23-dongu.js`). Bu yüzden dosyalar depodan silinmez.
İki durum da (depo ayakta, depo kapalı) sahte bir adresle denendi; gerçek Cloudflare hesabıyla denenmedi.

## Uçarak rota tanıtımı (28 Aralık 2026)

Rota sayfası açılınca kamera Seyr-i İstanbul'un şehrinde duraktan durağa süzülür, sonunda bütün rotayı gösterir ve "Bu rotayı gez" çıkar. İki hâli vardır; kameranın yolu ikisinde aynıdır (`tanYol`, `kaynak/bogaz/k/22zf-tanitim.js`).

- **Film** (rota sayfası, `tanitimBol`, `site/build.js`; oynatıcı `site/site.js`, `[data-ucus]`): `onizleme/tanitim-<rota>-av.mp4` (AV1, 1280 × 720), `.mp4` (AV1 açmayan tarayıcı için H.264, 960 × 540) ve iki kapak. Durak adları filme gömülü değildir, `site/tanitim.json` içindeki saniyelerden yazılır: `d` her duruş için `[ad başlar, kamera varır, ilk durak, son durak]`, `son` son durağın bitişi, `s` süre. Alttaki çizgide bir durağa basınca film oraya atlar.
- Film, sayfa yüklendikten sonra ve görünürken bir kez kendiliğinden oynar, sessizdir. Veri tasarrufunda, 2G/3G'de, mobil veride (tarayıcı söylüyorsa), hareketi azaltan cihazda ve sayfanın bir bölümüne bağlantıyla gelene kendiliğinden başlamaz. Yarısından çoğunu izleyene (`zr.tanitim`) sonraki gelişinde ince bir şerit olarak görünür.
- **Durak eklenir, çıkarılır, sırası ya da yeri 25 metreden fazla değişirse** film eski yolu gösterirdi; sayfa filmi kendiliğinden kaldırır, yerine canlı uçuşun düğmesini koyar (`tanitimGuncel`). Yalnızca o rotanın filmi yeniden çekilir.
- **Canlı uçuş** (`/bogaz/?tanit=r1` ve gezideki rota listesinde "Tanıtımı izle"): yol duraklardan o an hesaplanır, her zaman günceldir. Boşluk durdurur, oklar durak değiştirir, Esc çıkar; hareketi azaltan ayarda süzülmez, duraktan durağa kararıp geçer. Birbirine 34 metreden yakın duraklar tek duruşta gösterilir. Işık direği ve halka küçük bir türbeyi evlerin arasında buldurur. Tanıtımda bulut seyrektir, rotanın önünü kapatmasın diye.
- **Yeniden çekim:** `kaynak/bogaz/deneme/BENIOKU.md`, "Rota tanıtım filmleri".

## Seyr-i İstanbul'un hızı (28 Aralık 2026)

**Açılış.** Eskiden gölgelendiriciler şehir kurulduktan sonra ya da ilk çizildikleri anda bağlanıyordu; işlemci çalışırken ekran kartı, kart derlerken işlemci bekliyordu.
- `03-glsl.js` içindeki `ERKEN`: `malzeme()` ile yapılan her gölgelendirici aynı anda karta yollanır ve arka planda derlenir. Metin, geometride `normal` olup olmadığına göre değiştiği için gölgelendiricinin kaynağına bakılır; yanlış seçilirse aynı gölgelendirici iki kez derlenir.
- `23-dongu.js` içindeki `onKur`: şehre bağlı olmayan her şey (hava, deniz, bulut, son işlem, bina ve ağaç malzemesi) şehir dosyası inerken hazırlanır. Doku çizimleri (`ATM.ilk`, `gurultuKur().ciz`) derlemeye zaman kalsın diye sonraya bırakılır.
- `hzDinle`: ekranın hızı açılış sürerken okunur; tutarsızsa eskisi gibi ayrıca ölçülür (0,9 saniye). Köprü ve yol ağını biriktiren `UstAg` düz sayı dizileri kullanır.
- Seyr-i sayfasını kablosuz ağdaki telefonda açanın gezi dosyaları sayfa boştayken iner (`site/site.js`, `onIndir`). Mobil veride, veri tasarrufunda ve ağın türünü söylemeyen iPhone'da kendiliğinden inmez.

**Gezerken.** `01a-hafif.js`: sahnedeki yaklaşık 1.750 parçadan yalnız yeri değişen yeniden hesaplanır (`yerlesim`); pencere boyu tarayıcıya kare içinde sorulmaz. Kod bir parçanın `matrixWorld` değerini elle yazarsa `matrix` değerini de yazmalıdır, yoksa `yerlesim` değişikliği görmez. Uzak gölge, orta gölge ve su yansıması ayrı karelere dağıtıldı. Rüzgâr ve yankı sesleri boş anda hazırlanır (`HAM`).

**Telefonun gücü.** `gucOlc` artık telefonda da çalışır (sonuç 140 gün saklanır). Yalnız başlangıcı ve çıkılabilecek en yüksek ayrıntıyı seçer: zayıf telefon %74 görüntüyle ve seyrek gölgeyle, güçlü telefon tam görüntüyle ve daha geniş ayrıntı alanıyla başlar. Gerisini `ayarla` kare süresine bakarak yönetir ve bulduğu ayarı (`zr.bogaz.olcek2`: `o` görüntü oranı, `u` uzak ayrıntı, `y` yük) sonraki geziye taşır. Fazladan ayrıntı (`u` eksi) ancak hız bütünüyle rahatken durur. Çok zayıf telefonda, her şey sadeleştikten sonra görüntü yarıya kadar iner. Düşük güç modunda (30 kare) hedef de 30'dur.

**Denemek için:** `?w=2&q=0&guc=60` zayıf, `&guc=1500` güçlü telefonu taklit eder.

## Seyr-i İstanbul: donmaların giderilmesi (1 Ocak 2027)

- **Kare başına ortak süre (`10-sehir.js`, `DILIM`):** gezi sürerken yapılan her hazırlık aynı cepten harcar. `dilimVer` karenin başında `DILIM.kal`'ı (hedef süre, eksi karenin kendi işi) yazar; `soluk()` bekleyen işi kare başına bir kez sürdürür, `yakinIs`, `anitGuncelle` ve `seritGuncelle` kalan süreye bakar. Uzun yeni bir iş eklenirken içine `await soluk()` konur.
- **Yakın sokak ve binalar (`10b-yakin.js`):** `sokakUret`, `cikmaUret` ve `catiUret` üreteçtir (`yield`), aynı anda biri çalışır (`YAKIN.isi`) ve sonuç bitince tek seferde sahneye girer. Karo bu arada silinirse sonuç atılır.
- **Ekran kartını ısıtma (`22zj-isit.js`):** kart, bir gölgelendiriciyi bir köşe düzeni ve bir hedef biçimiyle ilk kez çizerken durur. Açılışta her birleşim 4 × 4 piksellik eş hedeflere küçük bir üçgenle çizilir; süre dolunca kalanlar film ve giriş ekranı sürerken, sonra da on iki karede bir çizilir. Gezi sürerken sahneye yeni türde parça ekleyen kod `isitEkle` ya da `isitHazir` kullanır; parça hazır olunca görünür. `?isit=0` kapatır. Denemesi `deneme/isit.js`: hazırlık çizimlerinden biri bile geri çevrilirse kalır (ilk yazılışta gölge dokusu kurulmadığı için çoğu geri çevriliyordu, kod denetçisi buldu).
- **Büyük tuvaller (`dokuSerit`):** ilçe renkleri ve Cibali zemini karta 128 satırlık şeritlerle gider.
- **Görüntü ayarı (`23-dongu.js`):** oran `BASAMAK` basamaklarında durur, iki kez yükselip geri inerse bir daha denemez; her değişim bütün çizim yüzeylerini yeniden kurar. Retina ekranda tuval ekranın gerçek pikselini aşmaz (`GENOR`). 120 Hz ve üstü ekranda 2K ve 4K yetişemiyorsa her ikinci yenilemede çizilir (`TEMPO`).
- **Gölge (`11-isik.js`):** yalnız alanı değişen gölge haritası yenilenir; kuş bakışında alan basamak basamak büyür. Düz renkli üçgenlerde `WEBGL_provoking_vertex` ile ilk köşe kullanılır (`?kose=0` kapatır): yeni ağda bir üçgenin üç köşesi aynı düz değeri taşımalıdır.
- **Donma kaydı (`22zk-donma.js`):** Mola, Ayarlar, Görüntü. 50 milisaniyeyi aşan kareler ve o karede yapılan iş bellekte tutulur, hiçbir yere gönderilmez, sayfa kapanınca silinir; "Kaydı kopyala" metni panoya alır. Yazan iş, donmanın kesin nedeni değil, o sırada yapılan iştir.
- **Ölçüm (bulut, Yüksek ayar, 25 saniyelik aynı gezi, ikişer kez sırayla):** 50 milisaniyeyi aşan kare 13 ve 10'dan 2 ve 2'ye, 100'ü aşan 4 ve 4'ten 0'a, en uzun kare 183 ve 233'ten 100 ve 67 milisaniyeye indi. Açılış 7,0 saniyeden 6,6 saniyeye geldi.
- **Sınır:** ölçümler ekran kartı olmayan bulutta yapıldı; gerçek Mac ve iPhone'daki sonucu Donma kaydı gösterir.

## Sayfalar arası yumuşak geçiş (28 Aralık 2026)

- Listede dokunulan durak çizimi yarım saniyede büyüyüp durak sayfasının çizimine dönüşür; geri dönünce listedeki yerine küçülür. Rota sayfaları, durak sayfasındaki "Yakındaki duraklar" ile önceki ve sonraki durak, ana sayfadaki "Bugün İstanbul'da" ve `/tarihte-bugun/` listesinden çalışır. Ana sayfada ve yıl listesinde yalnızca çizim, bağlanan durağın kendi çizimiyse büyür.
- **Listelerdeki küçük çizimler** bu işle geldi: çizimi olan 70 durağın rota kartında, yakındaki duraklarda ve durak geçişinde. `site/bugun.js` (`durak.kucuk`) yerini yazar, `site/site.js` (`kucukCizimler`) ekrana yaklaşınca küçük boyu (`a/cizim/k/`) indirir; ışığı o anki saate göredir. Küçük boyun biçimi sayfada `site.css` `.bgn-svg.kb` kurallarından gelir; `yap.js`'teki küçük boy biçimi değişirse orası da değişir.
- **Nasıl çalışır:** geçişi tarayıcı oynatır (sayfalar arası View Transitions). `site/gecis.js` giderken ve gelirken aynı üç parçaya ad verir: zemin (`zr-gk`), yapının içi (`zr-ic`), ana çizgiler (`zr-ana`). Giden çizim, ışığıyla birlikte `sessionStorage`'da (`zr.gecis`) taşınır; yeni sayfa ilk karesinde boş kalmaz. Bağlantının üstüne gelince büyük çizim önceden iner. Ekranda görünmeyen çizim uçurulmaz, sayfa sade geçer.
- Geçiş oynarken adı olan parça sayfadan alınırsa tarayıcı geçişi keser. Çizimi değiştiren kod `gecisBitince` ile bekler.
- `@view-transition` kuralı `site.css`'te değil sayfanın başındadır: stil dosyası ilk karar anına yetişmeyince tarayıcı geçişi arada bir iptal ediyordu.
- Geçişi bilmeyen tarayıcıda, "Sakin hareket"te ve cihazda hareket azaltılmışsa sayfa eskisi gibi anında açılır.

## Seyr-i İstanbul: canlanan şehir, tek Ayarlar (29 Aralık 2026)

- **Işık sırası (`22ta-isik.js`):** Sabah, Gündüz, Gün batımı, Gece ve Işıklı gece aynı sırada (`.isikS`); Mola, Ayarlar, Görünüm ve "··· Diğer" aynı sırayı gösterir. Işıklı gecede saat kaydırılınca gerçekçi görünüme dönülür, eskisi gibi reddedilmez.
- **Ayarlar (`22ze-mola.js`, `ayarBolum`):** Esc ya da telefonda duraklat düğmesi, sonra "Ayarlar". Beş başlık: Işık ve hava, Görünüm, Ses, Görüntü, Kumanda. "··· Diğer" içindeki ayar düğmeleri buraya taşındı; çubuk düzenlenirken yine seçilebilir (`22t-cubuk.js`, `giz`). Panel şehri örtmez: bilgisayarda solda, telefonda altta durur.
- **Telefonda uyarı kutusu (`#hfK`)** sol üstte açılır; açıkken çakışan pusula, küçük harita ve kat kutusu gizlenir.
- **Yeni hareketler (`15d-canli.js`, `CNL`):** güvercin sürüleri, yedi yerde uçurtma, Haliç metrosu, Eyüp ile Piyer Loti arasında teleferik, arada geçen yolcu uçağı, kışın ve karda baca dumanı, sokakta kediler. Her biri tek çizimle, hareketi köşe gölgelendiricisinde; uzakta, Işıklı gecede, haritada ve cihaz zorlanınca (`AYAR.yuk`) kapanır.
- **Yük (telefon boyu, 600 kare, çizim boşa alındı, aynı anda koşan eski ve yeni sürüm):** kare başına işlemci süresi 6,6 ve 6,6 ms, ortalama çizim 446 ve 449. Gerçek telefondaki kare hızı ölçülmedi.

## Seyr-i İstanbul: insan, trafik ve binalar (30 Aralık 2026)

- **İnsanlar (`10ba-insan.js`):** halkalardan örülen tek gövde; erkek, örtülü kadın, saçı açık kadın, çocuk ve yaşlı aynı modelden, köşe gölgelendiricisinde ayrılır (`tur`). Diz, dirsek ve kalça bükülür; bir bölümü yan yana yürüyen çifttir (`GL.yoldaYaya`). Durakta, bankta, geçitte ve yaya sokağında duran, oturan, konuşan kişiler `10b-yakin.js` içindeki `dur` ve `sohbet` ile yerleşir. Üç ayrıntı vardır: `insanGeo` (yakın), `insanOrta`, `insanUzak`.
- **Araçlar (`10bb-arac.js`):** on tür (sedan, hatchback, SUV, taksi, minibüs, otobüs, kamyonet, panelvan, motosiklet, tramvay). Türü kimlikten `GL.aracTur` seçer. Bütün modeller tek dokudadır (`aracDoku`), hepsi bir çizimle gelir. Marka ve şirket rengi yoktur. Akış `AKIS` ile kavşağa yaklaşınca yavaşlar; aynı hesabın JavaScript karşılığı `akisTers`tir, biri değişirse öteki de değişir.
- **Yakındaki küme (`10bc-yakinda.js`, `YKN`):** `r` içinde yakın, `R` içinde orta model çizilir; kare meşleri bu dairenin içinde kendi yolcusunu gizler (`YAKIN.uDis`). Yalnız bakılan yön toplanır. Gölgeyi uzak model düşürür. `temasMalzemesi` ayak ve tekerlek altındaki yumuşak gölgedir.
- **Yere basma:** `sokakKaresi` içindeki `basim`, yolcunun yüksekliğini yolun ortasından değil bastığı yerden okur; köprü ve rampada yolun kendi yüksekliği kalır. Yakın gölgenin payı (`03-glsl.js`, `golge`) küçüldü, gölge ayağın dibinden başlar.
- **Cepheler (`10bd-cephe.js`, `CPH`):** çıkıntılı balkon (demir, dolu parapet, camlı, Fransız), çamaşır, saksı, klima, tente, tabela, dik tabela, kapı saçağı, silme, korniş, doğal gaz borusu. Parçalar 100 birimlik gözlerde hazırlanır, `cepheTopla` görünen gözleri tek ağda birleştirir: ana görüntüde üç, gölgede iki çizim. Yerleri cephe boyasıyla (`10-sehir.js`) aynı kuraldan çıkar; iki yerdeki kural birlikte değişmelidir. Tabelalarda yalnız esnaf türü yazar (`CPH_YAZI`: FIRIN, KUMAŞ, ÇİÇEKÇİ); işletme adı, marka ve reklam konmaz. Balkonların ve dükkânların yeri temsilîdir. Telefonda (`kaliteNo` 0) yapı ayrıntı dizileri tutulmadığı için bu parçalar yoktur, balkon boyalı kalır.
- **Ağırlık (sınır):** bilgisayar Orta ayarda Galata Kulesi 636 çizim, 4,91 milyon üçgen (970 ve 5,2); telefonda en çok 317 çizim, 2,35 milyon üçgen (625 ve 2,5). Gerçek telefonda ve ekran kartında kare hızı ölçülmedi.
- **Paylaşılan modeller:** `tabanla` ile çoğaltılan modelin dizileri `ortak` işaretlidir ve açılıştan sonra bırakılmaz (`23-dongu.js`); sonradan kurulan kopya (Fatih Camii yürüyüşü) boş diziyle hata veriyordu.
- **Bilinsin:** bu three.js paketinde `InstancedInterleavedBuffer` ve `CanvasTexture` yoktur. Sınama kolunda (`?w=`) `YKN` ve `CPH` açıktır.
- **Yere basma:** `yuk()` ızgaranın yumuşak ara değeridir; çizilen zemin düz üçgenlerden kuruludur ve kıyıda 10-20 santim alçaktır. Ayak ve tekerlek yüksekliği bu yüzden `yuzey(x, z)` ile (07-arazi.js) çizilen üçgenden okunur; zemin 5 santimden çok kırılıyorsa yürüyüş parçası ikiye bölünür (`yayaKes`). Yere konan yeni insan ve araçta da `yuzey` kullanılır.

## Seyr-i İstanbul: Esc, tam ekran ve harita (30-31 Aralık 2026)

- **Esc (`22zg-tamekran.js`, `TAM`):** tam ekranda ilk Esc Mola menüsünü açar ve tam ekran sürer; menü açıkken ikinci Esc tam ekrandan çıkarır, menü açık kalır; üçüncüsü geziye döndürür. Tarayıcı Esc'i kendisi kullandığı için tuş, tam ekran açılırken istenir: Safari 26.4 ve Firefox 151'de `requestFullscreen({ keyboardLock: 'browser' })`, Chrome ve Edge'de `navigator.keyboard.lock(['Escape'])`. Bunları bilmeyen eski tarayıcıda ilk Esc tam ekranı kapatır, menü yine açılır. Esc'i basılı tutmak her tarayıcıda çıkarır; bu bir güvenlik kuralıdır, kapatılamaz.
- **Çerçeve:** Seyr-i sayfasındaki "Tam ekran" düğmesi (`site/site.js`) tam ekranı gezinin `zrTam` işleviyle açtırır; kilit böylece o sayfada da geçer. Yavaş cihazda tam ekranın açılış ve kapanış bilgisi tek olayda birleşebilir; `tamDegis` bunu da kapanış sayar ve menüyü açar. Tam ekran yalnızca `tamAc`, `tamCik` ve `tamEkran` ile açılıp kapanır, doğrudan `requestFullscreen` yazılmaz.
- **Tuşlar:** M haritayı açar ve kapatır, menüdeyken de çalışır. Ses M'den N'ye geçti.
- **Haritada her yer (`22z-harita.js`):** işaretli duraklardan başka, haritanın herhangi bir yerine tıklayınca oraya gidilir (`noktaYap`, `haritaGit`). Dokunmatik ekranda ilk dokunuş yeri işaretler ve adını gösterir, ikincisi götürür. Yerin adı en yakın mahalleden ve ilçe sınırından okunur; denizde "açıkları" yazar. Tekneyle gidilemeyen yere kuşla gidilir.
- **Işınlanma (1 Ocak 2027, `22zi-isinla.js`, `isinGit`; 31 Aralık'ın bulutlu geçişinin yerine):** haritadan ya da haritadaki güzergâhtan seçilen yere kuş uçurulmaz, bulut da yoktur. Harita ekranda kalır ve seçilen noktaya usulca yaklaşır (`ISN.faz` 1, 2); altında kuş, gemi ya da kuş bakışı yerine konur, yakın sokaklar, damlar, şeritler ve yapılar kareden artan vakitte arka arkaya kurulur. Hazır olunca (en az yarım saniye, en çok 1,7 saniye; inmemiş uzak ilçede karo beklenir, yerin adı yazar) harita bir saniyede saydamlaşır (3) ve arkasında hazır duran şehir görünür; o sırada yeni sokak kurulmaz, görüntü ayarı değişmez. Yalnızca `transform` ve `opacity` oynar, bulanıklık yoktur.
- **Varışta kuş (`isinKamera`):** kamera kuşun yanında ve yakınında başlar, kuş ekranın ortasındadır; üç saniyede arkasına geçer. Kuşun üstünde dört beş saniyede sönen yumuşak bir ışık vardır (`VARIS_ISIK`; gece azıcığı kalır), çünkü açık renkli caminin önünde seçilmiyordu. Yer adları ve "içine gir" düğmesi iki saniye sonra gelir; yer adı hiçbir zaman kuşun üstüne yazılmaz (`kusKutu`). "Hareketi azalt" ve "Sakin hareket"te eski kısa kararma kalır. Deneme: `kaynak/bogaz/deneme/isinla.js`.
- **Harita bütün ekranı kaplar (31 Aralık 2026, `22zh-canliharita.js`):** listesi, sekmesi ve süzgeci yoktur. Üstünde yalnızca kapatma düğmesi, artı ve eksi, sağ altta uçarkenki gibi yuvarlak konum dairesi (`#hrtM`, çizimi `miniYaz`) ve kaynak satırı durur. Daireye tıklayınca harita bulunulan yere döner; dairenin üstündeki tekerlek dairenin kendi genişliğini değiştirir. Güzergâhlar eski kutulu görünümünü korur (`#hrt.tam` sınıfı yalnızca haritadadır).
- **Yakınlaştırma:** en uzakta bütün il, en yakında 100 metre yaklaşık 150 piksel (`HRT_YAKIN`). Tekerlek, iki parmak, artı ve eksi; sürükleyince parmak bırakıldıktan sonra kayarak durur. Klavyede oklar gezdirir, artı ve eksi yakınlaştırır, 0 bulunulan yere döner, Enter haritanın ortasındaki yere götürür. İl verisi inmediyse yalnızca merkez görünür.
- **Üç kat:** `#hrtZ` zemin, `#hrtA` hareketli kat (dalga, kendi rotasındaki gemiler, yollarda araçlar, bulut ve gölgesi, martılar), `#hrtT` adlar ve simgeler. Zemin parça parça, karede 12 milisaniyelik (ağır cihazda en çok 70) dilimlerle çizilir (`zeminAdim`); sürüklerken eldeki zemin gösterilir. Camiler, hanlar ve surlar ayrıca çizilmez: şehirdeki üç boyutlu modelin kendisi tepeden boyanır (`anitUst`), model değişince harita da değişir. Araçlar gerçek trafik değildir. Harita açıkken şehir durur, kapanınca burada hiçbir şey çalışmaz; "hareketi azalt" açıksa hareketli kat durur.
- **Denetim:** `kaynak/bogaz/deneme/esc.js`, gerçek pencerede gerçek tuşla (Xvfb, openbox, xdotool ister). Chrome'da denendi; Safari ve Firefox'ta denenmedi, yalnızca belgelerine göre yazıldı.

## Yayın kapısı (1 Ocak 2027)

Arayüz işi yayına gitmeden önce `node kaynak/denetim/kapi.js` çalışır (yaklaşık bir dakika; `NODE_PATH=$(npm root -g)` ile Playwright ister). Bir sınır aşılırsa 1 ile çıkar ve o iş yayınlanmaz. `dosya` yalnız tarayıcısız denetimi,
`canli` yayındaki sitenin depoyla bayt bayt aynı olup olmadığını yapar. Seyr-i'nin kendi denetimi ayrıdır (`kaynak/bogaz/deneme/`).

- **Dosya:** kırık bağlantı ve çapa, başlık ve açıklama, "undefined", yinelenen kimlik, elle yazılmış yazı boyutu ve köşe, CSS ile JS ağırlığı, film ağırlığı, üretilen dosyaların kaynakla güncelliği (üretim bellekte yinelenir, diske yazılmaz).
- **Tarayıcı:** örnek sayfalar telefon ve bilgisayar boyunda; 320, 360 ve 820 pikselde yana taşma; okunurluk; dokunma alanı; durmadan oynayan canlandırmanın içinde kalan yazı; yavaş telefonda ilk görünüm, kayma ve takılma; ana sayfa boştayken işlemci.
- **Sınırlar** dosyanın başındaki `SINIR` içindedir; gevşetilirse nedeni buraya yazılır. "Durmadan oynayan yazı" denetimi menüdeki "Seyr-i İstanbul" adını (`.seyir-ad`) saymaz: martı üstünden geçerken ad on beş saniyede bir 2 piksel esner (`site.js`, `marti`); martı yükten yarım saniye sonra başladığı için denetim 0,9 saniye bekler (2 Ocak 2027). Makinenin yükü süreyi yalnızca uzatır: sınırı aşan sayfa, sınırın içinde bir ölçüm çıkana kadar en çok beş kez ölçülür (aynı ana sayfa art arda 139 ile 309 milisaniye arasında ölçüldü; en uzun iş `site.js`in açılışıdır, tabanı 140).
- **İki ayrı göz:** yapan denetlemez. Kapı açıldıktan sonra kod ve tasarım ayrı ayrı, işi yapmamış biri tarafından incelenir; bulgu varsa yayın durur. Kapının kaçırdığı her hata kapıya yeni bir denetim olarak eklenir.
- **Ölçemediği:** Safari, gerçek iPhone, gerçek ekran kartı.

## Arayüz düzeni (1 Ocak 2027)

- **Ölçüler (`site/site.css`, `:root`):** yazı `--y12 … --y22`, köşe `--k1 6`, `--k2 10`, `--k3 14`, gölge `--golge`, `--golge-ust`, `--golge-yuz`. Yeni kural bu adları kullanır; kapı elle yazılanı geri çevirir.
- **Durak kartı:** düğmeler kartın altında tek sırada; telefonda "Ziyaret ettim" yuvarlak işarettir, büyük yazı ayarında yazısıyla durur. Kontrol tarihi ve "Bu bilgi yanlış mı?" yalnız durak sayfasındadır. Üç ve daha çok camide aynı olan genel kural listenin başında bir kez yazar.
- **Dokunma alanı:** telefonda düğme ve bağlantılar en az 44 piksel yüksektir. "Rehbere sor" düğmesi aşağı okurken çekilir, yukarı kaydırınca döner; daveti de onunla birlikte gizlenir.
- **Ana sayfa filmi:** tarayıcının AV1 yanıtı en çok 300 milisaniye beklenir; film en az onda dördü görünürken oynar, görünmeyince durur.
- **İnternetsiz:** ilk açılan sayfa da saklanır (`zr-1`).
- **Harita uygulaması, telefon:** panel ekranın %54'ü, rota varken Rotam sekmesinde %62'si. Arama en üsttedir; "Konumun kapalı" kutusu dururken başlangıç satırı gizlenir, kutu kapanınca ya da konum alınamayınca çıkar.

## Aylık kontrol

Her ayın ilk haftası yapılır. Amaç "Gittim, kapalıydı" sözünü duymadan düzeltmek ve gelen sözleri işe çevirmektir.

1. **Liste:** `node kaynak/aylik.js --canli`. Hangi saatin ve ücretin hangi kaynaktan geldiğini kaynak kaynak yazar; bütün sayfaları açar, iç bağlantıları tarar. Hiçbir dosyayı değiştirmez.
   En alttaki "Bakılacak" başlığı kendiliğinden bulunanlardır: kırık bağlantı, eskiyen İngilizce metin, geçen yıldan kalan yaz ya da kış listesi, eklenmemiş bayram günü, süresi dolan Ramazan bilgisi.
2. **Kaynaklar:** birinci başlıktaki adresler açılır, saat ve ücret satır satır karşılaştırılır. Açılmayan ya da eskiyen kaynağın yerine yenisi bulunur. Kaynağı bulunamayan saat silinir, durağın `kural` alanı konuşur; tahmin yazılmaz.
3. **Tarife:** İstanbulkart, Marmaray, vapur ve havalimanı ücretlerinin kaynağı İBB'nin resmî tarife belgesidir (`ucret.kaynak`, `site/icerik.js`). Yeni belge çıkınca adresi, `ucret.tarih` ve `ucret.kartNot` birlikte değişir.
   Kart bedeli bu belgede yoktur; ayrıca bakılır.
4. **Gelen sözler:** form gönderileri, boş kalan aramalar ve rota sonu yanıtları gruplanır; öne çıkan üç iş site sahibinin seçimine sunulur. Aynı durağa iki "kapalıydı" bildirimi gelmişse o gün
   `site/durak-ek.json` içindeki `uyari` alanına son günüyle birlikte yazılır.
5. **Yayın:** bulunan her değişiklik önce site sahibine gösterilir (eski değer, yeni değer, kaynak); onayı gelmeden yayınlanmaz. Bütün kaynaklar karşılaştırıldıysa `site/durak-ek.json` başındaki `kontrol` o günün tarihi olur; yarım kalan kontrolde bu tarih değişmez, yalnızca bakılan durakların kendi `kontrol` alanı yazılır.
   Değişen durağın İngilizcesi de yenilenir (`kaynak/en-kod.py`).
