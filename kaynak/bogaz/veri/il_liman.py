# Limanlar: konteyner sahası, rıhtım vinci, saha vinci, bağlı gemi, tersane vinci, yüzer havuz -> liman.pkl   (il_kiyi.py'den sonra)
# Liman sınırları elle çizildi (haritada liman alanı yok); yığınların, vinçlerin ve gemilerin tek tek yeri kurgudur, kıyıya ve binalara göre dizilir
from il_ortak import *
import pickle,time,collections
T0=time.time();dy=lambda *a:print(*a,round(time.time()-T0),'sn',flush=True)
SAHA=[   # ad, çokgen, vinç aralığı, gemi, doluluk
 ('ambarli',[(-17440,3690),(-17290,3570),(-16980,3560),(-16700,3480),(-16585,3590),(-16585,4140),(-17210,4430),(-17540,4400),(-17540,4110),(-17440,4110)],78,1,.80),
 ('haydarpasa',[(120,925),(330,935),(470,1110),(520,1290),(640,1420),(590,1440),(330,1400),(320,1240),(430,1200),(200,1130)],150,1,.70),
]
TERSANE=[('tuzla',[(13760,12230),(13900,12640),(14010,12760),(14210,12860),(14440,12760),(14620,12530),(14560,12330),(14660,12160),(14790,12240),(14950,12100),(15160,12560),(14700,13010),(14020,13010),(13560,12640)])]
def main():
    K=pickle.load(open('kiyi.pkl','rb'));S=shapely.make_valid(K['S2'].difference(shapely.unary_union([p.buffer(3 if t=='dal' else 1) for p,t in K['A']]+[p.buffer(1.5) for p in shapely.get_parts(K['iskl'])])));shapely.prepare(S);B=np.load('kat_il.npz');rg=np.random.default_rng(11);E=[];ZM=[];say=collections.Counter()   # E: (tür, x, z, yön, a, b)
    t,gy=oku('i_yol',['geometry','class','subtype']);yc=np.array([str(v) for v in t['class'].to_pylist()]);ana=np.isin(yc,('motorway','trunk','primary','secondary','tertiary','residential','unclassified'));gy=gy[ana];TY=shapely.STRtree(gy);dy('yollar')
    for ad,P,vinc,gemi,dol in SAHA:
        P=shapely.make_valid(shapely.Polygon(P));kara=shapely.make_valid(P.difference(S));m=shapely.contains_xy(P.buffer(20),*B['c'].T);h=np.sqrt(B['a'][m])*O/2+1.5
        yapi=shapely.unary_union([shapely.Point(c).buffer(r*1.25,quad_segs=2) for c,r in zip(B['c'][m],h)]);yol=shapely.unary_union([shapely.buffer(gy[i],4) for i in TY.query(P,'intersects')]);ZM.append((ad,kara))
        # rıhtım kenarları: sahanın deniz sınırındaki uzun düz çizgiler
        ken=shapely.get_parts(shapely.line_merge(shapely.intersection(shapely.boundary(kara),S.buffer(.6))));ke=[]
        for l in ken:
            c=shapely.get_coordinates(shapely.simplify(l,2.2))
            for a,b in zip(c[:-1],c[1:]):
                L=np.hypot(*(b-a))
                if L<52:continue
                u=(b-a)/L;n=np.array([u[1],-u[0]]);o=(a+b)/2
                if not S.contains(shapely.Point(o+n*14)):n=-n
                if S.contains(shapely.Point(o+n*14)):ke.append((a,b,u,n,L))
        ke.sort(key=lambda q:-q[4]);kv=[]
        for a,b,u,n,L in ke:
            on=S.intersection(shapely.Polygon([a+n*4,b+n*4,b+n*30,a+n*30])).area/(26*L)
            derin=kara.contains(shapely.Point((a+b)/2-n*30))   # gerisinde saha var
            if on<.8:continue
            yan=math.atan2(n[1],n[0])
            if vinc and L>70:
                k=max(1,int(L//vinc)) if derin else 0
                for i in range(k):
                    p=a+u*(L*(i+.5)/k+rg.uniform(-14,14))-n*11.5;E.append((10,*p,yan,0,rg.random()));kv.append(shapely.Point(p).buffer(24));say['vinç']+=1
            if gemi:
                s=6.
                while s<L-50:
                    gb=min(L-s-4,float(rg.choice([84,104,128,152],p=[.25,.3,.3,.15])))
                    if gb<50:break
                    w=gb*.135+3;o=a+u*(s+gb/2)+n*(w/2+2.4);q=shapely.Polygon([o+u*gb/2+n*w/2,o-u*gb/2+n*w/2,o-u*gb/2-n*(w/2-.4),o+u*gb/2-n*(w/2-.4)])
                    if rg.random()<.62 and S.contains(q) and not any(q.intersects(g) for g in say.get('_g',[])):
                        E.append((12,*o,math.atan2(u[1],u[0])+(math.pi if rg.random()<.5 else 0),gb,rg.random()));say.setdefault('_g',[]).append(q.buffer(6));say['gemi']+=1
                    s+=gb+14
        # saha: rıhtıma koşut bloklar, 6 sıra genişlik, 7,6 birimlik (iki konteyner) dilimler
        bos=shapely.make_valid(kara.buffer(-9).difference(shapely.unary_union([yapi,yol]+kv)))
        if ke:
            u=ke[0][2];n=ke[0][3];o=ke[0][0];c=shapely.get_coordinates(kara)-o;U=c@u;V=c@n;G=9.4;ar=8.6;D=7.7;shapely.prepare(bos);v=V.min();sira=0
            while v<V.max():
                s=U.min();i=0;bl=rg.random()<dol;dz=rg.integers(2,6)
                while s<U.max():
                    if i%12==11:s+=11;i+=1;bl=rg.random()<dol;dz=rg.integers(2,6);continue
                    m_=o+u*(s+D/2)+n*(v+G/2);q=shapely.Polygon([m_+u*D/2+n*G/2,m_-u*D/2+n*G/2,m_-u*D/2-n*G/2,m_+u*D/2-n*G/2])
                    if bl and rg.random()<.93 and bos.contains(q):E.append((11,*m_,math.atan2(u[1],u[0]),int(np.clip(dz+rg.integers(-1,2),1,6)),rg.random()));say['yığın']+=1
                    s+=D+.12;i+=1
                if sira%2 and say['yığın']:   # saha vinci: iki blokta bir
                    for r in range(2):
                        p=o+u*rg.uniform(U.min(),U.max())+n*(v+G/2);q=shapely.Point(p).buffer(7)
                        if bos.contains(q):E.append((15,*p,math.atan2(u[1],u[0]),0,rg.random()));say['saha vinci']+=1
                v+=G+(ar if sira%2 else 3.2);sira+=1
        dy(ad,{k:v for k,v in say.items() if k!='_g'},'kenar',len(ke))
    for ad,P in TERSANE:
        P=shapely.make_valid(shapely.Polygon(P)).buffer(75);kara=shapely.make_valid(P.difference(S));ZM.append((ad,kara));m=shapely.contains_xy(P.buffer(20),*B['c'].T);yapi=shapely.unary_union([shapely.Point(c).buffer(math.sqrt(a)*O/2*1.2+1,quad_segs=2) for c,a in zip(B['c'][m],B['a'][m])]);shapely.prepare(yapi);dolu=[]
        for l in shapely.get_parts(shapely.line_merge(shapely.intersection(shapely.boundary(kara),S.buffer(.6)))):
            c=shapely.get_coordinates(shapely.simplify(l,3.))
            for a,b in zip(c[:-1],c[1:]):
                L=np.hypot(*(b-a))
                if L<34:continue
                u=(b-a)/L;n=np.array([u[1],-u[0]]);o=(a+b)/2;n=n if S.contains(shapely.Point(o+n*9)) else -n;s=8.
                while s<L-20:
                    p=a+u*s;k=rg.random();yan=math.atan2(n[1],n[0])
                    if k<.36:   # kıyıya dik yüzer havuz, içinde ya da boş
                        gb=float(rg.choice([62,78,96]));w=17;o_=p+u*w/2+n*(gb/2+4);q=shapely.Polygon([o_+n*gb/2+u*w/2,o_-n*gb/2+u*w/2,o_-n*gb/2-u*w/2,o_+n*gb/2-u*w/2])
                        if S.contains(q) and not any(q.intersects(g) for g in dolu):E.append((13,*o_,yan,gb,rg.random()));dolu.append(q.buffer(5));say['yüzer havuz']+=1;s+=w+6
                    elif k<.62:
                        gb=float(rg.choice([52,68,86]));w=gb*.135+3;o_=p+u*w/2+n*(gb/2+4);q=shapely.Polygon([o_+n*gb/2+u*w/2,o_-n*gb/2+u*w/2,o_-n*gb/2-u*w/2,o_+n*gb/2-u*w/2])
                        if S.contains(q) and not any(q.intersects(g) for g in dolu):E.append((12,*o_,yan+(math.pi if rg.random()<.4 else 0),gb,-rg.random()));dolu.append(q.buffer(4));say['tersane gemisi']+=1;s+=w+6
                    p=a+u*(s+2)-n*rg.uniform(9,16)
                    if not yapi.intersects(shapely.Point(p).buffer(4)) and kara.contains(shapely.Point(p)):E.append((14,*p,yan+rg.uniform(-.9,.9),int(rg.integers(2)),rg.random()));say['tersane vinci']+=1
                    s+=rg.uniform(26,46)
        dy(ad,{k:v for k,v in say.items() if k!='_g'})
    pickle.dump(dict(E=E,ZM=ZM),open('liman.pkl','wb'))
if __name__=='__main__':main()
