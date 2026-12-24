// ─────────────────────────────────────────────────────────────
//  ARAÇ SEÇİMİ: kuş ve gemi türleri, karanlık odada tanıtım
// ─────────────────────────────────────────────────────────────
// ad, gözünden, kısa söz, hikâye (yalnız kaynağı görülmüş bilgi), ipucu
const ARAC = {
  marti: {
    marti: { ad: 'Martı', goz: 'Martının gözünden', ile: 'Martıyla git', kisa: 'Çevik kuş', hik: 'İstanbul’un her günkü kuşu. Dar yere girer, havada asılı kalır, birden dalar.', bas: 'Rüzgâr arkanızda', ip: ['Fareyi uçmak istediğiniz yöne götürün. W hızlandırır, S havada tutar. Boşluk yükseltir, Shift daldırır.', 'Ekranın solunda parmağınızı kaydırın: martı o yana döner.'] },
    leylek: { ad: 'Leylek', goz: 'Leyleğin gözünden', ile: 'Leylekle git', kisa: 'Süzülen kuş', hik: 'Kanat açıklığı iki metreyi bulur, sıcak havayla yükselir. 2006 ilkbaharında Boğaz’da tek noktadan 51.958 leylek sayıldı.', bas: 'Göç yolundasınız', ip: ['Gündüz karanın üstünde sıcak hava sizi kaldırır. Kanat çırpmadan süzülün.', 'Gündüz karanın üstünde sıcak hava sizi kaldırır. Parmağınızı kaydırıp süzülün.'] },
    yelkovan: { ad: 'Yelkovan', goz: 'Yelkovanın gözünden', ile: 'Yelkovanla git', kisa: 'Suyu sıyıran kuş', hik: 'Boğaz’da suya değecek gibi, sürüyle uçar. Şubat 2011’de Rumeli Hisarı önünden dört saatte 54 bin yelkovan geçti.', bas: 'Yolunuz deniz', ip: ['Denize alçalın: yelkovan suyu sıyırarak kendiliğinden düz gider.', 'Denize alçalın, parmağınızı bırakın: yelkovan suyu sıyırarak düz gider.'] },
  },
  gemi: {
    tekne: { ad: 'Tekne', goz: 'Üst güverteden', ile: 'Tekneyle git', kisa: 'Hızlı ve çevik', hik: 'Boğaz’ın ve Haliç’in her köprüsünün altından geçer. Buradaki gemilerin en hızlısı ve en çabuk döneni.', bas: 'Dümen sizde, kaptan', ip: ['W ve S makine kolunu, A ve D dümeni oynatır.', 'Soldan dümeni çevirin, sağdaki koldan hızı seçin.'] },
    vapur: { ad: 'Şehir vapuru', kis: 'Vapur', goz: 'Kaptan köşkünden', ile: 'Vapurla git', kisa: 'Ağır ve geniş', hik: 'Örneği Paşabahçe vapuru: 1952’de Taranto’da yapıldı, boyu 73,7 metre. İki yıllık onarımdan sonra 2022’de sefere döndü.', bas: 'Kaptan köşkündesiniz', ip: ['Ağır gemi: dümeni erken kırın, yavaşlamaya erken başlayın. E düdük çalar.', 'Ağır gemi: dümeni erken kırın, yavaşlamaya erken başlayın.'] },
    kayik: { ad: 'Saltanat kayığı', kis: 'Kayık', goz: 'Köşkten', ile: 'Kayıkla git', kisa: '26 kürekli', hik: 'Örneği Sultan Abdülmecid’in 13 çifte köşklü kayığı: boyu 32 metre, eni 2,40. Aslı Beşiktaş’taki Deniz Müzesi’nde.', bas: 'Kürekler suda', ip: ['W ve S kürek temposunu, A ve D yönü değiştirir. E küreklerle selam verir.', 'Soldan yön verin, sağdan kürek temposunu seçin.'] },
    yelkenli: { ad: 'Yelkenli', goz: 'Dümenden', ile: 'Yelkenliyle git', kisa: 'Rüzgârla gider', hik: 'Motoru yok: rüzgâr nereden eserse ona göre yol alır. Boğaz’ın iki ünlü rüzgârı var, kuzeydoğudan poyraz ile güneybatıdan lodos.', bas: 'Yelkenler fora', ip: ['A ve D dümeni, W ve S yelkeni açıp indirir. Rüzgâr saatindeki kırmızı dilime doğru gidilmez.', 'Soldan dümeni çevirin, sağdan yelkeni açın. Rüzgâr saatindeki kırmızı dilime doğru gidilmez.'] },
    kadirga: { ad: 'Kadırga', goz: 'Kıç köşkünden', ile: 'Kadırgayla git', kisa: 'Kürek ve yelken', hik: 'Örneği Deniz Müzesi’ndeki Tarihî Kadırga: boyu 39,64 metre, 24 çifte küreğini 144 kürekçi çekerdi. II. Mahmud dönemine kadar hizmette kaldı. Yelkenlerin, boyaların ve bayrağın biçimi temsilîdir.', bas: 'Kürekler suda', ip: ['W ve S kürek temposunu, A ve D yönü değiştirir. Rüzgâr yandan ya da arkadan gelince yelkenler açılır, kadırga hızlanır.', 'Soldan yön verin, sağdan tempoyu seçin. Rüzgâr arkadan gelince yelkenler açılır.'] },
    suhulet: { ad: 'Suhulet', goz: 'Kaptan köprüsünden', ile: 'Suhulet’le git', kisa: '1872 araba vapuru', hik: 'Yandan çarklı bir araba vapuru. 1872’de Üsküdar ile Kabataş arasında çalışmaya başladı; iki ucu da açık olduğu için arabalar dönmeden inerdi. Dünyanın ilk araba vapuru olduğu söylenir. Bayrağı bugünkü biçimiyle çizildi.', bas: 'Çarklar dönüyor', ip: ['Ağır gemi: dümeni erken kırın, yavaşlamaya erken başlayın. E düdük çalar.', 'Ağır gemi: dümeni erken kırın, yavaşlamaya erken başlayın.'] },
  },
};
const KUREK_AD = ['Geri', 'Dur', 'Ağır', 'Orta', 'Hızlı', 'En hızlı'];
O.arac = { marti: 'marti', gemi: 'tekne' };
const aracAl = mod => ARAC[mod]?.[O.arac[mod]], kisAd = a => a.kis || a.ad;
{ const q = QS.get('tur'); for (const [m, k] of [['marti', 'kus'], ['gemi', 'tekne']]) { const v = kayit.al(k); if (Object.hasOwn(ARAC[m], v)) O.arac[m] = v; if (Object.hasOwn(ARAC[m], q)) { O.arac[m] = q; O.turMod = m; } } }
// Gemiyle gidilemeyen yer: kıyıdan uzaksa ya da vapur Haliç'in alçak köprülerini geçecekse. Nedenini yazı olarak döner
function gemiGitmez(m) { return kiyi(m.x, m.z) > 330 ? 'Kıyıdan uzak, oraya kuşla gidilir' : GEMI_TUR[O.arac.gemi].ust > 14 && halicte(m.x, m.z) ? `${ARAC.gemi[O.arac.gemi].ad} Haliç köprülerinin altına sığmaz` : ''; }
const halicte = (x, z) => x < -1640 && z < 400;
function tureUy() { MARTI.turSec(O.mod === 'gemi' && O.durum === 'uc' ? 'marti' : O.arac.marti); GEMI.turSec(O.arac.gemi); document.body.classList.toggle('kurekli', !!GEMI.T.kurekli); document.body.classList.toggle('yelkenli', !!GEMI.T.yelkenli); aracYaz(); }
function aracYaz() {
  for (const m of ['marti', 'gemi']) { const a = kisAd(aracAl(m)), e = $('a_' + m); if (e) { e.querySelector('span').textContent = a; e.setAttribute('aria-label', a + ', yeniden basınca tür değişir'); } const b = document.querySelector(`.mod [data-mod=${m}] b`); if (b) b.textContent = a; }
  const u = O.durum === 'uc', mod = u ? O.mod : O.sec.mod; for (const S of [$('turS'), $('molaT')]) { const L = ARAC[mod]; S.closest('.satir')?.toggleAttribute('hidden', !L); S.hidden = !L; if (!L) continue; if (S._m !== mod) { S._m = mod; S.replaceChildren(...Object.keys(L).map(k => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.dataset.t = k; b.innerHTML = '<b></b><small></small>'; b.firstChild.textContent = L[k].ad; b.lastChild.textContent = L[k].kisa; b.onclick = () => turSecim(mod, k); return b; })); } for (const b of S.children) b.setAttribute('aria-checked', b.dataset.t === O.arac[mod]); }
  const kr = GEMI.T.kurekli, ye = GEMI.T.yelkenli; $('kol').firstElementChild.textContent = kr ? 'Kürek temposu' : ye ? 'Yelken' : 'Makine kolu'; for (const b of $$('#kolS button')) b.textContent = kolAdlari()[+b.dataset.k + 1]; kolYaz(); for (const e of $$('#yardimG [data-y]')) { e._n ??= e.textContent; e.textContent = ye ? e.dataset.y : e._n; } if (u) $('dSes').textContent = O.mod !== 'gemi' ? 'Seslen' : kr ? 'Selam' : ye ? 'Rüzgâr' : 'Korna';
}
function turSecim(mod, k) {
  O.arac[mod] = k; if (mod === 'gemi') { O.gemiE = null; if (O.sefer) O.sefer.eski = null; } kayit.yaz({ marti: 'kus', gemi: 'tekne' }[mod], k); if (O.durum !== 'uc') { O.kara = Math.max(O.kara || 0, .92); tureUy(); aracSec(mod); vitrin(true); return; }
  seferKapat(true); const a = aracAl(mod), v = D.v, h = D.hiz; tureUy(); O.kam.bq = null; O.kesme = true; if (D.gemi) { D.v = clamp(v, -2, D.T.cap); gemiYerles(); } else D.hiz = h; if (O.dur) { kamera(0); ciz(0, odakYer()); } O['ipucu' + mod + k] = 1; altyazi(a.ad, a.ip[DOK.var ? 1 : 0], 6);
}
// Aynı düğmeye yeniden basınca sıradaki tür gelir
function turSirada(mod) { const K = Object.keys(ARAC[mod]); turSecim(mod, K[(K.indexOf(O.arac[mod]) + 1) % K.length]); }
// Yeni gövde kıyıya, köprüye ya da alçak köprülerin ardına denk geldiyse en yakın açık suya alınır
function gemiYerles() {
  const g = GEMI, T = g.T, uy = (x, z, y) => T.sonda.every(q => { const a = x - Math.sin(y) * q, b = z - Math.cos(y) * q; return kiyi(a, b) < -T.pay - 2 && !kopruUstu(a, b); }); let x0 = g.p.x, z0 = g.p.z, hal = T.ust > 14 && halicte(x0, z0); if (hal) [x0, z0] = LL(41.0195, 28.9790); if (!hal && uy(x0, z0, g.yaw)) return;
  for (let r = 0; r < 700; r += 12) for (let i = 0; i < (r ? 20 : 1); i++) { const x = x0 + Math.cos(i / 20 * TAU) * r, z = z0 + Math.sin(i / 20 * TAU) * r; for (const e of [0, .8, -.8, 1.57]) if (uy(x, z, g.yaw + e)) { g.koy(x, z, g.yaw + e, 0); O.kam.yaw = g.yaw; if (r > 40 || hal) O.kara = 1; if (hal) sonra(() => altyazi('Eminönü açığındasınız', `${ARAC.gemi[g.tur].ad} Haliç köprülerinin altına sığmaz`, 5), 300); return; } }
}
// ── Karanlık oda: seçilen araç ışığın altında ağır ağır döner ──
function vitrin(a) { O.vit = a; O.vitT = 0; document.body.classList.toggle('vit', a); if (a) { O.kesme = true; stilUygula(O.sec.stil); saatKoy(); } yerYaz(); }
function vitrinKam(c, dt) {
  O.vitT += dt; const g = O.sec.mod === 'gemi', u = g ? GEMI : MARTI, T = u.T, a = u.yaw + 2.35 + O.vitT * .26 * (AZ < 1 ? .3 : 1), dik = c.aspect < 1, r = (g ? T.kam.foto * 1.02 : 3.5 * T.kam) * (dik ? 1.25 : 1), y = g ? T.kam.foto * .22 : .62 * T.kam, p = u.poz; c.near = g ? .8 : .1;
  kadraj(c, [p.x + Math.sin(a) * r, p.y + y, p.z + Math.cos(a) * r], [p.x, p.y + (g ? T.kam.bak * .8 : 0), p.z], .3, dik ? .1 : .14, g ? 42 : 46); c.updateProjectionMatrix();
}
function aracAnlat() { const a = aracAl(O.sec.mod); return [a.ad, a.hik]; }
