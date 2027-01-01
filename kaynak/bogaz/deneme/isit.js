// Ekran kartı hazırlığı (22zj-isit.js) gerçekten çiziliyor mu? Her çizimden sonra WebGL hatası sorulur.
// kullanım: NODE_PATH=$(npm root -g) node isit.js http://127.0.0.1:8095/bogaz/ [kalite 0-3] [tel]
const { chromium } = require('playwright'), [, , ADRES, q = '1', tel] = process.argv; let kotu = 0;
const bak = (ad, v, ek = '') => { if (!v) kotu++; console.log(v ? 'GEÇTİ' : 'KALDI', ad, ek); };
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await (await b.newContext(tel ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : { viewport: { width: 480, height: 300 } })).newPage(), H = []; p.setDefaultTimeout(100000);
  p.on('pageerror', e => H.push(e.message)); p.on('console', m => /error|warn/.test(m.type()) && /GL_|INVALID|Hazırlık atlandı|hazırlığı atlandı/.test(m.text()) && !/Performance/.test(m.text()) && H.push(m.text().slice(0, 200)));
  await p.addInitScript(() => { try { localStorage.setItem('zr.bogaz.yine', '1'); localStorage.setItem('zr.bogaz.ders', '1'); sessionStorage.setItem('zr.film', '1'); } catch (e) {}
    const P = WebGL2RenderingContext.prototype, G = window.__G = { kucuk: [0, 0], oteki: [0, 0], ad: {} }, V = P.viewport; let vp = [0, 0, 0, 0]; P.viewport = function (...a) { vp = a; V.apply(this, a); };
    for (const k of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced']) { const f = P[k]; P[k] = function (...a) { this.getError(); f.apply(this, a); const e = this.getError(), d = vp[2] === 4 && vp[3] === 4 ? G.kucuk : G.oteki; d[e ? 1 : 0]++; if (e) G.ad[e] = (G.ad[e] || 0) + 1; }; } });
  await p.goto(ADRES + '?w=1&q=' + q); await p.waitForFunction(() => window.__hazir === true); const a = await p.evaluate(() => ({ G: __G, ilk: __seyir.ISIT.on, sn: Math.round(__seyir.ISIT.sn), top: __seyir.ISIT.top, kal: __seyir.ISIT.L.length }));
  bak('açılışta hazırlık yapılır', a.ilk > 5, JSON.stringify(a)); bak('hazırlık çizimlerinin hiçbiri geri çevrilmez', a.G.kucuk[1] === 0 && a.G.kucuk[0] >= a.ilk, JSON.stringify(a.G.kucuk)); bak('gerçek karelerde çizim hatası yok', a.G.oteki[1] === 0, JSON.stringify(a.G.oteki));
  const s = await p.evaluate(async () => { const t = performance.now(), n = __seyir.ISIT.L.length; while (__seyir.ISIT.L.length && performance.now() - t < 25000) await new Promise(r => setTimeout(r, 300)); return { once: n, kal: __seyir.ISIT.L.length, kucuk: __G.kucuk, n: __seyir.ISIT.n }; });
  bak('kalanlar arkada sürer', s.kal < s.once || !s.once, JSON.stringify(s)); bak('arkadaki çizimler de geri çevrilmez', s.kucuk[1] === 0); bak('sayfada hata yok', !H.length, H.slice(0, 3).join(' | ')); await b.close(); console.log(kotu ? kotu + ' KALDI' : 'HEPSİ GEÇTİ'); process.exit(kotu ? 1 : 0);
})().catch(e => { console.log('ÇÖKTÜ', e.message.slice(0, 400)); process.exit(1); });
