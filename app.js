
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
    <style>
      #kolachoNavigation .kolacho-menu {
        display:grid;
        grid-template-columns:repeat(3,minmax(0,1fr));
        gap:10px;
        margin:18px 0;
      }

      #kolachoNavigation .kolacho-card {
        min-width:0;
        padding:7px;
        border:2px solid #3156a5;
        border-radius:16px;
        color:#fff;
        font-weight:900;
        cursor:pointer;
        overflow:hidden;
        background:#101b3a;
        box-shadow:0 0 12px #087bff66, inset 0 0 12px #ffffff0d;
        transition:transform .18s ease, box-shadow .18s ease;
      }

      #kolachoNavigation .kolacho-card img {
        width:100%;
        height:112px;
        object-fit:contain;
        object-position:center top;
        background:#10163d;
        border-radius:11px;
        display:block;
        margin-bottom:8px;
        border:1px solid #ffffff40;
      }

      #kolachoNavigation .kolacho-card.recargas img {
        height:140px;
        object-fit:contain;
        object-position:center top;
        background:#080d25;
      }

      #kolachoNavigation .kolacho-card span {
        display:block;
        font-size:clamp(10px,2.7vw,14px);
        line-height:1.25;
        color:#ffd21f;
        text-shadow:0 1px 5px #000;
      }

      #kolachoNavigation .kolacho-card.catalogo {
        background:linear-gradient(145deg,#0754c9,#101b3a);
        border-color:#168cff;
      }

      #kolachoNavigation .kolacho-card.streaming {
        background:linear-gradient(145deg,#6120b7,#101b3a);
        border-color:#bd43ff;
      }

      #kolachoNavigation .kolacho-card.recargas {
        background:linear-gradient(145deg,#087d37,#101b3a);
        border-color:#25e66d;
      }

      #kolachoNavigation .kolacho-card:hover,
      #kolachoNavigation .kolacho-card:focus-visible {
        transform:translateY(-2px);
        box-shadow:0 0 18px #9b28ff88, 0 0 10px #087bff88;
        outline:none;
      }

      #kolachoNavigation .kolacho-card:active {
        transform:scale(.97);
      }

      #kolachoNavigation #sectionTitle {
        text-align:center;
        margin:18px 0;
      }

      @media(max-width:380px) {
        #kolachoNavigation .kolacho-card img {
          height:72px;
        }
      }
    </style>

    <div class="kolacho-menu">
      <button class="kolacho-card catalogo" data-section="catalogo">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 240'%3E%3Cdefs%3E%3ClinearGradient id='g' x2='1' y2='1'%3E%3Cstop stop-color='%23ffdc37'/%3E%3Cstop offset='1' stop-color='%23ff7a18'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='240' rx='28' fill='%2310163d'/%3E%3Ccircle cx='200' cy='112' r='88' fill='url(%23g)'/%3E%3Cpath d='M120 90h160l-15 105H135z' fill='%230b55c8' stroke='white' stroke-width='7'/%3E%3Cpath d='M155 92q0-58 45-58t45 58' fill='none' stroke='white' stroke-width='10'/%3E%3Ccircle cx='175' cy='132' r='9' fill='white'/%3E%3Ccircle cx='225' cy='132' r='9' fill='white'/%3E%3Cpath d='M178 158q22 22 44 0' fill='none' stroke='%23fff' stroke-width='8' stroke-linecap='round'/%3E%3Cpath d='M80 40l12 22 24 4-18 17 4 24-22-12-22 12 4-24-18-17 24-4z' fill='%23fff36a'/%3E%3Ctext x='200' y='224' text-anchor='middle' font-size='22' font-weight='bold' fill='white'%3EKOLACHO%3C/text%3E%3C/svg%3E"
          alt="Catálogo de productos">
        <span>🛍️ CATÁLOGO</span>
      </button>

      <button class="kolacho-card streaming" data-section="streaming">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 240'%3E%3Crect width='400' height='240' rx='28' fill='%2310163d'/%3E%3Ccircle cx='200' cy='115' r='91' fill='%239b28ff'/%3E%3Cpath d='M130 85h140l-12 112H142z' fill='%23f5f5ff' stroke='%23ffd21f' stroke-width='7'/%3E%3Cpath d='M130 105h140M136 135h128M140 165h120' stroke='%23e84172' stroke-width='8'/%3E%3Cpath d='M137 85q-15-25 5-39 12-24 30-4 16-28 33-4 20-23 34 4 24-10 26 17 18 8 5 26' fill='%23fff5a8' stroke='%23ffcf35' stroke-width='6'/%3E%3Cpath d='M118 91q-30-30-38 7v37q8 25 30 9M282 91q30-30 38 7v37q-8 25-30 9' fill='none' stroke='%2300d9ff' stroke-width='13'/%3E%3Ccircle cx='178' cy='130' r='8' fill='%2310163d'/%3E%3Ccircle cx='222' cy='130' r='8' fill='%2310163d'/%3E%3Cpath d='M180 153q20 18 40 0' fill='none' stroke='%2310163d' stroke-width='7' stroke-linecap='round'/%3E%3Ctext x='200' y='224' text-anchor='middle' font-size='22' font-weight='bold' fill='white'%3ESTREAMING%3C/text%3E%3C/svg%3E"
          alt="Servicios de entretenimiento">
        <span>📺 SERVICIOS DE STREAMING</span>
      </button>

      <button class="kolacho-card recargas" data-section="recargas">
        <img src="https://i.pinimg.com/736x/90/08/d9/9008d98d33b4d9481f4bdb76be1e0da7.jpg"
          alt="Skin masculina Sakura de Free Fire">
        <span>💎 RECARGAS FREE FIRE</span>
      </button>
    </div>

    <h2 id="sectionTitle"></h2>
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
    if (activeSection === "catalogo" && (streaming || product.category === "Free Fire")) return false;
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
      recargas: "💎 Recargas Free Fire"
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
                🛒 Añadir al carrito
              </button>
              <button class="add" type="button"
                data-whatsapp-product="${Number(product.id)}"
                style="margin-top:8px;background:#16a34a;">
                📲 Pedir por WhatsApp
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
            data-freefire-add="${product.id}"
            style="width:100%;padding:12px;background:#087bff;color:white;border:0;border-radius:8px;font-weight:bold;margin-bottom:8px;">
            🛒 Añadir al carrito
          </button>
          <button type="button"
            data-freefire="${product.id}"
            style="width:100%;padding:12px;background:#16a34a;color:white;border:0;border-radius:8px;font-weight:bold;">
            📲 Pedir recarga por WhatsApp
          </button>
        </div>
      `).join("")}
    </div>
  `;

  section.addEventListener("click", event => {
    const addButton = event.target.closest("[data-freefire-add]");
    if (addButton) {
      const packageId = Number(addButton.dataset.freefireAdd);
      const packageProduct = freeFirePackages.find(p => p.id === packageId);
      if (!packageProduct) return;

      let cartProduct = products.find(p => p.id === packageId);
      if (!cartProduct) {
        cartProduct = {
          id: packageProduct.id,
          name: packageProduct.name + " (Free Fire)",
          price: packageProduct.price,
          category: "Free Fire",
          image: ""
        };
        products.push(cartProduct);
      }

      const existing = cart.find(p => p.id === packageId);
      if (existing) existing.qty++;
      else cart.push({ id: packageId, qty: 1 });

      const count = byId("cartCount");
      if (count) count.textContent = cart.reduce((sum, p) => sum + p.qty, 0);
      addButton.textContent = "✓ Añadido al carrito";
      renderCart();
      return;
    }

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

    const combined = initial.map(item => {
      const matching = remoteProducts.find(
        remote =>
          String(remote.name).toLowerCase() ===
          String(item.name).toLowerCase()
      );

      if (matching) {
        return {
          id: Number(matching.id),
          name: matching.name,
          price: Number(matching.price),
          category: matching.category || item.category,
          image: matching.image || item.image
        };
      }

      return {
        ...item,
        id: 10000 + Number(item.id)
      };
    });

    remoteProducts.forEach(remote => {
      const exists = combined.some(
        item =>
          String(item.name).toLowerCase() ===
          String(remote.name).toLowerCase()
      );

      if (!exists) {
        combined.push({
          id: Number(remote.id),
          name: remote.name,
          price: Number(remote.price),
          category: remote.category || "Otros",
          image: remote.image || ""
        });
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
    const whatsappButton = event.target.closest("[data-whatsapp-product]");
    if (whatsappButton) {
      const product = products.find(p => p.id === Number(whatsappButton.dataset.whatsappProduct));
      if (!product) return;
      const message = `Hola, quiero pedir ${product.name} por ${money(product.price)} en Variedades KOLACHO. Mi nombre es:`;
      window.open(`https://wa.me/${WA}?text=${encodeURIComponent(message)}`, "_blank");
      return;
    }

    const button = event.target.closest("[data-add]");
    if (!button) return;

    const id = Number(button.dataset.add);
    const product = products.find(p => p.id === id);
    if (!product) return;

    const item = cart.find(p => p.id === id);
    if (item) item.qty++;
    else cart.push({ id, qty: 1 });

    const count = byId("cartCount");
    if (count) count.textContent = cart.reduce((sum, p) => sum + p.qty, 0);

    button.textContent = "✓ Añadido al carrito";
    renderCart();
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
