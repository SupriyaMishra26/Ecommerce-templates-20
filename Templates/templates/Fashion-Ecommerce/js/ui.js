/* ============================================================
   UI MODULE — Navbar, Footer, Toast, Cards, Newsletter Popup
   ============================================================ */

import { getCartCount, addToCart } from "./cart.js";
import { getWishlistCount, toggleWishlist, isInWishlist } from "./wishlist.js";
import { getCurrentUser, isLoggedIn, logOut } from "./auth.js";
import { PRODUCTS, searchProducts } from "./data/products.js";

/* ── Toast ───────────────────────────────────────────────────── */
export function showToast(message, type = "info", duration = 3000) {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = `toast-item toast-${type}`;
  const iconMap = {
    success: '<i class="bi bi-check-circle-fill"></i>',
    error:   '<i class="bi bi-x-circle-fill"></i>',
    info:    '<i class="bi bi-info-circle-fill"></i>',
  };
  toast.innerHTML = `${iconMap[type] || iconMap.info}<span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("hiding");
    toast.addEventListener("animationend", () => toast.remove(), { once: true });
  }, duration);
}

/* ── Stars ───────────────────────────────────────────────────── */
export function renderStars(rating) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  let html = '<span class="stars">';
  for (let i = 0; i < full;  i++) html += '<i class="bi bi-star-fill star"></i>';
  if (half)                        html += '<i class="bi bi-star-half star"></i>';
  for (let i = 0; i < empty; i++) html += '<i class="bi bi-star star empty"></i>';
  html += "</span>";
  return html;
}

export function renderInteractiveStars(name = "rating") {
  return `
    <div class="interactive-stars" data-name="${name}">
      ${[1,2,3,4,5].map(v => `
        <label>
          <input type="radio" name="${name}" value="${v}" style="display:none">
          <i class="bi bi-star star-interactive" data-val="${v}"></i>
        </label>
      `).join("")}
    </div>`;
}

/* ── Price ───────────────────────────────────────────────────── */
export function formatPrice(n) { return "$" + Number(n).toFixed(2); }

export function renderPrice(product) {
  if (product.originalPrice) {
    const pct = Math.round((1 - product.price / product.originalPrice) * 100);
    return `
      <span class="price-current">${formatPrice(product.price)}</span>
      <span class="price-original">${formatPrice(product.originalPrice)}</span>
      <span class="price-discount">-${pct}%</span>`;
  }
  return `<span class="price-current">${formatPrice(product.price)}</span>`;
}

/* ── Badge ───────────────────────────────────────────────────── */
export function renderBadge(badge) {
  if (!badge) return "";
  const cls = badge === "New" ? "badge-new" : "badge-sale";
  return `<span class="product-card-badge ${cls}">${badge}</span>`;
}

/* ── Product Card ─────────────────────────────────────────────── */
export function createProductCard(product) {
  const inWl = isInWishlist(product.id);
  const div = document.createElement("div");
  div.className = "product-card";
  div.innerHTML = `
    <div class="product-card-img">
      <a href="/product.html?id=${product.id}">
        <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
      </a>
      ${renderBadge(product.badge)}
      <div class="product-card-actions">
        <button class="product-card-action-btn btn-wishlist ${inWl ? "active" : ""}"
                data-id="${product.id}" title="Wishlist">
          <i class="bi bi-heart${inWl ? "-fill" : ""}"></i>
        </button>
        <a href="/product.html?id=${product.id}" class="product-card-action-btn" title="View">
          <i class="bi bi-eye"></i>
        </a>
      </div>
    </div>
    <div class="product-card-body">
      <div class="product-card-category">${product.subcategory}</div>
      <a href="/product.html?id=${product.id}">
        <div class="product-card-name">${product.name}</div>
      </a>
      <div class="product-card-rating">
        ${renderStars(product.rating)}
        <span class="count">(${product.reviewCount})</span>
      </div>
      <div class="product-card-price">${renderPrice(product)}</div>
    </div>
    <div class="product-card-footer">
      <button class="btn-add-cart" data-id="${product.id}">
        <i class="bi bi-bag-plus me-1"></i> Add to Cart
      </button>
    </div>
  `;

  div.querySelector(".btn-wishlist").addEventListener("click", (e) => {
    e.preventDefault();
    const added = toggleWishlist(product);
    const btn = div.querySelector(".btn-wishlist");
    btn.classList.toggle("active", added);
    btn.querySelector("i").className = `bi bi-heart${added ? "-fill" : ""}`;
    showToast(added ? `${product.name} added to wishlist` : "Removed from wishlist", added ? "success" : "info");
  });

  div.querySelector(".btn-add-cart").addEventListener("click", () => {
    addToCart(product);
    showToast(`${product.name} added to cart`, "success");
  });

  return div;
}

/* ── Render product grid ──────────────────────────────────────── */
export function renderProductGrid(products, container) {
  container.innerHTML = "";
  if (!products.length) {
    container.innerHTML = `
      <div class="col-12">
        <div class="empty-state">
          <i class="bi bi-search empty-state-icon" style="font-size:3rem;opacity:.2"></i>
          <h4>No products found</h4>
          <p>Try adjusting your filters or search terms.</p>
        </div>
      </div>`;
    return;
  }
  products.forEach((p) => {
    const col = document.createElement("div");
    col.className = "col-6 col-md-4 col-lg-3";
    col.appendChild(createProductCard(p));
    container.appendChild(col);
  });
}

/* ── Navbar ──────────────────────────────────────────────────── */
export function initNavbar() {
  const nav = document.getElementById("navbar");
  if (!nav) return;

  const page = window.location.pathname.split("/").pop() || "index.html";
  const active = (p) => page === p ? "active" : "";

  nav.innerHTML = `
    <div class="navbar-inner">

      <!-- Logo -->
      <a href="/index.html" class="navbar-logo-link" aria-label="ShopFront home">
        <img src="/assets/logo.svg" alt="ShopFront" class="navbar-logo-img" width="148" height="36">
      </a>

      <!-- Nav links -->
      <nav class="navbar-nav-links">
        <a href="/index.html"       class="${active("index.html")}">Home</a>
        <a href="/shop.html"        class="${active("shop.html")}">Shop</a>
        <a href="/collections.html" class="${active("collections.html")}">Collections</a>
        <a href="/about.html"       class="${active("about.html")}">About</a>
        <a href="/contact.html"     class="${active("contact.html")}">Contact</a>
      </nav>

      <!-- Search -->
      <div class="navbar-search">
        <i class="bi bi-search search-icon"></i>
        <input type="search" id="navbar-search-input" placeholder="Search products…" autocomplete="off" spellcheck="false">
        <div class="navbar-search-results" id="navbar-search-results"></div>
      </div>

      <!-- Actions -->
      <div class="navbar-actions">
        <a href="/wishlist.html" class="navbar-action-btn" title="Wishlist">
          <i class="bi bi-heart"></i>
          <span class="action-badge" id="wishlist-count" style="display:none">0</span>
        </a>
        <a href="/cart.html" class="navbar-action-btn" title="Cart">
          <i class="bi bi-bag"></i>
          <span class="action-badge" id="cart-count" style="display:none">0</span>
        </a>
        <div class="navbar-user-menu">
          <button class="navbar-action-btn" id="user-menu-btn" title="Account">
            <i class="bi bi-person" id="user-avatar-icon"></i>
          </button>
          <div class="user-dropdown" id="user-dropdown"></div>
        </div>
        <button class="navbar-toggler-custom" id="nav-toggle" aria-label="Menu">
          <i class="bi bi-list"></i>
        </button>
      </div>
    </div>

    <!-- Mobile menu -->
    <div class="mobile-menu" id="mobile-menu">
      <a href="/index.html"><i class="bi bi-house me-2"></i>Home</a>
      <a href="/shop.html"><i class="bi bi-grid me-2"></i>Shop</a>
      <a href="/collections.html"><i class="bi bi-collection me-2"></i>Collections</a>
      <a href="/about.html"><i class="bi bi-info-circle me-2"></i>About</a>
      <a href="/contact.html"><i class="bi bi-envelope me-2"></i>Contact</a>
      <hr class="my-2" style="border-color:var(--color-gray-200)">
      <a href="/wishlist.html"><i class="bi bi-heart me-2"></i>Wishlist</a>
      <a href="/cart.html"><i class="bi bi-bag me-2"></i>Cart</a>
      <a href="/auth.html"><i class="bi bi-person me-2"></i>Account</a>
    </div>
  `;

  updateNavCounts();
  renderUserMenu();
  initNavSearch();
  initMobileMenu();
  initNavScroll();

  window.addEventListener("cartUpdated",     updateNavCounts);
  window.addEventListener("wishlistUpdated", updateNavCounts);
  window.addEventListener("authChanged",     renderUserMenu);

  // Newsletter popup (auto-show after 4s, once per session)
  initNewsletterPopup();
}

function updateNavCounts() {
  const cartBadge = document.getElementById("cart-count");
  const wlBadge   = document.getElementById("wishlist-count");
  const cc = getCartCount(), wc = getWishlistCount();
  if (cartBadge) { cartBadge.textContent = cc; cartBadge.style.display = cc > 0 ? "flex" : "none"; }
  if (wlBadge)   { wlBadge.textContent   = wc; wlBadge.style.display   = wc > 0 ? "flex" : "none"; }
}

function renderUserMenu() {
  const dropdown = document.getElementById("user-dropdown");
  if (!dropdown) return;
  const user = getCurrentUser();

  if (user) {
    dropdown.innerHTML = `
      <div class="user-dropdown-header">
        <div class="name">${user.name}</div>
        <div class="email">${user.email}</div>
      </div>
      <a href="/orders.html" class="user-dropdown-item"><i class="bi bi-box-seam"></i> My Orders</a>
      <a href="/wishlist.html" class="user-dropdown-item"><i class="bi bi-heart"></i> Wishlist</a>
      <div class="user-dropdown-item danger" id="logout-btn"><i class="bi bi-box-arrow-right"></i> Log Out</div>
    `;
    dropdown.querySelector("#logout-btn").addEventListener("click", () => {
      logOut();
      dropdown.classList.remove("open");
      showToast("Logged out successfully", "info");
      setTimeout(() => window.location.reload(), 500);
    });
  } else {
    dropdown.innerHTML = `
      <a href="/auth.html" class="user-dropdown-item"><i class="bi bi-person"></i> Sign In</a>
      <a href="/auth.html?tab=signup" class="user-dropdown-item"><i class="bi bi-person-plus"></i> Create Account</a>
    `;
  }

  const btn = document.getElementById("user-menu-btn");
  if (btn) btn.onclick = (e) => { e.stopPropagation(); dropdown.classList.toggle("open"); };
  document.addEventListener("click", () => dropdown.classList.remove("open"));
}

function initNavSearch() {
  const input   = document.getElementById("navbar-search-input");
  const results = document.getElementById("navbar-search-results");
  if (!input || !results) return;

  let timer;
  input.addEventListener("input", () => {
    clearTimeout(timer);
    const q = input.value.trim();
    if (!q) { results.classList.remove("open"); results.innerHTML = ""; return; }
    timer = setTimeout(() => {
      const found = searchProducts(q).slice(0, 6);
      if (!found.length) {
        results.innerHTML = `<div class="search-result-item"><span class="name text-muted">No results for "${q}"</span></div>`;
      } else {
        results.innerHTML = found.map(p => `
          <a href="/product.html?id=${p.id}" class="search-result-item">
            <img src="${p.images[0]}" alt="${p.name}">
            <div>
              <div class="name">${p.name}</div>
              <div class="price">${formatPrice(p.price)}</div>
            </div>
          </a>`).join("");
      }
      results.classList.add("open");
    }, 180);
  });

  document.addEventListener("click", (e) => {
    if (!input.contains(e.target) && !results.contains(e.target))
      results.classList.remove("open");
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && input.value.trim())
      window.location.href = `/shop.html?q=${encodeURIComponent(input.value.trim())}`;
    if (e.key === "Escape") results.classList.remove("open");
  });
}

function initMobileMenu() {
  const toggle = document.getElementById("nav-toggle");
  const menu   = document.getElementById("mobile-menu");
  if (toggle && menu) toggle.addEventListener("click", () => menu.classList.toggle("open"));
}

function initNavScroll() {
  const nav = document.getElementById("navbar");
  if (!nav) return;
  window.addEventListener("scroll", () => nav.classList.toggle("scrolled", window.scrollY > 10), { passive: true });
}

/* ── Newsletter Popup ─────────────────────────────────────────── */
function initNewsletterPopup() {
  // Don't show if already dismissed this session or subscribed
  if (sessionStorage.getItem("sf_nl_dismissed") || localStorage.getItem("sf_nl_subscribed")) return;

  // Inject popup HTML
  const popup = document.createElement("div");
  popup.id = "newsletter-popup";
  popup.className = "nl-popup-overlay";
  popup.innerHTML = `
    <div class="nl-popup-card">
      <button class="nl-popup-close" id="nl-close" aria-label="Close">
        <i class="bi bi-x-lg"></i>
      </button>

      <div class="nl-popup-visual">
        <img src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=500&fit=crop&q=80" alt="Fashion">
        <div class="nl-popup-img-overlay">
          <div class="nl-popup-img-text">
            <div class="nl-popup-img-tag">Exclusive Access</div>
            <div class="nl-popup-img-offer">10% off your first order</div>
          </div>
        </div>
      </div>

      <div class="nl-popup-content">
        <div class="nl-popup-eyebrow">The Edit</div>
        <h2 class="nl-popup-title">Stay Ahead of the Season</h2>
        <p class="nl-popup-body">
          New arrivals, exclusive offers, and style inspiration — delivered to your inbox every week.
          Join <strong>25,000+</strong> subscribers.
        </p>

        <form class="nl-popup-form" id="nl-popup-form">
          <div class="nl-input-wrap">
            <i class="bi bi-envelope nl-input-icon"></i>
            <input type="email" class="nl-input" placeholder="Your email address" required autocomplete="email">
          </div>
          <button type="submit" class="btn-primary-custom w-100 justify-content-center" style="margin-top:12px">
            Subscribe &amp; Get 10% Off
          </button>
        </form>

        <button class="nl-skip" id="nl-skip">No thanks, I'll pay full price</button>

        <p class="nl-legal">No spam. Unsubscribe anytime. We respect your privacy.</p>
      </div>
    </div>
  `;
  document.body.appendChild(popup);

  // Show after delay
  setTimeout(() => popup.classList.add("open"), 4000);

  const close = () => {
    popup.classList.remove("open");
    sessionStorage.setItem("sf_nl_dismissed", "1");
    setTimeout(() => popup.remove(), 400);
  };

  document.getElementById("nl-close").addEventListener("click", close);
  document.getElementById("nl-skip").addEventListener("click", close);
  popup.addEventListener("click", (e) => { if (e.target === popup) close(); });

  document.getElementById("nl-popup-form").addEventListener("submit", (e) => {
    e.preventDefault();
    localStorage.setItem("sf_nl_subscribed", "1");
    showToast("Welcome! Your 10% discount code: WELCOME10", "success", 6000);
    close();
  });
}

/* ── Footer ──────────────────────────────────────────────────── */
export function initFooter() {
  const footer = document.getElementById("footer");
  if (!footer) return;

  footer.innerHTML = `
    <div class="footer-inner">
      <div class="footer-grid">
        <div class="footer-about">
          <img src="/assets/logo.svg" alt="ShopFront" width="148" height="36" class="mb-4" style="filter:invert(1)">
          <p class="footer-tagline">Modern fashion for the discerning individual. Quality pieces, timeless style, crafted to last a lifetime.</p>
          <div class="footer-social">
            <a href="#" class="social-btn" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
            <a href="#" class="social-btn" aria-label="X (Twitter)"><i class="bi bi-twitter-x"></i></a>
            <a href="#" class="social-btn" aria-label="Facebook"><i class="bi bi-facebook"></i></a>
            <a href="#" class="social-btn" aria-label="Pinterest"><i class="bi bi-pinterest"></i></a>
          </div>
        </div>
        <div class="footer-col">
          <h6>Shop</h6>
          <ul>
            <li><a href="/shop.html">All Products</a></li>
            <li><a href="/shop.html?category=men">Men</a></li>
            <li><a href="/shop.html?category=women">Women</a></li>
            <li><a href="/shop.html?category=accessories">Accessories</a></li>
            <li><a href="/shop.html?category=footwear">Footwear</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h6>Account</h6>
          <ul>
            <li><a href="/auth.html">Sign In</a></li>
            <li><a href="/auth.html?tab=signup">Register</a></li>
            <li><a href="/orders.html">My Orders</a></li>
            <li><a href="/wishlist.html">Wishlist</a></li>
            <li><a href="/cart.html">Cart</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h6>Info</h6>
          <ul>
            <li><a href="/about.html">About Us</a></li>
            <li><a href="/contact.html">Contact</a></li>
            <li><a href="#">Shipping Policy</a></li>
            <li><a href="#">Returns</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© ${new Date().getFullYear()} ShopFront. All rights reserved.</p>
        <div class="footer-payment">
          <span class="payment-icon"><i class="bi bi-credit-card me-1"></i>VISA</span>
          <span class="payment-icon">MC</span>
          <span class="payment-icon">AMEX</span>
          <span class="payment-icon"><i class="bi bi-paypal me-1"></i>PayPal</span>
        </div>
      </div>
    </div>
  `;
}

/* ── Modal helpers ───────────────────────────────────────────── */
export function openModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.add("open"); document.body.style.overflow = "hidden"; }
}

export function closeModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.remove("open"); document.body.style.overflow = ""; }
}

export function initModalClosers() {
  document.querySelectorAll(".modal-custom").forEach((modal) => {
    modal.querySelector(".modal-backdrop")?.addEventListener("click", () => closeModal(modal.id));
    modal.querySelectorAll(".modal-close-btn, [data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(modal.id));
    });
  });
}
