/* ============================================
   PRODUCT DATA — Replace images & prices here
   ============================================ */

/* Helper: generate consistent gradient bg for cart items */
const bgMap = {
  burgers: 'linear-gradient(135deg, #FF6B35, #E4002B)',
  pizza: 'linear-gradient(135deg, #FFA000, #E65100)',
  chicken: 'linear-gradient(135deg, #E4002B, #B80022)',
  deals: 'linear-gradient(135deg, #FFC107, #FF6B35)',
  drinks: 'linear-gradient(135deg, #00BCD4, #0288D1)',
  sides: 'linear-gradient(135deg, #8BC34A, #558B2F)'
};

const emojiMap = {
  burgers: '🍔',
  pizza: '🍕',
  chicken: '🍗',
  deals: '🎉',
  drinks: '🥤',
  sides: '🍟'
};

const products = {
  burgers: [
    { id: 'b1', name: 'Zinger Burger', price: 350, emoji: '🍔', category: 'burgers', topSelling: true },
    { id: 'b2', name: 'Beef Burger', price: 320, emoji: '🥩', category: 'burgers', topSelling: true },
    { id: 'b3', name: 'Chicken Burger', price: 280, emoji: '🐔', category: 'burgers', topSelling: false },
    { id: 'b4', name: 'Double Cheeseburger', price: 450, emoji: '🧀', category: 'burgers', topSelling: true },
    { id: 'b5', name: 'Crispy Chicken Burger', price: 380, emoji: '🍗', category: 'burgers', topSelling: false },
    { id: 'b6', name: 'BBQ Burger', price: 400, emoji: '🥓', category: 'burgers', topSelling: false }
  ],
  pizza: [
    { id: 'p1', name: 'Chicken Fajita', price: 550, emoji: '🌶️', category: 'pizza', topSelling: true },
    { id: 'p2', name: 'Pepperoni', price: 600, emoji: '🍕', category: 'pizza', topSelling: false },
    { id: 'p3', name: 'Veggie Pizza', price: 450, emoji: '🥦', category: 'pizza', topSelling: false },
    { id: 'p4', name: 'BBQ Chicken Pizza', price: 650, emoji: '🍖', category: 'pizza', topSelling: true },
    { id: 'p5', name: 'Cheese Lovers', price: 500, emoji: '🧀', category: 'pizza', topSelling: false },
    { id: 'p6', name: 'Hawaiian Pizza', price: 580, emoji: '🍍', category: 'pizza', topSelling: false }
  ],
  chicken: [
    { id: 'c1', name: '4 Pc Chicken Bucket', price: 550, emoji: '🍗', category: 'chicken', topSelling: true },
    { id: 'c2', name: '6 Pc Chicken Bucket', price: 750, emoji: '🍗', category: 'chicken', topSelling: true },
    { id: 'c3', name: 'Chicken Wings (6 pcs)', price: 400, emoji: '🪽', category: 'chicken', topSelling: false },
    { id: 'c4', name: 'Chicken Strips (8 pcs)', price: 450, emoji: '🥓', category: 'chicken', topSelling: false },
    { id: 'c5', name: 'Popcorn Chicken', price: 320, emoji: '🍿', category: 'chicken', topSelling: true },
    { id: 'c6', name: 'Hot Wings (10 pcs)', price: 480, emoji: '🌶️', category: 'chicken', topSelling: false }
  ],
  deals: [
    { id: 'd1', name: 'Zinger Combo', price: 599, emoji: '🍔', category: 'deals', topSelling: true },
    { id: 'd2', name: 'Family Feast', price: 1499, emoji: '👨‍👩‍👧‍👦', category: 'deals', topSelling: true },
    { id: 'd3', name: 'Bucket Meal', price: 899, emoji: '🪣', category: 'deals', topSelling: false },
    { id: 'd4', name: 'Pizza Deal', price: 1199, emoji: '🍕', category: 'deals', topSelling: false },
    { id: 'd5', name: 'Burger Bundle (4 pcs)', price: 999, emoji: '🍔', category: 'deals', topSelling: true }
  ],
  drinks: [
    { id: 'dr1', name: 'Coca Cola', price: 80, emoji: '🥤', category: 'drinks', topSelling: false },
    { id: 'dr2', name: 'Sprite', price: 80, emoji: '🥤', category: 'drinks', topSelling: false },
    { id: 'dr3', name: 'Fanta', price: 80, emoji: '🥤', category: 'drinks', topSelling: false },
    { id: 'dr4', name: 'Milkshake', price: 250, emoji: '🥛', category: 'drinks', topSelling: true },
    { id: 'dr5', name: 'Fresh Juice', price: 200, emoji: '🧃', category: 'drinks', topSelling: false },
    { id: 'dr6', name: 'Mineral Water', price: 50, emoji: '💧', category: 'drinks', topSelling: false }
  ],
  sides: [
    { id: 's1', name: 'French Fries (Large)', price: 200, emoji: '🍟', category: 'sides', topSelling: true },
    { id: 's2', name: 'Onion Rings', price: 250, emoji: '🧅', category: 'sides', topSelling: false },
    { id: 's3', name: 'Coleslaw', price: 150, emoji: '🥗', category: 'sides', topSelling: false },
    { id: 's4', name: 'Potato Wedges', price: 220, emoji: '🥔', category: 'sides', topSelling: false },
    { id: 's5', name: 'Mac n Cheese', price: 350, emoji: '🧀', category: 'sides', topSelling: true },
    { id: 's6', name: 'Garlic Bread', price: 180, emoji: '🍞', category: 'sides', topSelling: false }
  ]
};

/* ============================================
   STATE
   ============================================ */
let cart = [];
let currentSlide = 0;
let slideInterval;
const totalSlides = 4;

/* ============================================
   DOM REFS
   ============================================ */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const topSellingGrid = $('#topSellingGrid');
const menuGrid = $('#menuGrid');
const menuTabs = $('#menuTabs');
const cartItems = $('#cartItems');
const cartSidebar = $('#cartSidebar');
const cartOverlay = $('#cartOverlay');
const cartBadge = $('#cartBadge');
const totalPrice = $('#totalPrice');
const whatsappBtn = $('#whatsappBtn');
const cartBtn = $('#cartBtn');
const cartClose = $('#cartClose');
const hamburger = $('#hamburger');
const navLinks = $('#navLinks');

/* ============================================
   RENDER PRODUCTS
   ============================================ */
function getBgClass(category) {
  const map = { burgers: 'burger-bg', pizza: 'pizza-bg', chicken: 'chicken-bg', deals: 'deal-bg', drinks: 'drink-bg', sides: 'sides-bg' };
  return map[category] || 'top-bg';
}

function createProductCard(product) {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.setAttribute('data-id', product.id);
  card.setAttribute('data-category', product.category);

  const bg = getBgClass(product.category);
  card.innerHTML = `
    <div class="card-image ${bg}">${product.emoji}</div>
    <div class="card-body">
      <h3>${product.name}</h3>
      <div class="price">Rs. ${product.price}</div>
      <button class="btn btn-primary btn-sm add-to-cart" data-id="${product.id}">
        <i class="fas fa-plus"></i> Add to Order
      </button>
    </div>
  `;

  card.querySelector('.add-to-cart').addEventListener('click', () => addToCart(product));
  return card;
}

function renderTopSelling() {
  const allProducts = Object.values(products).flat();
  const topItems = allProducts.filter(p => p.topSelling);
  topSellingGrid.innerHTML = '';
  topItems.forEach(p => topSellingGrid.appendChild(createProductCard(p)));
}

function renderMenu(category) {
  const items = products[category] || [];
  menuGrid.innerHTML = '';
  items.forEach(p => menuGrid.appendChild(createProductCard(p)));
}

/* ============================================
   TABS
   ============================================ */
let activeCategory = 'burgers';

menuTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('.tab-btn');
  if (!btn) return;
  $$('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  activeCategory = btn.dataset.category;
  renderMenu(activeCategory);
});

/* ============================================
   CART
   ============================================ */
function addToCart(product) {
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  showToast(`${product.name} added to order!`);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCartUI();
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
  } else {
    updateCartUI();
  }
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartUI() {
  /* Badge */
  const count = getCartCount();
  cartBadge.textContent = count;
  cartBadge.style.display = count > 0 ? 'flex' : 'none';

  /* Cart items */
  cartItems.innerHTML = '';
  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <i class="fas fa-shopping-bag"></i>
        <p>Your cart is empty!</p>
        <span>Add some delicious items from our menu</span>
      </div>
    `;
    totalPrice.textContent = 'Rs. 0';
    return;
  }

  cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <div class="cart-item-img" style="background: ${bgMap[item.category] || '#E4002B'}">${item.emoji}</div>
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <div class="item-price">Rs. ${item.price}</div>
        <div class="cart-item-actions">
          <button class="qty-btn dec-qty" data-id="${item.id}">−</button>
          <span class="qty-value">${item.qty}</span>
          <button class="qty-btn inc-qty" data-id="${item.id}">+</button>
        </div>
      </div>
      <div class="item-total">Rs. ${item.price * item.qty}</div>
    `;
    cartItems.appendChild(div);
  });

  /* Attach qty events */
  cartItems.querySelectorAll('.inc-qty').forEach(btn => {
    btn.addEventListener('click', () => updateQty(btn.dataset.id, 1));
  });
  cartItems.querySelectorAll('.dec-qty').forEach(btn => {
    btn.addEventListener('click', () => updateQty(btn.dataset.id, -1));
  });

  /* Total */
  totalPrice.textContent = `Rs. ${getCartTotal()}`;
}

/* ============================================
   CART SIDEBAR TOGGLE
   ============================================ */
function openCart() {
  cartSidebar.classList.add('open');
  cartOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartSidebar.classList.remove('open');
  cartOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

/* ============================================
   WHATSAPP INTEGRATION
   ============================================ */
function generateWhatsAppMessage() {
  if (cart.length === 0) {
    showToast('Your cart is empty! Add items before checkout.');
    return null;
  }

  let message = '🛵 *New Order from FastBite!*\n';
  message += '━━━━━━━━━━━━━━━━\n\n';
  message += '*Order Details:*\n';

  cart.forEach((item, i) => {
    message += `${i + 1}. ${item.name} × ${item.qty} = Rs. ${item.price * item.qty}\n`;
  });

  message += '\n━━━━━━━━━━━━━━━━\n';
  message += `*Total: Rs. ${getCartTotal()}*\n\n`;
  message += '━━━━━━━━━━━━━━━━\n';
  message += '👤 *Name:* [Your Name]\n';
  message += '📍 *Address:* [Your Address]\n';
  message += '📞 *Phone:* [Your Phone]\n';
  message += '💬 *Note:* [Any special request]\n\n';
  message += 'Thank you! 🎉';

  return `https://wa.me/923316672211?text=${encodeURIComponent(message)}`;
}

whatsappBtn.addEventListener('click', () => {
  const link = generateWhatsAppMessage();
  if (link) {
    window.open(link, '_blank');
  }
});

/* ============================================
   SLIDER
   ============================================ */
const slider = $('#slider');
const slides = $$('.slide');
const dots = $$('.dot');

function goToSlide(index) {
  if (index < 0) index = totalSlides - 1;
  if (index >= totalSlides) index = 0;
  currentSlide = index;

  slides.forEach((s, i) => {
    s.classList.toggle('active', i === index);
  });
  dots.forEach((d, i) => {
    d.classList.toggle('active', i === index);
  });
  resetSliderInterval();
}

function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }

function resetSliderInterval() {
  clearInterval(slideInterval);
  slideInterval = setInterval(nextSlide, 5000);
}

$('#sliderNext').addEventListener('click', nextSlide);
$('#sliderPrev').addEventListener('click', prevSlide);

dots.forEach(dot => {
  dot.addEventListener('click', () => goToSlide(parseInt(dot.dataset.index)));
});

/* Keyboard nav */
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') nextSlide();
  if (e.key === 'ArrowLeft') prevSlide();
});

/* Touch / swipe support for slider */
let touchStartX = 0;
let touchEndX = 0;

const sliderContainer = $('.slider-container');
sliderContainer.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });
sliderContainer.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  const diff = touchStartX - touchEndX;
  if (Math.abs(diff) > 50) {
    if (diff > 0) nextSlide();
    else prevSlide();
  }
}, { passive: true });

/* Init */
slideInterval = setInterval(nextSlide, 5000);

/* ============================================
   MOBILE MENU
   ============================================ */
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

/* ============================================
   TOAST
   ============================================ */
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ============================================
   SCROLL ANIMATION (Intersection Observer)
   ============================================ */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.section-padding').forEach(section => {
  section.classList.add('fade-up');
  observer.observe(section);
});

/* Also observe feature cards individually */
document.querySelectorAll('.feature-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.1}s`;
  card.classList.add('fade-up');
  observer.observe(card);
});

/* ============================================
   NAVBAR SCROLL EFFECT
   ============================================ */
window.addEventListener('scroll', () => {
  const navbar = $('#navbar');
  if (window.scrollY > 100) {
    navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
    navbar.style.background = 'rgba(26, 26, 46, 0.97)';
  } else {
    navbar.style.boxShadow = 'none';
    navbar.style.background = 'var(--dark)';
  }
});

/* ============================================
   INIT
   ============================================ */
renderTopSelling();
renderMenu('burgers');
updateCartUI();
