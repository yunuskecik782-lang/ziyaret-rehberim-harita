#!/usr/bin/env python3
# İlk filmin Ortaköy sahnesini yeni çekimle değiştirir: python3 sahne-degistir.py /ilk-film /kareler /çıktı [--dene] [--yalniz-2k | --yalniz-k]
# /kareler: film.js'nin 'ortakoy' sahnesi, 000.jpg … 137.jpg. Eski sahne iki komşusuyla erimeler hâlinde dosyaya işlendiği için yenisi Suriçi'nin ve Galata'nın temiz karelerine erir; film 36 kare kısalır.
import glob, subprocess, sys
import cv2, numpy as np
I, K, C = [a for a in sys.argv[1:] if a[:2] != '--']; dene = '--dene' in sys.argv; L = sorted(glob.glob(f'{K}/[0-9]*.jpg')); ER, A, B = 18, 354, 510; n = len(L); KIS = B - (A + n - ER)  # ER: erimenin uzunluğu, A: yeninin girdiği kare, B: Galata'nın ilk temiz karesi
r = np.repeat(np.arange(4096, dtype=np.uint32) * 65535 // 4095, 3).astype('<u2').tobytes()
EGRI = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb48le', '-s', '4096x1', '-i', '-', '-vf', "format=gbrp16le,curves=master='0/0.012 0.25/0.262 0.6/0.635 1/1',format=rgb48le", '-f', 'rawvideo', '-'], input=r, capture_output=True, check=True).stdout, '<u2')[::3].astype(np.float32) / 65535
def renk(f): f = EGRI[(np.clip(f, 0, 1) * 4095 + .5).astype(np.int32)]; y = (f @ np.array([.114, .587, .299], np.float32))[..., None]; return y + 1.05 * (f - y)
def yeni(i, w, h):
    f = cv2.imread(L[i])
    if w < h: W = f.shape[1]; kw = round(f.shape[0] * .8); x = round(W * (.625 + .02 * i / n) - kw / 2); f = f[:, x:x + kw]
    return renk((f if f.shape[:2] == (h, w) else cv2.resize(f, (w, h), interpolation=cv2.INTER_AREA)).astype(np.float32) / 255)
yum = lambda t: t * t * (3 - 2 * t); ISARET = ['-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709']
for ad, w, h in (('-2k', 2560, 1440), ('-k', 960, 1200)):
    if '--yalniz' + ad in sys.argv: pass
    elif any(a.startswith('--yalniz') for a in sys.argv): continue
    o = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', f'{I}/seyir-film{ad}.mp4', '-vf', f'scale={w}:{h}:in_color_matrix=bt709:in_range=tv,format=bgr48le', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE); cek = lambda: o.stdout.read(w * h * 6); ac = lambda b: np.frombuffer(b, '<u2').reshape(h, w, 3).astype(np.float32) / 65535
    y = None if dene else subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr48le', '-s', f'{w}x{h}', '-r', '30', '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p10le', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '10', *ISARET, f'{C}/seyir-film{ad}.mp4'], stdin=subprocess.PIPE); S, no = [], 0
    def yaz(f):
        global no
        if dene and no % 12 == 0 and A - 12 <= no < A + n + 12: S.append(cv2.resize(np.clip(f, 0, 1), (480, 270) if w > h else (240, 300), interpolation=cv2.INTER_AREA) * 255)
        if y: y.stdin.write((np.clip(f, 0, 1) * 65535 + .5).astype('<u2').tobytes())
        no += 1
    k = 0
    while b := cek():
        if k < A: yaz(ac(b)) if y or k >= A - 12 else None; no = k + 1
        elif k < A + ER: f = ac(b); j = k - A; yaz(f + (yeni(j, w, h) - f) * yum((j + 1) / (ER + 1)))
        elif k < A + n - ER: yaz(yeni(k - A, w, h))
        if k >= B:
            f = ac(b); j = k - B
            yaz(yeni(n - ER + j, w, h) + (f - yeni(n - ER + j, w, h)) * yum((j + 1) / (ER + 1)) if j < ER else f)
        if dene and k > B + 24: break
        k += 1
    if dene: o.kill(); S += [S[-1] * 0] * (-len(S) % 4); cv2.imwrite(f'{C}/sahne{ad}.jpg', np.vstack([np.hstack(S[i:i + 4]) for i in range(0, len(S), 4)]))
    else: y.stdin.close(); assert y.wait() == 0
    print(ad, no, 'kare,', KIS, 'kare kısaldı')
