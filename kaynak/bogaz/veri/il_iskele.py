# Vapur iskelelerinin binaları -> [(8, köşeler, ölçü)] ve kalkan bina sıraları.  il_yapi.py çağırır; tek başına çalışınca dökümünü yazar
#   Ayak izi haritadan: iskele kaydı çokgense kendisi, noktaysa kıyıdaki en yakın bina; binası çizilmemiş iskeleye küçük bir bekleme yeri konur
#   İlk kenar denize bakan uzun kenardır. Ölçü: 1 yeni yapı (camlı, yay çatılı), 2 iki katlı, 4 bekleme yeri; 8-32 bastığı döşeme (0 toprak, 1 kazıklı, 2 yüzer, 3 mol, 4 dar beton); 64 rasgele, 128 yanında bağlı vapur durur, sekizinci bitten yukarısı vapurun ilk kenar boyunca kayması + 64
from il_ortak import *
import pickle
YENI=('deniz otob','motor','ido ','i̇do','budo','turyol','dentur','prenstur','feribot','araba vapuru','terminal','karaköy','kabataş','eminönü','haliç')
duz=lambda s:s.replace('İ','i').replace('I','ı').lower()
def dortgen(p):
    c=shapely.get_coordinates(shapely.oriented_envelope(p))[:4];a,b=np.hypot(*(c[1]-c[0])),np.hypot(*(c[2]-c[1]))
    return (c,a,b) if a>=b else (np.roll(c,-1,0),b,a)
def iskeleler(ad,g,gb,cb,tb,rg):
    K=pickle.load(open('kiyi.pkl','rb'));S=K['S'];shapely.prepare(S);sn=shapely.boundary(S);SI=S.buffer(-1.6);shapely.prepare(SI);IT=[(shapely.make_valid(shapely.Polygon(p)),t-4) for _,h in K['KP'] for t,p,*_ in h if t in(5,6,7,8) and len(p)>2];IS=[p for p,_ in IT];it=shapely.STRtree(IS);P=[];SIL=set();dok=[];yer=[]
    # bağlı vapur: iskelenin önünde boyu sığan, başka tekne ve döşemeyle çakışmayan boş su; sefer iskelelerinin önü açık kalır
    TKN=shapely.STRtree([shapely.Point(t[0],t[1]) for t in K['TK']]);SEF=[(-1408,275),(509,-434),(462,-378),(-509,-853)];VP=[]
    def vapur(c,n,u,e,dos,bekle):
        if u<7.5 or bekle:return False
        m0=(c[0]+c[1])/2;t=(c[1]-c[0])/u;d_=-n if (((c[2]+c[3])/2-m0)@n)>0 else n
        if any(np.hypot(*(m0-s_))<70 for s_ in SEF):return False
        for der,k in sorted(((der,k) for der in(24,17) for k in range(-int(u/2+9),int(u/2+10))),key=lambda q:(q[0]<24,abs(q[1]))):   # önce ortası, sonra kıyı boyunca en az kaydırma
            m=m0+t*k;q=lambda a,b0,b1:shapely.Polygon([m-t*a+d_*b0,m+t*a+d_*b0,m+t*a+d_*b1,m-t*a+d_*b1]);r=q(19,5.2,13)
            if any(r.distance(v)<14 for v in VP) or shapely.intersection(S,q(19,5.2,der)).area<.985*q(19,5.2,der).area or shapely.intersection(SI,q(18,5.6,13)).area<.997*q(18,5.6,13).area or len(TKN.query(r.buffer(1.5),'intersects')) or any(shapely.intersection(IS[j],r).area>1 for j in it.query(r,'intersects')):continue
            VP.append(r);return k+64
        return False
    def ekle(p,adi,say,olcu=0):
        if any(p.intersects(q) and p.intersection(q).area>.25*min(p.area,q.area) for q in yer):return
        c,u,e=dortgen(p);n=np.array([c[2]-c[1]])[0];n=n/max(np.hypot(*n),1e-6)
        su=[shapely.intersection(S,shapely.Polygon([a_,b_,b_+k*n*16,a_+k*n*16])).area for a_,b_,k in((c[0],c[1],-1),(c[2],c[3],1))]
        if su[1]>su[0]+1:c=np.roll(c,-2,0)
        a_=duz(adi);yeni=any(k in a_ for k in YENI) or u*e>620;olcu+=(1 if yeni else 0)+(2 if not olcu and not yeni and u*e>210 and e>7 else 0);dos=[IT[j][1] for j in it.query(p,'intersects') if shapely.intersection(IS[j],p).area>.5*p.area];olcu+=8*(dos[0] if dos else 0)+64*int(rg.integers(2));k=vapur(c,n,u,e,bool(dos),olcu&4);olcu+=128+256*k if k else 0;yer.append(p);P.append((8,c,olcu));dok.append((adi,say,round(p.centroid.x),round(p.centroid.y),round(u),round(e),olcu&7,olcu>>3&7,(olcu>>8)-64 if olcu&128 else None))
    sira=sorted(range(len(g)),key=lambda i:(g[i].geom_type=='Point',-g[i].area))
    bos=[]
    for i in sira:
        p=g[i]
        if p.geom_type!='Point':
            if not 14<p.area<2600 or S.distance(p)>40:continue
            c,u,e=dortgen(p);us=[int(j) for j in tb.query(p,'intersects') if gb[j].intersection(p).area>.5*min(gb[j].area,p.area)]
            if us and p.area>2.2*sum(gb[j].area for j in us) and max(gb[j].area for j in us)>30:   # çokgen rıhtımı da kapsıyor: bina ondan küçüktür
                j=max(us,key=lambda j:gb[j].area);p=gb[j]
            if p.area<.55*np.prod(dortgen(p)[1:]) or p.area>1500:continue
            ekle(p,ad[i],'çokgen');SIL.update(us);continue
        ya=[int(j) for j in tb.query(p.buffer(11),'intersects') if 14<gb[j].area<900 and gb[j].geom_type=='Polygon' and S.distance(gb[j])<20 and cb[j] not in('mosque','grandstand') and (dortgen(gb[j])[2]<19 or cb[j]=='roof')]
        ya=[j for j in ya if gb[j].area>.55*np.prod(dortgen(gb[j])[1:])]
        if ya:j=min(ya,key=lambda j:(gb[j].distance(p),-gb[j].area));ekle(gb[j],ad[i],'bina');SIL.add(j)
        else:bos.append(i)
    for i in bos:
        p=g[i]
        if any(q.distance(p)<26 for q in yer) or S.distance(p)>14:continue
        k=[IS[j] for j in it.query(p.buffer(5),'intersects') if IS[j].geom_type=='Polygon' and IS[j].area>40]
        if k:
            q=min(k,key=lambda q:q.distance(p));c,u,e=dortgen(q);w=min(9 if q.area>450 else 3.8,e*.62)
            if w<1.6:continue
            t=(c[1]-c[0])/u;m=c.mean(0);s=np.clip((np.array([p.x,p.y])-m)@t,-u/2+6,u/2-6) if u>13 else 0;m=m+t*s;n=np.array([-t[1],t[0]]);h=min(13 if q.area>450 else 5,u*.4);m=m+t*np.clip(-(m-c.mean(0))@t,-max(0,h-5),max(0,h-5));r=shapely.Polygon([m-t*h-n*w/2,m+t*h-n*w/2,m+t*h+n*w/2,m-t*h+n*w/2])
        else:
            b=shapely.get_coordinates(shapely.shortest_line(sn,p))[0];o=[shapely.get_coordinates(shapely.line_interpolate_point(sn_,d)) for sn_ in [min(shapely.get_parts(sn),key=lambda l:l.distance(shapely.Point(b)))] for d in [max(0,shapely.line_locate_point(sn_,shapely.Point(b))-6),shapely.line_locate_point(sn_,shapely.Point(b))+6]]
            t=(o[1]-o[0])[0];t=t/max(np.hypot(*t),1e-6);n=np.array([-t[1],t[0]]);n=n if not S.contains(shapely.Point(b+n*5)) else -n;m=b+n*5.2;r=shapely.Polygon([m-t*4.5-n*1.7,m+t*4.5-n*1.7,m+t*4.5+n*1.7,m-t*4.5+n*1.7])
            if S.intersection(r).area>.15*r.area:continue
        if len(tb.query(r,'intersects')):continue
        ekle(r,ad[i],'yer',4 if r.area<120 else 0)
    return P,SIL,dok
if __name__=='__main__':
    t,g=oku('i_altyapi2');c=np.array([str(v) for v in t['class'].to_pylist()]);m=c=='ferry_terminal';ad=np.array(adlar(t),object)[m];B,gb=oku('i_bina',['geometry','class']);cb=np.array([str(v) for v in B['class'].to_pylist()]);P,SIL,dok=iskeleler(ad,g[m],gb,cb,shapely.STRtree(gb),np.random.default_rng(5))
    print(len(P),'kalkan',len(SIL));print(' | '.join(map(str,dok)))
