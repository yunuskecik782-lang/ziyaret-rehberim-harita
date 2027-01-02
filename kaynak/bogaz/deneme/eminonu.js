// Eminönü rıhtımı: node eminonu.js ADRES/bogaz/ [tel]. Şehrin çizimi boşa alınır, yarım dakikada biter
// Denenen: hiçbir parça araç yoluna taşmaz; vapur seferi gemiyi yerinden oynatmadan başlar ve biter; bağlı teknelere gelen kuş gövdenin içinde kalmaz; kıyı insanları sınırına takılmaz
const { chromium } = require('playwright'), [adres = 'http://localhost:8095/bogaz/', tel] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), H = []; let kotu = 0;
  const p = await (await b.newContext({ serviceWorkers: 'block', viewport: tel ? { width: 390, height: 844 } : { width: 640, height: 360 } })).newPage(); p.on('pageerror', e => H.push(e.message));
  const son = (ad, iyi, v) => { if (!iyi) kotu++; console.log(iyi ? 'GEÇTİ' : 'KALDI', ad, v === undefined ? '' : JSON.stringify(v)); };
  await p.addInitScript(() => { for (const k of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced']) WebGL2RenderingContext.prototype[k] = () => {}; });
  await p.goto(adres + '?w=1&q=' + (tel ? 0 : 1)); await p.waitForFunction(() => window.__hazir === true, null, { timeout: 60000 });

  const yol = await p.evaluate(() => { const { EMN_V, EMN_S, yolda, Grid: G } = __seyir, L = []; for (const [t, x, z, r, a] of [...EMN_V, ...EMN_S]) { const k = { s: [a.w, a.d], o: [a.w, a.d], c: [(a.n || 0) * 3.45, 4.9], 8: [(a.r || 0) * 1.56, (a.r || 0) * 1.56], k: [a.w, a.w], m: [2.4, 1.7], b: [a.w, a.d], a: [a.w, a.d] }[t]; if (!k) continue; const c = Math.cos(r), s = Math.sin(r); let y = 0; for (let i = 0; i <= 12; i++) for (let j = 0; j <= 12; j++) { const u = (i / 12 - .5) * k[0], v = (j / 12 - .5) * k[1]; if (yolda(x + (u * c + v * s) * .62 - G.x0, z + (-u * s + v * c) * .62 - G.z0, 0) >= 0) y++; } if (y > 5) L.push([t, x, z, Math.round(y / 1.69) + '%']); } return L; });
  son('hiçbir parça araç yoluna taşmaz', !yol.length, yol);

  const s = await p.evaluate(() => { const S = __seyir, { EMN, GEMI } = S, say = () => EMN.c.filter(c => c[4] > 0).length, L = { once: say() }; S.ciz(1 / 60, GEMI.p); L.once = say(); const oyna = n => { let en = 0; for (let i = 0; i < n; i++) { const x = GEMI.p.x, z = GEMI.p.z; S.adim(1 / 60); en = Math.max(en, Math.hypot(GEMI.p.x - x, GEMI.p.z - z)); S.ciz(1 / 60, GEMI.p); } return +en.toFixed(2); }; S.seferAc('vapur'); L.bas = oyna(20); L.sefer = say(); L.gizli = EMN.fer.K.uz.position.y < -100; S.seferKapat(); L.son = oyna(20); L.yaninda = say(); GEMI.koy(-1300, -400, 0, 0); oyna(2); L.uzakta = say(); L.geri = EMN.fer.K.uz.position.y === 0; return L; });
  son('sefer başlarken gemi yerinden oynamaz', s.bas < .5, s.bas); son('sefer boyunca çakışan tekneler yoktur', s.once > 0 && !s.sefer && s.gizli, [s.once, s.sefer]); son('sefer bitince gemi sıçramaz', s.son < .5 && !s.yaninda, [s.son, s.yaninda]); son('gemi uzaklaşınca tekneler geri gelir', s.uzakta === s.once && s.geri, s.uzakta);

  const k = await p.evaluate(() => { const D = __seyir.MARTI, o = {}; let t0 = 7; const r = () => (t0 = t0 * 16807 % 2147483647) / 2147483647; for (const [ad, X, Z] of [['vapur', -1554.1, 191.6], ['arabalı vapur', -1398.4, 290.2], ['motor', -1422.3, 275.6]]) { o[ad] = 0; for (let i = 0; i < 60; i++) { const a = r() * 6.283, d = 18 + r() * 10; D.koy(X + Math.sin(a) * d, 13 + r() * 4, Z + Math.cos(a) * d, a); D.hiz = 11; let x = 0, z = 0; for (let j = 0; j < 270; j++) { if (j === 180) { x = D.p.x; z = D.p.z; } D.adim(1 / 30, { x: 0, y: j < 45 ? -.5 : 0, in: 0, hz: 0, g: 0 }); } if (Math.hypot(D.p.x - x, D.p.z - z) < 6 && Math.hypot(D.p.x - X, D.p.z - Z) < 32) o[ad]++; } } return o; });
  son('kuş bağlı teknede takılıp kalmaz (60’ar yaklaşma, son 3 saniyede yol alır)', !Object.values(k).some(Boolean), k);

  const e = await p.evaluate(() => { const S = __seyir, { EMN } = S, y = () => [S.O.eski, EMN.ana.K.uz.position.y, EMN.fer.K.uz.position.y], oyna = n => { for (let i = 0; i < n; i++) { S.adim(1 / 10); S.ciz(1 / 10, S.BAKAN); } }; S.modSec('marti'); S.tarihAc(S.KONULAR.galata, 0); oyna(30); const a = y(); S.tarihKapat(true); oyna(3); return [a, y()]; });
  son('geçmiş dönemde bugünün iskelesi görünmez, sonra geri gelir', e[0][0] && e[0][1] < -100 && e[0][2] < -100 && !e[1][0] && !e[1][1] && !e[1][2], e);

  // Kıyı insanları telefonda kurulmaz; en kalabalık hâli yüksek ayardadır
  if (tel) console.log('ATLANDI kıyı insanları (telefonda yok)'); else { await p.goto(adres + '?w=1&q=2'); await p.waitForFunction(() => window.__hazir === true, null, { timeout: 60000 }); const n = await p.evaluate(() => { const S = __seyir, L = []; for (const [x, y, z] of [[-1540, 20, 230], [-1690, 30, 110], [-1500, 12, 225], [-1560, 25, 60]]) { S.BAKAN.set(x, y, z); S.SAH.ax = 1e9; S.sahilAdim(); const m = S.SAH.k[1].geometry; L.push([m.instanceCount, m.attributes.iA.count]); } return L; }); son('kıyı insanları sınırına takılmaz', n.every(([a, c]) => a < c), n); }
  son('sayfada hata yok', !H.length, H); console.log(kotu ? kotu + ' KALDI' : 'HEPSİ GEÇTİ'); await b.close(); process.exit(kotu ? 1 : 0);
})();
