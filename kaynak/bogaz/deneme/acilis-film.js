// Seyr-i açılışındaki filmin denemesi, gerçek tıklama ve tuşla: node acilis-film.js SİTE [tel] [resim klasörü]. SİTE sitenin kökü olmalı; yerelde sunucu "Range" isteğini yanıtlamalı (python http.server yanıtlamaz)
const { chromium } = require('playwright'), [, , site, ...ek] = process.argv, tel = ek.includes('tel'), kls = ek.find(e => e !== 'tel'), F = require('../../../site/film.json'); let kaldi = 0;
const de = (ad, ok, x) => { if (!ok) kaldi++; console.log(ok ? 'GEÇTİ' : 'KALDI', ad, x === undefined ? '' : JSON.stringify(x)); }, hata = [];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), boy = tel ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } : { viewport: { width: 1440, height: 900 } };
  const dene = async (ad, yol, is, ayar = {}) => {
    const c = await b.newContext({ ...boy, ...ayar }), p = await c.newPage(); p.setDefaultTimeout(150000); p.on('pageerror', e => hata.push(ad + ': ' + e.message));
    await p.addInitScript(() => { for (const k of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced']) WebGL2RenderingContext.prototype[k] = () => {}; try { for (const [k, v] of [['kalite', '0'], ['goruntu', 'akici'], ['ders', '1'], ['yine', '1']]) localStorage.setItem('zr.bogaz.' + k, v); } catch (e) {} });
    const ac = async () => { await p.goto(site.replace(/\/$/, '') + yol); return /seyr/.test(yol) ? await (await p.waitForSelector('.salon iframe')).contentFrame() : p; }; let f = await ac();
    const film = () => f.waitForSelector('#film.ac'), giris = () => f.waitForFunction(() => document.body.classList.contains('giris')), v = () => f.evaluate(() => { const v = document.querySelector('#film video'); return v && { t: v.currentTime, d: v.src.split('/').pop(), p: v.paused, w: v.videoWidth, h: v.videoHeight }; });
    try { await is({ p, ac: async () => { f = await ac(); }, film, giris, v, f: () => f, cek: async a => { if (kls) await p.screenshot({ path: `${kls}/${tel ? 'tel' : 'bil'}-${a}.png` }); } }); } catch (e) { de(ad + ': ' + e.message.split('\n')[0], false); } await c.close();
  };
  await Promise.all([
    dene('baştan sona', tel ? '/bogaz/' : '/seyr-i-istanbul/', async ({ p, film, giris, v, f, cek, ac }) => {
      await film(); await p.waitForTimeout(1500); let a = await v(); de('film martıdan sonra kendiliğinden başlar', a && !a.p && a.t > F.iki[0] && a.t < F.iki[0] + 6, a); de('film doğru kadrajda', tel ? a.h > a.w : a.w > a.h, [a.w, a.h]);
      const k = await f().evaluate(() => { const r = document.querySelector('#film').getBoundingClientRect(), D = [...document.querySelectorAll('#film button')].map(b => { const q = b.getBoundingClientRect(); return [b.textContent, q.width, q.height, q.right <= innerWidth && q.bottom <= innerHeight && q.left >= 0]; }); return { tam: r.width === innerWidth && r.height === innerHeight, D }; }); de('ekranı kaplar, iki düğmesi ekranda', k.tam && k.D.length === 2 && k.D.every(d => d[3] && d[2] >= 44), k.D); await cek('film');
      await f().click('#film .ses'); await p.waitForTimeout(900); de('Sesi aç çalar', await f().evaluate(() => document.querySelector('#film .ses').textContent) === 'Sesi kapat'); await f().click('#film .ses');
      await f().evaluate(s => { document.querySelector('#film video').currentTime = s; }, F.iki[1] - 2); await giris(); await p.waitForTimeout(900); de('film bitince başlangıç ekranı açılır', !await v() && await f().evaluate(() => !!document.querySelector('#gBasla')?.getBoundingClientRect().width)); await cek('giris');
      await ac(); await giris(); de('aynı oturumda ikinci kez çıkmaz', await f().evaluate(() => sessionStorage.getItem('zr.film') === '1' && !document.querySelector('#film')));
    }),
    dene('bağlantı', '/bogaz/?gezi=r1', async ({ p, f }) => { await f().waitForFunction(() => !document.body.classList.contains('yukle')); await p.waitForTimeout(500); de('bağlantıyla gelene film çıkmaz', await f().evaluate(() => !document.querySelector('#film') && !sessionStorage.getItem('zr.film'))); }),
    dene('az hareket', '/bogaz/', async ({ f, giris }) => { await giris(); de('hareketi azaltana film çıkmaz', await f().evaluate(() => !document.querySelector('#film') && !sessionStorage.getItem('zr.film'))); }, { reducedMotion: 'reduce' }),
  ]);
  // süre ölçülür: öteki sayfalar yüklenirken değil, tek başına
  await dene('geç', '/bogaz/', async ({ p, film, giris, v, f }) => { await film(); if (tel) await f().tap('#film .gec'); else await p.keyboard.press('Escape'); const t = Date.now(); await giris(); de(tel ? 'Geç düğmesi filmi kapatır' : 'Esc filmi kapatır', Date.now() - t < 1500, Date.now() - t); await p.waitForTimeout(700); de('film sayfadan kalkar', !await v()); await f().click('#gBasla'); await p.waitForTimeout(800); de('gezi başlar', await f().evaluate(() => !document.body.classList.contains('giris'))); });
  de('sayfada hata yok', !hata.length, hata); console.log(kaldi ? kaldi + ' KALDI' : 'HEPSİ GEÇTİ'); await b.close(); process.exit(kaldi ? 1 : 0);
})();
