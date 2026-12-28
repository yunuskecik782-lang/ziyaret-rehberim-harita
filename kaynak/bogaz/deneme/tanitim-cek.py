#!/usr/bin/env python3
# Tanıtım filminin karelerini çeker: python3 tanitim-cek.py PORT /kareler rota[:ilk:son] …  (tarayici.js o kapıda açık olmalı). Var olan kareleri atlar, kaldığı yerden sürer.
import json, os, sys, time, urllib.request
port, K = sys.argv[1:3]; B = os.path.dirname(os.path.abspath(__file__))
def js(k, **o):
    r = urllib.request.urlopen(urllib.request.Request(f'http://127.0.0.1:{port}', data=json.dumps({'js': k, **o}).encode()), timeout=900).read().decode()
    if 'HATA' in r: raise SystemExit(f'{port} {k[:60]} {r[:500]}')
    return r.split('s ', 1)[1].strip()
print(js(open(os.path.join(B, 'tanitim.js'), encoding='utf-8').read()).split('\n')[0], flush=True)
for a in sys.argv[3:]:
    id, *q = a.split(':'); n = int(js(f"TANITIM.sayi('{id}')").split()[0]); ilk, son = (int(q[0]), int(q[1])) if q else (0, n); d = os.path.join(K, id); os.makedirs(d, exist_ok=True); t = time.time(); say = 0
    open(os.path.join(d, 'bilgi.json'), 'w').write(json.loads(js(f"JSON.stringify(TANITIM.bilgi('{id}'))").split('\n')[0]))
    for i in range(ilk, min(son, n)):
        p = os.path.join(d, f'{i:04d}.jpg')
        if os.path.exists(p) and os.path.getsize(p) > 20000: continue
        js(f"TANITIM.kare('{id}',{i})", cik=p); say += 1
        if say % 100 == 0: print(id, i, '/', n, round((time.time() - t) / say, 2), 'sn/kare', flush=True)
    print(time.strftime('%H:%M:%S'), id, 'bitti', say, 'kare', round(time.time() - t), 'sn', flush=True)
