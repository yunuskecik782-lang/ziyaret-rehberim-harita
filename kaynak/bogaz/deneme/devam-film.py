#!/usr/bin/env python3
# Ana sayfadaki filmin devamı: python3 devam-film.py /kareler /ilk-film [çıktı klasörü, yazılmazsa onizleme/] [--dene [--gecis] | --kare]
# İlk film (Haliç … gün batımı; /ilk-film/seyir-film-2k.mp4 ve seyir-film-k.mp4) bulutun içinden ikinci filme (gecisli-film.py, k1 … k9) bağlanır; sonu yeniden Haliç'e erir, film dikişsiz döner.
# Çıktı film-kurgu.py ile aynı beş dosya ve üç resim, bir de site/film.json (deneme klasöründe film.json): bölümlerin saniyesi, ikinci filmin yeri (Seyr-i açılışı oradan oynatır) ve sürüm. site/build.js ile kaynak/bogaz/yap.py okur.
# --dene: filmin özetini (--gecis: iki bağlantı yerini) küçük resimlerle yazar. --kare: kareler klasöründeki ara dosyaları (usta-*.mkv) yeniden kullanır
import hashlib, json, os, subprocess, sys
import cv2, numpy as np
A = [a for a in sys.argv[1:] if not a.startswith('--')]; K, ILK = A[:2]; B = os.path.dirname(os.path.abspath(__file__)); C = A[2] if len(A) > 2 else os.path.join(B, '..', '..', '..', 'onizleme'); dene, gecis, hazir = ('--' + a in sys.argv for a in ('dene', 'gecis', 'kare'))
sys.argv = ['gecisli-film.py', K, os.devnull, '--parca']; F = {'__file__': os.path.join(B, 'gecisli-film.py')}; exec(compile(open(os.path.join(B, 'gecisli-film.py'), encoding='utf-8').read(), 'gecisli-film.py', 'exec'), F)
FPS, KAY, SON, GIR, CIK = 30, 24, 750, 26, 24  # KAY: döngünün sonuna taşınan ilk kareler. SON: ilk filmin dönüş erimesinden önceki kare sayısı. GIR, CIK: iki bağlantının uzunluğu
ILK_BOLUM = [['Haliç', 0], ['Kız Kulesi', 5.3], ['Suriçi', 9.3], ['Ortaköy', 13.3], ['Galata', 17.3], ['Gün batımı', 21.3]]
AD = ['Bulutların üstü', 'Sultanahmet', 'Kız Kulesi', 'Vapur', 'Küçüksu Kasrı', 'Martı', 'Yelkenli', 'Ayasofya', '15 Temmuz Şehitler Köprüsü']
# Telefonun kadrajı 4:5: pencerenin ortası her sahnede konuyu izler. [(sahnenin oranı, ortası)]
KADRAJ = [[(0, .52)], [(0, .46), (.5, .47), (1, .5)], [(0, .37), (.5, .52), (1, .55)], [(0, .48), (.5, .46), (1, .29)], [(0, .42), (.5, .48), (1, .5)], [(0, .5), (.5, .47), (1, .43)], [(0, .48), (.5, .5), (1, .54)], [(0, .475), (.5, .49), (1, .55)], [(0, .47), (.5, .56), (1, .5)]]
# Renk ilk filmdekiyle aynı eğri: ffmpeg'in curves süzgecinden bir kez okunur
r = np.repeat(np.arange(4096, dtype=np.uint32) * 65535 // 4095, 3).astype('<u2').tobytes()
EGRI = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb48le', '-s', '4096x1', '-i', '-', '-vf', "format=gbrp16le,curves=master='0/0.012 0.25/0.262 0.6/0.635 1/1',format=rgb48le", '-f', 'rawvideo', '-'], input=r, capture_output=True, check=True).stdout, '<u2')[::3].astype(np.float32) / 65535
def renk(f): f = EGRI[(np.clip(f, 0, 1) * 4095 + .5).astype(np.int32)]; y = (f @ np.array([.114, .587, .299], np.float32))[..., None]; return y + 1.05 * (f - y)
def film(dik, iste=None):  # iste: denemede yalnızca bu kareler hesaplanır, ötekiler boş geçer
    w, h = (960, 1200) if dik else (2560, 1440); F['boyutla'](w, h)
    def oku(s, i):
        n = len(F['S'][s]); i = min(max(i, 0), n - 1); f = cv2.imread(F['S'][s][i])
        if dik:
            H, W = f.shape[:2]; kw, t, k = round(H * .8), i / (n - 1), KADRAJ[s]; m = k[-1][1]
            for (a, x), (b, y) in zip(k, k[1:]):
                if a <= t <= b: u = (t - a) / (b - a); m = x + (y - x) * u * u * (3 - 2 * u)
            f = cv2.warpAffine(f, np.array([[1, 0, -min(max(m * W - kw / 2, 0), W - kw)], [0, 1, 0]], np.float32), (kw, H), flags=cv2.INTER_LINEAR)
        if f.shape[:2] != (h, w): f = cv2.resize(f, (w, h), interpolation=cv2.INTER_AREA if f.shape[0] > h else cv2.INTER_LANCZOS4)
        return f.astype(np.float32) / 255
    F['oku'] = oku; iki, N2 = F['kare'], F['N']; kay = f'{ILK}/seyir-film{"-k" if dik else "-2k"}.mp4'
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', kay, '-frames:v', str(SON), '-vf', f'scale={w}:{h}:in_color_matrix=bt709:in_range=tv,format=bgr48le', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE); bas, no = [], [0]
    def ilk():
        b = p.stdout.read(w * h * 6); return None if iste is not None and no[0] not in iste and len(bas) >= KAY else np.frombuffer(b, '<u2').reshape(h, w, 3).astype(np.float32) / 65535
    for n in range(SON):
        no[0] = n - KAY; f = ilk()
        if n < KAY: bas.append(f)
        elif f is None or n < SON - GIR: yield f
        else: j = n - (SON - GIR); yield F['bulut'](f, renk(iki(j)), (j + 1) / (GIR + 1))
    p.stdout.close(); p.wait()
    for n in range(GIR, N2):
        if iste is not None and SON - GIR - KAY + n not in iste: yield None; continue
        f = renk(iki(n)); j = n - (N2 - CIK)
        if j >= 0: t = (j + 1) / (CIK + 1); f = f + (bas[j] - f) * (t * t * (3 - 2 * t))
        yield f
N = SON - KAY + F['N'] - GIR; iki0 = SON - KAY - GIR; bolum = [[a, round(max(0, s - KAY / FPS), 2)] for a, s in ILK_BOLUM] + [[a, round((iki0 + t0 + (F['GEC'][i - 1][1] / 2 if i else GIR / 2)) / FPS, 2)] for i, (a, (t0, _)) in enumerate(zip(AD, F['plan']))]
bilgi = {'sure': round(N / FPS, 3), 'iki': [round((iki0 + GIR) / FPS, 3), round((N - CIK) / FPS, 3)], 'muzik': round(iki0 / FPS, 3), 'bolum': bolum}; print(N, 'kare', json.dumps(bilgi, ensure_ascii=False))
if dene:
    for dik in (0, 1):
        L = [i for a in (iki0 - 1, N - CIK - 5) for i in range(a, a + 29, 4)] if gecis else [int(N * (q + .5) / 24) for q in range(24)]; R = []
        for f in film(dik, L):
            if f is not None: R.append(cv2.resize(np.clip(f, 0, 1), (240, 300) if dik else (480, 270), interpolation=cv2.INTER_AREA))
        s = 6 if len(R) == 24 else 4; R += [R[-1] * 0] * (-len(R) % s); cv2.imwrite(f'{C}/devam-{"k" if dik else "g"}.jpg', np.vstack([np.hstack(R[i:i + s]) for i in range(0, len(R), s)]) * 255)
    sys.exit()
ISARET = ['-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', '-an']; usta = lambda d: f'{K}/usta-{"k" if d else "g"}.mkv'
if not hazir:
    for dik in (0, 1):
        w, h = (960, 1200) if dik else (2560, 1440); p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr48le', '-s', f'{w}x{h}', '-r', str(FPS), '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p10le', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '10', *ISARET[:6], usta(dik)], stdin=subprocess.PIPE)
        for f in film(dik): p.stdin.write((np.clip(f, 0, 1) * 65535 + .5).astype('<u2').tobytes())
        p.stdin.close(); assert p.wait() == 0
ff = lambda d, cik, *o: subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-i', usta(d), *o, *ISARET, f'{C}/seyir-film{cik}.mp4'])
h264 = lambda crf: ['-pix_fmt', 'yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', str(crf), '-maxrate', '3600k', '-bufsize', '4500k', '-aq-mode', '3', '-aq-strength', '1.2', '-g', '60']; av1 = lambda crf: ['-pix_fmt', 'yuv420p10le', '-c:v', 'libsvtav1', '-preset', '6', '-crf', str(crf), '-g', '60', '-svtav1-params', 'tune=0']
for is_ in ([ff(0, '-2k', '-pix_fmt', 'yuv420p10le', '-c:v', 'libx265', '-preset', 'medium', '-crf', '28', '-tag:v', 'hvc1', '-x265-params', 'log-level=error:keyint=60:vbv-maxrate=3600:vbv-bufsize=4500')], [ff(0, '', '-vf', 'scale=1920:-2:flags=lanczos', *h264(27)), ff(1, '-k', *h264(28))], [ff(0, '-av', '-vf', 'scale=1920:-2:flags=lanczos', *av1(38)), ff(1, '-k-av', *av1(40))]):
    for p in is_: assert p.wait() == 0
im = cv2.imdecode(np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{C}/seyir-film-2k.mp4', '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout, np.uint8), 1)
for w in (640, 1280, 2560): cv2.imwrite(f'{C}/seyir-film-{w}.webp', cv2.resize(im, (w, round(w * im.shape[0] / im.shape[1])), interpolation=cv2.INTER_AREA) if w < im.shape[1] else im, [cv2.IMWRITE_WEBP_QUALITY, 84])
o = hashlib.sha256()
for k in ('-2k', '', '-k', '-av', '-k-av'): o.update(open(f'{C}/seyir-film{k}.mp4', 'rb').read())
json.dump({'surum': o.hexdigest()[:8], **bilgi}, open(f'{C}/film.json' if len(A) > 2 else os.path.join(B, '..', '..', '..', 'site', 'film.json'), 'w', encoding='utf-8'), ensure_ascii=False); print('yazıldı', o.hexdigest()[:8])
