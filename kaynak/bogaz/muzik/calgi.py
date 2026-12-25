"""Çalgılar: keçeli piyano, kanun, ud, ney, yaylı, çan, bendir. Hepsi hesapla üretilir, hazır ses kaydı kullanılmaz."""
import numpy as np
from scipy.signal import lfilter, butter, sosfilt, fftconvolve
SR=44100; rng=np.random.default_rng(1453)
def hz(m): return 440*2**((m-69)/12)
def alcak(x,f,n=2): return sosfilt(butter(n,f/(SR/2),output='sos'),x)
def yuksek(x,f,n=2): return sosfilt(butter(n,f/(SR/2),'high',output='sos'),x)
def bant(x,a,b,n=2): return sosfilt(butter(n,[a/(SR/2),b/(SR/2)],'band',output='sos'),x)
bel={}
def piyano(m,v):
    k=(m,round(v,1))
    if k in bel: return bel[k]
    f=hz(m); s=min(6.5,1.5+260/f*2.6); n=int(s*SR); t=np.arange(n)/SR; y=np.zeros((2,n)); B=.0004
    for h in range(1,13):
        fh=f*h*np.sqrt(1+B*h*h)
        if fh>7000: break
        a=v**(.8+.22*h)*np.exp(-(h-1)*(.62-.12*v))*(1-.25*(h==7)); d=(.55+f/900)*(1+.42*(h-1))
        for i,dt in enumerate((-.35,.0,.4)):
            ph=rng.uniform(0,6.28); g=a*(np.exp(-t*d*2.2)*.6+np.exp(-t*d*.55)*.4)*np.sin(2*np.pi*fh*2**(dt/1200)*t+ph)/3; y[0]+=g*(1.1-.25*i); y[1]+=g*(.6+.25*i)
    at=np.minimum(1,t/.006); y*=at*at*(3-2*at); y[:, -2000:]*=np.linspace(1,0,2000)
    kn=min(n,int(.09*SR)); no=alcak(rng.normal(size=kn),650)*np.exp(-np.arange(kn)/SR*55)*.05*v; y[:,:kn]+=no
    bel[k]=y; return y
def kanun(m,v):
    k=('k',m,round(v,1))
    if k in bel: return bel[k]
    f=hz(m); n=int(2.6*SR); y=np.zeros((2,n))
    for i,dt in enumerate((-2.2,.3,2.6)):
        P=SR/(f*2**(dt/1200)); L=int(P-.5); fr=P-.5-L; c=(1-fr)/(1+fr); ex=np.zeros(n); e=rng.uniform(-1,1,L); e=alcak(e,3200+2600*v,1); q=max(2,int(L*.13)); e=e-np.roll(e,q); ex[:L]=e; ex[:L]*=v
        # y[n]=x+g*(allpass kesirli gecikme)*(ortalama)
        g=.9965**(1 if f<400 else .8); b=np.array([1.0]); 
        # gecikme hattı: döngü başına blok işleme
        buf=np.zeros(n+L+2); out=np.zeros(n); lp=0.; ap=0.; pv=0.
        out=dongu(ex,L,c,g); y[0]+=out*(1.0-.22*i); y[1]+=out*(.56+.22*i)
    t=np.arange(n)/SR; y*=np.exp(-t*.7); y[:,-3000:]*=np.linspace(1,0,3000); y=np.stack([yuksek(q,150,1) for q in y]); y/=np.abs(y).max()+1e-9; bel[k]=y*v; return bel[k]
def dongu(x,L,c,g):
    # süzgeç: H = 1/(1 - g*z^-L*(.5+.5z^-1)*(c+z^-1)/(1+c z^-1))
    a=np.zeros(L+3); a[0]=1; a[1]=c; pay=np.convolve([.5,.5],[c,1])*g; a[L:L+3]-=pay; return lfilter([1,c],a,x)
def ney(m,s,v,once=None):
    n=int((s+.35)*SR); t=np.arange(n)/SR; f=np.full(n,hz(m)); 
    if once: f=hz(m)*2**(((once-m)*np.exp(-t/.045))/12)
    else: f=f*2**((-.45*np.exp(-t/.06))/12)
    vb=np.clip((t-.35)/.6,0,1)*.0052*np.sin(2*np.pi*5.0*t+rng.uniform(0,6)); f=f*(1+vb); ph=2*np.pi*np.cumsum(f)/SR
    e=np.minimum(1,t/.13)**1.4*np.minimum(1,np.maximum(0,(s+.28-t)/.32))**1.3; e=e*(1+.10*np.sin(2*np.pi*4.6*t)*np.clip((t-.4),0,1))
    y=np.sin(ph)+.32*np.sin(2*ph+.4)*e+.17*np.sin(3*ph+1)*e+.05*np.sin(4*ph)+.03*np.sin(5*ph); no=rng.normal(size=n); no=bant(no,hz(m)*1.6,min(9000,hz(m)*6),1)*.10+bant(no,hz(m)*.96,hz(m)*1.05,1)*1.0
    return np.stack([y*.9,y])*e*v+no*e*v*.5
def yayli(ak,s,v):
    n=int((s+1.6)*SR); t=np.arange(n)/SR; y=np.zeros((2,n))
    for m in ak:
        for i,dt in enumerate((-7,-2.5,3,7.5)):
            f=hz(m)*2**(dt/1200)*(1+.0016*np.sin(2*np.pi*(4.4+.3*i)*t+i)); p=np.cumsum(f)/SR+rng.uniform(); w=2*(p%1)-1; y[i%2]+=w*.7; y[1-i%2]+=w*.3
    y=np.stack([alcak(q,1150,2) for q in y]); y=np.stack([alcak(q,2400,2) for q in y]); e=np.minimum(1,t/1.3)*np.minimum(1,np.maximum(0,(s+1.5-t)/1.5)); e=e*e*(3-2*e); return y*e*v/len(ak)
def ud(m,v):
    k=('u',round(m,2),round(v,1))
    if k in bel: return bel[k]
    f=hz(m); n=int(2.8*SR); y=np.zeros((2,n))
    for i,dt in enumerate((-1.6,1.8)):
        P=SR/(f*2**(dt/1200)); L=int(P-.5); fr=P-.5-L; c=(1-fr)/(1+fr); ex=np.zeros(n); e=alcak(rng.uniform(-1,1,L),1500+1700*v,2); q=max(2,int(L*.21)); e=e-np.roll(e,q); ex[:L]=e
        o=dongu(ex,L,c,.9945 if f<200 else .991); y[0]+=o*(1-.3*i); y[1]+=o*(.7+.3*i)
    t=np.arange(n)/SR; y*=np.exp(-t*1.25); y=np.stack([q+.55*bant(q,150,330,1) for q in y]); y=np.stack([alcak(q,4200,1) for q in y]); y[:,-3000:]*=np.linspace(1,0,3000); y/=np.abs(y).max()+1e-9; bel[k]=y*v; return bel[k]
def can(m,v):
    n=int(4*SR); t=np.arange(n)/SR; f=hz(m); y=np.sin(2*np.pi*f*t+1.1*np.exp(-t*5)*np.sin(2*np.pi*f*3.01*t))*np.exp(-t*1.25)+.25*np.sin(2*np.pi*f*2.0*t)*np.exp(-t*2.2)+.08*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*7); y*=np.minimum(1,t/.004)*v; y[-3000:]*=np.linspace(1,0,3000); return np.stack([y,y*.86])
def bas(m,s,v):
    n=int((s+.25)*SR); t=np.arange(n)/SR; f=hz(m); y=(np.sin(2*np.pi*f*t)+.42*np.sin(4*np.pi*f*t+.3)*np.exp(-t*2.2)+.16*np.sin(6*np.pi*f*t)*np.exp(-t*4.5))*np.exp(-t*1.5)*np.minimum(1,t/.008)*np.clip((s+.25-t)/.2,0,1); return np.stack([y,y])*v
def bendir(tip,v):
    n=int(.6*SR); t=np.arange(n)/SR; no=rng.normal(size=n)
    if tip=='d': y=np.sin(2*np.pi*(74*t+16*(1-np.exp(-t*22))/22*2))*np.exp(-t*8.5)+.35*np.sin(2*np.pi*158*t)*np.exp(-t*15)+alcak(no,520,2)*np.exp(-t*26)*1.1+bant(no,1200,3800,1)*np.exp(-t*17)*.05
    elif tip=='t': y=np.sin(2*np.pi*318*t)*np.exp(-t*32)*.45+bant(no,900,4200,1)*np.exp(-t*46)*.75+bant(no,2200,6000,1)*np.exp(-t*20)*.05
    else: y=yuksek(no,5200,2)*np.exp(-((t-.018)/.014)**2)*.5
    return np.stack([y,y*.92])*v
class Kayit:
    """İz iz toplama ve oda yankısı"""
    def __init__(s,sure): s.N=int((sure+7)*SR); s.iz={}
    def ko(s,k,t,y,g=1,pan=0):
        i=int(max(0,t)*SR); y=y[:,:max(0,s.N-i)]; q=s.iz.setdefault(k,np.zeros((2,s.N))); q[0,i:i+y.shape[1]]+=y[0]*g*(1-max(0,pan)); q[1,i:i+y.shape[1]]+=y[1]*g*(1+min(0,pan))
    def bitir(s,ad,duzey,oda=2.0,kap=.10):
        L=int(3.8*SR); t=np.arange(L)/SR; ir=np.stack([rng.normal(size=L) for _ in range(2)]); ir=np.stack([alcak(q,5200,1) for q in ir])*np.exp(-t*oda)*np.minimum(1,t/.018); gec=np.stack([alcak(q,1500,1) for q in ir])*np.minimum(1,t/.4)*1.6; ir=yuksek(ir+gec,180); ir/=np.sqrt((ir**2).sum(1,keepdims=True)); kar=np.zeros((2,s.N))
        for k,(hedef,ya) in duzey.items(): # hedef: izin karışımdaki düzeyi (dB, duyulduğu yerlerde), ya: yankı payı
            q=s.iz[k]; d=q[:,np.abs(q).max(0)>1e-4]; q=q*10**(hedef/20)/(np.sqrt((d**2).mean())+1e-9); kar+=q+np.stack([fftconvolve(q[c],ir[c])[:s.N] for c in range(2)])*ya
        kar=np.stack([yuksek(q,32) for q in kar]); kar=np.stack([q-.22*bant(q,240,420,1) for q in kar]); kar/=np.abs(kar).max(); kar=np.tanh(kar*1.12)/np.tanh(1.12); kar*=.89/np.abs(kar).max(); kar[:,-int(3*SR):]*=np.linspace(1,0,int(3*SR))**1.5
        from scipy.io import wavfile; wavfile.write(ad+'.wav',SR,(kar.T*32767).astype('int16')); print(ad,'süre %.0f sn'%(s.N/SR),'ortalama %.1f dB'%(20*np.log10(np.sqrt((kar**2).mean()))))
hm=lambda s=.010: rng.normal()*s
