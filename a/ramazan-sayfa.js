/* Ramazan sayfası (/ramazan/): gün seçimi, akşam rotasının saatleri, kalan süre ve harita. site.js çağırır.
   Saatler sayfadaki imsakiye tablosundan okunur; hiçbir şey saklanmaz ve gönderilmez. #gun=2027-02-20 bağlantısı o günü açar. */
globalThis.ZR_RAMAZAN = (Y) => {
  "use strict";
  const { $, $$, veri: V, istanbul, haritaKur, buyutKur, imk, esc } = Y;
  const sec = $("#rm-gun"), satir = new Map($$("#imsakiye tr[data-t]").map((tr) => [tr.dataset.t, tr])), GUNLER = [...satir.keys()];
  const vakit = (t, k) => $(`[data-k="${k}"]`, satir.get(t)).textContent, dk = (s) => { const [a, b] = s.split(":"); return +a * 60 + +b; }, yaz = (m) => String(Math.floor(m / 60) % 24).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
  const gunFark = (a, b) => Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 864e5), sure = (m) => [m >= 60 ? Math.floor(m / 60) + " saat" : "", m % 60 ? (m % 60) + " dakika" : ""].filter(Boolean).join(" ");
  const ay = (yas, r = 15) => { const x = Math.cos((2 * Math.PI * yas) / 29.53) * r, b = yas < 14.77 ? 1 : 0; return `M0 ${-r}A${r} ${r} 0 0 ${b} 0 ${r}A${Math.abs(x).toFixed(2)} ${r} 0 0 ${(x > 0) === !!b ? 0 : 1} 0 ${-r}Z`; };
  let gun = GUNLER[0], canli = false;

  // Bugün seçiliyse kalan süre yazar; başka bir gün seçiliyse yalnızca Ramazan'ın kaçıncı günü olduğunu. Ekran okuyucu yalnızca gün değişince söyler, her dakika değil.
  function durum(sessiz) {
    const s = istanbul(), n = GUNLER.indexOf(gun) + 1; let t = `Ramazan’ın ${n}. günü`; canli = s.gun === gun;
    if (s.gun < V.bas && gun === V.bas) { const f = gunFark(s.gun, V.bas); t = f === 1 ? "Ramazan yarın başlıyor. İlk teravih bu akşam." : `Ramazan’a ${f} gün var`; }
    else if (s.gun > V.son) t = s.gun <= V.bayram ? "Bugün bayram. Ramazan bitti." : `${V.bas.slice(0, 4)} Ramazanı bitti; bu sayfa bir sonraki Ramazan’da yenilenecek.`;
    else if (canli) {
      const v = (k) => dk(vakit(gun, k)) - s.dk;
      if (v("imsak") > 0) t += `. İmsaka ${sure(v("imsak"))} var.`; else if (v("iftar") > 0) t += `. İftara ${sure(v("iftar"))} var.`; else if (v("iftar") === 0) t += ". İftar vakti."; else if (v("yatsi") > 0) t += `. Yatsıya ${sure(v("yatsi"))} var.`;
    }
    const p = $(".rm-durum"); p.setAttribute("aria-live", sessiz ? "off" : "polite"); if (p.textContent !== t) p.textContent = t;
  }

  function gunYaz(t, bak) {
    gun = t; sec.value = t; const i = GUNLER.indexOf(t);
    for (const k of ["imsak", "iftar", "yatsi"]) $(`.rm-vakit [data-v="${k}"]`).textContent = vakit(t, k);
    $$(".rm-adim").forEach((li) => { $("time", li).textContent = yaz(dk(vakit(t, li.dataset.b)) + +li.dataset.f); });
    $('[data-rm="-1"]').disabled = i === 0; $('[data-rm="1"]').disabled = i === GUNLER.length - 1;
    satir.forEach((tr, k) => tr.classList.toggle("sec", k === t)); $("[data-rm-ay]").setAttribute("d", ay(i + 2));
    // Hırka-i Şerif geçen yıl ilk cuma açıldı, arife ikindisinde kapandı: seçilen gün bu aralığın dışındaysa söylenir.
    const ilkCuma = GUNLER.find((x) => new Date(x + "T00:00:00Z").getUTCDay() === 5), h = $(".rm-hirka");
    h.textContent = t < ilkCuma ? "Geçen yıl ziyaret ilk cuma başladı. Seçtiğin gün ondan önce; hırka daha açılmamış olabilir." : t === V.son ? "Geçen yıl ziyaret arife günü ikindiden sonra bitti; bugün daha erken git." : ""; h.hidden = !h.textContent;
    durum(); if (bak) history.replaceState(null, "", "#gun=" + t);
  }

  sec.addEventListener("change", () => gunYaz(sec.value, true));
  $$("[data-rm]").forEach((b) => b.addEventListener("click", () => { const y = GUNLER[GUNLER.indexOf(gun) + +b.dataset.rm]; if (y) gunYaz(y, true); }));
  $("#imsakiye tbody").addEventListener("click", (e) => { const tr = e.target.closest("tr[data-t]"); if (tr) gunYaz(tr.dataset.t, true); });
  const acilan = () => { const m = /^#gun=(\d{4}-\d\d-\d\d)$/.exec(location.hash); return m && satir.has(m[1]) ? m[1] : null; }, bugun = istanbul().gun;
  gunYaz(acilan() || (satir.has(bugun) ? bugun : bugun > V.son ? V.son : V.bas));
  addEventListener("hashchange", () => { const t = acilan(); if (t) gunYaz(t); });
  setInterval(() => { if (!document.hidden && (canli || istanbul().gun !== bugun)) durum(true); }, 20000);

  /* ——— Harita ——— */
  const coz = (s) => { const L = []; let i = 0, a = 0, b = 0; const oku = () => { let k = 0, n = 0, c; do { c = s.charCodeAt(i++) - 63; n |= (c & 31) << k; k += 5; } while (c >= 32); return n & 1 ? ~(n >> 1) : n >> 1; }; while (i < s.length) { a += oku(); b += oku(); L.push([a / 1e5, b / 1e5]); } return L; };
  const { map } = haritaKur($("#harita"), "Haritayı kaydırmak için iki parmağını kullan ya da “Büyüt”e dokun", $('[data-h="uydu"]'), $("#h-kaynak")), pts = V.durak.map((d) => d.p), sinir = L.latLngBounds(pts).pad(0.12), ortala = () => map.fitBounds(sinir, { animate: false });
  ortala(); buyutKur($("#harita-kart"), $('[data-h="buyut"]'), map, ortala);
  V.cizgi.forEach((c, i) => { const y = c ? coz(c) : null; if (y) for (const s of ["yl-kasa", "yl-ana"]) L.polyline(y, { className: s, interactive: false }).addTo(map); else L.polyline([pts[i], pts[i + 1]], { className: "yl-kesik", interactive: false }).addTo(map); });
  // Yan yana iki yer tek işarette durur (2-3); yoksa biri ötekini örter.
  for (let i = 0; i < V.durak.length; i++) { const d = V.durak[i], e = V.yan[i] ? V.durak[i + 1] : null, ad = d.ad + (e ? " ve " + e.ad : ""); L.marker(d.p, { icon: imk(e ? "cift" : "", e ? `${i + 1}-${i + 2}` : i + 1), title: ad, zIndexOffset: 400 - i }).addTo(map).bindTooltip(esc(ad), { direction: "top", offset: [0, -14] }); if (e) i++; }
};
