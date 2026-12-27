// ─────────────────────────────────────────────────────────────
//  FOTOĞRAF ÇERÇEVESİ: kartpostal, pul, hikâye
//  Ekranda görünen kâğıt ile kaydedilen kâğıt aynı işlevle çizilir; pencereden şehir görünür. Kenar suyu lale, karanfil ve yapraktır (BZ)
// ─────────────────────────────────────────────────────────────
const CER = { t: 0, ad: '', an: '', cv: null };
const CR = { ko: '#1d4a94', tu: '#1c8b98', me: '#c8392b', ye: '#2f7a58', ze: '#fbf7ee', ka: '#f7f0e2', la: '#13264a', so: '#5b6880' };
// tür: ölçü (kâğıt birimi) ve şehrin göründüğü pencere
function cerOlcu(t) {
  if (t === 4) return hatOlcu();
  const yat = innerWidth >= innerHeight; if (t === 1) return yat ? { w: 1800, h: 1200, p: [112, 112, 1576, 842] } : { w: 1200, h: 1700, p: [112, 112, 976, 1306] };
  if (t === 2) return { w: 1200, h: 1500, p: [168, 168, 864, 930] }; return { w: 1080, h: 1920, p: [0, 0, 1080, 1604] };
}
// Kenar suyu: 0..boy boyunca kıvrılan dal; her yarım dalgada bir çiçek. n çift sayıdır, köşeler böylece birbirini tutar
function cerSuyu(g, boy, k, n) {
  const a = boy / n, y = k * .16; g.beginPath(); g.moveTo(0, 0); for (let i = 0; i < n; i++) { const s = i % 2 ? 1 : -1; g.bezierCurveTo((i + .3) * a, s * y * 1.8, (i + .7) * a, s * y * 1.8, (i + 1) * a, 0); } g.lineWidth = k * .045; g.strokeStyle = CR.ye; g.lineCap = 'round'; g.stroke();
  for (let i = 0; i < n; i++) { const s = i % 2 ? 1 : -1, x = (i + .5) * a, yo = s > 0 ? 0 : PI;
    BZ.yer(g, x - a * .02, s * y * 1.2, k * .56, yo + .12 * s, i % 4 < 2 ? q => BZ.lale(q, CR.me, CR.la, '#e2705c') : q => BZ.karanfil(q, CR.ko, CR.la, CR.tu));
    BZ.yer(g, x - a * .30, s * y * .9, k * .36, yo - .85, q => BZ.yaprak(q, CR.tu, CR.la)); BZ.yer(g, x + a * .30, s * y * .9, k * .36, yo + .85, q => BZ.yaprak(q, CR.tu, CR.la)); }
}
// Dört kenar ve köşe pençleri; d: dıştan pay, k: kuşak kalınlığı
function cerKusak(g, x, y, w, h, k) {
  g.fillStyle = CR.ze; g.fillRect(x, y, w, h); const c = k / 2, cift = v => Math.max(2, Math.round(v / (k * 1.5) / 4) * 4), nx = cift(w - 2 * k), ny = cift(h - 2 * k);
  for (const [X, Y, A, L, n] of [[x + k, y + c, 0, w - 2 * k, nx], [x + w - c, y + k, PI / 2, h - 2 * k, ny], [x + w - k, y + h - c, PI, w - 2 * k, nx], [x + c, y + h - k, -PI / 2, h - 2 * k, ny]]) { g.save(); g.translate(X, Y); g.rotate(A); cerSuyu(g, L, k, n); g.restore(); }
  for (const [X, Y] of [[x + c, y + c], [x + w - c, y + c], [x + w - c, y + h - c], [x + c, y + h - c]]) { BZ.yer(g, X, Y, k * .47, 0, q => BZ.penc(q, 8, CR.ko, CR.me, CR.ze)); BZ.yer(g, X, Y, k * .21, PI / 8, q => BZ.penc(q, 8, CR.ze, CR.me, CR.ko)); }
  g.strokeStyle = CR.ko; g.lineWidth = k * .06; g.strokeRect(x, y, w, h); g.strokeRect(x + k, y + k, w - 2 * k, h - 2 * k);
}
function cerYazi(g, s, x, y, boy, kal, renk, hiza, en) { let b = boy; do { g.font = `${kal} ${b}px Seyir,"Segoe UI",system-ui,sans-serif`; } while (g.measureText(s).width > en && (b -= 2) > 20); g.textAlign = hiza; g.textBaseline = 'alphabetic'; g.fillStyle = renk; g.fillText(s, x, y); }
// Pulun dişli kenarı: her kenarda eşit aralıklı yarım daireler
function cerDis(g, x, y, w, h, nx, ny, r) {
  const a = w / nx, b = h / ny; g.beginPath(); g.moveTo(x, y); for (let i = 0; i < nx; i++) { const c = x + (i + 1) * a; if (i < nx - 1) { g.lineTo(c - r, y); g.arc(c, y, r, PI, 0, true); } } g.lineTo(x + w, y); for (let i = 0; i < ny; i++) { const c = y + (i + 1) * b; if (i < ny - 1) { g.lineTo(x + w, c - r); g.arc(x + w, c, r, -PI / 2, PI / 2, true); } } g.lineTo(x + w, y + h); for (let i = nx - 1; i > 0; i--) { const c = x + i * a; g.lineTo(c + r, y + h); g.arc(c, y + h, r, 0, PI, true); } g.lineTo(x, y + h); for (let i = ny - 1; i > 0; i--) { const c = y + i * b; g.lineTo(x, c + r); g.arc(x, c, r, PI / 2, -PI / 2, true); } g.closePath();
}
// resim: null ise pencere boş (saydam) kalır, arkadaki canlı şehir görünür
function cerCiz(g, t, ad, resim) {
  if (t === 4) return hatKagit(g, ad, resim);
  const o = cerOlcu(t), { w, h } = o, [x, y, W, H] = o.p, alt = 'ziyaretrehberim.com', sehir = ad !== 'İstanbul', iki = (sehir ? 'İstanbul  ·  ' : '') + alt;
  if (t === 1) {
    g.fillStyle = CR.ka; g.fillRect(0, 0, w, h); cerKusak(g, 26, 26, w - 52, h - 52, 62); g.fillStyle = CR.ka; g.fillRect(90, 90, w - 180, h - 180); g.strokeStyle = CR.ko; g.lineWidth = 3; g.strokeRect(x - 5, y - 5, W + 10, H + 10);
    const yat = w > h, ty = y + H; if (yat) { cerYazi(g, ad, x + 4, ty + 92, 74, 700, CR.la, 'left', W - 560); if (sehir) cerYazi(g, 'İstanbul', w - x - 4, ty + 66, 34, 600, CR.me, 'right', 500); cerYazi(g, alt, w - x - 4, ty + (sehir ? 106 : 90), 28, 500, CR.so, 'right', 500); } else { cerYazi(g, ad, w / 2, ty + 88, 66, 700, CR.la, 'center', W - 40); cerYazi(g, iki, w / 2, ty + 142, 30, 500, CR.so, 'center', W); }
  } else if (t === 2) {
    g.fillStyle = '#123a6b'; g.fillRect(0, 0, w, h); g.save(); g.globalAlpha = .26; for (let j = 0; j < 9; j++) for (let i = 0; i < 7; i++) { const X = i * 200 + (j % 2) * 100, Y = j * 188; BZ.yer(g, X, Y, 44, 0, q => BZ.penc(q, 8, '#2f6fb0', '#8fc4d8', '#0c2c55')); BZ.yer(g, X + 100, Y + 24, 58, 0, q => BZ.lale(q, '#2f6fb0', '#0c2c55', '#4f8fc4')); } g.restore();
    g.save(); g.shadowColor = 'rgba(2,8,20,.55)'; g.shadowBlur = 40; g.shadowOffsetY = 14; g.fillStyle = CR.ka; cerDis(g, 90, 90, 1020, 1320, 20, 26, 15); g.fill(); g.restore(); g.strokeStyle = CR.ko; g.lineWidth = 3; g.strokeRect(134, 134, 932, 1232); g.lineWidth = 7; g.strokeRect(144, 144, 912, 1212); g.lineWidth = 3; g.strokeRect(x - 6, y - 6, W + 12, H + 12);
    cerYazi(g, ad, 178, y + H + 96, 66, 700, CR.la, 'left', 620); if (sehir) cerYazi(g, 'İSTANBUL', 180, y + H + 152, 34, 600, CR.me, 'left', 500); cerYazi(g, alt, 180, y + H + (sehir ? 204 : 152), 28, 500, CR.so, 'left', 600);
    g.save(); g.translate(944, y + H + 218); BZ.sap(g, [0, 0, -10, -60, -40, -80, -44, -108], CR.ye, 6); BZ.sap(g, [0, 0, 6, -70, 30, -90, 40, -92], CR.ye, 6); BZ.yer(g, -4, -8, 78, -.62, q => BZ.saz(q, CR.tu, CR.la, CR.ze)); BZ.yer(g, 6, -4, 66, .92, q => BZ.yaprak(q, CR.tu, CR.la)); BZ.yer(g, -44, -98, 84, -.12, q => BZ.lale(q, CR.me, CR.la, '#e2705c')); BZ.yer(g, 42, -84, 78, .30, q => BZ.karanfil(q, CR.ko, CR.la, CR.tu)); g.restore();
  } else {
    g.fillStyle = CR.ka; g.fillRect(0, H, w, h - H); g.fillStyle = CR.ze; g.fillRect(0, H, w, 74); g.save(); g.translate(0, H + 37); cerSuyu(g, w, 74, 12); g.restore(); g.fillStyle = CR.ko; g.fillRect(0, H, w, 5); g.fillRect(0, H + 70, w, 4);
    cerYazi(g, ad, w / 2, H + 180, 78, 700, CR.la, 'center', w - 120); cerYazi(g, iki, w / 2, H + 244, 34, 500, CR.so, 'center', w - 120);
  }
  if (resim) g.drawImage(resim.k, resim.x, resim.y, resim.w, resim.h, x, y, W, H); else g.clearRect(x, y, W, H);
}
// Kâğıdın ekrandaki yeri: panelin üstüne, panel yandaysa (yatay telefon) soluna sığan en büyük boy
function cerYer(t) { const o = cerOlcu(t), P = $(t === 4 ? 'hatP' : 'fotoP').getBoundingClientRect(), ay = 12, yan = P.top < innerHeight * .3 && P.left > innerWidth * .25, ew = (yan ? P.left : innerWidth) - 2 * ay, eh = Math.max(90, (yan ? innerHeight : P.top) - 2 * ay), s = Math.min(ew / o.w, eh / o.h); return { s, x: ay + (ew - o.w * s) / 2, y: ay + (eh - o.h * s) / 2, w: o.w * s, h: o.h * s, o }; }
// Ekran yerini (-1..1) çerçevenin penceresine göre yeniden yazar, büyütme oranını verir; çerçeve yoksa dokunmaz
function cerPay(v) { const q = O.foto && O.cer && CER.q; if (!q) return 1; const [x, y, w, h] = q.o.p, W = w * q.s, H = h * q.s; v.x = ((v.x * .5 + .5) * innerWidth - q.x - x * q.s) / W * 2 - 1; v.y = 1 - ((.5 - v.y * .5) * innerHeight - q.y - y * q.s) / H * 2; return innerHeight / H; }
// Pencerenin ortasına en yakın duran yerin adı kartın adı olur: büyük mekânlar, rehberin durakları ve anıtlar. Ortada tanınan bir yer yoksa kart İstanbul der
function cerAd(q) {
  if (O.cer === 4) { const m = HTR.yer; if (m) { for (const k of [.1, .5, .95]) { _hv.set(m.x, m.y - m.h * k, m.z).project(KAM); if (_hv.z < 1 && Math.abs(_hv.x) < 1.35 && Math.abs(_hv.y) < 1.25) return m.ad; } } /* seçilen yer, kare biraz kaydırılsa da adını korur */ q = { x: 0, y: 0, s: 1, o: { p: [0, 0, innerWidth, innerHeight] } }; } // hatırada tuval zaten kartın penceresidir
  const [px, py, pw, ph] = q.o.p, X0 = q.x + px * q.s, Y0 = q.y + py * q.s, W = pw * q.s, H = ph * q.s, P5 = KAM.projectionMatrix.elements[5]; let b = null, bp = .12;
  for (const L of [MEKAN, REHBER.ad, ANIT.ad, YAD.yk]) for (const m of L) {
    let en = 9; for (const k of [.2, .55, .9]) { _hv.set(m.x, m.y - m.h * k, m.z).project(KAM); if (_hv.z > 1 || _hv.z < -1) continue; const u = ((_hv.x * .5 + .5) * innerWidth - X0) / W * 2 - 1, v = ((-_hv.y * .5 + .5) * innerHeight - Y0) / H * 2 - 1; if (Math.abs(u) < .8 && Math.abs(v) < .9) en = Math.min(en, u * u * (W > H ? W / H : 1) + v * v); } if (en > 1) continue;
    const boy = m.h * P5 / 2 / -_hv.set(m.x, m.y - m.h * .5, m.z).applyMatrix4(KAM.matrixWorldInverse).z * innerHeight / H; if (boy < (O.cer === 4 && !(m.on >= 8) ? .1 : en < .02 ? .018 : .06) || !D.harita && ardinda(m, KAM.position)) continue;
    const p = (m.on ? .6 + m.on * .045 : .75) * Math.exp(-en * 7) * Math.min(1, .5 + boy * 2.5) * (O.cer === 4 ? 1 + 1.4 * sat(boy * 2) : 1); if (p > bp) { bp = p; b = m; }
  }
  return b ? b.ad : 'İstanbul';
}
function cerSec(t) {
  O.cer = t; CER.an = ''; for (const b of $$('#fC button')) b.setAttribute('aria-pressed', +b.dataset.c === t); const e = $('cer'); e.hidden = !t; document.body.toggleAttribute('data-cer', !!t); if (t) { CER.t = 0; cerceveAdim(); } else CER.q = null;
}
// Bakılan yer ekranın değil pencerenin ortasına gelsin diye görüntü kaydırılır
function cerKaydir(c) { const q = O.foto && O.cer && CER.q; if (!q) { if (c.view?.enabled) c.clearViewOffset(); return; } const [x, y, w, h] = q.o.p, k = clamp(Math.min(innerWidth / w, innerHeight / h) / q.s, 1, 1.45); /* pencere küçüktür: kadraj daralmasın diye mercek biraz açılır */ c.fov = 2 / RAD * Math.atan(Math.tan(c.fov * RAD / 2) * k); c.setViewOffset(innerWidth, innerHeight, innerWidth / 2 - q.x - (x + w / 2) * q.s, innerHeight / 2 - q.y - (y + h / 2) * q.s, innerWidth, innerHeight); }
function cerceveAdim() {
  if (!O.foto || !O.cer || --CER.t > 0) return; CER.t = 14; const q = CER.q = cerYer(O.cer), ad = cerAd(q), dp = Math.min(2, devicePixelRatio || 1), an = [O.cer, ad, q.w | 0, q.h | 0, q.x | 0, q.y | 0, dp, ...(O.cer === 4 ? [HTR.not, U.uGece.value > .45] : [])].join(); if (an === CER.an) return; CER.an = an; CER.ad = ad; if (O.cer === 4) hatPencere();
  const e = $('cer'), g = (CER.cv = e).getContext('2d'); e.width = Math.round(q.w * dp); e.height = Math.round(q.h * dp); Object.assign(e.style, { left: q.x + 'px', top: q.y + 'px', width: q.w + 'px', height: q.h + 'px' }); g.setTransform(q.s * dp, 0, 0, q.s * dp, 0, 0); cerCiz(g, O.cer, ad, null); e.setAttribute('aria-label', `${['', 'Kartpostal', 'Pul', 'Hikâye', 'Hatıra kartpostalı'][O.cer]} çerçevesi: ${ad}`);
}
// Kaydedilecek kâğıt: çerçeve yoksa karenin kendisi
function cerKagit(cv) {
  if (!O.cer) return cv; const q = cerYer(O.cer), o = q.o, k = cv.width / innerWidth, [x, y, w, h] = o.p, e = document.createElement('canvas'); e.width = o.w; e.height = o.h; const g = e.getContext('2d'); g.imageSmoothingQuality = 'high'; cerCiz(g, O.cer, CER.ad || 'İstanbul', { k: cv, x: (q.x + x * q.s) * k, y: (q.y + y * q.s) * k, w: w * q.s * k, h: h * q.s * k }); return e;
}
const PAYLAS = (() => { try { return !!(TEL && navigator.canShare?.({ files: [new File([new Blob(['a'])], 'a.png', { type: 'image/png' })] })); } catch (e) { return false; } })();
function fotoVer(cv, pay) {
  const ad = 'seyr-i-istanbul' + ['', '-kartpostal', '-pul', '-hikaye'][O.cer || 0] + '.png'; cerKagit(cv).toBlob(b => {
    const indir = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = ad; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
    if (!pay) return indir(); navigator.share({ files: [new File([b], ad, { type: 'image/png' })] }).catch(e => { if (e.name !== 'AbortError') indir(); }); // vazgeçilirse bir şey inmez
  }, 'image/png');
}
function cerceveKur() { for (const b of $$('#fC button')) b.onclick = () => cerSec(+b.dataset.c); $('fS').hidden = !PAYLAS; $('fS').onclick = () => { O.kaydet = 2; }; }
