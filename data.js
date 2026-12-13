// F5 Motors — araç verisi ve ziyaret takibi
// Not: Gerçek ilanlarınızı bu listeye ekleyin (veya panelden ekleyin).
// Gerçek araçlar — F5 Motors TikTok/Instagram paylaşımlarından (fiyat: null → "Fiyat için arayın")
const TT = id => ({ img: `media/tiktok/${id}.jpg`, video: `https://www.tiktok.com/@f5motorss/video/${id}` });
const IG = code => `media/instagram/${code}.jpg`;
// ekspertiz: { boya, degisen, tramer } — bilinmiyorsa boş bırakın
const VELAR_EKS = { boya: "Sağ ön kapı boyalı", degisen: "Yok", tramer: "Yok" };
// boyaHaritasi (isteğe bağlı): { "parca-adi": "orijinal|lokal|boyali|degisen" } veya { durum, mikron }
const ORIJINAL = {};
const DEFAULT_CARS = [
  { id: 1, marka: "Mercedes-Benz", model: "C 200 4MATIC AMG", yil: 2024, km: 50000, yakit: "Benzin", vites: "Otomatik", kasa: "Sedan", renk: "Siyah", fiyat: null, vitrin: true, aciklama: "Lüks, sportiflik ve konfor bir arada. 50.000 km'de, hatasız kondisyonda.", ekspertiz: { boya: "Hatasız", degisen: "Yok", tramer: "Sorunuz" }, boyaHaritasi: ORIJINAL, ...TT("7717334520286022930"), galeri: [IG("DgvD3VKv6Vk")] },
  { id: 2, marka: "Land Rover", model: "Range Rover Sport", yil: 2023, km: null, yakit: "Dizel", vites: "Otomatik", kasa: "SUV", renk: "Lacivert", fiyat: null, vitrin: true, aciklama: "Güç, konfor ve prestij tek bir SUV'da. 1.500.000 TL peşinatla elden senet imkânı.", ...TT("7716585089815121158"), galeri: [IG("Dgp7a7mPZH0")] },
  { id: 3, marka: "Land Rover", model: "Range Rover Velar 2.0 SE", yil: 2021, km: 105000, yakit: "Dizel", vites: "Otomatik", kasa: "SUV", renk: "Beyaz", fiyat: null, vitrin: true, aciklama: "Sağ ön kapı boyalı; değişen ve tramer kaydı yok. Kredi kartına taksit, kredi ve senet seçenekleri.", ekspertiz: VELAR_EKS, boyaHaritasi: { "sag-on-kapi": "boyali" }, ...TT("7616036210670046485") },
  { id: 4, marka: "BMW", model: "420i M Sport", yil: 2022, km: 115000, yakit: "Benzin", vites: "Otomatik", kasa: "Coupe", renk: "Siyah", fiyat: null, vitrin: false, aciklama: "900 bin peşinat ile 36 aya kadar elden senet imkânı.", ...TT("7709890135910845717"), galeri: ["media/tiktok/7716161335481994504.jpg", "media/tiktok/7715848693559201042.jpg"] },
  { id: 5, marka: "Volkswagen", model: "Tiguan", yil: 2022, km: 75000, yakit: "Benzin", vites: "Otomatik", kasa: "SUV", renk: "Gri", fiyat: null, vitrin: false, aciklama: "Cam tavan. 600 bin peşin, kalanı elden senet.", ...TT("7712819544569449749") },
  { id: 6, marka: "Chery", model: "Tiggo 8 Pro Excellent", yil: 2024, km: 20000, yakit: "Benzin", vites: "Otomatik", kasa: "SUV", renk: "—", fiyat: null, vitrin: false, aciklama: "2024 model, 20.000 km'de.", ...TT("7600133694468164872") },
  { id: 7, marka: "Audi", model: "A5 Sportback", yil: 2018, km: 129000, yakit: "Benzin", vites: "Otomatik", kasa: "Hatchback", renk: "Siyah", fiyat: null, vitrin: false, aciklama: "Audi A5 Sport, 129.000 km'de.", ...TT("7600132860913241352") },
  { id: 8, marka: "Mercedes-Benz", model: "C 200d AMG", yil: 2016, km: 110000, yakit: "Dizel", vites: "Otomatik", kasa: "Sedan", renk: "Beyaz", fiyat: null, vitrin: false, aciklama: "AMG paket, 110.000 km'de.", ...TT("7600132213501480199") },
  { id: 9, marka: "Cupra", model: "Formentor", yil: 2025, km: null, yakit: "Benzin", vites: "Otomatik", kasa: "SUV", renk: "—", fiyat: null, vitrin: false, aciklama: "2025 Cupra Formentor'lar yeni sahiplerini bekliyor.", ...TT("7520691108670639378"), galeri: ["media/tiktok/7542995934058237191.jpg", IG("DLU5o-TIpW5")] },
  { id: 10, marka: "Ford", model: "Mustang", yil: null, km: null, yakit: "Benzin", vites: "Otomatik", kasa: "Coupe", renk: "Kırmızı", fiyat: null, vitrin: false, aciklama: "Showroomumuzdaki Mustang'lerden biri.", ...TT("7422422767531822343"), galeri: ["media/tiktok/7335515889904782598.jpg"] },
];

const F5 = {
  tel: "+905075572866",
  telText: "+90 507 557 28 66",
  instagram: "https://www.instagram.com/f5motorluaraclar",
  tiktok: "https://www.tiktok.com/@f5motorss",
  harita: "https://share.google/STSzgwqzMrydvqij6",

  // Sunucu varsa (node server.js) veriler sunucuda; yoksa (GitHub Pages) tarayıcıda tutulur.
  _mode: null,
  async mode() {
    if (this._mode) return this._mode;
    if (/github\.io$|netlify\.app$|vercel\.app$/.test(location.hostname) || location.protocol === "file:") return (this._mode = "static");
    try { const r = await fetch("api/cars"); this._mode = r.ok && (r.headers.get("content-type") || "").includes("json") ? "server" : "static"; }
    catch { this._mode = "static"; }
    return this._mode;
  },
  ls(k, v) { if (v === undefined) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } } try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } },
  localStats() {
    let s = this.ls("f5_stats");
    if (!s) { // demo: geçmiş 13 gün örnek istatistik
      s = {};
      for (let i = 13; i >= 1; i--) {
        const d = new Date(); d.setDate(d.getDate() - i);
        const z = 60 + Math.round(Math.random() * 90 + (13 - i) * 4), o = { ziyaret: z, vade: Math.round(z * .18), ara: Math.round(z * .06), whatsapp: Math.round(z * .1) };
        for (let id = 1; id <= 10; id++) { o["arac:" + id] = Math.round(Math.random() * z * .35); o["wa:" + id] = Math.round(Math.random() * 4); }
        s[d.toISOString().slice(0, 10)] = o;
      }
      this.ls("f5_stats", s);
    }
    return s;
  },
  // Tek giriş noktası: api(yöntem, yol, gövde) → JSON
  async api(method, p, body) {
    if (await this.mode() === "server") {
      const r = await fetch("api/" + p, { method, headers: this.auth(), body: body && JSON.stringify(body), keepalive: p === "track" });
      if (!r.ok) throw r.status; return r.json();
    }
    const authed = sessionStorage.f5 === "local-ok";
    if (p === "cars" && method === "GET") return this.ls("f5_cars");
    if (p === "cars" && method === "PUT") { if (!authed) throw 401; this.ls("f5_cars", body); return { ok: true }; }
    if (p === "login") { if (body.pw !== "f5motors") throw 401; return { token: "local-ok" }; }
    if (p === "track") { const s = this.localStats(), d = this.today(); s[d] = s[d] || {}; s[d][body.tip] = (s[d][body.tip] || 0) + 1; this.ls("f5_stats", s); return { ok: true }; }
    if (p === "stats") { if (!authed) throw 401; return this.localStats(); }
    if (p === "talep") {
      const t = this.ls("f5_talepler") || [], item = { ...body, id: Date.now().toString(36), tarih: new Date().toISOString(), durum: "yeni" };
      t.unshift(item); if (!this.ls("f5_talepler", t)) { item.fotolar = []; this.ls("f5_talepler", t); }
      return { ok: true };
    }
    if (p === "talepler" && method === "GET") { if (!authed) throw 401; return this.ls("f5_talepler") || []; }
    if (p === "talepler" && method === "PATCH") { const t = this.ls("f5_talepler") || [], x = t.find(i => i.id === body.id); if (x) x.durum = body.durum; this.ls("f5_talepler", t); return { ok: true }; }
    throw 404;
  },
  async cars() { try { return (await this.api("GET", "cars")) || DEFAULT_CARS; } catch { return DEFAULT_CARS; } },
  auth() { return { "Content-Type": "application/json", Authorization: "Bearer " + (sessionStorage.f5 || "") }; },
  async saveCars(list) { await this.api("PUT", "cars", list); },
  async stats() { return this.api("GET", "stats"); },
  today() { return new Date().toISOString().slice(0, 10); },
  // tip: "ziyaret" | "arac:<id>" | "wa:<id>" | "vade" | "ara" | "whatsapp"
  track(tip) { this.api("POST", "track", { tip }).catch(() => {}); },
  slug: c => `arac.html?id=${c.id}&${(c.marka + " " + c.model).toLowerCase().replace(/[çğıöşü]/g, ch => "cgiosu"["çğıöşü".indexOf(ch)]).replace(/[^a-z0-9]+/g, "-").replace(/-$/, "")}`,
  photos: c => [c.img, ...(c.galeri || [])].filter(Boolean),
  title: c => [c.yil, c.marka, c.model].filter(Boolean).join(" "),
  async talep(data) { try { await this.api("POST", "talep", data); return true; } catch { return false; } },
  // favoriler & karşılaştırma (tarayıcıda)
  list(k) { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } },
  toggle(k, id, max = 99) { let l = this.list(k); l = l.includes(id) ? l.filter(x => x !== id) : [...l, id].slice(-max); localStorage.setItem(k, JSON.stringify(l)); return l.includes(id); },
  // sıkıştırılmış fotoğraf (data URL)
  shrink(file, max = 1280) { return new Promise(r => { const img = new Image(); img.onload = () => { const s = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement("canvas"); c.width = img.width * s; c.height = img.height * s; c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); r(c.toDataURL("image/jpeg", .8)); }; img.src = URL.createObjectURL(file); }); },
  tl: n => n == null ? "Fiyat için arayın" : new Intl.NumberFormat("tr-TR").format(Math.round(n)) + " ₺",
};
