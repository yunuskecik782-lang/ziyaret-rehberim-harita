import shapely.affinity
# Fatih'in anıt yapıları: adlı ve türü bilinen yapılar gerçek ayak iziyle, kendi yerel ekseninde (metre) ayrı bir listeye alınır.
# Girdi: ovara.py ile inen fatih_bina.parquet (adlarla) ve fatih.wkb (ilçe sınırı), ov_altyapi, sekil.pkl. Çıktı: fatih.json, fatih_atla.json
import json,sys,pickle
from ortak_f import *
from kaplama import yukle
O=.62
f1=lambda g:g if g.geom_type=='Polygon' else max(shapely.get_parts(g),key=lambda q:q.area)
ad=lambda r:(r['names'] or {}).get('primary') or ''
iu=lambda v:int(round(v*4))
def halka(c):return [k for x,y in c for k in(iu(x),iu(y))]
def sade(p,t=.45):
    q=p.simplify(t);q=f1(q) if not q.is_empty else p
    return shapely.Polygon(q.exterior,[i for i in q.interiors if shapely.Polygon(i).area>14])
A=pq.read_table('ov_altyapi.parquet').to_pylist();MIN=[];HAV=[];SUR=[];KUL=[]
for r in A:
    k=r['class']
    if k not in('minaret','fountain','city_wall','defensive','drinking_water','bell_tower'):continue
    g=shapely.from_wkb(r['geometry'])
    if not F.contains(g.centroid):continue
    g=L(g);n=ad(r)
    if k=='minaret':MIN.append(g.centroid)
    elif k in('fountain','drinking_water'):HAV.append((g,n,k))
    elif k=='defensive':KUL.append((g,n))
    elif k=='city_wall':SUR.append((g,n))
# saray alanı
ln=lambda q:L(shapely.Polygon([(b_,a_) for a_,b_ in q]))
TOP=ln([(41.0103,28.9823),(41.0112,28.9806),(41.0142,28.9828),(41.0156,28.9852),(41.0146,28.9868),(41.0118,28.9862),(41.0100,28.9843)])
KUTUP=re.compile('köprülü küt|ragıp paşa küt|murat molla|atıf efendi|iii. ahmed küt|millet yazma|esad efendi|recai efendi',re.I)
OZEL={'Ayasofya':'cami','Babüsselâm':'saray','Tekfur Sarayı Müzesi':'tekfur'}
t,gd=yukle();idx={k:i for i,k in enumerate(t['id'].to_pylist())};PR=collections.defaultdict(list)
for k in pickle.load(open('sekil.pkl','rb')):PR[k[1]].append(k)
TN={'cami':0,'medrese':1,'hamam':2,'turbe':3,'kilise':4,'han':5,'saray':6,'tekfur':7,'kapi':8,'carsi':9,'cesme':10}
# haritada adı yazmayan külliye yapıları ve hanlar: avlulu, büyük camilerin çevresinde (oyun birimiyle orta nokta)
ADSIZ={q:'medrese' for q in[(-2765,47),(-2874,148),(-2795,10),(-2734,89),(-2910,98),(-2852,179),(-2891,126),(-2021,318),(-2199,329),(-2157,367),(-2130,398),(-3260,826),(-3178,845),(-3099,896),(-2414,372)]}
ADSIZ.update({q:'turbe' for q in[(-2057,373),(-2039,375)]})
ADSIZ.update({q:'han' for q in[(-1806,260),(-1818,239),(-1715,603),(-1960,656),(-1850,661),(-1777,670)]})
M=[];atla=[];alan=[]
for r,g in sorted(b,key=lambda q:-q[1].area):
    n=ad(r);k=OZEL.get(n) or tip(n,r['class']);p=f1(g)
    if TOP.contains(g.centroid) and k!='cami':k='saray'
    if KUTUP.search(n):k='medrese'
    if n=='Porta Aurea':k='kapi'
    if not k and not n:k=ADSIZ.get(next((q for q in ADSIZ if math.hypot(q[0]-p.centroid.x*O,q[1]-p.centroid.y*O)<4),None))
    if n in('İstanbul Üniversitesi Kapı Köşkü','İMÇ Çarşısı') or k=='konak' or k=='han' and (r['class'] in('apartments','commercial') or p.area<230):k=None
    if n in('İstanbul Arkeoloji Müzesi','Eski Şark Eserleri Müzesi','Çinili Köşk','İbrahim Paşa Sarayı','Alay Köşkü','Sepetçiler Kasrı'):k='saray'
    if k is None or p.area<14:continue
    if any(q.intersection(p).area>.45*p.area for q in alan):atla.append(r['id']);continue
    alan.append(p);atla.append(r['id']);hd=KIB if k in('cami','medrese','turbe') else -math.pi/2;a=cerceve(p,hd);y=yerel(p,a);B=y.bounds;cu,cv=(B[0]+B[2])/2,(B[1]+B[3])/2;y=shapely.affinity.translate(y,-cu,-cv);x,z=geri(cu,cv,a)
    m={'t':TN[k],'x':round(x*O*4),'z':round(z*O*4),'r':round(a*1000)}
    if n:m['n']=n
    if k=='cami':
        m['w']=[iu(B[2]-B[0]),iu(B[3]-B[1])];h=[i for i in y.interiors if shapely.Polygon(i).area>40]
        if h:h=max(h,key=lambda i:shapely.Polygon(i).area);m['a']=[iu(v) for v in h.bounds]
        mn=[c for c in MIN if c.distance(p)<9]
        if mn:m['m']=[iu(v) for c in mn for v in(lambda q:(q.x-cu,q.y-cv))(yerel(c,a))]
        if p.area<(B[2]-B[0])*(B[3]-B[1])*.72 and not h:m['p']=[halka(sade(y).exterior.coords[:-1])]
        if r['class']=='church':m['k']=1
    elif k=='saray':
        S=[]
        for q in PR.get(idx.get(r['id']),[]):
            if q[0]=='r':cx,cy,c_,s_,w,e=q[2];c=np.array([(cx+i*w/2*c_-j*e/2*s_,cy+i*w/2*s_+j*e/2*c_) for i,j in((-1,-1),(1,-1),(1,1),(-1,1))])/O
            else:c=np.array(q[2])[:,:2]/O
            c=np.array([(u*math.cos(a)-v*math.sin(a)-cu,u*math.sin(a)+v*math.cos(a)-cv) for u,v in c]);S.append(halka(c))
        m['p']=S or [halka(sade(y).exterior.coords[:-1])]
    else:
        y=sade(y)
        if k in('han','medrese') and not y.interiors and p.area>(620 if k=='han' else 560):
            ic=y.buffer(-(8.6 if k=='han' else 7.4),join_style='mitre')
            if not ic.is_empty:
                ic=f1(ic).simplify(1.2)
                if ic.area>70:y=shapely.Polygon(y.exterior,[ic.exterior])
        m['p']=[halka(y.exterior.coords[:-1])]+[halka(i.coords[:-1]) for i in y.interiors]
    M.append(m)
# Kapalıçarşı: OSM'de bina değil çarşı alanı olarak çizili
for r in pq.read_table('ov_kullanim.parquet').to_pylist():
    if ad(r)=='Kapalı Çarşı' and r['class']=='retail':
        p=f1(L(shapely.from_wkb(r['geometry'])));p=p.buffer(3).buffer(-3);p=shapely.Polygon(p.exterior);a=cerceve(p,-math.pi/2);y=yerel(p,a);B=y.bounds;cu,cv=(B[0]+B[2])/2,(B[1]+B[3])/2;x,z=geri(cu,cv,a);y=shapely.affinity.translate(y,-cu,-cv)
        print('çarşı',round(p.area),[round(v) for v in y.bounds],math.degrees(a));CAR=p;M.append({'t':9,'x':round(x*O*4),'z':round(z*O*4),'r':round(a*1000),'n':'Kapalıçarşı','p':[halka(sade(y,1.).exterior.coords[:-1])]});atla+=[q['id'] for q,g in b if g.intersection(p).area>.5*g.area]
print(collections.Counter(m['t'] for m in M),'minare noktası',len(MIN))
# surlar ve kuleler
# tür: 0 kara suru · 1 dış sur · 2 Sur-ı Sultani · 3 deniz suru · 4 Yedikule · 5 Hipodrom'un yuvarlak ucu. Kapalı ince çokgenler orta çizgilerine indirilir.
w=lambda g:[k for x,y in np.array(g.coords) for k in(round(x*O*2),round(y*O*2))]
def orta(q):
    c=np.array(q.coords)[:-1];n=len(c);i,j=max(((i,j) for i in range(n) for j in range(i)),key=lambda t:np.hypot(*(c[t[0]]-c[t[1]])));A=shapely.LineString(c[j:i+1]);B=shapely.LineString(np.vstack([c[i:],c[:j+1]]))
    return shapely.LineString([(lambda p,r:((p.x+r.x)/2,(p.y+r.y)/2))(p,B.interpolate(B.project(p))) for p in(A.interpolate(t,normalized=True) for t in np.linspace(0,1,max(2,int(A.length/9))))]).simplify(1.2)
S=[];TS=[]
for g,n in SUR:
    for q in shapely.get_parts(g):
        q=q.exterior if q.geom_type=='Polygon' else q
        if q.coords[0]==q.coords[-1] and q.length>300:q=orta(q)
        q=q.simplify(1.)
        if q.length<16 or any(s.buffer(7).contains(q) or s.intersection(q.buffer(7)).length>.7*q.length and s.length>=q.length for s in TS):continue
        x,z=(np.array(q.coords)*O).mean(0);x0=(np.array(q.coords)*O)[:,0]
        if x>-1720 and z>1000 and q.length<260 and x<-1480 and abs(z-1140)<60:t=5
        elif x>-1400 and q.length>1000 and z<900:t=2 if x<-1000 else 3
        elif x>-4000 and z>900:t=3
        elif -4260<x<-4140 and 1870<z<1990:t=4 if q.length>300 else 1
        elif x>-900-0*z and x>-1100:t=3
        else:t=0
        TS.append(q);S.append([t]+w(q))
# güneyde iki paralel çizgi: dıştaki (batıdaki) dış sur
for i,s in enumerate(S):
    if s[0]==0:
        c=np.array(s[1:]).reshape(-1,2)/2
        for j,q in enumerate(S):
            if j!=i and q[0]==0 and TS[i].distance(TS[j])<30 and TS[i].length>150 and TS[j].length>150:
                e=np.array(q[1:]).reshape(-1,2)/2;lo,hi=max(c[:,1].min(),e[:,1].min()),min(c[:,1].max(),e[:,1].max())
                if hi-lo>40:
                    m=(lo+hi)/2;f=lambda v:np.interp(m,*(lambda o:(v[o,1],v[o,0]))(np.argsort(v[:,1])))
                    if f(c)<f(e):s[0]=1
for s,q in zip(S,TS):print('sur',s[0],round(q.length),[v//2 for v in s[1:3]],[v//2 for v in s[-2:]],len(s)//2)
K=[]
for g,n in KUL:
    p=f1(g) if g.geom_type!='Point' else g.buffer(5);a=cerceve(p,-math.pi/2);y=yerel(p,a);B=y.bounds;x,z=geri((B[0]+B[2])/2,(B[1]+B[3])/2,a);K.append([round(x*O*2),round(z*O*2),round(a*1000),round((B[2]-B[0])*2),round((B[3]-B[1])*2),len(p.exterior.coords)]);atla+=[r['id'] for r,q in b if q.intersection(p).area>.5*q.area]
print('kule',len(K),K[:4]);C=[]
for g,n,k in HAV:
    c=g.centroid;C.append([round(c.x*O*4),round(c.y*O*4),round(math.sqrt(g.area/math.pi)*4) if g.geom_type!='Point' else 0,0 if k=='fountain' else 1]+([n] if n else []))
print('çeşme',len(C),[c for c in C if len(c)>4][:30])
# sur çizgilerinin üstüne düşen binalar kalkar
SB=shapely.union_all([shapely.LineString(np.array(s[1:]).reshape(-1,2)/2/O).buffer(3) for s in S]);atla+=[r['id'] for r,q in b if q.intersection(SB).area>.4*q.area]
# dikili taşlar: 0 Dikilitaş · 1 Yılanlı Sütun · 2 Örme Sütun · 3 Çemberlitaş · 4 Kıztaşı · 5 Gotlar Sütunu
DK=[];
for i,(la,lo) in enumerate([(41.0059,28.97532),(41.00564,28.97506),(41.00533,28.97480),(41.00862,28.97125),(41.0153,28.9502),(41.01455,28.98551)]):
    q=[g for r,g in b if ad(r)=='Çemberlitaş Sütunu'] if i==3 else 0
    p=q[0].centroid if q else L(shapely.Point(lo,la));DK.append([round(p.x*O*4),round(p.y*O*4),i])
    if q:atla+=[r['id'] for r,g in b if ad(r)=='Çemberlitaş Sütunu']
atla+=[r['id'] for r,g in b if (ad(r) or '').startswith('Beyazıt Kulesi')] # kulenin elle çizilmiş modeli var
json.dump({'m':M,'s':S,'k':K,'c':C,'d':DK},open('fatih.json','w'),ensure_ascii=False,separators=(',',':'));json.dump(sorted(set(atla)),open('fatih_atla.json','w'))
import zlib;q=open('fatih.json','rb').read();print(len(M),'yapı',len(q),zlib.compress(q,9).__len__(),'atla',len(set(atla)))
