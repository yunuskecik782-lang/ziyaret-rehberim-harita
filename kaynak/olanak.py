"""Duraklara yakın tuvalet, içme suyu ve bank kayıtlarını OpenStreetMap'ten (Overture Maps dağıtımı) çıkarır → site/olanak.json

Kullanım: python3 kaynak/olanak.py [sürüm]      ör. python3 kaynak/olanak.py 2026-12-16.0
Gerekenler: pip install requests pyarrow shapely. Veri açık adresten parça parça okunur (yaklaşık bir dakika), hesap gerekmez.
Lisans: ODbL, © OpenStreetMap katkıda bulunanlar. "private", "permit" ve "customers" erişimli tuvaletler alınmaz.
Çıktı satırı: [enlem, boylam, OSM kaydı, ayrıntı]; ayrıntı harfleri: u ücretli, b ücretsiz, s tekerlekli sandalyeye uygun, n uygun değil.
"""
import concurrent.futures as cf, io, json, os, sys, xml.etree.ElementTree as ET
import pyarrow.parquet as pq, requests
from shapely import wkb

SURUM = sys.argv[1] if len(sys.argv) > 1 else "2026-12-16.0"
ADRES = "https://overturemaps-us-west-2.s3.amazonaws.com/"
KUTU = (28.91, 40.99, 29.09, 41.10)  # batı, güney, doğu, kuzey: rehberdeki bütün duraklar
ses = requests.Session()
ses.mount("https://", requests.adapters.HTTPAdapter(pool_maxsize=24, max_retries=3))


class Uzak(io.RawIOBase):
    """Dosyayı indirmeden, yalnızca istenen aralığını okur."""

    def __init__(self, ad, boy):
        self.u, self.n, self.p, self.son = ADRES + ad, boy, 0, None

    def seekable(self): return True
    def readable(self): return True
    def tell(self): return self.p
    def size(self): return self.n

    def seek(self, o, w=0):
        self.p = o if w == 0 else self.p + o if w == 1 else self.n + o
        return self.p

    def read(self, n=-1):
        n = self.n - self.p if n is None or n < 0 else n
        a, b = self.p, min(self.n, self.p + n)
        if a >= b: return b""
        if self.son and self.son[0] <= a and b <= self.son[0] + len(self.son[1]):
            d = self.son[1][a - self.son[0]:b - self.son[0]]
        else:
            r = ses.get(self.u, headers={"Range": f"bytes={a}-{b - 1}"}, timeout=60)
            r.raise_for_status()
            d = r.content
            if b == self.n: self.son = (a, d)
        self.p = a + len(d)
        return d


def oku(tur, kolon):
    x0, y0, x1, y1 = KUTU
    ns = {"s": "http://s3.amazonaws.com/doc/2006-03-01/"}
    kok = ET.fromstring(ses.get(ADRES, params={"list-type": 2, "prefix": f"release/{SURUM}/{tur}"}, timeout=30).content)
    dosya = [(k.find("s:Key", ns).text, int(k.find("s:Size", ns).text)) for k in kok.findall("s:Contents", ns)]
    if not dosya: sys.exit("Bu sürüm bulunamadı: " + SURUM)
    ic = lambda b: b["xmin"] <= x1 and b["xmax"] >= x0 and b["ymin"] <= y1 and b["ymax"] >= y0

    def grup(f):
        r = Uzak(*f)
        r.seek(-min(f[1], 1 << 20), 2); r.read(); r.seek(0)
        m = pq.ParquetFile(r).metadata
        ix = {m.row_group(0).column(i).path_in_schema: i for i in range(m.num_columns)}
        s = lambda i, k: m.row_group(i).column(ix["bbox." + k]).statistics
        return [(f, i) for i in range(m.num_row_groups) if ic({"xmin": s(i, "xmin").min, "xmax": s(i, "xmax").max, "ymin": s(i, "ymin").min, "ymax": s(i, "ymax").max})]

    def cek(x):
        return [r for r in pq.ParquetFile(Uzak(*x[0]), pre_buffer=True).read_row_group(x[1], columns=kolon + ["bbox", "geometry"]).to_pylist() if ic(r["bbox"])]

    with cf.ThreadPoolExecutor(12) as e:
        parca = [g for l in e.map(grup, dosya) for g in l]
        return [r for l in e.map(cek, parca) for r in l]


def yaz(satirlar):
    c = {"surum": SURUM, "tuvalet": [], "su": [], "bank": []}
    for r in satirlar:
        tur = {"toilets": "tuvalet", "drinking_water": "su", "bench": "bank"}.get(r["class"])
        e = dict(r["source_tags"] or [])
        if not tur or e.get("access") in ("private", "permit", "customers", "no"): continue
        g = wkb.loads(r["geometry"]).centroid
        osm = next((x.get("record_id") or "" for x in r["sources"] or []), "").split("@")[0]
        ek = {"yes": "u", "no": "b"}.get(e.get("fee"), "") + {"yes": "s", "designated": "s", "no": "n"}.get(e.get("wheelchair"), "")
        c[tur].append([round(g.y, 5), round(g.x, 5)] + ([osm, ek] if tur == "tuvalet" else []))
    for k in ("tuvalet", "su", "bank"): c[k].sort()
    yol = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "site", "olanak.json")
    satir = lambda l: "[\n" + ",\n".join(json.dumps(x, separators=(",", ":")) for x in l) + "\n]"
    with open(yol, "w", encoding="utf8") as f:
        f.write('{\n"surum": "%s",\n%s\n}\n' % (c["surum"], ",\n".join('"%s": %s' % (k, satir(c[k])) for k in ("tuvalet", "su", "bank"))))
    print({k: len(v) for k, v in c.items() if k != "surum"})


if __name__ == "__main__":
    yaz(oku("theme=base/type=infrastructure/", ["class", "source_tags", "sources"]))
