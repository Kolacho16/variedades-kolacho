
"use strict";

const WA = "573154781376";

const initial = [
  {
    id: 1,
    name: "Cargador tipo C",
    price: 26000,
    category: "Accesorios",
    image: ""
  },
  {
    id: 2,
    name: "Netflix",
    price: 18000,
    category: "Netflix",
    image: "netflix.jpg.webp"
  },
  {
    id: 3,
    name: "Disney+",
    price: 16000,
    category: "Disney+",
    image: "https://cdn.simpleicons.org/disneyplus/113CCF"
  },
  {
    id: 4,
    name: "Prime Video",
    price: 9000,
    category: "Prime Video",
    image: "https://cdn.simpleicons.org/primevideo/00A8E1"
  },
  {
    id: 5,
    name: "Spotify",
    price: 12000,
    category: "Spotify",
    image: "https://cdn.simpleicons.org/spotify/1DB954"
  },
  {
    id: 6,
    name: "HBO Max",
    price: 9000,
    category: "HBO Max",
    image: "https://cdn.simpleicons.org/hbomax/5822B4"
  }
];

function loadProducts() {
  try {
    const saved = JSON.parse(localStorage.getItem("vk_products"));

    if (!Array.isArray(saved)) return initial;

    const combined = [...initial];

    saved.forEach(p => {
      const index = combined.findIndex(x =>
        x.name.toLowerCase() === String(p.name).toLowerCase() &&
        x.category === p.category
      );

      if (index >= 0) {
        combined[index] = p;
      } else {
        combined.push(p);
      }
    });

    return combined;
  } catch (_) {
    return initial;
  }
}

let products = loadProducts();
let cart = [];

const money = n =>
  "$" + Number(n || 0).toLocaleString("es-CO") + " COP";

const save = () =>
  localStorage.setItem("vk_products", JSON.stringify(products));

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
        const image = safeImage(p.image || "");

        return `<article class="product">
          ${image
            ? `<img src="${image}" alt="${escapeHtml(p.name)}" loading="lazy">`
            : `<div class="placeholder" aria-hidden="true">🛍️</div>`}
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

  byId("adminList").innerHTML = products.map(p =>
    `<div class="admin-row">
      <span>${escapeHtml(p.name)} · ${money(p.price)}</span>
      <button class="delete" type="button" data-delete="${Number(p.id)}">
        Eliminar
      </button>
    </div>`
  ).join("") || `<p class="hint">Todavía no has agregado productos.</p>`;

  byId("cartCount").textContent =
    cart.reduce((sum, item) => sum + item.qty, 0);
}

function renderCart() {
  const lines = cart.map(item => {
    const p = products.find(product => product.id === item.id);

    return p
      ? `<div class="cart-line">
          <span>${escapeHtml(p.name)} × ${item.qty}</span>
          <strong>${money(p.price * item.qty)}</strong>
        </div>`
      : "";
  }).join("");

  byId("cartItems").innerHTML =
    lines || "<p>Tu carrito está vacío.</p>";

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

byId("adminList").addEventListener("click", event => {
  const button = event.target.closest("[data-delete]");
  if (!button) return;

  const id = Number(button.dataset.delete);

  products = products.filter(p => p.id !== id);
  cart = cart.filter(x => x.id !== id);

  save();
  render();
});

byId("productForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = byId("productName").value.trim();
  const price = Number(byId("productPrice").value);

  if (!name || !Number.isFinite(price) || price < 0) return;

  products.push({
    id: Date.now(),
    name,
    price,
    category: byId("productCategory").value,
    image: byId("productImage").value.trim()
  });

  save();
  event.target.reset();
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
  if (event.target === modal) {
    modal.classList.add("hidden");
  }
});

byId("sendOrder").addEventListener("click", () => {
  if (!cart.length) return;

  const lines = cart.map(item => {
    const p = products.find(product => product.id === item.id);

    return p
      ? `- ${p.name} x${item.qty}: ${money(p.price * item.qty)}`
      : "";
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

render();
