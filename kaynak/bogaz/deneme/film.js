// Ana sayfadaki tanıtım filmi. film-yap.py'nin kurduğu sürüme yüklenir (tarayici.js): FILM.kare('halic', i) sıradaki kareyi çizip JPG döndürür,
// FILM.bak('halic', saniye) tek kare önizler. Her çekim baştan sona tek süreçte çizilir; hepsi film-kurgu.sh ile birleşir.
(() => {
  const S = window.__seyir, V = S.D.poz.constructor, R = Math.PI / 180, U = S.U, FPS = 30, LL = S.LL, zem = (x, z) => Math.max(0, S.yuk(x, z));
  const er = (a, b, t) => a + (b - a) * t, yum = t => (t = Math.min(1, Math.max(0, t)), t * t * (3 - 2 * t)), el = (A, B, t) => A.map((a, i) => er(a, B[i], t));
  const yer = (la, lo, y) => { const [x, z] = LL(la, lo); return [x, zem(x, z) + y, z]; }, ileri = b => [Math.sin(b * R), -Math.cos(b * R)];
  // ── martılar: hepsi ayrıntılı gövde. Süzülür, arada birkaç kanat vurur
  const M = S.MARTI.e.constructor, T = S.MARTI.T, KUS = Array.from({ length: 9 }, () => new M(T)), Eul = new S.KAM.rotation.constructor();
  const gizle = m => { m.govde.visible = m.zar.visible = false; };
  // k: {p, yon (derece), vur: [[başlangıç, süre], …], yat, bak}
  function kus(m, t, dt, k) {
    let a = 0; for (const [b, s] of k.vur || []) a = Math.max(a, yum((t - b) / .5) * yum((b + s - t) / .7)); const f = m.f = (m.f ?? (k.faz || 0)) + dt * Math.PI * 2 * (2.1 + .5 * a) * (a > .02 ? 1 : 0), hv = -a * .07 * Math.cos(f - .8);
    const s = k.no || 0, yl = (k.yat || 0) + .035 * Math.sin(t * .9 + s * 2) + .02 * Math.sin(t * 2.3 + s), pt = .03 * Math.sin(t * .7 + s) + .04 * a + (k.dik || 0);
    m.govde.visible = m.zar.visible = true; m.poz.set(k.p[0], k.p[1] + hv, k.p[2]); m.yon.setFromEuler(Eul.set(pt + .035 * a * Math.cos(f + .5), -k.yon * R, yl, 'YXZ'));
    m.guncelle(dt, { faz: f, amp: Math.max(a * .85, .03), fold: .02 + .05 * Math.max(0, Math.sin(t * .5 + s)), yuk: 1 + .25 * Math.sin(t * 1.1 + s), donus: yl * .5, dikme: 0, cene: 0, bakY: (k.bak || 0) + .15 * Math.sin(t * .6 + s), bakX: -.1, ayak: 0, fren: 0, hiz: .8, hizMs: 14, kR: 0, kL: 0 });
  }
  const suru = (n, on, b, tohum = 1) => Array.from({ length: n }, (_, i) => { const h = q => { const v = Math.sin((i + 1) * 12.9898 * q + tohum * 78.233) * 43758.5453; return v - Math.floor(v); }; return { d: on(i, h), no: i + 1, faz: h(5) * 6, vur: [[h(2) * 2 - .5, .9 + h(3)], [2.6 + h(4) * 2, 1 + h(6)]] }; });
  // ── çekimler: s süre, saat, ortu bulut, poz sabit pozlama; kur(t) → {kam: [göz, bakış, açı], odak: [uzaklık, açıklık, en çok], kus: […]}
  const F = window.FILMLER = {
    halic: { s: 5.6, saat: 18.45, ortu: 0, poz: 1.7, kur(t) {
      const e = yum(t / 5.6), [ix, iz] = ileri(256), b = yer(41.0207, 28.9806, 0), p = [b[0] + ix * 11 * t, 15 + 1.6 * e, b[2] + iz * 11 * t], a = -256 * R + er(1.30, -.12, e), r = er(2.5, 4.3, e);
      return { kam: [[p[0] + Math.sin(a) * r, p[1] + er(-.05, .95, e), p[2] + Math.cos(a) * r], [p[0] + ix * er(.35, 12, e * e), p[1] + er(.08, .5, e), p[2] + iz * er(.35, 12, e * e)], er(40, 46, e)], odak: [er(2.5, 4.6, e), er(.030, .012, e), .010], kus: [{ p, yon: 256, vur: [[2.1, 1.7]], bak: .1 }] };
    } },
    kiz: { s: 4.6, saat: 18.7, ortu: 0, poz: 1.7, once: () => { F.kiz.S ??= suru(5, (i, h) => [i * 3 + h(1) * 3, 1 + h(2) * 4.5, (h(3) - .5) * 9], 0, 3); }, kur(t) {
      const e = yum(t / 4.6), y = S.YER.kiz, [ix, iz] = ileri(258), g = [y.x - ix * er(127, 106, e) - iz * er(-4, 16, e), er(1.9, 4.2, e), y.z - iz * er(127, 106, e) + ix * er(-4, 16, e)], [kx, kz] = ileri(300);
      return { kam: [g, [y.x - iz * er(5, 11, e), er(17, 18, e), y.z + ix * er(5, 11, e)], 46], kus: F.kiz.S.map(q => { const u = t * 11 - 26 - q.d[0]; return { ...q, yon: 300, p: [g[0] + ix * 30 + kx * u - kz * q.d[2], 8 + q.d[1], g[2] + iz * 30 + kz * u + kx * q.d[2]] }; }) };
    } },
    yarimada: { s: 4.6, saat: 7.5, ortu: 0, poz: 1.95, once: () => { F.yarimada.S ??= suru(4, (i, h) => [i * 2.6 + h(1) * 2, (h(2) - .5) * 3, i * 1.7 + h(3)], 0, 9); }, kur(t) {
      const e = t / 4.6, a = yer(41.0018, 28.9876, 0), b = yer(41.0033, 28.9916, 0), m = S.YER.sultanahmet, n = S.YER.ayasofya;
      return { kam: [[er(a[0], b[0], e), er(50, 62, yum(e)), er(a[2], b[2], e)], [er(m.x, (m.x + n.x) / 2, yum(e)), 56, er(m.z, (m.z + n.z) / 2, yum(e))], er(25, 23, yum(e))], odak: [40, .02, .004], kus: F.yarimada.S.map(q => { const [ix, iz] = ileri(48), [bx, bz] = ileri(322), u = t * 8.5 - 17 - q.d[0], y = 19 + q.d[2]; return { ...q, yon: 48, yat: .30, p: [er(a[0], b[0], e) + bx * y + ix * u, 53.5 + 8 * yum(e) + q.d[1], er(a[2], b[2], e) + bz * y + iz * u] }; }) };
    } },
    ortakoy: { s: 4.6, saat: 7.65, ortu: 0, poz: 1.85, kur(t) {
      const e = yum(t / 4.6), m = S.YER.ortakoy; /* bakış güneybatıya: 15 Temmuz Şehitler Köprüsü kadraja girmez */ return { kam: [[m.x + er(134, 98, e), er(17, 4.5, e), m.z + er(54, 88, e)], [m.x - er(20, 26, e), er(22, 24.5, e), m.z + er(6, 2, e)], er(46, 41, e)] };
    } },
    galata: { s: 4.6, saat: 18.6, ortu: 0, poz: 1.8, once: () => { F.galata.S ??= suru(5, (i, h) => [i * .16 + h(1) * .08, (h(2) - .5) * 9, 17 + h(3) * 12], 0, 11); }, kur(t) {
      const e = t / 4.6, m = S.YER.galata, a = er(.95, .42, e), r = er(104, 92, e), y = zem(m.x, m.z);
      return { kam: [[m.x + Math.sin(a) * r, y + er(50, 62, yum(e)), m.z - Math.cos(a) * r], [m.x - 8, y + er(40, 38, e), m.z + 6], 40], kus: F.galata.S.map(q => { const w = 2.5 - q.d[0] - t * 11 / q.d[2] * .8; return { ...q, yon: 180 / Math.PI * w - 90, yat: .34, p: [m.x + Math.sin(w) * q.d[2], y + 50 + q.d[1], m.z - Math.cos(w) * q.d[2]] }; }) };
    } },
    donus: { s: 5.2, saat: 18.85, ortu: 0, poz: 1.7, once: () => { F.donus.S ??= suru(8, (i, h) => [i ? 1.6 + ((i + 1) >> 1) * 2.3 + h(1) : 0, (h(2) - .5) * 1.6 + i * .12, i ? (i % 2 ? 1 : -1) * (((i + 1) >> 1) * 2.1 + h(3) * .8) : 0], 0, 5); }, kur(t) {
      const e = yum(t / 5.2), [ix, iz] = ileri(262), b = yer(41.0212, 28.9835, 0), v = 9.5, gx = b[0] + ix * er(-9, 20, t / 5.2), gz = b[2] + iz * er(-9, 20, t / 5.2);
      return { kam: [[gx, er(17, 24, e), gz], [gx + ix * 60 - 0, er(19, 25, e), gz + iz * 60], 42], kus: F.donus.S.map(q => { const s = t * v - 4 - q.d[0]; return { ...q, yon: 262, yat: .05, p: [b[0] + ix * s - iz * q.d[2], 18.6 + q.d[1] + t * .9, b[2] + iz * s + ix * q.d[2]] }; }) };
    } },
  };
  let hazir = null, sira = 0, T0 = 0; const cv = document.getElementById('tuval');
  function kurul(ad) {
    const f = F[ad]; document.body.classList.remove('dur', 'foto'); S.O.dur = false; S.basla('marti', S.MEKAN.find(m => m.ad === 'Galata Kulesi')); S.stilSec(0, true); S.O.kam.gec = 1; S.O.akan = false; S.mevsimSec('yaz', true, true);
    f.once?.(); KUS.forEach(m => { gizle(m); m.f = undefined; }); hazir = ad; sira = 0; S.O.saat = S.O.saatH = f.saat; S.ISIK.ilk = true; S.O.kesme = true; for (let i = 0; i < 90; i++) adim(f, -3 + i / 30); for (let j = 0; j < 80; j++) S.yakinGuncelle(new V(...f.kur(0).kam[0]));
  }
  function adim(f, t) { // benzetim: gemiler, martılar, deniz saati; hepsi t'den hesaplanır ya da sırayla ilerler
    const dt = 1 / FPS; S.MARTI.koy(0, 1500, 3000, 0); S.MARTI.goster(false); S.O.saat = S.O.saatH = f.saat; S.adim(dt); S.MARTI.goster(false); S.HAVA.ortu = f.ortu; U.uBulut.value.set(f.ortu, 700 + 26 * t, 300 + 12 * t, U.uBulut.value.w); U.uTime.value = 200 + t - dt;
    const k = f.kur(t); KUS.forEach((m, i) => { const q = k.kus?.[i]; q ? kus(m, t, dt, q) : gizle(m); }); return k;
  }
  function ciz(f, k) {
    const K = S.KAM, [e, h, fov] = k.kam; e[1] = Math.max(e[1], 1.2); K.up.set(0, 1, 0); K.fov = fov; K.position.set(...e); K.lookAt(...h); K.updateProjectionMatrix(); K.projectionMatrix.elements[8] -= .2; K.projectionMatrixInverse.copy(K.projectionMatrix).invert(); /* kaydırmalı mercek: konu, yazının sağında kalır */ K.updateMatrixWorld(true); S.ARAZI.lod(e[0], e[2]); S.yakinGuncelle(K.position);
    const [o, a, m] = k.odak || [1, 0, .01]; U.uOdak.value.set(o, a, m, 60000); U.uSabit.value = f.poz; U.uYak.value = K.near; S.O.kara = 0; S.SON.F.uKara.value = 0; S.ciz(1 / FPS, new V(...(k.kus?.[0]?.p || h)));
  }
  const cek = () => 'JPG' + cv.toDataURL('image/jpeg', .96);
  window.FILM = {
    bak(ad, sn, n = 5) { if (hazir !== ad || sira > sn * FPS) kurul(ad); const f = F[ad]; let k; for (; sira <= sn * FPS; sira++) k = adim(f, sira / FPS); for (let j = 0; j < 70; j++) S.yakinGuncelle(new V(...k.kam[0])); S.O.kesme = true; S.ISIK.ilk = true; for (let j = 0; j < n; j++) ciz(f, k); hazir = null; return cek(); },
    kare(ad, i) { const f = F[ad]; if (hazir !== ad || sira !== i) { kurul(ad); if (i) for (; sira < i; sira++) adim(f, sira / FPS); const k = f.kur((i - 1) / FPS); for (let j = 0; j < 7; j++) ciz(f, k); } const k = adim(f, i / FPS); ciz(f, k); sira = i + 1; return cek(); },
    sayi: ad => Math.round(F[ad].s * FPS), adlar: Object.keys(F),
  };
  return JSON.stringify(FILM.adlar.map(a => [a, FILM.sayi(a)]));
})()
