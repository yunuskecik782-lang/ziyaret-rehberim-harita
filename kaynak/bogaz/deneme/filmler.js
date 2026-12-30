// Seçim için on tanıtım filmi. film-yap.py'nin kurduğu sürüme yüklenir (tarayici.js): FILM.kare('a1', i) sıradaki kareyi çizip JPG döndürür, FILM.bak('a1', saniye) tek kare önizler.
// Çekim adı: film harfi + sıra. Açılar derece (kuzeyden saat yönünde), uzunluklar uygulama birimi (1 birim = 1,61 m).
(() => {
  const S = window.__seyir, V = S.D.poz.constructor, R = Math.PI / 180, U = S.U, FPS = window.FILM_FPS || 24, LL = S.LL, zem = (x, z) => Math.max(0, S.yuk(x, z));
  const er = (a, b, t) => a + (b - a) * t, sat = t => Math.min(1, Math.max(0, t)), yum = t => (t = sat(t), t * t * (3 - 2 * t)), hafif = t => er(t, yum(t), .6), el = (A, B, t) => A.map((a, i) => er(a, B[i], t));
  const ileri = b => [Math.sin(b * R), -Math.cos(b * R)], Y = S.YER;
  // ── martılar: hepsi ayrıntılı gövde. Süzülür, arada birkaç kanat vurur
  const M = S.MARTI.e.constructor, T = S.MARTI.T, KUS = Array.from({ length: 9 }, () => new M(T)), Eul = new S.KAM.rotation.constructor();
  const gizle = m => { m.govde.visible = m.zar.visible = false; };
  function kus(m, t, dt, k) {
    let a = 0; for (const [b, s] of k.vur || []) a = Math.max(a, yum((t - b) / .5) * yum((b + s - t) / .7)); const f = m.f = (m.f ?? (k.faz || 0)) + dt * Math.PI * 2 * (2.1 + .5 * a) * (a > .02 ? 1 : 0), hv = -a * .07 * Math.cos(f - .8);
    const s = k.no || 0, yl = (k.yat || 0) + .035 * Math.sin(t * .9 + s * 2) + .02 * Math.sin(t * 2.3 + s), pt = .03 * Math.sin(t * .7 + s) + .04 * a + (k.dik || 0);
    m.govde.visible = m.zar.visible = true; m.poz.set(k.p[0], k.p[1] + hv, k.p[2]); m.yon.setFromEuler(Eul.set(pt + .035 * a * Math.cos(f + .5), -k.yon * R, yl, 'YXZ'));
    m.guncelle(dt, { faz: f, amp: Math.max(a * .85, .03), fold: .02 + .05 * Math.max(0, Math.sin(t * .5 + s)), yuk: 1 + .25 * Math.sin(t * 1.1 + s), donus: yl * .5, dikme: 0, cene: 0, bakY: (k.bak || 0) + .15 * Math.sin(t * .6 + s), bakX: -.1, ayak: 0, fren: 0, hiz: .8, hizMs: 14, kR: 0, kL: 0 });
  }
  const zar = (i, q, th) => { const v = Math.sin((i + 1) * 12.9898 * q + th * 78.233) * 43758.5453; return v - Math.floor(v); };
  // süzülen küme: M çevresinde yarıçapı r, yüksekliği y olan yay ya da düz geçiş
  const suru = (n, th, o) => ({ kus: t => Array.from({ length: n }, (_, i) => { const h = q => zar(i, q, th), [ix, iz] = ileri(o.yon), u = o.bas + t * (o.hiz || 10) - i * (o.ara || 2.4) - h(1) * 3, v = (h(2) - .5) * (o.en || 9), w = (h(3) - .5) * (o.boy || 5); return { p: [o.x + ix * u - iz * v, o.y + w + (o.cik || 0) * t, o.z + iz * u + ix * v], yon: o.yon, yat: o.yat || .06, no: i + 1, faz: h(5) * 6, vur: [[h(2) * 2 - .5, .9 + h(3)], [2.6 + h(4) * 1.6, 1 + h(6)]] }; }) });
  // ── kamera kalıpları
  // don: bir yapının çevresinde yay. a: bakan taraf (derece), r: uzaklık, y: yükseklik (denizden), b: bakılan nokta [sağa, yukarı, ileri]
  const don = (m, a, r, y, b, f, b2 = b) => t => { const e = hafif(t), A = er(a[0], a[1], e), D = er(r[0], r[1], e), [ix, iz] = ileri(A), q = el(b, b2, e); return [[m.x + ix * D, er(y[0], y[1], e), m.z + iz * D], [m.x - iz * -q[0], q[1], m.z + ix * -q[0]], er(f[0], f[1], e)]; };
  // git: A'dan B'ye düz kayış, bakış C'den D'ye döner
  const git = (A, B, C, D, f) => t => { const e = hafif(t); return [el(A, B, e), el(C, D, e), er(f[0], f[1], e)]; };
  const ll = (la, lo, y) => { const [x, z] = LL(la, lo); return [x, y, z]; };
  // tekneye bağlı kamera: tekne ekseninde [ileri, yukarı, sağ]
  const bagli = (A, B, C, D, f) => (t, g) => { const e = hafif(t), [ix, iz] = ileri(g.yon), p = q => [g.x + ix * q[0] - iz * q[2], q[1], g.z + iz * q[0] + ix * q[2]]; return [p(el(A, B, e)), p(el(C, D, e)), er(f[0], f[1], e)]; };
  // ── on film
  const F = window.FILMLER = {}, film = (h, o, L) => L.forEach((c, i) => { F[h + (i + 1)] = { s: 3.5, ...o, ...c }; });
  const gm = (tur, la, lo, yon, hiz) => { const [x, z] = LL(la, lo); return { tur, x, z, yon, hiz }; };
  // yapının a derece yönünde, r uzağındaki tekne
  const gy = (tur, m, a, r, yon, hiz) => { const [ix, iz] = ileri(a); return { tur, x: m.x + ix * r, z: m.z + iz * r, yon, hiz }; };

  // a: Boğaz'da Bir Gün — şafaktan geceye
  film('a', { mev: 'yaz' }, [
    { saat: 7.2, kam: don(Y.kiz, [112, 126], [165, 128], [4, 9], [0, 15, 0], [38, 38]), suru: suru(5, 3, { x: Y.kiz.x + 34, z: Y.kiz.z + 10, y: 17, yon: 300, bas: -22 }) },
    { saat: 8.6, kam: don(Y.ortakoy, [118, 140], [150, 118], [4, 13], [-18, 26, 0], [44, 44]), gemi: gm('gezinti', 41.0462, 29.0300, 40, 6) },
    { saat: 12.4, gemi: gm('vapur', 41.0815, 29.0600, 20, 9), kam: bagli([64, 7, 62], [40, 16, 74], [2, 13, -20], [6, 18, -30], [46, 46]) },
    { saat: 18.75, kam: don(Y.suleymaniye, [18, 4], [330, 290], [60, 78], [0, 62, 0], [30, 30]), suru: suru(6, 8, { x: Y.suleymaniye.x + 40, z: Y.suleymaniye.z - 235, y: 76, yon: 262, bas: -20 }) },
    { saat: 19.7, kam: git([2900, 7, -4000], [2868, 30, -4040], [2835, 46, -4560], [2820, 50, -4620], [48, 48]), gemi: gm('gezinti', 41.0818, 29.0592, 8, 6) },
  ]);
  // b: Martının Kanadında — tek martının peşinde
  const tek = (o) => ({ kus: t => { const [ix, iz] = ileri(o.yon + (o.don || 0) * t), s = o.hiz * t; let x = o.x, z = o.z; for (let i = 0; i < 12; i++) { const [a, b] = ileri(o.yon + (o.don || 0) * t * (i + .5) / 12); x += a * s / 12; z += b * s / 12; } return [{ p: [x, o.y + (o.cik || 0) * t, z], yon: o.yon + (o.don || 0) * t, yat: -(o.don || 0) * .03, vur: o.vur || [[.6, 1.5], [3.1, 1.2]], bak: .1 }]; } });
  const pes = (g0, g1, y0, y1, r0, r1, il, f) => (t, g, k) => { const e = hafif(t), q = k[0], a = (q.yon + er(g0, g1, e)) * R, r = er(r0, r1, e), [ix, iz] = ileri(q.yon); return [[q.p[0] + Math.sin(a) * r, q.p[1] + er(y0, y1, e), q.p[2] - Math.cos(a) * r], [q.p[0] + ix * il, q.p[1] + er(.1, .2, e), q.p[2] + iz * il], er(f[0], f[1], e)]; };
  film('b', { mev: 'yaz', odakKus: 1 }, [
    { saat: 9.2, suru: tek({ x: -1500, z: 60, y: 20, yon: 262, hiz: 11, cik: .8 }), kam: pes(72, 150, .1, 1.0, 2.8, 4.2, .35, [40, 46]) },
    { saat: 10.2, suru: tek({ x: -1700, z: 120, y: 66, yon: 236, hiz: 12, cik: 1.4 }), kam: pes(200, 172, .9, 1.4, 4.4, 4.0, 5, [48, 48]) },
    { saat: 17.6, suru: tek({ x: Y.galata.x + 62, z: Y.galata.z + 30, y: 78, yon: 345, don: -24, hiz: 13 }), kam: pes(150, 128, .5, .7, 4.0, 4.4, 1.5, [46, 46]) },
    { saat: 17.9, gemi: gm('vapur', 41.0275, 28.9950, 28, 9), suru: tek({ x: 10, z: 0, y: 15, yon: 28, hiz: 9 }), gemiKus: [3, 11, 15], kam: pes(62, 104, .5, 1.1, 3.6, 4.8, -.4, [48, 48]) },
    { saat: 18.85, suru: suru(9, 5, { x: 640, z: -900, y: 26, yon: 236, bas: -6, ara: -2.6, en: 13, boy: 4, hiz: 10 }), kam: pes(176, 170, 1.3, 2.4, 11, 14, 8, [44, 46]) },
  ]);
  // c: Kubbeler ve Minareler — selâtin camileri
  film('c', { mev: 'yaz' }, [
    { saat: 7.45, kam: don(Y.sultanahmet, [128, 146], [235, 205], [52, 66], [0, 46, 0], [32, 32]), suru: suru(5, 21, { x: Y.sultanahmet.x + 120, z: Y.sultanahmet.z + 110, y: 62, yon: 40, bas: -20 }) },
    { saat: 9.4, kam: don(Y.fatih, [205, 180], [215, 190], [98, 112], [0, 78, 0], [36, 36]) },
    { saat: 11.6, kam: don(Y.selimiyecamii, [292, 318], [200, 165], [66, 78], [0, 56, 0], [38, 38]) },
    { saat: 17.7, kam: don(Y.mihrimah, [304, 324], [185, 160], [30, 44], [0, 26, 0], [40, 40]), gemi: gm('balikci', 41.0278, 29.0135, 35, 4) },
    { saat: 18.7, kam: don(Y.camlica, [118, 98], [330, 300], [232, 246], [0, 196, 0], [40, 42]) },
  ]);
  // d: Vapurla Boğaz — Eminönü'nden hisarlara
  film('d', { mev: 'yaz' }, [
    { saat: 8.3, gemi: gm('vapur', 41.0196, 28.9795, 62, 7), kam: bagli([58, 5, 34], [62, 12, 44], [-30, 16, -14], [-34, 18, -12], [44, 44]) },
    { saat: 9.6, gemi: gm('vapur', 41.0205, 28.9985, 48, 9), kam: bagli([6, 8, -66], [34, 14, -62], [6, 13, 20], [14, 14, 30], [48, 48]) },
    { saat: 11.2, gemi: gm('vapur', 41.0425, 29.0312, 42, 10), kam: bagli([-62, 15, 6], [-46, 24, 12], [60, 24, -4], [70, 30, -6], [52, 50]) },
    { saat: 15.4, gemi: gm('vapur', 41.0575, 29.0490, 30, 9), kam: bagli([26, 6, -48], [52, 12, -44], [2, 10, 24], [-4, 12, 30], [46, 46]) },
    { saat: 18.2, gemi: gm('vapur', 41.0795, 29.0580, 20, 9), kam: bagli([-88, 40, 34], [-70, 52, 26], [50, 14, -10], [80, 22, -8], [48, 48]), suru: suru(6, 14, { x: 2790, z: -3990, y: 30, yon: 20, bas: -14 }) },
  ]);
  // e: Haliç'te Sisli Sabah — güz
  film('e', { mev: 'guz', hava: 'sis' }, [
    { saat: 7.6, kam: don(Y.eyup, [62, 84], [190, 160], [26, 38], [0, 28, 0], [40, 40]) },
    { saat: 8.0, kam: git(ll(41.0321, 28.9530, 7), ll(41.0325, 28.9521, 15), ll(41.0290, 28.9488, 40), ll(41.0290, 28.9484, 42), [42, 42]), gemi: gm('kayik', 41.0313, 28.9513, 320, 4) },
    { saat: 8.3, kam: don(Y.cibali, [28, 8], [130, 112], [6, 14], [0, 14, 0], [44, 44]) },
    { saat: 7.4, kam: git([-1822, 27, -262], [-1848, 36, -246], [-2040, 44, 80], [-2060, 50, 160], [44, 44]), gemi: gm('balikci', 41.0245, 28.9672, 300, 3), suru: suru(5, 4, { x: -1870, z: -170, y: 26, yon: 280, bas: -16 }) },
    { saat: 8.8, kam: git([-1465, 5, 190], [-1500, 11, 150], [-1700, 30, 150], [-1700, 34, 180], [46, 46]), gemi: gm('balikci', 41.0192, 28.9752, 250, 2) },
  ]);
  // f: Işıklı İstanbul — gece
  film('f', { mev: 'yaz' }, [
    { saat: 19.6, kam: don(Y.galata, [150, 128], [150, 125], [92, 104], [0, 82, 0], [42, 42]) },
    { saat: 19.9, kam: don(Y.ayasofya, [36, 58], [250, 215], [74, 86], [0, 52, 0], [40, 40]) },
    { saat: 19.68, poz: .72, kam: don(Y.dolmabahce, [122, 146], [165, 128], [7, 18], [0, 15, 0], [44, 44]), gemi: gy('gezinti', Y.dolmabahce, 122, 86, 225, 5) },
    { saat: 20.3, kam: git([-1380, 34, -40], [-1420, 52, -70], [-1680, 24, 110], [-1720, 30, 150], [46, 46]) },
    { saat: 19.8, kam: git([1160, 14, -1380], [1215, 34, -1420], [1560, 40, -1660], [1570, 46, -1700], [50, 50]), gemi: gm('vapur', 41.0432, 29.0290, 40, 8) },
  ]);
  // g: Saraylar ve Yalılar — erguvan zamanı, saltanat kayığıyla
  film('g', { mev: 'bahar' }, [
    { saat: 9.0, gemi: gm('kayik', 41.0378, 29.0022, 38, 5), kam: bagli([26, 4, 26], [16, 8, 34], [-4, 8, -30], [-6, 12, -36], [46, 46]) },
    { saat: 10.4, kam: don(Y.ciragan, [132, 158], [118, 96], [7, 17], [0, 12, 0], [44, 44]), gemi: gy('kayik', Y.ciragan, 158, 66, 52, 5) },
    { saat: 14.6, kam: don(Y.beylerbeyi, [318, 292], [108, 88], [6, 15], [0, 12, 0], [46, 46]) },
    { saat: 16.4, kam: don(Y.kucuksu, [262, 286], [84, 64], [5, 11], [0, 10, 0], [42, 42]), gemi: gy('kayik', Y.kucuksu, 250, 46, 12, 4) },
    { saat: 18.3, kam: don(Y.topkapi, [52, 34], [330, 290], [64, 84], [0, 46, 0], [38, 38]), suru: suru(5, 6, { x: Y.topkapi.x + 170, z: Y.topkapi.z - 160, y: 66, yon: 200, bas: -18 }) },
  ]);
  // h: Kar Altında Suriçi — kış
  film('h', { mev: 'kis', hava: 'kar', hv: { ortu: .66, kapali: .10, kar: .42, ortme: 1 } }, [ // kar dinerken güneş açmış: örtü tam, yağış seyrek
    { saat: 9.2, kam: git([-4184, 65, 264], [-4171, 62, 224], [-4112, 52, -40], [-4112, 51, -70], [44, 44]) },
    { saat: 10.4, kam: don(Y.yavuz, [30, 48], [230, 200], [96, 108], [0, 66, 0], [38, 38]) },
    { saat: 11.2, kam: git([-2384, 70, 500], [-2422, 76, 474], [-2478, 46, 386], [-2508, 46, 360], [46, 46]) },
    { saat: 15.6, kam: don(Y.beyazit, [70, 95], [225, 200], [100, 112], [0, 64, 0], [40, 40]) },
    { saat: 16.6, kam: don(Y.ayasofya, [215, 235], [205, 175], [70, 78], [0, 50, 0], [40, 40]) },
  ]);
  // i: Yelken ve Rüzgâr — Marmara
  film('i', { mev: 'yaz' }, [
    { saat: 9.6, poz: 1.12, gemi: gm('yelkenli', 40.9985, 29.0085, 200, 6), kam: bagli([20, 3, -26], [4, 8, -30], [-2, 9, 10], [0, 10, 12], [44, 44]) },
    { saat: 11.0, gemi: gm('surat', 40.9905, 29.0050, 20, 19), kam: bagli([15, 3.2, 12], [10, 6, 20], [-2, 3, -4], [0, 6, -10], [48, 48]) },
    { saat: 14.0, gemi: gm('yelkenli', 41.0110, 28.9905, 340, 6), kam: bagli([-26, 5, -18], [-20, 10, -28], [14, 10, 12], [16, 12, 12], [46, 46]) },
    { saat: 16.9, gemi: gm('yelkenli', 41.0202, 29.0021, 340, 6), kam: bagli([-6, 3, -33], [-15, 7, -31], [3, 9, 0], [6, 10, 6], [44, 44]) },
    { saat: 18.8, gemi: gm('yelkenli', 40.9905, 28.9920, 290, 6), kam: bagli([-34, 4, 10], [-28, 9, 16], [30, 9, -2], [30, 10, -2], [42, 42]), suru: suru(6, 9, { x: -560, z: 2080, y: 20, yon: 290, bas: -8 }) },
  ]);
  // j: Bulutların Üstünden — gökten şehre iniş
  film('j', { mev: 'yaz' }, [
    { saat: 7.7, poz: 1.12, hv: { ortu: .60 }, kam: git([-700, 1560, -3900], [-420, 1500, -3500], [1500, 1010, -900], [1700, 1000, -700], [50, 50]) },
    { saat: 9.4, kam: git([-1500, 640, 3250], [-1420, 560, 2850], [-900, 100, 200], [-800, 90, 0], [46, 46]) },
    { saat: 11.0, kam: git([3900, 520, -7600], [3780, 470, -7300], [3050, 180, -5200], [2950, 160, -4800], [48, 48]) },
    { saat: 16.6, kam: git([1930, 236, -2640], [1820, 214, -2420], [1250, 60, -1350], [1100, 50, -1000], [46, 46]) },
    { saat: 18.6, kam: git([60, 210, -560], [-90, 178, -330], [-1350, 40, 760], [-1500, 40, 820], [40, 40]), suru: suru(7, 19, { x: -20, z: -470, y: 190, yon: 226, bas: 6, hiz: 26 }) },
  ]);
  // k: Tek film, ikinci kurgu — aynı dokuz yer, her sahnede başka bir kamera başlangıcı ve hareketi
  // yay: [an, değerler…] anahtarlarından geçen yumuşak eğri; uçlarda durmaz, kesmede hareket sürer
  const yay = L => t => { const n = L.length; t = sat(t); let i = 0; while (i < n - 2 && t > L[i + 1][0]) i++; const A = L[i], B = L[i + 1], h = B[0] - A[0], u = (t - A[0]) / h, eg = (j, k) => { const a = L[Math.max(0, j - 1)], b = L[Math.min(n - 1, j + 1)]; return (b[k] - a[k]) / (b[0] - a[0]) * (j === 0 || j === n - 1 ? .7 : 1); }; return A.slice(1).map((a, q) => { const k = q + 1, m0 = eg(i, k) * h, m1 = eg(i + 1, k) * h, b = B[k], u2 = u * u, u3 = u2 * u; return a * (2 * u3 - 3 * u2 + 1) + m0 * (u3 - 2 * u2 + u) + b * (3 * u2 - 2 * u3) + m1 * (u3 - u2); }); };
  // yapı çevresinde: [an, taraf, uzaklık, yükseklik, bakılan sağa, yukarı, mercek, yatma]
  const cev = (m, L) => { const y = yay(L); return t => { const [a, r, h, bx, by, f, yt] = y(t), [ix, iz] = ileri(a); return [[m.x + ix * r, h, m.z + iz * r], [m.x + iz * bx, by, m.z - ix * bx], f, yt]; }; };
  // teknenin ekseninde: [an, ileri, yukarı, sağ, bakılan ileri, yukarı, sağ, mercek, yatma]
  const tkn = L => { const y = yay(L); return (t, g) => { const [a, b, c, d, e, h, f, yt] = y(t), [ix, iz] = ileri(g.yon), p = (u, v, w) => [g.x + ix * u - iz * w, v, g.z + iz * u + ix * w]; return [p(a, b, c), p(d, e, h), f, yt]; }; };
  // serbest: [an, x, y, z, bakılan x, y, z, mercek, yatma]
  const ser = L => { const y = yay(L); return t => { const [a, b, c, d, e, h, f, yt] = y(t); return [[a, b, c], [d, e, h], f, yt]; }; };
  // martının çevresinde: [an, taraf (0 önü), yükseklik, uzaklık, bakılan ileri, yukarı, mercek, yatma]
  const mrt = L => { const y = yay(L); return (t, g, k) => { const q = k[0], [a, h, r, il, by, f, yt] = y(t), w = (q.yon + a) * R, [ix, iz] = ileri(q.yon); return [[q.p[0] + Math.sin(w) * r, q.p[1] + h, q.p[2] - Math.cos(w) * r], [q.p[0] + ix * il, q.p[1] + by, q.p[2] + iz * il], f, yt]; }; };
  film('k', { mev: 'yaz', s: 4 }, [
    // 1 bulutların üstünde aşağı bakar, başını ufka kaldırır
    { saat: 7.7, poz: 1.12, hv: { ortu: .60 }, kam: ser([[0, -1250, 1720, -700, -1160, 0, -560, 46, -7], [.45, -1150, 1640, -780, -200, 760, -640, 49, -3], [1, -1010, 1540, -860, 1500, 1240, -620, 52, 0]]) },
    // 2 Sultanahmet: şerefenin dibinden başlar, geri çekilip yükselir
    { saat: 7.45, kam: cev(Y.sultanahmet, [[0, 116, 62, 74, 8, 78, 40, 3], [.4, 124, 104, 80, 4, 66, 38, 1], [1, 140, 268, 104, 0, 44, 34, 0]]), suru: suru(5, 21, { x: Y.sultanahmet.x + 120, z: Y.sultanahmet.z + 110, y: 62, yon: 40, bas: -20 }) },
    // 3 Kız Kulesi: suyun hemen üstünde yana kayış
    { saat: 7.2, kam: ser([[0, Y.kiz.x + 96, 3.2, Y.kiz.z + 104, Y.kiz.x + 34, 15, Y.kiz.z - 6, 40, 2], [.5, Y.kiz.x + 122, 3.6, Y.kiz.z + 38, Y.kiz.x + 4, 15, Y.kiz.z + 2, 40, 0], [1, Y.kiz.x + 118, 4.4, Y.kiz.z - 42, Y.kiz.x - 20, 15, Y.kiz.z + 14, 40, -2]]), suru: suru(5, 3, { x: Y.kiz.x + 60, z: Y.kiz.z + 20, y: 12, yon: 10, bas: -26 }) },
    // 4 vapur: tam tepeden köpük izi, dönerek yanına iner
    { saat: 11.2, gemi: gm('vapur', 41.0425, 29.0312, 42, 10), kam: tkn([[0, -10, 128, 6, 4, 0, 0, 44, 0], [.42, -34, 92, 34, 6, 4, 0, 45, -5], [1, -46, 11, 44, 40, 14, -8, 50, 0]]) },
    // 5 Küçüksu: kürekçilerin yanından, sudan yukarı vinç
    { saat: 16.4, mev: 'bahar', gemi: gy('kayik', Y.kucuksu, 250, 46, 12, 4), kam: cev(Y.kucuksu, [[0, 236, 66, 2.6, 6, 5, 48, 0], [.4, 242, 72, 9, 2, 8, 46, 0], [1, 256, 98, 50, 0, 1, 46, 0]]) },
    // 6 martı: kameraya doğru uçar, kamera çevresini dolanıp ardına geçer
    { saat: 17.6, odakKus: 1, suru: tek({ x: Y.galata.x + 62, z: Y.galata.z + 30, y: 78, yon: 345, don: -24, hiz: 13 }), kam: mrt([[0, 8, .1, 3.4, .1, .1, 44, 4], [.45, 66, .5, 3.4, .1, .2, 44, 0], [1, 142, .8, 3.5, .8, .1, 47, -4]]) },
    // 7 yelkenli: gün batımında çevresinde geniş dönüş
    { saat: 18.8, gemi: gm('yelkenli', 40.9905, 28.9920, 290, 6), kam: tkn([[0, 26, 3, -26, 0, 9, 0, 44, 3], [.5, -10, 4, -36, 0, 9, 0, 42, 0], [1, -38, 8, -6, 8, 9, 0, 42, -3]]), suru: suru(6, 9, { x: -560, z: 2080, y: 20, yon: 290, bas: -8 }) },
    // 8 Ayasofya: kubbenin tam üstünden sarmal iniş, ışıklar bu sırada yanar
    { saat: 19.45, saat2: 19.95, kam: cev(Y.ayasofya, [[0, -46, 26, 262, 0, 40, 40, 0], [.45, -6, 96, 206, 0, 44, 41, 0], [1, 52, 212, 84, 0, 50, 41, 0]]) },
    // 9 köprü: kulenin tepesinden boydan boya bakar, yana açılıp bütün Boğaz'ı gösterir
    { s: 5, saat: 19.8, gemi: gm('vapur', 41.0432, 29.0290, 40, 8), kam: ser([[0, 1318, 138, -1962, 1774, 64, -1425, 50, -4], [.45, 1190, 122, -1690, 1664, 50, -1560, 50, -1], [1, 1000, 104, -1240, 1550, 40, -1670, 48, 0]]) },
  ]);
  // ── çekim düzeni
  let hazir = null, sira = 0; const cv = document.getElementById('tuval'), GM = S.GEMI, Yb = new Uint16Array(4);
  const gYer = (f, t) => f.gemi && { x: f.gemi.x + ileri(f.gemi.yon)[0] * f.gemi.hiz * t, z: f.gemi.z + ileri(f.gemi.yon)[1] * f.gemi.hiz * t, yon: f.gemi.yon };
  const kur = (f, t) => { const g = gYer(f, t); let k = f.suru?.kus(t); if (k && f.gemiKus) { const [a, y, b] = f.gemiKus, [ix, iz] = ileri(g.yon); k[0].p = [g.x + ix * a - iz * b, y, g.z + iz * a + ix * b]; k[0].yon = g.yon; } return { g, kus: k, kam: f.kam(t / f.s, g, k) }; };
  // başyapıtların ayrıntılı hâli gezide birkaç milisaniyelik parçalarla kurulur; çekim bunu bekler
  const yapilar = p => { const A = S.ANIT; for (let i = 0; i < 6000; i++) { A.acele = true; S.anitGuncelle(p); if (!A.is) break; } A.acele = false; };
  // Isınma karelerinde yalnızca bulutlar birikir, şehir yeniden çizilmez. Deniz yansıması da suyun yakınlığına göre seyrekleşir; kadrajda su yoksa hiç çizilmez
  let bos = false, suAra = 1, suSay = 0; const cizR = S.R.cizR ||= S.R.render; S.SON.yans.setSize(S.SON.ana.width >> 1, S.SON.ana.height >> 1); S.R.render = function (s, c) { if (!(bos && s.children.length > 1000)) cizR.call(this, s, c); };
  S.ISIK.yansit = function (...a) { if (!bos && suAra && suSay++ % suAra === 0) Object.getPrototypeOf(this).yansit.apply(this, a); };
  const suSec = (K, f) => { let en = 1e9; const v = new V(); for (let i = 0; i <= 24; i++) for (let j = 0; j <= 14; j++) { v.set(i / 12 - 1, j / 7 - 1, .5).unproject(K).sub(K.position).normalize(); if (v.y > -.004) continue; const u = -K.position.y / v.y; if (u < Math.min(en, 9000) && S.yuk(K.position.x + v.x * u, K.position.z + v.z * u) < 0) en = u; } window.SU_UZAK = Math.round(en); return en > 9000 ? 0 : en < 400 && f.gemi ? 1 : en < 1500 ? 2 : 4; };
  const an = (f, t) => f.saat2 ? er(f.saat, f.saat2, sat(t / f.s)) : f.saat;
  function kurul(ad) {
    const f = F[ad]; document.body.classList.remove('dur', 'foto'); S.O.dur = false; S.basla('marti', S.MEKAN.find(m => m.ad === 'Galata Kulesi')); S.stilSec(0, true); S.O.kam.gec = 1; S.O.akan = false; S.mevsimSec(f.mev || 'yaz', true, true); S.havaSec(f.hava || 'acik', true, true);
    S.O.dur = true; S.havaSec(f.hava || 'acik', true, true); S.O.dur = false; KUS.forEach(m => { gizle(m); m.f = undefined; }); hazir = ad; sira = 0; S.O.saat = S.O.saatH = f.saat; S.ISIK.ilk = true; S.O.kesme = true;
    if (f.gemi) { GM.turSec(f.gemi.tur); const g = gYer(f, -4); GM.koy(g.x, g.z, -f.gemi.yon * R, f.gemi.hiz); } GM.goster(!!f.gemi);
    // yakından geçen büyük gemiler kadrajı bozmasın: kahraman tekneye ve kameraya çok yakın olanlar uzağa alınır
    const k0 = kur(f, 0).kam[0]; for (const c of S.CN.t) if (Math.hypot(c.x - k0[0], c.z - k0[2]) < c.boy * .5 + 45 || f.gemi && Math.hypot(c.x - f.gemi.x, c.z - f.gemi.z) < c.boy * .5 + 60) c.u = ((c.u ?? 0) + .27) % 1;
    for (let i = 0; i < FPS * 4; i++) adim(f, -4 + i / FPS); for (const t of [f.s, 0]) { const p = new V(...kur(f, t).kam[0]); yapilar(p); for (let j = 0; j < 90; j++) S.yakinGuncelle(p); }
  }
  function adim(f, t) {
    const dt = 1 / FPS; S.MARTI.koy(0, 1500, 3000, 0); S.MARTI.goster(false); S.O.saat = S.O.saatH = an(f, t); S.adim(dt); S.MARTI.goster(false); U.uTime.value = 200 + t - dt; if (f.hv) Object.assign(S.HAVA, f.hv); U.uBulut.value.x = S.HAVA.ortu;
    const k = kur(f, t); if (f.gemi) { GM.goster(true); GM.v = f.gemi.hiz; GM.yaw = -f.gemi.yon * R; const [ix, iz] = ileri(f.gemi.yon); GM.p.x = k.g.x - ix * f.gemi.hiz * dt; GM.p.z = k.g.z - iz * f.gemi.hiz * dt; GM.adim(dt, { x: 0, y: f.gemi.hiz / GM.T.cap }); }
    KUS.forEach((m, i) => { const q = k.kus?.[i]; q ? kus(m, t, dt, q) : gizle(m); }); return k;
  }
  function ciz(f, k) {
    const K = S.KAM, [e, h, fov, yt] = k.kam; e[1] = Math.max(e[1], zem(e[0], e[2]) + 1.4); K.up.set(0, 1, 0); K.fov = fov; K.position.set(...e); K.lookAt(...h); if (yt) K.rotateZ(yt * R); K.updateProjectionMatrix(); if (window.KAYDIR) { K.projectionMatrix.elements[8] -= KAYDIR; K.projectionMatrixInverse.copy(K.projectionMatrix).invert(); } K.updateMatrixWorld(true); const a = suSec(K, f); if (a && !suAra) suSay = 0; suAra = a; S.ARAZI.lod(e[0], e[2]); yapilar(K.position); S.yakinGuncelle(K.position);
    const u = f.odakKus && k.kus ? Math.hypot(k.kus[0].p[0] - e[0], k.kus[0].p[1] - e[1], k.kus[0].p[2] - e[2]) : 0; U.uOdak.value.set(u || 1, u ? er(.022, .006, sat((u - 2.4) / 9)) : 0, .009, 60000); U.uYak.value = K.near; S.O.kara = 0; S.SON.F.uKara.value = 0; S.ciz(1 / FPS, k.g ? new V(k.g.x, 0, k.g.z) : new V(...(k.kus?.[0]?.p || h)));
  }
  // pozlama: çekimin başında bir kez ölçülür, sonra sabit kalır (kareden kareye oynamaz)
  const yarim = h => { const s = h >> 15 ? -1 : 1, e = h >> 10 & 31, m = h & 1023; return s * (e ? 2 ** (e - 15) * (1 + m / 1024) : 2 ** -14 * m / 1024); };
  function poz(f, k) { U.uSabit.value = 0; S.SON.eM.uniforms.uBas.value = 1; ciz(f, k); S.R.readRenderTargetPixels(S.SON.e0, 0, 0, 1, 1, Yb); const L = yarim(Yb[0]), A = S.SON.F, p = A.uPoz.value; U.uSabit.value = Math.min(3.2, Math.max(.5, Math.pow(A.uHedef.value * er(1, .56, U.uGece.value) / Math.max(L * p, 1e-4), .55))) * (f.poz || 1); window.POZ = [L, U.uSabit.value]; }
  const cek = q => 'JPG' + cv.toDataURL('image/jpeg', q || .95);
  window.FILM = {
    bak(ad, sn, n = 5) { if (hazir !== ad || sira > sn * FPS) kurul(ad); const f = F[ad]; let k; for (; sira <= sn * FPS; sira++) k = adim(f, sira / FPS); for (let j = 0; j < 70; j++) S.yakinGuncelle(new V(...k.kam[0])); S.O.kesme = true; S.ISIK.ilk = true; ciz(f, k); ciz(f, k); poz(f, k); for (let j = 0; j < n; j++) ciz(f, k); hazir = null; return cek(.9); },
    kare(ad, i) { const f = F[ad]; if (hazir !== ad || sira !== i) { kurul(ad); if (i) for (; sira < i; sira++) adim(f, sira / FPS); const k = kur(f, 0); for (let j = 0; j < 2; j++) ciz(f, k); poz(f, k); if (f.saat2) { const p0 = POZ[1], q = adim(f, f.s); S.ISIK.ilk = true; for (let j = 0; j < 3; j++) ciz(f, q); poz(f, q); f.p = [p0, POZ[1]]; kurul(ad); if (i) for (; sira < i; sira++) adim(f, sira / FPS); U.uSabit.value = p0; for (let j = 0; j < 2; j++) ciz(f, k); } bos = true; for (let j = 0; j < 9; j++) ciz(f, i ? kur(f, (i - 1) / FPS) : k); bos = false; suSay = 0; S.ISIK.ilk = true; } const k = adim(f, i / FPS); if (f.p) U.uSabit.value = er(...f.p, i / FPS / f.s); ciz(f, k); sira = i + 1; return cek(); },
    sayi: ad => Math.round(F[ad].s * FPS), adlar: Object.keys(F),
  };
  return JSON.stringify([FILM.adlar.length, FILM.adlar.reduce((a, b) => a + FILM.sayi(b), 0)]);
})()
