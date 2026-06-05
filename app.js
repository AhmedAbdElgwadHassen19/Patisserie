/* Dolcia House - Vanilla JavaScript Application Logic */

// --- 1. TAILWIND CONFIGURATION ---
tailwind.config = {
  theme: {
    extend: {
      colors: {
        berry: {
          50: '#FFF1F2',
          100: '#FFE4E6',
          200: '#FECDD3',
          300: '#FDA4AF',
          400: '#FB7185',
          500: '#F43F5E',
          600: '#E11D48',
          700: '#BE185D', // primary plum/berry
          800: '#9D174D',
          900: '#881337',
        },
        gold: {
          50: '#FEFBF0',
          100: '#FDF7DF',
          200: '#FBEFB3',
          500: '#D97706',
          600: '#B45309', // accent warm gold
          700: '#92400E',
        },
        cream: {
          50: '#FFFDF9', // soft cream background
          100: '#FAF6EF', // soft cream dark
          200: '#F3EDE2',
        }
      },
      fontFamily: {
        cairo: ['Cairo', 'sans-serif'],
        amiri: ['Amiri', 'serif'],
      }
    }
  }
};

// --- 2. PRODUCT DATA WITH REAL PREMIUM IMAGES ---
const products = [
  // Category 1: الكيك والتورتات
  {
    id: 1,
    name: 'تورتة الشوكولاتة البلجيكية الفاخرة',
    description: 'كيك الشوكولاتة الغني بكريمة فدج الكاكاو الفاخرة ورقائق الشوكولاتة البلجيكية.',
    category: 'cakes',
    categoryName: 'الكيك والتورتات',
    price: 950,
    oldPrice: 1150,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    badge: 'الأكثر طلباً'
  },
  {
    id: 2,
    name: 'تورتة الفراولة والكريمة الطازجة',
    description: 'طبقات من الكيك الإسفنجي الهش المحشو بكريمة الفانيليا الغنية وقطع الفراولة الطازجة.',
    category: 'cakes',
    categoryName: 'الكيك والتورتات',
    price: 820,
    oldPrice: null,
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80',
    badge: 'جديد'
  },
  {
    id: 3,
    name: 'تورتة الريد فيلفت المخملية',
    description: 'الكيكة الحمراء المخملية الكلاسيكية بقطع الكريمة الحامضة الغنية ورقائق الشوكولاتة.',
    category: 'cakes',
    categoryName: 'الكيك والتورتات',
    price: 780,
    oldPrice: 900,
    image: 'data:image/jpeg;base64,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',
    badge: null
  },

  // Category 2: التشيز كيك
  {
    id: 4,
    name: 'تشيز كيك نيويورك بالتوت البري',
    description: 'تشيز كيك كريمي مخبوز على الطريقة النيويوركية الكلاسيكية مغطاة بصوص التوت البري المنعش.',
    category: 'cheesecake',
    categoryName: 'التشيز كيك',
    price: 420,
    oldPrice: 480,
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&q=80',
    badge: 'الأكثر مبيعاً'
  },
  {
    id: 5,
    name: 'تشيز كيك الفستق والورد الفاخرة',
    description: 'مزيج فاخر من كريمة الجبن الغنية ونكهة الفستق الحلبي مع لمسة من ماء الورد.',
    category: 'cheesecake',
    categoryName: 'التشيز كيك',
    price: 550,
    oldPrice: null,
    image: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=600&q=80',
    badge: 'مميز'
  },
  {
    id: 6,
    name: 'تشيز كيك الكراميل المملح والبيكان',
    description: 'قاعدة بسكويت مقرمشة مغطاة بجبن الموس وصوص الكراميل المملح مع حبات البيكان.',
    category: 'cheesecake',
    categoryName: 'التشيز كيك',
    price: 490,
    oldPrice: null,
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80',
    badge: null
  },

  // Category 3: الكوكيز والماكارون
  {
    id: 7,
    name: 'علبة كوكيز الشوكولاتة البلجيكية',
    description: 'قطع كوكيز هشة غنية بقطع الشوكولاتة الداكنة والشوكولاتة بالحليب.',
    category: 'cookies',
    categoryName: 'الكوكيز والماكارون',
    price: 250,
    oldPrice: null,
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&q=80',
    badge: 'خبز طازج'
  },
  {
    id: 8,
    name: 'علبة كوكيز اللوتس المقرمشة (12 قطعة)',
    description: 'كوكيز الزبدة الغنية بقطع وحشوة كريمة بسكويت اللوتس المقرمشة.',
    category: 'cookies',
    categoryName: 'الكوكيز والماكارون',
    price: 280,
    oldPrice: null,
    image: 'data:image/jpeg;base64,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',
    badge: null
  },
  {
    id: 9,
    name: 'علبة ماكارون فرنسي مشكل (10 قطع)',
    description: 'ماكارون فرنسي هش بحشوات متنوعة: فستق، توت، شوكولاتة، كراميل، وفانيليا.',
    category: 'cookies',
    categoryName: 'الكوكيز والماكارون',
    price: 320,
    oldPrice: 380,
    image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=600&q=80',
    badge: 'هدية مميزة'
  },

  // Category 4: علب الهدايا والتارت
  {
    id: 10,
    name: 'تارت الفواكه الموسمية الكبير',
    description: 'تارت مقرمش بحشوة كريمة الباستري الغنية ومغطى بتشكيلة من الفواكه الطازجة.',
    category: 'gifts',
    categoryName: 'علب الهدايا والتارت',
    price: 390,
    oldPrice: null,
    image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=600&q=80',
    badge: null
  },
  {
    id: 11,
    name: 'ميني تارت الشوكولاتة والكراميل',
    description: 'تشكيلة من الميني تارت الفاخر بحشوات غنية بالشوكولاتة والكراميل والمكسرات.',
    category: 'gifts',
    categoryName: 'علب الهدايا والتارت',
    price: 310,
    oldPrice: null,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80',
    badge: 'جديد'
  },
  {
    id: 12,
    name: 'بوكس هدايا السعادة المتنوع',
    description: 'بوكس فاخر يحتوي على تشكيلة من الكوكيز، الماكارون، وقطع البراونيز الغنية.',
    category: 'gifts',
    categoryName: 'علب الهدايا والتارت',
    price: 450,
    oldPrice: 520,
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&q=80',
    badge: 'تغليف فاخر'
  }
];

// --- 3. STATE VARIABLES ---
let orders = JSON.parse(localStorage.getItem('dh_orders')) || [];
let cart = JSON.parse(localStorage.getItem('dh_cart')) || [];

// Admin View State
let activeAdminTab = 'dashboard';
let currentAdminPage = 1;
const itemsPerPage = 5;
let orderSearchQuery = '';
let activeStatusFilter = 'الكل';
let activeCityFilter = 'الكل';
let selectedOrderForModal = null;

// Storefront Filter State
let activeCategory = 'all';

// --- 4. FORMATTING HELPERS ---
const currencyFormatter = new Intl.NumberFormat('ar-EG', {
  style: 'currency',
  currency: 'EGP',
  maximumFractionDigits: 0
});

function formatPrice(amount) {
  return currencyFormatter.format(amount).replace('جم', 'ج.م');
}

function formatDate(dateStr) {
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('ar-EG', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

// Initialize seed data if empty
function initializeOrders() {
  if (orders.length === 0) {
    const initialSeedOrders = [
      {
        id: 'DH-2026-1001',
        customerName: 'أحمد رأفت',
        phone: '01067891234',
        city: 'القاهرة',
        address: '١٢ شارع حسن المأمون، مدينة نصر',
        status: 'تم التسليم',
        date: '2026-06-01',
        notes: 'التوصيل بعد العصر من فضلك الكيك هدية بمناسبة النجاح',
        items: [{ productId: 1, quantity: 1 }, { productId: 7, quantity: 1 }]
      },
      {
        id: 'DH-2026-1002',
        customerName: 'سارة الشافعي',
        phone: '01245678912',
        city: 'الجيزة',
        address: '٨ شارع البطل أحمد عبد العزيز، المهندسين',
        status: 'تم التسليم',
        date: '2026-06-01',
        notes: '',
        items: [{ productId: 3, quantity: 1 }]
      },
      {
        id: 'DH-2026-1003',
        customerName: 'مصطفى محمود',
        phone: '01198765432',
        city: 'الإسكندرية',
        address: '٢٤ شارع شعراوي، لوران',
        status: 'مؤكد',
        date: '2026-06-02',
        notes: 'يرجى كتابة عيد ميلاد سعيد مصطفى على الكيك',
        items: [{ productId: 7, quantity: 1 }, { productId: 2, quantity: 2 }]
      },
      {
        id: 'DH-2026-1004',
        customerName: 'ياسمين طارق',
        phone: '01534567890',
        city: 'المنصورة',
        address: '٥ شارع المشاية السفلية، بجوار النيل',
        status: 'جديد',
        date: '2026-06-03',
        notes: 'تغليف هدايا مميز باللون الفضي',
        items: [{ productId: 9, quantity: 1 }]
      },
      {
        id: 'DH-2026-1005',
        customerName: 'عمرو يوسف',
        phone: '01011223344',
        city: 'طنطا',
        address: '١٢ شارع الجلاء، طنطا أمام النادي الاجتماعي',
        status: 'جديد',
        date: '2026-06-03',
        notes: '',
        items: [{ productId: 10, quantity: 1 }]
      }
    ];

    orders = initialSeedOrders.map(order => {
      const orderTotal = calculateOrderTotal(order.items, order.city);
      return {
        ...order,
        total: orderTotal
      };
    });
    saveOrders();
  }
}

function calculateOrderTotal(items, city) {
  const subtotal = items.reduce((sum, item) => {
    const prod = products.find(p => p.id === item.productId);
    return sum + (prod ? prod.price * item.quantity : 0);
  }, 0);
  
  const shipping = subtotal >= 1500 ? 0 : 50;
  return subtotal + shipping;
}

function saveOrders() {
  localStorage.setItem('dh_orders', JSON.stringify(orders));
}

function saveCart() {
  localStorage.setItem('dh_cart', JSON.stringify(cart));
}

// --- 5. NAVIGATION ---
function navigateTo(viewId, sectionId = null) {
  const views = ['storefront-view', 'checkout-view', 'success-view', 'admin-view'];
  
  // Update Mobile menu icon if open
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
    toggleMobileMenu();
  }

  views.forEach(v => {
    const el = document.getElementById(v);
    if (v === `${viewId}-view`) {
      el.classList.remove('hidden');
      setTimeout(() => el.classList.remove('opacity-0'), 50);
    } else {
      el.classList.add('opacity-0');
      el.classList.add('hidden');
    }
  });

  // Special navbar/logo handling on view change
  if (viewId === 'admin') {
    renderAdminDashboard();
  } else {
    renderProductsGrid();
    updateCartCounter();
  }

  // Scroll handler
  if (sectionId) {
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
      setTimeout(() => {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileMenu() {
  const mobileMenu = document.getElementById('mobile-menu');
  const icon = document.getElementById('mobile-menu-icon');
  
  if (mobileMenu.classList.contains('hidden')) {
    mobileMenu.classList.remove('hidden');
    icon.setAttribute('data-lucide', 'x');
  } else {
    mobileMenu.classList.add('hidden');
    icon.setAttribute('data-lucide', 'menu');
  }
  lucide.createIcons();
}

// --- 6. STOREFRONT LOGIC ---
function renderCategories() {
  const container = document.getElementById('category-filters-container');
  if (!container) return;

  const categories = [
    { id: 'all', name: 'الكل 🍰' },
    { id: 'cakes', name: 'الكيك والتورتات 🍰' },
    { id: 'cheesecake', name: 'التشيز كيك 🧀' },
    { id: 'cookies', name: 'الكوكيز والماكارون 🍪' },
    { id: 'gifts', name: 'علب الهدايا والتارت 🎁' }
  ];

  container.innerHTML = categories.map(cat => `
    <button onclick="setCategoryFilter('${cat.id}')"
            class="px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border ${
              activeCategory === cat.id
                ? 'bg-berry-700 text-white border-berry-700 shadow-md scale-105'
                : 'bg-white text-stone-600 border-stone-200 hover:border-berry-200 hover:text-berry-700'
            }">
      ${cat.name}
    </button>
  `).join('');
}

// Dynamic Filter
function setCategoryFilter(catId) {
  activeCategory = catId;
  renderCategories();
  renderProductsGrid();
}

function renderProductsGrid() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  const filtered = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  grid.innerHTML = filtered.map(p => {
    const formattedPrice = formatPrice(p.price);
    const formattedOldPrice = p.oldPrice ? formatPrice(p.oldPrice) : '';
    const badgeHTML = p.badge 
      ? `<span class="absolute top-4 right-4 z-10 px-3 py-1 text-[10px] font-bold bg-gold-600 text-white rounded-full shadow-md">${p.badge}</span>` 
      : '';
    const oldPriceHTML = p.oldPrice 
      ? `<span class="text-xs text-stone-400 line-through">${formattedOldPrice}</span>` 
      : '';

    return `
      <div class="bg-white rounded-2xl shadow-sm hover:shadow-xl border border-stone-150 overflow-hidden flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1 relative">
        ${badgeHTML}
        
        <div class="relative h-56 w-full overflow-hidden bg-rose-50/50 flex items-center justify-center">
          <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" width="300" height="200"
               onerror="this.onerror=null; this.src='data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'80\' height=\'80\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23BE185D\' stroke-width=\'1\'><path d=\'M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8\'/><path d=\'M4 13a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2\'/><path d=\'M2 21h20\'/><path d=\'M12 8v3\'/></svg>'; this.className+=' p-16 bg-berry-50';">
        </div>

        <div class="p-5 flex-grow flex flex-col justify-between gap-4">
          <div class="space-y-1.5 text-right">
            <span class="text-[10px] font-bold text-gold-600 tracking-wider block uppercase">${p.categoryName}</span>
            <h3 class="font-bold text-base text-berry-900 group-hover:text-berry-700 transition-colors line-clamp-1">${p.name}</h3>
            <p class="text-xs text-stone-500 line-clamp-2 leading-relaxed">${p.description}</p>
          </div>

          <div class="flex items-center justify-between pt-2 border-t border-stone-100">
            <div class="flex flex-col text-right">
              <span class="text-base font-extrabold text-berry-800">${formattedPrice}</span>
              ${oldPriceHTML}
            </div>
            
            <button onclick="addToCart(${p.id})"
                    class="p-2.5 rounded-xl bg-berry-50 hover:bg-berry-700 text-berry-850 hover:text-white transition-all duration-300 border border-berry-100 hover:border-berry-700 hover:scale-105"
                    title="أضف إلى السلة">
              <i data-lucide="plus" class="w-5 h-5"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
  lucide.createIcons();
}

function quickAddSeedToCart(productId) {
  addToCart(productId);
  toggleCartDrawer(true);
}

// --- 7. CART SYSTEM ---
function toggleCartDrawer(open) {
  const overlay = document.getElementById('cart-drawer-overlay');
  const drawer = document.getElementById('cart-drawer');
  
  if (open) {
    overlay.classList.remove('hidden');
    setTimeout(() => {
      overlay.classList.remove('opacity-0');
      drawer.classList.remove('-translate-x-full');
    }, 50);
    renderCart();
  } else {
    drawer.classList.add('-translate-x-full');
    overlay.classList.add('opacity-0');
    setTimeout(() => {
      overlay.classList.add('hidden');
    }, 300);
  }
}

function addToCart(productId) {
  const existing = cart.find(item => item.productId === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ productId, quantity: 1 });
  }
  saveCart();
  updateCartCounter();
  
  const counter = document.getElementById('cart-counter');
  counter.classList.add('scale-125', 'bg-gold-500');
  setTimeout(() => {
    counter.classList.remove('scale-125', 'bg-gold-500');
  }, 500);
}

// Update Cart Indicators
function updateCartCounter() {
  const counter = document.getElementById('cart-counter');
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (counter) counter.textContent = totalItems;
  
  const drawerCount = document.getElementById('cart-drawer-count');
  if (drawerCount) drawerCount.textContent = `${totalItems} عناصر`;
}

function changeCartItemQuantity(productId, delta) {
  const item = cart.find(i => i.productId === productId);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      cart = cart.filter(i => i.productId !== productId);
    }
    saveCart();
    updateCartCounter();
    renderCart();
  }
}

function removeCartItem(productId) {
  cart = cart.filter(i => i.productId !== productId);
  saveCart();
  updateCartCounter();
  renderCart();
}

function getSubtotal() {
  return cart.reduce((sum, item) => {
    const prod = products.find(p => p.id === item.productId);
    return sum + (prod ? prod.price * item.quantity : 0);
  }, 0);
}

function calculateCartTotals() {
  const subtotal = getSubtotal();
  const threshold = 1500;
  const isFreeShipping = subtotal >= threshold || subtotal === 0;
  const shippingCost = isFreeShipping ? 0 : 50;
  const grandTotal = subtotal + shippingCost;

  // Update Cart Drawer Summary
  document.getElementById('cart-subtotal').textContent = formatPrice(subtotal);
  document.getElementById('cart-shipping').textContent = isFreeShipping ? 'مجاني 🎉' : formatPrice(shippingCost);
  document.getElementById('cart-total').textContent = formatPrice(grandTotal);

  // Free shipping progress bar (Cart Drawer)
  const cartFreeShipMsg = document.getElementById('cart-free-ship-message');
  const cartFreeShipProgress = document.getElementById('cart-free-ship-progress');
  if (subtotal === 0) {
    cartFreeShipMsg.innerHTML = `سلتك فارغة الآن. أضف حلويات لتصلك لباب منزلك!`;
    cartFreeShipProgress.style.width = '0%';
  } else if (isFreeShipping) {
    cartFreeShipMsg.innerHTML = `تهانينا! لقد حصلت على <strong>شحن مجاني</strong> لطلبك! 🚚`;
    cartFreeShipProgress.style.width = '100%';
  } else {
    const remaining = threshold - subtotal;
    cartFreeShipMsg.innerHTML = `أضف بقيمة <strong>${formatPrice(remaining)}</strong> إضافية للحصول على شحن مجاني!`;
    const percentage = Math.min((subtotal / threshold) * 100, 100);
    cartFreeShipProgress.style.width = `${percentage}%`;
  }

  // Update Checkout page totals if open
  const chSubtotal = document.getElementById('checkout-subtotal');
  if (chSubtotal) {
    const citySelect = document.getElementById('cust-city');
    const selectedCity = citySelect ? citySelect.value : 'القاهرة';
    const shipping = subtotal >= 1500 ? 0 : 50;
    const total = subtotal + shipping;

    chSubtotal.textContent = formatPrice(subtotal);
    document.getElementById('checkout-shipping').textContent = shipping === 0 ? 'مجاني' : formatPrice(shipping);
    document.getElementById('checkout-total').textContent = formatPrice(total);

    // Checkout Free shipping progress bar
    const checkoutMsg = document.getElementById('checkout-free-ship-message');
    const checkoutProgress = document.getElementById('checkout-free-ship-progress');
    if (subtotal >= 1500) {
      checkoutMsg.innerHTML = `رائع! حصلت على شحن مجاني إلى ${selectedCity}!`;
      checkoutProgress.style.width = '100%';
    } else {
      const rem = 1500 - subtotal;
      checkoutMsg.innerHTML = `أضف بقيمة ${formatPrice(rem)} إضافية للحصول على شحن مجاني!`;
      checkoutProgress.style.width = `${(subtotal / 1500) * 100}%`;
    }
  }
}

function renderCart() {
  const container = document.getElementById('cart-items-container');
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="flex flex-col items-center justify-center py-16 text-stone-400 gap-4">
        <i data-lucide="shopping-bag" class="w-16 h-16 stroke-[1.2] text-berry-200"></i>
        <p class="text-sm font-semibold">سلة تسوقك فارغة حالياً</p>
        <button onclick="toggleCartDrawer(false)" class="mt-2 px-5 py-2.5 rounded-full bg-berry-700 text-white text-xs font-bold hover:bg-berry-850 transition">
          ابدأ التسوق الآن
        </button>
      </div>
    `;
    document.getElementById('cart-checkout-btn').disabled = true;
    document.getElementById('cart-checkout-btn').classList.add('opacity-50', 'cursor-not-allowed');
  } else {
    container.innerHTML = cart.map(item => {
      const p = products.find(prod => prod.id === item.productId);
      if (!p) return '';
      return `
        <div class="bg-white p-3 rounded-xl border border-stone-150 flex items-center gap-3">
          <div class="w-16 h-16 rounded-lg bg-rose-50 overflow-hidden shrink-0 flex items-center justify-center border border-stone-100">
            <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover" loading="lazy" width="60" height="60"
                 onerror="this.onerror=null; this.src='data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'24\' height=\'24\' fill=\'none\' stroke=\'%23BE185D\' stroke-width=\'1.5\'><path d=\'M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6\'/></svg>';">
          </div>
          <div class="flex-grow space-y-1 text-right">
            <h4 class="font-bold text-xs text-berry-900 line-clamp-1">${p.name}</h4>
            <p class="text-[10px] text-stone-400">${formatPrice(p.price)} للوحدة</p>
            <div class="flex items-center justify-between pt-1">
              <div class="flex items-center gap-2 border border-stone-200 rounded-lg p-1 bg-stone-50">
                <button onclick="changeCartItemQuantity(${p.id}, 1)" class="w-5 h-5 rounded-md hover:bg-white text-stone-600 flex items-center justify-center transition">
                  <i data-lucide="plus" class="w-3.5 h-3.5"></i>
                </button>
                <span class="text-xs font-bold text-stone-700 min-w-[12px] text-center">${item.quantity}</span>
                <button onclick="changeCartItemQuantity(${p.id}, -1)" class="w-5 h-5 rounded-md hover:bg-white text-stone-600 flex items-center justify-center transition">
                  <i data-lucide="minus" class="w-3.5 h-3.5"></i>
                </button>
              </div>
              <span class="text-xs font-extrabold text-berry-800">${formatPrice(p.price * item.quantity)}</span>
            </div>
          </div>
          
          <button onclick="removeCartItem(${p.id})" class="p-1.5 rounded-lg text-stone-300 hover:text-red-500 hover:bg-red-50 transition self-start shrink-0">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
      `;
    }).join('');
    
    document.getElementById('cart-checkout-btn').disabled = false;
    document.getElementById('cart-checkout-btn').classList.remove('opacity-50', 'cursor-not-allowed');
  }
  calculateCartTotals();
  lucide.createIcons();
}

// --- 8. CHECKOUT & ORDER ACTION ---
function goToCheckout() {
  if (cart.length === 0) return;
  toggleCartDrawer(false);
  navigateTo('checkout');
  renderCheckoutSummary();
}

function renderCheckoutSummary() {
  const container = document.getElementById('checkout-items-list');
  if (!container) return;

  container.innerHTML = cart.map(item => {
    const p = products.find(prod => prod.id === item.productId);
    if (!p) return '';
    return `
      <div class="flex items-center gap-3 py-3">
        <div class="w-12 h-12 rounded-lg bg-white overflow-hidden shrink-0 flex items-center justify-center border border-stone-200">
          <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover" loading="lazy" width="40" height="40"
               onerror="this.onerror=null; this.src='data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'24\' height=\'24\' fill=\'none\' stroke=\'%23BE185D\'></svg>';">
        </div>
        <div class="flex-grow text-right space-y-0.5">
          <h4 class="font-bold text-xs text-stone-850 line-clamp-1">${p.name}</h4>
          <p class="text-[10px] text-stone-500">الكمية: ${item.quantity} × ${formatPrice(p.price)}</p>
        </div>
        <span class="text-xs font-bold text-stone-800">${formatPrice(p.price * item.quantity)}</span>
      </div>
    `;
  }).join('');
  
  calculateCartTotals();
}

function generateOrderID() {
  const numObj = orders.length > 0 
    ? parseInt(orders[orders.length - 1].id.split('-')[2]) + 1 
    : 1016;
  return `DH-2026-${numObj}`;
}

function handleCheckoutSubmit(event) {
  event.preventDefault();
  
  if (cart.length === 0) {
    alert('سلة التسوق فارغة! يرجى العودة وإضافة المنتجات.');
    return;
  }

  const name = document.getElementById('cust-name').value.trim();
  const phone = document.getElementById('cust-phone').value.trim();
  const city = document.getElementById('cust-city').value;
  const address = document.getElementById('cust-address').value.trim();
  const notes = document.getElementById('cust-notes').value.trim();

  const newId = generateOrderID();
  const subtotal = getSubtotal();
  const shipping = subtotal >= 1500 ? 0 : 50;
  const total = subtotal + shipping;

  const newOrder = {
    id: newId,
    customerName: name,
    phone: phone,
    city: city,
    address: address,
    status: 'جديد',
    date: new Date().toISOString().split('T')[0],
    notes: notes,
    items: [...cart],
    total: total
  };

  orders.push(newOrder);
  saveOrders();

  cart = [];
  saveCart();
  updateCartCounter();

  showSuccessPage(newOrder);
}

function showSuccessPage(order) {
  document.getElementById('success-order-id').textContent = order.id;
  document.getElementById('success-cust-name').textContent = order.customerName;
  document.getElementById('success-cust-phone').textContent = order.phone;
  document.getElementById('success-cust-address').textContent = `${order.city} - ${order.address}`;
  document.getElementById('success-order-total').textContent = formatPrice(order.total);

  const waBtn = document.getElementById('whatsapp-order-btn');
  const waMsg = formatWhatsAppMessage(order);
  waBtn.href = `https://wa.me/201002345678?text=${encodeURIComponent(waMsg)}`;

  navigateTo('success');
  
  document.getElementById('checkout-form').reset();
}

function formatWhatsAppMessage(order) {
  let msg = `🍰 *طلب جديد من دولشيا هاوس (Dolcia House)* 🍰\n\n`;
  msg += `*رقم المعاملة:* ${order.id}\n`;
  msg += `*الاسم:* ${order.customerName}\n`;
  msg += `*رقم الهاتف:* ${order.phone}\n`;
  msg += `*الموقع:* ${order.city}، ${order.address}\n`;
  if (order.notes) {
    msg += `*ملاحظات:* ${order.notes}\n`;
  }
  msg += `\n*المنتجات المطلوبة:*\n`;
  
  let subtotal = 0;
  order.items.forEach(item => {
    const p = products.find(prod => prod.id === item.productId);
    if (p) {
      msg += `- ${p.name} (الكمية: ${item.quantity}) - ${formatPrice(p.price * item.quantity)}\n`;
      subtotal += p.price * item.quantity;
    }
  });

  const shipping = subtotal >= 1500 ? 0 : 50;
  msg += `\n*الشحن والتوصيل:* ${shipping === 0 ? 'شحن مجاني 🎉' : formatPrice(shipping)}`;
  msg += `\n*إجمالي المبلغ:* ${formatPrice(order.total)}`;
  msg += `\n\n*شكراً لتسوقكم من دولشيا هاوس!* ❤️`;
  return msg;
}

// --- 9. ADMIN PANEL FUNCTIONS ---
function switchAdminTab(tab) {
  activeAdminTab = tab;
  
  const dashboardBtn = document.getElementById('admin-tab-btn-dashboard');
  const ordersBtn = document.getElementById('admin-tab-btn-orders');
  
  const dashboardSec = document.getElementById('admin-tab-dashboard');
  const ordersSec = document.getElementById('admin-tab-orders');
  
  const pageTitle = document.getElementById('admin-page-title');

  if (tab === 'dashboard') {
    dashboardBtn.className = 'w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition bg-berry-800 text-white shadow-inner';
    ordersBtn.className = 'w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition text-rose-200 hover:bg-berry-800 hover:text-white';
    
    dashboardSec.classList.remove('hidden');
    ordersSec.classList.add('hidden');
    pageTitle.textContent = 'لوحة معلومات المبيعات';
  } else {
    ordersBtn.className = 'w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition bg-berry-800 text-white shadow-inner';
    dashboardBtn.className = 'w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition text-rose-200 hover:bg-berry-800 hover:text-white';
    
    ordersSec.classList.remove('hidden');
    dashboardSec.classList.add('hidden');
    pageTitle.textContent = 'قائمة طلبات المتجر';
  }
  renderAdminDashboard();
}

function calculateKPIs() {
  const totalOrders = orders.length;
  const activeOrders = orders.filter(o => o.status !== 'ملغي');
  const deliveredOrders = orders.filter(o => o.status === 'تم التسليم').length;
  
  const revenue = activeOrders.reduce((sum, o) => sum + o.total, 0);
  const newOrdersCount = orders.filter(o => o.status === 'جديد').length;
  const deliveryRate = activeOrders.length > 0 
    ? ((deliveredOrders / activeOrders.length) * 100).toFixed(1) 
    : '0.0';

  return {
    revenue,
    totalOrders,
    newOrdersCount,
    deliveryRate
  };
}

function renderAdminDashboard() {
  const kpis = calculateKPIs();

  document.getElementById('kpi-revenue').textContent = formatPrice(kpis.revenue);
  document.getElementById('kpi-orders-count').textContent = kpis.totalOrders;
  document.getElementById('kpi-new-count').textContent = kpis.newOrdersCount;
  document.getElementById('kpi-delivery-rate').textContent = `${kpis.deliveryRate}٪`;

  renderDashboardRecentTable();
  renderOrdersManagementTable();
}

function renderDashboardRecentTable() {
  const tbody = document.getElementById('quick-orders-tbody');
  if (!tbody) return;

  const recentOrders = [...orders]
    .sort((a, b) => b.id.localeCompare(a.id))
    .slice(0, 4);

  if (recentOrders.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="p-8 text-center text-stone-400 text-xs font-semibold">لا توجد معاملات جارية حالياً</td></tr>`;
    return;
  }

  tbody.innerHTML = recentOrders.map(o => {
    let badgeColor = '';
    if (o.status === 'جديد') badgeColor = 'bg-yellow-50 text-yellow-700 border border-yellow-200';
    else if (o.status === 'مؤكد') badgeColor = 'bg-blue-50 text-blue-700 border border-blue-200';
    else if (o.status === 'تم التسليم') badgeColor = 'bg-green-50 text-green-700 border border-green-200';
    else badgeColor = 'bg-stone-100 text-stone-500 border border-stone-300';

    return `
      <tr class="hover:bg-stone-50/80 transition-colors">
        <td class="p-4 font-mono font-bold text-stone-800 whitespace-nowrap">${o.id}</td>
        <td class="p-4 font-semibold text-stone-700 whitespace-nowrap">${o.customerName}</td>
        <td class="p-4 text-xs whitespace-nowrap">${o.city}</td>
        <td class="p-4 text-xs text-stone-500 whitespace-nowrap">${formatDate(o.date)}</td>
        <td class="p-4 font-extrabold text-berry-850 whitespace-nowrap">${formatPrice(o.total)}</td>
        <td class="p-4 whitespace-nowrap">
          <span class="px-2.5 py-1 text-[10px] font-bold rounded-full ${badgeColor}">
            ${o.status}
          </span>
        </td>
      </tr>
    `;
  }).join('');
}

// --- 10. SEARCH, FILTER & PAGINATION FOR ORDERS ---
function handleOrderSearch(event) {
  orderSearchQuery = event.target.value.trim().toLowerCase();
  currentAdminPage = 1;
  renderOrdersManagementTable();
}

function filterOrdersByStatus(status) {
  activeStatusFilter = status;
  currentAdminPage = 1;

  const statuses = ['الكل', 'جديد', 'مؤكد', 'تم التسليم', 'ملغي'];
  statuses.forEach(s => {
    const btn = document.getElementById(`status-btn-${s}`);
    if (btn) {
      if (s === status) {
        btn.className = 'px-4 py-2 rounded-xl text-xs font-bold transition bg-berry-700 text-white shadow-sm';
      } else {
        btn.className = 'px-4 py-2 rounded-xl text-xs font-bold transition text-stone-500 bg-stone-50 hover:bg-stone-100';
      }
    }
  });

  renderOrdersManagementTable();
}

function handleCityFilterChange(event) {
  activeCityFilter = event.target.value;
  currentAdminPage = 1;
  renderOrdersManagementTable();
}

function getFilteredOrdersList() {
  let list = [...orders];
  list.sort((a, b) => b.id.localeCompare(a.id));

  if (activeStatusFilter !== 'الكل') {
    list = list.filter(o => o.status === activeStatusFilter);
  }

  if (activeCityFilter !== 'الكل') {
    list = list.filter(o => o.city === activeCityFilter);
  }

  if (orderSearchQuery) {
    list = list.filter(o => 
      o.id.toLowerCase().includes(orderSearchQuery) ||
      o.customerName.toLowerCase().includes(orderSearchQuery) ||
      o.phone.includes(orderSearchQuery)
    );
  }

  return list;
}

function renderOrdersManagementTable() {
  const tbody = document.getElementById('orders-tbody');
  if (!tbody) return;

  const filteredList = getFilteredOrdersList();
  const totalItems = filteredList.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;

  if (currentAdminPage > totalPages) currentAdminPage = totalPages;

  const startIndex = (currentAdminPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const paginatedList = filteredList.slice(startIndex, endIndex);

  if (paginatedList.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" class="p-10 text-center text-stone-400 text-sm font-semibold">لم نجد أي طلبات مطابقة للفرز والبحث!</td></tr>`;
    document.getElementById('pagination-info').textContent = 'لا توجد عناصر لعرضها';
    document.getElementById('pagination-controls').innerHTML = '';
    return;
  }

  tbody.innerHTML = paginatedList.map(o => {
    let badgeColor = '';
    if (o.status === 'جديد') badgeColor = 'bg-yellow-50 text-yellow-700 border border-yellow-200';
    else if (o.status === 'مؤكد') badgeColor = 'bg-blue-50 text-blue-700 border border-blue-200';
    else if (o.status === 'تم التسليم') badgeColor = 'bg-green-50 text-green-700 border border-green-200';
    else badgeColor = 'bg-stone-100 text-stone-500 border border-stone-300';

    return `
      <tr class="hover:bg-stone-50 transition-colors">
        <td class="p-4 font-mono font-bold text-stone-800 text-sm whitespace-nowrap">${o.id}</td>
        <td class="p-4 font-semibold text-stone-700 text-sm whitespace-nowrap">${o.customerName}</td>
        <td class="p-4 font-mono text-xs text-stone-600 whitespace-nowrap">${o.phone}</td>
        <td class="p-4 text-xs font-semibold text-stone-700 whitespace-nowrap">${o.city}</td>
        <td class="p-4 text-xs text-stone-500 whitespace-nowrap">${formatDate(o.date)}</td>
        <td class="p-4 font-extrabold text-berry-800 text-sm whitespace-nowrap">${formatPrice(o.total)}</td>
        <td class="p-4 whitespace-nowrap">
          <span class="px-2.5 py-1 text-[10px] font-bold rounded-full ${badgeColor}">
            ${o.status}
          </span>
        </td>
        <td class="p-4 text-center whitespace-nowrap">
          <button onclick="openOrderDetailsModal('${o.id}')"
                  class="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-berry-50 text-stone-600 hover:text-berry-700 font-bold text-xs transition border border-stone-200 hover:border-berry-200 flex items-center justify-center gap-1 mx-auto">
            <i data-lucide="eye" class="w-3.5 h-3.5"></i>
            <span>تفاصيل</span>
          </button>
        </td>
      </tr>
    `;
  }).join('');

  document.getElementById('pagination-info').textContent = 
    `عرض ${totalItems === 0 ? 0 : startIndex + 1} - ${endIndex} من أصل ${totalItems} عناصر`;

  renderPaginationControls(totalPages);
  lucide.createIcons();
}

function renderPaginationControls(totalPages) {
  const controls = document.getElementById('pagination-controls');
  if (!controls) return;

  let html = '';
  
  html += `
    <button onclick="changeAdminPage(${currentAdminPage - 1})" ${currentAdminPage === 1 ? 'disabled' : ''}
            class="p-2 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-stone-500 disabled:opacity-50 disabled:cursor-not-allowed transition">
      <i data-lucide="chevron-right" class="w-4 h-4"></i>
    </button>
  `;

  for (let i = 1; i <= totalPages; i++) {
    html += `
      <button onclick="changeAdminPage(${i})"
              class="w-8 h-8 rounded-lg text-xs font-bold transition ${
                currentAdminPage === i 
                  ? 'bg-berry-700 text-white shadow-sm' 
                  : 'border border-stone-200 bg-white hover:bg-stone-50 text-stone-600'
              }">
        ${i}
      </button>
    `;
  }

  html += `
    <button onclick="changeAdminPage(${currentAdminPage + 1})" ${currentAdminPage === totalPages ? 'disabled' : ''}
            class="p-2 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-stone-500 disabled:opacity-50 disabled:cursor-not-allowed transition">
      <i data-lucide="chevron-left" class="w-4 h-4"></i>
    </button>
  `;

  controls.innerHTML = html;
}

function changeAdminPage(newPage) {
  currentAdminPage = newPage;
  renderOrdersManagementTable();
}

// --- 11. DETAIL MODAL DIALOG CONTROLS ---
function openOrderDetailsModal(orderId) {
  const order = orders.find(o => o.id === orderId);
  if (!order) return;

  selectedOrderForModal = order;

  document.getElementById('modal-order-id').textContent = `تفاصيل المعاملة: ${order.id}`;
  document.getElementById('modal-order-date').textContent = `بتاريخ: ${formatDate(order.date)}`;
  document.getElementById('modal-cust-name').textContent = order.customerName;
  
  const phoneEl = document.getElementById('modal-cust-phone');
  phoneEl.textContent = order.phone;
  phoneEl.href = `tel:${order.phone}`;
  
  document.getElementById('modal-cust-city').textContent = order.city;
  document.getElementById('modal-cust-address').textContent = order.address;
  document.getElementById('modal-cust-notes').textContent = order.notes || 'لا يوجد ملاحظات خاصة';
  
  const waMsg = formatWhatsAppMessage(order);
  document.getElementById('modal-whatsapp-link').href = `https://wa.me/20${order.phone.substring(1)}?text=${encodeURIComponent(waMsg)}`;

  document.getElementById('modal-status-select').value = order.status;

  let subtotal = 0;
  const itemsTbody = document.getElementById('modal-items-tbody');
  itemsTbody.innerHTML = order.items.map(item => {
    const p = products.find(prod => prod.id === item.productId);
    if (!p) return '';
    const lineTotal = p.price * item.quantity;
    subtotal += lineTotal;
    return `
      <tr class="border-b border-stone-100 hover:bg-stone-50/50 transition">
        <td class="p-3 font-semibold text-stone-850">${p.name}</td>
        <td class="p-3 text-center font-bold text-stone-600">${item.quantity}</td>
        <td class="p-3 text-stone-500">${formatPrice(p.price)}</td>
        <td class="p-3 text-left font-extrabold text-stone-800">${formatPrice(lineTotal)}</td>
      </tr>
    `;
  }).join('');

  const shipping = subtotal >= 1500 ? 0 : 50;

  document.getElementById('modal-subtotal').textContent = formatPrice(subtotal);
  document.getElementById('modal-shipping').textContent = shipping === 0 ? 'شحن مجاني' : formatPrice(shipping);
  document.getElementById('modal-total').textContent = formatPrice(order.total);

  const modalOverlay = document.getElementById('admin-detail-modal-overlay');
  modalOverlay.classList.remove('hidden');
  lucide.createIcons();
}

function closeOrderDetailsModal() {
  const modalOverlay = document.getElementById('admin-detail-modal-overlay');
  modalOverlay.classList.add('hidden');
  selectedOrderForModal = null;
}

function updateModalOrderStatus() {
  if (!selectedOrderForModal) return;

  const newStatus = document.getElementById('modal-status-select').value;
  selectedOrderForModal.status = newStatus;
  saveOrders();

  renderAdminDashboard();
  console.log(`Updated Order ${selectedOrderForModal.id} to status: ${newStatus}`);
}

// --- 12. DATA SEED INJECTOR AND SIMULATOR ---
const egyptianNames = [
  'مريم عبد العزيز', 'هشام الجيار', 'فاطمة الزهراء', 'أشرف مروان', 'هيثم القاضي',
  'ملك الشافعي', 'عبد الرحمن سليم', 'حسام حسني', 'سلوى رضوان', 'زياد حويدق'
];

const egyptianAddresses = [
  '٣٢ شارع الأهرام، الكوربة، مصر الجديدة', 'كومباوند سوديك، التجمع الخامس فيلا ٨',
  '١٤ شارع جمال عبد الناصر، ميامي، الإسكندرية', '٥ شارع البحر، طنطا أمام المحافظة',
  'حي الأشجار، حدائق أكتوبر عمارة ٢٤', 'شارع المشاية الجديدة، المنصورة أمام نادى جزيرة الورد'
];

const notesTemplates = [
  'التوصيل بعد الظهر', 'برجاء الاتصال قبل التحرك بنصف ساعة', 'هدية، اكتب (كل عام وأنت بخير) ببطاقة صغيرة',
  '', '', 'أحتاج تغليفاً مبهراً للمناسبة'
];

const citiesArray = ['القاهرة', 'الجيزة', 'الإسكندرية', 'طنطا', 'المنصورة'];

function injectRandomOrder() {
  const randName = egyptianNames[Math.floor(Math.random() * egyptianNames.length)];
  const randAddress = egyptianAddresses[Math.floor(Math.random() * egyptianAddresses.length)];
  const randCity = citiesArray[Math.floor(Math.random() * citiesArray.length)];
  const randNotes = notesTemplates[Math.floor(Math.random() * notesTemplates.length)];
  
  const randPhone = `01${[0, 1, 2, 5][Math.floor(Math.random() * 4)]}${Math.floor(10000000 + Math.random() * 90000000)}`;
  
  const itemsCount = Math.floor(Math.random() * 3) + 1;
  const orderItems = [];
  const usedIds = new Set();

  for (let i = 0; i < itemsCount; i++) {
    const randProductIndex = Math.floor(Math.random() * products.length);
    const p = products[randProductIndex];
    if (!usedIds.has(p.id)) {
      orderItems.push({
        productId: p.id,
        quantity: Math.floor(Math.random() * 2) + 1
      });
      usedIds.add(p.id);
    }
  }

  const orderId = generateOrderID();
  const subtotal = orderItems.reduce((sum, item) => {
    const p = products.find(prod => prod.id === item.productId);
    return sum + (p ? p.price * item.quantity : 0);
  }, 0);
  
  const shipping = subtotal >= 1500 ? 0 : 50;
  const total = subtotal + shipping;

  const randomOrderObj = {
    id: orderId,
    customerName: randName,
    phone: randPhone,
    city: randCity,
    address: randAddress,
    status: 'جديد',
    date: new Date().toISOString().split('T')[0],
    notes: randNotes,
    items: orderItems,
    total: total
  };

  orders.push(randomOrderObj);
  saveOrders();
  renderAdminDashboard();
  
  alert(`تم بنجاح إدخال طلب محاكاة برقم: ${orderId} للعميل: ${randName}`);
}

function resetToInitialSeedData() {
  if (confirm('هل أنت متأكد من رغبتك في مسح كافة التعديلات والعودة لبيانات المتجر الاختبارية الأولى؟')) {
    localStorage.removeItem('dh_orders');
    orders = [];
    initializeOrders();
    renderAdminDashboard();
  }
}

// --- 13. APP RUNNER INITIALIZATION ---
window.addEventListener('DOMContentLoaded', () => {
  // Clear old data to force new seed data for this session
  localStorage.removeItem('dh_orders');
  localStorage.removeItem('dh_cart');
  orders = [];
  cart = [];

  initializeOrders();
  renderCategories();
  renderProductsGrid();
  updateCartCounter();
  lucide.createIcons();
});
