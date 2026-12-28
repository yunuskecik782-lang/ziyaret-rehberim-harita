// Rota sayfalarındaki tanıtım filmleri. Tek dosya sürümüne yüklenir (tarayici.js, kalite 1): TANITIM.kare('r1', i) sıradaki kareyi çizip JPG döndürür.
// Kameranın yolu canlı tanıtımla aynıdır (k/22zf-tanitim.js, tanYol); burada yalnızca akışı hızlanır, ışık ve mevsim seçilir. Yol, durakların yeri değişince değişir: o rotanın filmi yeniden çekilir.
(() => {
  const S = window.__seyir, FPS = 24, HIZ = 1.15, cv = document.getElementById('tuval');
  const SAAT = { r1: 9.4, r2: 10.6, r3: 16.6, r5: 10.2, r9: 17.4, r4: 9.8, r7: 16.9, r8: 17.2 };
  const rota = id => S.REHBER.R.find(r => r.id === id); let ad = null, sira = 0;
  const yapilar = () => { const A = S.ANIT, p = S.KAM.position; for (let i = 0; i < 3000; i++) { A.acele = true; S.anitGuncelle(p); if (!A.is) break; } A.acele = false; for (let i = 0; i < 12; i++) S.yakinGuncelle(p); };
  // Ayrıntı, orta kalitenin hızında ama yüksek kalitenin menzilinde
  const menzil = () => { S.AYAR.kis = 0; S.Q.evMenzil = 1; S.YAKIN.R = 560; };
  const adim = () => { const T = S.O.seyir.tan; S.O.saat = S.O.saatH = SAAT[ad]; const d = S.adim(1 / FPS); S.O.kara = 0; S.SON.F.uKara.value = 0; S.MARTI.goster(false); S.GEMI.goster(false); return T; };
  function kur(id) {
    ad = id; sira = 0; S.TAN.hiz = HIZ; if (S.O.seyir) S.seyirKapat(); S.tanAc(rota(id)); S.O.akan = false; S.mevsimSec('yaz', true, true); S.havaSec('acik', true, true); S.O.saat = S.O.saatH = SAAT[id]; S.saatYaz(); S.ISIK.ilk = true; const T = S.O.seyir.tan;
    T.dur = true; for (let i = 0; i < FPS * 3; i++) adim(); menzil(); yapilar(); S.O.kesme = true; for (let i = 0; i < 14; i++) { adim(); S.ciz(i < 9 ? .3 : 1 / FPS, S.O.seyir.odak); } T.dur = false;
  }
  window.TANITIM = {
    // Sayfanın yazıları ve durak düğmeleri bu saniyelere göre değişir (site/tanitim.json)
    bilgi(id) { const R = rota(id), Y = S.tanYol(R), v = t => +(t / HIZ).toFixed(2); return { s: +(Y.sure / HIZ).toFixed(2), son: v(Y.son + .8), d: Y.S.map(s => [v(s.t0), v(s.ta), s.n0, s.n1]), yer: R.D.map(d => [d.dk, d.la, d.lo]) }; },
    sayi: id => Math.floor(S.tanYol(rota(id)).sure / HIZ * FPS),
    kare(id, i) { if (ad !== id || sira !== i) { kur(id); for (; sira < i; sira++) adim(); if (i) { yapilar(); for (let j = 0; j < 16; j++) S.ciz(j < 11 ? .3 : 1 / FPS, S.O.seyir.odak); /* ışık ölçümü oturur, ek yerinde parlaklık sıçramaz */ } } if (i) adim(); menzil(); yapilar(); S.ciz(1 / FPS, S.O.seyir.odak); sira = i + 1; return 'JPG' + cv.toDataURL('image/jpeg', .94); },
  };
  return JSON.stringify(S.REHBER.R.map(r => [r.id, TANITIM.sayi(r.id)]));
})()
