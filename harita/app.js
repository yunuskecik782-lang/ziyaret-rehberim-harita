globalThis.ZR_SITE = location.origin + "/";
const ZR_DUY = {"sayac":"","form":{"adres":"https://ziyaretrehberim.wordpress.com/iletisim-formu/","gizli":{"contact-form-id":"83","action":"grunion-contact-form","contact-form-hash":"d50ce4ce7f7a2a49b4032d19081dff5d6c6c2211"},"alan":{"konu":"konu","mesaj":"mesaj","yer":"yer","ad":"ad","eposta":"eposta"},"konular":["İstek","Öneri","Şikâyet","Sorun veya hata","Geliştirme fikri"]}};
/* Ziyaretçiyi duymak: adsız sayaç ve sayfadan ayrılmadan giden kısa yanıt. Site (site.js) ve harita uygulaması (kaynak/app.js) birlikte kullanır.
   ZR_DUY ayarlarını derleme yazar: sayac (site/sayac-ayar.json) ve form (site/icerik.js, iletisim). */

/* Sayaç: ayar boşken hiçbir istek çıkmaz. Açıkken yalnızca üç şey sayılır: açılan sayfa, sonuç çıkmayan arama ve bitirilen rota (yanıtıyla).
   Çerez, kimlik, konum, gelinen site, ekran boyu gönderilmez; "ns" sayaca ziyaretçileri birbirine bağlamamasını söyler.
   Tarayıcısı izlenmek istemediğini bildiren ya da Haklarım sayfasından kapatan ziyaretçi sayılmaz. */
const ZR_SAY = (() => {
  const KOD = /^[a-z0-9-]{2,60}$/.test(ZR_DUY.sayac || "") ? ZR_DUY.sayac : "", ANAHTAR = "zr.sayac";
  const kapatti = () => { try { return localStorage.getItem(ANAHTAR) === "0"; } catch (e) { return false; } };
  const acik = () => !!KOD && /(^|\.)ziyaretrehberim\.com$/.test(location.hostname) && !navigator.globalPrivacyControl && navigator.doNotTrack !== "1" && !kapatti();
  function yolla(p, olay) {
    if (!acik()) return false;
    const q = new URLSearchParams({ p: String(p).slice(0, 120), ns: "true", rnd: Math.random().toString(36).slice(2, 8) }); if (olay) q.set("e", "true");
    try { fetch(`https://${KOD}.goatcounter.com/count?${q}`, { mode: "no-cors", credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store", keepalive: true }).catch(() => {}); } catch (e) {}
    return true;
  }
  const sayildi = new Set();
  return {
    kod: KOD, acik, kapatti,
    ayarla: (say) => { try { if (say) localStorage.removeItem(ANAHTAR); else localStorage.setItem(ANAHTAR, "0"); return true; } catch (e) { return false; } },
    sayfa: () => yolla(location.pathname),
    // Aynı olay bir sayfada bir kez sayılır.
    olay: (ad) => (sayildi.has(ad) ? false : (sayildi.add(ad), yolla(ad, true))),
    // Sonuç çıkmayan arama: yalnızca harflerden oluşan, en çok 40 harflik sözcükler; ötekiler sözcüğü yazılmadan sayılır.
    bosArama(q) { const t = String(q).trim().toLocaleLowerCase("tr").replace(/\s+/g, " "); return this.olay("arama-bos/" + (/^[\p{L}’' ]{2,40}$/u.test(t) ? t : "diger")); },
  };
})();

/* Kısa yanıt: iletişim formunun gittiği yere (WordPress) görünmez çerçeveyle gider. WordPress'in cevabı başka adresten geldiği için okunamaz;
   kayıt kabul edilirse çerçeve /iletisim/alindi/ sayfasına yönlenir ve o sayfa haber verir. Haber gelmeden "alındı" denmez. */
const ZR_FORM = (() => {
  const F = ZR_DUY.form;
  function gonder({ konu, mesaj, yer = "" }, bekle = 15000) {
    return new Promise((res) => {
      const c = document.createElement("iframe"), f = document.createElement("form");
      c.name = "zr-yanit"; c.hidden = true; c.title = "Yanıt gönderimi"; f.method = "post"; f.action = F.adres; f.acceptCharset = "utf-8"; f.target = c.name; f.hidden = true;
      for (const [k, v] of Object.entries({ ...F.gizli, [F.alan.konu]: konu, [F.alan.mesaj]: mesaj, [F.alan.yer]: yer })) { const i = document.createElement("input"); i.type = "hidden"; i.name = k; i.value = v; f.append(i); }
      const bitir = (ok) => { clearTimeout(t); removeEventListener("message", dinle); c.remove(); f.remove(); res(ok); };
      const dinle = (e) => { if (e.origin === location.origin && e.data === "zr-iletisim-alindi" && e.source === c.contentWindow) bitir(true); };
      const t = setTimeout(() => bitir(false), bekle);
      addEventListener("message", dinle); document.body.append(c, f); f.submit();
    });
  }
  return { gonder };
})();

;
/* Akıcı harita altyapısı: MapLibre GL JS (BSD-3-Clause) + OpenFreeMap vektör karoları (OpenMapTiles düzeni, OpenStreetMap verisi).
   Haritayı ekran kartı çizer: yakınlaştırma kesintisizdir, yazılar her yakınlıkta nettir ve harita dönünce dik kalır. Harita her zaman düzdür (eğim yok).
   app.js Leaflet'in küçük bir bölümünü kullanır; bu dosya aynı adları MapLibre üzerinde karşılar, böylece app.js iki altyapıyla da çalışır.
   Cihaz ekran kartıyla çizemiyorsa ya da dosya yüklenemezse sayfa Leaflet'i yükler (seçim: kaynak/build.js içindeki yükleyici).
   Yakınlık değerleri dışarıya Leaflet ölçüsüyle verilir (256 piksellik karo); MapLibre'nin ölçüsü bundan 1 küçüktür. */
function ZR_GL(M) {
  const RAD = Math.PI / 180, bir = (v, d) => (v == null ? d : v);
  const ll = (p) => (Array.isArray(p) ? { lat: p[0], lng: p[1] } : p);
  const nokta = (x, y) => ({ x, y, add: (o) => nokta(x + o[0], y + o[1]), subtract: (o) => nokta(x - o[0], y - o[1]) });

  /* ——— Harita biçimi ——— */
  const OFM = "https://tiles.openfreemap.org";
  function bicim() {
    const ad = ["coalesce", ["get", "name:tr"], ["get", "name"]], duz = ["Noto Sans Regular"], kalin = ["Noto Sans Bold"], egik = ["Noto Sans Italic"];
    const g = (...a) => ["interpolate", ["exponential", 1.45], ["zoom"], ...a], sinif = (...l) => ["match", ["get", "class"], l, true, false];
    const yaya = ["path", "pedestrian"], ara = ["minor", "service", "track", "busway", "bus_guideway", "raceway"], orta = ["secondary", "tertiary"], ana = ["primary", "trunk"];
    const cizgiMi = ["match", ["geometry-type"], ["LineString", "MultiLineString"], true, false], alanMi = ["match", ["geometry-type"], ["Polygon", "MultiPolygon"], true, false];
    const L = [];
    const ekle = (id, type, kat, o) => L.push({ id, type, source: "ofm", "source-layer": kat, ...o });
    L.push({ id: "zemin", type: "background", paint: { "background-color": "#F4F3EF" } });
    ekle("yerlesim", "fill", "landuse", { maxzoom: 13, filter: sinif("residential", "suburb", "neighbourhood"), paint: { "fill-color": "#EFEEEA" } });
    ekle("orman", "fill", "landcover", { filter: sinif("wood"), paint: { "fill-color": "#C9E3C2", "fill-opacity": 0.75 } });
    ekle("cimen", "fill", "landcover", { filter: sinif("grass", "farmland", "wetland"), paint: { "fill-color": "#D5EACD", "fill-opacity": 0.75 } });
    ekle("kum", "fill", "landcover", { filter: sinif("sand", "rock"), paint: { "fill-color": "#F3EBCF" } });
    ekle("park", "fill", "park", { paint: { "fill-color": "#CDE8C6", "fill-opacity": 0.8 } });
    ekle("kabristan", "fill", "landuse", { filter: sinif("cemetery"), paint: { "fill-color": "#CFE0C9" } });
    ekle("okul", "fill", "landuse", { filter: sinif("school", "university", "college", "kindergarten"), paint: { "fill-color": "#EFE9DB" } });
    ekle("hastane", "fill", "landuse", { filter: sinif("hospital"), paint: { "fill-color": "#F6E4E4" } });
    ekle("saha", "fill", "landuse", { filter: sinif("pitch", "stadium", "track", "playground"), paint: { "fill-color": "#BFE3B8" } });
    ekle("dere", "line", "waterway", { filter: ["!=", ["get", "brunnel"], "tunnel"], paint: { "line-color": "#9CCDE6", "line-width": g(10, 0.6, 18, 7) } });
    ekle("su", "fill", "water", { filter: ["!=", ["get", "brunnel"], "tunnel"], paint: { "fill-color": "#A7D5EE" } });
    ekle("pist", "line", "aeroway", { minzoom: 11, filter: cizgiMi, paint: { "line-color": "#DFE2EA", "line-width": g(11, 2, 17, 40) } });
    ekle("bina", "fill", "building", { minzoom: 14, paint: { "fill-color": "#E5E2DB", "fill-outline-color": "#D3CFC6", "fill-opacity": ["interpolate", ["linear"], ["zoom"], 14, 0, 15, 1] } });
    ekle("meydan", "fill", "transportation", { filter: alanMi, paint: { "fill-color": "#FBFAF7" } });
    ekle("iskele", "line", "transportation", { filter: ["all", cizgiMi, sinif("pier")], paint: { "line-color": "#F4F3EF", "line-width": g(13, 1, 18, 9) } });
    // Yollar: önce bütün kenarlar, sonra bütün yüzeyler. Tünel soluk, köprü en üstte.
    const cizgi = { "line-cap": "round", "line-join": "round" };
    const yol = [["ara", ara, g(12, 0.5, 14, 2.2, 16, 7, 19, 26), "#FFFFFF", "#D9DCE3", 12], ["orta", orta, g(10, 0.7, 13, 3, 16, 11, 19, 34), "#FFFFFF", "#CDD2DC", 10], ["ana", ana, g(8, 0.8, 12, 3, 15, 9, 19, 40), "#FCE7A6", "#E8C566", 8], ["otoyol", ["motorway"], g(6, 0.8, 12, 4, 15, 10, 19, 44), "#F9CF7A", "#DFA443", 6]];
    const kenar = (w) => ["interpolate", ["exponential", 1.45], ["zoom"], ...w.slice(3).map((v, i) => (i % 2 ? v + (i > 1 ? 2 : 1) : v))];
    const tur = (b) => (b === "zemin" ? ["match", ["get", "brunnel"], ["tunnel", "bridge"], false, true] : ["==", ["get", "brunnel"], b]);
    for (const b of ["tunnel", "zemin", "bridge"]) {
      const f = (l) => ["all", cizgiMi, tur(b), sinif(...l)], sol = b === "tunnel" ? 0.45 : 1, j = b === "bridge" ? { "line-cap": "butt", "line-join": "round" } : cizgi;
      for (const [id, l, w, , k, z] of yol) ekle(`${b}-${id}-k`, "line", "transportation", { minzoom: z, filter: f(l), layout: j, paint: { "line-color": k, "line-width": kenar(w), "line-opacity": sol } });
      ekle(`${b}-yaya`, "line", "transportation", { minzoom: 14, filter: f(yaya), layout: cizgi, paint: { "line-color": ["match", ["get", "subclass"], ["steps"], "#C9B79A", "#CFC8BA"], "line-width": g(14, 0.8, 16, 2, 19, 7), "line-dasharray": [2, 1.2], "line-opacity": sol } });
      for (const [id, l, w, r, , z] of yol) ekle(`${b}-${id}`, "line", "transportation", { minzoom: z, filter: f(l), layout: j, paint: { "line-color": r, "line-width": w, "line-opacity": sol } });
      ekle(`${b}-ray`, "line", "transportation", { minzoom: 12, filter: f(["rail", "transit"]), paint: { "line-color": "#A9B0BF", "line-width": g(12, 0.8, 17, 2.6), "line-opacity": sol } });
    }
    ekle("vapur", "line", "transportation", { minzoom: 11, filter: sinif("ferry"), paint: { "line-color": "#6FAFD2", "line-width": 1.1, "line-dasharray": [4, 3] } });
    // Buradan sonrası yazılar. Rota çizgisi "yazi-su" katmanının altına girer; sokak adları çizginin üstünde okunur.
    const hale = { "text-halo-color": "rgba(255,255,255,.94)", "text-halo-width": 1.5 };
    for (const [id, f, yer] of [["yazi-su", alanMi, "point"], ["yazi-su-n", ["match", ["geometry-type"], ["Point", "MultiPoint"], true, false], "point"], ["yazi-su-c", cizgiMi, "line"]])
      ekle(id, "symbol", "water_name", { filter: f, layout: { "text-field": ad, "text-font": egik, "text-size": 13, "text-max-width": 6, "symbol-placement": yer }, paint: { "text-color": "#3C7FA6", "text-halo-color": "rgba(255,255,255,.6)", "text-halo-width": 1 } });
    ekle("yazi-yaya", "symbol", "transportation_name", { minzoom: 16, filter: sinif(...yaya), layout: { "text-field": ad, "text-font": duz, "text-size": 11, "symbol-placement": "line" }, paint: { "text-color": "#6F6654", ...hale } });
    ekle("yazi-ara", "symbol", "transportation_name", { minzoom: 14.5, filter: sinif(...ara), layout: { "text-field": ad, "text-font": duz, "text-size": ["interpolate", ["linear"], ["zoom"], 14, 10.5, 18, 14], "symbol-placement": "line", "symbol-spacing": 280 }, paint: { "text-color": "#4E586B", ...hale } });
    ekle("yazi-ana", "symbol", "transportation_name", { minzoom: 12, filter: sinif("motorway", ...ana, ...orta), layout: { "text-field": ad, "text-font": duz, "text-size": ["interpolate", ["linear"], ["zoom"], 12, 10.5, 18, 15.5], "symbol-placement": "line", "symbol-spacing": 320 }, paint: { "text-color": "#3D475B", ...hale } });
    const yer = ["match", ["get", "class"], ["place_of_worship", "museum", "castle", "attraction", "library", "park", "cemetery", "hospital", "college", "bus", "railway", "ferry_terminal", "monument", "town_hall", "harbor"], true, false];
    const renk = ["match", ["get", "class"], ["place_of_worship", "museum", "castle", "attraction", "monument"], "#8A5A17", ["park", "cemetery"], "#2F7A4B", "hospital", "#B3403A", ["bus", "railway", "ferry_terminal", "harbor"], "#2B62B5", "#5B6577"];
    const poi = (id, minzoom, f) => ekle(id, "symbol", "poi", { minzoom, filter: f, layout: { "text-field": ad, "text-font": duz, "text-size": ["interpolate", ["linear"], ["zoom"], 15, 10.5, 18, 13], "text-max-width": 8, "text-anchor": "top", "text-offset": [0, 0.55], "text-padding": 6, "symbol-sort-key": ["to-number", ["get", "rank"], 99] }, paint: { "text-color": renk, ...hale } });
    poi("yer-1", 15, ["all", yer, ["<=", ["to-number", ["get", "rank"], 99], 12]]); poi("yer-2", 16.5, ["all", yer, [">", ["to-number", ["get", "rank"], 99], 12]]); poi("yer-3", 17.5, ["!", yer]);
    ekle("yazi-mahalle", "symbol", "place", { minzoom: 12, maxzoom: 16.5, filter: sinif("neighbourhood", "quarter", "hamlet"), layout: { "text-field": ad, "text-font": duz, "text-size": 11.5, "text-letter-spacing": 0.03, "text-max-width": 7 }, paint: { "text-color": "#7A8296", ...hale } });
    ekle("yazi-semt", "symbol", "place", { minzoom: 10, maxzoom: 16, filter: sinif("suburb", "village", "island"), layout: { "text-field": ad, "text-font": kalin, "text-size": ["interpolate", ["linear"], ["zoom"], 10, 11, 15, 15], "text-max-width": 7 }, paint: { "text-color": "#56607A", ...hale } });
    ekle("yazi-kent", "symbol", "place", { maxzoom: 14, filter: sinif("city", "town"), layout: { "text-field": ad, "text-font": kalin, "text-size": ["interpolate", ["linear"], ["zoom"], 8, 13, 13, 19], "text-max-width": 8 }, paint: { "text-color": "#2C3750", ...hale } });
    return { version: 8, glyphs: OFM + "/fonts/{fontstack}/{range}.pbf", sources: { ofm: { type: "vector", url: OFM + "/planet", attribution: "" } }, layers: L };
  }

  /* ——— Olaylar ——— */
  const olayli = (o) => { const d = {}; o.on = (ad, f) => { for (const a of ad.split(" ")) (d[a] ||= []).push(f); return o; }; o.ver = (a, e) => { for (const f of d[a] || []) f(e); }; return o; };

  /* ——— Haritaya eklenen öğeler ——— */
  const oge = (o) => { o.addTo = (y) => { if (y.uye) { y.uye.add(o); o.grup = y; if (y.map) o.kur(y.map); } else o.kur(y); return o; }; o.remove = () => { if (o.grup) { o.grup.uye.delete(o); o.grup = null; } if (o.map) { o.sok(); o.map = null; } return o; }; return o; };

  function layerGroup(l = []) {
    const o = oge({ uye: new Set(l) });
    o.kur = (m) => { o.map = m; for (const u of o.uye) u.kur(m); };
    o.sok = () => { for (const u of o.uye) if (u.map) { u.sok(); u.map = null; } };
    o.clearLayers = () => { for (const u of [...o.uye]) { if (u.map) { u.sok(); u.map = null; } o.uye.delete(u); } return o; };
    o.eachLayer = (f) => { for (const u of o.uye) f(u); return o; };
    return o;
  }

  // İşaret: haritayla aynı karede yer değiştiren DOM öğesi. Ekranın dışında kalan işaret boyanmaz.
  function divIcon(o) { return o; }
  function marker(p, o) {
    const el = document.createElement("div"), h = o.icon.html; el.className = "glmk " + (o.icon.className || "");
    if (typeof h === "string") el.innerHTML = h; else el.append(h);
    if (o.interactive === false) el.style.pointerEvents = "none";
    const m = oge(olayli({ p: ll(p), el, gor: true }));
    m.setZIndexOffset = (z) => { if (m.z !== z) { m.z = z; el.style.zIndex = z; } return m; }; m.setZIndexOffset(o.zIndexOffset || 0);
    m.setOpacity = (v) => { el.style.opacity = v; return m; };
    m.getLatLng = () => m.p; m.getElement = () => el;
    m.setLatLng = (q) => { m.p = ll(q); if (m.map) m.yerles(); return m; };
    m.yerles = () => {
      const g = m.map.gl, q = g.project([m.p.lng, m.p.lat]), gor = q.x > -160 && q.y > -120 && q.x < m.map.en + 160 && q.y < m.map.boy + 160;
      if (gor !== m.gor) { m.gor = gor; el.style.display = gor ? "" : "none"; }
      if (gor) el.style.transform = `translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px)${o.yonlu ? ` rotate(${(-g.getBearing()).toFixed(1)}deg)` : ""}`;
    };
    el.addEventListener("click", (e) => { if (!o.interactive && o.interactive != null) return; e.zr = true; m.ver("click", e); });
    m.kur = (map) => { m.map = map; map.isaretler.add(m); map.kutu.append(el); m.yerles(); };
    m.sok = () => { m.map.isaretler.delete(m); el.remove(); };
    return m;
  }

  // Çizgi ve daire: ekran kartının çizdiği katman. Renk ve kalınlık, sınıf adına göre app.css'teki değişkenlerden okunur (stil()).
  let sira = 0;
  const bos = { type: "FeatureCollection", features: [] };
  function katmanOge(tur, veri, o) {
    const k = oge({ id: "zr-" + ++sira, tur, o, soluk: 1 });
    k.veri = veri; k.getElement = () => null;
    k.yaz = () => { const s = k.map && k.map.hazir && k.map.gl.getSource(k.id); if (s) s.setData(k.veri()); };
    k.kur = (map) => { k.map = map; map.cizgiler.add(k); if (map.hazir) k.ac(); };
    k.ac = () => { const g = k.map.gl; if (g.getSource(k.id)) return; g.addSource(k.id, { type: "geojson", data: k.veri(), tolerance: 0.2 }); g.addLayer({ id: k.id, type: tur, source: k.id, ...(tur === "line" ? { layout: { "line-cap": "round", "line-join": "round" } } : {}) }, "yazi-su"); k.imza = ""; k.boya(); };
    k.sok = () => { const m = k.map; m.cizgiler.delete(k); if (m.hazir && m.gl.getLayer(k.id)) { m.gl.removeLayer(k.id); m.gl.removeSource(k.id); } };
    k.boya = () => {
      if (!k.map || !k.map.hazir) return; const b = k.map.stil(k), i = JSON.stringify(b); if (i === k.imza) return; k.imza = i;
      for (const a in b) k.map.gl[a === "visibility" ? "setLayoutProperty" : "setPaintProperty"](k.id, a, b[a]);
    };
    return k;
  }
  function polyline(p, o) {
    let n = p;
    const k = katmanOge("line", () => (n.length > 1 ? { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: n.map((q) => (Array.isArray(q) ? [q[1], q[0]] : [q.lng, q.lat])) } } : bos), o);
    k.setLatLngs = (q) => { if (!q.length && !n.length) return k; n = q; k.yaz(); return k; }; k.getLatLngs = () => n;
    return k;
  }
  function circle(p, o) {
    let c = ll(p), r = o.radius || 0;
    const k = katmanOge("circle", () => ({ type: "Feature", properties: {}, geometry: { type: "Point", coordinates: [c.lng, c.lat] } }), o);
    k.setLatLng = (q) => { c = ll(q); k.yaz(); return k; };
    k.setRadius = (m) => { if (m !== r) { r = m; k.boya(); } return k; };
    k.setStyle = (s) => { Object.assign(o, s); k.boya(); return k; };
    k.yaricap = () => { const t = r / ((40075016.686 * Math.cos(c.lat * RAD)) / 512); return ["interpolate", ["exponential", 2], ["zoom"], 0, t, 22, t * 4194304]; }; // metre → piksel
    return k;
  }

  /* ——— Harita ——— */
  function map(host, a) {
    const o = olayli({ cizgiler: new Set(), isaretler: new Set(), hazir: false });
    const dis = document.createElement("div"); dis.className = "gl-kutu"; host.append(dis);
    const s = a.maxBounds;
    // Tuvalin keskinliği 2 ile sınırlıdır: 3x telefonlarda gözle görülmeyen fazla boyama, kaydırmayı yavaşlatır.
    const g = o.gl = new M.Map({ container: dis, style: bicim(), attributionControl: false, minZoom: a.minZoom - 1, maxZoom: a.maxZoom - 1, maxBounds: [[s[0][1] - 0.35, s[0][0] - 0.3], [s[1][1] + 0.35, s[1][0] + 0.3]],
      center: [(s[0][1] + s[1][1]) / 2, (s[0][0] + s[1][0]) / 2], zoom: a.minZoom, dragRotate: false, pitchWithRotate: false, touchPitch: false, maxPitch: 0, pixelRatio: Math.min(devicePixelRatio || 1, 2), fadeDuration: 150, refreshExpiredTiles: false, canvasContextAttributes: { antialias: false },
      locale: { "Map.Title": "Harita" } });
    g.touchZoomRotate.disableRotation(); g.keyboard.disableRotation();
    o.kutu = document.createElement("div"); o.kutu.className = "gl-isaret"; g.getCanvasContainer().append(o.kutu);
    const boyut = () => { o.en = dis.clientWidth; o.boy = dis.clientHeight; }, yerles = () => { for (const m of o.isaretler) m.yerles(); };
    boyut(); g.on("resize", () => { boyut(); yerles(); }); g.on("move", yerles);
    for (const e of ["movestart", "zoomstart", "moveend", "zoomend", "dragstart", "zoom"]) g.on(e, (x) => o.ver(e, x));
    g.on("click", (e) => { if (!(e.originalEvent && e.originalEvent.zr)) o.ver("click", { latlng: { lat: e.lngLat.lat, lng: e.lngLat.lng } }); });
    g.once("style.load", () => { o.hazir = true; katmanKur(); for (const k of o.cizgiler) k.ac(); gorunum(); });

    // Ekran kartı yetişemezse (hareket sırasında kareler ortalama 34 ms'yi aşarsa) tuvalin keskinliği bir basamak düşürülür; akıcılık öne geçer.
    let son = 0, top = 0, n = 0;
    g.on("movestart", () => { son = 0; });
    g.on("move", () => {
      const t = performance.now(), f = t - son; if (son && f < 400) { top += f; n++; } son = t;
      if (n < 45) return; const yavas = top / n > 34, k = g.getPixelRatio(); top = n = 0;
      if (yavas && k > 1) g.setPixelRatio(k > 1.5 ? 1.5 : 1);
    });

    /* Uydu ve yedek sokak karoları */
    let uydu = false, uyduAc = null, yedek = false, hata = 0, geldi = 0;
    const sokakKat = () => g.getStyle().layers.filter((k) => k.source === "ofm" && k.type !== "symbol").map((k) => k.id);
    let sokakL = null, yaziL = null;
    function katmanKur() {
      sokakL = sokakKat(); yaziL = g.getStyle().layers.filter((k) => k.type === "symbol").map((k) => [k.id, k.paint["text-color"], k.paint["text-halo-color"]]);
      if (uyduAc) { g.addSource("uydu", { type: "raster", tiles: [uyduAc(true)], tileSize: 256, maxzoom: 19 }); g.addLayer({ id: "uydu", type: "raster", source: "uydu", layout: { visibility: "none" }, paint: { "raster-fade-duration": 150 } }, "yazi-su"); }
    }
    function gorunum() {
      if (!o.hazir) return; const v = (x) => (x ? "visible" : "none");
      if (g.getLayer("uydu")) g.setLayoutProperty("uydu", "visibility", v(uydu)); if (g.getLayer("yedek")) g.setLayoutProperty("yedek", "visibility", v(yedek && !uydu));
      for (const id of sokakL) g.setLayoutProperty(id, "visibility", v(!uydu && !yedek));
      for (const [id, r, h] of yaziL) { g.setLayoutProperty(id, "visibility", v(!yedek || uydu)); g.setPaintProperty(id, "text-color", uydu ? "#FFFFFF" : r); g.setPaintProperty(id, "text-halo-color", uydu ? "rgba(12,24,42,.82)" : h); }
    }
    o.katmanlar = (u) => { uyduAc = u; };
    o.uydu = (x) => { uydu = x; gorunum(); };
    // Vektör karoları sunucusu yanıt vermezse OpenStreetMap'in resim karolarına, anahtarlı uydu adresi yanıt vermezse anahtarsız adrese geçilir.
    let uHata = 0, uGeldi = 0;
    g.on("data", (e) => { if (e.dataType !== "source" || !e.tile || e.tile.state !== "loaded") return; if (e.sourceId === "ofm") geldi++; if (e.sourceId === "uydu") uGeldi++; if ((e.sourceId === "ofm" || e.sourceId === "uydu" || e.sourceId === "yedek") && !o.canli) { o.canli = true; o.ver("karo"); } });
    g.on("error", (e) => {
      const k = e.sourceId || (e.source && e.source.id);
      if (k === "uydu") { if (!uGeldi && ++uHata === 3) g.getSource("uydu").setTiles([uyduAc(false)]); }
      else if (k === "yedek" || (!geldi && navigator.onLine === false)) { if (++hata === 6) { o.canli = false; o.ver("karohata"); } }
      if ((k === "ofm" || !k) && !geldi && !yedek) yedekAc();
    });
    function yedekAc() {
      if (yedek || !o.hazir) return; yedek = true;
      g.addSource("yedek", { type: "raster", tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"], tileSize: 256, maxzoom: 19 });
      g.addLayer({ id: "yedek", type: "raster", source: "yedek", paint: { "raster-fade-duration": 150 } }, "uydu"); gorunum(); o.ver("yedek");
    }

    /* Çizgi biçimleri. Kaynak app.css'teki değişkenlerdir; harita kutusunun sınıfı ya da görünüm ayarı değişince yeniden okunur. */
    const ust = host.parentElement, kok = document.documentElement, uyg = host.closest("#app") || kok;
    o.stil = (k) => {
      const c = k.o.className || "", cs = getComputedStyle(ust), d = (n, y) => cs.getPropertyValue(n).trim() || y, sokak = ust.classList.contains("sokak"), eski = ust.classList.contains("yol-eski") ? 0.35 : 1;
      if (k.tur === "circle") return { "circle-radius": k.yaricap(), "circle-color": "#2F6FED", "circle-opacity": 0.13 * bir(k.o.fillOpacity, 1), "circle-stroke-color": "#2F6FED", "circle-stroke-width": 1, "circle-stroke-opacity": 0.45 * bir(k.o.opacity, 1) };
      if (/rt-case/.test(c)) return { "line-color": d("--route-casing", "#FFFFFF"), "line-width": sokak ? 9 : 8, "line-opacity": 0.92 * eski };
      if (/onz-yol/.test(c)) return { "line-color": d("--route", "#0F2A4F"), "line-width": 5, "line-opacity": 1 };
      if (/onz-tasit/.test(c)) return { "line-color": d("--route", "#0F2A4F"), "line-width": 3, "line-opacity": 0.75, "line-dasharray": [0.1, 2.6] };
      if (/rt-main/.test(c)) return { "line-color": d("--route", "#0F2A4F"), "line-width": sokak ? 5 : 3.4, "line-opacity": eski, "line-dasharray": sokak ? [1, 0] : [2.6, 2.1] };
      if (/rt-yeni/.test(c)) return { "line-color": "#F0B429", "line-width": 6.5, "line-opacity": 1 };
      if (/rt-akis/.test(c)) {
        const nav = /nav/.test(c), st = kok.dataset.stil, gizli = !nav && (st === "duz" || kok.dataset.hareket === "az" || uyg.classList.contains("navda") || !sokak);
        return { "line-color": nav ? "#FFFFFF" : d("--route-flow", "#F5C451"), "line-width": nav ? 3 : 2.4, "visibility": gizli ? "none" : "visible", "line-dasharray": akisKare(k, 0) };
      }
      return { "line-color": k.o.color, "line-width": k.o.weight, "line-opacity": bir(k.o.opacity, 1) };
    };
    /* Akan noktalar: çizginin kesik deseni saniyede 12 kez bir adım ilerler. Harita kayarken ve 'akar' sınıfı yokken durur. */
    const ADIM = 10;
    function akisKare(k, n) {
      const nav = /nav/.test(k.o.className), kesik = !nav && kok.dataset.stil === "kesik", dolu = kesik ? 2.6 : 0.05, ara = kesik ? 5.4 : nav ? 8.6 : 8, t = (n / ADIM) * (dolu + ara);
      return t < ara ? [0, +t.toFixed(3), dolu, +(ara - t).toFixed(3)] : [+(t - ara).toFixed(3), ara, +Math.max(0.001, dolu - (t - ara)).toFixed(3), 0];
    }
    let kare = 0, akisI = 0; const az = matchMedia("(prefers-reduced-motion: reduce)");
    const akisT = () => {
      if (!o.hazir || g.isMoving() || document.hidden) return; kare = (kare + 1) % ADIM;
      for (const k of o.cizgiler) if (/rt-akis/.test(k.o.className || "") && k.getLatLngs().length > 1 && g.getLayoutProperty(k.id, "visibility") !== "none") g.setPaintProperty(k.id, "line-dasharray", akisKare(k, kare));
    };
    const akisBak = () => { const c = !az.matches && kok.dataset.hareket !== "az" && ust.classList.contains("akar"); if (c && !akisI) akisI = setInterval(akisT, 1000 / 12); else if (!c && akisI) { clearInterval(akisI); akisI = 0; } };
    let bq = 0; const boya = () => { if (!bq) bq = requestAnimationFrame(() => { bq = 0; for (const k of o.cizgiler) k.boya(); }); };
    const goz = new MutationObserver((l) => { akisBak(); if (l.some((x) => x.target !== ust || ["sokak", "is-sat", "yol-eski"].some((c) => ust.classList.contains(c) !== (" " + x.oldValue + " ").includes(" " + c + " ")))) boya(); });
    goz.observe(ust, { attributes: true, attributeFilter: ["class"], attributeOldValue: true }); goz.observe(kok, { attributes: true }); if (uyg !== kok) goz.observe(uyg, { attributes: true, attributeFilter: ["class"] });

    /* Kamera */
    const z1 = (z) => z - 1, yum = (t) => 1 - Math.pow(1 - t, 3);
    o.getZoom = () => g.getZoom() + 1;
    o.project = (p, z) => { p = ll(p); const n = 256 * Math.pow(2, bir(z, o.getZoom())), q = Math.sin(p.lat * RAD); return nokta(((p.lng + 180) / 360) * n, (0.5 - Math.log((1 + q) / (1 - q)) / (4 * Math.PI)) * n); };
    o.unproject = (p, z) => { const n = 256 * Math.pow(2, bir(z, o.getZoom())); return { lat: (2 * Math.atan(Math.exp(Math.PI * (1 - (2 * p.y) / n))) - Math.PI / 2) / RAD, lng: (p.x / n) * 360 - 180 }; };
    o.latLngToContainerPoint = (p) => { p = ll(p); return g.project([p.lng, p.lat]); };
    o.stop = () => { g.stop(); return o; };
    o.invalidateSize = () => { g.resize(); return o; };
    o.setView = (c, z, q = {}) => { c = ll(c); const h = { center: [c.lng, c.lat], zoom: z1(z) }; if (q.animate === false) g.jumpTo(h); else g.easeTo({ ...h, duration: (q.duration || 0.5) * 1000, easing: yum }); return o; };
    o.panTo = (c, q = {}) => o.setView(c, o.getZoom(), q);
    o.flyTo = (c, z, q = {}) => { c = ll(c); g.flyTo({ center: [c.lng, c.lat], zoom: z1(z), duration: (q.duration || 1) * 1000, curve: 1.25 }); return o; };
    o.fitBounds = (b, q = {}) => {
      const [l, u] = q.paddingTopLeft || [0, 0], [r, al] = q.paddingBottomRight || [0, 0], kx = Math.min(1, (o.en - 60) / Math.max(1, l + r)), ky = Math.min(1, (o.boy - 60) / Math.max(1, u + al));
      const k = g.cameraForBounds(b, { padding: { left: l * kx, right: r * kx, top: u * ky, bottom: al * ky }, maxZoom: z1(q.maxZoom || a.maxZoom), bearing: 0 }); if (!k) return o;
      if (q.animate === false) g.jumpTo({ center: k.center, zoom: k.zoom, bearing: 0 }); else g.flyTo({ center: k.center, zoom: k.zoom, bearing: 0, duration: (q.duration || 1) * 1000, curve: 1.25 }); return o;
    };
    o.flyToBounds = o.fitBounds;
    o.zoomIn = (n = 1) => { g.easeTo({ zoom: g.getZoom() + n, duration: 260 }); return o; }; o.zoomOut = (n = 1) => o.zoomIn(-n);
    // Tarif: konum noktası ekranın ortasından dy kadar aşağıda, gidilen yön yukarıda. Yazılar ve işaretler dik kalır.
    o.izle = (p, z, yon, dy, ms, uc) => { p = ll(p); const h = { center: [p.lng, p.lat], zoom: z1(z), bearing: yon, offset: [0, dy] }; if (uc) g.flyTo({ ...h, duration: ms, curve: 1.25 }); else g.easeTo({ ...h, duration: ms, easing: yum }); };
    o.don = (yon, ms) => { if (ms) g.easeTo({ bearing: yon, duration: ms, easing: yum }); else g.jumpTo({ bearing: yon }); };
    let parmak = 0; const say = (e) => { parmak = e.touches.length; }; for (const e of ["touchstart", "touchend", "touchcancel"]) dis.addEventListener(e, say, { passive: true });
    o.elde = () => parmak > 0;
    o.scrollWheelZoom = { enable: () => g.scrollZoom.enable(), disable: () => g.scrollZoom.disable() };
    o.removeLayer = (k) => k.remove();
    return o;
  }
  const latLngBounds = (l) => { let b = [[180, 90], [-180, -90]]; for (const q of l) { const p = ll(q); b = [[Math.min(b[0][0], p.lng), Math.min(b[0][1], p.lat)], [Math.max(b[1][0], p.lng), Math.max(b[1][1], p.lat)]]; } return b; };
  return { gl: true, map, marker, divIcon, polyline, circle, layerGroup, featureGroup: layerGroup, latLngBounds, bicim };
}
if (globalThis.maplibregl) globalThis.L = ZR_GL(globalThis.maplibregl);

;
/* Durak verisi: ziyaretrehberim.com'daki rota sayfalarından alındı; 27 Aralık 2026’da üç başlıkta yeniden düzenlendi. */
globalThis.ZR_DATA = (() => {
  const BASE = "https://ziyaretrehberim.com/guzergahlar/";
  /* PANEL:BAS · Buradan PANEL:SON satırına kadar olan bölümü yönetici paneli de yazar (/yonetim/). Elle düzenlerken biçimi koru. */
  const ROUTES = [
    {"id":"r1","no":"01","name":"Eyüp ve Ayvansaray","kicker":"Manevi Ziyaretler","concept":"manevi","slug":"sahabe-1","km":"4,8 km","sure":"≈ 3 saat","lede":"Eyüp Sultan’dan Ayvansaray surlarına ve Eğrikapı’ya, ashâbın izinde."},
    {"id":"r2","no":"02","name":"Balat, Karaköy ve Fatih","kicker":"Manevi Ziyaretler","concept":"manevi","slug":"sahabe-2","km":"2,9 km","sure":"≈ 4 saat","lede":"Surlardan Balat’a, Karaköy’den Sultanahmet ile Koca Mustafa Paşa’ya."},
    {"id":"r3","no":"03","name":"Padişah Türbeleri","kicker":"Manevi Ziyaretler","concept":"manevi","slug":"padisah-ziyaretleri","km":"7,0 km","sure":"≈ 4,5 saat","lede":"Eyüp’ten tarihî yarımadaya, Osmanlı sultanları ve hânedânının türbeleri."},
    {"id":"r4","no":"06","name":"Fatih ve Eyüp Camileri","kicker":"Tarihî Camiler","concept":"cami","slug":"fatih-eyup-camileri","km":"11,0 km","sure":"≈ 8 saat","lede":"Mimar Sinan’dan baroka, Eyüp’ten Marmara kıyısına şâheser camiler."},
    {"id":"r5","no":"04","name":"Topkapı’dan Vefa’ya","kicker":"Tarihî Rotalar","concept":"tarihi","slug":"tarihi-mekanlar-gezi","km":"7,6 km","sure":"≈ 9 saat","lede":"Saray, sarnıçlar, çarşılar ve Vefa Bozacısı ile eski İstanbul."},
    {"id":"r6","no":"09","name":"Suriçi Ziyaretleri","kicker":"Hazırlanıyor","concept":"sur","slug":"surici-ziyaretleri","km":"6,5 km","sure":"≈ 3,5 saat","lede":"Bu bölüm hazırlanıyor.","bekle":true},
    {"id":"r7","no":"07","name":"Beyoğlu ve Beşiktaş Camileri","kicker":"Tarihî Camiler","concept":"cami","slug":"beyoglu-besiktas-camileri","km":"8,2 km","sure":"≈ 5 saat","lede":"Azapkapı’dan Ortaköy’e, Haliç ve Boğaz kıyısındaki camiler."},
    {"id":"r8","no":"08","name":"Üsküdar Camileri","kicker":"Tarihî Camiler","concept":"cami","slug":"uskudar-camileri","km":"4,3 km","sure":"≈ 5,5 saat","lede":"İskeleden Çamlıca Tepesi’ne, valide sultanların ve Mimar Sinan’ın Üsküdar’ı."},
    {"id":"r9","no":"05","name":"Galata ve Boğaz","kicker":"Tarihî Rotalar","concept":"tarihi","slug":"galata-ve-bogaz","km":"3,0 km","sure":"≈ 9 saat","lede":"Galata Kulesi’nden saraylara, hisarlara ve Kız Kulesi’ne."},
  ];
  ROUTES.forEach((r) => (r.url = BASE + r.slug + "/"));

  const CONCEPTS = [
    {"id":"manevi","label":"Manevi Ziyaretler","routes":["r1","r2","r3"]},
    {"id":"tarihi","label":"Tarihî Rotalar","routes":["r5","r9"]},
    {"id":"cami","label":"Tarihî Camiler","routes":["r4","r7","r8"]},
  ];

  // [rota, sıra, ad, kısaltma, tür, yer, açıklama, saat, yaklaşık konum?, enlem, boylam, kalıcı anahtar]
  // Kalıcı anahtar durağın kimliğidir: sıra ya da rota değişse de aynı kalır, ziyaretçilerin kayıtlı rotaları bozulmaz.
  const RAW = [
    [0, 1, "Hâlid bin Zeyd Ebû Eyyûb el-Ensârî", "r.a.", "Kabir", "Eyüp Sultan Camii iç avlusu · Merkez Mah.", "Hz. Peygamber’in mihmandârı ve sancaktarı. Kabri fetihten sonra bulunmuş; türbe ve cami Fatih Sultan Mehmed döneminde yapılmıştır.", "Her gün açık · yaz 06:30–23:00, kış 07:30–20:00", 0, 41.04796, 28.93378, "r1-1"],
    [0, 2, "Câbir oğlu Muhammed el-Ensârî", "r.a.", "Kabir", "Düğmeciler Mescidi avlusu · Düğmeciler Cd.", "Mescidin avlusundaki üç kabirden ortadaki; etrafı duvarla çevrili açık bir kabirdir.", "", 0, 41.04714, 28.92704, "r1-2"],
    [0, 3, "Ebü’d-Derdâ", "r.a.", "Makam", "Zal Paşa Cd. · Nişancı", "İlim ve hikmetiyle tanınan sahâbî. Kabri Şam’da anılır; Zal Mahmud Paşa ile Cezerî Kasım Paşa camileri arasındaki bahçeli makam, iki hâcet penceresiyle ziyaret edilir.", "", 0, 41.04404, 28.93591, "r1-3"],
    [0, 4, "Edhem", "rh.a.", "Kabir", "Abdurrahman Şeref Bey Cd. No:26 · Nişancı", "Arpacı Hayreddin Camii’nin karşısındaki köşe türbe; parmaklık ardından görülür. Bazı kaynaklar burayı 15. yüzyılda yaşamış Edhem Baba’nın kabri olarak tanıtır.", "", 0, 41.0423, 28.93574, "r1-4"],
    [0, 5, "Ka’b", "r.a.", "Makam", "Yâ Vedûd Camii karşısı · sur dışı", "Hz. Kâb (Hacı Hüsrev) Mescidi’nin yanındaki türbe; içine girilebilir.", "", 0, 41.03958, 28.94073, "r1-5"],
    [0, 6, "Ebû Şeybe el-Hudrî", "r.a.", "Kabir", "Toklu Dede Haziresi · Toklu İbrahim Dede Sk.", "İki sur arasındaki hazirede, İstanbul’da kabri bilinen sahâbîlerden. Türbe restorasyonun ardından 2 Temmuz 2021’de yeniden ziyarete açılmıştır.", "Pazartesi kapalı · 08:30–17:00", 0, 41.03927, 28.94138, "r1-6"],
    [0, 7, "Hamdullah el-Ensârî", "r.a.", "Kabir", "Toklu Dede Haziresi", "Ebû Şeybe ile aynı çatı altında, ayrı kapıdan girilen türbe.", "Pazartesi kapalı · 08:30–17:00", 0, 41.03934, 28.94135, "r1-7"],
    [0, 8, "Ahmed el-Ensârî", "r.a.", "Kabir", "Toklu Dede Haziresi", "Türbenin karşısında, içinden büyük bir ağacın yükseldiği açık kabir.", "", 0, 41.03923, 28.94119, "r1-8"],
    [0, 9, "Muhammed el-Ensârî", "r.a.", "Kabir", "Ayvansaray Cd. · sura bitişik", "Hatice Sultan Sıbyan Mektebi’nin yanında, surlara yaslanmış türbe; kabir pencereden görülür.", "Pazartesi kapalı · 08:30–17:00", 0, 41.03983, 28.94266, "r1-9"],
    [0, 10, "Câbir bin Abdullah el-Ensârî", "r.anhümâ", "Makam", "Atik Mustafa Paşa (Hz. Câbir) Camii · Çember Sk.", "Çok sayıda hadis rivayet eden meşhur sahâbî. Kabri Medine’de anılır; caminin içindeki makam perde ve yaldızlı kapının ardındadır.", "", 0, 41.03864, 28.94404, "r1-10"],
    [0, 11, "Ebû Zerr-i Gıfârî", "r.a.", "Makam", "Ebûzer Gıfârî Camii bahçesi · Çınarlıçeşme Sk.", "Zühd ve doğruluğuyla anılan büyük sahâbî. Kabri Rebeze’dedir; cami bahçesindeki açık makam kaldırımdan da görülür.", "", 0, 41.03774, 28.94302, "r1-11"],
    [0, 12, "Abdullah el-Hudrî", "r.a.", "Kabir", "Kandilli Türbe Sk. sonu · İvaz Efendi Camii yakını", "Ayvansaray ile Eğrikapı arasında, sur içinde. Kaynaklar yeri tarif eder; kesin nokta için mahalleliye sormak gerekebilir.", "", 1, 41.03795, 28.94055, "r1-12"],
    [0, 13, "Şu’be", "r.a.", "Kabir", "Şişhane Cd. No:35 · Avcı Bey Camii karşısı", "Bir evin bahçesindeki açık kabir; komşu bahçeden geçilerek ziyaret edilir.", "", 0, 41.03525, 28.93994, "r1-13"],
    [0, 14, "Hâfir", "r.a.", "Kabir", "Eğrikapı’nın hemen dışı", "Kapıya bitişik, üstü açık türbe. Kuşatmada şehit düştüğü rivayet edilir.", "", 0, 41.03646, 28.93928, "r1-14"],
    [0, 15, "Abdüssâdık Âmir bin Sâme", "r.a.", "Kabir", "Eğrikapı dışındaki mezarlık", "Surlardan Eyüp’e inen yolun sağındaki kabristanda, Hâfir’e yakın açık türbe. Konum kaynaklardaki tarife göre yaklaşık yerleştirilmiştir.", "", 1, 41.03625, 28.9377, "r1-15"],
    [1, 1, "Abdurrahman Paşa ve Refîki", "rh.a.", "Kabir", "Sulukule surları dibi · Fatih", "Kitapta ashâb arasında anılır; bazı kaynaklar kabrin Sakabaşı Abdullah Paşa’ya ait olduğunu belirtir. Kesin nokta kaynaklarda verilmediğinden yaklaşık gösterilmiştir.", "", 1, 41.0244, 28.9327, "r2-1"],
    [1, 2, "Ebû Sa’îd el-Hudrî", "r.a.", "Makam", "Kariye Camii arkasındaki bahçe · Kariye Türbesi Sk.", "Pek çok hadis rivayet eden ünlü sahâbî. Kabri Medine’de anılır; buradaki türbe makamdır.", "", 0, 41.03141, 28.93922, "r2-2"],
    [1, 3, "Hüsam bin Abdullah", "r.a.", "Kabir", "Paşa Hamamı Cd. × Sultan Çeşme Cd. · yukarı Balat", "Kaynaklarda Abdullah bin Hişâm olarak da geçer; kabri eski hamamın külhanı yanında anılır.", "", 0, 41.03147, 28.94072, "r2-3"],
    [1, 4, "Câfer bin Abdullah el-Ensârî", "r.a.", "Kabir", "Hoca Kasım Günânî Camii avlusu", "Fetih ordusunun sakası olarak anılır; kabri caminin mihrap önündeki avludadır.", "", 0, 41.03171, 28.94189, "r2-4"],
    [1, 5, "Hasan ve Hüseyin Kardeşler", "r.anhümâ", "Kabir", "Hasan Hüseyin Yokuşu · Hoca Kasım Günânî Camii yanı", "Hz. Eyyûb’a imamlık ettikleri nakledilen iki kardeş; kabirleri yokuş üzerindedir.", "", 0, 41.03202, 28.94173, "r2-5"],
    [1, 6, "Abdullah el-Ensârî", "r.a.", "Kabir", "Sultan Çeşme Cd. × Kürkçü Çeşme Cd. · Balat", "Bir evin önündeki küçük bahçede yer alan kabir.", "", 0, 41.0333, 28.94432, "r2-6"],
    [1, 7, "Baba Cafer", "rh.a.", "Makam", "Zindan Han (Baba Cafer Zindanı) alt katı · Eminönü", "Hârûn Reşîd devrinde elçi olarak geldiği ve zindanda vefat ettiği rivayet edilen zat; makamı hanın alt katındadır.", "Pazartesi kapalı · 08:30–17:00", 0, 41.01879, 28.96918, "r2-7"],
    [1, 8, "Vehb bin Huşeyre", "r.a.", "Makam", "Yeraltı Camii · Kemankeş Cd., Karaköy", "Eski Bizans mahzeni Kurşunlu Mahzen’deki camide, arka girişe yakın parmaklıklı odadaki iki makamdan biri.", "", 0, 41.02253, 28.97648, "r2-8"],
    [1, 9, "Amr ibnü’l-Âs", "r.a.", "Makam", "Yeraltı Camii · Karaköy", "Mısır’ın fâtihi büyük kumandan sahâbî. Kabri Mısır’dadır; makamı Vehb bin Huşeyre ile yan yanadır.", "", 0, 41.02253, 28.97648, "r2-9"],
    [1, 10, "Süfyân bin Uyeyne", "rh.a.", "Makam", "Yeraltı Camii · Karaköy", "Hadis ilminin büyük imamlarından (tebe-i tâbiîn); Mekke’de vefat etmiştir. Makamı caminin ayrı bir odasındadır.", "", 0, 41.02253, 28.97648, "r2-10"],
    [1, 11, "Abdurrahmân-ı Şâmî", "r.a.", "Makam", "Kabasakal Cd. × Tevkifhâne Sk. · Cankurtaran", "Sancaktar Baba olarak da bilinir. Sultanahmet’ten Ayasofya’ya yürürken sağda kalan eski tekkenin köşesindeki türbe.", "", 0, 41.0068, 28.97919, "r2-11"],
    [1, 12, "Ali Tablî", "r.a.", "Kabir", "Şehzade Camii çevresi · Kalenderhane Mah.", "Kuşatmada tabl (davul) çalarken şehit olduğu anlatılan zat. Kabri Şehzade külliyesi içinde anılır; nokta yaklaşık gösterilmiştir.", "", 1, 41.01425, 28.95712, "r2-12"],
    [1, 13, "Dâye Hâtun", "r.anhâ", "Kabir", "Sümbül Efendi Camii avlusu · Koca Mustafa Paşa", "Zincirli servinin yanındaki ahşap türbe; fetih ordusuna hizmet eden hanımlardan olduğu nakledilir.", "", 0, 41.00352, 28.92879, "r2-13"],
    [1, 14, "Çifte Sultanlar", "r.anhümâ", "Kabir", "Sümbül Efendi Camii avlusu · Koca Mustafa Paşa", "Hz. Hüseyin’in kızları Fâtıma ve Sakîne olarak anılan (Kerîmeteyn-i Muhteremeyn) açık türbe.", "", 0, 41.00364, 28.92893, "r2-14"],
    [2, 1, "Mihrişah Vâlide Sultan Türbesi", "", "", "Eyüp Sultan Camii yakını, imaretin yanı · Eyüp", "III. Selim’in annesi; 1790’larda tamamlanan Türk barok külliyesi, sebil ve imaretiyle.", "Pazartesi kapalı · yaz 08:30–19:00, kış 08:30–17:00", 0, 41.04839, 28.93423, "r3-1"],
    [2, 2, "Sultan V. Mehmed Reşad Türbesi", "", "", "Haliç kıyısı · Eyüp", "1918’de vefat eden padişahın türbesi; Mimar Kemâleddin’in eseri.", "", 0, 41.0479, 28.93581, "r3-2"],
    [2, 3, "Yavuz Sultan Selim Türbesi", "", "", "Yavuz Selim Camii avlusu · Çarşamba", "Hilâfeti Osmanlı’ya getiren I. Selim; beşinci tepede, Haliç’e bakan caminin avlusundadır.", "Her gün açık · yaz 08:30–19:00, kış 08:30–18:00", 0, 41.02625, 28.95163, "r3-3"],
    [2, 4, "Fatih Sultan Mehmed Türbesi", "", "", "Fatih Camii haziresi", "İstanbul’un fatihi; adını taşıyan külliyenin kıble tarafındaki türbede yatar.", "Her gün açık · yaz 07:00–21:00, kış 07:30–19:00", 0, 41.01929, 28.95028, "r3-4"],
    [2, 5, "Nakşidil Vâlide Sultan Türbesi", "", "", "Fatih Camii külliyesi", "II. Mahmud’un annesi; külliyenin doğusunda, ampir üslûbunda zarif bir türbe.", "", 0, 41.01858, 28.9512, "r3-5"],
    [2, 6, "Şehzade Mehmed Türbesi", "", "", "Şehzade Camii haziresi · Şehzadebaşı", "Kanunî’nin oğlu için Mimar Sinan’ın yaptığı, çinileriyle ünlü türbe.", "Pazartesi kapalı · yaz 08:30–20:00, kış 08:30–17:00", 0, 41.01338, 28.95765, "r3-6"],
    [2, 7, "Kânûnî Sultan Süleyman Türbesi", "", "", "Süleymaniye Camii haziresi", "46 yıl hüküm süren Kânûnî; Sinan’ın Süleymaniye külliyesinde yatar.", "Pazartesi kapalı · yaz 08:30–20:00, kış 08:30–18:00", 0, 41.0157, 28.96447, "r3-7"],
    [2, 8, "Hürrem Sultan Türbesi", "", "", "Süleymaniye Camii haziresi", "Kanunî’nin eşi; çinilerle bezeli türbe, Kanunî’nin hemen yanı başındadır.", "Pazartesi kapalı · 08:30–17:00", 0, 41.01567, 28.96481, "r3-8"],
    [2, 9, "Sultan II. Bayezid Türbesi", "", "", "Beyazıt Camii haziresi", "Erken klasik dönemin padişahı; Beyazıt Camii’nin kıble tarafındaki hazirede yatar.", "Pazartesi kapalı · 08:30–17:00", 0, 41.00982, 28.96559, "r3-9"],
    [2, 10, "Sultan II. Mahmud Türbesi", "", "", "Divanyolu · Çemberlitaş", "II. Mahmud, Abdülaziz ve II. Abdülhamid’in medfun olduğu türbe ve geniş haziresi.", "Pazartesi kapalı · yaz 08:30–20:00, kış 08:30–18:00", 0, 41.00848, 28.97259, "r3-10"],
    [2, 11, "Sultan I. Ahmed Türbesi", "", "", "Sultanahmet Camii külliyesi", "I. Ahmed ile II. Osman ve IV. Murad’ın da yattığı türbe; meydanın kuzey köşesindedir.", "Pazartesi kapalı · yaz 08:30–20:00, kış 08:30–18:00", 0, 41.00679, 28.97698, "r3-11"],
    [2, 12, "Ayasofya Padişah Türbeleri", "", "", "Ayasofya bahçesi · Kabasakal Cd. girişi", "II. Selim, III. Murad ve III. Mehmed’in çinili türbeleri ile şehzadeler türbesi.", "", 0, 41.00787, 28.97965, "r3-12"],
    [2, 13, "Hatice Turhan Vâlide Sultan Türbesi", "", "", "Yeni Cami külliyesi · Eminönü", "Külliyenin bânisi. IV. Mehmed, II. Mustafa, III. Ahmed, I. Mahmud ve III. Osman da burada medfundur.", "Pazartesi kapalı · yaz 08:30–20:00, kış 08:30–17:00", 0, 41.01609, 28.97179, "r3-13"],
    [3, 1, "Eyüp Sultan Camii", "", "", "Eyüp", "Şehrin manevî kalbi; Fatih döneminde yapılan, III. Selim döneminde yenilenen selâtin camii.", "", 0, 41.04796, 28.93378, "r4-1"],
    [3, 2, "Mihrimah Sultan Camii", "", "", "Edirnekapı", "Sinan’ın, surların yanındaki bol ışıklı ve zarif eseri; şehrin en yüksek tepesindedir.", "", 0, 41.02936, 28.9357, "r4-2"],
    [3, 3, "Kariye Camii (Khora)", "", "", "Edirnekapı", "Bizans’ın en güzel mozaik ve freskleri; 2024’te yeniden ibadete açılmıştır.", "09:00–18:00 · yabancı 20 €, ibadet ve T.C. vatandaşları ücretsiz · cuma turistik ziyarete kapalı", 0, 41.03121, 28.93904, "r6-6"],
    [3, 4, "Yavuz Sultan Selim Camii", "", "", "Çarşamba · Fatih", "Beşinci tepede, sade ve heybetli erken klasik cami; Haliç’e nâzırdır.", "", 0, 41.02661, 28.95129, "r4-3"],
    [3, 5, "Fatih Camii", "", "", "Fatih", "Fetihten sonra yapılan ilk büyük külliye; 1766 depreminden sonra yeniden inşa edilmiştir.", "", 0, 41.01975, 28.94976, "r4-4"],
    [3, 6, "Şehzade Camii", "", "", "Şehzadebaşı", "Sinan’ın “çıraklık eserim” dediği rivayet edilen, simetrik klasik cami.", "", 0, 41.01388, 28.95708, "r4-5"],
    [3, 7, "Süleymaniye Camii", "", "", "Süleymaniye", "Sinan’ın “kalfalık eserim” dediği büyük külliye; Haliç’e bakan avlusu ve hazireleriyle.", "", 0, 41.01624, 28.96382, "r4-6"],
    [3, 8, "Rüstem Paşa Camii", "", "", "Tahtakale · Eminönü", "İznik çinileriyle ünlü; çarşının üst katında, sakin ve küçük bir cami.", "", 0, 41.01768, 28.96872, "r4-7"],
    [3, 9, "Yeni Cami", "", "", "Eminönü", "Eminönü’nün simgesi; Hatice Turhan Sultan’ın tamamlattığı külliye.", "", 0, 41.01695, 28.97208, "r4-8"],
    [3, 10, "Nuruosmaniye Camii", "", "", "Çemberlitaş", "Osmanlı barokunun başyapıtlarından; Kapalıçarşı’nın kapısındadır.", "", 0, 41.01034, 28.97041, "r4-9"],
    [3, 11, "Sultan II. Bayezid Camii", "", "", "Beyazıt Meydanı", "Erken klasik dönemin önemli selâtin camilerinden.", "", 0, 41.01028, 28.96528, "r4-10"],
    [3, 12, "Ayasofya", "", "", "Sultanahmet", "Bizans ve Osmanlı mimarisinin eşsiz sentezi; 2020’den beri ibadete açık bir cami.", "İbadet ücretsiz · ziyaretçi galerisi 25 €, 09:00–19:30 · cuma 12:30–14:30 galeri kapalı", 0, 41.00851, 28.98, "r5-4"],
    [3, 13, "Sultanahmet Camii", "", "", "Sultanahmet", "“Mavi Cami”; altı minaresi ve İznik çinileriyle ünlü.", "Namaz vakitleri dışında ziyaret · ücretsiz", 0, 41.00541, 28.97665, "r4-11"],
    [3, 14, "Sokollu Mehmed Paşa Camii", "", "", "Kadırga", "Sinan’ın çini ve oran şâheseri; yamaca ustalıkla yerleştirilmiş külliye.", "", 0, 41.00484, 28.97204, "r4-12"],
    [3, 15, "Küçük Ayasofya Camii", "", "", "Küçükayasofya · Kumkapı", "6. yüzyılda Aziz Sergios ve Bakhos kilisesi olarak yapılmış, sonra camiye dönüştürülmüştür.", "", 0, 41.00274, 28.9722, "r4-13"],
    [4, 1, "Topkapı Sarayı", "", "", "Sultanahmet", "Yaklaşık 400 yıl imparatorluğun yönetim merkezi; Kutsal Emanetler, Harem ve Aya İrini.", "Salı kapalı · 09:00–18:00, kışın gişe 17:00 · kombine bilet: yerli 650 TL, yabancı 3.300 TL", 0, 41.01152, 28.98338, "r5-1"],
    [4, 2, "İstanbul Arkeoloji Müzeleri", "", "", "Gülhane", "İskender Lahdi ve geniş antik eser koleksiyonu; bazı bölümler restorasyon nedeniyle kapalıdır.", "Her gün · yaz 09:00–21:00, kış 09:00–18:30 (gişe 17:30) · yerli 200 TL, yabancı 15 €", 0, 41.01169, 28.98121, "r5-2"],
    [4, 3, "Gülhane Parkı", "", "", "Sarayburnu", "Sarayın dış bahçesi niteliğindeki tarihî park; Haliç ve Boğaz manzarası.", "", 0, 41.01331, 28.98151, "r5-3"],
    [4, 4, "Yerebatan Sarnıcı", "", "", "Sultanahmet", "Bizans su mühendisliğinin başyapıtı; Medusa başlı sütunlarıyla. Haziran 2026’da Vakıflar Genel Müdürlüğü’ne devredilmiştir.", "Her gün · yaz 09:00–19:00, kış 09:00–18:00 · güncel ücret gişede", 0, 41.00848, 28.97838, "r5-5"],
    [4, 5, "Sultanahmet Meydanı (Hipodrom)", "", "", "Sultanahmet", "Dikilitaş, Yılanlı Sütun ve Örme Sütun ile açık hava müzesi.", "", 0, 41.00615, 28.9756, "r5-6"],
    [4, 6, "Türk ve İslam Eserleri Müzesi", "", "", "İbrahim Paşa Sarayı", "Halı, hat ve çini koleksiyonlarıyla Sultanahmet’in sessiz bir durağı.", "Her gün · yaz 09:00–21:00, kış 09:00–18:30 (gişe 17:30) · yerli 200 TL, yabancı 17 €", 0, 41.00628, 28.97491, "r5-7"],
    [4, 7, "Şerefiye Sarnıcı", "", "", "Piyer Loti Cd. · Çemberlitaş", "Uzun süre bir binanın altında unutulmuş küçük sarnıç; restorasyondan sonra ışık gösterileriyle ziyarete açıldı.", "10:00–22:00 · T.C. kimliğiyle 10:00–18:00 arası 1 TL, yabancı 900 TL", 0, 41.00741, 28.9724, "r5-14"],
    [4, 8, "Çemberlitaş", "", "", "Divanyolu", "Konstantin’in porfir sütunu; yanında Sinan’ın tasarladığı hamam.", "", 0, 41.00855, 28.97128, "r5-8"],
    [4, 9, "Kapalıçarşı", "", "", "Beyazıt", "1461’den beri çarşı; binlerce dükkânlık dev kapalı çarşı.", "Pzt–Cmt yaklaşık 08:30–19:00 · pazar ve dinî bayramlarda kapalı", 0, 41.01097, 28.96825, "r5-9"],
    [4, 10, "Sahaflar Çarşısı", "", "", "Beyazıt", "Kapalıçarşı ile Beyazıt Camii arasında, eski ve ikinci el kitap satan dükkânların avlusu. İbrahim Müteferrika’nın büstü buradadır.", "Pazar kapalı · dükkânlar yaklaşık 08:00–19:00", 0, 41.01038, 28.96625, "r5-15"],
    [4, 11, "Bozdoğan Kemeri", "", "", "Saraçhane", "Şehre su taşıyan Bizans su yolunun en görkemli parçası; Atatürk Bulvarı’nın üzerinden geçer. Osmanlılar da yüzyıllarca kullandı ve onardı.", "", 0, 41.01616, 28.95517, "r5-16"],
    [4, 12, "Vefa Bozacısı", "", "", "Vefa · Fatih", "Hacı Sadık Bey’in 1876’da kurduğu bozacı. Boza tarçın ve leblebiyle içilir; dükkân, eski İstanbul semtlerinden Vefa’ya uğramak için güzel bir sebeptir.", "", 0, 41.01532, 28.95842, "r5-17"],
    [4, 13, "Mısır Çarşısı", "", "", "Eminönü", "Baharat ve lezzet çarşısı; Yeni Cami külliyesinin parçası.", "Her gün yaklaşık 08:00–19:30 · dinî bayramlarda kapalı", 0, 41.01646, 28.9711, "r5-10"],
    [4, 14, "Sirkeci Garı", "", "", "Sirkeci", "Avrupa’dan gelen trenlerin son durağı; Şark Ekspresi’nin İstanbul garı olarak ün kazandı.", "", 0, 41.01521, 28.97635, "r5-18"],
    [6, 1, "Azapkapı Sokollu Mehmed Paşa Camii", "", "", "Azapkapı", "Haliç kıyısında, yükseltilmiş bir zemin üzerinde duran zarif Sinan camisi.", "", 0, 41.02505, 28.96781, "r7-1"],
    [6, 2, "Arap Camii", "", "", "Karaköy", "Galata’daki Dominiken San Domenico kilisesinden dönüştürülmüş; çan kulesinden kalma minaresi dikkat çeker. İspanya’dan gelen Endülüslü Müslümanlara verildiği için Arap Camii diye anılır. Yerinde 8. yüzyılda bir cami bulunduğu da rivayet edilir.", "", 0, 41.02434, 28.97107, "r7-2"],
    [6, 3, "Kılıç Ali Paşa Camii", "", "", "Tophane", "Sinan’ın ileri yaşında yaptığı, planı Ayasofya’yı hatırlatan külliye. Yanında aynı adla anılan hamam bulunur.", "", 0, 41.02642, 28.98095, "r7-3"],
    [6, 4, "Nusretiye Camii", "", "", "Tophane", "Yeniçeri Ocağı’nın kaldırılmasının ardından “zafer” anlamına gelen Nusretiye adını aldı. Ampir üslubun İstanbul’daki ilk büyük örneklerindendir.", "", 0, 41.0274, 28.9831, "r7-4"],
    [6, 5, "Cihangir Camii", "", "", "Cihangir", "Kanuni, genç yaşta ölen oğlu Şehzade Cihangir adına Sinan’a yaptırmıştı; yangınlardan sonra bugünkü hâliyle yenilendi. Boğaz’a bakan avlusuyla bilinir.", "", 0, 41.03012, 28.98715, "r7-5"],
    [6, 6, "Dolmabahçe Camii", "", "", "Dolmabahçe", "Bezmiâlem Valide Sultan başlattı, ölümünden sonra oğlu Abdülmecid tamamladı. Deniz kıyısındaki barok-ampir karışık bir yapıdır.", "", 0, 41.03676, 28.99515, "r7-6"],
    [6, 7, "Sinan Paşa Camii", "", "", "Beşiktaş Çarşı", "Rüstem Paşa’nın kardeşi Kaptan Sinan Paşa için yapılan cami; Barbaros Türbesi’nin yakınındadır.", "", 0, 41.04237, 29.00615, "r7-7"],
    [6, 8, "Yıldız Hamidiye Camii", "", "", "Yıldız", "Yıldız Sarayı’nın yanında, padişahın Cuma selamlığı için yaptırdığı neogotik süslemeli cami. 1905’teki suikast girişimi bu caminin önünde oldu.", "", 0, 41.04941, 29.00998, "r7-8"],
    [6, 9, "Ortaköy Camii", "", "", "Ortaköy", "Boğaz Köprüsü’nün dibinde, denizin hemen kıyısındaki neobarok cami. İstanbul fotoğraflarının en bilinen karelerinden biridir.", "", 0, 41.04731, 29.02679, "r7-9"],
    [7, 1, "Mihrimah Sultan Camii (İskele)", "", "", "Üsküdar Meydanı", "Kanuni’nin kızı Mihrimah Sultan için Sinan’ın yaptığı ilk büyük külliyelerden. Önündeki geniş son cemaat yeri iskeleye bakar.", "", 0, 41.02682, 29.01597, "r8-1"],
    [7, 2, "Yeni Valide Camii", "", "", "Üsküdar Merkez", "III. Ahmed annesi Gülnuş Emetullah Valide Sultan için yaptırdı. Valide Sultan’ın türbesi, üstü açık ve kafesli yapısıyla ilgi çeker.", "", 0, 41.02478, 29.01504, "r8-2"],
    [7, 3, "Şemsi Paşa Camii", "", "", "Üsküdar sahili", "Denizin hemen kıyısında, medresesiyle birlikte küçük bir külliye. Halk arasında kubbesine kuş konmadığı söylenir.", "", 0, 41.02594, 29.01136, "r8-3"],
    [7, 4, "Rum Mehmed Paşa Camii", "", "", "Üsküdar sahili", "Üsküdar’ın en eski camilerinden. Yüksek kasnaklı kubbesi Bizans yapılarının etkisini gösterir.", "", 0, 41.02464, 29.01084, "r8-4"],
    [7, 5, "Ayazma Camii", "", "", "Ayazma", "III. Mustafa annesi Mihrişah Kadın ve kardeşi Şehzade Süleyman adına yaptırdı. Barok süslemeli, yüksek bir set üzerindedir.", "", 0, 41.0226, 29.00885, "r8-5"],
    [7, 6, "Selimiye Camii", "", "", "Selimiye", "Nizam-ı Cedid ordusu için kurulan Selimiye Kışlası ile aynı dönemde yapıldı; padişahın kışlaya gelişlerinde kullanılan hünkâr dairesi vardır.", "", 0, 41.00966, 29.01634, "r8-6"],
    [7, 7, "Atik Valide Camii", "", "", "Toptaşı", "III. Murad’ın annesi Nurbanu Sultan için yapılan, Üsküdar’ın en büyük külliyesi. Medrese, darüşşifa, imaret ve hamamıyla bir mahalleyi besleyecek şekilde tasarlanmıştır.", "", 0, 41.01891, 29.02363, "r8-7"],
    [7, 8, "Çinili Camii", "", "", "Çinili", "Duvarları baştan sona İznik ve Kütahya çinileriyle kaplı küçük bir cami. Yakınında aynı bânînin çinili hamamı vardır.", "", 0, 41.0199, 29.02925, "r8-8"],
    [7, 9, "Beylerbeyi Camii", "", "", "Beylerbeyi", "Beylerbeyi iskelesinin yanında, Boğaz kıyısındaki camilerin en eskilerinden. Çinileri başka yapılardan getirilmiştir.", "", 0, 41.04514, 29.04573, "r8-9"],
    [7, 10, "Büyük Çamlıca Camii", "", "", "Çamlıca Tepesi", "Çamlıca Tepesi’nde, Türkiye’nin en büyük camisi olarak inşa edildi. Klasik Osmanlı planını büyük ölçekte yorumlar; altında müze ve kütüphane bulunur.", "", 0, 41.03443, 29.07031, "r8-10"],
    [8, 1, "Galata Kulesi", "", "", "Galata", "14. yüzyılda Cenevizliler tarafından yapılan kule; şehir ve Haliç manzarası.", "Her gün 08:30–23:00, gişe 22:00 · yerli 300 TL, yabancı 30 €", 0, 41.02557, 28.97413, "r5-11"],
    [8, 2, "Tünel ve İstiklal Caddesi", "", "", "Beyoğlu", "1875’te açılan tarihî füniküler; İstiklal’in nostaljik tramvayı.", "", 0, 41.02834, 28.97399, "r5-12"],
    [8, 3, "Dolmabahçe Sarayı", "", "", "Beşiktaş", "19. yüzyılın görkemli sarayı; Boğaz kıyısında.", "Pazartesi kapalı · gişe 09:00–17:00 · yerli 350 TL, yabancı 2.500 TL", 0, 41.03916, 29.00046, "r5-13"],
    [8, 4, "Deniz Müzesi", "", "", "Beşiktaş", "Osmanlı donanmasına ait eserler ve padişahların kullandığı saltanat kayıkları sergilenir.", "Pazartesi kapalı · hafta içi 09:00–17:00, hafta sonu 10:00–18:00, gişe 16:00 · 130 TL (Mart 2026)", 0, 41.04107, 29.00568, "r9-1"],
    [8, 5, "Yıldız Sarayı", "", "", "Yıldız", "II. Abdülhamid’in 33 yıl boyunca yaşadığı ve devleti yönettiği köşk ve kasırlar topluluğu. Şale Köşkü ve Yıldız Sarayı Müzesi gezilebilir.", "Çarşamba kapalı · gişe 09:00–17:00 · yerli 250 TL, yabancı 1.050 TL", 0, 41.05071, 29.0117, "r9-2"],
    [8, 6, "Rumeli Hisarı", "", "", "Rumelihisarı", "Fetihten bir yıl önce, Boğaz’ın en dar yerinde dört buçuk ay gibi kısa bir sürede yapıldı. “Boğazkesen” diye de anılır; bugün müze ve açık hava sahnesidir.", "Pazartesi kapalı · yaz 09:00–19:00, kış 09:00–17:00 (gişe 16:00) · yerli 200 TL, yabancı 6 €", 0, 41.08492, 29.05609, "r9-3"],
    [8, 7, "Beylerbeyi Sarayı", "", "", "Beylerbeyi", "Boğaz’ın Anadolu yakasında, yabancı devlet konuklarının ağırlandığı yazlık saray. Son yıllarında II. Abdülhamid burada yaşadı ve vefat etti.", "Pazartesi kapalı · gişe 09:00–17:00 · güncel ücret gişede", 0, 41.04272, 29.04004, "r9-4"],
    [8, 8, "Kız Kulesi", "", "", "Salacak açıkları", "Üsküdar açığındaki küçük adacıkta yükselen kule. Tarih boyunca gözetleme yeri, deniz feneri ve karantina yeri oldu; çevresinde pek çok efsane anlatılır.", "Her gün · yaz 09:00–21:00, kış 09:00–18:00 (gişe 17:00) · yabancı 27 €, Müzekart geçerli; tekne ücreti ayrı", 0, 41.02109, 29.00414, "r9-5"],
  ];

  // Rehberden kaldırılan duraklar: kalıcı anahtar ve ad. Eski bir bağlantı ya da kayıtlı rota açılınca hangi durağın eksildiği buradan söylenir; satır silinmez.
  const KALKAN = {
    "r6-1": "Yedikule Hisarı",
    "r6-2": "Silivri Kapı",
    "r6-3": "Mevlanakapı",
    "r6-4": "Topkapı ve Panorama 1453",
    "r6-5": "Edirnekapı",
    "r6-7": "Tekfur Sarayı",
  };
  /* PANEL:SON */

  // Başlangıç noktası için hazır seçenekler: yaklaşık noktalardır; işaretlerle üst üste gelmemesi için en yakın durağın ~75 m yanına konuldu.
  const PRESETS = [
    { label: "Eminönü", lat: 41.01721, lng: 28.97125 },
    { label: "Sultanahmet", lat: 41.00615, lng: 28.97649 },
    { label: "Eyüp Sultan", lat: 41.04822, lng: 28.93295 },
    { label: "Edirnekapı", lat: 41.02937, lng: 28.93467 },
    { label: "Galata", lat: 41.02509, lng: 28.97476 },
  ];

  /* Şematik taban haritası: kıyılar elle sadeleştirilmiş yaklaşık çizgilerdir (ölçekli sokak haritası değil). */
  const GEO = {
    europe: [
      [41.1, 28.86], [40.972, 28.86], [40.9755, 28.878], [40.98, 28.895], [40.9865, 28.911],
      [40.9893, 28.9222], [40.9922, 28.929], [40.9972, 28.9368], [41.0008, 28.9455], [40.9978, 28.952],
      [40.9982, 28.959], [41.0018, 28.963], [41.0016, 28.9705], [41.001, 28.9765], [41.0022, 28.982],
      [41.0052, 28.986], [41.01, 28.9875], [41.015, 28.9878], [41.0172, 28.985], [41.0176, 28.98],
      [41.0183, 28.974], [41.0192, 28.9705], [41.02, 28.9685], [41.0218, 28.964], [41.0262, 28.9605],
      [41.03, 28.9545], [41.0335, 28.95], [41.0375, 28.9478], [41.041, 28.9452], [41.044, 28.9415],
      [41.0462, 28.939], [41.048, 28.9382], [41.0512, 28.9375], [41.0555, 28.9388], [41.0605, 28.9408],
      [41.0655, 28.9422], [41.0672, 28.9442], [41.0645, 28.9462], [41.0595, 28.9448], [41.0545, 28.9428],
      [41.0502, 28.943], [41.0468, 28.9458], [41.0432, 28.9502], [41.0396, 28.9548], [41.0346, 28.9612],
      [41.0312, 28.9652], [41.0276, 28.968], [41.0244, 28.9708], [41.0222, 28.9745], [41.0213, 28.9775],
      [41.0221, 28.9812], [41.0246, 28.9838], [41.0276, 28.9872], [41.0306, 28.9906], [41.0346, 28.9937],
      [41.037, 28.9966], [41.0384, 29.002], [41.0398, 29.0052], [41.0412, 29.0078], [41.0432, 29.0128],
      [41.0455, 29.0192], [41.047, 29.0258], [41.0502, 29.0302], [41.0562, 29.0342], [41.0652, 29.0402],
      [41.076, 29.044], [41.1, 29.056],
    ],
    asia: [
      [41.1, 29.1], [41.1, 29.074], [41.08, 29.0665], [41.065, 29.0592], [41.0552, 29.0522],
      [41.0472, 29.0442], [41.0402, 29.0345], [41.0322, 29.0225], [41.0272, 29.0148], [41.0212, 29.0086],
      [41.0152, 29.0088], [41.0102, 29.0106], [41.0002, 29.0152], [40.9922, 29.0222], [40.9802, 29.0262],
      [40.95, 29.03], [40.95, 29.1],
    ],
    walls: [
      [40.9895, 28.9226], [40.9937, 28.9229], [41.0, 28.9222], [41.0063, 28.9218], [41.0141, 28.9218],
      [41.0192, 28.9232], [41.024, 28.929], [41.0298, 28.9349], [41.034, 28.9399], [41.0364, 28.9395],
      [41.0392, 28.9414], [41.0409, 28.9446],
    ],
    bridges: [
      [[41.0188, 28.9722], [41.0222, 28.9745]],
      [[41.0218, 28.964], [41.0244, 28.9708]],
      [[41.044, 28.9415], [41.0468, 28.9458]],
      [[41.0474, 29.0268], [41.0452, 29.041]],
    ],
    isle: [41.0211, 29.0041],
    labels: [
      { t: "Eyüp", lat: 41.0515, lng: 28.9285 },
      { t: "Fatih", lat: 41.0118, lng: 28.9405 },
      { t: "Eminönü", lat: 41.0132, lng: 28.9665, minK: 0.05 },
      { t: "Beyoğlu", lat: 41.0338, lng: 28.9765 },
      { t: "Beşiktaş", lat: 41.0468, lng: 29.0045 },
      { t: "Üsküdar", lat: 41.026, lng: 29.0275 },
      { t: "Kadıköy", lat: 40.9905, lng: 29.0325 },
      { t: "Zeytinburnu", lat: 40.9985, lng: 28.9045 },
      { t: "Haliç", lat: 41.0287, lng: 28.9612, water: 1, rot: -43 },
      { t: "Boğaziçi", lat: 41.0325, lng: 29.0075, water: 1, rot: -52 },
      { t: "Marmara Denizi", lat: 40.9885, lng: 28.968, water: 1 },
      { t: "Kara surları", lat: 41.0102, lng: 28.9183, wall: 1, rot: -90, minK: 0.045 },
    ],
  };

  return { ROUTES, CONCEPTS, RAW, KALKAN, PRESETS, GEO };
})();
if (typeof module !== "undefined") module.exports = globalThis.ZR_DATA;

;
globalThis.ZR_DURAK = {"kural":{"":"Saat bilgisi yok, gitmeden sor","cami":"Genel kural: öğleden en geç bir saat önce açılır, yatsıdan sonra kapanır","avlu":"Saat bilgisi yok, gitmeden sor","dis":"Dışarıdan görülür","acik":"Açık alan, her saat görülür","yok":"Kapalı olabilir, gitmeden sor"},"kontrol":"27 Aralık 2026","d":{"r1-1":["eyup-sultan-turbesi","",0,0,"Eyüp Sultan Türbesi"],"r1-2":["cabir-oglu-muhammed-el-ensari-kabri","avlu",0,0],"r1-3":["ebud-derda-makami","dis",0,0],"r1-4":["edhem-kabri","dis",0,0],"r1-5":["kab-makami","",0,0],"r1-6":["ebu-seybe-el-hudri-turbesi","",0,0],"r1-7":["hamdullah-el-ensari-turbesi","",0,0],"r1-8":["ahmed-el-ensari-kabri","",0,0],"r1-9":["muhammed-el-ensari-turbesi","",0,0],"r1-10":["cabir-bin-abdullah-makami","cami",0,0],"r1-11":["ebu-zerr-i-gifari-makami","dis",0,0],"r1-12":["abdullah-el-hudri-kabri","",0,0],"r1-13":["sube-kabri","",0,0],"r1-14":["hafir-kabri","",0,0],"r1-15":["abdussadik-amir-bin-same-kabri","",0,0],"r2-1":["abdurrahman-pasa-ve-refiki-kabri","",0,0],"r2-2":["ebu-said-el-hudri-makami","",0,0],"r2-3":["husam-bin-abdullah-kabri","",0,0],"r2-4":["cafer-bin-abdullah-el-ensari-kabri","avlu",0,0],"r2-5":["hasan-ve-huseyin-kardesler-kabri","",0,0],"r2-6":["abdullah-el-ensari-kabri","",0,0],"r2-7":["baba-cafer-makami","",0,0],"r2-8":["vehb-bin-huseyre-makami","cami",0,0],"r2-9":["amr-ibnul-as-makami","cami",0,0],"r2-10":["sufyan-bin-uyeyne-makami","cami",0,0],"r2-11":["abdurrahman-i-sami-makami","",0,0],"r2-12":["ali-tabli-kabri","",0,0],"r2-13":["daye-hatun-kabri","avlu",0,0],"r2-14":["cifte-sultanlar-kabri","avlu",0,0],"r3-1":["mihrisah-valide-sultan-turbesi","",0,0],"r3-2":["sultan-resad-turbesi","yok",0,0],"r3-3":["yavuz-sultan-selim-turbesi","",0,0],"r3-4":["fatih-sultan-mehmed-turbesi","",0,0],"r3-5":["naksidil-valide-sultan-turbesi","yok",0,0],"r3-6":["sehzade-mehmed-turbesi","",0,0],"r3-7":["kanuni-sultan-suleyman-turbesi","",0,0],"r3-8":["hurrem-sultan-turbesi","",0,0],"r3-9":["sultan-ikinci-bayezid-turbesi","",0,0],"r3-10":["sultan-ikinci-mahmud-turbesi","",0,0],"r3-11":["sultan-birinci-ahmed-turbesi","",0,0],"r3-12":["ayasofya-padisah-turbeleri","",0,0],"r3-13":["hatice-turhan-sultan-turbesi","",0,0],"r4-1":["eyup-sultan-camii","cami",0,0],"r4-2":["mihrimah-sultan-camii-edirnekapi","cami",0,0],"r6-6":["kariye-camii","",0,30],"r4-3":["yavuz-sultan-selim-camii","cami",0,0],"r4-4":["fatih-camii","cami",0,0],"r4-5":["sehzade-camii","cami",0,0],"r4-6":["suleymaniye-camii","cami",0,0],"r4-7":["rustem-pasa-camii","cami",0,0],"r4-8":["yeni-cami","cami",0,0],"r4-9":["nuruosmaniye-camii","cami",0,0],"r4-10":["beyazit-camii","cami",0,0,"Beyazıt Camii"],"r5-4":["ayasofya","",0,30],"r4-11":["sultanahmet-camii","cami",0,0],"r4-12":["sokollu-mehmed-pasa-camii-kadirga","cami",0,0],"r4-13":["kucuk-ayasofya-camii","cami",0,0],"r5-1":["topkapi-sarayi","",0,120],"r5-2":["istanbul-arkeoloji-muzeleri","",0,60],"r5-3":["gulhane-parki","",0,25],"r5-5":["yerebatan-sarnici","",0,30],"r5-6":["sultanahmet-meydani","acik",0,15],"r5-7":["turk-ve-islam-eserleri-muzesi","",0,45],"r5-14":["serefiye-sarnici","",0,25],"r5-8":["cemberlitas","acik",0,10],"r5-9":["kapalicarsi","",0,40],"r5-15":["sahaflar-carsisi","",0,15],"r5-16":["bozdogan-kemeri","acik",0,10],"r5-17":["vefa-bozacisi","",0,20],"r5-10":["misir-carsisi","",0,20],"r5-18":["sirkeci-gari","dis",0,15],"r7-1":["sokollu-mehmed-pasa-camii-azapkapi","cami",0,0],"r7-2":["arap-camii","cami",0,0],"r7-3":["kilic-ali-pasa-camii","cami",0,0],"r7-4":["nusretiye-camii","cami",0,0],"r7-5":["cihangir-camii","cami",0,0],"r7-6":["dolmabahce-camii","cami",0,0],"r7-7":["sinan-pasa-camii","cami",0,0],"r7-8":["yildiz-hamidiye-camii","cami",0,0],"r7-9":["ortakoy-camii","cami",0,0],"r8-1":["mihrimah-sultan-camii-uskudar","cami",0,0],"r8-2":["yeni-valide-camii","cami",0,0],"r8-3":["semsi-pasa-camii","cami",0,0],"r8-4":["rum-mehmed-pasa-camii","cami",0,0],"r8-5":["ayazma-camii","cami",0,0],"r8-6":["selimiye-camii","cami",0,0],"r8-7":["atik-valide-camii","cami",0,0],"r8-8":["cinili-camii","cami",0,0],"r8-9":["beylerbeyi-camii","cami",0,0],"r8-10":["buyuk-camlica-camii","cami",0,0],"r5-11":["galata-kulesi","",0,40],"r5-12":["istiklal-caddesi-ve-tunel","acik",0,30],"r5-13":["dolmabahce-sarayi","",0,75],"r9-1":["deniz-muzesi","",0,45],"r9-2":["yildiz-sarayi","",0,60],"r9-3":["rumeli-hisari","",0,45],"r9-4":["beylerbeyi-sarayi","",0,45],"r9-5":["kiz-kulesi","",0,45]}};

;
/* Saat notu ve gün planı: durağın saat notunu ("Pazartesi kapalı · yaz 08:30–20:00, kış 08:30–18:00") çözer, "o gün, o saatte açık mı" sorusunu
   cevaplar; durakta geçen süreyi ve taşıtla geçişi tahmin eder. Harita uygulaması, site betiği (site/simdi.js) ve üretim betiği (site/durak.js) aynı dosyayı kullanır.
   İki ayrı soru vardır: durum() yalnızca notun kesin "kapalı" dediği yerde uyarır; acikMi() yalnızca kesin "açık" dediği yerde true döner. Arada kalan null'dur.
   Süreler tahmindir. Durak başına varsayılan ziyaret süresi, rota sayfalarında yazan toplam süreden çıkarıldı; ziyaretçi her durak için değiştirebilir. */
globalThis.ZR_PLAN = (() => {
  "use strict";
  const ZIYARET = { r1: 8, r2: 8, r3: 12, r4: 22, r5: 35, r7: 20, r8: 20, r9: 45 };
  const TASIT_ESIK = 1500, TASIT_HIZ = 250, TASIT_BEKLE = 10; // metre · dakikada metre (15 km/sa) · durağa yürüme ve bekleme
  const GUN = ["pazar", "pazartesi", "salı", "çarşamba", "perşembe", "cuma", "cumartesi"];
  /* Dinî bayramların ilk ve son günü: o günlerde saatler değişir, hiçbir yer için "açık" denmez. Her yıl Diyanet takviminden eklenir. */
  const BAYRAM = [["2027-03-09", "2027-03-11"], ["2027-05-16", "2027-05-19"]];
  const HARF = "a-zçğıöşüâîû", gunVar = (gun, t) => new RegExp("(^|[^" + HARF + "])" + gun + "(?![" + HARF + "])").test(t);
  const dk = (s) => { const m = /(\d{1,2}):(\d{2})/.exec(s); return m ? +m[1] * 60 + +m[2] : null; };
  const araliklar = (t) => [...t.matchAll(/(\d{1,2}:\d{2})\s*[–-]\s*(\d{1,2}:\d{2})/g)].map((m) => [dk(m[1]), dk(m[2])]);
  const yaz = (m) => { const t = ((Math.round(m) % 1440) + 1440) % 1440; return String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0"); };
  const buyuk = (t) => t.charAt(0).toLocaleUpperCase("tr") + t.slice(1);
  const gunNo = (tarih) => { const [y, a, g] = tarih.split("-").map(Number); return new Date(Date.UTC(y, a - 1, g)).getUTCDay(); };
  /* Resmî listelerin dönemleri: yaz 1 Mayıs–1 Ekim, kış 1 Ekim–1 Nisan. Nisan ikisinde de yoktur; o ay mevsim belirsizdir. */
  const mevsim = (tarih) => { const a = +tarih.slice(5, 7); return a >= 5 && a <= 9 ? "yaz" : a === 4 ? "" : "kis"; };

  /* Notun çözülmüş hâli. kapali: [{ g: gün numarası, t }] · mola: [{ g: günler, b, s }] · acik: [{ mev, hs, b, s, gise }] · gise: [{ mev, s }] */
  const BELLEK = new Map();
  function coz(not) {
    if (BELLEK.has(not)) return BELLEK.get(not);
    const c = { kapali: [], mola: [], acik: [], gise: [], liste: false };
    for (const p of not.toLocaleLowerCase("tr").split(" · ")) {
      if (/ziyarete kapalı görün/.test(p)) { c.liste = true; continue; }
      if (p.includes("kapalı")) {
        const g = GUN.map((x, i) => (gunVar(x, p) ? i : -1)).filter((i) => i >= 0), ar = araliklar(p);
        if (ar.length) for (const [b, s] of ar) c.mola.push({ g, b, s }); else for (const i of g) c.kapali.push({ g: i, t: buyuk(p) });
        continue;
      }
      let mev = "";
      for (const x of p.split(/[,(]/)) {
        if (/ arası/.test(x)) continue; // saate göre değişen ücret, açılış saati değil
        const gise = /gişe/.test(x), m = /(^|\s)yaz(ın)?\s/.test(x) ? "yaz" : /(^|\s)kış(ın)?\s/.test(x) ? "kis" : gise ? mev : "", hs = /hafta içi/.test(x) ? 1 : /hafta sonu/.test(x) ? 2 : 0, ar = araliklar(x);
        for (const [b, s] of ar) c.acik.push({ mev: m, hs, b, s, gise });
        if (!ar.length && dk(x) != null) { if (gise) c.gise.push({ mev: m, s: dk(x) }); else if (m === "yaz") c.acik.push({ mev: m, hs, b: null, s: dk(x), gise: false }); }
        mev = m;
      }
    }
    for (const a of c.acik) if (a.b == null) a.b = Math.min(...c.acik.map((x) => (x.b == null ? 1440 : x.b)));
    BELLEK.set(not, c); return c;
  }
  // O gün geçerli olabilecek açılış aralıkları: Nisan'da yaz da kış da listededir.
  function gecerli(c, tarih) {
    const m = mevsim(tarih), g = gunNo(tarih), hs = g === 0 || g === 6 ? 2 : 1, u = (x) => !x.mev || !m || x.mev === m;
    return { acik: c.acik.filter((x) => u(x) && (!x.hs || x.hs === hs)), gise: c.gise.filter(u) };
  }

  /* not: durağın saat notu · tarih: "2026-12-21" · m: varış (gece yarısından dakika) · sure: kalınacak süre.
     Sonuç: null (uyarı yok) ya da { tur: "gun" | "saat", t: kısa uyarı }. */
  function durum(not, tarih, m, sure = 0) {
    if (!not || !tarih) return null;
    const c = coz(not), g = gunNo(tarih), k = c.kapali.find((x) => x.g === g);
    if (c.liste) return { tur: "gun", t: "Listede ziyarete kapalı görünüyor" };
    if (k) return { tur: "gun", t: k.t };
    const o = c.mola.find((x) => (!x.g.length || x.g.includes(g)) && m < x.s && m + sure > x.b);
    if (o) return { tur: "saat", t: `${yaz(o.b)}–${yaz(o.s)} arası kapalı` };
    const L = gecerli(c, tarih).acik; if (!L.length) return null;
    const ilk = Math.min(...L.map((x) => x.b)), son = Math.max(...L.map((x) => x.s));
    if (m < ilk) return { tur: "saat", t: `Açılış ${yaz(ilk)}` };
    if (m >= son) return { tur: "saat", t: `Kapanış ${yaz(son)}` };
    return null;
  }

  /* Gün doğumu, gün batımı ve öğle: güneşin o günkü yerinden, İstanbul için (dakika olarak; NOAA hesabıyla farkı yarım dakikayı geçmez).
     "isik": güneşin 6 dereceye indiği an, akşamın yumuşak ışığı başlar. Yatsı kabacadır ve yalnızca "camiler öğleden bir saat önce açılır, yatsıdan sonra kapanır" kuralını işletir; öğle ve yatsı namaz vakti olarak hiçbir yerde yazılmaz. */
  function gunes(tarih) {
    const [y, a, g] = tarih.split("-").map(Number), n = Date.UTC(y, a - 1, g, 9) / 864e5 - 10957.5, R = Math.PI / 180, fi = 41.02 * R; // n: 1 Ocak 2000 öğlesinden bu yana gün
    const M = (357.529 + 0.98560028 * n) * R, q = 280.459 + 0.98564736 * n, L = (q + 1.915 * Math.sin(M) + 0.02 * Math.sin(2 * M)) * R, e = (23.439 - 0.00000036 * n) * R;
    const dekl = Math.asin(Math.sin(e) * Math.sin(L)), sag = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)) / R, fark = ((q - sag) % 360 + 540) % 360 - 180, ogle = 900 - 4 * 28.97 - 4 * fark;
    const yay = (h) => (Math.acos((Math.sin(h * R) - Math.sin(fi) * Math.sin(dekl)) / (Math.cos(fi) * Math.cos(dekl))) / R) * 4;
    return { ogle, dogus: ogle - yay(-0.83), isik: ogle + yay(6), batis: ogle + yay(-0.83), yatsi: ogle + yay(-17) };
  }
  /* Çizimlerin ışığı: verilen gün ve dakikada "sabah" | "gunduz" | "aksam" | "gece". Sabah gün doğmadan 35 dakika önce başlar, akşam gün battıktan 35 dakika sonra biter.
     "yuk": güneşin gökteki yeri; ufukta 0, doğumdan iki buçuk saat sonra (ve batımdan iki buçuk saat öncesine kadar) 1, ufkun altında eksi. */
  function isik(tarih, m) {
    const g = gunes(tarih), yuk = Math.max(-0.2, Math.min(1, Math.min(m - g.dogus, g.batis - m) / 150));
    return { ad: m < g.dogus - 35 || m > g.batis + 35 ? "gece" : m < g.dogus + 100 ? "sabah" : m < g.batis - 75 ? "gunduz" : "aksam", yuk };
  }
  /* Ayın o andaki evresi: 0 yeni ay, 90 ilk dördün, 180 dolunay, 270 son dördün (derece; ay ile güneş arasındaki açı) */
  function ay(tarih, m = 1260) {
    const [y, a, g] = tarih.split("-").map(Number), n = Date.UTC(y, a - 1, g, 0, m - 180) / 864e5 - 10957.5, R = Math.PI / 180, D = 297.85 + 12.19074912 * n, M = 357.529 + 0.98560028 * n, A = 134.963 + 13.06499295 * n, S = (x) => Math.sin(x * R);
    return (((D + 6.289 * S(A) - 2.1 * S(M) + 1.274 * S(2 * D - A) + 0.658 * S(2 * D)) % 360) + 360) % 360;
  }
  /* Saatlerin değiştiği günler: "bayram", "yilbasi" ya da "". 1 Ocak'ta Milli Saraylar'ın bazı yerleri kapalıdır, müzelerin saati de ayrıca duyurulur; hangisinin açık olduğu notlardan bilinemez. */
  const ozelGun = (tarih) => (BAYRAM.some(([a, b]) => tarih >= a && tarih <= b) ? "bayram" : tarih.endsWith("-01-01") ? "yilbasi" : "");

  /* d: { saat, kural }. Kesin açıksa true, kesin kapalıysa false, bilinmiyorsa null.
     kural: "cami" (genel kural) · "acik" (açık alan) · "dis" (dışarıdan görülür) · "avlu" ya da boş (bilgi yok). */
  function acikMi(d, tarih, m, sure = 0) {
    if (d.saat) {
      if (durum(d.saat, tarih, m, sure)) return false;
      const { acik: L, gise } = gecerli(coz(d.saat), tarih);
      if (L.length) {
        if (ozelGun(tarih)) return null;
        // Birden çok aralık yazıyorsa (Nisan'da yaz ve kış) hepsine uymalıdır; gişe saati varsa varış ondan önce olmalıdır.
        return L.every((x) => m >= x.b && (x.gise ? m + Math.min(sure, 30) <= x.s : m + sure <= x.s)) && gise.every((x) => m <= x.s) ? true : null;
      }
    }
    if (d.kural === "acik") return m >= 420 && m + sure <= 1320 ? true : null;
    const v = gunes(tarih);
    if (d.kural === "dis") return m >= v.dogus && m + sure <= v.batis ? true : null;
    if (d.kural === "cami") return gunNo(tarih) === 5 && m < 870 && m + sure > 720 ? null : m >= v.ogle - 60 && m + sure <= v.yatsi ? true : null;
    return null;
  }
  /* Durak sayfasındaki "şu an" satırı: { tur: "acik" | "kapali", t } ya da söylenecek kesin bir şey yoksa null. */
  function simdi(d, tarih, m) {
    if (!d.saat || ozelGun(tarih)) return null;
    const u = durum(d.saat, tarih, m), c = coz(d.saat), { acik: L, gise } = gecerli(c, tarih);
    if (u && u.tur === "gun") return { tur: "kapali", t: "Bugün kapalı" };
    if (!L.length) return null;
    if (u) return { tur: "kapali", t: u.t.startsWith("Kapanış") ? "Bugün kapandı" : "Şu an kapalı · " + u.t.charAt(0).toLocaleLowerCase("tr") + u.t.slice(1) };
    if (!L.every((x) => m >= x.b && m < x.s)) return null;
    const son = Math.min(...L.map((x) => x.s)), g = gise.length ? Math.min(...gise.map((x) => x.s)) : null;
    if (g != null && m > g) return { tur: "kapali", t: `Gişe kapandı · ${yaz(g)}` };
    return { tur: "acik", t: L.some((x) => x.gise) ? `Şu an açık · gişe ${yaz(son)} saatine kadar` : `Şu an açık · kapanış ${yaz(son)}` + (g != null ? `, gişe ${yaz(g)}` : "") };
  }
  const tasitMi = (kusUcusu, a, b) => kusUcusu > TASIT_ESIK && !(a === "r6" && b === "r6");
  const tasitDk = (m) => TASIT_BEKLE + Math.max(1, Math.round(m / TASIT_HIZ));
  return { ZIYARET, GUN, durum, acikMi, simdi, coz, gunes, isik, ay, mevsim, gunNo, ozelGun, tasitMi, tasitDk, saat: yaz, dk };
})();

;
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

;
/* Arama motoru: hem sitenin arama penceresi (site.js) hem haritadaki durak araması (kaynak/app.js) kullanır. Tamamen tarayıcıda çalışır.
   Her sözcük için sırayla denenir: yazıldığı gibi, eş anlamlısı (wc → tuvalet), ek atılmış hâli (türbelerde → türbe), yazım düzeltmesi (sultn → sultan).
   Kayıt: { ad, bil, ek, metin } ; ad başlık, bil halkın bildiği öteki ad ("Eyüp Sultan Türbesi"), ek yer ve tür gibi kısa bilgi, metin sayfanın yazısıdır. Sonuç kaydın kendisidir. */
const ZR_ARA = (() => {
  // Türkçe harfler ve şapkalar eşit sayılır: "eyup" yazan "Eyüp"ü, "ebu" yazan "Ebû"yu bulur.
  const katla = (t) => String(t || "").toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i").replace(/[’'`.,·:;()“”"!?/–-]/g, " ").replace(/\s+/g, " ").trim();
  const BOS = new Set("ve ile bir bu su o da de mi mu ne surer nerede neresi nasil hangi icin var yok en cok ya veya olan gibi acaba bana ben sen istiyorum ariyorum bul goster".split(" "));
  // Türkçe ekler (katlanmış hâlde), uzundan kısaya. Kökte en az dört harf kalırsa atılır.
  const EK = "lerinde larinda lerinden larindan lerine larina lerin larin leri lari lerde larda lerden lardan lere lara ler lar sinda sinde inda inde unda nda nde dan den tan ten da de ta te nin nun in un yi yu ya ye si su i u a e".split(" ");
  const kokler = (w) => EK.filter((e) => w.endsWith(e) && w.length - e.length >= 4).map((e) => w.slice(0, -e.length));
  const hak = (w) => (w.length < 4 ? 0 : w.length < 7 ? 1 : 2);
  // İki sözcük arasındaki hata sayısı: harf değişmesi, eksiği, fazlası ya da yer değiştirmesi. Sınır aşılırsa 9 döner.
  function uzaklik(a, b, sinir) {
    if (Math.abs(a.length - b.length) > sinir) return 9;
    let e2 = null, e1 = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const s = [i]; let en = i;
      for (let j = 1; j <= b.length; j++) {
        let v = Math.min(e1[j] + 1, s[j - 1] + 1, e1[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, e2[j - 2] + 1);
        s.push(v); if (v < en) en = v;
      }
      if (en > sinir) return 9;
      e2 = e1; e1 = s;
    }
    return e1[b.length] <= sinir ? e1[b.length] : 9;
  }
  /* kayitlar: aranacak liste, es: eş anlamlı öbekleri ([["tuvalet", "wc"], …]). Dönen ara(q):
     { soz: aranan sözcükler, tam: bütün sözcüklere uyanlar, yakin: hiçbiri tam uymadıysa en çok sözcüğe uyanlar, duzeltme: [[yazılan, aranan], …] } */
  function kur(kayitlar, es = []) {
    const L = kayitlar.map((o) => ({ o, a: ` ${katla(o.ad)}${o.bil ? " " + katla(o.bil) : ""} `, n: [o.ad, o.bil].filter(Boolean).map(katla), e: ` ${katla(o.ek)} `, m: ` ${katla(o.metin)} ` }));
    const tamSoz = (w) => (w.length < 4 ? w + " " : w); // kısa eş anlamlı yalnızca tek başına sözcükse sayılır ("wc", "WCAG" içinde aranmaz)
    const ES = es.map((g) => g.map(katla)), sozluk = new Map();
    for (const x of L) for (const [alan, p] of [[x.a, 3], [x.e, 2], [x.m, 1]]) for (const w of alan.split(" ")) if (w.length > 3 && (sozluk.get(w) || 0) < p) sozluk.set(w, p);
    const varMi = (w) => L.some((x) => x.a.includes(w) || x.e.includes(w) || x.m.includes(w));
    const basi = (w) => L.some((x) => x.a.includes(" " + w) || x.e.includes(" " + w) || x.m.includes(" " + w));
    function duzelt(w) {
      const h = hak(w); let en = h + 1, l = [];
      if (!h) return [];
      for (const [t, p] of sozluk) {
        // Yarım yazılmış sözcük de düzeltilir: "suleymn" yazan "süleymaniye"yi bulur.
        const d = Math.min(uzaklik(w, t, h), t.length > w.length ? Math.min(uzaklik(w, t.slice(0, w.length), h), uzaklik(w, t.slice(0, w.length + 1), h)) : 9);
        if (d > h || (t[0] !== w[0] && (d > 1 || (w.length < 6 && (t.slice(1) === w.slice(1) || t === w.slice(1)))))) continue; // kısa sözcükte yalnız ilk harfi farklı olan başka bir sözcüktür (telli, belli, elli)
        if (d < en) { en = d; l = []; }
        if (d === en) l.push([t, p]);
      }
      return l.sort((x, y) => y[1] - x[1] || Math.abs(x[0].length - w.length) - Math.abs(y[0].length - w.length)).slice(0, 5).map((x) => x[0]);
    }
    const bellek = new Map();
    // Bir sözcüğün aranacak biçimleri: [[biçim, ceza], …]
    function bicimler(w, duzeltme) {
      let v = bellek.get(w);
      if (!v) {
        const obek = ES.filter((g) => g.some((x) => x === w || kokler(w).includes(x))), l = [[obek.length ? tamSoz(w) : w, 0]];
        for (const g of obek) for (const x of g) if (x !== w) l.push([tamSoz(x), 2]);
        if (!l.some(([x]) => varMi(x))) for (const k of kokler(w)) if (basi(k)) { l.push([k, 3]); break; }
        let d = null;
        if (!l.some(([x]) => varMi(x))) { const y = duzelt(w); if (y.length) { d = [w, y[0]]; for (const x of y) l.push([x, 6]); } }
        bellek.set(w, (v = { l, d }));
      }
      if (v.d && duzeltme) duzeltme.push(v.d);
      return v.l;
    }
    function puan(x, bic) {
      let en = 0;
      for (const [w, ceza] of bic) {
        const p = x.a.startsWith(" " + w) ? 30 : x.a.includes(" " + w) ? 20 : x.a.includes(w) ? 12 : x.e.includes(" " + w) ? 9 : x.e.includes(w) ? 6 : x.m.includes(" " + w) ? 4 : w.length > 3 && x.m.includes(w) ? 2 : 0;
        if (p) en = Math.max(en, Math.max(1, p - ceza));
      }
      return en;
    }
    return (q) => {
      // Yazılan söz bütün hâlde bir adın kendisiyse o kayıt en önde, adın başıysa ("eyüp sultan" → "Eyüp Sultan Camii") hemen ardında gelir.
      const s = katla(q), butun = (x) => Math.max(0, ...x.n.map((n) => (n === s ? 60 : n.startsWith(s + " ") ? 30 : s.includes(" ") && ` ${n} `.includes(` ${s} `) ? 15 : 0)));
      const hep = s.split(" ").filter(Boolean), soz = hep.some((w) => !BOS.has(w)) ? hep.filter((w) => !BOS.has(w)) : hep, duzeltme = [];
      if (!soz.length) return { soz, tam: [], yakin: [], duzeltme };
      const bic = soz.map((w) => bicimler(w, duzeltme)), tam = [], yakin = [];
      for (const x of L) {
        const p = bic.map((b) => puan(x, b)), n = p.filter(Boolean).length; if (!n) continue;
        const t = p.reduce((a, b) => a + b, 0) + (x.o.onde || 0) + butun(x);
        if (n === soz.length) tam.push([t, x.o]); else if (p.some((v, i) => v >= 9 && soz[i].length > 2)) yakin.push([n * 100 + t, x.o]);
      }
      const sirala = (l) => l.sort((a, b) => b[0] - a[0] || a[1].ad.localeCompare(b[1].ad, "tr")).map((y) => y[1]);
      return { soz, bic: bic.map((b) => b.map((y) => y[0])), tam: sirala(tam), yakin: tam.length ? [] : sirala(yakin), duzeltme };
    };
  }
  // Metinden, aranan sözcüğün geçtiği kısa parça: [[yazı, işaretli mi], …]; sözcük yoksa null.
  function parca(metin, bic, en = 16) {
    const l = String(metin || "").split(/\s+/), hepsi = bic.flat(), uy = (t) => { const k = ` ${katla(t)} `; return hepsi.some((w) => k.includes(" " + (w.endsWith(" ") ? w : w.split(" ")[0]))); };
    const i = l.findIndex(uy); if (i < 0) return null;
    const a = Math.max(0, i - 5), b = Math.min(l.length, a + en);
    return [...(a ? [["… ", false]] : []), ...l.slice(a, b).map((t) => [t + " ", uy(t)]), ...(b < l.length ? [["…", false]] : [])];
  }
  return { katla, kur, parca, uzaklik };
})();
if (typeof module !== "undefined" && module.exports) module.exports = ZR_ARA;

;
globalThis.ZR_YOL_SAKLI = "/a/yuruyus.json?v=2026-12-16.0-f0f0fa2b";
/* Yürüyüş yolu: sokakları izleyen yol çizgisi ve dönüş adımları.
   Hazır rotaların bacakları sitede saklıdır (site/yuruyus.json, kaynak/yuru-yol.py üretir); onlar için hiçbir sunucuya sorulmaz.
   Kalan bacakların hesabı, OpenStreetMap verisiyle çalışan açık yol tarifi sunucusunda (FOSSGIS · routing.openstreetmap.de, OSRM "foot" profili) yapılır.
   Sunucuya yalnızca o bacakların uçlarındaki enlem ve boylam gider; hiçbir şey kaydedilmez. Sunucu yanıt vermezse çağıran taraf düz çizgiye döner. */
globalThis.ZR_YOL = (() => {
  "use strict";
  const TABAN = (globalThis.ZR_YOL_TABAN || "https://routing.openstreetmap.de/routed-foot/route/v1/driving/");
  const PARCA = 24, SURE = 14000, HIZ = 75; // dakikada 75 m (4,5 km/sa): sitedeki sürelerle aynı ölçü
  const mem = new Map(), bekleyen = new Map();
  // Hesaplanan her bacak (iki nokta arası) ayrıca tutulur: durak çıkarınca ya da sıra değişince bilinen bacaklar yeniden istenmez.
  // "İnternetsiz kullanıma hazırla" denirse duraklar arası bacaklar bu cihaza yazılır (yalnızca durak noktaları; ziyaretçinin konumu yazılmaz).
  const DEPO = "zr.cevrimdisi.1", bacak = new Map();
  try { for (const [k, l] of (JSON.parse(localStorage.getItem(DEPO) || "null") || {}).yol || []) bacak.set(k, l); } catch (e) {}
  const k5 = (p) => (+p[0]).toFixed(5) + "," + (+p[1]).toFixed(5);
  const anahtar = (pts) => pts.map(k5).join(";");
  const R = 6371000, rad = Math.PI / 180;
  const olc = (a, b) => { const x = (b[1] - a[1]) * rad * Math.cos(((a[0] + b[0]) / 2) * rad), y = (b[0] - a[0]) * rad; return Math.hypot(x, y) * R; };

  const YON = { left: "Sola dön", right: "Sağa dön", "slight left": "Hafif sola dön", "slight right": "Hafif sağa dön", "sharp left": "Keskin sola dön", "sharp right": "Keskin sağa dön", uturn: "Geri dön" };
  const SIMGE = { left: "sol", right: "sag", "slight left": "sol", "slight right": "sag", "sharp left": "sol", "sharp right": "sag", uturn: "geri", straight: "duz" };
  function adim(st) {
    const m = st.maneuver || {}, t = m.type || "", mod = m.modifier || "", ad = (st.name || "").trim();
    let tx, k = SIMGE[mod] || "duz";
    if (t === "depart") { tx = ad ? ad + " üzerinden yürümeye başla" : "Yürümeye başla"; k = "basla"; }
    else if (t === "arrive") { tx = "Durağa vardın"; k = "var"; }
    else if (/roundabout|rotary/.test(t)) { tx = ad ? "Kavşaktan " + ad + " yönüne geç" : "Kavşaktan geç"; k = "duz"; }
    else if (t === "new name" || t === "continue" || t === "notification" || mod === "straight" || !YON[mod]) { tx = ad ? ad + " boyunca devam et" : "Düz devam et"; k = "duz"; }
    else {
      const on = t === "end of road" ? "Yolun sonunda " : t === "fork" ? "Ayrımda " : "";
      const y = on ? YON[mod].charAt(0).toLocaleLowerCase("tr") + YON[mod].slice(1) : YON[mod];
      tx = on + y + (ad ? ": " + ad : "");
    }
    return { t: tx, d: st.distance || 0, k, ad };
  }
  // Çok kısa adımlar ve art arda gelen aynı "devam et" satırları birleştirilir; okunur bir tarif kalır.
  function sadelestir(list) {
    const out = [];
    for (const a of list) {
      if (a.k === "var") continue;
      const son = out[out.length - 1];
      if (son && ((a.k === "duz" && son.ad === a.ad) || (a.d < 7 && a.k === "duz"))) { son.d += a.d; continue; }
      if (son && son.d < 7 && son.k !== "basla") { a.d += son.d; out[out.length - 1] = a; continue; }
      out.push({ ...a });
    }
    return out;
  }

  // Bir bacağın çizgisi (hat) ve adımları (ham), iki durağın kendisine bağlanır. Sunucudan ve sitedeki dosyadan gelen bacaklar aynı kuraldan geçer.
  function bagla(a, b, hat, ham, d) {
    const A = [+a[0], +a[1]], B = [+b[0], +b[1]]; if (!hat.length) hat.push(A, B);
    const bas = olc(a, hat[0]), son = olc(hat[hat.length - 1], b), duz = olc(a, b);
    // İki durak birbirine, bağlandıkları sokaklardan daha yakınsa (aynı avlu, aynı hazire, aynı yapı) sokağa çıkıp geri dönülmez; doğrudan bağlanır.
    if (duz < bas + son) return { d: duz, pts: [A, B], adim: [] };
    // Durak yoldan içerideyse (avlu, hazire) çizgi durağın kendisine kadar uzatılır.
    if (bas > 4) { hat.unshift(A); for (const ad of ham) ad.i++; }
    if (son > 4) hat.push(B);
    return { d: d + (bas > 4 ? bas : 0) + (son > 4 ? son : 0), pts: hat, adim: sadelestir(ham) };
  }

  /* Sitede saklı bacaklar. Dosya ilk gerektiğinde bir kez iner; inmezse bacaklar eskisi gibi sunucudan istenir. Bacağın anahtarı iki durağın konumudur:
     bir durağın yeri ya da sırası değişirse eski bacak kendiliğinden kullanılmaz olur. */
  const SAKLI = globalThis.ZR_YOL_SAKLI || "", sakli = { v: null, is: null, leg: new Map() };
  function yukle() {
    if (sakli.v || !SAKLI) return Promise.resolve();
    return sakli.is || (sakli.is = fetch(SAKLI, { credentials: "omit" }).then((r) => { if (!r.ok) throw 0; return r.json(); }).then((j) => { if (j && j.bacak && j.ad) sakli.v = j; }).catch(() => { sakli.is = null; }));
  }
  function coz(t) {
    const L = [], son = [0, 0]; let i = 0;
    while (i < t.length) { for (let k = 0; k < 2; k++) { let s = 0, v = 0, c; do { c = t.charCodeAt(i++) - 63; v |= (c & 31) << s; s += 5; } while (c >= 32); son[k] += v & 1 ? ~(v >> 1) : v >> 1; } L.push([son[0] / 1e5, son[1] / 1e5]); }
    return L;
  }
  function sitede(a, b) {
    const k = k5(a) + ";" + k5(b), x = sakli.v && sakli.v.bacak[k]; if (!x) return null;
    if (!sakli.leg.has(k)) sakli.leg.set(k, bagla(a, b, coz(x[1]), x[2].map(([type, modifier, ad, m, i]) => ({ ...adim({ maneuver: { type, modifier }, name: sakli.v.ad[ad] || "", distance: m }), i })), x[0]));
    return sakli.leg.get(k);
  }

  async function iste(pts, signal) {
    const url = TABAN + pts.map((p) => (+p[1]).toFixed(6) + "," + (+p[0]).toFixed(6)).join(";") + "?overview=false&steps=true&geometries=geojson&continue_straight=false";
    const ctl = new AbortController(), zaman = setTimeout(() => ctl.abort(), SURE);
    if (signal) signal.addEventListener("abort", () => ctl.abort(), { once: true });
    try {
      const r = await fetch(url, { signal: ctl.signal, credentials: "omit", referrerPolicy: "strict-origin-when-cross-origin" });
      if (!r.ok) throw new Error("http " + r.status);
      const j = await r.json();
      if (!j || j.code !== "Ok" || !j.routes || !j.routes[0]) throw new Error("yanit");
      return j.routes[0].legs.map((lg, i) => {
        // Her adımın çizgi üzerindeki yeri (i: adımın başladığı noktanın sırası) saklanır; "şu kadar metre sonra dön" hesabı bundan yapılır.
        const hat = [], ham = [];
        for (const st of lg.steps || []) {
          let ilk = -1;
          for (const c of (st.geometry && st.geometry.coordinates) || []) { const q = [c[1], c[0]], s = hat[hat.length - 1]; if (!s || s[0] !== q[0] || s[1] !== q[1]) hat.push(q); if (ilk < 0) ilk = hat.length - 1; }
          const ad = adim(st); ad.i = ilk < 0 ? Math.max(0, hat.length - 1) : ilk; ham.push(ad);
        }
        return bagla(pts[i], pts[i + 1], hat, ham, lg.distance || 0);
      });
    } finally { clearTimeout(zaman); }
  }

  /* pts: [[enlem, boylam], …] (en az iki nokta). Sonuç: { d, legs: [{ d, pts, adim: [{ t, d, k, ad, i }] }] } */
  function yol(pts, { signal } = {}) {
    if (!pts || pts.length < 2) return Promise.resolve({ d: 0, legs: [] });
    const key = anahtar(pts);
    if (mem.has(key)) return Promise.resolve(mem.get(key));
    if (bekleyen.has(key)) return bekleyen.get(key);
    const is = (async () => {
      const bul = () => pts.slice(1).map((b, i) => parca(pts[i], b));
      let legs = bul(); if (!legs.every(Boolean)) { await yukle(); legs = bul(); }
      // Yalnızca bilinmeyen bacaklar sunucuya sorulur; art arda gelenler tek istekte gider.
      for (let i = 0; i < legs.length; i++) {
        if (legs[i]) continue;
        let j = i + 1; while (j < legs.length && !legs[j] && j - i < PARCA) j++;
        (await iste(pts.slice(i, j + 1), signal)).forEach((l, k) => { legs[i + k] = l; bacak.set(k5(pts[i + k]) + ";" + k5(pts[i + k + 1]), l); });
      }
      while (bacak.size > 400) bacak.delete(bacak.keys().next().value);
      const sonuc = { d: legs.reduce((s, l) => s + l.d, 0), legs };
      mem.set(key, sonuc); if (mem.size > 40) mem.delete(mem.keys().next().value);
      return sonuc;
    })();
    bekleyen.set(key, is);
    is.then(() => bekleyen.delete(key), () => bekleyen.delete(key));
    return is;
  }
  const parca = (a, b) => sitede(a, b) || bacak.get(k5(a) + ";" + k5(b)) || null;
  // Bütün bacakları bilinen rota sunucuya sorulmadan kurulur.
  function hazir(pts) {
    const m = mem.get(anahtar(pts)); if (m) return m;
    const legs = pts.slice(1).map((b, i) => parca(pts[i], b));
    return legs.length && legs.every(Boolean) ? { d: legs.reduce((s, l) => s + l.d, 0), legs } : null;
  }
  // Sunucuya ulaşılamayınca: bilinen bacaklar yol olarak, kalanı düz çizgi olarak döner. Hiçbiri bilinmiyorsa null.
  function kismi(pts) {
    let var_ = 0; const legs = pts.slice(1).map((b, i) => { const l = parca(pts[i], b); if (l) { var_++; return l; } return { d: olc(pts[i], b) * 1.3, pts: [[+pts[i][0], +pts[i][1]], [+b[0], +b[1]]], adim: [], duz: true }; });
    return var_ ? { d: legs.reduce((s, l) => s + l.d, 0), legs } : null;
  }
  function sakla(pts, rota) {
    const yol = []; for (let i = 0; i < pts.length - 1; i++) { const l = parca(pts[i], pts[i + 1]); if (l) yol.push([k5(pts[i]) + ";" + k5(pts[i + 1]), l]); }
    try { localStorage.setItem(DEPO, JSON.stringify({ t: Date.now(), rota, yol })); return true; } catch (e) { return false; }
  }
  const saklanan = () => { try { return JSON.parse(localStorage.getItem(DEPO) || "null"); } catch (e) { return null; } };
  const dk = (m) => Math.max(1, Math.round(m / HIZ));
  const SERVIS = { ad: "OpenStreetMap yol tarifi (FOSSGIS)", adres: "routing.openstreetmap.de" };
  return { yol, yukle, hazir, parca, kismi, sakla, saklanan, anahtar, olc, dk, SERVIS };
})();

;
/* Hesap, kayıtlı rotalar ve görünüm ayarları. Sunucu yok: hepsi yalnızca bu cihazda, bu tarayıcıda (localStorage) durur.
   Şifre düz yazıyla saklanmaz; rastgele tuzla PBKDF2-SHA-256 özeti tutulur. Sunucu tarafı kurulduğunda bu dosyanın yerini o alır.
   Görünüm ayarları (rozet rengi, zemin deseni, rota çizgisi, harita işaretleri, hareket) hesaba bağlıdır: giriş yapınca uygulanır,
   çıkış yapınca site varsayılan görünümüne döner. Seçimler <html> üzerine data-… olarak yazılır; gerisini CSS yapar.
   Üç tür hesap vardır: "fb" (e-posta ve şifreyle üyelik, Firebase; aşağıda), "wp" (WordPress.com hesabıyla giriş; aşağıda WP bölümü)
   ve "cihaz" (eski yol: kullanıcı adı ve şifre yalnızca bu cihazda).
   İkisinde de kayıtlı rotalar ve görünüm ayarları bu cihazda durur. */
globalThis.ZR_HESAP = (() => {
  "use strict";
  const K_H = "zr.hesaplar.v1", K_O = "zr.oturum.v1", K_M = "zr.rotalar.v1", K_U = "zr.rotalar.u.", K_G = "zr.gorunum.v1", K_GU = "zr.gorunum.u.";
  const ls = {
    al(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    yaz(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } },
    sil(k) { try { localStorage.removeItem(k); } catch (e) {} },
  };
  const oku = (k, bos) => { try { const v = JSON.parse(ls.al(k) || "null"); return v == null ? bos : v; } catch (e) { return bos; } };
  const kimlik = (ad) => String(ad || "").trim().toLocaleLowerCase("tr");
  const hesaplar = () => { const v = oku(K_H, {}); return v && typeof v === "object" && !Array.isArray(v) ? v : {}; };
  function aktif() { const id = ls.al(K_O), h = hesaplar(); return id && h[id] ? { id, ad: h[id].ad, t: h[id].t, tur: h[id].tur === "wp" || h[id].tur === "fb" ? h[id].tur : "cihaz", kullanici: h[id].kullanici || "", eposta: h[id].eposta || "" } : null; }
  const disHesap = (k) => !!k && (k.tur === "wp" || k.tur === "fb"); // WordPress.com ya da e-postayla (Firebase) açılan hesap
  const cihazHesabiVar = () => Object.values(hesaplar()).some((k) => k && !disHesap(k));
  const anahtar = () => { const a = aktif(); return a ? K_U + a.id : K_M; };
  const gecerli = (r) => r && typeof r.name === "string" && Array.isArray(r.keys) && r.start && typeof r.start.lat === "number";
  const listeOku = (k) => { const v = oku(k, []); return Array.isArray(v) ? v.filter(gecerli) : []; };
  const rotalar = () => listeOku(anahtar());
  const rotalariYaz = (list) => { const ok = ls.yaz(anahtar(), JSON.stringify(list)); duyur(); return ok; };
  const misafirRotalari = () => listeOku(K_M);

  const dinleyen = new Set();
  const duyur = () => { for (const f of dinleyen) { try { f(); } catch (e) {} } };
  const dinle = (f) => { dinleyen.add(f); return () => dinleyen.delete(f); };
  try { window.addEventListener("storage", (e) => { if (!e.key || e.key.indexOf("zr.") === 0) duyur(); }); } catch (e) {}

  // Görünüm seçenekleri. Her listenin ilk değeri varsayılandır.
  const G_SEC = { rozet: ["altin", "lacivert", "zumrut", "gul", "gumus"], desen: ["yildiz", "semse", "yok"], cizgi: ["varsayilan", "altin", "turkuaz", "gul", "yesil"], stil: ["nokta", "kesik", "duz"], isaret: ["karisik", "daire"], hareket: ["acik", "az"] };
  const gDuzelt = (v) => { const o = {}; for (const k in G_SEC) o[k] = v && G_SEC[k].includes(v[k]) ? v[k] : G_SEC[k][0]; return o; };
  const gorunum = () => gDuzelt(aktif() ? oku(K_G, null) : null);
  function gorunumUygula() {
    const o = gorunum(), d = document.documentElement;
    for (const k in o) { if (o[k] === G_SEC[k][0]) d.removeAttribute("data-" + k); else d.setAttribute("data-" + k, o[k]); }
  }
  function gorunumYaz(yeni) {
    const a = aktif(); if (!a) return false;
    const o = gDuzelt({ ...gorunum(), ...yeni }), m = JSON.stringify(o), ok = ls.yaz(K_G, m);
    ls.yaz(K_GU + a.id, m); gorunumUygula(); duyur();
    return ok;
  }
  // Oturum değişince: hesabın kayıtlı görünümü etkin kopyaya alınır; oturum yoksa etkin kopya silinir.
  function gorunumOturum() {
    const a = aktif(), m = a ? ls.al(K_GU + a.id) : null;
    if (m) ls.yaz(K_G, m); else ls.sil(K_G);
    gorunumUygula();
  }
  try { gorunumUygula(); window.addEventListener("storage", (e) => { if (!e.key || e.key === K_G || e.key === K_O) gorunumUygula(); }); } catch (e) {}

  const hex = (buf) => Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
  const kripto = () => (globalThis.crypto && globalThis.crypto.subtle ? globalThis.crypto : null);
  async function ozet(sifre, tuzHex) {
    const c = kripto(); if (!c) throw new Error("guvenli");
    const tuz = new Uint8Array(tuzHex.match(/../g).map((h) => parseInt(h, 16)));
    const anah = await c.subtle.importKey("raw", new TextEncoder().encode(sifre), "PBKDF2", false, ["deriveBits"]);
    return hex(await c.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: tuz, iterations: 150000 }, anah, 256));
  }
  const esit = (a, b) => { if (a.length !== b.length) return false; let f = 0; for (let i = 0; i < a.length; i++) f |= a.charCodeAt(i) ^ b.charCodeAt(i); return f === 0; };

  const AD_KURAL = /^[\p{L}\p{N}._-]{3,24}$/u;
  function denetle(ad, sifre) {
    if (!AD_KURAL.test(String(ad || "").trim())) return "Kullanıcı adı 3–24 karakter olmalı; harf, rakam, nokta, alt çizgi ve tire kullanabilirsin.";
    if (String(sifre || "").length < 6) return "Şifre en az 6 karakter olmalı.";
    return "";
  }
  async function kayit(ad, sifre) {
    const hata = denetle(ad, sifre); if (hata) return { ok: false, hata };
    if (!kripto()) return { ok: false, hata: "Bu tarayıcı güvenli şifre saklamayı desteklemiyor ya da sayfa güvenli (https) adresten açılmadı." };
    const h = hesaplar(), id = kimlik(ad);
    if (h[id]) return { ok: false, hata: "Bu kullanıcı adı zaten var. Giriş yapmayı dene." };
    const tuz = hex(kripto().getRandomValues(new Uint8Array(16)));
    h[id] = { ad: String(ad).trim(), tuz, ozet: await ozet(sifre, tuz), t: Date.now() };
    if (!ls.yaz(K_H, JSON.stringify(h))) return { ok: false, hata: "Tarayıcı kayda izin vermedi. Gizli pencerede olabilirsin." };
    ls.yaz(K_O, id); gorunumOturum(); duyur();
    return { ok: true, misafir: misafirRotalari().length };
  }
  async function giris(ad, sifre) {
    const h = hesaplar(), id = kimlik(ad), kay = h[id];
    if (!kay || disHesap(kay)) return { ok: false, hata: "Böyle bir kullanıcı adı bulunamadı. Yazımı kontrol et ya da hesap oluştur." };
    if (!kripto()) return { ok: false, hata: "Sayfa güvenli (https) adresten açılmadığı için giriş yapılamıyor." };
    if (!esit(await ozet(sifre, kay.tuz), kay.ozet)) return { ok: false, hata: "Şifre yanlış." };
    ls.yaz(K_O, id); gorunumOturum(); duyur();
    return { ok: true, misafir: misafirRotalari().length };
  }
  const kanca = {}; // rotaların hesaba eşitlenmesi (kaynak/esitle.js) açıksa bu anları dinler; kapalıysa boştur
  function cikis() { if (kanca.cikis) kanca.cikis(); ls.sil(K_O); gorunumOturum(); duyur(); }
  async function sifreDegis(eski, yeni) {
    const a = aktif(); if (!a) return { ok: false, hata: "Önce giriş yap." };
    if (String(yeni || "").length < 6) return { ok: false, hata: "Yeni şifre en az 6 karakter olmalı." };
    const h = hesaplar(), kay = h[a.id];
    if (kay.tur === "wp") return { ok: false, hata: "Bu hesabın şifresi WordPress.com'da değiştirilir." };
    if (kay.tur === "fb") return { ok: false, hata: "Bu hesabın şifresi e-postana gelen yenileme bağlantısıyla değiştirilir." };
    if (!esit(await ozet(eski, kay.tuz), kay.ozet)) return { ok: false, hata: "Şimdiki şifre yanlış." };
    kay.tuz = hex(kripto().getRandomValues(new Uint8Array(16))); kay.ozet = await ozet(yeni, kay.tuz);
    return ls.yaz(K_H, JSON.stringify(h)) ? { ok: true } : { ok: false, hata: "Tarayıcı kayda izin vermedi." };
  }
  async function hesabiSil(sifre) {
    const a = aktif(); if (!a) return { ok: false, hata: "Önce giriş yap." };
    const h = hesaplar(), kay = h[a.id];
    if (kay.tur === "fb") return { ok: false, hata: "Bu hesap e-postayla açıldı; silmek için şifreni yaz." };
    if (kay.tur !== "wp" && !esit(await ozet(sifre, kay.tuz), kay.ozet)) return { ok: false, hata: "Şifre yanlış." };
    yerelSil(a.id);
    return { ok: true };
  }
  // Bir hesabın bu cihazdaki her şeyini siler (hesap kaydı, rotaları, görünüm ayarları) ve oturumu kapatır.
  function yerelSil(id) { if (kanca.temizle) kanca.temizle(id); const h = hesaplar(); delete h[id]; ls.yaz(K_H, JSON.stringify(h)); ls.sil(K_U + id); ls.sil(K_GU + id); ls.sil(K_O); gorunumOturum(); duyur(); }
  // Giriş yapmadan kaydedilmiş rotaları hesaba taşır (aynı adlı rota varsa hesaptaki kalır).
  function misafiriTasi() {
    const a = aktif(); if (!a) return 0;
    const m = misafirRotalari(); if (!m.length) return 0;
    const benim = listeOku(K_U + a.id), adlar = new Set(benim.map((r) => r.name));
    const yeni = m.filter((r) => !adlar.has(r.name));
    ls.yaz(K_U + a.id, JSON.stringify([...yeni, ...benim])); ls.sil(K_M); duyur();
    return yeni.length;
  }
  // Bu cihazdaki eski (cihaz türü) bir hesabın rotalarını şimdiki hesaba taşır. Eski hesabın şifresi sorulur: ortak kullanılan bir cihazda
  // başkasının rotaları alınamasın. Aynı adlı rota varsa şimdiki hesaptaki kalır; eski hesap silinmez.
  async function eskidenTasi(ad, sifre) {
    const a = aktif(); if (!a) return { ok: false, hata: "Önce giriş yap." };
    const h = hesaplar(), id = kimlik(ad), kay = h[id];
    if (!kay || disHesap(kay) || id === a.id) return { ok: false, hata: "Bu cihazda böyle bir eski hesap bulunamadı." };
    if (!kripto()) return { ok: false, hata: "Sayfa güvenli (https) adresten açılmadığı için şifre denetlenemiyor." };
    if (!esit(await ozet(sifre, kay.tuz), kay.ozet)) return { ok: false, hata: "Şifre yanlış." };
    const benim = listeOku(K_U + a.id), adlar = new Set(benim.map((r) => r.name)), yeni = listeOku(K_U + id).filter((r) => !adlar.has(r.name));
    if (yeni.length && !ls.yaz(K_U + a.id, JSON.stringify([...yeni, ...benim]))) return { ok: false, hata: "Tarayıcı kayda izin vermedi." };
    const g = ls.al(K_GU + id); if (g && !ls.al(K_GU + a.id)) { ls.yaz(K_GU + a.id, g); gorunumOturum(); }
    duyur();
    return { ok: true, n: yeni.length };
  }

  /* ——— WordPress.com hesabıyla giriş (WordPress.com Connect) ———
     Sunucumuz olmadığı için tarayıcı akışı kullanılır: ziyaretçi WordPress.com'un ekranına gider, orada giriş yapar ya da e-postasıyla hesap açar,
     onay verince bu sayfaya kısa ömürlü bir jetonla döner. Jetonla yalnızca "ben kimim" sorusu sorulur (kapsam: auth); ad ve kullanıcı adı alınır,
     e-posta adresi istenmez, jeton saklanmaz ve adres çubuğundan hemen silinir. Şifre bu siteye hiç gelmez.
     WP_ISTEMCI: developer.wordpress.com/apps üzerinde açılan uygulamanın "Client ID" sayısı. Herkese açık bir sayıdır (giriş adresinde görünür);
     "Client Secret" burada kullanılmaz ve depoya yazılmaz. Sayı boşken bu giriş yolu sitede görünmez. */
  const WP_ISTEMCI = "153668";
  const yerelDeneme = (() => { try { return /^(localhost|127\.0\.0\.1)$/.test(location.hostname); } catch (e) { return false; } })();
  const WP = { istemci: String(yerelDeneme && "ZR_WP_ISTEMCI" in globalThis ? globalThis.ZR_WP_ISTEMCI : WP_ISTEMCI), taban: (yerelDeneme && globalThis.ZR_WP_TABAN) || "https://public-api.wordpress.com" };
  const K_W = "zr.wp.bekleyen", WP_SURE = 15 * 60000;
  const wpAcik = () => !!WP.istemci;
  const wpDonusAdresi = () => location.origin + "/hesabim/";
  // Dönüş adresindeki jeton, başka hiçbir betik adresi okumadan önce alınır ve adres çubuğundan silinir (geçmişte ve yer imlerinde kalmasın).
  let wpGelen = null;
  try {
    const h = new URLSearchParams(location.hash.replace(/^#/, "")), q = new URLSearchParams(location.search);
    if (h.get("access_token") || ((h.get("error") || q.get("error")) && ls.al(K_W))) {
      wpGelen = { jeton: h.get("access_token") || "", hata: h.get("error") || q.get("error") || "", durum: h.get("state") };
      history.replaceState(null, "", location.pathname);
    }
    // Sayfa açıkken adrese sonradan eklenen bir jeton işlenmez, yalnızca adres çubuğundan silinir.
    window.addEventListener("hashchange", () => { if (/(^#|&)access_token=/.test(location.hash)) history.replaceState(null, "", location.pathname + location.search); });
  } catch (e) {}
  function wpBasla() {
    if (!wpAcik()) return { ok: false, hata: "WordPress.com ile giriş henüz açılmadı." };
    let s; try { s = hex(globalThis.crypto.getRandomValues(new Uint8Array(16))); } catch (e) { return { ok: false, hata: "Bu tarayıcı güvenli giriş için gereken rastgele sayıyı üretemiyor." }; }
    if (!ls.yaz(K_W, JSON.stringify({ s, t: Date.now() }))) return { ok: false, hata: "Tarayıcı kayda izin vermedi. Gizli pencerede olabilirsin." };
    location.assign(WP.taban + "/oauth2/authorize?client_id=" + encodeURIComponent(WP.istemci) + "&redirect_uri=" + encodeURIComponent(wpDonusAdresi()) + "&response_type=token&scope=auth&state=" + s);
    return { ok: true };
  }
  // Dönüşü tamamlar. Sonuç: null (dönüş yok) ya da { ok, hata?, ilk?, misafir? }.
  async function wpTamamla() {
    const g = wpGelen; wpGelen = null; if (!g) return null;
    const bek = oku(K_W, null); ls.sil(K_W);
    if (g.hata) return { ok: false, hata: g.hata === "access_denied" ? "Giriş onaylanmadı. İstersen yeniden deneyebilirsin." : "WordPress.com girişi tamamlanamadı. Yeniden dene." };
    // Giriş bu cihazdan, az önce başlatılmış olmalı; WordPress.com "state" değerini geri yollarsa aynı olmalı.
    if (!wpAcik() || !bek || typeof bek.t !== "number" || Date.now() - bek.t > WP_SURE || (g.durum != null && g.durum !== bek.s)) return { ok: false, hata: "Bu giriş isteği bu cihazdan başlatılmamış ya da süresi dolmuş. “WordPress.com ile giriş yap”a yeniden dokun." };
    let kim;
    try {
      // Jeton bizim uygulamamız için mi verilmiş? Bu soru yanıtsız kalırsa (ağ ya da tarayıcı engeli) sonraki istek yine korur:
      // WordPress.com, kimlik isteğine yalnızca jetonun ait olduğu uygulamanın izinli adreslerinden gelince yanıt verir.
      let bilgi = null;
      try { const r = await fetch(WP.taban + "/oauth2/token-info?client_id=" + encodeURIComponent(WP.istemci) + "&token=" + encodeURIComponent(g.jeton), { credentials: "omit" }); bilgi = { ok: r.ok, j: r.ok ? await r.json() : null }; } catch (e) {}
      if (bilgi && (!bilgi.ok || !bilgi.j || String(bilgi.j.client_id) !== WP.istemci)) return { ok: false, hata: "Bu giriş bu site için verilmemiş. “WordPress.com ile giriş yap”a yeniden dokun." };
      const r = await fetch(WP.taban + "/rest/v1.1/me?fields=ID,display_name,username,verified", { headers: { Authorization: "Bearer " + g.jeton }, credentials: "omit" });
      if (!r.ok) throw new Error("http " + r.status);
      kim = await r.json();
    } catch (e) { return { ok: false, hata: "WordPress.com hesabın okunamadı. Bağlantını kontrol edip yeniden dene." }; }
    if (!kim || !/^\d+$/.test(String(kim.ID))) return { ok: false, hata: "WordPress.com hesabın okunamadı. Yeniden dene." };
    if (kim.verified === false) return { ok: false, hata: "WordPress.com e-posta adresini henüz doğrulamamışsın. Sana gelen e-postadaki bağlantıya dokun, sonra yeniden giriş yap." };
    const id = "wp:" + kim.ID, h = hesaplar(), ilk = !h[id];
    h[id] = { t: Date.now(), ...(h[id] || {}), tur: "wp", ad: String(kim.display_name || kim.username || "Üye").trim().slice(0, 60) || "Üye", kullanici: String(kim.username || "").slice(0, 60) };
    if (!ls.yaz(K_H, JSON.stringify(h))) return { ok: false, hata: "Tarayıcı kayda izin vermedi. Gizli pencerede olabilirsin." };
    ls.yaz(K_O, id); gorunumOturum(); duyur();
    return { ok: true, ilk, misafir: misafirRotalari().length };
  }
  const wp = { acik: wpAcik, basla: wpBasla, tamamla: wpTamamla, bekliyor: () => !!wpGelen };

  /* ——— E-posta ve şifreyle üyelik (Google Firebase Authentication) ———
     Sunucumuz olmadığı için hesaplar Firebase'de tutulur; tarayıcı Firebase'in herkese açık REST adresleriyle konuşur (kütüphane yüklenmez).
     Üye olunca e-postaya doğrulama bağlantısı gider; doğrulanmamış adresle giriş yapılmaz. Şifre unutulunca yenileme bağlantısı gider.
     Bu siteye şifre yalnızca Firebase'e iletilmek için girilir; hiçbir yerde saklanmaz. Firebase'in verdiği kısa ömürlü giriş jetonu da saklanmaz:
     oturum, diğer hesaplar gibi yalnızca bu cihazdaki işarettir (rotaların hesaba eşitlenmesi açılırsa yenileme jetonu bu cihazda tutulur, çıkışta silinir). Hesap silme gibi işlemlerde şifre yeniden sorulur.
     FB_API: Firebase projesinin web yapılandırmasındaki "apiKey". Herkese açık bir değerdir (sitede her ziyaretçiye görünür); koruma Firebase'deki
     yetkili alan adı listesinden gelir. Değer boşken bu yol sitede görünmez. Hizmet hesabı anahtarı gibi gizli değerler asla buraya yazılmaz. */
  const FB_API = "AIzaSyDUkHWFpOL_IsLRNJuebKthKVY-Enf8XY8"; // Firebase projesi: ziyaret-rehberim
  const FB = { api: String(yerelDeneme && "ZR_FB_API" in globalThis ? globalThis.ZR_FB_API : FB_API), taban: (yerelDeneme && globalThis.ZR_FB_TABAN) || "https://identitytoolkit.googleapis.com/v1/accounts:" };
  const fbAcik = () => !!FB.api;
  const EPOSTA = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const FB_HATA = {
    EMAIL_EXISTS: "Bu e-posta adresiyle zaten bir hesap var. Giriş yapmayı dene; şifreni unuttuysan “Şifremi unuttum”a dokun.",
    INVALID_LOGIN_CREDENTIALS: "E-posta adresi ya da şifre yanlış.", INVALID_PASSWORD: "E-posta adresi ya da şifre yanlış.", EMAIL_NOT_FOUND: "E-posta adresi ya da şifre yanlış.",
    USER_DISABLED: "Bu hesap kapatılmış.", TOO_MANY_ATTEMPTS_TRY_LATER: "Çok fazla deneme yapıldı. Biraz bekleyip yeniden dene.",
    INVALID_EMAIL: "E-posta adresi geçerli görünmüyor.", MISSING_EMAIL: "E-posta adresini yaz.", MISSING_PASSWORD: "Şifreni yaz.",
    WEAK_PASSWORD: "Şifre çok zayıf. En az 8 karakter kullan.", PASSWORD_DOES_NOT_MEET_REQUIREMENTS: "Şifre kurallara uymuyor. Daha uzun bir şifre dene.",
    OPERATION_NOT_ALLOWED: "E-postayla üyelik henüz açılmadı.", QUOTA_EXCEEDED: "Bugünlük e-posta gönderme sınırı doldu. Yarın yeniden dene.",
    RESET_PASSWORD_EXCEED_LIMIT: "Bugünlük şifre yenileme sınırı doldu. Yarın yeniden dene.",
    INVALID_ID_TOKEN: "Oturum süresi doldu. Yeniden dene.", TOKEN_EXPIRED: "Oturum süresi doldu. Yeniden dene.", CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "Güvenlik için şifreni yeniden yaz.",
    UNAUTHORIZED_DOMAIN: "Bu adres Firebase'de yetkili alan adı olarak eklenmemiş.", INVALID_CONTINUE_URI: "Bu adres Firebase'de yetkili alan adı olarak eklenmemiş.",
    API_KEY_INVALID: "Üyelik ayarı hatalı (Firebase anahtarı).", API_KEY_HTTP_REFERRER_BLOCKED: "Firebase bu siteden gelen isteğe izin vermiyor.",
  };
  async function fbIstek(yol, govde) {
    let r, j = null;
    try {
      r = await fetch(FB.taban + yol + "?key=" + encodeURIComponent(FB.api), { method: "POST", headers: { "Content-Type": "application/json", "X-Firebase-Locale": "tr" }, body: JSON.stringify(govde), credentials: "omit" });
      try { j = await r.json(); } catch (e) {}
    } catch (e) { return { ok: false, kod: "AG", hata: "Bağlantı kurulamadı. İnternetini kontrol edip yeniden dene." }; }
    if (r.ok && j) return { ok: true, j };
    const ham = String((j && j.error && (j.error.message || (j.error.details && j.error.details[0] && j.error.details[0].reason))) || "");
    const kod = ham.split(/[ :]/)[0] || (j && j.error && j.error.status) || "HTTP" + r.status;
    return { ok: false, kod, hata: FB_HATA[kod] || "İşlem tamamlanamadı. Biraz sonra yeniden dene." };
  }
  const fbDonus = () => location.origin + "/hesabim/";
  let fbBekleyen = null; // doğrulanmamış girişte "yeniden gönder" için yalnızca bellekte tutulan kısa ömürlü jeton (5 dk)
  function fbDenetle(eposta, sifre, ad, yeni) {
    if (yeni && String(ad || "").trim().length < 2) return "Adını yaz (en az 2 harf).";
    if (!EPOSTA.test(String(eposta || "").trim())) return "E-posta adresi geçerli görünmüyor.";
    if (yeni && String(sifre || "").length < 8) return "Şifre en az 8 karakter olmalı.";
    if (!yeni && !sifre) return "Şifreni yaz.";
    return "";
  }
  async function fbKayit(ad, eposta, sifre) {
    if (!fbAcik()) return { ok: false, hata: "E-postayla üyelik henüz açılmadı." };
    const hata = fbDenetle(eposta, sifre, ad, true); if (hata) return { ok: false, hata };
    const e = String(eposta).trim(), s = await fbIstek("signUp", { email: e, password: sifre, returnSecureToken: true });
    if (!s.ok) return s;
    const jeton = s.j.idToken;
    await fbIstek("update", { idToken: jeton, displayName: String(ad).trim().slice(0, 60), returnSecureToken: false });
    const m = await fbIstek("sendOobCode", { requestType: "VERIFY_EMAIL", idToken: jeton, continueUrl: fbDonus() });
    return { ok: true, eposta: e, mail: m.ok, hata: m.ok ? "" : m.hata };
  }
  async function fbGiris(eposta, sifre) {
    if (!fbAcik()) return { ok: false, hata: "E-postayla üyelik henüz açılmadı." };
    const hata = fbDenetle(eposta, sifre); if (hata) return { ok: false, hata };
    const s = await fbIstek("signInWithPassword", { email: String(eposta).trim(), password: sifre, returnSecureToken: true });
    if (!s.ok) return s;
    const b = await fbIstek("lookup", { idToken: s.j.idToken });
    const u = b.ok && b.j.users && b.j.users[0];
    if (!u) return { ok: false, hata: b.hata || "Hesap bilgisi okunamadı. Yeniden dene." };
    if (!u.emailVerified) { fbBekleyen = { jeton: s.j.idToken, t: Date.now() }; return { ok: false, dogrulanmadi: true, hata: "E-posta adresini henüz doğrulamadın. Sana gönderdiğimiz e-postadaki bağlantıya dokun, sonra yeniden giriş yap." }; }
    fbBekleyen = null;
    const id = "fb:" + u.localId, h = hesaplar(), ilk = !h[id], e = String(u.email || eposta).trim();
    h[id] = { t: Date.now(), ...(h[id] || {}), tur: "fb", ad: String(u.displayName || e.split("@")[0]).trim().slice(0, 60) || "Üye", eposta: e };
    if (!ls.yaz(K_H, JSON.stringify(h))) return { ok: false, hata: "Tarayıcı kayda izin vermedi. Gizli pencerede olabilirsin." };
    ls.yaz(K_O, id); gorunumOturum(); duyur();
    if (kanca.giris) kanca.giris({ uid: u.localId, jeton: s.j.idToken, yenile: s.j.refreshToken, sure: +s.j.expiresIn || 3600 });
    return { ok: true, ilk, misafir: misafirRotalari().length };
  }
  async function fbDogrulamaTekrar() {
    if (!fbBekleyen || Date.now() - fbBekleyen.t > 5 * 60000) return { ok: false, hata: "Önce e-posta ve şifrenle yeniden giriş yapmayı dene." };
    const m = await fbIstek("sendOobCode", { requestType: "VERIFY_EMAIL", idToken: fbBekleyen.jeton, continueUrl: fbDonus() });
    return m.ok ? { ok: true } : m;
  }
  // Hesap var mı yok mu belli edilmez: kayıtlı olmayan adres için de aynı yanıt verilir.
  async function fbSifreYenile(eposta) {
    if (!fbAcik()) return { ok: false, hata: "E-postayla üyelik henüz açılmadı." };
    const e = String(eposta || "").trim(); if (!EPOSTA.test(e)) return { ok: false, hata: "E-posta adresi geçerli görünmüyor." };
    const m = await fbIstek("sendOobCode", { requestType: "PASSWORD_RESET", email: e, continueUrl: fbDonus() });
    return m.ok || m.kod === "EMAIL_NOT_FOUND" ? { ok: true } : m;
  }
  // Hesabı Firebase'den de siler (şifre yeniden sorulur), sonra bu cihazdaki kayıtları temizler.
  async function fbSil(sifre) {
    const a = aktif(); if (!a || a.tur !== "fb") return { ok: false, hata: "Önce giriş yap." };
    const h = hesaplar(), kay = h[a.id];
    const s = await fbIstek("signInWithPassword", { email: kay.eposta, password: sifre, returnSecureToken: true });
    if (!s.ok) return s.kod === "INVALID_LOGIN_CREDENTIALS" || s.kod === "INVALID_PASSWORD" ? { ok: false, hata: "Şifre yanlış." } : s;
    if ("fb:" + s.j.localId !== a.id) return { ok: false, hata: "Bu şifre bu hesaba ait değil." };
    if (kanca.sil) { const k = await kanca.sil({ uid: s.j.localId, jeton: s.j.idToken }); if (!k.ok) return k; }
    const d = await fbIstek("delete", { idToken: s.j.idToken });
    if (!d.ok) return d;
    yerelSil(a.id);
    return { ok: true };
  }
  const fb = { acik: fbAcik, kayit: fbKayit, giris: fbGiris, dogrulamaTekrar: fbDogrulamaTekrar, sifreYenile: fbSifreYenile, sil: fbSil };

  /* ——— "Ziyaret ettim" işaretleri ———
     Durağın kalıcı anahtarı ve işaretlendiği an. Hesaba bağlı değildir, bu cihazda durur; site sayfaları ve harita aynı kaydı okur. */
  const K_Z = "zr.ziyaret.v1", ANAHTAR = /^[\w-]{1,40}$/;
  const ziyaretler = () => { const v = oku(K_Z, {}), o = {}; for (const k in v) if (ANAHTAR.test(k) && typeof v[k] === "number") o[k] = v[k]; return o; };
  const ziyaretYaz = (o) => { const ok = Object.keys(o).length ? ls.yaz(K_Z, JSON.stringify(o)) : (ls.sil(K_Z), true); duyur(); return ok; };
  const ziyaretIsle = (k, var_, t) => { const o = ziyaretler(); if (var_) o[k] = t || Date.now(); else delete o[k]; return ziyaretYaz(o); };

  return { ziyaretler, ziyaretYaz, ziyaretIsle, aktif, rotalar, rotalariYaz, misafirRotalari, misafiriTasi, kayit, giris, cikis, sifreDegis, hesabiSil, denetle, dinle, gorunum, gorunumYaz, G_SEC, cihazHesabiVar, eskidenTasi, kanca, wp, fb };
})();

;

;
/* Ziyaret Rehberim haritası: şematik harita motoru, konsept seçimi, en yakın rota, kaydetme ve haritalara aktarma. */
(() => {
  "use strict";
  const D = globalThis.ZR_DATA;
  const $ = (s, el = document) => el.querySelector(s);
  const app = $("#app"), mapEl = $("#map"), cv = $("#base"), ctx = cv.getContext("2d"), mkEl = $("#mk"), meEl = $("#me"), tipEl = $("#tip");
  const sheet = $("#sheet"), head = $("#sheet-head"), bodyEl = $("#body"), toastEl = $("#toast"), pickEl = $("#pick"), infoEl = $("#info"), scaleEl = $("#scale");
  const P = { hazir: $("#p-hazir"), kesfet: $("#p-kesfet"), detail: $("#p-detail"), rota: $("#p-rota") };
  const goEl = $("#go"), navEl = $("#nav"), sorEl = $("#sor");
  const RM = matchMedia("(prefers-reduced-motion: reduce)"), DESK = matchMedia("(min-width: 900px)");
  const miniEl = $("#mini"), kutuEl = $("#kutucuk"), oynatEl = $("#oynat"), PLAN = globalThis.ZR_PLAN;
  const HOSTED = !!(window.claude && typeof window.claude.use === "function");
  const REAL = typeof window.L !== "undefined", AKICI = REAL && !!window.L.gl; // Leaflet sayfaya eklendiyse gerçek harita, yoksa şematik çizim
  const capEl = $(".cap");
  const EMBED = /[?&]gomulu=1(?:&|$)/.test(location.search); // site sayfasının içine gömülü görünüm
  const SITE = globalThis.ZR_SITE || "https://ziyaretrehberim.com/";
  const YOL = globalThis.ZR_YOL || null, HESAP = globalThis.ZR_HESAP || null;
  // Yeni ön yüz yayındaysa (ZR_SITE tanımlı) rota sayfası bağlantıları oraya gider.
  if (globalThis.ZR_SITE) D.ROUTES.forEach((r) => { r.url = SITE + "guzergahlar/" + r.slug + "/"; });
  if (EMBED) { app.classList.add("gomulu"); document.documentElement.dataset.theme = "light"; }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const ICON = {
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    loc: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.6"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    walk: '<circle cx="13" cy="4.6" r="1.7"/><path d="M10 21l1.8-5.5-2.3-3 1-4.5 3 1 1.8 3 3 1M10.5 8L7.3 9.6 6.5 13M12.3 15.5L15 21"/>',
    back: '<path d="M14.5 6l-6 6 6 6"/>',
    fwd: '<path d="M9.5 6l6 6-6 6"/>',
    up: '<path d="M6 14.5l6-6 6 6"/>',
    down: '<path d="M6 9.5l6 6 6-6"/>',
    x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    minus: '<path d="M5 12h14"/>',
    spark: '<path d="M11 3l1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
    dl: '<path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 19.5h14"/>',
    ext: '<path d="M14 5h5v5M19 5l-8 8M11 6H6.5A1.5 1.5 0 0 0 5 7.5v10A1.5 1.5 0 0 0 6.5 19h10a1.5 1.5 0 0 0 1.5-1.5V13"/>',
    ara: '<circle cx="10.7" cy="10.7" r="6.2"/><path d="M15.3 15.3L20 20"/>',
    paylas: '<circle cx="6.5" cy="12" r="2.4"/><circle cx="17" cy="6" r="2.4"/><circle cx="17" cy="18" r="2.4"/><path d="M8.6 10.9l6.3-3.7M8.6 13.1l6.3 3.7"/>',
    mark: '<path d="M7 4.5h10a1 1 0 0 1 1 1V20l-6-4-6 4V5.5a1 1 0 0 1 1-1z"/>',
    trash: '<path d="M5 7h14M10 7V4.5h4V7M7 7l1 12.5h8L17 7"/>',
    swap: '<path d="M4 7h3.5c5 0 4.5 10 9.5 10H20M17 14l3 3-3 3M20 7h-3c-1.4 0-2.3.8-3 1.9M17 4l3 3-3 3M4 17h3.5c1.4 0 2.3-.8 3-1.9"/>',
    layers: '<path d="M12 4l8.5 4.5L12 13 3.5 8.5z"/><path d="M3.5 12.5L12 17l8.5-4.5"/><path d="M3.5 16.5L12 21l8.5-4.5"/>',
    hand: '<path d="M12 3v9M12 3l-3 3M12 3l3 3"/><circle cx="12" cy="17" r="3.5"/>',
    sag: '<path d="M7 20v-8a3 3 0 0 1 3-3h8M14.5 5l4 4-4 4"/>',
    sol: '<path d="M17 20v-8a3 3 0 0 0-3-3H6M9.5 5l-4 4 4 4"/>',
    duz: '<path d="M12 20V5M6.5 10.5L12 5l5.5 5.5"/>',
    geri: '<path d="M8 20V9a4 4 0 0 1 8 0v3M12.5 9.5L16 13l3.5-3.5"/>',
    basla: '<circle cx="12" cy="12" r="3.2"/><circle cx="12" cy="12" r="8"/>',
    user: '<circle cx="12" cy="8.5" r="3.6"/><path d="M4.8 20c.9-3.6 3.7-5.4 7.2-5.4s6.3 1.8 7.2 5.4"/>',
    rota: '<circle cx="6" cy="18" r="2.4"/><circle cx="18" cy="6" r="2.4"/><path d="M8.4 18H14a3.5 3.5 0 0 0 0-7h-4a3.5 3.5 0 0 1 0-7h5.6"/>',
    tut: '<path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01" stroke-width="2.8"/>',
    daha: '<path d="M5.5 12h.01M12 12h.01M18.5 12h.01" stroke-width="2.8"/>',
    tasit: '<rect x="5" y="4" width="14" height="13" rx="2.5"/><path d="M5 11h14M8 17v2.5M16 17v2.5M8.5 14h.01M15.5 14h.01"/>',
    takvim: '<rect x="4.5" y="6" width="15" height="13.5" rx="2"/><path d="M4.5 10.5h15M8.5 4v4M15.5 4v4"/>',
    oynat: '<path d="M8 5.5v13l10.5-6.5z"/>',
    dongu: '<path d="M4.5 12a7.5 7.5 0 0 1 13-5.1L19.5 9M19.5 4.5V9H15M19.5 12a7.5 7.5 0 0 1-13 5.1L4.5 15M4.5 19.5V15H9"/>',
    kare: '<path d="M4.5 4.5h6v6h-6zM13.5 4.5h6v6h-6zM4.5 13.5h6v6h-6zM13.5 13.5h2v2M19.5 13.5v3M16.5 19.5h3M13.5 18v1.5"/>',
    yazdir: '<path d="M7.5 9V4.5h9V9M7.5 16.5H5A1.5 1.5 0 0 1 3.5 15v-4.5A1.5 1.5 0 0 1 5 9h14a1.5 1.5 0 0 1 1.5 1.5V15a1.5 1.5 0 0 1-1.5 1.5h-2.5M7.5 13.5h9V20h-9z"/>',
    uyari: '<path d="M12 4L3 19.5h18zM12 10v4.5M12 17h.01"/>',
    nav: '<path d="M12 3l7 17-7-4-7 4z"/>',
    var: '<path d="M6 21V4"/><path d="M6 5h11.5l-2.6 4 2.6 4H6"/>',
  };
  const ic = (n) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;

  /* ——— Coğrafya ——— */
  const RAD = Math.PI / 180, LAT0 = 41.02, LNG0 = 28.955, MX = 111320 * Math.cos(LAT0 * RAD), MY = 111050;
  const proj = (lat, lng) => [(lng - LNG0) * MX, (LAT0 - lat) * MY];
  const unproj = (x, y) => ({ lat: LAT0 - y / MY, lng: LNG0 + x / MX });
  const dist = (a, b) => leg(a, b).d;
  const WALK = 1.3, SPEED = 75;
  const fmtD = (m) => (m < 995 ? Math.max(10, Math.round(m / 10) * 10) + " m" : (m / 1000).toFixed(1).replace(".", ",") + " km");
  const mins = (m) => Math.max(1, Math.round(m / SPEED));
  const fmtT = (m) => { const t = mins(m); return t < 60 ? t + " dk" : Math.floor(t / 60) + " sa" + (t % 60 ? " " + (t % 60) + " dk" : ""); };

  const DEK = globalThis.ZR_DURAK || { kural: { "": "" }, kontrol: "", d: {} }; // durak ekleri: d[anahtar] = [sayfa adı, saat kuralı, kendi kontrol günü, durakta geçen süre]
  const STOPS = D.RAW.map((a, i) => {
    const [x, y] = proj(a[9], a[10]), r = D.ROUTES[a[0]];
    return { id: i, key: a[11] || r.id + "-" + a[1], ek: DEK.d[a[11]] || null, r, n: a[1], name: a[2], hon: a[3], tag: a[4], addr: a[5], desc: a[6], hours: a[7], approx: !!a[8], lat: a[9], lng: a[10], x, y, fx: 0, fy: 0 };
  });
  const BYKEY = new Map(STOPS.map((s) => [s.key, s]));
  /* Saklanan ya da paylaşılan durak anahtarlarını duraklara çevirir. Rehberden kaldırılmış durak (D.KALKAN) sessizce atlanmaz: ziyaretçiye adıyla söylenir. */
  function durakBul(keys) {
    const ids = [], ad = []; let n = 0;
    for (const k of new Set(keys)) { const t = BYKEY.get(k); if (t) ids.push(t.id); else { n++; if (D.KALKAN[k]) ad.push(D.KALKAN[k]); } }
    return { ids, eksik: n ? { n, ad } : null };
  }
  const SAYI = ["", "Bir", "İki", "Üç", "Dört", "Beş", "Altı", "Yedi", "Sekiz", "Dokuz", "On"];
  const sirala = (l) => (l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " ve " + l[l.length - 1]);
  const eksikBas = (e) => `${SAYI[e.n] || e.n} durak artık rehberde yok`;
  const eksikTx = (e) => (e.ad.length ? sirala(e.ad) + (e.ad.length < e.n ? " ve adı bilinmeyen " + (e.n - e.ad.length) + " durak" : "") : "Bu duraklar rehberden kaldırılmış") + ".";
  // Haritanın gezilebilen alanı: merkez İstanbul, ayrıca yönetim panelinden uzak ilçelere (Sarıyer, Şile, Silivri…) eklenen duraklar da içeride kalır.
  const ALAN = STOPS.reduce((a, s) => [Math.min(a[0], s.lat - 0.02), Math.min(a[1], s.lng - 0.03), Math.max(a[2], s.lat + 0.02), Math.max(a[3], s.lng + 0.03)], [40.88, 28.74, 41.2, 29.22]);
  const alanIc = (la, lo) => la >= ALAN[0] && la <= ALAN[2] && lo >= ALAN[1] && lo <= ALAN[3];
  const CONCEPT = new Map(D.CONCEPTS.map((c) => [c.id, c]));
  /* Harita işaretleri: beyaz gövde, ince mürekkep kenar, içinde yerin türünü söyleyen çizgi simge. Renk yoktur (site sahibinin isteği, 27 Aralık 2026);
     rotadaki ve seçili işaret tersine döner: koyu gövde, beyaz çizim. Resimleri aşağıdaki iki işlev çizer (dışarıdan dosya yok) ve CSS’e
     --mk-pin, --mk-top (açık) ile --mk-pin-k, --mk-top-k (koyu) olarak verilir. Yeri yaklaşık olanların kenarı kesiklidir.
     Hesabım › Görünüm’den "hepsi yuvarlak" seçilebilir (html[data-isaret]). */
  const MK_MUREKKEP = "#1F3B64", MK_GOVDE = "M30 77.500C29 77.5 28.2 76.9 27.4 75.700C19.5 63.5 4 48.5 4 30A26 26 0 0 1 56 30C56 48.5 40.5 63.5 32.6 75.700C31.8 76.9 31 77.5 30 77.500Z";
  const mkBoya = (koyu, kesik) => `fill="${koyu ? MK_MUREKKEP : "#fff"}" stroke="${koyu ? "#fff" : MK_MUREKKEP}" stroke-width="${koyu ? 3.6 : 2.6}"${kesik ? ' stroke-dasharray="7 4.5"' : ""}`;
  const mkPin = (koyu, kesik) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 80"><path d="${MK_GOVDE}" ${mkBoya(koyu, kesik)}/></svg>`;
  const mkTop = (koyu, kesik) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60"><circle cx="30" cy="30" r="26.5" ${mkBoya(koyu, kesik)}/></svg>`;
  const mkUrl = (svg) => `url("data:image/svg+xml,${svg.replace(/"/g, "'").replace(/[%#<>]/g, encodeURIComponent)}")`;
  function mkResimler() {
    const kural = (sec, kesik) => `${sec}{--mk-pin:${mkUrl(mkPin(0, kesik))};--mk-top:${mkUrl(mkTop(0, kesik))};--mk-pin-k:${mkUrl(mkPin(1, kesik))};--mk-top-k:${mkUrl(mkTop(1, kesik))}}`;
    const st = document.createElement("style"); st.textContent = kural(".mk", 0) + kural(".mk.approx", 1); document.head.append(st);
  }
  // Yerin türü adından anlaşılır; panelden eklenen yeni durak da kendiliğinden doğru simgeyi alır. Hiçbirine uymayan, başlığının simgesini taşır.
  const MK_TUR = [["saray", /saray|köşk|kasr/i], ["muze", /müze/i], ["kemer", /sarnı|kemer/i], ["hisar", /hisar|\bsur|burç/i], ["kule", /kule/i], ["fincan", /boza|kahve|lokanta/i], ["carsi", /çarşı|bedesten|han\b/i], ["tren", /\bgar/i], ["agac", /park|koru|bahçe/i], ["sutun", /meydan|taş\b|sütun/i]];
  const mkTur = (s) => { const k = s.r.concept; return k === "manevi" ? (/türbe/i.test(s.name) ? "turbe" : "tas") : k === "cami" ? "cami" : (MK_TUR.find(([, d]) => d.test(s.name)) || ["kule"])[0]; };
  const MK_SIMGE = { // 24×24, çizgi
    tas: "M6 21.500h12M8 21.500v-9c0-1.300.7-2 2-2h4c1.300 0 2 .7 2 2v9M12 10.500c-2.600 0-4.300-1.200-4.300-3 0-1.300.9-2.200 2.200-2.500.2-1.600 1-2.500 2.100-2.500s1.900.9 2.100 2.500c1.300.3 2.200 1.200 2.200 2.500 0 1.800-1.700 3-4.300 3zM10.500 14.500h3M10.500 17.500h3",
    turbe: "M4 21.500h16M12 2v2.500M6 11c.2-3.800 2.600-6.200 6-6.500 3.400.3 5.800 2.700 6 6.500M4.500 11h15v2.500h-15zM6 13.500v8M18 13.500v8M9.800 21.500v-3a2.200 2.200 0 0 1 4.400 0v3",
    cami: "M2 21.500h20M12 3v2.500M7.500 12c.2-3.700 1.900-6 4.500-6.500 2.600.5 4.300 2.800 4.500 6.500M6.500 12h11v9.500M6.500 12v9.500M10 21.500v-3a2 2 0 0 1 4 0v3M3.500 21.500V7l.8-3 .7 3v14.500M19 21.500V7l.7-3 .8 3v14.500",
    saray: "M3 21.500h18M3 9.500 12 4l9 5.500zM5 9.500v9M9.700 9.500v9M14.300 9.500v9M19 9.500v9M4 18.500h16",
    muze: "M9 3h6M10 3v3c-2.500 1-4 3-4 5.700 0 3.300 2 5.800 4 7.300v2.500h4V19c2-1.500 4-4 4-7.300C18 9 16.500 7 14 6V3M8.500 21.500h7M6.300 10.500h11.400M6.500 14h11",
    kemer: "M2.500 5h19M2.500 8.500h19M3 8.500v12.500M21 8.500v12.500M12 13.500V21M4.800 21v-5.200a2.700 2.700 0 0 1 5.400 0V21M13.800 21v-5.200a2.700 2.700 0 0 1 5.400 0V21",
    hisar: "M2.500 21.500h19M4 21.500V5h2.500v2.500H9V5h2.500v4h1V5H15v2.500h2.500V5H20v16.500M9.500 21.500V17a2.500 2.500 0 0 1 5 0v4.500",
    kule: "M5 21.500h14M12 1.500v2.300M12 3.800l4 6H8zM7.300 9.800h9.400M7.300 13h9.400M8.300 9.800V13M15.700 9.800V13M8.700 13l-.7 8.500M15.300 13l.7 8.500M10.700 21.500v-2a1.300 1.300 0 0 1 2.600 0v2",
    fincan: "M4.500 9.500h12v4.300c0 3-2.300 5.200-6 5.200s-6-2.200-6-5.200zM16.500 11h1.300a2.300 2.300 0 0 1 0 4.600h-1.600M6 21.500h9M8.500 6.500c-1-1.300 1-2 0-3.500M12.500 6.500c-1-1.300 1-2 0-3.500",
    carsi: "M4.500 3.500h15l2 5.500h-19zM2.500 9c0 1.500 1 2.500 2.400 2.500S7.200 10.500 7.200 9c0 1.500 1 2.500 2.400 2.500S12 10.500 12 9c0 1.500 1 2.500 2.400 2.500s2.400-1 2.400-2.500c0 1.500 1 2.500 2.300 2.500S21.500 10.500 21.500 9M4.500 11.500v9.500h15v-9.500M9.500 21v-5.500h5V21",
    tren: "M8 3h8a3 3 0 0 1 3 3v8.500a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zM5 11.500h14M12 5.500v6M8.500 14.500h.01M15.500 14.500h.01M8.500 17.500l-2.500 4M15.500 17.500l2.500 4",
    agac: "M12 21.500V11M12 16l3-2.500M12 14l-2.500-2M8.500 17c-2.700 0-4.700-1.900-4.700-4.400 0-1.900 1.200-3.400 2.900-4C6.900 5.500 9.100 3 12 3s5.100 2.500 5.300 5.600c1.700.6 2.900 2.100 2.900 4 0 2.500-2 4.400-4.700 4.400M8 21.500h8",
    sutun: "M6 21.500h12M8 21.500v-2.500h8v2.500M10 19V5.500L12 2l2 3.500V19M10 9h4M10 13h4",
  };
  const mkSekil = () => (document.documentElement.dataset.isaret === "daire" ? "daire" : "igne");
  // Aynı noktadaki duraklar (ör. aynı yapıdaki kabirler) haritada küçük bir yelpaze hâlinde açılır.
  (() => {
    const seen = new Set();
    for (const s of STOPS) {
      if (seen.has(s.id)) continue;
      const g = STOPS.filter((t) => !seen.has(t.id) && Math.hypot(t.x - s.x, t.y - s.y) < 30);
      g.forEach((t) => seen.add(t.id));
      if (g.length > 1) g.forEach((t, j) => { const a = -Math.PI / 2 + (j * 2 * Math.PI) / g.length; t.fx = Math.cos(a); t.fy = Math.sin(a); });
    }
  })();
  const bbox = (pts) => pts.reduce((b, p) => ({ x0: Math.min(b.x0, p.x), x1: Math.max(b.x1, p.x), y0: Math.min(b.y0, p.y), y1: Math.max(b.y1, p.y) }), { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity });
  const BB = bbox(STOPS);

  const FAR = 150000;
  const EU = D.GEO.europe.map((p) => proj(p[0], p[1])), AS = D.GEO.asia.map((p) => proj(p[0], p[1]));
  const LAND = [
    [[EU[EU.length - 1][0], -FAR], [-FAR, -FAR], [-FAR, EU[1][1]], ...EU.slice(1)],
    [[AS[1][0], -FAR], ...AS.slice(1, -1), [AS[AS.length - 2][0] + 20000, AS[AS.length - 2][1] + 14000], [FAR, AS[AS.length - 2][1] + 14000], [FAR, -FAR]],
  ];
  const WALLS = D.GEO.walls.map((p) => proj(p[0], p[1]));
  const BRIDGES = D.GEO.bridges.map((b) => b.map((p) => proj(p[0], p[1])));
  const ISLE = proj(D.GEO.isle[0], D.GEO.isle[1]);
  const LABELS = D.GEO.labels.map((l) => { const [x, y] = proj(l.lat, l.lng); return { ...l, x, y, up: l.t.toLocaleUpperCase("tr") }; });

  // Haliç'in iki yakası arasındaki yollar düz çizgiyle suyun üstünden değil, en uygun köprüden hesaplanır.
  const orient = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
  const segX = (a, b, c, d) => orient(a, b, c) * orient(a, b, d) < 0 && orient(c, d, a) * orient(c, d, b) < 0;
  const inPoly = (x, y, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if (a[1] > y !== b[1] > y && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
  const HEAD = D.GEO.europe.findIndex((p) => p[0] === 41.0672);
  const NORTH = [...EU.slice(HEAD), proj(41.1, D.GEO.europe[HEAD][1])];
  const HBR = BRIDGES.slice(0, 3), NOVIA = [];
  const side = (p) => (p.sd ??= inPoly(p.x, p.y, NORTH) ? 1 : inPoly(p.x, p.y, LAND[0]) ? 0 : 2);
  const crosses = (a, b) => { for (let i = 1; i < EU.length - 1; i++) if (segX(a, b, EU[i], EU[i + 1])) return true; return false; };
  function leg(a, b) {
    const d = Math.hypot(a.x - b.x, a.y - b.y), sa = side(a), sb = side(b);
    if (sa === sb || sa > 1 || sb > 1 || !crosses([a.x, a.y], [b.x, b.y])) return { via: NOVIA, d };
    let best = null;
    for (const br of HBR) {
      const p = sa ? br[1] : br[0], q = sa ? br[0] : br[1];
      const t = Math.hypot(a.x - p[0], a.y - p[1]) + Math.hypot(p[0] - q[0], p[1] - q[1]) + Math.hypot(q[0] - b.x, q[1] - b.y);
      if (!best || t < best.d) best = { via: [p, q], d: t };
    }
    return best;
  }

  /* ——— Durum ——— */
  const S = { concepts: new Set(), me: null, sel: null, route: [], tab: "kesfet", sheet: "half", picking: false, count: 6, saved: [], from: "kesfet", name: "", sat: false, warn: null, startOpen: false, q: "", don: false, gun: "", cikis: 600, ziy: {}, gecis: {}, menu: null, oneri: null, eksik: null };
  const TAM_SAYFA = (() => { try { return parent !== window && /rota-olustur/.test(parent.location.pathname); } catch (e) { return false; } })();
  const V = { cx: (BB.x0 + BB.x1) / 2, cy: (BB.y0 + BB.y1) / 2, k: 0.04, w: 0, h: 0, dpr: 1 };
  const KMIN = 0.018, KMAX = 0.8;
  const RT = { pts: [], cum: [], at: [], len: 0, prog: 1, duz: true, legD: null, adim: null, donD: null, ilk: [] };
  // Yürüyüş yolu durumu: yok · bekle · tamam · hata · tek (çizilecek ikinci nokta yok). izin: başlangıç noktasını sunucuya gönderme onayı.
  const W = { durum: "yok", izin: null, anim: false, t: 0, q: 0, seq: 0, soruldu: false, cift: null };
  try { W.izin = localStorage.getItem("zr.yol.izin"); } catch (e) {}
  let C = {}, zcls = "", curPanel = "", raf = 0, flyRaf = 0, rtRaf = 0, toastT = 0, fanR = 10;
  let map = null, lyStreet = null, lySat = null, lySatLbl = null, plCase = null, plMain = null, plAkis = null, meMk = null, tipMk = null, tileFails = 0;

  const active = () => (S.concepts.size ? STOPS.filter((s) => S.concepts.has(s.r.concept)) : STOPS);
  const conceptLabel = () => (S.concepts.size ? D.CONCEPTS.filter((c) => S.concepts.has(c.id)).map((c) => c.label).join(" + ") : "Tüm duraklar");

  /* ——— Harita çizimi ——— */
  const sx = (x) => (x - V.cx) * V.k + V.w / 2, sy = (y) => (y - V.cy) * V.k + V.h / 2;
  const toWorld = (px, py) => [(px - V.w / 2) / V.k + V.cx, (py - V.h / 2) / V.k + V.cy];
  const draw = () => { if (!raf) raf = requestAnimationFrame(REAL ? renderReal : render); };

  function readColors() {
    const cs = getComputedStyle(document.documentElement), g = (n) => cs.getPropertyValue(n).trim();
    C = { land: g("--map-land"), water: g("--map-water"), shoal: g("--map-shoal"), shore: g("--map-shore"), wall: g("--map-wall"), label: g("--map-label"), wlabel: g("--map-wlabel"), bridge: g("--map-bridge"), route: g("--route"), casing: g("--route-casing"), accent: g("--accent"), fd: g("--f-display") };
    draw();
  }
  function ring(pts) {
    const n = pts.length;
    ctx.beginPath();
    ctx.moveTo((sx(pts[n - 1][0]) + sx(pts[0][0])) / 2, (sy(pts[n - 1][1]) + sy(pts[0][1])) / 2);
    for (let i = 0; i < n; i++) {
      const p = pts[i], q = pts[(i + 1) % n], px = sx(p[0]), py = sy(p[1]);
      ctx.quadraticCurveTo(px, py, (px + sx(q[0])) / 2, (py + sy(q[1])) / 2);
    }
    ctx.closePath();
  }
  function spaced(t, sp) { try { ctx.letterSpacing = sp + "px"; } catch (e) {} ctx.fillText(t, 0, 0); }

  function render() {
    raf = 0;
    const { w, h, dpr, k } = V;
    if (!w || !h) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = C.water; ctx.fillRect(0, 0, w, h);
    ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.setLineDash([]);
    for (const r of LAND) { ring(r); ctx.strokeStyle = C.shoal; ctx.lineWidth = clamp(k * 560, 10, 46); ctx.stroke(); }
    for (const r of LAND) { ring(r); ctx.fillStyle = C.land; ctx.fill(); ctx.strokeStyle = C.shore; ctx.lineWidth = 1.5; ctx.stroke(); }
    ctx.beginPath(); ctx.arc(sx(ISLE[0]), sy(ISLE[1]), clamp(k * 45, 2, 7), 0, 7); ctx.fillStyle = C.land; ctx.fill(); ctx.stroke();
    ctx.strokeStyle = C.bridge; ctx.lineWidth = clamp(k * 55, 2, 6);
    for (const b of BRIDGES) { ctx.beginPath(); ctx.moveTo(sx(b[0][0]), sy(b[0][1])); ctx.lineTo(sx(b[1][0]), sy(b[1][1])); ctx.stroke(); }
    ctx.beginPath(); WALLS.forEach((p, i) => (i ? ctx.lineTo(sx(p[0]), sy(p[1])) : ctx.moveTo(sx(p[0]), sy(p[1]))));
    ctx.strokeStyle = C.wall; ctx.globalAlpha = 0.7; ctx.lineWidth = clamp(k * 26, 1.5, 3.5); ctx.setLineDash([7, 5]); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;

    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    const ds = clamp(9.5 + k * 34, 10, 14.5);
    for (const l of LABELS) {
      if (l.minK && k < l.minK) continue;
      const X = sx(l.x), Y = sy(l.y);
      if (X < -90 || X > w + 90 || Y < -40 || Y > h + 40) continue;
      ctx.save(); ctx.translate(X, Y); if (l.rot) ctx.rotate(l.rot * RAD);
      if (l.water) { ctx.font = `italic 500 ${ds + 1}px ${C.fd}`; ctx.fillStyle = C.wlabel; spaced(l.t, 2.2); }
      else if (l.wall) { ctx.font = `700 ${ds - 1.5}px ${C.fd}`; ctx.fillStyle = C.wall; ctx.globalAlpha = 0.85; spaced(l.up, 1.8); }
      else { ctx.font = `700 ${ds}px ${C.fd}`; ctx.fillStyle = C.label; spaced(l.up, 2.4); }
      ctx.restore();
    }
    try { ctx.letterSpacing = "0px"; } catch (e) {}
    const zc = k < 0.045 ? "z-lo" : k > 0.14 ? "z-hi" : "z-mid";
    if (zc !== zcls) { if (zcls) mkEl.classList.remove(zcls); mkEl.classList.add(zc); zcls = zc; }
    const fr = (fanR = zc === "z-lo" ? 6 : zc === "z-hi" ? 16 : 10);
    compass();
    route();

    for (const s of STOPS) s.el.style.transform = `translate3d(${(sx(s.x) + s.fx * fr).toFixed(1)}px,${(sy(s.y) + s.fy * fr).toFixed(1)}px,0)`;
    if (S.me) meEl.style.transform = `translate3d(${sx(S.me.x).toFixed(1)}px,${sy(S.me.y).toFixed(1)}px,0)`;
    if (S.sel != null) { const s = STOPS[S.sel]; tipEl.style.transform = `translate3d(${(sx(s.x) + s.fx * fr).toFixed(1)}px,${(sy(s.y) + s.fy * fr).toFixed(1)}px,0)`; }
    scaleBar(k);
  }
  function scaleBar(k) {
    const m = [5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000].reduce((b, v) => (v * k <= 96 ? v : b), 5);
    scaleEl.style.width = (m * k).toFixed(1) + "px"; scaleEl.firstElementChild.textContent = m < 1000 ? m + " m" : m / 1000 + " km";
  }

  // Sekiz köşeli yıldız biçiminde kuzey göstergesi.
  function compass() {
    const r = 12, X = V.w - (DESK.matches ? 46 : 36), Y = 150;
    ctx.save(); ctx.translate(X, Y); ctx.strokeStyle = C.label; ctx.lineWidth = 1.2;
    for (let i = 0; i < 2; i++) { ctx.rotate((i * Math.PI) / 4); ctx.strokeRect(-r * 0.72, -r * 0.72, r * 1.44, r * 1.44); }
    ctx.rotate(-Math.PI / 4);
    ctx.beginPath(); ctx.moveTo(0, -r - 5); ctx.lineTo(3.6, -1); ctx.lineTo(-3.6, -1); ctx.closePath(); ctx.fillStyle = C.accent; ctx.fill();
    ctx.font = `800 9.5px ${C.fd}`; ctx.fillStyle = C.label; ctx.fillText("K", 0, -r - 12);
    ctx.restore();
  }

  function route() {
    const n = RT.pts.length;
    if (n < 2 || RT.prog <= 0) return;
    const L = RT.len * RT.prog, X = (p) => sx(p[0]) + (p[2] ? p[2].fx * fanR : 0), Y = (p) => sy(p[1]) + (p[2] ? p[2].fy * fanR : 0);
    ctx.beginPath(); ctx.moveTo(X(RT.pts[0]), Y(RT.pts[0]));
    for (let i = 1; i < n; i++) {
      const p = RT.pts[i];
      if (RT.cum[i] <= L) { ctx.lineTo(X(p), Y(p)); continue; }
      const a = RT.pts[i - 1], t = (L - RT.cum[i - 1]) / (RT.cum[i] - RT.cum[i - 1] || 1);
      ctx.lineTo(X(a) + (X(p) - X(a)) * t, Y(a) + (Y(p) - Y(a)) * t); break;
    }
    ctx.strokeStyle = C.casing; ctx.globalAlpha = 0.88; ctx.lineWidth = 8; ctx.stroke(); ctx.globalAlpha = 1;
    ctx.strokeStyle = C.route; ctx.lineWidth = 3.4; ctx.setLineDash([9, 7]); ctx.stroke(); ctx.setLineDash([]);
  }

  /* ——— Gerçek harita (Leaflet): sokak haritası ve uydu görüntüsü ——— */
  const M0 = (40075016.686 * Math.cos(LAT0 * RAD)) / 256;
  const kReal = () => Math.pow(2, map.getZoom()) / M0;
  const zoomForK = (k) => Math.log2(k * M0);
  const FILE = location.protocol === "file:";
  function renderReal() {
    raf = 0;
    // Hazır rota önizlenirken Rotam'daki yol çizilmez; önizlemenin çizgisi ayrı katmandadır (onizle).
    if (S.onz) { mapEl.classList.remove("yol-eski"); for (const p of [plCase, plMain, plAkis]) p.setLatLngs([]); return; }
    // Sokak yolu yoldayken düz (kuş uçuşu) çizgi çizilmez: önceki yol çizgisi yenisi gelene kadar yerinde kalır, ilk çizimde harita çizgisiz bekler.
    // Kuş uçuşu kesik çizgi yalnızca yol tarifi sunucusuna ulaşılamadığında görünür.
    const bekle = RT.duz && W.durum === "bekle";
    mapEl.classList.toggle("yol-eski", bekle && RT.prog > 0);
    if (bekle && RT.prog > 0) return;
    const n = RT.pts.length, out = [], tam = RT.prog >= 1;
    if (n > 1 && RT.prog > 0 && !bekle && !(RT.duz && W.durum === "tek")) {
      // Çizgi kendini çizerken (saniyede 60 kare) seyreltilmiş noktalar kullanılır; bitince bütün noktalarla bir kez çizilir.
      const len = RT.len * RT.prog, g = (x, y) => { const q = unproj(x, y); return [q.lat, q.lng]; }, ara = tam ? 0 : RT.len / 320;
      out.push(g(RT.pts[0][0], RT.pts[0][1])); let son = 0;
      for (let i = 1; i < n; i++) {
        const p = RT.pts[i];
        if (RT.cum[i] <= len) { if (RT.cum[i] - son >= ara || i === n - 1) { out.push(g(p[0], p[1])); son = RT.cum[i]; } continue; }
        const a = RT.pts[i - 1], t = (len - RT.cum[i - 1]) / (RT.cum[i] - RT.cum[i - 1] || 1);
        out.push(g(a[0] + (p[0] - a[0]) * t, a[1] + (p[1] - a[1]) * t)); break;
      }
    }
    plCase.setLatLngs(out); plMain.setLatLngs(out);
    if (tam) { plAkis.setLatLngs(out); if (out.length) akisOynat(); } else if (plAkis.getLatLngs().length) plAkis.setLatLngs([]);
    mapEl.classList.toggle("sokak", !RT.duz);
  }
  // Çizginin üstündeki akan noktalar her karede yeniden boyanır. Harita kayarken durur, harita durunca 20 saniye akar, sonra dinlenir.
  let akisT = 0;
  function akisOynat() { if (OY.mk) return; clearTimeout(akisT); mapEl.classList.add("akar"); akisT = setTimeout(akisDur, 20000); }
  function akisDur() { clearTimeout(akisT); mapEl.classList.remove("akar"); }
  bodyEl.addEventListener("scroll", () => { if (mapEl.classList.contains("akar")) akisDur(); }, { passive: true }); // liste kayarken noktalar durur
  function zoomState() {
    const k = kReal(), zc = k < 0.045 ? "z-lo" : k > 0.14 ? "z-hi" : "z-mid";
    if (zc !== zcls) { if (zcls) mapEl.classList.remove(zcls); mapEl.classList.add(zc); zcls = zc; }
    scaleBar(k); kumele();
  }
  let yedekKaro = false; // vektör karoları gelmezse OpenStreetMap'in resim karoları gösterilir
  function capText(msg) {
    const osm = '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> katkıda bulunanlar';
    const ofm = '<a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> © <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener">OpenMapTiles</a> · ';
    capEl.innerHTML = msg || (S.sat ? "Uydu görüntüsü: Esri, Maxar, Earthstar Geographics" + (AKICI ? " · " + osm : "") : AKICI && !yedekKaro ? ofm + osm.replace(" katkıda bulunanlar", "") : FILE ? "Harita: Esri, HERE, Garmin, " + osm : osm);
  }
  function setLayer(sat, sakla) {
    S.sat = sat; mapEl.classList.toggle("is-sat", sat);
    if (AKICI) map.uydu(sat);
    else { for (const l of [lyStreet, lySat, lySatLbl]) map.removeLayer(l); if (sat) { lySat.addTo(map); lySatLbl.addTo(map); } else lyStreet.addTo(map); }
    const b = $("#layer");
    b.setAttribute("aria-pressed", sat); b.lastElementChild.textContent = sat ? "Harita" : "Uydu"; b.setAttribute("aria-label", sat ? "Sokak haritasına geç" : "Uydu görüntüsüne geç");
    tileFails = 0; capText();
    // Harita sokak haritasıyla açılır; tercih yalnızca ziyaretçi düğmeye basınca saklanır (site sayfalarıyla ortak anahtar).
    if (sakla) try { localStorage.setItem("zr.katman.2", sat ? "uydu" : "sokak"); } catch (e) {}
  }
  // Uçuş ve yakınlaşma sürerken ara yakınlıkların karoları istenmez; harita durunca yalnızca görünen yer indirilir.
  const KARO = { updateWhenZooming: false };
  function initReal() {
    const host = document.createElement("div");
    host.id = "lmap"; mapEl.prepend(host); cv.hidden = true; mkEl.hidden = true; mapEl.classList.add("real");
    map = L.map(host, { zoomControl: false, attributionControl: false, minZoom: 11, maxZoom: 19, zoomSnap: 0.5, wheelPxPerZoomLevel: 90, maxBounds: [[ALAN[0], ALAN[1]], [ALAN[2], ALAN[3]]], maxBoundsViscosity: 0.6 });
    map.on("movestart zoomstart", akisDur); map.on("moveend", () => { if (S.route.length) akisOynat(); });
    // Sokak haritası: bir web adresinden açıldığında OpenStreetMap'in kendi karoları (sunucu, isteğin hangi siteden geldiğini görmek ister).
    // Bilgisayardan dosya olarak açıldığında tarayıcı bu bilgiyi gönderemez ve OpenStreetMap "Access blocked" döndürür;
    // o durumda anahtar da site bilgisi de istemeyen Esri sokak haritası kullanılır. (CARTO karoları artık API anahtarı istiyor.)
    if (!AKICI) lyStreet = FILE
      ? L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", { maxZoom: 19, ...KARO })
      : L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, ...KARO, referrerPolicy: "strict-origin-when-cross-origin" });
    // Uydu görüntüsü: yüksek çözünürlüklü ekranlarda bir üst yakınlığın karoları yarı boyutta gösterilir (net görüntü); en son yakınlık düzeyinde büyütülür.
    // Uydu: Esri'nin anahtarlı resmî adresi (ArcGIS Location Platform, yalnızca "Altlık haritalar" izni, yalnızca ziyaretrehberim.com'dan çalışır).
    // Anahtar herkese açık olacak şekilde üretildi; sitenin kodunda durması güvenlidir. Süresi en geç Kasım 2027'de dolar, yenilenince burası değişir.
    // Anahtarlı adres yanıt vermezse (anahtarın süresi dolduysa ya da sayfa başka bir adresten açıldıysa) eski anahtarsız adrese geçilir.
    const ESRI = "AAPTa_Wt9vKqU0lS7HajuGkIktQ..L_cdX_v4seePcDKgV9SVaXeBdYyEqt_KgajXpkuAZuUMiI6bZUq2s9xCnD25GwiA72BltkJR0Ackbw2RbL76PnKhIAyBhEEnaH_3jY2-_9OfF8oAHUyRtwKjhemdXLUFq-FPtazqDwLvFgfvBBqfCkN4aw_sFxzMvuVQzTznU4x48RU6Hlx8ArqrBlSSkCGzXH3GK7ceyUtjwLcFuKS_ti3GPBNzqTU7cDT-ZBgS9S7ggm2IivCLRG9cNRjtMPpsAT1_hSoT4TKV";
    const esriAnahtarli = !FILE && /(^|\.)ziyaretrehberim\.com$/.test(location.hostname);
    const esriUrl = (yol, anahtar) => anahtar ? `https://ibasemaps-api.arcgis.com/arcgis/rest/services/${yol}/MapServer/tile/{z}/{y}/{x}?token=${ESRI}` : `https://server.arcgisonline.com/ArcGIS/rest/services/${yol}/MapServer/tile/{z}/{y}/{x}`;
    if (AKICI) {
      map.katmanlar((anahtar) => esriUrl("World_Imagery", anahtar && esriAnahtarli));
      map.on("yedek", () => { yedekKaro = true; capText(); });
      map.on("karohata", () => capText("Harita görüntüsü yüklenemedi. İnternet bağlantını kontrol et.")); map.on("karo", () => capText());
    } else {
      lySat = L.tileLayer(esriUrl("World_Imagery", esriAnahtarli), L.Browser.retina ? { detectRetina: true, maxZoom: 20, maxNativeZoom: 18, ...KARO } : { maxZoom: 19, ...KARO });
      lySatLbl = L.tileLayer(esriUrl("Reference/World_Boundaries_and_Places", esriAnahtarli), { maxZoom: 19, zIndex: 2, ...KARO });
      if (esriAnahtarli) for (const [ly, yol] of [[lySat, "World_Imagery"], [lySatLbl, "Reference/World_Boundaries_and_Places"]]) {
        let ok = 0, hata = 0;
        ly.on("tileload", () => { ok++; });
        ly.on("tileerror", () => { if (!ok && ++hata === 3) ly.setUrl(esriUrl(yol, false)); });
      }
      for (const l of [lyStreet, lySat]) {
        l.on("tileerror", () => { if (++tileFails === 6) capText("Harita görüntüsü yüklenemedi. İnternet bağlantını kontrol et."); });
        l.on("tileload", () => { if (tileFails >= 6) { tileFails = 0; capText(); } });
      }
    }
    map.fitBounds(L.latLngBounds(STOPS.map((s) => [s.lat, s.lng])), { animate: false });
    plCase = L.polyline([], { className: "rt-case", interactive: false }).addTo(map);
    plMain = L.polyline([], { className: "rt-main", interactive: false }).addTo(map);
    // Çizginin üstünde gidiş yönüne doğru akan küçük noktalar (yalnızca görsel; app.css içindeki "akis" hareketi)
    plAkis = L.polyline([], { className: "rt-akis", interactive: false }).addTo(map);
    const icon = (el) => L.divIcon({ className: "lmk", html: el, iconSize: [0, 0] });
    meMk = L.marker([LAT0, LNG0], { icon: icon(meEl), interactive: false, keyboard: false, zIndexOffset: 2000, yonlu: true }).addTo(map);
    tipMk = L.marker([LAT0, LNG0], { icon: icon(tipEl), interactive: false, keyboard: false, zIndexOffset: 5000 }).addTo(map);
    map.on("click", (e) => {
      if (S.picking) { stopPick(); setMe(e.latlng.lat, e.latlng.lng, "secim", "Seçtiğin nokta"); toast("Başlangıç noktası ayarlandı."); }
      else if (S.sel != null) closeDetail();
    });
    map.on("zoomend", zoomState);
    // Akıcı haritada yakınlaşma kesintisizdir: kümeler parmak kalkmadan, her çeyrek yakınlıkta bir yeniden toplanır.
    if (AKICI) { let c = 0; map.on("zoom", () => { const y = Math.round(map.getZoom() * 4); if (y !== c) { c = y; zoomState(); } }); }
    if (EMBED) map.scrollWheelZoom.disable(), map.on("click", () => map.scrollWheelZoom.enable()), mapEl.addEventListener("mouseleave", () => map.scrollWheelZoom.disable());
    const lb = $("#layer"); lb.hidden = false; lb.addEventListener("click", () => setLayer(!S.sat, true));
    let sat = false; try { sat = localStorage.getItem("zr.katman.2") === "uydu"; } catch (e) {}
    setLayer(sat); zoomState();
    $("#info-btn").textContent = "Harita hakkında";
    infoEl.querySelector(".kicker").textContent = "Harita hakkında";
    infoEl.querySelector(".h2").textContent = "Gerçek harita ve uydu görüntüsü";
    const li = infoEl.querySelectorAll("li");
    li[0].innerHTML = "Duraklar <b>sokak haritası</b> (" + (AKICI ? "OpenFreeMap, OpenStreetMap verisiyle" : FILE ? "Esri" : "OpenStreetMap") + ") üzerinde açılır. Sağdaki düğmeyle gerçek uydu görüntüsüne (Esri) geçebilirsin.";
    li[1].innerHTML = "Harita açılınca tarayıcı izin verirse konumunu bulur ve durakları sana göre sıralar. Konumun <b>canlı izlenir</b>: mavi nokta yürüdükçe yer değiştirir, önündeki koni telefonun baktığı yönü gösterir; konum düğmesine dokununca harita seni takip eder. Konumun bizde saklanmaz. İzin verilmezse başlangıç noktasını haritadan ya da hazır noktalardan seçersin.";
    if (YOL) li[2].innerHTML = "Rotalar <b>sokakları izleyen yürüyüş yoluyla</b> çizilir; “Rotayı başlat” adım adım ve sesli tarif verir, varış saatini gösterir. Yol, OpenStreetMap verisiyle bir yol tarifi hizmetinde hesaplanır: durakların konumu, sen onaylarsan kendi konumun da oraya gönderilir (<a href=\"" + SITE + "gizlilik/#konum\" target=\"_top\">Gizlilik</a>). Hizmete ulaşılamazsa çizgi kuş uçuşu çizilir ve mesafe tahmin edilir (× 1,3 · dakikada 75 m).";
  }

  /* ——— Kamera ——— */
  function clampView() {
    V.k = clamp(V.k, KMIN, KMAX);
    V.cx = clamp(V.cx, BB.x0 - (0.36 * V.w) / V.k, BB.x1 + (0.36 * V.w) / V.k);
    V.cy = clamp(V.cy, BB.y0 - (0.36 * V.h) / V.k, BB.y1 + (0.36 * V.h) / V.k);
  }
  const stopFly = () => { cancelAnimationFrame(flyRaf); flyRaf = 0; };
  function fly(t, ms = 900) {
    stopFly();
    const b = { cx: t.cx ?? V.cx, cy: t.cy ?? V.cy, k: clamp(t.k ?? V.k, KMIN, KMAX) };
    if (RM.matches || ms <= 0) { Object.assign(V, b); clampView(); draw(); return; }
    const a = { cx: V.cx, cy: V.cy, k: V.k }, t0 = performance.now(), l0 = Math.log(a.k), l1 = Math.log(b.k);
    const step = (now) => {
      const u = Math.min(1, (now - t0) / ms), e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
      V.k = Math.exp(l0 + (l1 - l0) * e); V.cx = a.cx + (b.cx - a.cx) * e; V.cy = a.cy + (b.cy - a.cy) * e;
      clampView(); draw(); flyRaf = u < 1 ? requestAnimationFrame(step) : 0;
    };
    flyRaf = requestAnimationFrame(step);
  }
  // Panelin ve üst şeridin kapatmadığı harita alanı.
  // Yarım açık panelin payı: kurulan rotanın durakları görünsün diye Rotam sekmesinde büyür (telefon)
  const yari = () => (S.tab === "rota" && S.route.length > 1 ? 0.62 : DESK.matches ? 0.46 : 0.54);
  function pad() {
    const e = EMBED ? 52 : 0;
    if (DESK.matches) return { l: 440, t: 92 - e, r: 84, b: 40 };
    return { l: 26, t: 92 - e, r: 74, b: (S.sheet === "peek" ? 132 + goH() : Math.round(V.h * yari())) + 26 };
  }
  function fit(pts, ms = 900, maxK = 0.22) {
    if (REAL) {
      const q = pad(), o = { paddingTopLeft: [q.l, q.t], paddingBottomRight: [q.r, q.b], maxZoom: Math.min(17, Math.floor(zoomForK(maxK) + 1.6)) }, bb = L.latLngBounds(pts.map((t) => [t.lat, t.lng]));
      map.stop();
      if (RM.matches || ms <= 0) map.fitBounds(bb, { ...o, animate: false }); else map.flyToBounds(bb, { ...o, duration: ms / 1000 });
      return;
    }
    const p = pad(), aw = Math.max(80, V.w - p.l - p.r), ah = Math.max(80, V.h - p.t - p.b), b = bbox(pts);
    const k = clamp(Math.min(aw / Math.max(b.x1 - b.x0, 1), ah / Math.max(b.y1 - b.y0, 1)) * 0.86, KMIN, maxK);
    fly({ k, cx: (b.x0 + b.x1) / 2 - (p.l + aw / 2 - V.w / 2) / k, cy: (b.y0 + b.y1) / 2 - (p.t + ah / 2 - V.h / 2) / k }, ms);
  }
  const focus = (pt, minK, ms = 800) => {
    if (REAL) {
      const q = pad(), z = Math.max(map.getZoom(), Math.min(18, Math.round(zoomForK(minK) + 2.6))), c = map.unproject(map.project([pt.lat, pt.lng], z).subtract([(q.l - q.r) / 2, (q.t - q.b) / 2]), z);
      map.stop();
      if (RM.matches || ms <= 0) map.setView(c, z, { animate: false }); else map.flyTo(c, z, { duration: ms / 1000 });
      return;
    }
    const p = pad(), k = Math.max(V.k, minK); fly({ k, cx: pt.x - (p.l + (V.w - p.l - p.r) / 2 - V.w / 2) / k, cy: pt.y - (p.t + (V.h - p.t - p.b) / 2 - V.h / 2) / k }, ms); };
  const fitNear = (ms = 1100) => fit([S.me, ...active().slice().sort((a, b) => dist(S.me, a) - dist(S.me, b)).slice(0, 8)], ms, 0.13);
  function zoomAt(px, py, f, ms = 0) {
    const [wx, wy] = toWorld(px, py), k = clamp(V.k * f, KMIN, KMAX);
    fly({ k, cx: wx - (px - V.w / 2) / k, cy: wy - (py - V.h / 2) / k }, ms);
  }

  /* ——— Harita etkileşimi ——— */
  if (!REAL) {
    const ptrs = new Map();
    let ges = null, moved = false;
    const local = (e) => { const r = mapEl.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    mapEl.addEventListener("pointerdown", (e) => {
      if (e.button > 0) return;
      stopFly();
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (ptrs.size === 1) { ges = { pan: true, x: e.clientX, y: e.clientY, cx: V.cx, cy: V.cy, on: false }; moved = false; }
      else if (ptrs.size === 2) {
        const [a, b] = [...ptrs.values()], r = mapEl.getBoundingClientRect();
        ges = { pan: false, d: Math.hypot(a.x - b.x, a.y - b.y) || 1, k: V.k, w: toWorld((a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top) }; moved = true;
      }
    });
    mapEl.addEventListener("pointermove", (e) => {
      const p = ptrs.get(e.pointerId);
      if (!p || !ges) return;
      p.x = e.clientX; p.y = e.clientY;
      if (ges.pan && ptrs.size === 1) {
        const dx = e.clientX - ges.x, dy = e.clientY - ges.y;
        if (!ges.on) { if (Math.hypot(dx, dy) < 6) return; ges.on = true; moved = true; mapEl.classList.add("drag"); try { mapEl.setPointerCapture(e.pointerId); } catch (err) {} }
        V.cx = ges.cx - dx / V.k; V.cy = ges.cy - dy / V.k; clampView(); draw();
      } else if (!ges.pan && ptrs.size >= 2) {
        const [a, b] = [...ptrs.values()], r = mapEl.getBoundingClientRect();
        V.k = clamp((ges.k * Math.hypot(a.x - b.x, a.y - b.y)) / ges.d, KMIN, KMAX);
        V.cx = ges.w[0] - ((a.x + b.x) / 2 - r.left - V.w / 2) / V.k; V.cy = ges.w[1] - ((a.y + b.y) / 2 - r.top - V.h / 2) / V.k; clampView(); draw();
      }
    });
    const pUp = (e) => {
      ptrs.delete(e.pointerId); mapEl.classList.remove("drag");
      if (ptrs.size === 1) { const [a] = [...ptrs.values()]; ges = { pan: true, x: a.x, y: a.y, cx: V.cx, cy: V.cy, on: true }; }
      else if (!ptrs.size) ges = null;
    };
    mapEl.addEventListener("pointerup", pUp); mapEl.addEventListener("pointercancel", pUp);
    mapEl.addEventListener("wheel", (e) => { e.preventDefault(); const [x, y] = local(e); zoomAt(x, y, Math.exp(-e.deltaY * (e.ctrlKey ? 0.012 : 0.0018))); }, { passive: false });
    mapEl.addEventListener("dblclick", (e) => { if (e.target.closest(".mk")) return; const [x, y] = local(e); zoomAt(x, y, 2, 420); });
    mapEl.addEventListener("click", (e) => {
      if (moved) { moved = false; return; }
      if (S.picking) { const [x, y] = local(e), w = toWorld(x, y), g = unproj(w[0], w[1]); stopPick(); setMe(g.lat, g.lng, "secim", "Seçtiğin nokta"); toast("Başlangıç noktası ayarlandı."); return; }
      const m = e.target.closest(".mk");
      if (m) selectStop(+m.dataset.stop, "map");
      else if (S.sel != null) closeDetail();
    });
  }
  mapEl.addEventListener("focusin", (e) => {
    const m = e.target.closest(".mk"); if (!m || !m.matches(":focus-visible")) return;
    const s = STOPS[+m.dataset.stop], p = pad(), q = REAL ? map.latLngToContainerPoint([s.lat, s.lng]) : { x: sx(s.x), y: sy(s.y) };
    if (q.x < p.l || q.x > V.w - p.r || q.y < p.t || q.y > V.h - p.b) focus(s, REAL ? 0.02 : V.k, 450);
  });
  $("#tumu").addEventListener("click", () => fit(S.route.length && rotaAcik() ? [S.me, ...S.route.map((id) => STOPS[id])] : active(), 800, 0.2));
  const unscroll = (e) => { const t = e.target === document ? document.scrollingElement : e.target; if (t && t !== bodyEl && !bodyEl.contains(t) && (t.scrollLeft || t.scrollTop)) { t.scrollLeft = 0; t.scrollTop = 0; } };
  document.addEventListener("scroll", unscroll, true);
  $("#zin").addEventListener("click", () => (REAL ? map.zoomIn(1) : zoomAt(V.w / 2, V.h / 2, 1.7, 380)));
  $("#zout").addEventListener("click", () => (REAL ? map.zoomOut(1) : zoomAt(V.w / 2, V.h / 2, 1 / 1.7, 380)));

  /* ——— Panel: alt sayfa ——— */
  const goH = () => (goEl.hidden ? 0 : goEl.offsetHeight);
  const sheetGeom = () => { const H = sheet.offsetHeight; return { H, peek: H - 132 - goH(), half: H - Math.round(app.clientHeight * yari()), full: 0 }; };
  // Panelin görünen yüksekliği yalnızca onu kullanan üç öğeye yazılır. Uygulamanın köküne yazılınca her parmak hareketinde
  // bütün işaretlerin ve listenin biçimi yeniden hesaplanıyordu.
  const payEl = [capEl, scaleEl, $(".fabs"), miniEl];
  let sRaf = 0;
  const panelPay = (px) => { for (const el of payEl) el.style.setProperty("--sheet-vis", px + "px"); };
  function setSheet(st) {
    S.sheet = st; app.dataset.sheet = st; if (st !== "peek") miniKapat(); geriEsle();
    cancelAnimationFrame(sRaf); sRaf = 0; app.classList.toggle("dar-harita", !DESK.matches && st === "half" && yari() > 0.6);
    if (DESK.matches) { sheet.style.removeProperty("--ty"); sheet.style.removeProperty("--pad"); panelPay(0); return; }
    const g = sheetGeom();
    sheet.style.setProperty("--ty", g[st] + "px"); sheet.style.setProperty("--pad", g[st] + "px");
    panelPay(g.H - (st === "full" ? g.half : g[st]));
  }
  $("#sheet-x").addEventListener("click", () => setSheet("half"));
  const raise = () => { if (!DESK.matches && S.sheet === "peek") setSheet("half"); };
  let sd = null, sheetMoved = false;
  const sMove = (e) => {
    if (!sd) return;
    const dy = e.clientY - sd.y;
    if (!sd.on) { if (Math.abs(dy) < 6) return; sd.on = true; sheetMoved = true; sheet.classList.add("dragging"); }
    const now = performance.now(); sd.v = (e.clientY - sd.ly) / Math.max(1, now - sd.t); sd.ly = e.clientY; sd.t = now;
    let ty = sd.ty + dy; ty = ty < 0 ? ty * 0.25 : Math.min(ty, sd.g.peek + 36);
    sd.cur = ty;
    // Parmak ekrandan sık olay gönderir; ekrana karede bir kez yazılır.
    if (!sRaf) sRaf = requestAnimationFrame(() => { sRaf = 0; if (!sd) return; sheet.style.setProperty("--ty", sd.cur + "px"); panelPay(Math.min(sd.g.H - sd.cur, sd.g.H - sd.g.half)); });
  };
  const sUp = () => {
    for (const t of ["pointermove", "pointerup", "pointercancel"]) window.removeEventListener(t, t === "pointermove" ? sMove : sUp);
    if (!sd) return;
    if (sd.on) { sheet.classList.remove("dragging"); const t = sd.cur + sd.v * 170, g = sd.g; setSheet(["full", "half", "peek"].reduce((b, st) => (Math.abs(g[st] - t) < Math.abs(g[b] - t) ? st : b), "half")); }
    sd = null;
  };
  head.addEventListener("pointerdown", (e) => {
    if (DESK.matches || e.button > 0) return;
    sheetMoved = false; const g = sheetGeom();
    sd = { y: e.clientY, ty: g[S.sheet], cur: g[S.sheet], g, on: false, t: performance.now(), ly: e.clientY, v: 0 };
    window.addEventListener("pointermove", sMove); window.addEventListener("pointerup", sUp); window.addEventListener("pointercancel", sUp);
  });
  head.addEventListener("click", (e) => { if (sheetMoved) { e.stopPropagation(); e.preventDefault(); sheetMoved = false; } }, true);
  $("#grab").addEventListener("click", () => setSheet(S.sheet === "peek" ? "half" : S.sheet === "half" ? "full" : "half"));

  function show(name, dir = 1) {
    if (curPanel === name) { bodyEl.scrollTop = 0; return; }
    for (const k in P) if (k !== name) { P[k].classList.remove("is-on"); P[k].hidden = true; }
    const el = P[name], ilk = !curPanel; el.hidden = false; el.style.setProperty("--dir", dir); if (!ilk) void el.offsetWidth; el.classList.add("is-on");
    curPanel = name; bodyEl.scrollTop = 0; syncGo();
  }
  const SEKME = ["hazir", "kesfet", "rota"];
  const sekmeIsaret = (tab) => { app.dataset.tab = tab; for (const k of SEKME) $("#tab-" + k).setAttribute("aria-selected", tab === k); };
  function setTab(tab) {
    if (S.onz && tab !== "hazir") onzKapat();
    if (!miniEl.hidden) { miniKapat(); S.sel = null; syncMarkers(); }
    if (tab === "kesfet" && S.tab === "kesfet" && S.sel != null) { closeDetail(); return; }
    const once = SEKME.indexOf(S.tab), dir = SEKME.indexOf(tab) >= (once < 0 ? 1 : once) ? 1 : -1;
    S.tab = tab; sekmeIsaret(tab);
    if (tab === "rota") { renderRota(); show("rota", dir); }
    else if (tab === "hazir") { if (S.onz && once === 0) onzKapat(); renderHazir(); show("hazir", dir); }
    else show(S.sel != null ? "detail" : "kesfet", dir);
    if (!DESK.matches && S.sheet !== "full") setSheet("half");
  }
  $(".seg").addEventListener("click", (e) => { const b = e.target.closest("[data-tab]"); if (b) setTab(b.dataset.tab); });

  // geriAl verilirse bildirimde "Geri al" düğmesi çıkar ve bildirim daha uzun kalır.
  function toast(msg, geriAl, ek) {
    toastEl.textContent = msg; toastEl.classList.add("on"); clearTimeout(toastT);
    if (geriAl) { const b = document.createElement("button"); b.type = "button"; b.textContent = "Geri al"; b.addEventListener("click", () => { toastEl.classList.remove("on"); b.remove(); geriAl(); }, { once: true }); toastEl.append(b); }
    if (ek) { const b = document.createElement("button"); b.type = "button"; b.textContent = ek.ad; b.addEventListener("click", () => { toastEl.classList.remove("on"); ek.fn(); }, { once: true }); toastEl.append(b); }
    toastT = setTimeout(() => { toastEl.classList.remove("on"); toastEl.querySelectorAll("button").forEach((b) => b.remove()); }, geriAl ? 7000 : 3200);
  }
  // Rotanın şu anki hâlini tutar; dönen işlev rotayı o hâline getirir. Boş rotada bildirimde "Geri al" çıkmaz ama Ctrl/Cmd + Z yine çalışır.
  const GERI = [];
  const rotaHatirla = () => {
    const ids = S.route.slice(), name = S.name;
    const f = () => { const k = GERI.indexOf(f); if (k >= 0) GERI.length = k; setRoute(ids, { name, animate: false, open: false }); toast(ids.length ? "Rota geri geldi." : "Geri alındı."); };
    GERI.push(f); if (GERI.length > 30) GERI.shift(); return ids.length ? f : null;
  };

  /* ——— Başlık süzgeci: site sayfasındaki kutulardan ya da (telefonda) paneldeki düğmelerden seçilir ——— */
  function applyConcepts(ms = 950) {
    if (S.concepts.size === D.CONCEPTS.length) S.concepts.clear();
    if (S.sel != null && !active().includes(STOPS[S.sel])) S.sel = null;
    syncMarkers(); renderKesfet();
    if (rotaAcik()) renderRota(true); if (S.tab === "kesfet" && S.sel == null) show("kesfet", -1);
    fit(S.concepts.size ? [...active(), S.me] : STOPS, ms, 0.2);
  }

  /* ——— İşaretler ——— */
  function buildMarkers() {
    mkResimler();
    const f = document.createDocumentFragment();
    for (const s of STOPS) {
      const b = document.createElement("button");
      b.tabIndex = -1; // klavyeyle gezen, 98 işareti tek tek geçmesin: aynı duraklar paneldeki listede ve aramada
      b.type = "button"; b.className = `mk c-${s.r.id} s-${mkSekil(s)}${s.approx ? " approx" : ""}`; b.dataset.stop = s.id;
      b.setAttribute("aria-label", `${s.name}${s.hon ? " " + s.hon : ""}, ${s.r.name}`);
      // i: işaretin gövdesi (resmi CSS verir) · mk-s: yerin türünü gösteren simge · b: rotadaki sıra numarası
      b.innerHTML = `<i><svg class="mk-s" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="${MK_SIMGE[mkTur(s)]}"/></svg><b></b></i>`;
      s.el = b; s.dot = b.querySelector("b");
      if (!REAL) { f.append(b); continue; }
      b.style.setProperty("--fx", s.fx.toFixed(3)); b.style.setProperty("--fy", s.fy.toFixed(3));
      s.mk = L.marker([s.lat, s.lng], { icon: L.divIcon({ className: "lmk", html: b, iconSize: [0, 0] }), keyboard: false }).addTo(map);
      s.mk.on("click", () => {
        if (N.on) return toast(s.name); // tarif sürerken başka durağa dokunmak haritayı yoldan uzaklaştırmasın
        if (S.picking) { stopPick(); setMe(s.lat, s.lng, "secim", s.name, true, true); toast("Başlangıç noktası ayarlandı."); } else selectStop(s.id, "map");
      });
    }
    mkEl.append(f);
  }
  function syncMarkers() {
    const act = new Set(S.onz ? [] : active()), ord = new Map((S.onz ? onzIds() : S.route).map((id, i) => [id, i + 1]));
    for (const s of STOPS) {
      const o = ord.get(s.id), c = s.el.classList;
      c.toggle("dim", !act.has(s) && !o && S.sel !== s.id); c.toggle("inr", !!o); c.toggle("sel", S.sel === s.id);
      s.dot.textContent = o || "";
      if (!o) c.remove("wait", "pop");
      if (REAL) s.mk.setZIndexOffset(S.sel === s.id ? 4000 : o ? 1000 : 0);
    }
    const sel = S.sel != null ? STOPS[S.sel] : null;
    tipEl.hidden = !sel; if (sel) tipEl.dataset.s = mkSekil(sel);
    if (REAL && sel) tipMk.setLatLng([sel.lat, sel.lng]);
    if (sel) { tipEl.firstElementChild.textContent = sel.name; tipEl.firstElementChild.style.animation = "none"; void tipEl.offsetWidth; tipEl.firstElementChild.style.animation = ""; }
    const rc = $("#rcount"); rc.hidden = !S.route.length; if (!DESK.matches && S.sheet === "half" && S.tab === "rota") setSheet("half");
    if (rc.textContent !== String(S.route.length)) { rc.textContent = S.route.length; rc.classList.remove("bump"); void rc.offsetWidth; rc.classList.add("bump"); }
    kumele(); draw();
  }

  /* ——— Kümeler ———
     Birbirine değen işaretler tek bir sayılı dairede toplanır; çevresindeki halka hangi rotalardan kaç durak olduğunu renkle gösterir.
     Rotadaki ve seçili duraklar hiçbir zaman kümeye girmez. Sokak düzeyine (16) yaklaşınca küme kalmaz, böylece her durak ayrı ayrı seçilebilir. */
  const KUME = { lyr: null, imza: "" }, KUME_PX = 32, KUME_Z = 16;
  function kumele() {
    if (!REAL || !STOPS[0].mk) return;
    const z = AKICI ? Math.round(map.getZoom() * 4) / 4 : map.getZoom(), uye = new Set(), kume = [];
    if (z < KUME_Z && !N.on && !S.onz) {
      const ada = active().filter((t) => !S.route.includes(t.id) && S.sel !== t.id).map((t) => ({ t, p: map.project([t.lat, t.lng], z) }));
      for (const a of ada) {
        if (uye.has(a.t.id)) continue;
        const g = ada.filter((b) => !uye.has(b.t.id) && Math.hypot(a.p.x - b.p.x, a.p.y - b.p.y) < KUME_PX);
        if (g.length < 2) continue;
        g.forEach((b) => uye.add(b.t.id)); kume.push(g.map((b) => b.t));
      }
    }
    const imza = z + ":" + kume.map((g) => g.map((t) => t.id).join(".")).join("|");
    if (imza === KUME.imza) return;
    KUME.imza = imza;
    for (const t of STOPS) t.el.classList.toggle("kumede", uye.has(t.id));
    if (!KUME.lyr) KUME.lyr = L.layerGroup().addTo(map);
    KUME.lyr.clearLayers();
    for (const g of kume) {
      const b = document.createElement("button"); b.type = "button"; b.tabIndex = -1; b.className = "km"; b.style.setProperty("--b", 34 + Math.min(16, g.length) + "px");
      b.setAttribute("aria-label", `${g.length} durak bir arada. Yakınlaştır`); b.title = g.slice(0, 5).map((t) => t.name).join(", ") + (g.length > 5 ? "…" : ""); b.innerHTML = `<span>${g.length}</span>`;
      L.marker([g.reduce((n, t) => n + t.lat, 0) / g.length, g.reduce((n, t) => n + t.lng, 0) / g.length], { icon: L.divIcon({ className: "lmk", html: b, iconSize: [0, 0] }), keyboard: false, zIndexOffset: 500 })
        .on("click", () => { if (S.picking) return toast("Başlangıç noktası için haritada boş bir yere dokun."); fit(g, 700, 0.9); }).addTo(KUME.lyr);
    }
  }

  // Hesabım › Görünüm’de işaret biçimi değişince (başka sekmede de olsa) işaretler yeni biçime geçer.
  function mkBicim() { for (const s of STOPS) { if (!s.el) continue; const g = mkSekil(s); s.el.classList.toggle("s-igne", g === "igne"); s.el.classList.toggle("s-daire", g === "daire"); } if (S.sel != null) tipEl.dataset.s = mkSekil(STOPS[S.sel]); }
  if (HESAP) HESAP.dinle(mkBicim);

  /* ——— Rota hesabı ——— */
  function computeRT() {
    const pts = [], cum = [], at = [];
    if (S.route.length) {
      let prev = S.me;
      pts.push([prev.x, prev.y]); cum.push(0);
      for (const id of S.route) {
        const s = STOPS[id];
        for (const p of [...leg(prev, s).via, [s.x, s.y, s]]) { const q = pts[pts.length - 1]; cum.push(cum[cum.length - 1] + Math.hypot(p[0] - q[0], p[1] - q[1])); pts.push(p); }
        at.push(cum[cum.length - 1]); prev = s;
      }
      if (S.don) for (const p of [...leg(prev, S.me).via, [S.me.x, S.me.y]]) { const q = pts[pts.length - 1]; cum.push(cum[cum.length - 1] + Math.hypot(p[0] - q[0], p[1] - q[1])); pts.push(p); }
    }
    RT.pts = pts; RT.cum = cum; RT.at = at; RT.len = cum[cum.length - 1] || 0; RT.duz = true; RT.legD = null; RT.adim = null; RT.donD = null; RT.ilk = [];
    walkSync(); syncGo(); syncOzet(); taslakYaz();
  }

  /* ——— Yürüyüş yolu: sokakları izleyen çizgi ve dönüş tarifi ——— */
  // Başlangıç noktası herkese açık bir yerse (örnek konum, hazır nokta, bir durak) ya da kullanıcı onay verdiyse sunucuya gönderilebilir.
  const startOk = () => S.me.src === "ornek" || !!S.me.acik || W.izin === "evet";
  const walkPts = () => { const st = S.route.map((id) => [STOPS[id].lat, STOPS[id].lng]); return startOk() ? [[S.me.lat, S.me.lng], ...st, ...(S.don && st.length ? [[S.me.lat, S.me.lng]] : [])] : st; };
  function applyWalk(res) {
    const withStart = startOk(), pts = [], cum = [], at = [], legD = [], adim = [], ilk = [];
    const push = (x, y) => { const q = pts[pts.length - 1]; cum.push(q ? cum[cum.length - 1] + Math.hypot(x - q[0], y - q[1]) : 0); pts.push([x, y]); };
    let li = 0;
    if (withStart) push(S.me.x, S.me.y);
    S.route.forEach((id, i) => {
      const s = STOPS[id]; ilk.push(Math.max(0, pts.length - 1));
      if (i === 0 && !withStart) { push(s.x, s.y); legD.push(null); adim.push(null); }
      else { const lg = res.legs[li++]; for (const c of lg.pts) { const q = proj(c[0], c[1]); push(q[0], q[1]); } legD.push(lg.d); adim.push(lg.adim); }
      at.push(cum[cum.length - 1]);
    });
    RT.donD = null; if (withStart && S.don && res.legs[li]) { for (const c of res.legs[li].pts) { const q = proj(c[0], c[1]); push(q[0], q[1]); } RT.donD = res.legs[li].d; }
    RT.pts = pts; RT.cum = cum; RT.at = at; RT.len = cum[cum.length - 1] || 0; RT.duz = false; RT.legD = legD; RT.adim = adim; RT.ilk = ilk;
  }
  // Küçük bir değişiklikten sonra yalnızca yeni bacaklar altın renkle bir kez çizilir; rotanın kalanı yerinde durur.
  const ciftler = () => S.route.map((id, i) => (i ? S.route[i - 1] : "b" + S.me.x.toFixed(0)) + ">" + id);
  function vurgula() {
    const once = W.cift, yeni = ciftler(); W.cift = new Set(yeni);
    if (!REAL || RT.duz || !once || !once.size || RM.matches || N.on || document.documentElement.dataset.hareket === "az") return;
    const say = yeni.map((c, i) => (once.has(c) ? -1 : i)).filter((i) => i >= 0); if (!say.length || say.length > 4) return;
    const l = say.map((i) => RT.pts.slice(RT.ilk[i], (i + 1 < RT.ilk.length ? RT.ilk[i + 1] + 1 : S.don ? RT.pts.findIndex((p, k) => RT.cum[k] >= RT.at[i]) + 1 : RT.pts.length)).map((p) => { const q = unproj(p[0], p[1]); return [q.lat, q.lng]; })).filter((x) => x.length > 1);
    if (!l.length) return; if (plYeni) plYeni.remove();
    const pl = (plYeni = L.featureGroup(l.map((x) => L.polyline(x, { className: "rt-yeni", interactive: false, smoothFactor: 1 }))).addTo(map));
    pl.eachLayer((x) => { const e = x.getElement(); if (!e || !e.getTotalLength) return; const u = e.getTotalLength(); e.animate([{ strokeDasharray: u + " " + u, strokeDashoffset: u }, { strokeDasharray: u + " " + u, strokeDashoffset: 0 }], { duration: 400, easing: "ease-out" }); });
    setTimeout(() => { pl.eachLayer((x) => { const e = x.getElement(); if (e) e.style.opacity = 0; }); setTimeout(() => { pl.remove(); if (plYeni === pl) plYeni = null; }, 420); }, 900);
  }
  let plYeni = null;
  function walkSync() {
    clearTimeout(W.q);
    if (!YOL || !REAL || !S.route.length) { W.durum = "yok"; W.seq++; return; }
    yolIzniSor();
    const pts = walkPts();
    if (pts.length < 2) { W.durum = "tek"; W.seq++; return; }
    const res = YOL.hazir(pts);
    if (res && res.legs.length === pts.length - 1) { W.durum = "tamam"; W.seq++; applyWalk(res); clearTimeout(W.v); W.v = setTimeout(vurgula, 30); return; }
    W.durum = "bekle"; const seq = ++W.seq;
    W.q = setTimeout(() => {
      YOL.yol(pts).then(() => {
        if (seq !== W.seq) return;
        cancelAnimationFrame(rtRaf); clearTimeout(W.t); computeRT();
        if (W.anim) { W.anim = false; animateRoute(); } else { RT.prog = 1; draw(); }
        if (rotaAcik()) renderRota(true);
        syncOzet();
      }, () => {
        if (seq !== W.seq) return;
        W.durum = "hata"; const k = YOL.kismi(pts); if (k) applyWalk(k);
        if (W.anim) { W.anim = false; animateRoute(); } else { RT.prog = 1; draw(); }
        if (rotaAcik()) renderRota(true);
        syncOzet();
      });
    }, 160);
  }
  /* Başlangıç noktası herkese açık bir yer değilse, yolun oradan başlaması için bir kez sorulur; "Rotayı başlat" da aynı yanıtı kullanır.
     Yanıt bu tarayıcıda saklanır, Ayarlar'dan değiştirilir. Hizmetin adresi Gizlilik sayfasında yazar. */
  const izinSor = () => sor("Yol, bulunduğun yerden başlasın mı?", "Bunun için bulunduğun nokta yol tarifi hizmetine gönderilir; biz saklamayız. “Hayır” dersen yol yalnızca duraklar arasında çizilir.", "Evet", "Hayır");
  function yolIzniSor() {
    if (W.izin != null || W.soruldu || startOk() || N.on) return;
    W.soruldu = true;
    izinSor().then((ok) => {
      if (ok == null) { W.soruldu = false; return; }
      yolIzni(ok);
    });
  }
  function yolIzni(ok) {
    W.izin = ok ? "evet" : "hayir"; try { localStorage.setItem("zr.yol.izin", W.izin); } catch (e) {}
    computeRT(); RT.prog = 1; draw(); if (rotaAcik()) renderRota(true);
  }
  // Bir bacağın uzunluğu: sokak yolu geldiyse gerçek ölçü, yoksa kuş uçuşu × 1,3 tahmini.
  const legLen = (i, prev, s) => (RT.legD && RT.legD[i] != null ? RT.legD[i] : dist(prev, s) * WALK);
  const routeLen = () => plan().yuru; // taşıtla geçilen aralar yürüyüşe girmez
  const pathLen = (ids) => { let L = 0, p = S.me; for (const id of ids) { L += dist(p, STOPS[id]); p = STOPS[id]; } return L; };
  function twoOpt(ids) {
    ids = ids.slice();
    let best = pathLen(ids), better = true, guard = 0;
    while (better && guard++ < 60) {
      better = false;
      for (let i = 0; i < ids.length - 1; i++) for (let j = i + 1; j < ids.length; j++) {
        const c = ids.slice(0, i).concat(ids.slice(i, j + 1).reverse(), ids.slice(j + 1)), L = pathLen(c);
        if (L < best - 1) { ids = c; best = L; better = true; }
      }
    }
    return ids;
  }
  function animateRoute() {
    cancelAnimationFrame(rtRaf);
    for (const s of STOPS) s.el.classList.remove("wait", "pop");
    if (RM.matches || RT.pts.length < 2) { RT.prog = 1; draw(); return; }
    const ms = clamp(RT.len / 3.6, 900, 1700), t0 = performance.now();
    S.route.forEach((id) => STOPS[id].el.classList.add("wait"));
    RT.prog = 0;
    const step = (now) => {
      const u = Math.min(1, (now - t0) / ms); RT.prog = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      const L = RT.prog * RT.len;
      S.route.forEach((id, i) => { const c = STOPS[id].el.classList; if (c.contains("wait") && RT.at[i] <= L + 1) { c.remove("wait"); c.add("pop"); } });
      draw(); if (u < 1) rtRaf = requestAnimationFrame(step);
    };
    rtRaf = requestAnimationFrame(step);
  }
  function setRoute(ids, { name = "", animate = true, open = true, eksik = null } = {}) {
    if (S.onz && open) onzKapat(true);
    if (!ids.length && sorCoz) sorCoz(null); // rota kalmadıysa onun için açılmış soru da kapanır
    oynatDur(); S.oneri = null; if (!ids.length) W.cift = null; else if (animate) W.cift = new Set();
    S.route = ids; S.name = name; S.eksik = eksik; computeRT(); syncMarkers(); syncAdds(); miniYaz();
    if (open) { S.sel = null; syncMarkers(); S.tab = ""; setTab("rota"); } else { if (rotaAcik()) renderRota(true); if (S.tab === "hazir") renderHazir(); }
    if (ids.length && animate) {
      fit([S.me, ...ids.map((id) => STOPS[id])], 1000, 0.26); countUp();
      // Sokak yolu yoldaysa çizgi o gelince çizilir; arada düz çizgi gösterilmez.
      if (W.durum === "bekle") { W.anim = true; cancelAnimationFrame(rtRaf); RT.prog = 0; draw(); }
      else animateRoute();
    } else { W.anim = false; RT.prog = 1; draw(); }
  }
  function buildNearest() {
    const pool = active().slice(), n = Math.min(S.count, pool.length), out = [];
    let cur = S.me;
    while (out.length < n) { let bi = 0, bd = Infinity; pool.forEach((s, i) => { const d = dist(cur, s); if (d < bd) { bd = d; bi = i; } }); cur = pool.splice(bi, 1)[0]; out.push(cur.id); }
    const ids = twoOpt(out), geri = rotaHatirla();
    setRoute(ids, { name: `${conceptLabel()} · ${n} durak` });
    toast(`${n} duraklı rota hazır · toplam yaklaşık ${fmtDk(Math.round(plan().dk / 5) * 5)}`, geri);
  }
  // Vakte göre rota: en yakından başlayarak, yürüyüş ve ziyaret süresi verilen vakte sığdığı sürece durak eklenir.
  function buildVakit(dk) {
    const pool = active().slice(), out = []; let cur = S.me, t = 0;
    const adim = (a, b) => { const d = dist(a, b); return (tasitli(a, b) ? PLAN.tasitDk(d * WALK) : mins(d * WALK)) + ziyDk(b); };
    while (pool.length) { let bi = 0, bd = Infinity; pool.forEach((s, i) => { const d = dist(cur, s); if (d < bd) { bd = d; bi = i; } }); const s = pool.splice(bi, 1)[0], ek = adim(cur, s), don = S.don ? mins(dist(s, S.me) * WALK) : 0; if (t + ek + don > dk) { if (out.length || pool.length < 1) break; continue; } t += ek; out.push(s.id); cur = s; if (out.length >= 20) break; }
    if (!out.length) return toast("Bu süreye sığan durak bulunamadı. Daha uzun bir süre seç.");
    const geri = rotaHatirla(); setRoute(twoOpt(out), { name: `${conceptLabel()} · ${fmtDk(dk)}` });
    toast(`${out.length} duraklı rota hazır · yaklaşık ${fmtDk(Math.round(plan().dk / 5) * 5)}, ziyaret süreleri dahil`, geri);
  }
  const toggleStop = (id) => (S.route.includes(id) ? cikar(S.route.indexOf(id)) : ekle(id));
  function syncAdds() {
    for (const b of bodyEl.querySelectorAll("[data-add]")) {
      const on = S.route.includes(+b.dataset.add);
      b.setAttribute("aria-pressed", on);
      if (b.classList.contains("add")) { b.innerHTML = ic(on ? "check" : "plus"); b.setAttribute("aria-label", on ? "Rotadan çıkar" : "Rotaya ekle"); }
      else b.innerHTML = on ? ic("check") + "Rotada · çıkar" : ic("plus") + "Rotaya ekle";
    }
  }
  function countUp() {
    const els = [...P.rota.querySelectorAll(".stat b[data-v]")];
    if (RM.matches || !els.length) return;
    const t0 = performance.now(), ms = 1100;
    const step = (now) => {
      const u = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - u, 3);
      for (const el of els) { const v = +el.dataset.v * e; el.textContent = el.dataset.d === "1" ? v.toFixed(1).replace(".", ",") : Math.round(v); }
      if (u < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ——— Konum ——— */
  function setMe(lat, lng, src, label, flyTo = true, acik = false) {
    const [x, y] = proj(lat, lng);
    S.me = { lat, lng, x, y, src, label, acik }; S.startOpen = false;
    meEl.hidden = false; meEl.className = "me " + src; CK.yon = undefined;
    if (REAL) meMk.setLatLng([lat, lng]);
    $("#locate").classList.toggle("on", src === "gps");
    if (src !== "gps") { CK.follow = false; $("#locate").classList.remove("takip"); if (CK.pos) haloCiz(CK.pos); yonCiz(); }
    computeRT(); renderKesfet(); draw();
    if (S.sel != null) renderDetail();
    if (rotaAcik()) renderRota(true); if (S.tab === "hazir") renderHazir();
    if (flyTo) { if (S.onz) fit([S.me, ...onzIds().map((id) => STOPS[id])], 1000, 0.26); else if (S.route.length) fit([S.me, ...S.route.map((id) => STOPS[id])], 1000, 0.26); else fitNear(); }
  }
  function startPick(msg) {
    S.picking = true; mapEl.classList.add("picking"); $("#pick-tx").textContent = msg || "Haritada başlangıç noktana dokun"; pickEl.hidden = false;
    if (!DESK.matches) setSheet("peek");
  }
  function stopPick() { S.picking = false; mapEl.classList.remove("picking"); pickEl.hidden = true; if (!DESK.matches && S.sheet === "peek") setSheet("half"); }
  $("#pick-x").addEventListener("click", stopPick);
  // Konum: harita açılınca kendiliğinden istenir (auto); izin penceresi açıkken sayaç işlemez, geç gelen konum da kabul edilir.
  // Hassas konum gelmezse bir kez de düşük hassasiyetle (Wi-Fi/ağ konumu) denenir. Konum alınamazsa Keşfet'in üstünde nedenini söyleyen bir uyarı durur.
  const KONUM = {
    yok: ["Bu tarayıcı konum paylaşmıyor", "Başlangıç noktanı haritadan ya da hazır noktalardan seçebilirsin."],
    https: ["Konum yalnızca güvenli adreste çalışır", "Adresin https ile başladığından emin ol ya da başlangıç noktanı haritadan seç."],
    izin: ["Konumun kapalı", "Durakları sana göre sıralamak için konumu aç: adres çubuğundaki kilit ya da ayar simgesinden “Konum”a izin ver, sonra “Konumu aç”a dokun."],
    sure: ["Konum zamanında gelmedi", "Açık havada yeniden dene ya da başlangıç noktanı haritadan seç."],
    servis: ["Konum alınamadı", "Cihazının konum servisi kapalı olabilir. Ayarlardan konumu açıp yeniden dene."],
  };
  function konumUyar(kod, auto, ozel) {
    const k = ozel || KONUM[kod];
    S.warn = { kod, b: k[0], t: auto && kod === "izin" ? "" : k[1] }; renderKesfet();
    if (!auto) startPick(k[0] + ". Başlangıç noktana haritada dokun.");
  }
  function locate(auto) {
    auto = auto === true;
    const btn = $("#locate"), geo = navigator.geolocation;
    if (btn.classList.contains("busy")) return;
    if (!geo) return konumUyar("yok", auto);
    if (window.isSecureContext === false) return konumUyar("https", auto);
    btn.classList.add("busy");
    let tries = 0;
    const hint = auto ? 0 : setTimeout(() => toast("Konum bekleniyor. Tarayıcı izin soruyorsa “İzin ver”i seç."), 5000);
    const end = () => { clearTimeout(hint); btn.classList.remove("busy"); };
    const ok = (pos) => {
      end();
      const la = pos.coords.latitude, lo = pos.coords.longitude;
      const inside = REAL ? alanIc(la, lo) : la >= 40.93 && la <= 41.12 && lo >= 28.84 && lo <= 29.12;
      if (!inside) {
        const q = proj(la, lo), km = Math.max(1, Math.round(Math.hypot(q[0], q[1]) / 1000));
        return konumUyar("disarida", auto, ["Harita alanının dışındasın", `Konumun bulundu ama İstanbul’daki duraklara yaklaşık ${km} km uzakta. Başlangıç için haritadan ya da hazır noktalardan bir yer seç.`]);
      }
      if (S.picking) stopPick();
      S.warn = null; setMe(la, lo, "gps", "Konumun", !(auto && (S.onz || S.sel != null))); if (!auto) toast("Konumun bulundu.");
      canliBasla(pos);
    };
    const bad = (err) => {
      const c = err && err.code;
      if (c !== 1 && tries++ === 0) { try { geo.getCurrentPosition(ok, bad, { enableHighAccuracy: false, timeout: 15000, maximumAge: 120000 }); return; } catch (e) {} }
      end(); konumUyar(c === 1 ? "izin" : c === 3 ? "sure" : "servis", auto);
    };
    try { geo.getCurrentPosition(ok, bad, { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }); } catch (err) { bad(null); }
  }
  $("#locate").addEventListener("click", () => {
    pusulaAc();
    // Canlı konum açıksa düğme Google Haritalar'daki gibi çalışır: haritayı konuma ortalar ve yürüdükçe konumu izler.
    if (REAL && CK.aktif && CK.pos && S.me.src === "gps") return canliTakip(true);
    locate();
  });
  // Harita açılınca konum kendiliğinden istenir. Sayfanın içine gömülüyken, harita ekranda görünür hâle gelince istenir.
  function autoLocate() {
    if (!REAL) return;
    if (!navigator.geolocation) return konumUyar("yok", true);
    if (window.isSecureContext === false) return konumUyar("https", true);
    const basla = () => {
      const git = () => locate(true);
      if (!navigator.permissions || !navigator.permissions.query) return git();
      navigator.permissions.query({ name: "geolocation" }).then((izin) => {
        if (izin.state === "denied") konumUyar("izin", true); else git();
        izin.onchange = () => { if (izin.state === "granted" && S.me.src !== "gps") locate(true); };
      }, git);
    };
    if (!EMBED || !("IntersectionObserver" in window)) return basla();
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.intersectionRatio >= 0.5)) { io.disconnect(); basla(); } }, { threshold: [0.5] });
    io.observe(app);
  }

  /* ——— Canlı konum: Google Haritalar'daki mavi nokta gibi ———
     Konum bir kez bulununca tarayıcıdan sürekli izlenir: mavi nokta yürüdükçe kayarak yer değiştirir, çevresindeki açık mavi daire
     konumun ne kadar kesin olduğunu, noktanın önündeki ışık konisi telefonun baktığı yönü (pusula) gösterir.
     Konum düğmesine dokununca harita konumu izler; haritayı elle kaydırınca izleme bırakılır. Konum hiçbir yere gönderilmez:
     en yakın duraklar ve rota yalnızca 100 metreden fazla yürüyünce (en sık dakikada bir) yeni yere göre yeniden sıralanır.
     Sayfa arka plandayken izleme durur (pil için), geri gelince sürer. */
  const CK = { aktif: false, watch: null, pos: null, follow: false, halo: null, anim: 0, goster: null, sonMe: 0, pusula: null, pusulaT: 0, pusulaAcik: false, yon: null };
  const canliIc = (la, lo) => (REAL ? alanIc(la, lo) : false);
  // İşaretçiyi eski yerinden yenisine kaydırır (Google Haritalar'daki gibi zıplamadan).
  function kaydir(mk, hedef, ms, ek) {
    const bas = mk.getLatLng(), t0 = performance.now();
    cancelAnimationFrame(mk._zrAnim);
    if (RM.matches || !ms || Math.abs(bas.lat - hedef[0]) + Math.abs(bas.lng - hedef[1]) > 0.01) { mk.setLatLng(hedef); if (ek) ek(hedef); return; }
    const adim = (now) => {
      const u = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - u, 3), q = [bas.lat + (hedef[0] - bas.lat) * e, bas.lng + (hedef[1] - bas.lng) * e];
      mk.setLatLng(q); if (ek) ek(q);
      if (u < 1) mk._zrAnim = requestAnimationFrame(adim);
    };
    mk._zrAnim = requestAnimationFrame(adim);
  }
  // Pusula: iPhone'da webkitCompassHeading, Android'de "deviceorientationabsolute". İzin iPhone'da yalnızca bir dokunuşla istenebilir.
  function pusulaDinle(e) {
    let h = null;
    if (e.webkitCompassHeading != null && !isNaN(e.webkitCompassHeading)) h = e.webkitCompassHeading;
    else if (e.absolute && e.alpha != null) h = 360 - e.alpha;
    if (h == null) return;
    const so = (screen.orientation && screen.orientation.angle) || window.orientation || 0;
    h = (h + so + 360) % 360;
    // Titremesin diye yumuşatılır; 359° → 1° geçişinde dönmez.
    CK.pusula = CK.pusula == null ? h : (CK.pusula + ((((h - CK.pusula) % 360) + 540) % 360 - 180) * 0.25 + 360) % 360;
    CK.pusulaT = Date.now(); yonCiz();
  }
  function pusulaAc() {
    const D = window.DeviceOrientationEvent; if (!D) return;
    // Dinleyici her durumda bağlanır (izin yoksa olay gelmez, zararı yok); izin isteyen tarayıcılarda izin ayrıca istenir.
    if (!CK.pusulaAcik) { CK.pusulaAcik = true; window.addEventListener("deviceorientationabsolute", pusulaDinle); window.addEventListener("deviceorientation", pusulaDinle); }
    if (typeof D.requestPermission === "function" && !CK.pusulaIzin) { try { D.requestPermission().then((s) => { if (s === "granted") CK.pusulaIzin = true; }, () => {}).catch(() => {}); } catch (e) {} }
  }
  const pusulaTaze = () => CK.pusula != null && Date.now() - CK.pusulaT < 2500;
  // Gösterilecek yön: yürürken GPS'in verdiği gidiş yönü, dururken pusula.
  function canliYon() { const p = CK.pos; if (p && p.head != null) return p.head; return pusulaTaze() ? CK.pusula : null; }
  let yonRaf = 0;
  function yonCiz() {
    if (yonRaf) return;
    yonRaf = requestAnimationFrame(() => {
      yonRaf = 0;
      if (N.on) return navYon();
      const y = CK.aktif && S.me.src === "gps" ? canliYon() : null;
      const yeni = y == null ? null : Math.round(y); if (yeni === CK.yon) return; // pusula saniyede 60 kez seslenir; yön değişmediyse iş yok
      CK.yon = yeni; meEl.classList.toggle("yonlu", yeni != null);
      if (yeni != null) meEl.style.setProperty("--yon", yeni + "deg");
    });
  }
  function haloCiz(p) {
    if (!REAL) return;
    if (!CK.halo) CK.halo = L.circle([p.lat, p.lng], { radius: 1, className: "dogruluk", interactive: false, stroke: true, weight: 1 }).addTo(map);
    CK.halo.setRadius(Math.min(p.acc || 0, 400));
    CK.halo.setStyle({ opacity: N.on || S.me.src !== "gps" || p.acc > 400 ? 0 : 1, fillOpacity: N.on || S.me.src !== "gps" || p.acc > 400 ? 0 : 1 });
  }
  // Telefonda alttaki panel haritanın bir kısmını örter; nokta görünen alanın ortasına gelsin diye merkez aşağı kaydırılır.
  function canliMerkez(la, lo, z) {
    const mr = mapEl.getBoundingClientRect(); let alt = mr.bottom;
    if (!DESK.matches) { const st = sheet.getBoundingClientRect().top; if (st > mr.top + 80 && st < mr.bottom) alt = st; }
    return map.unproject(map.project([la, lo], z).add([0, (mr.bottom - alt) / 2]), z);
  }
  function canliTakip(on) {
    CK.follow = on; $("#locate").classList.toggle("takip", on);
    if (on && CK.pos) { const z = Math.max(map.getZoom(), 17); map.setView(canliMerkez(CK.pos.lat, CK.pos.lng, z), z, { animate: !RM.matches }); toast("Harita konumunu izliyor."); }
  }
  function canliFix(pos) {
    const c = pos.coords, la = c.latitude, lo = c.longitude;
    if (!canliIc(la, lo)) return;
    CK.pos = { lat: la, lng: lo, acc: c.accuracy || 0, head: Number.isFinite(c.heading) && (c.speed || 0) > 0.7 ? c.heading : null };
    if (N.on || S.me.src !== "gps") return; // tarif sırasında konumu tarif ekranı izler; elle seçilmiş başlangıç noktası yerinde kalır
    // Yeterince yüründüyse duraklar ve rota yeni yere göre yeniden hesaplanır; yoksa yalnızca nokta kayar.
    const [x, y] = proj(la, lo), yol = Math.hypot(x - S.me.x, y - S.me.y);
    if (yol > 100 && Date.now() - CK.sonMe > 60000) { CK.sonMe = Date.now(); const eski = meMk.getLatLng(); setMe(la, lo, "gps", "Konumun", false); meMk.setLatLng(eski); }
    kaydir(meMk, [la, lo], 900, (q) => { if (CK.halo) CK.halo.setLatLng(q); });
    haloCiz(CK.pos); yonCiz();
    if (CK.follow) map.panTo(canliMerkez(la, lo, map.getZoom()), { animate: !RM.matches, duration: 0.9 });
  }
  function canliIzle() {
    if (CK.watch != null || !CK.aktif || N.on || !navigator.geolocation) return;
    try { CK.watch = navigator.geolocation.watchPosition(canliFix, () => {}, { enableHighAccuracy: true, maximumAge: 3000, timeout: 30000 }); } catch (e) {}
  }
  function canliDur() { if (CK.watch != null) { try { navigator.geolocation.clearWatch(CK.watch); } catch (e) {} CK.watch = null; } }
  function canliBasla(pos) {
    if (!REAL) return;
    CK.aktif = true; CK.sonMe = Date.now();
    if (pos) { const c = pos.coords; CK.pos = { lat: c.latitude, lng: c.longitude, acc: c.accuracy || 0, head: null }; haloCiz(CK.pos); CK.halo.setLatLng([c.latitude, c.longitude]); }
    if (!CK.dinle) {
      CK.dinle = true;
      map.on("dragstart", () => { if (CK.follow) { CK.follow = false; $("#locate").classList.remove("takip"); } });
      document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") canliIzle(); else canliDur(); });
      // Android'de pusula izin istemez; iPhone'da konum düğmesine ya da "Rotayı başlat"a dokununca istenir.
      // Android'de pusula genellikle izin istemez ve hemen açılır; iPhone'da izin yalnızca dokunuşla istenebildiği için bu deneme sessizce reddedilir.
      pusulaAc();
    }
    canliIzle(); yonCiz();
  }

  /* ——— Keşfet ——— */
  const nameHtml = (s) => esc(s.name) + (s.hon ? `<em>${esc(s.hon)}</em>` : "");
  const basAd = (me) => (me.src === "gps" ? "Konumun" : me.src === "ornek" ? me.label + " (örnek)" : me.label);
  // Rota özeti: Keşfet'in en üstünde tek satır. Durak sayısı, yol ve süre; “Rotama git” Rotam sekmesini açar (“Rotayı başlat” oradadır).
  function ozetHtml() {
    const ids = S.route;
    if (!ids.length) return `<span class="oz-ic">${ic("rota")}</span><span class="oz-tx"><b>Rotan henüz boş</b><small>Durakları ${ic("plus")} ile ekle</small></span><button class="btn sm gold" type="button" data-act="build">${ic("spark")}En yakın rota</button>`;
    const L = routeLen(), not = YOL && REAL && W.durum === "bekle" ? " · yol hesaplanıyor…" : RT.duz ? " · tahmini" : "";
    return `<span class="oz-ic">${ic("rota")}</span><span class="oz-tx"><b>${esc(S.name || "Rotam")}</b><small>${ids.length} durak · ${fmtD(L)} · ≈ ${fmtDk(Math.round(plan().dk / 5) * 5 || 5)}${not}</small></span><button class="btn sm dark" type="button" data-act="rotam">Rotama git${ic("fwd")}</button>`;
  }
  function syncOzet() { const kr = $("#k-rota"); if (kr) kr.innerHTML = rotaKisaHtml(); const el = $("#k-ozet"); if (el) { el.classList.toggle("bos", !S.route.length); el.innerHTML = ozetHtml(); } }
  // Durak araması sitedekiyle aynı motoru kullanır (site/ara.js): yazım hatası, eş anlamlı ve ekli sözcük de bulunur. Yazılan bu tarayıcıdan çıkmaz.
  const katla = ZR_ARA.katla, durakAra = ZR_ARA.kur(STOPS.map((t) => ({ t, ad: t.name, bil: t.ek && t.ek[4], ek: [t.hon, t.tag, t.addr, t.r.name].join(" "), metin: t.desc })), [["türbe", "kabir", "mezar"], ["cami", "mescit", "mescid"]]);
  function bulunan() {
    const me = S.me, yakin = (l) => l.sort((a, b) => dist(me, a) - dist(me, b));
    if (!katla(S.q)) return yakin(active().slice());
    // Adında ya da semtinde geçenler önce ve yakından uzağa; yalnızca açıklamasında geçenler arkada.
    const s = durakAra(S.q), l = s.tam.map((o) => o.t), on = (t) => { const k = " " + katla([t.name, t.ek && t.ek[4], t.hon, t.tag, t.addr, t.r.name].join(" ")); return s.bic.every((b) => b.some((w) => k.includes(w))); };
    return [...yakin(l.filter(on)), ...yakin(l.filter((t) => !on(t)))];
  }
  const LISTE_KISA = 5; // liste kısa açılır; altında oluşturulan rota durur
  // Oluşturulan rota, en yakın durakların altında: sıra, ad ve çıkarma düğmesi. Ayrıntılı düzenleme “Rotam” sekmesindedir.
  function rotaKisaHtml() {
    const l = S.route.map((id) => STOPS[id]);
    return `<div class="sec-head"><h2 class="h2">Oluşturduğun rota</h2><small>${l.length ? `${l.length} durak · ${fmtD(routeLen())}` : ""}</small></div>` + (l.length
      ? `<ol class="kr">${l.map((t, i) => `<li class="c-${t.r.id}"><button type="button" data-stop="${t.id}"><span>${i + 1}</span><b>${esc(t.name)}</b></button><button class="kr-x" type="button" data-rm="${t.id}" aria-label="${esc(t.name)} durağını rotadan çıkar">${ic("x")}</button></li>`).join("")}</ol><button class="btn dark kr-ac" type="button" data-act="rotam">Rotayı aç ve başlat${ic("fwd")}</button>`
      : `<p class="kr-bos">Durakların yanındaki ${ic("plus")} ile ekledikçe rotan burada sıralanır.</p>`);
  }
  function listeHtml() {
    const me = S.me, list = bulunan(), ara = !!katla(S.q), z = HESAP ? HESAP.ziyaretler() : {};
    if (!list.length) return `<div class="empty" role="status"><b>“${esc(S.q.trim())}” bulunamadı</b><span>Yazımı kontrol et ya da yalnızca semt adını yaz.</span><button class="btn sm" type="button" data-act="ara-sil">Aramayı temizle</button></div>`;
    return `<div class="sec-head"><h2 class="h2">${ara ? "Arama sonuçları" : "En yakın duraklar"}</h2>${!ara && S.concepts.size ? `<button class="pill suzgec" type="button" data-act="suz-sil" title="Bütün durakları göster">${esc(conceptLabel())}${ic("x")}</button>` : `<small>${list.length} durak</small>`}</div>
      <ul class="list">${list.slice(0, S.uzun ? 999 : LISTE_KISA).map((t, i) => { const d = dist(me, t) * WALK, on = S.route.includes(t.id); return `
        <li class="it c-${t.r.id}" style="--i:${Math.min(i, 14)}">
          <button class="it-main" type="button" data-stop="${t.id}">
            <span class="bdg${z[t.key] ? " gidildi" : ""}">${t.n}</span>
            <span class="it-tx"><b>${nameHtml(t)}</b><small>${z[t.key] ? "Ziyaret edildi · " : ""}${t.tag ? esc(t.tag) + " · " : ""}${esc(t.addr)}</small></span>
            <span class="it-d">${fmtD(d)}<small>${fmtT(d)}</small></span>
          </button>
          <button class="add" type="button" data-add="${t.id}" aria-pressed="${on}" aria-label="${on ? "Rotadan çıkar" : "Rotaya ekle"}">${ic(on ? "check" : "plus")}</button>
        </li>`; }).join("")}</ul>${list.length > LISTE_KISA ? `<button class="pill liste-ac" type="button" data-act="liste-ac" aria-expanded="${!!S.uzun}">${S.uzun ? "Listeyi kısalt" : `${list.length - LISTE_KISA} durak daha`}</button>` : ""}`;
  }
  let araRaf = 0;
  P.kesfet.addEventListener("input", (e) => { if (e.target.id !== "k-ara") return;
    S.q = e.target.value; // hızlı yazınca liste her harfte değil, karede bir kez çizilir
    if (!araRaf) araRaf = requestAnimationFrame(() => { araRaf = 0; const l = $("#k-liste"); if (l) { l.classList.add("no-anim"); l.innerHTML = listeHtml(); } });
  });
  P.kesfet.addEventListener("focusin", (e) => { if (e.target.id === "k-ara" && !DESK.matches && S.sheet !== "full") setSheet("full"); });
  P.kesfet.addEventListener("keydown", (e) => { if (e.target.id === "k-ara" && e.key === "Enter" && katla(S.q)) { const t = bulunan()[0]; if (t) { e.target.blur(); selectStop(t.id, "list"); } } });
  function renderKesfet() {
    const me = S.me, w = S.warn;
    const eski = document.activeElement, yaziyor = eski && eski.id === "k-ara" ? eski.selectionStart : -1;
    const dv = S.route.length || N.on ? null : devamAl();
    P.kesfet.innerHTML = `
      ${dv ? `<div class="devam"><span><b>Kaldığın yerden devam et</b><small>${esc(dv.n || "Rotan")} · sırada ${dv.i + 1}. durak: ${esc(STOPS[dv.ids[dv.i]].name)}</small></span><button class="btn sm dark" type="button" data-act="devam">Devam et</button><button class="uyari-x" type="button" data-act="devam-x" aria-label="Kapat">${ic("x")}</button></div>` : ""}
      <div class="k-ara">${ic("ara")}<input id="k-ara" type="search" autocomplete="off" spellcheck="false" enterkeyhint="search" aria-label="Haritada durak ara" placeholder="Durak ya da semt ara" value="${esc(S.q)}"></div>
      ${w ? `<div class="uyari" role="status">
        <span class="uyari-ic">${ic("loc")}</span>
        <b>${esc(w.b)}</b>
        ${w.kod === "disarida" || w.kod === "yok" || w.kod === "https" ? `<button class="btn sm dark" type="button" data-act="pick">${ic("hand")}Haritadan seç</button>` : `<button class="btn sm dark" type="button" data-act="locate">${ic("loc")}Konumu aç</button>`}
        <button class="uyari-x" type="button" data-act="warn-x" aria-label="Uyarıyı kapat">${ic("x")}</button>
        ${w.t ? `<span class="uyari-tx">${esc(w.t)}</span>` : ""}
      </div>` : ""}
      <div class="kutu">
      <div class="oz${S.route.length ? "" : " bos"}" id="k-ozet">${ozetHtml()}</div>
      <div class="bas${S.startOpen ? " acik" : ""}">
        <span class="bas-ic ${me.src}">${ic(me.src === "gps" ? "loc" : "pin")}</span>
        <span class="bas-tx"><small>Başlangıç</small><b>${esc(basAd(me))}</b></span>
        <button class="pill" type="button" data-act="start-toggle" aria-expanded="${!!S.startOpen}">${S.startOpen ? "Kapat" : "Değiştir"}</button>
        ${S.startOpen ? `<div class="row scroll">
          <button class="pill blue" type="button" data-act="locate">${ic("loc")}Konumumu bul</button>
          <button class="pill" type="button" data-act="pick">${ic("hand")}Haritadan seç</button>
          <span class="sep"></span>
          ${D.PRESETS.map((p, i) => `<button class="pill" type="button" data-preset="${i}" aria-pressed="${me.src !== "gps" && me.label === p.label}">${esc(p.label)}</button>`).join("")}
        </div>` : ""}
      </div>
      </div>
      <div class="k-suz" role="group" aria-label="Ne görmek istersin?">${D.CONCEPTS.map((c) => `<button class="pill" type="button" data-suz="${c.id}" aria-pressed="${S.concepts.has(c.id)}">${esc(c.label)}</button>`).join("")}</div>
      <div id="k-liste">${listeHtml()}</div>
      <section class="k-rota" id="k-rota" aria-label="Oluşturduğun rota">${rotaKisaHtml()}</section>
      <p class="fine">${YOL && REAL ? "Bu listedeki mesafeler kuş uçuşu ölçümden tahmin edilir. Rotana eklediğin duraklar için yol sokak sokak çizilir; “Rotayı başlat” adım adım ve sesli tarif verir, varış saatini gösterir." : "Mesafe ve süreler kuş uçuşu ölçümden tahmin edilir; sokak sokak yol tarifi için durağı Google ya da Apple Haritalar’da aç."}</p>`;
    if (yaziyor >= 0) { const g = $("#k-ara"); g.focus({ preventScroll: true }); try { g.setSelectionRange(yaziyor, yaziyor); } catch (e) {} }
  }

  /* ——— Hazır rotalar: sitedeki rotalar, başlangıç noktasına yakından uzağa ——— */
  function renderHazir() {
    if (S.onz) return renderOnz();
    const me = S.me, near = D.ROUTES.filter((r) => !r.bekle).map((r) => ({ r, d: Math.min(...STOPS.filter((t) => t.r === r).map((t) => dist(me, t))) })).sort((a, b) => a.d - b.d);
    P.hazir.innerHTML = `
      <div class="sec-head"><h2 class="h2">Hazır rotalar</h2><small>yakından uzağa · dokun, haritada gör</small></div>
      <div class="hz-liste">${near.map(({ r, d }, i) => `
      <div class="hz c-${r.id}" style="--i:${i}">
        <button class="hz-main" type="button" data-load="${r.id}" aria-label="${esc(r.name)} rotasını haritada gör" title="En yakın durağı ${fmtD(d * WALK)} uzakta">
          <span class="bdg">${r.no}</span>
          <span class="hz-tx"><b>${esc(r.name)}</b><small>${i ? "" : '<span class="near">En yakın</span>'}${[STOPS.filter((t) => t.r === r).length + " durak", r.km, r.sure].map((t) => t.replace(/ /g, "\u00a0")).join(" · ")}</small></span>
          <span class="hz-ac">Gör${ic("fwd")}</span>
        </button>
        <a class="hz-link" href="${r.url}" target="${EMBED ? "_top" : "_blank"}" rel="noopener" aria-label="${esc(r.name)} sayfasını oku" title="Sayfasını oku">${ic("ext")}</a>
      </div>`).join("")}</div>
      <p class="fine">Önce rotayı haritada görürsün. “Rotama ekle” dersen “Rotam”da açılır; orada durak ekleyip çıkarabilir, sırayı değiştirebilir ve rotayı başlatabilirsin.</p>`;
  }

  /* ——— Hazır rotanın önizlemesi: rota haritada görünür ama "Rotama ekle" denene kadar Rotam değişmez (yunus'un isteği, 27 Aralık 2026) ——— */
  const ONZ = { lyr: null, raf: 0, no: 0 };
  const onzIds = () => STOPS.filter((s) => s.r.id === S.onz).sort((a, b) => a.n - b.n).map((s) => s.id);
  function onizle(id) {
    const r = D.ROUTES.find((x) => x.id === id && !x.bekle); if (!r) return false;
    if (N.on) { toast("Önce süren tarifi bitir."); return false; }
    oynatDur(); if (!miniEl.hidden) miniKapat(); S.sel = null; S.onz = id; S.tab = "hazir"; sekmeIsaret("hazir");
    renderHazir(); curPanel = ""; show("hazir", 1); if (!DESK.matches && S.sheet !== "half") setSheet("half");
    syncMarkers(); geriEsle();
    const st = onzIds().map((i) => STOPS[i]); fit(st, 900, 0.26); onzCiz(st);
    return true;
  }
  function onzCiz(st) {
    if (!REAL) return;
    cancelAnimationFrame(ONZ.raf); if (ONZ.lyr) ONZ.lyr.remove();
    const no = ++ONZ.no, lyr = (ONZ.lyr = L.featureGroup().addTo(map)), pts = st.map((s) => [s.lat, s.lng]);
    const ciz = (res) => {
      if (no !== ONZ.no || !S.onz) return;
      const yol = []; let bas = [];
      for (let i = 0; i < st.length - 1; i++) {
        const l = res && res.legs[i];
        if (!l || tasitli(st[i], st[i + 1])) { if (bas.length) yol.push(bas); bas = []; L.polyline([pts[i], pts[i + 1]], { className: "onz-tasit", interactive: false }).addTo(lyr); } else bas = bas.concat(l.pts);
      }
      if (bas.length) yol.push(bas);
      const top = yol.reduce((n, l) => n + l.length, 0), c = yol.map(() => ["rt-case", "onz-yol"].map((k) => L.polyline([], { className: k, interactive: false }).addTo(lyr)));
      const goster = (n) => yol.forEach((l, i) => { const p = l.slice(0, Math.max(0, n)); n -= l.length; c[i].forEach((x) => x.setLatLngs(p.length > 1 ? p : [])); });
      if (RM.matches || document.documentElement.dataset.hareket === "az") return goster(top);
      const t0 = performance.now(), adim = (t) => { if (no !== ONZ.no) return; const u = clamp((t - t0) / 1500, 0, 1); goster(Math.ceil(top * (1 - Math.pow(1 - u, 2)))); if (u < 1) ONZ.raf = requestAnimationFrame(adim); };
      ONZ.raf = requestAnimationFrame(adim);
    };
    if (!YOL) return ciz(null);
    const h = YOL.hazir(pts); if (h) ciz(h); else YOL.yol(pts).then(ciz, () => ciz(null));
  }
  function onzKapat(sessiz) {
    if (!S.onz) return;
    S.onz = null; ONZ.no++; cancelAnimationFrame(ONZ.raf); if (ONZ.lyr) { ONZ.lyr.remove(); ONZ.lyr = null; }
    if (sessiz) return;
    renderHazir(); syncMarkers(); draw(); bodyEl.scrollTop = 0;
  }
  function onzSec(id) {
    P.hazir.querySelectorAll("[data-odak]").forEach((b) => { const o = +b.dataset.odak === id; b.classList.toggle("on", o); if (o) b.scrollIntoView({ block: "nearest" }); });
    focus(STOPS[id], 0.13);
  }
  async function onzEkle() {
    const id = S.onz, r = D.ROUTES.find((x) => x.id === id), yeni = onzIds().filter((i) => !S.route.includes(i));
    if (!S.route.length) return loadRoute(id);
    if (!yeni.length) { toast("Bu rotanın bütün durakları zaten Rotam’da."); return setTab("rota"); }
    const c = await sor(`Rotam’da ${S.route.length} durak var`, `“${r.name}” onların sonuna mı eklensin, yoksa Rotam yalnızca bu rotadan mı oluşsun?`, "Sonuna ekle", "Yerine aç");
    if (c == null || S.onz !== id) return;
    if (!c) return loadRoute(id);
    const geri = rotaHatirla(); setRoute(S.route.concat(yeni), { name: S.name }); toast(`${yeni.length} durak Rotam’a eklendi.`, geri);
  }
  function renderOnz() {
    const r = D.ROUTES.find((x) => x.id === S.onz), st = onzIds().map((i) => STOPS[i]);
    P.hazir.innerHTML = `
      <button class="pill back" type="button" data-act="onz-kapat">${ic("back")}Hazır rotalara dön</button>
      <div class="onz-bas c-${r.id}"><span class="bdg">${r.no}</span><div><h2 class="h2">${esc(r.name)}</h2><small>${st.length} durak · ${esc(r.km)} · ${esc(r.sure)}</small></div></div>
      <div class="onz-is"><button class="btn gold" type="button" data-act="onz-ekle">${ic("plus")}Rotama ekle</button><a class="btn" href="${r.url}" target="${EMBED ? "_top" : "_blank"}" rel="noopener">Sayfasını oku</a></div>
      <p class="fine">Bu bir önizleme. “Rotama ekle” demeden Rotam değişmez.</p>
      <ol class="onz-l">${st.map((s, i) => `<li><button type="button" data-odak="${s.id}"><b>${i + 1}</b><span>${nameHtml(s)}<small>${esc(s.addr)}</small></span></button></li>`).join("")}</ol>`;
  }

  /* ——— Durak ayrıntısı ——— */
  const gmaps = (pts) => "https://www.google.com/maps/dir/?api=1&origin=" + ll(pts[0]) + "&destination=" + ll(pts[pts.length - 1]) + (pts.length > 2 ? "&waypoints=" + pts.slice(1, -1).map(ll).join("%7C") : "") + "&travelmode=walking";
  const ll = (p) => encodeURIComponent(p.lat.toFixed(5) + "," + p.lng.toFixed(5));
  const apple = (pts) => "https://maps.apple.com/directions?source=" + ll(pts[0]) + "&destination=" + ll(pts[pts.length - 1]) + pts.slice(1, -1).map((p) => "&waypoint=" + ll(p)).join("") + "&mode=walking";
  function renderDetail() {
    const s = STOPS[S.sel], d = dist(S.me, s) * WALK, sib = STOPS.filter((t) => t.r === s.r), i = sib.indexOf(s), on = S.route.includes(s.id);
    P.detail.innerHTML = `
      <button class="pill back" type="button" data-act="back">${ic("back")}${S.from === "rota" ? "Rotama dön" : "Listeye dön"}</button>
      <article class="d-hero c-${s.r.id}" data-n="${String(s.n).padStart(2, "0")}">
        <p class="d-eye">Rota ${s.r.no} · ${esc(s.r.name)}</p>
        <h2 class="d-title">${nameHtml(s)}</h2>
        <p class="d-meta">${s.tag ? `<span class="tag">${esc(s.tag)}</span>` : ""}${s.approx ? '<span class="tag approx">Yaklaşık konum</span>' : ""}<span>${esc(s.addr)}</span></p>
      </article>
      <p class="d-desc">${esc(s.desc)}</p>
      <ul class="facts">
        <li>${ic("walk")}<div><b>${S.me.src === "gps" ? "Senden uzaklık" : "Başlangıç noktasına uzaklık"}</b>${fmtD(d)} · yürüyerek ≈ ${fmtT(d)} (tahmini)</div></li>
        ${s.hours || s.ek ? `<li>${ic("clock")}<div><b>Ziyaret bilgisi</b>${esc(s.hours || DEK.kural[s.ek[1]])}${s.ek ? `<small>Son kontrol: ${esc(s.ek[2] || DEK.kontrol)}</small>` : ""}</div></li>` : ""}
        <li>${ic("pin")}<div><b>Yer</b>${esc(s.addr)}</div></li>
      </ul>
      <div class="acts c-${s.r.id}">
        <button class="btn gold" type="button" data-add="${s.id}" aria-pressed="${on}">${on ? ic("check") + "Rotada · çıkar" : ic("plus") + "Rotaya ekle"}</button>
        <a class="btn" href="${S.me.src === "ornek" ? "https://www.google.com/maps/dir/?api=1&destination=" + ll(s) + "&travelmode=walking" : gmaps([S.me, s])}" target="_blank" rel="noopener">${ic("ext")}Yol tarifi al</a>
        ${HESAP ? `<button class="btn ziyaret" type="button" data-act="ziyaret" aria-pressed="${!!HESAP.ziyaretler()[s.key]}">${ic("check")}${HESAP.ziyaretler()[s.key] ? "Ziyaret edildi" : "Ziyaret ettim"}</button>` : ""}
      </div>
      <div class="d-nav">
        <button class="pill" type="button" ${i > 0 ? `data-stop="${sib[i - 1].id}"` : "disabled"}>${ic("back")}Önceki durak</button>
        <button class="pill" type="button" ${i < sib.length - 1 ? `data-stop="${sib[i + 1].id}"` : "disabled"}>Sonraki durak${ic("fwd")}</button>
      </div>
      <a class="pill back" href="${s.ek ? `${SITE}durak/${s.ek[0]}/` : `${s.r.url}#durak-${s.n}`}" target="_blank" rel="noopener">${ic("ext")}Durağın sayfası: kaynak, tuvalet, ulaşım</a>
      <p class="d-yanlis"><a href="${SITE}iletisim/#konu=hata&yer=${encodeURIComponent(`Rota ${s.r.no}, ${s.n}. durak: ${s.name}`)}" target="_blank" rel="noopener">Bu bilgi yanlış mı?</a></p>`;
  }
  function selectStop(id, from) {
    if (S.onz) { if (from === "map" && onzIds().includes(id)) return onzSec(id); onzKapat(); }
    if (from === "map" && !DESK.matches && miniEl) { if (S.tab === "rota") S.from = "rota"; else S.from = "kesfet"; return miniAc(id); }
    miniKapat();
    if (from === "rota") S.from = "rota"; else if (from === "list" || (from === "map" && S.tab !== "rota")) S.from = "kesfet"; else if (from === "map") S.from = "rota";
    S.sel = id; S.tab = "kesfet"; sekmeIsaret("kesfet");
    syncMarkers(); renderDetail();
    if (curPanel === "detail") { P.detail.classList.remove("is-on"); void P.detail.offsetWidth; P.detail.classList.add("is-on"); bodyEl.scrollTop = 0; } else show("detail", 1);
    if (!DESK.matches && S.sheet !== "half") setSheet("half"); geriEsle();
    focus(STOPS[id], from === "map" ? 0.07 : 0.13);
  }
  function closeDetail() {
    if (!miniEl.hidden) return miniKapat(true);
    S.sel = null; syncMarkers();
    if (S.from === "rota") { S.tab = ""; setTab("rota"); } else { S.tab = "kesfet"; syncOzet(); show("kesfet", -1); }
  }

  /* ——— Rotam ——— */
  const rotaAcik = () => S.tab === "rota";
  // Haritalara aktarılacak noktalar: aynı yerdeki ardışık duraklar tek nokta sayılır. "Başladığım yere dön" açıksa sona başlangıç eklenir.
  function xpts() {
    const out = [{ p: S.me, i: 0 }];
    S.route.forEach((id, k) => { const s = STOPS[id], l = out[out.length - 1]; if (out.length > 1 && Math.hypot(l.p.x - s.x, l.p.y - s.y) < 20) l.i = k + 1; else out.push({ p: s, i: k + 1 }); });
    if (S.don && S.route.length) out.push({ p: S.me, i: S.route.length + 1 });
    return out;
  }
  function gparts() {
    const pts = xpts(), out = [];
    for (let i = 0; i < pts.length - 1; i += 4) { const seg = pts.slice(i, i + 5); out.push({ from: seg[0].i, to: seg[seg.length - 1].i, url: gmaps(seg.map((x) => x.p)) }); }
    return out;
  }
  const nth = (i) => (i === 0 || i > S.route.length ? "Başlangıç" : i + ". durak");
  const topluTasima = (a, b) => `https://www.google.com/maps/dir/?api=1&origin=${ll(a)}&destination=${ll(b)}&travelmode=transit`;

  /* Gün planı: her durağa varış saati, durakta kalınan süre ve saat notuna göre uyarı.
     1,5 km'den uzun aralar (surlar rotası dışında) taşıtla sayılır ve yürüyüş toplamına girmez; ziyaretçi her ara için değiştirebilir. */
  const ziyDk = (s) => (S.ziy[s.key] != null ? S.ziy[s.key] : (s.ek && s.ek[3]) || PLAN.ZIYARET[s.r.id] || 15);
  const tasitli = (a, s) => (S.gecis[s.key] ? S.gecis[s.key] === "tasit" : PLAN.tasitMi(dist(a, s), a.r ? a.r.id : "", s.r.id));
  const fmtDk = (t) => (t < 60 ? t + " dk" : Math.floor(t / 60) + " sa" + (t % 60 ? " " + (t % 60) + " dk" : ""));
  function plan() {
    const satir = []; let p = S.me, yuru = 0, t = S.gun ? S.cikis : 0; const bas = t;
    S.route.forEach((id, i) => {
      const s = STOPS[id], d = legLen(i, p, s), tasit = tasitli(p, s), yol = tasit ? PLAN.tasitDk(dist(p, s) * WALK) : d < 20 ? 0 : mins(d);
      if (!tasit) yuru += d;
      t += yol; const varis = t, kal = ziyDk(s); t += kal;
      satir.push({ d, tasit, yol, varis, kal, uyari: S.gun ? PLAN.durum(s.hours, S.gun, varis, kal) : null, once: p }); p = s;
    });
    if (S.don && S.route.length) { const d = donLen(), tasit = PLAN.tasitMi(dist(p, S.me), p.r.id, ""); if (!tasit) yuru += d; const yol = tasit ? PLAN.tasitDk(d) : mins(d); t += yol; satir.don = { d, tasit, yol }; }
    return { satir, yuru, dk: t - bas, bitis: t };
  }
  const donLen = () => (RT.donD != null ? RT.donD : S.route.length ? dist(STOPS[S.route[S.route.length - 1]], S.me) * WALK : 0);
  const bugun = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((x) => String(x).padStart(2, "0")).join("-"); };
  function planAc() {
    // Öğleden sonra açılırsa yarın sabah önerilir; tarih ve saat değiştirilebilir.
    const d = new Date(); if (d.getHours() >= 13) d.setDate(d.getDate() + 1);
    S.gun = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((x) => String(x).padStart(2, "0")).join("-"); S.cikis = 600;
  }
  const gunAd = (g) => { const [y, a, b] = g.split("-").map(Number); return new Date(y, a - 1, b).toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long" }); };

  // Durağın rotayı en az uzatacağı yer. Başlangıçtan önceye konmaz, yalnızca duraklar arasına ya da sona.
  function enIyiYer(id) {
    const x = STOPS[id]; let en = S.route.length, eb = Infinity, p = S.me;
    for (let i = 0; i <= S.route.length; i++) {
      const s = i < S.route.length ? STOPS[S.route[i]] : S.don ? S.me : null, ek = dist(p, x) + (s ? dist(x, s) - dist(p, s) : 0);
      if (ek < eb - 1) { eb = ek; en = i; } p = s;
    }
    return en;
  }
  // Rotayı değiştiren her küçük iş buradan geçer: çizgi baştan çizilmez, yalnızca değişen parça vurgulanır, "Geri al" çıkar.
  function degistir(ids, msg, ek) { const geri = rotaHatirla(); setRoute(ids, { name: S.name, animate: false, open: false }); if (msg) toast(msg, geri, ek); }
  function tasi(i, j) {
    j = clamp(j, 0, S.route.length - 1); if (i === j) return;
    const ids = S.route.slice(), [id] = ids.splice(i, 1); ids.splice(j, 0, id); degistir(ids, `${STOPS[id].name}: ${j + 1}. sırada.`);
  }
  const cikar = (i) => { const ids = S.route.slice(), [id] = ids.splice(i, 1); if (S.menu === id) S.menu = null; degistir(ids, "Durak rotadan çıkarıldı."); };
  function ekle(id, yer) {
    if (S.route.includes(id)) return;
    const n = S.route.length, i = yer == null ? enIyiYer(id) : yer, ids = S.route.slice(); ids.splice(i, 0, id);
    degistir(ids, i === n ? `${n + 1}. durak olarak eklendi.` : `${i + 1}. sıraya eklendi${yer == null ? "; yolu en az uzatan yer" : ""}.`,
      i < n && yer == null ? { ad: "Sona al", fn: () => tasi(S.route.indexOf(id), S.route.length - 1) } : null);
    const c = STOPS[id].el.classList; c.remove("pop"); void STOPS[id].el.offsetWidth; c.add("pop");
  }

  function renderRota(quiet) {
    if (SR) { SR.bekle = true; return; } // sürükleme sürerken liste yerinden oynamaz
    const me = S.me, ids = S.route, pl = plan(), pool = active().length, sokak = !RT.duz;
    const kim = HESAP ? HESAP.aktif() : null, odak = document.activeElement && P.rota.contains(document.activeElement) ? document.activeElement.dataset.odak : "";
    const acikEx = P.rota.querySelector(".exp") && P.rota.querySelector(".exp").open, yazili = P.rota.querySelector('[name="ad"]'), adYaz = yazili && document.activeElement === yazili ? yazili.value : null;
    S.count = clamp(S.count, Math.min(3, pool), Math.min(12, pool));
    const aralik = (i, s) => {
      const x = pl.satir[i], a = RT.adim && RT.adim[i], kus = sokak && (!RT.legD || RT.legD[i] == null);
      const oz = x.tasit ? `${ic("tasit")}<span>${fmtD(x.d)} · taşıtla ≈ ${x.yol} dk</span>` : x.d < 20 ? `${ic("walk")}<span>Aynı yerde</span>` : `${ic("walk")}<span>${fmtD(x.d)} · ${fmtT(x.d)}${kus ? " · kuş uçuşu" : ""}</span>`;
      return `<details class="rleg"><summary>${oz}</summary><div class="rleg-ic">
        ${x.tasit ? `<p class="fine">Bu ara uzun; yürüyüş toplamına girmez. Taşıt süresi tahmindir (bekleme ile).</p><a class="btn sm" href="${topluTasima(x.once, s)}" target="_blank" rel="noopener">${ic("tasit")}Toplu taşıma tarifi</a>` : a && a.length ? `<ol>${a.map((y) => `<li>${ic(y.k)}<span>${esc(y.t)}</span><small>${y.d >= 10 ? fmtD(y.d) : ""}</small></li>`).join("")}</ol>` : ""}
        <span class="row">${x.d >= 600 ? `<button class="pill" type="button" data-gecis="${s.id}">${x.tasit ? ic("walk") + "Yürüyeceğim" : ic("tasit") + "Taşıtla gideceğim"}</button>` : ""}<button class="pill" type="button" data-araya="${i}">${ic("plus")}Buraya durak ekle</button></span><div class="araya" hidden></div></div></details>`;
    };
    const durum = !YOL || !REAL || !ids.length ? ""
      : W.durum === "bekle" ? `<p class="yol-durum bekle">${ic("walk")}Yürüyüş yolu hesaplanıyor…</p>`
      : W.durum === "hata" ? `<div class="card yol-kart"><b>${RT.duz ? "Sokak yolu şu an alınamadı" : "Yolun bir bölümü alınamadı"}</b><span>Yol tarifi sunucusuna ulaşılamadı. ${RT.duz ? "Çizgi kuş uçuşu çizildi; mesafeler tahmindir." : "Bu cihazda kayıtlı yollar çizildi, kalanı düz çizgi."}</span><button class="btn sm" type="button" data-act="yol-yeniden">Yeniden dene</button></div>`
      : !startOk() ? `<div class="card yol-kart"><b>Yol, başlangıç noktandan çizilmiyor</b><span>İlk durağa da yol çizilmesi için bulunduğun nokta yol tarifi hizmetine gönderilir; biz saklamayız.</span><span class="row"><button class="btn sm dark" type="button" data-act="yol-evet">Başlangıçtan da çiz</button></span></div>` : "";
    const builder = `
      <div class="card">
        <p class="kicker">Sana göre rota</p>
        <div class="vakit"><span>Ne kadar vaktin var?<small>Yürüyüş ve ziyaret süresiyle, en yakın duraklar</small></span><div class="row">${[[60, "1 saat"], [120, "2 saat"], [180, "3 saat"], [300, "5 saat"]].map(([m, t]) => `<button class="pill" type="button" data-vakit="${m}">${t}</button>`).join("")}</div></div>
        <div class="build-row">
          <span>Ya da kaç durak olsun?<small>${esc(conceptLabel())} içinden, ${esc(me.src === "gps" ? "sana" : me.label + " noktasına")} en yakın olanlar</small></span>
          <div class="step"><button type="button" data-act="dec" aria-label="Azalt">${ic("minus")}</button><output id="cnt">${S.count}</output><button type="button" data-act="inc" aria-label="Artır">${ic("plus")}</button></div>
        </div>
        <button class="btn gold" type="button" data-act="build">${ic("spark")}En yakın rotayı oluştur</button>
      </div>`;
    let cur = "";
    if (ids.length) {
      const parts = gparts(), pts = xpts().map((x) => x.p), kapali = pl.satir.filter((x) => x.uyari).length, on = S.oneri && S.oneri.imza === ids.join() ? S.oneri : null;
      const menu = (id, i, x) => `<div class="ri-menu">
            <span class="kal"><span>Ziyaret süresi</span><button type="button" data-kal="-5" data-odak="kaz${id}" aria-label="5 dakika azalt">${ic("minus")}</button><output>${x.kal} dk</output><button type="button" data-kal="5" data-odak="kar${id}" aria-label="5 dakika artır">${ic("plus")}</button></span>
            <span class="row"><button class="pill" type="button" data-mv="-1" data-i="${i}" data-odak="yuk${id}" ${i ? "" : "disabled"}>${ic("up")}Yukarı</button><button class="pill" type="button" data-mv="1" data-i="${i}" data-odak="asa${id}" ${i < ids.length - 1 ? "" : "disabled"}>${ic("down")}Aşağı</button>${i < ids.length - 1 ? `<button class="pill" type="button" data-sona="${i}">Sona al</button>` : ""}<button class="pill sil" type="button" data-rm="${i}">${ic("trash")}Çıkar</button></span></div>`;
      cur = `
      <div class="sec-head"><h2 class="h2">${esc(S.name || "Rotam")}</h2><small>${sokak ? "yürüyüş yolu" : "kuş uçuşu · tahmini"}</small></div>
      <div class="stats">
        <div class="stat"><b data-v="${ids.length}">${ids.length}</b><span>durak</span></div>
        <div class="stat"><b data-v="${(pl.yuru / 1000).toFixed(1)}" data-d="1">${(pl.yuru / 1000).toFixed(1).replace(".", ",")}</b><span>km yürüyüş</span></div>
        <div class="stat"><b>≈ ${fmtDk(Math.round(pl.dk / 5) * 5 || pl.dk)}</b><span>toplam</span></div>
      </div>
      ${S.eksik ? `<div class="card eksik-kart" role="status">${ic("uyari")}<span><b>${eksikBas(S.eksik)}</b><small>${esc(eksikTx(S.eksik))} Rotan kalan ${ids.length} durakla açıldı.</small></span><button class="uyari-x" type="button" data-act="eksik-x" aria-label="Bilgiyi kapat">${ic("x")}</button></div>` : ""}
      ${durum}
      ${on ? `<div class="card oneri" role="status"><b>${fmtD(on.kazanc)} kısalır</b><span>Yeni sıra: ${on.ids.map((id) => ids.indexOf(id) + 1).join(", ")}. Numaralar bugünkü sıradır.</span><span class="row"><button class="btn sm dark" type="button" data-act="opt-evet">Uygula</button><button class="btn sm" type="button" data-act="opt-hayir">Vazgeç</button></span></div>` : ""}
      <div class="row is-row">
        <button class="pill" type="button" data-act="opt">${ic("swap")}Sırayı kısalt</button>
        ${REAL && ids.length > 1 ? `<button class="pill" type="button" data-act="oynat">${ic("oynat")}Oynat</button>` : ""}
        <button class="pill" type="button" data-act="don" data-odak="don" aria-pressed="${S.don}">${ic("dongu")}Başladığım yere dön</button>
        <button class="pill" type="button" data-act="clear">${ic("trash")}Temizle</button>
      </div>
      ${S.gun ? `<div class="card gunp"><div class="gunp-u"><b>${ic("takvim")}${esc(gunAd(S.gun))}</b><button class="pill" type="button" data-act="plan-kapat">Kaldır</button></div>
        <div class="gunp-g"><label>Gün<input type="date" data-plan="gun" data-odak="gun" value="${S.gun}" min="${bugun()}"></label><label>Çıkış<input type="time" data-plan="cikis" data-odak="cikis" value="${PLAN.saat(S.cikis)}"></label><span><small>Bitiş</small><b>≈ ${PLAN.saat(pl.bitis)}</b></span></div>
        ${kapali ? `<p class="gunp-k">${ic("uyari")}${kapali === 1 ? "Bir durağın" : kapali + " durağın"} saat notu bu plana uymuyor. Aşağıda işaretli.</p>` : ""}
        <p class="fine">Süreler tahmindir. Uyarı yalnızca saat bilgisi olan duraklarda çıkar; gitmeden önce doğrula.</p></div>`
        : `<button class="btn gun-ac" type="button" data-act="plan-ac">${ic("takvim")}Gün ve saat seç, varış saatlerini gör</button>`}
      <ol class="rlist">
        <li class="rstart"><span class="dot"></span><span>Başlangıç: <b>${esc(basAd(me))}</b>${S.gun ? ` · ${PLAN.saat(S.cikis)}` : ""}</span></li>
        ${ids.map((id, i) => { const s = STOPS[id], x = pl.satir[i], ac = S.menu === id; return `
        <li class="dr" data-i="${i}" style="--i:${i}">${aralik(i, s)}
          <div class="ri-dis"><span class="ri-sil" aria-hidden="true">${ic("trash")}Çıkar</span>
          <div class="ri c-${s.r.id}">
            <button class="tut" type="button" data-odak="tut${id}" aria-label="${esc(s.name)}, ${i + 1}. sırada. Taşımak için sürükle ya da Alt ile ok tuşlarını kullan">${ic("tut")}</button>
            <span class="bdg">${i + 1}</span>
            <button class="ri-main" type="button" data-stop="${s.id}" data-from="rota" data-odak="ana${id}"><b>${nameHtml(s)}</b><small>${S.gun ? `<strong>${PLAN.saat(x.varis)}</strong> varış · ` : ""}${x.kal} dk ziyaret</small></button>
            <button class="daha" type="button" data-menu="${id}" data-odak="men${id}" aria-expanded="${ac}" aria-label="${esc(s.name)} için seçenekler">${ic("daha")}</button>
          </div></div>
          ${x.uyari ? `<p class="kapali-k"><span>${ic("uyari")}${esc(x.uyari.t)}</span>${i < ids.length - 1 && x.uyari.tur === "saat" ? `<button type="button" data-sona="${i}">Sona al</button>` : ""}<button type="button" data-rm="${i}">Çıkar</button></p>` : ""}
          ${ac ? menu(id, i, x) : ""}
        </li>`; }).join("")}
        ${pl.satir.don ? `<li class="rdon">${ic("dongu")}<span>Başlangıca dönüş · ${fmtD(pl.satir.don.d)} · ${pl.satir.don.tasit ? "taşıtla ≈ " : ""}${fmtDk(pl.satir.don.yol)}</span></li>` : ""}
      </ol>
      <div class="row">
        <button class="pill" type="button" data-act="paylas">${ic("paylas")}Paylaş</button>
        ${YOL && REAL && !HOSTED ? `<button class="pill" type="button" data-act="belge">${ic("dl")}Belge indir (PDF)</button>` : ""}
        <button class="pill" type="button" data-act="qr">${ic("kare")}Telefona gönder</button>
        ${EMBED && !TAM_SAYFA ? `<a class="pill" href="${SITE}rota-olustur/#durak=${ids.map((id) => STOPS[id].key).join(".")}" target="_top">${ic("ext")}Tam ekranda düzenle</a>` : ""}
      </div>
      <input id="pay-url" class="pay-url" type="text" readonly hidden aria-label="Rota bağlantısı">
      <form class="card" data-form="save">
        <p class="kicker">${kim ? "Hesabıma kaydet" : "Bu cihaza kaydet"}</p>
        <div class="save"><input type="text" name="ad" maxlength="60" aria-label="Rota adı" placeholder="Rotaya bir ad ver" value="${esc(adYaz != null ? adYaz : S.name)}"><button class="btn dark" type="submit">${ic("mark")}Kaydet</button></div>
        ${HESAP && !kim ? `<p class="fine">Giriş gerekmez. İstersen <a href="${SITE}hesabim/" target="_top">giriş yapınca</a> hesabına taşıyabilirsin.</p>` : ""}
      </form>
      <details class="card exp"${acikEx ? " open" : ""}>
        <summary>Yazdır, indir, başka haritada aç</summary>
        ${HOSTED ? "" : `<button class="btn" type="button" data-act="yazdir">${ic("yazdir")}Tek sayfa yazdır</button>`}
        ${YOL && REAL && "serviceWorker" in navigator && !HOSTED ? `<button class="btn" type="button" data-act="cevrimdisi">${ic("dl")}İnternetsiz kullanıma hazırla</button>` : ""}
        ${parts.length === 1
          ? `<a class="btn dark" href="${parts[0].url}" target="_blank" rel="noopener">${ic("ext")}Google Haritalar’da aç</a>`
          : `<p class="exp-lbl">Google Haritalar · ${parts.length} bölüm</p><div class="parts">${parts.map((p, i) => `<a class="btn sm dark" href="${p.url}" target="_blank" rel="noopener">${i + 1}. bölüm · ${nth(p.from)} → ${nth(p.to)}</a>`).join("")}</div>`}
        <a class="btn" href="${apple(pts)}" target="_blank" rel="noopener">${ic("ext")}Apple Haritalar’da aç</a>
        <button class="btn" type="button" data-act="dl" id="dl-html">${ic("dl")}Rota sayfasını indir</button>
        ${HOSTED ? "" : `<button class="btn" type="button" data-act="gpx">${ic("dl")}GPX dosyasını indir</button>`}
        <p class="fine">${parts.length > 1 ? "Google Haritalar bir bağlantıda başlangıç, 3 ara durak ve varış açtığı için uzun rota bölümlere ayrılır. " : ""}Haritalar uygulaması yolu kendi verisine göre yeniden çizer.${sokak ? " Buradaki yürüyüş yolu: © OpenStreetMap katkıda bulunanlar · " + esc(YOL.SERVIS.ad) + "." : ""}</p>
      </details>`;
    } else {
      cur = `<div class="empty"><b>Henüz bir rotan yok</b><span>Aşağıdan en yakın rotayı oluştur, “Hazır rotalar”dan birini aç ya da “Keşfet”te durakları ${ic("plus")} ile tek tek ekle.</span></div>`;
    }
    const saved = S.saved.length ? `
      <div class="sec-head"><h2 class="h2">Kayıtlı rotalarım</h2><small>${kim ? esc(kim.ad) : "bu cihazda"}</small></div>
      ${S.saved.map((r, i) => { const b = durakBul(r.keys); return `<div class="rc c-r2" style="--i:${i}"><div class="rc-tx"><b>${esc(r.name)}</b><small>${b.ids.length} durak${b.eksik ? ` (${b.eksik.n} durak artık rehberde yok)` : ""} · başlangıç ${esc(r.start.label)}</small></div><span class="ops"><button type="button" class="btn sm" data-saved="${i}">Aç</button><button type="button" data-del="${i}" aria-label="Kaydı sil">${ic("trash")}</button></span></div>`; }).join("")}` : "";
    P.rota.classList.toggle("no-anim", !!quiet);
    P.rota.innerHTML = cur + builder + saved;
    if (odak) { const o = P.rota.querySelector(`[data-odak="${odak}"]:not([disabled])`); if (o) o.focus({ preventScroll: true }); }
    if (HOSTED && ids.length) dlReady.then((d) => { const b = $("#dl-html"); if (b && !d) b.hidden = true; });
  }

  /* ——— Sıralama: tutamaktan sürükleme ———
     Satır parmağın altında kalkar, ötekiler yer açar; ekranın kenarına gelince liste kendiliğinden kayar. Bırakınca yerine oturur.
     Klavye: tutamak ya da durak adı seçiliyken Alt + yukarı/aşağı taşır, Delete çıkarır, Ctrl/Cmd + Z geri alır. */
  let SR = null;
  const titre = (ms) => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} };
  function srBasla(li, e) {
    const liste = [...P.rota.querySelectorAll(".dr")], kut = P.rota.parentElement, kr = kut.getBoundingClientRect();
    liste.forEach((l) => l.querySelectorAll("details[open]").forEach((d) => { d.open = false; }));
    const r = liste.map((l) => { const b = l.getBoundingClientRect(); return { ust: b.top, boy: b.height, orta: b.top + b.height / 2 }; }), i = liste.indexOf(li);
    SR = { li, liste, r, i, j: i, y: e.clientY, sy: e.clientY, id: e.pointerId, kut, kr, st: kut.scrollTop, bekle: false, raf: 0 };
    li.classList.add("kalkti"); P.rota.classList.add("siralaniyor"); titre(12);
    addEventListener("pointermove", srGit, { passive: false }); addEventListener("pointerup", srBit); addEventListener("pointercancel", srIptal);
    SR.raf = requestAnimationFrame(srCiz);
  }
  function srGit(e) { if (SR && e.pointerId === SR.id) { SR.sy = e.clientY; e.preventDefault(); } }
  function srCiz() {
    if (!SR) return;
    const { kut, kr, r, i } = SR, alt = kr.bottom - (goEl.hidden ? 0 : goEl.offsetHeight), hiz = SR.sy < kr.top + 56 ? SR.sy - kr.top - 56 : SR.sy > alt - 56 ? SR.sy - alt + 56 : 0;
    if (hiz) kut.scrollTop += clamp(hiz / 5, -12, 12);
    const dy = SR.sy - SR.y + kut.scrollTop - SR.st, orta = r[i].orta + dy; let j = i;
    while (j < r.length - 1 && orta > r[j + 1].orta) j++;
    while (j > 0 && orta < r[j - 1].orta) j--;
    SR.li.style.transform = `translate3d(0,${dy}px,0) scale(1.02)`;
    if (j !== SR.j) { SR.j = j; titre(5); SR.liste.forEach((l, k) => { if (k !== i) l.style.transform = k > i && k <= j ? `translate3d(0,${-r[i].boy}px,0)` : k < i && k >= j ? `translate3d(0,${r[i].boy}px,0)` : ""; }); }
    SR.raf = requestAnimationFrame(srCiz);
  }
  function srTemizle() {
    removeEventListener("pointermove", srGit); removeEventListener("pointerup", srBit); removeEventListener("pointercancel", srIptal);
    cancelAnimationFrame(SR.raf); const o = SR; SR = null; P.rota.classList.remove("siralaniyor"); return o;
  }
  function srBit(e) {
    if (!SR || (e && e.pointerId !== SR.id)) return;
    const { i, j, r, li } = SR, hedef = j > i ? r[j].ust + r[j].boy - r[i].ust - r[i].boy : r[j].ust - r[i].ust, o = srTemizle();
    const bitir = () => { if (i !== j) tasi(i, j); else { li.classList.remove("kalkti"); li.style.transform = ""; if (o.bekle) renderRota(true); } };
    if (RM.matches) return bitir();
    li.classList.add("oturuyor"); li.style.transform = `translate3d(0,${hedef}px,0)`; setTimeout(bitir, 160);
  }
  function srIptal() { if (!SR) return; const o = srTemizle(); o.liste.forEach((l) => { l.style.transform = ""; l.classList.remove("kalkti"); }); renderRota(true); }

  // Satırı sola kaydırınca durak çıkar (dokunmatik ekranda). Yarım kaydırma geri döner; "Geri al" her zaman vardır.
  let KY = null, kyBitti = 0;
  P.rota.addEventListener("pointerdown", (e) => {
    const tut = e.target.closest(".tut");
    if (tut) { if (e.button > 0 || SR || S.route.length < 2) return; e.preventDefault(); tut.focus({ preventScroll: true }); srBasla(tut.closest(".dr"), e); return; }
    const ri = e.target.closest(".ri"); if (!ri || e.pointerType === "mouse") return;
    KY = { ri, x: e.clientX, y: e.clientY, id: e.pointerId, on: false, dx: 0, i: +ri.closest(".dr").dataset.i };
  });
  P.rota.addEventListener("pointermove", (e) => {
    if (!KY || e.pointerId !== KY.id) return;
    const dx = e.clientX - KY.x, dy = e.clientY - KY.y;
    if (!KY.on) { if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { KY = null; return; } if (dx > -12) return; KY.on = true; KY.ri.classList.add("kayiyor"); try { KY.ri.setPointerCapture(e.pointerId); } catch (err) {} }
    KY.dx = Math.min(0, dx); KY.ri.style.transform = `translate3d(${KY.dx}px,0,0)`; KY.ri.parentElement.classList.toggle("hazir", KY.dx < -96);
  });
  const kyBit = (e) => {
    if (!KY || e.pointerId !== KY.id) return; const k = KY; KY = null; if (!k.on) return;
    k.ri.classList.remove("kayiyor"); kyBitti = Date.now();
    if (e.type === "pointerup" && k.dx < -96) { titre(10); k.ri.style.transform = "translate3d(-110%,0,0)"; setTimeout(() => cikar(k.i), RM.matches ? 0 : 160); } else { k.ri.style.transform = ""; k.ri.parentElement.classList.remove("hazir"); }
  };
  P.rota.addEventListener("pointerup", kyBit); P.rota.addEventListener("pointercancel", kyBit);
  P.rota.addEventListener("click", (e) => { if (Date.now() - kyBitti < 350) { e.stopPropagation(); e.preventDefault(); } }, true);
  document.addEventListener("keydown", (e) => {
    const yazi = e.target.closest && e.target.closest("input,textarea,select");
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === "z" && !yazi && !N.on) { const g = GERI[GERI.length - 1]; if (g) { e.preventDefault(); g(); } return; }
    const li = e.target.closest && e.target.closest(".dr"); if (!li || yazi || SR) return;
    const i = +li.dataset.i;
    if (e.altKey && (e.key === "ArrowUp" || e.key === "ArrowDown")) { e.preventDefault(); tasi(i, i + (e.key === "ArrowUp" ? -1 : 1)); }
    else if (e.key === "Delete") { e.preventDefault(); cikar(i); const o = P.rota.querySelectorAll(".tut"); if (o.length) o[Math.min(i, o.length - 1)].focus(); }
  });
  P.rota.addEventListener("change", (e) => {
    const k = e.target.dataset.plan; if (!k) return;
    if (k === "gun" && /^\d{4}-\d{2}-\d{2}$/.test(e.target.value)) S.gun = e.target.value;
    if (k === "cikis") { const m = PLAN.dk(e.target.value); if (m != null) S.cikis = m; }
    taslakYaz(); renderRota(true);
  });
  // Bir aranın ortasına en az yol uzatan üç durak.
  function arayaOner(b, i) {
    const kut = b.closest(".rleg-ic").querySelector(".araya"), p = i ? STOPS[S.route[i - 1]] : S.me, s = STOPS[S.route[i]];
    const l = active().filter((t) => !S.route.includes(t.id)).map((t) => ({ t, ek: Math.max(0, dist(p, t) + dist(t, s) - dist(p, s)) * WALK })).sort((a, c) => a.ek - c.ek).slice(0, 3);
    kut.innerHTML = l.length ? l.map(({ t, ek }) => `<button type="button" data-sok="${t.id}" data-i="${i}"><b>${esc(t.name)}</b><small>yolu ${ek < 10 ? "uzatmaz" : fmtD(ek) + " uzatır"}</small></button>`).join("") : "<p class=\"fine\">Eklenecek başka durak kalmadı.</p>";
    kut.hidden = false;
  }

  // Listede üstüne gelinen durak haritada, haritada üstüne gelinen durak listede belirginleşir.
  if (matchMedia("(hover: hover)").matches) {
    let uz = null; const uzer = (id) => { if (uz === id) return; for (const v of [false, true]) { if (v) uz = id; if (uz == null) continue; STOPS[uz].el.classList.toggle("uzer", v); for (const b of app.querySelectorAll(`.sheet [data-stop="${uz}"]`)) (b.closest(".ri,.it") || b).classList.toggle("uzer", v); } };
    app.addEventListener("pointerover", (e) => { if (e.pointerType !== "mouse" || SR) return; const b = e.target.closest("[data-stop]"); uzer(b ? +b.dataset.stop : null); });
  }

  /* ——— Kaydetme ve indirme ——— */
  const KEY = "zr.rotalar.v1";
  const loadSaved = () => { if (HESAP) { S.saved = HESAP.rotalar(); return; } try { const v = JSON.parse(localStorage.getItem(KEY) || "[]"); S.saved = Array.isArray(v) ? v.filter((r) => r && Array.isArray(r.keys) && r.start) : []; } catch (e) { S.saved = []; } };
  const storeSaved = () => { if (HESAP) return HESAP.rotalariYaz(S.saved); try { localStorage.setItem(KEY, JSON.stringify(S.saved)); return true; } catch (e) { return false; } };
  if (HESAP) HESAP.dinle(() => { loadSaved(); if (rotaAcik()) renderRota(true); });
  // Gün planı seçimleri rotayla birlikte saklanır: dönüş, ziyaret süreleri, taşıt seçimi (yalnızca rotadaki duraklar için). Tarih saklanmaz.
  const ekAl = () => { const sec = (o) => Object.fromEntries(S.route.map((id) => STOPS[id].key).filter((k) => o[k] != null).map((k) => [k, o[k]])); return { don: S.don, ziy: sec(S.ziy), gecis: sec(S.gecis) }; };
  const ekKoy = (v) => { S.don = !!v.don; for (const [k, m] of Object.entries(v.ziy || {})) if (BYKEY.has(k) && Number.isFinite(m)) S.ziy[k] = clamp(m, 0, 240); for (const [k, m] of Object.entries(v.gecis || {})) if (BYKEY.has(k) && (m === "tasit" || m === "yuru")) S.gecis[k] = m; };
  const openSaved = (r) => { const b = durakBul(r.keys); if (!b.ids.length) return eksikSor(b.eksik); ekKoy(r); if (!r.start.yok) setMe(r.start.lat, r.start.lng, "secim", r.start.label, false, !!r.start.acik); setRoute(b.ids, { name: r.name, eksik: b.eksik }); };
  // Bağlantıdaki ya da kayıttaki durakların hiçbiri kalmadıysa boş harita açılmaz; nedeni söylenir ve hazır rotalar önerilir.
  const eksikSor = (e) => sor("Bu rotanın durakları artık rehberde yok", (e ? eksikTx(e) + " " : "") + "Hazır rotalardan birini açabilir ya da yakınındaki duraklarla yeni bir rota kurabilirsin.", "Hazır rotalara bak", "Kapat").then((ok) => { if (ok) setTab("hazir"); });
  const dlReady = HOSTED ? window.claude.use("downloads").catch(() => null) : Promise.resolve(null);

  function sheetHtml() {
    const me = S.me, ids = S.route, L = routeLen(), parts = gparts(), pts = xpts().map((x) => x.p);
    const day = new Date().toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
    return `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(S.name || "Rotam")} · Ziyaret Rehberim</title>
<style>body{margin:0;background:#F3F5F8;color:#344054;font:16px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif}main{max-width:720px;margin:0 auto;padding:28px 18px 48px}header{border-bottom:2px solid #B8954F;padding-bottom:14px;margin-bottom:18px}small,.m{color:#5A6578;font-size:14px}h1{margin:4px 0;font-size:26px;line-height:1.2;color:#0F2A4F}h2{margin:0;font-size:18px;color:#0F2A4F}ol{list-style:none;margin:0;padding:0}li{display:grid;grid-template-columns:38px 1fr;gap:12px;padding:14px 0;border-bottom:1px solid #E3E8EF}li>b{width:34px;height:34px;border-radius:50%;background:#0F2A4F;color:#fff;display:grid;place-items:center;font-size:15px}p{margin:4px 0}a{color:#0F3A70}.btns{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}.btns a{padding:10px 14px;border-radius:12px;background:#0F2A4F;color:#fff;text-decoration:none;font-weight:600;font-size:14px}.btns a.o{background:#fff;color:#0F2A4F;border:1px solid #D9D0BC}</style></head><body><main>
<header><small>ZİYARET REHBERİM · ${esc(day)}</small><h1>${esc(S.name || "Rotam")}</h1><p class="m">${ids.length} durak · ${fmtD(L)} yürüyüş · toplam ≈ ${fmtDk(plan().dk)} (${RT.duz ? "kuş uçuşu ölçümden tahmin" : "sokakları izleyen yürüyüş yolu; © OpenStreetMap katkıda bulunanlar"}; ziyaret süreleri tahmindir)</p><p class="m">Başlangıç: ${esc(me.label)} (${me.lat.toFixed(5)}, ${me.lng.toFixed(5)})</p>
<div class="btns">${parts.map((p, i) => `<a href="${p.url}">Google Haritalar${parts.length > 1 ? ` · ${i + 1}. bölüm` : ""}</a>`).join("")}<a class="o" href="${apple(pts)}">Apple Haritalar</a></div></header>
<ol>${ids.map((id, i) => { const s = STOPS[id], a = RT.adim && RT.adim[i]; return `<li><b>${i + 1}</b><div>${a && a.length ? `<p class="m">Yürüyüş · ${fmtD(RT.legD[i])}: ${a.map((x) => esc(x.t) + (x.d >= 10 ? " (" + fmtD(x.d) + ")" : "")).join(" → ")}</p>` : ""}<h2>${esc(s.name)}${s.hon ? " " + esc(s.hon) : ""}</h2><p class="m">${esc(s.r.name)}${s.tag ? " · " + esc(s.tag) : ""} · ${esc(s.addr)}${s.approx ? " · konum yaklaşık" : ""}</p><p>${esc(s.desc)}</p>${s.hours ? `<p class="m">${esc(s.hours)}</p>` : ""}<p><a href="https://www.google.com/maps/search/?api=1&query=${ll(s)}">Haritada aç</a> · <a href="${s.r.url}#durak-${s.n}">Rehberde oku</a></p></div></li>`; }).join("")}</ol>
<p class="m">ziyaretrehberim.com</p></main></body></html>`;
  }
  function gpx() {
    const x = (s) => esc(s).replace(/'/g, "&apos;");
    return `<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="ziyaretrehberim.com" xmlns="http://www.topografix.com/GPX/1/1">\n<metadata><name>${x(S.name || "Rotam")}</name></metadata>\n` +
      S.route.map((id) => { const s = STOPS[id]; return `<wpt lat="${s.lat}" lon="${s.lng}"><name>${x(s.name)}</name><desc>${x(s.addr)}</desc></wpt>`; }).join("\n") +
      `\n<rte><name>${x(S.name || "Rotam")}</name>\n<rtept lat="${S.me.lat.toFixed(5)}" lon="${S.me.lng.toFixed(5)}"><name>Başlangıç</name></rtept>\n` +
      S.route.map((id) => { const s = STOPS[id]; return `<rtept lat="${s.lat}" lon="${s.lng}"><name>${x(s.name)}</name></rtept>`; }).join("\n") + "\n</rte>\n" +
      (RT.duz ? "" : `<trk><name>${x(S.name || "Rotam")} · yürüyüş yolu</name><trkseg>\n` + RT.pts.map((p) => { const q = unproj(p[0], p[1]); return `<trkpt lat="${q.lat.toFixed(6)}" lon="${q.lng.toFixed(6)}"/>`; }).join("\n") + "\n</trkseg></trk>\n") + "</gpx>\n";
  }
  async function download(filename, data, type) {
    if (HOSTED) {
      const d = await dlReady;
      if (!d) { toast("Bu görünümde indirme kullanılamıyor."); return; }
      try { await d.save({ filename, data }); toast("Dosya indirildi."); }
      catch (err) { toast(err && err.code === "declined" ? "İndirme iptal edildi." : "Dosya indirilemedi."); }
      return;
    }
    const a = document.createElement("a"), url = URL.createObjectURL(new Blob([data], { type }));
    a.href = url; a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast("Dosya indiriliyor.");
  }

  async function paylas() {
    const url = rotaUrl(), ad = (S.name || "Rotam") + " · Ziyaret Rehberim";
    if (navigator.share && matchMedia("(pointer: coarse)").matches) { try { await navigator.share({ title: ad, url }); return; } catch (e) { if (e && e.name === "AbortError") return; } }
    paylasKopya();
  }
  async function paylasKopya() {
    const url = rotaUrl();
    try { await navigator.clipboard.writeText(url); toast("Bağlantı kopyalandı. İçinde yalnızca duraklar var, konumun yok."); }
    catch (e) { const g = $("#pay-url"); if (g) { g.hidden = false; g.value = url; g.select(); toast("Bağlantıyı seçip kopyala."); } }
  }
  // "Ziyaret ettim": işaret bu cihazda, siteyle ortak kayıtta durur (hesap.js).
  function ziyaretDegis(t) {
    const once = HESAP.ziyaretler()[t.key];
    if (!HESAP.ziyaretIsle(t.key, !once)) return toast("Kaydedilemedi. Tarayıcı kayda izin vermiyor olabilir.");
    toast(once ? "Ziyaret işareti kaldırıldı." : "Ziyaret ettiklerine eklendi.", once ? () => HESAP.ziyaretIsle(t.key, true, once) : null);
  }
  function ziyaretSync() {
    const z = HESAP.ziyaretler();
    for (const t of STOPS) if (t.el) { t.el.classList.toggle("gidildi", !!z[t.key]); }
    const b = P.detail.querySelector('[data-act="ziyaret"]');
    if (b && S.sel != null) { const v = !!z[STOPS[S.sel].key]; b.setAttribute("aria-pressed", v); b.lastChild.textContent = v ? "Ziyaret edildi" : "Ziyaret ettim"; }
    const l = $("#k-liste"); if (l) l.innerHTML = listeHtml();
  }
  if (HESAP) HESAP.dinle(ziyaretSync);

  function loadRoute(id) {
    const r = D.ROUTES.find((x) => x.id === id); if (!r) return false;
    const geri = rotaHatirla();
    setRoute(STOPS.filter((s) => s.r === r).sort((a, b) => a.n - b.n).map((s) => s.id), { name: r.name });
    toast(`${r.name} Rotam’a eklendi.`, geri); return true;
  }

  /* ——— Siteden gelen bağlantılar: #kategori=manevi,cami · #rota=r3 · #rotalarim ——— */
  const ESKI_AD = { sahabe: "manevi", padisah: "manevi", mekan: "tarihi" };
  function fromHash() {
    let h = ""; try { h = decodeURIComponent((location.hash || "").slice(1)); } catch (e) {}
    let m;
    if ((m = /^kategori=([a-z,]+)$/.exec(h))) {
      const ids = m[1].split(",").map((id) => ESKI_AD[id] || id).filter((id) => CONCEPT.has(id)); // eski bağlantılardaki adlar da açılır
      if (!ids.length) return false;
      S.concepts = new Set(ids); if (S.tab !== "kesfet") setTab("kesfet"); applyConcepts(1200); return true;
    }
    if ((m = /^rota=(r[0-9]+)$/.exec(h))) return onizle(m[1]);
    if (h === "rotalarim") { setTab("rota"); if (!DESK.matches) setSheet("full"); return true; }
    if (h === "hazir") { setTab("hazir"); return true; }
    if ((m = /^kayit=([0-9]+)$/.exec(h))) { loadSaved(); const r = S.saved[+m[1]]; if (!r) return false; openSaved(r); return true; }
    // Paylaşılan rota: yalnızca durak anahtarları (#durak=r1-1.r1-4). Aynı durak bir kez alınır; rehberden kaldırılmış durak “Rotam”da adıyla söylenir.
    // "Kaç saatin var?" önerisi gününü ve çıkış saatini de getirir (&gun=2027-01-02&cikis=600): plan o saatte ilk duraktan başlar, böylece harita karttaki saatleri gösterir.
    if ((m = /^durak=([\w.-]{1,1600})(?:&gun=(\d{4}-\d{2}-\d{2})&cikis=(\d{1,4}))?$/.exec(h))) {
      const { ids, eksik } = durakBul(m[1].split(".")); if (!ids.length) { eksikSor(eksik); return false; }
      const geri = rotaHatirla();
      if (m[2] && m[2] >= bugun() && new Date(m[2]).getUTCDate() === +m[2].slice(8)) {
        const d = STOPS[ids[0]]; S.gun = m[2]; S.cikis = clamp(+m[3], 0, 1439); S.ziy = {}; S.gecis = {}; S.don = false; setMe(d.lat, d.lng, "secim", d.name, false, true);
        setRoute(ids, { name: "Vaktine göre rota", eksik }); toast(`${ids.length} durak, ${gunAd(S.gun)} ${PLAN.saat(S.cikis)} çıkışla açıldı.`, geri); return true;
      }
      setRoute(ids, { name: "Paylaşılan rota", eksik }); toast(eksik ? `Paylaşılan rota ${ids.length} durakla açıldı; ${SAYI[eksik.n] ? SAYI[eksik.n].toLocaleLowerCase("tr") : eksik.n} durak artık rehberde yok.` : `${ids.length} duraklı paylaşılan rota açıldı.`, geri); return true;
    }
    if (h === "rotam") { setTab("rota"); return true; }
    return false;
  }
  window.addEventListener("hashchange", fromHash);
  if (typeof ZR_SAY !== "undefined" && !EMBED && !HOSTED) ZR_SAY.sayfa();

  /* ——— Panel tıklamaları ——— */
  const tikla = (e) => {
    const t = e.target.closest("[data-menu],[data-kal],[data-sona],[data-araya],[data-sok],[data-gecis],[data-vakit],[data-stop],[data-add],[data-act],[data-preset],[data-load],[data-odak],[data-saved],[data-del],[data-mv],[data-rm],[data-suz]");
    if (!t || !e.currentTarget.contains(t)) return;
    const d = t.dataset;
    if (d.stop != null) return selectStop(+d.stop, d.from || (curPanel === "detail" ? "" : "list"));
    if (d.add != null) return toggleStop(+d.add);
    if (d.suz) { const acik = S.concepts.has(d.suz); S.concepts.clear(); if (!acik) S.concepts.add(d.suz); S.q = ""; return applyConcepts(); }
    if (d.preset != null) { const p = D.PRESETS[+d.preset]; if (S.picking) stopPick(); return setMe(p.lat, p.lng, "secim", p.label, true, true); }
    if (d.load) return onizle(d.load);
    if (d.odak != null) return onzSec(+d.odak);
    if (d.saved != null) return openSaved(S.saved[+d.saved]);
    if (d.del != null) { const once = S.saved.slice(); S.saved.splice(+d.del, 1); storeSaved(); renderRota(true); toast(`“${once[+d.del].name}” silindi.`, () => { S.saved = once; storeSaved(); renderRota(true); }); return; }
    if (d.menu != null) { S.menu = S.menu === +d.menu ? null : +d.menu; return renderRota(true); }
    if (d.kal) { const k = STOPS[S.route[+t.closest(".dr").dataset.i]]; S.ziy[k.key] = clamp(ziyDk(k) + +d.kal, 0, 240); taslakYaz(); syncOzet(); return renderRota(true); }
    if (d.gecis != null) { const i = S.route.indexOf(+d.gecis), k = STOPS[+d.gecis]; S.gecis[k.key] = tasitli(i ? STOPS[S.route[i - 1]] : S.me, k) ? "yuru" : "tasit"; taslakYaz(); syncOzet(); return renderRota(true); }
    if (d.araya != null) return arayaOner(t, +d.araya);
    if (d.sok != null) return ekle(+d.sok, +d.i);
    if (d.sona != null) return tasi(+d.sona, S.route.length - 1);
    if (d.vakit) return buildVakit(+d.vakit);
    if (d.mv) return tasi(+d.i, +d.i + +d.mv);
    if (d.rm != null) return cikar(+d.rm);
    switch (d.act) {
      case "locate": return locate();
      case "pick": return S.picking ? stopPick() : startPick();
      case "back": return closeDetail();
      case "onz-kapat": return onzKapat();
      case "onz-ekle": return onzEkle();
      case "rotam": S.tab = ""; return setTab("rota");
      case "start-toggle": S.startOpen = !S.startOpen; return renderKesfet();
      case "liste-ac": S.uzun = !S.uzun; $("#k-liste").innerHTML = listeHtml(); return;
      case "suz-sil": S.concepts.clear(); return applyConcepts();
      case "ara-sil": S.q = ""; renderKesfet(); return $("#k-ara").focus();
      case "ziyaret": return ziyaretDegis(STOPS[S.sel]);
      case "paylas": return paylas();
      case "warn-x": S.warn = null; return renderKesfet();
      case "inc": case "dec": { const n = active().length; S.count = clamp(S.count + (d.act === "inc" ? 1 : -1), Math.min(3, n), Math.min(12, n)); $("#cnt").textContent = S.count; return; }
      case "build": return buildNearest();
      case "clear": { const geri = rotaHatirla(); setRoute([], { animate: false, open: false }); return toast("Rota temizlendi.", geri); }
      case "opt": { const a = pathLen(S.route), ids = twoOpt(S.route), b = pathLen(ids); if (a - b < 5) return toast("Sıra zaten en kısa hâlinde."); S.oneri = { ids, kazanc: (a - b) * WALK, imza: S.route.join() }; return renderRota(true); }
      case "opt-evet": { const o = S.oneri; if (o) degistir(o.ids, `Sıra kısaltıldı: ${fmtD(o.kazanc)} daha az yürüyüş.`); return; }
      case "opt-hayir": S.oneri = null; return renderRota(true);
      case "oynat": return oynat();
      case "don": S.don = !S.don; computeRT(); RT.prog = 1; draw(); renderRota(true); return toast(S.don ? "Dönüş yolu eklendi." : "Rota son durakta biter.");
      case "plan-ac": planAc(); taslakYaz(); return renderRota(true);
      case "plan-kapat": S.gun = ""; taslakYaz(); return renderRota(true);
      case "qr": return qrAc();
      case "yazdir": return yazdir();
      case "belge": return belge();
      case "cevrimdisi": return cevrimdisi();
      case "devam": { const v = devamAl(); if (!v) return; setRoute(v.ids, { name: v.n, animate: false }); return navStart(v.i); }
      case "devam-x": devamSil(); return renderKesfet();
      case "dl": return download("ziyaret-rotam.html", sheetHtml(), "text/html");
      case "gpx": return download("ziyaret-rotam.gpx", gpx(), "application/gpx+xml");
      case "eksik-x": S.eksik = null; return renderRota(true);
      case "yol-evet": if (sorCoz) sorCoz(null); return yolIzni(true);
      case "yol-yeniden": computeRT(); RT.prog = 1; draw(); return renderRota(true);
    }
  };
  bodyEl.addEventListener("click", tikla);
  P.rota.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!S.route.length) return;
    const name = (new FormData(e.target).get("ad") || "").toString().trim() || `Rotam · ${S.route.length} durak`;
    S.name = name;
    S.saved = S.saved.filter((r) => r.name !== name);
    S.saved.unshift({ name, keys: S.route.map((id) => STOPS[id].key), start: { lat: S.me.lat, lng: S.me.lng, label: S.me.label, acik: S.me.src === "ornek" || !!S.me.acik }, km: +(routeLen() / 1000).toFixed(1), sokak: !RT.duz, t: Date.now(), ...ekAl() });
    const ok = storeSaved(); renderRota(true);
    toast(ok ? (HESAP && HESAP.aktif() ? "Rota hesabına kaydedildi." : "Rota bu cihaza kaydedildi.") : "Tarayıcı kayda izin vermedi; rota yalnızca bu oturumda duruyor.");
  });

  /* ——— Küçük soru kutusu (tarayıcı penceresi yerine sayfanın içinde) ——— */
  let sorCoz = null;
  function sor(b, t, evet = "Evet", hayir = "Hayır") {
    if (sorCoz) sorCoz(null);
    $("#sor-b").textContent = b; $("#sor-t").textContent = t; $("#sor-e").textContent = evet; $("#sor-h").textContent = hayir; sorEl.hidden = false; setTimeout(geriEsle);
    return new Promise((res) => { sorCoz = (v) => { sorCoz = null; sorEl.hidden = true; res(v); }; });
  }
  $("#sor-e").addEventListener("click", () => sorCoz && sorCoz(true));
  $("#sor-h").addEventListener("click", () => sorCoz && sorCoz(false));

  /* ——— Alt çubuk: "Rotayı başlat" ve haritalara aktarma ——— */
  function syncGo() {
    // “Rotayı başlat” çubuğu yalnızca Rotam sekmesinde görünür; Keşfet ve Hazır rotalar listelerine yer kalsın.
    const on = S.route.length > 0 && !N.on && curPanel === "rota", once = !goEl.hidden;
    goEl.hidden = !on; app.classList.toggle("has-go", on);
    if (on && S.me) { const parts = gparts(), g = $("#go-g"); g.href = parts[0].url; g.dataset.cok = parts.length > 1 ? "1" : ""; $("#go-a").href = apple(xpts().map((x) => x.p)); }
    if (on !== once) setSheet(S.sheet);
  }
  $("#go-start").addEventListener("click", () => navStart(0));
  $("#go-g").addEventListener("click", (e) => {
    if (!e.currentTarget.dataset.cok) return;
    // Google Haritalar tek bağlantıda en çok beş nokta açar; uzun rotada bölümler "Rotam"daki listeden seçilir.
    e.preventDefault(); S.sel = null; syncMarkers(); S.tab = ""; setTab("rota"); if (!DESK.matches) setSheet("full");
    const x = P.rota.querySelector(".exp"); if (x) x.open = true, x.scrollIntoView({ block: "center" });
    toast("Rota uzun olduğu için Google Haritalar’da bölüm bölüm açılır.");
  });

  /* ——— Taslak: kurulan rota bu sekmede saklanır; giriş yapıp dönünce ya da sayfa değişince kaybolmaz ———
     Gerçek konum saklanmaz; yalnızca elle seçilmiş başlangıç noktası ve durakların sırası tutulur. Sekme kapanınca silinir. */
  const TASLAK = "zr.taslak.1";
  function taslakYaz() {
    try {
      if (!S.route.length) return sessionStorage.removeItem(TASLAK);
      const me = S.me;
      sessionStorage.setItem(TASLAK, JSON.stringify({ k: S.route.map((id) => STOPS[id].key), n: S.name, b: me.src === "secim" ? { lat: me.lat, lng: me.lng, label: me.label, acik: !!me.acik } : null, ...ekAl(), gun: S.gun, cikis: S.cikis, t: Date.now() }));
    } catch (e) {}
  }
  function taslakAc() {
    try {
      const v = JSON.parse(sessionStorage.getItem(TASLAK) || "null");
      if (!v || !Array.isArray(v.k) || Date.now() - v.t > 12 * 3600e3) return false;
      const { ids, eksik } = durakBul(v.k);
      if (!ids.length) return false;
      ekKoy(v); if (/^\d{4}-\d{2}-\d{2}$/.test(v.gun || "") && v.gun >= bugun()) { S.gun = v.gun; if (Number.isFinite(v.cikis)) S.cikis = v.cikis; }
      if (v.b) setMe(v.b.lat, v.b.lng, "secim", v.b.label, false, !!v.b.acik);
      setRoute(ids, { name: v.n || "", animate: false, open: false, eksik });
      fit([S.me, ...ids.map((id) => STOPS[id])], 0, 0.26);
      return v.b ? "baslangic" : true;
    } catch (e) { return false; }
  }

  /* ——— Rotayı başlat: uygulama içinde adım adım yol tarifi ———
     Tarif, zaten açık olan düz haritada (kuzey yukarıda) sürer: ek bir harita yüklenmez, düğmeye basınca hemen başlar.
     Konum noktası gidiş yönünü gösterir; hedef durağa giden yol altın renkli çizgiyle çizilir, harita konumu izler.
     Konum alınamıyorsa ya da rota çok uzaktaysa aynı ekran önizleme olarak çalışır: "Sonraki durak" ile duraktan durağa ilerlenir. */
  const N = { on: false, watch: null, pos: null, real: false, i: 0, leg: null, legOk: false, along: 0, offN: 0, tRe: 0, busy: false, follow: true, wake: null, vardi: false, brg: 0, zoom: 0, seq: 0, oto: false, lyr: null, yolK: null, gecen: null, t0: 0, bas: null, yol: null, akis: null, hedef: null, pk: null, msgT: 0, halo: null, rot: null, dendi: new Set() };
  const fmtN = (m) => (m < 997.5 ? Math.max(5, Math.round(m / 5) * 5) + " m" : (m / 1000).toFixed(1).replace(".", ",") + " km");
  const brgOf = (a, b) => (Math.atan2(b[0] - a[0], a[1] - b[1]) / RAD + 360) % 360;
  // Bir bacağı hesap için hazırlar: metre cinsinden noktalar, birikimli uzunluk ve her dönüşün çizgi üzerindeki yeri.
  function navLeg(lg) {
    const pts = lg.pts.length > 1 ? lg.pts : [lg.pts[0], lg.pts[0]], Pm = pts.map((c) => proj(c[0], c[1])), cum = [0];
    for (let j = 1; j < Pm.length; j++) cum.push(cum[j - 1] + Math.hypot(Pm[j][0] - Pm[j - 1][0], Pm[j][1] - Pm[j - 1][1]));
    return { P: Pm, cum, len: cum[cum.length - 1] || 0, ll: pts.map((c) => [c[0], c[1]]), steps: (lg.adim || []).filter((a) => a.i != null).map((a) => ({ ...a, at: cum[Math.min(a.i, cum.length - 1)] })) };
  }
  // Konumu yol çizgisine oturtur: çizgi boyunca kaç metre gidildi (along) ve çizgiden ne kadar uzakta (ham).
  function navSnap(Lg, x, y) {
    let b = { d: Infinity, along: 0, ham: Infinity };
    for (let j = 0; j < Lg.P.length - 1; j++) {
      const p = Lg.P[j], q = Lg.P[j + 1], dx = q[0] - p[0], dy = q[1] - p[1], l2 = dx * dx + dy * dy, t = l2 ? clamp(((x - p[0]) * dx + (y - p[1]) * dy) / l2, 0, 1) : 0;
      const ham = Math.hypot(x - p[0] - dx * t, y - p[1] - dy * t), al = Lg.cum[j] + Math.sqrt(l2) * t;
      // Aynı sokaktan gidip dönen yollarda geride kalan parçaya yapışmamak için geriye sıçramaya küçük bir ceza verilir.
      const d = ham + (al < N.along - 30 ? 12 : 0);
      if (d < b.d) b = { d, along: al, ham };
    }
    return b;
  }
  function navAt(Lg, m) {
    m = clamp(m, 0, Lg.len); let j = 1; while (j < Lg.cum.length - 1 && Lg.cum[j] < m) j++;
    const p = Lg.P[j - 1], q = Lg.P[j], t = (m - Lg.cum[j - 1]) / (Lg.cum[j] - Lg.cum[j - 1] || 1);
    return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, j];
  }
  function navMsg(t, kal) {
    const el = $("#nav-msg"); clearTimeout(N.msgT);
    if (!t) { el.hidden = true; return; }
    el.textContent = t; el.hidden = false; if (!kal) N.msgT = setTimeout(() => { el.hidden = true; }, 6500);
  }
  function navCap() { $("#nav-cap").innerHTML = (S.sat ? "Uydu: Esri, Maxar, Earthstar Geographics" : AKICI && !yedekKaro ? "OpenFreeMap © OpenMapTiles · © OpenStreetMap" : "© OpenStreetMap katkıda bulunanlar") + (YOL && !AKICI ? " · Yol: © OpenStreetMap" : ""); }

  // Haritadaki tarif katmanı: hedefe giden yol (altın), hedef durak etiketi ve yön gösteren konum noktası.
  function navKatman() {
    if (N.lyr) return;
    if (!N.dinle) { // elle kaydırınca harita konumu izlemeyi bırakır ("Konumuma ortala" düğmesi çıkar); elle yakınlaştırma korunur
      N.dinle = true;
      map.on("moveend", () => { N.oto = false; });
      map.on("dragstart", () => { if (N.on) navFollow(false); });
      map.on("zoomend", () => { if (N.on && !N.oto) N.zoom = map.getZoom(); });
    }
    N.lyr = L.layerGroup().addTo(map);
    N.gecen = L.polyline([], { color: "#5A6578", weight: 5, opacity: 0.4, lineCap: "round", interactive: false }).addTo(N.lyr); // yürünen bölüm soluk kalır
    N.yolK = L.polyline([], { color: "#0F2A4F", weight: 11, opacity: 0.85, lineCap: "round", lineJoin: "round", interactive: false }).addTo(N.lyr);
    N.yol = L.polyline([], { color: "#F5C451", weight: 6, opacity: 1, lineCap: "round", lineJoin: "round", interactive: false }).addTo(N.lyr);
    N.akis = L.polyline([], { className: "rt-akis nav", interactive: false }).addTo(N.lyr);
    N.halo = L.circle([N.pos.lat, N.pos.lng], { radius: 0, className: "dogruluk", interactive: false, weight: 1 }).addTo(N.lyr);
    N.pk = L.marker([N.pos.lat, N.pos.lng], { icon: L.divIcon({ className: "lmk", html: '<div class="npuck"><span></span></div>', iconSize: [0, 0] }), interactive: false, keyboard: false, zIndexOffset: 3000, yonlu: true }).addTo(N.lyr);
  }
  function navHedef() {
    if (N.hedef) { N.hedef.remove(); N.hedef = null; }
    const t = STOPS[S.route[N.i]]; if (!t) return;
    const el = `<div class="nmk hedef c-${t.r.id}"><b>${esc(t.name)}</b><i><s>${N.i + 1}</s></i></div>`;
    N.hedef = L.marker([t.lat, t.lng], { icon: L.divIcon({ className: "lmk nmk-k", html: el, iconSize: [0, 0] }), interactive: false, keyboard: false, zIndexOffset: 2500 }).addTo(N.lyr);
  }
  function navDraw() {
    if (!N.on || !N.lyr) return;
    const Lg = N.leg, a = navAt(Lg, N.along), q = unproj(a[0], a[1]), cizgi = N.vardi ? [] : [[q.lat, q.lng], ...Lg.ll.slice(a[2])];
    N.yolK.setLatLngs(cizgi); N.yol.setLatLngs(cizgi); N.akis.setLatLngs(cizgi);
    N.gecen.setLatLngs(N.legOk && N.along > 5 ? [...Lg.ll.slice(0, a[2]), [q.lat, q.lng]] : []);
  }
  /* Odak görünümü (Google Haritalar'daki gibi): tarif başlayınca harita yakınlaşır, gidilen yön hep yukarıyı gösterecek şekilde döner,
     konum noktası ekranın alt kısmında durur ki önündeki yol görünsün. Dönen harita yine düzdür (eğik ya da 3B görünüm yok).
     Dönebilmesi için haritanın kutusu tarif sırasında ekranın köşegeninden büyük tutulur, köşelerde boşluk kalmaz.
     Pusula düğmesi "yön yukarı" ile "kuzey yukarı" arasında geçer; seçim bu cihazda hatırlanır (localStorage "zr.navyon"). */
  try { N.yukari = localStorage.getItem("zr.navyon") !== "kuzey"; } catch (e) { N.yukari = true; }
  const lmapEl = () => $("#lmap");
  // Konum noktasının ekrandaki yeri: üstteki tarif şeridiyle alttaki kartın arasındaki alanın %68'i kadar aşağıda.
  function navDy() {
    const H = mapEl.clientHeight, ust = $(".nav-top").offsetHeight + 10, alt = DESK.matches ? 0 : $(".nav-bot").offsetHeight + 10;
    return Math.round(ust + 0.68 * Math.max(0, H - alt - ust) - H / 2);
  }
  function navBoyut() {
    const el = lmapEl(); if (!el || !N.on) return;
    if (AKICI) return navDy();
    const W = mapEl.clientWidth, H = mapEl.clientHeight, dy = navDy(), r = Math.hypot(W / 2, H / 2 + Math.abs(dy)), D = Math.ceil(2 * (r + Math.abs(dy)) + 4);
    el.style.setProperty("--dy", dy + "px");
    if (N.dd !== D) { N.dd = D; el.style.setProperty("--dd", D + "px"); map.invalidateSize({ animate: false }); }
    return dy;
  }
  function navDon(kuzey) {
    const el = lmapEl(); if (!el) return;
    if (AKICI && N.on && !N.follow && !kuzey) return; // elle kaydırınca harita olduğu yönde kalır
    let B = N.on && N.yukari && N.follow && N.rot != null ? N.rot : Math.round((N.B || 0) / 360) * 360;
    if (N.B != null && Math.abs(B - N.B) < 1.5) return;
    N.B = B; if (!AKICI) el.style.setProperty("--yb", B.toFixed(1) + "deg"); else if (!N.kam && !N.oto) { if (N.on && N.pos && N.follow) navIzle(500); else map.don(B, 500); }
    const ig = $("#nav-yon svg"); if (ig) ig.style.transform = `rotate(${(-B).toFixed(1)}deg)`;
  }
  function navYonDugme() { const b = $("#nav-yon"); if (!b) return; b.setAttribute("aria-pressed", N.yukari); b.setAttribute("aria-label", N.yukari ? "Kuzeyi yukarı al" : "Gidiş yönünü yukarı al"); }
  // Tarifte harita: Google Haritalar'daki gibi sokak haritası açılır; ziyaretçi değiştirirse tarif için ayrıca hatırlanır ("zr.navkatman").
  function navKatmanDugme() { const b = $("#nav-kat"); if (!b) return; b.setAttribute("aria-pressed", S.sat); b.lastElementChild.textContent = S.sat ? "Harita" : "Uydu"; b.setAttribute("aria-label", S.sat ? "Sokak haritasına geç" : "Uydu görüntüsüne geç"); }

  // Harita konumu izler; konum noktası üstteki tarif şeridiyle alttaki kartın arasında, alt tarafta durur.
  // Akıcı haritada konum, yakınlık ve yön tek harekette değişir. Ziyaretçinin parmağı haritadayken kamera araya girmez.
  function navIzle(ms, uc) {
    if (map.elde()) return;
    map.izle([N.pos.lat, N.pos.lng], N.zoom || 18, N.B || 0, navDy(), ms, uc); N.oto = ms > 0; // önceki hareketin bitiş olayı "oto"yu kapattığı için sonra yazılır
  }
  function navCam(jump) {
    const p = N.pos; if (!p || !N.pk) return;
    kaydir(N.pk, [p.lat, p.lng], jump ? 0 : 850, (q) => { if (N.halo) N.halo.setLatLng(q); });
    if (N.halo) N.halo.setRadius(N.real ? Math.min(p.acc || 0, 300) : 0);
    N.kam = true; navYon(); N.kam = false;
    if (!N.follow) return;
    if (AKICI) return navIzle(RM.matches || jump === true ? 0 : jump === "uc" ? 1300 : 850, jump === "uc" && !RM.matches);
    const z = N.zoom || 18, dy = navBoyut() || 0;
    N.oto = true;
    const c = map.unproject(map.project([p.lat, p.lng], z).subtract([0, dy]), z);
    if (jump === "uc" && !RM.matches) map.flyTo(c, z, { duration: 1.1 }); // başlarken rotaya doğru süzülerek yakınlaşır
    else map.setView(c, z, { animate: !jump && !RM.matches, duration: 0.8 });
    if (jump === true || RM.matches) N.oto = false;
  }
  // Ok, yürürken gidiş yönünü, dururken telefonun baktığı yönü (pusula) gösterir. Dönüş en kısa yoldan yapılır (359° → 1° tam tur atmaz).
  function navYon() {
    const el = N.pk && N.pk.getElement() && N.pk.getElement().querySelector(".npuck span"); if (!el || !N.pos) return;
    const y = N.pos.head != null ? N.pos.head : N.real && pusulaTaze() ? CK.pusula : N.brg;
    N.rot = N.rot == null ? y : N.rot + ((((y - N.rot) % 360) + 540) % 360 - 180);
    el.style.transform = `rotate(${Math.round(N.rot)}deg)`;
    navDon();
  }
  function navFollow(on) { N.follow = on; $("#nav-c").hidden = on; navDon(); if (on) { N.zoom = 0; navCam(); } }

  // Google Haritalar'daki gibi tahmini varış saati (dakikada 75 m yürüyüşle).
  const saatte = (m) => new Date(Date.now() + mins(m) * 60000).toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });

  /* Sesli yönlendirme: tarayıcının kendi Türkçe sesiyle ("50 metre sonra sağa dön"). Yalnızca gerçek konumla yürürken konuşur.
     Ses düğmesiyle kapatılabilir; seçim bu cihazda hatırlanır (localStorage "zr.ses"). Hiçbir yere ses ya da metin gönderilmez. */
  const SES = { acik: !!window.speechSynthesis };
  try { if (localStorage.getItem("zr.ses") === "kapali") SES.acik = false; } catch (e) {}
  const sesM = (m) => fmtN(m).replace(" km", " kilometre").replace(" m", " metre");
  const kucuk = (t) => t.charAt(0).toLocaleLowerCase("tr") + t.slice(1);
  function soyle(t, hep) {
    if (!SES.acik || (!N.real && !hep) || !window.speechSynthesis) return;
    try {
      const u = new SpeechSynthesisUtterance(t.replace(/: /g, ", ")); u.lang = "tr-TR";
      const v = speechSynthesis.getVoices().find((x) => /^tr/i.test(x.lang)); if (v) u.voice = v;
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    } catch (e) {}
  }
  function sesDugme() { const b = $("#nav-ses"); if (!b) return; b.hidden = !window.speechSynthesis; b.setAttribute("aria-pressed", SES.acik); b.setAttribute("aria-label", SES.acik ? "Sesli yönlendirmeyi kapat" : "Sesli yönlendirmeyi aç"); b.classList.toggle("kapali", !SES.acik); }
  // Dönüşten 100 metre kala bir kez, dönüş noktasında bir kez söyler.
  function navSes() {
    if (!N.real || N.vardi || !N.legOk) return;
    const Lg = N.leg, j = Lg.steps.findIndex((a) => a.k !== "basla" && a.at > N.along + 4); if (j < 0) return;
    const a = Lg.steps[j], kal = a.at - N.along, key = N.seq + ":" + j; if (a.k === "duz") return;
    if (kal <= 15) { if (!N.dendi.has(key + "b")) { N.dendi.add(key + "b"); N.dendi.add(key + "a"); soyle("Şimdi " + kucuk(a.t)); } }
    else if (kal <= 100 && kal > 30 && !N.dendi.has(key + "a")) { N.dendi.add(key + "a"); soyle(sesM(kal) + " sonra " + kucuk(a.t)); }
  }

  // Üstteki tarif şeridi ve alttaki durak kartı.
  function navPaint() {
    if (!N.on) return;
    const Lg = N.leg, n = S.route.length, hedef = STOPS[S.route[N.i]], kalan = Math.max(0, Lg.len - N.along) * (N.legOk ? 1 : WALK);
    let rest = 0, prev = hedef;
    for (let k = N.i + 1; k < n; k++) { const t = STOPS[S.route[k]]; rest += legLen(k, prev, t); prev = t; }
    let k = "duz", d = fmtN(kalan), t = "";
    if (N.vardi) { k = "var"; d = "Vardın"; t = hedef.name; }
    else if (!N.legOk) { k = N.busy ? "walk" : "duz"; t = N.busy ? "Yol hesaplanıyor…" : hedef.name + " yönünde ilerle"; }
    else {
      const nx = Lg.steps.find((a) => a.k !== "basla" && a.at > N.along + 4), ilk = Lg.steps[0];
      if (nx) { k = nx.k; d = fmtN(nx.at - N.along); t = nx.t; }
      else { k = "var"; t = "Durağa varıyorsun: " + hedef.name; }
      if (N.along < 8 && ilk && ilk.k === "basla" && (!nx || nx.at - N.along > 80)) { k = "basla"; t = ilk.t; }
    }
    $("#nav-ic").innerHTML = ic(k); $("#nav-ic").dataset.k = k; $("#nav-d").textContent = d; $("#nav-t").textContent = t;
    $("#nav-k").textContent = `Durak ${N.i + 1} / ${n}` + (N.real ? "" : " · önizleme");
    $("#nav-n").textContent = hedef.name + (hedef.hon ? " " + hedef.hon : "");
    $("#nav-r").textContent = N.vardi ? (N.i < n - 1 ? "Hazır olunca sonraki durağa geç." : "Rotanın son durağındasın.") : `${fmtN(kalan)} · ${fmtT(kalan)} · varış ${saatte(kalan)}` + (rest > 0 ? ` · rotada ${fmtD(kalan + rest)} kaldı` : "");
    const ds = $("#nav-desc"); ds.hidden = !N.vardi; if (N.vardi) ds.textContent = hedef.desc;
    const zy = $("#nav-zy"), gd = HESAP && !!HESAP.ziyaretler()[hedef.key]; zy.hidden = !HESAP || !N.vardi; zy.setAttribute("aria-pressed", gd); zy.innerHTML = ic("check") + (gd ? "Ziyaret edildi" : "Ziyaret ettim");
    const son = N.i >= n - 1, sb = $("#nav-s");
    sb.hidden = son && N.real && !N.vardi; sb.textContent = son ? "Rotayı bitir" : N.vardi || !N.real ? "Sonraki durak" : "Bu durağı atla";
    const nb = $(".nav-bot").offsetHeight; if (nb) navEl.style.setProperty("--nb", nb + "px");
  }
  // Bulunulan noktadan hedef durağa yol: önce düz çizgiyle yön gösterilir, sokak yolu gelince yerini alır.
  // Ziyaretçi konumunun gönderilmesini istemediyse bulunduğu nokta sunucuya gitmez: önceki durağın yanındaysa iki durak arasındaki yol, değilse yalnızca yön gösterilir.
  const navGizli = () => W.izin !== "evet" && (N.real || !startOk());
  function navLoadLeg() {
    const hedef = STOPS[S.route[N.i]], p = N.pos, seq = ++N.seq, gizli = navGizli(), once = gizli && N.i ? STOPS[S.route[N.i - 1]] : null, yakin = once && Math.hypot(once.x - p.x, once.y - p.y) < 120;
    const uc = [yakin ? [once.lat, once.lng] : [p.lat, p.lng], [hedef.lat, hedef.lng]], sor_ = !!YOL && (!gizli || !!yakin);
    N.leg = navLeg({ pts: uc, adim: [] }); N.legOk = false; N.along = 0; N.offN = 0; N.tRe = Date.now(); N.busy = sor_;
    navPaint(); navDraw();
    if (gizli && !yakin && N.real) navMsg("Konumun gönderilmediği için durağın yalnızca yönü gösteriliyor.");
    if (!sor_) return;
    YOL.yol(uc).then((res) => {
      if (seq !== N.seq || !N.on) return;
      N.busy = false; if (res.legs[0]) { N.leg = navLeg(res.legs[0]); N.legOk = true; N.along = 0; }
      navTick(true);
      if (N.real && !N.vardi && N.legOk) { const ilk = N.leg.steps[0]; soyle(`${hedef.name} durağına ${sesM(Math.max(0, N.leg.len - N.along))}.` + (ilk && ilk.k === "basla" ? " " + ilk.t + "." : "")); }
    }, () => { if (seq !== N.seq || !N.on) return; N.busy = false;
      // İnternet yoksa: bir önceki durağın yanındaysak kayıtlı bacak kullanılır.
      const on = N.i && STOPS[S.route[N.i - 1]], b = on && Math.hypot(on.x - p.x, on.y - p.y) < 120 && YOL.parca([on.lat, on.lng], [hedef.lat, hedef.lng]);
      if (b) { N.leg = navLeg(b); N.legOk = true; return navTick(true); }
      navMsg("Sokak tarifi alınamadı; durağın yönü gösteriliyor."); navPaint(); });
  }
  function navTick(jump) {
    if (!N.on) return;
    const p = N.pos, hedef = STOPS[S.route[N.i]], gizli = N.real && navGizli();
    if (gizli && !N.legOk && !N.busy) N.leg = navLeg({ pts: [[p.lat, p.lng], [hedef.lat, hedef.lng]], adim: [] }); // yön çizgisi yürüdükçe tazelenir
    const Lg = N.leg, sn = navSnap(Lg, p.x, p.y);
    N.along = N.real ? sn.along : 0;
    const dH = Math.hypot(p.x - hedef.x, p.y - hedef.y);
    if (N.real && !N.vardi && (dH < 28 || (N.legOk && Lg.len - N.along < 12 && sn.ham < 30))) {
      N.vardi = true; navMsg(`${N.i + 1}. durağa vardın: ${hedef.name}`); soyle(`${hedef.name} durağına vardın.`);
      titre(120); const h = N.hedef && N.hedef.getElement(); if (h) h.classList.add("vardi");
    }
    // Rotadan 45 metreden fazla uzaklaşılırsa yol bulunulan yerden yeniden hesaplanır (en sık 20 saniyede bir).
    if (N.real && !N.vardi && N.legOk && sn.ham > 45 && p.acc < 70) { if (++N.offN >= 3 && !N.busy && Date.now() - N.tRe > 20000) { if (!gizli) { navMsg("Rotadan ayrıldın; yol yeniden hesaplanıyor…"); soyle("Rotadan ayrıldın. Yol yeniden hesaplanıyor."); } return navLoadLeg(); } } else N.offN = 0;
    const a = navAt(Lg, N.along), b = navAt(Lg, N.along + 16);
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 1.5) N.brg = brgOf(a, b);
    if (p.head != null && sn.ham > 25) N.brg = p.head;
    navPaint(); navDraw(); navCam(jump); navSes();
  }
  function navFix(pos) {
    if (!N.on) return;
    const c = pos.coords, [x, y] = proj(c.latitude, c.longitude);
    const uzak = Math.min(Math.hypot(x - S.me.x, y - S.me.y), ...S.route.map((id) => Math.hypot(x - STOPS[id].x, y - STOPS[id].y)));
    if (uzak > 6000) { if (!N.real) navMsg(`Rotaya yaklaşık ${Math.round(uzak / 1000)} km uzaktasın. Rota önizleme olarak gösteriliyor; “Sonraki durak” ile ilerleyebilirsin.`, true); return; }
    const ilk = !N.real; N.real = N.gercek = true;
    N.pos = { lat: c.latitude, lng: c.longitude, x, y, acc: c.accuracy || 0, head: Number.isFinite(c.heading) && (c.speed || 0) > 0.5 ? c.heading : null };
    if (ilk) { navMsg(""); if (Math.hypot(x - N.leg.P[0][0], y - N.leg.P[0][1]) > 25) return navLoadLeg(); }
    navTick();
  }
  function navWatch() {
    const geo = navigator.geolocation;
    if (!geo || window.isSecureContext === false) return navMsg("Bu tarayıcı konum paylaşmıyor. Rota önizleme olarak gösteriliyor.", true);
    navMsg("Konumun bekleniyor…", true);
    try { N.watch = geo.watchPosition(navFix, (e) => { if (!N.real) navMsg(e && e.code === 1 ? "Konum izni kapalı. Konumu açarsan rotadaki yerin gösterilir; şimdilik önizleme." : "Konumun bekleniyor…", true); }, { enableHighAccuracy: true, maximumAge: 2000, timeout: 20000 }); } catch (e) {}
  }
  function navWake() { if (N.on && navigator.wakeLock) navigator.wakeLock.request("screen").then((w) => { N.wake = w; }, () => {}); }
  document.addEventListener("visibilitychange", () => { if (N.on && document.visibilityState === "visible") navWake(); });
  function navNext() {
    if (!N.on) return;
    if (N.i >= S.route.length - 1) return navStop(true);
    const t = STOPS[S.route[N.i]];
    if (!N.real) N.pos = { lat: t.lat, lng: t.lng, x: t.x, y: t.y, acc: 0, head: null }; // önizlemede duraktan durağa ilerlenir
    N.i++; N.vardi = false; devamYaz(); navMsg(N.real ? "" : $("#nav-msg").textContent, true); if (N.real) navMsg(""); navTasit();
    const h = STOPS[S.route[N.i]]; if (Math.hypot(h.x - N.pos.x, h.y - N.pos.y) > 2) N.brg = brgOf([N.pos.x, N.pos.y], [h.x, h.y]);
    navHedef(); navLoadLeg(); navTick(true);
  }
  function navTasit() {
    const s = STOPS[S.route[N.i]], a = N.i ? STOPS[S.route[N.i - 1]] : S.me; if (!s || !tasitli(a, s)) return;
    navMsg("Bu ara uzun, taşıtla gitmek daha kolay."); const l = document.createElement("a"); l.href = topluTasima(a, s); l.target = "_blank"; l.rel = "noopener"; l.textContent = "Toplu taşıma tarifi"; $("#nav-msg").append(" ", l);
  }
  function navStop(bitti) {
    if (!N.on) return;
    N.on = false; N.seq++; N.busy = false;
    if (N.watch != null) { try { navigator.geolocation.clearWatch(N.watch); } catch (e) {} N.watch = null; }
    if (N.wake) { try { N.wake.release(); } catch (e) {} N.wake = null; }
    if (N.lyr) { N.lyr.remove(); N.lyr = N.gecen = N.yolK = N.yol = N.akis = N.hedef = N.pk = N.halo = null; }
    navEl.hidden = true; app.classList.remove("navda"); navMsg("");
    { const el = lmapEl(); if (el) { for (const k of ["--dd", "--dy", "--yb"]) el.style.removeProperty(k); } if (AKICI) map.don(0, 0); N.dd = 0; N.B = null; }
    if (N.eskiSat != null && N.eskiSat !== S.sat) setLayer(N.eskiSat, false); N.eskiSat = null;
    if (meMk) meMk.setOpacity(1);
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
    const p = N.pos; if (N.real && p) { setMe(p.lat, p.lng, "gps", "Konumun", false); CK.aktif = true; CK.pos = { lat: p.lat, lng: p.lng, acc: p.acc, head: null }; }
    if (CK.aktif) { if (CK.pos) { CK.halo && CK.halo.setLatLng([CK.pos.lat, CK.pos.lng]); haloCiz(CK.pos); } canliIzle(); yonCiz(); }
    syncGo();
    if (REAL) { map.invalidateSize({ animate: false }); if (S.route.length) fit([S.me, ...S.route.map((id) => STOPS[id])], 600, 0.26); }
    if (bitti === true) { devamSil(); const gercek = N.gercek; rotaBitti({ durak: S.route.length, yuru: plan().yuru, gercek, gezdi: gercek || Date.now() - N.t0 > 20 * 60000, dk: gercek ? Math.round((Date.now() - N.t0) / 60000) : 0, bas: N.bas }); }
    // Son durağa varmadan "Bitir" diyen de sorulur; yarım saate yakın yürüyüp en az iki durak gezdiyse (kısa denemelerde kutu açılmaz)
    else if (bitti === "birak" && Date.now() - N.t0 > 20 * 60000 && N.i + (N.vardi ? 1 : 0) > 1) rotaBitti({ yarim: true, durak: N.i + (N.vardi ? 1 : 0), gercek: N.gercek, gezdi: true, dk: Math.round((Date.now() - N.t0) / 60000), bas: N.bas });
    renderKesfet();
  }
  async function navStart(nereden) {
    if (!S.route.length || N.on) return;
    oynatDur(); miniKapat(); const bi = Number.isInteger(nereden) ? clamp(nereden, 0, S.route.length - 1) : 0;
    // iPhone'da pusula izni ve ses yalnızca dokunuşun hemen ardından açılabilir; bu yüzden sorudan önce hazırlanır.
    pusulaAc();
    if (SES.acik && window.speechSynthesis) { try { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; speechSynthesis.speak(u); } catch (e) {} }
    if (!REAL) return toast("Adım adım yol tarifi gerçek haritada çalışır.");
    if (YOL && W.izin == null) {
      const ok = await izinSor();
      if (ok == null) return;
      W.soruldu = true; yolIzni(ok);
    }
    Object.assign(N, { on: true, i: bi, t0: Date.now(), bas: S.me, gercek: false, vardi: false, real: false, follow: true, zoom: 0, along: 0, offN: 0, rot: null });
    N.dendi.clear(); canliDur(); if (CK.halo) haloCiz(CK.pos || { acc: 0 }); sesDugme();
    N.pos = { lat: S.me.lat, lng: S.me.lng, x: S.me.x, y: S.me.y, acc: 0, head: null };
    const t0 = STOPS[S.route[bi]]; N.brg = Math.hypot(t0.x - S.me.x, t0.y - S.me.y) > 2 ? brgOf([S.me.x, S.me.y], [t0.x, t0.y]) : 0;
    if (S.picking) stopPick();
    if (S.sel != null) closeDetail();
    navEl.hidden = false; app.classList.add("navda"); syncGo(); $("#nav-c").hidden = true;
    if (meMk) meMk.setOpacity(0);
    N.eskiSat = S.sat; let nk = "sokak"; try { nk = localStorage.getItem("zr.navkatman") || "sokak"; } catch (e) {}
    if ((nk === "uydu") !== S.sat) setLayer(nk === "uydu", false);
    navKatmanDugme(); navYonDugme(); N.dd = 0; N.B = null;
    map.stop(); navCap(); navKatman(); navHedef(); navLoadLeg(); navBoyut(); navYon(); navCam("uc");
    navWatch(); navWake(); navTasit(); geriEsle();
  }
  $("#nav-x").addEventListener("click", () => navStop("birak"));
  $("#nav-s").addEventListener("click", navNext);
  $("#nav-zy").addEventListener("click", () => { const t = STOPS[S.route[N.i]]; HESAP.ziyaretIsle(t.key, !HESAP.ziyaretler()[t.key]); navPaint(); });
  $("#nav-c").addEventListener("click", () => navFollow(true));
  $("#nav-yon").addEventListener("click", () => {
    pusulaAc(); N.yukari = !N.yukari; try { localStorage.setItem("zr.navyon", N.yukari ? "yon" : "kuzey"); } catch (e) {}
    navYonDugme(); if (N.yukari && !N.follow) navFollow(true); else navDon(true);
    toast(N.yukari ? "Gidiş yönün yukarıda." : "Kuzey yukarıda.");
  });
  $("#nav-kat").addEventListener("click", () => {
    setLayer(!S.sat, false); try { localStorage.setItem("zr.navkatman", S.sat ? "uydu" : "sokak"); } catch (e) {}
    navKatmanDugme(); navCap();
  });
  $("#nav-ses").addEventListener("click", () => {
    SES.acik = !SES.acik; try { localStorage.setItem("zr.ses", SES.acik ? "acik" : "kapali"); } catch (e) {}
    sesDugme(); if (SES.acik) soyle("Sesli yönlendirme açık.", true); else try { speechSynthesis.cancel(); } catch (e) {}
    toast(SES.acik ? "Sesli yönlendirme açık." : "Sesli yönlendirme kapalı.");
  });

  /* ——— Rotayı oynat: nokta yol boyunca ilerler (8-15 saniye); haritaya dokununca ya da "Durdur"a basınca durur ——— */
  const OY = { raf: 0, mk: null };
  function oynat() {
    if (!REAL || S.route.length < 2 || N.on) return;
    if (W.durum === "bekle") return toast("Yol hesaplanıyor; birazdan yeniden dene.");
    oynatDur(); if (S.sel != null) closeDetail(); cancelAnimationFrame(rtRaf); RT.prog = 1; draw();
    if (!DESK.matches) setSheet("peek");
    fit([S.me, ...S.route.map((id) => STOPS[id])], 700, 0.26);
    const el = document.createElement("div"); el.className = "oy-n"; const yer = (m) => { const a = navAt({ P: RT.pts, cum: RT.cum, len: RT.len }, m), q = unproj(a[0], a[1]); return [q.lat, q.lng]; };
    OY.mk = L.marker(yer(0), { icon: L.divIcon({ className: "lmk", html: el, iconSize: [0, 0] }), interactive: false, keyboard: false, zIndexOffset: 3500 }).addTo(map);
    oynatEl.hidden = false; app.classList.add("oynuyor"); akisDur(); $("#oynat-t").textContent = "Başlangıç";
    const ms = clamp(S.route.length * 1300, 8000, 15000), t0 = performance.now() + (RM.matches ? 0 : 800); let son = -1;
    const kare = (now) => {
      const u = clamp((now - t0) / ms, 0, 1), m = u * RT.len; let k = -1; while (k < RT.at.length - 1 && RT.at[k + 1] <= m + 1) k++;
      // Hareketi azaltan cihazda nokta kaymaz, duraktan durağa geçer.
      if (!RM.matches) OY.mk.setLatLng(yer(m)); else if (k !== son && k >= 0) OY.mk.setLatLng(yer(RT.at[k]));
      if (k !== son) { son = k; if (k >= 0) { $("#oynat-t").textContent = `${k + 1}. ${STOPS[S.route[k]].name}`; const c = STOPS[S.route[k]].el.classList; c.remove("pop"); void STOPS[S.route[k]].el.offsetWidth; c.add("pop"); } }
      if (u < 1) OY.raf = requestAnimationFrame(kare); else OY.raf = setTimeout(oynatDur, 1200);
    };
    OY.raf = requestAnimationFrame(kare);
  }
  function oynatDur() {
    if (!OY.mk) return; cancelAnimationFrame(OY.raf); clearTimeout(OY.raf); OY.mk.remove(); OY.mk = null; oynatEl.hidden = true; app.classList.remove("oynuyor");
    if (!DESK.matches && S.sheet === "peek" && !N.on) setSheet("half");
  }
  $("#oynat-x").addEventListener("click", oynatDur);
  mapEl.addEventListener("pointerdown", oynatDur);

  /* ——— Ortadaki kutu: karekod ve rota sonu özeti ——— */
  let kutuOnce = null;
  function kutuAc(html) { kutuOnce = document.activeElement; $("#kutucuk-ic").innerHTML = html; kutuEl.hidden = false; const b = $("#kutucuk-ic").querySelector("button"); if (b) b.focus({ preventScroll: true }); geriEsle(); }
  function kutuKapat() { if (kutuEl.hidden) return; nasilKapat(); kutuEl.hidden = true; $("#kutucuk-ic").innerHTML = ""; if (kutuOnce && kutuOnce.isConnected) kutuOnce.focus({ preventScroll: true }); }
  kutuEl.addEventListener("click", (e) => {
    if (e.target === kutuEl) return kutuKapat();
    const b = e.target.closest("[data-kutu]"); if (!b) return;
    if (b.dataset.kutu === "defter") { const n = S.route.filter((id) => HESAP.ziyaretler()[STOPS[id].key] == null); n.forEach((id) => HESAP.ziyaretIsle(STOPS[id].key, true)); kutuKapat(); return toast(n.length ? `${n.length} durak ziyaret defterine eklendi.` : "Bütün duraklar zaten defterinde."); }
    if (b.dataset.kutu === "kopya") return paylasKopya();
    kutuKapat();
  });
  kutuEl.addEventListener("keydown", (e) => { // Sekme tuşu kutunun içinde kalır
    if (e.key !== "Tab") return; const l = [...kutuEl.querySelectorAll("button,a[href],textarea")].filter((x) => x.getClientRects().length); if (!l.length) return;
    if (e.shiftKey && document.activeElement === l[0]) { e.preventDefault(); l[l.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === l[l.length - 1]) { e.preventDefault(); l[0].focus(); }
  });
  const rotaUrl = () => SITE + "rota-olustur/#durak=" + S.route.map((id) => STOPS[id].key).join(".");
  function qrAc() {
    const svg = globalThis.ZR_QR && ZR_QR(rotaUrl()); if (!svg) return toast("Bu rota karekoda sığmadı. “Paylaş” ile bağlantı gönderebilirsin.");
    kutuAc(`<b id="kutucuk-b">Telefonunun kamerasını tut</b><div class="qr">${svg}</div><p>Rota telefonda aynı duraklarla açılır. Karekodda konumun ve adın yok.</p><div class="row"><button class="btn sm dark" type="button" data-kutu="kapat">Kapat</button><button class="btn sm" type="button" data-kutu="kopya">Bağlantıyı kopyala</button></div>`);
  }
  /* Rota sonundaki tek soru: "Bu rota nasıldı?" Zorunlu değildir. Seçince kısa bir yazı alanı açılır; "Gönder"e dokunulmadan yazı gitmez.
     Yanıt iletişim formunun gittiği yere, yalnızca rotanın adıyla gider (site/duy.js). */
  const DUY = typeof ZR_FORM !== "undefined" && !HOSTED ? { sec: "", rota: "" } : null;
  const NASIL = { iyi: ["İyiydi", "En çok neyi beğendin?", "Öneri"], yorucu: ["Yorucuydu", "Nerede yoruldun?", "Öneri"], yanlis: ["Bilgi yanlıştı", "Hangi durakta ne yanlıştı?", "Sorun veya hata"] };
  const hazirRota = () => D.ROUTES.find((r) => { const l = STOPS.filter((t) => t.r === r); return l.length && l.length === S.route.length && l.every((t) => S.route.includes(t.id)); });
  const nasilHtml = () => `<form class="nasil" id="nasil"><b id="nasil-b">Bu rota nasıldı?</b><div class="nasil-s" role="group" aria-labelledby="nasil-b">${Object.entries(NASIL).map(([k, v]) => `<button class="pill" type="button" data-nasil="${k}" aria-pressed="false">${v[0]}</button>`).join("")}</div>
    <div class="nasil-y" hidden><label for="nasil-m"></label><textarea id="nasil-m" rows="2" maxlength="600"></textarea><p class="nasil-h" role="alert" hidden></p><button class="btn sm dark" type="submit">Gönder</button><small>Yanıtın adsız gider; konumun gönderilmez.</small></div></form>`;
  const nasilKapat = () => { if (DUY && DUY.sec) ZR_SAY.olay(`rota-yanit/${DUY.id}/${DUY.sec}`); if (DUY) DUY.sec = ""; };
  function nasilSec(k) {
    DUY.sec = k; for (const b of kutuEl.querySelectorAll("[data-nasil]")) b.setAttribute("aria-pressed", b.dataset.nasil === k);
    const y = kutuEl.querySelector(".nasil-y"); y.hidden = false; y.querySelector("label").textContent = NASIL[k][1] + (k === "yanlis" ? "" : " (istersen yaz)"); y.querySelector(".nasil-h").hidden = true; $("#nasil-m").focus();
  }
  async function nasilGonder() {
    const m = $("#nasil-m"), h = kutuEl.querySelector(".nasil-h"), b = kutuEl.querySelector(".nasil-y .btn"), k = DUY.sec, t = m.value.trim();
    if (k === "yanlis" && !t) { h.textContent = "Hangi durakta ne yanlıştı, birkaç sözcükle yaz."; h.hidden = false; return m.focus(); }
    h.hidden = true; b.disabled = true; b.textContent = "Gönderiliyor…";
    const ok = navigator.onLine !== false && (await ZR_FORM.gonder({ konu: NASIL[k][2], mesaj: `Rota sonu yanıtı: ${NASIL[k][0]}.${t ? " " + t : ""}`, yer: DUY.rota })), f = $("#nasil"); if (!f) return;
    if (ok) { f.innerHTML = `<p class="nasil-t" role="status" tabindex="-1">${ic("check")}Yanıtın ulaştı, teşekkürler.</p>`; f.firstChild.focus(); return; }
    b.disabled = false; b.textContent = "Yeniden gönder"; h.innerHTML = `Yanıtının ulaştığına dair onay gelmedi. İstersen <a href="${SITE}iletisim/#konu=hata&yer=${encodeURIComponent(DUY.rota)}" target="_blank" rel="noopener">formdan yaz</a>.`; h.hidden = false;
  }
  kutuEl.addEventListener("click", (e) => { const b = e.target.closest("[data-nasil]"); if (b) nasilSec(b.dataset.nasil); });
  kutuEl.addEventListener("submit", (e) => { e.preventDefault(); nasilGonder(); });
  kutuEl.addEventListener("input", () => { const h = kutuEl.querySelector(".nasil-h"); if (h) h.hidden = true; });
  function rotaBitti(ozet) {
    const r = hazirRota(); if (DUY) { DUY.id = r ? r.id : "kendi"; DUY.rota = r ? `Rota ${r.no}: ${r.name}` : `Kendi rotası, ${S.route.length} durak`; DUY.sec = ""; }
    if (DUY && ozet.gezdi && !ozet.yarim) ZR_SAY.olay("rota-bitti/" + DUY.id);
    kutuAc(`<span class="bitti-t">${ic("check")}</span><b id="kutucuk-b">${ozet.yarim ? "Rotayı burada bitirdin" : ozet.gercek ? "Rotayı tamamladın" : "Rotanın sonuna geldin"}</b><div class="bitti-s"><span><b>${ozet.durak}</b>${ozet.yarim ? "gezilen durak" : "durak"}</span>${ozet.yarim ? "" : `<span><b>${fmtD(ozet.yuru)}</b>rotanın yürüyüşü</span>`}${ozet.dk ? `<span><b>${fmtDk(ozet.dk)}</b>geçen süre</span>` : ""}</div>
      ${ozet.yarim ? "<p>Kaldığın durak bu tarayıcıda durur. Haritayı yeniden açınca devam edebilirsin.</p>" : ""}
      ${S.don && !ozet.yarim ? `<a class="btn" href="${gmaps([STOPS[S.route[S.route.length - 1]], ozet.bas])}" target="_blank" rel="noopener">${ic("ext")}Başlangıca dönüş yolu</a>` : ""}
      ${ozet.gezdi ? "" : "<p>Bu bir önizlemeydi. Rotanın yanındayken başlatırsan konumunla adım adım ilerler.</p>"}
      ${DUY && ozet.gezdi ? nasilHtml() : ""}
      <div class="row">${HESAP && ozet.gercek && !ozet.yarim ? `<button class="btn sm dark" type="button" data-kutu="defter">${ic("mark")}Ziyaret defterime ekle</button>` : ""}<button class="btn sm" type="button" data-kutu="kapat">Kapat</button></div>`);
  }

  /* ——— Haritada bir işarete dokununca (telefonda) altta küçük kart: ad, uzaklık, süre, ekle ——— */
  let miniSayfa = "half";
  function miniAc(id) {
    const s = STOPS[id], d = dist(S.me, s) * WALK; if (miniEl.hidden) miniSayfa = S.sheet === "full" ? "half" : S.sheet;
    S.sel = id; miniEl.className = "mini c-" + s.r.id;
    miniEl.innerHTML = `<button class="mini-ana" type="button" data-mini="ac"><b>${nameHtml(s)}</b><small>${s.tag ? esc(s.tag) + " · " : ""}${esc(s.addr)}</small><small>${fmtD(d)} · ${fmtT(d)} yürüyüş uzakta</small></button><button class="uyari-x" type="button" data-mini="x" aria-label="Kapat">${ic("x")}</button><div class="mini-is"><button class="btn sm dark" type="button" data-mini="ekle"></button><button class="btn sm" type="button" data-mini="ac">Bilgi</button></div>`;
    miniEl.hidden = false; miniYaz(); if (S.sheet !== "peek") setSheet("peek"); syncMarkers(); focus(s, 0.07); geriEsle();
  }
  function miniYaz() { const b = miniEl.querySelector('[data-mini="ekle"]'); if (b && S.sel != null) b.innerHTML = S.route.includes(S.sel) ? ic("check") + "Rotada · çıkar" : ic("plus") + "Rotaya ekle"; }
  function miniKapat(geri) { if (miniEl.hidden) return; miniEl.hidden = true; if (geri) { S.sel = null; syncMarkers(); setSheet(miniSayfa); } }
  miniEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-mini]"); if (!b) return; const id = S.sel;
    if (b.dataset.mini === "x") return miniKapat(true);
    if (b.dataset.mini === "ac") { miniKapat(); return selectStop(id, "bilgi"); }
    toggleStop(id); miniYaz();
  });

  /* ——— Telefonun geri tuşu: sayfadan çıkmak yerine açık olan şeyi bir adım kapatır ———
     Bir şey açılınca geçmişe tek bir kayıt eklenir. Geri tuşu bu kaydı tüketir ve en üstteki kapanır; açık bir şey yoksa gerçekten geri gidilir. */
  const GB = { on: false, href: "" };
  const katman = () => (globalThis.ZR_BELGE && ZR_BELGE.acikMi() ? "belge" : !kutuEl.hidden ? "kutu" : sorCoz ? "sor" : N.on ? "nav" : OY.mk ? "oynat" : !miniEl.hidden ? "mini" : S.onz ? "onizle" : S.sel != null ? "ayrinti" : !DESK.matches && S.sheet === "full" ? "tam" : "");
  function geriEsle() { if (GB.on || !katman()) return; try { history.pushState({ zr: 1 }, ""); GB.on = true; GB.href = location.href; } catch (e) {} }
  addEventListener("popstate", (e) => {
    if (e.state && e.state.zr) { GB.on = true; return; }
    if (!GB.on) return; GB.on = false;
    if (location.href !== GB.href) return; // adres değiştiyse bu bir bağlantıdır, geri tuşu değil
    const k = katman(); if (!k) return history.back();
    ({ belge: () => ZR_BELGE.kapat(), kutu: kutuKapat, sor: () => sorCoz(null), nav: () => navStop(), oynat: oynatDur, mini: () => miniKapat(true), onizle: () => onzKapat(), ayrinti: closeDetail, tam: () => setSheet("half") })[k]();
    geriEsle();
  });

  /* ——— Yarım kalan tarif ve internetsiz kullanım ———
     "zr.devam.1": başlatılan rotanın durakları ve kaçıncı durakta kalındığı (konum yok), 18 saat sonra geçersizdir.
     "zr.cevrimdisi.1": ziyaretçi isterse rotanın durakları ve duraklar arası yol çizgisi. Harita resimleri saklanmaz (karo sunucusunun kuralı). */
  const DEVAM = "zr.devam.1";
  const devamYaz = () => { try { localStorage.setItem(DEVAM, JSON.stringify({ k: S.route.map((id) => STOPS[id].key), n: S.name, i: N.i, t: Date.now() })); } catch (e) {} };
  const devamSil = () => { try { localStorage.removeItem(DEVAM); } catch (e) {} };
  function devamAl() {
    try { const v = JSON.parse(localStorage.getItem(DEVAM) || "null"); if (!v || !Array.isArray(v.k) || Date.now() - v.t > 18 * 3600e3) return null; const ids = v.k.map((k) => BYKEY.get(k)).filter(Boolean).map((s) => s.id); return ids.length === v.k.length && v.i > 0 && v.i < ids.length ? { ids, i: v.i, n: v.n || "" } : null; } catch (e) { return null; }
  }
  async function cevrimdisi() {
    if (W.durum === "bekle") return toast("Yol hesaplanıyor; birazdan yeniden dene.");
    toast("Hazırlanıyor…");
    try {
      const yol = [...document.querySelectorAll('script[src],link[rel="stylesheet"],link[rel="preload"]')].map((x) => x.src || x.href).filter((u) => u.startsWith(location.origin));
      const ck = await caches.open("zr-1"); await ck.addAll([location.origin + "/harita/", ...new Set(yol)]);
      if (EMBED) try { const d = parent.document, u = [...d.querySelectorAll('script[src],link[rel="stylesheet"]')].map((x) => x.src || x.href).filter((x) => x.startsWith(location.origin)); await ck.addAll([parent.location.origin + parent.location.pathname, ...new Set(u)]); } catch (e) {}
      const st = S.route.map((id) => [STOPS[id].lat, STOPS[id].lng]);
      if (st.length > 1 && !YOL.hazir(st)) await YOL.yol(st).catch(() => {});
      if (!YOL.sakla(st, { k: S.route.map((id) => STOPS[id].key), n: S.name })) throw 0;
      toast("Hazır. Duraklar, bilgiler ve yol çizgisi internetsiz açılır; harita resmi internet ister.");
    } catch (e) { toast("Hazırlanamadı. İnternetini kontrol edip yeniden dene."); }
  }
  // İnternet yokken açılan haritada, hazırlanmış rota kendiliğinden gelir.
  function cevrimdisiAc() {
    const v = YOL && navigator.onLine === false && YOL.saklanan(), r = v && v.rota; if (!r || !Array.isArray(r.k)) return false;
    const { ids, eksik } = durakBul(r.k); if (!ids.length) return false;
    setRoute(ids, { name: r.n || "", animate: false, eksik }); toast("İnternet yok. Hazırladığın rota açıldı."); return true;
  }
  if ("serviceWorker" in navigator && globalThis.ZR_SITE && window.isSecureContext) addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));

  /* ——— Tek sayfa çıktı: sıra, durak, adres, saat notu, varış saati ve karekod ——— */
  function yazdir() {
    const pl = plan(), q = globalThis.ZR_QR && ZR_QR(rotaUrl()), cok = S.route.length > 11;
    const html = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>${esc(S.name || "Rotam")}</title><style>@page{size:A4;margin:12mm}*{box-sizing:border-box}body{margin:0;color:#0F2A4F;font:${cok ? 10 : 11.5}px/1.35 system-ui,-apple-system,"Segoe UI",sans-serif}header{display:grid;grid-template-columns:1fr auto;gap:12px;align-items:start;border-bottom:2px solid #0F2A4F;padding-bottom:8px}h1{margin:0 0 3px;font-size:20px}p{margin:0}svg{width:88px;height:88px;display:block}table{width:100%;border-collapse:collapse;margin-top:6px}td{padding:${cok ? 3.5 : 6}px 5px;border-bottom:1px solid #C9D3E2;vertical-align:top}tr{break-inside:avoid}.n{width:24px;font-weight:800;font-size:13px}.s{width:62px;white-space:nowrap}small{color:#44546C}b{font-size:1.08em}.k{width:18px}.k i{display:block;width:12px;height:12px;border:1.3px solid #0F2A4F;border-radius:3px}</style></head><body><header><div><h1>${esc(S.name || "Rotam")}</h1><p>${S.route.length} durak · ${fmtD(pl.yuru)} yürüyüş · yaklaşık ${fmtDk(pl.dk)} (tahmini)</p><p>${S.gun ? esc(gunAd(S.gun)) + " · çıkış " + PLAN.saat(S.cikis) + " · bitiş ≈ " + PLAN.saat(pl.bitis) + " · " : ""}Başlangıç: ${esc(basAd(S.me))}</p></div>${q || ""}</header><table>${S.route.map((id, i) => { const s = STOPS[id], x = pl.satir[i]; return `<tr><td class="k"><i></i></td><td class="n">${i + 1}</td><td><b>${esc(s.name)}${s.hon ? " " + esc(s.hon) : ""}</b> <small>${s.tag ? esc(s.tag) + " · " : ""}${esc(s.addr)}</small>${s.hours ? `<br><small>${esc(s.hours)}</small>` : ""}</td><td class="s">${S.gun ? `<b>${PLAN.saat(x.varis)}</b><br>` : ""}<small>${x.tasit ? "taşıt" : fmtD(x.d)}</small></td></tr>`; }).join("")}</table><p style="margin-top:6px"><small>ziyaretrehberim.com · Saatler değişebilir; gitmeden önce doğrula.${RT.duz ? "" : " Yol: © OpenStreetMap katkıda bulunanlar."}</small></p></body></html>`;
    const f = document.createElement("iframe"); f.className = "yazdir-f"; f.setAttribute("aria-hidden", "true"); f.title = "Yazdırma"; f.srcdoc = html;
    f.addEventListener("load", () => { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { toast("Yazdırma açılamadı."); } setTimeout(() => f.remove(), 60000); });
    document.querySelectorAll(".yazdir-f").forEach((x) => x.remove()); document.body.append(f);
  }

  /* ——— Rotayı 3-4 sayfalık belge (PDF) olarak indirme: kaynak/belge.js, ilk istendiğinde yüklenir ———
     Belge başkalarıyla paylaşılabildiği için başlangıç noktası yalnızca herkese açık bir yerse (hazır nokta, durak) girer; ziyaretçinin konumu girmez. */
  let belgeJs = null;
  async function belge() {
    try { await (belgeJs ||= new Promise((ok, no) => { const s = document.createElement("script"); s.src = "/a/belge.js"; s.onload = ok; s.onerror = no; document.head.append(s); })); }
    catch (e) { belgeJs = null; return toast("Belge aracı yüklenemedi. Bağlantını kontrol edip yeniden dene."); }
    ZR_BELGE.ac({ ad: S.name || "Rotam", adSor: true, hazirla: belgeVeri }); geriEsle();
  }
  async function belgeVeri() {
    const pl = plan(), st = S.route.map((id) => STOPS[id]), bas = S.me.src === "secim" && S.me.acik ? { ad: S.me.label, p: [S.me.lat, S.me.lng] } : null, don = !!(bas && S.don);
    const nokta = [...(bas ? [bas.p] : []), ...st.map((s) => [s.lat, s.lng]), ...(don ? [bas.p] : [])], satir = [...(bas ? pl.satir : pl.satir.slice(1)), ...(don ? [pl.satir.don] : [])];
    const y = nokta.length > 1 ? await YOL.yol(nokta).catch(() => YOL.kismi(nokta)) : null;
    const ara = satir.map((x, i) => { const l = y && y.legs[i] && !y.legs[i].duz ? y.legs[i] : null; return { tasit: x.tasit, d: l && !x.tasit ? l.d : x.d, pts: l && !x.tasit ? l.pts : null }; });
    return { ad: S.name, keys: st.map((s) => s.key), url: rotaUrl(), bas, don, ara, yuru: ara.reduce((t, a) => t + (a.tasit ? 0 : a.d), 0), dk: pl.satir.reduce((t, x, i) => t + x.kal + (i || bas ? x.yol : 0), 0) + (don ? pl.satir.don.yol : 0),
      gun: S.gun ? gunAd(S.gun) : "", varis: S.gun ? pl.satir.map((x) => PLAN.saat(x.varis)) : null, uyari: S.gun ? pl.satir.map((x) => (x.uyari ? x.uyari.t : "")) : null };
  }

  // Ekran klavyesi açıkken listenin sonu klavyenin altında kalmasın.
  if (window.visualViewport) visualViewport.addEventListener("resize", () => bodyEl.style.setProperty("--klavye", (DESK.matches ? 0 : Math.max(0, Math.round(innerHeight - visualViewport.height))) + "px"));

  /* ——— Bilgi kutusu ——— */
  const infoBtn = $("#info-btn");
  const setInfo = (on) => { infoEl.hidden = !on; infoBtn.setAttribute("aria-expanded", on); };
  infoBtn.addEventListener("click", (e) => { e.stopPropagation(); setInfo(infoEl.hidden); });
  $("#info-x").addEventListener("click", () => setInfo(false));
  document.addEventListener("click", (e) => { if (!infoEl.hidden && !infoEl.contains(e.target)) setInfo(false); });
  document.addEventListener("keydown", (e) => { if (e.key !== "Escape") return; if (SR) srIptal(); else if (!kutuEl.hidden) kutuKapat(); else if (sorCoz) sorCoz(false); else if (OY.mk) oynatDur(); else if (N.on) navStop(); else if (S.onz) onzKapat(); else if (!infoEl.hidden) setInfo(false); else if (S.picking) stopPick(); else if (S.sel != null) closeDetail(); });

  /* ——— Başlangıç ——— */
  function resize() {
    const w = mapEl.clientWidth, h = mapEl.clientHeight;
    if (!w || !h) return;
    V.w = w; V.h = h; V.dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    if (REAL) { if (N.on) { N.dd = 0; navBoyut(); navCam(true); } else map.invalidateSize({ animate: false }); setSheet(S.sheet); return; }
    cv.width = Math.round(V.w * V.dpr); cv.height = Math.round(V.h * V.dpr);
    setSheet(S.sheet); clampView(); cancelAnimationFrame(raf); raf = 0; render();
  }
  function init() {
    V.w = mapEl.clientWidth; V.h = mapEl.clientHeight;
    loadSaved();
    if (REAL) initReal();
    buildMarkers();
    const p0 = D.PRESETS[0], [x0, y0] = proj(p0.lat, p0.lng);
    S.me = { lat: p0.lat, lng: p0.lng, x: x0, y: y0, src: "ornek", label: p0.label };
    meEl.hidden = false; meEl.className = "me ornek";
    if (REAL) meMk.setLatLng([p0.lat, p0.lng]);
    for (const s of STOPS) s.el.firstElementChild.style.animationDelay = Math.round(380 + Math.min(1100, dist(S.me, s) / 7)) + "ms";
    readColors();
    V.w = mapEl.clientWidth; V.h = mapEl.clientHeight;
    fit(STOPS, 0, 0.12);
    resize();
    new ResizeObserver(resize).observe(mapEl);
    DESK.addEventListener("change", () => { setSheet(S.sheet); draw(); });
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", readColors);
    new MutationObserver(readColors).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class", "style"] });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
    syncMarkers(); if (HESAP) ziyaretSync(); renderKesfet(); show("kesfet", 1); syncGo();
    if (!DESK.matches && !RM.matches) { sheet.classList.add("dragging"); sheet.style.setProperty("--ty", sheet.offsetHeight + "px"); void sheet.offsetWidth; sheet.classList.remove("dragging"); requestAnimationFrame(() => setSheet("half")); }
    setTimeout(() => {
      const h = fromHash(), t = h ? false : taslakAc() || cevrimdisiAc();
      if (!h && !t) fitNear(1700);
      // Kayıtlı bir rota ya da başlangıcı elle seçilmiş bir taslak açıldıysa başlangıç noktasına dokunulmaz; yoksa konum kendiliğinden istenir.
      if (!/^#kayit=|&gun=/.test(location.hash) && t !== "baslangic") autoLocate();
    }, 750);
  }
  init();
})();
