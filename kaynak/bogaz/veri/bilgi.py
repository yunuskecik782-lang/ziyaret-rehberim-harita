# Binaların katını ve türünü denetler, neyin haritada yazdığını neyin tahmin olduğunu işaretler.
# python3 bilgi.py BOGAZ_KLASORU CIKTI_KLASORU   (çalışma klasöründe ov_bina.parquet, ov_kullanim.parquet, ov_ilce.parquet)
# istanbul.bin ve kuzey.bin (3. biçim) -> 4. biçim: her bölgeye bina başına bir bayt eklenir (bil), kat ve tür düzeltilir; donati.json: okul, hastane, kamu yapılarının adları
#   bil: 1-2. bit katın kaynağı (0 tahmin, 1 yükseklikten, 2 haritada yazıyor), 3. bit tür binanın kendisinde yazıyor, 4-8. bit ince tür (TUR)
import sys,os,zlib,struct,json,re,collections,numpy as np,shapely,pyarrow.parquet as pq
from scipy.spatial import cKDTree
from scipy import ndimage as nd
from sklearn.ensemble import HistGradientBoostingRegressor
from sklearn.model_selection import GroupKFold
O=.62;X0,Z0,C,NX,NZ=-5100,-8700,12,851,1051;KUME='satir x z tur aci w d pu pv maske kat'.split();GIR,CIK=sys.argv[1:3]
TUR=['','apartman','müstakil ev','konut','okul','üniversite','sağlık','yurt','kamu','ibadet','dükkân','otel','büro','sanayi','yardımcı','kültür-spor','istasyon'];S={k:i for i,k in enumerate(TUR)}
GOR=[0,0,0,0,3,3,3,3,3,3,2,2,2,1,1,3,3]  # ince tür -> çizimdeki dört tür: 0 konut, 1 sanayi, 2 ticaret, 3 kamu
SINIF={k:S[t] for t,L in {'apartman':'apartments','müstakil ev':'house detached semidetached_house terrace bungalow','konut':'residential','okul':'school kindergarten college','üniversite':'university','sağlık':'hospital clinic','yurt':'dormitory','kamu':'government public civic post_office library fire_station military barracks','ibadet':'mosque church synagogue chapel religious temple','dükkân':'commercial retail supermarket','otel':'hotel','büro':'office','sanayi':'industrial warehouse factory hangar works','yardımcı':'shed garage garages carport roof parking service guardhouse hut kiosk toilets shelter greenhouse pavilion outbuilding storage_tank','kültür-spor':'museum sports_centre stadium grandstand sports_hall theatre','istasyon':'train_station transportation'}.items() for k in L.split()}
ALT={'residential':'konut','outbuilding':'yardımcı','commercial':'dükkân','religious':'ibadet','education':'okul','civic':'kamu','medical':'sağlık','industrial':'sanayi','transportation':'istasyon','entertainment':'kültür-spor','service':'yardımcı','agricultural':'yardımcı','military':'kamu'}
ALAN={'residential':'konut','school':'okul','kindergarten':'okul','college':'okul','education':'okul','university':'üniversite','hospital':'sağlık','clinic':'sağlık','military':'kamu','religious':'ibadet','commercial':'dükkân','retail':'dükkân','industrial':'sanayi','works':'sanayi','garages':'yardımcı','stadium':'kültür-spor'}
AD=[('üniversite',r'üniversite|fakülte|rektörl|enstitü|konservatuvar'),('okul',r'okul(u|lar|ları)?\b|\blise|anaokul|\bkolej|öğretimevi'),('sağlık',r'hastane|poliklini|sağlı[kğ]|tıp merkez|dispanser'),('yurt',r'yurdu|öğrenci yurt'),('ibadet',r'cami|mescit|mescid|kilise|sinagog|cemev'),('kültür-spor',r'müze|kültür merkez|spor salon|spor kompleks|sahnesi|tiyatro'),('kamu',r'belediye|kaymakam|karakol|polis merkez|emniyet|itfaiye|müftü|muhtarlı|vergi dairesi|adliye|valili|kütüphane|(ilçe|bölge|emniyet|eğitim|nüfus|tapu|sağlık|orman|vakıflar|belediye).*müdürlü|öğretmenevi')]
ADTUR=re.compile(r'lojman|bloklar|konut|konukevi|misafirhane|otopark|büfe|kantin|\bban[kc]|holding|telekom|sigorta|a\.ş|trafo')  # adında bunlar geçen yapının türü addan çıkarılmaz
# kartta yazılacak adlar: yalnızca halka açık kurum ve yapı adları; blok, atölye, şirket, kulüp ve askerî adlar yazılmaz
ADLI=re.compile('|'.join(d for _,d in AD)+r"|kampüs|yerleşke|akademi|eğitim merkez|araştırma merkez|bilim ve sanat merkez|sanat merkez|kongre merkez|konser salon|opera|semt konağı|kur[’']?an kursu|spor|stad|yüzme havuzu|saray|kasr|köşk|hamam|türbe|sarnı|medrese|ayazma|hospital|konsolos|patrikhane")
ADSIZ=re.compile(r'asker|savunma|güvenlik|orduevi|lojman|kantin|yemekhane|blok|takımı|kulübü|a\.ş\.|\bşti|holding|\bban[kc]|hsbc|telekom|çelik test|teiaş|trafo|köprü.*koruma|konutu\b|sigorta')
def temiz(v):  # çift yazılmış, boş ayraçlı ya da sonuna sayı yapışmış adlar
    v=re.sub(r'\s*\(\s*\)','',v.split(';')[0]);return re.sub(r'(?<=[a-zçğıöşü])\d+$','',v).strip()
# Kadıköy Belediyesi Açık Veri Portalı, "2021 Kat Sayısına Göre Binaların Mahalle Dağılımı" (CC BY 4.0): 1-3, 4-6, 7-9, 10-14, 15 ve üstü katlı bina sayısı
RESMI={'ACIBADEM':(178,993,125,23,1),'BOSTANCI':(261,451,323,266,63),'CADDEBOSTAN':(120,421,167,270,51),'CAFERAĞA':(344,1625,275,5,1),'DUMLUPINAR':(419,274,70,28,0),'EĞİTİM':(777,398,93,50,11),'ERENKÖY':(128,261,260,347,67),'FENERBAHÇE':(232,445,147,235,56),'FENERYOLU':(89,321,182,258,25),'FİKİRTEPE':(620,377,23,13,2),'GÖZTEPE':(145,397,384,370,58),'HASANPAŞA':(394,843,42,3,0),'KOŞUYOLU':(747,391,1,5,0),'KOZYATAĞI':(100,234,304,326,45),'MERDİVENKÖY':(533,486,335,199,14),'ON DOKUZ MAYIS':(180,244,258,230,42),'OSMANAĞA':(229,1079,207,6,0),'RASİMPAŞA':(342,1202,59,6,0),'SAHRAYICEDİT':(118,189,307,202,37),'SUADİYE':(89,571,206,296,56),'ZÜHTÜPAŞA':(144,271,63,37,12)}
SIN=np.array([3,6,9,14]);dag=lambda k:np.bincount(np.searchsorted(SIN,k),minlength=5)
cevir=lambda g:shapely.transform(g,lambda p:np.c_[(p[:,0]-29.0041)*83800*O,-(p[:,1]-41.0211)*111000*O])
def oku(f):t=pq.read_table(f+'.parquet');return t,cevir(shapely.from_wkb(t['geometry'].combine_chunks().to_numpy(zero_copy_only=False)))
ad_=lambda t:np.array([(v or {}).get('primary') or '' for v in t['names'].to_pylist()],object)
# ── paketler ──
def ac(f):
    d=zlib.decompress(open(os.path.join(GIR,f),'rb').read());i,n=struct.unpack('<2I',d[:8]);assert i==0x33545349,'3. biçim bekleniyor';b=struct.unpack(f'<{n}I',d[8:8+4*n]);o=8+4*n;k,=struct.unpack('<I',d[o:o+4]);L=struct.unpack(f'<{k}I',d[o+4:o+4+4*k]);o+=4+4*k;P=[]
    for l in L:P.append(d[o:o+l]);o+=l
    return b,P
def coz(P,n,np_):  # bina merkezi, tür, kat ve ilk parçasının yeri
    D=dict(zip(KUME,P));st=np.frombuffer(D['satir'],np.uint16);x=i=p=0;R=np.zeros((n,5))
    for s,a in enumerate(st):
        xq=0
        for _ in range(int(a)):
            while D['x'][x]==255:xq+=255;x+=1
            xq+=D['x'][x];x+=1;R[i]=X0+xq/2,Z0+s*16+D['z'][i]/4+.125,D['tur'][p]>>5,D['kat'][i],p;p+=1;i+=1
            while p<np_ and D['tur'][p]&16:p+=1
    assert i==n and p==np_;return R
def yaz(f,b,P):H=struct.pack('<2I',0x34545349,len(b))+struct.pack(f'<{len(b)}I',*b)+struct.pack('<I',len(P))+b''.join(struct.pack('<I',len(s)) for s in P)+b''.join(P);Z=zlib.compress(H,9);open(os.path.join(CIK,f),'wb').write(Z);print(f,len(Z)//1024,'KB')
b1,P1=ac('istanbul.bin');b2,P2=ac('kuzey.bin');kum=[[P1[:11],b1[1],b1[2]],[P1[11:22],b1[3],b1[4]],[P2[:11],b2[0],b2[1]]];BN=[coz(*k) for k in kum];A=np.vstack(BN)
def dl(d,h,w):
    a=np.frombuffer(d,np.uint8);v=a[:h*w].astype(np.int32)|a[h*w:].astype(np.int32)<<8;return np.cumsum(np.cumsum(np.where(v&1,-(v+1)//2,v//2).reshape(h,w),0),1)
SD=dl(P1[22],NZ,NX)/2.;H=dl(P1[24],526,426)/4.
# ── haritadaki binalar ──
t,g=oku('ov_bina');c=shapely.get_coordinates(shapely.centroid(g));m=(c[:,0]>X0)&(c[:,0]<-X0)&(c[:,1]>Z0)&(c[:,1]<3900);t=t.filter(m);g=g[m];c=c[m];a=shapely.area(g)/O**2;say=lambda k:np.array([np.nan if v is None else v for v in t[k].to_pylist()],float)
n=say('num_floors');h=say('height');cl=np.array([str(v) for v in t['class'].to_pylist()]);sb=np.array([str(v) for v in t['subtype'].to_pylist()]);bad=ad_(t);osm=np.array([s[0]['dataset']=='OpenStreetMap' for s in t['sources'].to_pylist()])
d,E=cKDTree(c).query(A[:,:2]);assert d.max()<1,'bina eşi bulunamadı'
# ── tür ── önce binanın kendi kaydı, sonra adı, sonra içinde durduğu alan
ku,gk=oku('ov_kullanim');kc=ku['class'].to_pylist();kad_=ad_(ku);s=np.array([SINIF.get(k) or S.get(ALT.get(u,''),0) for k,u in zip(cl,sb)]);kendi=s>0;alt_=lambda v:v.replace('İ','i').replace('I','ı').lower();addan=np.zeros(len(c),bool)
for i in np.flatnonzero(~kendi&(bad!='')):
    e=next((k for k,u in AD if re.search(u,alt_(bad[i]))),None) if not ADTUR.search(alt_(bad[i])) else None
    if e:s[i]=S[e];kendi[i]=addan[i]=True
W=[i for i in range(len(gk)) if kc[i] in ALAN];W.sort(key=lambda i:shapely.area(gk[i]));TR=shapely.STRtree(gk[W]);ia_,ja=TR.query(shapely.points(c),'within');yer=np.full(len(c),-1)
for i,k in zip(ia_,ja):
    if yer[i]<0 or k<yer[i]:yer[i]=k  # en küçük alan geçerlidir
for i in np.flatnonzero(~kendi&(yer>=0)):s[i]=S[ALAN[kc[W[yer[i]]]]]
print('tür: kaydında yazan',(kendi&~addan)[E].sum(),'adından',addan[E].sum(),'alanından',((s>0)&~kendi)[E].sum(),'işaretsiz',(s[E]==0).sum())
# ── kat ── yer tutucu "1 kat" kayıtları: bir karede bilinen geniş binaların çoğu 1 kat yazılmışsa o kayda güvenilmez
kare=[(int(p),int(q)) for p,q in c//400];gn=np.isfinite(n)&(a>80);Y=collections.Counter(k for k,v in zip(kare,gn) if v);B1=collections.Counter(k for k,v in zip(kare,gn&(n==1)) if v);sup=gn&(n==1)&np.array([Y[k]>=20 and B1[k]/Y[k]>=(.25 if k[0]>3 and k[1]>4 else .42) for k in kare]);n[sup]=np.nan
# toplu girilmiş kayıtlar: kat ve yükseklik ikilisi yüzlerce binada birebir aynıysa (Zeytinburnu'nda iki günde girilmiş 3.300 binada "4 kat, 13 metre") ikisine de güvenilmez
ik=list(zip(np.nan_to_num(n),np.round(np.nan_to_num(h),2)));D=collections.Counter(k for k in ik if k[0]>0 and k[1]>0);top=np.array([D[k]>=300 for k in ik]);n[top]=np.nan;h[top]=np.nan
print('güvenilmeyen: 1 kat',sup[E].sum(),'toplu giriş',top[E].sum(),[k for k in D.items() if k[1]>=300])
y=np.where(np.isfinite(n)&(n>0),n,np.where(np.isfinite(h)&(h>2),h/3.1,np.nan));bil=np.isfinite(y);kay=np.where(np.isfinite(n)&(n>0),2,np.where(bil,1,0));y=np.minimum(y,45)
ix=((c[:,1]-Z0)/C,(c[:,0]-X0)/C);orn=lambda G,k=1:nd.map_coordinates(G,(ix[0]/k,ix[1]/k),order=1,mode='nearest');q=tuple(np.clip(np.round(v).astype(int),0,u-1) for v,u in zip(ix,(NZ,NX)));AL=np.zeros((NZ,NX));SY=np.zeros((NZ,NX));np.add.at(AL,q,a);np.add.at(SY,q,1);p=shapely.length(g)/O
F=[np.log(a+1),np.log(p+1),4*np.pi*a/p**2,orn(SD),orn(H,2),orn(np.hypot(*np.gradient(nd.gaussian_filter(H,1.2))),2),c[:,0],c[:,1]]
for w in(3,8,20):u,v=nd.gaussian_filter(SY,w),nd.gaussian_filter(AL,w);F+=[orn(v),orn(v/(u+1e-3)),orn(u)]
d,j=cKDTree(c).query(c,k=9);F+=[(s==k).astype(float) for k in range(1,len(TUR))]+[kendi.astype(float),osm.astype(float),np.log(a[j[:,1:]]+1).mean(1),np.log(a[j[:,1:]]+1).std(1),d[:,1],d[:,8]];F=np.array(F).T
def komsu(tr,qi):  # katı bilinen komşuların ağırlıklı ortalaması
    d,i=cKDTree(c[tr]).query(c[qi],k=12);w=1/(d+25)*(d>=.01);u=np.log(y[tr][i]);m=(w*u).sum(1)/w.sum(1);return np.c_[m,d[:,1],(w*np.abs(u-m[:,None])).sum(1)/w.sum(1)]
def ogren(tr,te):return HistGradientBoostingRegressor(max_iter=300,learning_rate=.05,max_leaf_nodes=18,min_samples_leaf=25,l2_regularization=2,loss='absolute_error',early_stopping=False,random_state=0).fit(np.c_[F[tr],komsu(tr,tr)],np.log(y[tr])).predict(np.c_[F[te],komsu(tr,te)])
B=np.flatnonzero(bil);cv=np.zeros(len(c))
for tr,te in GroupKFold(5).split(B,groups=(c[B,0]//250)*1000+(c[B,1]//250)):cv[B[te]]=ogren(B[tr],B[te])
gur=np.random.default_rng(3).normal(0,.06,len(c));yv=lambda r:np.maximum(1,np.round(np.clip(np.exp(r),1,14))).astype(int)
def hata(ad,k,q):e=np.abs(k-np.round(y))[q&bil];print(ad,'%d bina, ortalama hata %.2f kat, en çok 1 kat şaşan %%%.0f, en çok 2 %%%.0f'%(len(e),e.mean(),100*(e<=1).mean(),100*(e<=2).mean()),flush=True)
hata('ayrılan binalarda sınama:',yv(cv),bil);hata('  doğal dağılım payıyla:',yv(cv+gur),bil)
r=ogren(B,np.arange(len(c)))+gur;kt=np.where(bil,np.maximum(1,np.round(np.where(bil,y,1))),yv(r)).astype(int)
# bağımsız sınama: belediyenin saydığı mahallelerde kat dağılımı resmî sayımla karşılaştırılır. Tahminler sayıma uydurulmaz; denendi, tek tek binalarda hatayı azaltmadı
# (sayım 2021'in; bina sayısı tutmayan, yıkılıp yenilenen mahalleler dışarıda kalır)
ti,gi=oku('ov_ilce');it=ti['subtype'].to_pylist();bk=lambda s:s.replace('i','İ').replace('ı','I').upper().replace(' MAHALLESİ','').replace('19 MAYIS','ON DOKUZ MAYIS');ia=[bk(v) for v in ad_(ti)];kad=next(q for q,v,w in zip(gi,ia,it) if v=='KADIKÖY' and w=='county');dizide=np.zeros(len(c),bool);dizide[E]=True;PT=shapely.points(c)
fark=[]
for mh,v,w in zip(gi,ia,it):
    if v not in RESMI or w not in('macrohood','neighborhood') or not kad.contains(mh.centroid):continue
    q=shapely.contains(mh,PT)&dizide;R=np.array(RESMI[v])
    if q.sum()>=.85*R.sum():fark.append((q.sum(),50*np.abs(dag(kt[q])/q.sum()-R/R.sum()).sum()));print('  %-13s bizde %s belediyede %s sapma %%%.0f'%(v,dag(kt[q]),R,fark[-1][1]))
fark=np.array(fark);print('resmî sayımla karşılaştırma: %d mahalle, %d bina, ortalama sapma %%%.0f'%(len(fark),fark[:,0].sum(),(fark[:,0]*fark[:,1]).sum()/fark[:,0].sum()))
# tahmin, aynı türden katı bilinen yapıların onda dokuzunun üstüne çıkmaz (okul alanındaki bina 9 kat görünmesin)
ust={k:max(1,int(np.percentile(y[bil&kendi&(s==k)],90))) for k in range(4,len(TUR)) if (bil&kendi&(s==k)).sum()>=20};print('üst sınır',{TUR[k]:v for k,v in ust.items()})
for k,v in ust.items():kt=np.where((kay==0)&(s==k),np.minimum(kt,v),kt)
kt=np.where((kay==0)&(a<39),np.minimum(kt,np.where(a<30,2,3)),kt);kt=np.where((kay==0)&(s==S['yardımcı']),1,kt);kt=np.where((kay==0)&(s==S['sanayi'])&(a>58),np.minimum(kt,3),kt)
# ── yazım ── kulelerin (K>127) çizim boyu yükseklikten gelir; haritada yazan kat sayısı bundan farklıysa donati.json içindeki k listesinde durur
i0=0;AI={};DN=[];KN=[];deg=collections.Counter()
KAMU={S[k] for k in('okul','üniversite','sağlık','yurt','kamu','ibadet','kültür-spor','istasyon')}
for kn,R,oi in zip(kum,BN,(None,b1[0],0)):  # oi: uygulamadaki sıra numarası (B.i0); kuzey 0'dan başlar, orta b1[0]'dan, kule parçası dokunulmaz
    P=kn[0];N=len(R);e=E[i0:i0+N];K=bytearray(P[10]);T=bytearray(P[3]);L=bytearray(N)
    for i in range(N):
        k=e[i];sn=s[k];tr=GOR[sn]
        yk=int(kay[k]);v=int(n[k] if yk==2 else kt[k])
        if K[i]<128 and K[i]!=v:deg['kat, haritada yazan' if yk else 'kat']+=1;K[i]=min(v,120)
        if K[i]>127 and yk==2 and round((K[i]-128)*2.5/3.1)!=v:
            yk=1
            if oi is not None:KN.append((oi+i,v))
        p=int(R[i,4])
        if T[p]>>5!=tr:deg['tür']+=1;T[p]=T[p]&31|tr<<5
        L[i]=yk|int(kendi[k])<<2|int(sn)<<3
        if sn in KAMU:
            v=next((v for v in(bad[k],kad_[W[yer[k]]] if yer[k]>=0 and kc[W[yer[k]]]!='military' else '') if v and ADLI.search(alt_(v)) and not ADSIZ.search(alt_(v))),'')
            if v and oi is not None:DN.append((oi+i,AI.setdefault(temiz(v),len(AI))))
    kn[0]=P[:3]+[bytes(T)]+P[4:10]+[bytes(K),bytes(L)];i0+=N
DN.sort();KN.sort();print('değişen',dict(deg),'adlı kamu yapısı',len(DN),'ad',len(AI),'kat düzeltmesi',len(KN));yaz('istanbul.bin',b1,kum[0][0]+kum[1][0]+P1[22:]);yaz('kuzey.bin',b2,kum[2][0]+P2[11:])
fk=lambda L:[v for (a0,_),(a1,k) in zip([(0,0)]+L,L) for v in(a1-a0,k)]
json.dump(dict(n=[len(R) for R in BN],ad=list(AI),b=fk(DN),k=fk(KN)),open(os.path.join(CIK,'donati.json'),'w'),ensure_ascii=False,separators=(',',':'));hh=np.bincount(kay[E],minlength=3);print('kat kaynağı: tahmin %d, yükseklikten %d, haritada %d'%tuple(hh))
