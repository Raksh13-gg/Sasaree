/* ==========================================================================
   Sakhi Sarees - Main Interactive Application Script
   ========================================================================== */

// App State Management
const state = {
  currentPage: 'home',
  currentProductId: null,
  wishlist: JSON.parse(localStorage.getItem('sakhi_wishlist')) || ['saree-001', 'saree-004'],
  filters: {
    category: 'all',
    fabric: 'all',
    color: 'all',
    occasion: 'all',
    maxPrice: 60000,
    searchQuery: ''
  },
  sortBy: 'featured'
};

// Initialize App
function initApp() {
  initAnnouncementBar();
  initRouter();
  initWishlistBadge();
  initGlobalEventListeners();
  initCountdownTimer();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

function initAnnouncementBar() {
  const text = localStorage.getItem('sakhi_announcement');
  if (text) {
    const annEl = document.querySelector('.announcement-bar');
    if (annEl) {
      annEl.innerHTML = `<i class="fa-solid fa-crown"></i> ${text}`;
    }
  }
}

/* ==========================================================================
   Router System
   ========================================================================== */
function initRouter() {
  window.addEventListener('hashchange', handleRoute);
  handleRoute(); // Initial load
}

function handleRoute() {
  const hash = window.location.hash.substring(1) || 'home';
  const parts = hash.split('/');
  const page = parts[0];
  const param = parts[1];

  state.currentPage = page;

  // Highlight active nav links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${page}`);
  });

  document.querySelectorAll('.mobile-nav-item').forEach(link => {
    if (link.getAttribute('href')) {
      link.classList.toggle('active', link.getAttribute('href') === `#${page}`);
    }
  });

  // Render view
  const mainContent = document.getElementById('view-container');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  switch (page) {
    case 'home':
      renderHomePage(mainContent);
      break;
    case 'collections':
      renderCollectionsPage(mainContent, param);
      break;
    case 'product-details':
      state.currentProductId = param || 'saree-001';
      renderProductDetailsPage(mainContent, state.currentProductId);
      break;
    case 'about':
      renderAboutPage(mainContent);
      break;
    case 'visit-store':
      renderVisitStorePage(mainContent);
      break;
    case 'contact':
      renderContactPage(mainContent);
      break;
    case 'search-results':
      renderSearchResultsPage(mainContent);
      break;
    case 'festive':
      renderFestivePage(mainContent);
      break;
    default:
      renderHomePage(mainContent);
  }
}

function navigateTo(page, param = null) {
  if (param) {
    window.location.hash = `${page}/${param}`;
  } else {
    window.location.hash = page;
  }
}

/* ==========================================================================
   Global Event Listeners
   ========================================================================== */
function initGlobalEventListeners() {
  // Mobile Nav Drawer Toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const closeMobileNav = document.getElementById('close-mobile-nav');

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      mobileDrawer.classList.add('open');
      mobileOverlay.classList.add('open');
    });
  }

  const closeDrawer = () => {
    mobileDrawer.classList.remove('open');
    mobileOverlay.classList.remove('open');
  };

  if (closeMobileNav) closeMobileNav.addEventListener('click', closeDrawer);
  if (mobileOverlay) mobileOverlay.addEventListener('click', closeDrawer);

  // Search Modal
  const searchBtn = document.getElementById('search-btn');
  const mobileSearchBtn = document.getElementById('mobile-search-btn');
  const searchModal = document.getElementById('search-modal');
  const closeSearchBtn = document.getElementById('close-search');
  const searchInput = document.getElementById('global-search-input');

  const openSearch = () => {
    searchModal.classList.add('active');
    if (searchInput) searchInput.focus();
  };

  if (searchBtn && searchModal) searchBtn.addEventListener('click', openSearch);
  if (mobileSearchBtn && searchModal) mobileSearchBtn.addEventListener('click', openSearch);

  if (closeSearchBtn) {
    closeSearchBtn.addEventListener('click', () => {
      searchModal.classList.remove('active');
    });
  }

  if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const query = searchInput.value.trim();
        if (query) {
          state.filters.searchQuery = query;
          searchModal.classList.remove('active');
          navigateTo('search-results');
        }
      }
    });
  }

  // Scroll to Top
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Quick View Modal Close
  const quickViewModal = document.getElementById('quickview-modal');
  const closeQuickView = document.getElementById('close-quickview');
  if (closeQuickView) {
    closeQuickView.addEventListener('click', () => {
      quickViewModal.classList.remove('active');
    });
  }
  if (quickViewModal) {
    quickViewModal.addEventListener('click', (e) => {
      if (e.target === quickViewModal) quickViewModal.classList.remove('active');
    });
  }

  // Video Modal Close
  const videoModal = document.getElementById('video-modal');
  const closeVideoBtn = document.getElementById('close-video-modal');
  if (closeVideoBtn) {
    closeVideoBtn.addEventListener('click', closeVideoModal);
  }
  if (videoModal) {
    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) closeVideoModal();
    });
  }
}

function openVideoModal(videoSrc, title = 'Sakhi Sarees Craftsmanship In Motion') {
  const modal = document.getElementById('video-modal');
  const video = document.getElementById('main-modal-video');
  const titleEl = document.getElementById('video-modal-title');

  if (!modal || !video) return;

  if (titleEl) titleEl.textContent = title;
  video.src = videoSrc;
  modal.classList.add('active');
  video.play().catch(e => console.log('Autoplay handled:', e));
}

function closeVideoModal() {
  const modal = document.getElementById('video-modal');
  const video = document.getElementById('main-modal-video');
  if (modal) modal.classList.remove('active');
  if (video) {
    video.pause();
    video.currentTime = 0;
  }
}

function initWishlistBadge() {}

/* ==========================================================================
   UI Helpers & Components
   ========================================================================== */
function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid fa-circle-check text-gold"></i> <span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function renderProductCard(p) {
  return `
    <div class="product-card">
      <div class="product-image-wrap">
        ${p.isNew ? '<span class="badge-tag">New Arrival</span>' : ''}
        ${p.isBridal && !p.isNew ? '<span class="badge-tag gold">Handloom Special</span>' : ''}
        <img src="${p.image}" alt="${p.name}" loading="lazy" onclick="navigateTo('product-details', '${p.id}')">
      </div>
      <div class="product-info">
        <span class="product-category-label">${p.category} Silk</span>
        <h3 class="product-title" onclick="navigateTo('product-details', '${p.id}')">${p.name}</h3>
        <div class="product-price-row">
          <span class="current-price">₹${p.price.toLocaleString('en-IN')}</span>
          ${p.originalPrice ? `<span class="original-price">₹${p.originalPrice.toLocaleString('en-IN')}</span>` : ''}
        </div>
        <button class="btn btn-primary product-card-btn" onclick="openQuickView('${p.id}')">
          <i class="fa-regular fa-eye"></i> Quick View
        </button>
      </div>
    </div>
  `;
}

function openQuickView(productId) {
  const p = PRODUCTS.find(item => item.id === productId);
  if (!p) return;

  const modal = document.getElementById('quickview-modal');
  const body = document.getElementById('quickview-body');

  body.innerHTML = `
    <div class="product-details-grid" style="padding: 1.5rem;">
      <div>
        <div class="gallery-main" style="height: 400px;">
          <img src="${p.image}" alt="${p.name}">
        </div>
      </div>
      <div>
        <span class="product-category-label">${p.category} Silk</span>
        <h2 style="font-size: 2rem; margin-bottom: 0.5rem;">${p.name}</h2>
        <div class="product-price-row" style="margin-bottom: 1rem;">
          <span class="current-price" style="font-size: 1.6rem;">₹${p.price.toLocaleString('en-IN')}</span>
          ${p.originalPrice ? `<span class="original-price">₹${p.originalPrice.toLocaleString('en-IN')}</span>` : ''}
        </div>
        <p class="text-muted" style="margin-bottom: 1.5rem; font-size: 0.95rem;">${p.description}</p>
        
        <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
          <a href="https://wa.me/919876543210?text=Hello%20Sakhi%20Sarees,%20I%20am%20interested%20in%20inquiring%20about%20${encodeURIComponent(p.name)}" target="_blank" class="btn btn-whatsapp">
            <i class="fa-brands fa-whatsapp"></i> WhatsApp Inquiry
          </a>
          <button class="btn btn-outline" onclick="navigateTo('product-details', '${p.id}'); document.getElementById('quickview-modal').classList.remove('active');">
            View Full Details
          </button>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('active');
}

function openAppointmentModal() {}

/* ==========================================================================
   Page Renderers
   ========================================================================== */

// 1. HOME PAGE
function renderHomePage(container) {
  container.innerHTML = `
    <!-- Hero Banner -->
    <section class="hero-section">
      <div class="hero-overlay-gold"></div>
      <div class="container">
        <div class="hero-content">
          <span class="hero-badge"><i class="fa-solid fa-crown"></i> Mangalore's Premier Luxury Boutique</span>
          <h1 class="hero-title">Celebrate Every Occasion with Timeless Elegance</h1>
          <p class="hero-subtitle">Discover handpicked Kanchivaram, Banarasi & Organza silk sarees crafted with Indian tradition, opulent zari, and pure luxury.</p>
          <div class="hero-actions">
            <button class="btn btn-gold" onclick="navigateTo('collections')">
              Explore Collections <i class="fa-solid fa-arrow-right"></i>
            </button>
            <button class="btn btn-outline" style="color: var(--ivory); border-color: var(--ivory);" onclick="navigateTo('visit-store')">
              Visit Our Store
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Categories -->
    <section class="categories-section">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle">Curated Weaves</span>
          <h2 class="section-title">Featured Categories</h2>
          <div class="title-divider"><span></span><i class="fa-solid fa-gem"></i><span></span></div>
        </div>
        <div class="categories-grid">
          ${CATEGORIES.map(cat => `
            <div class="category-card" onclick="navigateTo('collections', '${cat.name}')">
              <img src="${cat.image}" alt="${cat.label}">
              <div class="category-card-overlay">
                <span class="category-card-count">${cat.count} Design Varieties</span>
                <h3 class="category-card-title">${cat.label}</h3>
                <p class="category-card-desc">${cat.desc}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- New Arrivals Carousel / Grid -->
    <section class="products-section">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle">Fresh From The Looms</span>
          <h2 class="section-title">New Arrivals</h2>
          <div class="title-divider"><span></span><i class="fa-solid fa-sparkles"></i><span></span></div>
        </div>
        <div class="product-grid">
          ${PRODUCTS.filter(p => p.isNew).map(renderProductCard).join('')}
        </div>
      </div>
    </section>

    <!-- Best Sellers Section -->
    <section class="categories-section" style="background: var(--soft-beige);">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle">Customer Favorites</span>
          <h2 class="section-title">Boutique Bestsellers</h2>
          <div class="title-divider"><span></span><i class="fa-solid fa-crown"></i><span></span></div>
        </div>
        <div class="product-grid">
          ${PRODUCTS.filter(p => p.isBestseller).map(renderProductCard).join('')}
        </div>
      </div>
    </section>

    <!-- Why Choose Sakhi -->
    <section class="why-sakhi-section">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle">The Sakhi Promise</span>
          <h2 class="section-title">Why Choose Sakhi Sarees</h2>
          <div class="title-divider"><span></span><i class="fa-solid fa-award"></i><span></span></div>
        </div>
        <div class="pillars-grid">
          <div class="pillar-card">
            <div class="pillar-icon"><i class="fa-solid fa-certificate"></i></div>
            <h3 class="pillar-title">100% Pure Mulberry Silk</h3>
            <p class="pillar-desc">Every silk saree is Silk Mark certified, guaranteeing authentic handloom quality and pure zari.</p>
          </div>
          <div class="pillar-card">
            <div class="pillar-icon"><i class="fa-solid fa-hands-holding-child"></i></div>
            <h3 class="pillar-title">Direct Master Weavers</h3>
            <p class="pillar-desc">Handpicked directly from heritage weaver clusters in Kanchipuram, Varanasi, and Chanderi.</p>
          </div>
          <div class="pillar-card">
            <div class="pillar-icon"><i class="fa-solid fa-scissors"></i></div>
            <h3 class="pillar-title">Custom Blouse Styling</h3>
            <p class="pillar-desc">In-house master tailors for custom stitching, zardosi embroidery, and perfect bridal fitting.</p>
          </div>
          <div class="pillar-card">
            <div class="pillar-icon"><i class="fa-solid fa-gem"></i></div>
            <h3 class="pillar-title">Mangalore Heritage</h3>
            <p class="pillar-desc">Serving generations of South Canara families with unmatched personal hospitality and care.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Meet Our Founders Section (Home Page) -->
    <section class="founders-section" style="padding: 5rem 0; background: var(--ivory); border-top: 1px solid var(--royal-gold); border-bottom: 1px solid var(--royal-gold);">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle">Heart of Sakhi Sarees</span>
          <h2 class="section-title">Meet Our Founders</h2>
          <div class="title-divider"><span></span><i class="fa-solid fa-heart"></i><span></span></div>
        </div>

        <div class="product-details-grid" style="align-items: center; gap: 3rem;">
          <div>
            <img src="images/sakhi_founders.png" alt="Founders of Sakhi Sarees" style="width: 100%; border-radius: var(--radius-lg); border: 2.5px solid var(--royal-gold); box-shadow: var(--shadow-hover); object-fit: cover;">
            <div style="background: var(--deep-maroon); color: var(--gold-light); font-size: 0.85rem; font-weight: 600; padding: 0.6rem 1rem; border-radius: var(--radius-sm); text-align: center; margin-top: 1rem; border: 1px solid var(--royal-gold);">
              <i class="fa-solid fa-gem"></i> The Passionate Visionaries Behind Sakhi Sarees, Mangalore
            </div>
          </div>
          <div>
            <h3 class="font-serif" style="font-size: 2.2rem; color: var(--deep-maroon); margin-bottom: 1.25rem;">A Legacy of Pure Handloom & Coastal Hospitality</h3>
            <p class="text-muted" style="margin-bottom: 1.25rem; font-size: 1.05rem; line-height: 1.8;">
              Sakhi Sarees was founded by three passionate women whose lifelong reverence for authentic Indian weaving inspired a sanctuary of elegance in Mangalore. Driven by a deep commitment to preserving silk heritage, they personally hand-curate every saree straight from master artisan looms across Kanchipuram, Varanasi, and Bengal.
            </p>
            <p class="text-muted" style="margin-bottom: 1.75rem; font-size: 1.05rem; line-height: 1.8;">
              Whether helping a bride select her dream Kanchivaram muhurtham silk or styling families for celebrations, their personal touch and warm hospitality make every visit to Sakhi Sarees feel special.
            </p>
            <button class="btn btn-gold" onclick="navigateTo('visit-store')"><i class="fa-solid fa-location-dot"></i> Visit Our Mangalore Store</button>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials Slider -->
    <section class="testimonials-section">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle" style="color: var(--gold-light);">Patron Voices</span>
          <h2 class="section-title" style="color: var(--ivory);">Customer Testimonials</h2>
          <div class="title-divider"><span style="background: var(--royal-gold);"></span><i class="fa-solid fa-star" style="color: var(--royal-gold);"></i><span style="background: var(--royal-gold);"></span></div>
        </div>
        <div class="testimonial-card">
          <p class="testimonial-quote">"${TESTIMONIALS[0].text}"</p>
          <div class="testimonial-author">${TESTIMONIALS[0].name}</div>
          <div class="testimonial-role">${TESTIMONIALS[0].role} • ${TESTIMONIALS[0].location}</div>
        </div>
      </div>
    </section>

    <!-- Instagram Gallery -->
    <section class="insta-section">
      <div class="container">
        <div class="section-header">
          <span class="section-subtitle">@SakhiSareesMangalore</span>
          <h2 class="section-title">Follow Us On Instagram</h2>
        </div>
        <div class="insta-grid">
          <div class="insta-card"><img src="images/hero_saree_real.png" alt="Sakhi Insta"><div class="insta-overlay"><i class="fa-brands fa-instagram"></i></div></div>
          <div class="insta-card"><img src="images/banarasi_saree_real.png" alt="Sakhi Insta"><div class="insta-overlay"><i class="fa-brands fa-instagram"></i></div></div>
          <div class="insta-card"><img src="images/organza_saree_real.png" alt="Sakhi Insta"><div class="insta-overlay"><i class="fa-brands fa-instagram"></i></div></div>
          <div class="insta-card"><img src="images/festive_saree_real.png" alt="Sakhi Insta"><div class="insta-overlay"><i class="fa-brands fa-instagram"></i></div></div>
        </div>
      </div>
    </section>

    <!-- Store Preview Banner -->
    <section class="store-preview-banner">
      <div class="container" style="text-align: center;">
        <span class="section-subtitle" style="color: var(--gold-light);">Visit Our Mangalore Flagship Store</span>
        <h2 style="font-size: 3rem; color: var(--ivory); margin-bottom: 1.5rem;">Experience Luxury Saree Draping In Person</h2>
        <p style="max-width: 600px; margin: 0 auto 2.5rem; color: var(--soft-beige);">Walk into our air-conditioned boutique, sip traditional filter coffee, and try on handpicked silks under ambient golden lighting.</p>
        <button class="btn btn-gold" onclick="navigateTo('visit-store')"><i class="fa-solid fa-location-dot"></i> Get Directions & Timings</button>
      </div>
    </section>
  `;
}

// 2. COLLECTIONS PAGE
function renderCollectionsPage(container, categoryFilter = null) {
  if (categoryFilter) state.filters.category = categoryFilter;

  const filteredProducts = PRODUCTS.filter(p => {
    if (state.filters.category !== 'all' && p.category.toLowerCase() !== state.filters.category.toLowerCase()) return false;
    if (state.filters.fabric !== 'all' && !p.fabric.toLowerCase().includes(state.filters.fabric.toLowerCase())) return false;
    if (state.filters.color !== 'all' && !p.color.toLowerCase().includes(state.filters.color.toLowerCase())) return false;
    if (p.price > state.filters.maxPrice) return false;
    return true;
  });

  container.innerHTML = `
    <div class="container" style="padding-top: 3rem; padding-bottom: 5rem;">
      <div class="section-header" style="margin-bottom: 2rem;">
        <span class="section-subtitle">Exquisite Handlooms</span>
        <h2 class="section-title">Saree Collections</h2>
      </div>

      <div class="collections-topbar">
        <span>Showing <strong>${filteredProducts.length}</strong> Premium Sarees</span>
        <div style="display: flex; gap: 1rem; align-items: center;">
          <label style="font-size: 0.9rem; font-weight: 600;">Sort By:</label>
          <select id="sort-select" style="padding: 0.5rem 1rem; border-radius: var(--radius-sm); border: 1px solid var(--royal-gold); outline: none;">
            <option value="featured">Featured</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div class="collections-layout">
        <!-- Sidebar Filters -->
        <aside class="filter-sidebar">
          <div class="filter-group">
            <h4 class="filter-title">Category</h4>
            <div class="filter-options">
              <label class="filter-checkbox"><input type="radio" name="cat" value="all" ${state.filters.category === 'all' ? 'checked' : ''} onchange="updateFilter('category', 'all')"> All Categories</label>
              <label class="filter-checkbox"><input type="radio" name="cat" value="Kanchivaram" ${state.filters.category === 'Kanchivaram' ? 'checked' : ''} onchange="updateFilter('category', 'Kanchivaram')"> Kanchivaram Silk</label>
              <label class="filter-checkbox"><input type="radio" name="cat" value="Banarasi" ${state.filters.category === 'Banarasi' ? 'checked' : ''} onchange="updateFilter('category', 'Banarasi')"> Banarasi Silk</label>
              <label class="filter-checkbox"><input type="radio" name="cat" value="Organza" ${state.filters.category === 'Organza' ? 'checked' : ''} onchange="updateFilter('category', 'Organza')"> Organza Silk</label>
              <label class="filter-checkbox"><input type="radio" name="cat" value="Tissue" ${state.filters.category === 'Tissue' ? 'checked' : ''} onchange="updateFilter('category', 'Tissue')"> Tissue Silk</label>
            </div>
          </div>

          <div class="filter-group">
            <h4 class="filter-title">Max Price (₹)</h4>
            <input type="range" min="10000" max="60000" step="5000" value="${state.filters.maxPrice}" style="width: 100%; accent-color: var(--royal-gold);" oninput="updateFilter('maxPrice', this.value)">
            <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-top: 5px;">
              <span>₹10,000</span>
              <span><strong>₹${state.filters.maxPrice.toLocaleString('en-IN')}</strong></span>
            </div>
          </div>
        </aside>

        <!-- Main Product Grid -->
        <main>
          <div class="product-grid">
            ${filteredProducts.length > 0 ? filteredProducts.map(renderProductCard).join('') : '<p class="text-muted" style="grid-column: 1/-1; text-align: center; padding: 3rem;">No sarees match your selected filters.</p>'}
          </div>
        </main>
      </div>
    </div>
  `;
}

function updateFilter(key, value) {
  state.filters[key] = value;
  renderCollectionsPage(document.getElementById('view-container'));
}

// 3. PRODUCT DETAILS PAGE
function renderProductDetailsPage(container, productId) {
  const p = PRODUCTS.find(item => item.id === productId) || PRODUCTS[0];

  container.innerHTML = `
    <div class="container product-details-container">
      <div class="product-details-grid">
        <!-- Gallery -->
        <div>
          <div class="gallery-main" id="main-gallery-img">
            <img src="${p.image}" alt="${p.name}">
          </div>
          <div class="gallery-thumbs">
            ${p.gallery.map((img, i) => `
              <img src="${img}" class="thumb-img ${i === 0 ? 'active' : ''}" onclick="document.querySelector('#main-gallery-img img').src = '${img}'; document.querySelectorAll('.thumb-img').forEach(t=>t.classList.remove('active')); this.classList.add('active');">
            `).join('')}
          </div>
        </div>

        <!-- Product Info -->
        <div>
          <span class="product-category-label">${p.category} Silk Saree</span>
          <h1 style="font-size: 2.4rem; margin-bottom: 0.75rem;">${p.name}</h1>
          <p class="text-gold" style="font-weight: 600; margin-bottom: 1rem;"><i class="fa-solid fa-star"></i> ${p.rating} (${p.reviewsCount} Patron Reviews)</p>

          <div class="product-price-row" style="margin-bottom: 1.5rem;">
            <span class="current-price" style="font-size: 2rem;">₹${p.price.toLocaleString('en-IN')}</span>
            ${p.originalPrice ? `<span class="original-price" style="font-size: 1.2rem;">₹${p.originalPrice.toLocaleString('en-IN')}</span>` : ''}
            <span style="color: #25D366; font-size: 0.85rem; font-weight: 700; margin-left: 10px;">Inclusive of all taxes</span>
          </div>

          <p class="text-muted" style="margin-bottom: 1.5rem; font-size: 1rem; line-height: 1.7;">${p.description}</p>

          <table class="details-spec-table">
            <tr><td>Fabric:</td><td>${p.fabric}</td></tr>
            <tr><td>Craftsmanship:</td><td>${p.details.craft}</td></tr>
            <tr><td>Blouse Piece:</td><td>${p.details.blousePiece}</td></tr>
            <tr><td>Saree Weight:</td><td>${p.details.weight}</td></tr>
            <tr><td>Certification:</td><td>${p.details.certification}</td></tr>
            <tr><td>Care Instructions:</td><td>${p.careInstructions}</td></tr>
          </table>

          <div style="display: flex; gap: 1rem; flex-wrap: wrap; margin-top: 2rem;">
            <a href="https://wa.me/919876543210?text=Hi%20Sakhi%20Sarees,%20I%20would%20like%20to%20inquire%20about%20${encodeURIComponent(p.name)}" target="_blank" class="btn btn-whatsapp" style="flex: 1; padding: 1rem 1.5rem; font-size: 1.1rem;">
              <i class="fa-brands fa-whatsapp"></i> Chat on WhatsApp to Buy / Inquire
            </a>
          </div>
        </div>
      </div>
    </div>
  `;
}

// 4. BRIDAL COLLECTION REMOVED

// 5. ABOUT US PAGE (Full Unobstructed Video & Text Only)
function renderAboutPage(container) {
  container.innerHTML = `
    <div class="about-hero-wrapper" style="position: relative; overflow: hidden; background: #000; min-height: 90vh; display: flex; align-items: center; justify-content: center;">
      <!-- High Visibility Muted Video Background -->
      <video class="about-bg-video" autoplay loop muted playsinline style="position: absolute; top: 50%; left: 50%; width: 100%; height: 100%; object-fit: cover; transform: translate(-50%, -50%); opacity: 0.85; pointer-events: none; z-index: 1;">
        <source src="images/about_bg_video.mp4" type="video/mp4">
      </video>
      <!-- Soft subtle dark tint for text contrast without blocking video -->
      <div class="about-overlay-gold" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.7) 100%); z-index: 2;"></div>

      <div class="container" style="position: relative; z-index: 3; padding: 5rem 0; color: var(--ivory); max-width: 900px; text-align: center;">
        <div class="section-header" style="margin-bottom: 2rem;">
          <span class="section-subtitle" style="color: var(--gold-light); text-shadow: 0 2px 8px rgba(0,0,0,0.85);">Our Heritage</span>
          <h1 class="section-title" style="color: var(--ivory); font-size: 3.5rem; text-shadow: 0 4px 15px rgba(0,0,0,0.9);">The Story of Sakhi Sarees</h1>
          <div class="title-divider"><span style="background: var(--royal-gold);"></span><i class="fa-solid fa-gem" style="color: var(--royal-gold);"></i><span style="background: var(--royal-gold);"></span></div>
        </div>

        <div style="padding: 1rem; text-shadow: 0 2px 10px rgba(0,0,0,0.95);">
          <h2 class="font-serif" style="font-size: 2.3rem; color: var(--gold-light); margin-bottom: 1.5rem; text-shadow: 0 3px 12px rgba(0,0,0,0.95);">A Legacy of Pure Silk & Coastal Hospitality</h2>
          <p style="margin-bottom: 1.5rem; font-size: 1.2rem; color: #ffffff; line-height: 1.9; font-weight: 500; text-shadow: 0 2px 8px rgba(0,0,0,0.9);">
            Established in the heart of Mangalore, Sakhi Sarees was born out of a deep reverence for authentic Indian weaving traditions and pure handloom silks.
          </p>
          <p style="margin-bottom: 2.5rem; font-size: 1.2rem; color: #fffdf8; line-height: 1.9; font-weight: 500; text-shadow: 0 2px 8px rgba(0,0,0,0.9);">
            We travel directly to master weaver looms across Kanchipuram, Varanasi, and Bengal to curate exquisite sarees that celebrate every milestone—from intimate puja ceremonies to grand bridal muhurthams.
          </p>
          <div style="display: flex; gap: 1.25rem; justify-content: center; flex-wrap: wrap;">
            <button class="btn btn-gold" onclick="navigateTo('collections')" style="box-shadow: 0 4px 18px rgba(0,0,0,0.6);"><i class="fa-solid fa-bag-shopping"></i> Explore Collections</button>
            <button class="btn btn-outline" style="color: var(--ivory); border-color: var(--ivory); background: rgba(0,0,0,0.45); backdrop-filter: blur(4px); text-shadow: 0 2px 4px rgba(0,0,0,0.8);" onclick="navigateTo('visit-store')"><i class="fa-solid fa-location-dot"></i> Visit Mangalore Boutique</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// 6. VISIT STORE PAGE
function renderVisitStorePage(container) {
  container.innerHTML = `
    <div class="container" style="padding: 5rem 0;">
      <div class="section-header">
        <span class="section-subtitle">Mangalore Flagship Store</span>
        <h2 class="section-title">Visit Sakhi Sarees Boutique</h2>
      </div>

      <div class="product-details-grid">
        <div style="background: var(--soft-beige); padding: 2.5rem; border-radius: var(--radius-lg); border: 1px solid var(--beige-dark);">
          <h3 class="font-serif" style="font-size: 1.8rem; color: var(--deep-maroon); margin-bottom: 1.5rem;">Boutique Information</h3>
          <div class="footer-contact-item"><i class="fa-solid fa-location-dot"></i> <span>Sakhi Sarees Boutique, KS Rao Road, Hampankatta, Mangalore, Karnataka 575001</span></div>
          <div class="footer-contact-item"><i class="fa-solid fa-clock"></i> <span>Open Daily: 10:00 AM – 8:30 PM</span></div>
          <div class="footer-contact-item"><i class="fa-solid fa-phone"></i> <span>+91 98765 43210 / 0824 2445566</span></div>
          <div class="footer-contact-item"><i class="fa-solid fa-square-parking"></i> <span>Valet Parking Available</span></div>

          <div style="display: flex; gap: 1rem; margin-top: 2rem;">
            <a href="https://wa.me/919876543210?text=Hello%20Sakhi%20Sarees,%20I%20am%20visiting%20your%20website%20and%20would%20like%20to%20chat!" target="_blank" class="btn btn-whatsapp" style="flex: 1;"><i class="fa-brands fa-whatsapp"></i> Chat Direct on WhatsApp</a>
          </div>
        </div>

        <div>
          <!-- Simulated Google Map -->
          <div style="width: 100%; height: 380px; background: #e5e3df; border-radius: var(--radius-lg); border: 2px solid var(--royal-gold); position: relative; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center; box-shadow: var(--shadow-soft);">
            <i class="fa-solid fa-location-dot" style="font-size: 3.5rem; color: var(--deep-maroon); margin-bottom: 1rem;"></i>
            <h4 class="font-serif" style="font-size: 1.5rem; color: var(--deep-maroon);">Sakhi Sarees Mangalore Flagship</h4>
            <p class="text-muted" style="font-size: 0.9rem; margin-bottom: 1.5rem;">KS Rao Road, Hampankatta, Mangalore</p>
            <a href="https://maps.google.com/?q=Sakhi+Sarees+KS+Rao+Road+Hampankatta+Mangalore" target="_blank" class="btn btn-primary" style="font-size: 0.85rem;"><i class="fa-solid fa-diamond-turn-right"></i> Open In Google Maps</a>
          </div>
        </div>
      </div>
    </div>
  `;
}

// 7. CONTACT PAGE
function renderContactPage(container) {
  container.innerHTML = `
    <div class="container" style="padding: 5rem 0;">
      <div class="section-header">
        <span class="section-subtitle">Get In Touch</span>
        <h2 class="section-title">Contact Sakhi Sarees</h2>
      </div>

      <div style="max-width: 700px; margin: 0 auto; background: var(--ivory); border: 1px solid var(--royal-gold); padding: 3rem; border-radius: var(--radius-lg); box-shadow: var(--shadow-soft);">
        <form onsubmit="event.preventDefault(); showToast('Thank you! Your message has been sent successfully.');">
          <div style="margin-bottom: 1.5rem;">
            <label style="display: block; font-weight: 600; margin-bottom: 0.5rem; color: var(--deep-maroon);">Full Name</label>
            <input type="text" required style="width: 100%; padding: 0.8rem 1rem; border-radius: var(--radius-sm); border: 1px solid var(--beige-dark); outline: none;">
          </div>
          <div style="margin-bottom: 1.5rem;">
            <label style="display: block; font-weight: 600; margin-bottom: 0.5rem; color: var(--deep-maroon);">Phone / WhatsApp Number</label>
            <input type="tel" required style="width: 100%; padding: 0.8rem 1rem; border-radius: var(--radius-sm); border: 1px solid var(--beige-dark); outline: none;">
          </div>
          <div style="margin-bottom: 1.5rem;">
            <label style="display: block; font-weight: 600; margin-bottom: 0.5rem; color: var(--deep-maroon);">Your Inquiry</label>
            <textarea rows="4" required style="width: 100%; padding: 0.8rem 1rem; border-radius: var(--radius-sm); border: 1px solid var(--beige-dark); outline: none;"></textarea>
          </div>
          <button type="submit" class="btn btn-primary" style="width: 100%;"><i class="fa-solid fa-paper-plane"></i> Send Message</button>
        </form>
      </div>
    </div>
  `;
}

// 8. WISHLIST PAGE REMOVED

// 9. SEARCH RESULTS PAGE
function renderSearchResultsPage(container) {
  const query = state.filters.searchQuery.toLowerCase();
  const results = PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(query) || 
    p.category.toLowerCase().includes(query) ||
    p.fabric.toLowerCase().includes(query) ||
    p.color.toLowerCase().includes(query)
  );

  container.innerHTML = `
    <div class="container" style="padding: 5rem 0;">
      <div class="section-header">
        <span class="section-subtitle">Search Results</span>
        <h2 class="section-title">Results for "${state.filters.searchQuery}"</h2>
      </div>

      ${results.length > 0 ? `
        <div class="product-grid">
          ${results.map(renderProductCard).join('')}
        </div>
      ` : `
        <div style="text-align: center; padding: 4rem 0;">
          <h3 class="font-serif" style="font-size: 2rem; color: var(--deep-maroon);">No Sarees Found</h3>
          <p class="text-muted" style="margin-bottom: 2rem;">Try searching for "Kanchivaram", "Banarasi", "Organza", or "Bridal".</p>
          <button class="btn btn-gold" onclick="navigateTo('collections')">Browse All Collections</button>
        </div>
      `}
    </div>
  `;
}

// 10. SPECIAL FESTIVAL LANDING PAGE
function renderFestivePage(container) {
  container.innerHTML = `
    <section class="festival-hero">
      <div class="container">
        <span class="hero-badge"><i class="fa-solid fa-sparkles"></i> Limited Festive Edition</span>
        <h1 style="font-size: 3.5rem; color: var(--ivory); margin-bottom: 1rem;">Grand Festive Offer Celebration</h1>
        <p style="max-width: 600px; margin: 0 auto; color: var(--soft-beige);">Enjoy up to 20% off on authentic silk handlooms & complimentary custom blouse stitching.</p>

        <div class="countdown-box">
          <div class="countdown-unit"><div class="countdown-number" id="cd-days">02</div><div class="countdown-label">Days</div></div>
          <div class="countdown-unit"><div class="countdown-number" id="cd-hours">14</div><div class="countdown-label">Hours</div></div>
          <div class="countdown-unit"><div class="countdown-number" id="cd-mins">35</div><div class="countdown-label">Mins</div></div>
          <div class="countdown-unit"><div class="countdown-number" id="cd-secs">42</div><div class="countdown-label">Secs</div></div>
        </div>

        <button class="btn btn-gold" onclick="navigateTo('collections')"><i class="fa-solid fa-bag-shopping"></i> Shop Festive Silks Now</button>
      </div>
    </section>

    <div class="container" style="padding: 5rem 0;">
      <div class="section-header">
        <span class="section-subtitle">Festive Curations</span>
        <h2 class="section-title">Featured Festival Sarees</h2>
      </div>
      <div class="product-grid">
        ${PRODUCTS.map(renderProductCard).join('')}
      </div>
    </div>
  `;

  initCountdownTimer();
}

function initCountdownTimer() {
  setInterval(() => {
    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minsEl = document.getElementById('cd-mins');
    const secsEl = document.getElementById('cd-secs');

    if (secsEl) {
      let secs = parseInt(secsEl.textContent);
      if (secs > 0) {
        secsEl.textContent = String(secs - 1).padStart(2, '0');
      } else {
        secsEl.textContent = '59';
      }
    }
  }, 1000);
}


