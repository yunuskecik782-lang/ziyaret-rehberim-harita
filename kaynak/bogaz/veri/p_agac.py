# ağaç ızgarası: Meta/WRI 1 m ağaç boyu haritasından 6 birimlik hücre başına bir ağaç (boy sınıfı + hücre içi yer)
import numpy as np,shapely,math
from scipy import ndimage as nd
from PIL import Image,ImageDraw
from kaplama import yukle
import p_ortak as q
O=.62;X0,Z0,C,NX,NZ=-3900,-8700,12,751,1051;X1=X0+(NX-1)*C;Z1=Z0+(NZ-1)*C;S=1.;W,H=int((X1-X0)/S),int((Z1-Z0)/S)
# 1 birimlik tuvalde yapı ve yol maskesi
im=Image.new('L',(W,H));d=ImageDraw.Draw(im);f=lambda P:[((x-X0)/S,(y-Z0)/S) for x,y in P]
t,g=yukle();
for k in shapely.get_parts(g):
    d.polygon(f(k.exterior.coords),fill=255,outline=255)
    for i in k.interiors:d.polygon(f(i.coords),fill=0)
yapi=np.asarray(im)>0
im=Image.new('L',(W,H));d=ImageDraw.Draw(im)
for s,kp,K in q.yollar():
    if s<5:d.line(f(K),fill=255,width=max(1,round([19,12,8.6,4.8,3][s]*.8)))
yol=np.asarray(im)>0
# CHM -> 1 birim (en büyük)
zs=np.zeros((H,W),np.uint8);lon=29.0041+(X0+(np.arange(W)+.5)*S)/(83800*O);lat=41.0211-(Z0+(np.arange(H)+.5)*S)/(111000*O)
mx=lon*20037508.342789244/180;my=np.arcsinh(np.tan(np.radians(lat)))*6378137.
for k in('1203232232','1221010010'):
    z=np.load(f'chm_{k}.npz');D=z['d'];b=z['b'];D=nd.maximum_filter(D,2);px=(b[2]-b[0])/D.shape[1];ix=((mx-b[0])/px).astype(int);iy=((b[3]-my)/px).astype(int)
    a=(ix>=0)&(ix<D.shape[1]);e=(iy>=0)&(iy<D.shape[0]);
    if a.any() and e.any():zs[np.ix_(e,a)]=np.maximum(zs[np.ix_(e,a)],D[np.ix_(iy[e],ix[a])])
print('CHM',zs.shape,(zs>=3).mean())
sd=nd.zoom(np.load('zemin.npz')['SD'],1,order=1)
zs[yapi]=0;ham=zs.copy();zs[yol]=0
np.save('ortu1.npy',nd.uniform_filter((ham>=3).astype(np.float32),12)[::6,::6])
K=8;h,w=H//K,W//K;B=zs[:h*K,:w*K].reshape(h,K,w,K).transpose(0,2,1,3)
Q=np.stack([B[:,:,:4,:4],B[:,:,:4,4:],B[:,:,4:,:4],B[:,:,4:,4:]],2).reshape(h,w,4,16);m=Q.max(3);say=(Q>=3).sum(3);p=m*(say>=4);y=p.argmax(2);v=p.max(2)
SB=[3,4.5,6.5,9,12.5,17,23];c=np.where(v>=3,np.digitize(v,SB),0).astype(np.uint8)
sdc=nd.zoom(np.load('zemin.npz')['SD'],(h/NZ,w/NX),order=1)[:h,:w];c[sdc<3]=0
y=np.where((c>0)&~(say>=12).all(2),y,0).astype(np.uint8);dolu=(say>=12).all(2)
print('ağaç',(c>0).sum(),'boy sınıfı',np.bincount(c.ravel()),'dolu hücre',(dolu&(c>0)).sum())
np.savez('agac.npz',c=c,y=y)
import zlib
r=lambda a:len(zlib.compress(a.tobytes(),9))//1024
print('KB: boy',r(c),'yer',r(y),'birlikte',r((c+8*y).astype(np.uint8)))
Image.fromarray((c*32).astype(np.uint8)).save('agac.png')
