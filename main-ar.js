/* ════════════════════════════════════════════════════════════════
   LUMIÈRE BRIDAL COUTURE — Arabic Interaction Logic
   ════════════════════════════════════════════════════════════════ */

const LumiereAppAR = {
  products: [
    { id: 'p1', name: 'فستان حرير منزلق', cat: 'wedding', price: 1500, img: './imgs/19.jpg', tag: 'الأكثر مبيعاً' },
    { id: 'p2', name: 'بريق منتصف الليل', cat: 'evening', price: 2800, img: './imgs/20.jpg', tag: 'جديد' },
    { id: 'p3', name: 'النعمة الملكية', cat: 'ball', price: 6200, img: './imgs/22.jpg' },
    { id: 'p4', name: 'مخمل سبج', cat: 'evening', price: 3100, img: './imgs/23.jpg', tag: 'محدود' },
    { id: 'p5', name: 'شلال عاجي', cat: 'wedding', price: 5800, img: './imgs/24.jpg' },
    { id: 'p6', name: 'حلم أزرق', cat: 'evening', price: 3400, img: './imgs/25.jpg' },
    { id: 'p7', name: 'سيمفونية وردية', cat: 'ball', price: 4100, img: './imgs/26.jpg' },
    { id: 'p8', name: 'فستان الساعة الذهبية', cat: 'evening', price: 3800, img: './imgs/27.jpg' },
    { id: 'p9', name: 'تول أثيري', cat: 'wedding', price: 4500, img: './imgs/28.jpg' },
    { id: 'p10', name: 'شغف قرمزي', cat: 'evening', price: 2900, img: './imgs/29.jpg' },
    { id: 'p11', name: 'صورة ظلية كلاسيكية', cat: 'ball', price: 7100, img: './imgs/30.jpg' },
    { id: 'p12', name: 'جوهر اللؤلؤ', cat: 'wedding', price: 3200, img: './imgs/31.jpg' },
    { id: 'p13', name: 'ضباب اللافندر', cat: 'evening', price: 2600, img: './imgs/32.jpg' },
    { id: 'p14', name: 'مشد مُذهب', cat: 'ball', price: 5400, img: './imgs/33.jpg' },
    { id: 'p15', name: 'بريق الشفق', cat: 'evening', price: 2100, img: './imgs/34.webp' },
    { id: 'p16', name: 'تقطير الماس', cat: 'wedding', price: 8900, img: './imgs/35.webp' },
    { id: 'p17', name: 'دانتيل مسحور', cat: 'ball', price: 6700, img: './imgs/36.jpg' },
    { id: 'p18', name: 'ملهمة حديثة', cat: 'wedding', price: 4200, img: './imgs/38.webp' },
    { id: 'p19', name: 'سحر الكلاسيكية', cat: 'evening', price: 3700, img: './imgs/39.jpg' },
    { id: 'p20', name: 'كرة سماوية', cat: 'ball', price: 5100, img: './imgs/40.jpg' },
    { id: 'p21', name: 'حلم فاخر', cat: 'ball', price: 9200, img: './imgs/120.jpg' }
  ],

  cart: JSON.parse(localStorage.getItem('lumiere_cart')) || [],

  init() {
    this.initLoader();
    this.initCursor();
    this.initNav();
    this.updateCartBadge();
    this.renderFeaturedProducts();
    this.renderCollections();
    this.renderCart();
    this.initReveal();
    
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
    if (loader) setTimeout(() => loader.classList.add('hidden'), 1200);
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
    if (nav) {
      window.addEventListener('scroll', () => {
        if (window.scrollY > 50) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
      });
    }

    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    if (hamburger && navLinks) {
      hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('nav-open');
      });
    }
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
    this.showToast(`تم إضافة ${product.name} إلى الحقيبة!`);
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
    return `
      <div class="product-card reveal-item" style="text-align: center;">
        <div class="p-img-wrap">
          <img src="${product.img}" alt="${product.name}"/>
          ${product.tag ? `<span class="p-tag">${product.tag}</span>` : ''}
          <div class="p-actions">
            <button class="p-btn add-to-cart" data-id="${product.id}">إضافة للحقيبة</button>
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
    container.innerHTML = this.products.slice(0, 4).map(p => this.renderProductCard(p)).join('');
  },

  renderCollections() {
    const container = document.getElementById('collectionsGrid');
    if (!container) return;
    
    const params = new URLSearchParams(window.location.search);
    const catFilt = params.get('cat');
    let toRender = this.products;
    
    if (catFilt) {
      toRender = this.products.filter(p => p.cat === catFilt);
    }
    
    if (toRender.length === 0) {
      container.innerHTML = '<p>لا توجد فساتين في هذه المجموعة حالياً.</p>';
    } else {
      container.innerHTML = toRender.map(p => this.renderProductCard(p)).join('');
    }
  },

  renderCart() {
    const container = document.getElementById('cartItems');
    const totalEl = document.getElementById('cartTotal');
    if (!container || !totalEl) return;

    if (this.cart.length === 0) {
      container.innerHTML = '<p class="empty-cart">حقيبة التسوق فارغة حالياً.</p>';
      totalEl.textContent = '$0';
      return;
    }

    let total = 0;
    container.innerHTML = this.cart.map(item => {
      total += item.price * item.quantity;
      return `
        <div class="cart-item">
          <img src="${item.img}" alt="${item.name}"/>
          <div class="c-info">
            <h4>${item.name}</h4>
            <p>الكمية: ${item.quantity}</p>
            <p class="c-price">$${(item.price * item.quantity).toLocaleString()}</p>
          </div>
          <button class="c-remove" onclick="LumiereAppAR.removeFromCart('${item.id}')">✕ إزالة</button>
        </div>
      `;
    }).join('');
    totalEl.textContent = '$' + total.toLocaleString();
  }
};

document.addEventListener('DOMContentLoaded', () => LumiereAppAR.init());
