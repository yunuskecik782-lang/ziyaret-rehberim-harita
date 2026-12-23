import pyarrow.parquet as pq,shapely,re,collections,math,numpy as np
Fg=shapely.from_wkb(open('fatih.wkb','rb').read());F=Fg.buffer(.0012)
# metre: x doğu, z güney (Kız Kulesi merkezli)
L=lambda g:shapely.transform(g,lambda p:np.c_[(p[:,0]-29.0041)*83800,-(p[:,1]-41.0211)*111000])
b=[]
for r in pq.read_table('fatih_bina.parquet').to_pylist():
    g=shapely.from_wkb(r['geometry'])
    if F.contains(g.centroid):b.append((r,L(g)))
def tip(n,c):
    l=(n or '').replace('İ','i').replace('I','ı').lower()
    if re.search(r'medrese|hamam|kilise',l) is None and re.search(r'apart|\bapt|otel|hotel|hostel|residence|\bavm|banka|(?<!s)okul|\blise|koleji|müdürlüğ|cafe|restau|spor|anaokul|yerleşke|\biş han|trol|yeraltı',l):return None
    if re.search(r'türbe',l):return 'turbe'
    if re.search(r'medrese|imaret|tabhane|tâbhâne|külliye|kervansaray|tekke|mektebi|darüş|darül|dergah',l) and not re.search('cami',l):return 'medrese'
    if c=='mosque' or re.search(r'\bcami|\bcâmi|mescid|mescit',l):return 'cami'
    if re.search(r'hamam',l):return 'hamam'
    if c in('church','chapel','monastery') or re.search(r'kilise|church|sinagog|synagog|manastır',l):return 'kilise'
    if re.search(r'\bhanı\b|\bhan\b|çarşısı|bedesten',l):return 'han'
    if re.search(r'çeşme|sebil',l):return 'cesme'
    return None
KIB=-2.42 # yerel z+ ekseni: dünya (sin r, cos r); avlu yönü (kuzeybatı)
def cerceve(g,hedef=KIB):
    """en küçük dikdörtgenin kıbleye en yakın ekseni -> (cx,cz,r,u0,u1,v0,v1)"""
    P=shapely.get_parts(g);q=max(P,key=lambda a:a.area).exterior;c=np.array(q.coords)[:-1];en=None
    for i in range(len(c)):
        d=c[(i+1)%len(c)]-c[i];l=np.hypot(*d)
        if l<.3:continue
        a=math.atan2(d[1],d[0]);R=np.array([[math.cos(a),math.sin(a)],[-math.sin(a),math.cos(a)]]);k=c@R.T;w=np.ptp(k,axis=0)
        if en is None or w[0]*w[1]<en[0]-1e-6:en=(w[0]*w[1],a)
    a=en[1] # u ekseni (cos a, sin a); z ekseni r: (sin r, cos r)
    A=[(a+k*math.pi/2) for k in range(4)];rs=[math.atan2(math.cos(t),math.sin(t)) for t in A]
    r=min(rs,key=lambda t:abs((t-hedef+math.pi)%(2*math.pi)-math.pi))
    return r
def yerel(g,r):
    # yerel x+ : (cos r, -sin r), yerel z+ : (sin r, cos r)
    return shapely.transform(g,lambda p:np.c_[p[:,0]*math.cos(r)-p[:,1]*math.sin(r),p[:,0]*math.sin(r)+p[:,1]*math.cos(r)])
def geri(u,v,r):return u*math.cos(r)+v*math.sin(r),-u*math.sin(r)+v*math.cos(r)
