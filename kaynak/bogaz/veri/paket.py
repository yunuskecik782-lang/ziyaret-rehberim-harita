# istanbul.bin (2. biçim): Overture/OSM bina biçimleri, yollar, zemin alanları, 1 m ağaç haritası ve Terrarium yüksekliği -> sıkı paket
import pickle,math,json,zlib,struct,sys,numpy as np,shapely
from scipy import ndimage as nd
from scipy.spatial import cKDTree
from kaplama import yukle
from sekil import eksen,imza
import p_ortak as q
O=.62;X0,Z0,C,NX,NZ=-5100,-8700,12,851,1051;X1=X0+(NX-1)*C;Z1=Z0+(NZ-1)*C
LL=lambda la,lo:((lo-29.0041)*83800*O,-(la-41.0211)*111000*O)
z=dict(np.load('zemin.npz'));u=np.load('ufuk.npz');SD=z['SD'];H=z['H'];ag=np.load('agac.npz')
t,g=yukle();ck=shapely.get_coordinates(shapely.centroid(g));al=shapely.area(g);K=np.load('kat.npz');kt,yuk=K['kt'],K['h'];cl=[str(v) for v in t['class'].to_pylist()]
R=pickle.load(open('sekil.pkl','rb'));orn=lambda G,x,y:nd.map_coordinates(G,[[(y-Z0)/C],[(x-X0)/C]],order=1,mode='nearest')[0]
sdb=nd.map_coordinates(SD,[(ck[:,1]-Z0)/C,(ck[:,0]-X0)/C],order=1,mode='nearest')
# camiler
P=json.load(open('poi.json'));cam=[LL(p[3],p[4]) for p in P if p[1]=='place_of_worship' and p[2]=='muslim'];atla=set();CAM=[];gg=[];T=shapely.STRtree(g)
for c in cam:
    if any(math.hypot(c[0]-k[0],c[1]-k[1])<14 for k in gg):continue
    gg.append(c)
    if not(X0+40<c[0]<X1-40 and Z0+40<c[1]<Z1-40):continue
    n=[i for i in T.query(shapely.Point(c).buffer(2),'intersects') if al[i]>30];e=min(n,key=lambda i:al[i]) if n else None
    if e is None or al[e]>2600:r=3.6;x,y=c
    else:atla.add(e);r=min(9,max(3.2,math.sqrt(al[e])/2.5));x,y=ck[e]
    if orn(SD,x,y)>3:CAM.append((x,y,r))
FT=set(json.load(open('fatih_atla.json')));FI=[i for i,k in enumerate(t['id'].to_pylist()) if k in FT];atla|=set(FI);FJ=json.load(open('fatih.json'));fc=[(m['x']/4,m['z']/4) for m in FJ['m'] if m['t']==0];CAM=[c for c in CAM if min(math.hypot(c[0]-a,c[1]-b) for a,b in fc)>16]
print('cami',len(CAM),'Fatih dışı')
# yapı türü: arazi kullanımı + bina sınıfı
tk,gk=q.oku('ov_kullanim');kc=tk['class'].to_pylist();TU={'industrial':1,'works':1,'garages':1,'commercial':2,'retail':2,'school':3,'university':3,'college':3,'kindergarten':3,'hospital':3,'military':3,'religious':3}
tur=np.zeros(len(g),int);S=[i for i in range(len(gk)) if kc[i] in TU];ST=shapely.STRtree(gk[S]);a,b=ST.query(shapely.points(ck),'within')
for i,j in zip(a,b):tur[i]=max(tur[i],TU[kc[S[j]]])
BC={'industrial':1,'warehouse':1,'hangar':1,'garage':1,'garages':1,'shed':1,'factory':1,'train_station':1,'commercial':2,'office':2,'retail':2,'hotel':2,'supermarket':2,'school':3,'university':3,'hospital':3,'college':3,'kindergarten':3,'government':3,'public':3,'military':3,'dormitory':3,'barracks':3,'apartments':0,'house':0,'residential':0,'detached':0}
for i,k in enumerate(cl):
    if k in BC:tur[i]=BC[k]
print('tür',np.bincount(tur))
# parça listesi: bina başına toplanır
from collections import defaultdict
PR=defaultdict(list)
for k in R:PR[k[1]].append(k)
V=[]
for i,L in PR.items():
    x,y=ck[i]
    if i in atla or sdb[i]<1.2 or al[i]<5 or not(X0+15<x<X1-15 and Z0+15<y<Z1-15):continue
    h=yuk[i]
    kd=int(kt[i]) if not(h>=52) else 128+min(127,round(h/2.5))
    if kd<128 and kd>40:kd=40
    if tur[i]==1 and not np.isfinite(h) and al[i]>150:kd=min(kd,3)
    V.append((x,y,i,L,kd,tur[i]))
print('bina',len(V))
satir=np.array([int((v[1]-Z0)//16) for v in V]);xq=np.array([round((v[0]-X0)*2) for v in V]);o=np.lexsort((xq,satir));cnt=np.bincount(satir,minlength=math.ceil((Z1-Z0)/16)+1)
sx,sz,sk,sa,sw,sd_,pu,pv,sm,sf=(bytearray() for _ in range(10));np_=0;yogV=[]
def vz(b,v):
    v=v*2 if v>=0 else -v*2-1
    while v>127:b.append(v&127|128);v>>=7
    b.append(v)
ps=None;px=0;pa=0;kutuS=[];np0=0
for k in o:
    x,y,i,L,kd,tr=V[k]
    if satir[k]!=ps:ps=satir[k];px=0
    d=xq[k]-px;px=xq[k]
    while d>=255:sx.append(255);d-=255
    sx.append(d);X=X0+xq[k]/2;zi=int((y-Z0-ps*16)*4);sz.append(zi);Y=Z0+ps*16+zi/4+.125
    # bina yönü: en büyük parçanın ekseni, 0..90 derece
    E=[q_[2] if q_[0]=='r' else eksen(q_[2][:,:2]) for q_ in L];m=max(range(len(L)),key=lambda j:E[j][4]*E[j][5]);A=math.atan2(E[m][3],E[m][2])%(math.pi/2);ai=round(A/(math.pi/2)*180)%180;A=ai/180*math.pi/2;co,s=math.cos(A),math.sin(A);sa.append((ai-pa)%180);pa=ai;sf.append(kd)
    for j,q_ in enumerate(L):
        dv=16 if j else 0;np_+=1
        if q_[0]=='r' and len(L)==1:
            _,_,c_,s_,w,e=q_[2];r=(math.atan2(s_,c_)-A+math.pi/4)%math.pi;
            if r>math.pi/2:w,e=e,w
            # gerçek merkez ile yuvarlanan merkez aynı; boyut çeyrek birim
            sk.append(dv|tr<<5);sw.append(min(255,max(5,round(w*4))));sd_.append(min(255,max(5,round(e*4))));yogV.append((X,Y,w*e));continue
        if q_[0]=='r':
            cx,cy,c_,s_,w,e=q_[2];PP=np.array([(cx+a*w/2*c_-b*e/2*s_,cy+a*w/2*s_+b*e/2*c_,1.) for a,b in((-1,-1),(1,-1),(1,1),(-1,1))])
        else:PP=q_[2]
        U=np.round(((PP[:,0]-X)*co+(PP[:,1]-Y)*s)*4).astype(int);W=np.round((-(PP[:,0]-X)*s+(PP[:,1]-Y)*co)*4).astype(int);tut=[b for b in range(len(U)) if (U[b],W[b])!=(U[b-1],W[b-1])];U,W,F=U[tut],W[tut],PP[tut,2];n=len(U)
        if n<3:
            if j==0:raise SystemExit('bozuk')
            np_-=1;continue
        sk.append(n|dv|tr<<5);pu_=pv_=0
        for b in range(n):vz(pu,int(U[b]-pu_));vz(pv,int(W[b]-pv_));pu_,pv_=U[b],W[b]
        mk=sum(1<<b for b in range(n) if F[b]<.5);sm.append(mk&255);sm.append(mk>>8);yogV.append((X,Y,abs(imza(PP[:,:2]))));np0+=n
print('parça',np_,'çokgen köşesi',np0)
def dlt2(a):
    a=np.asarray(a).astype(np.int32);p=np.zeros_like(a);p[1:,1:]=a[1:,:-1]+a[:-1,1:]-a[:-1,:-1];p[0,1:]=a[0,:-1];p[1:,0]=a[:-1,0];d=(a-p);d=np.where(d>=0,d*2,-d*2-1).astype(np.uint16);return (d&255).astype(np.uint8).tobytes()+(d>>8).astype(np.uint8).tobytes()
yakin=np.clip(np.round(SD*2),-127,127);uzak=np.round(SD[::5,::5]/2).astype(int);Hm=np.round(np.maximum(H,0)[::2,::2]*4)
yv=np.array(yogV);yog=np.zeros((NZ,NX));np.add.at(yog,(np.round((yv[:,1]-Z0)/C).astype(int),np.round((yv[:,0]-X0)/C).astype(int)),yv[:,2]);yog=nd.gaussian_filter(yog,2.6)/(C*C)
# orman örtüsü: ağaç haritasından 24 birimlik oran
D=(ag['c']>1).astype(np.float32);D=nd.gaussian_filter(D,1.6);yy,xx=np.mgrid[0:526,0:426];W_=nd.map_coordinates(D,[yy*24/8-.5,xx*24/8-.5],order=1,mode='nearest');Gr=np.clip(z['G'][::2,::2],0,1)[:526,:426]
B3=[dlt2(yakin),dlt2(uzak),dlt2(Hm),np.uint8(np.round(np.clip(W_*1.1,0,1)*15)+16*np.round(Gr*15)).tobytes(),np.uint8(np.clip(yog[::4,::4]*40,0,31)).tobytes(),dlt2(np.round(np.clip(u['SD'],-8000,8000)/4)),dlt2(np.round(np.maximum(u['H'],0)))]
# çizgiler ve alanlar
def cizgi(L,sirala):
    L=sorted(L,key=sirala);b1,b2=bytearray(),bytearray();px=pz=0
    for tip,PP in L:
        PP=[(round(a-X0),round(b-Z0)) for a,b in PP];PP=[p for i,p in enumerate(PP) if i==0 or p!=PP[i-1]];b1.append(tip);n=len(PP);b1.append(min(n,255));PP=PP[:255]
        for a,b in PP:vz(b2,a-px);vz(b2,b-pz);px,pz=a,b
    return bytes(b1),bytes(b2)
hil=lambda x,y:(int((y-Z0)//150),int((x-X0)//10) if int((y-Z0)//150)%2 else -int((x-X0)//10))
Y=q.yollar();y1,y2=cizgi([(s+8*kp,k) for s,kp,k in Y],lambda e:(e[0]&7,)+hil(*e[1][0]))
Z,SP=pickle.load(open('zeminp.pkl','rb'));ZL=[]
for k,p in Z:
    # çocuk delikler: ayrı çizgi, tür+16
    for r,dl in [(p.exterior,0)]+[(i,16) for i in p.interiors if shapely.Polygon(i).area>60]:
        c=np.array(r.coords)[:-1]
        if len(c)>254:c=c[::math.ceil(len(c)/254)]
        if len(c)>2:ZL.append((k+dl,c))
sr={11:0,12:1,4:2,5:3,6:4,2:5,1:6,9:7,10:8,8:9};z1,z2=cizgi(ZL,lambda e:(sr[e[0]&15],)+((e[0]>>4),)+hil(*e[1][0]))
F=pickle.load(open('vapur.pkl','rb'));VL=[]
kutu=shapely.box(X0+20,Z0+20,X1-20,Z1-20)
for ge,ad in F:
    for l in shapely.get_parts(shapely.intersection(ge,kutu)):
        if l.geom_type=='LineString' and l.length>200:VL.append((0,np.array(l.simplify(4).coords)))
v1,v2=cizgi(VL,lambda e:0)
# spor sahaları: x,z,w,d,açı,tür
sp=[]
for p,s,_ in SP:
    e=eksen(np.array(p.exterior.coords)[:-1])
    if e and e[4]*e[5]>60 and X0+20<e[0]<X1-20 and Z0+20<e[1]<Z1-20 and orn(SD,e[0],e[1])>2:sp.append((round((e[0]-X0)*4),round((e[1]-Z0)*4),min(round(e[4]*4),900),min(round(e[5]*4),900),round(math.atan2(e[3],e[2])%math.pi/math.pi*1000),1 if 'soccer' in s or 'football' in s else 2 if 'tennis' in s else 3 if 'basket' in s else 1 if e[4]*e[5]>700 else 4))
sp=np.array(sp,np.uint16);print('saha',len(sp),'yol',len(Y),'alan',len(ZL),'vapur',len(VL))
cb=np.array([(c[0]-X0,c[1]-Z0,c[2]*100) for c in CAM]).round().astype(np.uint16).T.tobytes()
S=[np.uint16(cnt).tobytes(),bytes(sx),bytes(sz),bytes(sk),bytes(sa),bytes(sw),bytes(sd_),bytes(pu),bytes(pv),bytes(sm),bytes(sf)]+B3+[y1,y2,z1,z2,v1,v2,sp.T.tobytes(),cb,(ag['c']+8*ag['y']).astype(np.uint8).tobytes(),open('fatih.json','rb').read()]
bas=struct.pack('<4I',0x32545349,len(V),np_,len(CAM))+struct.pack('<I',len(S))+b''.join(struct.pack('<I',len(s)) for s in S);H0=bas+b''.join(S);Zp=zlib.compress(H0,9)
open('istanbul2.bin','wb').write(Zp);open('istanbul2.ham','wb').write(H0);print('ham',len(H0),'sıkı',len(Zp));ad='satır x z tür açı w d pu pv maske kat | yakın uzak yük yeşil yoğ ufukSD ufukH | yol1 yol2 alan1 alan2 vap1 vap2 saha cami ağaç anıt'.replace('| ','').split()
print(' '.join(f'{a}:{len(zlib.compress(s,9))/1024:.0f}' for a,s in zip(ad,S)))
