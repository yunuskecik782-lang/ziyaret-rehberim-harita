/* Karekod üretici (QR, bayt kipi, L düzeyi, 1-20. sürümler). Kendi kodumuz: bağlantı hiçbir sunucuya gönderilmez, resim tarayıcıda çizilir.
   ZR_QR(metin) → SVG metni; metin sığmazsa null. */
globalThis.ZR_QR = (() => {
  "use strict";
  const DUZ = [7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28], BLOK = [1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8];
  const EXP = [], LOG = []; for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; }
  const carp = (a, b) => (a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0);
  function kalan(veri, n) {
    let u = [1]; for (let i = 0; i < n; i++) { const y = new Array(u.length + 1).fill(0); u.forEach((c, j) => { y[j] ^= c; y[j + 1] ^= carp(c, EXP[i]); }); u = y; }
    const r = veri.concat(new Array(n).fill(0));
    for (let i = 0; i < veri.length; i++) { const c = r[i]; if (c) for (let j = 0; j <= n; j++) r[i + j] ^= carp(u[j], c); }
    return r.slice(veri.length);
  }
  const hizaYer = (v) => { if (v === 1) return []; const n = Math.floor(v / 7) + 2, ad = Math.floor((v * 8 + n * 3 + 5) / (n * 4 - 4)) * 2, r = [6]; for (let p = v * 4 + 10; r.length < n; p -= ad) r.splice(1, 0, p); return r; };
  const hamSay = (v) => { let r = (16 * v + 128) * v + 64; if (v >= 2) { const n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; } return r >> 3; };
  const MASKE = [(x, y) => (x + y) % 2, (x, y) => y % 2, (x) => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2, (x, y) => ((x * y) % 2) + ((x * y) % 3), (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2];
  function kur(metin) {
    const b = [...new TextEncoder().encode(metin)]; let v = 1, sig = 0;
    for (; v <= 20; v++) { sig = hamSay(v) - DUZ[v - 1] * BLOK[v - 1]; if (b.length + (v < 10 ? 2 : 3) <= sig) break; }
    if (v > 20) return null;
    const bit = [], ekle = (x, n) => { for (let i = n - 1; i >= 0; i--) bit.push((x >> i) & 1); };
    ekle(4, 4); ekle(b.length, v < 10 ? 8 : 16); b.forEach((x) => ekle(x, 8)); ekle(0, Math.min(4, sig * 8 - bit.length)); while (bit.length % 8) bit.push(0);
    const veri = []; for (let i = 0; i < bit.length; i += 8) veri.push(parseInt(bit.slice(i, i + 8).join(""), 2));
    for (let d = 0xec; veri.length < sig; d ^= 0xec ^ 0x11) veri.push(d);
    const nb = BLOK[v - 1], ne = DUZ[v - 1], ham = hamSay(v), kisa = nb - (ham % nb), kb = Math.floor(ham / nb) - ne, D = [], E = [];
    for (let i = 0, k = 0; i < nb; i++) { const d = veri.slice(k, k + kb + (i < kisa ? 0 : 1)); k += d.length; D.push(d); E.push(kalan(d, ne)); }
    const son = []; for (let i = 0; i <= kb; i++) for (const d of D) if (i < d.length) son.push(d[i]); for (let i = 0; i < ne; i++) for (const e of E) son.push(e[i]);
    const N = v * 4 + 17, M = Array.from({ length: N }, () => new Array(N).fill(0)), F = Array.from({ length: N }, () => new Array(N).fill(false));
    const koy = (x, y, d) => { if (x >= 0 && y >= 0 && x < N && y < N) { M[y][x] = d ? 1 : 0; F[y][x] = true; } };
    for (let i = 0; i < N; i++) { koy(6, i, i % 2 === 0); koy(i, 6, i % 2 === 0); }
    for (const [cx, cy] of [[3, 3], [N - 4, 3], [3, N - 4]]) for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const r = Math.max(Math.abs(dx), Math.abs(dy)); koy(cx + dx, cy + dy, r !== 2 && r !== 4); }
    const h = hizaYer(v), l = h.length; h.forEach((x, i) => h.forEach((y, j) => { if ((!i && !j) || (!i && j === l - 1) || (i === l - 1 && !j)) return; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) koy(x + dx, y + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }));
    const bicim = (m) => { const d = (1 << 3) | m; let r = d; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >> 9) * 0x537); const q = ((d << 10) | r) ^ 0x5412, b1 = (i) => (q >> i) & 1;
      for (let i = 0; i <= 5; i++) koy(8, i, b1(i)); koy(8, 7, b1(6)); koy(8, 8, b1(7)); koy(7, 8, b1(8)); for (let i = 9; i < 15; i++) koy(14 - i, 8, b1(i));
      for (let i = 0; i < 8; i++) koy(N - 1 - i, 8, b1(i)); for (let i = 8; i < 15; i++) koy(8, N - 15 + i, b1(i)); koy(8, N - 8, 1); };
    bicim(0);
    if (v >= 7) { let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >> 11) * 0x1f25); const q = (v << 12) | r; for (let i = 0; i < 18; i++) { const a = N - 11 + (i % 3), c = Math.floor(i / 3); koy(a, c, (q >> i) & 1); koy(c, a, (q >> i) & 1); } }
    let i = 0;
    for (let sag = N - 1; sag >= 1; sag -= 2) { if (sag === 6) sag = 5; for (let k = 0; k < N; k++) for (let j = 0; j < 2; j++) { const x = sag - j, y = ((sag + 1) & 2) === 0 ? N - 1 - k : k; if (!F[y][x] && i < son.length * 8) { M[y][x] = (son[i >> 3] >> (7 - (i & 7))) & 1; i++; } } }
    const uygula = (m) => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!F[y][x] && MASKE[m](x, y) === 0) M[y][x] ^= 1; };
    // Ceza puanı: uzun tek renk şeritler ve 2×2 bloklar. En düşük puanlı maske okunması en kolay olandır.
    const ceza = () => { let p = 0; for (let y = 0; y < N; y++) for (const al of [(x) => M[y][x], (x) => M[x][y]]) { let s = 0, o = -1; for (let x = 0; x < N; x++) { const c = al(x); s = c === o ? s + 1 : 1; o = c; if (s === 5) p += 3; else if (s > 5) p++; } } for (let y = 1; y < N; y++) for (let x = 1; x < N; x++) if (M[y][x] === M[y - 1][x] && M[y][x] === M[y][x - 1] && M[y][x] === M[y - 1][x - 1]) p += 3; return p; };
    let en = 0, ep = Infinity; for (let m = 0; m < 8; m++) { uygula(m); bicim(m); const p = ceza(); if (p < ep) { ep = p; en = m; } uygula(m); }
    uygula(en); bicim(en); return M;
  }
  return (metin) => { const M = kur(metin); if (!M) return null; const n = M.length + 8; return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" role="img" aria-label="Rotanın karekodu"><path fill="#fff" d="M0 0h${n}v${n}H0z"/><path fill="#0F2A4F" d="${M.map((r, y) => r.map((c, x) => (c ? `M${x + 4} ${y + 4}h1v1h-1z` : "")).join("")).join("")}"/></svg>`; };
})();
