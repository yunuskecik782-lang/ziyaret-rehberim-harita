# gerçek ayak izleri ile eski paketin kapladığı alanı ızgarada karşılaştırır
import pyarrow.parquet as pq,shapely,numpy as np,zlib,struct,math,sys
from PIL import Image,ImageDraw
O=.62;X0,Z0,C,NX,NZ=-5100,-8700,12,851,1051;X1=X0+(NX-1)*C;Z1=Z0+(NZ-1)*C
def yukle():
    t=pq.read_table('ov_bina.parquet');g=shapely.from_wkb(t['geometry'].combine_chunks().to_numpy(zero_copy_only=False))
    g=shapely.transform(g,lambda p:np.c_[(p[:,0]-29.0041)*83800*O,-(p[:,1]-41.0211)*111000*O]);b=shapely.bounds(g)
    m=(b[:,0]>X0)&(b[:,2]<X1)&(b[:,1]>Z0)&(b[:,3]<Z1);return t.filter(m),g[m]
if __name__=='__main__':
    t,g=yukle();print(len(g))
    k=2;im=Image.new('L',(int((X1-X0)*k/2),int((Z1-Z0)*k/2)));d=ImageDraw.Draw(im);f=lambda P:[((x-X0)*k/2,(y-Z0)*k/2) for x,y in P]
    for q in shapely.get_parts(g):
        d.polygon(f(q.exterior.coords),fill=255)
        for i in q.interiors:d.polygon(f(i.coords),fill=0)
    im.save('gercek.png')
