# Bütün İstanbul için ortak işler: dünya birimi, karo düzeni, veri okuma, sıkıştırma
# Çalışma klasöründe i_ilce, i_su, i_kullanim, i_ortu, i_arazi, i_yol, i_bina .parquet (KUTU=27.94,40.76,29.98,41.62 ile ovara.py) ve e/ (Terrain Tiles, 12. yakınlık) durur; ayrıca etiketli ikisi: i_altyapi2 (ovara.py base infrastructure CIKTI id,geometry,bbox,class,subtype,names,height,surface,source_tags) ve i_kullanim2 (base land_use; aynı sütunlar, height dışında)
import pyarrow.parquet as pq,shapely,numpy as np,math,struct,zlib
from PIL import Image,ImageDraw
from scipy import ndimage as nd
O=.62;GX0,GZ0,GX1,GZ1=-5100,-8700,5100,3900   # ayrıntılı merkez alan
KB=2400                                       # karo boyu
KX0,KZ0,KNX,KNZ=GX0-21*KB,GZ0-13*KB,44,23     # karo ızgarasının köşesi (-55500, -39900)
C=120;NX,NZ=KNX*20+1,KNZ*20+1                 # il genelindeki kaba ızgara
def dunya(p):return np.c_[(p[:,0]-29.0041)*83800*O,-(p[:,1]-41.0211)*111000*O]
def oku(f,kol=None,suz=None):
    t=pq.read_table(f'{f}.parquet',columns=kol)
    if suz is not None:t=t.filter(suz(t))
    g=shapely.from_wkb(t['geometry'].combine_chunks().to_numpy(zero_copy_only=False));return t,shapely.transform(g,dunya)
adlar=lambda t:[(v or {}).get('primary') or '' for v in t['names'].to_pylist()]
def raster(P,x0,z0,w,h,c,deger=1,im=None):
    """çokgenleri (ya da değer dizisini) c birimlik hücrelere boyar; hücre (i,j) merkezi x0+i*c"""
    im=im or Image.new('L',(w,h));d=ImageDraw.Draw(im);f=lambda r:[((x-x0)/c,(y-z0)/c) for x,y in shapely.get_coordinates(r)]
    for k,g in enumerate(P):
        v=deger if np.isscalar(deger) else int(deger[k])
        for q in shapely.get_parts(g):
            if q.geom_type!='Polygon' or q.is_empty:continue
            if len(q.interiors):
                b=q.bounds;a=(max(0,int((b[0]-x0)/c)-2),max(0,int((b[1]-z0)/c)-2),min(w,int((b[2]-x0)/c)+3),min(h,int((b[3]-z0)/c)+3))
                if a[2]<=a[0] or a[3]<=a[1]:continue
                m=Image.new('1',(a[2]-a[0],a[3]-a[1]));e=ImageDraw.Draw(m);u=lambda r:[(s-a[0],t-a[1]) for s,t in f(r)];e.polygon(u(q.exterior),fill=1)
                for i in q.interiors:e.polygon(u(i),fill=0)
                im.paste(v,a[:2]+(a[0]+m.width,a[1]+m.height),m)
            else:d.polygon(f(q.exterior),fill=v)
    return im
_M=None
def yukseklik(X,Z):
    """Terrain Tiles z12; metre"""
    global _M
    n=2**12;x0,x1,y0,y1=2364,2390,1524,1540
    if _M is None:
        _M=np.zeros(((y1-y0+1)*256,(x1-x0+1)*256),np.float32)
        for a in range(x0,x1+1):
            for b in range(y0,y1+1):
                q=np.asarray(Image.open(f'e/12_{a}_{b}').convert('RGB')).astype(np.float32);_M[(b-y0)*256:(b-y0+1)*256,(a-x0)*256:(a-x0+1)*256]=q[...,0]*256+q[...,1]+q[...,2]/256-32768
    lon=29.0041+X/(83800*O);lat=np.radians(41.0211-Z/(111000*O));tx=(lon+180)/360*n;ty=(1-np.arcsinh(np.tan(lat))/math.pi)/2*n
    return nd.map_coordinates(_M,[(ty-y0)*256-.5,(tx-x0)*256-.5],order=1,mode='nearest')
def vz(b,v):
    v=int(v);v=v*2 if v>=0 else -v*2-1
    while v>127:b.append(v&127|128);v>>=7
    b.append(v)
def dlt2(a):
    a=np.asarray(a).astype(np.int32);p=np.zeros_like(a);p[1:,1:]=a[1:,:-1]+a[:-1,1:]-a[:-1,:-1];p[0,1:]=a[0,:-1];p[1:,0]=a[:-1,0];d=a-p;d=np.where(d>=0,d*2,-d*2-1).astype(np.uint16);return (d&255).astype(np.uint8).tobytes()+(d>>8).astype(np.uint8).tobytes()
def cizgi(L):
    """[(tür, noktalar)] -> [tür, nokta sayısı]..., fark kodlu noktalar; 02-cografya.js cizgiler() okur"""
    b1,b2=bytearray(),bytearray();px=pz=0
    for tip,P in L:
        P=[(round(float(a)),round(float(b))) for a,b in P];P=[p for i,p in enumerate(P) if i==0 or p!=P[i-1]][:255]
        if len(P)<2:continue
        b1+=bytes((tip,len(P)))
        for a,b in P:vz(b2,a-px);vz(b2,b-pz);px,pz=a,b
    return bytes(b1),bytes(b2)
def paketle(bas,P):
    H=struct.pack('<2I',0x34545349,len(bas))+struct.pack(f'<{len(bas)}I',*bas)+struct.pack('<I',len(P))+b''.join(struct.pack('<I',len(s)) for s in P)+b''.join(P);return zlib.compress(H,9)
def cizgiCoz(b1,b2):
    # cizgi()'nin tersi
    L=[];o=0;px=pz=0
    def oku1():
        nonlocal o
        r=s=0
        while True:
            c=b2[o];o+=1;r|=(c&127)<<s;s+=7
            if c<128:return -(r+1>>1) if r&1 else r>>1
    for i in range(0,len(b1),2):
        P=[]
        for _ in range(b1[i+1]):px+=oku1();pz+=oku1();P.append((px,pz))
        L.append((b1[i],P))
    return L
KAMPUS={'schoolyard','school','university','college','kindergarten','hospital','religious'}
def kampusBol(r,BG,BT):
    """geniş kampüs ve hastane bahçesi: binaların çevresi taş, kalanı yeşil -> (taş parçaları, yeşil parçaları)"""
    t=shapely.intersection(shapely.union_all(shapely.buffer(BG[BT.query(r,'intersects')],13,quad_segs=2)).buffer(9,quad_segs=2).buffer(-12,quad_segs=2),r);p=lambda q,s,a:[e for e in shapely.get_parts(shapely.make_valid(q.simplify(s))) if e.geom_type=='Polygon' and e.area>a]
    return p(t,1.6,90),p(shapely.difference(r,t),2.2,200)
SN={'motorway':0,'trunk':0,'primary':1,'secondary':2,'tertiary':2,'residential':3,'living_street':3,'unclassified':3,'unknown':4,'service':4,'track':4,'pedestrian':5,'footway':6,'steps':6,'path':6,'cycleway':6}
YERALTI={'is_tunnel','is_indoor','is_covered','is_under_construction','is_abandoned'}
def havaalani():
    # Havaalanlarının sınırı: 2020 örtü haritası İstanbul Havalimanı'nın yerinde hâlâ orman gösterir, bu alanda ağaç dikilmez
    t,g=oku('i_altyapi');c=t['class'].to_pylist();return g[[i for i in range(len(g)) if c[i] in('airport','international_airport','military_airport') and shapely.get_type_id(g[i]) in(3,6)]]
def kirsal(c,a,kt,bil):
    """Seyrek yerde (en yakın 12. bina uzakta) katı yazmayan küçük bina alçak tutulur; sınırlar aynı seyreklikte bilinen binaların dörtte üçünün katıdır"""
    from scipy.spatial import cKDTree
    d=cKDTree(c).query(c,k=13)[0][:,12];kt=np.array(kt);b=(np.asarray(bil)&3)==0
    for en,L in((45,((60,2),(120,2))),(65,((60,1),(120,2),(250,3))),(100,((60,1),(120,2),(250,2),(500,3)))):
        for u,k in reversed(L):kt=np.where(b&(d>=en)&(a<u),np.minimum(kt,k),kt)
    return kt
