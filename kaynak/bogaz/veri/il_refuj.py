# Bölünmüş yolların refüjü: karşılıklı iki tek yönlü çizginin ortası; aynı yöndeki ana yol ile yan yolun ayırıcısı da burada çıkar. Aradaki dar boşluk zemin dokusunda seçilmez; refüj ayrı bir ağ olarak çizilir
# python3 il_refuj.py -> refuj.pkl: [(sınıf, genişlik, noktalar)]
from il_yol import *
import time
T0=time.time();dy=lambda *a:print(*a,round(time.time()-T0),'sn',flush=True)
ADIM=7.
def main():
    P=[p for p in parcalar() if not p['kapali'] and p['ok'] and p['k']<5];T=[(i,p) for i,p in enumerate(P) if p['k']<3 and p['ty'] and not p['kopru']]
    # çizgileri kısa kenarlara böl (yön korunur)
    A=[];B=[];E=[];K=[]
    for i,p in T:
        c=shapely.get_coordinates(p['g'].simplify(.25));c=c[::-1] if p['ty']<0 else c;A.append(c[:-1]);B.append(c[1:]);E+=[i]*(len(c)-1);K+=[p['k']]*(len(c)-1)
    A=np.concatenate(A);B=np.concatenate(B);E=np.array(E);K=np.array(K);d=B-A;L=np.hypot(*d.T);u=d/np.maximum(L,1e-6)[:,None];T1=shapely.STRtree(shapely.linestrings(np.stack([A,B],1)));dy('kenar',len(E))
    # örnek noktalar
    n=np.maximum(1,np.ceil(L/ADIM)).astype(int);kn=np.repeat(np.arange(len(E)),n);s=np.concatenate([np.arange(m)/m for m in n]);X=A[kn]+d[kn]*s[:,None];son=np.r_[E[kn][1:]!=E[kn][:-1],True];X=np.concatenate([X,B[kn[son]]]);kn=np.r_[kn,kn[son]];sira=np.lexsort((np.r_[s,np.full(son.sum(),1.)],kn));X=X[sira];kn=kn[sira];U=u[kn];W=np.array(KAL)
    a,b=T1.query(shapely.points(X),'dwithin',distance=16.5);cs=(U[a]*u[b]).sum(1);m=(np.abs(cs)>.93)&(E[kn[a]]!=E[b]);a,b,cs=a[m],b[m],cs[m];t=np.clip(((X[a]-A[b])*d[b]).sum(1)/np.maximum(L[b]**2,1e-9),0,1);q=A[b]+d[b]*t[:,None];v=q-X[a];h=np.hypot(*v.T);sl=(U[a][:,0]*v[:,1]-U[a][:,1]*v[:,0])<0   # karşı yön soldadır (z güneye artar)
    m=sl&(h>2.6)&(np.abs((v*U[a]).sum(1))<h*.5);a,b,q,h,cs=a[m],b[m],q[m],h[m],cs[m];o=np.lexsort((h,a));a,b,q,h,cs=a[o],b[o],q[o],h[o],cs[o];ilk=np.r_[True,a[1:]!=a[:-1]];a,b,q,h,cs=a[ilk],b[ilk],q[ilk],h[ilk],cs[ilk]   # soldaki en yakın yol
    gen=h-(W[K[kn[a]]]+W[K[b]])/2;m=np.where(cs<0,(gen<7)&(E[kn[a]]<E[b]),(gen>.35)&(gen<4.6));a,b,q,h,gen=a[m],b[m],q[m],h[m],gen[m];O=(X[a]+q)/2;dy('refüj noktası',len(a))
    # kavşakta kesilir: başka yönden gelen yolun içine düşen nokta atılır
    C=[];D=[];KK=[]
    for p in P:
        if p['kopru']:continue
        c=shapely.get_coordinates(p['g']);C.append(c[:-1]);D.append(c[1:]);KK+=[p['k']]*(len(c)-1)
    C=np.concatenate(C);D=np.concatenate(D);KK=np.array(KK);dd=D-C;LL=np.maximum(np.hypot(*dd.T),1e-6);T2=shapely.STRtree(shapely.linestrings(np.stack([C,D],1)));i,j=T2.query(shapely.points(O),'dwithin',distance=5.);co=np.abs((U[a[i]]*dd[j]).sum(1)/LL[j]);t=np.clip(((O[i]-C[j])*dd[j]).sum(1)/LL[j]**2,0,1);h2=np.hypot(*(O[i]-C[j]-dd[j]*t[:,None]).T);k=(h2<W[KK[j]]/2+1.6)&(co<.85);kot=np.zeros(len(O),bool);kot[i[k]]=True;dy('kavşakta',int(kot.sum()))
    R=[];bas=None;pc=E[kn[a]];par=[]
    def bit():
        if len(par)>1:
            z=O[par];g=float(np.median(gen[par]));l=shapely.LineString(z)
            if l.length>16:R.append((int(K[kn[a[par[0]]]]),max(.5,g),shapely.get_coordinates(l.simplify(.3))))
        par.clear()
    for i in range(len(a)):
        if kot[i] or par and (pc[i]!=pc[par[-1]] or a[i]!=a[par[-1]]+1 or abs(gen[i]-gen[par[0]])>.9 or np.hypot(*(O[i]-O[par[-1]]))>ADIM*2.2):bit()
        if not kot[i]:par.append(i)
    bit();pickle.dump(R,open('refuj.pkl','wb'));dy('refüj',len(R),'km',round(sum(np.hypot(*np.diff(r[2],axis=0).T).sum() for r in R)/O_/1000))
O_=.62
if __name__=='__main__':main()
