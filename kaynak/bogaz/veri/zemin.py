import glob,math,numpy as np,mvt
from PIL import Image,ImageDraw
from scipy import ndimage as nd
O=.62;LON,LAT=29.0041,41.0211
def tk(x,z,Z):
    lon=LON+x/(83800*O);lat=np.radians(LAT-z/(111000*O));n=2**Z
    return (lon+180)/360*n,(1-np.arcsinh(np.tan(lat))/math.pi)/2*n
def ornekle(X,Z_,zoom,katman,sec,N=1024):
    tx,ty=tk(X,Z_,zoom);out=np.zeros(X.shape,np.uint8);ix=tx.astype(int);iy=ty.astype(int)
    for a in range(ix.min(),ix.max()+1):
        for b in range(iy.min(),iy.max()+1):
            m=(ix==a)&(iy==b)
            if not m.any():continue
            try:r=mvt.oku(f'v/{zoom}_{a}_{b}')
            except FileNotFoundError:continue
            im=Image.new('L',(N,N));d=ImageDraw.Draw(im)
            for k in katman:
                if k not in r:continue
                E,o=r[k]
                for t,P,L in o:
                    if t!=3 or not sec(k,P):continue
                    for R in L:
                        s=0
                        for i in range(len(R)):
                            x,y=R[i];u,v=R[(i+1)%len(R)];s+=x*v-u*y
                        if len(R)>2:d.polygon([(p[0]*N/E,p[1]*N/E) for p in R],fill=1 if s>0 else 0)
            im=np.asarray(im);out[m]=im[np.clip(((ty[m]-b)*N).astype(int),0,N-1),np.clip(((tx[m]-a)*N).astype(int),0,N-1)]
    return out
def yuks(X,Z_,zoom):
    tx,ty=tk(X,Z_,zoom);x0,x1,y0,y1=int(tx.min()),int(tx.max()),int(ty.min()),int(ty.max());M=np.zeros(((y1-y0+1)*256,(x1-x0+1)*256),np.float32)
    for a in range(x0,x1+1):
        for b in range(y0,y1+1):
            q=np.asarray(Image.open(f'e/{zoom}_{a}_{b}').convert('RGB')).astype(np.float32);M[(b-y0)*256:(b-y0+1)*256,(a-x0)*256:(a-x0+1)*256]=q[...,0]*256+q[...,1]+q[...,2]/256-32768
    return nd.map_coordinates(M,[(ty-y0)*256-.5,(tx-x0)*256-.5],order=1,mode='nearest')
x0,z0,c,nx,nz=-3900,-8700,12,751,1051;K=4
gx=x0+(np.arange((nx-1)*K+1))*c/K;gz=z0+(np.arange((nz-1)*K+1))*c/K;X,Z=np.meshgrid(gx,gz)
su=ornekle(X,Z,14,['water'],lambda k,P:P.get('class') in('ocean','river','dock','lake'))
# küçük göller kara sayılır
l,n=nd.label(su);b=np.bincount(l.ravel());b[0]=0;print('su parçaları',np.sort(b)[-6:]);su=nd.binary_opening((b>12000)[l],iterations=1,structure=(np.hypot(*np.mgrid[-4:5,-4:5])<=4.2));l,n=nd.label(su);b=np.bincount(l.ravel());b[0]=0;su=(b>12000)[l]
sd=(nd.distance_transform_edt(~su)-nd.distance_transform_edt(su))*c/K;sd=nd.gaussian_filter(sd.astype(np.float32),1.6)
SD=sd[::K,::K];Xn,Zn=X[::K,::K],Z[::K,::K];H=yuks(Xn,Zn,13);H=nd.gaussian_filter(H,1.3)
wood=ornekle(X[::2,::2],Z[::2,::2],14,['landcover','landuse'],lambda k,P:P.get('class') in('wood','cemetery'),1024).astype(np.float32)
gr=ornekle(X[::2,::2],Z[::2,::2],14,['landcover','park'],lambda k,P:P.get('class')=='grass' and P.get('subclass') not in('scrub',) ,1024).astype(np.float32)
f=lambda a:nd.gaussian_filter(a,1.)[::2,::2]
kn=ornekle(X[::2,::2],Z[::2,::2],14,['landuse'],lambda k,P:P.get('class') in('residential','suburb','neighbourhood','quarter'),1024)[::2,::2] # konut
print('konut',kn.mean())
np.savez('zemin.npz',SD=SD,H=H,W=f(wood),G=f(gr),K=kn)
s=230;m=251;px=600+(np.arange(m)-125)*s;pz=-2400+(np.arange(m)-125)*s;a=np.arange((m-1)*4+1)/4
Xu,Zu=np.meshgrid(600+(a-125)*s,-2400+(a-125)*s);su2=ornekle(Xu,Zu,10,['water'],lambda k,P:P.get('class') in('ocean','river','lake'));l,n=nd.label(su2);b=np.bincount(l.ravel());b[0]=0;su2=(b>60)[l]
sd2=((nd.distance_transform_edt(~su2)-nd.distance_transform_edt(su2))*s/4)[::4,::4];H2=nd.gaussian_filter(yuks(Xu,Zu,9),2)[::4,::4];np.savez('ufuk.npz',SD=sd2.astype(np.float32),H=H2)
print('H',H.max(),H2.max(),(SD>0).mean())
v=np.where(SD>0,60+np.clip(H,0,260)*.7,20);im=np.stack([v,v+f(wood)*40,np.where(SD>0,v,90)],-1).clip(0,255).astype(np.uint8);im2=np.where(sd2>0,60+np.clip(H2,0,400)*.45,20).astype(np.uint8)
W=Image.new('RGB',(751+760,1051));W.paste(Image.fromarray(im),(0,0));W.paste(Image.fromarray(im2).resize((753,753)).convert('RGB'),(756,0));W.save('zemin.png')
