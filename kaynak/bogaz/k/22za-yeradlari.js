// ─────────────────────────────────────────────────────────────
//  YAKLAŞINCA ADI GÖRÜNEN YERLER: İstanbul'un her yanındaki tarihî camiler ve yapılar
//  Bu dosya yer-adlari.py ile üretilir, elle değiştirilmez. Yerler rehberden (veri/rehber.json) ve OpenStreetMap'ten (veri/havuz.json).
//  Satır: ad | simge | öncelik | enlem × 1e5 | boylam × 1e5 | açıklama
// ─────────────────────────────────────────────────────────────
const YAD = { L: [], H: [], yk: [], x: 1e9, z: 1e9, t: -9 }, YAD_V = `Mihrişah Vâlide Sultan Türbesi|turbe|1|4104839|2893423|Türbe, Eyüpsultan
Sultan V. Mehmed Reşad Türbesi|turbe|1|4104790|2893581|Türbe, Eyüpsultan
Yavuz Sultan Selim Türbesi|turbe|1|4102625|2895163|Türbe, Fatih
Fatih Sultan Mehmed Türbesi|turbe|1|4101929|2895028|Türbe, Fatih
Nakşidil Vâlide Sultan Türbesi|turbe|1|4101858|2895120|Türbe, Fatih
Şehzade Mehmed Türbesi|turbe|1|4101338|2895765|Türbe, Fatih
Kânûnî Sultan Süleyman Türbesi|turbe|1|4101570|2896447|Türbe, Fatih
Hürrem Sultan Türbesi|turbe|1|4101567|2896481|Türbe, Fatih
Sultan II. Bayezid Türbesi|turbe|1|4100982|2896559|Türbe, Fatih
Sultan II. Mahmud Türbesi|turbe|1|4100848|2897259|Türbe, Fatih
Sultan I. Ahmed Türbesi|turbe|1|4100679|2897698|Türbe, Fatih
Ayasofya Padişah Türbeleri|turbe|1|4100787|2897965|Türbe, Fatih
Hatice Turhan Vâlide Sultan Türbesi|turbe|1|4101609|2897179|Türbe, Fatih
Eyüp Sultan Camii|cami|1|4104796|2893378|Cami, Eyüpsultan
Mihrimah Sultan Camii|cami|1|4102936|2893570|Cami, Fatih
Yavuz Sultan Selim Camii|cami|1|4102661|2895129|Cami, Fatih
Fatih Camii|cami|1|4101975|2894976|Cami, Fatih
Şehzade Camii|cami|1|4101388|2895708|Cami, Fatih
Süleymaniye Camii|cami|1|4101624|2896382|Cami, Fatih
Rüstem Paşa Camii|cami|1|4101768|2896872|Cami, Fatih
Yeni Cami|cami|1|4101695|2897208|Cami, Fatih
Nuruosmaniye Camii|cami|1|4101034|2897041|Cami, Fatih
Sultan II. Bayezid Camii|cami|1|4101028|2896528|Cami, Fatih
Sultanahmet Camii|cami|1|4100541|2897665|Cami, Fatih
Sokollu Mehmed Paşa Camii|cami|1|4100484|2897204|Cami, Fatih
Küçük Ayasofya Camii|cami|1|4100274|2897220|Cami, Fatih
Topkapı Sarayı|saray|1|4101152|2898338|Saray ve kasır, Fatih
İstanbul Arkeoloji Müzeleri|muze|1|4101169|2898121|Müze, Fatih
Ayasofya|cami|1|4100851|2898000|Cami, Fatih
Yerebatan Sarnıcı|anit|1|4100848|2897838|Su yapısı, Fatih
Türk ve İslam Eserleri Müzesi|muze|1|4100628|2897491|Müze, Fatih
Çemberlitaş|anit|1|4100855|2897128|Meydan ve anıt, Fatih
Kapalıçarşı|bina|1|4101097|2896825|Tarihî yapı, Fatih
Mısır Çarşısı|carsi|1|4101646|2897110|Çarşı ve han, Fatih
Galata Kulesi|kule|1|4102557|2897413|Hisar ve sur, Beyoğlu
Dolmabahçe Sarayı|saray|1|4103916|2900046|Saray ve kasır, Beşiktaş
Yedikule Hisarı|kale|1|4099357|2892393|Hisar ve sur, Fatih
Mevlanakapı|kale|1|4101410|2892199|Hisar ve sur, Fatih
Kariye Camii (Khora)|cami|1|4103121|2893904|Cami, Fatih
Tekfur Sarayı|saray|1|4103393|2894067|Saray ve kasır, Fatih
Fethiye Camii|cami|1|4102908|2894640|Cami, Fatih, 13–14. yüzyıl; 1591’de cami
Kalenderhane Camii|cami|1|4101315|2896037|Cami, Fatih, 12. yüzyıl Bizans kilisesi
Bodrum Camii|cami|1|4100850|2895571|Cami, Fatih, 10. yüzyıl
Hırka-i Şerif Camii|cami|1|4102187|2894164|Cami, Fatih, 1851
Laleli Camii|cami|1|4101007|2895657|Cami, Fatih, 1760–1763
Atik Ali Paşa Camii|cami|1|4100874|2897054|Cami, Fatih, 1496
Mahmud Paşa Camii|cami|1|4101119|2897138|Cami, Fatih, 1462–1463
Pertevniyal Valide Sultan Camii|cami|1|4101003|2895289|Cami, Fatih, 1869–1871
Hekimoğlu Ali Paşa Camii|cami|1|4100619|2893502|Cami, Fatih
Ahi Çelebi Camii|cami|1|4101895|2896841|Cami, Fatih, 15. yüzyıl sonu
Kara Ahmed Paşa Camii|cami|1|4102124|2892912|Cami, Fatih
Mesih Mehmed Paşa Camii|cami|1|4102561|2893945|Cami, Fatih
Nişancı Mehmed Paşa Camii|cami|1|4102421|2894480|Cami, Fatih
Ramazan Efendi Camii|cami|1|4100485|2893160|Cami, Fatih
Firuz Ağa Camii|cami|1|4100783|2897613|Cami, Fatih, 1491
Gül Camii|cami|1|4102677|2895638|Cami, Fatih
Yeraltı Camii|cami|1|4102236|2897666|Cami, Beyoğlu, Bizans mahzeni; 1757’de cami
Kılıç Ali Paşa Camii|cami|1|4102642|2898095|Cami, Beyoğlu, 1580–1581
Nusretiye Camii|cami|1|4102740|2898310|Cami, Beyoğlu, 1823–1826
Azapkapı Sokollu Mehmed Paşa Camii|cami|1|4102505|2896781|Cami, Beyoğlu, 1577–1578
Arap Camii|cami|1|4102434|2897107|Cami, Beyoğlu
Piyale Paşa Camii|cami|1|4104456|2896600|Cami, Beyoğlu
Cihangir Camii|cami|1|4103012|2898715|Cami, Beyoğlu, İlk yapı 1559; bugünkü bina 1889
Dolmabahçe Camii|cami|1|4103676|2899515|Cami, Beşiktaş, 1853–1855
Sinan Paşa Camii|cami|1|4104237|2900615|Cami, Beşiktaş
Ortaköy Camii|cami|1|4104731|2902679|Cami, Beşiktaş, 1853–1854
Yıldız Hamidiye Camii|cami|1|4104941|2900998|Cami, Beşiktaş, 1884–1886
Şemsi Paşa Camii|cami|1|4102594|2901136|Cami, Üsküdar, 1580–1581
Mihrimah Sultan Camii|cami|1|4102682|2901597|Cami, Üsküdar, 1546–1548
Yeni Valide Camii|cami|1|4102478|2901504|Cami, Üsküdar, 1708–1710
Atik Valide Camii|cami|1|4101891|2902363|Cami, Üsküdar, 1583
Çinili Camii|cami|1|4101990|2902925|Cami, Üsküdar, 1640
Rum Mehmed Paşa Camii|cami|1|4102464|2901084|Cami, Üsküdar
Ayazma Camii|cami|1|4102260|2900885|Cami, Üsküdar
Selimiye Camii|cami|1|4100966|2901634|Cami, Üsküdar, 1801–1805
Beylerbeyi Camii|cami|1|4104514|2904573|Cami, Üsküdar
Büyük Çamlıca Camii|cami|1|4103443|2907031|Cami, Üsküdar, 2013–2019
Kanlıca İskender Paşa Camii|cami|1|4109995|2906597|Cami, Beykoz
Piri Mehmed Paşa Camii|cami|1|4107349|2824556|Cami, Silivri
Barbaros Hayreddin Paşa Türbesi|turbe|1|4104192|2900684|Türbe, Beşiktaş, 1541
Mimar Sinan Türbesi|turbe|1|4101726|2896393|Türbe, Fatih, 1588 civarı
Yahya Efendi Türbesi ve Dergâhı|turbe|1|4104580|2901785|Türbe, Beşiktaş, 16. yüzyıl
Aziz Mahmud Hüdâyî Türbesi ve Külliyesi|turbe|1|4102226|2901427|Türbe, Üsküdar, 1590’lar–17. yüzyıl
Sultan I. Abdülhamid Türbesi|turbe|1|4101551|2897413|Türbe, Fatih
Sultan Abdülmecid Türbesi|turbe|1|4102651|2895204|Türbe, Fatih, 1861
Koca Sinan Paşa Türbesi|turbe|1|4100882|2896873|Türbe, Fatih
Şeyh Vefa Türbesi|turbe|1|4101612|2896035|Türbe, Fatih
Telli Baba Türbesi|turbe|1|4117527|2907184|Türbe, Sarıyer
Beylerbeyi Sarayı|saray|1|4104272|2904004|Saray ve kasır, Üsküdar, 1861–1865
Çırağan Sarayı|saray|1|4104347|2901531|Saray ve kasır, Beşiktaş, 1871
Yıldız Sarayı|saray|1|4105071|2901170|Saray ve kasır, Beşiktaş, 19. yüzyıl
Küçüksu Kasrı|saray|1|4107841|2906488|Saray ve kasır, Beykoz, 1857
Ihlamur Kasrı|saray|1|4105073|2900120|Saray ve kasır, Beşiktaş, 1849–1855
Sepetçiler Kasrı|saray|1|4101633|2898164|Saray ve kasır, Fatih
Maslak Kasırları|saray|1|4111918|2902613|Saray ve kasır, Sarıyer
İslam Bilim ve Teknoloji Tarihi Müzesi|muze|1|4101322|2897897|Müze, Fatih, 2008
Büyük Saray Mozaikleri Müzesi|muze|1|4100429|2897743|Müze, Fatih, 5–6. yüzyıl mozaikleri
Pera Müzesi|muze|1|4103180|2897520|Müze, Beyoğlu, Müze 2005
İstanbul Modern|muze|1|4102591|2898281|Müze, Beyoğlu, 2004; yeni bina 2023
Deniz Müzesi|muze|1|4104107|2900568|Müze, Beşiktaş, Bugünkü bina 2013
Askerî Müze ve Mehterhane|muze|1|4104888|2898824|Müze, Şişli
Sait Halim Paşa Yalısı|saray|1|4112045|2907000|Tarihî konak, Sarıyer, 19. yüzyıl ortası
Süleymaniye Yazma Eser Kütüphanesi|bina|1|4101554|2896270|Kütüphane, Fatih, 1918’den beri kütüphane
Ragıp Paşa Kütüphanesi|bina|1|4100918|2895868|Kütüphane, Fatih, 1762
Köprülü Kütüphanesi|kopru|1|4100814|2897252|Kütüphane, Fatih
Beyazıt Devlet Kütüphanesi|bina|1|4101087|2896583|Kütüphane, Fatih, 1884
Millet Kütüphanesi|bina|1|4101701|2894988|Kütüphane, Fatih, 1916
Rami Kütüphanesi|bina|1|4104922|2891550|Kütüphane, Eyüpsultan, Kışla 18–19. yüzyıl; kütüphane 2023
Haseki Hürrem Sultan Külliyesi|bina|1|4100858|2894193|Tarihî okul, Fatih, 1538–1539
Gazanfer Ağa Medresesi|bina|1|4101634|2895544|Tarihî okul, Fatih
İstanbul Üniversitesi Beyazıt Kapısı|bina|1|4101099|2896423|Tarihî okul, Fatih, 1864–1866
Galata Mevlevîhânesi|turbe|1|4102801|2897511|Tekke, Beyoğlu, 1491
Sümbül Efendi Camii ve Tekkesi|cami|1|4100336|2892868|Tekke, Fatih, Bizans kilisesi; 1486’da cami
Aya İrini|kilise|1|4100983|2898095|Kilise, Fatih, Bugünkü yapı 6. yüzyıl
Fener Rum Patrikhanesi ve Aya Yorgi Kilisesi|kilise|1|4102912|2895189|Kilise, Fatih, 1600’den beri burada
Sveti Stefan Bulgar Kilisesi|kilise|1|4103178|2894969|Kilise, Fatih, 1898
Kanlı Kilise|kilise|1|4102961|2894904|Kilise, Fatih
Sent Antuan Kilisesi|kilise|1|4103227|2897712|Kilise, Beyoğlu, 1906–1912
Aya Triada Kilisesi|kilise|1|4103558|2898422|Kilise, Beyoğlu, 1880
Ahrida Sinagogu|kilise|1|4103291|2894552|Kilise, Fatih
Neve Şalom Sinagogu|kilise|1|4102670|2897247|Kilise, Beyoğlu, 1951
Rumeli Hisarı|kale|1|4108492|2905609|Hisar ve sur, Sarıyer, 1452
Anadolu Hisarı|kale|1|4108209|2906702|Hisar ve sur, Beykoz, 1390’lar
Yoros Kalesi|kale|1|4117854|2909483|Hisar ve sur, Beykoz, Bizans ve Ceneviz dönemi
Kız Kulesi|kule|1|4102109|2900414|Hisar ve sur, Üsküdar, Bugünkü yapı 18. yüzyıl
Beyazıt Kulesi|kule|1|4101280|2896493|Hisar ve sur, Fatih
Anemas Zindanları ve Blakhernai Surları|kale|1|4103841|2894080|Hisar ve sur, Fatih
Şile Feneri ve Kalesi|kale|1|4118159|2960917|Hisar ve sur, Şile
Binbirdirek Sarnıcı|anit|1|4100761|2897442|Su yapısı, Fatih, 4–6. yüzyıl
Şerefiye (Theodosius) Sarnıcı|anit|1|4100741|2897240|Su yapısı, Fatih, 5. yüzyıl
Sultan III. Ahmed Çeşmesi|anit|1|4100825|2898126|Su yapısı, Fatih, 1728
Tophane Çeşmesi|anit|1|4102675|2898127|Su yapısı, Beyoğlu, 1732
Alman Çeşmesi|anit|1|4100711|2897668|Su yapısı, Fatih, 1900–1901
Üsküdar III. Ahmed Çeşmesi|anit|1|4102682|2901535|Su yapısı, Üsküdar, 1728
Ayasofya Hürrem Sultan Hamamı|bina|1|4100719|2897915|Hamam, Fatih, 1556
Çemberlitaş Hamamı|bina|1|4100854|2897162|Hamam, Fatih, 1584
Cağaloğlu Hamamı|bina|1|4101070|2897568|Hamam, Fatih, 1741
Kılıç Ali Paşa Hamamı|bina|1|4102620|2898058|Hamam, Beyoğlu, 1580
Çinili Hamam|bina|1|4101801|2895653|Hamam, Fatih
Arasta Çarşısı|carsi|1|4100500|2897775|Çarşı ve han, Fatih, 17. yüzyıl başı
Büyük Valide Han|carsi|1|4101309|2896842|Çarşı ve han, Fatih, 1651
Merkezefendi Mezarlığı|turbe|1|4101534|2892086|Mezarlık, Zeytinburnu, 16. yüzyıldan beri
Zincirlikuyu Mezarlığı|turbe|1|4107361|2900836|Mezarlık, Şişli
Taksim Meydanı ve Cumhuriyet Anıtı|anit|1|4103700|2898512|Meydan ve anıt, Beyoğlu, Anıt 1928
Hamidiye Camii|cami|0|4087131|2913077|Cami, Adalar
Aya Triada Manastırı|kilise|0|4088213|2909487|Kilise, Adalar
Rum Yetimhanesi|bina|0|4086102|2912309|Tarihî yapı, Adalar
Adalar Müzesi|muze|0|4085643|2912514|Müze, Adalar
Büyükada Saat Kulesi|kule|0|4087412|2912860|Tarihî kule, Adalar
Bathonea kalıntıları|bina|0|4103418|2873362|Tarihî yapı, Avcılar
Bakırköy Çarşı Camii|cami|0|4097874|2887515|Cami, Bakırköy
Mecidiye Camii|cami|0|4096054|2883131|Cami, Bakırköy
Florya Atatürk Deniz Köşkü|saray|0|4097266|2878250|Müze, Bakırköy
Havacılık Müzesi|muze|0|4096420|2882551|Müze, Bakırköy
Ayamama Köprüsü|kopru|0|4098699|2883651|Tarihî yapı, Bakırköy
Sultan Abdülmecid Çeşmesi|anit|0|4095800|2882071|Tarihî çeşme, Bakırköy
Abbas Ağa Camii|cami|0|4104488|2900584|Cami, Beşiktaş
Asariye Camii|cami|0|4104406|2901271|Cami, Beşiktaş
Bebek Camii|cami|0|4107681|2904405|Cami, Beşiktaş
Defterdar İbrahim Paşa Camii|cami|0|4105103|2903325|Cami, Beşiktaş
Ertuğrul Tekke Camii|cami|0|4104567|2900854|Cami, Beşiktaş
Kaptan İbrahim Ağa Camii|cami|0|4104289|2900286|Cami, Beşiktaş
Küçük Mecidiye Camii|cami|0|4104536|2901691|Cami, Beşiktaş
Muradiye Camii|cami|0|4104881|2899915|Cami, Beşiktaş
Tevfikiye Camii|cami|0|4106789|2904516|Cami, Beşiktaş
Vişnezade Camii|cami|0|4104171|2899925|Cami, Beşiktaş
Çadır Köşkü|saray|0|4104765|2901329|Tarihî köşk, Beşiktaş
Malta Köşkü|saray|0|4105119|2901595|Tarihî köşk, Beşiktaş
Yıldız Saat Kulesi|kule|0|4104986|2900980|Tarihî kule, Beşiktaş
Büyük Mabeyn Köşkü|saray|0|4105027|2901093|Müze, Beşiktaş
Milli Saraylar Resim Müzesi|muze|0|4103966|2900272|Müze, Beşiktaş
Güzelce Ali Paşa Türbesi|turbe|0|4104573|2901809|Türbe, Beşiktaş
Aya Strati Taksiarhi Kilisesi|kilise|0|4106823|2904364|Kilise, Beşiktaş
Anadolu Hisarı Camii|cami|0|4108505|2906755|Cami, Beykoz
Çubuklu Halil Ağa Camii|cami|0|4110676|2908215|Cami, Beykoz
Midillili Ali Reis Camii|cami|0|4117427|2908870|Cami, Beykoz
Mihrişah Valide Sultan Camii|cami|0|4107808|2906568|Cami, Beykoz
Serbostani Mustafa Ağa Camii|cami|0|4113375|2909239|Cami, Beykoz
Anadolu Hisarı Namazgâhı|bina|0|4108183|2906678|Tarihî yapı, Beykoz
Riva Kalesi|kale|0|4122394|2921718|Kale, Beykoz
Beykoz Cam ve Billur Müzesi|muze|0|4113851|2910397|Müze, Beykoz
Bedrettin Camii|cami|0|4102902|2897023|Cami, Beyoğlu
Bereketzade Camii|cami|0|4102311|2897355|Cami, Beyoğlu
Cezayirli Gazi Hasan Paşa Camii|cami|0|4103257|2896823|Cami, Beyoğlu
Çorlulu Ali Paşa Camii|cami|0|4103417|2895999|Cami, Beyoğlu
Emekyemez Camii|cami|0|4102634|2897104|Cami, Beyoğlu
Fatma Hatun Camii|cami|0|4103634|2899201|Cami, Beyoğlu
Kasımpaşa Camii|cami|0|4103301|2896865|Cami, Beyoğlu
Kamer Hatun Camii|cami|0|4103504|2897498|Cami, Beyoğlu
Kemankeş Kara Mustafa Paşa Camii|cami|0|4102273|2897671|Cami, Beyoğlu
Müeyyedzade Camii|cami|0|4102639|2897486|Cami, Beyoğlu
Okçu Musa Camii|cami|0|4102588|2897194|Cami, Beyoğlu
Ömer Avni Camii|cami|0|4103478|2899238|Cami, Beyoğlu
Süheyl Bey Camii|cami|0|4102940|2898746|Cami, Beyoğlu
Şahkulu Camii|cami|0|4102732|2897438|Cami, Beyoğlu
Şehsuvar Bey Camii|cami|0|4102661|2897286|Cami, Beyoğlu
Tomtom Kaptan Camii|cami|0|4103051|2897887|Cami, Beyoğlu
Yahya Kethüda Camii|cami|0|4103385|2897099|Cami, Beyoğlu
Hacı Hüsrev Camii|cami|0|4104057|2896962|Cami, Beyoğlu
Azizler Petrus ve Pavlus Kilisesi|kilise|0|4102484|2897294|Kilise, Beyoğlu
Kırım Kilisesi|kilise|0|4102761|2897708|Kilise, Beyoğlu
Saint Benoît Kilisesi|kilise|0|4102508|2897678|Kilise, Beyoğlu
Santa Maria Draperis Kilisesi|kilise|0|4103010|2897615|Kilise, Beyoğlu
Surp Krikor Lusavoriç Kilisesi|kilise|0|4102566|2897842|Kilise, Beyoğlu
Aşkenaz Sinagogu|kilise|0|4102450|2897508|Sinagog, Beyoğlu
İtalyan Sinagogu|kilise|0|4102542|2897255|Sinagog, Beyoğlu
Hekimoğlu Ali Paşa Çeşmesi|anit|0|4103322|2899186|Tarihî çeşme, Beyoğlu
Cezayirli Gazi Hasan Paşa Çeşmesi|anit|0|4103229|2896890|Tarihî çeşme, Beyoğlu
Kılıç Ali Paşa Türbesi|turbe|0|4102624|2898132|Türbe, Beyoğlu
Kasımpaşa Büyük Hamamı|bina|0|4103361|2896848|Hamam, Beyoğlu
Galata Surları|kale|0|4102517|2897288|Kale, Beyoğlu
Büyükçekmece Fatih Camii|cami|0|4102361|2857996|Cami, Büyükçekmece
İmaret Camii|cami|0|4102132|2858023|Cami, Büyükçekmece
Sokollu Mehmed Paşa Camii|cami|0|4102212|2857615|Cami, Büyükçekmece
Kaleiçi Camii|cami|0|4114498|2845767|Cami, Çatalca
İnceğiz Mağaraları|bina|0|4118148|2840381|Tarihî yapı, Çatalca
Ballıgerme Su Kemeri|kemer|0|4134809|2828941|Tarihî su kemeri, Çatalca
Davutpaşa Kışlası Mescidi|cami|0|4102620|2888855|Cami, Esenler
Mazul Kemer|kemer|0|4107089|2885113|Tarihî su kemeri, Esenler
Arpacı Hayreddin Camii|cami|0|4104209|2893584|Cami, Eyüpsultan
Cedid Ali Paşa Camii|cami|0|4104579|2893064|Cami, Eyüpsultan
Cezerî Kasım Paşa Camii|cami|0|4104349|2893618|Cami, Eyüpsultan
Defterdar Camii|cami|0|4104197|2893764|Cami, Eyüpsultan
Kâşgarî Murtaza Efendi Camii|cami|0|4105200|2893227|Cami, Eyüpsultan
Maktul Mustafa Paşa Camii|cami|0|4103487|2893369|Cami, Eyüpsultan
Nişancı Mustafa Paşa Camii|cami|0|4104070|2893075|Cami, Eyüpsultan
Rami Kışlası Camii|cami|0|4104967|2891425|Cami, Eyüpsultan
Saçlı Abdülkadir Efendi Camii|cami|0|4104703|2893352|Cami, Eyüpsultan
Şah Sultan Camii|cami|0|4105345|2893591|Cami, Eyüpsultan
Topçubaşı Esad Ağa Camii|cami|0|4104070|2892052|Cami, Eyüpsultan
Yâ Vedûd Camii|cami|0|4104067|2894082|Cami, Eyüpsultan
Düğmeciler Camii|cami|0|4104726|2892711|Cami, Eyüpsultan
Eğri Kemer|kemer|0|4114709|2892325|Tarihî yapı, Eyüpsultan
Uzun Kemer|kemer|0|4117113|2890265|Tarihî yapı, Eyüpsultan
Zeynep Hatun Camii|cami|0|4105545|2893266|Cami, Eyüpsultan
Paşadere Kemeri|kemer|0|4116900|2893727|Tarihî su kemeri, Eyüpsultan
Ferhad Paşa Türbesi|turbe|0|4104735|2893531|Türbe, Eyüpsultan
Siyavuş Paşa Türbesi|turbe|0|4104751|2893436|Türbe, Eyüpsultan
Sokollu Mehmed Paşa Türbesi|turbe|0|4104722|2893429|Türbe, Eyüpsultan
Silahtarağa Elektrik Santrali|muze|0|4106659|2894666|Müze, Eyüpsultan
Pertevniyal Valide Sultan Çeşmesi|anit|0|4104130|2893954|Tarihî çeşme, Eyüpsultan
Caferağa Camii|cami|0|4098935|2902470|Cami, Kadıköy
Osmanağa Camii|cami|0|4099084|2902612|Cami, Kadıköy
Rasimpaşa Camii|cami|0|4099636|2903011|Cami, Kadıköy
Sultan Mustafa İskele Camii|cami|0|4099082|2902382|Cami, Kadıköy
Zühtü Paşa Camii|cami|0|4098414|2904004|Cami, Kadıköy
Galip Paşa Camii|cami|0|4096594|2906953|Cami, Kadıköy
Tuğlacıbaşı Camii|cami|0|4098465|2904783|Cami, Kadıköy
Sahrayıcedit Camii|cami|0|4098044|2907716|Cami, Kadıköy
Suadiye Camii|cami|0|4096239|2907952|Cami, Kadıköy
İbrahim Ağa Camii|cami|0|4100140|2902967|Cami, Kadıköy
Bostancı Kuloğlu Camii|cami|0|4095508|2909386|Cami, Kadıköy
Moda Camii|cami|0|4098263|2902563|Cami, Kadıköy
Aya Efimia Kilisesi|kilise|0|4099077|2902513|Kilise, Kadıköy
Surp Takavor Kilisesi|kilise|0|4098987|2902442|Kilise, Kadıköy
Moda İngiliz Kilisesi|kilise|0|4098209|2902522|Kilise, Kadıköy
Hemdat Israel Sinagogu|kilise|0|4099478|2902742|Sinagog, Kadıköy
Moda İskelesi|bina|0|4097899|2902510|Tarihî yapı, Kadıköy
Ragıp Paşa Köşkü|saray|0|4096310|2906209|Tarihî köşk, Kadıköy
Cemil Topuzlu Köşkü|saray|0|4097001|2905213|Tarihî köşk, Kadıköy
Boğa Heykeli|anit|0|4099049|2902921|Anıt, Kadıköy
Hasanpaşa Gazhanesi|muze|0|4099672|2904291|Müze, Kadıköy
Haydarpaşa İngiliz Mezarlığı|turbe|0|4100008|2901982|Mezarlık, Kadıköy
Halid Ağa Çeşmesi|anit|0|4099101|2902797|Tarihî çeşme, Kadıköy
Dâye Hatun Camii|cami|0|4108073|2897204|Cami, Kâğıthane
Sâdâbad Camii|cami|0|4106999|2896288|Cami, Kâğıthane
Abdüsselâm Camii|cami|0|4099194|2877251|Cami, Küçükçekmece
Küçükçekmece Fatih Camii|cami|0|4099154|2877062|Cami, Küçükçekmece
Hamidiye Çeşmesi|anit|0|4099034|2877195|Tarihî çeşme, Küçükçekmece
Feyzullah Efendi Camii|cami|0|4092019|2912984|Cami, Maltepe
Damatrys Sarayı|saray|0|4098508|2922785|Tarihî köşk, Sancaktepe
Sarıgazi Türbesi|turbe|0|4100601|2921118|Türbe, Sancaktepe
Ali Kethüda Camii|cami|0|4116900|2905787|Cami, Sarıyer
Büyükdere Camii|cami|0|4116038|2904305|Cami, Sarıyer
Emirgân Hamid-i Evvel Camii|cami|0|4110455|2905626|Cami, Sarıyer
Neslişah Sultan Camii|cami|0|4111400|2905162|Cami, Sarıyer
Mahmut Çavuş Camii|cami|0|4111524|2905683|Cami, Sarıyer
Kürkçübaşı Camii|cami|0|4111510|2905236|Cami, Sarıyer
Tarabya Camii|cami|0|4113823|2905327|Cami, Sarıyer
Huber Köşkü|saray|0|4113436|2906192|Tarihî köşk, Sarıyer
Garipçe Kalesi|kale|0|4121408|2911060|Kale, Sarıyer
Kilyos Kalesi|kale|0|4124914|2903554|Kale, Sarıyer
Rumeli Feneri Kalesi|kale|0|4123763|2911109|Kale, Sarıyer
Bahçeköy Su Kemeri|kemer|0|4117104|2899144|Tarihî su kemeri, Sarıyer
Aya Paraskevi Kilisesi|kilise|0|4113670|2905630|Kilise, Sarıyer
Surp Yerits Mangants Kilisesi|kilise|0|4110235|2905116|Kilise, Sarıyer
Yeniköy Sinagogu|kilise|0|4111827|2906632|Sinagog, Sarıyer
Aşiyan Mezarlığı|turbe|0|4108271|2905557|Mezarlık, Sarıyer
İtalyan Yazlık Elçiliği|bina|0|4114073|2905698|Tarihî yapı, Sarıyer
Selimpaşa Eski Cami|cami|0|4105373|2836720|Cami, Silivri
Aydos Kalesi|kale|0|4094970|2925815|Kale, Sultanbeyli
Güzelce Kemer|kemer|0|4112207|2889880|Tarihî su kemeri, Sultangazi
Ağva Çelebi Ahmet Camii|cami|0|4113824|2985694|Cami, Şile
Sarıkavak Kalesi|kale|0|4101858|2964582|Kale, Şile
Teşvikiye Camii|cami|0|4104938|2899430|Cami, Şişli
Şişli Camii|cami|0|4106143|2898774|Cami, Şişli
Hamidiye Camii|cami|0|4105430|2899294|Cami, Şişli
İzzet Paşa Camii|cami|0|4107010|2898740|Cami, Şişli
Maçka Silahhanesi|bina|0|4104471|2899522|Tarihî yapı, Şişli
Nişan Taşı|anit|0|4105173|2899152|Anıt, Şişli
Atatürk Müzesi|muze|0|4105640|2898721|Müze, Şişli
Saint Esprit Katedrali|kilise|0|4104467|2898573|Kilise, Şişli
Ahmediye Camii|cami|0|4102046|2901656|Cami, Üsküdar
Ahmet Çelebi Camii|cami|0|4102172|2901349|Cami, Üsküdar
Altunizade Camii|cami|0|4102056|2904547|Cami, Üsküdar
Arakiyeci Hacı Cafer Ağa Camii|cami|0|4101590|2902199|Cami, Üsküdar
Bodrumî Ömer Lütfi Efendi Camii|cami|0|4101173|2906764|Cami, Üsküdar
Bulgurlu Bayram Paşa Camii|cami|0|4101861|2907146|Cami, Üsküdar
Çakırcı Hasan Paşa Camii|cami|0|4101920|2901208|Cami, Üsküdar
Çiçekçi Camii|cami|0|4101288|2901748|Cami, Üsküdar
Çilehane Camii|cami|0|4101513|2906875|Cami, Üsküdar
Fatma Hatun Camii|cami|0|4102316|2902357|Cami, Üsküdar
Fenâî Ali Efendi Camii|cami|0|4101762|2902790|Cami, Üsküdar
Gülfem Hatun Camii|cami|0|4102367|2901513|Cami, Üsküdar
Hüsrev Ağa Camii|cami|0|4102464|2901228|Cami, Üsküdar
İhsaniye Camii|cami|0|4101569|2901348|Cami, Üsküdar
İmrahor Camii|cami|0|4102140|2901025|Cami, Üsküdar
Kandilli Camii|cami|0|4107411|2905824|Cami, Üsküdar
Kaptan Paşa Camii|cami|0|4102282|2901247|Cami, Üsküdar
Kara Davud Paşa Camii|cami|0|4102313|2901621|Cami, Üsküdar
Karakadı Alâeddin Camii|cami|0|4102406|2901841|Cami, Üsküdar
Kartal Baba Camii|cami|0|4101602|2902907|Cami, Üsküdar
Kaymak Mustafa Paşa Camii|cami|0|4105721|2905318|Cami, Üsküdar
Kerime Hatun Camii|cami|0|4105092|2905477|Cami, Üsküdar
Kısıklı Abdullah Ağa Camii|cami|0|4102222|2906390|Cami, Üsküdar
Malatyalı İsmail Ağa Camii|cami|0|4101865|2901678|Cami, Üsküdar
Mirzazade Camii|cami|0|4102745|2902173|Cami, Üsküdar
Murat Reis Camii|cami|0|4101844|2902762|Cami, Üsküdar
Nalçacı Halil Camii|cami|0|4101649|2901991|Cami, Üsküdar
Nasûhî Mehmed Efendi Camii|cami|0|4101798|2901338|Cami, Üsküdar
Pazarbaşı Camii|cami|0|4101785|2902906|Cami, Üsküdar
Salacak Fatih Camii|cami|0|4102098|2900796|Cami, Üsküdar
Selâmi Ali Efendi Camii|cami|0|4102441|2902358|Cami, Üsküdar
Selman Ağa Camii|cami|0|4102562|2901594|Cami, Üsküdar
Silahtar Abdurrahman Ağa Camii|cami|0|4103157|2902233|Cami, Üsküdar
Solak Sinan Camii|cami|0|4102374|2902221|Cami, Üsküdar
Şehit Süleyman Paşa Camii|cami|0|4101974|2901422|Cami, Üsküdar
Şeyh Devâtî Mustafa Efendi Camii|cami|0|4102546|2901810|Cami, Üsküdar
Tabaklar Camii|cami|0|4101764|2902049|Cami, Üsküdar
Tavaşi Hasan Ağa Camii|cami|0|4101794|2901755|Cami, Üsküdar
Toygar Hamza Çelebi Camii|cami|0|4102373|2902027|Cami, Üsküdar
Üryanizade Camii|cami|0|4103953|2903442|Cami, Üsküdar
Vaniköy Camii|cami|0|4106410|2905522|Cami, Üsküdar
Sadullah Paşa Yalısı|saray|0|4104902|2905230|Tarihî yalı, Üsküdar
Balaban Tekkesi|bina|0|4102528|2901400|Tarihî yapı, Üsküdar
Mihrimah Sultan Sıbyan Mektebi|bina|0|4102652|2901622|Tarihî yapı, Üsküdar
Adile Sultan Sarayı|saray|0|4107215|2905812|Tarihî köşk, Üsküdar
Sultan Abdülaziz Av Köşkü|saray|0|4101696|2904435|Tarihî köşk, Üsküdar
Abdülmecid Efendi Köşkü|saray|0|4102824|2904155|Müze, Üsküdar
Sultan II. Mahmud Çeşmesi|anit|0|4104511|2904529|Tarihî çeşme, Üsküdar
Sultan I. Abdülhamid Çeşmesi|anit|0|4104420|2904627|Tarihî çeşme, Üsküdar
Surp Haç Kilisesi|kilise|0|4102482|2903080|Kilise, Üsküdar
Surp Garabed Kilisesi|kilise|0|4102092|2903137|Kilise, Üsküdar
İlya Profiti Kilisesi|kilise|0|4102136|2903250|Kilise, Üsküdar
Ahmediye Medresesi|bina|0|4102030|2901630|Medrese, Üsküdar
Beylerbeyi Hamamı|bina|0|4104490|2904590|Hamam, Üsküdar
Beylerbeyi Sarnıcı|anit|0|4104572|2904947|Sarnıç, Üsküdar
Bülbüldere Mezarlığı|turbe|0|4102602|2902462|Mezarlık, Üsküdar
Nakkaştepe Mezarlığı|turbe|0|4103774|2903499|Mezarlık, Üsküdar
Takkeci İbrahim Ağa Camii|cami|0|4102148|2891965|Cami, Zeytinburnu
Merkez Efendi Camii|cami|0|4101575|2891973|Cami, Zeytinburnu
Merzifonlu Kara Mustafa Paşa Camii|cami|0|4098944|2891473|Cami, Zeytinburnu
Kazlıçeşme Fatih Camii|cami|0|4099045|2891530|Cami, Zeytinburnu
Kazlı Çeşme|anit|0|4099059|2891472|Tarihî çeşme, Zeytinburnu
Balıklı Meryem Ana Manastırı|kilise|0|4100676|2891552|Kilise, Zeytinburnu`;
// Haritadaki ve güzergâhlardaki yerler uçarken zaten yazılı: aynı yapı iki kez yazılmaz. H: “Nereye gidelim?” haritasında yaklaşınca çıkanlar
function yadKur() {
  const say = a => a.toLocaleLowerCase('tr').replace(/[^a-zçğıöşüâîû]/g, ''), li = L => L.map(m => [m.x, m.z, say(m.ad)]), A = li(MEKAN), B = li(REHBER.ad), ayni = (L, x, z, k) => L.some(q => { const d = Math.hypot(q[0] - x, q[1] - z); return d < 26 || d < 260 && (q[2].includes(k) || k.includes(q[2])); });
  for (const s of YAD_V.split('\n')) {
    const [ad, smg, o, la, lo, soz] = s.split('|'), [x, z] = LL(la / 1e5, lo / 1e5), k = say(ad); if (ayni(A, x, z, k)) continue;
    const m = { ad, soz, smg, x, z, y: Math.max(0, yuk(x, z)) + 22, h: 22, on: +o ? 3.4 : 2.4, yad: +o ? 860 : 620, dgm: { get title() { return O.mod === 'gemi' ? gemiGitmez(m) : ''; }, get disabled() { return !!this.title; } } }; YAD.H.push(m); if (!ayni(B, x, z, k)) YAD.L.push(m);
  }
  ANIT.ad = ANIT.ad.filter(a => !YAD.L.some(m => Math.hypot(m.x - a.x, m.z - a.z) < 22));
}
const yadHazir = () => YAD.L.length || (REHBER.R.length || O.t > 20) && (yadKur(), true);
// Çevredekiler ayrı tutulur; yazının yüksekliği, yapı yüklendikten sonra damdan ölçülür
function yadYakin(C) {
  if (!yadHazir() || Math.hypot(YAD.x - C.x, YAD.z - C.z) < 90 && O.t - YAD.t < 3) return YAD.yk; YAD.x = C.x; YAD.z = C.z; YAD.t = O.t;
  YAD.yk = YAD.L.filter(m => Math.hypot(m.x - C.x, m.z - C.z) < 1000);
  for (const m of YAD.yk) { const y = Math.max(0, yuk(m.x, m.z)); let t = y; for (const [a, b] of [[0, 0], [8, 0], [-8, 0], [0, 8], [0, -8]]) t = Math.max(t, engel(m.x + a, m.z + b)); m.h = Math.max(12, t + 8 - y); m.y = y + m.h; }
  return YAD.yk;
}
const yadHarita = k => k > .13 && yadHazir() ? YAD.H.filter(m => k > .26 || m.on > 3) : [];
