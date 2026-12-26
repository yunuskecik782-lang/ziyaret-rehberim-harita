# Kıyı kenarları: haritadaki gerçek kıyı çizgisinden rıhtım, taş dolgu, dalgakıran, iskele, yüzer iskele ve bağlı tekneler
# python3 il_kiyi.py -> kiyi.pkl (deniz2: arazinin ıslak sayılacağı alan, hat: kıyı boyu şeritler, kap: çokgenler, tek: tekneler)
# Arazi 12 birimlik ızgarada durduğu için dar mendirekler orada kaybolur ya da kum yığınına döner; burada ayrı ağ olarak çıkarılırlar
from il_ortak import *
import pickle,time,collections,os,sys,shapely.ops
T0=time.time();dy=lambda *a:print(*a,round(time.time()-T0),'sn',flush=True)
DAR=9.   # bunun iki katından dar kara parçası arazide değil, ayrı ağda durur
KUTU=shapely.box(KX0,KZ0,KX0+KNX*KB,KZ0+KNZ*KB)
def cok(g):return [p for p in shapely.get_parts(g) if p.geom_type=='Polygon' and not p.is_empty]
def duz(g):   # iç içe topluluklardan yalnız çokgenler
    O_=[]
    for p in shapely.get_parts(g):O_+=duz(p) if p.geom_type in('GeometryCollection','MultiPolygon') else [p] if p.geom_type=='Polygon' and p.area>.5 else []
    return O_
def deniz():
    D=shapely.from_wkb(pickle.load(open('su.pkl','rb'))['deniz']);D=shapely.intersection(shapely.make_valid(D),KUTU);D=shapely.make_valid(shapely.simplify(shapely.unary_union(D),.35));return D
KP={'deniz2':None}
MER=shapely.box(GX0,GZ0,GX1,GZ1)
# engel: elle kurulan iskeleler ve Cibali yat iskelesi (merkezde yinelenmesin): x, z, yarıçap
def main():
    S=deniz();dy('deniz',shapely.get_num_coordinates(S),'nokta')
    t,ga=oku('i_altyapi',['geometry','subtype','class']);ca=np.array([str(v) for v in t['class'].to_pylist()]);al=lambda *k:ga[np.isin(ca,k)]
    t,gk=oku('i_kullanim',['geometry','subtype','class']);ck=np.array([str(v) for v in t['class'].to_pylist()]);t,gz=oku('i_arazi',['geometry','subtype','class']);cz=np.array([str(v) for v in t['class'].to_pylist()]);dy('katmanlar')
    kb=shapely.prepare;yak=S.buffer(60,quad_segs=1);kb(yak);kyk=lambda G,r:shapely.unary_union(shapely.buffer(shapely.make_valid(G[shapely.intersects(yak,G)]),r,quad_segs=2))
    marina=kyk(gk[ck=='marina'],5);liman=kyk(np.concatenate([gk[np.isin(ck,('industrial','port','harbour'))],al('quay')]),14);asker=kyk(gk[ck=='military'],8);vapur=kyk(al('ferry_terminal'),34);vapurA=kyk(al('ferry_terminal'),260);plaj=kyk(gz[np.isin(cz,('beach','sand','shingle'))],8);kaya=kyk(gz[np.isin(cz,('bare_rock','rock','cliff','islet'))],10);iskl=al('pier');iskl=iskl[shapely.intersects(yak,iskl)];mend=al('breakwater','groyne');mend=mend[shapely.intersects(yak,mend)]
    yap=shapely.unary_union([marina,liman,vapur,kyk(iskl,20),kyk(mend,20)]);[kb(v) for v in(marina,liman,asker,vapur,vapurA,plaj,kaya,yap)];T=np.load('taban.npz');YG=nd.maximum_filter(T['yog'],5);yogc=lambda q:nd.map_coordinates(YG,((q[:,1]-KZ0)/C,(q[:,0]-KX0)/C),order=1,mode='nearest');yog=lambda q:nd.map_coordinates(T['yog'],((q[:,1]-KZ0)/C,(q[:,0]-KX0)/C),order=1,mode='nearest');dy('bölgeler')
    # dar kara: mendirek, mol, burun
    # üstü büyük ölçüde yapıyla kaplı parça (Haydarpaşa Garı, vapur iskelesi binası) arazide kalır; elle kurulan iskelelerin çevresine dokunulmaz
    B_=np.load('kat_il.npz');BT=shapely.STRtree(shapely.points(B_['c']));dolu=lambda p:B_['a'][BT.query(p.buffer(2),'contains')].sum()*O*O>.2*p.area;EL=shapely.unary_union([shapely.Point(x,z).buffer(r) for x,z,r in((-1408,275,110),(509,-434,110),(462,-379,110),(-509,-853,150),(0,0,60))])
    bogaz=lambda c:-15500<c[1]<1250 and -5100<c[0]<6800   # Boğaz ve Haliç: dar kara parçası taş mendirek değil, beton rıhtımdır
    I=shapely.make_valid(S.buffer(DAR,quad_segs=4).buffer(-DAR,quad_segs=4).difference(S));P=[p for p in duz(I) if p.area>26 and not p.intersects(EL) and not dolu(p)];A=[]
    for m in shapely.get_parts(mend):
        q=(m.buffer(3.4,cap_style='flat',quad_segs=2) if 'Line' in m.geom_type else m).intersection(S)
        A+=[(p,'dal') for p in duz(q) if p.area>20 and not p.intersects(EL) and not dolu(p)]
    MU=shapely.unary_union([p for p,_ in A]);A=[(p,'yuz' if bogaz(shapely.get_coordinates(p.representative_point())[0]) else 'dal') for p in duz(MU)];kb(MU)   # Haliç'te haritanın dalgakıran dediği, yüzer dalgakırandır
    for p in P:
        if p.intersects(MU):
            p=p.difference(MU);p=max(duz(p),key=lambda e:e.area,default=None)
            if p is None or p.area<60 or p.buffer(-1.2).is_empty:continue
        L=p.length/2;w=p.area/L;c=shapely.get_coordinates(p.representative_point())
        if L<15 or p.within(plaj):continue
        ic=p.intersects(yap) or p.intersects(asker);dz=yog(c)[0]
        if not ic and (dz<.10 or L/w<5) or p.intersects(kaya) and not ic:continue   # doğal burun ve kayalık arazide kalır
        lim=liman.intersects(p) or asker.intersects(p);A.append((p,'isk' if w<3.4 else 'mol' if lim and not marina.intersects(p) or bogaz(c[0]) else 'dal'))
    # köşeli liman molleri: haritada liman alanı çizilmemiş olsa da beton
    dy('dar kara',collections.Counter(t for _,t in A));DP=shapely.unary_union([p.buffer(.06) for p,t in A]);S2=shapely.make_valid(S.union(DP))
    # mendireğin geniş başı arazide yalnız bir adacık olarak kalıyorsa o da mendireğe katılır
    for r in [shapely.Polygon(r) for p in duz(S2) for r in p.interiors]:
        if r.area>2600 or r.intersects(EL) or r.intersects(kaya) or dolu(r):continue
        k=[i for i,(p,t) in enumerate(A) if t=='dal' and p.distance(r)<.5]
        if k:g=shapely.unary_union([r.buffer(.2)]+[A[i][0].buffer(.1) for i in k]);A=[q for i,q in enumerate(A) if i not in k]+[(p,'dal') for p in duz(g)]
    DP=shapely.unary_union([p.buffer(.06) for p,t in A]);S2=shapely.make_valid(S.union(DP));SU=shapely.STRtree(duz(S))
    # ana kıyı: parça parça sınıf
    H=[];say=collections.Counter()
    KD=shapely.unary_union([p for p,t in A if t=='dal']);KM=shapely.unary_union([p for p,t in A if t!='dal']);kb(KD);kb(KM)
    for p in duz(S2):
        p=shapely.geometry.polygon.orient(p,1.);acik=p.area>4e6   # açık deniz; gerisi göl ve kapalı koy
        for no_,r in enumerate([p.exterior]+list(p.interiors)):
            if r.length<60:continue
            ada=no_>0 and shapely.Polygon(r).area<4.5e6
            c=shapely.get_coordinates(shapely.segmentize(shapely.simplify(r,.5),12));m=(c[1:]+c[:-1])/2;d=c[1:]-c[:-1];l=np.hypot(*d.T);k=shapely.points(m);kn=(np.abs(m[:,0]-KX0)<2)|(np.abs(m[:,0]-KX0-KNX*KB)<2)|(np.abs(m[:,1]-KZ0)<2)|(np.abs(m[:,1]-KZ0-KNZ*KB)<2)
            y=yog(m);pl=shapely.intersects(plaj,k);ky=shapely.intersects(kaya,k);bt=shapely.intersects(marina,k)|shapely.intersects(liman,k)|shapely.intersects(vapur,k)|shapely.intersects(yap,k)&(y>.12)
            # ada köyünün iskele çevresi rıhtım, evlerin önü taş dolgudur; düz ve uzun kenar insan yapısıdır
            e=np.arctan2(d[:,1],d[:,0]);dn=np.abs((np.diff(e,append=e[:1])+np.pi)%(2*np.pi)-np.pi);duzluk=np.convolve(np.r_[dn,dn[:3]],np.ones(4)/4,'same')[:len(dn)]<.10
            # dik köşeyle birleşen uzun düz kenarlar: liman ve mol
            q_=shapely.get_coordinates(shapely.simplify(r,1.6));dq=np.diff(q_,axis=0);lq=np.hypot(*dq.T);aq=np.arctan2(dq[:,1],dq[:,0]);fa=np.abs((aq-np.roll(aq,1)+np.pi)%(2*np.pi)-np.pi);dik=(np.abs(fa-np.pi/2)<.24)&(lq>15)&(np.roll(lq,1)>15)&(np.maximum(lq,np.roll(lq,1))>34);kq=np.flatnonzero(dik|np.roll(dik,-1));lim2=np.zeros(len(m),bool)
            if len(kq):lim2=shapely.STRtree(shapely.linestrings(np.stack([q_[kq],q_[kq+1]],1)));e_,_=lim2.query(k,'dwithin',distance=2.2);lim2=np.zeros(len(m),bool);lim2[e_]=True
            y2=yogc(m);bgz=(m[:,1]<GZ0+200)&(m[:,1]>-12000)&(m[:,0]>-800)&(m[:,0]<6800);ak=lim2&(m[:,1]<-12000)&(m[:,0]>-800)&(m[:,0]<9000);n_=np.stack([-d[:,1],d[:,0]],1)/np.maximum(l,1e-6)[:,None];lim2[ak]=~shapely.contains(S,shapely.linestrings(np.stack([m[ak]+n_[ak]*3,m[ak]+n_[ak]*150],1)));bt|=lim2|(y2>.10)&bgz&bool(acik and not ada)|(y2>.10)&shapely.intersects(vapurA,k)&bool(ada)
            s=np.full(len(m),2);s[(y2>.13)&bool(acik)|(y>.14)|(y>.06)&duzluk&(l>6)]=1;s[ky]=2;s[bt]=0;s[pl&~shapely.intersects(marina,k)]=2;s[kn]=3
            # kısa parçaları komşusuna kat
            for _ in range(2):
                g=np.flatnonzero(np.r_[True,s[1:]!=s[:-1],True])
                for a,b in zip(g,g[1:]):
                    if l[a:b].sum()<(26 if s[a]==0 else 44) and s[a]!=3 and (a or b<len(s)):s[a:b]=s[a-1] if a else s[min(b,len(s)-1)]
            # mendirek ve molün kökü: doğal kıyı suya eğimle indiği için arada boşluk kalmasın, kök taş dolguya ya da rıhtıma bağlanır
            dog=s==2;s[dog&shapely.dwithin(k,KD,5)]=1;s[dog&shapely.dwithin(k,KM,5)]=0
            g=np.flatnonzero(np.r_[True,s[1:]!=s[:-1],True])
            for a,b in zip(g,g[1:]):
                say[int(s[a])]+=l[a:b].sum()
                if s[a]<2:H.append((int(s[a]),c[a:b+1]))
    dy('hat km',{k:round(v/O/1000) for k,v in say.items()})
    # çokgenler: 2 dalgakıran dış halka, 3 orta, 4 sırt; 5 kazıklı iskele, 6 yüzer iskele, 7 beton mol, 8 dar beton iskele; +16 delik. Halkalar üst üste değil, ardışık gelir
    KP=[];halka=lambda p,t,ek=0:[(t+(16 if i else 0),shapely.get_coordinates(r)[:-1],ek) for i,r in enumerate([p.exterior]+[q for q in p.interiors if shapely.Polygon(q).area>14])]
    for p,t in A:
        w=2*p.area/p.length;c=shapely.get_coordinates(p.representative_point())[0]
        if t=='dal':
            g=[];q=p.simplify(.5).buffer(0)
            for tip,b in((2,3.7),(3,.9),(4,-min(2.,.36*w))):
                for e in duz(shapely.segmentize(shapely.simplify(q.buffer(b,quad_segs=2,join_style='mitre',mitre_limit=1.6),.45),5.5)):g+=halka(e,tip)
        else:g=halka(p.simplify(.35),{'mol':7,'yuz':6}.get(t,8))
        KP.append((c,g))
    kb(S2);TA=shapely.STRtree([p for p,_ in A]);YZ=[]
    for g in iskl:
        ic=marina.intersects(g) and marina.intersection(g).length>.6*g.length;q=g.simplify(.25).buffer(1.05 if ic else 1.35,cap_style='flat',join_style='mitre') if 'Line' in g.geom_type else g.simplify(.25)
        for e in duz(q):
            if e.area<8 or e.intersection(S).area<.4*e.area or sum(e.intersection(A[i][0]).area for i in TA.query(e))>.5*e.area:continue
            if ic:YZ.append(e)
            KP.append((shapely.get_coordinates(e.representative_point())[0],halka(e,6 if ic else 5)))
    dy('çokgen',collections.Counter(r[0] for _,g in KP for r in g))
    # bağlı tekneler: yüzer iskelenin iki yanı, marinanın rıhtımı, balıkçı barınağı. (x, z, yön, boy, tür: 0 motoryat 1 yelkenli 2 balıkçı 3 sandal)
    rg=np.random.default_rng(7);D_=shapely.make_valid(S2.difference(shapely.unary_union([p.buffer(2.6 if t=='dal' else .15,quad_segs=2) for p,t in A])));   # tekne mendireğin taş eteğine de girmez
    YB=shapely.unary_union(YZ);su=shapely.make_valid(D_.difference(YB.buffer(.1)));SP=shapely.STRtree(duz(su));dl=duz(su);[kb(v) for v in dl];iz=collections.defaultdict(list);TK=[]
    def dene(x,z,nx,nz,L,tur,bos=.4):
        en=L*(.29 if tur!=1 else .27)+.25;a=np.array([x+nx*bos,z+nz*bos]);b=a+np.array([nx,nz])*L;y=np.array([-nz,nx])*en/2;q=shapely.Polygon([a+y,b+y,b-y,a-y])
        if not any(dl[i].contains(q) for i in SP.query(q)):return False
        k=(int(x//16),int(z//16));K_=[(k[0]+i,k[1]+j) for i in(-1,0,1) for j in(-1,0,1)]
        if any(q.intersects(o) for e in K_ for o in iz[e]):return False
        iz[k].append(q);m=(a+b)/2;TK.append((m[0],m[1],math.atan2(nz,nx),L,tur));return True
    def dizi(r,yon,ort,sik,turler):
        c=shapely.get_coordinates(shapely.simplify(r,.4))
        for a,b in zip(c[:-1],c[1:]):
            l=np.hypot(*(b-a))
            if l<4.5:continue
            u=(b-a)/l;n=np.array([u[1],-u[0]])*yon;L=float(np.clip(rg.normal(ort,ort*.16),4.2,15));s=1.2
            while s<l-1.2:
                tur=int(rg.choice(len(turler),p=turler));Lq=L*float(rg.uniform(.82,1.12));e=Lq*.29+.6
                if rg.random()<sik:
                    for f in(1,.78,.6):
                        if Lq*f>3.4 and dene(*(a+u*(s+e*f/2)),*n,Lq*f,tur):e*=f;break
                s+=e
    for e in YZ:dizi(shapely.geometry.polygon.orient(e,1.).exterior,1,float(rg.choice([7,8.5,10,12])),.84,[.56,.40,.04,0])   # saat yönünün tersine çevrede sağ taraf dışarısıdır
    n1=len(TK);mk=shapely.boundary(D_).intersection(marina)
    for l in shapely.get_parts(shapely.line_merge(mk)):
        if l.length>9:
            for yon in(1,-1):dizi(l,yon,8.5,.62,[.6,.32,.08,0])
    # mendireğin açık denize bakan yüzüne tekne bağlanmaz
    mg=marina.buffer(6);kb(mg);kb(S);disa=lambda q:shapely.Point(q[0]+math.cos(q[2])*46,q[1]+math.sin(q[2])*46);TK[n1:]=[q for q in TK[n1:] if mg.contains(disa(q)) or not S.contains(disa(q).buffer(34,quad_segs=2))]
    n2=len(TK);kor=shapely.unary_union([shapely.make_valid(q.difference(q.buffer(-34,quad_segs=2).buffer(34,quad_segs=2))) for q in duz(D_)]);yk=shapely.unary_union([p.buffer(62,quad_segs=2) for p,t in A if t!='mol' or p.area<900]);kor=shapely.make_valid(kor.intersection(yk)).difference(shapely.unary_union([marina.buffer(10),liman.buffer(20),MER.buffer(-5)]));bk=shapely.boundary(D_).intersection(shapely.make_valid(kor.buffer(.6)))
    for l in shapely.get_parts(shapely.line_merge(bk)) if not bk.is_empty else []:
        if l.length>14 and 'Line' in l.geom_type:
            for yon in(1,-1):dizi(l,yon,5.4,.46,[.10,.04,.50,.36])
    dy('tekne: yüzer iskele',n1,'marina rıhtımı',n2-n1,'barınak',len(TK)-n2)
    # araziye ıslak sayılacak alan: rıhtım ve dolgu boyunca kıyı içeri çekilir, taş kaplama boşluğu örter
    # rıhtımın doğal kıyıya bağlandığı uçta arazi çekilmez; yoksa kaplamanın bittiği köşede su çukuru kalır
    uc=collections.Counter(tuple(np.round(e,2)) for _,c in H for e in(c[0],c[-1]));kis=lambda c:shapely.ops.substring(shapely.LineString(c),0 if uc[tuple(np.round(c[0],2))]>1 else 4.5,-1e-3 if uc[tuple(np.round(c[-1],2))]>1 else -4.5)
    ISL=shapely.make_valid(S2.union(shapely.unary_union([kis(c).buffer(4.2,cap_style='flat',quad_segs=2) for t,c in H if shapely.LineString(c).length>14]).difference(MER)))
    pickle.dump(dict(S=S,S2=S2,ISL=ISL,A=A,H=H,KP=KP,TK=TK,iskl=iskl,marina=marina,liman=liman),open('kiyi.pkl','wb'));dy('yazıldı')
if __name__=='__main__':main()
