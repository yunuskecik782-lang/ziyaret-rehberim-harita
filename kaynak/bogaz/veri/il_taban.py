# il.bin: bütün ilin kaba arazisi, örtüsü, mahalle ve ilçe sınırları, ana yolları.  python3 il_taban.py CIKTI [ortu] [sinir] [yol] (bölüm verilmezse hepsi; ara sonuçlar çalışma klasöründe kalır)
from il_ortak import *
import os
import sys,pickle,json,collections,time
T0=time.time();K=6;c=C/K;w,h=(NX-1)*K+1,(NZ-1)*K+1;say=lambda *a:print(*a,round(time.time()-T0),'sn',flush=True)
BOL=sys.argv[2:] or ['ortu','sinir','yol']
if 'ortu' in BOL:
    # ── su: deniz ve deniz düzeyindeki göller oyulur, yüksekteki göller ve barajlar boyanır ──
    t,g=oku('i_su');s=list(zip(t['subtype'].to_pylist(),t['class'].to_pylist()));poly=np.isin(shapely.get_type_id(g),(3,6));al=shapely.area(g)
    den=[i for i in range(len(g)) if poly[i] and (s[i][1] in('ocean','sea') or s[i][0]=='ocean')];ds=set(den);gol=[i for i in range(len(g)) if poly[i] and i not in ds and s[i][1] in('lake','reservoir','water','river','dock','basin','canal','pond','water_storage') and al[i]>5000];B=[]
    for i in gol:
        q=g[i].buffer(-20) if al[i]>4e4 else g[i];q=g[i] if q.is_empty else q;rs=np.random.default_rng(1);b=q.bounds;P=np.c_[rs.uniform(b[0],b[2],300),rs.uniform(b[1],b[3],300)];m=shapely.contains_xy(q,P[:,0],P[:,1]);P=P[m] if m.any() else shapely.get_coordinates(shapely.point_on_surface(g[i]));B.append(float(np.median(yukseklik(P[:,0],P[:,1]))))
    oy={i for i,b in zip(gol,B) if b<=7 and al[i]>9e4 or s[i][1]=='dock' or s[i][1]=='river' and b<=4};deniz=g[den+sorted(oy)];by=[i for i in gol if i not in oy];pickle.dump(dict(deniz=shapely.to_wkb(deniz),boya=shapely.to_wkb(g[by])),open('su.pkl','wb'));say('su',len(deniz),'boyanan göl',len(by))
    su=np.asarray(raster(deniz,KX0,KZ0,w,h,c))>0;sd=(nd.distance_transform_edt(~su)-nd.distance_transform_edt(su))*c;SD=nd.gaussian_filter(sd.astype(np.float32),.8)[::K,::K]
    X2,Z2=np.meshgrid(KX0+np.arange(NX*2-1)*C/2,KZ0+np.arange(NZ*2-1)*C/2);H=nd.gaussian_filter(yukseklik(X2,Z2),.9)[::2,::2]
    # ── örtü ──
    r4=lambda a:nd.gaussian_filter(a.astype(np.float32),K/2.4)[::K,::K];t,go=oku('i_ortu');so=np.array(t['subtype'].to_pylist());t,ga=oku('i_arazi');ca=np.array([str(v) for v in t['class'].to_pylist()]);t,gk=oku('i_kullanim');ck=np.array([str(v) for v in t['class'].to_pylist()])
    R=lambda *P:np.asarray(raster(np.concatenate(P),KX0,KZ0,w,h,c))>0
    hava=R(havaalani());orman=R(go[so=='forest'],ga[np.isin(ca,('wood','forest'))])&~hava;tarla=R(go[so=='crop'],gk[np.isin(ck,('farmland','orchard'))])&~orman;golb=R(g[by])
    t,gb=oku('i_bina',['geometry']);cb=shapely.get_coordinates(shapely.centroid(gb));ab=shapely.area(gb);yog=np.histogram2d(cb[:,1],cb[:,0],bins=(KZ0-30+np.arange(4*(NZ-1)+2)*30-0,KX0-30+np.arange(4*(NX-1)+2)*30),weights=ab)[0]/900;yog=nd.gaussian_filter(yog,1.6)[::4,::4];say('örtü',orman.mean(),tarla.mean(),yog.shape,'bina',len(gb));np.savez('taban.npz',SD=SD,H=H,orman=r4(orman),tarla=r4(tarla),gol=r4(golb),yog=yog);pickle.dump((cb,ab),open('bina_oz.pkl','wb'))
# haritadaki yazım yanlışları; yakın dönem siyasetçisinin, şehidinin ya da bir kuruluşun adını taşıyan mahallenin adı yazılmaz, sınırı çizilir (kural 25 Aralık 2026)
ADDUZ={'Murat Çesme':'Murat Çeşme','Nene hatun':'Nene Hatun','Kazım Karabekir':'Kâzım Karabekir','Kazım Karabekir Paşa':'Kâzım Karabekir Paşa'};ADSAK={'Adnan Kahveci','Adnan Menderes','Menderes','Turgut Özal','Uğur Mumcu','Kemal Türkler','Abdurrahman Nafiz Gürman','Mehmet Nesih Özmen','Adem Yavuz','Petrol İş','15 Temmuz'}
adDuz=lambda n:'' if n in ADSAK else ADDUZ.get(n,n)
if 'sinir' in BOL:
    # ── sınırlar: mahalleler tek bir kaplama; ilçe ve il sınırı bunlardan çıkar ──
    t,g=oku('i_ilce');sb=t['subtype'].to_pylist();rg=t['region'].to_pylist();ad=adlar(t);IL=sorted((i for i in range(len(g)) if sb[i]=='county' and rg[i]=='TR-34'),key=lambda i:ad[i]);MH=[i for i in range(len(g)) if sb[i] in('macrohood','neighborhood') and rg[i]=='TR-34' and ad[i].endswith(('Mahallesi','Mah.'))]
    P=lambda q:shapely.set_precision(q,1.);cok=lambda q:shapely.MultiPolygon([p for p in shapely.get_parts(q) if p.geom_type=='Polygon' and p.area>40]);ip=np.array([cok(q) for q in P(g[IL])]);mp=P(shapely.make_valid(g[MH]));mc=shapely.point_on_surface(mp);par=[];ait=[];nm=[]
    for k,i in enumerate(IL):
        ic=[j for j in range(len(MH)) if ip[k].contains(mc[j])];kalan=ip[k]
        for j in ic:
            q=cok(shapely.intersection(cok(mp[j]),kalan,grid_size=1.));kalan=cok(shapely.difference(kalan,q,grid_size=1.));par.append(q);ait.append(k);nm.append(ad[MH[j]].removesuffix(' Mah.').removesuffix(' Mahallesi'))
        for q in shapely.get_parts(kalan):
            if q.geom_type=='Polygon' and q.area>400:par.append(q);ait.append(k);nm.append('')
    F=[(shapely.MultiPolygon([p for p in shapely.get_parts(q) if p.geom_type=='Polygon' and p.area>1500]),a,n) for q,a,n in zip(par,ait,nm)];F=[f for f in F if not f[0].is_empty];cv=np.array([f[0] for f in F]);say('mahalle',len(F),'adsız',sum(f[2]=='' for f in F),'kaplama geçerli',shapely.coverage_is_valid(cv,1.))
    cv=shapely.set_precision(shapely.coverage_simplify(cv,14.),1.);b1,b2=bytearray(),bytearray();px=pz=0;nk=0
    for q in cv:
        H_=[r for p in shapely.get_parts(q) if p.geom_type=='Polygon' for r in (p.exterior,*p.interiors)];b1+=struct.pack('<H',len(H_))
        for r in H_:
            k=np.round(shapely.get_coordinates(r)[:-1]).astype(int);b1+=struct.pack('<H',len(k));nk+=len(k)
            for a,b in k:a-=KX0;b-=KZ0;vz(b2,a-px);vz(b2,b-pz);px,pz=a,b
    cb=pickle.load(open('bina_oz.pkl','rb'))[0];alan=lambda i:round(g[i].area/O**2/1e6,1);nb=shapely.STRtree(shapely.points(cb));ilb=[int(len(nb.query(g[i],'contains'))) for i in IL];mer=[shapely.get_coordinates(shapely.maximum_inscribed_circle(q,20.))[0].round().astype(int).tolist() for q in ip];t,gs=oku('i_su');cs=t['class'].to_pylist();gs=shapely.union_all(gs[[i for i in range(len(gs)) if cs[i] in('lake','reservoir','lagoon') and gs[i].area>3e4]])
    J=dict(ilce=[dict(ad=ad[i],km=alan(i),bina=b,x=m[0],z=m[1],g=int(shapely.intersection(q,gs).area>.03*q.area)) for i,b,m,q in zip(IL,ilb,mer,ip)],mah=[adDuz(n) for _,_,n in F],ait=[a for _,a,_ in F]);say('sınır noktası',nk,[(q['ad'],q['km'],q['bina']) for q in J['ilce']][:5],'toplam km2',sum(q['km'] for q in J['ilce']))
    pickle.dump((bytes(b1),bytes(b2),J,len(F)),open('sinir.pkl','wb'));pickle.dump((ip,cv),open('sinirg.pkl','wb'))
if 'yol' in BOL:
    ip=pickle.load(open('sinirg.pkl','rb'))[0]
    # ── ana yollar ──
    t,g=oku('i_yol',['geometry','subtype','class','road_flags'],lambda t:np.isin(t['class'].to_pylist(),('motorway','trunk','primary')));cl=t['class'].to_pylist();rf=t['road_flags'].to_pylist();G=collections.defaultdict(list);kutu=shapely.union_all(ip).buffer(1500)
    for i in range(len(g)):
        fl={v for r in (rf[i] or []) for v in r['values']}
        if fl&YERALTI or 'is_link' in fl or not kutu.intersects(g[i]):continue
        G[SN[cl[i]]].append(g[i])
    Y=[]
    for k,L in G.items():
        for l in shapely.get_parts(shapely.line_merge(shapely.union_all(L))):
            if l.length<60:continue
            p=shapely.get_coordinates(l.simplify(5.))-[KX0,KZ0]
            for a in range(0,len(p)-1,250):Y.append((k,p[a:a+251]/2))
    y1,y2=cizgi(Y);say('ana yol',len(Y))
    pickle.dump((y1,y2),open('anayol.pkl','wb'))
b1,b2,J,nF=pickle.load(open('sinir.pkl','rb'));y1,y2=pickle.load(open('anayol.pkl','rb'))
u8=lambda a,m:np.clip(np.round(a),0,m).astype(np.uint8);T=np.load('taban.npz')
S=[dlt2(np.round(np.clip(T['SD'],-8000,16000)/4)),dlt2(np.round(np.maximum(T['H'],0))),(u8(T['orman']*15,15)|u8(T['tarla']*15,15)<<4).tobytes(),(u8(T['yog']*40,31)|u8(T['gol']*7,7)<<5).tobytes(),b1,b2,y1,y2,json.dumps(J,ensure_ascii=False,separators=(',',':')).encode()]+([np.load('karo.npy').astype('<u2').tobytes()] if os.path.exists('karo.npy') else []);Zp=paketle([NX,NZ,nF],S);open(sys.argv[1]+'/il.bin','wb').write(Zp)
say('il.bin',len(Zp)//1024,'KB',[len(zlib.compress(q,9))//1024 for q in S])
