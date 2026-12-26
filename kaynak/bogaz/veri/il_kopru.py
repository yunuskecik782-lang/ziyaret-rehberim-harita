# Köprü, viyadük, üst geçit ve yaklaşım rampaları: hangi yol üstten geçiyorsa tabliyesi alttakinin üstüne kalkar, iki uçta zemine iner
# python3 il_kopru.py KARO_KLASORU DOKUM -> ust.pkl. DOKUM: hm.f32, sd.f32 (merkezin arazisi) ve kopruler.json (elle kurulan köprülerin ekseni)
# Yükseklikler gezinin düşey ölçeğindedir (metrenin 0,8'i). Haritada tabliye yüksekliği yoktur; geçiş payı ve eğim karayolu ölçülerinden alınır
from il_yol import *
from il_zemin import Zemin
import sys,json,heapq,collections,time
from scipy.sparse import coo_matrix
from scipy.sparse.linalg import spsolve
PAY={0:5.,1:5.,2:5.,3:4.8,4:4.6,5:3.6,6:3.4,7:5.8}      # altta kalan yolun üstünde bırakılan yer (yol yüzeyinden tabliye yüzeyine)
EGIM={0:.055,1:.07,2:.08,3:.10,4:.12,5:.5,6:.9,7:.04}    # yükselmenin yol boyunca sönmesi
T0=time.time();dy=lambda *a:print(*a,round(time.time()-T0),'sn',flush=True)
def main():
    Z=Zemin(sys.argv[1],sys.argv[2]);P=parcalar();NO=np.array([i for i,p in enumerate(P) if not p['kapali'] and (p['ok'] or p['kopru'])]);P=[P[i] for i in NO];G=np.array([p['g'] for p in P]);KP=np.array([p['kopru'] for p in P])
    # elle kurulan köprüler: ayak izi ve yüksekliği
    EL=[];EY=[]
    for k in json.load(open(f'{sys.argv[2]}/kopruler.json')):A=np.array(k['A']);EL.append(shapely.LineString(A[:,:2]).buffer(k['w']/2+4,cap_style='flat'));EY.append(A)
    TAS=[shapely.LineString(q).buffer(9) for q in([(-22313.8,-90.4),(-22426.6,-70.1),(-22507.6,-55.2),(-22592.9,-39.9),(-22650.5,-27.8),(-22719.8,-11.8)],[(-39961,-3978.3),(-39997.6,-3987.8),(-40127.8,-4025.1)])]
    elde=shapely.union_all(EL+TAS);shapely.prepare(elde);pay=np.array([shapely.length(shapely.intersection(g,elde))/max(g.length,.01) if b else 0 for g,b in zip(G,shapely.intersects(elde,G))])
    el=pay>.6;KB_=np.flatnonzero(KP&~el);dy('köprü parçası',len(KB_),'elle kurulan',int((KP&el).sum()))
    yak=np.zeros(len(P),bool);yak[KB_]=True;T=shapely.STRtree(G);a,b=T.query(G[KB_],'dwithin',distance=170);yak[b]=True;I=np.flatnonzero(yak);dy('yakın parça',len(I))
    # çizge: köşeler ortaksa yollar bağlıdır
    an={};X=[];E=[];DZ={}
    def dugum(x,z):
        # aynı kavşağın köşesi parçadan parçaya birkaç santim kayabilir: 9 cm içindeki en yakın düğüm alınır
        k=(math.floor(x/.1),math.floor(z/.1));en=.09;ix=-1
        for a in(-1,0,1):
            for b in(-1,0,1):
                for j in an.get((k[0]+a,k[1]+b),()):
                    m=math.hypot(X[j][0]-x,X[j][1]-z)
                    if m<en:en=m;ix=j
        if ix<0:ix=len(X);X.append((x,z));an.setdefault(k,[]).append(ix)
        return ix
    for i in I:
        c=shapely.get_coordinates(G[i]);st=7. if KP[i] else 11.;D=[dugum(*c[0])]
        for p,q in zip(c,c[1:]):
            l=math.hypot(*(q-p))
            if l<.03:continue
            n=max(1,math.ceil(l/st))
            for j in range(1,n):X.append(tuple(p+(q-p)*j/n));D.append(len(X)-1)
            D.append(dugum(*q))
        D=[d for j,d in enumerate(D) if j==0 or d!=D[j-1]]
        if len(D)<2:continue
        DZ[i]=D
        for u,v in zip(D,D[1:]):E.append((u,v,math.hypot(X[u][0]-X[v][0],X[u][1]-X[v][1]),i))
    X=np.array(X);N=len(X);yT,sd=Z.oku(X[:,0],X[:,1]);yz=np.maximum(yT,0.);dy('düğüm',N,'kenar',len(E))
    KE=np.array([KP[e[3]] for e in E]);U=np.array([e[0] for e in E]);V=np.array([e[1] for e in E]);LN=np.array([e[2] for e in E]);EI=np.array([e[3] for e in E]);SK=np.array([p['k'] for p in P])
    kd=np.zeros(N,bool);kd[U[KE]]=kd[V[KE]]=True;zd=np.zeros(N,bool);zd[U[~KE]]=zd[V[~KE]]=True
    # elle kurulan köprülerin üstündeki düğümler: tabliyenin yüksekliği
    sab=np.full(N,np.nan)
    for g,A in zip(EL,EY):
        m=np.flatnonzero(shapely.contains_xy(g,X[:,0],X[:,1]))
        for q in m:
            j=np.argmin((A[:,0]-X[q,0])**2+(A[:,1]-X[q,1])**2)
            if A[j,2]-A[j,3]>.4:sab[q]=max(A[j,2],-9 if np.isnan(sab[q]) else sab[q])
    # taban: köprü üstündeki düğümler iki uçtaki zeminin arasında gergin ip gibi durur
    B=np.maximum(yT,1.6);sbt=~np.isnan(sab);B[sbt]=sab[sbt];ic=kd&~zd&~sbt;ix=np.full(N,-1);ix[ic]=np.arange(ic.sum());n=int(ic.sum());w=1/np.maximum(LN,.3);R=[];Cc=[];Vv=[];rhs=np.zeros(n)
    for u,v,q in((U,V,w),(V,U,w)):
        m=KE&(ix[u]>=0);R+=[ix[u[m]]];Cc+=[ix[u[m]]];Vv+=[q[m]];i2=m&(ix[v]>=0);R+=[ix[u[i2]]];Cc+=[ix[v[i2]]];Vv+=[-q[i2]];d=m&(ix[v]<0);np.add.at(rhs,ix[u[d]],q[d]*B[v[d]])
    R=np.r_[tuple(R)];Cc=np.r_[tuple(Cc)];Vv=np.r_[tuple(Vv)];R=np.r_[R,np.arange(n)];Cc=np.r_[Cc,np.arange(n)];Vv=np.r_[Vv,np.full(n,1e-7)];rhs+=1e-7*(yz[ic]+5)
    B[ic]=spsolve(coo_matrix((Vv,(R,Cc)),shape=(n,n)).tocsr(),rhs);dy('gergin ip')
    # komşuluk
    KM=[[] for _ in range(N)]
    for u,v,l,i in zip(U,V,LN,EI):KM[u].append((v,l,i));KM[v].append((u,l,i))
    def yay(r,kenar):
        """yükselmeyi yol boyunca azalarak yayar (büyükten küçüğe)"""
        H=[(-r[q],q) for q in np.flatnonzero(r>.02)];heapq.heapify(H)
        while H:
            a,q=heapq.heappop(H);a=-a
            if a<r[q]-1e-6:continue
            for m,l,i in KM[q]:
                if sbt[m]:continue
                t=a-l*(.03 if KP[i] and SK[i]>4 else EGIM[SK[i]])   # üst geçidin tabliyesi düz gider, uçta merdivenle iner
                if t>r[m]+.01 and t>.02:r[m]=t;heapq.heappush(H,(-t,m))
        return r
    # köprü boyunca uçtan uzaklık: ortaya doğru en az geçiş payı kadar kalkar
    uz=np.where(kd&(zd|sbt),0,1e9);H=[(0.,q) for q in np.flatnonzero(uz==0)];heapq.heapify(H);enk=np.full(N,9)
    for q in np.flatnonzero(kd):enk[q]=min(SK[i] for _,_,i in KM[q] if KP[i])
    while H:
        a,q=heapq.heappop(H)
        if a>uz[q]:continue
        for m,l,i in KM[q]:
            if KP[i] and a+l<uz[m]:uz[m]=a+l;heapq.heappush(H,(a+l,m))
    eg=np.array([EGIM.get(k,.1) for k in enk]);LB=np.where(kd,np.maximum(B,yz+np.minimum(np.where(enk>4,3.2,4.8),uz*eg)),B);LB[sbt]=sab[sbt]
    # geçişler: a üstte, b altta
    KI=[i for i in KB_ if i in DZ];KS=[];a,b=T.query(G[KI],'intersects');sv=np.array([max(p['sv'],1) if p['kopru'] else p['sv'] for p in P]);say=0
    for p,q in zip(a,b):
        i=KI[p];j=int(q)
        if i==j or j not in DZ or sv[i]<=sv[j] or el[j] and KP[j]:continue
        x=shapely.intersection(G[i],G[j]);D=DZ[i];XD=X[D];ort=set(D)&set(DZ[j])
        for c in shapely.get_coordinates(x):
            if any(abs(X[o]-c).max()<.4 for o in ort):continue
            d=np.hypot(*(XD-c).T);r=(KAL[SK[j]]+KAL[SK[i]]*.35)/2+1.5;m=[D[o] for o in np.flatnonzero(d<max(r,d.min()+.1))];dj=np.hypot(*(X[DZ[j]]-c).T);o=int(np.argmin(dj));KS.append((sv[i],m,DZ[j][o],1.6 if SK[i]>4 and SK[j] in(5,6) else PAY[SK[j]]-(.6 if SK[i]>4 else 0)));say+=1
    KS.sort(key=lambda k:k[0]);dy('geçiş',say)
    r=np.maximum(LB-B,0);r[sbt]=0;r=yay(r,None)
    for t in range(6):
        dg=0
        for s,m,o,p in KS:
            h=B[o]+r[o]+p
            for q in m:
                if not sbt[q] and h>B[q]+r[q]+.03:r[q]=h-B[q];dg+=1
        r=yay(r,None);dy('tur',t,'değişen',dg)
        if not dg:break
    # yumuşatma: alt sınırın altına inmeden
    alt=np.maximum(LB-B,0)
    for s,m,o,p in KS:
        for q in m:alt[q]=max(alt[q],B[o]+r[o]+p-B[q]-.05)
    alt[sbt]=0
    for t in range(14):
        s=np.zeros(N);c=np.zeros(N);np.add.at(s,U,r[V]*w);np.add.at(c,U,w);np.add.at(s,V,r[U]*w);np.add.at(c,V,w);r=np.maximum(alt,.5*r+.5*s/np.maximum(c,1e-6));r[sbt]=0
    y=B+r;dy('yükseklik hazır; en yüksek',np.sort((y-yz)[kd])[-5:].round(1))
    # çıkacak çizgiler: köprülerin tümü, zeminden kalkmış yaklaşım rampaları
    S=[]
    for i,D in DZ.items():
        if pay[i]>.6:continue
        if KP[i]:S.append([SK[i],D,1,i]);continue
        q=[o for o in range(len(D)) if r[D[o]]>.3 and not sbt[D[o]]]
        if not q or SK[i] in(5,6):continue
        bas=0
        for j in range(len(q)):
            if j+1==len(q) or q[j+1]!=q[j]+1:
                a_,b_=max(0,q[bas]-1),min(len(D)-1,q[j]+1);bas=j+1
                if b_>a_:S.append([SK[i],D[a_:b_+1],0,i])
    dy('çizgi',len(S),'köprü',sum(s[2] for s in S),'uzunluk km',round(sum(np.hypot(*(np.diff(X[s[1]],axis=0)).T).sum() for s in S)/O/1000))
    pickle.dump(dict(S=S,X=X,y=y,yT=yT,sd=sd,r=r,P=[(P[i]['k'],bool(KP[i]),int(sv[i]),P[i]['ty'],P[i]['ray']) for i in range(len(P))],U=U,V=V,EI=EI,el=NO[np.flatnonzero(KP&el)]),open('ust0.pkl','wb'),protocol=5);dy('yazıldı')
if __name__=='__main__':main()
