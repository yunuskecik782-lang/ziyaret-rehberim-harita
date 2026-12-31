#!/usr/bin/env python3
# Boğaz gezisini kurar: python3 kaynak/bogaz/yap.py [--tek dosya.html] [--acik dosya.js]
# Deneme: python3 kaynak/bogaz/yap.py --ek deneme5 --tek dosya.html → klasördeki *.js ve *.css de katılır, yalnızca tek dosya yazılır; /bogaz/ değişmez
# Önce bir kez: cd kaynak/bogaz && npm ci (küçültme aracı esbuild, sürümü package.json'da sabit)
# Girdi: k/*.js (ad sırasıyla birleşir), arayuz/ (yazı tipi, stil, gövde). Çıktı: /bogaz/index.html ve /bogaz/oyun.js
# /bogaz/*.bin ve muzik.mp3 hazır durur; bu betik onları değiştirmez, yalnızca ?v= damgasını içeriklerinden hesaplar.
import base64, glob, hashlib, json, os, re, subprocess, sys
B = os.path.dirname(os.path.abspath(__file__)); D = os.path.join(B, '..', '..', 'bogaz')
oku = lambda *p: open(os.path.join(B, *p), encoding='utf-8').read()
IMZA = '/*! three.js r188, (c) 2010-2026 three.js authors, MIT License: https://github.com/mrdoob/three.js/blob/dev/LICENSE | Yazi tipi: Plus Jakarta Sans, SIL OFL 1.1 */\n'
# Yayınlanan dosyadan girinti, boş satır ve yalnız başına duran açıklama satırları çıkar (yaklaşık 70 KB)
sade = lambda s: '\n'.join(x for x in map(str.strip, s.split('\n')) if x and not x.startswith('//'))
EK = sys.argv[sys.argv.index('--ek') + 1] if '--ek' in sys.argv else None; ek = lambda u: sorted(glob.glob(os.path.join(B, EK, u))) if EK else []
if EK and '--tek' not in sys.argv: sys.exit('--ek yalnızca --tek ile çalışır')
acik = IMZA + ''.join(sade(open(f, encoding='utf-8').read()) + '\n' for f in sorted(glob.glob(os.path.join(B, 'k', '*.js')) + ek('*.js'), key=os.path.basename))
GOVDE = oku('arayuz', 'govde.html').replace('@@UFUK@@', oku('arayuz', 'ufuk.svg').strip())  # silüeti arayuz/ufuk.py çizer
# Ziyaretçi metinlerinde haber kuruluşu ve unvanlı kişi adı olmaz (kural 25 Aralık 2026): bulunursa derleme durur
ad = re.findall(r'^(?:async )?function (\w+)', acik, re.M); cift = sorted({x for x in ad if ad.count(x) > 1})
if cift: sys.exit('aynı adlı iki işlev var, biri ötekini ezer: ' + ', '.join(cift))
YASAK = re.search(r'TRT|CNN|NTV|Habert[üu]rk|H[üu]rriyet|Milliyet|Memurlar\.net|gazetevatan|Oksijen|Daily Sabah|dailysabah|Anadolu Ajansı|S[öo]zc[üu]\b|Cumhuriyet Gazetesi|haber(?:in|lerin)e göre|(?:Doç|Prof|Yrd|Öğr)\. ?(?:Dr|Gör|Üy)?\.? ?[A-ZÇĞİÖŞÜ][a-zçğıöşü]+', GOVDE + ''.join(re.findall(r"'[^'\n]{4,}'|`[^`]{4,}`|\"[^\"\n]{4,}\"", acik)))
if YASAK: sys.exit('Ziyaretçi metninde günümüz kişisi ya da haber kuruluşu adı var: ' + YASAK.group())
ozet = hashlib.sha256((acik + oku('arayuz', 'yazi.css') + oku('arayuz', 'stil.css') + GOVDE).encode())
MUZIK = ('halic', 'kanat', 'fener')  # duraklatma ekranından seçilen öteki parçalar; seçilmeden indirilmez (kaynak/bogaz/muzik/)
for f in ('muzik.mp3', 'tekne.bin', 'istanbul.bin', 'kuzey.bin', 'il.bin', 'cibali.json', 'karaca.json', 'donati.json', *(f'muzik-{m}.mp3' for m in MUZIK)): ozet.update(open(os.path.join(D, f), 'rb').read())
IL_OZET = hashlib.sha256(b''.join(open(f, 'rb').read() for f in sorted(glob.glob(os.path.join(D, 'il', '*.bin'))))).hexdigest()[:8]; ozet.update(IL_OZET.encode())  # bütün ilin karoları: /bogaz/il/i-j.bin
# Açılış filmi: ana sayfadaki filmin ikinci yarısı (site/film.json; deneme/devam-film.py yazar). Dosya yoksa gezi filmsiz açılır
FILM_AYAR = os.path.join(D, '..', 'site', 'film.json'); FILM = json.load(open(FILM_AYAR, encoding='utf-8')) if os.path.exists(FILM_AYAR) else None; ozet.update(json.dumps(FILM).encode())
SURUM = ozet.hexdigest()[:8]; assert acik.count('@@SURUM@@') == 1; acik = acik.replace('@@SURUM@@', SURUM)
# Küçültme: değişken adları kısalır, davranış değişmez (yaklaşık 180 KB). Hata ararken --acik ile küçültülmemiş kopya alınır
ARAC = os.path.join(B, 'node_modules', '.bin', 'esbuild')
if not os.path.exists(ARAC): sys.exit('esbuild kurulu değil: cd kaynak/bogaz && npm ci')
oyun = IMZA + subprocess.run([ARAC, '--minify', '--charset=utf8', '--target=es2021', '--legal-comments=none', '--log-level=warning'], input=acik, capture_output=True, check=True, encoding='utf-8').stdout
assert oyun.count(SURUM) == 1
if '--acik' in sys.argv: open(sys.argv[sys.argv.index('--acik') + 1], 'w', encoding='utf-8').write(acik)
if not EK:
    open(os.path.join(B, 'surum.json'), 'w').write(json.dumps({'surum': SURUM}) + '\n')  # site/build.js okur: gezi bağlantılarındaki ?s=
    open(os.path.join(D, 'oyun.js'), 'w', encoding='utf-8').write(oyun)
v = {f: f'/bogaz/{f}?v=' + hashlib.sha256(open(os.path.join(D, f), 'rb').read()).hexdigest()[:8] for f in ('oyun.js', 'muzik.mp3', 'tekne.bin', 'istanbul.bin', 'kuzey.bin', 'il.bin', 'cibali.json', 'karaca.json', 'donati.json', *(f'muzik-{m}.mp3' for m in MUZIK))}
# Büyük dosyalar başka bir adresten sunulabilir (site/depo-ayar.json); boşken hepsi sitededir. Ulaşılamazsa gezi dosyayı sitenin kendisinden alır (agirAl)
DEPO_AYAR = os.path.join(B, '..', '..', 'site', 'depo-ayar.json')  # deneme kopyasında (deneme/film-yap.py) site klasörü yoktur; o zaman boş sayılır
DEPO = json.load(open(DEPO_AYAR, encoding='utf-8'))['adres'] if os.path.exists(DEPO_AYAR) else ''; DEPO = DEPO if re.fullmatch(r'https://[a-z0-9.-]+', DEPO) else ''
v = {f: DEPO + u if f.endswith(('.bin', '.mp3')) else u for f, u in v.items()}
T = 'Seyr-i İstanbul: üç boyutlu şehir gezisi'; A = 'https://ziyaretrehberim.com/bogaz/'
O = 'Gerçek sokakların üstünde martı olup uç, radarlı teknenin dümenine geç ya da şehre haritadan bak. Saati ve görünümü kendin seç. Tarayıcıda açılır, kurulum istemez.'
BAS = f'''<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no">
<title>{T}</title>
'''
META = f'''<meta name="description" content="{O}">
<link rel="canonical" href="{A}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Ziyaret Rehberim"><meta property="og:locale" content="tr_TR">
<meta property="og:title" content="{T}"><meta property="og:description" content="{O}"><meta property="og:url" content="{A}">
<meta property="og:image" content="https://ziyaretrehberim.com/onizleme/seyir-marti.jpg"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#04060A">
<link rel="icon" href="/onizleme/zr-z.svg?s=2" type="image/svg+xml"><link rel="icon" href="/onizleme/zr-z-192.png?s=2" sizes="192x192" type="image/png"><link rel="apple-touch-icon" href="/onizleme/zr-z-180.png?s=2">
<link rel="preload" href="{v['oyun.js']}" as="script"><link rel="preload" href="{v['tekne.bin']}" as="fetch" crossorigin><link rel="preload" href="{v['istanbul.bin']}" as="fetch" crossorigin>
'''
govde = '<style>\n' + oku('arayuz', 'yazi.css') + oku('arayuz', 'stil.css') + ''.join(open(f, encoding='utf-8').read() for f in ek('*.css')) + '</style>\n</head>\n<body class="yukle">\n' + GOVDE
assert '@@BETIK@@' in govde and '@@BAS@@' not in govde
veri = json.dumps({'muzik': v['muzik.mp3'], 'gemi': v['tekne.bin'], 'sehir': v['istanbul.bin'], 'kuzey': v['kuzey.bin'], 'il': v['il.bin'], 'ilK': f'{DEPO}/bogaz/il/@.bin?v={IL_OZET}', 'cibali': v['cibali.json'], 'karaca': v['karaca.json'], 'donati': v['donati.json'], **{m: v[f'muzik-{m}.mp3'] for m in MUZIK}, **({'film': {'yol': DEPO + '/onizleme/seyir-film', **{k: FILM[k] for k in ('surum', 'iki', 'muzik')}}} if FILM else {})})
if not EK: open(os.path.join(D, 'index.html'), 'w', encoding='utf-8').write(BAS + META + govde.replace('@@BETIK@@', f'<script>window.SEYIR_SURUM="{SURUM}";window.SEYIR_VERI={veri}</script>\n<script src="{v["oyun.js"]}"></script>'))
if '--tek' in sys.argv:  # internet ve sunucu istemeyen tek dosya (deneme ve yedek için)
    b = lambda f: 'b64:' + base64.b64encode(open(os.path.join(D, f), 'rb').read()).decode()
    gomulu = json.dumps({'muzik': b('muzik.mp3'), 'gemi': b('tekne.bin'), 'sehir': b('istanbul.bin'), 'kuzey': b('kuzey.bin'), 'il': b('il.bin'), 'cibali': b('cibali.json'), 'karaca': b('karaca.json'), 'donati': b('donati.json'), 'yerler': json.load(open(os.path.join(D, 'yerler.json'), encoding='utf-8'))})
    open(sys.argv[sys.argv.index('--tek') + 1], 'w', encoding='utf-8').write(BAS + govde.replace('@@BETIK@@', f'<script>window.SEYIR_SURUM="{SURUM}";window.SEYIR_VERI={gomulu}</script>\n<script>{oyun}</script>'))
print('sürüm', SURUM, 'oyun.js', len(oyun.encode()) // 1024, 'KB', v['oyun.js'], v['istanbul.bin'])
