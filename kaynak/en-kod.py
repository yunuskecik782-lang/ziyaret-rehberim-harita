"""site/en.json içindeki çeviri kodlarını yeniler.

Türkçe bir metin değişince "node site/build.js" çıktısı "İngilizcesi yenilenecek" diye listeler. Önce İngilizcesini site/en.json'da
düzelt, sonra yalnızca gözden geçirdiğin kayıtların kodunu yaz:

    node site/build.js | python3 kaynak/en-kod.py r5-1 "adab saat"     (hepsi için: tümü)
"""
import json, os, re, sys

DOSYA = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "site", "en.json")
istenen = sys.argv[1:]
if not istenen:
    raise SystemExit(__doc__)
satir = next((s for s in sys.stdin if s.startswith("İngilizcesi yenilenecek")), "")
kodlar = dict(re.findall(r"((?:adab )?[\w-]+(?: uyarı)?): ([0-9a-f]{8})", satir.split(": ", 1)[-1]))
metin = open(DOSYA, encoding="utf-8").read()
yazilan = []
for ad, kod in kodlar.items():
    if istenen != ["tümü"] and ad not in istenen:
        continue
    if ad.startswith("adab "):
        kalip = r'(\["%s", .*, ")[0-9a-f]*("\])' % re.escape(ad[5:])
    elif ad.endswith(" uyarı"):
        kalip = r'("%s": \{.*"uyari": \[".*", ")[0-9a-f]*("\])' % re.escape(ad[:-6])
    elif re.fullmatch(r"r\d+", ad):
        kalip = r'("%s": \{(?:(?!\n \}).)*?"kod": ")[0-9a-f]*(")' % ad
    else:
        kalip = r'("%s": \{.*"kod": ")[0-9a-f]*(")' % re.escape(ad)
    metin, n = re.subn(kalip, r"\g<1>%s\g<2>" % kod, metin, count=1, flags=re.S if re.fullmatch(r"r\d+", ad) else 0)
    yazilan.append(ad if n else ad + " BULUNAMADI")
json.loads(metin)
open(DOSYA, "w", encoding="utf-8").write(metin)
print("Kodu yazılan:", ", ".join(yazilan) or "yok")
