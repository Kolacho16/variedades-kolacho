
"use strict";

const WA = "573154781376";

const SUPABASE_URL = "https://eflveqrxhrwvpnflzvnf.supabase.co";
const SUPABASE_KEY = "sb_publishable_2xHvnKnYTBpBgstZs-vfcQ_YsAiqP1P";

const initial = [
  { id: 1, name: "Cargador tipo C", price: 26000, category: "Accesorios", image: "" },
  { id: 2, name: "Netflix", price: 18000, category: "Streaming", image: "netflix.jpg.webp" },
  { id: 3, name: "Disney+", price: 16000, category: "Streaming", image: "https://cdn.simpleicons.org/disneyplus/113CCF" },
  { id: 4, name: "Prime Video", price: 9000, category: "Streaming", image: "https://cdn.simpleicons.org/primevideo/00A8E1" },
  { id: 5, name: "Spotify", price: 12000, category: "Streaming", image: "https://cdn.simpleicons.org/spotify/1DB954" },
  { id: 6, name: "HBO Max", price: 9000, category: "Streaming", image: "https://cdn.simpleicons.org/hbomax/5822B4" },
  { id: 7, name: "Paramount+", price: 12000, category: "Streaming", image: "https://cdn.simpleicons.org/paramountplus/0064FF" }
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
let activeSection = "catalogo";

const money = n =>
  "$" + Number(n || 0).toLocaleString("es-CO") + " COP";

const byId = id => document.getElementById(id);

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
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

function isStreaming(product) {
  const name = String(product.name || "").toLowerCase();

  return product.category === "Streaming" ||
    ["netflix", "disney+", "disney plus", "prime video",
     "spotify", "hbo max", "paramount+"].includes(name);
}

function ensureNavigation() {
  let nav = byId("kolachoNavigation");

  if (!nav) {
    nav = document.createElement("section");
    nav.id = "kolachoNavigation";

    const productsContainer = byId("products");

    productsContainer.parentElement.insertBefore(
      nav,
      productsContainer
    );
  }

  nav.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:18px 0;">
      <button data-section="catalogo"
        style="padding:14px 4px;border:0;border-radius:12px;background:#172b49;color:white;font-weight:bold;">
        🛍️ CATÁLOGO
      </button>

      <button data-section="streaming"
        style="padding:14px 4px;border:0;border-radius:12px;background:#5822B4;color:white;font-weight:bold;">
        📺 STREAMING
      </button>

      <button data-section="recargas"
        style="padding:14px 4px;border:0;border-radius:12px;background:#16a34a;color:white;font-weight:bold;">
        🔥 RECARGAS
      </button>
    </div>
    <h2 id="sectionTitle" style="text-align:center;margin:18px 0;"></h2>
  `;

  nav.addEventListener("click", event => {
    const button = event.target.closest("[data-section]");
    if (!button) return;

    activeSection = button.dataset.section;
    render();
  });
}

function getVisibleProducts() {
  const query = (byId("search")?.value || "")
    .trim()
    .toLocaleLowerCase("es");

  const category = byId("category")?.value || "";

  return products.filter(product => {
    const streaming = isStreaming(product);

    if (activeSection === "streaming" && !streaming) return false;
    if (activeSection === "catalogo" && streaming) return false;
    if (activeSection === "recargas") return false;

    const matchesSearch =
      String(product.name).toLocaleLowerCase("es").includes(query);

    const matchesCategory =
      !category ||
      activeSection !== "catalogo" ||
      product.category === category;

    return matchesSearch && matchesCategory;
  });
}

function render() {
  const productsContainer = byId("products");
  if (!productsContainer) return;

  const search = byId("search");
  const category = byId("category");
  const total = byId("productTotal");

  if (search) {
    search.style.display =
      activeSection === "recargas" ? "none" : "";
  }

  if (category) {
    category.style.display =
      activeSection === "recargas" || activeSection === "streaming"
        ? "none"
        : "";
  }

  const title = byId("sectionTitle");

  if (title) {
    title.textContent = {
      catalogo: "🛍️ Nuestro catálogo",
      streaming: "📺 Servicios de streaming",
      recargas: "🔥 Recargas Free Fire"
    }[activeSection];
  }

  const freeFireSection = byId("freeFireSection");

  if (freeFireSection) {
    freeFireSection.style.display =
      activeSection === "recargas" ? "block" : "none";
  }

  if (activeSection === "recargas") {
    productsContainer.innerHTML = "";
    if (total) total.textContent = "Recargas disponibles";
    return;
  }

  const shown = getVisibleProducts();

  if (total) {
    total.textContent =
      `${shown.length} ${shown.length === 1 ? "producto" : "productos"}`;
  }

  productsContainer.innerHTML = shown.length
    ? shown.map(product => {
        const img = safeImage(product.image);

        return `
          <article class="product">
            ${
              img
                ? `<img src="${img}" alt="${escapeHtml(product.name)}" loading="lazy">`
                : `<div class="placeholder">🛍️</div>`
            }

            <div class="product-body">
              <span class="tag">${escapeHtml(product.category)}</span>
              <h3>${escapeHtml(product.name)}</h3>
              <div class="price">${money(product.price)}</div>

              <button class="add" type="button"
                data-add="${Number(product.id)}">
                Agregar al carrito
              </button>
            </div>
          </article>
        `;
      }).join("")
    : `<p class="empty">No encontramos productos en esta sección.</p>`;
}

function renderCart() {
  const cartItems = byId("cartItems");
  const cartTotal = byId("cartTotal");

  if (!cartItems || !cartTotal) return;

  cartItems.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);

    return product ? `
      <div class="cart-line">
        <span>${escapeHtml(product.name)} × ${item.qty}</span>
        <strong>${money(product.price * item.qty)}</strong>
      </div>
    ` : "";
  }).join("") || "<p>Tu carrito está vacío.</p>";

  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);

  cartTotal.textContent = money(total);
}

function renderFreeFire() {
  let section = byId("freeFireSection");

  if (!section) {
    section = document.createElement("section");
    section.id = "freeFireSection";

    const productsContainer = byId("products");
    productsContainer.parentElement.insertBefore(
      section,
      productsContainer
    );
  }

  section.innerHTML = `
    <div style="margin-top:15px;">
      <img src="diamantes-freefire.png.png"
        alt="Recargas Free Fire"
        style="width:100%;border-radius:12px;">

      <h2>💎 Catálogo de diamantes</h2>

      ${freeFirePackages.map(product => `
        <div style="background:#172b49;color:white;padding:15px;margin:10px 0;border-radius:12px;">
          <h3>${product.name}</h3>

          <p style="font-size:21px;color:#ffd166;font-weight:bold;">
            ${money(product.price)}
          </p>

          <button type="button"
            data-freefire="${product.id}"
            style="width:100%;padding:12px;background:#16a34a;color:white;border:0;border-radius:8px;font-weight:bold;">
            Pedir por WhatsApp
          </button>
        </div>
      `).join("")}
    </div>
  `;

  section.addEventListener("click", event => {
    const button = event.target.closest("[data-freefire]");
    if (!button) return;

    const product = freeFirePackages.find(
      p => p.id === Number(button.dataset.freefire)
    );

    if (!product) return;

    const message =
      `Hola, quiero una recarga Free Fire de ${product.name} por ${money(product.price)}. Mi nombre es:`;

    window.open(
      `https://wa.me/${WA}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  });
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

    if (!response.ok) {
      throw new Error("Error " + response.status);
    }

    const remoteProducts = await response.json();

    // Conserva los productos iniciales y agrega los de Supabase.
    const combined = [...initial];

    remoteProducts.forEach(remote => {
      const product = {
        id: Number(remote.id),
        name: remote.name,
        price: Number(remote.price),
        category: remote.category || "Otros",
        image: remote.image || ""
      };

      const existingIndex = combined.findIndex(
        item =>
          item.name.toLowerCase() === product.name.toLowerCase()
      );

      if (existingIndex >= 0) {
        combined[existingIndex] = product;
      } else {
        combined.push(product);
      }
    });

    products = combined;
    render();

  } catch (error) {
    console.error("Error sincronizando productos:", error);
  }
}

function initializeStore() {
  const productsContainer = byId("products");

  if (!productsContainer) {
    console.error("No se encontró el catálogo de productos.");
    return;
  }

  ensureNavigation();
  renderFreeFire();

  productsContainer.addEventListener("click", event => {
    const button = event.target.closest("[data-add]");
    if (!button) return;

    const id = Number(button.dataset.add);
    const product = products.find(p => p.id === id);

    if (!product) return;

    const item = cart.find(p => p.id === id);

    if (item) {
      item.qty++;
    } else {
      cart.push({ id, qty: 1 });
    }

    const count = byId("cartCount");

    if (count) {
      count.textContent = cart.reduce(
        (sum, p) => sum + p.qty,
        0
      );
    }

    render();
  });

  ["search", "category"].forEach(id => {
    const element = byId(id);

    if (element) {
      element.addEventListener("input", render);
      element.addEventListener("change", render);
    }
  });

  const modal = byId("cartModal");

  byId("cartButton")?.addEventListener("click", () => {
    renderCart();
    modal?.classList.remove("hidden");
  });

  byId("closeCart")?.addEventListener("click", () => {
    modal?.classList.add("hidden");
  });

  modal?.addEventListener("click", event => {
    if (event.target === modal) {
      modal.classList.add("hidden");
    }
  });

  byId("sendOrder")?.addEventListener("click", () => {
    if (!cart.length) return;

    const lines = cart.map(item => {
      const product = products.find(p => p.id === item.id);

      return product
        ? `- ${product.name} x${item.qty}: ${money(product.price * item.qty)}`
        : "";
    }).filter(Boolean);

    const total = cart.reduce((sum, item) => {
      const product = products.find(p => p.id === item.id);

      return sum +
        (product ? product.price * item.qty : 0);
    }, 0);

    const message =
      `Hola, quiero hacer este pedido en Variedades KOLACHO:\n` +
      `${lines.join("\n")}\n` +
      `Total: ${money(total)}\nMi nombre es:`;

    window.open(
      `https://wa.me/${WA}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  });

  render();
  syncProductsFromSupabase();
}

initializeStore();
