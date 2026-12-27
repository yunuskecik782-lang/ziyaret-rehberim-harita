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
