# Merkez alanın dışındaki, il sınırı içindeki binaların ayak izlerini sade parçalara böler -> sekil_il.pkl  (sekil.py isle)
from il_ortak import *
import pickle,time
from multiprocessing import Pool
from sekil import isle
if __name__=='__main__':
    T0=time.time();K=np.load('kat_il.npz');c,a=K['c'],K['a'];ip=pickle.load(open('sinirg.pkl','rb'))[0];il=shapely.union_all(ip).buffer(40);shapely.prepare(il)
    m=~((c[:,0]>GX0+15)&(c[:,0]<GX1-15)&(c[:,1]>GZ0+15)&(c[:,1]<GZ1-15))&(a>22)&(K['bil']>>3!=99);m[m]=shapely.contains_xy(il,c[m,0],c[m,1]);J=np.flatnonzero(m);print('bina',len(J),flush=True)
    t,g=oku('i_bina',['geometry']);w=shapely.to_wkb(shapely.simplify(g[J],.35));del t,g
    with Pool(3) as p:R=[k for o in p.imap(isle,zip(J.tolist(),w),chunksize=2000) for k in o]
    pickle.dump(R,open('sekil_il.pkl','wb'),protocol=5);r=sum(k[0]=='r' for k in R);print('dikdörtgen',r,'çokgen',len(R)-r,round(time.time()-T0),'sn')
