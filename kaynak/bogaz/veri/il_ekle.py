# Son adım: yolları ve üst yapıyı (köprü, viyadük, ray) dosyalara yazar. python3 il_ekle.py BOGAZ_KLASORU  (istanbul.bin, il/i-j.bin)
# il_karo.py'den sonra il_kopru.py, il_ust.py ve bu betik sırayla çalışır; dosyadaki eski yol bölümlerinin yerine geçer, yinelenebilir
from il_yol import *
from il_zemin import ac
import sys,time,collections
from multiprocessing import Pool
T0=time.time();dy=lambda *a:print(*a,round(time.time()-T0),'sn',flush=True);BOG=sys.argv[1]
SD=[.7,.7,.7,.9,.9,.9,1.3,1.3]
def yolla():
    """karo -> [(tür, noktalar)]. Tür: sınıf 0-7, +8 elle kurulan köprünün üstü, +16 üst yapıda çizilen köprü, +32 tek yön (çizgi yönünde)"""
    P=parcalar();el=set(pickle.load(open('ust0.pkl','rb'))['el'].tolist());K=collections.defaultdict(list);hil=lambda x,y:(int(y//150),int(x//10) if int(y//150)%2 else -int(x//10))
    for i,p in enumerate(P):
        if p['kapali'] or not p['ok'] or p['ray']=='subway':continue
        k=p['k'];g=p['g'].simplify(SD[k]) if k<3 else p['g'].simplify(SD[k]);c=shapely.get_coordinates(g);c=c[::-1] if p['ty']<0 else c;t=k|(8 if i in el else 16 if p['kopru'] else 0)|(32 if p['ty'] else 0);b=(c[:,0].min(),c[:,1].min(),c[:,0].max(),c[:,1].max())
        if b[2]>GX0+2 and b[0]<GX1-2 and b[3]>GZ0+2 and b[1]<GZ1-2:
            for l in shapely.get_parts(shapely.intersection(shapely.LineString(c),MER)):
                if l.geom_type=='LineString' and l.length>3:K['m'].append((t,shapely.get_coordinates(l)))
        if b[0]>GX0+24 and b[2]<GX1-24 and b[1]>GZ0+24 and b[3]<GZ1-24:continue
        a0,a1=int((b[0]-24-KX0)//KB),int((b[2]+24-KX0)//KB);b0,b1=int((b[1]-24-KZ0)//KB),int((b[3]+24-KZ0)//KB)
        for a in range(max(a0,0),min(a1,KNX-1)+1):
            for e in range(max(b0,0),min(b1,KNZ-1)+1):
                if (a,e) not in VAR:continue
                q=shapely.clip_by_rect(shapely.LineString(c),KX0+a*KB-24,KZ0+e*KB-24,KX0+a*KB+KB+24,KZ0+e*KB+KB+24)
                for l in shapely.get_parts(q):
                    if l.geom_type=='LineString' and l.length>3:K[a,e].append((t,shapely.get_coordinates(l)))
    R={}
    for q,L in K.items():
        o=(GX0,GZ0) if q=='m' else (KX0+q[0]*KB,KZ0+q[1]*KB);Y=[(t,c[a:a+251]-o) for t,c in L for a in range(0,len(c)-1,250)];Y.sort(key=lambda e:(e[0]&7,)+hil(*e[1][0]));R[q]=cizgi(Y)
    dy('yollar',len(R),'karo',sum(len(v[0])//2 for v in R.values()),'çizgi');return R
MER=shapely.box(GX0+2,GZ0+2,GX1-2,GZ1-2)
VAR={tuple(map(int,f[:-4].split('-'))) for f in os.listdir(f'{BOG}/il')}
def yaz(w):
    q,y,u=w;f=f'{BOG}/il/{q[0]}-{q[1]}.bin';b,S=ac(f);S=S[:21];S[16],S[17]=y;S+=u;Z=paketle(b,S);open(f,'wb').write(Z);return len(Z)
if __name__=='__main__':
    Y=yolla();U=pickle.load(open('ust.pkl','rb'));bos=[b'']*4
    b,S=ac(f'{BOG}/istanbul.bin');S=S[:41];S[24+7],S[24+8]=Y['m'];S+=U['m'];Z=paketle(b,S);print('istanbul.bin',os.path.getsize(f'{BOG}/istanbul.bin'),'->',len(Z));open(f'{BOG}/istanbul.bin','wb').write(Z)
    with Pool(3) as p:n=sum(p.imap_unordered(yaz,[(q,Y.get(q,(b'',b'')),U.get(q,bos)) for q in sorted(VAR)],chunksize=16))
    dy('karolar',n//1024,'KB')
