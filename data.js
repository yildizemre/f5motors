// F5 Motors — araç verisi ve ziyaret takibi
// Not: Gerçek ilanlarınızı bu listeye ekleyin (veya panelden ekleyin).
// Gerçek araçlar — F5 Motors TikTok/Instagram paylaşımlarından (fiyat: null → "Fiyat için arayın")
const TT = id => ({ img: `/media/tiktok/${id}.jpg`, video: `https://www.tiktok.com/@f5motorss/video/${id}` });
const IG = code => `/media/instagram/${code}.jpg`;
// ekspertiz: { boya, degisen, tramer } — bilinmiyorsa boş bırakın
const VELAR_EKS = { boya: "Sağ ön kapı boyalı", degisen: "Yok", tramer: "Yok" };
const DEFAULT_CARS = [
  { id: 1, marka: "Mercedes-Benz", model: "C 200 4MATIC AMG", yil: 2024, km: 50000, yakit: "Benzin", vites: "Otomatik", kasa: "Sedan", renk: "Siyah", fiyat: null, vitrin: true, aciklama: "Lüks, sportiflik ve konfor bir arada. 50.000 km'de, hatasız kondisyonda.", ekspertiz: { boya: "Hatasız", degisen: "Yok", tramer: "Sorunuz" }, ...TT("7717334520286022930"), galeri: [IG("DgvD3VKv6Vk")] },
  { id: 2, marka: "Land Rover", model: "Range Rover Sport", yil: 2023, km: null, yakit: "Dizel", vites: "Otomatik", kasa: "SUV", renk: "Lacivert", fiyat: null, vitrin: true, aciklama: "Güç, konfor ve prestij tek bir SUV'da. 1.500.000 TL peşinatla elden senet imkânı.", ...TT("7716585089815121158"), galeri: [IG("Dgp7a7mPZH0")] },
  { id: 3, marka: "Land Rover", model: "Range Rover Velar 2.0 SE", yil: 2021, km: 105000, yakit: "Dizel", vites: "Otomatik", kasa: "SUV", renk: "Beyaz", fiyat: null, vitrin: true, aciklama: "Sağ ön kapı boyalı; değişen ve tramer kaydı yok. Kredi kartına taksit, kredi ve senet seçenekleri.", ekspertiz: VELAR_EKS, ...TT("7616036210670046485") },
  { id: 4, marka: "BMW", model: "420i M Sport", yil: 2022, km: 115000, yakit: "Benzin", vites: "Otomatik", kasa: "Coupe", renk: "Siyah", fiyat: null, vitrin: false, aciklama: "900 bin peşinat ile 36 aya kadar elden senet imkânı.", ...TT("7709890135910845717"), galeri: ["/media/tiktok/7716161335481994504.jpg", "/media/tiktok/7715848693559201042.jpg"] },
  { id: 5, marka: "Volkswagen", model: "Tiguan", yil: 2022, km: 75000, yakit: "Benzin", vites: "Otomatik", kasa: "SUV", renk: "Gri", fiyat: null, vitrin: false, aciklama: "Cam tavan. 600 bin peşin, kalanı elden senet.", ...TT("7712819544569449749") },
  { id: 6, marka: "Chery", model: "Tiggo 8 Pro Excellent", yil: 2024, km: 20000, yakit: "Benzin", vites: "Otomatik", kasa: "SUV", renk: "—", fiyat: null, vitrin: false, aciklama: "2024 model, 20.000 km'de.", ...TT("7600133694468164872") },
  { id: 7, marka: "Audi", model: "A5 Sportback", yil: 2018, km: 129000, yakit: "Benzin", vites: "Otomatik", kasa: "Hatchback", renk: "Siyah", fiyat: null, vitrin: false, aciklama: "Audi A5 Sport, 129.000 km'de.", ...TT("7600132860913241352") },
  { id: 8, marka: "Mercedes-Benz", model: "C 200d AMG", yil: 2016, km: 110000, yakit: "Dizel", vites: "Otomatik", kasa: "Sedan", renk: "Beyaz", fiyat: null, vitrin: false, aciklama: "AMG paket, 110.000 km'de.", ...TT("7600132213501480199") },
  { id: 9, marka: "Cupra", model: "Formentor", yil: 2025, km: null, yakit: "Benzin", vites: "Otomatik", kasa: "SUV", renk: "—", fiyat: null, vitrin: false, aciklama: "2025 Cupra Formentor'lar yeni sahiplerini bekliyor.", ...TT("7520691108670639378"), galeri: ["/media/tiktok/7542995934058237191.jpg", IG("DLU5o-TIpW5")] },
  { id: 10, marka: "Ford", model: "Mustang", yil: null, km: null, yakit: "Benzin", vites: "Otomatik", kasa: "Coupe", renk: "Kırmızı", fiyat: null, vitrin: false, aciklama: "Showroomumuzdaki Mustang'lerden biri.", ...TT("7422422767531822343"), galeri: ["/media/tiktok/7335515889904782598.jpg"] },
];

const F5 = {
  tel: "+905075572866",
  telText: "+90 507 557 28 66",
  instagram: "https://www.instagram.com/f5motorluaraclar",
  tiktok: "https://www.tiktok.com/@f5motorss",
  harita: "https://share.google/STSzgwqzMrydvqij6",

  async cars() {
    try { return (await (await fetch("/api/cars")).json()) || DEFAULT_CARS; } catch { return DEFAULT_CARS; }
  },
  auth() { return { "Content-Type": "application/json", Authorization: "Bearer " + (sessionStorage.f5 || "") }; },
  async saveCars(list) { await fetch("/api/cars", { method: "PUT", headers: this.auth(), body: JSON.stringify(list) }); },
  async stats() { const r = await fetch("/api/stats", { headers: this.auth() }); if (!r.ok) throw 0; return r.json(); },
  today() { return new Date().toISOString().slice(0, 10); },
  // tip: "ziyaret" | "arac:<id>" | "vade" | "ara" | "whatsapp"
  track(tip) {
    fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ tip }), keepalive: true }).catch(() => {});
  },
  slug: c => `/arac/${c.id}-${(c.marka + " " + c.model).toLowerCase().replace(/[çğıöşü]/g, ch => "cgiosu"["çğıöşü".indexOf(ch)]).replace(/[^a-z0-9]+/g, "-").replace(/-$/, "")}`,
  photos: c => [c.img, ...(c.galeri || [])].filter(Boolean),
  title: c => [c.yil, c.marka, c.model].filter(Boolean).join(" "),
  async talep(data) { const r = await fetch("/api/talep", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }); return r.ok; },
  // favoriler & karşılaştırma (tarayıcıda)
  list(k) { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } },
  toggle(k, id, max = 99) { let l = this.list(k); l = l.includes(id) ? l.filter(x => x !== id) : [...l, id].slice(-max); localStorage.setItem(k, JSON.stringify(l)); return l.includes(id); },
  // sıkıştırılmış fotoğraf (data URL)
  shrink(file, max = 1280) { return new Promise(r => { const img = new Image(); img.onload = () => { const s = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement("canvas"); c.width = img.width * s; c.height = img.height * s; c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); r(c.toDataURL("image/jpeg", .8)); }; img.src = URL.createObjectURL(file); }); },
  tl: n => n == null ? "Fiyat için arayın" : new Intl.NumberFormat("tr-TR").format(Math.round(n)) + " ₺",
};
