#!/usr/bin/env python3
# Tanıtım filminin kurgusu: python3 kaynak/bogaz/deneme/film-kurgu.py /karelerin/klasörü [çıktı klasörü, yazılmazsa onizleme/]
# Kareler film.js ile çizilir (<çekim>-<sıra>.jpg). Çekimler 0,6 saniyelik erimelerle birleşir; son çekim ilk çekimin başına erir, film dikişsiz döner.
# Çıktı: seyir-film-2k.mp4 (HEVC 10 bit, 2560), seyir-film.mp4 (H.264, 1920), seyir-film-k.mp4 (H.264, 960 × 1200, telefon), ikisinin AV1 hâli (-av), seyir-film-{640,1280,2560}.webp (ilk kare)
import glob, os, subprocess, sys
from PIL import Image

K = sys.argv[1]
C = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', 'onizleme')
SIRA, ERIME, FPS = ['halic', 'kiz', 'yarimada', 'ortakoy', 'galata', 'donus'], 18, 30
L = [sorted(glob.glob(f'{K}/{a}-*.jpg')) for a in SIRA]
ac = lambda f: Image.open(f).convert('RGB')
yum = lambda t: t * t * (3 - 2 * t)


def kareler():
    for n, s in enumerate(L):
        sonraki = L[(n + 1) % len(L)]
        for i in range(ERIME, len(s)):
            j = i - (len(s) - ERIME)
            a = ac(s[i])
            t, a = dik(SIRA[n], i, len(s), a), genis(SIRA[n], i, len(s), a)
            if j >= 0:
                b, m = ac(sonraki[j]), yum((j + 1) / (ERIME + 1))
                ad = SIRA[(n + 1) % len(L)]
                t = Image.blend(t, dik(ad, j, len(sonraki), b), m)
                a = Image.blend(a, genis(ad, j, len(sonraki), b), m)
            yield a, t


bas, b = 0, []
for a, s in zip(SIRA, L):
    b.append((a, round((bas + (0 if a == SIRA[0] else ERIME * .5)) / FPS, 2)))
    bas += len(s) - ERIME
print('kare', bas, 'süre', bas / FPS, 'bölümler', b)
W, H = ac(L[0][0]).size
RENK = "format=gbrp16le,curves=master='0/0.012 0.25/0.262 0.6/0.635 1/1',hue=s=1.05,scale=out_color_matrix=bt709:out_range=tv"
ISARET = ['-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', '-an']
suz = f"[0:v]{RENK},format=yuv444p16le,split=2[a][b];[a]scale='min(2560,iw)':-2:flags=lanczos,format=yuv420p10le[x];[b]scale=1920:-2:flags=lanczos,format=yuv420p[y]"
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-filter_complex', suz,
    '-map', '[x]', '-c:v', 'libx265', '-preset', 'medium', '-crf', '28', '-tag:v', 'hvc1', '-x265-params', 'log-level=error:keyint=60:vbv-maxrate=3600:vbv-bufsize=4500', *ISARET, f'{C}/seyir-film-2k.mp4',
    '-map', '[y]', '-c:v', 'libx264', '-preset', 'slow', '-crf', '27', '-maxrate', '3600k', '-bufsize', '4500k', '-aq-mode', '3', '-aq-strength', '1.2', '-g', '60', *ISARET, f'{C}/seyir-film.mp4'], stdin=subprocess.PIPE)
# Telefonun filmi ayrı kadrajdır: 4:5 dik pencere her sahnede asıl konuyu izler. Sahne: [(sahnenin oranı, pencerenin ortası)]
KADRAJ = {'halic': [(0, .52), (.3, .46), (.55, .46), (.85, .6), (1, .6)], 'kiz': [(0, .56)], 'yarimada': [(0, .52)], 'ortakoy': [(0, .44)], 'galata': [(0, .53)], 'donus': [(0, .57)]}
KW = round(H * .8 / 2) * 2


def dik(ad, i, n, im):
    k, t = KADRAJ[ad], i / (n - 1)
    m = k[-1][1]
    for (a, x), (b, y) in zip(k, k[1:]):
        if a <= t <= b:
            u = (t - a) / (b - a)
            m = x + (y - x) * u * u * (3 - 2 * u)
            break
    x0 = min(max(m * W - KW / 2, 0), W - KW)
    return im.transform((KW, H), Image.AFFINE, (1, 0, x0, 0, 1, 0), Image.BICUBIC)


def genis(ad, i, n, im):
    # Bilgisayarda martı, soldaki yazı kartının arkasında kalmasın: Haliç sahnesi biraz yakın ve sola yaslı kesilir, sonda ortaya döner
    if ad != 'halic':
        return im
    w, h = W / 1.13, H / 1.13
    x0 = (W - w) * .6 * yum(min(max((i / (n - 1) - .6) / .3, 0), 1))
    return im.resize((W, H), Image.LANCZOS, box=(x0, H - h, x0 + w, H))


tel = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{KW}x{H}', '-r', str(FPS), '-i', '-',
    '-vf', f"{RENK},format=yuv444p16le,scale=960:-2:flags=lanczos,format=yuv420p", '-c:v', 'libx264', '-preset', 'slow', '-crf', '28', '-aq-mode', '3', '-aq-strength', '1.2', '-g', '60', *ISARET, f'{C}/seyir-film-k.mp4'], stdin=subprocess.PIPE)
for im, telefon in kareler():
    ff.stdin.write(im.tobytes())
    tel.stdin.write(telefon.tobytes())
for f in (ff, tel):
    f.stdin.close()
    assert f.wait() == 0
# AV1 sürümleri yarı ağırlıktadır; site bunu yalnızca rahat açan tarayıcıya verir (site/build.js, FILM_BAS)
for kay, cik, crf, ol in ((f'{C}/seyir-film-2k.mp4', 'seyir-film-av', 38, ['-vf', 'scale=1920:-2:flags=lanczos']), (f'{C}/seyir-film-k.mp4', 'seyir-film-k-av', 40, [])):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', kay, *ol, '-c:v', 'libsvtav1', '-preset', '6', '-crf', str(crf), '-g', '60', '-svtav1-params', 'tune=0', *ISARET, f'{C}/{cik}.mp4'], check=True)
ilk = f'{C}/seyir-film-ilk.png'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{C}/seyir-film-2k.mp4', '-frames:v', '1', ilk], check=True)
im = ac(ilk)
for w in (640, 1280, 2560):
    im.resize((w, round(w * im.height / im.width)), Image.LANCZOS).save(f'{C}/seyir-film-{w}.webp', quality=84, method=6)
os.remove(ilk)
