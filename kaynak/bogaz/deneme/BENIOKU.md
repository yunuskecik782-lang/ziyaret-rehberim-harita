# Deneme ve çekim araçları

- `node tarayici.js PORT Q GENISLIKxYUKSEKLIK [tel]`: tek dosya sürümü (`TEK=/yol/tek.html`, `yap.py --tek` üretir) sınama kipinde (`?w=1`) açar ve bir kapıda bekler. Gövdesi `{"js": "...", "cik": "/yol/kare.jpg", "tam": true}` olan her POST, sayfada o kodu çalıştırır; kod `JPG` ile başlayan bir resim verirse dosyaya yazar. `"boy": [en, boy]` pencereyi yeniden boyutlar, `"yenile": true` sayfayı yeniden açar.
- `fragman.js`: tanıtım videolarının altı çekimi. Sayfaya yüklendikten sonra `FR('marti', i, 150)` i'nci kareyi çizer; 24 kare/sn ile birleştirilir (`ffmpeg -framerate 24 -i %03d.jpg -c:v libx264 -crf 24`).
- `ort.js`: altı mekânda sekiz karenin ortalama çizim ve üçgen sayısı. `gecis.js`: bir karedeki her çizim geçişinin yükü.
- `akis.js [adres]`: gerçek akış; Seyr-i sayfası açılır, ziyaret başlar, gemiye geçilir, hatalar yazılır. `ana.js yol GENISLIKxYUKSEKLIK [tel] [yavaşlatma]`: bir sayfanın LCP, CLS, uzun iş ve video durumu.
- `eski-sayfa.js [kaç kez]`: tarayıcıda kalan eski sayfanın yeni kodla karşılaşmasını taklit eder; gezi kendini yenileyip açılmalıdır.
- `kumanda.js`: klavye, fare, makine kolu, harita ve gezi düğmelerini dener.
