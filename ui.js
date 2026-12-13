// Ortak arayüz: ilan kartı, favori, karşılaştırma, toast
const $ = s => document.querySelector(s);
const aylik = (p, n, r) => r ? p * r / (1 - Math.pow(1 + r, -n)) : p / n;
let CARS = [];

function toast(t) {
  let el = $(".toast"); if (!el) { el = document.createElement("div"); el.className = "toast"; document.body.append(el); }
  el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("on"), 2200);
}

function priceHtml(c) {
  const drop = c.eskiFiyat && c.fiyat && c.eskiFiyat > c.fiyat;
  return `${drop ? `<span class="old">${F5.tl(c.eskiFiyat)}</span>` : ""}${F5.tl(c.fiyat)}`;
}

function cardHtml(c) {
  const fav = F5.list("f5_fav").includes(c.id), cmp = F5.list("f5_cmp").includes(c.id);
  const drop = c.eskiFiyat && c.fiyat && c.eskiFiyat > c.fiyat;
  return `
  <article class="car${c.satildi ? " sold" : ""}">
    <div class="acts">
      <button class="ic${fav ? " on" : ""}" data-fav="${c.id}" title="Favorilere ekle" aria-label="Favori">♥</button>
      <button class="ic${cmp ? " on" : ""}" data-cmp="${c.id}" title="Karşılaştır" aria-label="Karşılaştır">⇄</button>
    </div>
    <a href="${F5.slug(c)}" data-car="${c.id}">
      <div class="ph"><img loading="lazy" src="${c.img}" alt="${F5.title(c)}">${c.vitrin ? '<span class="badge">VİTRİN</span>' : ""}</div>
      <div class="bd">
        <h3>${c.marka} <small>${c.model}</small></h3>
        <div class="chips">${[c.yil, c.km != null && c.km.toLocaleString("tr-TR") + " km", c.yakit, c.vites].filter(Boolean).map(x => `<span>${x}</span>`).join("")}</div>
        <div class="ft"><div class="price">${c.satildi ? "Satıldı" : priceHtml(c)}</div>${c.satildi ? "" : drop ? `<div class="drop">▼ Fiyatı düştü</div>` : c.fiyat ? `<div class="mo">aylık <b>${F5.tl(aylik(c.fiyat * .7, 24, .0349))}</b>'den</div>` : '<div class="mo"><b>Vade imkânı</b></div>'}</div>
      </div>
    </a>
  </article>`;
}

// favori / karşılaştır butonları (tüm sayfada)
document.addEventListener("click", e => {
  const f = e.target.closest("[data-fav]"), k = e.target.closest("[data-cmp]");
  if (f) { e.preventDefault(); const on = F5.toggle("f5_fav", +f.dataset.fav); document.querySelectorAll(`[data-fav="${f.dataset.fav}"]`).forEach(b => b.classList.toggle("on", on)); toast(on ? "Favorilere eklendi ♥" : "Favorilerden çıkarıldı"); window.onFavChange?.(); }
  if (k) { e.preventDefault(); const on = F5.toggle("f5_cmp", +k.dataset.cmp, 3); document.querySelectorAll("[data-cmp]").forEach(b => b.classList.toggle("on", F5.list("f5_cmp").includes(+b.dataset.cmp))); toast(on ? "Karşılaştırmaya eklendi (en fazla 3)" : "Karşılaştırmadan çıkarıldı"); drawCompareBar(); }
});

function drawCompareBar() {
  let bar = $("#cbar");
  if (!bar) {
    bar = document.createElement("div"); bar.id = "cbar"; bar.className = "cbar"; document.body.append(bar);
    const m = document.createElement("div"); m.className = "modal"; m.id = "cmpModal"; m.innerHTML = '<div class="mbox" style="display:block;padding:2rem;overflow:auto" id="cmpBox"></div>'; document.body.append(m);
    m.onclick = e => { if (e.target === m) m.classList.remove("on"); };
  }
  const ids = F5.list("f5_cmp"), list = ids.map(id => CARS.find(c => c.id === id)).filter(Boolean);
  bar.classList.toggle("on", list.length > 0);
  bar.innerHTML = `<div style="display:flex;padding-left:10px">${list.map(c => `<img src="${c.img}" alt="">`).join("")}</div>
    <b style="font-size:.9rem">${list.length}/3 araç</b>
    <button class="btn btn-ghost" style="padding:.6rem 1rem" onclick="localStorage.removeItem('f5_cmp');drawCompareBar();document.querySelectorAll('[data-cmp]').forEach(b=>b.classList.remove('on'))">Temizle</button>
    <button class="btn btn-red" style="padding:.6rem 1.2rem" ${list.length < 2 ? "disabled style='opacity:.5;padding:.6rem 1.2rem'" : ""} onclick="openCompare()">Karşılaştır</button>`;
}

function openCompare() {
  const list = F5.list("f5_cmp").map(id => CARS.find(c => c.id === id)).filter(Boolean);
  const best = (key, fn) => { const v = list.map(c => c[key]).filter(x => x != null); return v.length > 1 ? fn(...v) : null; };
  const minF = best("fiyat", Math.min), minK = best("km", Math.min), maxY = best("yil", Math.max);
  const row = (label, f) => `<tr><th>${label}</th>${list.map(c => `<td>${f(c)}</td>`).join("")}</tr>`;
  const mark = (v, b, txt) => v != null && v === b ? `<span class="best">${txt} ✓</span>` : (txt ?? "—");
  $("#cmpBox").innerHTML = `<button class="close" onclick="$('#cmpModal').classList.remove('on')">×</button>
    <h2 style="font-size:1.6rem;font-weight:900;margin-bottom:1rem">Araç Karşılaştırma</h2>
    <div style="overflow-x:auto"><table class="ctable">
      ${row("", c => `<a href="${F5.slug(c)}"><img src="${c.img}" alt=""></a>`)}
      ${row("Araç", c => `<b>${c.marka}</b><br>${c.model}`)}
      ${row("Fiyat", c => mark(c.fiyat, minF, F5.tl(c.fiyat)))}
      ${row("Yıl", c => mark(c.yil, maxY, c.yil))}
      ${row("Kilometre", c => mark(c.km, minK, c.km != null ? c.km.toLocaleString("tr-TR") : null))}
      ${row("Yakıt", c => c.yakit)}${row("Vites", c => c.vites)}${row("Kasa", c => c.kasa)}${row("Renk", c => c.renk)}
      ${row("Boya", c => c.ekspertiz?.boya || "Sorunuz")}${row("Değişen", c => c.ekspertiz?.degisen || "Sorunuz")}${row("Tramer", c => c.ekspertiz?.tramer || "Sorunuz")}
      ${row("", c => `<a class="btn btn-red" style="padding:.6rem 1rem" href="${F5.slug(c)}">İncele</a>`)}
    </table></div>`;
  $("#cmpModal").classList.add("on");
}

async function initUI() {
  CARS = await F5.cars();
  drawCompareBar();
  addEventListener("scroll", () => $("#hdr")?.classList.toggle("solid", scrollY > 30));
  $("#burger") && ($("#burger").onclick = () => $("#menu").classList.toggle("open"));
  document.querySelectorAll(".menu a").forEach(a => a.addEventListener("click", () => $("#menu").classList.remove("open")));
  addEventListener("keydown", e => e.key === "Escape" && document.querySelectorAll(".modal.on").forEach(m => m.classList.remove("on")));
  return CARS;
}
