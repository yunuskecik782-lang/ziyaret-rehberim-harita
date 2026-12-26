# Kıyı kenarlarını dosyalara yazar: python3 il_kiyi_yaz.py BOGAZ_KLASORU   (il_ekle.py'den sonra; yinelenebilir)
# Karolarda 25-27. bölüm, istanbul.bin'de 45-47. bölüm: çizgi türü ve nokta sayısı, çeyrek birimlik noktalar, tekneler (x, z, yön, boy, tür, rasgele: 8 bayt)
# Merkezde kıyı şeridi zaten kurulu (07b-rihtim.js): oraya yalnız mendirek, mol, iskele ve tekneler yazılır, bunların yerindeki kıyı uzaklığı denize çevrilir
from il_ortak import *
from il_zemin import ac
import pickle,sys,os,time,collections
T0=time.time();dy=lambda *a:print(*a,round(time.time()-T0),'sn',flush=True);BOG=sys.argv[1]
def oku2(b,w,h):
    """dlt2'nin tersi"""
    a=np.frombuffer(b,np.uint8).reshape(2,h,w).astype(np.int32);q=a[0]|a[1]<<8;d=np.where(q&1,-(q+1>>1),q>>1);return d.cumsum(0).cumsum(1)
def parca(c,n=200):return [c[a:a+n+1] for a in range(0,len(c)-1,n)]
def main():
    K=pickle.load(open('kiyi.pkl','rb'));VAR={tuple(map(int,f[:-4].split('-'))) for f in os.listdir(f'{BOG}/il')};R=collections.defaultdict(lambda:([],bytearray()));say=collections.Counter()
    kno=lambda x,z:(int((x-KX0)//KB),int((z-KZ0)//KB));mer=lambda x,z:GX0<=x<GX1 and GZ0<=z<GZ1;koy=lambda x,z:'m' if mer(x,z) else kno(x,z);bas=lambda q:np.array((GX0,GZ0) if q=='m' else (KX0+q[0]*KB,KZ0+q[1]*KB),float)
    for t,c in K['H']:
        for p in parca(np.asarray(shapely.get_coordinates(shapely.simplify(shapely.LineString(c),.22 if t else .3)))):
            for l in shapely.get_parts(shapely.difference(shapely.LineString(p),shapely.box(GX0,GZ0,GX1,GZ1))):
                if l.geom_type!='LineString' or l.length<1:continue
                p=shapely.get_coordinates(l);m=shapely.get_coordinates(l.interpolate(.5,normalized=True))[0];q=kno(*m)
                if q in VAR:R[q][0].append([(t,p)])
                else:say['karosuz']+=1
    for c,h in K['KP']:
        q=koy(*c)
        if q=='m' or q in VAR:
            L=[]
            for t,p,_ in h:
                if len(p)>250:p=p[::math.ceil(len(p)/250)]
                if len(p)>2:L.append((t,p))
            if L:R[q][0].append(L)
        else:say['karosuz']+=1
    rg=np.random.default_rng(5)
    for x,z,a,l,t in K['TK']:
        q=koy(x,z)
        if q!='m' and q not in VAR:say['karosuz tekne']+=1;continue
        o=bas(q);R[q][1].extend(struct.pack('<HH4B',round((x-o[0])*4),round((z-o[1])*4),round(a%(2*math.pi)/2/math.pi*255),min(255,round(l*12)),int(t),int(rg.integers(256))))
    # limandaki büyük parçalar aynı bölüme girer, tür 10 ve üstü (il_liman.py): 10 rıhtım vinci, 11 konteyner dilimi, 12 gemi, 13 yüzer havuz, 14 tersane vinci, 15 saha vinci, 16 tersanedeki gemi; 20-22 il_yapi.py: tank, silo, radar kulesi
    for t,x,z,a,b,r in pickle.load(open('liman.pkl','rb'))['E']+pickle.load(open('yapi.pkl','rb'))['E']:
        q=koy(x,z)
        if q!='m' and q not in VAR:say['karosuz liman']+=1;continue
        o=bas(q);R[q][1].extend(struct.pack('<HH4B',round((x-o[0])*4),round((z-o[1])*4),round(a%(2*math.pi)/2/math.pi*255),int(b),16 if t==12 and r<0 else t,int(abs(r)*255)))
    top=0
    for q in ['m']+sorted(VAR):
        f=f'{BOG}/istanbul.bin' if q=='m' else f'{BOG}/il/{q[0]}-{q[1]}.bin';b,S=ac(f);n=45 if q=='m' else 25;eski=S[n:];S=list(S[:n]);o=bas(q);G,T=R.get(q,([],b''))
        b1=b2=b''
        if G:b1,b2=cizgi([(t,(np.asarray(p)-o)*4) for L in G for t,p in L])
        if q=='m':
            nx,nz=851,1051
            if not os.path.exists('sd_merkez.npy'):np.save('sd_merkez.npy',oku2(S[24],nx,nz))   # özgün kıyı uzaklığı: betik yinelenince üst üste binmesin
            SD=np.load('sd_merkez.npy')/2.
            D=shapely.unary_union([p for p,_ in K['A'] if p.intersects(shapely.box(GX0,GZ0,GX1,GZ1))]);c=3;yk=[g for g in shapely.get_parts(shapely.make_valid(D.buffer(46,quad_segs=2))) if g.geom_type=='Polygon'];deg=0
            for g in yk:
                x0,z0,x1,z1=g.bounds;i0,i1=max(0,int((x0-GX0)//12)),min(nx-1,int((x1-GX0)//12)+1);j0,j1=max(0,int((z0-GZ0)//12)),min(nz-1,int((z1-GZ0)//12)+1);p=168;X0,Z0=GX0+i0*12-p,GZ0+j0*12-p;w,h=((i1-i0)*12+2*p)//c+1,((j1-j0)*12+2*p)//c+1
                su=np.asarray(raster(shapely.get_parts(shapely.intersection(K['S2'],shapely.box(X0,Z0,X0+w*c,Z0+h*c))),X0,Z0,w,h,c))>0;e=nd.gaussian_filter(((nd.distance_transform_edt(~su)-nd.distance_transform_edt(su))*c).astype(np.float32),1.4)[p//c:-(p//c) or None:4,p//c:-(p//c) or None:4]
                gx,gz=np.meshgrid(GX0+np.arange(i0,i0+e.shape[1])*12.,GZ0+np.arange(j0,j0+e.shape[0])*12.);dz=shapely.distance(shapely.points(gx,gz),D);k=np.clip((40-dz)/20,0,1);v=SD[j0:j0+e.shape[0],i0:i0+e.shape[1]];yeni=np.where(v<e,v,v*(1-k)+e*k);deg+=int((np.abs(yeni-v)>1).sum());SD[j0:j0+e.shape[0],i0:i0+e.shape[1]]=yeni
            # liman sahası alanlara eklenir: tür 7 düz asfalt
            if not os.path.exists('alan_merkez.pkl'):pickle.dump((S[33],S[34]),open('alan_merkez.pkl','wb'))
            a1,a2=pickle.load(open('alan_merkez.pkl','rb'));x=z=o_=0;v=[];sh=r_=0
            for e in a2:
                r_|=(e&127)<<sh;sh+=7
                if e<128:v.append(-(r_+1>>1) if r_&1 else r_>>1);sh=r_=0
            son=(sum(v[::2]),sum(v[1::2]));ek1,ek2=bytearray(),bytearray();px,pz=son
            for ad,p in pickle.load(open('liman.pkl','rb'))['ZM']:
                for e in shapely.get_parts(shapely.simplify(shapely.intersection(p,shapely.box(GX0,GZ0,GX1,GZ1)),1.)):
                    if e.geom_type!='Polygon' or e.area<200:continue
                    c=np.round(shapely.get_coordinates(e.exterior)[:-1]-(GX0,GZ0)).astype(int)[:254];ek1+=bytes((7,len(c)))
                    for a_,b_ in c:vz(ek2,a_-px);vz(ek2,b_-pz);px,pz=a_,b_
            # dereler, göletler, havuzlar: tür 10. Izgara dereyi oyamayacak kadar kaba olduğundan yüzey olarak boyanır
            t,g=oku('i_su',['geometry','class']);sc=np.isin([str(v) for v in t['class'].to_pylist()],('river','canal','water','pond','basin','lake','reservoir','stream'))&np.isin(shapely.get_type_id(g),(3,6))&(shapely.area(g)>90);kut=shapely.box(GX0,GZ0,GX1,GZ1);dere=shapely.get_parts(shapely.intersection(shapely.make_valid(shapely.unary_union([p.buffer(.7) for p in g[sc&shapely.intersects(g,kut)]])),kut));say['dere']=0
            for e in dere:
                e=e.simplify(.7)
                if e.geom_type!='Polygon' or e.area<90:continue
                for hl,u_ in [(e.exterior,10)]+[(h,26) for h in e.interiors if shapely.Polygon(h).area>60]:
                    c=np.round(shapely.get_coordinates(hl)[:-1]-(GX0,GZ0)).astype(int);c=c if len(c)<255 else c[::math.ceil(len(c)/254)];ek1+=bytes((u_,len(c)));say['dere']+=1
                    for a_,b_ in c:vz(ek2,a_-px);vz(ek2,b_-pz);px,pz=a_,b_
            S[33],S[34]=a1+bytes(ek1),a2+bytes(ek2)
            S[24]=dlt2(np.round(SD*2));dy('merkez kıyı uzaklığı',deg,'hücre değişti')
        U=[b1,b2,bytes(T)]
        if q!='m' and not any(U) and not any(map(len,eski)) and len(eski)==0:continue
        Z=paketle(b,S+(U if any(U) else []));top+=sum(map(len,U));open(f,'wb').write(Z)
        if q=='m':dy('istanbul.bin',len(Z)//1024,'KB')
    dy('karo',len(R),'ham',top//1024,'KB',dict(say))
if __name__=='__main__':main()
