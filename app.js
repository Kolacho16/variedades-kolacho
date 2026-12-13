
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

  const catalogArt = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300">
      <defs>
        <linearGradient id="cb" x2="1" y2="1"><stop stop-color="#172cff"/><stop offset="1" stop-color="#a900ff"/></linearGradient>
        <linearGradient id="bag" x2="1" y2="1"><stop stop-color="#ffed4a"/><stop offset="1" stop-color="#ff7a00"/></linearGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <rect width="480" height="300" rx="28" fill="url(#cb)"/>
      <path d="M0 235L95 180l58 30 90-90 80 70 90-80 67 45v145H0z" fill="#10134d" opacity=".65"/>
      <g fill="#fff36b" filter="url(#glow)"><path d="M60 32l10 23 25 3-19 17 5 25-21-13-22 13 5-25-19-17 25-3z"/><path d="M398 28l8 18 20 2-15 14 4 20-17-10-17 10 4-20-15-14 20-2z"/></g>
      <g transform="translate(150 30)">
        <path d="M40 78q0-60 65-60t65 60v28H40z" fill="#16152f" stroke="#fff" stroke-width="7"/>
        <path d="M35 65q65-38 139 0l-7 20H42z" fill="#ffdc2e" stroke="#14142c" stroke-width="6"/>
        <circle cx="105" cy="116" r="62" fill="#ffd0a0" stroke="#17142e" stroke-width="7"/>
        <path d="M54 102q10-45 51-45 41 0 52 45-25-16-51-16t-52 16" fill="#17142e"/>
        <path d="M72 113q12-12 24 0M117 113q12-12 24 0" fill="none" stroke="#17142e" stroke-width="7" stroke-linecap="round"/>
        <path d="M87 142q19 22 39 0" fill="none" stroke="#d52b58" stroke-width="7" stroke-linecap="round"/>
        <path d="M43 181q62-37 124 0l19 91H24z" fill="#ff3d91" stroke="#fff" stroke-width="7"/>
        <path d="M67 184l38 27 38-27" fill="none" stroke="#ffe74c" stroke-width="8"/>
        <path d="M35 202L0 244l42 23 42-48M175 202l38 42-40 23-42-48" fill="#ffd0a0" stroke="#17142e" stroke-width="7" stroke-linejoin="round"/>
        <path d="M-7 235h55l-6 57h-43z" fill="#00d8ff" stroke="#fff" stroke-width="5"/>
        <path d="M168 235h55l-6 57h-43z" fill="url(#bag)" stroke="#fff" stroke-width="5"/>
        <path d="M7 235q0-20 18-20t18 20M182 235q0-20 18-20t18 20" fill="none" stroke="#fff" stroke-width="5"/>
      </g>
      <g transform="translate(20 195) rotate(-12)"><path d="M0 0h75l-9 54H9z" fill="#ffdb29" stroke="#fff" stroke-width="5"/><text x="37" y="35" font-size="22" text-anchor="middle" font-weight="900" fill="#18143c">SALE!</text></g>
      <text x="240" y="292" font-family="Arial,sans-serif" font-size="24" text-anchor="middle" font-weight="1000" fill="#fff36b" stroke="#19113e" stroke-width="2">¡TODO LO QUE BUSCAS!</text>
    </svg>`);
  const streamingArt = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300">
      <defs><linearGradient id="sb" x2="1" y2="1"><stop stop-color="#5100a8"/><stop offset=".55" stop-color="#092c88"/><stop offset="1" stop-color="#07132f"/></linearGradient><filter id="sg"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
      <rect width="480" height="300" rx="28" fill="url(#sb)"/>
      <g fill="#fff36b" filter="url(#sg)"><path d="M40 24l8 18 20 2-15 14 4 20-17-10-17 10 4-20L12 44l20-2z"/><path d="M430 30l7 15 17 2-13 12 3 17-14-9-15 9 3-17-13-12 17-2z"/></g>
      <g transform="translate(15 72)">
        <rect x="0" y="0" width="105" height="44" rx="10" fill="#e50914"/><text x="52" y="29" text-anchor="middle" font-size="19" font-weight="900" fill="#fff">NETFLIX</text>
        <rect x="122" y="0" width="105" height="44" rx="10" fill="#fff"/><text x="174" y="29" text-anchor="middle" font-size="19" font-weight="900" fill="#129bd7">prime</text>
        <rect x="244" y="0" width="105" height="44" rx="10" fill="#071b58"/><text x="296" y="29" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">Disney+</text>
        <rect x="55" y="54" width="112" height="42" rx="10" fill="#fff"/><text x="111" y="82" text-anchor="middle" font-size="18" font-weight="900" fill="#e50914">▶ YouTube</text>
        <rect x="185" y="54" width="112" height="42" rx="10" fill="#17142e" stroke="#8d6aff" stroke-width="3"/><text x="241" y="82" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">MAX</text>
      </g>
      <g transform="translate(315 145)">
        <path d="M15 34q0-58 63-58t63 58v23H15z" fill="#10152c" stroke="#00d9ff" stroke-width="8"/>
        <circle cx="78" cy="69" r="57" fill="#ffd0a0" stroke="#fff" stroke-width="6"/>
        <path d="M30 61q10-42 48-42t49 42q-25-15-49-15T30 61" fill="#251b33"/>
        <rect x="34" y="60" width="37" height="23" rx="10" fill="#111" stroke="#00d9ff" stroke-width="4"/><rect x="84" y="60" width="37" height="23" rx="10" fill="#111" stroke="#00d9ff" stroke-width="4"/><path d="M71 70h13" stroke="#111" stroke-width="5"/>
        <path d="M59 99q20 20 40 0" fill="none" stroke="#d52b58" stroke-width="7" stroke-linecap="round"/>
        <path d="M16 128q62-35 124 0l18 72H0z" fill="#15152f" stroke="#fff" stroke-width="6"/>
        <path d="M32 141h92l-9 62H41z" fill="#e9e9e9" stroke="#c9d3ff" stroke-width="4"/>
        <path d="M39 141q4-36 39-36t39 36" fill="none" stroke="#fff" stroke-width="8"/>
        <g fill="#fff1b0"><circle cx="54" cy="133" r="8"/><circle cx="72" cy="125" r="9"/><circle cx="91" cy="132" r="8"/><circle cx="108" cy="124" r="8"/></g>
      </g>
      <text x="170" y="272" font-family="Arial,sans-serif" font-size="26" text-anchor="middle" font-weight="1000" fill="#fff36b" stroke="#1a1240" stroke-width="2">¡MARATÓN ACTIVADO!</text>
      <path d="M40 218l30-18 30 18-30 18z" fill="#ff4f9a" stroke="#fff" stroke-width="4"/><path d="M70 200v36" stroke="#fff" stroke-width="4"/>
    </svg>`);
  nav.innerHTML = `
    <style>
      #kolachoNavigation .kolacho-menu {
        display:grid;
        grid-template-columns:repeat(2,minmax(0,1fr));
        gap:14px;
        margin:22px 0;
      }

      #kolachoNavigation .kolacho-card {
        min-width:0;
        padding:9px;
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

      @keyframes kolachoComicFloat {
        0%,100% { transform:translateY(0) rotate(-1deg); }
        50% { transform:translateY(-5px) rotate(1deg); }
      }

      #kolachoNavigation .kolacho-card.catalogo img,
      #kolachoNavigation .kolacho-card.streaming img {
        animation:kolachoComicFloat 2.8s ease-in-out infinite;
      }

      #kolachoNavigation .kolacho-card.catalogo,
      #kolachoNavigation .kolacho-card.streaming {
        position:relative;
      }

      #kolachoNavigation .kolacho-card.catalogo:after,
      #kolachoNavigation .kolacho-card.streaming:after {
        content:"✦ ¡WOW!";
        display:block;
        color:#fff36a;
        font-size:10px;
        font-weight:1000;
        letter-spacing:1px;
        text-shadow:2px 2px 0 #17152e;
        transform:rotate(-3deg);
      }

      #kolachoNavigation .kolacho-card img {
        width:100%;
        height:190px;
        object-fit:cover;
        object-position:center top;
        background:#10163d;
        border-radius:11px;
        display:block;
        margin-bottom:8px;
        border:1px solid #ffffff40;
      }

      #kolachoNavigation .kolacho-card.recargas {
        grid-column:1 / -1;
      }

      #kolachoNavigation .kolacho-card.recargas img {
        height:150px;
        object-fit:contain;
        object-position:center top;
        background:#080d25;
        border:2px solid #ffe23d;
        animation:sakuraHero 1.8s ease-in-out infinite;
        filter:drop-shadow(0 0 8px #ffcf26);
      }

      @keyframes sakuraHero {
        0%,100% { transform:translateY(0) scale(1); filter:drop-shadow(0 0 5px #ffcf26); }
        50% { transform:translateY(-5px) scale(1.035); filter:drop-shadow(0 0 13px #ff4d9a); }
      }

      #kolachoNavigation .kolacho-card.recargas .freefire-label {
        display:block;
        margin:1px auto 7px;
        padding:5px 3px;
        border-radius:8px;
        background:linear-gradient(90deg,#ff8a00,#ffdf32,#ff3d68);
        color:#17102c;
        font-size:clamp(12px,3vw,16px);
        font-weight:1000;
        letter-spacing:1.5px;
        text-shadow:0 1px #fff8;
        box-shadow:0 0 12px #ffb52c99;
        animation:freeFirePulse 1.5s ease-in-out infinite;
      }

      @keyframes freeFirePulse {
        0%,100% { transform:scale(1); }
        50% { transform:scale(1.045); }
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

      @media(max-width:600px) {
        #kolachoNavigation .kolacho-card.catalogo img,
        #kolachoNavigation .kolacho-card.streaming img {
          height:160px;
        }
        #kolachoNavigation .kolacho-card.recargas img {
          height:145px;
        }
      }
    </style>

    <div class="kolacho-menu">
      <button class="kolacho-card catalogo" data-section="catalogo">
        <img class="comic-art" src="${catalogArt}" alt="Ilustración cómica de catálogo de Variedades Kolacho">
        <span>🛍️ CATÁLOGO</span>
      </button>

      <button class="kolacho-card streaming" data-section="streaming">
        <img class="comic-art" src="${streamingArt}" alt="Logos de Netflix, Prime Video, Disney Plus, YouTube y Max">
        <span>📺 SERVICIOS DE STREAMING</span>
      </button>

      <button class="kolacho-card recargas" data-section="recargas">
        <span class="freefire-label">🔥 FREE FIRE 🔥</span>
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
