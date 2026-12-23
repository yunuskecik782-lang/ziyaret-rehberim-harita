import struct,gzip
def vr(b,i):
    r=s=0
    while 1:
        c=b[i];i+=1;r|=(c&127)<<s;s+=7
        if c<128:return r,i
def fl(b):
    i=0;n=len(b)
    while i<n:
        k,i=vr(b,i);f=k>>3;w=k&7
        if w==0:v,i=vr(b,i)
        elif w==2:l,i=vr(b,i);v=b[i:i+l];i+=l
        elif w==1:v=b[i:i+8];i+=8
        else:v=b[i:i+4];i+=4
        yield f,v
def pk(b):
    i=0;o=[]
    while i<len(b):
        v,i=vr(b,i);o.append(v)
    return o
zz=lambda v:(v>>1)^-(v&1)
def oku(yol):
    b=open(yol,'rb').read()
    if b[:2]==b'\x1f\x8b':b=gzip.decompress(b)
    R={}
    for f,l in fl(b):
        if f!=3:continue
        ad=None;K=[];V=[];E=4096;F=[]
        for g,v in fl(l):
            if g==1:ad=v.decode()
            elif g==3:K.append(v.decode())
            elif g==4:
                for h,q in fl(v):
                    V.append(q.decode() if h==1 else struct.unpack('<f',q)[0] if h==2 else struct.unpack('<d',q)[0] if h==3 else zz(q) if h==6 else q)
            elif g==5:E=v
            elif g==2:F.append(v)
        o=[]
        for v in F:
            T=[];G=[];ty=0
            for g,q in fl(v):
                if g==2:T=pk(q)
                elif g==3:ty=q
                elif g==4:G=pk(q)
            P={K[T[i]]:V[T[i+1]] for i in range(0,len(T),2)}
            x=y=i=0;L=[];c=None
            while i<len(G):
                k=G[i];i+=1;n=k>>3;k&=7
                if k==7:
                    continue
                for _ in range(n):
                    x+=zz(G[i]);y+=zz(G[i+1]);i+=2
                    if k==1:c=[(x,y)];L.append(c)
                    else:c.append((x,y))
            o.append((ty,P,L))
        R[ad]=(E,o)
    return R
