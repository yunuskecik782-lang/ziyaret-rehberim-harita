import pyarrow.parquet as pq,shapely,numpy as np,math,json
O=.62;X0,Z0,C,NX,NZ=-3900,-8700,12,751,1051;X1=X0+(NX-1)*C;Z1=Z0+(NZ-1)*C
def oku(f):
    t=pq.read_table(f+'.parquet');g=shapely.from_wkb(t['geometry'].combine_chunks().to_numpy(zero_copy_only=False));g=shapely.transform(g,lambda p:np.c_[(p[:,0]-29.0041)*83800*O,-(p[:,1]-41.0211)*111000*O]);b=shapely.bounds(g);m=(b[:,2]>X0)&(b[:,0]<X1)&(b[:,3]>Z0)&(b[:,1]<Z1);return t.filter(m),g[m]
SN={'motorway':0,'trunk':0,'primary':1,'secondary':2,'tertiary':2,'residential':3,'living_street':3,'unclassified':3,'unknown':4,'service':4,'track':4,'pedestrian':5,'footway':6,'steps':6,'path':6,'cycleway':6,'tram':7,'standard_gauge':7,'narrow_gauge':7}
_y=None
def yollar():
    """[(sınıf, köprü mü, [(x,z)...])] oyun alanına kırpılmış, sadeleştirilmiş"""
    global _y
    if _y:return _y
    t,g=oku('ov_yol');s=t['class'].to_pylist();su=t['subtype'].to_pylist();sc=t['subclass'].to_pylist();rf=t['road_flags'].to_pylist();lf=t['rail_flags'].to_pylist();kutu=shapely.box(X0+2,Z0+2,X1-2,Z1-2);o=[]
    for i in range(len(g)):
        if su[i]=='water':continue
        k=SN.get(s[i])
        if su[i]=='rail' and s[i]=='unknown' or k is None:continue
        F={v for r in (rf[i] or lf[i] or []) for v in r['values']}
        if F&{'is_tunnel','is_indoor','is_covered','is_under_construction','is_abandoned'}:continue
        if 'is_link' in F:k=min(2,k+1) if k<2 else k
        if sc[i] in('driveway','parking_aisle') and g[i].length<30 or sc[i] in('crosswalk','sidewalk'):continue
        if k in(4,6) and g[i].length<(16 if k==4 else 22):continue
        q=shapely.intersection(g[i],kutu)
        for l in shapely.get_parts(q):
            if l.geom_type!='LineString' or l.length<3:continue
            l=l.simplify(.7 if k<3 else .9 if k<6 else 1.3);P=np.array(l.coords)
            for a in range(0,len(P)-1,250):o.append((k,'is_bridge' in F,P[a:a+251]))
    _y=o;return o
