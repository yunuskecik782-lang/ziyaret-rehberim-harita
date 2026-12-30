// Gerçek pencere ve gerçek tuşla Esc, tam ekran, M ve N denemesi: node esc.js ADRES 0|1 (1: Seyr-i sayfasındaki çerçeve)
const { chromium } = require('playwright'), { execFileSync } = require('child_process');
const [, , adres, dis] = process.argv, env = { ...process.env, DISPLAY: ':' + (process.env.EKR || 77) }, cerceve = dis === '1';
const xd = (...a) => execFileSync('xdotool', a, { env });
let kaldi = 0;
(async () => {
  const b = await chromium.launch({ headless: false, env, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--window-size=' + (cerceve ? '1100,700' : '640,420'), '--window-position=0,0'] });
  const p = await (await b.newContext({ viewport: null })).newPage(), hata = [];
  p.on('pageerror', e => hata.push(e.message)); p.on('console', m => m.type() === 'error' && hata.push(m.text()));
  if (process.env.KILITSIZ) await p.addInitScript(() => { delete Navigator.prototype.keyboard; });
  await p.addInitScript(fare => {
    for (const k of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced']) WebGL2RenderingContext.prototype[k] = () => {};
    try { for (const [k, v] of [['kalite', '0'], ['goruntu', 'akici'], ['ders', '1'], ['yine', '1'], ...(fare ? [['kilit', '1']] : [])]) localStorage.setItem('zr.bogaz.' + k, v); } catch (e) {}
  }, !!process.env.FARE);
  await p.goto(adres);
  const f = cerceve ? await (await p.waitForSelector('.salon iframe', { timeout: 60000 })).contentFrame() : p;
  await f.waitForFunction(() => window.__hazir || document.body.className.includes('giris'), null, { timeout: 240000 });
  const bak = async (ad, bek) => {
    await p.waitForTimeout(900);
    const d = await f.evaluate(() => { let ust = null; try { ust = parent.document.fullscreenElement; } catch (e) {} const c = document.body.classList; return { tam: !!(document.fullscreenElement || ust), menu: c.contains('dur'), harita: c.contains('hrt') }; });
    const iyi = Object.entries(bek).every(([k, v]) => d[k] === v); if (!iyi) kaldi++; console.log(iyi ? 'GEÇTİ' : 'KALDI', ad, JSON.stringify(d));
  };
  const tus = async (k, ad, bek) => { xd('key', k); await bak(ad, bek); };
  if (cerceve) await p.click('.salon-tam'); else { xd('mousemove', '320', '300'); await f.evaluate(() => window.focus()); }
  await f.click('#gBasla'); await p.waitForTimeout(1500);
  if (!cerceve) xd('key', 'f');
  await bak('tam ekran açıldı', { tam: true, menu: false });
  if (process.env.FARE) { xd('mousemove', '320', '250', 'click', '1'); await p.waitForTimeout(900); }
  await tus('Escape', '1. Esc: menü', { tam: !process.env.KILITSIZ, menu: true });
  if (!process.env.KILITSIZ) await tus('Escape', '2. Esc: tam ekrandan çıkar, menü kalır', { tam: false, menu: true });
  await tus('Escape', 'sonraki Esc: geziye döner', { tam: false, menu: false });
  await tus('m', 'M haritayı açar', { harita: true }); await tus('m', 'M haritayı kapatır', { harita: false, menu: false });
  await tus('m', 'M yeniden açar', { harita: true }); await tus('Escape', 'Esc haritayı kapatır', { harita: false, menu: false });
  await tus('Escape', 'Esc menüyü açar', { menu: true }); await tus('m', 'menüdeyken M haritayı açar', { harita: true }); await tus('Escape', 'Esc haritayı kapatır', { harita: false });
  xd('key', 'n'); await p.waitForTimeout(600); const ses = await f.evaluate(() => document.getElementById('altyazi').textContent); if (!/Ses/.test(ses)) kaldi++; console.log(/Ses/.test(ses) ? 'GEÇTİ' : 'KALDI', 'N ses:', ses);
  if (hata.length) kaldi++; console.log('hata:', hata.join(' | ') || 'yok'); await b.close(); console.log(kaldi ? 'KALDI ' + kaldi : 'HEPSİ GEÇTİ'); process.exit(kaldi ? 1 : 0);
})().catch(e => { console.log('KALDI', e.message); process.exit(1); });
