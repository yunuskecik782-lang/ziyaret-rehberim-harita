#!/usr/bin/env python3
"""Hazır rotaların yürüyüş yolunu önceden hesaplar: site/yuruyus.json

Sokaklar OpenStreetMap'tendir (Overture Maps dağıtımı, ODbL). Hesap burada yapılır; ziyaretçinin tarayıcısı hazır rota için yol tarifi sunucusuna sormaz.
Çalıştırma (yaklaşık iki dakika, hesap gerekmez):
  pip install requests pyarrow shapely
  python3 kaynak/yuru-yol.py [sokak dosyası]
Sokak dosyası verilmezse indirilir (/tmp/yuru-yol-sokak.parquet). Bir durağın yeri ya da sırası değişince yeniden çalıştırılır;
çalıştırılmazsa yalnızca o bacak eskisi gibi sunucuya sorulur, çünkü bacağın anahtarı iki noktanın konumudur.

Çıktı: {"surum", "ad": [sokak adları], "bacak": {"enlem,boylam;enlem,boylam": [metre, çizgi, [[tür, yön, ad sırası, metre, çizgideki nokta], …]]}}
Tür ve yön kaynak/yol.js'teki adim() ile aynı sözcüklerdir; tarif metni orada yazılır. Çizgi, beş ondalıklı "encoded polyline" biçimindedir.
"""
import hashlib, heapq, json, math, os, subprocess, sys
from collections import defaultdict

import pyarrow.parquet as pq
from shapely import wkb

KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
SURUM = "2026-12-16.0"
KUTU = "28.91,40.99,29.09,41.10"  # batı, güney, doğu, kuzey: rehberdeki bütün duraklar
RAD, LAT0 = math.pi / 180, 41.03
MX, MY = 111320 * math.cos(LAT0 * RAD), 110950

# Yürüyen için yolun cazibesi: 1 en iyi. En kısa yol seçilir; aynı uzunlukta bir ara sokak varsa araç yoğun cadde yerine oradan gidilir.
# Bölünmüş ana yollar ve kavşak kolları (trunk, motorway) yoktur; yanlarındaki kaldırım ayrı yol olarak çizilidir.
SINIF = {"footway": 1, "pedestrian": 1, "living_street": 1, "residential": 1.01, "unclassified": 1.02, "path": 1.04, "service": 1.05, "cycleway": 1.05, "steps": 1.1,
         "track": 1.12, "unknown": 1.12, "tertiary": 1.03, "secondary": 1.07, "primary": 1.1}
ARAC = {"primary", "secondary", "tertiary"}


def metre(p):
    return (p[0] * MX, p[1] * MY)


def yaya_mi(r):
    """Yayaya kapalı, özel, yapımı süren ya da terk edilmiş yollar alınmaz. Döner: (yürünür mü, kapalı aralıklar)

    Tek yönlü sokaktaki lastik dişi (barrier=spikes) yürüyeni durdurmaz; yol tarifi sunucusu orada durduğu için Eyüp'te yarım kilometre dolaştırıyordu."""
    if r["subtype"] != "road" or r["class"] not in SINIF:
        return False, []
    bayrak = {v for f in r["road_flags"] or [] for v in f["values"] or []}
    if bayrak & {"is_under_construction", "is_abandoned"} or (r["class"] in ARAC and "is_tunnel" in bayrak):
        return False, []
    herkes, yaya, kapali = None, None, []
    for k in r["access_restrictions"] or []:
        w = k.get("when") or {}
        # Tek yön, saat, araç ağırlığı ve müşteri koşulları yürüyeni ilgilendirmez
        if any(w.get(x) for x in ("heading", "during", "using", "recognized", "vehicle")):
            continue
        izin, mod = k["access_type"] != "denied", w.get("mode") or []
        if k.get("between"):
            if not izin and (not mod or "foot" in mod):
                kapali.append(k["between"])
        elif not mod:
            herkes = izin
        elif "foot" in mod:
            yaya = izin
    return (yaya if yaya is not None else herkes is not False), kapali


def ag_kur(dosya):
    """Kavşaklar düğüm, kavşaklar arası sokak parçaları kenar olur."""
    kom, kenar = defaultdict(list), []
    for r in pq.read_table(dosya).to_pylist():
        yuru, kapali = yaya_mi(r)
        if not yuru:
            continue
        L = [metre(p) for p in wkb.loads(r["geometry"]).coords]
        boy = [0.0]
        for a, b in zip(L, L[1:]):
            boy.append(boy[-1] + math.dist(a, b))
        top = boy[-1]
        if top < 0.05:
            continue
        ad = ((r["names"] or {}).get("primary") or "").strip()
        merdiven = r["class"] == "steps"
        bag = sorted({(max(0.0, min(1.0, c["at"])) * top, c["connector_id"]) for c in r["connectors"] or []})
        for (m0, a), (m1, b) in zip(bag, bag[1:]):
            if (m1 - m0 < 0.01 and a == b) or any(min(m1, k[1] * top) - max(m0, k[0] * top) > 0.5 for k in kapali):
                continue

            def nokta(m):
                for i in range(1, len(boy)):
                    if boy[i] >= m:
                        t = (m - boy[i - 1]) / ((boy[i] - boy[i - 1]) or 1)
                        return tuple(L[i - 1][k] + (L[i][k] - L[i - 1][k]) * t for k in (0, 1))
                return L[-1]

            G = [nokta(m0)] + [L[i] for i in range(len(L)) if m0 + 0.05 < boy[i] < m1 - 0.05] + [nokta(m1)]
            i = len(kenar)
            kenar.append((a, b, m1 - m0, (m1 - m0) * SINIF[r["class"]], G, ad, merdiven))
            kom[a].append((b, i))
            kom[b].append((a, i))
    # Ana ağa bağlı olmayan parçalara (kapalı avlu, ada) yapışılmaz
    grup, sira = {}, 0
    for n in kom:
        if n in grup:
            continue
        sira += 1
        yig = [n]
        grup[n] = sira
        while yig:
            for k, _ in kom[yig.pop()]:
                if k not in grup:
                    grup[k] = sira
                    yig.append(k)
    sayi = defaultdict(int)
    for g in grup.values():
        sayi[g] += 1
    ana = {g for g, n in sayi.items() if n > 400}
    izgara = defaultdict(set)
    for i, k in enumerate(kenar):
        if grup[k[0]] in ana:
            for p, q in zip(k[4], k[4][1:]):
                n = max(1, int(math.dist(p, q) // 40) + 1)
                for t in range(n + 1):
                    izgara[(int((p[0] + (q[0] - p[0]) * t / n) // 60), int((p[1] + (q[1] - p[1]) * t / n) // 60))].add(i)
    return kom, kenar, izgara


def yapis(p, kenar, izgara):
    """Noktaya en yakın sokak: (uzaklık, kenar, kenar üstündeki metre, nokta)"""
    gx, gy, iyi = int(p[0] // 60), int(p[1] // 60), None
    for h in range(0, 9):
        for x in range(gx - h, gx + h + 1):
            for y in range(gy - h, gy + h + 1):
                if max(abs(x - gx), abs(y - gy)) != h:
                    continue
                for i in izgara.get((x, y), ()):
                    m = 0.0
                    for a, b in zip(kenar[i][4], kenar[i][4][1:]):
                        dx, dy = b[0] - a[0], b[1] - a[1]
                        u = dx * dx + dy * dy
                        t = max(0.0, min(1.0, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / u)) if u else 0.0
                        q = (a[0] + dx * t, a[1] + dy * t)
                        d = math.dist(p, q)
                        if iyi is None or d < iyi[0] - 1e-6:
                            iyi = (d, i, m + math.sqrt(u) * t, q)
                        m += math.sqrt(u)
        if iyi and iyi[0] < h * 60:
            break
    return iyi


def kes(G, m0, m1):
    """Çizginin m0 ile m1 metreleri arası; m1 < m0 ise ters yönde."""
    ters = m1 < m0
    if ters:
        m0, m1 = m1, m0
    out, m = [], 0.0
    for a, b in zip(G, G[1:]):
        d = math.dist(a, b)
        for s in (m0, m1):
            if m <= s <= m + d and d:
                out.append((s, tuple(a[k] + (b[k] - a[k]) * (s - m) / d for k in (0, 1))))
        if m0 < m + d < m1:
            out.append((m + d, b))
        m += d
    out.sort(key=lambda x: x[0])
    P = []
    for _, q in out:
        if not P or math.dist(P[-1], q) > 0.02:
            P.append(q)
    return P[::-1] if ters else P


def en_kisa(a, b, kom, kenar):
    """a, b: yapis() çıktısı. Döner: [(kenar, parça çizgisi, metre, düğüm derecesi)]"""
    _, ia, ma, _ = a
    _, ib, mb, qb = b
    ka, kb = kenar[ia], kenar[ib]
    if ia == ib:
        return [(ia, kes(ka[4], ma, mb), abs(ma - mb), 0)]
    carp = lambda k: k[3] / k[2] if k[2] else 1
    kuyruk, uz, onceki = [], {}, {}
    for n, m, hedef in ((ka[0], ma, 0.0), (ka[1], ka[2] - ma, ka[2])):
        c = m * carp(ka)
        if c < uz.get(n, 1e18):
            uz[n] = c
            onceki[n] = (None, ia, hedef)
            heapq.heappush(kuyruk, (c, c, n))
    son = {kb[0]: (mb * carp(kb), 0.0), kb[1]: ((kb[2] - mb) * carp(kb), kb[2])}
    yer = {}

    def kalan(n):
        if n not in yer:
            k = kenar[kom[n][0][1]]
            yer[n] = k[4][0] if k[0] == n else k[4][-1]
        return math.dist(yer[n], qb)

    iyi, bitis, kapali = 1e18, None, set()
    while kuyruk:
        f, c, n = heapq.heappop(kuyruk)
        if f >= iyi:
            break
        if n in kapali or c > uz[n] + 1e-9:
            continue
        kapali.add(n)
        if n in son and c + son[n][0] < iyi:
            iyi, bitis = c + son[n][0], n
        for k, i in kom[n]:
            y = c + kenar[i][3]
            if y < uz.get(k, 1e18) - 1e-9:
                uz[k] = y
                onceki[k] = (n, i, None)
                heapq.heappush(kuyruk, (y + kalan(k), y, k))
    if bitis is None:
        return None
    yol = [(ib, kes(kb[4], son[bitis][1], mb), abs(son[bitis][1] - mb), len(kom[bitis]))]
    n = bitis
    while True:
        o, i, hedef = onceki[n]
        k = kenar[i]
        if o is None:
            yol.append((i, kes(k[4], ma, hedef), abs(ma - hedef), 0))
            break
        yol.append((i, k[4] if k[1] == n and k[0] == o else k[4][::-1], k[2], len(kom[o])))
        n = o
    return yol[::-1]


def yon(P, bas):
    """Çizginin ilk (ya da son) on beş metresinin yönü, derece"""
    L = P if bas else P[::-1]
    m, q = 0.0, L[-1]
    for a, b in zip(L, L[1:]):
        m += math.dist(a, b)
        if m >= 15:
            q = b
            break
    a, b = (L[0], q) if bas else (q, L[0])
    return math.degrees(math.atan2(b[0] - a[0], b[1] - a[1]))


def tarif(yol, kenar):
    """Parçaları tek çizgiye ve dönüş adımlarına çevirir."""
    pts, adim, son = [], [], None
    for i, P, m, derece in yol:
        if len(P) < 2:
            if adim:
                adim[-1][3] += m
            continue
        ad = kenar[i][5]
        if not pts:
            pts = list(P)
            adim.append(["depart", "", ad, m, 0])
        else:
            sapma = (yon(P, True) - yon(son[0], False) + 540) % 360 - 180
            buyuk, taraf = abs(sapma), "right" if sapma > 0 else "left"
            nerede = len(pts) - 1
            if buyuk >= 32 and derece >= 3:
                mod = "uturn" if buyuk > 168 else "sharp " + taraf if buyuk > 128 else taraf if buyuk > 58 else "slight " + taraf
                adim.append(["turn", mod, ad, m, nerede])
            elif ad != son[1] and (ad or son[1]):
                adim.append(["new name", "straight", ad, m, nerede])
            else:
                adim[-1][3] += m
            pts += P[1:]
        son = (P, ad)
    return pts, adim


def sade(pts, adim, pay=1.2):
    """Bir metreden az sapan ara noktalar atılır; adımın başladığı noktalar kalır."""
    tut = {0, len(pts) - 1} | {a[4] for a in adim}

    def bol(a, b):
        if b - a < 2:
            return
        p, q = pts[a], pts[b]
        dx, dy = q[0] - p[0], q[1] - p[1]
        u, en, yer = dx * dx + dy * dy, pay, None
        for i in range(a + 1, b):
            t = max(0, min(1, ((pts[i][0] - p[0]) * dx + (pts[i][1] - p[1]) * dy) / u)) if u else 0
            d = math.dist(pts[i], (p[0] + dx * t, p[1] + dy * t))
            if d > en:
                en, yer = d, i
        if yer:
            tut.add(yer)
            bol(a, yer)
            bol(yer, b)

    s = sorted(tut)
    for a, b in zip(s, s[1:]):
        bol(a, b)
    s = sorted(tut)
    yeni = {e: i for i, e in enumerate(s)}
    for a in adim:
        a[4] = yeni[a[4]]
    return [pts[i] for i in s]


def cizgi(pts):
    """Google'ın "encoded polyline" yazımı, beş ondalık"""
    out, once = [], [0, 0]
    for x, y in pts:
        for k, v in enumerate((round(y / MY * 1e5), round(x / MX * 1e5))):
            d, once[k] = v - once[k], v
            d = ~(d << 1) if d < 0 else d << 1
            while d >= 32:
                out.append(chr((32 | (d & 31)) + 63))
                d >>= 5
            out.append(chr(d + 63))
    return "".join(out)


def bacaklar():
    """Hesaplanacak bacaklar: her hazır rotanın art arda gelen durakları ve Ramazan akşamı rotası (site/ramazan.json)"""
    js = "const D=require(process.argv[1]);const o={};for(const r of D.RAW){(o[r[0]]=o[r[0]]||[]).push(r)};console.log(JSON.stringify(Object.values(o).map(l=>l.sort((a,b)=>a[1]-b[1]).map(r=>[r[9],r[10],r[2]]))))"
    L = json.loads(subprocess.check_output(["node", "-e", js, os.path.join(KOK, "kaynak", "data.js")]))
    ram = os.path.join(KOK, "site", "ramazan.json")
    if os.path.exists(ram):
        L.append([[d["p"][0], d["p"][1], d["ad"]] for d in json.load(open(ram, encoding="utf-8"))["rota"]["durak"]])
    return L


def main():
    dosya = sys.argv[1] if len(sys.argv) > 1 else "/tmp/yuru-yol-sokak.parquet"
    if not os.path.exists(dosya):
        subprocess.run([sys.executable, os.path.join(KOK, "kaynak", "bogaz", "veri", "ovara.py"), "transportation", "segment", dosya,
                        "id,bbox,geometry,subtype,class,names,connectors,access_restrictions,road_flags"], env={**os.environ, "KUTU": KUTU}, check=True)
    kom, kenar, izgara = ag_kur(dosya)
    adlar, sira, cikti, uzak = [], {}, {}, []
    k5 = lambda d: f"{d[0]:.5f},{d[1]:.5f}"
    for rota in bacaklar():
        y = [yapis(metre((d[1], d[0])), kenar, izgara) for d in rota]
        uzak += [(round(s[0]), d[2]) for s, d in zip(y, rota) if s[0] > 60]
        for a, b, sa, sb in zip(rota, rota[1:], y, y[1:]):
            yol = en_kisa(sa, sb, kom, kenar)
            if not yol:
                print("yol yok:", a[2], "→", b[2])
                continue
            pts, adim = tarif(yol, kenar)
            if not pts:
                pts, adim = [sa[3], sb[3]], []
            pts = sade(pts, adim)
            for x in adim:
                if x[2] not in sira:
                    sira[x[2]] = len(adlar)
                    adlar.append(x[2])
            cikti[k5(a) + ";" + k5(b)] = [round(sum(p[2] for p in yol)), cizgi(pts), [[t, m, sira[ad], round(d), i] for t, m, ad, d, i in adim]]
    satir = ",\n".join(f"{json.dumps(k)}: {json.dumps(v, ensure_ascii=False, separators=(',', ':'))}" for k, v in cikti.items())
    govde = f'"ad": {json.dumps(adlar, ensure_ascii=False)},\n"bacak": {{\n{satir}\n}}}}\n'
    with open(os.path.join(KOK, "site", "yuruyus.json"), "w", encoding="utf-8") as f:
        f.write(f'{{"surum": "{SURUM}-{hashlib.sha1(govde.encode()).hexdigest()[:8]}",\n' + govde)  # sürüm, dosyanın adresine yazılır (?v=…)
    print(len(cikti), "bacak,", len(adlar), "sokak adı,", os.path.getsize(os.path.join(KOK, "site", "yuruyus.json")) // 1024, "KB")
    if uzak:
        print("sokaktan uzak duraklar (metre):", sorted(set(uzak), reverse=True))


if __name__ == "__main__":
    main()
