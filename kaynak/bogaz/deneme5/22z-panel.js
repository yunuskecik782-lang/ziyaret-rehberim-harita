// ─────────────────────────────────────────────────────────────
//  DENEME SAYFASI: denemeleri açan küçük kutu. Yalnızca --ek ile kurulan özel sayfada bulunur, siteye girmez.
// ─────────────────────────────────────────────────────────────
function denYaz() {
  const e = $('den5'); if (!e) return; const a = Y53.on; $('d5T').textContent = a ? (e.classList.contains('kucuk') ? '1453, ' + Y53_YER[Y53.i ?? 0].ad : '1453 baharı') : 'Denemeler'; for (const b of $$('#d5S button')) b.setAttribute('aria-pressed', +b.dataset.d === (a ? 1 : 0)); $('d5Y').hidden = $('d5N').hidden = !a; $('d5B').hidden = a;
  const k = !!BRL.k; $('d5A').setAttribute('aria-pressed', k); $('d5A').textContent = k ? 'Birlikte geziyi kapat' : 'Birlikte gezi'; $('d5L').hidden = !k && !BRL.yok; $('d5L').textContent = BRL.yok ? 'Bu tarayıcı iki pencereyi birbirine bağlayamıyor.' : BRL.s ? 'Arkadaşınız şehrin üstünde.' : 'Bu sayfayı yan yana ikinci bir pencerede açın ve orada da bu düğmeye basın.'; $('d5Z').hidden = !BRL.s;
  const q = Y53_YER[Y53.i ?? 0]; $('d5M').textContent = a ? q.m : 'Üç deneme: şehrin 1453 baharındaki hâli, Fatih Camii’nde yürüyüş ve iki kişilik gezi.'; for (const [i, b] of [...$('d5Y').children].entries()) b.setAttribute('aria-pressed', i === (Y53.i ?? 0));
}
{
  const e = document.createElement('section'); e.id = 'den5'; e.className = 'oyun arac kutu'; e.setAttribute('aria-label', 'Denemeler');
  e.innerHTML = '<header><b id="d5T"></b><button id="d5K" aria-label="Kutuyu küçült" aria-expanded="true">–</button></header><div id="d5G"><div id="d5S" class="dilim" role="group" aria-label="Zaman"><button data-d="0">Bugün</button><button data-d="1">1453</button></div><div id="d5Y" role="group" aria-label="Yerler"></div><p id="d5M" aria-live="polite"></p><small id="d5N">Bu görünüm temsilîdir; tarihçi onayından geçmedi. Kaynak: </small><button id="d5B">Fatih Camii’nde yürü</button><button id="d5A" aria-pressed="false"></button><p id="d5L" aria-live="polite"></p><button id="d5Z">Arkadaşınızın yanına uçun</button></div>'; document.body.append(e);
  Y53_YER.forEach((q, i) => { const b = document.createElement('button'); b.textContent = q.ad; b.onclick = () => { y53Git(i); if (dar()) kucult(true); }; $('d5Y').append(b); }); Y53_KAYNAK.forEach(([a, h], i) => { const l = document.createElement('a'); l.textContent = a; l.href = h; l.target = '_blank'; l.rel = 'noopener'; if (i) $('d5N').append('; '); $('d5N').append(l); });
  for (const b of $$('#d5S button')) b.onclick = () => +b.dataset.d ? y53Git(Y53.i ?? 0) : y53Ac(false); $('d5B').onclick = () => { if (O.tarih) return; const git = () => { if (YAKIN.seg && ANIT.F) tarihAc(KONULAR.yuru); else setTimeout(git, 200); }; git(); };
  $('d5A').onclick = () => birlikteAc(); $('d5Z').onclick = birlikteYanina;
  const kucult = k => { e.classList.toggle('kucuk', k); $('d5K').textContent = k ? '+' : '–'; $('d5K').setAttribute('aria-expanded', !k); $('d5K').setAttribute('aria-label', k ? 'Kutuyu aç' : 'Kutuyu küçült'); denYaz(); }, dar = () => innerWidth < 760; $('d5K').onclick = () => kucult(!e.classList.contains('kucuk')); e.addEventListener('pointerdown', () => birak()); denYaz(); if (dar()) kucult(true);
  if (QS.get('w')) window.__den = { Y53, y53Ac, y53Git, YUR, yurKur, yurBos, yurYer, yurZemin, yurYerler, yurK, yurMerkez, yurEksen, AO, KONULAR, tarihAc, BRL, birlikteAc, birlikteYanina, birlikteAdim };
}
