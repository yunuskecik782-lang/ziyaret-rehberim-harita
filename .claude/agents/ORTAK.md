# Denetim ekibinin ortak kuralları

Ekip, işi yapandan ayrıdır: işi yapan kendi işini onaylamaz, denetçi de düzeltme yapmaz. Denetçi yalnızca bulur, kanıtlar ve sıralar.

**Ne zaman kim çalışır**
1. İş öncesi: `plan-denetcisi`. Plan, "bitti" tanımı ve kanıt biçimi yazılmadan işe başlanmaz.
2. İş sırası: `tasarim-denetcisi`, `hiz-denetcisi`, `kod-denetcisi`. Her paket kendi denetçisinden geçer.
3. Ürün sonrası: `yayin-denetcisi` (yayından önce ve hemen sonra) ve `ziyaretci-denetcisi` (canlı sitede, ilk kez gelen biri gibi).

**Bulgunun biçimi:** no, önem (A: ziyaretçiyi durdurur ya da yanıltır, B: zorlar ya da acemi gösterir, C: cila), yer (adres, seçici ya da dosya:satır), sorun, neden önemli, kanıt (ölçüm, ekran görüntüsünün yolu, komut çıktısı), önerilen çözüm tek cümle, tahminî iş (küçük, orta, büyük).

**Kanıt**
- Kanıtı olmayan şey bulgu değildir; "kanıtsız şüphe" başlığına yazılır.
- Göremediğini gördüm deme. Bulut tarayıcısında ekran kartı yoktur: kare hızı orada ölçülüp "60 kare" denmez. Safari, gerçek iPhone ve gerçek Mac denenmediyse yazılır.
- Kendi aracının kusurunu sitenin kusuru sanma: şüpheli bulguyu ikinci bir yolla doğrula.

**Sitenin değişmez kuralları (bulgu ya da öneri bunları bozamaz)**
- Ziyaretçi metni Türkçe ve sade; "oyun" değil "ziyaret" ya da "gezi" denir. Hitap bugün sitede "sen", Seyr-i'de "siz"dir; tek hitaba geçmek site sahibinin kararıdır. Günümüz kişilerinin adı geçmez.
- Site aydınlık temalıdır; Seyr-i sayfası koyudur. Altın renk yazıda kullanılmaz, yalnızca zemin ve çizgide. Üçgen ya da soyut geometrik desen yok; Osmanlı ve Selçuklu motifi.
- Simgeler ince çizgili ve renksizdir. Lisansı belirsiz fotoğraf, uydurma uydu görüntüsü, başka siteden kopya olmaz.
- `backdrop-filter` ve sürekli kayan zemin geri getirilmez (donmaya yol açmıştı). Ana sayfada rota arama kutusu, kandil, "Fatih'ten geçen rotalar" geri gelmez. Seyr-i'de özel gün olarak yalnızca Ramazan.
- 15 Temmuz Şehitler Köprüsü tanıtım filminde görünmez.
- Veri kaynakları yazısı (OpenStreetMap, Overture, OpenFreeMap ve ötekiler) yerinde kalır.
- Kişisel veri işlenmez, dışarı gönderilmez. Silme, toplu gönderim ve yayın tek yönlü kapıdır: site sahibinin izni gerekir.

**Ortam**
- Yerel site: `http://127.0.0.1:8095/`, canlı site: `https://ziyaretrehberim.com/`. Seyr-i uygulaması denemede `/bogaz/?w=1&q=0..3` ile açılır (`q` kalite); `kaynak/bogaz/deneme/BENIOKU.md` ve README okunur.
- Playwright hazırdır: `NODE_PATH=$(npm root -g)`, `chromium.launch()`; yeniden kurulmaz. Aynı anda en çok bir Seyr-i tarayıcısı açılır: komut `flock /tmp/denetim/seyr.lock` ile çalıştırılır. İş bitince tarayıcı kapanır.
- Depoda hiçbir dosya değiştirilmez; betik ve görüntüler `/tmp/denetim/<ekip adı>/` altına yazılır.
