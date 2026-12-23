# Şehir verisi nasıl üretilir

Betikler boş bir klasörde, bu sırayla çalışır; çıktı `istanbul2.bin` dosyasıdır ve `/bogaz/istanbul.bin` olarak konur.

1. `indir.py`: OpenFreeMap karoları (`v/`) ve Terrain Tiles yükseklik karoları (`e/`).
2. `ovara.py TEMA TUR CIKTI`: Overture Maps parquet dosyalarından İstanbul satırları (`ov_bina`, `ov_kullanim`, `ov_arazi`, `ov_altyapi`, `ov_ortu`, `ov_yol`, `ov_yer`).
3. `yer.py` (cami ve ilgi noktaları), `zemin.py` (kıyı uzaklığı, yükseklik, ufuk).
4. `chm.py` ve `p_agac.py`: Meta/WRI 1 metre ağaç yüksekliği haritasından ağaç yerleri.
5. `kat.py`: katı bilinen binalardan öğrenen kat tahmini; hatasını ayrılan binalarda ölçüp yazar.
6. `sekil.py`: ayak izlerini çatısı örtüşen sade parçalara böler.
7. `p_yol.py`, `paket.py`: yollar, alanlar, vapur hatları ve tek dosyada paketleme.

Kaynaklar ve lisanslar: OpenStreetMap ve Overture Maps Foundation (ODbL), Meta ve World Resources Institute Canopy Height Map v2 (CC BY 4.0), Terrain Tiles, OpenFreeMap.
