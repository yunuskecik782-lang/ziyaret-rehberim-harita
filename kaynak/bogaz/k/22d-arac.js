// ─────────────────────────────────────────────────────────────
//  ARAÇ SEÇİMİ: kuş ve gemi türleri, karanlık odada tanıtım
// ─────────────────────────────────────────────────────────────
// ad, gözünden, kısa söz, hikâye (yalnız kaynağı görülmüş bilgi), ipucu
const TEKNE_ON = ['surat', 'tekne', 'gezinti']; // üç nokta kutusunda öne çıkan tekneler
const ARAC = {
  marti: {
    marti: { ad: 'Martı', goz: 'Martının gözünden', ile: 'Martıyla git', kisa: 'Çevik kuş', hik: 'İstanbul’un her günkü kuşu. Dar yere girer, havada asılı kalır, birden dalar.', bas: 'Rüzgâr arkanızda', ip: ['W ileri, A sola, D sağa. S durdurur, basılı tutunca kondurur. Boşluk yükseltir, fareyle de yön verilir.', 'Ekranın solunda parmağınızı kaydırın: martı o yana döner.'] },
    leylek: { ad: 'Leylek', goz: 'Leyleğin gözünden', ile: 'Leylekle git', kisa: 'Süzülen kuş', hik: 'Kanat açıklığı iki metreyi bulur, sıcak havayla yükselir. 2006 ilkbaharında Boğaz’da tek noktadan 51.958 leylek sayıldı.', bas: 'Göç yolundasınız', ip: ['Gündüz karanın üstünde sıcak hava sizi kaldırır. Kanat çırpmadan süzülün.', 'Gündüz karanın üstünde sıcak hava sizi kaldırır. Parmağınızı kaydırıp süzülün.'] },
    yelkovan: { ad: 'Yelkovan', goz: 'Yelkovanın gözünden', ile: 'Yelkovanla git', kisa: 'Suyu sıyıran kuş', hik: 'Boğaz’da suya değecek gibi, sürüyle uçar. Şubat 2011’de Rumeli Hisarı önünden dört saatte 54 bin yelkovan geçti.', bas: 'Yolunuz deniz', ip: ['Denize alçalın: yelkovan suyu sıyırarak kendiliğinden düz gider.', 'Denize alçalın, parmağınızı bırakın: yelkovan suyu sıyırarak düz gider.'] },
  },
  gemi: {
    tekne: { ad: 'Tekne', goz: 'Üst güverteden', ile: 'Tekneyle git', kisa: 'Dengeli ve çevik', hik: 'Boğaz’ın ve Haliç’in her köprüsünün altından geçer. Yeterince hızlı, sürmesi kolay; ilk kez dümene geçenler için en uygunu.', bas: 'Dümen sizde, kaptan', ip: ['W ve S makine kolunu, A ve D dümeni oynatır.', 'Soldan dümeni çevirin, sağdaki koldan hızı seçin.'] },
    surat: { ad: 'Sürat teknesi', goz: 'Dümenden', ile: 'Sürat teknesiyle git', kisa: 'En hızlısı', hik: 'İki motorlu küçük tekne. Dalgadan dalgaya atlar, dönerken yatar; geniş suda tam yol verin, kıyıda yavaşlayın.', bas: 'Tutunun, hızlanıyoruz', ip: ['W ve S makine kolunu, A ve D dümeni oynatır. Boşluk tam yol verir.', 'Soldan dümeni çevirin, sağdaki koldan hızı seçin.'] },
    gezinti: { ad: 'Gezinti teknesi', kis: 'Gezinti', goz: 'Üst güverteden', ile: 'Gezinti teknesiyle git', kisa: 'İki katlı, orta boy', hik: 'Normal tekneden biraz büyük: altta camlı salon, üstte tenteli açık güverte. Yolcular yerini aldı; dümeni yumuşak kırın, dalgayı yararak gider.', bas: 'Herkes yerinde, kaptan', ip: ['W ve S makine kolunu, A ve D dümeni oynatır. Boşluk tam yol verir.', 'Soldan dümeni çevirin, sağdaki koldan hızı seçin.'] },
    balikci: { ad: 'Balıkçı teknesi', kis: 'Balıkçı', goz: 'Kaptan köşkünden', ile: 'Balıkçı teknesiyle git', kisa: 'Martılar peşinizde', hik: 'Ağları toplanmış, kasaları balık dolu ahşap tekne. Ağır ağır giderken martılar kıçının üstünden ayrılmaz.', bas: 'Rastgele, reis', ip: ['W ve S makine kolunu, A ve D dümeni oynatır. Her köprünün altından geçer.', 'Soldan dümeni çevirin, sağdaki koldan hızı seçin. Her köprünün altından geçer.'] },
    vapur: { ad: 'Şehir vapuru', kis: 'Vapur', goz: 'Kaptan köşkünden', ile: 'Vapurla git', kisa: 'Ağır ve geniş', hik: 'Örneği Paşabahçe vapuru: 1952’de Taranto’da yapıldı, boyu 73,7 metre. İki yıllık onarımdan sonra 2022’de sefere döndü.', bas: 'Kaptan köşkündesiniz', ip: ['Ağır gemi: dümeni erken kırın, yavaşlamaya erken başlayın. E düdük çalar, L martılara simit atar.', 'Ağır gemi: dümeni erken kırın, yavaşlamaya erken başlayın.'] },
    yuk: { ad: 'Konteyner gemisi', kis: 'Yük gemisi', goz: 'Kaptan köşkünden', ile: 'Yük gemisiyle git', kisa: 'En ağırı', hik: 'Boğaz’dan geçen büyük gemilerin gözünden bakın. Dönmesi de durması da uzun sürer; gerçek kaptanlar burada kılavuz alır.', bas: 'Kılavuz sizsiniz', ip: ['Çok ağır gemi: dümeni köprüden çok önce kırın. E ile kalın düdüğünü çalın.', 'Çok ağır gemi: dümeni köprüden çok önce kırın, Dur’a erken basın.'] },
    kayik: { ad: 'Saltanat kayığı', kis: 'Kayık', goz: 'Köşkten', ile: 'Kayıkla git', kisa: '26 kürekli', hik: 'Örneği Sultan Abdülmecid’in 13 çifte köşklü kayığı: boyu 32 metre, eni 2,40 metre. Aslı Beşiktaş’taki Deniz Müzesi’nde.', bas: 'Kürekler suda', ip: ['W ve S kürek temposunu, A ve D yönü değiştirir. E küreklerle selam verir.', 'Soldan yön verin, sağdan kürek temposunu seçin.'] },
    yelkenli: { ad: 'Yelkenli', goz: 'Dümenden', ile: 'Yelkenliyle git', kisa: 'Rüzgârla gider', hik: 'Motoru yok: rüzgâr nereden eserse ona göre yol alır. Boğaz’ın iki ünlü rüzgârı var, kuzeydoğudan poyraz ile güneybatıdan lodos.', bas: 'Yelkenler fora', ip: ['A ve D dümeni, W ve S yelkeni açıp indirir. Rüzgâr saatindeki kırmızı dilime doğru gidilmez.', 'Soldan dümeni çevirin, sağdan yelkeni açın. Rüzgâr saatindeki kırmızı dilime doğru gidilmez.'] },
    kadirga: { ad: 'Kadırga', goz: 'Kıç köşkünden', ile: 'Kadırgayla git', kisa: 'Kürek ve yelken', hik: 'Örneği Deniz Müzesi’ndeki Tarihî Kadırga: boyu 39,64 metre, 24 çifte küreğini 144 kürekçi çekerdi. II. Mahmud dönemine kadar hizmette kaldı. Yelkenlerin, boyaların ve bayrağın biçimi temsilîdir.', bas: 'Kürekler suda', ip: ['W ve S kürek temposunu, A ve D yönü değiştirir. Rüzgâr yandan ya da arkadan gelince yelkenler açılır, kadırga hızlanır.', 'Soldan yön verin, sağdan tempoyu seçin. Rüzgâr arkadan gelince yelkenler açılır.'] },
    suhulet: { ad: 'Suhulet', goz: 'Kaptan köprüsünden', ile: 'Suhulet’le git', kisa: '1872 araba vapuru', hik: 'Yandan çarklı bir araba vapuru. 1872’de Üsküdar ile Kabataş arasında çalışmaya başladı; iki ucu da açık olduğu için arabalar dönmeden inerdi. Dünyanın ilk araba vapuru olduğu söylenir. Bayrağı bugünkü biçimiyle çizildi.', bas: 'Çarklar dönüyor', ip: ['Ağır gemi: dümeni erken kırın, yavaşlamaya erken başlayın. E düdük çalar.', 'Ağır gemi: dümeni erken kırın, yavaşlamaya erken başlayın.'] },
  },
};
const KUREK_AD = ['Geri', 'Dur', 'Ağır', 'Orta', 'Hızlı', 'En hızlı'];
O.arac = { marti: 'marti', gemi: 'tekne' };
const aracAl = mod => ARAC[mod]?.[O.arac[mod]], kisAd = a => a.kis || a.ad;
{ const q = QS.get('tur'); for (const [m, k] of [['marti', 'kus'], ['gemi', 'tekne']]) { const v = m === 'gemi' && kayit.al(k); if (v && Object.hasOwn(ARAC[m], v)) O.arac[m] = v; if (Object.hasOwn(ARAC[m], q)) { O.arac[m] = q; O.turMod = m; } } }
// Gemiyle gidilemeyen yer: kıyıdan uzaksa ya da vapur Haliç'in alçak köprülerini geçecekse. Nedenini yazı olarak döner
function gemiGitmez(m) { return !icG(m.x, m.z) && !IL.hazir ? '' : kiyi(m.x, m.z) > 330 ? 'Kıyıdan uzak, oraya kuşla gidilir' : GEMI_TUR[O.arac.gemi].ust > 14 && halicte(m.x, m.z) ? `${ARAC.gemi[O.arac.gemi].ad} Haliç köprülerinin altına sığmaz` : ''; }
const halicte = (x, z) => x < -1640 && z < 400;
function tureUy() { MARTI.turSec(O.mod === 'gemi' && O.durum === 'uc' ? 'marti' : O.arac.marti); GEMI.turSec(O.arac.gemi); document.body.classList.toggle('kurekli', !!GEMI.T.kurekli); document.body.classList.toggle('yelkenli', !!GEMI.T.yelkenli); document.body.classList.toggle('simitli', !!GEMI.T.duduk && O.arac.gemi !== 'yuk'); aracYaz(); }
function aracYaz() {
  kesfetYaz(); const u = O.durum === 'uc';
  const kr = GEMI.T.kurekli, ye = GEMI.T.yelkenli; $('kol').firstElementChild.textContent = kr ? 'Kürek temposu' : ye ? 'Yelken' : 'Makine kolu'; for (const b of $$('#kolS button')) b.textContent = kolAdlari()[+b.dataset.k + 1]; kolYaz(); for (const e of $$('#yardimG [data-y]')) { e._n ??= e.textContent; e.textContent = ye ? e.dataset.y : e._n; } if (u) $('dSes').textContent = O.mod !== 'gemi' ? 'Seslen' : kr ? 'Selam' : ye ? 'Rüzgâr' : 'Korna';
}
function turSecim(mod, k) {
  marPanel(false);
  O.arac[mod] = k; if (mod === 'gemi') { O.gemiE = null; if (O.sefer) O.sefer.eski = null; } kayit.yaz({ marti: 'kus', gemi: 'tekne' }[mod], k);
  seferKapat(true); const a = aracAl(mod), v = D.v, h = D.hiz; tureUy(); O.kam.bq = null; O.kesme = true; if (D.gemi) { D.v = clamp(v, -2, D.T.cap); gemiYerles(); } else D.hiz = h; if (O.dur) { kamera(0); ciz(0, odakYer()); } O['ipucu' + mod + k] = 1; altyazi(a.ad, a.ip[DOK.var ? 1 : 0], 6);
}
// Aynı düğmeye yeniden basınca sıradaki tür gelir
function turSirada(mod) { const K = mod === 'gemi' && TEKNE_ON.includes(O.arac.gemi) ? TEKNE_ON : Object.keys(ARAC[mod]); turSecim(mod, K[(K.indexOf(O.arac[mod]) + 1) % K.length]); }
// Yeni gövde kıyıya, köprüye ya da alçak köprülerin ardına denk geldiyse en yakın açık suya alınır
function gemiYerles() {
  const g = GEMI, T = g.T, uy = (x, z, y) => T.sonda.every(q => { const a = x - Math.sin(y) * q, b = z - Math.cos(y) * q; return kiyi(a, b) < -T.pay - 2 && !kopruUstu(a, b); }); let x0 = g.p.x, z0 = g.p.z, hal = T.ust > 14 && halicte(x0, z0); if (hal) [x0, z0] = LL(41.0195, 28.9790); if (!hal && uy(x0, z0, g.yaw)) return;
  for (let r = 0; r < 700; r += 12) for (let i = 0; i < (r ? 20 : 1); i++) { const x = x0 + Math.cos(i / 20 * TAU) * r, z = z0 + Math.sin(i / 20 * TAU) * r; for (const e of [0, .8, -.8, 1.57]) if (uy(x, z, g.yaw + e)) { g.koy(x, z, g.yaw + e, 0); O.kam.yaw = g.yaw; if (r > 40 || hal) O.kara = 1; if (hal) sonra(() => altyazi('Eminönü açığındasınız', `${ARAC.gemi[g.tur].ad} Haliç köprülerinin altına sığmaz`, 5), 300); return; } }
}
