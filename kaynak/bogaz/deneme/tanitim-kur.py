#!/usr/bin/env python3
# Tanıtım karelerinden siteye film ve durak saniyeleri: python3 tanitim-kur.py /kareler [rota…]  (kareler tanitim-cek.py'den)
# Rota başına iki film: AV1 1280×720 (-av) ve AV1 açmayan tarayıcı için H.264 960×540; iki kapak (son kare, rotanın tamamı görünür; -k telefon kadrajı).
import glob, json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
KOK = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../..')); K = sys.argv[1]; J = os.path.join(KOK, 'site/tanitim.json'); FPS = 24
T = json.load(open(J, encoding='utf-8')) if os.path.exists(J) else {'rota': {}}
RENK = ['-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv']; TEL = 'crop=900:720'
SUZ = 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p'
def ff(d, cik, suz, *a): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-i', f'{d}/%04d.jpg', '-vf', suz + ',' + SUZ if suz else SUZ, *a, *RENK, '-an', '-movflags', '+faststart', cik], check=True)
def kur(id):
    d = os.path.join(K, id); B = json.load(open(d + '/bilgi.json')); n = len(glob.glob(d + '/*.jpg')); assert n == int(B['s'] * FPS) or abs(n / FPS - B['s']) < .1, (id, n, B['s'])
    o = os.path.join(KOK, 'onizleme', 'tanitim-' + id); g = ['-g', str(FPS * 4)]
    ff(d, o + '-av.mp4', '', '-c:v', 'libsvtav1', '-preset', '6', '-crf', '49', *g)
    ff(d, o + '.mp4', 'scale=960:540:flags=lanczos', '-c:v', 'libx264', '-preset', 'medium', '-crf', '28', '-maxrate', '1150k', '-bufsize', '2300k', *g)
    son = f'{d}/{n - 1:04d}.jpg'
    for ek, s in (('', 'null'), ('-k', TEL)): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', son, '-vf', s, '-c:v', 'libwebp', '-quality', '78', o + ek + '.webp'], check=True)
    return id, B
with ThreadPoolExecutor(2) as X:
    for id, B in X.map(kur, sys.argv[2:] or sorted(os.listdir(K))):
        T['rota'][id] = {'v': T['rota'].get(id, {}).get('v', 0) + 1, **B}
        print(id, *(f"{os.path.basename(f)} {os.path.getsize(f) / 1e6:.1f} MB" for f in sorted(glob.glob(f'{KOK}/onizleme/tanitim-{id}[.-]*'))), flush=True)
open(J, 'w', encoding='utf-8').write('{"rota":{\n' + ',\n'.join(f'"{k}":' + json.dumps(v, ensure_ascii=False, separators=(',', ':')) for k, v in sorted(T['rota'].items())) + '\n}}\n')
