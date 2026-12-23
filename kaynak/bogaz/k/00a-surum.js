// ─────────────────────────────────────────────────────────────
//  SÜRÜM: sayfa ile bu dosya aynı kurulumdan mı?
//  Tarayıcı eski /bogaz/ sayfasını 10 dakika saklar; yeni yayından hemen sonra eski sayfa yeni kodla buluşabilir.
//  Uymuyorsa saklanan kopyalar atılır ve sayfa yeni bir adresle (?t=) açılır. Damgayı yap.py koyar.
// ─────────────────────────────────────────────────────────────
const SURUM = '@@SURUM@@';
if (window.SEYIR_SURUM !== SURUM) {
  const a = new URL(location.href), n = +a.searchParams.get('t') || 0, y = document.getElementById('yukT'), kod = document.currentScript?.src;
  if (n < 6) {
    if (y) y.textContent = n ? 'Yeni sürüm hazırlanıyor, birazdan açılacak' : 'Yeni sürüm açılıyor';
    (async () => {
      try { for (const ad of await caches.keys()) { const c = await caches.open(ad); for (const k of await c.keys()) if (new URL(k.url).pathname.startsWith('/bogaz/')) await c.delete(k); } } catch (e) {}
      await Promise.allSettled([location.pathname, kod].filter(Boolean).map(u => fetch(u, { cache: 'reload' })));
      if (n) await new Promise(r => setTimeout(r, 10000));
      a.searchParams.set('t', n + 1); location.replace(a);
    })();
    return;
  }
}
if (/[?&]t=/.test(location.search)) try { const a = new URL(location.href); a.searchParams.delete('t'); history.replaceState(history.state, '', a); } catch (e) {}
