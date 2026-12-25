#!/usr/bin/env python3
# Tanıtım filmi için gezinin yüksek ayrıntılı tek dosya sürümünü kurar: python3 kaynak/bogaz/deneme/film-yap.py /yol/film.html
# k/ içindeki modüllere dokunmaz: geçici bir kopya alır, aşağıdaki değişiklikleri orada yapar. Bu ayarlar gerçek zamanda çalışmaz, yalnızca kare kare çekim içindir.
import os, shutil, subprocess, sys, tempfile
B = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); CIK = os.path.abspath(sys.argv[1])
D = [
    # kalite: gölge, bulut, yansıma ve şehir ayrıntısı
    ('01-temel.js', "msaa: 4, sh: 3072, fft: 256, bulut: .75, bAdim: 128, yans: .75, evMenzil: 1.5, agac: 1,  sis: 26, kose: 14, suHalka: 320, suDilim: 480", "msaa: 4, sh: 4096, fft: 256, bulut: .5, bAdim: 130, yans: .75, evMenzil: 2.4, agac: 1,  sis: 22, kose: 16, suHalka: 460, suDilim: 720"),
    # bulut: adımlar yarıya iner, ince ayrıntı uzaktaki bulutlarda da görünür
    ('13-bulut.js', 'float ds0=24.;', 'float ds0=15.;'),
    # daha az ve daha iri küme; ufak topaklar kalkar
    ('13-bulut.js', 'textureLod(tVol,q/2300.,0.).r,m=textureLod(tVol,q/1130.+.31,0.).b;n=sat((n*.72+m*.42-.30)/.52);', 'textureLod(tVol,q/4100.,0.).r,m=textureLod(tVol,q/1900.+.31,0.).b;n=sat((n*.80+m*.34-.34)/.50);'),
    ('13-bulut.js', 'float o=bulutOrtu(p.xz);if(o<=.02)return 0.;', 'float o=smoothstep(.40,1.,bulutOrtu(p.xz));if(o<=.02)return 0.;'),
    ('13-bulut.js', 'if(uz<4200.){', 'if(uz<16000.){'),
    ('13-bulut.js', 'e=mix(e,w3,.34*smoothstep(4200.,900.,uz));', 'float w4=textureLod(tVol,q/27.+.7,0.).g;e=mix(e,w3*.7+w4*.3,.42*smoothstep(16000.,3000.,uz));'),
    ('13-bulut.js', 'mix(1.-e,e,sat(h*5.))*.52', 'mix(1.-e,e,sat(h*5.))*.66'),
    # martı: gövde ve gaga iki kat ince örülür, telek başına daha çok nokta
    ('12-marti.js', 'iyi ? .07 : .10', 'iyi ? .040 : .10'), ('12-marti.js', 'iyi ? .032 : .045', 'iyi ? .018 : .045'),
    ('12-marti.js', 'TU = kaliteNo > 1 ? 5 : 3, TV = kaliteNo > 1 ? 11 : 9, KS = 40, KR = 14, KT = 12', 'TU = 7, TV = 21, KS = 90, KR = 26, KT = 12'),
    # göğüs ve sırt tüyleri yakından seçilir
    ('12-marti.js', '-nr*dot(vec3(k.x,0.,k.y),nr))*.10*k.z', '-nr*dot(vec3(k.x,0.,k.y),nr))*.17*k.z'), ('12-marti.js', '*.16*ince);', '*.24*ince);'),
    # mercek: gerçek alan derinliği (uOdak: odak uzaklığı, açıklık, en büyük yarıçap), daha hafif köşe kararması, film tanesi yok
    ('16-son.js', 'uTane: { value: 1 }, tDepth: K.tDepth', 'uTane: { value: 1 }, uOdak: (U.uOdak = { value: new V4(0, 0, .02, 60000) }), uSabit: (U.uSabit = { value: 0 }), uYak: (U.uYak = { value: 1 }), tDepth: K.tDepth'),
    ('16-son.js', 'uniform vec4 uFoto;uniform mat4 uBak;', '''uniform float uSabit,uYak;uniform vec4 uFoto,uOdak;uniform mat4 uBak;
      float uzk(vec2 u){float z=textureLod(tDepth,u,0.).r;return z>=1.?6e4:uYak*uOdak.w/(uOdak.w-z*(uOdak.w-uYak));}
      float coc(float t){return clamp(uOdak.y*(1./uOdak.x-1./t),-uOdak.z,uOdak.z);}'''),
    ('16-son.js', 'if(uStil>4.5){vec2 px=1.35/', '''if(uOdak.y>0.){float t0=uzk(vUv),c0=abs(coc(t0)),tp=1.;c=min(c,vec3(90.));for(int i=1;i<110;i++){float a=float(i)*2.39996,f=sqrt(float(i)/110.)*uOdak.z;vec2 o=vec2(cos(a)/uAsp,sin(a))*f;float t=uzk(vUv+o),k=abs(coc(t));if(t>t0)k=min(k,c0*1.6);float m=smoothstep(f-.0012,f+.0012,k);c+=mix(c/tp,min(texture(tMain,vUv+o).rgb,vec3(90.)),m);tp+=1.;}c/=tp;}
       if(uStil>4.5){vec2 px=1.35/'''),
    # pozlama her çekimde elle verilir, kareden kareye oynamaz
    ('16-son.js', 'clamp(pow(uHedef*mix(1.,.56,uGece)/max(L*uPoz,1e-4),.55),.5,3.2)', '(uSabit>0.?uSabit:clamp(pow(uHedef*mix(1.,.56,uGece)/max(L*uPoz,1e-4),.55),.5,3.2))'),
    ('16-son.js', '(uStil>2.5?.12:.45)', '(uStil>2.5?.12:.20)'), ('16-son.js', 'if(uTane>.5){', 'if(uTane>9.){'),
]
with tempfile.TemporaryDirectory() as T:
    K = os.path.join(T, 'kaynak', 'bogaz'); os.makedirs(K); os.symlink(os.path.join(B, '..', '..', 'bogaz'), os.path.join(T, 'bogaz'))
    for d in ('k', 'arayuz'): shutil.copytree(os.path.join(B, d), os.path.join(K, d))
    os.symlink(os.path.join(B, 'node_modules'), os.path.join(K, 'node_modules')); shutil.copy(os.path.join(B, 'yap.py'), K); os.makedirs(os.path.join(K, 'ek'))
    for f, a, b in D:
        p = os.path.join(K, 'k', f); s = open(p, encoding='utf-8').read(); assert s.count(a) == 1, (f, s.count(a), a[:60]); open(p, 'w', encoding='utf-8').write(s.replace(a, b))
    subprocess.run([sys.executable, os.path.join(K, 'yap.py'), '--ek', 'ek', '--tek', CIK], check=True)
