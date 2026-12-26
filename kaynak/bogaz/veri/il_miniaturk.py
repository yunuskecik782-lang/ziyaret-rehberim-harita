# Miniatürk: OSM'deki sınır, yaya yolu, su ve yapılardan maket yerleri. Maketlerin yeri temsilîdir, yolların yeri gerçektir.
# Çıktı: ../k/10ea-miniaturk-veri.js (çeyrek birim, parkın ortasına göre)
import json, os
import shapely
from shapely.ops import unary_union, linemerge
from il_ortak import *
O = (-2876, -2670)
t, g = oku('i_kullanim'); park = min((p for p, s in zip(g, t['class'].to_pylist()) if s == 'theme_park' and p is not None), key=lambda p: abs(p.centroid.x - O[0]) + abs(p.centroid.y - O[1]))
al = lambda ad: [p for p in oku(ad)[1] if p is not None and p.intersects(park)]
ev = unary_union(al('i_bina')); su = unary_union([p.intersection(park) for p in al('i_su') if p.area]); t, g = oku('i_yol')
yol = [p.intersection(park.buffer(-.5)) for p, s in zip(g, t['class'].to_pylist()) if p is not None and s == 'footway' and p.intersects(park)]
yol = unary_union([q for p in yol for q in (p.geoms if hasattr(p, 'geoms') else [p]) if q.geom_type == 'LineString' and q.length > 2]); yol = linemerge(yol); yol = [q.simplify(.35) for q in (yol.geoms if hasattr(yol, 'geoms') else [yol])]
serit = unary_union([q.buffer(1.1) for q in yol]); bos = park.buffer(-1).difference(unary_union([ev.buffer(2), su.buffer(1.2), serit.buffer(.3)]))
# yolun iki yanına 6 birimde bir aday; büyük maketler önce, yer kaldıkça küçükler
aday = []
for q in sorted(yol, key=lambda q: -q.length):
    d = 3
    while d < q.length - 1:
        a, b = q.interpolate(d), q.interpolate(min(q.length, d + .5)); u = np.array([b.x - a.x, b.y - a.y]); u /= np.hypot(*u) or 1
        for s in (1, -1): aday.append((a.x - u[1] * s, a.y + u[0] * s, -u[1] * s, u[0] * s))
        d += .8
sec, dolu = [], []
for R, enc in ((4.4, 5), (2.7, 24), (1.8, 60)):
    n = 0
    for x, z, nx, nz in aday:
        if n >= enc: break
        p = shapely.Point(x + nx * (R + 1.6), z + nz * (R + 1.6))
        if not bos.contains(p.buffer(R)) or any(p.distance(c) < R + r + .5 for c, r in dolu): continue
        dolu.append((p, R)); sec.append([round((p.x - O[0]) * 4), round((p.y - O[1]) * 4), round(R * 4), round(float(np.arctan2(-nx, -nz)) * 100)]); n += 1
    print(R, n)
kose = lambda q: [round(v) for x, z in q.coords for v in ((x - O[0]) * 4, (z - O[1]) * 4)]
yaz = dict(o=O, y=[kose(q) for q in yol if q.length > 3], m=[v for s in sec for v in s])
yer = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'k', '10ea-miniaturk-veri.js')
open(yer, 'w').write('// Üretilen dosya: veri/il_miniaturk.py. y: yaya yolları; m: maketler x, z, yarıçap (çeyrek birim), yön (yüzde bir radyan)\nconst MNT_V = ' + json.dumps(yaz, separators=(',', ':')) + ';\n'); print(len(yaz['y']), len(sec), os.path.getsize(yer), 'su', [round(v, 1) for v in su.bounds] if not su.is_empty else '')
