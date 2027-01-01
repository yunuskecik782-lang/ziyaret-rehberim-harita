/* Sayfalar arası geçiş: listedeki küçük durak çizimi büyüyüp durak sayfasının çizimine dönüşür, geri dönünce listedeki yerine küçülür.
   Geçişi tarayıcı oynatır (site.css, "@view-transition"); burada yalnızca hangi çizimin hangisine dönüşeceği söylenir. Bu dosya sayfanın başında, ilk çizimden önce çalışır
   (site/build.js, sayfa), bu yüzden kısa tutulur. Geçişi bilmeyen tarayıcıda hiçbir şey yapmaz, sayfa eskisi gibi açılır.
   Üç parça ayrı taşınır: zemin (gök ve yer, zr-gk), yapının içi (zr-ic), ana çizgiler (zr-ana). */
(function (w, d) {
  var H = d.documentElement, AD = "zr.gecis", adli = [], tam = {}, son = null, veri = null, bitti = function () {};
  var G = (w.ZR_GECIS = { veri: null, son: Promise.resolve() }); // veri: bu sayfaya taşınan çizim; son: geçiş bitince (yoksa hemen) tutulan söz
  if (!("onpagereveal" in w)) return;

  var durak = function (yol) { var m = /\/durak\/([a-z0-9-]+)\/$/.exec(yol); return m ? m[1] : ""; };
  var sakin = function () { return H.dataset.hareket === "az" || matchMedia("(prefers-reduced-motion: reduce)").matches; };
  var hepsi = function (s, k) { return [].slice.call((k || d).querySelectorAll(s)); };
  var ekranda = function (el) { var r = el.getBoundingClientRect(), a = Math.min(r.bottom, innerHeight) - Math.max(r.top, 60); return r.width > 0 && a > r.height * 0.3; };
  var kutusu = function (s) { return hepsi('[data-ck="' + s + '"]').filter(ekranda)[0]; };
  // Geçişi istemeyen sayfaya (Seyr-i gezisi) gidince tarayıcı geçişi bırakır; bu bir hata değildir, kayda düşmesin
  var sessiz = function (g) { if (g) [g.ready, g.finished].forEach(function (s) { if (s) s.catch(function () {}); }); };
  var temizle = function () { adli.forEach(function (el) { el.style.viewTransitionName = ""; }); adli = []; };
  var adla = function (el, ad) { if (el) { el.style.viewTransitionName = ad; adli.push(el); } };
  /* Kutu: durak sayfasında .dk-gk, listelerde .dk-kz, ana sayfada .bgn-c; /tarihte-bugun/ listesinde düz resimdir */
  var adlandir = function (k) {
    if (k.tagName === "IMG") return adla(k, "zr-ana");
    var ana = k.querySelector(".k-ana"); adla(k, "zr-gk"); adla(ana || k.querySelector(".bgn-svg"), "zr-ana"); if (ana) adla(k.querySelector(".k-ic"), "zr-ic");
  };
  var dolu = function (k) { var x = k.tagName === "IMG" ? k.complete && k.naturalWidth && k : k.querySelector(".bgn-svg"); return !!x && getComputedStyle(x).visibility !== "hidden"; };

  /* Durağa giden bağlantının üstüne gelince ya da dokununca büyük çizim de iner; sayfa açıldığında hazır olur */
  var hazirla = function (e) {
    var a = e.target.closest && e.target.closest("a[href]"), s = a && a.origin === location.origin && durak(a.pathname), k = s && d.querySelector('[data-ck="' + s + '"]'); if (!k) return;
    son = { s: s, y: a.pathname, k: a.querySelector("[data-ck]") || (a.matches("[data-ck]") ? a : null), t: Date.now() };
    if (tam[s] === undefined) { tam[s] = ""; fetch(k.dataset.c).then(function (y) { return y.ok ? y.text() : ""; }).then(function (t) { tam[s] = t; }).catch(function () { delete tam[s]; }); }
  };
  ["pointerover", "pointerdown", "focusin", "click"].forEach(function (o) { d.addEventListener(o, hazirla, { passive: true, capture: true }); });

  addEventListener("pageswap", function (e) {
    temizle(); sessiz(e.viewTransition); if (!e.viewTransition || sakin()) return;
    var a = e.activation, g = a && a.entry, y = g && g.url ? new URL(g.url).pathname : son && Date.now() - son.t < 9000 ? son.y : "", bu = durak(location.pathname), o = durak(y);
    var once = a && (a.from || (w.navigation && navigation.currentEntry)), geri = !!(a && a.navigationType === "traverse" && once && g.index < once.index), k = null, buyu = false;
    if (o && !(geri && bu)) { k = son && son.s === o && son.k && ekranda(son.k) ? son.k : kutusu(o); buyu = !!k; }
    if (!k && bu) k = hepsi(".dk-gk").filter(ekranda)[0];
    if (!k || !dolu(k)) return;
    if (buyu) try { sessionStorage.setItem(AD + ".y", JSON.stringify([location.pathname, scrollY])); } catch (x) {}
    adlandir(k); if (!y) return;
    var ic = k.querySelector(".dk-ciz") || k;
    try {
      sessionStorage.setItem(AD, JSON.stringify({ y: y, s: buyu ? o : bu, b: buyu, geri: geri, t: Date.now(), i: k.dataset.isik || "", g: k.style.getPropertyValue("--gy"), m: (buyu && tam[o]) || "",
        h: k.tagName === "IMG" ? '<img class="bgn-svg" alt="" width="224" height="150" src="' + k.currentSrc.replace(/"/g, "%22") + '">' : hepsi(":scope > .bgn-svg", ic).filter(function (x) { return !/k-(pr|on|nk)/.test(x.getAttribute("class")); }).map(function (x) { return x.outerHTML; }).join("") }));
    } catch (x) {}
  });

  var oku = function () { try { var v = JSON.parse(sessionStorage.getItem(AD)); return v && v.y === location.pathname && Date.now() - v.t < 15000 ? v : null; } catch (x) { return null; } };
  if ((G.veri = oku())) G.son = new Promise(function (coz) { bitti = coz; });

  addEventListener("pagereveal", function (e) {
    var v = oku(), k; temizle(); sessiz(e.viewTransition); try { sessionStorage.removeItem(AD); } catch (x) {}
    if (!v || !e.viewTransition || sakin()) return bitti();
    k = v.b ? d.querySelector(".dk-gk") : kutusu(v.s);
    if (!k && v.geri) try { // geri dönüşte liste kaldığı yere henüz inmemiş olabilir
      var yer = JSON.parse(sessionStorage.getItem(AD + ".y")); if (yer && yer[0] === location.pathname) { scrollTo({ top: yer[1], behavior: "instant" }); k = kutusu(v.s); }
    } catch (x) {}
    if (k) {
      var ic = k.querySelector(".dk-ciz") || k;
      if (k.tagName !== "IMG" && !dolu(k) && (v.h || v.m)) { // sayfanın kendi çizimi henüz gelmediyse taşınan çizim konur
        ic.innerHTML = v.h || v.m; ic.classList.add("var", "geldi"); if (v.i) { k.dataset.isik = v.i; k.style.setProperty("--gy", v.g); }
      }
      if (dolu(k)) adlandir(k);
    }
    e.viewTransition.finished.catch(function () {}).then(function () { temizle(); bitti(); });
  });
})(window, document);
