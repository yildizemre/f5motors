// F5 Motors demo sunucusu — bağımlılık yok. Çalıştır: node server.js
const http = require("http"), fs = require("fs"), path = require("path"), vm = require("vm");
const PORT = process.env.PORT || 3000, DIR = __dirname, DATA = process.env.DATA_DIR || DIR, DB = path.join(DATA, "db.json"), UP = path.join(DATA, "uploads");
const PASSWORD = process.env.PANEL_PASSWORD || "f5motors";
const TOKEN = require("crypto").createHash("sha256").update("f5:" + PASSWORD).digest("hex");
fs.mkdirSync(UP, { recursive: true });

let db = fs.existsSync(DB) ? JSON.parse(fs.readFileSync(DB, "utf8")) : {};
db.cars ??= null; db.stats ??= {}; db.talepler ??= [];
const save = () => fs.writeFileSync(DB, JSON.stringify(db));
const today = () => new Date().toISOString().slice(0, 10);
const DEFAULT_CARS = vm.runInNewContext(fs.readFileSync(path.join(DIR, "data.js"), "utf8") + ";DEFAULT_CARS", { localStorage: {}, sessionStorage: {} });
const cars = () => db.cars || DEFAULT_CARS;

// Demo: geçmiş 14 gün için örnek istatistik (yalnızca ilk çalıştırmada)
if (!Object.keys(db.stats).length) {
  for (let i = 13; i >= 1; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const k = d.toISOString().slice(0, 10), z = 60 + Math.round(Math.random() * 90 + (13 - i) * 4);
    const o = { ziyaret: z, vade: Math.round(z * .18), ara: Math.round(z * .06), whatsapp: Math.round(z * .1) };
    for (let id = 1; id <= 10; id++) { o["arac:" + id] = Math.round(Math.random() * z * .35); o["wa:" + id] = Math.round(Math.random() * 4); }
    db.stats[k] = o;
  }
  save();
}

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".css": "text/css", ".json": "application/json", ".xml": "application/xml" };
const send = (res, code, data) => { res.writeHead(code, { "Content-Type": "application/json" }); res.end(JSON.stringify(data)); };
const body = req => new Promise(r => { let b = "", n = 0; req.on("data", c => { n += c.length; if (n < 25e6) b += c; }); req.on("end", () => { try { r(JSON.parse(b || "{}")); } catch { r({}); } }); });
const authed = req => req.headers.authorization === "Bearer " + TOKEN;
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const clip = (s, n = 200) => String(s ?? "").slice(0, n);

http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  const p = decodeURIComponent(url.pathname);

  if (p === "/api/track" && req.method === "POST") {
    const { tip } = await body(req);
    if (typeof tip === "string" && /^(ziyaret|vade|ara|whatsapp|arac:\d+|wa:\d+)$/.test(tip)) {
      const d = today(); db.stats[d] = db.stats[d] || {}; db.stats[d][tip] = (db.stats[d][tip] || 0) + 1; save();
    }
    return send(res, 200, { ok: true });
  }
  if (p === "/api/cars" && req.method === "GET") return send(res, 200, db.cars);
  if (p === "/api/login" && req.method === "POST") {
    const { pw } = await body(req);
    return pw === PASSWORD ? send(res, 200, { token: TOKEN }) : send(res, 401, { error: "Hatalı şifre" });
  }

  // Müşteri talepleri: takas | kredi | alarm (fiyat düşünce haber ver)
  if (p === "/api/talep" && req.method === "POST") {
    const b = await body(req);
    if (!["takas", "kredi", "alarm"].includes(b.tur) || !b.tel) return send(res, 400, { error: "Eksik bilgi" });
    const id = Date.now().toString(36);
    const fotolar = (Array.isArray(b.fotolar) ? b.fotolar.slice(0, 6) : []).map((f, i) => {
      const m = /^data:image\/(jpeg|png|webp);base64,(.+)$/.exec(f || ""); if (!m) return null;
      const name = `${id}-${i}.${m[1] === "jpeg" ? "jpg" : m[1]}`; fs.writeFileSync(path.join(UP, name), Buffer.from(m[2], "base64")); return "uploads/" + name;
    }).filter(Boolean);
    const veri = {}; for (const [k, v] of Object.entries(b.veri || {})) veri[clip(k, 40)] = clip(v);
    db.talepler.unshift({ id, tur: b.tur, ad: clip(b.ad, 80), tel: clip(b.tel, 30), aracId: b.aracId ?? null, veri, fotolar, tarih: new Date().toISOString(), durum: "yeni" });
    save(); return send(res, 200, { ok: true });
  }
  if (p === "/api/talepler" && req.method === "GET") return authed(req) ? send(res, 200, db.talepler) : send(res, 401, {});
  if (p === "/api/talepler" && req.method === "PATCH") {
    if (!authed(req)) return send(res, 401, {});
    const { id, durum } = await body(req); const t = db.talepler.find(x => x.id === id); if (t) { t.durum = clip(durum, 20); save(); }
    return send(res, 200, { ok: true });
  }
  if (p === "/api/stats" && req.method === "GET") return authed(req) ? send(res, 200, db.stats) : send(res, 401, {});
  if (p === "/api/cars" && req.method === "PUT") {
    if (!authed(req)) return send(res, 401, {});
    const list = await body(req); if (Array.isArray(list)) { db.cars = list; save(); }
    return send(res, 200, { ok: true });
  }

  // Araç sayfası: başlık ve açıklama sunucuda doldurulur (Google için). /arac/12 eski adresleri yönlendirir.
  const old = /^\/arac\/(\d+)/.exec(p);
  if (old) { res.writeHead(301, { Location: "/arac.html?id=" + old[1] }); return res.end(); }
  if (p === "/arac.html") {
    const c = cars().find(x => x.id == url.searchParams.get("id"));
    let html = fs.readFileSync(path.join(DIR, "arac.html"), "utf8");
    if (c) {
      const t = esc(`${c.yil || ""} ${c.marka} ${c.model} | F5 Motors`.trim());
      const d = esc(`${c.yil || ""} ${c.marka} ${c.model}${c.km != null ? ", " + c.km.toLocaleString("tr-TR") + " km" : ""}. ${c.aciklama || ""} F5 Motors, Beylikdüzü Autopia.`);
      html = html.replace(/<title>.*?<\/title><!--TITLE-->/, `<title>${t}</title>`).replace('name="description" content="F5 Motors, Beylikdüzü Autopia ikinci el araç."', `name="description" content="${d}"`)
        .replace('property="og:title" content="F5 Motors"', `property="og:title" content="${t}"`).replace('property="og:description" content="F5 Motors, Beylikdüzü Autopia ikinci el araç."', `property="og:description" content="${d}"`).replace('property="og:image" content="logo.png"', `property="og:image" content="${esc(c.img)}"`);
    }
    res.writeHead(200, { "Content-Type": TYPES[".html"], "Cache-Control": "no-cache" }); return res.end(html);
  }
  if (p === "/sitemap.xml") {
    const host = "http://" + req.headers.host;
    res.writeHead(200, { "Content-Type": TYPES[".xml"] });
    return res.end(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${host}/</loc></url>${cars().map(c => `<url><loc>${host}/arac.html?id=${c.id}</loc></url>`).join("")}</urlset>`);
  }

  if (p.startsWith("/uploads/")) {
    const f = path.join(UP, path.basename(p));
    if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(f).toLowerCase()] || "image/jpeg" }); return fs.createReadStream(f).pipe(res);
  }
  // statik dosyalar
  const file = path.join(DIR, p === "/" ? "index.html" : path.normalize(p).replace(/^(\.\.[\/\\])+/, ""));
  if (!file.startsWith(DIR) || /db\.json|server\.js|package\.json|\.git/.test(file) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end("Bulunamadı"); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-cache" });
  fs.createReadStream(file).pipe(res);
}).listen(PORT, () => console.log(`F5 Motors: http://localhost:${PORT}  ·  Panel: http://localhost:${PORT}/admin.html`));
