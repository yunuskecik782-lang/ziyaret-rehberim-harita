import math,rasterio,numpy as np
from rasterio.windows import from_bounds
from rasterio.warp import transform_bounds
from rasterio.enums import Resampling
def qk(lat,lon,z):
    n=2**z;x=int((lon+180)/360*n);y=int((1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n)
    return ''.join(str(((x>>i)&1)+2*((y>>i)&1)) for i in range(z-1,-1,-1))
W,S,E,N=28.899,40.96,29.107,41.152
K={qk(a,b,10) for a in np.linspace(S,N,12) for b in np.linspace(W,E,12)};print(K)
for k in sorted(K):
    u='/vsicurl/https://dataforgood-fb-data.s3.amazonaws.com/forests/v2/global/dinov3_global_chm_v2_ml3/chm/'+k+'.tif'
    with rasterio.open(u) as r:
        print(k,r.crs,r.shape,r.res,r.dtypes,r.nodata,r.block_shapes[:1],r.overviews(1),r.bounds)
        b=transform_bounds('EPSG:4326',r.crs,W,S,E,N);b=(max(b[0],r.bounds.left),max(b[1],r.bounds.bottom),min(b[2],r.bounds.right),min(b[3],r.bounds.top));w=from_bounds(*b,r.transform)
        d=r.read(1,window=w);print(d.shape,d.min(),d.max(),np.percentile(d,[50,75,90,97,99]));np.savez_compressed('chm_'+k+'.npz',d=d,b=np.array(b))
