import math,os,sys,concurrent.futures as F,subprocess
O=.62;K=lambda x,z:(41.0211-z/(111000*O),29.0041+x/(83800*O))
def t(lat,lon,z):
    n=2**z;return (lon+180)/360*n,(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n
def ar(x0,z0,x1,z1,z):
    a=t(*K(x0,z0),z);b=t(*K(x1,z1),z);return [(z,x,y) for x in range(int(a[0]),int(b[0])+1) for y in range(int(a[1]),int(b[1])+1)]
B=(-3950,-8750,5150,3950);U=(600-29000,-2400-29000,600+29000,-2400+29000)
V=ar(*B,14)+ar(*U,10);E=ar(*B,13)+ar(*U,9);print(len(V),len(E))
def g(a):
    k,(z,x,y)=a;f=f'{k}/{z}_{x}_{y}';
    if os.path.exists(f) and os.path.getsize(f)>0:return 1
    u=f'https://tiles.openfreemap.org/planet/20261220_080001_pt/{z}/{x}/{y}.pbf' if k=='v' else f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'
    return subprocess.run(['curl','-sf','--compressed','-m','40','--retry','3','-o',f,u]).returncode==0
with F.ThreadPoolExecutor(8) as p:r=list(p.map(g,[('v',a) for a in V]+[('e',a) for a in E]))
print(sum(r),len(r))
