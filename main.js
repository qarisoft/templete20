/* ════════════════════════════════════════════════════════════════
   LUMIÈRE BRIDAL COUTURE — Global Interaction Logic
   ════════════════════════════════════════════════════════════════ */

const LumiereApp = {
  // Mock Database
  products: [
    { id: 'p1', name: 'Silk Slip Dress', cat: 'wedding', price: 1500, img: './imgs/19.jpg', tag: 'Bestseller' },
    { id: 'p2', name: 'Midnight Sparkle', cat: 'evening', price: 2800, img: './imgs/20.jpg', tag: 'New' },
    { id: 'p3', name: 'Royal Grace', cat: 'ball', price: 6200, img: './imgs/22.jpg' },
    { id: 'p4', name: 'Obsidian Velvet', cat: 'evening', price: 3100, img: './imgs/23.jpg', tag: 'Limited' },
    { id: 'p5', name: 'Ivory Cascade', cat: 'wedding', price: 5800, img: './imgs/24.jpg' },
    { id: 'p6', name: 'Azure Dream', cat: 'evening', price: 3400, img: './imgs/25.jpg' },
    { id: 'p7', name: 'Rose Symphony', cat: 'ball', price: 4100, img: './imgs/26.jpg' },
    { id: 'p8', name: 'Golden Hour Gown', cat: 'evening', price: 3800, img: './imgs/27.jpg' },
    { id: 'p9', name: 'Ethereal Tulle', cat: 'wedding', price: 4500, img: './imgs/28.jpg' },
    { id: 'p10', name: 'Crimson Passion', cat: 'evening', price: 2900, img: './imgs/29.jpg' },
    { id: 'p11', name: 'Classic Silhouette', cat: 'ball', price: 7100, img: './imgs/30.jpg' },
    { id: 'p12', name: 'Pearl Essence', cat: 'wedding', price: 3200, img: './imgs/31.jpg' },
    { id: 'p13', name: 'Lavender Mist', cat: 'evening', price: 2600, img: './imgs/32.jpg' },
    { id: 'p14', name: 'Gilded Corset', cat: 'ball', price: 5400, img: './imgs/33.jpg' },
    { id: 'p15', name: 'Twilight Sparkle', cat: 'evening', price: 2100, img: './imgs/34.webp' },
    { id: 'p16', name: 'Diamond Drip', cat: 'wedding', price: 8900, img: './imgs/35.webp' },
    { id: 'p17', name: 'Enchanted Lace', cat: 'ball', price: 6700, img: './imgs/36.jpg' },
    { id: 'p18', name: 'Modern Muse', cat: 'wedding', price: 4200, img: './imgs/38.webp' },
    { id: 'p19', name: 'Vintage Glamour', cat: 'evening', price: 3700, img: './imgs/39.jpg' },
    { id: 'p20', name: 'Celestial Sphere', cat: 'ball', price: 5100, img: './imgs/40.jpg' },
    { id: 'p21', name: 'Opulent Dream', cat: 'ball', price: 9200, img: './imgs/120.jpg' }
  ],

  cart: JSON.parse(localStorage.getItem('lumiere_cart')) || [],

  init() {
    this.initLoader();
    this.initCursor();
    this.initNav();
    this.initSearch();
    this.updateCartBadge();
    this.renderFeaturedProducts();
    this.renderCollections();
    this.renderCart();
    this.initReveal();
    
    // Bind global add to cart buttons
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.add-to-cart');
      if (btn) {
        e.preventDefault();
        this.addToCart(btn.dataset.id);
      }
    });
  },

  initLoader() {
    const loader = document.getElementById('pageLoader');
    if (loader) {
      setTimeout(() => loader.classList.add('hidden'), 1200);
    }
  },

  initCursor() {
    const cursor = document.getElementById('cursorGlow');
    if (!cursor) return;
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });
  },

  initNav() {
    const nav = document.getElementById('nav');
    if (!nav) return;
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    });

    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    if (hamburger && navLinks) {
      hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('nav-open');
      });
    }
  },

  initSearch() {
    const btn = document.getElementById('searchToggle');
    const over = document.getElementById('searchOverlay');
    const close = document.getElementById('searchClose');
    if (!btn || !over || !close) return;
    btn.addEventListener('click', () => over.classList.add('open'));
    close.addEventListener('click', () => over.classList.remove('open'));
  },

  initReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(ent => {
        if (ent.isIntersecting) {
          ent.target.classList.add('visible');
          observer.unobserve(ent.target);
        }
      });
    }, { threshold: 0.15 });
    
    document.querySelectorAll('.reveal-section, .reveal-item').forEach(el => observer.observe(el));
  },

  addToCart(productId) {
    const product = this.products.find(p => p.id === productId);
    if (!product) return;
    
    const existing = this.cart.find(item => item.id === productId);
    if (existing) existing.quantity += 1;
    else this.cart.push({ ...product, quantity: 1 });
    
    localStorage.setItem('lumiere_cart', JSON.stringify(this.cart));
    this.updateCartBadge();
    this.showToast(`${product.name} added to bag!`);
  },

  removeFromCart(productId) {
    this.cart = this.cart.filter(item => item.id !== productId);
    localStorage.setItem('lumiere_cart', JSON.stringify(this.cart));
    this.updateCartBadge();
    this.renderCart();
  },

  updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    if (!badge) return;
    const count = this.cart.reduce((sum, item) => sum + item.quantity, 0);
    badge.textContent = count;
    if (count > 0) badge.classList.add('show');
    else badge.classList.remove('show');
  },

  showToast(msg) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
  },

  renderProductCard(product) {
    // Generate graceful fallback if image is missing
    const fallbackColor = product.cat === 'runway' ? '#e8d5c4' : (product.cat === 'evening' ? '#4a2c7a' : '#a0784a');
    return `
      <div class="product-card reveal-item">
        <div class="p-img-wrap">
          <img src="${product.img}" alt="${product.name}" onerror="this.closest('.p-img-wrap').style.background='linear-gradient(135deg, ${product.cat === 'runway' ? '#f8f0ea' : '#2d1b4e'}, ${fallbackColor})'"/>
          ${product.tag ? `<span class="p-tag">${product.tag}</span>` : ''}
          <div class="p-actions">
            <button class="p-btn add-to-cart" data-id="${product.id}">Add to Bag</button>
          </div>
        </div>
        <div class="p-info">
          <h3 class="p-name">${product.name}</h3>
          <p class="p-price">$${product.price.toLocaleString()}</p>
        </div>
      </div>
    `;
  },

  renderFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (!container) return;
    const featured = this.products.slice(0, 4);
    container.innerHTML = featured.map(p => this.renderProductCard(p)).join('');
  },

  renderCollections() {
    const container = document.getElementById('collectionsGrid');
    if (!container) return;
    
    const params = new URLSearchParams(window.location.search);
    const catFilt = params.get('cat');
    let toRender = this.products;
    
    if (catFilt) {
      toRender = this.products.filter(p => p.cat === catFilt);
      const title = document.getElementById('collectionsTitle');
      if (title) title.textContent = catFilt.charAt(0).toUpperCase() + catFilt.slice(1) + ' Collection';
    }
    
    if (toRender.length === 0) {
      container.innerHTML = '<p>No designs found in this collection currently.</p>';
    } else {
      container.innerHTML = toRender.map(p => this.renderProductCard(p)).join('');
    }
  },

  renderCart() {
    const container = document.getElementById('cartItems');
    const totalEl = document.getElementById('cartTotal');
    if (!container || !totalEl) return;

    if (this.cart.length === 0) {
      container.innerHTML = '<p class="empty-cart">Your shopping bag is currently empty.</p>';
      totalEl.textContent = '$0';
      return;
    }

    let total = 0;
    container.innerHTML = this.cart.map(item => {
      total += item.price * item.quantity;
      return `
        <div class="cart-item">
          <img src="${item.img}" alt="${item.name}" onerror="this.style.display='none'"/>
          <div class="c-info">
            <h4>${item.name}</h4>
            <p>Qty: ${item.quantity}</p>
            <p class="c-price">$${(item.price * item.quantity).toLocaleString()}</p>
          </div>
          <button class="c-remove" onclick="LumiereApp.removeFromCart('${item.id}')">✕ Remove</button>
        </div>
      `;
    }).join('');
    
    totalEl.textContent = '$' + total.toLocaleString();
  }
};

document.addEventListener('DOMContentLoaded', () => LumiereApp.init());
