# Overture parquet dosyalarında İstanbul'u içeren satır gruplarını bulur: python3 ovara.py tema tip cikis (alan başka olacaksa KUTU=batı,güney,doğu,kuzey)
import sys,re,requests,io,concurrent.futures as cf,struct,pickle
import pyarrow.parquet as pq,pyarrow as pa
B='https://overturemaps-us-west-2.s3.amazonaws.com/';R='release/2026-12-16.0/'
import os
W,S,E,N=map(float,os.environ.get('KUTU','28.80,40.90,29.26,41.26').split(','))
s=requests.Session();ad=requests.adapters.HTTPAdapter(pool_maxsize=32,max_retries=4);s.mount('https://',ad)
def liste(p):
    t=None;o=[]
    while 1:
        q={'list-type':2,'prefix':p}
        if t:q['continuation-token']=t
        x=s.get(B,params=q,timeout=40).text;o+=list(zip(re.findall('<Key>(.*?)</Key>',x),map(int,re.findall('<Size>(.*?)</Size>',x))))
        m=re.search('<NextContinuationToken>(.*?)</Next',x)
        if not m:return o
        t=m[1]
def ara(k,a,b):
    for _ in range(4):
        r=s.get(B+k,headers={'Range':f'bytes={a}-{b-1}'},timeout=90)
        if r.status_code==206:return r.content
    raise Exception((k,r.status_code))
class F(io.RawIOBase):
    def __init__(f,k,n,son):f.k=k;f.n=n;f.p=0;f.son=son;f.b=n-len(son)
    def readable(f):return True
    def seekable(f):return True
    def seek(f,o,w=0):f.p=o if w==0 else f.p+o if w==1 else f.n+o;return f.p
    def tell(f):return f.p
    def read(f,n=-1):
        if n<0:n=f.n-f.p
        a=f.p;b=min(f.n,a+n);f.p=b
        if a>=f.b:return f.son[a-f.b:b-f.b]
        return ara(f.k,a,b)
    def readinto(f,b):
        d=f.read(len(b));b[:len(d)]=d;return len(d)
def bas(kn):
    k,n=kn;son=ara(k,max(0,n-65536),n);L=struct.unpack('<I',son[-8:-4])[0]
    if L+8>len(son):son=ara(k,n-L-8,n)
    md=pq.ParquetFile(F(k,n,son)).metadata;ix={md.schema.column(i).path:i for i in range(md.num_columns)};o=[]
    for g in range(md.num_row_groups):
        r=md.row_group(g);q={c:r.column(ix['bbox.'+c]).statistics for c in('xmin','xmax','ymin','ymax')}
        if q['xmin'].min<=E and q['xmax'].max>=W and q['ymin'].min<=N and q['ymax'].max>=S:o.append(g)
    return k,n,son,o,md.num_row_groups
def oku(j):
    k,n,son,g,kol=j;t=pq.ParquetFile(F(k,n,son),pre_buffer=False).read_row_group(g,columns=kol)
    import pyarrow.compute as pc
    b=t['bbox'];f=lambda c:pc.struct_field(b,c)
    m=pc.and_(pc.and_(pc.less_equal(f('xmin'),E),pc.greater_equal(f('xmax'),W)),pc.and_(pc.less_equal(f('ymin'),N),pc.greater_equal(f('ymax'),S)));return t.filter(m)
if __name__=='__main__':
    tema,tip,cik=sys.argv[1:4];kol=sys.argv[4].split(',') if len(sys.argv)>4 else None
    L=[x for x in liste(R+f'theme={tema}/type={tip}/') if x[0].endswith('.parquet')];print(len(L),'dosya',sum(n for _,n in L)//10**9,'GB',flush=True)
    J=[]
    with cf.ThreadPoolExecutor(24) as P:
        for k,n,son,o,t in P.map(bas,L):
            if o:print(k[-60:],o,'/',t,flush=True);J+=[(k,n,son,g,kol) for g in o]
        T=list(P.map(oku,J))
    T=pa.concat_tables(T,promote_options='default');print(T.num_rows,T.schema.names);pq.write_table(T,cik)
