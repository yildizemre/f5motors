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
        <div class="meta">${[c.marka, c.kasa].filter(Boolean).join(" · ")}</div>
        <h3>${c.model}</h3>
        <div class="specs">
          <div><small>Yıl</small><b>${c.yil || "—"}</b></div>
          <div><small>Km</small><b>${c.km != null ? c.km.toLocaleString("tr-TR") : "—"}</b></div>
          <div><small>Vites</small><b>${c.vites || "—"}</b></div>
          <div><small>Yakıt</small><b>${c.yakit || "—"}</b></div>
        </div>
        <div class="ft"><div><div class="price">${c.satildi ? "Satıldı" : priceHtml(c)}</div>${c.satildi ? "" : drop ? `<div class="drop">▼ Fiyatı düştü</div>` : c.fiyat ? `<div class="mo">aylık <b>${F5.tl(aylik(c.fiyat * .7, 24, .0349))}</b>'den</div>` : '<div class="mo">Vade & takas imkânı</div>'}</div>
          <span class="btn btn-dark" style="padding:.55rem .95rem;font-size:.82rem">İncele →</span></div>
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

const ICON = {
  tel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>',
  car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14M5 17a2 2 0 1 0 4 0M5 17H3v-5l2-5h14l2 5v5h-2m-4 0a2 2 0 1 0 4 0"/><path d="M5 12h14"/></svg>'
};
function bottomBar() {
  if ($(".bbar")) return;
  const home = /index\.html$|\/$/.test(location.pathname);
  const b = document.createElement("nav"); b.className = "bbar";
  b.innerHTML = `<a class="call" href="tel:+905075572866" onclick="F5.track('ara')">${ICON.tel}Ara</a>
    <a class="wa" href="https://wa.me/905075572866" target="_blank" onclick="F5.track('whatsapp')">${ICON.wa}WhatsApp</a>
    <a href="${home ? "#ilanlar" : "index.html#ilanlar"}">${ICON.car}Araçlar</a>`;
  document.body.append(b);
}

async function initUI() {
  bottomBar();
  CARS = await F5.cars();
  drawCompareBar();
  addEventListener("scroll", () => $("#hdr")?.classList.toggle("solid", scrollY > 30));
  $("#burger") && ($("#burger").onclick = () => $("#menu").classList.toggle("open"));
  document.querySelectorAll(".menu a").forEach(a => a.addEventListener("click", () => $("#menu").classList.remove("open")));
  addEventListener("keydown", e => e.key === "Escape" && document.querySelectorAll(".modal.on").forEach(m => m.classList.remove("on")));
  return CARS;
}
