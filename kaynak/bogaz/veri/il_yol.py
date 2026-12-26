# Yol ve raylar: Overture parçası, özelliğinin değiştiği yerde bölünür (köprü, tünel, yapım, katman)
# Bir yolun yalnızca bir bölümü tünelse o bölüm atılır, kalanı durur. i_yol3.parquet: ovara.py transportation segment (level_rules, access_restrictions, connectors ile)
from il_ortak import *
import os,pickle
KAL=[9.2,6.2,5.6,5,3.2,5,1.7,2.6]   # 02-cografya.js YOL.KAL ile aynı
RAY={'tram','standard_gauge','light_rail','narrow_gauge','subway'}
def tekyon(ar):
    """1: çizgi yönünde tek yön, -1: ters yönde, 0: iki yön"""
    d=0
    for r in ar or []:
        w=r.get('when') or {}
        if r.get('access_type')=='denied' and w.get('heading') and not w.get('mode') and not w.get('during') and not w.get('using') and not w.get('recognized') and not w.get('vehicle'):d|=1 if w['heading']=='backward' else 2
    return {1:1,2:-1}.get(d,0)
def bagla(P):
    """kısa patika ve servis yolu parçaları (aday) yalnızca iki ucu da başka bir yola değiyorsa kalır: ara bağ düşünce yol çimende kesik görünür"""
    I=np.array([i for i,p in enumerate(P) if (p['ok'] or p['aday']) and not p['kapali']]);G=np.array([P[i]['g'] for i in I]);kisa=np.array([P[i]['aday'] for i in I]);A=np.flatnonzero(kisa);var=np.ones(len(I),bool)
    u=shapely.points(np.concatenate([[c[0],c[-1]] for c in (shapely.get_coordinates(G[a]) for a in A)]));q,j=shapely.STRtree(G).query(u,predicate='dwithin',distance=.4);m=A[q//2]!=j;q,j=q[m],j[m]
    while True:
        s=np.bincount(q[var[j]],minlength=len(A)*2).reshape(-1,2);d=A[var[A]&(s==0).any(1)]
        if not len(d):break
        var[d]=False
    for i in I[A[var[A]]]:P[i]['ok']=True
    print('kısa parça',len(A),'bağ olarak kalan',int(var[A].sum()),flush=True)
def parcalar():
    """[dict(k,kopru,kapali,sv,ty,g,no,ad,ok)] bütün il; k: sınıf 0-7, kapali: tünel, kapalı geçit ya da yapım, sv: katman, ty: tek yön, ok: zemine çizilecek kadar önemli"""
    if os.path.exists('yolp.pkl'):return pickle.load(open('yolp.pkl','rb'))
    ip=shapely.union_all(pickle.load(open('sinirg.pkl','rb'))[0]).buffer(60);shapely.prepare(ip)
    t,g=oku('i_yol3',['geometry','subtype','class','subclass','road_flags','rail_flags','level_rules','names','access_restrictions']);K={k:t[k].to_pylist() for k in t.schema.names if k not in('geometry','names')};ad=adlar(t);P=[];L=shapely.length(g);mer=shapely.box(GX0,GZ0,GX1,GZ1)
    for i in np.flatnonzero(shapely.intersects(ip,g)|shapely.intersects(mer,g)):
        su,s,sc=K['subtype'][i],K['class'][i],K['subclass'][i]
        k=7 if su=='rail' and s in RAY else SN.get(s) if su=='road' else None
        if k is None:continue
        F=K['road_flags'][i] or K['rail_flags'][i] or [];lv=K['level_rules'][i] or [];hep={v for r in F for v in r['values']}
        if 'is_link' in hep and k<2:k+=1
        ok=not(sc=='parking_aisle' or sc=='driveway' and L[i]<50 or sc in('crosswalk','sidewalk'));aday=ok and k in(4,6) and L[i]<(16 if k==4 else 24);ok=ok and not aday
        kes={0.,1.}
        for r in F:
            if r['between'] and set(r['values'])&(YERALTI|{'is_bridge'}):kes|=set(map(float,r['between']))
        for r in lv:
            if r['between']:kes|=set(map(float,r['between']))
        kes=sorted(kes);ty=tekyon(K['access_restrictions'][i]) if k<4 else 0
        for a,b in zip(kes,kes[1:]):
            if (b-a)*L[i]<.05:continue
            m=(a+b)/2;ic=lambda r:not r['between'] or r['between'][0]<=m<=r['between'][1];f={v for r in F if ic(r) for v in r['values']};sv=[r['value'] for r in lv if ic(r)];h=g[i] if len(kes)==2 else shapely.ops.substring(g[i],a,b,normalized=True)
            if h.geom_type!='LineString':continue
            P.append(dict(k=k,kopru='is_bridge' in f,kapali=bool(f&YERALTI),yapim='is_under_construction' in f,sv=(sv[-1] if sv else 0) or 0,ty=ty,g=h,no=int(i),ad=ad[i],ok=ok,aday=aday,ray=s if su=='rail' else None))
    bagla(P);pickle.dump(P,open('yolp.pkl','wb'),protocol=5);return P
import shapely.ops
if __name__=='__main__':
    import collections;P=parcalar();c=collections.Counter()
    for p in P:c[p['k'],'kopru' if p['kopru'] else 'kapali' if p['kapali'] else 'acik']+=p['g'].length/O/1000
    print(len(P));[print(k,round(v,1),'km') for k,v in sorted(c.items())];print('tek yön',collections.Counter((p['k'],p['ty']) for p in P if p['k']<4))
