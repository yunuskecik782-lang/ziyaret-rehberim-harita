#!/usr/bin/env python3
# Açılıştaki İstanbul silüeti: python3 kaynak/bogaz/arayuz/ufuk.py → arayuz/ufuk.svg (yap.py gövdeye koyar)
# Çizim elle kuruludur; hiçbir görselden kopyalanmaz. Birim: 1 = yaklaşık bir piksel (1680 genişlikte), y yukarı doğru, 0 = su.
import math, os, random
W, SU = 1800, 190
R = random.Random(7)
n = lambda v: ('%.1f' % v).rstrip('0').rstrip('.').replace('-0.', '-.').lstrip('0') or '0'
def yol(P, kapa=False):
    s = ''
    for q in P:
        k, a = (q[0], q[1:]) if isinstance(q[0], str) else ('L', q)
        s += k + ' '.join(n(v if i % 2 == 0 else SU - v) for i, v in enumerate(a))
    return 'M' + s[1:] + ('Z' if kapa else '')
ONDE, INCE, ISIK, SUDA = [], [], [], []
tepe = lambda x: 4 + 20 * math.exp(-((x - 60) / 90) ** 2) + 26 * math.exp(-((x - 832) / 78) ** 2) + 36 * math.exp(-((x - 1112) / 88) ** 2) + 27 * math.exp(-((x - 1270) / 60) ** 2) + 21 * math.exp(-((x - 1385) / 74) ** 2)

def minare(x, y, h, s=1.0):  # gövde, tek ya da çift şerefe, külah, alem
    w = 1.9 * s; P = [(x - w * 1.5, y - 14), (x - w * 1.5, y + h * .16), (x - w, y + h * .2)]
    S = [.52, .70] if h > 62 else [.62]
    for q in S: P += [(x - w, y + h * q), (x - w * 2, y + h * q + 1.6), (x - w * 2, y + h * q + 3), (x - w * .86, y + h * q + 3)]
    P += [(x - w * .9, y + h * .82), (x, y + h), (x, y + h + 4 * s), (x, y + h)]
    return P + [(2 * x - a, b) for a, b in reversed(P[:-3])]
def kubbe(x, y, r, dik=.92, al=3):  # y: kasnağın üstü
    return [(x - r, y), ('C', x - r, y + r * dik * .62, x - r * .5, y + r * dik, x, y + r * dik), (x, y + r * dik + al), (x, y + r * dik), ('C', x + r * .5, y + r * dik, x + r, y + r * dik * .62, x + r, y)]
def cami(x, y, s, minareler, yan=2):
    for d, h in minareler:
        if d < 0 or True: ONDE.append((0, minare(x + d * s, y, h * s, s)))
    g = 25 * s; P = [(x - g * 1.75, y - 3), (x - g * 1.75, y + 13 * s)]
    # yan kubbecikler, yarım kubbe, kasnak, ana kubbe
    L = [(x - g * 1.5, y + 13 * s, 5 * s)]
    P += kubbe(x - g * 1.46, y + 13 * s, 6 * s, .8, 1.5) + [(x - g * 1.16, y + 13 * s), (x - g * 1.16, y + 20 * s)]
    P += [('C', x - g * 1.16, y + 28 * s, x - g * .92, y + 33 * s, x - g * .72, y + 34 * s), (x - g * .72, y + 38 * s)]
    P += kubbe(x, y + 38 * s, g * .72, .94, 5 * s)
    P += [(x + g * .72, y + 34 * s), ('C', x + g * .92, y + 33 * s, x + g * 1.16, y + 28 * s, x + g * 1.16, y + 20 * s), (x + g * 1.16, y + 13 * s)]
    P += kubbe(x + g * 1.46, y + 13 * s, 6 * s, .8, 1.5) + [(x + g * 1.75, y + 13 * s), (x + g * 1.75, y - 3)]
    ONDE.append((1, P)); INCE.append([(x - g * .72, y + 38 * s), (x + g * .72, y + 38 * s)]); INCE.append([(x - g * 1.16, y + 20 * s), (x + g * 1.16, y + 20 * s)])
    for i in range(7): ISIK.append((x + (i - 3) * g * .2, y + 41 * s))
    for i in range(9): ISIK.append((x + (i - 4) * g * .27, y + 16.5 * s)) 
    for i in range(11): ISIK.append((x + (i - 5) * g * .3, y + 7 * s))
def evler(x0, x1, en=(9, 19), boy=(9, 22), yer=None, isik=.34, k=0):
    yer = yer or tepe; x = x0; P = [(x0, 0)]
    while x < x1:
        w = min(R.uniform(*en), x1 - x + 1); h = R.uniform(*boy); y = yer(x + w / 2); t = R.random()
        P += [(x, y + h)]
        if t < .34: P += [(x - 1, y + h), (x + w / 2, y + h + w * .24), (x + w + 1, y + h)]
        elif t < .66: P += [(x - 1, y + h), (x + w * .24, y + h + w * .2), (x + w * .76, y + h + w * .2), (x + w + 1, y + h)]
        elif t < .8: P += [(x + w * .3, y + h), (x + w * .3, y + h + 3), (x + w * .5, y + h + 3), (x + w * .5, y + h)]
        P += [(x + w, y + h)]
        for i in range(1, int(w / 4.2)):
            for j in range(1, int((h + y * .5) / 5)):
                if R.random() < isik: ISIK.append((x + i * w / int(w / 4.2), y + h - j * 5 + 1))
        x += w
    P += [(x1, 0)]; ONDE.append((k, P))

# ── En arkada iki yakanın sırtları
SIRT = [(-20, 0), (-20, 40)] + [(x, 10 + 26 * math.exp(-((x - 40) / 170) ** 2) + 20 * math.exp(-((x - 700) / 120) ** 2) + 24 * math.exp(-((x - 900) / 150) ** 2) + 7 * math.sin(x * .021) * math.sin(x * .0073) + 3 * math.sin(x * .061)) for x in range(0, 1020, 20)] + [('Q', 1060, 4, 1090, 0)]
# ── Rumeli Hisarı: üç büyük burç ve yokuşu tırmanan mazgallı sur
def burc(x, y, r, h):
    P = [(x - r, y - 6), (x - r * .94, y + h), (x - r * 1.12, y + h + 2)]; m = 5
    for i in range(m): a = x - r * 1.12 + i * 2.24 * r / m; P += [(a, y + h + 6), (a + 1.3 * r / m, y + h + 6), (a + 1.3 * r / m, y + h + 3), (a + 2.24 * r / m, y + h + 3)]
    P += [(x + r * 1.12, y + h + 2), (x + r * .94, y + h), (x + r, y - 6)]; ONDE.append((1, P))
    for i in range(3): INCE.append([(x - r * .3 + i * r * .3, y + h * (.4 + .18 * i)), (x - r * .3 + i * r * .3, y + h * (.4 + .18 * i) + 3.4)])
def sur(x0, y0, x1, y1, h):
    N = int((x1 - x0) / 5.4); P = [(x0, y0 - 6)]
    for i in range(N): a = x0 + (x1 - x0) * i / N; b = x0 + (x1 - x0) * (i + .56) / N; c = x0 + (x1 - x0) * (i + 1) / N; y = y0 + (y1 - y0) * i / N + h; P += [(a, y + 3), (b, y + 3), (b, y), (c, y)]
    ONDE.append((1, P + [(x1, y1 - 6)]))
ONDE.append((0, [(-20, 0), (-20, 34), ('C', 20, 46, 70, 44, 110, 26), ('C', 140, 14, 170, 8, 205, 3), (205, 0)]))
sur(18, 24, 64, 34, 11); sur(64, 34, 112, 13, 10); sur(112, 9, 168, 4, 9)
burc(18, 20, 12, 34); burc(74, 30, 13, 36); burc(118, 8, 13, 40); burc(168, 3, 6, 15)

# ── 15 Temmuz Şehitler Köprüsü
A, B, UST, DOS = 262, 604, 128, 45
for x in (A, B):
    ONDE.append((2, [(x - 5.4, 0), (x - 3.2, UST), (x + 3.2, UST), (x + 5.4, 0)]))
    for y in (30, 74, 112): INCE.append([(x - 4, y), (x + 4, y)])
kablo = lambda x: DOS + 7 + (UST - DOS - 7) * ((x - (A + B) / 2) / ((B - A) / 2)) ** 2
gov = lambda x: DOS + 5 * (1 - ((x - (A + B) / 2) / 250) ** 2)
P = [(A, UST)] + [(A + (B - A) * i / 26, kablo(A + (B - A) * i / 26)) for i in range(1, 27)]
KOPRU = [[(A - 80, gov(A - 80)), (A, UST)], P, [(B, UST), (B + 76, gov(B + 76))], [(A - 96, gov(A - 96)), ('Q', (A + B) / 2, DOS + 13, B + 82, gov(B + 82))], [(A - 96, gov(A - 96) - 3), ('Q', (A + B) / 2, DOS + 10, B + 82, gov(B + 82) - 3)]]
for i in range(1, 44): x = A + (B - A) * i / 44; INCE.append([(x, kablo(x)), (x, gov(x) + 1)])
for i in range(1, 28): ISIK.append((A + (B - A) * i / 28, gov(A + (B - A) * i / 28) + 2.5))

# ── Ortaköy, Dolmabahçe, Galata
evler(640, 742, boy=(8, 15)); evler(742, 930, boy=(8, 17)); evler(772, 900, en=(8, 15), boy=(3, 9), yer=lambda x: tepe(x) + 9)
def ortakoy(x, y):
    for d in (-13, 13): ONDE.append((2, minare(x + d, y, 46, .82)))
    P = [(x - 11, y - 4), (x - 11, y + 17), (x - 9.5, y + 17), (x - 9.5, y + 20)] + kubbe(x, y + 20, 9.5, .86, 3) + [(x + 9.5, y + 17), (x + 11, y + 17), (x + 11, y - 4)]; ONDE.append((2, P))
    for i in range(3): INCE.append([(x - 6.4 + i * 5, y + 3), (x - 6.4 + i * 5, y + 9), ('Q', x - 5 + i * 5, y + 12.5, x - 3.6 + i * 5, y + 9), (x - 3.6 + i * 5, y + 3)])
ortakoy(664, 4)
x, y = 722, 4  # Dolmabahçe Saat Kulesi: dört kat, yukarı doğru daralır
ONDE.append((2, [(x - 6, y - 4), (x - 6, y + 12), (x - 7, y + 12), (x - 7, y + 14), (x - 4.6, y + 14), (x - 4.6, y + 27), (x - 5.6, y + 27), (x - 5.6, y + 29), (x - 3.6, y + 29), (x - 3.6, y + 40), (x - 4.4, y + 40), (x - 4.4, y + 42), ('Q', x - 2.6, y + 47, x, y + 49), (x, y + 55), (x, y + 49), ('Q', x + 2.6, y + 47, x + 4.4, y + 42), (x + 4.4, y + 40), (x + 3.6, y + 40), (x + 3.6, y + 29), (x + 5.6, y + 29), (x + 5.6, y + 27), (x + 4.6, y + 27), (x + 4.6, y + 14), (x + 7, y + 14), (x + 7, y + 12), (x + 6, y + 12), (x + 6, y - 4)]))
INCE.append([(x - 2, y + 34.5), ('C', x - 2, y + 37.2, x + 2, y + 37.2, x + 2, y + 34.5), ('C', x + 2, y + 31.8, x - 2, y + 31.8, x - 2, y + 34.5)])
x, y = 832, tepe(832) + 4  # Galata Kulesi
ONDE.append((2, [(x - 14, y - 12), (x - 13, y + 47), (x - 15.4, y + 49), (x - 15.4, y + 52.5), (x - 12.4, y + 52.5), (x - 12.4, y + 61), (x - 14.6, y + 62), (x - 14.6, y + 65), (x - 11.6, y + 65), (x - 11.6, y + 69), (x - 13, y + 69), (x, y + 99), (x, y + 107), (x, y + 99), (x + 13, y + 69), (x + 11.6, y + 69), (x + 11.6, y + 65), (x + 14.6, y + 65), (x + 14.6, y + 62), (x + 12.4, y + 61), (x + 12.4, y + 52.5), (x + 15.4, y + 52.5), (x + 15.4, y + 49), (x + 13, y + 47), (x + 14, y - 12)]))
for i in range(5): a = x - 9.6 + i * 4.8; INCE.append([(a - 1.3, y + 54), (a - 1.3, y + 57.5), ('Q', a, y + 60, a + 1.3, y + 57.5), (a + 1.3, y + 54)]); ISIK.append((a, y + 56)); ISIK.append((a, y + 67))
for j, h in enumerate((8, 20, 32, 42)):
    for i in range(2 + j % 2): a = x + (i - (1 + j % 2) / 2) * 9; INCE.append([(a, y + h), (a, y + h + 4)])
# Galata Köprüsü: alçak, ortası açık
ONDE.append((1, [(924, 0), (924, 9), (1016, 9), (1016, 0)])); INCE.append([(924, 11.5), (1016, 11.5)])
for i in range(9): a = 930 + i * 9; INCE.append([(a, 0), (a, 5), (a + 6, 5), (a + 6, 0)]) if i != 4 else None
for i in range(12): ISIK.append((928 + i * 7.6, 13))

# ── Suriçi: Süleymaniye, Bozdoğan Kemeri, Beyazıt Kulesi, Ayasofya, Topkapı
evler(1010, 1470, boy=(5, 14))
y = tepe(1112) + 8; cami(1112, y, 1.12, [(-52, 72), (52, 72), (-37, 58), (37, 58)])
# kemer: iki sıra göz
x0, x1, y = 1186, 1254, 31
ONDE.append((2, [(x0, y - 14), (x0, y + 22), (x1, y + 22), (x1, y - 8)])); INCE.append([(x0, y + 11.5), (x1, y + 11.5)])
for i in range(8):
    a = x0 + 4.2 + i * 8.5
    for b, h in ((y - 5, 9), (y + 13, 3.4)): INCE.append([(a - 2.5, b), (a - 2.5, b + h), ('Q', a, b + h + 3.8, a + 2.5, b + h), (a + 2.5, b)])
x, y = 1277, tepe(1277) + 6  # Beyazıt Kulesi
ONDE.append((2, [(x - 5, y - 8), (x - 3.4, y + 46), (x - 6, y + 48.5), (x - 6, y + 52), (x - 4.4, y + 52), (x - 4.4, y + 57), (x - 5.4, y + 57), (x - 5.4, y + 59), (x - 3.4, y + 59), (x - 3.4, y + 63), (x - 2, y + 66), (x, y + 74), (x + 2, y + 66), (x + 3.4, y + 63), (x + 3.4, y + 59), (x + 5.4, y + 59), (x + 5.4, y + 57), (x + 4.4, y + 57), (x + 4.4, y + 52), (x + 6, y + 52), (x + 6, y + 48.5), (x + 3.4, y + 46), (x + 5, y - 8)]))
for h in (54.5, 61): ISIK += [(x - 2, y + h), (x + 2, y + h)]
# Ayasofya: basık büyük kubbe, payandalar, dört ayrı minare
x, y = 1368, tepe(1368) + 5
for d, h, s in ((-47, 62, 1.25), (-34, 60, 1.1), (35, 60, 1.1), (48, 64, .95)): ONDE.append((1, minare(x + d, y - 4, h, s)))
ONDE.append((2, [(x - 42, y - 6), (x - 42, y + 12), (x - 33, y + 12), (x - 33, y + 23), (x - 29, y + 27), (x - 25, y + 27), (x - 25, y + 35), (x - 21, y + 35), (x - 21, y + 39), ('C', x - 20, y + 49, x - 10, y + 54, x, y + 54), (x, y + 60), (x, y + 54), ('C', x + 10, y + 54, x + 20, y + 49, x + 21, y + 39), (x + 21, y + 35), (x + 25, y + 35), (x + 25, y + 27), (x + 29, y + 27), (x + 33, y + 23), (x + 33, y + 12), (x + 42, y + 12), (x + 42, y - 6)]))
INCE += [[(x - 21, y + 39), (x + 21, y + 39)], [(x - 17, y + 12), (x - 17, y + 24), ('Q', x, y + 37, x + 17, y + 24), (x + 17, y + 12)]]
for i in range(11): ISIK.append((x + (i - 5) * 3.8, y + 41.4))
for i in range(6): ISIK.append((x + (i - 2.5) * 4.6, y + 19)); ISIK.append((x + (i - 2.5) * 11, y + 6))
x, y = 1448, tepe(1448) + 9  # Topkapı: Adalet Kulesi
ONDE.append((2, [(x - 5.4, y - 9), (x - 5.4, y + 26), (x - 6.6, y + 26), (x - 6.6, y + 28), (x - 5, y + 28), (x - 5, y + 36), (x - 6, y + 36), (x, y + 56), (x, y + 60), (x, y + 56), (x + 6, y + 36), (x + 5, y + 36), (x + 5, y + 28), (x + 6.6, y + 28), (x + 6.6, y + 26), (x + 5.4, y + 26), (x + 5.4, y - 9)]))
for i in (-1, 0, 1): INCE.append([(x + i * 3 - .8, y + 29), (x + i * 3 - .8, y + 33), (x + i * 3 + .8, y + 33), (x + i * 3 + .8, y + 29)]); ISIK.append((x + i * 3, y + 31))

# ── Anadolu yakası: Çamlıca Kulesi
ONDE.append((0, [(1622, 0), (1622, 4), ('C', 1654, 12, 1676, 40, 1722, 41), ('C', 1762, 41, 1784, 28, 1830, 24), (1830, 0)]))
evler(1636, 1820, en=(8, 15), boy=(3, 8), yer=lambda x: 2 + 6 * math.exp(-((x - 1730) / 60) ** 2), k=1, isik=.2)
x, y = 1724, 40
ONDE.append((0, [(x - 4.6, y - 4), ('C', x - 2.6, y + 14, x - 2.4, y + 26, x - 4, y + 34), ('C', x - 8.4, y + 42, x - 9.4, y + 50, x - 8, y + 58), ('C', x - 6.2, y + 66, x - 2.6, y + 70, x - 2, y + 78), (x - 1, y + 82), (x, y + 122), (x + 1, y + 82), (x + 2, y + 78), ('C', x + 3.4, y + 72, x + 7.6, y + 68, x + 8.8, y + 60), ('C', x + 9.8, y + 52, x + 7.4, y + 44, x + 4, y + 36), ('C', x + 2.2, y + 28, x + 2.6, y + 14, x + 4.6, y - 4)]))
for h in (46, 51, 56, 61): INCE.append([(x - 7.4, y + h), (x + 7.8, y + h + 1)]); ISIK += [(x - 4, y + h + 2), (x + 1, y + h + 2), (x + 5, y + h + 2)]

# ── Suda: Kız Kulesi, vapur, yelkenli
x, y, i0, j0, o0 = 0, 0, len(INCE), len(ISIK), len(ONDE)
ONDE.append((3, [(x - 27, -1), (x - 25, 4), (x - 19, 5.5), (x - 18, 8), (x - 16, 8), (x - 16, 22), (x - 17.4, 22), (x - 14, 27), (x - 7.4, 27.6), (x - 7.4, 45), (x - 9, 46.4), (x - 9, 49), (x - 6.6, 49), (x - 6.6, 58), (x - 7.8, 58.6), (x - 7.8, 60.6), (x - 5.6, 60.6), ('C', x - 5.6, 67, x - 3, 70, x - 2, 71), (x - 2, 75), (x, 79), (x, 92), (x, 79), (x + 2, 75), (x + 2, 71), ('C', x + 3, 70, x + 5.6, 67, x + 5.6, 60.6), (x + 7.8, 60.6), (x + 7.8, 58.6), (x + 6.6, 58), (x + 6.6, 49), (x + 9, 49), (x + 9, 46.4), (x + 7.4, 45), (x + 7.4, 27.6), (x + 14, 27), (x + 17.4, 22), (x + 16, 22), (x + 16, 8), (x + 20, 8), (x + 22, 5), (x + 27, 3.6), (x + 29, -1)]))
for a in (-3.4, 0, 3.4): INCE.append([(x + a - 1, 50.5), (x + a - 1, 54), ('Q', x + a, 56.6, x + a + 1, 54), (x + a + 1, 50.5)]); ISIK.append((x + a, 52.4))
for a in (-11, -5.5, 0, 5.5, 11): INCE.append([(x + a - 1.2, 11), (x + a - 1.2, 16), (x + a + 1.2, 16), (x + a + 1.2, 11), (x + a - 1.2, 11)]); ISIK.append((x + a, 13.6))
INCE += [[(x - 7.4, 36), (x + 7.4, 36)], [(x, 92), (x + 7, 90.5), (x + 7, 86.5), (x, 88)]]; ISIK += [(x - 3, 40), (x + 3, 40), (x, 63.5)]
b7 = lambda P: [(q[0], *[1556 + v * 1.3 if i % 2 == 0 else v * 1.3 for i, v in enumerate(q[1:])]) if isinstance(q[0], str) else (1556 + q[0] * 1.3, q[1] * 1.3) for q in P]
INCE[i0:] = [b7(p) for p in INCE[i0:]]; ISIK[j0:] = b7(ISIK[j0:]); ONDE[o0:] = [(k, b7(p)) for k, p in ONDE[o0:]]
def vapur(x, s=1):
    f = lambda L: [(x + a * s, b * s) for a, b in L]
    ONDE.append((3, f([(-43, 0), (-46, 7), (-40, 8), (-37, 8), (-37, 14), (-33, 14), (-33, 20), (-14, 20), (-13, 25), (-10, 25), (-9.4, 33), (-3.4, 33), (-3, 25), (12, 25), (12, 20.4), (31, 20), (33, 14), (38, 14), (38, 8), (44, 8.4), (47, 7.6), (42, 0)])))
    INCE.append(f([(-40, 8), (44, 8)])); INCE.append(f([(-37, 14), (38, 14)])); INCE.append(f([(-9.6, 30), (-3.4, 30)])); INCE.append(f([(24, 20), (24, 34)])); INCE.append(f([(-28, 20), (-28, 30)]))
    for i in range(15): ISIK.append((x + (-33 + i * 4.8) * s, 11 * s))
    for i in range(12): ISIK.append((x + (-29 + i * 5) * s, 17 * s))
vapur(436, 1.06)
def yelkenli(x, s):
    ONDE.append((3, [(x - 9 * s, 3 * s), (x - 7 * s, 0), (x + 7 * s, 0), (x + 10 * s, 3.6 * s)])); ONDE.append((3, [(x, 4 * s), (x, 27 * s), ('Q', x + 9 * s, 14 * s, x + 9.6 * s, 5 * s)])); ONDE.append((3, [(x - 1.4 * s, 5 * s), (x - 1.4 * s, 24 * s), ('Q', x - 7 * s, 12 * s, x - 8 * s, 5 * s)]))
yelkenli(530, .7); yelkenli(770, .8); yelkenli(1500, .62)

for _ in range(46):  # suda ışık kırıntıları
    x = R.uniform(0, W); d = R.uniform(8, 66); SUDA.append((x, -d, R.uniform(4, 15) * (1 + d / 60)))

ONDE = [p for _, p in sorted(ONDE, key=lambda q: q[0])]
birlesik = ''.join(yol(p) for p in INCE); isik = ''.join('M%s %sh0' % (n(a), n(SU - b)) for a, b in ISIK if 0 < a < W)
s = f'''<svg class="ufuk" viewBox="0 0 {W} 270" aria-hidden="true"><defs><linearGradient id="uD" x1="0" y1="50" x2="0" y2="{SU}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#14304f"/><stop offset=".62" stop-color="#091527"/><stop offset="1" stop-color="#050a14"/></linearGradient><linearGradient id="uY" x1="0" y1="{SU}" x2="0" y2="262" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="uM" maskUnits="userSpaceOnUse" x="0" y="{SU}" width="{W}" height="80"><path fill="url(#uY)" d="M0 {SU}h{W}v80h-{W}z"/></mask><clipPath id="uC"><path d="M0-60h{W}v{SU + 60}h-{W}z"/></clipPath>
<g id="uS" clip-path="url(#uC)"><path d="{yol(SIRT)}" fill="#070f1d" stroke="#5f8fc4" stroke-width=".8" stroke-opacity=".5"/><g fill="none" stroke="#9fd0ff" stroke-width="1.1" stroke-linejoin="round">{''.join(f'<path d="{yol(p)}"/>' for p in KOPRU)}</g><g fill="url(#uD)" stroke="#bfe2ff" stroke-width="1.15" stroke-linejoin="round">{''.join(f'<path d="{yol(p)}"/>' for p in ONDE)}</g><path fill="none" stroke="#8fc4f5" stroke-width=".7" stroke-opacity=".62" d="{birlesik}"/><path class="uP" fill="none" stroke="#ffd9a3" stroke-width="1.7" stroke-linecap="round" d="{isik}"/></g></defs>
<g mask="url(#uM)"><use href="#uS" transform="translate(0 {SU * 1.62:g}) scale(1 -.62)"/></g><path class="uK" fill="none" stroke="#7fc0ff" stroke-width="1" stroke-linecap="round" d="{''.join('M%s %sh%s' % (n(a), n(SU - b), n(c)) for a, b, c in SUDA)}"/><use href="#uS"/><path class="uH" fill="none" stroke="#bfe6ff" stroke-width="1" d="M0 {SU}H{W}"/></svg>
'''
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ufuk.svg'), 'w', encoding='utf-8').write(s); print(len(s), 'bayt')
