# kat sayısı modeli: katı bilinen binalardan komşuluk + biçim ile öğrenir, hatasını çapraz doğrulamayla yazar
import numpy as np,shapely,sys
from kaplama import yukle
from scipy.spatial import cKDTree
from scipy import ndimage as nd
from sklearn.ensemble import HistGradientBoostingRegressor
from sklearn.model_selection import GroupKFold
O=.62;X0,Z0,C=-5100,-8700,12
t,g=yukle();z=np.load('zemin.npz')
f=lambda k:np.array([np.nan if v is None else v for v in t[k].to_pylist()],float)
h,n=f('height'),f('num_floors');c=shapely.get_coordinates(shapely.centroid(g));a=shapely.area(g)/O**2;p=shapely.length(g)/O
print('kat',np.isfinite(n).sum(),'yükseklik',np.isfinite(h).sum(),'ikisi',(np.isfinite(n)&np.isfinite(h)).sum())
b=np.isfinite(n)&np.isfinite(h)&(n>0);print('m/kat',np.percentile(h[b]/n[b],[10,25,50,75,90]).round(2))
y=np.where(np.isfinite(n)&(n>0),n,np.where(np.isfinite(h)&(h>2),h/3.1,np.nan));bil=np.isfinite(y)
print('bilinen',bil.sum(),'dağılım',np.percentile(y[bil],[5,25,50,75,95]))
ev=np.array([str(v) for v in t['class'].to_pylist()]);src=np.array([s[0]['dataset'][:3] for s in t['sources'].to_pylist()])
import collections;print(collections.Counter(ev[bil]).most_common(12));
H=np.histogram2d(c[bil,0],c[bil,1],bins=[np.linspace(-5100,5100,11),np.linspace(-8700,3900,14)])[0].T.astype(int);print(H)
W=(X0+850*C,Z0+1050*C);NX,NZ=851,1051
ix=((c[:,1]-Z0)/C,(c[:,0]-X0)/C);ornk=lambda G:nd.map_coordinates(G,ix,order=1,mode='nearest')
A=np.zeros((NZ,NX));N=np.zeros((NZ,NX));q=(np.round(ix[0]).astype(int),np.round(ix[1]).astype(int));np.add.at(A,q,a);np.add.at(N,q,1)
sd=ornk(z['SD']);H_=z['H'];F=[np.log(a+1),np.log(p+1),4*np.pi*a/p**2,sd,ornk(H_),ornk(np.hypot(*np.gradient(nd.gaussian_filter(H_,2)))),ornk(z['W']),ornk(z['G']),c[:,0],c[:,1]]
for s in(3,8,20):
    F+=[ornk(nd.gaussian_filter(A,s)),ornk(nd.gaussian_filter(A,s)/(nd.gaussian_filter(N,s)+1e-3)),ornk(nd.gaussian_filter(N,s))]
F+=[(ev==k).astype(float) for k in('apartments','house','school','university','commercial','retail','shed','detached')]+[(src=='Mic').astype(float)]
F=np.array(F).T;y=np.minimum(y,45)
def komsu(tr,qi):   # bilinen komşuların ağırlıklı ortalaması
    T=cKDTree(c[tr]);d,i=T.query(c[qi],k=12);same=d<.01;w=1/(d+25)*(~same);v=np.log(y[tr][i]);m=(w*v).sum(1)/w.sum(1);return np.c_[m,d[:,1],(w*np.abs(v-m[:,None])).sum(1)/w.sum(1)]
B=np.flatnonzero(bil);gr=(c[B,0]//250)*1000+(c[B,1]//250);P=np.zeros(len(B));K=lambda:HistGradientBoostingRegressor(max_iter=260,learning_rate=.05,max_leaf_nodes=18,min_samples_leaf=25,l2_regularization=2,loss='absolute_error')
for tr,te in GroupKFold(6).split(B,groups=gr):
    m=K().fit(np.c_[F[B[tr]],komsu(B[tr],B[tr])],np.log(y[B[tr]]));P[te]=np.exp(m.predict(np.c_[F[B[te]],komsu(B[tr],B[te])]))
e=np.abs(np.round(P)-np.round(y[B]));al=y[B]<15;print('çapraz doğrulama: ortalama hata %.2f kat, ±1 kat içinde %%%.0f, ±2 %%%.0f'%(e[al].mean(),100*(e[al]<=1).mean(),100*(e[al]<=2).mean()),'| hep 4 desek',np.abs(4-y[B][al]).mean().round(2))
m=K().fit(np.c_[F[B],komsu(B,B)],np.log(y[B]));r=m.predict(np.c_[F,komsu(B,np.arange(len(c)))])
rn=np.random.default_rng(3);sd_=np.std(np.log(y[B][al])-np.log(P[al]));kt=np.exp(r+rn.normal(0,.16,len(r)));kt=np.where(bil,y,kt);kt=np.where(~bil&(a<30),np.minimum(kt,2),kt);kt=np.where(~bil,np.clip(kt,1,14),kt);kt=np.maximum(1,np.round(kt)).astype(int)
print('log artık',sd_.round(2),'kat dağılımı',np.bincount(np.minimum(kt,16)));np.savez('kat.npz',kt=kt,bil=bil,h=h)
