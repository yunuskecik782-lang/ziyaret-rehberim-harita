#!/usr/bin/env python3
# Cibali'deki yapının (k/09lb-cibali-yapi.js) çevresini zemin boyasına ekler: kırmızı kaldırım, bahçe, park yeri, bordür.
# cibali.py'den sonra çalışır; yeniden çalıştırılırsa kendi eklediğini silip yeniden yazar. Ölçüler yapının yerel metresi.
import json, math, os
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', 'bogaz', 'cibali.json'); j = json.load(open(D)); x0, z0 = j['b'][:2]
if j.pop('ek', 0): j['k'] = j['k'][:j.pop('ilk')]
def yer(a, b): c, s = math.cos(.486), math.sin(.486); return -2414 + (a * c + b * s) * .62, -289 + (b * c - a * s) * .62
def halka(P):
    Q = [(round((x - x0) * 10), round((z - z0) * 10)) for x, z in (yer(*p) for p in P)]; o = [*Q[0]]
    for a, b in zip(Q, Q[1:]): o += [b[0] - a[0], b[1] - a[1]]
    return o
KALD, CIM, ASF, KENAR = 16, 2, 12, 8
ada = [(-12.9, -13.6), (-14.9, -6), (-16.6, 1.8), (-14.9, 9.4), (-13.7, 13.9), (11.3, 13.9), (13.2, 5), (14.6, -4), (15.4, -12.4), (16.4, -19.6), (-1.6, -18.6), (-7.5, -15)]
bahce = [(-12.3, -13.2), (-14.5, -5.6), (-13.9, -5.2), (-7.6, -11.9), (-7.8, -14.3)]; cali = [(10.2, 10.2), (12.1, 10.2), (12.7, -4.6), (13.8, -12.2), (10.2, -12.2)]; park = [(-1.4, -12.6), (13.9, -12.6), (15.4, -19.2), (-1.4, -18.4)]
j['ilk'] = len(j['k']); j['k'] += [[KALD, 0, 0, [[halka(ada)]]], [CIM, 0, 0, [[halka(bahce)], [halka(cali)]]], [ASF, 0, 0, [[halka(park)]]], [KENAR, .24, 0, [halka(ada[:10])]]]; j['ek'] = 1
open(D, 'w').write(json.dumps(j, separators=(',', ':'))); print(len(j['k']), 'kat')
