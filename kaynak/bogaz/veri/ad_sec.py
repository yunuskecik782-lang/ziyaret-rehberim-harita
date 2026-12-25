#!/usr/bin/env python3
# Bina adlarını ayıklar: python3 kaynak/bogaz/veri/ad_sec.py [--liste]
# Kural (25 Aralık 2026): günümüz kişilerinin adı ziyaretçiye gösterilmez. donati.json içindeki bir ad ancak bütün sözcükleri
# aşağıdaki listelerdeyse kalır (kurum ve yapı türü, semt, tarihî kişi). Tanınmayan sözcük varsa ad silinir, bina yalnızca türüyle anlatılır.
import json,os,re,sys
Y=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..','bogaz','donati.json')
KURUM='''lisesi lise anadolu ilkokulu ilkokul ortaokulu ortaokul ilköğretim ilkogretim ilk öğretim okulu okul okulları ve ile merkezi merkez üniversitesi üniversite hastanesi hastane yurdu yurt yurtlar kredi
imam hatip öğrenci öğrenim yüksek yükseköğrenim yükseköğretim yüksekokulu teknik kız erkek karma anaokulu ana kreş gündüz bakımevi bakım evi yuvası muhtarlığı mahallesi mahalle mah mesleki meslek fakültesi fakülte kilisesi kilise eğitim
belediyesi belediye kültür sanat sanatlar sanatları kütüphanesi kütüphane kütüphaneler kampüsü kampüs yerleşkesi yerleşke sağlığı sağlık aile araştırma uygulama camii cami camisi mescit mescid mescidi spor sporları müzesi müze müzeleri binası bina binaları
salonu salon istasyonu itfaiye itfaiyesi müdürlüğü müdürlük polis karakolu amirliği emniyet ilçe il devlet şehir tıp fen bilimleri bilimler bilim sosyal güzel sinema televizyon geçici ek hizmet hizmetleri acil polikliniği semt konağı ticaret odası
konservatuarı enstitüsü bölümü anabilim dalı rektörlük rektörlüğü dekanlığı dairesi daire başkanlığı başkanlık kaymakamlığı kaymakamlık valiliği valilik büyükşehir türk milli saraylar sarayı saray kasrı köşkü köşk türbesi tekkesi hamamı hamam medresesi külliyesi
sinagogu sinagog ermeni rum ortodoks katolik protestan musevi latin alman fransız italyan isveç amerikan ingiliz bulgar süryani kadim çocuk kadın doğum hastalıkları göz diş ağız cerrahi cerrahisi göğüs kalp damar verem savaş dispanseri ocağı görme işitme engelliler engelli
mühendislik mimarlık işletme iktisat iktisadi idari hukuk hukukî edebiyat eczacılık ilahiyat iletişim siyasal bilgiler tasarımı tasarım moda denizcilik gemi inşaatı inşaat makine elektrik fizik kimya biyoloji matematik diller yabancı dil turizm otelcilik
tiyatrosu tiyatroları sahnesi sahne sahneleri opera kongre konser kompleksi tesisi tesisleri yüzme havuzu kapalı açık stadyumu stadı stat saha adliyesi adliye adalet vergi nüfus tapu kadastro tarım orman meteoroloji noter ptt posta
halk rehberlik gelişim toplum ruh evlendirme ofisi satış derslikler derslik blok yatakhanesi yemekhane yemekhanesi revir spor arşivi tarih tarihi tarihî sarnıcı ayazması ayazma başkonsolosluğu konsolosluğu odaları birliği vakfı vakıf cemiyeti derneği
özel yeni eski büyük küçük aşağı yukarı orta kuzey güney doğu batı no lu nolu numaralı yıl cumhuriyet zafer barış istiklal hürriyet inkılap plevne sakarya malazgirt çanakkale
çok programlı amaçlı gözlemevi botanik bahçesi parkı çalışma konferans konferas müftülüğü müftülük olgunlaştırma ölçme muayene hareket hazine harem selamlık resim çini hat eserleri cemevi hıfzısıhha trafik tescil büro genel kıyı emniyeti
anıtı kuran kursu misafirhanesi misafirhane lojmanı lojmanları garajı otoparkı otopark deposu pazarı pazar çarşısı çarşı iskelesi gar garı istasyon metro terminali santrali su elektrik doğalgaz evde bağımsız yaşam huzurevi rehabilitasyon
akademi akademisi akşam arkeoloji bilgi borsa dershanesi diyabet dış elektronik enerji esnaf etfal gençlik ilkeleri iskele iç kapı kent kızılay koleji laleliyerleşkesi malmüdürlüğü maden medeniyet metalurji mezunlar mezunları mozaikleri
muayede müd numune olimpik oyuncak reahabilitasyon rekonstrükasyonu sinir sürekli tekel teknoloji troleybüs yatılı yüksekokullar yüzyıl çağdaş öğretmenevi öḡrenci şubesi başkent hafıza mevlevihanesi
hastalar yatan poliklinik poliklinikler laboratuvarı laboratuvar kan araştırmaları radyoloji onkoloji ortopedi psikiyatri fizik tedavi yurtlar kurumu yönetim giriş kapısı kafeterya kantin a b c d e f g h i ii iii iv t'''
YER='''istanbul türkiye fatih beyoğlu beşiktaş şişli üsküdar kadıköy eyüp eyüpsultan gaziosmanpaşa bayrampaşa zeytinburnu kağıthane sarıyer beykoz ümraniye ataşehir çekmeköy esenler sultangazi maltepe pendik bakırköy bahçelievler güngören
taksim galata karaköy kabataş ortaköy arnavutköy bebek etiler levent maslak istinye yeniköy tarabya emirgan rumeli rumelihisarı anadoluhisarı kanlıca çubuklu kavacık paşabahçe çengelköy beylerbeyi kuzguncuk altunizade acıbadem koşuyolu göztepe erenköy
moda fenerbahçe feneryolu kozyatağı bostancı caddebostan suadiye sahrayıcedit merdivenköy fikirtepe hasanpaşa haydarpaşa selimiye icadiye sultantepe bağlarbaşı çamlıca kısıklı bulgurlu validebağ validebağı ünalan küçükçamlıca nakkaştepe
haliç balat fener ayvansaray cibali unkapanı eminönü sirkeci sultanahmet beyazıt laleli aksaray fındıkzade çapa cerrahpaşa samatya kocamustafapaşa yedikule şehremini topkapı edirnekapı karagümrük vefa vezneciler cağaloğlu çemberlitaş binbirdirek kadırga kumkapı zeyrek çarşamba
sütlüce hasköy kasımpaşa halıcıoğlu okmeydanı feriköy bomonti nişantaşı teşvikiye maçka harbiye osmanbey pangaltı kurtuluş dolapdere tarlabaşı cihangir fındıklı gümüşsuyu tophane dolmabahçe yıldız ihlamur fulya gayrettepe mecidiyeköy esentepe çağlayan
alibeyköy rami topçular otakçılar piripaşa örnektepe havuzbaşı yenimahalle topağacı kaptanpaşa güzelce kandilli küçüksu göksu elmalıkent yamanevler esatpaşa davutpaşa merter cevizlibağ kazlıçeşme ayazağa huzur poligon reşitpaşa baltalimanı büyükdere kireçburnu
çeliktepe gültepe sanayi seyrantepe hamidiye gürsel nurtepe güzeltepe yeşilpınar silahtarağa islambey nişanca defterdar düğmeciler ayakapı ahmediye aziziye validei atik valide salacak doğancılar ihsaniye burhaniye ferah örnek içerenköy küçükbakkalköy barbaros
sağmalcılar kocatepe muratpaşa terazidere vatan altıntepsi yıldırım kartaltepe orta merkez soğanlı akşemsettin hırka şerif iskenderpaşa hobyar abay akatlar atakent aşiyan bahariye bahçeköy bahçeşehir balaban balıklı bayezid biruni caferağa cengizhan cuma darüşşafaka deniz dobruca doğuş efendi emniyettepe fetih gazi gülbahar güzelcehisar hacıalipaşa harmandere
hasdal hisar hisarı imrahor inönü ishakağa kadıkoy kardelen kumluçiftlik küçükköy kılıçaslan kızılelma maraşlı masumiyet meryemzade metamorfos müftü necatibey osmangazi paşakapısı pera perili sadabad santralistanbul selçuk sümbülefendi tahran taksiarhi terakki ulus uçaksavar vadi
yalıköy yavuztürk yeldeğirmeni yenilevent yenisahra yeşilpına zihnipaşa ziyapaşa zühtüpaşa çamlıtepe çevrikalfa çıksalın çiğdem üçşehitler ıhlamur rasathane boğaz boğaziçi marmara karadeniz avrupa tersane amire nuruosmaniye gedikpaşa süleymaniye haseki paşa'''
# kendi adı tarihî yapı, eski kurum ya da 1940'tan önce yaşamış tanınmış kişi olan kalıplar
TARIHI='''Mimar Sinan|Fatih Sultan Mehmet|Fatih Sultan Mehmed|Yavuz Sultan Selim|Yavuz Selim|Kanuni Sultan Süleyman|Mihrimah Sultan|Valide Sultan|Bezmialem|Gureba|Zeynep Kamil|Galatasaray|Pertevniyal|Kılıç Ali Paşa|Atatürk|Gazi Mustafa Kemal|Mustafa Kemal Paşa|Mustafa Kemal|Kemal Atatürk|Beyaz Masa|Ali Emiri|Müftü Ali
Zübeyde Hanım|Mehmet Akif Ersoy|Mehmet Akif|Namık Kemal|Ziya Gökalp|Tevfik Fikret|Ahmet Haşim|Yunus Emre|Mevlana|Evliya Çelebi|Katip Çelebi|Barbaros Hayrettin Paşa|Barbaros Hayrettin|Piri Reis|Pirireis|Burak Reis|Murat Reis|Turgut Reis|Seydi Ali Reis
Aziz Mahmut Hüdayi|Aziz Mahmud Hüdayi|Hacı Bektaş Veli|Dede Korkut|4\\. Murat|IV\\. Murat|III\\. Selim|II\\. Bayezid|II\\. Abdülhamid|Sultan Ahmet|Sultan Selim|Karacaahmet Sultan|Karacaahmet Sültan|Karacaahmet|Ahmet Cevdet Paşa|Mahmut Şevket Paşa|Mithatpaşa|Mithat Paşa|Ahmet Mithat|Talat Pasa|Ali Suavi
Cezayirli Gazi Hasan Paşa|Sokullu Mehmet Paşa|Merzifonlu Mustafa Paşa|Hacı Ahmet Paşa|Siyavuş Paşa|Ferhat Paşa|Hüsrev Paşa|Cafer Paşa|Şemsi Paşa|Semsipaşa|Çakırca Hasanpaşa|Hacı Mahmut Efendi|Yusuf Agah|Süheyl Bey|Bedrettin|Kaşgari Murtaza Efendi|Zeynep Hatun|Fatma Hatun|Abdullah Ağa|Takkeci Ibrahim Ağa|Takkeci İbrahim Ağa|Cevherağa|Firuzağa|Mirzazade|Selami Ali|Ebussuut|Gelenbevi
Ya Vedüd|Nazperver|Ertuğrul Tekke|Bereketzade|Okçu Musa|Malta|Çadır|Set|Büyük Mabeyn|Camlı|Aynalıkavak|Hünkar|Hünkâr|Şale|Feriye|Merasim|Beylerbeyi|Küçüksu|Rauf Orbay|Panorama 1453|Mütekaidin|Şerefiye|İmaret|Çinili|Hırka-i Şerif|Valide-i Atik|Validei Atik|Musahipzade Celal|Şemsettin Sami|Muallim Naci|Hoca İshak Efendi|Zekai Dede|Cenap Sahabettin|Cenap Şahabettin|Ömer Seyfettin|Halide Edip Adıvar|Kazım Karabekir|Fevzi Çakmak|Mareşal
Surp [A-ZÇĞİÖŞÜ]\\w+(?: [A-ZÇĞİÖŞÜ]\\w+)?|Aya \\w+|Sent Antuan|Saint? \\w+|St\\. \\w+|Sainte-Pulchérie|Panagia Vlaherna Meryem Ana|Meryemana|Meryem Ana|Evangelistra|Bet İsrael|Beth Yaakov|Etzahayim|Aşkenaz|Terziler|Schneidertempel|Üç Horon|Üç Horan|Getronagan|Zoğrafyon|Bezciyan|Kalfayan|Or-Ayahim|Notre Dame de Sion|15 Temmuz|30 Ağustos|29 Mayıs|29 Ekim|19 Mayıs|23 Nisan|İstanbul Modern'''
def parca(s): return re.findall(r"[^\W_]+",s.replace('İ','i').replace('I','i').lower().replace('i̇','i').replace('ı','i'))
W=set(parca(KURUM))|set(parca(YER))|{'mimar','sinan'}
TR=re.compile(r'(?<!\w)(?:'+'|'.join(q for q in TARIHI.replace('\n','|').split('|') if q)+r')(?!\w)')
KISALT=re.compile(r"(?<!\w)(?:İTÜ|İTU|İÜ|İ\.Ü|MSGSÜ|İBB|İMKB|BJK|KYK|FSM|TED|ÖZGEM|İSAM|İSİLAM|ASO|SEM|T\. ?C\.|K\.)(?!\w)")
# haritadaki yazım yanlışları
DUZELT={'Karacaahmet Sültan':'Karacaahmet Sultan','Bİlimleri':'Bilimleri','Rum ilkokulu':'Rum İlkokulu','altunizade':'Altunizade'}
def duzelt(a):
    for x,y in DUZELT.items(): a=a.replace(x,y)
    return a
def uygun(a):
    if re.search(r'(?i)şehit|öğretmen |prof|dr\.|doç|op\.',a) and not re.search(r'Üçşehitler|Şehitlik',a): return False
    k=KISALT.sub(' ',TR.sub(' ',a)); return all(w in W or w.isdigit() for w in parca(k))
if __name__=='__main__':
    d=json.load(open(Y,encoding='utf-8')); ad=d['ad']; kal=[uygun(a) for a in ad]
    if '--liste' in sys.argv:
        print('KALAN'); print(' | '.join(a for a,k in zip(ad,kal) if k)); print('SİLİNEN'); print(' | '.join(a for a,k in zip(ad,kal) if not k)); sys.exit()
    yeni={}; b=[]; n=son=0
    for i in range(0,len(d['b']),2):
        n+=d['b'][i]; j=d['b'][i+1]
        if kal[j]: b+=[n-son,yeni.setdefault(j,len(yeni))]; son=n
    print('ad',len(ad),'→',len(yeni),'· bina',len(d['b'])//2,'→',len(b)//2)
    d['ad']=[duzelt(ad[j]) for j in yeni]; d['b']=b; json.dump(d,open(Y,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
