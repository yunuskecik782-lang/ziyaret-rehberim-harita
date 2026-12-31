#!/usr/bin/env python3
# Sahneleri sekiz ayrı geçişle tek filme bağlar: python3 gecisli-film.py /kareler çıktı.mp4 [müzik] [--dene]
# /kareler/k1 … k9 içinde 000.jpg, 001.jpg … (filmler.js, "k" filmi, saniyede 30 kare). --dene yalnızca geçişlerin ortasından birer kare yazar.
# Geçişler sahnenin kendi hareketini sürdürür: bulut, yana savrulma, su, lomboz, yukarı savrulma, burgu, gün ışığı, kemer. Gereken: numpy, opencv-python-headless
import glob, os, subprocess, sys
import cv2, numpy as np
K, cikti = sys.argv[1:3]; muz = next((a for a in sys.argv[3:] if not a.startswith('--')), 'muzik'); dene = '--dene' in sys.argv
M = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', 'bogaz'); FPS = 30
S = [sorted(glob.glob(f'{K}/k{i}/[0-9]*.jpg')) for i in range(1, 10)]
oku = lambda s, i: cv2.imread(S[s][min(max(i, 0), len(S[s]) - 1)]).astype(np.float32) / 255
sat = lambda x: np.clip(x, 0, 1)
yum = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(sat((x - a) / (b - a)))
kat = lambda m: m[..., None] if m.ndim == 2 else m
def gurultu(tohum, taban=5):  # bulut gibi yumuşak gürültü
    r, n = np.random.default_rng(tohum), 0
    for i in range(5):
        b = taban * 2 ** i; n = n + cv2.resize(r.random((b * 9 // 16 + 2, b + 2), np.float32), (W, H), interpolation=cv2.INTER_CUBIC) * .55 ** i
    return (n - n.min()) / (n.max() - n.min())
def donustur(f, olc=1., aci=0., dx=0., dy=0.): m = cv2.getRotationMatrix2D((W / 2, H / 2), aci, olc); m[:, 2] += dx, dy; return cv2.warpAffine(f, m, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
def boyutla(w, h):  # devam-film.py aynı geçişleri başka boylarda çizer
    global H, W, X, Y, xx, yy, G1, G2
    H, W = h, w; yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); X, Y = (xx - W / 2) / H, (yy - H / 2) / H; G1, G2 = gurultu(4, 4), gurultu(9, 3)
boyutla(*oku(0, 0).shape[1::-1])
def bulut(a, b, t):  # kamera bulutun içine girer, öteki yandan çıkar
    z = donustur(G1, 1 + t * .9, 0, W * .05 * t); ak = np.array([.97, .985, 1.], np.float32) * (.90 + .10 * kat(z))
    if t < .5: return a + (ak - a) * kat(yum(1.02 - t * 2.5, 1.32 - t * 2.5, z + .28))
    return b + (ak - b) * kat(1 - yum(1.25 - (t - .5) * 2.7, 1.6 - (t - .5) * 2.7, 1 - z + .28))
def savrul(a, b, t, dik=False, yon=1):  # kamera hızla döner: iki sahne tek şerit gibi kayar, hıza göre bulanır
    if dik: a, b = a.transpose(1, 0, 2), b.transpose(1, 0, 2)
    h, L = a.shape[:2]; e = t * t * t * (t * (6 * t - 15) + 10); n = max(1, int(30 * (t * (1 - t)) ** 2 * L / 15 * .8)) | 1; o = e * L * 1.0; p = int(L * .18)  # n: bir karede kat edilen yolun beşte dördü
    A, B = (a, b) if yon > 0 else (b, a); o = o if yon > 0 else L - o; ser = np.concatenate([A, B], 1); ek = yum(-p, p, np.arange(-p, p, dtype=np.float32))[None, :, None]; ser[:, L - p:L + p] = np.concatenate([A[:, L - p:], A[:, :-p - 1:-1]], 1) * (1 - ek) + np.concatenate([B[:, p - 1::-1], B[:, :p]], 1) * ek
    ser = cv2.blur(ser, (n, 1), borderType=cv2.BORDER_REFLECT); o = int(round(o)); f = ser[:, o:o + L]; f = f.transpose(1, 0, 2) if dik else f; return donustur(np.ascontiguousarray(f), 1 + .06 * np.sin(np.pi * t))
def su(a, b, t):  # deniz ekrana yükselir, altından öteki sahne çıkar
    e = yum(0, 1, t); d = lambda x, k: .022 * np.sin(x * 7 + t * 9 + k) + .012 * np.sin(x * 17 - t * 13 + k * 2) + .006 * np.sin(x * 41 + t * 21); c = .62 - e * 1.24; u = Y - c - d(X, 0); m = yum(-.004, .004, u); kr = np.exp(-np.maximum(u, 0) * 9) * (u > 0)
    ka = cv2.remap(b, (xx + kr * 26 * np.sin(Y * 60 + t * 20)).astype(np.float32), (yy + kr * 34 * np.sin(X * 34 + t * 16)).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT); den = np.array([.62, .50, .10], np.float32); ka = ka + (den - ka) * kat(kr * .55)
    f = a + (ka - a) * kat(m); kop = np.exp(-(u / .011) ** 2) * (.65 + .35 * G2) + .5 * np.exp(-((u - .035 - .02 * G1) / .008) ** 2) * (G2 > .45); return f + (1 - f) * kat(sat(kop))
def lomboz(a, b, t):  # vapurun yuvarlak penceresi açılır
    e = t * t * (3 - 2 * t); r = .02 + e ** 1.5 * 1.12; u = np.hypot(X, Y) - r; m = yum(.0025, -.0025, u); b = donustur(b, 1.22 - .22 * e); cer = yum(.034, .030, u) * (1 - m); isik = .5 + .5 * np.sin(np.arctan2(Y, X) * 2 - .9); pir = (np.array([.36, .55, .74], np.float32) * kat(.55 + .55 * isik)) * kat(.75 + .25 * np.cos((u - .017) * 90))
    f = donustur(a, 1 + .10 * e); f = f * kat(1 - .5 * np.exp(-np.maximum(u, 0) * 16)); f = f + (pir - f) * kat(cer); g = b * kat(1 - .55 * np.exp(np.minimum(u, 0) * 26)); return f + (g - f) * kat(m)
def burgu(a, b, t):  # dönerek içine girer
    def yay(f, olc, ac, g): return sum(donustur(f, olc * (1 + g * i / 9), ac + g * 16 * i / 9) for i in range(10)) / 10
    h = np.sin(np.pi * t) ** 1.5; A = yay(a, 1 + 1.5 * t ** 2.2, -24 * t ** 2, .34 * h); B = yay(b, 1 + .9 * (1 - t) ** 2.2, 20 * (1 - t) ** 2, .30 * h); return A + (B - A) * yum(.36, .64, t)
def isik(a, b, t):  # gün batımının ışığı büyür, sönerken önce şehrin lambaları görünür
    l = cv2.GaussianBlur(cv2.cvtColor(b, cv2.COLOR_BGR2GRAY), (0, 0), H / 180); l = sat(l / max(np.percentile(l, 97), .05)); p = np.sin(np.pi * t) ** 1.4; par = cv2.GaussianBlur(np.maximum(a - .45, 0), (0, 0), H / 26.5) * 2.2; sic = np.array([.40, .72, 1.], np.float32)
    A = a * (1 + .5 * p) + par * kat(np.full((H, W), 1.1 * p, np.float32)) * sic; A = A + (sic - A) * .30 * p; m = yum(1.02 - t * 1.75, 1.62 - t * 1.75, l + .05 * G2); return A * kat(1 - m) + b * kat(m) * (1 + .35 * p)
def kemer(a, b, t):  # sivri kemerli pencere açılır
    e = t * t * (3 - 2 * t); o = .16 + 2.9 * e ** 2.1; x, y = np.abs(X) / o, (Y - .02) / o; w = .30; R = w * 1.36; ic = np.where(y < -.06, np.hypot(x + R - w, y + .06) - R, np.maximum(x - w, y - .5)) * o; m = yum(.0025, -.0025, ic)
    f = donustur(a, 1 + .05 * t); f = f * kat(1 - (.62 * yum(0, .35, t)) * (.55 + .45 * np.exp(-np.maximum(ic, 0) * 3))); g = donustur(b, 1.16 - .16 * e); g = g * kat(1 - .5 * np.exp(np.minimum(ic, 0) * 24) * (1 - e)); f = f + (g - f) * kat(m)
    ct = lambda k, n: np.exp(-((ic - k) / n) ** 2); al = sat(ct(.008, .0032) + .7 * ct(.024, .0018)) * yum(0, .12, t); return f + (np.array([.46, .74, .93], np.float32) - f) * kat(al)
GEC = [(bulut, 26), (savrul, 15), (su, 24), (lomboz, 23), (lambda a, b, t: savrul(a, b, t, True, -1), 15), (burgu, 20), (isik, 26), (kemer, 26)]; AD = 'bulut savrulma su lomboz yukarı burgu ışık kemer'.split()
# Kesmeler müziğin vuruşuna denk gelir: her geçişin ortası en yakın güçlü vuruşa kaydırılır, fazlası sahnenin başından kırpılır
def vurus():
    h = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{M}/{muz}.mp3', '-t', '60', '-ac', '1', '-ar', '22050', '-f', 'f32le', '-'], capture_output=True, check=True).stdout; s = np.frombuffer(h, np.float32); n = 735; P = np.abs(np.fft.rfft(np.lib.stride_tricks.sliding_window_view(s, 2048)[::n] * np.hanning(2048))); g = np.log1p(P * 40); f = np.maximum(np.diff(g, axis=0), 0).sum(1); return np.concatenate([[0], f / f.max()])
V, bas, t0, plan = vurus(), [0] * 9, 0, []
for i, (_, n) in enumerate(GEC):
    L = len(S[i]) - bas[i]; orta = t0 + L - n / 2; A = [k for k in range(0, 13) if L - k > n + 40]; k = max(A, key=lambda k: V[min(len(V) - 1, int(round(orta - k)))] - k * .004); bas[i] += k; L -= k; plan.append((t0, L)); t0 += L - n
plan.append((t0, len(S[8]) - bas[8])); N = sum(plan[-1])
print('sahne başı', bas, 'süre', round(N / FPS, 2), 'geçiş', [round((plan[i + 1][0] + GEC[i][1] / 2) / FPS, 2) for i in range(8)])
def kare(n):
    s = max(i for i in range(9) if n >= plan[i][0]); f = oku(s, bas[s] + n - plan[s][0])
    if s and n - plan[s][0] < GEC[s - 1][1]: g, T = GEC[s - 1]; f = g(oku(s - 1, bas[s - 1] + n - plan[s - 1][0]), f, (n - plan[s][0] + 1) / (T + 1))
    return f
if '--parca' not in sys.argv:
    if dene:
        for i, (_, T) in enumerate(GEC):
            cv2.imwrite(f'{cikti}-{i + 1}-{AD[i]}.jpg', np.concatenate([cv2.resize(sat(kare(plan[i + 1][0] + int(T * q))), (W // 3, H // 3), interpolation=cv2.INTER_AREA) for q in (.2, .4, .6, .8)], 1) * 255)
        sys.exit()
    RENK = "format=gbrp16le,curves=master='0/0.012 0.25/0.262 0.6/0.635 1/1',hue=s=1.05,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p"; T = N / FPS
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', f'{M}/{muz}.mp3', '-filter_complex', f'[0:v]{RENK},fade=t=in:d=0.5,fade=t=out:st={T - .9:.3f}:d=0.9[v];[1:a]atrim=0:{T:.3f},asetpts=N/SR/TB,afade=t=in:d=0.5,afade=t=out:st={T - 2:.3f}:d=2,loudnorm=I=-17:TP=-1.5[s]', '-map', '[v]', '-map', '[s]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-movflags', '+faststart', cikti], stdin=subprocess.PIPE)
    for n in range(N): p.stdin.write((sat(kare(n)) * 255 + .5).astype(np.uint8).tobytes())
    p.stdin.close(); p.wait(); print(cikti, round(T, 2), 'sn', os.path.getsize(cikti) // 1024, 'KB')
