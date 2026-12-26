# İnen veri dosyalarını aynı biçimde (zlib) ama daha sıkı paketler; içerik değişmez, tarayıcı farkı görmez: python3 sik.py BOGAZ_KLASORU [tur]
# Zincirin en sonunda koşulur. pip install zopfli ister
import sys,os,glob,zlib,zopfli.zlib as z
from multiprocessing import Pool
def is_(a):
    f,n=a;b=open(f,'rb').read();d=zlib.decompress(b);k=z.compress(d,numiterations=n)
    if len(k)<len(b):
        assert zlib.decompress(k)==d;open(f,'wb').write(k)
    return f,len(b),min(len(k),len(b))
if __name__=='__main__':
    B=sys.argv[1];n=int(sys.argv[2]) if len(sys.argv)>2 else 5;L=[f'{B}/{a}.bin' for a in('istanbul','kuzey','il')]+sorted(glob.glob(f'{B}/il/*.bin'),key=lambda f:-os.path.getsize(f))
    with Pool(4) as p:R=list(p.imap_unordered(is_,[(f,n) for f in L],chunksize=1))
    for f,a,b in R:
        if a>4e5:print(os.path.basename(f),a//1024,'->',b//1024,'KB')
    print('toplam',sum(r[1] for r in R)//1024,'->',sum(r[2] for r in R)//1024,'KB')
