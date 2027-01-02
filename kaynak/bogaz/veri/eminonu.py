#!/usr/bin/env python3
# Eminönü rıhtımı: taş döşeme, çim alanlar ve iskele binalarının yeri.
# python3 eminonu.py <parquet klasörü>  →  bogaz/eminonu.json (zemin boyası, yaklaşınca iner); iskele ölçüleri ekrana yazılır (k/09n-eminonu.js içindeki EMN_V)
# Parquet dosyaları ovara.py ile iner: KUTU=28.968,41.0145,28.985,41.0200 (bina, yol, kullanim, altyapi, su). Kaynak: Overture Maps / OpenStreetMap (ODbL).
import json, math, os, sys
import numpy as np, pyarrow.parquet as pq, shapely
from shapely.ops import unary_union
B = os.path.dirname(os.path.abspath(__file__)); K = sys.argv[1]; O = .62
X0, Z0, X1, Z1 = -1764, 128, -1380, 330; KUTU = shapely.box(X0, Z0, X1, Z1)
def donustur(g): return shapely.transform(g, lambda p: np.c_[(p[:, 0] - 29.0041) * 83800 * O, -(p[:, 1] - 41.0211) * 111000 * O])
def oku(*ad):
    f = next(y for y in (os.path.join(K, a + '.parquet') for a in ad) if os.path.exists(y)); L = pq.read_table(f).to_pylist()
    for r in L: r['g'] = donustur(shapely.from_wkb(r['geometry'])); r['ad'] = (r.get('names') or {}).get('primary') or ''
    return [r for r in L if r['g'].intersects(KUTU.buffer(60))]
alan = lambda g: 'Poly' in g.geom_type
cokgen = lambda g: [q for q in shapely.get_parts(g) if q.geom_type == 'Polygon']
cizgi = lambda g: [q for q in shapely.get_parts(g) if q.geom_type == 'LineString' and q.length > .2]
YOL, BINA, ALT, KUL = oku('yol', 'ov_yol'), oku('bina', 'ov_bina'), oku('altyapi', 'ov_alt'), oku('kullanim', 'ov_kul')
SU = unary_union([r['g'].intersection(KUTU.buffer(60)) for r in oku('su', 'ov_su') if alan(r['g'])])

# ── taş döşeli alan: caddenin deniz yanı ve köprünün batısındaki meydan ──
cadde = unary_union([r['g'].buffer(2.9, cap_style='round') for r in YOL if r['class'] in ('primary', 'secondary', 'tertiary')])
tram = unary_union([r['g'].buffer(1.5) for r in YOL if r['class'] == 'tram'])
kara = KUTU.difference(SU).difference(cadde).difference(tram)
cim = unary_union([r['g'] for r in KUL if r['class'] in ('grass',) and r['g'].area < 2500])
kiyi = unary_union([p for p in cokgen(kara) if p.distance(SU) < .5 or (p.area < 1400 and p.centroid.y < 236 and p.centroid.x < -1540)]).buffer(.4)
kiyi = kiyi.union(shapely.box(X0, Z0, X1, Z1).intersection(SU.buffer(3)).difference(cadde))  # kıyı çizgisi oyunda birkaç birim oynar: taş suya kadar uzanır

KAT = []; R1 = lambda v: round(v * 10)
def halka(c):
    a = []; px = pz = None
    for x, z in c:
        u, v = R1(x - X0), R1(z - Z0)
        if px is None: a += [u, v]
        elif (u, v) != (px, pz): a += [u - px, v - pz]
        else: continue
        px, pz = u, v
    return a
def dolgu(renk, g, s=.12):
    L = [[halka(p.exterior.coords[:-1])] + [halka(q.coords[:-1]) for q in p.interiors if shapely.Polygon(q).area > .25] for p in (q.simplify(s) for q in cokgen(g.intersection(KUTU))) if p.area > .4]
    if L: KAT.append([renk, 0, 0, L])
def cizik(renk, en, g, kesik=0):
    L = [halka(q.simplify(.06).coords) for p in (g if isinstance(g, list) else [g]) for q in cizgi(p.intersection(KUTU))]
    if L: KAT.append([renk, en, kesik, L])
CIM, ADA, GRANIT, DERZ = 2, 10, 17, 18
dolgu(GRANIT, kiyi)
# koyu granit kuşaklar: kıyıya koşut ve dik, aralığı yaklaşık 9 m
a = math.radians(28.5); ux, uz = math.cos(a), math.sin(a); ic = kiyi.difference(cim.buffer(.5)); D = []
for s in np.arange(-260, 260, 5.6): D += [shapely.LineString([(-1570 + ux * t - uz * s, 228 + uz * t + ux * s) for t in (-320, 320)]), shapely.LineString([(-1570 + ux * s - uz * t, 228 + uz * s + ux * t) for t in (-320, 320)])]
cizik(DERZ, .34, [d.intersection(ic) for d in D])
dolgu(CIM, cim); dolgu(ADA, cim.difference(cim.buffer(-.35)))
yaz = os.path.join(B, '..', '..', '..', 'bogaz', 'eminonu.json')
with open(yaz, 'w') as f: json.dump({'b': [X0, Z0, X1, Z1], 'k': KAT}, f, separators=(',', ':'))
print('eminonu.json', os.path.getsize(yaz), 'bayt', len(KAT), 'katman')

# ── iskele binaları: ortası, eni ve boyu (metre), dönüşü, denize uzaklığı ──
for r in ALT:
    if r['class'] not in ('ferry_terminal', 'platform') or not alan(r['g']) or not KUTU.contains(r['g']): continue
    q = r['g'].minimum_rotated_rectangle; c = list(q.exterior.coords); m = q.centroid; p, s, e = (c[0], c[1], c[2]) if math.dist(c[0], c[1]) > math.dist(c[1], c[2]) else (c[1], c[2], c[3])
    vx, vz = (s[0] - p[0]) / math.dist(p, s), (s[1] - p[1]) / math.dist(p, s)
    if vx < 0: vx, vz = -vx, -vz
    yon = (vz, -vx); dz = shapely.LineString([(m.x, m.y), (m.x + yon[0] * 60, m.y + yon[1] * 60)]).intersection(SU)
    print(r['class'], r['ad'], [round(m.x, 1), round(m.y, 1)], 'en', round(math.dist(p, s) / O, 1), 'boy', round(math.dist(s, e) / O, 1), 'aci', round(math.degrees(math.atan2(vz, vx)), 1), 'deniz', round(shapely.Point(m.x, m.y).distance(dz) / O, 1) if not dz.is_empty else None)
