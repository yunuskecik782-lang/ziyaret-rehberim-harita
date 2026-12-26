# Sıradan bina gibi duran ya da hiç bulunmayan yapılar -> yapi.pkl
#   DIR direkler: x z boy tür (tabanı gezi arazisinden, yönü tellerden bulur);  TEL iki direk arası: a b tür  (enerji hatları, verici direkleri, rüzgâr türbinleri; il.bin'e girer)
#   E tek yapılar: tür x z yön ölçü rasgele (20 tank, 21 silo, 22 radar kulesi);  P çokgenler: tür, köşeler (0 sera, 1 sundurma, 2 peron, 3 tribün, 4 hangar, 5 spor sahası, 6 silo bloğu, 7 açık hava trafo merkezi, 8 vapur iskelesi: il_iskele.py)
#   SIL bunların yerine geçtiği binaların sırası (i_bina), OY aynı binaların ortası
from il_ortak import *
import pickle,time,collections
T0=time.time();dy=lambda *a:print(*a,round(time.time()-T0),'sn',flush=True)
sayi=lambda v:float(re.findall(r'\d+(?:\.\d+)?',str(v).replace(',','.'))[0]) if v and re.findall(r'\d',str(v)) else None
import re
def dortgen(p):
    """uzun kenarı önde dikdörtgen: (köşeler, uzun, kısa)"""
    c=shapely.get_coordinates(shapely.oriented_envelope(p))[:4];a,b=np.hypot(*(c[1]-c[0])),np.hypot(*(c[2]-c[1]))
    return (c,a,b) if a>=b else (np.roll(c,-1,0),b,a)
def main():
    ip=shapely.union_all(pickle.load(open('sinirg.pkl','rb'))[0]).buffer(20);shapely.prepare(ip)
    t,g=oku('i_altyapi2');c=np.array([str(v) for v in t['class'].to_pylist()]);ic=shapely.intersects(ip,g);tg=[dict(v) if v else {} for v in t['source_tags'].to_pylist()];boy=t['height'].to_pylist();al=lambda k:np.flatnonzero(ic&(c==k));rg=np.random.default_rng(11)
    B,gb=oku('i_bina',['geometry','class','height']);cb=np.array([str(v) for v in B['class'].to_pylist()]);hb=B['height'].to_pylist();ib=shapely.intersects(ip,gb);tb=shapely.STRtree(gb);ob=shapely.get_coordinates(shapely.centroid(gb));SIL=set();E=[];P=[]
    # enerji hatları: hattın köşesi direktir. Uzun açıklıkta (vadi, Boğaz) direk yükselir
    D=[];iz={};TEL=[];kule=shapely.STRtree(g[al('power_tower')])
    def direk(x,z,h,tur):
        k=(round(x/2.5),round(z/2.5));j=iz.get(k)
        if j is None:j=iz[k]=len(D);D.append([x,z,h,tur])
        else:D[j][2]=max(D[j][2],h);D[j][3]=min(D[j][3],tur) if D[j][3]!=9 else tur
        return j
    for k in('power_line','minor_line'):
        for i in al(k):
            q=tg[i]
            if q.get('location')=='underground' or q.get('line') in('busbar','bay'):continue
            v=sayi(q.get('voltage','').split(';')[0]) or (154000 if k=='power_line' else 34500);cok=int(sayi(q.get('cables')) or 3)>=6 or int(sayi(q.get('circuits')) or 1)>1;tur=2 if v<100000 else (3 if cok else 0) if v<300000 else (4 if cok else 1);h0={0:20.,3:23.,1:27.,4:32.,2:7.6}[tur]
            for l in shapely.get_parts(g[i]):
                p=shapely.get_coordinates(l);p=p[np.r_[True,np.hypot(*np.diff(p,axis=0).T)>2]];n=len(p)
                if n<2:continue
                s=np.hypot(*np.diff(p,axis=0).T);u=np.maximum(np.r_[0,s],np.r_[s,0]);var=kule.query_nearest(shapely.points(p),return_distance=True,all_matches=False)[1]<4 if tur!=2 else np.ones(n,bool);J=[]
                o=(p[1:]+p[:-1])/2;su=(s>300)&(yukseklik(o[:,0],o[:,1])<1.5);su=np.r_[False,su]|np.r_[su,False]   # su üstünden atlayan açıklık
                for a in range(n):h=h0*(1 if var[a] else .45)+max(0,u[a]-(230 if tur!=2 else 90))*.055;J.append(direk(p[a][0],p[a][1],min(h,78 if su[a] else h0*1.4),tur if var[a] else 9))
                for a in range(n-1):
                    if J[a]!=J[a+1] and s[a]<1900:TEL.append((J[a],J[a+1],tur))
    # il ızgarasının dışına taşan direk ve teli
    ic_=np.array([KX0<d[0]<KX0+KNX*KB and KZ0<d[1]<KZ0+KNZ*KB for d in D]);yeni=np.cumsum(ic_)-1;TEL=[(int(yeni[a]),int(yeni[b]),t_) for a,b,t_ in TEL if ic_[a] and ic_[b]];D=[d for d,q in zip(D,ic_) if q]
    dy('enerji hattı: direk',len(D),'açıklık',len(TEL),'tür',collections.Counter(d[3] for d in D),'en yüksek',max(d[2] for d in D))
    # rüzgâr türbini. Güç yazıyorsa boyu ondan; gücü yazmayan ve komşusu 100 birimden yakın olan küçük türbindir (büyüğünün kanadı 47 birimdir)
    R_=[i for i in al('generator') if 'wind' in str(tg[i].values())];M_=shapely.get_coordinates(shapely.centroid(g[R_]));ya=np.sort(np.hypot(*(M_[:,None]-M_[None]).transpose(2,0,1)),1)[:,1]
    for i,(x,z),u in zip(R_,M_,ya):w=sayi(tg[i].get('generator:output:electricity')) or (2.5 if u>100 else .1);D.append([x,z,min(78,50+6*w) if w>.4 else 9,10])
    # verici ve baz istasyonu direkleri: çatıdakiler ve binanın içindekiler alınmaz
    n=len(D)
    for k in('communication_tower','mobile_phone_tower'):
        for i in al(k):
            q=tg[i];p=shapely.centroid(g[i]);x,z=p.x,p.y
            if q.get('location')=='roof' or q.get('man_made')=='antenna' or 'VTS' in q or q.get('seamark:landmark:function')=='radar':continue
            if len(tb.query(p,'within')) :continue
            h=boy[i] or sayi(q.get('height')) or (rg.uniform(38,62) if k=='communication_tower' else rg.uniform(24,36));kafes=q.get('tower:construction')=='lattice' or k=='communication_tower' and q.get('tower:construction')!='freestanding';D.append([x,z,min(h,130)*O,11 if kafes else 12])
    dy('türbin ve verici',len(D),len(D)-n)
    D=np.array(D,float)
    # Boğaz trafik kuleleri
    for i in al('communication_tower'):
        if 'VTS' in tg[i] or tg[i].get('seamark:landmark:function')=='radar':
            p=shapely.centroid(g[i]);E.append((22,p.x,p.y,rg.uniform(0,6),min(255,int((boy[i] or 38)*O*4)),rg.random()))
            for j in tb.query(p.buffer(1.5),'intersects'):
                if gb[j].area<160:SIL.add(int(j))
    # depolama tankı ve silo: yuvarlak olanlar
    for k,no in(('storage_tank',20),('silo',21)):
        G=[(g[i],boy[i] or sayi(tg[i].get('height')),tg[i]) for i in al(k)]+[(gb[j],hb[j],{}) for j in np.flatnonzero(ib&(cb==k))];gor=[]
        for p,h,q in G:
            if p.geom_type!='Polygon' or p.area<2:continue
            m=p.centroid;r=math.sqrt(p.area/math.pi);yv=4*math.pi*p.area/p.length**2
            if any((m.x-a)**2+(m.y-b)**2<4 for a,b in gor):continue
            ust=[int(j) for j in tb.query(p,'intersects') if gb[j].intersection(p).area>.5*min(gb[j].area,p.area)]
            if yv<.86:
                if k=='silo' and p.area>60:gor.append((m.x,m.y));cc,u,e=dortgen(p);SIL.update(ust);d=e/max(1,round(e/7.));nx,ny=max(1,round(u/d)),max(1,round(e/d));P_=[(cc[0]+(cc[1]-cc[0])*(a+.5)/nx+(cc[2]-cc[1])*(b+.5)/ny) for a in range(nx) for b in range(ny) if a in(0,nx-1) or b in(0,ny-1)];K_=[cc[0]+(cc[1]-cc[0])*a+(cc[2]-cc[1])*b for a,b in((.5/nx,.5/ny),(1-.5/nx,.5/ny),(1-.5/nx,1-.5/ny),(.5/nx,1-.5/ny))];P+=[(6,np.array(K_),0)] if min(nx,ny)>1 else [];E+=[(21,x,z,1.,min(255,int(d*8)),rg.random()) for x,z in P_]
                continue
            if r>45:continue
            gor.append((m.x,m.y));SIL.update(ust);E.append((no,m.x,m.y,(min(h*O,40) if h else min(12.4,3.+r*.62) if no==20 else 9.+r*1.6)/40*2*math.pi*.999,min(255,int(r*2*(4 if no==20 else 8))),rg.random()))
        dy(k,len(gor))
    # stat: çanak ve çatı 09h-stat.js ile 10e-il-yapit.js'te kurulur, üstündeki parçalar kalkar
    for x,z,r in((-682,-5662,72),(-12388,-3673,100)):SIL.update(int(j) for j in tb.query(shapely.Point(x,z).buffer(r),'intersects') if gb[j].area>1500 and gb[j].area/shapely.area(shapely.oriented_envelope(gb[j]))<.74 and shapely.Point(x,z).buffer(r).contains(gb[j].centroid))
    # vapur iskeleleri: öteki çokgenlerden önce, binası onlardan sayılmasın
    from il_iskele import iskeleler
    m_=c=='ferry_terminal';P8,s8,_=iskeleler(np.array(adlar(t),object)[m_],g[m_],gb,cb,tb,rg);P+=P8;SIL|=s8;ISK=shapely.union_all([shapely.Polygon(q[1]).buffer(1.5) for q in P8]);dy('iskele',len(P8))
    # çokgen yapılar
    ku,gk=oku('i_kullanim');kc=np.array([str(v) for v in ku['class'].to_pylist()]);sa=gk[np.isin(kc,('pitch','track','stadium'))];ts=shapely.STRtree(sa)
    for k,no in(('greenhouse',0),('roof',1),('grandstand',3),('stadium',3),('hangar',4)):
        for j in np.flatnonzero(ib&(cb==k)):
            if j in SIL:continue
            p=gb[j]
            if p.geom_type!='Polygon' or p.area<4:continue
            m=shapely.get_coordinates(p.centroid)[0]
            if (m[0]+503)**2+(m[1]+1262)**2<90**2 or (m[0]-1707)**2+(m[1]-2303)**2<90**2:continue
            cc,u,e=dortgen(p)
            if k=='roof':cc=shapely.get_coordinates(p.simplify(.6).exterior)[:-1];cc=cc if len(cc)<40 else dortgen(p)[0]
            elif p.area<.62*u*e or e<1.5:
                if k!='greenhouse':continue
            if no==3:   # ön kenar sahaya bakan uzun kenardır
                i=ts.query_nearest(p,all_matches=False)
                if not len(i):continue
                s=shapely.get_coordinates(sa[i[0]].centroid)[0]
                if u>7*e or u>95 and e>40:pass
                d=[np.hypot(*((cc[a]+cc[(a+1)%4])/2-s)) for a in(0,2)];cc=np.roll(cc,-2,0) if d[1]<d[0] else cc
            P.append((no,cc,min(255,round((hb[j] or 0)*O*4))));SIL.add(int(j))
    # spor sahaları: 5, ölçü = tür*32+rasgele (0 futbol, 1 halı saha, 2 basketbol, 3 tenis, 5 koşu pisti)
    t2,g2=oku('i_kullanim2');k2=np.array([str(v) for v in t2['class'].to_pylist()]);s2=t2['source_tags'].to_pylist();sahici=[(-503,-1262),(1707,2303),(-682,-5662),(-12388,-3673)]
    for i in np.flatnonzero(np.isin(k2,('pitch','track'))&shapely.intersects(ip,g2)):
        s_=(dict(s2[i]) if s2[i] else {}).get('sport','')
        for p in shapely.get_parts(g2[i]):
            if p.geom_type!='Polygon' or p.area<40:continue
            cc,u,e=dortgen(p);m=p.centroid;A_=p.area/O**2
            if any((m.x-a)**2+(m.y-b)**2<95**2 for a,b in sahici) or u/O>127 or e/O>127:continue
            if k2[i]=='track':
                if A_>2500 and s_ in('athletics','running','') and 1.4<u/e<2.6 and e/O>55:P.append((5,cc,5*32))
                continue
            if p.area<.78*u*e or s_ in('skateboard','chess','equestrian','baseball','beachvolleyball','climbing'):continue
            tur=(0 if A_>3500 else 1) if 'soccer' in s_ else 3 if 'tennis' in s_ and 'table' not in s_ else 2 if s_ else 0 if A_>3500 else 1 if A_>700 else 2
            us=[j for j in tb.query(p,'intersects') if gb[j].area>4];or_=[shapely.intersection(gb[j],p).area for j in us]
            if any(o_>.6*p.area for o_ in or_):continue   # salonun içindeki saha
            SIL.update(int(j) for j,o_ in zip(us,or_) if o_>.6*gb[j].area and gb[j].area<.4*p.area)   # sahanın ortasında kalan küçük yapı haritada eskidir
            if tur==3 and u/O>30:   # yan yana kortlar
                yan,boyu=(u,e) if 28<=e/O<=46 else (e,u);n=max(1,round(yan/O/17.5));uz,kz=cc[1]-cc[0],cc[2]-cc[1]
                if n>1 and n<9:
                    for a in range(n):
                        if yan==u:q0,q1=cc[0]+uz*a/n,cc[0]+uz*(a+1)/n;K_=np.array([q1,q1+kz,q0+kz,q0])
                        else:q0=cc[0]+kz*a/n;K_=np.array([q0,q0+uz,q0+uz+kz/n,q0+kz/n])
                        P.append((5,K_,3*32+int(rg.integers(32))))
                    continue
            if tur==2 and A_<90:continue
            P.append((5,cc,tur*32+int(rg.integers(32))))
    # açık hava trafo merkezi: sahanın binasız kalan en büyük dikdörtgeni; kapalı ve yer altındaki alınmaz
    for i in al('substation'):
        q=tg[i]
        if q.get('location') in('indoor','underground','rooftop') or q.get('building','no')!='no' or q.get('covered')=='yes':continue
        for p in shapely.get_parts(g[i]):
            if p.geom_type!='Polygon' or not 350<p.area<60000:continue
            bi=[gb[j] for j in tb.query(p,'intersects')];a0=p.area
            if bi:p=max(shapely.get_parts(p.difference(shapely.union_all(bi).buffer(1.2,join_style='mitre'))),key=lambda e:e.area,default=None)
            if p is None or p.is_empty or p.area<max(260,.4*a0):continue
            cc=dortgen(p)[0];m=cc.mean(0)
            for k_ in(.94,.86,.78,.70,.60,.50):
                r=shapely.Polygon(m+(cc-m)*k_)
                if r.intersection(p).area>.965*r.area:break
            else:continue
            if r.area>240:P.append((7,m+(cc-m)*k_,int(rg.integers(256))))
    dy('çokgen',collections.Counter(p[0] for p in P))
    # açık havadaki istasyon ve otobüs peronları
    n=0
    for i in al('platform'):
        q=tg[i];p=g[i]
        if q.get('tunnel')=='yes' or q.get('location')=='underground' or q.get('indoor')=='yes' or str(q.get('level','0')).startswith('-') or str(q.get('layer','0')).startswith('-') or q.get('station')=='subway' and 'location' not in q and q.get('subway')=='yes' and q.get('covered')!='no' and q.get('layer') is None and q.get('level') is None and False:continue
        if p.geom_type in('LineString','MultiLineString'):p=p.buffer(1.2,cap_style='flat')
        for r in shapely.get_parts(p):
            if r.geom_type!='Polygon' or r.area<14 or ISK.intersection(r).area>.2*r.area:continue
            a0=r.area;us=[int(j) for j in tb.query(r,'intersects') if int(j) not in SIL];kes=[j for j in us if gb[j].area>3 and shapely.intersection(gb[j],r).area>1.5]
            for j in kes:   # peronun üstündeki küçük yapı kalkar, büyüğünün yeri perondan kesilir
                if gb[j].area<90 and shapely.intersection(gb[j],r).area>.6*gb[j].area:SIL.add(j)
                else:r=r.difference(gb[j].buffer(.8,join_style='mitre'))
            r=max(shapely.get_parts(r),key=lambda e:e.area,default=None) if not r.is_empty else None
            if r is None or r.geom_type!='Polygon' or r.area<max(14,.12*a0):continue
            r=r.simplify(.35);cc=shapely.get_coordinates(r.exterior)[:-1]
            if len(cc)>60 or len(cc)<3:continue
            ort=1 if q.get('shelter')=='yes' or q.get('covered')=='yes' or q.get('railway')=='platform' and r.length>120 else 0;P.append((2,cc,(8 if ort else 0)+min(7,max(0,int(sayi(q.get('layer')) or 0)))));n+=1
    dy('peron',n);SIL=np.array(sorted(SIL));say=collections.Counter(cb[SIL].tolist());dy('kalkan bina',len(SIL),say.most_common(8))
    pickle.dump(dict(DIR=D,TEL=TEL,E=E,P=P,SIL=SIL,OY=ob[SIL]),open('yapi.pkl','wb'),protocol=5);dy('yazıldı',collections.Counter(e[0] for e in E))
if __name__=='__main__':main()
