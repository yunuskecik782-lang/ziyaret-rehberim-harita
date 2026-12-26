# Gezideki arazinin aynısı: karo dosyalarından (il/i-j.bin) ve merkezin yükseklik dökümünden (hm.f32, sd.f32: Grid.HM ve Grid.SD) okunan zemin yüksekliği
# 10d-il.js karoAc ile aynı hesap; köprü ve viyadük tabliyeleri bu yüzeye göre kurulur
from il_ortak import *
import os,glob
def ac(yol):
    b=zlib.decompress(open(yol,'rb').read());m,=struct.unpack_from('<I',b,4);bas=struct.unpack_from(f'<{m}I',b,8);h=8+4*m;n,=struct.unpack_from('<I',b,h);L=struct.unpack_from(f'<{n}I',b,h+4);o=h+4+4*n;S=[]
    for l in L:S.append(b[o:o+l]);o+=l
    return list(bas),S
def duzlem(b,w,h,olc):
    q=np.frombuffer(b,np.uint8);q=q[:w*h].astype(np.int64)|q[w*h:2*w*h].astype(np.int64)<<8;d=np.where(q&1,-(q+1>>1),q>>1).reshape(h,w)
    # a[j,i]=d+a[j,i-1]+a[j-1,i]-a[j-1,i-1]: iki yönlü toplam
    return (np.cumsum(np.cumsum(d,0),1)*olc).astype(np.float32)
sat=lambda v:np.clip(v,0,1)
smooth=lambda a,b,v:(lambda t:t*t*(3-2*t))(sat((v-a)/(b-a)))
def arazi(d,e):return np.where(d<=0,np.maximum(-58,d*.32-1.2*sat(-d/6)),.4+np.minimum(d*.34,1.9)+np.maximum(e-2,0)*.8*smooth(3,70,d))
class Zemin:
    def __init__(s,KAR,DOK):
        s.kar=KAR;s.K={};_,b=ac(f'{KAR}/../il.bin');s.KS=duzlem(b[0],NX,NZ,4);s.HM=np.fromfile(f'{DOK}/hm.f32',np.float32).reshape(1051,851);s.SD=np.fromfile(f'{DOK}/sd.f32',np.float32).reshape(1051,851)
    def karo(s,i,j):
        if (i,j) in s.K:return s.K[i,j]
        f=f'{s.kar}/{i}-{j}.bin';v=None
        if os.path.exists(f):
            _,b=ac(f);sd=duzlem(b[12],203,203,.5);E=duzlem(b[13],103,103,.25);p=np.pad(E,3,mode='edge');kb=lambda a,c,d,e:(9*(c+d)-a-e)/16
            # yarım adımlar: önce satır, sonra sütun (iki yönlü kübik)
            I=(np.arange(203)+1)>>1;tek=(np.arange(203)&1)==0;o=lambda q:np.clip(q,0,102)
            X=np.where(tek,kb(E[:,o(I-1)],E[:,o(I)],E[:,o(I+1)],E[:,o(I+2)]),E[:,o(I)]);Y=np.where(tek[:,None],kb(X[o(I-1)],X[o(I)],X[o(I+1)],X[o(I+2)]),X[o(I)]);x0,z0=KX0+i*KB-12,KZ0+j*KB-12;GX,GZ=np.meshgrid(x0+np.arange(203)*12,z0+np.arange(203)*12)
            t=smooth(50,62,np.abs(sd));sd=sd*(1-t)+nd.map_coordinates(s.KS,[(GZ-KZ0)/C,(GX-KX0)/C],order=1,mode='nearest')*t;h=arazi(sd,Y);dg=np.maximum.reduce([GX0-GX,GX-GX1,GZ0-GZ,GZ-GZ1])
            if (dg<168).any():
                cx,cz=np.clip(GX,GX0,GX1),np.clip(GZ,GZ0,GZ1);t=1-smooth(0,168,dg);H2=nd.map_coordinates(s.HM,[(cz-GZ0)/12,(cx-GX0)/12],order=1,mode='nearest');D2=nd.map_coordinates(s.SD,[(cz-GZ0)/12,(cx-GX0)/12],order=1,mode='nearest');h=h*(1-t)+H2*t;sd=sd*(1-t)+D2*t
            v=(h.astype(np.float32),sd.astype(np.float32))
        s.K[i,j]=v;return v
    def oku(s,x,z):
        """(yükseklik, kıyıya uzaklık); karosu olmayan yer deniz sayılır"""
        x=np.asarray(x,float);z=np.asarray(z,float);Y=np.full(x.shape,-20.);D=np.full(x.shape,-400.);m=(x>=GX0)&(x<=GX1)&(z>=GZ0)&(z<=GZ1)
        k=[(z[m]-GZ0)/12,(x[m]-GX0)/12];Y[m]=nd.map_coordinates(s.HM,k,order=1);D[m]=nd.map_coordinates(s.SD,k,order=1);i=((x-KX0)//KB).astype(int);j=((z-KZ0)//KB).astype(int);no=i*64+j
        for q in np.unique(no[~m]):
            a,b=int(q)//64,int(q)%64
            if not(0<=a<KNX and 0<=b<KNZ):continue
            v=s.karo(a,b)
            if v is None:continue
            e=(no==q)&~m;k=[(z[e]-(KZ0+b*KB-12))/12,(x[e]-(KX0+a*KB-12))/12];Y[e]=nd.map_coordinates(v[0],k,order=1,mode='nearest');D[e]=nd.map_coordinates(v[1],k,order=1,mode='nearest')
        return Y,D
