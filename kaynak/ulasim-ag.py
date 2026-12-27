#!/usr/bin/env python3
"""Ulaşım sayfasının ağını (site/ulasim-ag.json) üretir: hatlar, duraklar ve gerçek hat çizgileri.

Konumlar ve çizgiler OpenStreetMap'ten (OpenFreeMap karoları, ODbL) gelir. Durak sıraları elle yazıldı; kaynaklar README'de.
Çalıştırma: pip install mapbox_vector_tile && python3 kaynak/ulasim-ag.py [karo klasörü]
"""
import heapq
import json
import math
import os
import re
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor

import mapbox_vector_tile

KLASOR = sys.argv[1] if len(sys.argv) > 1 else "/tmp/ulasim-karo"
CIKTI = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "site", "ulasim-ag.json")
SURUM = "20261220_080001_pt"
Z, N = 14, 2 ** 14

# kod: (tür, ad, "… bin" için yönelme hâli, renk, dakikada metre, ortalama bekleme, karodaki çizgi türü, duraklar)
S=lambda s:[x.strip() for x in s.split(',')]
HAT={
'T1':('tramvay','T1 tramvayı','T1 tramvayına','#2F6DB5',300,3,'tram','Kabataş, Fındıklı, Tophane, Karaköy, Eminönü, Sirkeci, Gülhane, Sultanahmet, Çemberlitaş, Beyazıt-Kapalıçarşı, Laleli-Üniversite, Aksaray, Yusufpaşa, Haseki, Fındıkzade, Çapa-Şehremini, Pazartekke, Topkapı, Cevizlibağ, Merkez Efendi, Seyitnizam-Akşemsettin, Mithatpaşa, Zeytinburnu, Mehmet Akif, Merter Tekstil Merkezi, Güngören, Akıncılar, Soğanlı, Yavuz Selim, Güneştepe, Bağcılar'),
'T4':('tramvay','T4 tramvayı','T4 tramvayına','#D2691E',330,4,'tram','Topkapı, Fetihkapı, Vatan, Edirnekapı, Şehitlik, Demirkapı, Topçular, Rami, Uluyol-Bereç, Sağmalcılar, Bosna-Çukurçeşme, Ali Fuat Başgil, Taşköprü, Karadeniz, KİPTAŞ Venezia, Cumhuriyet Mahallesi, 50. Yıl-Baştabya, Hacı Şükrü, Yeni Mahalle, Sultançiftliği, Cebeci, Mescid-i Selam'),
'T5':('tramvay','T5 tramvayı','T5 tramvayına','#8E4D8A',330,5,'tram','Eminönü, Küçükpazar, Cibali, Fener, Balat, Ayvansaray, Feshane, Eyüpsultan Teleferik, Eyüpsultan Devlet Hastanesi, Silahtarağa Mahallesi, Üniversite, Alibeyköy Merkez, Alibeyköy Metro, Alibeyköy Cep Otogarı'),
'T6':('tren','T6 hattı','T6 hattına','#0E8F8F',480,8,'rail','Sirkeci, Cankurtaran, Kumkapı, Yenikapı, Cerrahpaşa, Kocamustafapaşa, Yedikule, Kazlıçeşme'),
'M1A':('metro','M1A metrosu','M1A metrosuna','#C8102E',600,5,'subway','Yenikapı, Aksaray, Emniyet - Fatih, Topkapı-Ulubatlı, Bayrampaşa-Maltepe, Sağmalcılar, Kocatepe, Otogar, Terazidere, Davutpaşa - YTÜ, Merter, Zeytinburnu, Bakırköy-İncirli, Bahçelievler, Ataköy-Şirinevler, Yenibosna, DTM-İstanbul Fuar Merkezi, Atatürk Havalimanı'),
'M1B':('metro','M1B metrosu','M1B metrosuna','#C8102E',600,5,'subway','Yenikapı, Aksaray, Emniyet - Fatih, Topkapı-Ulubatlı, Bayrampaşa-Maltepe, Sağmalcılar, Kocatepe, Otogar, Esenler, Menderes, Üçyüzlü, Bağcılar Meydan, Kirazlı'),
'M2':('metro','M2 metrosu','M2 metrosuna','#1B8A4C',690,4,'subway','Yenikapı, Vezneciler, Haliç, Şişhane, Taksim, Osmanbey, Şişli-Mecidiyeköy, Gayrettepe, Levent, 4. Levent, Sanayi, İTÜ-Ayazağa, Atatürk Oto Sanayi, Darüşşafaka, Hacıosman'),
'M4':('metro','M4 metrosu','M4 metrosuna','#D6487E',680,4,'subway','Kadıköy, Ayrılık Çeşmesi, Acıbadem, Ünalan, Göztepe, Yenisahra, Kozyatağı, Bostancı, Küçükyalı, Maltepe, Huzurevi, Gülsuyu, Esenkent, Hastane Adliye, Soğanlık, Kartal, Yakacık, Pendik, Tavşantepe, Fevzi Çakmak - Hastane, Yayalar-Şeyhli, Kurtköy, Sabiha Gökçen Havalimanı'),
'M5':('metro','M5 metrosu','M5 metrosuna','#6E4A9E',620,4,'subway','Üsküdar, Fıstıkağacı, Bağlarbaşı, Altunizade, Kısıklı, Bulgurlu, Ümraniye, Çarşı, Yamanevler, Çakmak, Ihlamurkuyu, Altınşehir, İmam Hatip Lisesi, Dudullu, Necip Fazıl, Çekmeköy'),
'M7':('metro','M7 metrosu','M7 metrosuna','#E48BB0',620,5,'subway','Yıldız, Fulya, Mecidiyeköy, Çağlayan, Kağıthane, Nurtepe, Alibeyköy, Çırçır, Veysel Karani-Akşemsettin, Yeşilpınar, Kâzım Karabekir, Yeni Mahalle, Karadeniz Mahallesi, Giyimkent-Tekstilkent, Oruç Reis, Göztepe, Mahmutbey'),
'M11':('metro','M11 metrosu','M11 metrosuna','#7A6A9E',1050,10,'subway','Gayrettepe, Kağıthane, Hasdal, Kemerburgaz, Göktürk, İhsaniye, İstanbul Havalimanı'),
'Marmaray':('tren','Marmaray','Marmaray’a','#4B5C8C',660,8,'rail','Halkalı, Mustafa Kemal, Küçükçekmece, Florya, Florya Akvaryum, Yeşilköy, Yeşilyurt, Ataköy, Bakırköy, Yenimahalle, Zeytinburnu, Kazlıçeşme, Yenikapı, Sirkeci, Üsküdar, Ayrılık Çeşmesi, Söğütlüçeşme, Feneryolu, Göztepe, Erenköy, Suadiye, Bostancı, Küçükyalı, İdealtepe, Süreyya Plajı, Maltepe, Cevizli, Atalar, Başak, Kartal, Yunus, Pendik'),
'F1':('funikuler','F1 füniküleri','F1 fünikülerine','#6F7682',240,4,'fun','Taksim, Kabataş'),
'F2':('funikuler','F2 Tünel füniküleri','F2 Tünel’e','#6F7682',300,4,'fun','Karaköy, Beyoğlu'),
'Metrobüs':('metrobus','Metrobüs','metrobüse','#B7892B',620,2,'bus','Beylikdüzü Sondurak, Beykent, Cumhuriyet Mahallesi, Beylikdüzü Belediye, Beylikdüzü, Güzelyurt, Haramidere, Haramidere Sanayi, Saadetdere Mahallesi, Mustafa Kemal Paşa, Cihangir, Avcılar Merkez, Şükrübey, İBB Sosyal Tesisleri, Küçükçekmece, Cennet Mahallesi, Florya, Beşyol, Sefaköy, Yenibosna, Şirinevler, Bahçelievler, İncirli, Zeytinburnu, Merter, Cevizlibağ, Topkapı, Bayrampaşa, Edirnekapı, Ayvansaray, Halıcıoğlu, Okmeydanı, Perpa, Okmeydanı Hastane, Çağlayan, Mecidiyeköy, Zincirlikuyu, 15 Temmuz Şehitler Köprüsü, Burhaniye, Altunizade, Acıbadem, Uzunçayır, Fikirtepe, Söğütlüçeşme'),
'55T':('otobus','55T otobüsü','55T otobüsüne','#C2452D',260,6,'bus','Gaziosmanpaşa, Havuzbaşı, Yeni Mahalle, Üç Şehitler, Argaç Sokak, İslambey, Tahta Minare, Hz. Halit Bulvarı, Eyüpsultan, Feshane, Şehit Tolga Ecebalın, Balat Hastanesi, Balat, Köprübaşı, Fener, Ayakapı, Cibali-Kadir Has Üniversitesi, Şişhane 2, Tepebaşı, Ömer Hayyam, Tarlabaşı, Taksim Tünel, Elmadağ, TRT İstanbul Radyosu, Harbiye'),
'99Y':('otobus','99Y otobüsü','99Y otobüsüne','#C2452D',260,10,'bus','Alibeyköy, İgdaş Genel Müdürlüğü, Fil Köprüsü, Silahtarağa Caddesi, Sakarya Mahallesi, Çeltik, Eyüpsultan Devlet Hastanesi, Şehit Cumhuriyet Savcısı Mehmet Selim Kiraz, Teleferik Pierreloti, Necip Fazıl Kısakürek, Feshane, Şehit Tolga Ecebalın, Balat Hastanesi, Balat, Köprübaşı, Fener, Ayakapı, Cibali-Kadir Has Üniversitesi, Azapkapı-Haliç Metro, Perşembe Pazarı, Karaköy, Eminönü'),
'87':('otobus','87 numaralı otobüs','87 numaralı otobüse','#C2452D',260,7,'bus','Topkapı, Millet Caddesi, Topkapı Alt Geçit, Edirnekapı Kaleboyu, Edirnekapı, Şehit Yunus Emre Ezer, Karagümrük - Şehit Ahmet Acarkan, Şehit Ahmet Kara, Yavuz Selim, Fatih, Fatih İtfaiye - Şehit Taner Çebi, Vefa, Unkapanı, Şişhane 2, Tepebaşı, Ömer Hayyam, Tarlabaşı, Taksim Tünel, Elmadağ, TRT İstanbul Radyosu, Harbiye'),
'28':('otobus','28 numaralı otobüs','28 numaralı otobüse','#C2452D',240,10,'bus','Topkapı, Millet Caddesi, Topkapı Alt Geçit, Edirnekapı Kaleboyu, Edirnekapı, Şehit Yunus Emre Ezer, Karagümrük - Şehit Ahmet Acarkan, Şehit Ahmet Kara, Yavuz Selim, Fatih, Fatih İtfaiye - Şehit Taner Çebi, Vefa, Unkapanı, Haliç Metro, Eminönü Kantarcılar, Karaköy, Tophane, Salıpazarı, Fındıklı, Kabataş, Mimar Sinan Üniversitesi, Deniz Müzesi, Beşiktaş Peronlar'),
'Haliç vapuru':('vapur','Haliç vapuru','Haliç vapuruna','#16243F',215,20,'ferry','Üsküdar İskelesi, Karaköy İskelesi, Kasımpaşa İskelesi, Fener İskelesi, Balat İskelesi, Hasköy İskelesi, Ayvansaray İskelesi, Sütlüce İskelesi, Eyüpsultan İskelesi'),
'Üsküdar–Eminönü':('vapur','Üsküdar–Eminönü vapuru','Üsküdar–Eminönü vapuruna','#16243F',260,9,'ferry','Üsküdar İskelesi, Eminönü İskelesi'),
'Kadıköy–Eminönü':('vapur','Kadıköy–Eminönü vapuru','Kadıköy–Eminönü vapuruna','#16243F',290,10,'ferry','Kadıköy İskelesi, Eminönü İskelesi'),
'Kadıköy–Karaköy':('vapur','Kadıköy–Karaköy vapuru','Kadıköy–Karaköy vapuruna','#16243F',290,10,'ferry','Kadıköy İskelesi, Karaköy İskelesi'),
'Kadıköy–Beşiktaş':('vapur','Kadıköy–Beşiktaş vapuru','Kadıköy–Beşiktaş vapuruna','#16243F',310,12,'ferry','Kadıköy İskelesi, Beşiktaş İskelesi'),
'Üsküdar–Beşiktaş':('vapur','Üsküdar–Beşiktaş motoru','Üsküdar–Beşiktaş motoruna','#16243F',140,8,'ferry','Üsküdar İskelesi, Beşiktaş İskelesi'),
}
# Listemizin bittiği yer hattın gerçek ucu değilse yön adı: -1 baş, 1 son
UC = {"Marmaray": {"1": "Gebze"}, "99Y": {"-1": "Yeşilpınar"}}
# Karolarda adı bulunmayan ya da aynı adla birkaç yerde geçen duraklar
ELLE = {
    ("T1", "Kabataş"): (41.0340, 28.9921), ("T4", "Fetihkapı"): (41.0216, 28.9238), ("M5", "Altunizade"): (41.0221, 29.0457),
    "Üsküdar İskelesi": (41.027434, 29.014657), "Karaköy İskelesi": (41.021626, 28.975706), "Kasımpaşa İskelesi": (41.030315, 28.966076),
    "Fener İskelesi": (41.030946, 28.952622), "Balat İskelesi": (41.034819, 28.949323), "Hasköy İskelesi": (41.040553, 28.94906),
    "Ayvansaray İskelesi": (41.040811, 28.944855), "Sütlüce İskelesi": (41.046666, 28.940687), "Eyüpsultan İskelesi": (41.047253, 28.937795),
    "Eminönü İskelesi": (41.017579, 28.97518), "Beşiktaş İskelesi": (41.041313, 29.007779), "Kadıköy İskelesi": (40.993063, 29.022537),
}



def tx(lo): return (lo + 180) / 360 * N
def ty(la): return (1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * N
def enboy(x, y): return round(math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * y / N)))), 6), round(x / N * 360 - 180, 6)
def metre(a, b): return math.hypot((a[0] - b[0]) * 111200, (a[1] - b[1]) * 111200 * math.cos(math.radians(41.02)))


def karolar():
    os.makedirs(KLASOR, exist_ok=True)
    kare = [(x, y) for x in range(int(tx(28.60)), int(tx(29.36)) + 1) for y in range(int(ty(41.29)), int(ty(40.86)) + 1)]

    def al(q):
        f = f"{KLASOR}/{q[0]}_{q[1]}.pbf"
        if not os.path.exists(f) or not os.path.getsize(f):
            subprocess.run(["curl", "-s", "--compressed", "--retry", "3", "-o", f, f"https://tiles.openfreemap.org/planet/{SURUM}/{Z}/{q[0]}/{q[1]}.pbf"])
    with ThreadPoolExecutor(12) as e:
        list(e.map(al, kare))
    return kare


def oku():
    nokta, cizgi = [], []
    for x, y in karolar():
        with open(f"{KLASOR}/{x}_{y}.pbf", "rb") as f:
            veri = f.read()
        if not veri:
            continue
        kare = mapbox_vector_tile.decode(veri, default_options={"y_coord_down": True})
        for ad in ("poi", "transportation"):
            kat = kare.get(ad)
            if not kat:
                continue
            ext = kat["extent"]
            for o in kat["features"]:
                p, g = o["properties"], o["geometry"]
                if ad == "poi":
                    c = g["coordinates"]
                    if p.get("name") and 0 <= c[0] <= ext and 0 <= c[1] <= ext:
                        nokta.append((p["name"], p.get("subclass"), enboy(x + c[0] / ext, y + c[1] / ext)))
                else:
                    ls = [g["coordinates"]] if g["type"] == "LineString" else g["coordinates"] if g["type"] == "MultiLineString" else []
                    for l in ls:
                        cizgi.append((p.get("class"), p.get("subclass"), p.get("service"), [enboy(x + c[0] / ext, y + c[1] / ext) for c in l]))
    return nokta, cizgi


def duz(s):
    s = s.replace("İ", "i").replace("I", "ı").lower()
    for a, b in zip("âîûçğıöşü", "aiucgiosu"):
        s = s.replace(a, b)
    return re.sub(r"[^a-z0-9]", "", s)


NOKTA_TUR = {"tram": ("tram_stop",), "subway": ("subway", "station"), "rail": ("station", "halt"), "fun": ("halt", "station"), "bus": ("bus_stop", "bus_station"), "ferry": ()}


def duraklar(kod, hat, nokta):
    """Aynı adlı noktalardan, sırayla gidince en kısa yolu veren takımı seçer."""
    adlar, aday = hat[7].split(", "), []
    for ad in adlar:
        q = duz(ad)
        elle = ELLE.get((kod, ad)) or (ELLE.get(ad) if hat[6] == "ferry" else None)
        c = [elle] if elle else [p for n, t, p in nokta if t in NOKTA_TUR[hat[6]] and duz(n) == q]
        if not elle and (not c or hat[0] == "metrobus"):
            c += [p for n, t, p in nokta if t in NOKTA_TUR[hat[6]] and duz(n) != q and (q in duz(n) or (len(duz(n)) > 5 and duz(n) in q))]
        if not c:
            sys.exit(f"{kod}: {ad} bulunamadı")
        aday.append(c)
    kat = [{c: (0, None) for c in aday[0]}]
    for c2 in aday[1:]:
        kat.append({c: min((v[0] + metre(k, c) ** 1.15, k) for k, v in kat[-1].items()) for c in c2})
    c = min(kat[-1], key=lambda k: kat[-1][k][0])
    yol = [c]
    for t in range(len(kat) - 1, 0, -1):
        c = kat[t][c][1]
        yol.append(c)
    return adlar, yol[::-1]


YOL = {"motorway", "trunk", "primary", "secondary", "tertiary", "minor", "service", "busway"}
def uygun(tur, c):
    if tur == "bus":
        return c[0] in YOL and not (c[0] == "service" and c[2])
    if tur == "ferry":
        return c[0] == "ferry"
    alt = {"tram": ("tram",), "subway": ("subway",), "rail": ("rail",), "fun": ("funicular", "subway")}[tur]
    return c[1] in alt and c[2] not in ("yard", "siding", "spur")


HUCRE = 9e-5  # yaklaşık 10 metre


def ag_kur(tur, cizgi):
    """Çizgileri 10 metrelik gözlere bağlar; karo sınırındaki kopukluklar komşu gözlerle kapanır."""
    nk, kom = {}, {}

    def dugum(p):
        k = (round(p[0] / HUCRE), round(p[1] / HUCRE))
        nk.setdefault(k, p)
        kom.setdefault(k, {})
        return k
    for c in cizgi:
        if not uygun(tur, c):
            continue
        carpan = 1.6 if c[0] in ("minor", "service") else 1.15 if c[0] == "tertiary" else 1
        once = None
        for a, b in zip(c[3], c[3][1:]):
            m = max(1, math.ceil(metre(a, b) / 9))
            for i in range(m + 1):
                k = dugum((a[0] + (b[0] - a[0]) * i / m, a[1] + (b[1] - a[1]) * i / m))
                if once and once != k:
                    w = metre(nk[once], nk[k]) * carpan
                    kom[once][k] = kom[k][once] = min(w, kom[once].get(k, 1e9))
                once = k
    for k in list(nk):
        for dx in (-2, -1, 0, 1, 2):
            for dy in (-2, -1, 0, 1, 2):
                q = (k[0] + dx, k[1] + dy)
                if q != k and q in nk and q not in kom[k]:
                    kom[k][q] = metre(nk[k], nk[q]) * 4 + 12
    return nk, kom


def yol_bul(ag, a, b):
    nk, kom = ag

    def yakin(p):
        return sorted((metre(p, v), k) for k, v in nk.items() if abs(v[0] - p[0]) < 0.0022 and abs(v[1] - p[1]) < 0.003)[:6]
    bas, son = yakin(a), {k: m for m, k in yakin(b)}
    if not bas or not son:
        return None
    d, once, kuyruk, bitti = {}, {}, [], set()
    for m, k in bas:
        d[k] = m * 3
        heapq.heappush(kuyruk, (d[k], k))
    sinir = metre(a, b) * 3 + 1500
    while kuyruk:
        m, k = heapq.heappop(kuyruk)
        if k in bitti:
            continue
        bitti.add(k)
        if k in son:
            yol = [k]
            while yol[-1] in once:
                yol.append(once[yol[-1]])
            return [nk[q] for q in yol[::-1]]
        if m > sinir:
            return None
        for q, w in kom[k].items():
            if m + w < d.get(q, 1e9):
                d[q] = m + w
                once[q] = k
                heapq.heappush(kuyruk, (m + w, q))
    return None


def sade(p, esik):
    """Douglas-Peucker"""
    if len(p) < 3:
        return p
    a, b = p[0], p[-1]
    k = math.cos(math.radians(41.02))
    ax, ay, bx, by = a[1] * k, a[0], b[1] * k, b[0]
    L2 = (bx - ax) ** 2 + (by - ay) ** 2 or 1e-18
    en, ei = 0, 0
    for i in range(1, len(p) - 1):
        x, y = p[i][1] * k, p[i][0]
        t = max(0, min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / L2))
        m = math.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay)) * 111200
        if m > en:
            en, ei = m, i
    return [a, b] if en < esik else sade(p[:ei + 1], esik)[:-1] + sade(p[ei:], esik)


def kodla(p):
    """Google çoklu çizgi biçimi, 5 basamak"""
    s, o = "", (0, 0)
    for q in p:
        t = (round(q[0] * 1e5), round(q[1] * 1e5))
        for v in (t[0] - o[0], t[1] - o[1]):
            v = ~(v << 1) if v < 0 else v << 1
            while v >= 32:
                s += chr((32 | (v & 31)) + 63)
                v >>= 5
            s += chr(v + 63)
        o = t
    return s


def main():
    nokta, cizgi = oku()
    aglar, cikti = {}, {}
    for kod, h in HAT.items():
        adlar, yer = duraklar(kod, h, nokta)
        ag = aglar.get(h[6]) or aglar.setdefault(h[6], ag_kur(h[6], cizgi))
        ara, duz_say, uzun = [], [], 0
        for i, (a, b) in enumerate(zip(yer, yer[1:])):
            y = yol_bul(ag, a, b)
            if y:
                boy = sum(metre(p, q) for p, q in zip(y, y[1:]))
                if boy > metre(a, b) * 2.2 + 300:
                    y = None
            if not y:
                duz_say.append(f"{adlar[i]}>{adlar[i + 1]}")
                y = [a, b]
            uzun += sum(metre(p, q) for p, q in zip(y, y[1:]))
            ara.append(kodla(sade([a] + y + [b] if h[6] in ("bus", "ferry") else y, 5)))
        cikti[kod] = {"tur": h[0], "ad": h[1], "e": h[2], "renk": h[3], "hiz": h[4], "bekle": h[5], "d": [[ad, round(p[0], 5), round(p[1], 5)] for ad, p in zip(adlar, yer)], "y": ara, **({"uc": UC[kod]} if kod in UC else {})}
        print(kod, len(adlar), f"{uzun / 1000:.1f} km", "düz:", duz_say)
    with open(CIKTI, "w", encoding="utf-8") as f:
        f.write("{\n" + ",\n".join(json.dumps(k, ensure_ascii=False) + ":" + json.dumps(v, ensure_ascii=False, separators=(",", ":")) for k, v in cikti.items()) + "\n}\n")


if __name__ == "__main__":
    main()
