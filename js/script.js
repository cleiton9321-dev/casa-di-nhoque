/* =========================================================
   CASA DI NHOQUE — FUNCIONALIDADES
   Edite os dados dos produtos e links na área CONFIGURAÇÃO.
========================================================= */

/* -------------------------
   1. CONFIGURAÇÃO RÁPIDA
------------------------- */
const CONFIG = {
  // Número público exibido no perfil do Google Maps.
  // Formato internacional: 55 + DDD + número, somente dígitos.
  whatsapp: "551192209-2425",

  // Cole aqui o endereço do cardápio externo atual.
  // Deixe vazio enquanto não tiver o link confirmado.
  externalMenuUrl: "",

  // O site é uma demonstração: preços não foram informados.
  showPrice: false
};

/* -------------------------
   2. PRODUTOS DO CARDÁPIO
   Edite nomes, descrições, categorias e imagens aqui.
   Categorias: tradicional, recheado, doce, especial.
------------------------- */
const products = [
  {
    id: 1,
    name: "Nhoque tradicional",
    category: "tradicional",
    label: "Clássico",
    description: "Uma das opções tradicionais da Casa Di Nhoque. Consulte os sabores disponíveis.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 2,
    name: "Nhoque recheado",
    category: "recheado",
    label: "Recheado",
    description: "Opções recheadas para quem gosta de experimentar novas combinações.",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 3,
    name: "Nhoque doce",
    category: "doce",
    label: "Doce",
    description: "Alternativas doces para completar sua experiência. Consulte as opções disponíveis.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 4,
    name: "Nhoque especial",
    category: "especial",
    label: "Especial",
    description: "Uma seleção especial da casa. Consulte a disponibilidade e os sabores.",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 5,
    name: "Mussarela e manjericão",
    category: "recheado",
    label: "Recheado",
    description: "Sabor listado no cardápio divulgado pela Casa Di Nhoque.",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 6,
    name: "Ricota com espinafre",
    category: "especial",
    label: "Especial",
    description: "Sabor listado no cardápio divulgado pela Casa Di Nhoque.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 7,
    name: "Romeu e Julieta",
    category: "doce",
    label: "Doce",
    description: "Opção doce listada no cardápio divulgado pela Casa Di Nhoque.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 8,
    name: "Batata-doce",
    category: "tradicional",
    label: "Tradicional",
    description: "Uma das opções listadas no cardápio divulgado pela Casa Di Nhoque.",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 9,
    name: "Ricota e amêndoas",
    category: "especial",
    label: "Especial",
    description: "Opção especial listada no cardápio divulgado pela Casa Di Nhoque.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85"
  }
];

/* -------------------------
   3. ESTADO DA PÁGINA
------------------------- */
let activeCategory = "todos";
let searchTerm = "";
let cart = [];
let selectedProductId = null;
let toastTimer;

/* -------------------------
   4. ELEMENTOS HTML
------------------------- */
const productGrid = document.querySelector("#productGrid");
const resultCount = document.querySelector("#resultCount");
const emptyState = document.querySelector("#emptyState");
const cartCount = document.querySelector("#cartCount");
const cartItems = document.querySelector("#cartItems");
const cartEmpty = document.querySelector("#cartEmpty");
const drawerCount = document.querySelector("#drawerCount");
const cartBackdrop = document.querySelector("#cartBackdrop");
const productModal = document.querySelector("#productModal");
const toast = document.querySelector("#toast");

/* -------------------------
   5. FUNÇÕES AUXILIARES
------------------------- */
function categoryName(category) {
  const names = {
    tradicional: "Tradicionais",
    recheado: "Recheados",
    doce: "Doces",
    especial: "Especiais"
  };
  return names[category] || "Cardápio";
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function openWhatsApp(message) {
  const number = CONFIG.whatsapp.replace(/\D/g, "");
  if (!number) {
    showToast("Configure o número do WhatsApp no arquivo js/script.js.");
    return;
  }
  const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

/* -------------------------
   6. RENDERIZAÇÃO DO CARDÁPIO
------------------------- */
function getFilteredProducts() {
  return products.filter(product => {
    const matchesCategory = activeCategory === "todos" || product.category === activeCategory;
    const searchableText = `${product.name} ${product.description} ${product.label}`.toLowerCase();
    const matchesSearch = searchableText.includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });
}

function renderProducts() {
  const filtered = getFilteredProducts();

  productGrid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85'">
        <span class="product-tag">${product.label}</span>
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-meta">${CONFIG.showPrice && product.price ? product.price : "Consulte disponibilidade"}</div>
        <div class="product-actions">
          <button type="button" data-add="${product.id}">Adicionar +</button>
          <button type="button" data-details="${product.id}">Ver detalhes</button>
        </div>
      </div>
    </article>
  `).join("");

  resultCount.textContent = `${filtered.length} ${filtered.length === 1 ? "opção" : "opções"}`;
  emptyState.hidden = filtered.length > 0;
  productGrid.hidden = filtered.length === 0;
}

function setCategory(category) {
  activeCategory = category;
  document.querySelectorAll("[data-category]").forEach(button => {
    button.classList.toggle("is-active", button.dataset.category === category);
  });
  renderProducts();
}

/* -------------------------
   7. DETALHES DO PRODUTO
------------------------- */
function openProductModal(productId) {
  const product = products.find(item => item.id === Number(productId));
  if (!product) return;

  selectedProductId = product.id;
  document.querySelector("#modalImage").src = product.image;
  document.querySelector("#modalImage").alt = product.name;
  document.querySelector("#modalCategory").textContent = categoryName(product.category);
  document.querySelector("#modalTitle").textContent = product.name;
  document.querySelector("#modalDescription").textContent = product.description;
  productModal.hidden = false;
  document.body.classList.add("no-scroll");
}

function closeProductModal() {
  productModal.hidden = true;
  if (cartBackdrop.hidden) document.body.classList.remove("no-scroll");
}

/* -------------------------
   8. CARRINHO / PEDIDO
------------------------- */
function addToCart(productId) {
  const product = products.find(item => item.id === Number(productId));
  if (!product) return;

  const existingItem = cart.find(item => item.id === product.id);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
  showToast(`${product.name} adicionado ao pedido.`);
}

function changeQuantity(productId, amount) {
  const item = cart.find(product => product.id === Number(productId));
  if (!item) return;

  item.quantity += amount;
  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== item.id);
  }
  updateCart();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== Number(productId));
  updateCart();
}

function updateCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;
  drawerCount.textContent = `(${totalItems})`;
  cartEmpty.hidden = cart.length > 0;
  cartItems.hidden = cart.length === 0;
  document.querySelector("#sendOrder").disabled = cart.length === 0;

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-row">
      <img src="${item.image}" alt="">
      <div>
        <h3>${item.name}</h3>
        <small>${categoryName(item.category)}</small>
        <div class="quantity-control">
          <button type="button" data-quantity="${item.id}" data-change="-1" aria-label="Diminuir quantidade">−</button>
          <span>${item.quantity}</span>
          <button type="button" data-quantity="${item.id}" data-change="1" aria-label="Aumentar quantidade">+</button>
        </div>
      </div>
      <button class="remove-item" type="button" data-remove="${item.id}">Remover</button>
    </div>
  `).join("");
}

function openCart() {
  cartBackdrop.hidden = false;
  document.body.classList.add("no-scroll");
}

function closeCart() {
  cartBackdrop.hidden = true;
  if (productModal.hidden) document.body.classList.remove("no-scroll");
}

function sendOrder() {
  if (cart.length === 0) return;

  const orderType = document.querySelector("#orderType").value;
  const lines = cart.map(item => `• ${item.name} — quantidade: ${item.quantity}`);
  const message = [
    "Olá! Gostaria de consultar/fazer este pedido na Casa Di Nhoque:",
    "",
    ...lines,
    "",
    `Preferência: ${orderType}.`,
    "",
    "Podem confirmar valores, disponibilidade e próximos passos?"
  ].join("\n");

  openWhatsApp(message);
}

/* -------------------------
   9. EVENTOS
------------------------- */
document.querySelector("#categoryGrid").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  setCategory(button.dataset.category);
  document.querySelector("#cardapio").scrollIntoView({ behavior: "smooth" });
});

document.querySelector("#filterTabs").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (button) setCategory(button.dataset.category);
});

productGrid.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  const detailsButton = event.target.closest("[data-details]");
  if (addButton) addToCart(addButton.dataset.add);
  if (detailsButton) openProductModal(detailsButton.dataset.details);
});

document.querySelector("#modalAddButton").addEventListener("click", () => {
  if (selectedProductId !== null) addToCart(selectedProductId);
  closeProductModal();
});

document.querySelectorAll("[data-close-modal]").forEach(button => {
  button.addEventListener("click", closeProductModal);
});

productModal.addEventListener("click", event => {
  if (event.target === productModal) closeProductModal();
});

document.querySelector("#openCart").addEventListener("click", openCart);
document.querySelector("#closeCart").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", event => {
  if (event.target === cartBackdrop) closeCart();
});

cartItems.addEventListener("click", event => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");

  if (quantityButton) {
    changeQuantity(quantityButton.dataset.quantity, Number(quantityButton.dataset.change));
  }
  if (removeButton) removeFromCart(removeButton.dataset.remove);
});

document.querySelector("#sendOrder").addEventListener("click", sendOrder);

document.querySelector("#clearCart").addEventListener("click", () => {
  cart = [];
  updateCart();
  showToast("Pedido limpo.");
});

/* Busca */
document.querySelector("#searchToggle").addEventListener("click", () => {
  const searchBar = document.querySelector("#searchBar");
  searchBar.hidden = !searchBar.hidden;
  if (!searchBar.hidden) document.querySelector("#searchInput").focus();
});

document.querySelector("#searchInput").addEventListener("input", event => {
  searchTerm = event.target.value.trim();
  renderProducts();
});

document.querySelector("#clearSearch").addEventListener("click", () => {
  document.querySelector("#searchInput").value = "";
  searchTerm = "";
  setCategory("todos");
  renderProducts();
});

document.querySelector("#resetFilters").addEventListener("click", () => {
  searchTerm = "";
  document.querySelector("#searchInput").value = "";
  setCategory("todos");
});

/* Menu externo: link configurável */
document.querySelector("#externalMenuButton").addEventListener("click", () => {
  if (CONFIG.externalMenuUrl) {
    window.open(CONFIG.externalMenuUrl, "_blank", "noopener,noreferrer");
  } else {
    showToast("Adicione o link confirmado do cardápio externo em js/script.js.");
  }
});

/* WhatsApp do contato */
document.querySelector("#contactWhatsApp").addEventListener("click", event => {
  event.preventDefault();
  openWhatsApp("Olá! Gostaria de conhecer as opções da Casa Di Nhoque.");
});

/* Menu mobile */
const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

/* Tecla ESC fecha janelas */
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeProductModal();
    closeCart();
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

/* Inicialização */
renderProducts();
updateCart();
