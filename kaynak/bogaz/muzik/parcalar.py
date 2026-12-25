"""Seyr-i İstanbul için özgün parçalar. Kullanım: python3 parcalar.py halic|kanat|fener  (numpy, scipy; mp3 için ffmpeg)
Ezgiler bu proje için yazıldı. Hicaz perdeleri tampere değildir: ikinci derece biraz tiz, üçüncü derece biraz pes çalınır."""
import sys
from calgi import *

def halic(): # "Haliç'te akşam": re hicaz, sofyan (4/4), dörtlük = 68
    V=60/68; OL=4*V; d,eb,f,fs,g,a,bb,c,D,Eb=62,63.12,65,65.87,67,69,70,72,74,75.12
    CH=dict(D5=[38,45,50,57],D=[38,45,50,fs-12+0],Gm=[43,50,58,62],Cm=[36,43,51,60],F=[41,48,57,60],Es=[39,46,55,58])
    gir=[('D5',[]),('D5',[(0,a-12,1),(1,bb-12,.5),(1.5,a-12,.5),(2,g-12,1),(3,a-12,1)]),('Gm',[(0,g-12,1),(1,a-12,.5),(1.5,bb-12,.5),(2,c-12,1),(3,bb-12,1)]),('D5',[(0,a-12,3)])]
    A=[('D5',[(0,a,1.5),(1.5,g,.5),(2,fs,1),(3,eb,1)]),('D5',[(0,d,3)]),('D5',[(0,d,.5),(.5,eb,.5),(1,fs,1),(2,g,1),(3,a,1)]),('D5',[(0,g,.5),(.5,fs,.5),(1,a,3)]),
       ('Gm',[(0,bb,1),(1,a,.5),(1.5,g,.5),(2,a,1),(3,g,1)]),('D5',[(0,fs,1),(1,g,.5),(1.5,fs,.5),(2,eb,2)]),('D5',[(0,eb,.5),(.5,fs,.5),(1,g,1),(2,fs,.5),(2.5,eb,.5),(3,d,1)]),('D5',[(0,d,3.5)])]
    B=[('Gm',[(0,D,2),(2,c,1),(3,bb,1)]),('D5',[(0,a,3),(3,g,1)]),('Cm',[(0,g,1),(1,a,.5),(1.5,bb,.5),(2,c,1),(3,D,1)]),('D5',[(0,c,.5),(.5,bb,.5),(1,a,3)]),
       ('Gm',[(0,D,1),(1,Eb,.5),(1.5,D,.5),(2,c,1),(3,bb,1)]),('Cm',[(0,c,1),(1,bb,.5),(1.5,a,.5),(2,bb,1),(3,g,1)]),('D5',[(0,a,1),(1,g,.5),(1.5,a,.5),(2,g,.5),(2.5,fs,.5),(3,eb,1)]),('D5',[(0,d,3.6)])]
    C=[('Gm',[(0,g,2),(2,bb,2)]),('F',[(0,a,1.5),(1.5,g,.5),(2,f,2)]),('Es',[(0,g,1),(1,f,1),(2,63,2)]),('D5',[(0,d,1),(1,g,1),(2,a,2)]),
       ('Gm',[(0,bb,2),(2,D,2)]),('Cm',[(0,c,1.5),(1.5,bb,.5),(2,c,1),(3,75,1)]),('D5',[(0,D,1),(1,c,.5),(1.5,bb,.5),(2,a,1),(3,g,.5),(3.5,fs,.5)]),('D5',[(0,a,3.6)])]
    F=[('gir',gir),('A',A),('B',B),('C',C),('A2',A)]; K=Kayit(sum(len(x[1]) for x in F)*OL); o=0
    for ad,P in F:
        for bi,(ak,ez) in enumerate(P):
            t0=o*OL; n=CH[ak]; son=ad=='A2' and bi==7
            K.ko('y',t0-.4,yayli([m+(12 if m<44 else 0) for m in n[:3]],OL,1),dict(gir=.5,A=.6,B=.8,C=1.15,A2=.65)[ad])
            K.ko('u',t0+hm(),ud(n[0],.7),.8,-.15) # demli bas tel
            if not son:
                for i,(v,q) in enumerate([(1,1),(1.5,2),(2,3),(3,2),(3.5,1)]):
                    if rng.random()<(.55 if ad in('gir','A') else .8): K.ko('u',t0+v*V+hm(),ud(n[q],.4),.42,-.2)
            once=None
            for v,m,s in ez:
                t=t0+v*V
                if ad in('gir','A','A2'):
                    K.ko('u',t+hm(),ud(m,.8),1,.12)
                    if s>=3: # uzun seste mızrap titretmesi
                        for q in range(int(s*V/.115)-3): K.ko('u',t+.32+q*.115+hm(.004),ud(m,.3+.1*(q%2)),.34*np.sin(np.pi*min(1,(q+2)/(s*V/.115))),.12)
                if ad in('B','C'): K.ko('n',t,ney(m,s*V*.97,1,once),1 if ad=='B' else .8,-.08)
                if ad=='C': K.ko('k',t+hm(.006),kanun(m+12,.5),1,.3)
                if ad=='A2' and s>=1: K.ko('p',t+hm(),piyano(m+12,.3),1,.1)
                once=m
            if ad=='C':
                for i in range(8): K.ko('k',t0+i*V/2+hm(.006),kanun(n[[1,2,3,2,1,3,2,3][i]]+12,.3+.12*(i%4==0)),.8,.32)
            if ad in('B','C','A2') and not son:
                for v,q,s in [(0,'d',.9),(1.5,'t',.22),(2,'t',.55),(3,'t',.42),(3.5,'t',.16)]: K.ko('b',t0+v*V+hm(.005),bendir(q,s),1,.1)
            o+=1
    K.bitir('halic',dict(u=(-17,.40),y=(-25.5,.5),n=(-20,.75),k=(-27,.9),p=(-29,.9),b=(-28,.45)),1.7)

def kanat(): # "Kanat sesi": sol majör, devrihindî (7/8: 3+2+2), sekizlik = 0,168 sn
    E=.168; OL=7*E; CH=dict(G=[43,55,59,62],C=[48,55,60,64],D=[50,57,62,66],Em=[40,55,59,64],Am=[45,57,60,64],Bm=[47,54,59,66])
    A=[('G',[(0,74,3),(3,71,2),(5,67,2)]),('G',[(0,69,3),(3,71,4)]),('C',[(0,72,3),(3,76,2),(5,72,2)]),('D',[(0,74,5),(5,72,2)]),('G',[(0,71,3),(3,74,2),(5,79,2)]),('Em',[(0,78,3),(3,76,4)]),('C',[(0,76,3),(3,74,2),(5,72,2)]),('D',[(0,69,3),(3,74,4)])]
    A2=A[:6]+[('D',[(0,74,3),(3,72,2),(5,69,2)]),('G',[(0,67,7)])]
    B=[('Em',[(0,76,5),(5,78,2)]),('Em',[(0,79,3),(3,78,2),(5,76,2)]),('C',[(0,76,3),(3,74,2),(5,72,2)]),('G',[(0,74,7)]),('Am',[(0,72,3),(3,74,2),(5,76,2)]),('Am',[(0,81,5),(5,79,2)]),('D',[(0,78,3),(3,76,2),(5,78,2)]),('D',[(0,74,7)])]
    C=[('C',[(0,79,7)]),('D',[(0,78,3),(3,81,4)]),('Bm',[(0,78,5),(5,74,2)]),('Em',[(0,76,7)]),('C',[(0,76,3),(3,79,2),(5,76,2)]),('D',[(0,78,3),(3,76,2),(5,74,2)]),('G',[(0,79,7)]),('G',[])]
    bos=lambda L:[(q,[]) for q in L]
    F=[('gir',bos(['G','G','C','C','G','G','D','D'])),('A',A),('A',A2),('B',B),('A+',A2),('C',C),('C',C),('ara',bos(['Em','C','G','D','Em','C','D','D'])),('B',B),('A+',A2),('C',C),('C',C),('son',A2),('bit',bos(['G','G']))]
    K=Kayit(sum(len(x[1]) for x in F)*OL); o=0
    for fi,(ad,P) in enumerate(F):
        for bi,(ak,ez) in enumerate(P):
            t0=o*OL; n=CH[ak]; g=dict(gir=.6,A=.8,B=.85,C=1,ara=.7,son=.6,bit=.4).get(ad[0] if ad[0] in 'ABC' else ad,1); bitti=ad=='bit' and bi==1
            if not bitti:
                for i,q in enumerate([0,2,3,1,3,2,3]): # kanun hiç durmadan döner
                    if ad=='gir' and bi<2 and i in(1,4,6): continue
                    K.ko('k',t0+i*E+hm(.005),kanun(n[q]+12,round(.42+.22*(i in(0,3,5)),1)),g,.25)
            if ad!='gir' or bi>3: K.ko('s',t0+hm(.004),bas(n[0]-(12 if n[0]>46 else 0),3*E,1),g); K.ko('s',t0+3*E+hm(.004),bas(n[1]-12,3.6*E,.7),g)
            if ad[0] in 'BC' or ad in('A+','ara','bit'): K.ko('y',t0-.25,yayli(n[1:],OL,1),dict(B=.7,C=1.25).get(ad[0],.75))
            if ad=='C' and bi%2==0: K.ko('y',t0-.2,yayli([m-0 for m in (n[3]+12,)],OL*2,1),.5)
            once=None
            for v,m,s in ez:
                t=t0+v*E
                if ad[0]=='A' or ad=='son': K.ko('p',t+hm(.006),piyano(m,round(.55*g+.1,1)),1,-.06)
                if ad=='A+': K.ko('k',t+hm(.006),kanun(m+12,.6),1,.2)
                if ad[0]=='B': K.ko('n',t,ney(m,s*E*.96,1,once),.95,-.1)
                if ad=='C': K.ko('n',t,ney(m,s*E*.96,1,once),.8,-.1); K.ko('p',t+hm(.006),piyano(m,.6),1,.05); K.ko('p',t+hm(.006),piyano(m-12,.5),.8,.05)
                once=m
            if ad not in('gir','son','bit') or (ad=='gir' and bi>3):
                L=[(0,'d',.95),(3,'t',.5),(5,'t',.6)]+([(2,'t',.14),(4,'t',.14),(6,'t',.24)] if ad[0]!='a' else [])+([(1,'d',.35)] if ad=='C' and bi%2 else [])
                for v,q,s in L: K.ko('b',t0+v*E+hm(.003),bendir(q,s),g,.1)
                for i in range(7): K.ko('z',t0+i*E+hm(.004),bendir('z',.5 if i in(0,3,5) else .28),1,-.3)
            if ad in('A','B','C') and bi==7: # cümle bağlayan çıkış
                for i,m in enumerate([67,69,71,74,79]): K.ko('k',t0+(2+i)*E,kanun(m+12,.45+.05*i),.9,.3)
            if bitti: [K.ko('p',t0+i*.07,piyano(m,.5),.8) for i,m in enumerate([43,55,62,67,71,79])]
            o+=1
    K.bitir('kanat',dict(k=(-23,.55),p=(-19.5,.35),n=(-21,.6),y=(-26,.5),s=(-21,.12),b=(-24.5,.28),z=(-39,.2)),2.3)

def fener(): # "Gece feneri": sol minör, 3/4, dörtlük = 58; seyrek piyano, çan, uzaktan ney
    V=60/58; OL=3*V; CH=dict(Gm=[43,50,58,62],Es=[39,46,55,62],Bb=[46,53,57,62],F=[41,48,57,60],Cm=[36,48,55,62],D=[38,50,57,60],Gs=[43,50,57,62])
    M=[('Gm',[(0,74,2),(2,70,1)]),('Es',[(0,67,3)]),('Bb',[(0,65,1),(1,70,1),(2,74,1)]),('F',[(0,72,3)]),('Gm',[(0,74,1),(1,75,.5),(1.5,74,1.5)]),('Es',[(0,70,2),(2,67,1)]),('Cm',[(0,72,1),(1,74,.5),(1.5,72,.5),(2,67,1)]),('D',[(0,69,3)])]
    N=[('Cm',[(0,75,2),(2,74,1)]),('Gm',[(0,74,1),(1,72,1),(2,70,1)]),('F',[(0,72,1.5),(1.5,70,.5),(2,69,1)]),('Bb',[(0,70,3)]),('Es',[(0,67,1),(1,70,1),(2,75,1)]),('Cm',[(0,74,1),(1,72,1),(2,67,1)]),('D',[(0,66,2),(2,69,1)]),('Gm',[(0,67,3)])]
    F=[('gir',[('Gm',[]),('Es',[]),('Gs',[]),('Es',[])]),('M',M),('M2',M),('N',N),('M3',M[:6]+[('D',[(0,69,1),(1,72,1),(2,66,1)]),('Gm',[(0,67,3)])]),('bit',[('Es',[]),('Gs',[]),('Gm',[])])]
    K=Kayit(sum(len(x[1]) for x in F)*OL); o=0
    for ad,P in F:
        for bi,(ak,ez) in enumerate(P):
            t0=o*OL; n=CH[ak]; K.ko('p',t0+hm(),piyano(n[0],.4),.9)
            for i,(v,q) in enumerate([(.5,1),(1,2),(1.5,3),(2,2),(2.5,1)]):
                if ad in('gir','bit') and i in(0,4): continue
                K.ko('p',t0+v*V+hm(.014),piyano(n[q],.3),.62)
            K.ko('y',t0-.6,yayli([m+(12 if m<44 else 0) for m in n],OL+.4,1),dict(gir=.6,M=.7,M2=.95,N=1.15,M3=.9,bit=.6)[ad])
            once=None
            for v,m,s in ez:
                t=t0+v*V
                if ad!='N': K.ko('c',t+hm(),can(m+12,.5),1,.2); K.ko('p',t+hm(),piyano(m,.5),.9,.05)
                if ad=='N': K.ko('n',t,ney(m-0,s*V*.98,1,once),1,-.12)
                if ad=='M2' and s>=2: K.ko('n',t+.1,ney(m-12 if m>69 else m,s*V*.9,1),.45,-.2)
                once=m
            if ad in('gir','bit','N') and bi%2==0: # uzakta dönen fener: iki çan
                K.ko('c',t0+1.5*V,can(86,.25),1,-.4); K.ko('c',t0+2.0*V,can(81,.2),1,.4)
            o+=1
    [K.ko('p',(o-1)*OL+V*1.6+i*.12,piyano(m,.3),.6) for i,m in enumerate([55,62,67,74])]
    K.bitir('fener',dict(p=(-18,.45),y=(-23.5,.6),c=(-28,1.0),n=(-24,1.0)),1.45)

if __name__=='__main__':
    for a in sys.argv[1:]: dict(halic=halic,kanat=kanat,fener=fener)[a]()
