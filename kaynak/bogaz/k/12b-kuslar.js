// ─────────────────────────────────────────────────────────────
//  KUŞ TÜRLERİ: her türün iskeleti, gövdesi, telekleri, rengi ve uçuşu. Ağ, tür seçilince kurulur
//  Oranlar gerçek: martı 1,40 m, leylek 1,55-2,15 m, yelkovan 0,70-0,84 m kanat. Hepsi ekranda aynı oranla büyütülür
// ─────────────────────────────────────────────────────────────
// leylek: ince uzun boyun, düz sivri gaga, kuyruğu geçen bacaklar
function leylekGovde(x, y, z) {
  x = Math.abs(x); let d = elip(x, y, z, [0, -.08, -.25], [1.02, 1.02, 2.25]); d = smin(d, elip(x, y, z, [0, .04, 1.35], [.72, .60, 1.75]), .6); d = smin(d, elip(x, y, z, [0, .08, 2.45], [.42, .22, 1.05]), .45);
  d = smin(d, kaps(x, y, z, [0, .02, -1.7], [0, -.06, -3.7], .74, .40), .5); d = smin(d, kaps(x, y, z, [0, -.06, -3.7], [0, .04, -6.0], .40, .31), .3); d = smin(d, elip(x, y, z, [0, -.34, -3.3], [.30, .30, 1.15]), .3);
  d = smin(d, elip(x, y, z, [0, .10, -6.55], [.43, .44, .72]), .22); d = smin(d, elip(x, y, z, [0, .03, -7.12], [.24, .24, .34]), .22); d = smin(d, elip(x, y, z, [.80, .44, -.45], [.52, .42, 1.40]), .5); d = smin(d, elip(x, y, z, [.36, -.66, 1.0], [.34, .34, .74]), .3);
  return smax(d, -(Math.hypot(x - .42, y - .20, z + 6.78) - .085), .05);
}
const lyG = [-7.18, 2.95], lyA = z => .03 + .02 * sat((lyG[0] - z) / lyG[1]);
const gagaKoni = (G0, L, a, sx0, sx1, sy0, sy1, yn) => (x, y, z) => { const t = (G0 - z) / L, q = sat(t), u = Math.sqrt(Math.max(.0001, 1 - Math.pow(q, 9))), sx = lerp(sx0, sx1, q) * u, sy = lerp(sy0, sy1, q) * u, m = a(z); let d = (Math.hypot(x / sx, (y - m) / sy) - 1) * Math.min(sx, sy); d = smax(d, yn > 0 ? m - y : y - m + .010, .02); return Math.max(d, (t - 1) * L, z - G0 - .30); };
// yelkovan: puro biçimli gövde, kısa boyun, ucu çengelli ince gaga
function yelkovanGovde(x, y, z) {
  x = Math.abs(x); let d = elip(x, y, z, [0, -.04, -.55], [.98, .90, 2.55]); d = smin(d, elip(x, y, z, [0, .02, 1.35], [.68, .54, 1.95]), .7); d = smin(d, elip(x, y, z, [0, .08, 2.5], [.42, .24, 1.1]), .45);
  d = smin(d, kaps(x, y, z, [0, .08, -1.8], [0, .20, -3.2], .84, .62), .5); d = smin(d, elip(x, y, z, [0, .26, -3.62], [.58, .58, .86]), .22); d = smin(d, elip(x, y, z, [0, .20, -4.25], [.24, .24, .36]), .26); d = smin(d, elip(x, y, z, [.68, .34, -.75], [.46, .36, 1.4]), .45);
  return smax(d, -(Math.hypot(x - .50, y - .36, z + 3.98) - .085), .05);
}
const yvG = [-4.28, 1.30], yvA = z => .17 - .10 * Math.pow(sat((yvG[0] - z) / yvG[1]), 7);
function yelkovanUst(x, y, z) { const t = (yvG[0] - z) / yvG[1], q = sat(t), u = Math.sqrt(Math.max(.0001, 1 - Math.pow(q, 8))), sx = lerp(.17, .085, q) * u, sy = (lerp(.19, .12, q) + .07 * Math.exp(-Math.pow((q - .85) / .13, 2))) * u, cy = .19 - .06 * Math.pow(q, 6); let d = (Math.hypot(x / sx, (y - cy) / sy) - 1) * Math.min(sx, sy); d = smin(d, kaps(x, y, z, [0, .36, -4.35], [0, .31, -4.66], .085, .075), .06); d = smax(d, yvA(z) - .10 * Math.pow(q, 9) - y, .02); return Math.max(d, (t - 1) * yvG[1], z - yvG[0] - .28); }
const icten = (a, z1) => r => Math.abs(r[1] - a(r[2])) < .03 && r[2] > z1 ? 3 : 1;
const KUS = {
  marti: {
    ad: 'Martı', olcek: .105, kam: 1, goz1: [0, 1.98, -3.05], sirt: [.150, .180, .222], iris: '.86,.64,.20', basZ: [-2.6, -3.6],
    govdeK: { gogus: [0, 0, -.6], boyun: [0, .15, -2.3], kafa: [0, .40, -3.45], cene: [0, .28, -4.45], bel: [0, 0, 1], kuyruk: [0, .10, 2.5] }, KAN: { S: [.78, .52, -1.15], E: [3.5, .72, -.35], W: [6.7, .72, -1.95], H: [8.75, .72, -1.55] }, BACAK: [.42, -.88, 1.15], dik: .62,
    sGovde, sGagaUst, sGagaAlt, agizIc: icten(agiz, GZ0 - GAGA * .86), gaga: [GZ0, GAGA], goz: [.523, .625, -4.32, .118], kutu: { g: [[-1.6, -1.6, -5.3], [1.6, 1.5, 3.9]], u: [[-.4, -.25, -6.5], [.4, .85, -4.2]], a: [[-.4, -.25, -6.4], [.4, .5, -4.2]] }, ayak: { boy: 1.72, par: 1, perde: 1, renk: [.80, .40, .05], but: [.78, .78, .77] },
    telek: { L: [3.95, 4.05, 3.95, 3.72, 3.45, 3.18, 2.95, 2.76, 2.62, 2.52], g: [.27, .36], kol: 1, kg: 1, ort: 1, og: 1 }, yelpaze: [.10, 1.18, .85], kivrim: .10, durus: [.26, .16, .13, 1], kesit: 1, kalin: 1, kuy: { L: 2.75, g: .34, ac: [.20, .62] },
    ucus: { cirp: [.92, .50], itki: 10, sur: [.0012, .00055], esik: 33, suz: [2.3, 2.8, 2.6], durgun: [15, 31, 29], yat: 1.18, don: .68, pay: 2.2, taban: 1.3, vuru: 1, su: 1 },
    gl: {
      govde: `m=smoothstep(.02,.34,nr.y+n*.22)*smoothstep(-2.45,-1.95,r.z+n*.5)*smoothstep(1.75,1.2,r.z+n*.4);al=mix(vec3(.80,.80,.79),uSirt,m);`,
      gaga: `al=mix(vec3(.80,.43,.030),vec3(.86,.55,.10),smoothstep(.55,1.,u));if(vC.g>.5)al=mix(al,vec3(.68,.035,.012),smoothstep(.17,.10,length(vec2((u-.60)*1.25,(r.y-.13)*1.1))));else al*=1.-.85*smoothstep(.035,.015,length(vec2((u-.34)*.45,r.y-.43)));`,
      kol: `al=ust?mix(ak,uSirt,smoothstep(.02,.09,u)):ak*vec3(.95,.96,.98);`,
      telek: `al=ust?uSirt:mix(ak,uSirt,.18)*.92;if(no==40)al=ak*(ust?1.:.93);if(no>20&&no<30){al=ust?uSirt*(no==22?1.05:no==24?.97:1.)*(.94+.12*fract(vU.w*17.3)):ak*.94;float uc=smoothstep(.70,.97,length(vec2(u*.8,v)));al=mix(al,mix(al,ak,.42),uc*(no==24?1.:.6));}
        if(no==20)al=mix(al,ak,smoothstep(.80,.85,v));
        if(no<10){float f=float(no);float b=.30+.105*f;float s=no<6?smoothstep(b-.015,b+.03,v+abs(u)*.05):0.;al=mix(al,vec3(.016,.017,.020)*(ust?1.:1.6),s);
          float ay=no==0?smoothstep(.115,.095,abs(v-.80)):no==1?smoothstep(.075,.055,abs(v-.86)):0.;al=mix(al,ak,ay);al=mix(al,ak,smoothstep(.950,.965,v)*step(1.,f));if(no>=6)al=mix(al,ak,smoothstep(.86,.90,v));}`
    }
  },
  leylek: {
    ad: 'Leylek', olcek: .135, kam: 1.42, goz1: [0, 2.7, -2.6], sirt: [.015, .017, .022], iris: '.050,.030,.018', basZ: [-4.6, -5.8],
    govdeK: { gogus: [0, 0, -.6], boyun: [0, .02, -2.1], kafa: [0, .03, -5.7], cene: [0, .03, -7.05], bel: [0, 0, 1], kuyruk: [0, .08, 2.35] }, KAN: { S: [.82, .52, -.85], E: [4.1, .78, .05], W: [8.0, .78, -1.10], H: [10.0, .78, -.92] }, BACAK: [.34, -.72, 1.25], dik: .95,
    sGovde: leylekGovde, sGagaUst: gagaKoni(lyG[0], lyG[1], lyA, .22, .045, .24, .05, 1), sGagaAlt: gagaKoni(lyG[0], lyG[1] * .985, lyA, .20, .04, .19, .05, -1), agizIc: icten(lyA, -9.6), gaga: lyG, goz: [.375, .20, -6.78, .098], kutu: { g: [[-1.6, -1.5, -7.6], [1.6, 1.4, 3.9]], u: [[-.35, -.15, -10.3], [.35, .45, -6.8]], a: [[-.35, -.35, -10.3], [.35, .20, -6.8]] }, ayak: { boy: 4.55, par: .78, perde: 0, renk: [.62, .075, .020] },
    telek: { L: [4.55, 4.85, 5.0, 4.95, 4.75, 4.45, 4.15, 3.9, 3.7, 3.55], g: [.25, .36], kol: 1.40, kg: 1.38, ort: 1.35, og: 1.45 }, yelpaze: [-.06, 1.44, .92], kivrim: .20, durus: [.15, .05, .01, .74], kesit: 1.28, kalin: 1.05, kuy: { L: 2.55, g: .36, ac: [.16, .55] },
    // ağır kanat: az çırpar, çok süzülür; ısınan karanın üstünde yükselir
    ucus: { cirp: [.60, .26], itki: 8.6, sur: [.00085, .0005], esik: 23, suz: [1.7, 9, 7], durgun: [10, 22, 21], yat: 1.0, don: .60, pay: 2.6, taban: 1.8, vuru: .8, su: 1, sicak: 1 },
    gl: {
      govde: `m=0.;al=vec3(.82,.81,.78);al=mix(al,vec3(.035,.022,.020),smoothstep(.20,.13,length(vec2((r.z+6.86)*.8,r.y-.17))));`,
      gaga: `al=mix(vec3(.58,.050,.014),vec3(.66,.085,.022),u);al*=1.-.4*smoothstep(.03,.012,length(vec2((u-.16)*.6,r.y-.14)));`,
      kol: `al=ak;`,
      telek: `vec3 ky=uSirt*(ust?1.+.9*fract(vU.w*17.3):1.9);al=ust?ak:ak*.95;if(no<=20)al=ky;if(ust&&no==21)al=mix(ky*1.15,ky*1.8,smoothstep(.82,.97,length(vec2(u*.8,v))));if(no==40)al=ak*(ust?1.:.95);`
    }
  },
  yelkovan: {
    ad: 'Yelkovan', olcek: .072, kam: .74, goz1: [0, 1.75, -2.8], sirt: [.032, .027, .025], iris: '.040,.026,.018', basZ: [-2.6, -3.5],
    govdeK: { gogus: [0, 0, -.6], boyun: [0, .10, -2.1], kafa: [0, .22, -3.1], cene: [0, .16, -4.15], bel: [0, 0, 1], kuyruk: [0, .08, 2.45] }, KAN: { S: [.70, .40, -1.30], E: [3.35, .52, -.80], W: [6.75, .52, -1.45], H: [8.95, .52, -1.30] }, BACAK: [.28, -.52, 1.75], dik: .45,
    sGovde: yelkovanGovde, sGagaUst: yelkovanUst, sGagaAlt: gagaKoni(yvG[0], yvG[1] * .92, yvA, .15, .06, .13, .07, -1), agizIc: icten(yvA, -5.4), gaga: yvG, goz: [.455, .36, -3.98, .10], kutu: { g: [[-1.5, -1.4, -4.9], [1.5, 1.2, 3.9]], u: [[-.35, -.25, -5.8], [.35, .65, -3.95]], a: [[-.35, -.25, -5.7], [.35, .35, -3.95]] }, ayak: { boy: 1.05, par: .8, perde: 1, renk: [.26, .19, .19] },
    telek: { L: [3.75, 3.70, 3.50, 3.22, 2.92, 2.62, 2.36, 2.14, 1.96, 1.82], g: [.24, .31], kol: .66, kg: .95, ort: .70, og: .85 }, yelpaze: [.10, 1.12, .80], kivrim: .02, durus: [.08, .05, .05, .60], kesit: .68, kalin: .72, kuy: { L: 1.95, g: .27, ac: [.15, .44] },
    // gergin kanat: birkaç hızlı çırpış, uzun süzülüş; suyun hemen üstünde hızlanır
    ucus: { cirp: [2.05, .95], itki: 10.5, sur: [.00095, .0005], esik: 41, suz: [1.0, 2.6, 2.2], durgun: [15, 31, 27], yat: 1.26, don: .74, pay: .25, taban: .62, vuru: .25, alcak: 1, su: .22 },
    gl: {
      govde: `m=smoothstep(-.20,.10,nr.y+n*.34+bas*.10-smoothstep(1.,3.2,r.z)*.10);al=mix(vec3(.80,.79,.77),uSirt,m);`,
      gaga: `al=mix(vec3(.075,.075,.080),vec3(.030,.030,.032),u);`,
      kol: `al=ust?uSirt:mix(uSirt*1.7,ak,smoothstep(.03,.15,u));`,
      telek: `al=uSirt*(.86+.30*fract(vU.w*17.3));float uc=smoothstep(.72,.97,length(vec2(u*.8,v)));if(ust){if(no>20&&no<30)al=mix(al,al*2.1,uc*.6);}else{al=no==40?uSirt*2.4:mix(ak*.90,uSirt*2.2,no<10?smoothstep(.30,.86,v+(no<2?.22:0.)):no==20?smoothstep(.55,.88,v):0.);}`
    }
  }
};
