
"use strict";
// Publicación de caché 20261214-pagos5

const WA = "573154781376";

const SUPABASE_URL = "https://eflveqrxhrwvpnflzvnf.supabase.co";
const SUPABASE_KEY = "sb_publishable_2xHvnKnYTBpBgstZs-vfcQ_YsAiqP1P";

const initial = [
  { id: 1, name: "Cargador tipo C", price: 26000, category: "Accesorios", image: "" },
  { id: 2, name: "Netflix", price: 18000, category: "Streaming", image: "https://cdn.simpleicons.org/netflix/E50914" },
  { id: 3, name: "Disney+", price: 16000, category: "Streaming", image: "https://cdn.simpleicons.org/disneyplus/113CCF" },
  { id: 4, name: "Prime Video", price: 9000, category: "Streaming", image: "https://cdn.simpleicons.org/primevideo/00A8E1" },
  { id: 5, name: "Spotify", price: 12000, category: "Streaming", image: "https://cdn.simpleicons.org/spotify/1DB954" },
  { id: 6, name: "HBO Max", price: 9000, category: "Streaming", image: "https://cdn.simpleicons.org/hbomax/5822B4" },
  { id: 7, name: "Paramount+", price: 12000, category: "Streaming", image: "https://cdn.simpleicons.org/paramountplus/0064FF" },
  { id: 8, name: "Arroz Diana por libra", price: null, category: "Tienda física", image: "" },
  { id: 9, name: "Café Sello Rojo por cuarto", price: null, category: "Tienda física", image: "" },
  { id: 10, name: "Café Águila Roja por cuarto", price: null, category: "Tienda física", image: "" },
  { id: 11, name: "Azúcar por libra", price: null, category: "Tienda física", image: "" },
  { id: 12, name: "Panela de cuadro", price: null, category: "Tienda física", image: "" },
  { id: 13, name: "Panela redonda", price: null, category: "Tienda física", image: "" },
  { id: 14, name: "Trigo por libra", price: null, category: "Tienda física", image: "" },
  { id: 15, name: "Pasta Aldoria 250 gramos", price: null, category: "Tienda física", image: "" },
  { id: 16, name: "Chocolate por libra", price: null, category: "Tienda física", image: "" },
  { id: 17, name: "Chocolate por media libra", price: null, category: "Tienda física", image: "" },
  { id: 18, name: "Chocolate pastillado", price: null, category: "Tienda física", image: "" },
  { id: 19, name: "Ricostilla en cubos", price: null, category: "Tienda física", image: "" },
  { id: 20, name: "Maggi en cubos", price: null, category: "Tienda física", image: "" },
  { id: 21, name: "Sardina en lata grande", price: null, category: "Tienda física", image: "" },
  { id: 22, name: "Sardina cilíndrica pequeña", price: null, category: "Tienda física", image: "" },
  { id: 23, name: "Atún", price: null, category: "Tienda física", image: "" },
  { id: 24, name: "Pañales Winny etapa 1", price: null, category: "Tienda física", image: "" },
  { id: 25, name: "Pañales Winny etapa 2", price: null, category: "Tienda física", image: "" },
  { id: 26, name: "Pañales Winny etapa 3", price: null, category: "Tienda física", image: "" },
  { id: 27, name: "Pañales Winny etapa 4", price: null, category: "Tienda física", image: "" },
  { id: 28, name: "Pañales Winny etapa 5", price: null, category: "Tienda física", image: "" },
  { id: 29, name: "Papel Familia acolchado mega rollo", price: null, category: "Tienda física", image: "" },
  { id: 30, name: "Servilleta Favorita", price: null, category: "Tienda física", image: "" },
  { id: 31, name: "Vaso de 7 onzas", price: null, category: "Tienda física", image: "" },
  { id: 32, name: "Agua en paca", price: null, category: "Tienda física", image: "" },
  { id: 33, name: "Huevos por cubeta", price: null, category: "Tienda física", image: "" },
  { id: 34, name: "Huevos por unidad", price: null, category: "Tienda física", image: "" },
  { id: 35, name: "C doble extra fuerte", price: null, category: "Droguería", image: "" },
  { id: 36, name: "Doble acetaminofén", price: null, category: "Droguería", image: "" },
  { id: 37, name: "Doble gripa", price: null, category: "Droguería", image: "" },
  { id: 38, name: "Dicloxacilina 500 mg", price: null, category: "Droguería", image: "", requiresPrescription: true },
  { id: 39, name: "Vitapulmón", price: null, category: "Droguería", image: "" },
  { id: 40, name: "Noraver Gripa", price: null, category: "Droguería", image: "" },
  { id: 41, name: "Noraver Fastotal", price: null, category: "Droguería", image: "" },
  { id: 42, name: "Colchicina", price: null, category: "Droguería", image: "", requiresPrescription: true },
  { id: 43, name: "Movidol", price: null, category: "Droguería", image: "" },
  { id: 44, name: "Mareol", price: null, category: "Droguería", image: "" },
  { id: 45, name: "Aspirineta ácido acetilsalicílico 100 mg", price: null, category: "Droguería", image: "" },
  { id: 46, name: "Pacedol", price: null, category: "Droguería", image: "" },
  { id: 47, name: "Losartán", price: null, category: "Droguería", image: "", requiresPrescription: true },
  { id: 48, name: "Tiamina", price: null, category: "Droguería", image: "" },
  { id: 49, name: "Ciprofloxacina", price: null, category: "Droguería", image: "", requiresPrescription: true },
  { id: 50, name: "Meloxicam", price: null, category: "Droguería", image: "" },
  { id: 51, name: "Noraver pastillas para chupar", price: null, category: "Droguería", image: "" },
  { id: 52, name: "Silimarina 240 mg", price: null, category: "Droguería", image: "" },
  { id: 53, name: "Trimebutina", price: null, category: "Droguería", image: "" },
  { id: 54, name: "Lumbal", price: null, category: "Droguería", image: "" },
  { id: 55, name: "Niartertos", price: null, category: "Droguería", image: "" },
  { id: 56, name: "Aldigripa", price: null, category: "Droguería", image: "" },
  { id: 57, name: "Aldilmas", price: null, category: "Droguería", image: "" },
  { id: 58, name: "Duraflex muscular", price: null, category: "Droguería", image: "" },
  { id: 59, name: "Sinutab Plus", price: null, category: "Droguería", image: "" },
  { id: 60, name: "Dolforte", price: null, category: "Droguería", image: "" },
  { id: 61, name: "Apronax gel", price: null, category: "Droguería", image: "" },
  { id: 62, name: "Ibuflash", price: null, category: "Droguería", image: "" },
  { id: 63, name: "Suero fisiológico", price: null, category: "Droguería", image: "" },
  { id: 64, name: "Suero en sobre (papeleta)", price: null, category: "Droguería", image: "" },
  { id: 65, name: "Sildenafil", price: null, category: "Droguería", image: "", requiresPrescription: true },
  { id: 66, name: "Diclofenac retard", price: null, category: "Droguería", image: "" },
  { id: 67, name: "Metronidazol", price: null, category: "Droguería", image: "", requiresPrescription: true },
  { id: 68, name: "Cetirizina", price: null, category: "Droguería", image: "" },
  { id: 69, name: "Ioxina atorvastatina", price: null, category: "Droguería", image: "", requiresPrescription: true },
  { id: 70, name: "Furosemida", price: null, category: "Droguería", image: "", requiresPrescription: true },
  { id: 71, name: "Naproxeno", price: null, category: "Droguería", image: "" },
  { id: 72, name: "Vitamina C", price: null, category: "Droguería", image: "" },
  { id: 73, name: "Prueba de embarazo", price: null, category: "Droguería", image: "" },
  { id: 74, name: "Postday", price: null, category: "Droguería", image: "" },
  { id: 75, name: "Activa 21", price: null, category: "Droguería", image: "" },
  { id: 76, name: "Preservativos Today", price: null, category: "Droguería", image: "" },
  { id: 77, name: "Salbutamol", price: null, category: "Droguería", image: "", requiresPrescription: true },
  { id: 78, name: "Enterogermina", price: null, category: "Droguería", image: "" },
  { id: 79, name: "Esmeta", price: null, category: "Droguería", image: "" },
  { id: 80, name: "Pangetán", price: null, category: "Droguería", image: "" },
  { id: 81, name: "Diclofenaco ampollas", price: null, category: "Droguería", image: "", requiresPrescription: true },
  { id: 82, name: "Dexametasona ampollas", price: null, category: "Droguería", image: "", requiresPrescription: true },
  { id: 83, name: "Jeringa de 5 ml", price: null, category: "Droguería", image: "" },
  { id: 84, name: "Jeringa de 10 ml", price: null, category: "Droguería", image: "" },
  { id: 85, name: "Jeringa de 20 ml", price: null, category: "Droguería", image: "" },
  { id: 86, name: "Alcohol", price: null, category: "Droguería", image: "" },
  { id: 87, name: "Suero Pedialyte", price: null, category: "Droguería", image: "" },
  { id: 88, name: "Pomada Doloran", price: null, category: "Droguería", image: "" },
  { id: 89, name: "Talco Mexana", price: null, category: "Droguería", image: "" },
  { id: 90, name: "Gel Extra Fuerte", price: null, category: "Droguería", image: "" },
  { id: 91, name: "Bachué", price: null, category: "Droguería", image: "" },
  { id: 92, name: "VapoRub original", price: null, category: "Droguería", image: "" },
  { id: 93, name: "Gastron Genoprazol", price: null, category: "Droguería", image: "" },
  { id: 94, name: "Sulfato de zinc", price: null, category: "Droguería", image: "" },
  { id: 95, name: "Metronidazol niños", price: null, category: "Droguería", image: "", requiresPrescription: true },
  { id: 96, name: "Doles 1.24 acetaminofén", price: null, category: "Droguería", image: "" },
  { id: 97, name: "Alfixitren", price: null, category: "Droguería", image: "" },
  { id: 98, name: "Loratadina", price: null, category: "Droguería", image: "" },
  { id: 99, name: "Amoxicilina suspensión", price: null, category: "Droguería", image: "", requiresPrescription: true },
  { id: 100, name: "Mieltertos jarabe para niños y adultos", price: null, category: "Droguería", image: "" },
  { id: 101, name: "Raid para zancudos", price: null, category: "Droguería", image: "" }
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

function brandLogo(product) {
  const name = String(product.name || "").trim().toLowerCase();
  const logos = {
    "netflix": "https://cdn.simpleicons.org/netflix/E50914",
    "disney+": "https://cdn.simpleicons.org/disneyplus/113CCF",
    "disney plus": "https://cdn.simpleicons.org/disneyplus/113CCF",
    "prime video": "https://cdn.simpleicons.org/primevideo/00A8E1",
    "spotify": "https://cdn.simpleicons.org/spotify/1DB954",
    "hbo max": "https://cdn.simpleicons.org/hbomax/5822B4",
    "max": "https://cdn.simpleicons.org/hbomax/5822B4",
    "paramount+": "https://cdn.simpleicons.org/paramountplus/0064FF"
  };
  return logos[name] || "";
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

      #kolachoNavigation .kolacho-card.catalogo .kolacho-card-art,
      #kolachoNavigation .kolacho-card.streaming .kolacho-card-art {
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

      #kolachoNavigation .kolacho-card-art {
        width:100%;
        height:160px;
        display:block;
        margin-bottom:8px;
        border-radius:11px;
        border:1px solid #ffffff40;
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

      #kolachoNavigation .kolacho-card.operadores {
        background:linear-gradient(145deg,#075b80,#101b3a);
        border-color:#29d7ee;
      }

      #kolachoNavigation .kolacho-card.fotocopias {
        background:linear-gradient(145deg,#8a3ab8,#24113d);
        border-color:#e0a2ff;
      }

      #kolachoNavigation .kolacho-card.drogueria {\n        background:linear-gradient(145deg,#047857,#064e3b);\n        border-color:#6ee7b7;\n      }\n\n      #kolachoNavigation .kolacho-card.interrapidisimo {
        background:linear-gradient(145deg,#f3f4f6,#d1d5db);
        border-color:#111827;
        color:#111827;
      }

      #kolachoNavigation .kolacho-card.tienda-fisica {
        background:linear-gradient(145deg,#b45309,#422006);
        border-color:#fbbf24;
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
        #kolachoNavigation .kolacho-card-art {
          height:125px;
        }
      }
    </style>

    <div class="kolacho-menu">
      <button class="kolacho-card catalogo" data-section="catalogo">
        <svg class="kolacho-card-art" viewBox="0 0 600 360" role="img" aria-label="Ilustración de compras y catálogo" xmlns="http://www.w3.org/2000/svg">
          <defs><linearGradient id="catbg" x2="1" y2="1"><stop stop-color="#ffe66d"/><stop offset="1" stop-color="#ff8a00"/></linearGradient></defs>
          <rect width="600" height="360" rx="28" fill="url(#catbg)"/>
          <circle cx="485" cy="75" r="42" fill="#fff4b0" opacity=".8"/><path d="M55 285h490" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".8"/>
          <path d="M175 112h210l-20 155H195z" fill="#fff" stroke="#18244b" stroke-width="12" stroke-linejoin="round"/>
          <path d="M220 112c0-54 120-54 120 0" fill="none" stroke="#18244b" stroke-width="13" stroke-linecap="round"/>
          <path d="M220 160h120M220 194h120M220 228h80" stroke="#ff8a00" stroke-width="13" stroke-linecap="round"/>
          <path d="M85 155l38-42 38 42-38 42z" fill="#ff4b6e" stroke="#18244b" stroke-width="9"/>
          <path d="M425 205l30-34 30 34-30 34z" fill="#22d3ee" stroke="#18244b" stroke-width="9"/>
          <text x="300" y="325" text-anchor="middle" font-family="Arial,sans-serif" font-size="34" font-weight="900" fill="#18244b">¡TODO EN UN SOLO LUGAR!</text>
        </svg>
        <span>🛍️ CATÁLOGO</span>
      </button>

      <button class="kolacho-card streaming" data-section="streaming">
        <svg class="kolacho-card-art" viewBox="0 0 600 360" role="img" aria-label="Logos de Netflix, Prime Video, Disney Plus, YouTube y Max" xmlns="http://www.w3.org/2000/svg">
          <defs><linearGradient id="strbg" x2="1" y2="1"><stop stop-color="#29105f"/><stop offset="1" stop-color="#8b35d9"/></linearGradient></defs>
          <rect width="600" height="360" rx="28" fill="url(#strbg)"/>
          <g font-family="Arial,sans-serif" font-weight="900" text-anchor="middle">
            <rect x="22" y="28" width="165" height="78" rx="16" fill="#111"/><text x="104" y="81" font-size="39" fill="#e50914">NETFLIX</text>
            <rect x="217" y="28" width="165" height="78" rx="16" fill="#fff"/><text x="299" y="78" font-size="30" fill="#0877c9">prime video</text>
            <rect x="412" y="28" width="165" height="78" rx="16" fill="#101b55"/><text x="494" y="78" font-size="31" fill="#fff">Disney+</text>
            <rect x="92" y="126" width="175" height="72" rx="16" fill="#fff"/><text x="179" y="174" font-size="32" fill="#e62117">▶ YouTube</text>
            <rect x="333" y="126" width="175" height="72" rx="16" fill="#080b24"/><text x="420" y="174" font-size="48" fill="#fff">max</text>
          </g>
          <g transform="translate(260 210)"><path d="M-62 12h124l-12 105h-100z" fill="#fff1a8" stroke="#1b103d" stroke-width="9"/><path d="M-54 10q-28-54 0-62q20-34 38-6q22-40 43-4q32-18 37 20q23 18 0 52z" fill="#fff" stroke="#1b103d" stroke-width="8"/><circle cx="-20" cy="54" r="7" fill="#1b103d"/><circle cx="20" cy="54" r="7" fill="#1b103d"/><path d="M-17 76q17 17 34 0" fill="none" stroke="#1b103d" stroke-width="7" stroke-linecap="round"/><path d="M-72 27q-26 4-20 32M72 27q26 4 20 32" fill="none" stroke="#1b103d" stroke-width="9" stroke-linecap="round"/></g>
          <text x="300" y="345" text-anchor="middle" font-family="Arial,sans-serif" font-size="25" font-weight="900" fill="#fff">¡TUS PLATAFORMAS FAVORITAS!</text>
        </svg>
        <span>📺 SERVICIOS DE STREAMING</span>
      </button>

      <button class="kolacho-card operadores" data-section="operadores">
        <svg class="kolacho-card-art" viewBox="0 0 600 360" role="img" aria-label="Recargas móviles Movistar, Tigo y Claro" xmlns="http://www.w3.org/2000/svg">
          <defs><linearGradient id="opbg" x2="1" y2="1"><stop stop-color="#092c67"/><stop offset="1" stop-color="#087d9b"/></linearGradient></defs>
          <rect width="600" height="360" rx="28" fill="url(#opbg)"/>
          <g font-family="Arial,sans-serif" font-weight="900" text-anchor="middle">
            <rect x="28" y="55" width="165" height="145" rx="22" fill="#fff"/><text x="110" y="145" font-size="42" fill="#0876ce">movistar</text>
            <rect x="218" y="55" width="165" height="145" rx="22" fill="#fff"/><text x="300" y="145" font-size="48" fill="#ed1c24">tigo</text>
            <rect x="408" y="55" width="165" height="145" rx="22" fill="#fff"/><text x="490" y="145" font-size="48" fill="#da2027">claro</text>
          </g>
          <text x="300" y="275" text-anchor="middle" font-family="Arial,sans-serif" font-size="42" font-weight="900" fill="#fff">RECARGAS MÓVILES</text>
          <text x="300" y="320" text-anchor="middle" font-family="Arial,sans-serif" font-size="25" font-weight="700" fill="#c9f7ff">¡A TODOS LOS OPERADORES!</text>
        </svg>
        <span>📱 RECARGAS MOVISTAR · TIGO · CLARO</span>
      </button>

      <button class="kolacho-card recargas" data-section="recargas">
        <span class="freefire-label">🔥 FREE FIRE 🔥</span>
        <img src="https://i.pinimg.com/736x/90/08/d9/9008d98d33b4d9481f4bdb76be1e0da7.jpg"
          alt="Skin masculina Sakura de Free Fire">
        <span>💎 RECARGAS FREE FIRE</span>
      </button>

      <button class="kolacho-card tienda-fisica" data-section="tiendaFisica">
        <svg class="kolacho-card-art" viewBox="0 0 600 360" role="img" aria-label="Tienda física con estantes y productos" xmlns="http://www.w3.org/2000/svg">
          <defs><linearGradient id="shopbg" x2="1" y2="1"><stop stop-color="#fbbf24"/><stop offset="1" stop-color="#b45309"/></linearGradient></defs>
          <rect width="600" height="360" rx="28" fill="url(#shopbg)"/>
          <path d="M90 120h420v205H90z" fill="#fff7ed" stroke="#422006" stroke-width="13"/>
          <path d="M75 120l35-65h380l35 65z" fill="#7c2d12" stroke="#422006" stroke-width="12"/>
          <path d="M90 190h420M90 260h420" stroke="#422006" stroke-width="12"/>
          <g stroke="#422006" stroke-width="7"><rect x="125" y="140" width="65" height="42" rx="7" fill="#38bdf8"/><rect x="210" y="135" width="60" height="48" rx="7" fill="#f472b6"/><rect x="292" y="145" width="70" height="38" rx="7" fill="#a3e635"/><rect x="390" y="137" width="75" height="46" rx="7" fill="#c084fc"/><rect x="130" y="207" width="80" height="43" rx="7" fill="#fb923c"/><rect x="235" y="202" width="68" height="48" rx="7" fill="#60a5fa"/><rect x="330" y="205" width="75" height="45" rx="7" fill="#facc15"/><rect x="425" y="202" width="55" height="48" rx="7" fill="#4ade80"/></g>
          <text x="300" y="310" text-anchor="middle" font-family="Arial,sans-serif" font-size="35" font-weight="900" fill="#422006">PRODUCTOS DE TU LOCAL</text>
        </svg>
        <span>🏪 TIENDA FÍSICA</span>
        <span style="color:#fff;font-size:11px;">PRODUCTOS DEL LOCAL</span>
      </button>

      <button class="kolacho-card drogueria" data-section="drogueria">
        <svg class="kolacho-card-art" viewBox="0 0 600 360" role="img" aria-label="Droguería con símbolo de farmacia y productos" xmlns="http://www.w3.org/2000/svg">
          <defs><linearGradient id="drugbg" x2="1" y2="1"><stop stop-color="#34d399"/><stop offset="1" stop-color="#047857"/></linearGradient></defs>
          <rect width="600" height="360" rx="28" fill="url(#drugbg)"/>
          <rect x="75" y="65" width="450" height="245" rx="24" fill="#ecfdf5" stroke="#064e3b" stroke-width="13"/>
          <path d="M300 95v150M225 170h150" stroke="#dc2626" stroke-width="38" stroke-linecap="round"/>
          <rect x="115" y="255" width="370" height="38" rx="10" fill="#065f46"/>
          <text x="300" y="283" text-anchor="middle" font-family="Arial,sans-serif" font-size="27" font-weight="900" fill="#fff">DROGUERÍA</text>
        </svg>
        <span>💊 DROGUERÍA</span>
        <span style="color:#fff;font-size:11px;">PRODUCTOS DE DROGUERÍA</span>
      </button>
      <button class="kolacho-card interrapidisimo" data-section="interrapidisimo">
        <div class="kolacho-card-art" style="height:160px;display:flex;align-items:center;justify-content:center;background:#050505;padding:14px;box-sizing:border-box;">
          <img src="https://cdn.forbes.co/2026/06/inter1.png" alt="Logo de Inter Rapidísimo" style="width:100%;height:100%;object-fit:contain;">
        </div>
        <span>📦 INTERRAPIDÍSIMO</span>
        <span style="color:#fff;font-size:11px;">AGENCIA PUENTE CUCUANA</span>
      </button>

      <button class="kolacho-card fotocopias" data-section="fotocopias">
        <svg class="kolacho-card-art" viewBox="0 0 600 360" role="img" aria-label="Fotocopias e impresiones a color y blanco y negro" xmlns="http://www.w3.org/2000/svg">
          <defs><linearGradient id="printbg" x2="1" y2="1"><stop stop-color="#c084fc"/><stop offset="1" stop-color="#4c1d95"/></linearGradient></defs>
          <rect width="600" height="360" rx="28" fill="url(#printbg)"/>
          <rect x="185" y="38" width="230" height="110" rx="15" fill="#fff" stroke="#24113d" stroke-width="12"/>
          <rect x="125" y="125" width="350" height="165" rx="25" fill="#f3e8ff" stroke="#24113d" stroke-width="13"/>
          <rect x="205" y="210" width="190" height="110" rx="8" fill="#fff" stroke="#24113d" stroke-width="10"/>
          <path d="M230 245h140M230 270h110M230 295h125" stroke="#8b5cf6" stroke-width="10" stroke-linecap="round"/>
          <circle cx="420" cy="170" r="12" fill="#22c55e"/><circle cx="380" cy="170" r="12" fill="#facc15"/>
          <text x="300" y="350" text-anchor="middle" font-family="Arial,sans-serif" font-size="28" font-weight="900" fill="#fff">¡IMPRIME TUS DOCUMENTOS!</text>
        </svg>
        <span>📄 FOTOCOPIAS E IMPRESIONES</span>
        <span style="color:#fff;font-size:11px;">A COLOR · BLANCO Y NEGRO</span>
      </button>
    </div>

    <h2 id="sectionTitle"></h2>
  `;

  nav.addEventListener("click", event => {
    const button = event.target.closest("[data-section]");
    if (!button) return;

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        const audio = new AudioCtx();
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();
        const now = audio.currentTime;
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(660, now);
        oscillator.frequency.setValueAtTime(880, now + 0.07);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.12, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
        oscillator.connect(gain);
        gain.connect(audio.destination);
        oscillator.start(now);
        oscillator.stop(now + 0.17);
        oscillator.onended = () => audio.close();
      }
    } catch (_) {}

    activeSection = button.dataset.section;

    // Al cambiar de sección, limpiar filtros anteriores para no ocultar
    // productos de Tienda física o Droguería por una búsqueda vieja.
    const searchInput = byId("search");
    const categorySelect = byId("category");
    if (searchInput) searchInput.value = "";
    if (categorySelect) categorySelect.value = "";

    render();

    // Lleva al cliente directamente a la sección que acaba de elegir.
    const sectionTarget = activeSection === "interrapidisimo"
      ? byId("interrapidisimoSection")
      : activeSection === "recargas"
      ? byId("freeFireSection")
      : activeSection === "operadores"
        ? byId("operatorRechargeSection")
        : activeSection === "fotocopias"
          ? byId("photocopySection")
          : byId("sectionTitle");

    if (sectionTarget) {
      sectionTarget.style.scrollMarginTop = "18px";
      window.requestAnimationFrame(() => {
        sectionTarget.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      });
    }
  });
}

function getVisibleProducts() {
  const query = (byId("search")?.value || "")
    .trim()
    .toLocaleLowerCase("es");

  const category = byId("category")?.value || "";

  // Tienda física: mostrar siempre los 27 productos base (IDs 8 al 34).
  // No depender de categorías, filtros ni sincronización remota.
  if (activeSection === "tiendaFisica") {
    return initial
      .filter(item => Number(item.id) >= 8 && Number(item.id) <= 34)
      .map(item => {
        const saved = products.find(product =>
          String(product.name).trim().toLocaleLowerCase("es") ===
          String(item.name).trim().toLocaleLowerCase("es")
        );
        return saved
          ? { ...saved, category: "Tienda física" }
          : { ...item, category: "Tienda física", id: 10000 + Number(item.id) };
      });
  }

  return products.filter(product => {
    const streaming = isStreaming(product);

    if (activeSection === "streaming" && !streaming) return false;
    if (activeSection === "catalogo" && (streaming || product.category === "Free Fire" || product.category === "Tienda física" || product.category === "Droguería")) return false;
    if (activeSection === "tiendaFisica" && !initial.some(item => item.category === "Tienda física" && String(item.name).trim().toLocaleLowerCase("es") === String(product.name).trim().toLocaleLowerCase("es"))) return false;
    if (activeSection === "drogueria" && product.category !== "Droguería") return false;
    if (activeSection === "recargas" || activeSection === "operadores" || activeSection === "fotocopias") return false;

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
      activeSection === "recargas" || activeSection === "fotocopias" ? "none" : "";
  }

  if (category) {
    category.style.display =
      activeSection === "recargas" || activeSection === "streaming" || activeSection === "fotocopias"
        ? "none"
        : "";
  }

  const title = byId("sectionTitle");

  if (title) {
    title.textContent = {
      catalogo: "🛍️ Nuestro catálogo",
      streaming: "📺 Servicios de streaming",
      recargas: "💎 Recargas Free Fire",
      operadores: "📱 Recargas a operadores móviles",
      fotocopias: "📄 Fotocopias e impresiones",
      tiendaFisica: "🏪 Tienda física",
      drogueria: "💊 Droguería"
    }[activeSection];
  }

  const freeFireSection = byId("freeFireSection");
  if (freeFireSection) {
    freeFireSection.style.display = activeSection === "recargas" ? "block" : "none";
  }

  const operatorSection = byId("operatorRechargeSection");
  if (operatorSection) {
    operatorSection.style.display = activeSection === "operadores" ? "block" : "none";
  }

  const photocopySection = byId("photocopySection");
  if (photocopySection) {
    photocopySection.style.display = activeSection === "fotocopias" ? "block" : "none";
  }

  if (activeSection === "fotocopias") {
    productsContainer.innerHTML = "";
    if (total) total.textContent = "Servicio de impresión y fotocopiado";
    return;
  }

  if (activeSection === "operadores") {
    productsContainer.innerHTML = "";
    if (total) total.textContent = "Recargas móviles disponibles";
    return;
  }

  if (activeSection === "recargas") {
    productsContainer.innerHTML = "";
    if (total) total.textContent = "Recargas disponibles";
    return;
  }

  const interrapidisimoSection = byId("interrapidisimoSection");
  if (interrapidisimoSection) {
    interrapidisimoSection.style.display = activeSection === "interrapidisimo" ? "block" : "none";
  }

  if (activeSection === "interrapidisimo") {
    productsContainer.innerHTML = "";
    if (total) total.textContent = "Agencia Puente Cucuana · Código 14388";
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
              ${product.price != null && Number(product.price) > 0
                ? `<div class="price">${money(product.price)}</div>`
                : `<div class="price">Consultar precio por WhatsApp</div>`}

              ${product.category === "Droguería"
                ? `<p class="drug-note">${product.requiresPrescription ? "Requiere fórmula médica y validación farmacéutica." : "Consulta disponibilidad por WhatsApp."}</p><button class="add" type="button" data-whatsapp-product="${Number(product.id)}" style="margin-top:8px;background:#16a34a;">📲 Consultar disponibilidad por WhatsApp</button>`
                : `<button class="add" type="button" data-add="${Number(product.id)}">🛒 Añadir al carrito</button>
                  <button class="add" type="button" data-whatsapp-product="${Number(product.id)}" style="margin-top:8px;background:#16a34a;">📲 ${product.price != null && Number(product.price) > 0 ? "Pedir por WhatsApp" : "Consultar precio por WhatsApp"}</button>`}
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
        <strong>${product.price != null && Number(product.price) > 0 ? money(product.price * item.qty) : 'Precio por confirmar'}</strong>
      </div>
    ` : "";
  }).join("") || "<p>Tu carrito está vacío.</p>";

  const hasUnpriced = cart.some(item => {
    const product = products.find(p => p.id === item.id);
    return product && (product.price == null || Number(product.price) <= 0);
  });
  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product && product.price != null ? Number(product.price) * item.qty : 0);
  }, 0);

  cartTotal.textContent = hasUnpriced ? "Total por confirmar por WhatsApp" : money(total);
}

function renderOperatorRecharge() {
  let section = byId("operatorRechargeSection");
  if (!section) {
    section = document.createElement("section");
    section.id = "operatorRechargeSection";
    const productsContainer = byId("products");
    productsContainer.parentElement.insertBefore(section, productsContainer);
  }

  section.style.display = "none";
  section.innerHTML = `
    <div style="margin:16px 0;padding:18px;border-radius:16px;background:linear-gradient(145deg,#0c2348,#102f55);color:#fff;border:1px solid #29d7ee;box-shadow:0 0 18px #087bff33;">
      <h2 style="text-align:center;margin-top:0;">📱 Paquetes y recargas</h2>
      <p style="text-align:center;">Movistar · Tigo · Claro</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:18px 0;">
        <button type="button" id="operatorModePackage" aria-pressed="true" style="padding:14px 8px;border:2px solid #42e6ff;border-radius:11px;background:linear-gradient(135deg,#087baf,#164a8a);color:#fff;font-size:16px;font-weight:900;cursor:pointer;">📦 PAQUETES</button>
        <button type="button" id="operatorModeRecharge" aria-pressed="false" style="padding:14px 8px;border:2px solid #52749b;border-radius:11px;background:#172b49;color:#fff;font-size:16px;font-weight:900;cursor:pointer;">💰 RECARGAS</button>
      </div>
      <label for="operatorName" style="display:block;margin:12px 0 6px;font-weight:bold;">Operador</label>
      <select id="operatorName" style="width:100%;box-sizing:border-box;padding:13px;border-radius:9px;border:1px solid #8bb7d9;font-size:16px;">
        <option value="Movistar">Movistar</option><option value="Tigo">Tigo</option><option value="Claro">Claro</option>
      </select>
      <label for="operatorPhone" style="display:block;margin:12px 0 6px;font-weight:bold;">Número de celular</label>
      <input id="operatorPhone" type="tel" inputmode="numeric" maxlength="10" placeholder="Ej. 3001234567" style="width:100%;box-sizing:border-box;padding:13px;border-radius:9px;border:1px solid #8bb7d9;font-size:16px;">
      <div id="operatorPackageFields">
        <label for="operatorPackageType" style="display:block;margin:12px 0 6px;font-weight:bold;">Tipo de paquete</label>
        <select id="operatorPackageType" style="width:100%;box-sizing:border-box;padding:13px;border-radius:9px;border:1px solid #8bb7d9;font-size:16px;">
          <option value="Paquete de datos / internet">📶 Datos / Internet</option>
          <option value="Paquete de minutos">📞 Minutos</option>
          <option value="Paquete de datos y minutos">🔥 Combo: datos y minutos</option>
          <option value="Otro paquete">📦 Otro paquete</option>
        </select>
        <label for="operatorPackageDetail" style="display:block;margin:12px 0 6px;font-weight:bold;">Nombre o valor del paquete (opcional)</label>
        <input id="operatorPackageDetail" type="text" maxlength="80" placeholder="Ej. paquete de 10 GB o el que necesitas" style="width:100%;box-sizing:border-box;padding:13px;border-radius:9px;border:1px solid #8bb7d9;font-size:16px;">
      </div>
      <div id="operatorRechargeFields" style="display:none;">
        <label for="operatorAmount" style="display:block;margin:12px 0 6px;font-weight:bold;">Valor de la recarga (COP)</label>
        <input id="operatorAmount" type="number" min="1000" step="1000" placeholder="Ej. 5000" style="width:100%;box-sizing:border-box;padding:13px;border-radius:9px;border:1px solid #8bb7d9;font-size:16px;">
      </div>
      <button type="button" id="requestOperatorRecharge" style="width:100%;margin-top:16px;padding:14px;border:0;border-radius:10px;background:#16a34a;color:#fff;font-size:16px;font-weight:900;cursor:pointer;">📲 Solicitar paquete por WhatsApp</button>
      <p style="font-size:12px;opacity:.85;text-align:center;margin-bottom:0;">La solicitud se confirma por WhatsApp antes de realizar el paquete o la recarga.</p>
    </div>
  `;

  let operatorMode = "paquete";
  const updateOperatorMode = () => {
    const packageMode = operatorMode === "paquete";
    const packageButton = byId("operatorModePackage");
    const rechargeButton = byId("operatorModeRecharge");
    const packageFields = byId("operatorPackageFields");
    const rechargeFields = byId("operatorRechargeFields");
    const submitButton = byId("requestOperatorRecharge");
    if (packageButton) {
      packageButton.setAttribute("aria-pressed", String(packageMode));
      packageButton.style.borderColor = packageMode ? "#42e6ff" : "#52749b";
      packageButton.style.background = packageMode ? "linear-gradient(135deg,#087baf,#164a8a)" : "#172b49";
    }
    if (rechargeButton) {
      rechargeButton.setAttribute("aria-pressed", String(!packageMode));
      rechargeButton.style.borderColor = !packageMode ? "#42e6ff" : "#52749b";
      rechargeButton.style.background = !packageMode ? "linear-gradient(135deg,#087baf,#164a8a)" : "#172b49";
    }
    if (packageFields) packageFields.style.display = packageMode ? "block" : "none";
    if (rechargeFields) rechargeFields.style.display = packageMode ? "none" : "block";
    if (submitButton) submitButton.textContent = packageMode ? "📲 Solicitar paquete por WhatsApp" : "📲 Solicitar recarga por WhatsApp";
  };

  section.addEventListener("click", event => {
    if (event.target.closest("#operatorModePackage")) {
      operatorMode = "paquete";
      updateOperatorMode();
      return;
    }
    if (event.target.closest("#operatorModeRecharge")) {
      operatorMode = "recarga";
      updateOperatorMode();
      return;
    }
    if (!event.target.closest("#requestOperatorRecharge")) return;

    const operator = byId("operatorName")?.value || "";
    const phone = (byId("operatorPhone")?.value || "").replace(/\D/g, "");
    if (!/^3\d{9}$/.test(phone)) {
      alert("Escribe un número celular colombiano válido de 10 dígitos.");
      return;
    }

    let message = "";
    if (operatorMode === "paquete") {
      const packageType = byId("operatorPackageType")?.value || "";
      const packageDetail = (byId("operatorPackageDetail")?.value || "").trim();
      message = "Hola, quiero solicitar un PAQUETE móvil en Variedades KOLACHO.\n" +
        "Operador: " + operator + "\nNúmero: " + phone + "\nTipo de paquete: " + packageType + "\n" +
        "Detalle: " + (packageDetail || "Deseo conocer las opciones disponibles") + "\nMi nombre es:";
    } else {
      const amount = Number(byId("operatorAmount")?.value || 0);
      if (!Number.isInteger(amount) || amount < 1000) {
        alert("Escribe un valor de recarga de al menos $1.000.");
        return;
      }
      message = "Hola, quiero solicitar una RECARGA móvil en Variedades KOLACHO.\n" +
        "Operador: " + operator + "\nNúmero: " + phone + "\nValor: " + money(amount) + "\nMi nombre es:";
    }
    window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(message), "_blank");
  });

  updateOperatorMode();
}
function renderPhotocopies() {
  let section = byId("photocopySection");
  if (!section) {
    section = document.createElement("section");
    section.id = "photocopySection";
    const productsContainer = byId("products");
    productsContainer.parentElement.insertBefore(section, productsContainer);
  }
  section.style.display = "none";
  section.innerHTML = `
    <div style="margin:16px 0;padding:24px 18px;border-radius:18px;background:linear-gradient(145deg,#24113d,#54218a);color:#fff;border:1px solid #d8a4ff;box-shadow:0 0 18px #8b5cf644;text-align:center;">
      <div style="font-size:58px;margin-bottom:8px;">🖨️📄</div>
      <h2 style="margin:0 0 10px;">Servicio de fotocopias e impresiones</h2>
      <p style="color:#f1dcff;margin:8px 0 18px;">En Variedades KOLACHO también te ayudamos con tus documentos.</p>
      <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">
        <div style="padding:15px 8px;border-radius:12px;background:#ffffff18;"><div style="font-size:25px;">⚫</div><strong>Fotocopia B/N</strong><div style="font-size:21px;color:#fde68a;font-weight:900;">$300</div><small>por página</small></div>
        <div style="padding:15px 8px;border-radius:12px;background:#ffffff18;"><div style="font-size:25px;">🖨️</div><strong>Impresión</strong><div style="font-size:21px;color:#fde68a;font-weight:900;">$500</div><small>por página</small></div>
      </div>
      <p style="font-size:13px;line-height:1.5;margin:16px 0 0;color:#f1dcff;">Servicio disponible en nuestro local. Para consultar por impresiones a color, acércate o escríbenos.</p>
      <a href="https://wa.me/573154781376" target="_blank" rel="noopener" style="display:block;margin-top:16px;padding:14px;border-radius:11px;background:#16a34a;color:#fff;font-weight:900;text-decoration:none;">📲 Consultar por WhatsApp</a>
    </div>
  `;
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
          price: matching.price == null ? null : Number(matching.price),
          category: item.category,
          image: brandLogo(matching) || matching.image || item.image,
          requiresPrescription: item.requiresPrescription === true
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
          price: remote.price == null ? null : Number(remote.price),
          category: remote.category || "Otros",
          image: brandLogo(remote) || remote.image || ""
        });
      }
    });

    products = combined;
    render();

  } catch (error) {
    console.error("Error sincronizando productos:", error);
  }
}

async function playWelcomeChime() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) throw new Error("Audio no disponible");

  const audio = new AudioCtx();
  if (audio.state === "suspended") await audio.resume();

  const now = audio.currentTime;
  // Campanada electrónica aguda, brillante y más marcada.
  [1046.5, 1318.5, 1568, 1760].forEach((frequency, index) => {
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    const start = now + index * 0.105;
    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.22, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.30);
    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.start(start);
    oscillator.stop(start + 0.32);
    oscillator.onended = () => {
      if (index === 3) audio.close();
    };
  });
}

function initializeWelcomeSound() {
  let played = false;
  const playOnInteraction = async () => {
    if (played) return;
    played = true;
    window.removeEventListener("pointerdown", playOnInteraction);
    window.removeEventListener("keydown", playOnInteraction);
    try { await playWelcomeChime(); } catch (_) {}
  };

  playWelcomeChime().then(() => {
    played = true;
  }).catch(() => {
    window.addEventListener("pointerdown", playOnInteraction, { once: true });
    window.addEventListener("keydown", playOnInteraction, { once: true });
  });
}

function renderInterrapidisimo() {
  let section = byId("interrapidisimoSection");
  if (!section) {
    section = document.createElement("section");
    section.id = "interrapidisimoSection";
    const productsContainer = byId("products");
    productsContainer.parentElement.insertBefore(section, productsContainer);
  }

  section.style.display = "none";
  section.innerHTML = `
    <div style="margin:16px 0;padding:22px;border-radius:18px;background:#fff;color:#111827;text-align:center;border:2px solid #111827;box-shadow:0 8px 24px #00000018;">
      <div style="background:#050505;border-radius:14px;padding:18px;margin:0 auto 18px;max-width:520px;">
        <img src="https://cdn.forbes.co/2026/06/inter1.png" alt="Logo oficial de Inter Rapidísimo" style="display:block;width:100%;max-height:190px;object-fit:contain;margin:auto;">
      </div>
      <h2 style="margin:8px 0;color:#111827;">Agencia Interrapidísimo</h2>
      <p style="font-size:18px;font-weight:800;margin:10px 0;">Puente Cucuana</p>
      <p style="font-size:16px;margin:8px 0;">Código de agencia: <strong>14388</strong></p>
      <div style="margin:18px auto;padding:16px;max-width:520px;border:2px dashed #dc2626;border-radius:14px;background:#fff7f7;text-align:left;">
        <p style="margin:0 0 8px;text-align:center;font-weight:900;color:#991b1b;">📦 DIRECCIÓN PARA RECIBIR PAQUETES</p>
        <p id="interrapidisimoAddress" style="margin:0;font-size:18px;line-height:1.5;font-weight:800;text-align:center;color:#111827;">Kilómetro 20, Puente Cucuana. Reclama en oficina. Código de agencia 14388.</p>
        <button id="copyInterrapidisimoAddress" type="button" style="display:block;width:100%;margin-top:12px;padding:12px;border:0;border-radius:10px;background:#b91c1c;color:#fff;font-size:15px;font-weight:900;">📋 Copiar dirección</button>
        <p id="interrapidisimoCopyStatus" aria-live="polite" style="margin:8px 0 0;text-align:center;font-size:13px;color:#166534;"></p>
      </div>
      <p style="margin:14px 0;color:#374151;">Servicio de mensajería y envío de paquetes.</p>
      <a href="https://interrapidisimo.com/" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:8px;padding:12px 20px;border-radius:12px;background:#111827;color:#fff;text-decoration:none;font-weight:800;">🌐 Visitar página oficial</a>
    </div>
  `;

  byId("copyInterrapidisimoAddress")?.addEventListener("click", async () => {
    const address = "Kilómetro 20, Puente Cucuana. Reclama en oficina. Código de agencia 14388.";
    const status = byId("interrapidisimoCopyStatus");
    try {
      await navigator.clipboard.writeText(address);
      if (status) status.textContent = "¡Dirección copiada! Pégala en los datos de envío.";
    } catch (_) {
      if (status) status.textContent = "Selecciona y copia la dirección que aparece arriba.";
    }
  });
}

function initializeStore() {
  const productsContainer = byId("products");

  if (!productsContainer) {
    console.error("No se encontró el catálogo de productos.");
    return;
  }

  initializeWelcomeSound();
  ensureNavigation();
  renderFreeFire();
  renderOperatorRecharge();
  renderPhotocopies();
  renderInterrapidisimo();

  productsContainer.addEventListener("click", event => {
    const whatsappButton = event.target.closest("[data-whatsapp-product]");
    if (whatsappButton) {
      const product = products.find(p => p.id === Number(whatsappButton.dataset.whatsappProduct));
      if (!product) return;
      const message = product.category === "Droguería"
        ? `Hola, quisiera consultar si tienen disponible ${product.name} en la droguería de Variedades KOLACHO. Los medicamentos sujetos a fórmula requieren validación farmacéutica.`
        : product.price != null && Number(product.price) > 0
          ? `Hola, quiero pedir ${product.name} por ${money(product.price)} en Variedades KOLACHO. Mi nombre es:`
          : `Hola, quisiera consultar el precio y disponibilidad de ${product.name} en Variedades KOLACHO. Mi nombre es:`;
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

  byId("paymentsButton")?.addEventListener("click", async () => {
    const button = byId("paymentsButton");
    const panel = byId("paymentsModal");
    if (!button || !panel) return;

    const expanded = button.getAttribute("aria-expanded") === "true";
    if (expanded) {
      panel.classList.add("hidden");
      button.setAttribute("aria-expanded", "false");
      return;
    }

    // Despliegue vertical debajo del botón, conservando la tarjeta original.
    if (panel.parentElement !== button.parentElement || panel.previousElementSibling !== button) {
      button.insertAdjacentElement("afterend", panel);
    }
    panel.classList.remove("modal", "hidden");
    panel.style.cssText = "display:block;position:static;inset:auto;background:transparent;padding:0;margin:14px auto 0;z-index:auto;width:100%;";
    const card = panel.querySelector(".payments-modal-card");
    if (card) {
      card.classList.add("modal-card", "payments-modal-card");
      card.style.cssText = "position:relative;width:min(100%,480px);max-height:none;overflow:visible;margin:0 auto;box-sizing:border-box;";
    }
    const close = byId("closePayments");
    if (close) close.hidden = false;
    const choices = byId("paymentChoices");
    if (choices) {
      choices.style.display = "flex";
      choices.style.flexDirection = "column";
      choices.style.width = "100%";
      choices.style.gap = "12px";
    }
    const detail = byId("paymentDetail");
    if (detail && choices && detail.parentElement !== choices.parentElement) {
      choices.insertAdjacentElement("afterend", detail);
    }

    button.setAttribute("aria-expanded", "true");

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        const audio = new AudioCtx();
        if (audio.state === "suspended") await audio.resume();
        const now = audio.currentTime;
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(660, now);
        oscillator.frequency.setValueAtTime(880, now + 0.07);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.12, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
        oscillator.connect(gain);
        gain.connect(audio.destination);
        oscillator.start(now);
        oscillator.stop(now + 0.17);
        oscillator.onended = () => audio.close();
      }
    } catch (_) {}

    panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  byId("closePayments")?.addEventListener("click", () => {
    byId("paymentsModal")?.classList.add("hidden");
    byId("paymentsButton")?.setAttribute("aria-expanded", "false");
  });

  byId("paymentsModal")?.addEventListener("click", event => {
    if (event.target.id === "paymentsModal") {
      event.currentTarget.classList.add("hidden");
    }
  });

  const paymentDetails = {
    nequi: {
      title: "Nequi",
      number: "3154781376",
      package: "com.nequi.MobileApp",
      store: "https://play.google.com/store/apps/details?id=com.nequi.MobileApp"
    },
    daviplata: {
      title: "DaviPlata",
      number: "3154781376",
      package: "com.davivienda.daviplataapp",
      store: "https://play.google.com/store/apps/details?id=com.davivienda.daviplataapp"
    },
    breb: {
      title: "Llave Bre-B",
      number: "3154781376",
      package: "co.com.bancolombia.personas.superapp",
      store: "https://play.google.com/store/apps/details?id=co.com.bancolombia.personas.superapp",
      appLabel: "Mi Bancolombia"
    },
    bancolombia: {
      title: "Bancolombia · Cuenta de ahorros",
      number: "46799005247",
      package: "co.com.bancolombia.personas.superapp",
      store: "https://play.google.com/store/apps/details?id=co.com.bancolombia.personas.superapp"
    },
    binance: {
      title: "Binance · UID de usuario",
      number: "77376387",
      package: "com.binance.dev",
      store: "https://play.google.com/store/apps/details?id=com.binance.dev",
      appLabel: "Binance"
    }
  };

  let selectedPayment = null;

  if (!byId("kolachoPaymentRevealStyle")) {
    const paymentStyle = document.createElement("style");
    paymentStyle.id = "kolachoPaymentRevealStyle";
    paymentStyle.textContent = "@keyframes kolachoPaymentReveal{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}#paymentDetail{width:100%;box-sizing:border-box;margin-top:12px}";
    document.head.appendChild(paymentStyle);
  }

  // Eventos directos: los cinco medios despliegan su información y suenan al tocarlos.
  document.querySelectorAll("#paymentChoices [data-payment-select]").forEach(choice => {
    choice.addEventListener("click", async () => {
      const detail = paymentDetails[choice.dataset.paymentSelect];
      if (!detail) return;

      // Reanudar el audio dentro del gesto del usuario evita que Android lo deje suspendido.
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          const audio = new AudioCtx();
          if (audio.state === "suspended") await audio.resume();
          const oscillator = audio.createOscillator();
          const gain = audio.createGain();
          const now = audio.currentTime;
          oscillator.type = "sine";
          oscillator.frequency.setValueAtTime(740, now);
          oscillator.frequency.setValueAtTime(990, now + 0.075);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.exponentialRampToValueAtTime(0.2, now + 0.018);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
          oscillator.connect(gain);
          gain.connect(audio.destination);
          oscillator.start(now);
          oscillator.stop(now + 0.23);
          oscillator.onended = () => audio.close();
        }
      } catch (error) {
        console.warn("No se pudo reproducir el sonido del medio de pago:", error);
      }

      selectedPayment = detail;
      byId("paymentDetailTitle").textContent = detail.title;
      const detailDescription = byId("paymentDetailDescription");
      if (detailDescription) {
        detailDescription.textContent = choice.dataset.paymentSelect === "binance"
          ? "Este es el UID de tu cuenta Binance. No necesariamente es tu identificador de Binance Pay:"
          : "Envía el pago a este número o cuenta:";
      }
      byId("copyPaymentNumber").textContent =
        choice.dataset.paymentSelect === "binance" ? "📋 Copiar UID de Binance" : "📋 Copiar dato";
      byId("paymentDetailNumber").textContent = detail.number;

      const paymentDetail = byId("paymentDetail");
      const choices = byId("paymentChoices");
      if (!paymentDetail || !choices) return;
      choices.style.display = "flex";
      choices.style.flexDirection = "column";
      choices.style.width = "100%";
      choices.style.gap = "12px";
      choice.insertAdjacentElement("afterend", paymentDetail);
      paymentDetail.hidden = false;
      paymentDetail.style.display = "block";
      paymentDetail.style.animation = "kolachoPaymentReveal .28s ease-out";

      const rates = byId("daviplataRates");
      if (rates) rates.hidden = false;
      byId("paymentCopyStatus").textContent = "";
      byId("copyPaymentNumber").dataset.copy = detail.number;
      const openButton = byId("openPaymentApp");
      if (openButton) {
        openButton.hidden = choice.dataset.paymentSelect === "breb";
        openButton.textContent = detail.appLabel
          ? "📲 Abrir " + detail.appLabel
          : "📲 Abrir aplicación";
      }
      paymentDetail.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });

  byId("copyPaymentNumber")?.addEventListener("click", async () => {
    const number = byId("copyPaymentNumber").dataset.copy || "";
    const status = byId("paymentCopyStatus");
    try {
      await navigator.clipboard.writeText(number);
      if (status) status.textContent = "¡Dato copiado! Ya puedes pegarlo en la aplicación correspondiente.";
    } catch (_) {
      if (status) status.textContent = "No se pudo copiar automáticamente. Mantén pulsado el dato para copiarlo.";
    }
  });

  byId("openPaymentApp")?.addEventListener("click", () => {
    if (!selectedPayment) return;
    const detail = selectedPayment;
    const fallback = encodeURIComponent(detail.store);
    const intentUrl = "intent://launch/#Intent;action=android.intent.action.MAIN;category=android.intent.category.LAUNCHER;package=" +
      detail.package + ";S.browser_fallback_url=" + fallback + ";end";
    byId("paymentCopyStatus").textContent =
      "Abriendo " + (detail.appLabel || detail.title) + "... Si no está instalada, se abrirá su página oficial en Google Play.";
    window.location.href = intentUrl;
  });

  modal?.addEventListener("click", event => {
    if (event.target === modal) modal.classList.add("hidden");
  });

  byId("sendOrder")?.addEventListener("click", () => {
    if (!cart.length) return;

    const lines = cart.map(item => {
      const product = products.find(p => p.id === item.id);
      if (!product) return "";
      const line = `- ${product.name} x${item.qty}`;
      return product.price != null && Number(product.price) > 0
        ? `${line}: ${money(product.price * item.qty)}`
        : `${line}: precio por confirmar`;
    }).filter(Boolean);

    const hasUnpriced = cart.some(item => {
      const product = products.find(p => p.id === item.id);
      return product && (product.price == null || Number(product.price) <= 0);
    });
    const total = cart.reduce((sum, item) => {
      const product = products.find(p => p.id === item.id);
      return sum + (product && product.price != null ? Number(product.price) * item.qty : 0);
    }, 0);

    const message =
      `Hola, quiero hacer este pedido en Variedades KOLACHO:\n` +
      `${lines.join("\n")}\n` +
      `${hasUnpriced ? 'Por favor confírmame los precios y el total.' : 'Total: ' + money(total)}\nMi nombre es:`;

    window.open(
      `https://wa.me/${WA}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  });

  render();
  syncProductsFromSupabase();
}

// KOLACHO FIADOS: portal privado, accesible solo mediante la ruta directa #fiados.
async function initializeFiadosPortal() {
  if (window.location.hash !== "#fiados") return;
  const main = document.querySelector("main");
  const footer = document.querySelector("footer");
  if (main) main.style.display = "none";
  if (footer) footer.style.display = "none";
  const portal = document.createElement("main");
  portal.id = "fiadosPortal";
  portal.style.cssText = "max-width:980px;margin:24px auto;padding:0 16px;color:#fff;min-height:75vh";
  document.body.insertBefore(portal, footer || null);
  const style = document.createElement("style");
  style.textContent = "#fiadosPortal .fp-panel{background:linear-gradient(145deg,#10234a,#091329);border:1px solid #3477ff;border-radius:20px;padding:22px;box-shadow:0 10px 30px #0005}#fiadosPortal .fp-brand{text-align:center;margin:12px 0 22px}#fiadosPortal .fp-lock{font-size:42px}#fiadosPortal h1{color:#ffe14b;margin:6px 0;font-size:clamp(25px,5vw,34px)}#fiadosPortal .fp-muted{color:#c6d4f5}#fiadosPortal input,#fiadosPortal select{width:100%;min-width:0;padding:12px;border-radius:10px;border:1px solid #4268b7;background:#071329;color:#fff;font:inherit;margin:5px 0 12px}#fiadosPortal label{display:block;font-weight:700;font-size:13px;color:#dce7ff}#fiadosPortal button{border:0;border-radius:11px;padding:12px 16px;font:inherit;font-weight:800;cursor:pointer}#fiadosPortal .fp-primary{background:linear-gradient(90deg,#00bd45,#1aff72);color:#062414;width:100%}#fiadosPortal .fp-secondary{background:#1c3261;color:#fff;border:1px solid #5278c5}#fiadosPortal .fp-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}#fiadosPortal .fp-stat{background:#09152e;border:1px solid #294b8b;border-radius:13px;padding:14px}#fiadosPortal .fp-stat strong{display:block;color:#ffe14b;font-size:22px;margin-top:5px}#fiadosPortal .fp-row{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid #263e70}#fiadosPortal .fp-error{color:#ff9ba8;margin-top:10px;font-size:14px}#fiadosPortal .fp-ok{color:#8df5b0;margin-top:10px;font-size:14px}#fiadosPortal .fp-hidden{display:none!important}@media(max-width:560px){#fiadosPortal .fp-grid{grid-template-columns:1fr}#fiadosPortal .fp-panel{padding:16px}}";
  document.head.appendChild(style);
  portal.innerHTML = '<div class="fp-brand"><div class="fp-lock">🔒</div><h1>KOLACHO FIADOS</h1><p class="fp-muted">Control privado de clientes, fiados y abonos</p><a href="./" style="color:#ffe14b;font-weight:800">← Volver a la tienda</a></div>' +
    '<section class="fp-panel" id="fpLogin"><h2>Ingreso del negocio</h2><p class="fp-muted">Esta área es privada. Ingresa con el correo y la contraseña autorizados.</p><form id="fpLoginForm"><label for="fpEmail">Correo electrónico</label><input id="fpEmail" type="email" autocomplete="username" required placeholder="Tu correo"><label for="fpPassword">Contraseña</label><input id="fpPassword" type="password" autocomplete="current-password" required placeholder="Tu contraseña"><button class="fp-primary" type="submit">Ingresar de forma segura</button></form><p id="fpLoginMessage" aria-live="polite"></p></section>' +
    '<section class="fp-panel fp-hidden" id="fpDashboard"><div class="fp-row"><div><h2 style="margin:0">Panel de fiados</h2><span class="fp-muted">Administración privada</span></div><button class="fp-secondary" id="fpLogout">Cerrar sesión</button></div><div class="fp-grid" style="margin:18px 0"><div class="fp-stat">Clientes registrados<strong id="fpCustomerCount">0</strong></div><div class="fp-stat">Saldo pendiente total<strong id="fpTotalDebt">$0</strong></div></div><div class="fp-grid"><form id="fpCustomerForm" class="fp-stat"><h3>➕ Registrar cliente</h3><label for="fpCustomerName">Nombre del cliente</label><input id="fpCustomerName" required maxlength="100" placeholder="Nombre"><label for="fpCustomerPhone">Teléfono (opcional)</label><input id="fpCustomerPhone" maxlength="25" placeholder="Teléfono"><button class="fp-primary" type="submit">Guardar cliente</button></form><form id="fpMovementForm" class="fp-stat"><h3>🧾 Registrar movimiento</h3><label for="fpMovementCustomer">Cliente</label><select id="fpMovementCustomer" required><option value="">Seleccionar cliente</option></select><label for="fpMovementType">Movimiento</label><select id="fpMovementType"><option value="fiado">Nuevo fiado</option><option value="abono">Abono recibido</option></select><label for="fpMovementDescription">Producto o detalle</label><input id="fpMovementDescription" required maxlength="140" placeholder="Ej. mercado, arroz, abono"><label for="fpMovementAmount">Valor en pesos</label><input id="fpMovementAmount" type="number" min="1" step="1" required placeholder="0"><label for="fpMovementDate">Fecha</label><input id="fpMovementDate" type="date" required><button class="fp-primary" type="submit">Guardar movimiento</button></form></div><div class="fp-stat" style="margin-top:14px"><h3>📋 Clientes y saldos</h3><div id="fpCustomerList" class="fp-muted">Cargando...</div></div><p id="fpDashboardMessage" aria-live="polite"></p></section>';
  if (!window.supabase || !window.supabase.createClient) {
    portal.querySelector("#fpLoginMessage").className = "fp-error";
    portal.querySelector("#fpLoginMessage").textContent = "No se pudo cargar el acceso seguro. Recarga la página e intenta de nuevo.";
    return;
  }
  const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  const $ = id => portal.querySelector("#" + id);
  const fmt = value => "$" + Number(value || 0).toLocaleString("es-CO") + " COP";
  let customers = [], movements = [];
  const message = (id, text, ok=false) => { $(id).className = ok ? "fp-ok" : "fp-error"; $(id).textContent = text; };
  async function loadDashboard() {
    const userResult = await client.auth.getUser();
    if (!userResult.data || !userResult.data.user) { $("fpLogin").classList.remove("fp-hidden"); $("fpDashboard").classList.add("fp-hidden"); return; }
    $("fpLogin").classList.add("fp-hidden"); $("fpDashboard").classList.remove("fp-hidden");
    const results = await Promise.all([
      client.from("fiados_customers").select("id,name,phone,created_at").order("name"),
      client.from("fiados_movements").select("id,customer_id,kind,description,amount,movement_date").order("movement_date",{ascending:false})
    ]);
    if (results[0].error || results[1].error) {
      message("fpDashboardMessage","Falta crear o configurar las tablas privadas en Supabase. No se guardó ningún dato. Primero hay que aplicar el SQL de configuración.");
      $("fpCustomerList").textContent = "Pendiente de configurar la base de datos segura."; return;
    }
    customers = results[0].data || []; movements = results[1].data || [];
    $("fpCustomerCount").textContent = customers.length;
    const balances = new Map(customers.map(c => [c.id,0]));
    movements.forEach(m => balances.set(m.customer_id,(balances.get(m.customer_id)||0)+(m.kind==="fiado"?1:-1)*Number(m.amount)));
    $("fpTotalDebt").textContent = fmt(Array.from(balances.values()).reduce((a,b)=>a+Math.max(0,b),0));
    $("fpMovementCustomer").innerHTML = '<option value="">Seleccionar cliente</option>' + customers.map(c=>'<option value="'+escapeHtml(c.id)+'">'+escapeHtml(c.name)+'</option>').join("");
    $("fpCustomerList").innerHTML = customers.length ? customers.map(c=>{
      const balance=balances.get(c.id)||0;
      const history=movements.filter(m=>m.customer_id===c.id).slice(0,5);
      return '<div class="fp-row" style="display:block"><div style="display:flex;justify-content:space-between;gap:8px"><strong>'+escapeHtml(c.name)+'</strong><strong style="color:'+(balance>0?"#ffe14b":"#8df5b0")+'">'+fmt(balance)+'</strong></div><div class="fp-muted" style="font-size:12px">'+escapeHtml(c.phone||"Sin teléfono")+'</div>'+history.map(m=>'<div class="fp-muted" style="font-size:12px;margin-top:5px">'+(m.kind==="fiado"?"Fiado":"Abono")+' · '+escapeHtml(m.description)+' · '+fmt(m.amount)+' · '+escapeHtml(m.movement_date)+'</div>').join("")+'</div>';
    }).join("") : "Todavía no hay clientes registrados.";
    message("fpDashboardMessage","Información cargada desde la base de datos privada.",true);
  }
  $("fpLoginForm").addEventListener("submit",async event=>{
    event.preventDefault(); const button=$("fpLoginForm").querySelector("button");
    button.disabled=true; button.textContent="Ingresando...";
    const result=await client.auth.signInWithPassword({email:$("fpEmail").value.trim(),password:$("fpPassword").value});
    button.disabled=false; button.textContent="Ingresar de forma segura";
    if(result.error){message("fpLoginMessage","No fue posible ingresar. Verifica el correo y la contraseña.");return;}
    message("fpLoginMessage","Acceso autorizado.",true); await loadDashboard();
  });
  $("fpLogout").addEventListener("click",async()=>{await client.auth.signOut();$("fpDashboard").classList.add("fp-hidden");$("fpLogin").classList.remove("fp-hidden");$("fpPassword").value="";});
  $("fpCustomerForm").addEventListener("submit",async event=>{
    event.preventDefault(); const user=await client.auth.getUser();
    const result=await client.from("fiados_customers").insert({owner_id:user.data.user.id,name:$("fpCustomerName").value.trim(),phone:$("fpCustomerPhone").value.trim()||null});
    if(result.error){message("fpDashboardMessage","No se pudo guardar el cliente. Revisa la configuración de Supabase.");return;}
    $("fpCustomerForm").reset(); await loadDashboard();
  });
  $("fpMovementForm").addEventListener("submit",async event=>{
    event.preventDefault(); const user=await client.auth.getUser();
    const result=await client.from("fiados_movements").insert({owner_id:user.data.user.id,customer_id:$("fpMovementCustomer").value,kind:$("fpMovementType").value,description:$("fpMovementDescription").value.trim(),amount:Number($("fpMovementAmount").value),movement_date:$("fpMovementDate").value});
    if(result.error){message("fpDashboardMessage","No se pudo guardar el movimiento. Verifica los datos y la configuración.");return;}
    $("fpMovementForm").reset(); $("fpMovementDate").value=new Date().toISOString().slice(0,10); await loadDashboard();
  });
  $("fpMovementDate").value=new Date().toISOString().slice(0,10);
  await loadDashboard();
}

initializeFiadosPortal();
initializeStore();
