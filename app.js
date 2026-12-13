"use strict";

const WA = "573154781376";

const SUPABASE_URL = "https://eflveqrxhrwvpnflzvnf.supabase.co";
const SUPABASE_KEY = "sb_publishable_2xHvnKnYTBpBgstZs-vfcQ_YsAiqP1P";

const initial = [
  { id: 1, name: "Cargador tipo C", price: 26000, category: "Accesorios", image: "" },
  { id: 2, name: "Netflix", price: 18000, category: "Netflix", image: "netflix.jpg.webp" },
  { id: 3, name: "Disney+", price: 16000, category: "Disney+", image: "https://cdn.simpleicons.org/disneyplus/113CCF" },
  { id: 4, name: "Prime Video", price: 9000, category: "Prime Video", image: "https://cdn.simpleicons.org/primevideo/00A8E1" },
  { id: 5, name: "Spotify", price: 12000, category: "Spotify", image: "https://cdn.simpleicons.org/spotify/1DB954" },
  { id: 6, name: "HBO Max", price: 9000, category: "HBO Max", image: "https://cdn.simpleicons.org/hbomax/5822B4" }
];

const freeFirePackages = [
  { id: 101, name: "300 diamantes", price: 10000 },
  { id: 102, name: "500 diamantes", price: 17000 },
  { id: 103, name: "1.000 diamantes", price: 32000 },
  { id: 104, name: "2.000 diamantes", price: 62000 },
  { id: 105, name: "5.600 diamantes", price: 140000 }
];

let products = [...initial];
let cart = [];

const money = n =>
  "$" + Number(n || 0).toLocaleString("es-CO") + " COP";

const byId = id => document.getElementById(id);

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

function safeImage(value) {
  if (!value) return "";
  try {
    const url = new URL(value, window.location.href);
    return ["https:", "http:"].includes(url.protocol)
      ? escapeHtml(url.href)
      : "";
  } catch (_) {
    return "";
  }
}

async function syncProductsFromSupabase() {
  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/products?select=id,name,price,category,image&order=id.asc`,
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`
        }
      }
    );

    if (!response.ok) throw new Error("Error " + response.status);

    const remoteProducts = await response.json();

    if (remoteProducts.length) {
      products = remoteProducts.map(p => ({
        id: Number(p.id),
        name: p.name,
        price: Number(p.price),
        category: p.category || "Otros",
        image: p.image || ""
      }));
    }

    render();
  } catch (error) {
    console.error("Error sincronizando productos:", error);
  }
}

function renderFreeFire() {
  const section = byId("freeFireSection");
  if (!section) return;

  section.innerHTML = `
    <button id="freeFireButton" type="button"
      style="width:100%;padding:16px;background:#16a34a;color:white;border:0;border-radius:12px;font-size:18px;font-weight:bold;">
      🔥 RECARGAS FREE FIRE
    </button>
    <div id="freeFireCatalog" style="display:none;margin-top:15px;">
      <img src="diamantes-freefire.png.png" alt="Recargas Free Fire"
        style="width:100%;border-radius:12px;">
      <h2>💎 Catálogo de diamantes</h2>
      ${freeFirePackages.map(p => `
        <div style="background:#172b49;color:white;padding:15px;margin:10px 0;border-radius:12px;">
          <h3>${p.name}</h3>
          <p style="font-size:21px;color:#ffd166;font-weight:bold;">${money(p.price)}</p>
          <button type="button" data-freefire="${p.id}"
            style="width:100%;padding:12px;background:#16a34a;color:white;border:0;border-radius:8px;font-weight:bold;">
            Pedir por WhatsApp
          </button>
        </div>
      `).join("")}
    </div>
  `;

  byId("freeFireButton").addEventListener("click", () => {
    const catalog = byId("freeFireCatalog");
    catalog.style.display =
      catalog.style.display === "none" ? "block" : "none";
  });

  byId("freeFireCatalog").addEventListener("click", event => {
    const button = event.target.closest("[data-freefire]");
    if (!button) return;

    const p = freeFirePackages.find(x => x.id === Number(button.dataset.freefire));
    if (!p) return;

    const message = `Hola, quiero una recarga Free Fire de ${p.name} por ${money(p.price)}. Mi nombre es:`;

    window.open(
      `https://wa.me/${WA}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  });
}

function render() {
  const q = byId("search").value.trim().toLocaleLowerCase("es");
  const cat = byId("category").value;

  const shown = products.filter(p =>
    String(p.name).toLocaleLowerCase("es").includes(q) &&
    (!cat || p.category === cat)
  );

  byId("productTotal").textContent =
    `${shown.length} ${shown.length === 1 ? "producto" : "productos"}`;

  byId("products").innerHTML = shown.length
    ? shown.map(p => {
        const img = safeImage(p.image);
        return `
          <article class="product">
            ${img
              ? `<img src="${img}" alt="${escapeHtml(p.name)}" loading="lazy">`
              : `<div class="placeholder">🛍️</div>`}
            <div class="product-body">
              <span class="tag">${escapeHtml(p.category)}</span>
              <h3>${escapeHtml(p.name)}</h3>
              <div class="price">${money(p.price)}</div>
              <button class="add" type="button" data-add="${Number(p.id)}">
                Agregar al carrito
              </button>
            </div>
          </article>`;
      }).join("")
    : `<p class="empty">No encontramos productos con esa búsqueda.</p>`;

  byId("cartCount").textContent =
    cart.reduce((sum, item) => sum + item.qty, 0);
}

function renderCart() {
  byId("cartItems").innerHTML = cart.map(item => {
    const p = products.find(product => product.id === item.id);
    return p ? `
      <div class="cart-line">
        <span>${escapeHtml(p.name)} × ${item.qty}</span>
        <strong>${money(p.price * item.qty)}</strong>
      </div>` : "";
  }).join("") || "<p>Tu carrito está vacío.</p>";

  const total = cart.reduce((sum, item) => {
    const p = products.find(product => product.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);

  byId("cartTotal").textContent = money(total);
}

byId("products").addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (!button) return;

  const id = Number(button.dataset.add);
  const item = cart.find(x => x.id === id);

  if (item) item.qty++;
  else cart.push({ id, qty: 1 });

  render();
});

["search", "category"].forEach(id =>
  byId(id).addEventListener("input", render)
);

const modal = byId("cartModal");

byId("cartButton").addEventListener("click", () => {
  renderCart();
  modal.classList.remove("hidden");
});

byId("closeCart").addEventListener("click", () =>
  modal.classList.add("hidden")
);

modal.addEventListener("click", event => {
  if (event.target === modal) modal.classList.add("hidden");
});

byId("sendOrder").addEventListener("click", () => {
  if (!cart.length) return;

  const lines = cart.map(item => {
    const p = products.find(product => product.id === item.id);
    return p ? `- ${p.name} x${item.qty}: ${money(p.price * item.qty)}` : "";
  }).filter(Boolean);

  const total = cart.reduce((sum, item) => {
    const p = products.find(product => product.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);

  const msg =
    `Hola, quiero hacer este pedido en Variedades KOLACHO:\n${lines.join("\n")}\nTotal: ${money(total)}\nMi nombre es: `;

  window.open(
    `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`,
    "_blank",
    "noopener"
  );
});

const freeFireSection = document.createElement("section");
freeFireSection.id = "freeFireSection";
byId("products").parentElement.insertBefore(freeFireSection, byId("products"));

renderFreeFire();
render();
syncProductsFromSupabase();
