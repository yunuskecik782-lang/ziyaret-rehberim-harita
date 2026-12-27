#!/usr/bin/env python3
# Seçim filmlerinin kurgusu: python3 kaynak/bogaz/deneme/filmler-kurgu.py /çekimlerin/klasörü /çıktı/klasörü [film harfleri]
# Çekimler filmler.js ile çizilir, her biri <harf><sıra>.mp4 olur. 0,6 saniyelik erimelerle birleşir; başta ve sonda siyahtan açılıp kapanır, altına sitenin kendi müziği girer.
import os, subprocess, sys
K, C = sys.argv[1:3]
SEC = sys.argv[3] if len(sys.argv) > 3 else 'abcdefghij'
M = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', 'bogaz')
# harf: (dosya adı, müzik, müziğin başladığı saniye)
FILM = {
    'a': ('bogazda-bir-gun', 'muzik', 0), 'b': ('martinin-kanadinda', 'muzik-kanat', 0), 'c': ('kubbeler-ve-minareler', 'muzik-halic', 0), 'd': ('vapurla-bogaz', 'muzik', 32), 'e': ('halicte-sisli-sabah', 'muzik-halic', 40),
    'f': ('isikli-istanbul', 'muzik-fener', 0), 'g': ('saraylar-ve-yalilar', 'muzik-fener', 40), 'h': ('kar-altinda-surici', 'muzik-halic', 80), 'i': ('yelken-ve-ruzgar', 'muzik-kanat', 40), 'j': ('bulutlarin-ustunden', 'muzik', 64),
}
ERI = .6
RENK = "format=gbrp16le,curves=master='0/0.012 0.25/0.262 0.6/0.635 1/1',hue=s=1.05,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p"
sure = lambda f: float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True, check=True).stdout)
for n, (h, (ad, muz, bas)) in enumerate(FILM.items(), 1):
    if h not in SEC:
        continue
    G = [f'{K}/{h}{i}.mp4' for i in range(1, 6)]
    if not all(map(os.path.exists, G)):
        print(h, 'eksik çekim, atlandı')
        continue
    S, z, t = [], '[0:v]settb=1/24[v0];', 0
    for i, g in enumerate(G):
        s = sure(g)
        if i:
            z += f'[{i}:v]settb=1/24[w{i}];[v{i-1}][w{i}]xfade=transition=fade:duration={ERI}:offset={t - ERI:.4f}[v{i}];'
            t -= ERI
        t += s
    z += f'[v4]{RENK},fade=t=in:d=0.5,fade=t=out:st={t - .7:.3f}:d=0.7[v];[5:a]atrim={bas}:{bas + t:.3f},asetpts=N/SR/TB,afade=t=in:d=0.8,afade=t=out:st={t - 2:.3f}:d=2,loudnorm=I=-17:TP=-1.5[s]'
    c = f'{C}/film-{n:02d}-{ad}.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *sum((['-i', g] for g in G), []), '-i', f'{M}/{muz}.mp3', '-filter_complex', z, '-map', '[v]', '-map', '[s]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19',
        '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-t', f'{t:.3f}', '-movflags', '+faststart', c], check=True)
    print(n, ad, round(t, 2), 'sn', os.path.getsize(c) // 1024, 'KB', flush=True)
