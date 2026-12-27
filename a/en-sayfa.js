/* İngilizce sayfaların betiği (/en/…): bugün kapalı duraklar, harita, "Show on map" ve konum.
   site.js burada yüklenmez: hesap, kayıt ve arama yoktur. Bu betik hiçbir şey saklamaz ve göndermez; harita görünümü tercihi yalnızca okunur. */
(() => {
  "use strict";
  const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const bugun = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()), gun = new Date(bugun + "T00:00:00Z").getUTCDay();
  $$("[data-son]").forEach((el) => { if (el.dataset.son && el.dataset.son < bugun) el.hidden = true; });

  // İstanbul'da bugün kapalı olan duraklar
  const kapali = $$(`.durak[data-kapali="${gun}"]`);
  for (const d of kapali) { const e = document.createElement("em"); e.className = "bugun-r"; e.textContent = "Closed today"; $(".durak-s span", d).prepend(e, " "); d.classList.add("bugun-k"); }
  if (kapali.length && $("#bugun-not")) {
    const p = $("#bugun-not p"), ad = kapali.map((d) => { const a = document.createElement("a"); a.href = "#" + d.id; a.textContent = $("h3", d).textContent; return a; });
    p.append(`It is ${["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][gun]} in Istanbul. Closed today: `, ...ad.flatMap((a, i) => (i ? [", ", a] : [a])), "."); $("#bugun-not").hidden = false;
  }

  const kutu = $("#veri"), host = $("#harita"); if (!kutu || !host || !window.L) return;
  const { d: D, c: C } = JSON.parse(kutu.textContent), dokunmatik = matchMedia("(pointer: coarse)").matches, sakin = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const map = L.map(host, { zoomControl: false, attributionControl: false, scrollWheelZoom: false, dragging: !dokunmatik, touchZoom: true, minZoom: 10, maxZoom: 19, zoomSnap: 0.5, maxBounds: [[40.85, 28.6], [41.25, 29.35]], maxBoundsViscosity: 0.6 });
  L.control.zoom({ position: "bottomright", zoomInTitle: "Zoom in", zoomOutTitle: "Zoom out" }).addTo(map);
  const KARO = { maxZoom: 19, updateWhenZooming: false }, ARC = "https://server.arcgisonline.com/ArcGIS/rest/services/";
  const sokak = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { ...KARO, referrerPolicy: "strict-origin-when-cross-origin" }), uydu = L.tileLayer(ARC + "World_Imagery/MapServer/tile/{z}/{y}/{x}", KARO), uyduAd = L.tileLayer(ARC + "Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}", { ...KARO, zIndex: 2 });
  const uyduD = $('[data-h="uydu"]'), kaynak = $("#h-kaynak"), OSM = kaynak.innerHTML;
  function katman(a) {
    if (a) { map.removeLayer(sokak); uydu.addTo(map); uyduAd.addTo(map); } else { map.removeLayer(uydu); map.removeLayer(uyduAd); sokak.addTo(map); }
    host.classList.toggle("uydu", a); uyduD.setAttribute("aria-pressed", a); uyduD.lastElementChild.textContent = a ? "Map" : "Satellite"; kaynak.innerHTML = a ? "Satellite images: Esri, Maxar, Earthstar Geographics" : OSM;
  }
  let ilk = false; try { ilk = localStorage.getItem("zr.katman.2") === "uydu"; } catch (e) {}
  katman(ilk); uyduD.addEventListener("click", () => katman(!map.hasLayer(uydu)));
  // Bilgisayarda fare tekerleği sayfayı kaydırır; haritaya bir kez tıklanınca yakınlaştırmaya geçer. Telefonda tek parmak sayfayı, iki parmak haritayı oynatır.
  map.on("click", () => map.scrollWheelZoom.enable()); host.addEventListener("mouseleave", () => map.scrollWheelZoom.disable());
  if ("ResizeObserver" in window) { let t; new ResizeObserver(() => { clearTimeout(t); t = setTimeout(() => map.invalidateSize({ pan: false }), 140); }).observe(host); }
  if (dokunmatik) {
    const ip = document.createElement("div"); ip.className = "h-ipucu"; ip.textContent = "Use two fingers to move the map, or tap “Enlarge”"; host.append(ip); let t;
    host.addEventListener("touchmove", (e) => { if (e.touches.length === 1 && !map.dragging.enabled()) { ip.classList.add("gor"); clearTimeout(t); t = setTimeout(() => ip.classList.remove("gor"), 1400); } else ip.classList.remove("gor"); }, { passive: true });
  }

  /* ——— Yol ve duraklar ——— Çizgiler site/yuruyus.json'dan gelir (kodlanmış); taşıtla geçilen aralar kesiklidir. */
  const coz = (s) => { const Y = []; let i = 0, a = 0, b = 0; const oku = () => { let k = 0, n = 0, c; do { c = s.charCodeAt(i++) - 63; n |= (c & 31) << k; k += 5; } while (c >= 32); return n & 1 ? ~(n >> 1) : n >> 1; }; while (i < s.length) { a += oku(); b += oku(); Y.push([a / 1e5, b / 1e5]); } return Y; };
  const pts = D.map((d) => [d[2], d[3]]), cizgi = C.map((c, i) => (c ? [pts[i], ...coz(c), pts[i + 1]] : null));
  cizgi.forEach((y) => y && L.polyline(y, { className: "yl-kasa", interactive: false }).addTo(map));
  cizgi.forEach((y, i) => L.polyline(y || [pts[i], pts[i + 1]], { className: y ? "yl-ana" : "yl-kesik", interactive: false }).addTo(map));
  const isaret = D.map((d, i) => {
    const m = L.marker(pts[i], { icon: L.divIcon({ className: "imk", html: `<span>${d[0]}</span>`, iconSize: [0, 0] }), title: `${d[0]}. ${d[1]}`, zIndexOffset: 400 - i }).addTo(map).bindTooltip("", { direction: "top", offset: [0, -14] });
    const ad = document.createElement("span"); ad.textContent = d[1]; m.setTooltipContent(ad); // ad, etiket olarak değil düz yazı olarak girer
    m.on("click", () => { const k = $("#stop-" + d[0]); if (!kart.classList.contains("buyuk") && k) { k.scrollIntoView({ block: "center", behavior: sakin ? "auto" : "smooth" }); k.classList.add("vurgu"); setTimeout(() => k.classList.remove("vurgu"), 1800); } });
    return m;
  });
  const sigdir = () => map.fitBounds(L.latLngBounds(pts).pad(0.08), { animate: false }), kart = $("#harita-kart"), buyutD = $('[data-h="buyut"]'), simge = buyutD.firstElementChild.outerHTML;
  sigdir();
  const buyut = (a) => {
    kart.classList.toggle("buyuk", a); buyutD.setAttribute("aria-pressed", a); buyutD.innerHTML = simge + `<span>${a ? "Close map" : "Enlarge"}</span>`;
    document.documentElement.style.overflow = a ? "hidden" : ""; if (dokunmatik) map.dragging[a ? "enable" : "disable"]();
    setTimeout(() => { map.invalidateSize(); sigdir(); }, 60);
  };
  buyutD.addEventListener("click", () => buyut(!kart.classList.contains("buyuk"))); addEventListener("keydown", (e) => { if (e.key === "Escape" && kart.classList.contains("buyuk")) { buyut(false); buyutD.focus(); } });
  $$("[data-goster]").forEach((b) => b.addEventListener("click", () => {
    const i = +b.dataset.goster; kart.scrollIntoView({ block: "center", behavior: sakin ? "auto" : "smooth" });
    map.setView(pts[i], 16.5, { animate: !sakin }); isaret.forEach((m, k) => m.getElement().classList.toggle("sec", k === i)); isaret[i].openTooltip();
  }));

  /* ——— Konum ——— Yalnızca düğmeye basılınca, bir kez sorulur; yalnızca haritada gösterilir. */
  const durum = $("#h-durum"), eskiDurum = durum.textContent; let ben = null, dt;
  const soyle = (t) => { durum.textContent = t; clearTimeout(dt); dt = setTimeout(() => { durum.textContent = eskiDurum; }, 6000); };
  $('[data-h="konum"]').addEventListener("click", () => {
    if (!navigator.geolocation) return soyle("This browser cannot share your location.");
    soyle("Finding your location…");
    navigator.geolocation.getCurrentPosition((k) => {
      const p = [k.coords.latitude, k.coords.longitude];
      if (!map.options.maxBounds.contains(p)) return soyle("You are outside Istanbul, so your location is not on this map.");
      if (ben) ben.setLatLng(p); else ben = L.marker(p, { icon: L.divIcon({ className: "imk ben", html: "<span></span>", iconSize: [0, 0] }), title: "You are here", zIndexOffset: 900 }).addTo(map);
      map.fitBounds(L.latLngBounds([p, pts.reduce((a, b) => (map.distance(p, b) < map.distance(p, a) ? b : a))]).pad(0.3), { maxZoom: 17 }); soyle("Your location is shown only here and is not stored.");
    }, (h) => soyle(h.code === 1 ? "Location permission was not given." : "Your location could not be found."), { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 });
  });
})();
