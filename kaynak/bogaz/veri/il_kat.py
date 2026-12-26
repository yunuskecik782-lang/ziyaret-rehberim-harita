# İl genelindeki binaların katı ve türü -> kat_il.npz.  Yöntem bilgi.py ile aynıdır: haritada yazan yazılı kalır, gerisi çevredeki bilinen binalardan öğrenilir.
from il_ortak import *
import collections,pickle,time,re
from scipy.spatial import cKDTree
from sklearn.ensemble import HistGradientBoostingRegressor
from sklearn.model_selection import GroupKFold
T0=time.time();dy=lambda *a:print(*a,round(time.time()-T0),'sn',flush=True)
b=open(__file__.replace('il_kat.py','bilgi.py')).read();exec(b[b.index('TUR=['):b.index('AD=[')])  # tür tabloları tek yerde durur
t,g=oku('i_bina');c=shapely.get_coordinates(shapely.centroid(g));a=shapely.area(g)/O**2;say=lambda k:np.array([np.nan if v is None else v for v in t[k].to_pylist()],float);n,h=say('num_floors'),say('height');cl=[str(v) for v in t['class'].to_pylist()];sb=[str(v) for v in t['subtype'].to_pylist()]
s=np.array([SINIF.get(k) or S.get(ALT.get(u,''),0) for k,u in zip(cl,sb)]);kendi=s>0;ku,gk=oku('i_kullanim');kc=ku['class'].to_pylist();W=[i for i in range(len(gk)) if kc[i] in ALAN];W.sort(key=lambda i:shapely.area(gk[i]));ia,ja=shapely.STRtree(gk[W]).query(shapely.points(c),'within');yer=np.full(len(c),len(W));np.minimum.at(yer,ia,ja);q=np.flatnonzero(~kendi&(yer<len(W)));s[q]=[S[ALAN[kc[W[j]]]] for j in yer[q]];dy('tür: kaydında',kendi.sum(),'alanından',len(q))
# güvenilmeyen kayıtlar: yer tutucu "1 kat" ve toplu girilmiş ikililer
kare=[(int(p),int(r)) for p,r in c//400];gn=np.isfinite(n)&(a>80);Y=collections.Counter(k for k,v in zip(kare,gn) if v);B1=collections.Counter(k for k,v in zip(kare,gn&(n==1)) if v);sup=gn&(n==1)&np.array([Y[k]>=20 and B1[k]/Y[k]>=.42 for k in kare]);n[sup]=np.nan
ik=list(zip(np.nan_to_num(n),np.round(np.nan_to_num(h),2)));D=collections.Counter(k for k in ik if k[0]>0 and k[1]>0);top=np.array([D[k]>=300 for k in ik]);n[top]=h[top]=np.nan;dy('güvenilmeyen',sup.sum(),top.sum())
y=np.where(np.isfinite(n)&(n>0),n,np.where(np.isfinite(h)&(h>2),h/3.1,np.nan));bil=np.isfinite(y);kay=np.where(np.isfinite(n)&(n>0),2,np.where(bil,1,0));y=np.minimum(y,45)
T=np.load('taban.npz');ix=((c[:,1]-KZ0)/C,(c[:,0]-KX0)/C);orn=lambda G,k=1.:nd.map_coordinates(G,(ix[0]*k,ix[1]*k),order=1,mode='nearest');R=24.;NW,NH=int(KNX*KB/R)+1,int(KNZ*KB/R)+1;iq=(np.clip(np.round((c[:,1]-KZ0)/R).astype(int),0,NH-1),np.clip(np.round((c[:,0]-KX0)/R).astype(int),0,NW-1));AL=np.zeros((NH,NW),np.float32);SY=AL.copy();np.add.at(AL,iq,a);np.add.at(SY,iq,1);p=shapely.length(g)/O
F=[np.log(a+1),np.log(p+1),4*np.pi*a/p**2,orn(T['SD']),yukseklik(c[:,0],c[:,1]),orn(np.hypot(*np.gradient(T['H']))),c[:,0],c[:,1]]
for w in(1.5,4,10,30):u,v=nd.gaussian_filter(SY,w),nd.gaussian_filter(AL,w);F+=[orn(v,C/R),orn(v/(u+1e-3),C/R),orn(u,C/R)]
d,j=cKDTree(c).query(c,k=9);F+=[(s==k).astype(np.float32) for k in range(1,len(TUR))]+[kendi.astype(np.float32),np.log(a[j[:,1:]]+1).mean(1),np.log(a[j[:,1:]]+1).std(1),d[:,1],d[:,8]];F=np.array(F,np.float32).T;dy('özellik',F.shape)
def komsu(tr,qi):d,i=cKDTree(c[tr]).query(c[qi],k=12);w=1/(d+25)*(d>=.01);u=np.log(y[tr][i]);m=(w*u).sum(1)/w.sum(1);return np.c_[m,np.log(d[:,1]+1),(w*np.abs(u-m[:,None])).sum(1)/w.sum(1)]
def ogren(tr,te):return HistGradientBoostingRegressor(max_iter=220,learning_rate=.07,max_leaf_nodes=18,min_samples_leaf=25,l2_regularization=2,loss='absolute_error',early_stopping=False,random_state=0).fit(np.c_[F[tr],komsu(tr,tr)],np.log(y[tr])).predict(np.c_[F[te],komsu(tr,te)])
B=np.flatnonzero(bil);yv=lambda r:np.maximum(1,np.round(np.clip(np.exp(r),1,14))).astype(int);gr=(c[B,0]//600)*1000+c[B,1]//600;tr,te=next(iter(GroupKFold(5).split(B,groups=gr)));k=yv(ogren(B[tr],B[te]));e=np.abs(k-np.round(y[B[te]]));dy('ayrılan %d binada sınama: ortalama hata %.2f kat, en çok 1 kat şaşan %%%.0f, en çok 2 %%%.0f'%(len(te),e.mean(),100*(e<=1).mean(),100*(e<=2).mean()))
r=ogren(B,np.arange(len(c)))+np.random.default_rng(3).normal(0,.06,len(c));kt=np.where(bil,np.maximum(1,np.round(np.where(bil,y,1))),yv(r)).astype(int)
# aynı türden bilinen yapıların onda dokuzunun üstüne çıkılmaz; küçük yapılar alçaktır
for k in range(1,len(TUR)):
    m=bil&(s==k)
    if m.sum()>30:kt=np.where(~bil&(s==k),np.minimum(kt,max(1,int(np.percentile(y[m],90)))),kt)
kt=np.where(~bil&(a<32),np.minimum(kt,2),kt);kt=np.where(~bil&(s==14),1,kt);kt=np.where(~bil&(s==13)&(a>400),np.minimum(kt,3),kt)
kt=kirsal(c,a,kt,kay)
np.savez('kat_il.npz',kt=kt.astype(np.uint8),h=h.astype(np.float32),bil=(kay|kendi*4|s<<3).astype(np.uint8),tur=np.array(GOR)[s].astype(np.uint8),c=c,a=a);dy('kat dağılımı',np.bincount(np.minimum(kt,16)),'yazan',(kay==2).sum(),'yükseklikten',(kay==1).sum())
