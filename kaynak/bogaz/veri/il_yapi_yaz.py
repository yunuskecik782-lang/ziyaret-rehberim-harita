# yapi.pkl'i dosyalara yazar: python3 il_yapi_yaz.py BOGAZ_KLASORU   (il_kiyi_yaz.py'den sonra; yinelenebilir)
# il.bin 10. bölüm direkler (x ve z yarım birim, öncekinden fark, üç bayt düzlemi; boy çeyrek birim; tür), 11. bölüm teller (iki direk, tür). Karolarda 28-29, istanbul.bin'de 48-49: çokgen yapılar, ilk nokta (ölçü, 0); istanbul.bin'de 50: kalkan binaların ortası
# Karolarda 30, istanbul.bin'de 51: sokak noktaları (x, z: karoda 1/20, merkezde 1/2,5 birim; x'in iki baytı, z'nin öncekinden farkı, tür: 0 otobüs durağı, 1 yaya geçidi, 2 trafik ışığı, 3 çocuk parkı, 4 oturma bankı)
from il_ortak import *
from il_zemin import ac
import pickle,sys,os,collections,hashlib
BOG=sys.argv[1];K=pickle.load(open('yapi.pkl','rb'));VAR={tuple(map(int,f[:-4].split('-'))) for f in os.listdir(f'{BOG}/il')}
D=K['DIR'];n=len(D);b,S=ac(f'{BOG}/il.bin');tel=np.array(K['TEL'],int)
kod=lambda v,t:np.asarray(np.round(v)).astype(t).tobytes()
def fark(v):
    d=np.diff(np.round(v).astype(np.int64),prepend=0);d=np.where(d<0,-2*d-1,2*d);assert d.max()<1<<24;return b''.join((d>>s&255).astype(np.uint8).tobytes() for s in(0,8,16))
h_=np.round(D[:,2]*4).astype(int);d1=fark((D[:,0]-KX0)*2)+fark((D[:,1]-KZ0)*2)+(h_&255).astype(np.uint8).tobytes()+(h_>>8).astype(np.uint8).tobytes()+kod(D[:,3],'u1')
d2=kod(tel[:,0],'<u2')+kod(tel[:,1]-tel[:,0],'<i2')+kod(tel[:,2],'u1');Z=paketle(b,list(S[:10])+[d1,d2]);open(f'{BOG}/il.bin','wb').write(Z);print('il.bin',len(Z)//1024,'KB, direk',n,'tel',len(tel))
R=collections.defaultdict(list);yok=0
for no,c,p in K['P']:
    x,z=np.mean(c,0);m=GX0<=x<GX1 and GZ0<=z<GZ1;q='m' if m else (int((x-KX0)//KB),int((z-KZ0)//KB))
    if q!='m' and q not in VAR:yok+=1;continue
    R[q].append((no,np.r_[[(p,0)],(np.asarray(c)-((GX0,GZ0) if m else (KX0+q[0]*KB,KZ0+q[1]*KB)))*4]))
t,g=oku('i_altyapi2',['geometry','class']);cl=np.array([str(v) for v in t['class'].to_pylist()]);NK=collections.defaultdict(list);tut=set()
NO=[(tu,ar,shapely.get_coordinates(shapely.centroid(g[cl==ad]))) for tu,ad,ar in((0,'bus_stop',9),(1,'crossing',7),(2,'traffic_signals',5),(4,'bench',2))]
t,g=oku('i_kullanim2',['geometry','class']);cl=np.array([str(v) for v in t['class'].to_pylist()]);NO.append((3,12,shapely.get_coordinates(shapely.point_on_surface(g[cl=='playground']))))
def trafoM(b1,b2):
    # haritada koca otopark diye çizilmiş trafo merkezi sahası sanayi zemini olur
    L=cizgiCoz(b1,b2);T=shapely.STRtree([shapely.Polygon(p[1]) for p in K['P'] if p[0]==7]);n=0
    for i,(t_,P) in enumerate(L):
        if t_==5 and len(P)>2:
            p=shapely.make_valid(shapely.Polygon(np.array(P)+(GX0,GZ0)))
            if p.area>9000 and any(shapely.intersection(T.geometries[j],p).area>.5*T.geometries[j].area for j in T.query(p,'intersects')):L[i]=(14,P);n+=1
    if n:print('trafo sahası sayılan otopark',n);b1,b2=cizgi(L);open('kampus_iz.txt','w').write(hashlib.sha1(b1+b2).hexdigest())
    return b1,b2
def kampusM(b1,b2):
    iz=lambda a,b:hashlib.sha1(a+b).hexdigest()
    if os.path.exists('kampus_iz.txt') and open('kampus_iz.txt').read()==iz(b1,b2):return b1,b2   # daha önce bölünmüş
    c=kampusM_(b1,b2);open('kampus_iz.txt','w').write(iz(*c));return c
def kampusM_(b1,b2):
    # merkezde koca kampüsün tamamı taş görünmesin: harita alanıyla örtüşen meydan çokgeni bölünür
    kc=np.isin(cl,list(KAMPUS))&(shapely.area(g)>4500)&(shapely.get_type_id(g)==3);KG=g[kc];KT=shapely.STRtree(KG);BG=oku('i_bina',['geometry'])[1];BT=shapely.STRtree(BG);L=cizgiCoz(b1,b2);ye=[];son=[];sil=[];o=(GX0,GZ0)
    for t_,P in L:
        if t_==4 and len(P)>2:
            p=shapely.make_valid(shapely.Polygon(np.array(P)+o))
            if p.area>4500 and any(shapely.intersection(KG[i],p).area>.7*shapely.union(KG[i],p).area for i in KT.query(p,'intersects')):
                s4,y=kampusBol(p,BG,BT);sil.append(p);ye+=y
                for k,Q in((4,s4),):
                    for e in Q:son.append((k,shapely.get_coordinates(e.exterior)[:-1]-o));son+=[(k+16,shapely.get_coordinates(h)[:-1]-o) for h in e.interiors]
                continue
        if t_==20 and any(q.contains(shapely.Point(np.mean(P,0)+o)) for q in sil[-3:]):continue
        son.append((t_,P))
    if not sil:return b1,b2
    ilk=[]
    for e in ye:ilk.append((1,shapely.get_coordinates(e.exterior)[:-1]-o))
    kis=lambda P:P if len(P)<255 else P[::math.ceil(len(P)/254)];print('merkezde bölünen kampüs',len(sil),'yeşil parça',len(ye));return cizgi([(k,kis(P)) for k,P in ilk+son])
for tu,ar,NP in NO:
    for x,z in NP:
        k=tu,round(x/ar),round(z/ar)
        if k in tut:continue
        tut.add(k);m=GX0<=x<GX1 and GZ0<=z<GZ1;q='m' if m else (int((x-KX0)//KB),int((z-KZ0)//KB))
        if m:NK[q].append((tu,(x-GX0)*2.5,(z-GZ0)*2.5))
        elif q in VAR:NK[q].append((tu,(x-KX0-q[0]*KB)*20,(z-KZ0-q[1]*KB)*20))
print('sokak noktası',sum(map(len,NK.values())),'merkezde',len(NK['m']))
for q in ['m']+sorted(VAR):
    f=f'{BOG}/istanbul.bin' if q=='m' else f'{BOG}/il/{q[0]}-{q[1]}.bin';b,S=ac(f);n=48 if q=='m' else 28;eski=len(S)>n;S=list(S[:n]);S+=[b'']*(n-len(S))
    if not R[q] and not eski and not NK[q] and q!='m':continue
    L=sorted(R[q],key=lambda e:(e[0],e[1][1][0]));U=list(cizgi(L)) if L else [b'',b'']
    if q=='m':S[33],S[34]=trafoM(*kampusM(S[33],S[34]));o=K['OY'];o=o[(o[:,0]>GX0)&(o[:,0]<GX1)&(o[:,1]>GZ0)&(o[:,1]<GZ1)]-(GX0,GZ0);o=o[np.argsort(o[:,0])];U.append(kod(o[:,0]*4,'<u2')+kod(o[:,1]*4,'<u2'));print('merkezde kalkan',len(o))
    while len(U)<(3 if q=='m' else 2):U.append(b'')
    if NK[q]:N=np.array([(a,min(65535,max(0,round(b_))),min(65535,max(0,round(c)))) for a,b_,c in NK[q]]);N=N[np.lexsort((N[:,2],N[:,1]>>8,N[:,0]))];dz=np.diff(N[:,2],prepend=0)&65535;U.append(b''.join(np.uint8(v).tobytes() for v in(N[:,1]>>8,N[:,1]&255,dz&255,dz>>8,N[:,0])))
    Z=paketle(b,S+(U if any(U) else []));open(f,'wb').write(Z)
print('çokgen',sum(map(len,R.values())),'karo',len(R),'karosuz',yok)
