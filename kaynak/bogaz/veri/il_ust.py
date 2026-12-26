# ust0.pkl (il_kopru.py) -> geziye giden çizgiler: uç uca eklenir, korkuluk, duvar ve ayak yerleri hesaplanır, karolara bölünür
# python3 il_ust.py KARO DOKUM -> ust.pkl (karo -> bölümler, 'm' ayrıntılı merkez)
from il_yol import *
from il_zemin import Zemin
import collections,time,sys
T0=time.time();dy=lambda *a:print(*a,round(time.time()-T0),'sn',flush=True)
# çizgi türü: alt üç bit yol sınıfı, 8 caddeye gömülü ray, 16|5 refüj (üst üç bit genişliği, REF sırası), 16|4 tünel ağzı (üst üç bit yol sınıfı; iki nokta: ağız ve içeri yön; ilk bayrak 1 yamaçta, 0 düzde). Nokta bayrakları (o noktadan sonraki parça): 1 sol korkuluk, 2 sağ korkuluk, 4 bu noktada ayak, 8 köprü, 16 zeminde (yalnız ray), 32 bu uçta merdiven (üst geçit)
REF=[.5,.8,1.2,1.8,2.7,3.8,5.2,6.6]
def rdp(A,tut,e):
    n=len(A);k=np.zeros(n,bool);k[0]=k[-1]=True;k[tut]=True;s=np.flatnonzero(k);Y=[(a,b) for a,b in zip(s,s[1:]) if b-a>1]
    while Y:
        a,b=Y.pop();p=A[a];d=A[b]-p;q=A[a+1:b]-p;l=d@d;t=np.clip(q@d/max(l,1e-9),0,1);u=np.sqrt(((q-t[:,None]*d)**2).sum(1));m=int(np.argmax(u))
        if u[m]>e:
            m+=a+1;k[m]=True
            if m-a>1:Y.append((a,m))
            if b-m>1:Y.append((m,b))
    return np.flatnonzero(k)
kare=lambda x,z:('m',int((x-GX0)//1200),int((z-GZ0)//1200)) if GX0<x<GX1 and GZ0<z<GZ1 else (int((x-KX0)//KB),int((z-KZ0)//KB))
def main():
    ZM=Zemin(sys.argv[1],sys.argv[2])
    D=pickle.load(open('ust0.pkl','rb'));X,y,yT,sd=D['X'],D['y'],D['yT'],D['sd'];P=D['P'];yz=np.maximum(yT,0);S=D['S'];W=np.array(KAL)
    # karayolu köprüsünün yanında giden yaya çizgisi ayrı köprü sayılmaz
    YS=[s for s in S if s[2] and s[0]<5];yt=shapely.STRtree([shapely.LineString(X[s[1]]) for s in YS]);T=[]
    for s in S:
        if s[0] in(5,6,4) and s[2]:
            c=X[s[1]];m=len(c)//2;q=shapely.points(c);a,b=yt.query(q,'dwithin',distance=7.5);v=np.zeros(len(c),bool)
            for i,j in zip(a,b):
                if YS[j] is s or v[i]:continue
                E=YS[j][1];e=np.argmin(np.hypot(*(X[E]-c[i]).T));v[i]=abs(y[E[e]]-y[s[1][i]])<3.5 and np.hypot(*(X[E[e]]-c[i]))<W[YS[j][0]]/2+4.5
            if v.mean()>(.6 if s[0]>4 else 2):continue
        T.append(s)
    dy('yandaki yaya çizgileri çıktı',len(S)-len(T));S=T
    # uç uca ekle
    uc=collections.defaultdict(list)
    for i,s in enumerate(S):uc[s[1][0]].append(i);uc[s[1][-1]].append(i)
    gec=np.zeros(len(S),bool);Z=[]
    def yon(D_,b):a=X[D_[1]]-X[D_[0]] if b else X[D_[-1]]-X[D_[-2]];return a/(np.hypot(*a)+1e-9)
    def uzat(z,f,k,no):
        while 1:
            u=yon(z,0);en=.8;sec=None
            for i in uc[z[-1]]:
                if gec[i] or S[i][0]!=k or P[S[i][3]][4]!=P[S[no][3]][4]:continue
                d=S[i][1];c=d if d[0]==z[-1] else d[::-1]
                if c[0]!=z[-1]:continue
                w=yon(c,1)@u
                if w>en:en=w;sec=(i,c)
            if sec is None:return z,f
            gec[sec[0]]=True;z=z+list(sec[1][1:]);f=f+[S[sec[0]][2]]*(len(sec[1])-1)
    for i,s in enumerate(S):
        if gec[i]:continue
        gec[i]=True;z,f=uzat(list(s[1]),[s[2]]*(len(s[1])-1),s[0],i);z,f=uzat(z[::-1],f[::-1],s[0],i);Z.append((s[0],z[::-1],f[::-1],P[s[3]][4]))
    dy('zincir',len(Z))
    # kenarların hepsi (zemindeki yollar dahil): korkuluk ve ayak yeri ararken komşu yollara bakılır
    U,V,EI=D['U'],D['V'],D['EI'];ks=np.array([p[0] for p in P])[EI];zno={}
    for i,z in enumerate(Z):
        for a,b in zip(z[1],z[1][1:]):zno[(a,b)]=zno[(b,a)]=i
    ez=np.array([zno.get((a,b),-1) for a,b in zip(U,V)]);m=ks<5;U,V,ks,ez=U[m],V[m],ks[m],ez[m];ag=shapely.STRtree(shapely.linestrings(np.stack([X[U],X[V]],1)));ey=(y[U]+y[V])/2;dy('kenar ağacı',len(U))
    def yakin(q,h,zi,r_ek,alt):
        """q noktaları başka bir yolun içinde mi (alt: h'nin altında kalan yollar)"""
        o=np.zeros(len(q),bool);a,b=ag.query(shapely.points(q),'dwithin',distance=5.6+r_ek)
        if not len(a):return o
        A=X[U[b]];d=X[V[b]]-A;t=np.clip(((q[a]-A)*d).sum(1)/np.maximum((d**2).sum(1),1e-9),0,1);u=np.hypot(*(q[a]-A-t[:,None]*d).T);hy=y[U[b]]*(1-t)+y[V[b]]*t
        k=(u<W[ks[b]]/2+r_ek)&(ez[b]!=zi[a])&((hy<h[a]-2.6) if alt else (np.abs(hy-h[a])<1.9));o[a[k]]=True;return o
    MA=[];MB=[];MH=[];MZ_=[];yer=[]
    for i,(k,z,f,ry) in enumerate(Z):
        c=X[z];d=np.diff(c,axis=0);l=np.hypot(*d.T)+1e-9;n=np.stack([d[:,1]/l,-d[:,0]/l],1)*(W[k]/2+.2);o=(c[1:]+c[:-1])/2;yer.append((len(MH),len(l)));MA+=list(o+n);MB+=list(o-n);MH+=list((y[z[1:]]+y[z[:-1]])/2);MZ_+=[i]*len(l)
    MH=np.array(MH);MZ_=np.array(MZ_);sol=~yakin(np.array(MA),MH,MZ_,-.15,False);sag=~yakin(np.array(MB),MH,MZ_,-.15,False);dy('korkuluk',len(MH),'açık',int((~sol).sum()+(~sag).sum()))
    C_=collections.defaultdict(list);top=0;ayk=0;uk=collections.Counter(z[1][e] for z in Z for e in(0,-1))
    for z in Z:
        for q in set(z[1][1:-1]):uk[q]+=2
    for i,(k,z,f,ry) in enumerate(Z):
        c=X[z];h=y[z];a,n=yer[i];f=np.array(f+[f[-1]],int);B=np.zeros(len(z),int);B[:-1]|=sol[a:a+n]*1|sag[a:a+n]*2;B|=f*8
        # tek tük kopuk korkulukları kapat (bir iki parçalık boşluk ve adacıklar)
        for b in(1,2):
            v=(B[:-1]&b)>0
            if len(v)>2:o=v.copy();o[1:-1]=np.where((v[:-2]==v[2:]),v[:-2],v[1:-1]);B[:-1]=B[:-1]&~b|o*b
        if k in(5,6):
            for e_ in(0,-1):B[e_]|=32*(uk[z[e_]]<2 and f[e_]>0 and h[e_]-yz[z[e_]]>1.1)
        L=np.r_[0,np.cumsum(np.hypot(*np.diff(c,axis=0).T))];acik=h-yz[z]-1.3;ar={0:30,1:27,2:25,3:22,4:20,5:17,6:17,7:26}[k];son=-1e9;son=max(-ar*.4,-1e9)
        # ayaklar: alttaki yolun üstüne basmaz, birkaç birim kayabilir
        ad=[j for j in range(1,len(z)-1) if f[j] and f[j-1] and acik[j]>2.1]
        if ad:
            ad=np.array(ad);bs=yakin(c[ad],h[ad],np.full(len(ad),i),1.1,True);dar=yakin(c[ad],h[ad],np.full(len(ad),i),-1.3,True)
            for n_,j in enumerate(ad):
                # açıklık çok uzadıysa ayak alttaki yolun kenarına da basar
                if not bs[n_] and L[j]-son>=ar*(1.35 if yT[z[j]]<0 else 1) or not dar[n_] and L[j]-son>=ar*1.9:B[j]|=4;son=L[j];ayk+=1
        kose=np.flatnonzero(np.r_[True,B[1:]&59!=B[:-1]&59]|((B&4)>0));t=rdp(np.c_[c,h*1.6],kose,.22 if k<5 else .16);t=np.array(sorted(set(t)))
        # uzun düzlüklerde de ara nokta: alttaki araziyi yakalar
        q=[t[0]]
        for a_,b_ in zip(t,t[1:]):
            m=int((L[b_]-L[a_])//34)
            if m:q+=[a_+1+int(np.argmin(np.abs(L[a_+1:b_]-(L[a_]+(L[b_]-L[a_])*(j+1)/(m+1))))) for j in range(m) if b_-a_>1]
            q.append(b_)
        t=np.array(sorted(set(q)));c,h,B2=c[t],h[t],B[t];tip=k|(8 if ry=='tram' else 0)
        # karolara böl
        o=(c[1:]+c[:-1])/2;kn=[kare(x,zz) for x,zz in o];s=0
        for j in range(1,len(kn)+1):
            if j==len(kn) or kn[j]!=kn[s] or j-s>=250:
                C_[kn[s] if kn[s][0]!='m' else 'm'].append((tip,c[s:j+1],h[s:j+1],B2[s:j+1],kn[s]));top+=j-s;s=j
    dy('karo',len(C_),'parça',top,'ayak',ayk)
    # yer üstündeki raylar (köprü ve dolguda olanlar yukarıda geldi)
    def ekle(tip,c,B):
        nonlocal top
        o=(c[1:]+c[:-1])/2;kn=[kare(x,zz) for x,zz in o];s=0
        for j in range(1,len(kn)+1):
            if j==len(kn) or kn[j]!=kn[s] or j-s>=250:C_[kn[s] if kn[s][0]!='m' else 'm'].append((tip,c[s:j+1],np.zeros(j+1-s),np.full(j+1-s,B),kn[s]));top+=j-s;s=j
    PR=parcalar();n0=top
    for p in PR:
        if p['k']!=7 or p['kapali'] or p['kopru'] or p['g'].length<5:continue
        g=p['g'].simplify(.3);c=shapely.get_coordinates(shapely.segmentize(g,30));ekle(7|(8 if p['ray']=='tram' else 0),c,16)
    dy('zemindeki ray parçası',top-n0)
    # tünel ağızları: yer altındaki parçanın açık yola bağlandığı uç
    an=lambda q:(round(float(q[0]),1),round(float(q[1]),1));AC={}
    for p in PR:
        if p['kapali'] or p['k'] in(4,5,6) or p['k']==7 and p['ray']=='tram':continue
        c=shapely.get_coordinates(p['g']);AC.setdefault(an(c[0]),p);AC.setdefault(an(c[-1]),p)
    AG=[]
    for p in PR:
        if not p['kapali'] or p['yapim'] or p['k'] in(4,5,6) or p['g'].length<26:continue
        c=shapely.get_coordinates(p['g'])
        for a in(c,c[::-1]):
            q=AC.get(an(a[0]))
            if q is None or q['k']>3 and q['k']!=7:continue
            L=shapely.LineString(a);u=np.array(L.interpolate(9).coords[0])-a[0];u/=np.hypot(*u)+1e-9;h=ZM.oku(np.array([a[0][0],a[0][0]+u[0]*14,a[0][0]+u[0]*22]),np.array([a[0][1],a[0][1]+u[1]*14,a[0][1]+u[1]*22]))[0];AG.append((q['k'],a[0],u,int(max(h[1:])-h[0]>4.4),h[0]))
    # ağzın kutusundan başka bir yol ya da ray geçiyorsa duvar o yolu keser: çizilmez. Yan yana iki ağız üst üste binerse yalnız biri kalır
    AK=[p for p in PR if not p['kapali'] and not p['kopru'] and (p['k']<6 or p['k']==7)];AT=shapely.STRtree([p['g'] for p in AK]);dol=[];kes=0;AG.sort(key=lambda q:q[0]);yz_=0
    for k,a,u,yam,h in AG:
        if h<.6:continue
        w=W[k]/2+1.2;v=np.array([-u[1],u[0]]);kut=lambda f0,f1,e:shapely.Polygon([a+u*f0+v*e,a+u*f1+v*e,a+u*f1-v*e,a+u*f0-v*e]);ku=kut(1.2,14.,w)
        if any(shapely.length(shapely.intersection(ku.buffer(W[AK[j]['k']]*.35),AK[j]['g']))>(4. if shapely.distance(AK[j]['g'],shapely.Point(a))<.2 else .5) for j in AT.query(ku.buffer(4),'intersects')) or any(ku.intersection(q).area>.12*ku.area for q in dol):kes+=1;continue
        dol.append(ku)
        ekle(4|16|k<<5,np.array([a,a+u*8]),16|yam);yz_+=yam
    dy('tünel ağzı',len(dol),'yolu keseceği için çizilmeyen',kes,'yamaçta',yz_)
    # refüjler (il_refuj.py): zeminde, yüksekliği gezide araziden okunur
    for k,g,c in pickle.load(open('refuj.pkl','rb')):
        tip=5|16|int(np.argmin(np.abs(np.array(REF)-g)))<<5;o=(c[1:]+c[:-1])/2;kn=[kare(x,zz) for x,zz in o];s=0
        for j in range(1,len(kn)+1):
            if j==len(kn) or kn[j]!=kn[s] or j-s>=250:C_[kn[s] if kn[s][0]!='m' else 'm'].append((tip,c[s:j+1],np.zeros(j+1-s),np.full(j+1-s,16),kn[s]));top+=j-s;s=j
    dy('refüjle parça',top);CK={}
    for q,L in C_.items():
        x0,z0=(GX0,GZ0) if q=='m' else (KX0+q[0]*KB,KZ0+q[1]*KB);L.sort(key=lambda e:(e[4],e[0]));b1,b2,b3,b4=bytearray(),bytearray(),bytearray(),bytearray();px=pz=py=0
        for tip,c,h,B,_ in L:
            b1+=bytes((tip,len(c)))
            for (a,b),v,g in zip(c,h,B):
                a=round((a-x0)*4);b=round((b-z0)*4);v=round(v*8);vz(b2,a-px);vz(b2,b-pz);vz(b3,v-py);b4.append(int(g));px,pz,py=a,b,v
        CK[q]=[bytes(v) for v in(b1,b2,b3,b4)]
    pickle.dump(CK,open('ust.pkl','wb'));bm=sum(map(len,CK.get('m',[])));dy('merkez',bm//1024,'KB ham',len(zlib.compress(b''.join(CK['m']),9))//1024,'KB sıkı; karolar',sum(sum(map(len,v)) for k,v in CK.items() if k!='m')//1024,'KB ham')
if __name__=='__main__':main()
