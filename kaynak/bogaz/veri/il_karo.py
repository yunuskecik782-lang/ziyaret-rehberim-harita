# Merkez alanın dışı, 2400 birimlik karolar hâlinde: python3 il_karo.py CIKTI/il  [ara]
# Her karo tek başına iner: binalar (istanbul.bin ile aynı dizilim), 12 birimlik kıyı uzaklığı, 24 birimlik yükseklik, yeşil, yoğunluk, yollar, alanlar, camiler
from il_ortak import *
import sys,pickle,time,os,collections
from multiprocessing import Pool
from sekil import eksen,imza
T0=time.time();dy=lambda *a:print(*a,round(time.time()-T0),'sn',flush=True);CIK=sys.argv[1]
ALTUR={'grass':1,'park':1,'garden':1,'playground':1,'dog_park':1,'recreation_ground':1,'flowerbed':1,'golf_course':1,'nursery':1,'allotments':1,'cemetery':2,'grave_yard':2,'plaza':4,'pedestrian':4,'schoolyard':4,'school':4,'university':4,'college':4,'kindergarten':4,'hospital':4,'religious':4,'marina':4,'apron':3,'parking':5,'industrial':14,'works':14,'substation':14,'dam':3,'runway':7,'taxiway':7,'construction':6,'brownfield':6,'quarry':6,'landfill':6,'railway':6,'bare_rock':6,'pier':8,'breakwater':8,'sand':9,'beach':9,'water_park':10,'swimming_pool':10,'wood':11,'forest':11,'scrub':12,'heath':12,'shrub':12}
SIRA={11:0,12:1,14:1.4,3:1.5,7:1.6,4:2,5:3,6:4,2:5,1:6,9:7,10:8,8:9}   # 3 beton saha (apron), 7 düz asfalt (pist, liman), 14 sanayi sahası (asfalt, beton ve ot karışık)
def hazirla():
    """bütün veriyi karolara dağıtır -> karo.pkl"""
    import shapely.ops
    K=np.load('kat_il.npz');c,kt,h,bil,tur,a=(K[k] for k in('c','kt','h','bil','tur','a'));R=pickle.load(open('sekil_il.pkl','rb'));T=np.load('taban.npz');sd=nd.map_coordinates(T['SD'],((c[:,1]-KZ0)/C,(c[:,0]-KX0)/C),order=1,mode='nearest')
    t,g=oku('i_bina',['geometry','class','subtype']);cl=np.array([str(v) for v in t['class'].to_pylist()]);cami=np.flatnonzero((cl=='mosque')&(a>25)&(a<7000)&(sd>0));cs=set(cami.tolist());BG=g;BT=shapely.STRtree(g);del t,g
    SIL=set(pickle.load(open('yapi.pkl','rb'))['SIL'].tolist());ip=shapely.union_all(pickle.load(open('sinirg.pkl','rb'))[0]).buffer(60);KR=collections.defaultdict(lambda:dict(b=[],y=[],a=[],c=[]));kn=lambda x,z:(int((x-KX0)//KB),int((z-KZ0)//KB));dis=lambda x,z:not(GX0<x<GX1 and GZ0<z<GZ1);PR=collections.defaultdict(list)
    for k in R:PR[k[1]].append(k)
    # sanayi ve stat sahasındaki küçük yapı ev değildir: düz çatılı işlik sayılır
    t,g=oku('i_kullanim',['geometry','class']);q=np.array([str(v) for v in t['class'].to_pylist()]);q=g[np.isin(q,('industrial','works','stadium','quarry','landfill','construction','brownfield','railway','military','port'))&(shapely.area(g)>900)];tur=tur.copy();j=shapely.STRtree(q).query(shapely.points(c),'within')[0];j=j[(tur[j]==0)&(a[j]<420)&(kt[j]<4)];tur[j]=1;print('sahadaki işlik',len(np.unique(j)))
    tur[(np.hypot(c[:,0]+12388,c[:,1]+3673)<190)&(tur==0)&(a<420)]=1   # Olimpiyat stadının gişe ve büfeleri
    for i,L in PR.items():
        if i in cs or i in SIL or sd[i]<-60:continue   # SIL: yerine il_yapi.py'nin yapısı geçer
        x,z=c[i];hm=h[i];hm=np.nan if bil[i]&3==2 and kt[i]<45 and hm>int(kt[i])*6+15 else min(hm,150.) if a[i]<900 else hm;kd=int(kt[i]) if not hm>=52 else 128+min(127,round(hm/2.5));kd=min(kd,40) if kd<128 else kd;KR[kn(x,z)]['b'].append((x,z,L,kd,int(tur[i]),int(bil[i])))
    gg=[]
    for i in sorted(cami.tolist(),key=lambda i:-a[i]):
        x,z=c[i]
        if any(abs(x-p)<14 and abs(z-q)<14 for p,q in gg[-400:]) or not dis(x,z) or not shapely.contains_xy(ip,x,z):continue
        gg.append((x,z));KR[kn(x,z)]['c'].append((x,z,min(9,max(3.2,math.sqrt(a[i])*O/2.5))))
    dy('bina',sum(len(k['b']) for k in KR.values()),'cami',sum(len(k['c']) for k in KR.values()))
    kutu={(i,j):shapely.box(KX0+i*KB,KZ0+j*KB,KX0+i*KB+KB,KZ0+j*KB+KB) for i in range(KNX) for j in range(KNZ)};TR=shapely.STRtree([k for k in kutu.values()]);KN=list(kutu);mer=shapely.box(GX0+24,GZ0+24,GX1-24,GZ1-24)
    def dagit(G,pay,ekle):
        q=np.array([shapely.box(*(np.array(shapely.bounds(k))+[-pay,-pay,pay,pay])) for k in kutu.values()]);i,j=shapely.STRtree(q).query(G,'intersects');P=shapely.intersection(G[i],q[j])
        for a_,b_,p in zip(i,j,P):
            if not p.is_empty:ekle(KN[b_],a_,p)
    t,g=oku('i_yol',['geometry','subtype','class','subclass','road_flags','rail_flags']);s=t['class'].to_pylist();su=t['subtype'].to_pylist();sc=t['subclass'].to_pylist();rf=t['road_flags'].to_pylist();lf=t['rail_flags'].to_pylist();Y=[];M=[]
    il=shapely.intersects(ip,g);shapely.prepare(mer);ic=shapely.contains(mer,g)
    for i in np.flatnonzero(il&~ic):
        if su[i]=='water':continue
        k=7 if su[i]=='rail' and s[i] in('tram','standard_gauge','light_rail','narrow_gauge') else SN.get(s[i]) if su[i]=='road' else None
        if k is None:continue
        F={v for r in (rf[i] or lf[i] or []) for v in r['values']}
        if F&YERALTI:continue
        if 'is_link' in F and k<2:k=min(2,k+1)
        if sc[i] in('driveway','parking_aisle') and g[i].length<34 or sc[i] in('crosswalk','sidewalk') or k in(4,6) and g[i].length<(16 if k==4 else 24):continue
        Y.append(shapely.simplify(g[i],.7 if k<3 else 1. if k<6 else 1.4));M.append(k+8*('is_bridge' in F))
    def yek(k,a_,p):
        for l in shapely.get_parts(p):
            if l.geom_type=='LineString' and l.length>3:KR[k]['y'].append((M[a_],shapely.get_coordinates(l)))
    dagit(np.array(Y),24,yek);dy('yol',len(Y));Z=[];ZT=[]
    for ad,p in pickle.load(open('liman.pkl','rb'))['ZM']:
        for e in shapely.get_parts(shapely.simplify(p,1.)):
            if e.geom_type=='Polygon' and e.area>200:Z.append(e);ZT.append(7)   # liman ve tersane sahası (il_liman.py)
    for f in('i_kullanim','i_altyapi','i_arazi','i_su'):
        t,g=oku(f);q=t['class'].to_pylist();il=shapely.intersects(ip,g);ic=shapely.contains(mer,g)
        if f=='i_su':q=['x']*len(g);W=shapely.from_wkb(pickle.load(open('su.pkl','rb'))['boya']);g=W;q=['swimming_pool']*len(W);il=np.ones(len(W),bool);ic=~il
        for i in np.flatnonzero(il&~ic):
            k=ALTUR.get(q[i])
            if not k:continue
            p=g[i]
            if p.geom_type in('LineString','MultiLineString'):
                if q[i] not in('pier','breakwater','runway','taxiway'):continue
                p=p.buffer({'pier':1.6,'breakwater':3.,'runway':17.,'taxiway':7.}[q[i]],cap_style='flat')
            for r in shapely.get_parts(p):
                if r.geom_type!='Polygon' or r.area<(20 if k in(1,8,10) else 90) or r.area>4e5 and k in(3,4,5,6,7,14) and q[i] not in('apron','quarry','runway','taxiway'):continue
                if q[i] in KAMPUS and r.area>4500:   # 13: yalnız ağaç ve çimen, çizilmez
                    for k4,L4 in zip((4,13),kampusBol(r,BG,BT)):Z+=L4;ZT+=[k4]*len(L4)
                    continue
                r=shapely.make_valid(r.simplify(.8 if r.area<4000 else 2.2))
                for e in shapely.get_parts(r):
                    if e.geom_type=='Polygon' and e.area>14:Z.append(e);ZT.append(k)
    def aek(k,a_,p):
        for r in shapely.get_parts(p):
            if r.geom_type=='Polygon' and r.area>10:KR[k]['a'].append((ZT[a_],r))
    dagit(np.array(Z),16,aek);dy('alan',len(Z));il2=ip
    for q,k in kutu.items():
        if il2.intersects(k):KR[q]
    for q in list(KR):
        x0,z0=KX0+q[0]*KB,KZ0+q[1]*KB
        if x0>=GX0 and x0+KB<=GX1 and z0>=GZ0 and z0+KB<=GZ1 or not il2.intersects(kutu[q]):del KR[q]
    pickle.dump(dict(KR),open('karo.pkl','wb'),protocol=5);dy('karo',len(KR))
def bina_yaz(V,x0,z0):
    """KUME dizileri: satir x z tur aci w d pu pv maske kat bil"""
    satir=np.array([min(149,int((v[1]-z0)//16)) for v in V],int);xq=np.array([max(0,round((v[0]-x0)*2)) for v in V],int);o=np.lexsort((xq,satir)) if V else [];cnt=np.bincount(satir,minlength=150) if V else np.zeros(150,int);B=[bytearray() for _ in range(11)];sx,sz,sk,sa,sw,sd,pu,pv,sm,sf,sb=B;np_=0;ps=None;px=pa=0
    for k in o:
        x,y,L,kd,tr,bl=V[k]
        if satir[k]!=ps:ps=satir[k];px=0
        d=xq[k]-px;px=xq[k]
        while d>=255:sx.append(255);d-=255
        sx.append(d);X=x0+xq[k]/2;zi=min(63,max(0,int((y-z0-ps*16)*4)));sz.append(zi);Y=z0+ps*16+zi/4+.125
        E=[q[2] if q[0]=='r' else eksen(q[2][:,:2]) for q in L];m=max(range(len(L)),key=lambda j:E[j][4]*E[j][5]);A=math.atan2(E[m][3],E[m][2])%(math.pi/2);ai=round(A/(math.pi/2)*180)%180;A=ai/180*math.pi/2;co,s=math.cos(A),math.sin(A);sa.append((ai-pa)%180);pa=ai;sf.append(kd);sb.append(bl)
        for j,q in enumerate(L):
            dv=16 if j else 0;np_+=1
            if q[0]=='r' and len(L)==1:
                _,_,c_,s_,w,e=q[2];r=(math.atan2(s_,c_)-A+math.pi/4)%math.pi
                if r>math.pi/2:w,e=e,w
                sk.append(dv|tr<<5);sw.append(min(255,max(5,round(w*4))));sd.append(min(255,max(5,round(e*4))));continue
            if q[0]=='r':cx,cy,c_,s_,w,e=q[2];PP=np.array([(cx+a*w/2*c_-b*e/2*s_,cy+a*w/2*s_+b*e/2*c_,1.) for a,b in((-1,-1),(1,-1),(1,1),(-1,1))])
            else:PP=q[2]
            U=np.round(((PP[:,0]-X)*co+(PP[:,1]-Y)*s)*4).astype(int);W=np.round((-(PP[:,0]-X)*s+(PP[:,1]-Y)*co)*4).astype(int);tut=[b for b in range(len(U)) if (U[b],W[b])!=(U[b-1],W[b-1])];U,W,F=U[tut],W[tut],PP[tut,2];n=len(U)
            if n<3:
                if j==0:sk.append(dv|tr<<5);sw.append(10);sd.append(10);continue   # çok küçük parça: kulübe olarak kalır
                np_-=1;continue
            sk.append(n|dv|tr<<5);a=b=0
            for e in range(n):vz(pu,U[e]-a);vz(pv,W[e]-b);a,b=U[e],W[e]
            mk=sum(1<<e for e in range(n) if F[e]<.5);sm.append(mk&255);sm.append(mk>>8)
    return [np.uint16(cnt).tobytes()]+[bytes(b) for b in B],len(V),np_
_S={}
def karo(w):
    (i,j),K=w
    if not _S:
        T=np.load('taban.npz');_S.update(T={k:T[k] for k in T});KY=pickle.load(open('kiyi.pkl','rb'));_S['deniz']=shapely.get_parts(KY['ISL']);_S['dar']=[p for p,_ in KY['A']];_S['dt']=shapely.STRtree(_S['dar']);_S['da']=shapely.STRtree(_S['deniz'])
        t,go=oku('i_ortu');so=np.array(t['subtype'].to_pylist());t,ga=oku('i_arazi');ca=np.array([str(v) for v in t['class'].to_pylist()]);_S['orman']=np.concatenate((go[so=='forest'],ga[np.isin(ca,('wood','forest'))]));_S['ot']=_S['orman'],shapely.STRtree(_S['orman']);q=go[so=='shrub'];_S['cali']=q,shapely.STRtree(q);_S['hava']=havaalani()
    x0,z0=KX0+i*KB,KZ0+j*KB;p=168;c=3;n=(KB+2*p)//c+1;b=shapely.box(x0-p,z0-p,x0+KB+p,z0+KB+p);kes=lambda G,T_:[shapely.intersection(G[k],b) for k in T_.query(b,'intersects')]
    su=np.asarray(raster(kes(_S['deniz'],_S['da']),x0-p,z0-p,n,n,c))>0;sd=np.full((n,n),999.) if not su.any() else np.full((n,n),-999.) if su.all() else (nd.distance_transform_edt(~su)-nd.distance_transform_edt(su))*c;sd=nd.gaussian_filter(sd.astype(np.float32),1.4);SD=sd[p//c-4:-(p//c-4):4,p//c-4:-(p//c-4):4];assert SD.shape==(203,203),SD.shape
    u=24;g=np.arange(-6,107)*u/1.;X,Z=np.meshgrid(x0+g,z0+g);H=nd.gaussian_filter(yukseklik(X,Z),.65)[5:-5,5:-5];assert H.shape==(103,103)
    f=8;m=KB//f+1;r=lambda q:nd.gaussian_filter((np.asarray(raster(q,x0,z0,m,m,f))>0).astype(np.float32),1.4)[::3,::3];W=r(kes(*_S['ot']));cl=r(kes(*_S['cali']));ye=np.maximum(r([q for k,q in K['a'] if k in(1,2)]),.7*r([q for k,q in K['a'] if k==13]));W=np.maximum(W,cl*.30);W*=1-r([shapely.intersection(q,b) for q in _S['hava'] if q.intersects(b)]+[q for k,q in K['a'] if k in(3,4,5,6,7,14)])
    # denizin ortasına düşen yapı alınmaz (3 birimlik kıyı uzaklığıyla)
    K['b']=[q for q in K['b'] if sd[min(n-1,max(0,round((q[1]-z0+p)/c))),min(n-1,max(0,round((q[0]-x0+p)/c)))]>-14 and not len(_S['dt'].query(shapely.Point(q[0],q[1]),'intersects'))]   # mendirek ve iskele kendi ağıyla çizilir (il_kiyi.py), üstündeki kulübe alınmaz
    yog=np.zeros((51,51),np.float32)
    for x,y,L,kd,tr,bl in K['b']:yog[min(50,round((y-z0)/48)),min(50,round((x-x0)/48))]+=sum(q[2][4]*q[2][5] if q[0]=='r' else abs(imza(q[2][:,:2])) for q in L)
    yog=nd.gaussian_filter(yog,.8,mode='nearest')/48**2;B,nb,npr=bina_yaz(K['b'],x0,z0);hil=lambda x,y:(int((y-z0)//150),int((x-x0)//10) if int((y-z0)//150)%2 else -int((x-x0)//10));Y=[(k,P[a:a+251]-[x0,z0]) for k,P in K['y'] for a in range(0,len(P)-1,250)];Y.sort(key=lambda e:(e[0]&7,)+hil(*(e[1][0]+[x0,z0])));y1,y2=cizgi(Y);A=[]
    for k,q in K['a']:
        if k==13:continue
        for e,dl in [(q.exterior,0)]+[(e,16) for e in q.interiors if shapely.Polygon(e).area>60]:
            P=shapely.get_coordinates(e)[:-1]
            if len(P)>254:P=P[::math.ceil(len(P)/254)]
            if len(P)>2:A.append((k+dl,P-[x0,z0]))
    A.sort(key=lambda e:(SIRA[e[0]&15],e[0]>>4)+hil(*(e[1][0]+[x0,z0])));a1,a2=cizgi(A);cm=np.array([(q[0]-x0,q[1]-z0,q[2]*100) for q in K['c']]).reshape(-1,3).round().astype(np.uint16).T.tobytes()
    Zp=paketle([nb,npr,len(K['c'])],B+[dlt2(np.clip(np.round(SD*2),-127,127)),dlt2(np.round(np.maximum(H,0)*4)),np.uint8(np.round(np.clip(W*1.1,0,1)*15)+16*np.round(np.clip(ye,0,1)*15)).tobytes(),np.uint8(np.clip(yog*40,0,31)).tobytes(),y1,y2,a1,a2,cm]);open(f'{CIK}/{i}-{j}.bin','wb').write(Zp);return i,j,nb,len(Zp),len(Y),len(A)
if __name__=='__main__':
    if 'ara' in sys.argv or not os.path.exists('karo.pkl'):hazirla()
    os.makedirs(CIK,exist_ok=True);KR=pickle.load(open('karo.pkl','rb'))
    if 'kiyi' in sys.argv:   # yalnız denizi gören karolar
        KY=pickle.load(open('kiyi.pkl','rb'))['ISL'];shapely.prepare(KY);KR={k:v for k,v in KR.items() if KY.intersects(shapely.box(KX0+k[0]*KB-170,KZ0+k[1]*KB-170,KX0+k[0]*KB+KB+170,KZ0+k[1]*KB+KB+170))}
    with Pool(3) as p:R=list(p.imap_unordered(karo,sorted(KR.items(),key=lambda k:-len(k[1]['b'])),chunksize=4))
    S=np.load('karo.npy') if 'kiyi' in sys.argv else np.zeros((KNZ,KNX),np.uint16)
    for i,j,n,*_ in R:S[j,i]=n+1
    np.save('karo.npy',S);b=np.array([r[3] for r in R]);dy('karo',len(R),'toplam',b.sum()//1024,'KB en büyük',np.sort(b)[-5:]//1024,'ortanca',int(np.median(b))//1024,'yol',sum(r[4] for r in R),'alan',sum(r[5] for r in R))
