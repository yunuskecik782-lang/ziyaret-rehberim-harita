"use strict";
/* Durak sayfasında dokununca öne çıkan bölümler. Her çizim için [ad, açıklama, kural…].
   Kural "tür x0 y0 x1 y1": modelin o türdeki parçalarından (parca.js ve cami.js'teki adlar; * hepsi), resimde bütünüyle bu kutunun içinde görünenler. Kutu resmin kendi ölçüsündedir (en −112…112, boy −134…16).
   "# x y x y…": o çokgenin içinde görünen her yer (tek parça modellenmiş yapıyı bölmek için). Kutusuz kural bütün resme bakar. Bir nokta, listede önce gelen bölümündür; yalnızca "minare" hepsinden önce ayrılır. "alem": kubbenin tepesindeki işaret ayrı bölüm olur. Arka plandaki soluk evler ve ağaçlar hiçbir bölüme girmez.
   Açıklama en çok 210 harf; sayı, tarih ve ad yalnızca durağın yazısındaki (site/durak-yazi.json) ya da modelin başındaki kaynağa dayanır. */
const MINARE = "Minarenin çıkıntılı balkonuna şerefe denir; ezan eskiden buradan okunurdu.";
const SON = "Son cemaat yeri: namaza geç kalanların durduğu, girişin önündeki örtülü bölüm.";
const HUNKAR = "Hünkâr kasrı: padişahın camiye geldiğinde dinlendiği, ibadet yerine geçtiği bölüm.";
module.exports = {
  ahmedturbesi: [
    ["Giriş revakı", "Girişin önündeki sütunlu bölüm üç gözlüdür. Ortası tonozla, iki yanı küçük birer kubbeyle örtülür.", "* -20 -57 64 9"],
    ["Kubbe", "Kare gövdenin üstünü tek ve büyük bir kubbe örter. Üstündeki ince çizgiler kurşun levhaların ek yerleridir.", "* -52 -114 35 -78"],
    ["Kare gövde", "Padişah türbelerinin çoğu sekizgendir, bu ise karedir. Mermer kaplı duvarlarında üç sıra hâlinde elli iki pencere vardır.", "* -65 -82 55 6"]],
  almancesmesi: [
    ["Kubbe", "Alman Çeşmesi’nin dışı bakır kaplı kubbesi. İçi altın mozaiklidir; altına girip yukarı bak.", "* -58 -108 8 -66"],
    ["Mermer hazne ve kaide", "Su ortadaki mermer haznede durur. Kaidenin yüzlerinde tunç musluklar ve geniş yalaklar vardır.", "* -39 -48 -12 -28", "* -70 -37 15 2"],
    ["Sütunlar ve kemerler", "Kubbeyi sekiz yeşil sütun ile onların üstündeki sekiz kemer taşır.", "kemerler", "* -53 -70 6 -20"]],
  arapcamii: [
    ["Kare minare", "Kilisenin çan kulesiydi, minareye çevrildi. Şam’daki Emeviyye Camii’nin minarelerine benzetilir. Altındaki geçidin kemeri gotiktir.", "* -38 -120 -6 -6"],
    ["Şadırvan", "Avludaki sarnıçlı şadırvanı 1868-69’da Âdile Sultan yaptırdı. Şadırvan, abdest alınan çeşmedir.", "* 46 -38 74 -14"],
    ["Uzun gövde", "14. yüzyıl başında Dominiken rahiplerin yaptığı kiliseden gelir. Bu uzun dikdörtgen biçim Osmanlı camilerinde görülmez.", "* -55 -68 66 -8"]],
  arkeoloji: [
    ["Alınlık", "Sütunların taşıdığı üçgen bölüm. Eski tapınakların ön yüzünü hatırlatır.", "* -56 -95 35 -56"],
    ["Sütunlar", "Girişte dört büyük sütun sıralanır. Mimar Vallaury cepheyi, içerideki lahitlerden esinlenerek tasarladı.", "* -50 -62 22 -18"],
    ["Merdiven", "Müzeye bu geniş merdivenden çıkılır. Bina 1891’de, Sayda’da bulunan lahitleri sergilemek için açıldı.", "* -68 -26 24 4"],
    ["Yan bölümler", "Bina girişin iki yanına doğru uzanır. 1900’lerin başında iki kanat daha eklendi.", "# -150 -79 -50 -72 -50 -19 -150 -27", "# 20 -72 150 -84 150 4 27 -4 27 -20 20 -22"]],
  atikvalide: [
    ["Ana kubbe", "On üç metreye yakındır. Altı kemere oturur, çevresindeki beş yarım kubbe ona destek olur.", "* -1 -92 26 -66"],
    ["Minareler", "Caminin iki ucunda birer minare vardır. " + MINARE, "minare"],
    ["Şadırvan", "Avlunun ortasında, abdest almak için yapılmış çeşme.", "* -30 -46 -10 -27"],
    ["Son cemaat yeri", "Girişin önünde, namaza geç kalanların durduğu örtülü bölüm. Kubbeli sıranın önüne bir de geniş saçak eklenmiştir.", "revak", "sundurma"],
    ["Revaklı avlu", "Avluyu otuz sekiz kubbeli bir revak çevirir. Revak, bir yanı sütunlarla açılan üstü örtülü geçittir.", "avlu", "* -80 -60 48 4"]],
  ayasofyaminare: [
    ["Kubbe", "Çapı 31 ile 33 metre arasında değişir, yani tam daire değildir. 558’de çöken ilk kubbenin yerine daha yükseği yapıldı.", "kubbe -23 -110 29 -90"],
    ["Kırk pencere", "Kubbenin kenarını kırk pencere çevirir. Oradan giren ışık, kubbeyi havada asılıymış gibi gösterir.", "kasnak -26 -93 31 -82", "* -26 -95 32 -82"],
    ["Minareler", "Dördü aynı dönemden değildir. Güneybatıdaki tuğladandır, güneydoğudaki yivlidir. Kuzeydeki ikisi III. Murad dönemindendir.", "minare"],
    ["Yarım kubbeler", "Dev kubbe iki yandan yarım kubbelere yaslanır. Onların yanında daha küçükleri vardır; yük böyle kademe kademe aşağı iner.", "* -56 -86 -2 -48"],
    ["Payandalar", "Duvarlara dayanan bu kalın kütleler, kubbenin yana doğru itmesine karşı koyar.", "* -8 -82 64 -34", "# -5.5 -76 22 -74 22 -50 -5.5 -47", "# 33.5 -75 61 -76 61 -52 48 -49 33.5 -49", "* -10 -40 80 4"]],
  ayasofyaturbeleri: [
    ["III. Mehmed Türbesi", "Sekizgen planlıdır, 1608-09’da bitti. İçeride duvarı dolanan yazı kuşağı Cum‘a sûresidir.", "* -106 -76 -33 12"],
    ["II. Selim Türbesi", "Mimar Sinan’ın eseridir, 1576-77’de bitti. Köşeleri kesilmiş kare gövdenin içinde sekizgen bir mekân ve çift kubbe saklar.", "* -26 -78 52 6"],
    ["III. Murad Türbesi", "Altıgen planlıdır, 1599’da bitti. İçinde elli kadar sanduka bulunur.", "* 40 -76 112 2"]],
  ayazma: [
    ["Kubbe", "Yüksek ve ince gövdeyi tek bir büyük kubbe örter. Cami, Boğaz’a hâkim bir setin üstündedir.", "* -33 -92 10 -64"],
    ["Minare", "Caminin tek minaresi iki kez yenilenmiştir. " + MINARE, "minare"],
    ["Yarım yuvarlak merdiven", "Girişe on basamaklı bu merdivenle çıkılır. Aşağıdan bakıp basamaklarını say.", "* -8 -16 46 6"],
    ["Hünkâr kasrı", HUNKAR, "kasir"],
    ["Son cemaat yeri", "Girişin önündeki örtülü bölüm. Namaza geç kalanlar burada durur.", "revak"],
    ["Pencereli kemerler", "Kubbeyi taşıyan büyük kemerlerin içi pencerelerle doldurulmuştur. Işık içeriye buradan dolar.", "* -44 -78 26 -40"]],
  azapkapi: [
    ["Kubbe", "Sekiz desteğe oturur. Sinan burada Edirne’deki Selimiye’nin düzenini küçük ölçüde yeniden kullandı.", "* -5 -93 28 -70"],
    ["Yarım kubbeler", "Ana kubbenin çevresinde dört yarım kubbe vardır. İç mekânı genişletir ve yükü paylaşırlar.", "* -10 -72 32 -58"],
    ["Minare ve köprüsü", "Minare camiye bitişik değildir; araya giren kapalı bir köprü geçitle bağlanır. İstanbul’da bu çözüm nadirdir.", "minare", "* 38 -60 62 -28"],
    ["Yüksek gövde", "Kıyının zemini güvenli olmadığı için cami mahzenlerin üstüne yükseltildi. Öne taşan bölüm mihrabın arkasıdır.", "* -24 -69 44 -16"]],
  bayezidturbesi: [
    ["Giriş bölümü", "Geniş saçaklı bu giriş türbeden çok sonra, 18. yüzyılın sonunda eklendi.", "* -26 -50 58 6"],
    ["Kubbe", "Türbeyi tek bir kubbe örter. Altındaki halkada, yani kasnakta pencere yoktur.", "* -52 -116 28 -70"],
    ["Sekizgen gövde", "Küfeki taşından, sade bir yapıdır. Sekiz kenarının her biri beş metreyi biraz geçer.", "* -60 -84 36 6"]],
  beyazit: [
    ["Ana kubbe", "Çapı on yedi metreye yakındır. Önden ve arkadan iki yarım kubbe onu destekler.", "* 8 -90 50 -66"],
    ["Yarım kubbe", "Ana kubbenin önündeki yarım kubbe. Ayasofya’dan esinlenen bu düzen, sonradan Süleymaniye’de olgunlaştı.", "* 0 -73 27 -50"],
    ["Minareler", "Aralarında yetmiş dokuz metre vardır. Sağdakinin gövdesindeki renkli taş süsler özgündür, soldaki sonradan sadeleşmiştir.", "minare"],
    ["Revaklı avlu", "Avluyu çeviren sütunların renklerini karşılaştır: beyaz mermer, yeşil ve pembe taş yan yana kullanılmıştır.", "avlu"],
    ["Yan kanatlar", "Caminin iki yanına uzanan kubbeli kanatlar. Minareler bunların uçlarında durduğu için birbirinden bu kadar uzaktır.", "* 33 -53 58 -8", "# 21 -41 52 -44 52 -5 21 -13"]],
  beylerbeyicami: [
    ["Kubbe", "Sekizgen bir kasnağa oturur. Eski ahşap kubbe 13 Mart 1983 yangınında yandı; cami aynı yıl onarılıp açıldı.", "* -7 -86 40 -58"],
    ["Minareler", "Denize bakan yüzün iki ucunda yükselirler. " + MINARE, "minare"],
    ["Hünkâr kasrı", "Deniz tarafındaki bu sütunlu, pencereli bölüm padişah içindir. Caminin asıl cephesi buradan görünür.", "kasir", "* -30 -52 43 -18"],
    ["Kıyı duvarı ve kapısı", "Cami suyun hemen kenarındadır. Bu yüzü en iyi vapurdan ya da iskeleden görürsün.", "* -80 -36 90 -2"],
    ["Pencereli kemer", "Kubbeyi taşıyan kemerlerin içi pencerelerle doludur; içerisi buradan aydınlanır.", "* -14 -70 44 -40"]],
  beylerbeyisarayi: [
    ["Deniz köşkleri", "Kıyı duvarının iki ucunda birer küçük köşk durur: biri harem, biri resmî bölüm içindi.", "* -106 -60 -66 -4", "* 74 -60 104 -20"],
    ["Rıhtım kapısı", "Bahçe duvarının denize açılan kapısı.", "* 5 -40 38 -14", "# 9 -31 33 -33 33 -18 9 -16"],
    ["Saray", "Sarkis Balyan’ın eseri. Dışı beyaz taştandır; iki ana katın her birinde altı salon ve yirmi beş oda bulunur.", "* -62 -64 60 -18"]],
  bozdogan: [
    ["Su yolu", "Şehre uzaktan gelen su kemerin en üstünden akardı. İki tepe arasındaki vadiyi böyle geçerdi.", "# -150 -121 -150 -105 150 -43 150 -51"],
    ["Üst kemerler", "Üst sıra her yerde aynı değildir: vadinin sığ olduğu uçlarda kemer tek katlıdır. Onarımların izini taşların renginden seçebilirsin.", "# -150 -105 150 -43 150 -30.3 -150 -55.7"],
    ["Alt kemerler", "Vadinin derin yerinde alta bir sıra daha eklendi. En yüksek yerinde yapı yirmi sekiz, yirmi dokuz metreyi bulur.", "kemerler", "* -150 -60 150 14"]],
  camlica: [
    ["Ana kubbe", "Çapı otuz dört, yerden yüksekliği yetmiş iki metredir.", "* -24 -92 8 -69"],
    ["Yarım kubbeler", "Ana kubbeyi yarım kubbeler ve küçük kubbeler çevreler. Klasik camilerin düzeni burada büyütülmüştür.", "* -34 -76 27 -48"],
    ["Minareler", "Altı minare vardır. Dördü 107 metreyi bulur ve üç şerefelidir; uçtaki ikisi doksan metre ve iki şerefelidir.", "minare"],
    ["Ana kapı", "Büyüklüğüne dikkat et; kapı altı ton ağırlığındadır.", "* 4 -29 26 2"],
    ["Revaklı avlu", "İç avlunun üç yanını kubbeli revak çevirir. Revak, bir yanı sütunlarla açılan üstü örtülü geçittir.", "avlu", "* -46 -50 56 4"]],
  cemberlitas: [
    ["Taş başlık", "Tepede eskiden Konstantin’in güneş ışınlı heykeli dururdu. Heykel 1106 dolaylarında düşünce İmparator Manuel bu başlığı koydurdu.", "# -22 -124 -4 -124 -4 -105 -22 -105"],
    ["Porfir gövde ve çemberler", "Mor porfir taşından yedi büyük silindir üst üste konmuştur. Demir çemberler, çatlayan gövdeyi bir arada tutmak için takıldı.", "* -22 -108 -4 -43"],
    ["Taş kılıf", "Alt bölümü saran bu taş örgü, 1779 yangınından sonra eklendi.", "* -40 -48 10 4"]],
  cihangir: [
    ["Kubbe", "Caminin tek kubbesi dört büyük kemere oturur. Bugünkü yapı 1890’dan, II. Abdülhamid dönemindendir.", "* -24 -94 18 -66"],
    ["Yelpaze pencere", "Kemerin içini dolduran, yelpaze gibi açılan büyük pencere. İçeriyi manzaraya ve ışığa açar.", "alinlik -16 -67 18 -47"],
    ["Köşe kuleleri", "Kubbenin köşelerinde iki katlı, barok üslupta küçük kuleler durur.", "* -26 -78 -9 -43", "* 10 -78 28 -43"],
    ["Minareler", "Girişin iki ucunda birer minare yükselir. " + MINARE, "minare"],
    ["Son cemaat yeri", "Girişin önündeki üç kubbeli bölüm. Namaza geç kalanlar burada durur.", "* -23 -46 33 -9"]],
  cinilicami: [
    ["Kubbe", "Küçük ve kare mekânı tek kubbe örter. Asıl sürpriz içeridedir: duvarlar kubbenin başladığı yere kadar çiniyle kaplıdır.", "* -12 -83 36 -54"],
    ["Minare", "1964’te külahına yıldırım düştü ve üst bölümü yenilendi.", "minare"],
    ["Şadırvan", "Sekiz sütunlu, konik çatılı şadırvan. Abdest burada alınır.", "* -68 -32 -34 2"],
    ["Ahşap çatılı revak", "Yirmi mermer sütunun taşıdığı geniş ahşap çatı, camiyi üç yandan sarar.", "* -32 -48 74 -12"],
    ["Yüksek set", "Cami düz zeminde değil, merdivenle çıkılan yüksek bir setin üstünde durur.", "* -40 -38 102 4"]],
  dolmabahce: [
    ["Rıhtım kapıları", "Sarayın denize açılan kapıları; aralarını demir parmaklık doldurur.", "* -40 -34 -10 -4", "* 32 -26 54 0"],
    ["Muâyede Salonu", "Sarayın ortasındaki büyük tören salonu. Yirmi beşe otuz yedi metrelik salonu içeride tek bir kubbe örter; dışarıdan çatının altında kalır.", "* -62 -80 38 -8"],
    ["Yan kanatlar", "Tören salonu iki bölümü ayırır: bir yanında resmî işlerin görüldüğü selamlık, öteki yanında harem vardır.", "* -150 -52 -54 -8", "* 22 -52 150 6", "# 27 -49 150 -49 150 -10 27 -14", "# -150 -49 -58 -49 -58 -14 -150 -15"]],
  dolmabahcecamii: [
    ["Kubbe", "Dört büyük kemere oturan tek kubbe. Altındaki halka alçaktır ve penceresizdir.", "* -42 -92 5 -65"],
    ["Yelpaze pencereler", "Büyük kemerlerin altında yelpaze gibi açılan üçer pencere vardır.", "alinlik"],
    ["Ağırlık kuleleri", "Köşelerdeki bu kuleler süs değildir: ağırlıklarıyla kemerlere bastırır, kubbenin yanlara açılmasını önlerler.", "* -54 -78 -29 -44", "* 4 -78 24 -44"],
    ["Minareler", "Birer sütunu andırırlar: gövdeleri yivlidir, şerefelerin altını kenger yaprakları süsler.", "minare"],
    ["Hünkâr kasrı", "Camiye eklenmiş iki katlı küçük bir saray gibidir. Padişah için yapılmıştı.", "kasir"],
    ["Ön yüz", "Duvarların büyük bölümü penceredir. Bezemede barok, ampir ve rokoko bir aradadır.", "* -56 -54 24 -8"]],
  eyup: [
    ["Ana kubbe", "On altı metrelik kubbe sekiz desteğin üstünde durur.", "* -40 -90 -8 -67"],
    ["Yarım kubbeler", "Ana kubbenin çevresindeki küçük yarım kubbeler yükü sekiz yöne dağıtır. Say bakalım.", "* -58 -70 7 -53"],
    ["Minareler", "Caminin kendisinden eskidirler. 1723-24’te, aralarına mahya kurulabilsin diye yükseltildiler.", "minare"],
    ["Türbe", "Hz. Hâlid’in türbesi: sekizgen planlı, kesme taştan ve tek kubbelidir. İçi ve avluya bakan yüzü çinilerle kaplıdır.", "* 6 -47 37 2"],
    ["İç avlu", "Türbeye açılan avlu. Ortasındaki parmaklıklı set ve köşelerindeki küçük çeşmeler caminin en özgün yeridir.", "avlu"]],
  fatih: [
    ["Ana kubbe", "İlk caminin kubbesi 1766 depreminde çöktü. Bugünkü kubbe, 1771’de açılan ikinci camiye aittir.", "* 0 -91 46 -60"],
    ["Yarım kubbeler", "Ana kubbeyi dört yandan dört yarım kubbe destekler.", "* -18 -65 53 -45"],
    ["Minareler", "Alt bölümleri 15. yüzyıldaki ilk camiden kalmadır, üstleri yenilenmiştir.", "minare"],
    ["Taç kapı", "Fâtih’in yaptırdığı ilk camiden kalmadır. Üstündeki iki satırlık kitabeyi Ali Sofî yazdı.", "* -102 -42 -84 -6"],
    ["Eski avlu", "15. yüzyıldan, ilk camiden kalmadır. İki penceresinin üstünde o günlerin sarılı çini yazıları durur.", "avlu"]],
  fatihturbesi: [
    ["Giriş saçağı", "Kapının önünde iki sütuna oturan geniş bir saçak vardır.", "* -17 -50 66 10"],
    ["Kubbe", "Türbeyi tek bir kubbe örter. Altında yalnızca Fâtih yatar; çoğu padişah türbesinde ise aile bir aradadır.", "* -46 -114 34 -72"],
    ["Gövde", "Köşelerinde dışa taşan ayaklar vardır. İlk türbe 1766’da zarar gördü, bugünkü yapı sonraki yenilemelerin eseridir.", "* -52 -82 42 4"]],
  galata: [
    ["Külah", "Kule eski külahını 1875’te bir fırtınada kaybetti. Bugünkü külah 1967’deki açılışa yetişti.", "* -12 -122 26 -97"],
    ["Balkon ve üst katlar", "Çepeçevre balkondan Haliç, tarihî yarımada, Boğaz ve Beyoğlu sırayla görünür. Kulenin üst katları Osmanlı yapısıdır.", "* -12 -102 28 -74"],
    ["Kapı", "Girişin üstündeki kitabe, II. Mahmud dönemindeki onarımı anlatır. Dizeler Pertev’indir.", "* -6 -16 12 4"],
    ["Gövde", "Duvarın kalınlığı dipte dört metreye yakındır. Alttaki iki, üç katı 1348’de Cenevizliler yaptı.", "* -14 -80 28 4"]],
  gulhane: [
    ["Alay Köşkü", "Padişahlar geçit yapan alayları buradan izlerdi. Bugünkü köşkü II. Mahmud yaptırdı; surun köşe kulesinin üstüne oturur.", "* 8 -98 78 -28"],
    ["Park kapısı", "Gülhane’ye bu kapıdan girilir. Park, yüzyıllarca Topkapı Sarayı’nın dış bahçesiydi.", "* -62 -52 -20 0"],
    ["Sur duvarı", "Sarayı şehirden ayıran sur. Dişli üst kenarının arkasında nöbetçiler korunurdu.", "mazgalli", "* 10 -34 72 8"]],
  hamidiye: [
    ["Kubbe", "Yüksek ve dar bir kubbedir. Kasnağında on altı sivri pencere vardır; içi koyu mavi zemin üstünde yıldızlarla süslüdür.", "* -8 -90 26 -46"],
    ["Minare", "Caminin tek minaresi vardır. " + MINARE, "minare"],
    ["Taç kapı", "Ortada öne çıkan, sivri kemerli giriş. Cami gotik ve doğu etkilerini karıştırır, klasik camilere benzemez.", "* 2 -58 42 2"],
    ["Yan kanatlar", "Girişin iki yanındaki alçak bölümler. II. Abdülhamid cuma selamlığı için yakındaki Yıldız Sarayı’ndan buraya gelirdi.", "* -54 -40 4 8", "* 36 -42 76 0"]],
  hisar: [
    ["Halil Paşa Kulesi", "Kıyıdaki on iki köşeli kule. Yüksekliği yirmi iki metredir ve yapımından Çandarlı Halil Paşa sorumluydu.", "* 8 -46 40 -4"],
    ["Zağanos Paşa Kulesi", "Tepedeki yuvarlak kulelerden biri. Üstündeki kitabe 1452 yazını, yani hisarın yapıldığı günleri gösterir.", "* -82 -86 -52 -52"],
    ["Saruca Paşa Kulesi", "Öteki tepedeki yuvarlak kule. Yirmi sekiz metreyle üç kulenin en yükseğidir.", "* 54 -96 82 -54"],
    ["Surlar", "Kuleleri birbirine bağlar ve yamaca basamak basamak tırmanır. Bütün hisar dört, beş ayda bitti.", "mazgalli", "* -86 -72 90 -6"]],
  hurremturbesi: [
    ["Giriş revakı", "Kapının önündeki üç kemerli, sütunlu bölüm.", "* -34 -49 60 9"],
    ["Kubbe", "Sekizgen gövdeyi tek bir kubbe örter. Türbeyi Mimar Sinan yaptı.", "* -46 -118 28 -87"],
    ["Yazı kuşağı", "Kasnağı, yani kubbenin altındaki halkayı bir âyet kuşağı dolanır. Yazı çizimde boş bırakıldı; aslını yerinde oku.", "# -48 -91 28 -91 28 -76 -48 -74"],
    ["Sekizgen gövde", "Dıştan küçük ve sadedir. Zenginliği içerideki çinilerdedir.", "* -58 -80 38 4"]],
  kadirga: [
    ["Yelkenler", "Üçgen biçimli bu yelkenlere latin yelkeni denir. Rüzgâr olunca kürekçilerin işi hafiflerdi.", "# -56 -116 105 -60 105 -23 -56 -23"],
    ["Kıç köşkü", "Geminin arkasındaki kemerli, örtülü oturma yeri. Geminin Sultan IV. Mehmed’e ait olduğu kabul edilir.", "* -108 -52 -56 -12", "# -106 -52 -57 -44 -57 -20 -106 -14"],
    ["Kürekler", "Her yanda yirmi dört kürek vardır. Bu boyda bir gemiyi yürütmek için kaç kişi gerektiğini düşün.", "# -100 -20 48 -20 48 -12 34 6 -100 4"],
    ["Mahmuz", "Geminin burnundan öne uzanan sivri uç. Kadırga kırk metreye yakın boyuna karşılık altı metreden dardır.", "# 60 -20 108 -20 108 -8 60 -4"]],
  kanuniturbesi: [
    ["Giriş revakı", "Kapının önündeki bölümü sekiz sütun taşır: dördü önde, dördü arkada.", "* -4 -53 62 12"],
    ["Kubbe", "İç içe iki kubbe vardır: içteki bezemeyi taşır, dıştaki yapıyı korur.", "* -38 -116 28 -80"],
    ["Üst pencereler", "Sekizgen gövdenin her yüzünde üçlü bir pencere grubu vardır.", "* -42 -86 30 -40", "# -37 -82 26 -82 26 -48 -37 -46"],
    ["Çepeçevre revak", "Türbenin dışını sütunlu bir revak dolaşır. Bu düzen Osmanlı türbelerinde az görülür.", "* -58 -54 48 4"]],
  kapalicarsi: [
    ["Nuruosmaniye Kapısı", "Çarşının iki büyük kapısından biri. Kemerin içinde Osmanlı arması ile Hattat Sâmi Efendi’nin yazdığı onarım kitabesi vardır.", "* -28 -54 18 -8"],
    ["Sandal Bedesteni", "Yirmi kubbeli, kalın duvarlı ve demir kapılı yapı. Değerli mallar burada saklanırdı.", "* -20 -78 66 -46"],
    ["İç Bedesten", "On beş kubbeli çekirdek. Çarşı, Fâtih’in yaptırdığı bu bedestenin çevresinde büyüdü.", "* -28 -88 16 -76"],
    ["Kalpakçılar Caddesi", "İki büyük kapıyı düz bir çizgiyle bağlayan ana cadde. Yüksek örtüsünün yanındaki pencereler içeriye ışık verir.", "besik -63 -90 -2 -43", "# -62 -91 -52 -89 -2 -50 -18 -45"]],
  kariye: [
    ["Büyük kubbe", "Ana mekânın üstündeki kubbe. Yüksek kasnağı pencerelidir; çapı yedi buçuk metreyi biraz aşar.", "* -19 -80 10 -53"],
    ["Küçük kubbeler", "Toplam altı kubbe vardır. Küçükler giriş holünün, apsisin ve yandaki mezar şapelinin üstündedir.", "* -44 -62 -28 -42", "* -24 -58 -6 -40", "* 14 -62 38 -43"],
    ["Minare", "Yapıya sonradan, güneybatı köşesine eklendi. II. Bayezid döneminde Atik Ali Paşa burayı camiye çevirmişti.", "minare"],
    ["Dış hol", "Kemerli bu ön yüzün arkasında iki giriş holü art arda gelir. Mozaikler bu hollerdedir.", "# -16 -44 60 -45 66 -40 66 -13 -13 1 -16 -4"]],
  kilicali: [
    ["Ana kubbe", "On üç metreye yakındır. Sinan burada Ayasofya’nın planını küçük ölçüde yeniden ele aldı.", "* -32 -86 6 -63"],
    ["Yarım kubbe", "Ana kubbeyi uzatan iki yarım kubbeden biri. Öteki, karşı yanda mihrabın üstündedir.", "* -20 -66 17 -40"],
    ["Minare", "Caminin tek minaresi vardır. " + MINARE, "minare"],
    ["Şadırvan", "Avludaki kubbeli, sütunlu çeşme. Abdest burada alınır.", "* -54 -22 -20 8"],
    ["Son cemaat yeri", "Girişin önündeki kubbeli bölümü, sütunlu geniş bir saçak daha sarar. Namaza geç kalanlar burada durur.", "revak", "sundurma"]],
  kizkulesi: [
    ["Bayrak direği", "Kubbenin tepesinden yükselir. Uzun direk de balkon ve kubbe gibi 19. yüzyıl başının zevkidir.", "* -6 -126 14 -101"],
    ["Kubbe ve köşk", "Kule, 1832’de II. Mahmud döneminde bu biçimini aldı. Kubbenin altındaki katın çevresinde sekiz pencere vardır.", "* -26 -106 24 -66"],
    ["Balkon", "Buradan Boğaz’ın iki kıyısını denizin ortasından görürsün.", "* -36 -74 34 -58"],
    ["Kare kule", "Ahşap ilk kuleyi 1110’da İmparator Aleksios yaptırdı. Yangından sonra 1763’te taştan yeniden yapıldı.", "# -26 -64 26 -64 26 -40 22 -33 -4 -33 -26 -46"],
    ["Alçak kale", "Kuleyi çeviren bu bölüm, küçük kayalığı neredeyse bütünüyle kaplar.", "* -74 -48 48 -8"]],
  kucukayasofya: [
    ["Dalgalı kubbe", "Kabuğu düz değildir: on altı diliminin sekizi düz, sekizi içe çöküktür. Bu yüzden dalgalı görünür.", "* -30 -86 24 -52"],
    ["Minare", "Yapı camiye çevrildikten sonra eklendi. " + MINARE, "minare"],
    ["Son cemaat yeri", "Girişin önündeki beş kubbeli, altı sütunlu bölüm. Namaza geç kalanlar burada durur.", "revak"],
    ["Eski kilise gövdesi", "530’lara doğru, Ayasofya’dan birkaç yıl önce yapıldı. Dıştaki düzensiz karenin içinde sekizgen bir mekân saklıdır.", "* -58 -64 64 4"]],
  mahmudturbesi: [
    ["Güneş alem", "Kubbenin tepesinde hilal yerine ışınlı bir güneş vardır.", "alem"],
    ["Kubbe", "Türbeyi tek bir kubbe örter. Altında üç padişah yatar: II. Mahmud, Sultan Abdülaziz ve II. Abdülhamid.", "* -30 -116 48 -76"],
    ["Sebil", "Yoldan geçenlere su dağıtılan yuvarlak yapı. Beş penceresi ile dört sütunu vardır.", "* -58 -54 -10 4"],
    ["Hazire duvarı", "Arkasında yüz kırk kadar mezar bulunur; Ziya Gökalp ile Sâdullah Paşa da buradadır.", "* 50 -50 114 -12", "* -16 -46 28 -6", "# -13 -42 24 -44 24 -12 -13 -9"],
    ["Mermer gövde", "Sekizgendir. Geniş kemerli pencereleri ve sütun gibi ayaklarıyla dönemin Avrupa anıtlarını andırır.", "* -34 -84 50 -10"]],
  mihrimah: [
    ["Kubbe", "Çapı yirmi metreyi biraz geçer. Sinan bu tek büyük kubbeyi, neredeyse yalnızca pencerelerden oluşan duvarların üstüne oturttu.", "* -38 -101 14 -69"],
    ["Ağırlık kuleleri", "Köşelerdeki bu kuleler kemerlere bastırır ve kubbenin yükünü karşılar. Duvarlar bu sayede hafifler.", "* -50 -82 -36 -45", "* -25 -80 -10 -45", "* 13 -82 27 -45"],
    ["Pencere duvarları", "Büyük kemerlerin içi pencerelerle doludur. Cami, ışığıyla ünlüdür.", "# -46 -74 23 -74 23 -47 -20 -45 -46 -49"],
    ["Minare", "Alt kısmı kalın, üstü incedir. 1894 depreminde yarısına kadar yıkıldı, üstü daha ince yapıldı.", "minare"],
    ["Son cemaat yeri", "Girişin önündeki kubbeli, sütunlu bölüm. Namaza geç kalanlar burada durur.", "revak"]],
  mihrimahuskudar: [
    ["Ana kubbe", "Onu üç yandan yarım kubbeler destekler. Giriş yönünde ise yarım kubbe yoktur; oradaki kemer pencerelerle doludur.", "* -22 -96 12 -73"],
    ["Minareler", "Sağdaki daha ince ve uzundur. Daha geç bir dönemden olduğu düşünülür.", "minare"],
    ["Şadırvan köşkü", "Çatının öne uzanan ucu şadırvanı örter ve sütunlu bir köşke dönüşür.", "* 6 -53 46 -19"],
    ["Çift sıra son cemaat yeri", "Dar kıyıda avluya yer yoktu. Onun yerine kubbeli bölümün önüne ahşap çatılı ikinci bir sıra eklendi.", "revak", "sundurma"],
    ["Yüksek set", "Cami bir setin üstündedir. Eskiden deniz bu setin dibine kadar gelirdi.", "* -62 -44 82 2", "# -62 -42 82 -46 82 -4 -10 3 -62 -20"]],
  mihrisahturbesi: [
    ["Giriş revakı", "Kapının önündeki üç kemerli bölüm. Ortadaki kemer daha yüksek ve geniştir, üstünü küçük bir kubbe örter.", "* -20 -64 66 6"],
    ["Kubbe", "Türbeyi tek bir kubbe örter. Mihrişah Sultan’la birlikte dört sultanın daha adı anılır.", "* -38 -107 34 -70"],
    ["Avlu kapısı", "Külliyenin kıvrımlı alınlıklı kapısı. Türbe, sebil, mektep ve imaret aynı avlunun çevresindedir.", "* -114 -44 -36 6"],
    ["On iki yüzlü gövde", "Yüzler hafifçe dışa kavislendiği için yapı yuvarlak görünür.", "* -48 -80 44 2"]],
  misircarsisi: [
    ["Kapı binası", "Çarşının altı kapısından biri. Altı kemerli giriş, üstü odalıdır.", "* -16 -74 98 12"],
    ["Kısa kol", "Çarşı “L” biçimindedir. Bu kolun ortasından tonozlu sokak geçer, iki yanında kubbeli dükkânlar dizilir.", "# -44 -70 -20 -70 6 -55 -8 -46 -8 -14 -44 -48"],
    ["Uzun kol", "Uzun kolda dükkânlar karşılıklı iki sıra hâlindedir. Çarşıda birer kemerle açılan seksen sekiz dükkân vardır.", "# -150 -72 -44 -70 -36 -62 -44 -46 -150 -39"]],
  naksidilturbesi: [
    ["Giriş revakı", "Geniş çatısını sekiz mermer sütun taşır.", "* -27 -58 53 6"],
    ["Dilimli kubbe", "Basık ve dilimlidir. Altındaki halkayı iri, gömme sütunlar çevirir.", "* -50 -112 30 -76"],
    ["Oval pencereler", "Üst sıradaki pencereler ovaldir; çevrelerinde taştan çiçek dizileri vardır.", "# -45 -73 25 -73 25 -53 -44 -50"],
    ["Yuvarlak gövde", "Silindir biçimindedir ve sütunlarla bölünür. Alttaki pencereler kemerlidir.", "* -54 -80 32 4"]],
  nuruosmaniye: [
    ["Kubbe", "25,50 metrelik tek kubbe dört dev kemerin üstünde durur.", "* -27 -95 22 -61"],
    ["Pencereli kemer", "Kemerlerin içini dolduran pencereler mekânı olağanüstü aydınlatır.", "* -30 -72 16 -38"],
    ["Minareler", "Caminin iki yanında birer minare yükselir. " + MINARE, "minare"],
    ["Yarım daire avlu", "Avlusu dikdörtgen değil yarım dairedir. Osmanlı mimarisinde bu ilk kez burada denendi.", "* -50 -42 28 8"]],
  nusretiye: [
    ["Kubbe", "Yüksek ve dik duran caminin tek büyük kubbesi. Mimarı Krikor Balyan’dır.", "* -18 -80 20 -55"],
    ["Pencereli kemer", "Kubbenin altındaki büyük kemerin içi pencerelerle doldurulmuştur.", "* -21 -72 23 -39"],
    ["Minareler", "İstanbul’un en narin minareleri arasındadır. " + MINARE, "minare"],
    ["Hünkâr kasrı", "Girişin iki yanında sütunlar üstünde duran bu odalar padişah içindir.", "kasir"],
    ["Son cemaat yeri", "Girişin önündeki üç kubbeli bölüm. Namaza geç kalanlar burada durur.", "revak"],
    ["Yüksek kaide", "Cami merdivenle çıkılan yüksek bir kaidenin üstünde durur.", "* -60 -24 48 4"]],
  ortakoy: [
    ["Kubbe", "On iki metreyi biraz geçen kare mekânı tek kubbe örter. 1960’larda yenilendi.", "* 9 -78 52 -52"],
    ["Minareler", "Eskiden yivliydiler. 1894 depreminden sonraki onarımda, 1909’da yivsiz olarak yeniden yapıldılar.", "minare"],
    ["Hünkâr kasrı", "Camiye bitişik iki katlı bölüm. Padişah camiye geldiğinde burayı kullanırdı.", "kasir"],
    ["Büyük pencereler", "Duvarların büyük bölümü penceredir. Denizin ışığı günün her saatinde başka türlü içeri yansır.", "* 6 -56 56 -10"]],
  resadturbesi: [
    ["Taç kapı", "Öne çıkan bu yüksek kapıyı Mimar Kemâleddin sadeleştirerek yorumladı. Türbe, Osmanlı’nın son döneminin eseridir.", "* -4 -82 30 0", "basamak"],
    ["Kubbe", "Hafif sivri kubbe arada kasnak olmadan, doğrudan duvarlara oturur.", "* -44 -114 28 -82"],
    ["Sekizgen gövde", "Altta sivri kemerli büyük pencereler, üstte ikişer küçük pencere sıralanır. İçerideki çiniler Kütahya işidir.", "* -52 -90 46 -10"],
    ["Yüksek kaide", "Türbeye on basamakla çıkılır.", "* -62 -30 44 4"]],
  rummehmedpasa: [
    ["Dalgalı kasnak", "Kubbenin altındaki halkanın saçağı, pencerelerin üstünde dalgalanır. Bu hat bugünkü biçimini 1953 onarımında aldı.", "* -20 -66 28 -48"],
    ["Ana kubbe", "Kare mekânın üstündeki büyük kubbe. Cami, Fâtih’in vezirlerinden Rum Mehmed Paşa’nın eseridir.", "* -16 -84 26 -58"],
    ["Yarım kubbe", "Ana kubbeye kıble yönünde tek bir yarım kubbe eklenir.", "* -34 -66 -10 -44"],
    ["Minare", "Batı duvarına bitişiktir. " + MINARE, "minare"],
    ["Son cemaat yeri", "Girişin önündeki tuğla kemerli bölüm. Beş kubbesi 1950’lerdeki onarımlardan kalmadır.", "revak"],
    ["Tabhâne odaları", "Yandaki kubbeli odalarda yolcular ve dervişler konaklardı.", "* -42 -50 12 4", "# -42 -42 8 -37 4 1 -36 -8"]],
  rustempasa: [
    ["Kubbe", "Kubbeyi sekiz destek taşır. 1766 depreminden sonra yenilenmiştir.", "* -34 -90 9 -56"],
    ["Minare", "Kubbe gibi o da yenilenmiştir. " + MINARE, "minare"],
    ["Son cemaat yeri", "Kubbeli bölümü sütunlu bir saçak daha sarar. Girmeden önce kapının solundaki lacivert zeminli çini panoya bak.", "revak", "sundurma"],
    ["Alttaki dükkânlar", "Cami, kalabalık çarşıda yer açmak için tonozlu dükkân ve depoların üstüne kuruldu. Kiraları camiye gelir sağlıyordu.", "* -62 -42 62 8"]],
  sahaflar: [
    ["Müteferrika büstü", "İlk Türk matbaasını kuran İbrahim Müteferrika’nın büstü 1981’de kondu. Aynı çiçeklikte Sahaf Kırımlı Hasan Efendi’nin mezar taşı da vardır.", "* -24 -78 14 -34"],
    ["Kemerli kapı", "Çarşının iki kapısı vardır: biri Kapalıçarşı’ya, öteki Beyazıt Camii’nin yanına açılır.", "* -34 -94 28 -56"],
    ["Kitapçılar", "1950 yangınından sonra çarşı yeniden yapıldı ve 1952’de yalnızca kitap satılmak üzere açıldı.", "* -150 -98 -20 20", "* 13 -98 150 20"]],
  sehzade: [
    ["Ana kubbe", "Dört büyük ayağın üstünde durur; bütün yük onlardadır. Caminin temeli 1544’te atıldı.", "* 2 -87 43 -60"],
    ["Yarım kubbeler", "Dört yöne eşit açılan dört yarım kubbe. Bu tam simetri sonradan Sultanahmet ile Yeni Cami’ye örnek oldu.", "* -13 -64 50 -45"],
    ["Minareler", "Gövdelerindeki kabartma süslere bak; İstanbul’da bu kadar bezeli başka klasik minare zor bulunur.", "minare"],
    ["Yan galeri", "Kemerli bu galeriler, duvarı destekleyen kalın payandaları gözden saklamak içindir.", "* 10 -36 82 -4"],
    ["Avlu", "Avlu ile caminin içi neredeyse aynı büyüklükte iki karedir.", "avlu"]],
  sehzademehmed: [
    ["Giriş revakı", "Kapının önündeki üç gözlü bölüm. Kapının iki yanındaki taşlarda renklerin nasıl sırayla dizildiğine bak.", "* -21 -57 56 7"],
    ["Dilimli kubbe", "Kubbe de kasnağı da dilim dilimdir. Sade klasik türbelere göre çok süslü sayılır.", "* -44 -118 30 -78"],
    ["Renkli taş gövde", "Duvarları renkli taşlarla örülmüştür. Bu, Mimar Sinan’ın erken dönem eserlerindendir.", "* -50 -82 36 4"]],
  selimiye: [
    ["Kubbe", "On beş metrelik kare mekânı tek kubbe örter.", "* -16 -82 24 -57"],
    ["Pencereli kemer", "Kubbeyi taşıyan kemerin içi pencerelerle doludur.", "* -21 -72 21 -40"],
    ["Minareler", "Caminin iki yanında birer minare yükselir. " + MINARE, "minare"],
    ["Hünkâr kasrı", "Padişahın dairesi son cemaat yerine bağlanan bir köşk gibidir. Batı kanadı bugün kütüphanedir.", "kasir"],
    ["Son cemaat yeri", "Girişin önündeki üç kubbeli bölüm. Namaza geç kalanlar burada durur.", "revak"]],
  selimturbesi: [
    ["Giriş revakı", "Kapının iki yanındaki çini panolar türbenin en süslü yerlerindendir. Üstlerindeki yazı, yapının 1522’den olduğunu bildirir.", "* -36 -54 58 8"],
    ["Dilimli kubbe", "Dışı dilim dilim olan tek kubbe. Türbeyi Kanûnî, babası için yaptırdı.", "* -46 -112 28 -73"],
    ["Sekiz kenarlı gövde", "Kesme taştandır ve sadedir. Her yüzde altlı üstlü ikişer pencere vardır.", "* -56 -82 36 4"]],
  semsipasa: [
    ["Türbe", "Şemsi Ahmed Paşa’nın türbesi camiye bitişiktir; ikisini yalnızca bronz şebekeli bir açıklık ayırır.", "* -43 -62 -16 -36"],
    ["Küçük cami", "Kubbesi yalnızca sekiz metredir. Burası Mimar Sinan’ın en küçük külliyelerindendir.", "* -46 -96 12 -34"],
    ["Minare", "Küçük caminin tek minaresi. " + MINARE, "minare"],
    ["Medrese", "“L” biçimindedir ve on iki odası vardır. 1953’ten beri kütüphanedir.", "* -80 -76 -38 -46", "* 4 -92 76 -38"],
    ["Deniz duvarı", "Avluyu sudan ayırır. Pencerelerinden Boğaz’a bak.", "* -86 -66 72 -6"]],
  serefiye: [
    ["Sütun başlıkları", "Korint üslubundadırlar. Üstlerindeki eğik taş bloklar tonozun yükünü sütuna aktarır.", "torna -150 -114 150 -81", "blok -150 -114 150 -96"],
    ["Mermer sütunlar", "Sekizerli dört sıra hâlinde otuz iki sütun vardır. Hepsi Marmara mermerindendir.", "torna -150 -96 150 -4", "blok -150 -20 150 -4"],
    ["Tuğla tonozlar", "Kubbeye benzeyen kırk beş tuğla birim, sütundan sütuna atlayarak bütün tavanı oluşturur.", "# -150 -134 150 -134 150 -82 55 -82 20 -70 -30 -70 -60 -82 -150 -82"]],
  sinanpasa: [
    ["Kubbe", "Altı desteğe oturur. Sinan burada, Edirne’deki Üç Şerefeli Cami’nin planını küçük ölçüde yeniden denedi.", "* -33 -97 -4 -66"],
    ["Yan kubbeler", "Ortadaki kubbenin iki yanına ikişer küçük kubbe eklenir. İç mekân böylece yanlara doğru genişler.", "* -47 -80 -25 -60", "* -7 -82 9 -68"],
    ["Minare", "Caminin tek minaresi vardır. " + MINARE, "minare"],
    ["Şadırvan", "Ortasındaki hazne tek parça beyaz mermerdendir.", "* 0 -50 23 -32"],
    ["Son cemaat yeri", "Girişin önündeki beş bölümlü sıra 1749’da içeri katıldı. Önündeki sütunlu saçak da o zamandandır.", "revak", "sundurma"],
    ["Medrese avlusu", "Avluyu on iki medrese odası çevirir.", "* -52 -66 78 6"]],
  sirkeci: [
    ["Yuvarlak pencere", "Renkli camlı büyük pencere. Gündüz içeriden bakınca bekleme salonunun zeminine renk düşer.", "# -17.5 -38.8 -17.9 -42.2 -19.1 -45.3 -21.0 -48.0 -23.5 -50.1 -26.4 -51.4 -29.5 -51.8 -32.6 -51.4 -35.5 -50.1 -38.0 -48.0 -39.9 -45.3 -41.1 -42.2 -41.5 -38.8 -41.1 -35.4 -39.9 -32.3 -38.0 -29.6 -35.5 -27.5 -32.6 -26.2 -29.5 -25.8 -26.4 -26.2 -23.5 -27.5 -21.0 -29.6 -19.1 -32.3 -17.9 -35.4"],
    ["Saat kuleleri", "Orta bölümün iki yanında birer saat kulesi durur. Gar 3 Kasım 1890’da açıldı.", "* -76 -92 -46 0", "* 4 -98 36 4", "# -76 -90 -51 -90 -47 -72 -50 -58 -50 -3 -72 -3", "# 9 -96 36 -96 37 -70 30 -56 30 5 8 2 8 -60 6 -76"],
    ["Büyük giriş", "Yüksek sivri kemeriyle Selçuklu taç kapılarını andırır. Mimarı Alman August Jasmund, Doğu’yu kendi gözüyle yorumladı.", "* -66 -86 10 6"],
    ["Yan kanatlar", "Üçlü sivri pencereler ve yuvarlak camlar boyunca uzanır. Gar, Paris’ten kalkan Şark Ekspresi’nin son durağıydı.", "* -150 -52 -46 0", "* 26 -54 150 10"]],
  sokollu: [
    ["Kubbe", "On üç metrelik kubbeyi altı destek taşır.", "* -32 -99 -1 -71"],
    ["Minare", "Caminin tek minaresi vardır. " + MINARE, "minare"],
    ["Dershane", "Medresenin ders odası, sokaktan avluya çıkan merdivenin tam üstündedir. Altındaki kemerden girince avlunun ortasına çıkarsın.", "* 10 -68 42 -10"],
    ["Şadırvan", "Avlunun ortasında, abdest almak için yapılmış çeşme.", "* -4 -58 14 -38"],
    ["Medrese odaları", "Avluyu on altı oda sarar. Cami ile medrese aynı avluyu paylaşır.", "* -44 -56 24 -14", "* 8 -70 66 -20"],
    ["Alt sokaktaki dükkânlar", "Sinan dik yamacı üstünlüğe çevirdi: yokuşun altına dükkân, üstüne avlu yerleştirdi.", "# -61 -58 -13 -12 24 -29 24 -14 -13 4 -61 -50", "# 39 -38 65 -49 65 -31 39 -20"]],
  suleymaniye: [
    ["Ana kubbe", "Çapı 27,40 metre, yerden yüksekliği elli metreyi biraz aşkındır. Yapımı sürerken 16 Ağustos 1557’de kapandı.", "* -4 -89 42 -61"],
    ["Pencereli kemer", "Sinan yanlardaki büyük kemerleri açarak bütün iç mekânı tek bakışta görülür hâle getirdi.", "alinlik", "# 8 -52 14 -61 26 -65 40 -61 47 -50 46 -40 8 -40"],
    ["Yarım kubbe", "Ana kubbeyi mihrap yönünde uzatan iki yarım kubbeden biri. Bu, Ayasofya’nın düzenidir.", "* -15 -68 9 -44", "* 40 -68 54 -42"],
    ["Minareler", "Dört minarede toplam on şerefe vardır: camiye bitişik ikisi üçer, avlunun ucundaki ikisi ikişer şerefelidir.", "minare"],
    ["Yan galeri", "Caminin yan yüzünü iki katlı, kemerli bir galeri kaplar.", "* 0 -36 74 -2"],
    ["Revaklı avlu", "Avluyu yirmi sekiz kubbeli bir revak çevirir. Revak, bir yanı sütunlarla açılan üstü örtülü geçittir.", "avlu"]],
  sultanahmet: [
    ["Ana kubbe", "Çapı 22,40 metredir. Her biri beş metre kalınlığındaki dört yuvarlak ayağın üstünde durur.", "* 4 -87 43 -60"],
    ["Yarım kubbeler", "Ana kubbeyi dört yandan dört yarım kubbe destekler. Yük kademe kademe aşağı iner.", "* -12 -66 52 -46"],
    ["Minareler", "Altı minarede toplam on altı şerefe vardır. Dördü camiye bitişiktir, ikisi avlunun uçlarında durur.", "minare"],
    ["Yan galeri", "Caminin yan yüzünü iki katlı, kemerli bir galeri kaplar.", "* 10 -40 86 -4"],
    ["Revaklı avlu", "Avluyu kubbeli bir revak çevirir. Revak, bir yanı sütunlarla açılan üstü örtülü geçittir.", "avlu"]],
  tiem: [
    ["Taş şahnişin", "Meydana doğru çıkan kapalı balkon. Sarayın önündeki At Meydanı’nda şenlikler yapılırdı.", "# -74 -45 -48.5 -44 -48.5 -17 -74 -15.5"],
    ["Divanhane", "Sarayın büyük kabul salonu üst kattaydı. Bina, Kanûnî’nin sadrazamı Pargalı İbrahim Paşa’nındı.", "* -106 -84 -20 10"],
    ["Ahşap köşk", "Girişin üstünde, terasa bakan küçük köşk.", "* -10 -50 42 -23"],
    ["Alttaki kemerler", "Avlu düz zeminde değildir; tonozlu gözlerin üstünde, meydandan yedi metre kadar yüksektedir. Giriş bu gözlerden biridir.", "* -30 -34 78 0"],
    ["Avlu kanatları", "Üst katta kemerli bir galeri, çatıda kubbeler ve bacalar dizilir. Salonlar bu kanatlardadır.", "* -34 -80 106 -6"]],
  topkapi: [
    ["Kuleler", "Kapının iki yanında, külahlı iki kule durur. Dişli üst kenarı bir kale kapısını andırır.", "* -44 -100 -8 6", "* 10 -104 50 8"],
    ["Orta Kapı", "Adı Bâbüsselâm’dır, yani selam kapısı. İkinci avluya buradan girilir; devlet törenleri burada başlardı.", "* -22 -50 18 6"],
    ["Saray duvarı", "İlk avlu halka açıktı. Bu duvarın ardına ise herkes giremezdi.", "mazgalli"]],
  tunel: [
    ["Vagon", "İki vagon bir halatla birbirine bağlıdır; biri çıkarken öteki iner. Önceleri buharla çalışırdı, 1971’de elektriğe geçti.", "* -20 -62 46 -22", "# -17 -56 -10 -60 28 -59 43 -54 40 -26 25 -22 -17 -33"],
    ["Tünel ağzı", "573 metrelik tünel Karaköy ile Beyoğlu’nu bağlar. İlk yolcularını 17 Ocak 1875’te taşıdı.", "# -53 -26 -53.3 -47.0 -52.8 -53.5 -51.5 -59.9 -49.2 -65.9 -46.1 -71.6 -42.3 -76.7 -37.7 -81.2 -32.6 -84.9 -27.0 -87.8 -21.1 -89.8 -15.0 -90.8 -8.7 -90.9 -2.6 -90.0 3.4 -88.2 9.1 -85.5 14.3 -81.9 18.9 -77.6 22.9 -72.6 26.1 -67.0 28.5 -61.0 30.1 -54.6 -16 -54 -16 -30"],
    ["Raylar", "Yokuş diktir; raylar boyunca uzanan halat vagonları çeker. Yolculuk bir buçuk dakika sürer.", "# -46 -36 -16 -36 25 -22 40 -28 150 9 150 16 62 16 -46 -22"]],
  turhanturbesi: [
    ["Giriş revakı", "Üç bölümlüdür: ortasını bir kubbe, iki yanını tonoz örter.", "* -28 -57 52 9"],
    ["Kütüphane", "Türbenin yanındaki kubbeli küçük yapı, III. Ahmed’in kütüphanesidir.", "* 36 -60 92 2"],
    ["Kubbe", "Büyük kare mekânı tek bir kubbe örter. Altında beş padişah ve bir vâlide sultan aynı salondadır.", "* -50 -118 24 -73"],
    ["Kare gövde", "Dış yüzünde üç sıra pencere vardır. İçini çiniler ve kalem işleri süsler; toplam kırk dört kişi yatar.", "* -64 -78 44 6"]],
  vefa: [
    ["Boza kabı", "Boza, tezgâha oturtulmuş mermer kaplarda bekler ve kepçeyle bardağa doldurulur.", "# -9 -62 -4 -69 10 -72 26 -70 32 -63 30 -52 20 -46 0 -46 -7 -53", "* 40 -80 72 -56"],
    ["Bardakta boza", "Üstüne tarçın serpilip sarı leblebiyle içilir. Bozanın asıl mevsimi kıştır.", "* -16 -66 28 -26", "* 30 -60 58 -38"],
    ["Raflar", "Eski dükkânın ahşap raflarında cam kaplar dizilir. Dükkânda Atatürk’ün bardağı da saklanır.", "# -150 -140 150 -140 150 -84 88 -84 20 -72 -112 -56 -150 -51"],
    ["Mermer tezgâh", "Vefa Bozacısı 1876’dan beri bilinir. İşi Hacı Sadık Bey’den sonra kardeşi, oğulları ve torunları sürdürdü.", "# -150 -35 -10 -62 60 -74 112 -78 150 -81 150 -74 -92 16 -150 16"]],
  yavuzselim: [
    ["Kubbe", "Yirmi dört metrelik kare mekânı tek başına örter. İçeride onu taşıyan ayak ya da sütun yoktur.", "* -40 -99 24 -63"],
    ["Minareler", "Caminin iki yanında birer minare yükselir. " + MINARE, "minare"],
    ["Avlu kapısı", "Revaklı avluya bu yüksek kapıdan girilir.", "* -50 -36 -24 4"],
    ["Avlu", "Pencere kemerlerinin içini dolduran sarı ve yeşil çinileri ara; Rüstem Paşa’dakilerden kırk yıla yakın eskidirler.", "avlu"],
    ["Tabhâneler", "Caminin iki yanında dörder odalı bölümler vardır. Gezgin dervişler ve yolcular burada kalırdı.", "* 28 -58 66 -16", "* -74 -60 -36 -40"],
    ["Kare gövde", "Sadeliği ve büyüklüğü bir arada taşır. Mimar Sinan’dan önceki kuşağın eseridir.", "* -46 -70 28 -30", "# -43 -68 21 -68 21 -47 -43 -47"]],
  yenicami: [
    ["Ana kubbe", "Dört yarım kubbenin ortasında yükselir. Şehzade Camii’nin planı burada daha dik bir siluetle tekrarlanır.", "* 5 -88 42 -62"],
    ["Yarım kubbeler", "Ana kubbeyi dört yandan destekler, iç mekânı genişletirler.", "* -13 -68 50 -48"],
    ["Minareler", "İki minarenin üçer şerefesi vardır. " + MINARE, "minare"],
    ["Yan galeri", "Yan yüzü sütunlu, kemerli bir galeri kaplar.", "* 14 -44 84 -6"],
    ["Avlu", "Duvarlarında üç güneş saati ara. Ortasındaki sekizgen şadırvan taş bir mücevher kutusu gibidir.", "avlu"]],
  yenivalide: [
    ["Kubbe", "Sekizgen bir taşıyıcı düzene oturur; iki yanında üçer bölümlü yan sahınlar uzanır.", "* -18 -97 15 -64"],
    ["Minareler", "İkişer şerefeli iki minare vardır. " + MINARE, "minare"],
    ["Açık türbe", "Vâlide sultanın türbesinin üstü kapalı değildir: kubbesi kafes biçimindedir, yağmur ve ışık içeri girer.", "* -68 -60 -44 -30"],
    ["Sebil", "1709 tarihlidir. Tunç şebekesinin ardından yoldan geçenlere su verilirdi.", "* -58 -50 -30 -22"],
    ["Hünkâr kasrı", HUNKAR, "kasir", "* -50 -68 -24 -38"],
    ["Şadırvan", "Avlunun ortasındaki sekizgen, sütunlu çeşme.", "* 14 -42 36 -22"],
    ["Revaklı avlu", "Kare avluyu küçük kubbeli revaklar çevirir. Duvarlardaki kuş evlerini ara; bu türün ilk örneklerinden sayılırlar.", "avlu"]],
  yerebatan: [
    ["Üstteki şehir", "Osmanlı döneminde üstünde evler ve bir mescit vardı. Mahalleli, bodrumlarındaki deliklerden su çeker, balık tutardı.", "# -150 -102 150 -102 150 -86 -150 -86"],
    ["Tuğla kemer ve tonozlar", "Sütundan sütuna atlayan kemerler ve tonozlar, üstteki toprağın ve şehrin yükünü taşır.", "# -150 -86 150 -86 150 -66 -150 -66"],
    ["Sütunlar", "On iki sıra hâlinde 336 mermer sütun vardır; her biri dokuz metre kadardır. En sondaki ikisinin altında Medusa başlarını bul.", "torna -150 -70 150 0", "blok -150 -68 150 -60"],
    ["Su", "Sarnıcın seksen bin tondan fazla su alabildiği yazılır. Bugün altta kalan az su, sütunları ayna gibi yansıtır.", "# -150 -24 150 -24 150 2 -150 2"]],
  yildiz: [
    ["Giriş eyvanı", "Merdivenle çıkılan, sütunlu giriş. Sarayın resmî toplantıları ve davetleri bu köşkte olurdu.", "* 8 -34 72 8"],
    ["Orta bölüm", "Öne çıkan bu bölümün üst katında yuvarlak kemerli üç pencere vardır.", "# -2 -70 2 -74 60 -74 65 -62 65 -4 64 -30 14 -30 14 6 -2 4"],
    ["Büyük Mâbeyin Köşkü", "1866’dan kalmadır. II. Abdülhamid 1877’den sonra bu saraya yerleşti ve devleti otuz yıldan uzun süre buradan yönetti.", "* -98 -78 110 8", "# -98 -70 110 -70 110 8 -98 8"]],
};
