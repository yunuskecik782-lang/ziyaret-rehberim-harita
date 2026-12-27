/* Kayıtlı rotaların hesaba eşitlenmesi: e-postayla üye olan ziyaretçinin rotaları Cloud Firestore'da tek belgede (uyeler/<üye>) durur, giriş yaptığı her cihaza gelir.
   Kitaplık yüklenmez, REST adresleriyle konuşulur. site/esitle-ayar.json içinde "acik" true değilse bu dosya siteye hiç konmaz.
   Rota adıyla tanınır; iki cihazdaki kayıt birleştirilirken son değişiklik geçerlidir, silinen rota geri gelmez.
   Ziyaretçinin kendi konumundan başlayan rotada başlangıç noktası gönderilmez (start.yok). */
globalThis.ZR_ESITLE = (() => {
  "use strict";
  const H = globalThis.ZR_HESAP, A = globalThis.ZR_ESITLE_AYAR; if (!H || !A || !H.fb || !H.fb.acik()) return null;
  const yerel = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && globalThis.ZR_ESITLE_TABAN;
  const BELGE = (yerel || "https://firestore.googleapis.com") + "/v1/projects/" + A.proje + "/databases/(default)/documents/uyeler/";
  const JETON = (yerel || "https://securetoken.googleapis.com") + "/v1/token?key=" + encodeURIComponent(A.api);
  const AY6 = 183 * 864e5, EN_COK = 190000, K = (uid) => "zr.esit." + uid;
  const uye = () => { const a = H.aktif(); return a && a.tur === "fb" ? a.id.slice(3) : ""; };
  // Bu cihazdaki kayıt: y yenileme jetonu, p rotaların son bilinen hâli, z rotaların değişme anı, s silinen rotalar, son eşitleme anı
  const al = (uid) => { let d = null; try { d = JSON.parse(localStorage.getItem(K(uid)) || "null"); } catch (e) {} return { y: "", p: {}, z: {}, s: {}, son: 0, ...(d || {}) }; };
  const yaz = (uid, d) => { try { localStorage.setItem(K(uid), JSON.stringify(d)); } catch (e) {} };
  const bos = () => Object.create(null), imza = (r) => JSON.stringify([r.keys, r.km, r.t, r.start && r.start.label]);

  const dinleyen = new Set(); let durum = "", is = null, tekrar = false, zaman = 0, jeton = null;
  const bildir = (d) => { durum = d; for (const f of dinleyen) try { f(d); } catch (e) {} };

  // Rota listesi değiştiyse neyin eklendiğini, değiştiğini ve silindiğini işaretler. Kayıt depodan okunur; aynı değişikliği iki sekme iki kez saymaz.
  function izle(uid) {
    const d = al(uid), yeni = bos(), t = Date.now(); let fark = false;
    for (const r of H.rotalar()) yeni[r.name] = imza(r);
    for (const ad in yeni) if (d.p[ad] !== yeni[ad]) { d.z[ad] = d.p[ad] == null && d.z[ad] == null && !d.son ? r0(ad) : t; delete d.s[ad]; fark = true; }
    for (const ad in d.p) if (yeni[ad] == null) { d.s[ad] = t; delete d.z[ad]; fark = true; }
    if (fark) { d.p = yeni; yaz(uid, d); }
    return fark;
  }
  const r0 = (ad) => { const r = H.rotalar().find((x) => x.name === ad); return (r && r.t) || 1; }; // ilk eşitlemede rotanın kayıt günü geçerlidir
  const gizle = (r) => (r.start && r.start.acik ? r : { ...r, start: { lat: 41.0256, lng: 28.9741, label: "", acik: false, yok: 1 } });

  function birlestir(yL, d, uz) {
    const r = bos(), z = bos(), s = bos(), koy = (liste, zz) => { for (const x of liste) { if (!x || typeof x.name !== "string" || !Array.isArray(x.keys) || !x.start) continue; const t = +(zz || {})[x.name] || +x.t || 1; if (!(x.name in z) || t > z[x.name]) { r[x.name] = x; z[x.name] = t; } } };
    koy(yL, d.z); koy(uz.r || [], uz.z);
    for (const k of [d.s, uz.s || {}]) for (const ad in k) s[ad] = Math.max(s[ad] || 0, +k[ad] || 0);
    for (const ad in s) { if (ad in z && z[ad] > s[ad]) delete s[ad]; else { delete r[ad]; delete z[ad]; if (Date.now() - s[ad] > AY6) delete s[ad]; } }
    const sirali = (o) => { const y = {}; for (const ad of Object.keys(o).sort()) y[ad] = o[ad]; return y; }; // iki cihaz aynı kaydı aynı biçimde yazsın
    return { r: Object.values(r).sort((a, b) => (b.t || 0) - (a.t || 0) || (a.name < b.name ? -1 : 1)).slice(0, 200), z: sirali(z), s: sirali(s) };
  }

  async function jetonAl(uid, d) {
    if (jeton && jeton.uid === uid && Date.now() < jeton.son) return jeton.t;
    if (!d.y) throw { kod: "giris" };
    const c = await fetch(JETON, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: "grant_type=refresh_token&refresh_token=" + encodeURIComponent(d.y), credentials: "omit" });
    if (c.status === 400 || c.status === 403) { yaz(uid, { ...al(uid), y: "" }); throw { kod: "giris" }; }
    if (!c.ok) throw { kod: "sunucu" };
    const j = await c.json(); if (j.user_id !== uid) throw { kod: "giris" };
    if (j.refresh_token && j.refresh_token !== d.y) yaz(uid, { ...al(uid), y: j.refresh_token });
    jeton = { uid, t: j.id_token, son: Date.now() + (+j.expires_in - 120) * 1000 };
    return jeton.t;
  }
  const iste = (uid, t, ek, sec = {}) => fetch(BELGE + encodeURIComponent(uid) + (ek || ""), { ...sec, headers: { Authorization: "Bearer " + t, ...(sec.body ? { "Content-Type": "application/json" } : {}) }, credentials: "omit", cache: "no-store" });

  // Oku, birleştir, yaz. Arada başka cihaz yazmışsa (belgenin zamanı tutmaz) baştan alınır.
  async function calis(uid) {
    for (let n = 0; n < 4; n++) {
      izle(uid);
      const t = await jetonAl(uid, al(uid)), c = await iste(uid, t);
      if (c.status === 401 && !n) { jeton = null; continue; } // süresi dolmuş jeton bir kez yenilenir
      if (!c.ok && c.status !== 404) throw { kod: c.status === 401 ? "giris" : "sunucu" };
      let uz = {}, ut = ""; if (c.ok) { const j = await c.json(); ut = j.updateTime; try { uz = JSON.parse(j.fields.rotalar.stringValue) || {}; } catch (e) {} }
      if (uye() !== uid) return; // bu arada çıkış yapıldı
      izle(uid); const yL = H.rotalar(), d = al(uid), b = birlestir(yL, d, uz), yok = bos(); for (const r of b.r) yok[r.name] = imza(r);
      yaz(uid, { ...d, p: yok, z: b.z, s: b.s });
      if (JSON.stringify(b.r) !== JSON.stringify(yL)) H.rotalariYaz(b.r);
      const govde = JSON.stringify({ r: b.r.map(gizle), z: b.z, s: b.s });
      if (govde.length > EN_COK) throw { kod: "dolu" };
      if (c.ok && govde === JSON.stringify({ r: uz.r, z: uz.z, s: uz.s })) return bitti(uid);
      const w = await iste(uid, t, "?updateMask.fieldPaths=rotalar&updateMask.fieldPaths=t&currentDocument." + (c.ok ? "updateTime=" + encodeURIComponent(ut) : "exists=false"), { method: "PATCH", body: JSON.stringify({ fields: { rotalar: { stringValue: govde }, t: { integerValue: String(Date.now()) } } }) });
      if (w.ok) return bitti(uid);
      const h = await w.json().catch(() => ({})), kod = (h.error && h.error.status) || "";
      if (!/FAILED_PRECONDITION|ALREADY_EXISTS|ABORTED|NOT_FOUND/.test(kod)) throw { kod: w.status === 401 ? "giris" : "sunucu" };
    }
    throw { kod: "sunucu" };
  }
  const bitti = (uid) => yaz(uid, { ...al(uid), son: Date.now() });
  function esitle() {
    const uid = uye(); if (!uid) return Promise.resolve();
    if (is) { tekrar = true; return is; }
    bildir("surer");
    return (is = calis(uid).then(() => bildir("tamam"), (h) => { if (h && h.kod === "giris") jeton = null; bildir((h && h.kod) || "ag"); }).finally(() => { is = null; const u = uye(); if (u && (izle(u) || tekrar)) planla(); tekrar = false; }));
  }
  const planla = (ms = 1500) => { clearTimeout(zaman); zaman = setTimeout(esitle, ms); };

  // hesap.js'in haber verdiği anlar
  H.kanca.giris = (g) => { jeton = { uid: g.uid, t: g.jeton, son: Date.now() + (g.sure - 120) * 1000 }; yaz(g.uid, { ...al(g.uid), y: g.yenile || "" }); planla(50); };
  H.kanca.cikis = () => { const uid = uye(); jeton = null; clearTimeout(zaman); if (uid) yaz(uid, { ...al(uid), y: "" }); durum = ""; };
  H.kanca.temizle = (id) => { jeton = null; clearTimeout(zaman); try { localStorage.removeItem(K(id.slice(3))); } catch (e) {} };
  H.kanca.sil = async (g) => { try { const c = await iste(g.uid, g.jeton, "", { method: "DELETE" }); if (c.ok || c.status === 404) return { ok: true }; } catch (e) {} return { ok: false, hata: "Hesabındaki rotalar silinemedi. İnternetini kontrol edip yeniden dene." }; };
  H.dinle(() => { const uid = uye(); if (uid && izle(uid)) planla(); });
  addEventListener("online", () => planla(400));
  document.addEventListener("visibilitychange", () => { const uid = uye(); if (!document.hidden && uid && Date.now() - al(uid).son > 5 * 60000) planla(200); });
  { const uid = uye(); if (uid) { izle(uid); if (al(uid).y) planla(1200); else durum = "giris"; } }

  const saat = (t) => new Date(t).toLocaleString("tr-TR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });
  function yazi() {
    const uid = uye(); if (!uid) return "";
    const son = al(uid).son;
    return { surer: "Rotaların eşitleniyor…", giris: "Rotalarını hesabınla eşitlemek için çıkış yapıp yeniden giriş yap.", ag: "İnternet yok; bağlanınca rotaların kendiliğinden eşitlenir.", sunucu: "Rotaların şu an eşitlenemedi; birazdan yeniden denenir. Bu cihazdaki kayıtların duruyor.", dolu: "Hesabındaki rota yeri doldu; kullanmadığın rotaları sil." }[durum] || (son ? "Rotaların hesabında saklanıyor. Son eşitleme: " + saat(son) + "." : "Rotaların hesabında saklanır; başka cihazda giriş yapınca da gelir.");
  }
  return { esitle, yazi, dinle: (f) => { dinleyen.add(f); return () => dinleyen.delete(f); }, durum: () => durum };
})();
