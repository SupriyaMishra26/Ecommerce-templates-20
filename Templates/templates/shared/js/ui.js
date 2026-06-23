/* UI MODULE - global scope, depends on cart.js, wishlist.js, auth.js, products.js loaded first */

function formatPrice(n) { return "$" + Number(n).toFixed(2); }

function renderStars(rating) {
  return '<span class="stars">Rating ' + Number(rating || 0).toFixed(1) + '/5</span>';
}

function showToast(msg, type, dur) {
  type = type || "info"; dur = dur || 3000;
  var c = document.getElementById("toast-container");
  if (!c) { c = document.createElement("div"); c.id = "toast-container"; document.body.appendChild(c); }
  var t = document.createElement("div");
  t.className = "toast-item toast-" + type;
  var icons = { success:"OK", error:"X", info:"i" };
  t.innerHTML = "<strong>" + (icons[type] || "i") + "</strong><span>" + msg + "</span>";
  c.appendChild(t);
  setTimeout(function() {
    t.classList.add("hiding");
    t.addEventListener("animationend", function(){ t.remove(); }, { once:true });
  }, dur);
}

function updateCartBadge() {
  var c = getCartCount();
  document.querySelectorAll(".cart-badge").forEach(function(el){ el.textContent = c; el.style.display = c ? "flex" : "none"; });
}

function updateWishlistBadge() {
  var c = getWishlistCount();
  document.querySelectorAll(".wl-badge").forEach(function(el){ el.textContent = c; el.style.display = c ? "flex" : "none"; });
}

function createProductCard(p) {
  var inWl = isInWishlist(p.id);
  var div = document.createElement("div");
  div.className = "product-card";
  var badge = p.badge ? '<span class="product-badge badge-' + p.badge.toLowerCase() + '">' + p.badge + '</span>' : "";
  var was = p.originalPrice ? '<span class="price-was">' + formatPrice(p.originalPrice) + '</span><span class="price-off">-' + Math.round((1 - p.price / p.originalPrice) * 100) + '%</span>' : "";
  div.innerHTML = '<div class="product-card-img"><a href="product.html?id=' + p.id + '"><img src="' + p.images[0] + '" alt="' + p.name + '" loading="lazy"></a>' + badge + '<div class="product-card-actions"><button class="card-action-btn wish ' + (inWl ? "active" : "") + '" data-id="' + p.id + '" title="Wishlist">' + (inWl ? "Saved" : "Save") + '</button><button class="card-action-btn atc" data-id="' + p.id + '">Add to Cart</button></div></div><div class="product-card-body"><div class="product-cat">' + (p.subcategory || p.category) + '</div><div class="product-name"><a href="product.html?id=' + p.id + '">' + p.name + '</a></div><div class="product-price"><span class="price-now">' + formatPrice(p.price) + '</span>' + was + '</div><div class="product-rating">' + renderStars(p.rating) + '<span class="rating-count">(' + p.reviewCount + ')</span></div></div>';
  div.querySelector(".wish").addEventListener("click", function() {
    var isNow = toggleWishlist(p.id);
    var btn = div.querySelector(".wish");
    btn.classList.toggle("active", isNow);
    btn.innerHTML = isNow ? "Saved" : "Save";
    showToast(isNow ? "Added to wishlist" : "Removed from wishlist", isNow ? "success" : "info");
    updateWishlistBadge();
  });
  div.querySelector(".atc").addEventListener("click", function() {
    addToCart(p, 1, p.sizes[0] || null, p.colors[0] || null);
    showToast(p.name + " added to cart", "success");
    updateCartBadge();
  });
  return div;
}

function renderProductGrid(products, container) {
  container.innerHTML = "";
  if (!products.length) {
    container.innerHTML = '<div class="empty-state"><div class="empty-icon">0</div><h3>No products found</h3><p>Try adjusting your filters.</p></div>';
    return;
  }
  products.forEach(function(p){ container.appendChild(createProductCard(p)); });
}

function initNavbar(cfg) {
  cfg = cfg || {};
  var nav = document.getElementById("navbar");
  if (!nav) return;
  var user = getCurrentUser();
  var cartCount = getCartCount();
  var wlCount = getWishlistCount();
  var categoryLinks = (window.CATEGORIES || []).slice(0, 8).map(function(c){ return '<a href="shop.html?category=' + c.id + '">' + c.name + '</a>'; }).join("");
  nav.innerHTML = '<div class="navbar-inner"><a href="index.html" class="navbar-brand">' + (cfg.brand || "Store") + '</a><nav class="navbar-links"><a href="index.html">Home</a><a href="shop.html">Shop</a><div class="nav-mega"><button type="button">Categories</button><div class="mega-menu">' + categoryLinks + '</div></div><a href="about.html">About</a><a href="contact.html">Contact</a>' + (cfg.extraLinks || "") + '</nav><div class="navbar-search"><span class="si" aria-hidden="true">🔍</span><input type="text" placeholder="Search products..." id="navbar-search-input" autocomplete="off" aria-label="Search"><div class="search-results" id="search-results"></div></div><div class="navbar-actions"><button class="nav-btn" onclick="location.href=\'wishlist.html\'" title="Wishlist">♡<span class="nav-badge wl-badge" style="display:' + (wlCount ? "flex" : "none") + '">' + wlCount + '</span></button><button class="nav-btn" onclick="location.href=\'cart.html\'" title="Cart">🛒<span class="nav-badge cart-badge" style="display:' + (cartCount ? "flex" : "none") + '">' + cartCount + '</span></button><div class="nav-user"><button class="nav-btn" id="user-btn" title="Account">User</button><div class="user-drop" id="user-drop">' + (user ? '<div class="user-drop-head"><div class="ud-name">' + user.name + '</div><div class="ud-email">' + user.email + '</div></div><a href="dashboard.html">Dashboard</a><a href="orders.html">My Orders</a><a href="wishlist.html">Wishlist</a><hr class="ud-divider"><a href="#" id="logout-btn">Sign Out</a>' : '<div class="user-drop-head"><div class="ud-name">Welcome!</div></div><a href="login.html">Sign In</a><a href="signup.html">Create Account</a>') + '</div></div><button class="hamburger" id="hamburger" aria-label="Toggle menu"><span></span><span></span><span></span></button></div></div>';

  var oldMobile = document.getElementById("mobile-nav");
  if (oldMobile) oldMobile.remove();
  var mobileNav = document.createElement("nav");
  mobileNav.className = "mobile-nav"; mobileNav.id = "mobile-nav";
  mobileNav.innerHTML = '<a href="index.html">Home</a><a href="shop.html">Shop</a>' + categoryLinks + '<a href="search.html">Search</a><a href="wishlist.html">Wishlist</a><a href="cart.html">Cart</a><a href="checkout.html">Checkout</a><a href="about.html">About Us</a><a href="contact.html">Contact Us</a><a href="faq.html">FAQ</a>' + (user ? '<a href="dashboard.html">Dashboard</a><a href="orders.html">My Orders</a><a href="#" id="mobile-logout">Sign Out</a>' : '<a href="login.html">Sign In</a><a href="signup.html">Create Account</a>');
  document.body.appendChild(mobileNav);

  document.getElementById("hamburger").addEventListener("click", function() {
    var open = mobileNav.classList.toggle("open");
    document.getElementById("hamburger").classList.toggle("open", open);
  });
  document.getElementById("user-btn").addEventListener("click", function(e) {
    e.stopPropagation();
    document.getElementById("user-drop").classList.toggle("open");
  });
  mobileNav.addEventListener("click", function(e) {
    if (e.target.closest("a")) {
      mobileNav.classList.remove("open");
      document.getElementById("hamburger").classList.remove("open");
    }
  });
  window.addEventListener("resize", function() {
    if (window.innerWidth > 768 && mobileNav.classList.contains("open")) {
      mobileNav.classList.remove("open");
      document.getElementById("hamburger").classList.remove("open");
    }
  }, { passive: true });
  document.addEventListener("click", function(e) {
    var d = document.getElementById("user-drop");
    if (d && !e.target.closest("#user-drop") && !e.target.closest("#user-btn")) d.classList.remove("open");
  });
  var logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) logoutBtn.addEventListener("click", function(e){ e.preventDefault(); logout(); location.href = "index.html"; });
  var mLogout = document.getElementById("mobile-logout");
  if (mLogout) mLogout.addEventListener("click", function(e){ e.preventDefault(); logout(); location.href = "index.html"; });

  var searchInput = document.getElementById("navbar-search-input");
  var searchResults = document.getElementById("search-results");
  if (searchInput) {
    searchInput.addEventListener("input", function() {
      var q = searchInput.value;
      var results = searchProducts(q);
      if (!results.length || !q) { searchResults.classList.remove("open"); return; }
      searchResults.innerHTML = results.map(function(p){ return '<a href="product.html?id=' + p.id + '" class="sr-item"><img src="' + p.images[0] + '" alt="' + p.name + '"><div><div class="sr-name">' + p.name + '</div><div class="sr-price">' + formatPrice(p.price) + '</div></div></a>'; }).join("");
      searchResults.classList.add("open");
    });
    searchInput.addEventListener("keydown", function(e) {
      if (e.key === "Enter" && searchInput.value.trim()) location.href = "search.html?q=" + encodeURIComponent(searchInput.value.trim());
    });
    document.addEventListener("click", function(e){ if (!e.target.closest(".navbar-search")) searchResults.classList.remove("open"); });
  }

  window.addEventListener("scroll", function(){ nav.classList.toggle("scrolled", window.scrollY > 20); }, { passive:true });
  var path = location.pathname.split("/").pop() || "index.html";
  nav.querySelectorAll(".navbar-links a").forEach(function(a){ if (a.getAttribute("href") === path) a.classList.add("active"); });
  window.addEventListener("cartUpdated", updateCartBadge);
  window.addEventListener("wishlistUpdated", updateWishlistBadge);
}

function initFooter(cfg) {
  cfg = cfg || {};
  var footer = document.getElementById("footer");
  if (!footer) return;
  var cats = (window.CATEGORIES || []).slice(0, 4).map(function(c){ return '<a href="shop.html?category=' + c.id + '">' + c.name + '</a>'; }).join("");
  footer.innerHTML = '<div class="footer-inner"><div class="footer-brand-block"><div class="footer-brand-name">' + (cfg.brand || "Store") + '</div><p class="footer-tagline">' + (cfg.tagline || "Quality products for every customer.") + '</p><form class="newsletter-form footer-newsletter" onsubmit="this.innerHTML=\'<p>Subscribed successfully.</p>\';return false"><input type="email" placeholder="Email address" required><button class="btn btn-primary btn-sm" type="submit">Join</button></form><div class="footer-social-wrap"><h6>Follow Us</h6><div class="footer-social"><a href="https://facebook.com" target="_blank" aria-label="Facebook" title="Facebook"><span>👍</span></a><a href="https://instagram.com" target="_blank" aria-label="Instagram" title="Instagram"><span>📷</span></a><a href="https://twitter.com" target="_blank" aria-label="Twitter" title="Twitter"><span>𝕏</span></a><a href="https://youtube.com" target="_blank" aria-label="YouTube" title="YouTube"><span>▶</span></a><a href="https://linkedin.com" target="_blank" aria-label="LinkedIn" title="LinkedIn"><span>in</span></a><a href="https://pinterest.com" target="_blank" aria-label="Pinterest" title="Pinterest"><span>📌</span></a><a href="https://wa.me" target="_blank" aria-label="WhatsApp" title="WhatsApp"><span>💬</span></a></div></div></div><div class="footer-col"><h6>Shop</h6><a href="shop.html">All Products</a><a href="search.html">Search</a><a href="wishlist.html">Wishlist</a><a href="cart.html">Cart</a><a href="checkout.html">Checkout</a>' + cats + '</div><div class="footer-col"><h6>Help</h6><a href="faq.html">FAQ</a><a href="contact.html">Contact Us</a><a href="shipping-policy.html">Shipping Policy</a><a href="refund-policy.html">Refund Policy</a><a href="orders.html">Order History</a></div><div class="footer-col"><h6>Company</h6><a href="about.html">About Us</a><a href="blog.html">Blog</a><a href="privacy-policy.html">Privacy Policy</a><a href="terms.html">Terms & Conditions</a><a href="dashboard.html">User Dashboard</a></div></div><div class="footer-bottom"><span>Copyright ' + new Date().getFullYear() + ' ' + (cfg.brand || "Store") + '. All rights reserved.</span><span>Secure Checkout - SSL Encrypted</span></div>';
}

function initAnnounceBar(msg) {
  var bar = document.getElementById("announce-bar");
  if (!bar) return;
  bar.innerHTML = "<span>" + (msg || "Free shipping on qualifying orders - Free returns within 30 days") + "</span>";
}
