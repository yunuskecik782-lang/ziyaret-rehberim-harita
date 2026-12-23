import glob,mvt,math,json,re
Pn=[]
for f in glob.glob('v/14_*'):
    z,a,b=map(int,f.split('/')[1].split('_'));r=mvt.oku(f)
    for k in('poi','transportation_name','place','water_name'):
        if k not in r:continue
        E,o=r[k]
        for t,P,L in o:
            n=P.get('name')
            if not n or t!=1:continue
            x,y=L[0][0];lon=(a+x/E)/2**z*360-180;lat=math.degrees(math.atan(math.sinh(math.pi*(1-2*(b+y/E)/2**z))));Pn.append((n,P.get('class'),P.get('subclass'),round(lat,5),round(lon,5),P.get('rank')))
Pn=list({(n,c,s,round(a,4),round(b,4)):(n,c,s,a,b,r) for n,c,s,a,b,r in Pn}.values());json.dump(Pn,open('poi.json','w'),ensure_ascii=False)
A=json.load(open('havuz.json'))['yerler']
ad=['Kız Kulesi','Galata Kulesi','Sultanahmet Camii|Sultan Ahmet Camii|Sultanahmet Cami','Ayasofya','Süleymaniye Camii','Yeni Cami','Fatih Camii','Yavuz Sultan Selim','Topkapı Sarayı','Ortaköy Camii|Büyük Mecidiye','Dolmabahçe Sarayı','Dolmabahçe Camii|Bezm','Beylerbeyi Sarayı','Çırağan','Rumeli Hisarı|Rumelihisarı','Anadolu Hisarı|Anadoluhisarı','Çamlıca Camii','Çamlıca Kulesi|Çamlıca TV|Televizyon Kulesi','Haydarpaşa','Selimiye Kışlası','Selimiye Cam','Mihrimah','Yeni Valide|Valide-i Cedid','Şemsi','Beyazıt Kulesi|Beyazıt Yangın','Beyazıt Camii|Bayezid','Nuruosmaniye','Kapalı','Aya İrini','Yerebatan','Mısır Çarşısı','Rüstem','Eyüp Sultan','Pierre','Vodafone|Tüpraş','Taksim Cam','Atatürk Kültür','Küçüksu Kasrı|Küçüksu','Hıdiv','Kuleli','Galatasaray Üniv','Sirkeci Gar','Şehzade','Bozdoğan','Mihrişah|Emirgan','Sapphire','Şakirin','Karaköy|Galataport','Kılıç Ali','Nusretiye','Yıldız Sarayı','Yıldız Hamidiye','İstanbul Modern','Bebek Camii','Miniatürk','Rahmi','Fener Rum','Aynalıkavak','Deniz Müzesi','Şale|Malta Köşkü']
for q in ad:
    R=[(p[0],p[1],p[2],p[3],p[4]) for p in Pn if re.search(q,p[0])]
    R.sort(key=lambda p:len(p[0]));Q=[(p[0],p[3],p[4]) for p in A if re.search(q,p[0])]
    print(q,'|',R[:4],'|',Q[:3])
