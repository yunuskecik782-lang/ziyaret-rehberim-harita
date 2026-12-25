#!/usr/bin/env python3
# Cibali kıyısı: caddeler, tramvay, park, sahil yolu ve özel yapılar.
# python3 cibali.py <parquet klasörü>  →  bogaz/cibali.json (zemin boyası, yaklaşınca iner) ve k/09la-cibali-veri.js (yapılar, şeritler)
# Parquet dosyaları ovara.py ile iner: KUTU=28.948,41.016,28.974,41.034 (bina, yol, kullanim, altyapi, arazi, su). Kaynak: Overture Maps / OpenStreetMap (ODbL).
# Yer ve biçim haritadan; şerit sayısı, çizgi, yükseklik ve cephe türe göre çizilmiş temsildir.
import json, math, os, sys
import numpy as np, pyarrow.parquet as pq, shapely
from shapely.ops import linemerge, substring, unary_union
B = os.path.dirname(os.path.abspath(__file__)); K = sys.argv[1]; O = .62
X0, Z0, X1, Z1 = -2536, -512, -2092, 52; KUTU = shapely.box(X0, Z0, X1, Z1)
def donustur(g): return shapely.transform(g, lambda p: np.c_[(p[:, 0] - 29.0041) * 83800 * O, -(p[:, 1] - 41.0211) * 111000 * O])
def oku(ad):
    L = pq.read_table(os.path.join(K, ad + '.parquet')).to_pylist()
    for r in L: r['g'] = donustur(shapely.from_wkb(r['geometry'])); r['ad'] = (r.get('names') or {}).get('primary') or ''
    return L
cokgen = lambda g: [q for q in shapely.get_parts(g) if q.geom_type == 'Polygon'] if g.geom_type != 'Polygon' else [g]
cizgi = lambda g: [q for q in shapely.get_parts(g) if q.geom_type == 'LineString' and q.length > .05] if g.geom_type != 'LineString' else [g]
yakin = KUTU.buffer(120)
YOL = [r for r in oku('yol') if r['g'].intersects(yakin)]; BINA = [r for r in oku('bina') if r['g'].intersects(yakin)]
ALT = [r for r in oku('altyapi') if r['g'].intersects(yakin)]; KUL = [r for r in oku('kullanim') if r['g'].intersects(yakin)]
SU = unary_union([r['g'].intersection(yakin) for r in oku('su') if r['g'].intersects(yakin) and 'Poly' in r['g'].geom_type])

def zeminde(r):  # yolun köprü ve tünel dışında kalan bölümleri
    g = r['g']; k = [(a, b) for q in r['level_rules'] or [] if q['value'] for a, b in [q['between'] or (0, 1)]]
    if not k: return [g]
    u = [0.] + [v for a, b in sorted(k) for v in (a, b)] + [1.]
    return [substring(g, u[i], u[i + 1], normalized=True) for i in range(0, len(u), 2) if u[i + 1] - u[i] > .002]
ana = [r for r in YOL if r['class'] == 'primary']; kol = lambda r: r['subclass'] == 'link'
GEN = lambda r: 3.4 if kol(r) else 5.0  # gidiş ya da dönüş yönünün eni: yaklaşık 8 m; kavşak kolu 5,5 m
yuzey = unary_union([g.buffer(GEN(r) / 2, cap_style='round', quad_segs=5) for r in ana for g in zeminde(r)]); yuzey = yuzey.buffer(.3).buffer(-.3)
yan = unary_union([g.buffer(2.5, cap_style='flat') for r in YOL if r['class'] in ('residential', 'tertiary', 'secondary', 'living_street', 'unclassified') for g in zeminde(r)])
tram = [r for r in YOL if r['class'] == 'tram']; hat = [g.intersection(yakin) for r in tram for g in zeminde(r)]
yatak = unary_union([g.buffer(1.25, cap_style='flat') for g in hat]).buffer(1.1).buffer(-1.1)

kara = KUTU.buffer(40).difference(SU); parca = cokgen(kara.difference(yuzey)); kiyi = []; ada = []; sehir = []
for p in parca:
    if p.distance(SU) < .5 and p.intersection(KUTU).area > 60: kiyi.append(p)
    elif p.area < 2600 and p.intersection(yan).area < 12: ada.append(p)
    else: sehir.append(p)
kiyi = unary_union(kiyi); sehir = unary_union(sehir); ince = [p for p in ada if p.buffer(-.8).is_empty]; ada = [p for p in ada if not p.buffer(-.8).is_empty]
otopark = unary_union([r['g'] for r in ALT if r['class'] == 'parking' and 'Poly' in r['g'].geom_type] or [shapely.Point(0, 0)])
binalar = unary_union([r['g'] for r in BINA])
yaya = [g for r in YOL if r['class'] in ('footway', 'pedestrian', 'steps', 'path', 'cycleway') for g in zeminde(r)]
peron = [r['g'] for r in ALT if r['class'] == 'platform' and 'Poly' in r['g'].geom_type]
cim = unary_union([r['g'] for r in KUL if r['class'] in ('grass', 'park')])
servis = unary_union([g.buffer(1.5, cap_style='flat') for r in YOL if r['class'] == 'service' for g in zeminde(r)])

# ── zemin boyası: alttan üste [renk, en (0: dolgu), kesik çizgi, [halkalar ya da çizgiler]] ──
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
    L = []
    for p in cokgen(g.intersection(KUTU)):
        p = p.simplify(s)
        if p.is_empty or p.area < .4: continue
        L.append([halka(p.exterior.coords[:-1])] + [halka(q.coords[:-1]) for q in p.interiors if shapely.Polygon(q).area > .25])
    if L: KAT.append([renk, 0, 0, L])
def cizik(renk, en, g, kesik=0, s=.06):
    L = [halka(q.simplify(s).coords) for p in (g if isinstance(g, list) else [g]) for q in cizgi(p.intersection(KUTU)) if q.length > .2]
    if L: KAT.append([renk, en, kesik, L])
TAS, KALD, CIM, PATIKA, YATAK, RAY, PERON, ASF, KENAR, CIZGI, ADA, TRV, BET = range(13)
# kıyı şeridi: önce çim, sonra yollar
dolgu(CIM, kiyi.buffer(.3)); sahil = SU.buffer(12.5, quad_segs=3).intersection(kiyi); dolgu(TAS, sahil)
avlu = unary_union([r['g'] for r in BINA]).buffer(2.6, join_style='mitre').intersection(kiyi); dolgu(PATIKA, avlu)
dolgu(PATIKA, unary_union([g.buffer(.95, cap_style='round') for g in yaya]).intersection(kiyi.union(unary_union(ada))))
dolgu(KALD, yuzey.buffer(1.5).difference(yuzey).intersection(kiyi))
dolgu(ASF, unary_union([otopark, servis]).intersection(kiyi))
# şehir yanı: caddeye bakan kaldırım, yan sokak ağızları açık kalır
dolgu(KALD, yuzey.buffer(2.9).intersection(sehir).difference(yan))
# orta refüj ve kavşak adaları
dolgu(CIM, unary_union(ada)); dolgu(ADA, unary_union(ada).difference(unary_union([p.buffer(-.55) for p in ada]))); dolgu(ADA, unary_union(ince) if ince else shapely.Point(0, 0))
dolgu(KALD, unary_union([p for p in ada if p.area < 18] or [shapely.Point(0, 0)]))
# tramvay
dolgu(YATAK, yatak.difference(yuzey)); trv = [q.offset_curve(s * .445) for g in hat for q in cizgi(g) for s in (-1, 1)]
dolgu(PERON, unary_union(peron) if peron else shapely.Point(0, 0))
dolgu(ASF, yuzey, .08)
dolgu(BET, yatak.intersection(yuzey))
cizik(RAY, .16, trv)
cizik(KENAR, .34, [yuzey.boundary.difference(yan.buffer(.6))])
# şerit çizgileri
gecit = [r['g'] for r in ALT if r['class'] == 'crossing']; isik = [r['g'] for r in ALT if r['class'] == 'traffic_signals']
YOLU = [(r, g) for r in ana for g in zeminde(r) if g.length > 4]; GC = []; DUR = []; kes = []
for p in gecit:
    for r, g in YOLU:
        d = g.project(p)
        if g.distance(p) > 1.2 or d < .5 or d > g.length - .5: continue
        a, b = g.interpolate(max(0, d - .4)), g.interpolate(min(g.length, d + .4)); l = math.hypot(b.x - a.x, b.y - a.y); ux, uz = (b.x - a.x) / l, (b.y - a.y) / l; h = GEN(r) / 2 - .25; c = g.interpolate(d)
        if any(q.distance(c) < 2.5 for q in kes): continue
        GC.append(shapely.LineString([(c.x - uz * h, c.y + ux * h), (c.x + uz * h, c.y - ux * h)])); kes.append(c); x, z = c.x - ux * 2.1, c.y - uz * 2.1; DUR.append(shapely.LineString([(x - uz * h, z + ux * h), (x + uz * h, z - ux * h)]))
bos = unary_union([c.buffer(2.6) for c in kes]) if kes else shapely.Point(0, 0)
kavsak = unary_union([a[1].buffer(GEN(a[0]) / 2 - .2, cap_style='flat').intersection(b[1].buffer(GEN(b[0]) / 2 - .2, cap_style='flat')) for i, a in enumerate(YOLU) for b in YOLU[:i] if a[1].distance(b[1]) < .01 and a[1].touches(b[1]) is False]) if len(YOLU) > 1 else bos
tek = [g for r, g in YOLU if not kol(r)]; cizik(CIZGI, .22, [g.difference(bos.buffer(2)) for g in tek], [1.9, 3.7])
cizik(CIZGI, .17, [q.difference(bos.buffer(1)).difference(yuzey.boundary.buffer(.2)) for r, g in YOLU for s in (-1, 1) for q in cizgi(g.offset_curve(s * (GEN(r) / 2 - .42))) if yuzey.buffer(-.36).boundary.buffer(.12).intersection(q).length > 0 for q in cizgi(q.intersection(yuzey.buffer(-.36).boundary.buffer(.14)))])
cizik(CIZGI, 2.3, GC, [.31, .33]); cizik(CIZGI, .34, DUR)

# ── araç şeritleri: haritadaki tek yön boyunca uç uca eklenen caddeler ──
def yon(r): return any((q.get('when') or {}).get('heading') == 'backward' for q in r['access_restrictions'] or [])
W = [dict(r=r, c=list(r['g'].coords), k=0) for r in ana if yon(r) and r['g'].intersects(KUTU)]; uc = {}
an = lambda p: (round(p[0] * 2), round(p[1] * 2))
for w in W: uc.setdefault(an(w['c'][0]), []).append(w)
gir = {an(w['c'][-1]) for w in W}
def dn(a, b, c, d): u, v = (b[0] - a[0], b[1] - a[1]), (d[0] - c[0], d[1] - c[1]); return (u[0] * v[0] + u[1] * v[1]) / (math.hypot(*u) * math.hypot(*v) or 1)
SER = []
for w in sorted(W, key=lambda w: (kol(w['r']), an(w['c'][0]) in gir, -w['r']['g'].length)):
    if w['k']: continue
    c = list(w['c']); w['k'] = 1; kolu = kol(w['r']); ust = w['r']['g'].length * ('Atatürk' in w['r']['ad'])
    while True:
        a = [q for q in uc.get(an(c[-1]), []) if not q['k'] and dn(c[-2], c[-1], q['c'][0], q['c'][1]) > .55]
        if not a: break
        q = max(a, key=lambda q: dn(c[-2], c[-1], q['c'][0], q['c'][1]) - .3 * (kol(q['r']) != kolu)); q['k'] = 1; c += q['c'][1:]; ust += q['r']['g'].length * ('Atatürk' in q['r']['ad'])
    g = shapely.LineString(c).simplify(.25)
    if g.length > 24: SER.append([1 if kolu else 3 if ust > g.length * .4 else 2, [round(v, 1) for p in g.coords for v in p]])
# ── yapılar: [tür, x, z, en, boy (metre), dönüş (binde bir radyan), ek] · yerel z+ yönü: tür açıklamasına göre ──
BID = {'ca89dd8e': 'u', '63c0b7c5': 'u', '0cc455e6': 'u', 'd2528497': 'u', '3b3af542': 'u', '028d0267': 'u', '56ee8597': 'u', 'b32d4243': 'u', '622280f3': 'u', '5529d3a5': 'u', 'c5b8d533': 'u', 'a685f82d': 'u', 'cc995d5b': 'u', 'd81ec5f2': 0,
  '0f9b0788': 0, '61f20820': 'l', 'e81e702c': 'l', '5692e13f': 'l', '072ae7fb': 'l', 'e9121666': 'l', '2ca0ca92': 'l', '18f29599': 'c', 'b685ce28': 'k', 'eb12ffee': 'k'}
# park ve kavşak içindeki küçük yapılar kat sayısı bilinmediği için tek katlı kulübe çizilir (genel tahmin orada 4-5 kat veriyordu)
ic = unary_union(ada + [kiyi]); BID.update({r['id'][:8]: 'k' for r in BINA if r['id'][:8] not in BID and KUTU.contains(r['g']) and r['g'].area < 75 and ic.contains(r['g'].centroid)})
OZEL = {k: next(r for r in BINA if r['id'].startswith(k)) for k in BID}; YAPI = []; BOS = []; hepsi = [r['g'] for r in OZEL.values()]
def dik(g):  # en küçük dikdörtgen: merkez, uzun kenar, kısa kenar, uzun kenarın yönü
    c = list(g.minimum_rotated_rectangle.exterior.coords); a, b = math.dist(c[0], c[1]), math.dist(c[1], c[2]); p, q = (c[0], c[1]) if a >= b else (c[1], c[2]); m = g.minimum_rotated_rectangle.centroid; return m.x, m.y, max(a, b), min(a, b), (q[0] - p[0]) / max(a, b), (q[1] - p[1]) / max(a, b)
def ekle(tur, x, z, w, d, ux, uz, *ek): YAPI.append([tur, round(x, 1), round(z, 1), round(w / O, 1), round(d / O, 1), round(math.atan2(-uz, ux) * 1000), *ek])
def ayir(g):  # L biçimli blok iki dikdörtgene bölünür
    if g.area / g.minimum_rotated_rectangle.area > .8: return [g]
    x, z, a, b, ux, uz = dik(g); en = None
    for t in np.linspace(-.42, .42, 43):
        for e in (0, 1):
            vx, vz, L = (ux, uz, a) if not e else (-uz, ux, b); c = shapely.LineString([(x + vx * t * L - vz * 99, z + vz * t * L + vx * 99), (x + vx * t * L + vz * 99, z + vz * t * L - vx * 99)]); P = [q for q in cokgen(shapely.ops.split(g, c)) if q.area > 6]
            if len(P) == 2:
                s = sum(q.minimum_rotated_rectangle.area for q in P)
                if en is None or s < en[0]: en = (s, P)
    return en[1]
import shapely.ops
for k, t in BID.items():
    g = OZEL[k]['g']; BOS.append([round(g.centroid.x), round(g.centroid.y)])
    if t == 'u':
        for q in ayir(g):
            x, z, a, b, ux, uz = dik(q); giz = ''
            for i, (px, pz, u) in enumerate([(-uz, ux, b), (ux, uz, a), (uz, -ux, b), (-ux, -uz, a)]):  # yerel yüzler: +z, +x, -z, -x
                p = shapely.Point(x + px * (u / 2 + .7), z + pz * (u / 2 + .7))
                if any(h.contains(p) for h in hepsi if h is not g) or (g.contains(p) and q is not g): giz += str(i)
            ekle('u', x, z, a, b, ux, uz, giz)
    elif t == 'l':
        x, z, a, b, ux, uz = dik(g); d1, d2 = (SU.distance(shapely.Point(x - uz * s * 9, z + ux * s * 9)) for s in (1, -1))
        if d2 < d1: ux, uz = -ux, -uz
        ekle('l', x, z, a, b, ux, uz)
    elif t:
        x, z, a, b, ux, uz = dik(g); ekle(t, x, z, a, b, ux, uz)
SPOR = [[round((v - c) / O, 1) for v, c in zip(p, (-2422, -308))] for p in OZEL['0f9b0788']['g'].simplify(.2).exterior.coords[:-1]]
# haritada olmayan açılı yapı (yunus'un işaretlediği yer): köşeleri elle, kabaca
ACI = [[round((((sx - 97) / 1.19) / 7 - 2440 + 2413) / O, 1), round((((sy - 24) / 1.19) / 7 - 400 + 290) / O, 1)] for sx, sy in [(285, 868), (340, 868), (352, 905), (395, 925), (395, 965), (345, 992), (300, 985), (262, 960), (243, 920), (252, 888)]]
ucgen = lambda P: [[int(np.argmin([math.dist(p, q) for q in P])) for p in t.exterior.coords[:3]] for t in cokgen(shapely.constrained_delaunay_triangles(shapely.Polygon(P)))]
# bloklar arasındaki camlı geçitler: uçları elle
for ax, az, bx, bz, en in [(-2382.9, -282.9, -2347.4, -299.7, 8), (-2367.4, -254.6, -2344, -265.7, 6)]:
    l = math.hypot(bx - ax, bz - az); ekle('t', (ax + bx) / 2, (az + bz) / 2, l, en * O, (bx - ax) / l, (bz - az) / l)
for p in peron:
    x, z, a, b, ux, uz = dik(p)
    if p.area > 8 and KUTU.contains(p): ekle('p', x, z, a, b, ux, uz)
for r in ALT:
    if r['class'] == 'bus_stop' and KUTU.contains(r['g']):
        g = min((g for q, g in YOLU), key=lambda g: g.distance(r['g'])); d = g.project(r['g']); a, b = g.interpolate(max(0, d - 1)), g.interpolate(d + 1); l = math.hypot(b.x - a.x, b.y - a.y); c = g.interpolate(d); ux, uz = (b.x - a.x) / l, (b.y - a.y) / l; s = 1 if (r['g'].x - c.x) * -uz + (r['g'].y - c.y) * ux > 0 else -1
        ekle('d', c.x - uz * s * 4.1, c.y + ux * s * 4.1, 5.5, 1.8, -ux * s, -uz * s)  # yüzü caddeye bakar
# yatlar: kıyıya kıçtan bağlı, dik sıra. [x, z, yön (binde bir), boy (metre), tür]
rs = np.random.default_rng(7); YAT = []; kb = [q for q in cizgi(linemerge(SU.boundary.intersection(KUTU.buffer(-6))) if SU.boundary.intersection(KUTU).geom_type != 'LineString' else SU.boundary)]; kb = max(kb, key=lambda q: q.length)
d = 0; sk = shapely.STRtree([shapely.Point(0, 0)]); yer = []
while d < kb.length - 3:
    p = kb.interpolate(d); a, b = kb.interpolate(max(0, d - 4)), kb.interpolate(min(kb.length, d + 4)); l = math.hypot(b.x - a.x, b.y - a.y) or 1; nx, nz = -(b.y - a.y) / l, (b.x - a.x) / l
    if not SU.contains(shapely.Point(p.x + nx * 3, p.y + nz * 3)): nx, nz = -nx, -nz
    boy = float(rs.choice([9, 11, 13, 16, 20], p=[.26, .3, .22, .14, .08])); en = boy * .30 + 1.1; d += en * O / 2 + .35
    ok = -2432 < p.x < -2232 and rs.random() < (.93 if p.x < -2296 else .55); u = (boy / 2 + 1.6) * O; c = (p.x + nx * u, p.y + nz * u); g = shapely.LineString([(p.x + nx * 1.2, p.y + nz * 1.2), (p.x + nx * boy * O, p.y + nz * boy * O)]).buffer(en * O * .42, cap_style='flat')
    if ok and SU.contains(g) and not any(g.intersects(q) for q in yer[-4:]): yer.append(g); YAT.append([round(c[0], 1), round(c[1], 1), round(math.atan2(-nz, nx) * 1000 + float(rs.normal(0, 28))), int(boy), int(rs.integers(0, 90))])
    d += en * O / 2
if __name__ == '__main__':
    cik = sys.argv[2] if len(sys.argv) > 2 else os.path.join(B, '..', '..', '..', 'bogaz'); j = dict(b=[X0, Z0, X1, Z1], k=KAT); t = json.dumps(j, separators=(',', ':')); open(os.path.join(cik, 'cibali.json'), 'w').write(t)
    v = dict(s=SER, y=YAPI, bos=BOS, spor=SPOR, sporU=ucgen(SPOR), aci=ACI, aciU=ucgen(ACI), yat=YAT)
    open(os.path.join(sys.argv[2] if len(sys.argv) > 2 else os.path.join(B, '..', 'k'), '09la-cibali-veri.js'), 'w').write("// Bu dosyayı veri/cibali.py yazar, elle değiştirilmez. s: tek yönlü caddeler [2 cadde, 1 kavşak kolu · 3 Atatürk Köprüsü ve Bulvarı], y: yapılar [tür, x, z, en, boy, dönüş], yat: [x, z, yön, boy, renk]\nconst CIB_V = " + json.dumps(v, separators=(',', ':'), ensure_ascii=False) + ';\n')
    import gzip; print('boya', len(KAT), 'kat', len(t) // 1024, 'KB', len(gzip.compress(t.encode())) // 1024, 'KB gz · şerit', len(SER), [round(shapely.LineString(np.array(s[1]).reshape(-1, 2)).length) for s in SER], '· geçit', len(GC), 'ada', len(ada), 'peron', len(peron), 'kulübe', sum(q[0] == 'k' for q in YAPI), 'yapı', len(YAPI), 'yat', len(YAT), 'veri', len(json.dumps(v, separators=(',', ':'))) // 1024, 'KB')
