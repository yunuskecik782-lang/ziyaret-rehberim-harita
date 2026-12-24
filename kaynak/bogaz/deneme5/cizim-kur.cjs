// Çizim testi sayfasını kurar: node kaynak/bogaz/deneme5/cizim-kur.cjs <deneme sayfasının adresi, ?w=1 ile> <çıktı.html>
// Fatih'in ortasındaki yaklaşık 8.000 binanın tabanı ve kat sayısı, çalışan geziden alınıp cizim.html'deki @@BINA@@ yerine yazılır.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => {
  const [, , adres, cikti] = process.argv, b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 640, height: 360 } });
  await p.goto(adres, { waitUntil: 'domcontentloaded' }); await p.waitForFunction(() => window.__hazir === true, null, { timeout: 100000 });
  const [n, s] = await p.evaluate(() => {
    const B = window.__seyir.BINA[0], M = window.__den.yurMerkez(), L = []; for (let i = 0; i < B.n; i++) { const x = B.x[i] - M.x, z = B.z[i] - M.z, u = Math.max(Math.abs(x), Math.abs(z)); if (u < 556 && B.kat[i] < 128) L.push([u, i, x, z]); }
    L.sort((a, b) => a[0] - b[0]); const V = []; let n = 0; for (const [, i, x, z] of L) { if (n >= 8000) break; const o = B.po[B.ilk[i]], m = B.pn[B.ilk[i]]; if (m < 3) continue; const c = Math.cos(B.aci[i]), s = Math.sin(B.aci[i]); V.push(m, B.kat[i], 0); for (let j = 0; j < m; j++) { const u = B.k[o + j * 2] / 4, v = B.k[o + j * 2 + 1] / 4; V.push(Math.round((x + u * c - v * s) * 8), Math.round((z + u * s + v * c) * 8)); } n++; }
    const b = new Uint8Array(new Int16Array(V).buffer); let t = ''; for (let i = 0; i < b.length; i += 8192) t += String.fromCharCode(...b.subarray(i, i + 8192)); return [n, btoa(t)];
  });
  await b.close(); fs.writeFileSync(cikti, fs.readFileSync(path.join(__dirname, 'cizim.html'), 'utf8').replace('@@BINA@@', s)); console.log(n, 'bina', Math.round(s.length / 1024), 'KB');
})().catch(e => { console.error(e); process.exit(1); });
