# ayak izlerini sade parçalara ayırır: dikdörtgen ya da çatısı örtüşen çokgen (gerekirse köşelerinden kesilir)
import numpy as np,shapely,math,pickle,sys
from multiprocessing import Pool
from kaplama import yukle
Qz=.25
def imza(P):
    x,y=P[:,0],P[:,1];return .5*(np.dot(x,np.roll(y,-1))-np.dot(y,np.roll(x,-1)))
def eksen(P):
    """en küçük çevreleyen dikdörtgen: merkez, yön, w>=d"""
    b=None
    for i in range(len(P)):
        d=P[(i+1)%len(P)]-P[i];l=math.hypot(*d)
        if l<.4:continue
        c,s=d/l;u=P@[c,s];v=P@[-s,c];w=u.max()-u.min();e=v.max()-v.min()
        if b is None or w*e<b[0]:b=(w*e,(u.max()+u.min())/2,(v.max()+v.min())/2,c,s,w,e)
    if b is None:return None
    _,um,vm,c,s,w,e=b;x,y=um*c-vm*s,um*s+vm*c
    if e>w:c,s,w,e=-s,c,e,w
    return x,y,c,s,w,e
def mahya(P,E):
    """her köşenin mahyadaki karşılığı; yamalar parçayı boşluksuz örtüyorsa doğru"""
    x,y,c,s,w,e=E;L=max(0,(w-e)/2);t=np.clip((P[:,0]-x)*c+(P[:,1]-y)*s,-L,L);return np.c_[x+t*c,y+t*s]
def ortusur(P,R):
    a=np.roll(P,-1,0);b=np.roll(R,-1,0);cr=lambda o,p,q:(p[:,0]-o[:,0])*(q[:,1]-o[:,1])-(p[:,1]-o[:,1])*(q[:,0]-o[:,0]);A=cr(P,a,b)/2;B=cr(P,b,R)/2;T=imza(P)
    return A.min()>-.02*T and B.min()>-.02*T and abs(A.sum()+B.sum()-T)<.03*T
def temiz(P,tol=.32):
    """neredeyse düz köşeleri ve kısa kenarları atar; P: (n,3) üçüncü sütun kenar duvar mı"""
    P=[tuple(p) for p in P];ch=True
    while ch and len(P)>3:
        ch=False
        for i in range(len(P)):
            a,b,c=P[i-1],P[i],P[(i+1)%len(P)];ax,ay=c[0]-a[0],c[1]-a[1];l=math.hypot(ax,ay)
            if l<1e-6 or abs((b[0]-a[0])*ay-(b[1]-a[1])*ax)/l<tol and a[2]==b[2] or math.hypot(b[0]-a[0],b[1]-a[1])<.3:del P[i];ch=True;break
    return np.array(P)
def kes(P,der=0):
    """(n,3) çokgen -> çatısı düzgün parçalar"""
    P=temiz(P)
    if len(P)<3 or abs(imza(P))<2.2:return []
    E=eksen(P[:,:2])
    if E is None or E[5]<1.1:return []
    if ortusur(P[:,:2],mahya(P[:,:2],E)) and (len(P)<=14):return [P]
    if der>14:return []
    n=len(P);en=None
    for i in range(n):
        a,b,c=P[i-1,:2],P[i,:2],P[(i+1)%n,:2];cr=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])
        if cr>=-1e-9:continue
        for d in(b-a,b-c):
            l=math.hypot(*d);d=d/l
            # ışın: b'den içeri doğru, karşı kenara kadar
            t0=None
            for j in range(n):
                if j==i or (j+1)%n==i:continue
                p,q=P[j,:2],P[(j+1)%n,:2];r=q-p;den=d[0]*r[1]-d[1]*r[0]
                if abs(den)<1e-9:continue
                w=p-b;t=(w[0]*r[1]-w[1]*r[0])/den;u=(w[0]*d[1]-w[1]*d[0])/den
                if t>1e-6 and -1e-9<=u<=1+1e-9 and (t0 is None or t<t0[0]):t0=(t,j,u)
            if t0 and (en is None or t0[0]<en[0]):en=(t0[0],i,t0[1],t0[2],d)
    if en is None:
        # içbükey köşe yok ama uzun ince: ortadan böl
        x,y,c,s,w,e=E;k=np.argsort((P[:,0]-x)*c+(P[:,1]-y)*s);return []
    t,i,j,u,d=en;y=P[i,:2]+d*t
    # i -> kesim -> j+1.. i   ve  i.. j -> kesim -> i
    def hal(a,b):
        o=[];k=a
        while True:
            o.append(k)
            if k==b:break
            k=(k+1)%n
        return o
    A=[P[k] for k in hal(i,j)]+[np.array([y[0],y[1],0.])]          # i..j, kesim noktası (kesimden i'ye duvar yok)
    B=[np.array([P[i,0],P[i,1],0.]),np.array([y[0],y[1],P[j,2]])]+[P[k] for k in hal((j+1)%n,(i-1)%n)]
    return kes(np.array(A),der+1)+kes(np.array(B),der+1)
def isle(w):
    i,b=w;g=shapely.from_wkb(b);o=[]
    for q in shapely.get_parts(g):
        if q.area<4:continue
        q=q.simplify(.3)
        if q.is_empty or q.geom_type!='Polygon':continue
        h=[r for r in q.interiors if shapely.Polygon(r).area>14]
        if h: # avlu: avlunun ortasından ikiye böl
            q=shapely.Polygon(q.exterior,h);x0,y0,x1,y1=q.bounds;L=[q]
            for r in h:
                m=shapely.Polygon(r);ax=eksen(np.array(r.coords)[:-1])
                if ax is None:continue
                x,y,c,s,_,_=ax;M=[]
                for z in L:
                    if not z.intersects(m.buffer(.01)):M.append(z);continue
                    cz=shapely.LineString([(x-c*900,y-s*900),(x+c*900,y+s*900)]);M+=[k for k in shapely.get_parts(shapely.ops.split(z,cz)) if k.area>2]
                L=M
            kesim=True
        else:L=[shapely.Polygon(q.exterior)];kesim=False
        dis=q.boundary
        for k in L:
            if len(k.interiors):k=shapely.Polygon(k.exterior)
            P=np.array(k.exterior.coords)[:-1]
            if len(P)<3:continue
            if imza(P)<0:P=P[::-1]
            if kesim:
                orta=(P+np.roll(P,-1,0))/2;w_=(shapely.distance(dis,shapely.points(orta))<.05).astype(float)
            else:w_=np.ones(len(P))
            if not kesim and len(P)<=8:
                E=eksen(P)
                if E and imza(P)/(E[4]*E[5])>.93 and E[5]>1.4 and max(E[4],E[5])<63:o.append(('r',i,E));continue
            for z in kes(np.c_[P,w_]):o.append(('p',i,z))
    return o
import shapely.ops
if __name__=='__main__':
    t,g=yukle();ug=t['is_underground'].to_pylist();wk=shapely.to_wkb(g);J=[(i,wk[i]) for i in range(len(g)) if not ug[i]]
    with Pool(4) as p:R=[k for o in p.imap(isle,J,chunksize=2000) for k in o]
    pickle.dump(R,open('sekil.pkl','wb'));r=[k for k in R if k[0]=='r'];q=[k for k in R if k[0]=='p'];nv=np.array([len(k[2]) for k in q])
    al=np.zeros(len(g))
    for k in R:al[k[1]]+=k[2][4]*k[2][5] if k[0]=='r' else abs(imza(k[2]))
    G=shapely.area(g);print('dikdörtgen',len(r),'çokgen',len(q),'köşe',nv.sum(),np.bincount(nv));print('alan oranı',al.sum()/G.sum(),'boş kalan >20',((al==0)&(G>20)).sum(),'eksik',((al<.8*G)&(G>40)).sum())
