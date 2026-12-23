import p_ortak as q,numpy as np,shapely,pickle,collections
Y=q.yollar();print('yol',len(Y),'nokta',sum(len(y[2]) for y in Y),collections.Counter(y[0] for y in Y));pickle.dump(Y,open('yol.pkl','wb'))
# zemin çokgenleri
T={'grass':1,'park':1,'garden':1,'meadow':1,'playground':1,'dog_park':1,'recreation_ground':1,'grassland':1,'flowerbed':1,'greenfield':1,'golf_course':1,'nursery':1,'allotments':1,'farmland':1,'orchard':1,'plant_nursery':1,'cemetery':2,'grave_yard':2,'plaza':4,'pedestrian':4,'schoolyard':4,'school':4,'university':4,'college':4,'kindergarten':4,'hospital':4,'religious':4,'marina':4,'parking':5,'construction':6,'brownfield':6,'quarry':6,'landfill':6,'railway':6,'sand':9,'beach':9,'bare_rock':6,'wood':11,'forest':11,'scrub':12,'heath':12,'shrub':12,'industrial':5,'works':5,'pier':8,'platform':4,'water_park':10,'swimming_pool':10,'pond':10,'lake':10,'reservoir':10,'basin':10,'river':0}
Z=[];SP=[];kutu=shapely.box(q.X0,q.Z0,q.X1,q.Z1)
for f in('ov_kullanim','ov_altyapi','ov_arazi'):
    t,g=q.oku(f);c=t['class'].to_pylist();st=t['source_tags'].to_pylist();s=t['subtype'].to_pylist()
    for i in range(len(g)):
        if c[i] in('pitch','track','stadium') and g[i].geom_type=='Polygon' and c[i]=='pitch':
            tg=dict(st[i] or []);SP.append((g[i],tg.get('sport',''),tg.get('surface','')));continue
        k=T.get(c[i])
        if not k:continue
        if k==8 and g[i].geom_type=='LineString':g[i]=g[i].buffer(1.6,cap_style='flat')
        for p in shapely.get_parts(g[i]):
            if p.geom_type!='Polygon' or p.area<(14 if k in(1,8,10) else 60):continue
            if p.area>4e5 and k not in(11,2):  # çok büyük alanlar (ör. koca kampüs) zemini kaplamaz
                if k in(4,5,6):continue
            p=shapely.make_valid(p.simplify(.7 if p.area<4000 else 1.6).intersection(kutu))
            for r in shapely.get_parts(p):
                if r.geom_type=='Polygon' and r.area>10:Z.append((k,r))
sira={11:0,12:1,4:2,5:3,6:4,2:5,1:6,9:7,10:8,8:9};Z.sort(key=lambda z:(sira[z[0]],-z[1].area))
print('zemin',len(Z),'nokta',sum(shapely.get_num_coordinates(z[1]) for z in Z),collections.Counter(z[0] for z in Z));print('saha',len(SP),collections.Counter(s[1] for s in SP).most_common(12));pickle.dump((Z,SP),open('zeminp.pkl','wb'))
t,g=q.oku('ov_yol');s=t['subtype'].to_pylist();n=t['names'].to_pylist();F=[(g[i],(n[i] or {}).get('primary')) for i in range(len(g)) if s[i]=='water'];print('vapur hattı',len(F),[f[1] for f in F][:12]);pickle.dump(F,open('vapur.pkl','wb'))
