#!/usr/bin/env python3
# Seçilen sahnelerden tek film: python3 tek-film.py /çekimler çıktı.mp4 "10.1 3.1 1.1 4.3" [müzik] [müziğin başladığı saniye]
# Numara "film.sahne"dir (elli-sahne-numarali.jpg); çekim dosyaları filmler.js ile çizilen <harf><sıra>.mp4. Kurgu filmler-kurgu.py ile aynıdır: erime, renk, siyahtan açılış, müzik.
import os, subprocess, sys
K, cikti, sec = sys.argv[1:4]
muz, bas = (sys.argv[4] if len(sys.argv) > 4 else 'muzik'), float(sys.argv[5] if len(sys.argv) > 5 else 0)
M = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', 'bogaz')
ERI = .6
RENK = "format=gbrp16le,curves=master='0/0.012 0.25/0.262 0.6/0.635 1/1',hue=s=1.05,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p"
dosya = lambda s: f"{K}/{'abcdefghij'[int(s.split('.')[0]) - 1]}{int(s.split('.')[1])}.mp4"
def bilgi(f):
    s, hiz = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=r_frame_rate:format=duration', '-of', 'default=nk=1:nw=1', f], capture_output=True, text=True, check=True).stdout.split()[::-1]
    return float(s), int(hiz.split('/')[0]) // int(hiz.split('/')[1])
G = [dosya(s) for s in sec.replace(',', ' ').split()]
B = [bilgi(g) for g in G]
fps, n = B[0][1], len(G)
if len({b[1] for b in B}) > 1:
    sys.exit('Sahnelerin kare hızı farklı; hepsi aynı hızda çekilmeli')
z, t = f'[0:v]settb=1/{fps}[v0];', B[0][0]
for i in range(1, n):
    z += f'[{i}:v]settb=1/{fps}[w{i}];[v{i-1}][w{i}]xfade=transition=fade:duration={ERI}:offset={t - ERI:.4f}[v{i}];'
    t += B[i][0] - ERI
z += f'[v{n-1}]{RENK},fade=t=in:d=0.5,fade=t=out:st={t - .7:.3f}:d=0.7[v];[{n}:a]atrim={bas}:{bas + t:.3f},asetpts=N/SR/TB,afade=t=in:d=0.8,afade=t=out:st={t - 2:.3f}:d=2,loudnorm=I=-17:TP=-1.5[s]'
subprocess.run(['ffmpeg', '-v', 'error', '-y', *sum((['-i', g] for g in G), []), '-i', f'{M}/{muz}.mp3', '-filter_complex', z, '-map', '[v]', '-map', '[s]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19',
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-t', f'{t:.3f}', '-movflags', '+faststart', cikti], check=True)
print(n, 'sahne', round(t, 2), 'sn', fps, 'kare/sn', os.path.getsize(cikti) // 1024, 'KB')
