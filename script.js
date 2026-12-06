// ====== EDIT YOUR PRODUCTS HERE ======
// image: any public URL, or a local file such as "images/teddy.jpg"
const ORDER_NUMBER = "94766902971";
const PRODUCTS = [
  { name: "Neon LED Art – Design 01", desc: "Handcrafted glowing neon artwork that brings colour and character to any wall.",
    image: "https://lh3.googleusercontent.com/pw/AP1GczOaE41s6IvdV8rpWs8sj3_9lcNHxNHlm11iYLuYS7CCuy-0li47TzO-VjdQQdJZK2_AOxGNVUFG7z0qTp-nOTCp9xgN9XDHJCLVf2lE3vd7PlXnmog=w1200" },
  { name: "Neon LED Art – Design 02", desc: "A creative neon LED decoration designed to light up your favourite space.",
    image: "https://lh3.googleusercontent.com/pw/AP1GczMvkQSkHjtuEyq7yY8DvS00GAXHIfvqPgoO34Xjdyean1z76tz-nWK5B3pWFBVx6l103uMIB03IjmCnq3_W2nEjimOmKymIVJDVxEfI0h8hR7S8vJ8=w1200" },
  { name: "Neon LED Art – Design 03", desc: "Premium neon LED art with a warm, vibrant glow.",
    image: "https://lh3.googleusercontent.com/pw/AP1GczP2rUeSXgzdN7V_ywW95go6GdVAP47A3MCfC2D7gFSmLrTKrQU0HGBSCRwwN9rySPoxM8pyFQQ0tYeNXs89HdNrFd7pTXs5pjr_ob2dPOZ0hWPQD-A=w2048" } // add the third photo's public URL here
];

const $ = s => document.querySelector(s);
const absUrl = u => u ? new URL(u, location.href).href : "Image available on request";

function waLink(number, name, image) {
  const msg = `Hi LUMORA! 👋\n\nI'm interested in ordering this product.\n\nProduct: ${name}\n\nProduct Image: ${absUrl(image)}\n\nPlease provide the price and ordering details.\n\nThank you!`;
  return `https://wa.me/${number}?text=${encodeURIComponent(msg)}`;
}

const WA_ICON = '<svg viewBox="0 0 24 24"><use href="#wa"/></svg>';
const grid = $("#grid");

PRODUCTS.forEach(p => {
  const el = document.createElement("article");
  el.className = "product reveal";
  el.innerHTML = `
    <div class="img-wrap">${p.image ? `<img src="${p.image}" alt="${p.name}" loading="lazy" referrerpolicy="no-referrer">` : `<div class="ph">✦ Photo coming soon</div>`}</div>
    <div class="info">
      <h3></h3><p></p><div class="price">Contact for Price</div>
      <div class="actions">
        <button class="btn ghost view">View Details</button>
        <a class="btn wa order" target="_blank" rel="noopener">${WA_ICON} Order Now</a>
      </div>
    </div>`;
  el.querySelector("h3").textContent = p.name;
  el.querySelector("p").textContent = p.desc;
  // each button builds its own message from THIS product's data
  el.querySelector(".order").href = waLink(ORDER_NUMBER, p.name, p.image);
  el.querySelector(".view").addEventListener("click", () => openModal(p));
  grid.appendChild(el);
});

// Custom order button
$("#customBtn").addEventListener("click", e => {
  e.preventDefault();
  const msg = "Hi LUMORA! 👋\n\nI'd like a custom-made neon LED design.\n\nHere's what I have in mind:\n";
  window.open(`https://wa.me/${ORDER_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

// Details modal
const modal = document.createElement("div");
modal.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.85);display:none;place-items:center;z-index:200;padding:20px;backdrop-filter:blur(6px)";
modal.innerHTML = '<div class="product" style="max-width:520px;width:100%;max-height:90vh;overflow:auto"><div class="img-wrap"></div><div class="info"><h3></h3><p></p><div class="price">Contact for Price</div><div class="actions"><button class="btn ghost close">Close</button><a class="btn wa" target="_blank" rel="noopener">' + WA_ICON + ' Order Now</a></div></div></div>';
document.body.appendChild(modal);
function openModal(p) {
  modal.querySelector(".img-wrap").innerHTML = p.image ? `<img src="${p.image}" alt="${p.name}" referrerpolicy="no-referrer">` : '<div class="ph">✦ Photo coming soon</div>';
  modal.querySelector("h3").textContent = p.name;
  modal.querySelector("p").textContent = p.desc;
  modal.querySelector(".wa").href = waLink(ORDER_NUMBER, p.name, p.image);
  modal.style.display = "grid";
}
modal.addEventListener("click", e => { if (e.target === modal || e.target.classList.contains("close")) modal.style.display = "none"; });
document.addEventListener("keydown", e => { if (e.key === "Escape") modal.style.display = "none"; });

// Mobile menu
const menu = $("#menu");
$("#burger").addEventListener("click", () => menu.classList.toggle("open"));
menu.addEventListener("click", e => { if (e.target.tagName === "A") menu.classList.remove("open"); });

// Scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// Loader
window.addEventListener("load", () => setTimeout(() => $("#loader").classList.add("done"), 900));
