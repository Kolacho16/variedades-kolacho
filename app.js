const WA = "573154781376";
const initial = [{id:1,name:"Cargador tipo C",price:26000,category:"Accesorios",image:""}];
let products = JSON.parse(localStorage.getItem("vk_products") || "null") || initial;
let cart = [];
const money = n => "$" + Number(n).toLocaleString("es-CO") + " COP";
const save = () => localStorage.setItem("vk_products", JSON.stringify(products));
function render(){
 const q=document.getElementById("search").value.toLowerCase();
 const cat=document.getElementById("category").value;
 const shown=products.filter(p=>p.name.toLowerCase().includes(q)&&(!cat||p.category===cat));
 document.getElementById("productTotal").textContent=shown.length+" productos";
 document.getElementById("products").innerHTML=shown.length?shown.map(p=>`<article class="product">${p.image?`<img src="${escapeAttr(p.image)}" alt="">`:`<div class="placeholder">🛍️</div>`}<div class="product-body"><span class="tag">${escapeHtml(p.category)}</span><h3>${escapeHtml(p.name)}</h3><div class="price">${money(p.price)}</div><button class="add" data-add="${p.id}">Agregar al carrito</button></div></article>`).join(""):'<p>No encontramos productos con esa búsqueda.</p>';
 document.getElementById("adminList").innerHTML=products.map(p=>`<div class="admin-row"><span>${escapeHtml(p.name)} · ${money(p.price)}</span><button class="delete" data-delete="${p.id}">Eliminar</button></div>`).join("");
 document.getElementById("cartCount").textContent=cart.reduce((a,x)=>a+x.qty,0);
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function escapeAttr(s){return escapeHtml(s);}
document.getElementById("products").addEventListener("click",e=>{const id=Number(e.target.dataset.add);if(id){const item=cart.find(x=>x.id===id);item?item.qty++:cart.push({id,qty:1});render();}});
document.getElementById("adminList").addEventListener("click",e=>{const id=Number(e.target.dataset.delete);if(id){products=products.filter(p=>p.id!==id);save();render();}});
document.getElementById("productForm").addEventListener("submit",e=>{e.preventDefault();products.push({id:Date.now(),name:document.getElementById("productName").value.trim(),price:Number(document.getElementById("productPrice").value),category:document.getElementById("productCategory").value,image:document.getElementById("productImage").value.trim()});save();e.target.reset();render();});
["search","category"].forEach(id=>document.getElementById(id).addEventListener("input",render));
const modal=document.getElementById("cartModal");
document.getElementById("cartButton").onclick=()=>{renderCart();modal.classList.remove("hidden");};
document.getElementById("closeCart").onclick=()=>modal.classList.add("hidden");
function renderCart(){const lines=cart.map(x=>{const p=products.find(p=>p.id===x.id);return p?`<div class="cart-line"><span>${escapeHtml(p.name)} × ${x.qty}</span><strong>${money(p.price*x.qty)}</strong></div>`:"";}).join("");document.getElementById("cartItems").innerHTML=lines||"<p>Tu carrito está vacío.</p>";document.getElementById("cartTotal").textContent=money(cart.reduce((s,x)=>{const p=products.find(p=>p.id===x.id);return s+(p?p.price*x.qty:0)},0));}
document.getElementById("sendOrder").onclick=()=>{if(!cart.length)return;const lines=cart.map(x=>{const p=products.find(p=>p.id===x.id);return p?`- ${p.name} x${x.qty}: ${money(p.price*x.qty)}`:"";}).filter(Boolean);const total=cart.reduce((s,x)=>s+(products.find(p=>p.id===x.id)?.price||0)*x.qty,0);const msg=`Hola, quiero hacer este pedido en Variedades KOLACHO:\n${lines.join("\n")}\nTotal: ${money(total)}\nMi nombre es: `;window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`,"_blank");};
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
render();