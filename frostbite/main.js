/* =============================================
   FROSTBITE ICE CREAM — main.js
   ============================================= */

/* ── MENU DATA ── */
const MENU_DATA = {
  scoops: [
    { id: 's1', emoji: '🍫', name: 'Double Chocolate',  desc: 'Two scoops of pure Belgian chocolate', price: 160 },
    { id: 's2', emoji: '🍦', name: 'Vanilla Dream',     desc: 'Single scoop of Madagascar vanilla',   price: 100 },
    { id: 's3', emoji: '🌈', name: 'Rainbow Trio',      desc: 'Any 3 flavors of your choice',         price: 220 },
    { id: 's4', emoji: '🍓', name: 'Berry Bliss',       desc: 'Strawberry + blueberry duo',           price: 180 },
  ],
  cones: [
    { id: 'c1', emoji: '🍦', name: 'Classic Waffle Cone',   desc: 'Fresh-baked waffle with your choice flavor', price: 140 },
    { id: 'c2', emoji: '🤎', name: 'Choco-Dipped Cone',     desc: 'Dark chocolate coated crispy cone',          price: 165 },
    { id: 'c3', emoji: '🌸', name: 'Rolled Taiyaki Cone',   desc: 'Japanese-style fish cone with matcha',       price: 195 },
    { id: 'c4', emoji: '✨', name: 'Sprinkle Tornado',      desc: 'Soft serve swirl with rainbow sprinkles',    price: 150 },
  ],
  sundaes: [
    { id: 'su1', emoji: '🍨', name: 'Hot Fudge Sundae',       desc: 'Warm fudge, whipped cream, cherry top',      price: 250 },
    { id: 'su2', emoji: '🍌', name: 'Banana Split',           desc: 'Banana, 3 scoops, nuts, caramel sauce',      price: 290 },
    { id: 'su3', emoji: '🫐', name: 'Berry Crumble Sundae',   desc: 'Mixed berries, oat crumble, vanilla',        price: 270 },
    { id: 'su4', emoji: '🍰', name: 'Brownie Bliss',          desc: 'Warm brownie + 2 scoops + drizzle',          price: 310 },
  ],
  shakes: [
    { id: 'sh1', emoji: '🥤', name: 'Classic Choco Shake',       desc: 'Thick Belgian chocolate milkshake',           price: 180 },
    { id: 'sh2', emoji: '🍓', name: 'Strawberry Smash',          desc: 'Fresh strawberries blended with ice cream',   price: 190 },
    { id: 'sh3', emoji: '☕', name: 'Cold Brew Coffee Shake',    desc: 'Espresso + vanilla bean ice cream',           price: 210 },
    { id: 'sh4', emoji: '🥭', name: 'Mango Lassi Shake',         desc: 'Alphonso mango with yogurt base',             price: 200 },
  ],
};

const FEATURED_DATA = [
  { id: 'f1', emoji: '🍫', name: 'Belgian Chocolate',  price: 120, cls: 'fc-choc',  badge: '<span class="flavor-badge badge-hot">🔥 Hot</span>', desc: 'Rich, velvety dark chocolate blended with real Belgian cocoa — pure indulgence.' },
  { id: 'f2', emoji: '🍦', name: 'Madagascar Vanilla', price: 100, cls: 'fc-van',   badge: '',                                                      desc: 'Smooth, creamy vanilla bean straight from Madagascar farms. A timeless classic.' },
  { id: 'f3', emoji: '🍓', name: 'Garden Strawberry',  price: 110, cls: 'fc-straw', badge: '<span class="flavor-badge badge-new">✨ New</span>',   desc: 'Bursting with fresh strawberry flavor, swirled with real fruit compote.' },
  { id: 'f4', emoji: '🥭', name: 'Alphonso Mango',     price: 130, cls: 'fc-mango', badge: '<span class="flavor-badge badge-hot">🔥 Hot</span>',  desc: 'The king of mangoes meets the king of desserts. Tropical bliss in every scoop.' },
  { id: 'f5', emoji: '🌿', name: 'Mint Choco Chip',    price: 125, cls: 'fc-mint',  badge: '',                                                      desc: 'Cool, refreshing mint with generous dark chocolate chips for crunch and contrast.' },
  { id: 'f6', emoji: '🫐', name: 'Wild Blueberry',     price: 135, cls: 'fc-blue',  badge: '<span class="flavor-badge badge-new">✨ New</span>',   desc: 'Handpicked wild blueberries folded into creamy vanilla — vibrant and tangy.' },
];

/* ── CART STATE ── */
let cart = [];

function getItemTotal() {
  return cart.reduce((sum, i) => sum + i.price * i.qty, 0);
}

function getCartCount() {
  return cart.reduce((sum, i) => sum + i.qty, 0);
}

/* ── CART OPERATIONS ── */
function addToCart(id, name, price, emoji) {
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, name, price, emoji, qty: 1 });
  }
  updateCartBadge();
  showToast(`🛒 ${name} added to your order!`);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  renderCartItems();
  updateCartBadge();
  updateSummary();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  renderCartItems();
  updateSummary();
}

/* ── TOAST ── */
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.style.opacity = '1';
  t.style.transform = 'translateX(-50%) translateY(0)';
  clearTimeout(t._timer);
  t._timer = setTimeout(() => {
    t.style.opacity = '0';
    t.style.transform = 'translateX(-50%) translateY(20px)';
  }, 2600);
}

/* ── CART BADGE ── */
function updateCartBadge() {
  const count = getCartCount();
  const btn = document.querySelector('.float-order');
  let badge = btn.querySelector('.cart-badge');
  if (count > 0) {
    if (!badge) {
      badge = document.createElement('span');
      badge.className = 'cart-badge';
      btn.appendChild(badge);
    }
    badge.textContent = count;
  } else {
    if (badge) badge.remove();
  }
}

/* ── ORDER MODAL ── */
function openOrderModal() {
  const overlay = document.getElementById('orderModal');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  renderCartItems();
  updateSummary();
  document.getElementById('orderSuccess').classList.remove('show');
  document.getElementById('orderFormWrap').style.display = '';
}

function closeOrderModal() {
  document.getElementById('orderModal').classList.remove('open');
  document.body.style.overflow = '';
}

function renderCartItems() {
  const list = document.getElementById('cartList');
  const empty = document.getElementById('cartEmpty');
  if (cart.length === 0) {
    list.style.display = 'none';
    empty.style.display = 'block';
    document.getElementById('orderFormWrap').style.display = 'none';
    return;
  }
  list.style.display = 'flex';
  empty.style.display = 'none';
  document.getElementById('orderFormWrap').style.display = '';
  list.innerHTML = cart.map(item => `
    <div class="cart-item" id="ci-${item.id}">
      <span class="cart-item-emoji">${item.emoji}</span>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">₹${item.price} each</div>
      </div>
      <div class="cart-qty">
        <button class="qty-btn" onclick="changeQty('${item.id}', -1)">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty('${item.id}', +1)">+</button>
      </div>
      <button class="cart-item-del" onclick="removeFromCart('${item.id}')" title="Remove">✕</button>
    </div>
  `).join('');
}

function updateSummary() {
  const subtotal  = getItemTotal();
  const delivery  = subtotal > 0 ? 40 : 0;
  const discount  = subtotal >= 500 ? 50 : 0;
  const total     = subtotal + delivery - discount;
  document.getElementById('sumSubtotal').textContent = `₹${subtotal}`;
  document.getElementById('sumDelivery').textContent = delivery > 0 ? `₹${delivery}` : 'Free';
  document.getElementById('sumDiscount').textContent = discount > 0 ? `-₹${discount}` : '₹0';
  document.getElementById('sumTotal').textContent    = `₹${total}`;
  document.getElementById('sumItemCount').textContent = `${getCartCount()} item${getCartCount() !== 1 ? 's' : ''}`;
}

/* ── PLACE ORDER ── */
function placeOrder(e) {
  e.preventDefault();
  if (cart.length === 0) { showToast('🍦 Add items first!'); return; }
  const btn = document.getElementById('placeOrderBtn');
  btn.disabled = true;
  btn.textContent = 'Placing Order…';
  setTimeout(() => {
    const orderId = 'FB' + Date.now().toString().slice(-6);
    document.getElementById('orderFormWrap').style.display = 'none';
    const success = document.getElementById('orderSuccess');
    success.classList.add('show');
    document.getElementById('orderIdDisplay').textContent = `Order #${orderId}`;
    cart = [];
    updateCartBadge();
    btn.disabled = false;
    btn.textContent = '🍦 Place Order →';
    showToast('🎉 Order placed successfully!');
  }, 1600);
}

/* ── MENU TABS ── */
function switchTab(btn, tabId) {
  document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.menu-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(tabId).classList.add('active');
}

/* ── RENDER MENU ── */
function renderMenu() {
  const panels = { scoops: 'scoops', cones: 'cones', sundaes: 'sundaes', shakes: 'shakes' };
  for (const [key, id] of Object.entries(panels)) {
    const panel = document.getElementById(id);
    panel.innerHTML = MENU_DATA[key].map(item => `
      <div class="menu-item">
        <div class="menu-icon">${item.emoji}</div>
        <div class="menu-info">
          <div class="menu-name">${item.name}</div>
          <div class="menu-desc">${item.desc}</div>
          <div class="menu-price">₹${item.price}</div>
        </div>
        <button class="menu-add-btn" onclick="addToCart('${item.id}','${item.name}',${item.price},'${item.emoji}')">+ Add</button>
      </div>
    `).join('');
  }
}

/* ── RENDER FEATURED ── */
function renderFeatured() {
  const grid = document.getElementById('flavorsGrid');
  grid.innerHTML = FEATURED_DATA.map(f => `
    <div class="flavor-card ${f.cls}">
      <div class="flavor-img">${f.emoji}${f.badge}</div>
      <div class="flavor-body">
        <div class="flavor-name">${f.name}</div>
        <div class="flavor-desc">${f.desc}</div>
        <div class="flavor-footer">
          <span class="flavor-price">₹${f.price}</span>
          <button class="add-btn" onclick="addToCart('${f.id}','${f.name}',${f.price},'${f.emoji}')">+ Add</button>
        </div>
      </div>
    </div>
  `).join('');
}

/* ── SCROLL REVEAL ── */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.flavor-card, .menu-item, .offer-card, .contact-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(22px)';
    el.style.transition = (el.style.transition || '') + ', opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
}

/* ── OFFER CTA ── */
function initOfferButtons() {
  document.querySelectorAll('.offer-cta').forEach(btn => {
    btn.addEventListener('click', () => {
      showToast('🎉 Offer applied! Visit us or order now to redeem.');
    });
  });
}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  /* Loader */
  window.addEventListener('load', () => {
    setTimeout(() => document.getElementById('loader').classList.add('hidden'), 1800);
  });

  /* Sticky nav */
  window.addEventListener('scroll', () => {
    document.getElementById('mainNav').classList.toggle('scrolled', window.scrollY > 40);
  });

  /* Mobile nav close */
  window.closeMobileNav = function() {
    document.getElementById('mobileNav').classList.remove('open');
  };

  /* Close modal on overlay click */
  document.getElementById('orderModal').addEventListener('click', function(e) {
    if (e.target === this) closeOrderModal();
  });

  /* ESC to close */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeOrderModal();
  });

  /* Render dynamic content */
  renderFeatured();
  renderMenu();

  /* Init extras */
  initScrollReveal();
  initOfferButtons();

  /* Expose globals */
  window.switchTab       = switchTab;
  window.openOrderModal  = openOrderModal;
  window.closeOrderModal = closeOrderModal;
  window.placeOrder      = placeOrder;
  window.removeFromCart  = removeFromCart;
  window.changeQty       = changeQty;
  window.addToCart       = addToCart;
  window.showToast       = showToast;
});
