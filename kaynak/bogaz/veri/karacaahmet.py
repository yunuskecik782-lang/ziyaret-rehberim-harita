#!/usr/bin/env python3
# Karacaahmet Mezarlığı: yollar, duvarlar, kapılar, avlular.
# python3 karacaahmet.py <parquet klasörü>  →  bogaz/karaca.json (zemin boyası, yaklaşınca iner) ve k/09ma-karaca-veri.js (sınır, yol, duvar, kapı)
# Parquet dosyaları ovara.py ile iner: KUTU=29.006,40.996,29.040,41.024 (bina, yol, kullanim, altyapi). Kaynak: Overture Maps / OpenStreetMap (ODbL).
# Yer ve biçim haritadan; mezar taşlarının yeri tek tek kayıt değildir, ada içinde kıbleye göre dizilen temsildir (k/09m-karacaahmet.js üretir).
import json, math, os, sys
import numpy as np, pyarrow.parquet as pq, shapely
from shapely.ops import unary_union, linemerge
B = os.path.dirname(os.path.abspath(__file__)); K = sys.argv[1]; O = .62
X0, Z0, X1, Z1 = 806, 522, 1406, 1084; KUTU = shapely.box(X0, Z0, X1, Z1)
def donustur(g): return shapely.transform(g, lambda p: np.c_[(p[:, 0] - 29.0041) * 83800 * O, -(p[:, 1] - 41.0211) * 111000 * O])
def oku(ad):
    L = pq.read_table(os.path.join(K, ad + '.parquet')).to_pylist()
    for r in L: r['g'] = donustur(shapely.from_wkb(r['geometry'])); r['ad'] = (r.get('names') or {}).get('primary') or ''
    return L
cokgen = lambda g: [q for q in shapely.get_parts(g) if q.geom_type == 'Polygon'] if g.geom_type != 'Polygon' else [g]
cizgi = lambda g: [q for q in shapely.get_parts(g) if q.geom_type == 'LineString' and q.length > .05] if g.geom_type != 'LineString' else [g]
yakin = KUTU.buffer(60)
YOL = [r for r in oku('yol') if r['g'].intersects(yakin) and r['subtype'] == 'road']; BINA = [r for r in oku('bina') if r['g'].intersects(yakin)]
ALT = [r for r in oku('altyapi') if r['g'].intersects(yakin)]; KUL = [r for r in oku('kullanim') if r['g'].intersects(yakin)]
alan = unary_union([r['g'] for r in KUL if r['class'] == 'cemetery']).intersection(KUTU)
SAK = next(r['g'] for r in BINA if r['id'].startswith('4f86c660'))
KESIM = (1016.6, 766.3)  # iki mezarlık yolunun kesiştiği köşe
# en: gerçek metre × .62. Araç yolu 5 m, eski araç izi 4 m, yaya yolu 2,4 m
EN = {'service': 3.1, 'unknown': 2.4, 'track': 2.5, 'footway': 1.5, 'path': 1.2, 'steps': 1.4, 'pedestrian': 2.2}
ic = [(r, EN[r['class']]) for r in YOL if r['class'] in EN and r['g'].intersects(alan)]
def eni(r, e):  # kabrin köşesindeki iki yol gerçekte araç geçecek genişliktedir (uydu görüntüsünden ölçüldü: yaklaşık 4,5 m)
    return max(e, 2.8) if r['g'].distance(shapely.Point(KESIM)) < 1.5 else e
yol = unary_union([r['g'].intersection(alan.buffer(3)).buffer(eni(r, e) / 2, cap_style='flat', join_style='round', quad_segs=3) for r, e in ic])
dis = unary_union([r['g'].buffer({'primary': 5, 'secondary': 4.6, 'tertiary': 3.6}.get(r['class'], 2.4), cap_style='round') for r in YOL if r['class'] in ('primary', 'secondary', 'tertiary', 'residential', 'unclassified', 'living_street', 'motorway', 'trunk')])
bina = unary_union([r['g'] for r in BINA])
# Şakirin Camii'nin taş avlusu: yapının çevresindeki açıklık
avlu = SAK.minimum_rotated_rectangle.buffer(9, join_style='mitre').difference(dis.buffer(.6))
# mezar adaları: yollar, binalar ve avlular dışında kalan yer
ada = alan.difference(yol.buffer(.45)).difference(bina.buffer(1.2)).difference(avlu.buffer(.5)).difference(dis).buffer(-.35).buffer(.35)
ada = unary_union([p for p in cokgen(ada) if p.area > 14])
kenar = yol.buffer(.24).intersection(alan.buffer(3)).difference(yol)

R1 = lambda v: round(v * 10); KAT = []
def halka(c):
    a = []; px = pz = None
    for x, z in c:
        u, v = R1(x - X0), R1(z - Z0)
        if px is None: a += [u, v]
        elif (u, v) != (px, pz): a += [u - px, v - pz]
        else: continue
        px, pz = u, v
    return a
def dolgu(r, g, s=.12):
    L = [[halka(p.exterior.coords[:-1]), *[halka(i.coords[:-1]) for i in p.interiors if shapely.Polygon(i).area > .3]] for p in cokgen(g.simplify(s)) if p.area > .4]
    if L: KAT.append([r, 0, 0, L])
def ciz(r, en, g, kes=0, s=.1):
    L = [halka(q.coords) for q in cizgi(g.simplify(s))]
    if L: KAT.append([r, en, kes, L])
dolgu(13, ada); dolgu(14, avlu); dolgu(15, yol); dolgu(8, kenar, .06)
json.dump(dict(b=[X0, Z0, X1, Z1], k=KAT), open(os.path.join(B, '..', '..', '..', 'bogaz', 'karaca.json'), 'w'), separators=(',', ':'))

# ── motorun kullandığı veri ──
nk = lambda g, s=.25, o=10: [v for x, z in g.simplify(s).coords for v in (round(x * o) / o, round(z * o) / o)]
duvar = [r['g'].intersection(yakin) for r in ALT if r['class'] == 'wall' and r['g'].intersects(alan.buffer(6)) and 'Line' in r['g'].geom_type]
duvar = [q for g in duvar for q in cizgi(linemerge(g) if g.geom_type != 'LineString' else g)]
kapi = [[round(r['g'].x, 1), round(r['g'].y, 1)] for r in ALT if r['class'] in ('gate', 'entrance') and r['g'].distance(alan) < 8 and r['g'].geom_type == 'Point']
mr = SAK.minimum_rotated_rectangle; c = np.array(mr.exterior.coords[:-1]); e = [np.hypot(*(c[(i + 1) % 4] - c[i])) for i in range(4)]
kb = [[round(r['g'].centroid.x, 1), round(r['g'].centroid.y, 1), round(math.sqrt(r['g'].area) / 2 + 1, 1)] for r in BINA if r['g'].intersects(alan)]
V = dict(k=[X0, Z0, X1, Z1], a=[[nk(shapely.LineString(p.exterior.coords), .3), *[nk(shapely.LineString(i.coords), .3) for i in p.interiors if shapely.Polygon(i).area > 6]] for p in cokgen(ada) if p.area > 30],
         d=[nk(g, .2) for g in duvar if g.length > 4], p=kapi, y=[[round(eni(r, w), 1), *nk(q)] for r, w in ic for q in cizgi(r['g'].intersection(alan.buffer(3))) if q.length > 3])
print('ada', len(V['a']), 'duvar', len(V['d']), round(sum(g.length for g in duvar)), 'kapı', kapi, 'yol', len(V['y']), 'alan', round(alan.area), 'ada alanı', round(ada.area))
print('şakirin', [round(v, 1) for v in SAK.centroid.coords[0]], 'kenar', [round(float(v), 1) for v in e], 'açı', round(math.degrees(math.atan2(*(c[1] - c[0])[::-1])), 1), 'köşe', [[round(float(v), 1) for v in q] for q in SAK.simplify(.3).exterior.coords])
s = json.dumps(V, separators=(',', ':'), ensure_ascii=False); open(os.path.join(B, '..', 'k', '09ma-karaca-veri.js'), 'w', encoding='utf-8').write('// veri/karacaahmet.py üretir, elle değiştirilmez. k: kutu, a: mezar adaları, d: duvarlar, p: kapılar, y: [en, x, z, …] yollar. Kaynak: Overture Maps / OpenStreetMap (ODbL)\nconst KRC_V = ' + s + ';\n')
print('json', os.path.getsize(os.path.join(B, '..', '..', '..', 'bogaz', 'karaca.json')), 'js', len(s))
