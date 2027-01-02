# Şehir verisi nasıl üretilir

Betikler boş bir klasörde, bu sırayla çalışır; çıktı `/bogaz/istanbul.bin` ve `/bogaz/kuzey.bin` dosyalarıdır.

1. `indir.py`: OpenFreeMap karoları (`v/`) ve Terrain Tiles yükseklik karoları (`e/`).
2. `ovara.py TEMA TUR CIKTI`: Overture Maps parquet dosyalarından İstanbul satırları (`ov_bina`, `ov_kullanim`, `ov_arazi`, `ov_altyapi`, `ov_ortu`, `ov_yol`, `ov_yer`).
3. `yer.py` (cami ve ilgi noktaları), `zemin.py` (kıyı uzaklığı, yükseklik, ufuk).
4. `chm.py` ve `p_agac.py`: Meta/WRI 1 metre ağaç yüksekliği haritasından ağaç yerleri.
5. `kat.py`: katı bilinen binalardan öğrenen kat tahmini; hatasını ayrılan binalarda ölçüp yazar.
6. `sekil.py`: ayak izlerini çatısı örtüşen sade parçalara böler.
7. `fatih.py` (ortak işler `ortak_f.py`): Fatih'in camileri, medreseleri, hamamları, hanları, türbeleri, kiliseleri, sarayı, surları ve dikili taşları. Ayak izi, yön, ad ve minare yerleri haritadan; adı haritada yazmayan külliye yapıları `ADSIZ` listesinde konumla verilir. Önce iki dosya ister:
   - `fatih_bina.parquet`: `KUTU=28.915,40.985,28.992,41.045 python3 ovara.py buildings building fatih_bina.parquet` (bina adlarıyla),
   - `fatih.wkb`: Overture ilçe sınırlarından (`divisions/division_area`) Fatih.
   Çıktısı `fatih.json` (yapılar) ve `fatih_atla.json` (genel şehirden çıkarılan binalar).
8. `p_yol.py`, `paket.py`: yollar, alanlar, vapur hatları, `fatih.json` ve tek dosyada paketleme (`istanbul2.bin`).
9. `bolge.py istanbul2.bin KLASOR`: paketi ikiye böler. `istanbul.bin` bütün zemini, yolları, güney ve orta bölgenin binalarını taşır; `kuzey.bin` Boğaz'ın kuzeyindeki binaları ve ağaçları taşır, gezi açıldıktan sonra iner. Sınır z = -2700, 600 birimlik karelerin kenarındadır.
10. `bilgi.py GIRIS CIKIS`: kat ve türü denetler, düzeltir, her binaya bir bilgi baytı ekler (4. biçim) ve `donati.json` dosyasını yazar. `GIRIS` klasöründe `bolge.py` çıktısı durur; çalışma klasöründe `ov_bina.parquet`, adlarıyla `ov_kullanim.parquet` ve ilçe sınırları `ov_ilce.parquet` (`KUTU=28.90,40.93,29.12,41.25 python3 ovara.py divisions division_area ov_ilce.parquet`) gerekir. Üçü de `istanbul.bin` ile aynı Overture sürümünden inmelidir.
    Ardından mutlaka `ad_sec.py` çalışır: `donati.json` içinden günümüz kişilerinin adını taşıyan yapı adlarını çıkarır (kural 25 Aralık 2026). `--liste` kalanı ve çıkanı gösterir.
11. `cibali.py`: Cibali kıyısının zemin boyası (`cibali.json`) ve yapıları (`k/09la-cibali-veri.js`). Ne indireceği dosyanın başında yazar. Ardından `cibali_ek.py` çalışır: aynı `cibali.json` dosyasına yapının çevresindeki kırmızı kaldırımı, bahçeyi ve otoparkı ekler; yeniden çalıştırmak katmanları çoğaltmaz.
12. `karacaahmet.py`: Karacaahmet Mezarlığı'nın zemin boyası (`karaca.json`) ile mezar adaları, duvarları, kapıları ve yolları (`k/09ma-karaca-veri.js`).
    `eminonu.py`: Eminönü rıhtımının zemin boyası (`eminonu.json`): taş kaplama, koyu taş kuşaklar ve yeşil alanlar. Yapıların ölçüleri `k/09n-eminonu.js` içindedir.

13. **Bütün İstanbul** (`il_*.py`; ortak işler `il_ortak.py`, ne indireceği dosyanın başında yazar). Sıra: `il_taban.py` (kaba arazi, kıyı uzaklığı, örtü, ana yollar, 39 ilçe ve mahalle sınırları), `il_kat.py` (kat ve tür; yöntem `bilgi.py` ile aynıdır, hatayı ayrılan binalarda ölçüp yazar), `il_sekil.py` (ayak izleri), `il_karo.py` (karolar). Çıktı: `/bogaz/il.bin` (kaba arazi, sınırlar, adlar; uzaklaşınca ya da merkezin dışına çıkınca iner) ve `/bogaz/il/i-j.bin` (yakınına gelince inen karolar).
    Köprü, yol ve kıyı (26 Aralık 2026) aynı sıranın devamıdır: `il_kiyi.py` (kıyı kuşağı, mendirek, iskele, marina), `il_liman.py` (liman sahası, konteyner, vinç, gemi), `il_yapi.py` (elektrik hatları, türbin, tank, silo, sera, sundurma, peron, tribün, hangar, spor sahası), `il_karo.py CIKTI ara` (karolar yeniden), `il_kopru.py` (köprü, viyadük, altgeçit, üst geçit yükseklikleri), `il_refuj.py` (orta refüjler), `il_ust.py` (üst yapıyı karolara böler), `il_ekle.py BOGAZ` (yolları ve üst yapıyı dosyalara yazar), `il_kiyi_yaz.py BOGAZ` (kıyıyı yazar), `il_yapi_yaz.py BOGAZ` (yapıları, durak, yaya geçidi, trafik ışığı, çocuk parkı ve bank noktalarını yazar; merkezdeki geniş kampüsleri böler), en sonda `sik.py BOGAZ` (dosyaları içerik değişmeden daha sıkı paketler; `pip install zopfli`). `il_karo.py` yaklaşık 9 GB bellek ister; ondan sonrakiler her seferinde baştan koşulur, dosyayı bozmadan yinelenebilir. Gezide `k/10f-ust.js`, `k/10g-kiyi.js`, `k/10i-hat.js`, `k/10j-yapi.js` ve `k/10b-yakin.js` çizer.
    Merkez dışındaki 886.961 yapı parçasının 58.940'ında kat haritada yazıyor, gerisi tahmindir. Ormanlar Overture `land_cover` katmanındandır (ESA WorldCover 2020).

Kaynaklar ve lisanslar: OpenStreetMap ve Overture Maps Foundation (ODbL), Meta ve World Resources Institute Canopy Height Map v2 (CC BY 4.0), ESA WorldCover 2020 (CC BY 4.0), Terrain Tiles, OpenFreeMap.
