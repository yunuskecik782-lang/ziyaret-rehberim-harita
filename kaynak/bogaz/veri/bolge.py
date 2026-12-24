# istanbul2.bin (2. biçim, tek paket) -> istanbul.bin (3. biçim: bütün zemin ve yollar, güney ve orta bölgenin binaları, ağaçları) + kuzey.bin (Boğaz'ın kuzeyi)
# python3 bolge.py istanbul2.bin CIKTI_KLASORU
# Sınır, 600 birimlik görünürlük karelerinin kenarındadır; bina sırası değişmez, çünkü renk ve biçim sırayla türetilir.
import sys,zlib,struct,os,numpy as np
X0,Z0,PB=-5100,-8700,600;KARE=10;R0=KARE*PB//16;AW,AH=1275,1575;J0=KARE*PB//8  # sınır z = -2700
KUME='satir x z tur aci w d pu pv maske kat'.split();KALAN='yakin uzak yuk yesil yog ufukSD ufukH yol1 yol2 alan1 alan2 vap1 vap2 saha cami agac anit'.split()
d=zlib.decompress(open(sys.argv[1],'rb').read());h=struct.unpack('<5I',d[:20]);assert h[0]==0x32545349,'2. biçim bekleniyor'
L=struct.unpack(f'<{h[4]}I',d[20:20+4*h[4]]);o=20+4*h[4];S={}
for a,l in zip(KUME+KALAN,L):S[a]=d[o:o+l];o+=l
st=np.frombuffer(S['satir'],np.uint16);n,np_=h[1],h[2];TK=S['tur'];MK=S['maske'];KT=S['kat']
def vz(b,i):
    while b[i]>127:i+=1
    return i+1
# her binanın dizilerdeki yeri
B=[];x=i=p=w=u=v=m=ac=0
for s,adet in enumerate(st):
    xq=0
    for _ in range(int(adet)):
        a=x
        while S['x'][x]==255:x+=1
        x+=1;xq+=sum(S['x'][a:x]);ac=(ac+S['aci'][i])%180;p0,w0,u0,v0,m0=p,w,u,v,m
        while True:
            c=TK[p]&15
            if c:
                for _ in range(c):u=vz(S['pu'],u);v=vz(S['pv'],v)
                m+=2
            else:w+=1
            p+=1
            if not(p<np_ and TK[p]&16):break
        B.append((s,xq,S['z'][i],ac,KT[i],(p0,p),(w0,w),(u0,u),(v0,v),(m0,m)));i+=1
assert i==n and p==np_ and x==len(S['x']) and u==len(S['pu']) and m==len(MK)
def kume(L):
    C={k:bytearray() for k in KUME};say=np.zeros(len(st),np.uint16);ps=None;px=pa=0
    for s,xq,z,ac,kt,P,W,U,V,M in L:
        if s!=ps:ps=s;px=0
        say[s]+=1;q=xq-px;px=xq
        while q>=255:C['x'].append(255);q-=255
        C['x'].append(q);C['z'].append(z);C['aci'].append((ac-pa)%180);pa=ac;C['kat'].append(kt)
        C['tur']+=TK[P[0]:P[1]];C['w']+=S['w'][W[0]:W[1]];C['d']+=S['d'][W[0]:W[1]];C['pu']+=S['pu'][U[0]:U[1]];C['pv']+=S['pv'][V[0]:V[1]];C['maske']+=MK[M[0]:M[1]]
    C['satir']=say.tobytes();return [bytes(C[k]) for k in KUME],(len(L),sum(e[5][1]-e[5][0] for e in L))
kule=lambda e:e[4]>127 and int((e[4]-128)*2.5/3.1+.5)>17  # gökdelenler baştan kurulur
kuz=[e for e in B if e[0]<R0];ort=[e for e in B if e[0]>=R0];K,kn=kume([e for e in kuz if kule(e)]);O,on=kume(ort);N,nn=kume(kuz)
ag=S['agac'];SR=J0-1;S['agac']=ag[SR*AW:]  # bir satır pay: komşu ağaca bakılır
def yaz(ad,bas,P):
    H=struct.pack('<2I',0x33545349,len(bas))+struct.pack(f'<{len(bas)}I',*bas)+struct.pack('<I',len(P))+b''.join(struct.pack('<I',len(s)) for s in P)+b''.join(P);Z=zlib.compress(H,9);open(os.path.join(sys.argv[2],ad),'wb').write(Z);print(ad,len(H),'->',len(Z))
yaz('istanbul.bin',[len(kuz),*kn,*on,h[3],SR],K+O+[S[a] for a in KALAN]);yaz('kuzey.bin',[*nn,J0],N+[ag[:J0*AW]])
print('kuzey',nn,'gökdelen',kn,'orta ve güney',on)
