/* ============================================================
   PRODUCT DETAIL PAGE — Advanced with Reviews, Q&A, Accordion
   ============================================================ */
import { initNavbar, initFooter, showToast, renderStars, renderInteractiveStars, formatPrice, renderPrice, createProductCard } from "./ui.js";
import { getProductById, PRODUCTS } from "./data/products.js";
import { addToCart } from "./cart.js";
import { toggleWishlist, isInWishlist } from "./wishlist.js";

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initFooter();

  const params  = new URLSearchParams(window.location.search);
  const id      = params.get("id");
  const product = getProductById(id);

  if (!product) {
    document.getElementById("product-detail").innerHTML = `
      <div class="container-custom section">
        <div class="empty-state">
          <i class="bi bi-bag-x" style="font-size:3rem;opacity:.2"></i>
          <h4>Product not found</h4>
          <p>This product doesn't exist or has been removed.</p>
          <a href="/shop.html" class="btn-primary-custom mt-4">Back to Shop</a>
        </div>
      </div>`;
    return;
  }

  renderProduct(product);
  renderProductInfo(product);
  renderReviews(product);
  renderRelated(product);
  updatePageMeta(product);
});

/* ── PRODUCT MAIN SECTION ─────────────────────────────────────── */
function renderProduct(p) {
  const container = document.getElementById("product-detail");
  if (!container) return;

  let selectedSize  = p.sizes[0];
  let selectedColor = p.colors[0];
  let qty = 1;

  const colorMap = {
    "White":"#f5f5f5","Black":"#1a1a1a","Navy":"#1e3a5f","Gray":"#888","Blue":"#3b82f6",
    "Pink":"#ec4899","Khaki":"#c8b89a","Olive":"#6b7c45","Camel":"#c19a6b","Forest Green":"#2d6a4f",
    "Charcoal":"#36454f","Dark Brown":"#4a2c2a","Brown":"#6b3a2a","Tan":"#d2b48c","Cognac":"#9e4b30",
    "Burgundy":"#800020","Oxblood":"#4a0000","Sand":"#f0e68c","Terracotta":"#cb6843","Sage":"#77a36b",
    "Dusty Rose":"#c9898e","Champagne":"#f7e7ce","Mid Wash":"#6b9bc3","Dark Wash":"#34495e",
    "Light Wash":"#aed6f1","Off-White":"#fafaf2","Lavender":"#e6e6fa","Mocha":"#967969",
    "Ecru":"#f5f0e8","Cobalt":"#0047ab","Dusty Blue":"#6699cc","Slate":"#708090",
    "Forest":"#228b22","Red":"#dc143c","Silver/White":"#c0c0c0","Rose Gold/Black":"#b76e79",
    "Black/Black":"#111","White/Navy":"#f5f5f5","Black/Red":"#1a1a1a","Gray/Green":"#888",
  };

  const inWl = isInWishlist(p.id);

  container.innerHTML = `
    <div class="container-custom" style="padding-top:var(--space-8);padding-bottom:var(--space-6)">
      <!-- Breadcrumb -->
      <nav class="breadcrumb-custom mb-5" aria-label="breadcrumb">
        <a href="/index.html">Home</a>
        <span class="separator">›</span>
        <a href="/shop.html">Shop</a>
        <span class="separator">›</span>
        <a href="/shop.html?category=${p.category}">${cap(p.category)}</a>
        <span class="separator">›</span>
        <span class="current">${p.name}</span>
      </nav>

      <div class="row g-5">

        <!-- ── Images ── -->
        <div class="col-md-6">
          <div class="product-detail-img-main" id="main-img-wrapper">
            <img src="${p.images[0]}" alt="${p.name}" id="main-img">
          </div>
          <div class="product-detail-thumbs" id="thumbs">
            ${p.images.map((src, i) => `
              <button class="thumb-btn ${i === 0 ? "active" : ""}" data-idx="${i}">
                <img src="${src}" alt="${p.name} ${i+1}">
              </button>`).join("")}
          </div>
        </div>

        <!-- ── Info Panel ── -->
        <div class="col-md-6">
          <div class="product-detail-info">

            <div class="product-detail-category">${p.subcategory}</div>
            <h1 class="product-detail-name">${p.name}</h1>

            <div class="d-flex align-items-center gap-3 mb-3">
              ${renderStars(p.rating)}
              <span class="text-small text-muted">${p.rating} (${p.reviewCount} reviews)</span>
              <a href="#reviews-section" class="text-small" style="color:var(--color-gray-500);text-decoration:underline;text-underline-offset:3px">Read reviews</a>
            </div>

            <div class="product-detail-price">${renderPrice(p)}</div>

            <!-- Sizes -->
            ${p.sizes[0] !== "One Size" ? `
            <div class="mb-4">
              <div class="d-flex align-items-center justify-content-between mb-2">
                <div class="option-label">Size: <strong id="selected-size">${selectedSize}</strong></div>
                <button class="size-chart-toggle-btn" id="size-chart-toggle">
                  <i class="bi bi-rulers me-1"></i>Size Chart
                </button>
              </div>
              <div class="size-grid" id="size-grid">
                ${p.sizes.map(s => `
                  <button class="size-btn ${s === selectedSize ? "active" : ""}" data-size="${s}">${s}</button>
                `).join("")}
              </div>
              <!-- Size Chart (hidden by default) -->
              <div class="size-chart-panel" id="size-chart-panel">
                <table class="size-chart-table">
                  <thead>
                    <tr><th>Size</th><th>Chest (in)</th><th>Waist (in)</th><th>Hip (in)</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>XS</td><td>32–34</td><td>26–28</td><td>34–36</td></tr>
                    <tr><td>S</td><td>34–36</td><td>28–30</td><td>36–38</td></tr>
                    <tr><td>M</td><td>36–38</td><td>30–32</td><td>38–40</td></tr>
                    <tr><td>L</td><td>38–40</td><td>32–34</td><td>40–42</td></tr>
                    <tr><td>XL</td><td>40–42</td><td>34–36</td><td>42–44</td></tr>
                    <tr><td>XXL</td><td>42–44</td><td>36–38</td><td>44–46</td></tr>
                  </tbody>
                </table>
                <p style="font-size:11px;color:var(--color-gray-500);margin:var(--space-2) 0 0">All measurements in inches. When in doubt, size up.</p>
              </div>
            </div>` : ""}

            <!-- Colors -->
            <div class="mb-4">
              <div class="option-label mb-2">Color: <strong id="selected-color">${selectedColor}</strong></div>
              <div class="color-grid" id="color-grid">
                ${p.colors.map((c, i) => {
                  const bg = colorMap[c] || "#ccc";
                  return `<button class="color-btn ${i === 0 ? "active" : ""}" data-color="${c}" title="${c}" style="background:${bg}"></button>`;
                }).join("")}
              </div>
            </div>

            <!-- Add to cart row -->
            <div class="product-add-row">
              <div class="qty-stepper">
                <button class="qty-btn" id="qty-dec"><i class="bi bi-dash"></i></button>
                <input class="qty-input" type="number" id="qty-input" value="1" min="1" max="10" readonly>
                <button class="qty-btn" id="qty-inc"><i class="bi bi-plus"></i></button>
              </div>
              <button class="btn-primary-custom flex-fill justify-content-center" id="add-to-cart-btn">
                <i class="bi bi-bag-plus me-2"></i> Add to Cart
              </button>
              <button class="btn-outline-custom btn-wishlist-detail ${inWl ? "active" : ""}" id="wishlist-btn" title="Wishlist">
                <i class="bi bi-heart${inWl ? "-fill" : ""}"></i>
              </button>
            </div>

            <!-- Buy now -->
            <button class="btn-secondary-custom w-100 justify-content-center mb-5" id="buy-now-btn">
              <i class="bi bi-lightning-fill me-2"></i> Buy Now
            </button>

            <!-- Trust badges -->
            <div class="product-trust-row">
              <div class="product-trust-item">
                <i class="bi bi-truck"></i>
                <span>Free shipping over $100</span>
              </div>
              <div class="product-trust-item">
                <i class="bi bi-arrow-counterclockwise"></i>
                <span>30-day returns</span>
              </div>
              <div class="product-trust-item">
                <i class="bi bi-shield-check"></i>
                <span>Secure checkout</span>
              </div>
            </div>

            <!-- Meta -->
            <div class="product-meta">
              <span><strong>SKU:</strong> SF-${String(p.id).padStart(4,"0")}</span>
              <span><strong>Category:</strong> ${cap(p.category)}</span>
              <span><strong>Availability:</strong>
                ${p.inStock
                  ? '<span style="color:var(--color-success)"><i class="bi bi-check-circle-fill me-1"></i>In Stock</span>'
                  : '<span style="color:var(--color-danger)"><i class="bi bi-x-circle-fill me-1"></i>Out of Stock</span>'}
              </span>
            </div>

            <!-- Ask a question -->
            <button class="btn-outline-custom w-100 justify-content-center mt-4" id="ask-question-btn"
                    style="border-color:var(--color-gray-300)">
              <i class="bi bi-chat-left-text me-2"></i> Ask a Question
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Q&A Modal -->
    <div class="modal-custom" id="qa-modal">
      <div class="modal-backdrop"></div>
      <div class="modal-dialog-custom">
        <div class="modal-header-custom">
          <h5><i class="bi bi-chat-left-text me-2"></i>Ask a Question</h5>
          <button class="modal-close-btn"><i class="bi bi-x-lg"></i></button>
        </div>
        <div class="modal-body-custom">
          <p class="text-muted text-small mb-4">Have a question about <strong>${p.name}</strong>? We typically respond within 24 hours.</p>
          <form id="qa-form">
            <div class="form-group-custom">
              <label class="form-label-custom">Your Name</label>
              <input type="text" class="form-control-custom" placeholder="Enter your name" required>
            </div>
            <div class="form-group-custom">
              <label class="form-label-custom">Email Address</label>
              <input type="email" class="form-control-custom" placeholder="you@example.com" required>
            </div>
            <div class="form-group-custom">
              <label class="form-label-custom">Your Question</label>
              <textarea class="form-control-custom" rows="4" placeholder="What would you like to know?" required style="resize:vertical"></textarea>
            </div>
            <button type="submit" class="btn-primary-custom w-100 justify-content-center">
              <i class="bi bi-send me-2"></i> Submit Question
            </button>
          </form>
        </div>
      </div>
    </div>
  `;

  // ── Event Listeners ──

  // Thumb switcher
  document.getElementById("thumbs")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".thumb-btn");
    if (!btn) return;
    document.getElementById("main-img").src = p.images[Number(btn.dataset.idx)];
    document.querySelectorAll(".thumb-btn").forEach(b => b.classList.toggle("active", b === btn));
  });

  // Size selector
  document.getElementById("size-grid")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".size-btn");
    if (!btn) return;
    selectedSize = btn.dataset.size;
    document.getElementById("selected-size").textContent = selectedSize;
    document.querySelectorAll(".size-btn").forEach(b => b.classList.toggle("active", b === btn));
  });

  // Size chart toggle
  document.getElementById("size-chart-toggle")?.addEventListener("click", () => {
    const panel = document.getElementById("size-chart-panel");
    const btn   = document.getElementById("size-chart-toggle");
    panel.classList.toggle("open");
    btn.innerHTML = panel.classList.contains("open")
      ? '<i class="bi bi-x me-1"></i>Hide Chart'
      : '<i class="bi bi-rulers me-1"></i>Size Chart';
  });

  // Color selector
  document.getElementById("color-grid")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".color-btn");
    if (!btn) return;
    selectedColor = btn.dataset.color;
    document.getElementById("selected-color").textContent = selectedColor;
    document.querySelectorAll(".color-btn").forEach(b => b.classList.toggle("active", b === btn));
  });

  // Qty stepper
  document.getElementById("qty-dec")?.addEventListener("click", () => {
    qty = Math.max(1, qty - 1);
    document.getElementById("qty-input").value = qty;
  });
  document.getElementById("qty-inc")?.addEventListener("click", () => {
    qty = Math.min(10, qty + 1);
    document.getElementById("qty-input").value = qty;
  });

  // Add to cart
  document.getElementById("add-to-cart-btn")?.addEventListener("click", () => {
    addToCart(p, qty, selectedSize === "One Size" ? null : selectedSize, selectedColor);
    showToast(`${p.name} added to cart`, "success");
  });

  // Buy now
  document.getElementById("buy-now-btn")?.addEventListener("click", () => {
    addToCart(p, qty, selectedSize === "One Size" ? null : selectedSize, selectedColor);
    window.location.href = "/checkout.html";
  });

  // Wishlist
  document.getElementById("wishlist-btn")?.addEventListener("click", () => {
    const added = toggleWishlist(p);
    const btn = document.getElementById("wishlist-btn");
    btn.classList.toggle("active", added);
    btn.querySelector("i").className = `bi bi-heart${added ? "-fill" : ""}`;
    showToast(added ? "Added to wishlist" : "Removed from wishlist", added ? "success" : "info");
  });

  // Q&A Modal
  document.getElementById("ask-question-btn")?.addEventListener("click", () => {
    document.getElementById("qa-modal").classList.add("open");
    document.body.style.overflow = "hidden";
  });
  document.querySelector("#qa-modal .modal-backdrop")?.addEventListener("click", closeQA);
  document.querySelector("#qa-modal .modal-close-btn")?.addEventListener("click", closeQA);
  document.getElementById("qa-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    closeQA();
    showToast("Question submitted! We'll reply within 24 hours.", "success", 5000);
    e.target.reset();
  });

  function closeQA() {
    document.getElementById("qa-modal").classList.remove("open");
    document.body.style.overflow = "";
  }
}

/* ── PRODUCT INFO ACCORDION ───────────────────────────────────── */
function renderProductInfo(p) {
  const container = document.getElementById("product-detail");
  if (!container) return;

  const sections = [
    {
      key: "description",
      icon: "bi-file-text",
      label: "Description",
      open: true,
      content: `
        <p style="color:var(--color-gray-600);line-height:var(--lh-relaxed)">${p.description}</p>
        <ul class="product-features mt-3">
          ${p.features.map(f => `<li>${f}</li>`).join("")}
        </ul>`,
    },
    {
      key: "style-note",
      icon: "bi-stars",
      label: "Style Note",
      content: `<p style="color:var(--color-gray-600);line-height:var(--lh-relaxed)">
        Pair with tailored trousers for a polished office look, or keep it casual with your favourite denim.
        This piece works equally well for morning coffee as it does for evening dinners — versatility is its superpower.
        We recommend dry cleaning or a gentle cold wash to preserve the fabric's integrity.
      </p>`,
    },
    {
      key: "size-fit",
      icon: "bi-arrows-fullscreen",
      label: "Size &amp; Fit",
      content: `
        <div class="size-fit-grid">
          <div class="size-fit-row"><span>Fit</span><span>Regular / True to size</span></div>
          <div class="size-fit-row"><span>Model wears</span><span>Size M</span></div>
          <div class="size-fit-row"><span>Model measurements</span><span>6'1" / 185cm, 38" chest</span></div>
          <div class="size-fit-row"><span>Length</span><span>Standard length</span></div>
        </div>
        <p class="text-small text-muted mt-3">If you're between sizes, we recommend sizing up for a more relaxed fit.</p>`,
    },
    {
      key: "materials",
      icon: "bi-patch-check",
      label: "Materials &amp; Care",
      content: `
        <div class="size-fit-grid">
          <div class="size-fit-row"><span>Composition</span><span>${p.features[0] || "Premium fabric blend"}</span></div>
          <div class="size-fit-row"><span>Origin</span><span>Ethically made in Portugal</span></div>
          <div class="size-fit-row"><span>Wash</span><span>Machine wash 30°C, gentle cycle</span></div>
          <div class="size-fit-row"><span>Dry</span><span>Lay flat to dry — do not tumble dry</span></div>
          <div class="size-fit-row"><span>Iron</span><span>Low heat. Do not bleach.</span></div>
        </div>`,
    },
    {
      key: "shipping",
      icon: "bi-truck",
      label: "Shipping &amp; Returns",
      content: `
        <div class="info-policy-grid">
          <div class="info-policy-item">
            <i class="bi bi-truck info-policy-icon"></i>
            <div>
              <strong>Standard Delivery</strong>
              <p>3–5 business days · $5.99 (free over $100)</p>
            </div>
          </div>
          <div class="info-policy-item">
            <i class="bi bi-lightning info-policy-icon"></i>
            <div>
              <strong>Express Delivery</strong>
              <p>1–2 business days · $12.99</p>
            </div>
          </div>
          <div class="info-policy-item">
            <i class="bi bi-arrow-counterclockwise info-policy-icon"></i>
            <div>
              <strong>Free Returns</strong>
              <p>Return within 30 days, no questions asked</p>
            </div>
          </div>
        </div>`,
    },
    {
      key: "payment",
      icon: "bi-credit-card",
      label: "Payment",
      content: `
        <p style="color:var(--color-gray-600);margin-bottom:var(--space-4)">We accept all major payment methods. All transactions are encrypted and secure.</p>
        <div class="payment-icons-row">
          <span class="payment-icon-lg">VISA</span>
          <span class="payment-icon-lg">MC</span>
          <span class="payment-icon-lg">AMEX</span>
          <span class="payment-icon-lg"><i class="bi bi-paypal me-1"></i>PayPal</span>
          <span class="payment-icon-lg">Apple Pay</span>
          <span class="payment-icon-lg">Google Pay</span>
        </div>
        <p class="text-small text-muted mt-3"><i class="bi bi-shield-lock me-1"></i>256-bit SSL encryption. Your details are never stored.</p>`,
    },
  ];

  const wrap = document.createElement("div");
  wrap.className = "product-accordion-wrap container-custom";
  wrap.innerHTML = `
    <div class="product-accordion">
      ${sections.map(s => `
        <div class="accordion-item ${s.open ? "open" : ""}" id="acc-${s.key}">
          <button class="accordion-trigger" data-acc="${s.key}">
            <span><i class="bi ${s.icon} me-2"></i>${s.label}</span>
            <i class="bi bi-chevron-down accordion-chevron"></i>
          </button>
          <div class="accordion-body">
            <div class="accordion-body-inner">${s.content}</div>
          </div>
        </div>`).join("")}
    </div>`;

  container.appendChild(wrap);

  // Accordion toggle
  wrap.querySelectorAll(".accordion-trigger").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".accordion-item");
      item.classList.toggle("open");
    });
  });
}

/* ── REVIEWS SECTION ──────────────────────────────────────────── */
function renderReviews(p) {
  const container = document.getElementById("product-detail");
  if (!container) return;

  const STORAGE_KEY = `sf_reviews_${p.id}`;

  // Seed default reviews if none stored
  const defaultReviews = [
    { id: 1, name: "Amelia R.", rating: 5, date: "2025-04-12", verified: true,
      text: "Absolutely love this piece. The quality exceeded my expectations — the fabric feels premium and the cut is perfect. I've already ordered two more colours." },
    { id: 2, name: "James W.", rating: 4, date: "2025-03-28", verified: true,
      text: "Great product overall. Fits true to size and the material is really comfortable. Only minor critique: the colour is slightly darker than the photo, but still looks great." },
    { id: 3, name: "Priya M.", rating: 5, date: "2025-02-15", verified: false,
      text: "This is my third purchase from ShopFront and they never disappoint. Excellent craftsmanship and quick delivery. Highly recommend." },
  ];

  let reviews = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null") || defaultReviews;

  const avgRating = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);
  const dist = [5,4,3,2,1].map(n => ({ n, count: reviews.filter(r => r.rating === n).length }));

  function saveReviews(arr) { localStorage.setItem(STORAGE_KEY, JSON.stringify(arr)); }

  function buildReviewsHTML() {
    return `
      <section id="reviews-section" class="section" style="background:var(--color-white);border-top:var(--border)">
        <div class="container-custom">
          <div class="section-header">
            <div>
              <div class="eyebrow">Customer Feedback</div>
              <h2>Reviews</h2>
            </div>
            <button class="btn-primary-custom" id="open-review-form">
              <i class="bi bi-pencil me-2"></i>Write a Review
            </button>
          </div>

          <!-- Summary -->
          <div class="reviews-summary">
            <div class="reviews-avg-block">
              <div class="reviews-avg-num">${avgRating}</div>
              <div>
                ${renderStars(Number(avgRating))}
                <div class="text-small text-muted mt-1">${reviews.length} review${reviews.length !== 1 ? "s" : ""}</div>
              </div>
            </div>
            <div class="reviews-dist">
              ${dist.map(d => `
                <div class="dist-row">
                  <span class="dist-label">${d.n} <i class="bi bi-star-fill" style="font-size:10px"></i></span>
                  <div class="dist-bar-track">
                    <div class="dist-bar-fill" style="width:${reviews.length ? Math.round(d.count/reviews.length*100) : 0}%"></div>
                  </div>
                  <span class="dist-count">${d.count}</span>
                </div>`).join("")}
            </div>
          </div>

          <!-- Review list -->
          <div class="review-list" id="review-list">
            ${reviews.map(r => buildReviewCard(r)).join("")}
          </div>

          <!-- Add Review Form (hidden by default) -->
          <div class="add-review-form" id="add-review-form" style="display:none">
            <h5 class="mb-4"><i class="bi bi-pencil-square me-2"></i>Write Your Review</h5>
            <form id="review-form">
              <div class="row g-4">
                <div class="col-md-6">
                  <div class="form-group-custom">
                    <label class="form-label-custom">Your Name *</label>
                    <input type="text" class="form-control-custom" id="review-name" placeholder="Your name" required>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="form-group-custom">
                    <label class="form-label-custom">Your Rating *</label>
                    ${renderInteractiveStars("review-rating")}
                    <input type="hidden" id="review-rating-val" value="">
                  </div>
                </div>
                <div class="col-12">
                  <div class="form-group-custom">
                    <label class="form-label-custom">Your Review *</label>
                    <textarea class="form-control-custom" id="review-text" rows="4" placeholder="Share your experience with this product…" required style="resize:vertical"></textarea>
                  </div>
                </div>
                <div class="col-12 d-flex gap-3 flex-wrap">
                  <button type="submit" class="btn-primary-custom">
                    <i class="bi bi-send me-2"></i>Submit Review
                  </button>
                  <button type="button" class="btn-outline-custom" id="cancel-review">Cancel</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
    `;
  }

  function buildReviewCard(r) {
    const date = new Date(r.date).toLocaleDateString("en-GB", { year:"numeric", month:"short", day:"numeric" });
    return `
      <div class="review-card">
        <div class="review-header">
          <div class="review-avatar">${r.name[0].toUpperCase()}</div>
          <div>
            <div class="review-name">${r.name}
              ${r.verified ? '<span class="verified-badge"><i class="bi bi-patch-check-fill me-1"></i>Verified</span>' : ""}
            </div>
            <div class="review-date">${date}</div>
          </div>
          <div class="ms-auto">${renderStars(r.rating)}</div>
        </div>
        <p class="review-text">${r.text}</p>
      </div>`;
  }

  const wrap = document.createElement("div");
  wrap.id = "reviews-section-wrap";
  wrap.innerHTML = buildReviewsHTML();
  container.appendChild(wrap);

  // Open/close review form
  document.getElementById("open-review-form")?.addEventListener("click", () => {
    const form = document.getElementById("add-review-form");
    form.style.display = form.style.display === "none" ? "block" : "none";
    if (form.style.display === "block") form.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.getElementById("cancel-review")?.addEventListener("click", () => {
    document.getElementById("add-review-form").style.display = "none";
  });

  // Interactive star rating
  initInteractiveStars();

  // Submit review
  document.getElementById("review-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name   = document.getElementById("review-name").value.trim();
    const text   = document.getElementById("review-text").value.trim();
    const rating = Number(document.getElementById("review-rating-val").value);

    if (!rating) { showToast("Please select a star rating", "error"); return; }

    const newReview = {
      id: Date.now(),
      name, rating, text,
      date: new Date().toISOString().split("T")[0],
      verified: false,
    };

    reviews = [newReview, ...reviews];
    saveReviews(reviews);
    showToast("Thank you! Your review has been published.", "success", 4000);

    // Re-render
    document.getElementById("reviews-section-wrap").innerHTML = buildReviewsHTML();
    initInteractiveStars();

    // Re-bind events
    document.getElementById("open-review-form")?.addEventListener("click", () => {
      const form = document.getElementById("add-review-form");
      form.style.display = form.style.display === "none" ? "block" : "none";
    });
    document.getElementById("cancel-review")?.addEventListener("click", () => {
      document.getElementById("add-review-form").style.display = "none";
    });
    document.getElementById("review-form")?.addEventListener("submit", arguments.callee);
  });
}

function initInteractiveStars() {
  const containers = document.querySelectorAll(".interactive-stars");
  containers.forEach(container => {
    const stars = container.querySelectorAll(".star-interactive");
    stars.forEach(star => {
      const val = Number(star.dataset.val);
      star.addEventListener("mouseenter", () => {
        stars.forEach((s, i) => s.className = `bi ${i < val ? "bi-star-fill" : "bi-star"} star-interactive`);
      });
      star.addEventListener("mouseleave", () => {
        const selected = Number(document.getElementById("review-rating-val")?.value || 0);
        stars.forEach((s, i) => s.className = `bi ${i < selected ? "bi-star-fill" : "bi-star"} star-interactive`);
      });
      star.addEventListener("click", () => {
        const inp = document.getElementById("review-rating-val");
        if (inp) inp.value = val;
        stars.forEach((s, i) => s.className = `bi ${i < val ? "bi-star-fill" : "bi-star"} star-interactive`);
      });
    });
  });
}

/* ── RELATED PRODUCTS ─────────────────────────────────────────── */
function renderRelated(product) {
  const section = document.getElementById("related-section");
  if (!section) return;

  const related = PRODUCTS
    .filter(p => p.category === product.category && p.id !== product.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 4);

  section.innerHTML = `
    <div class="container-custom section-sm">
      <div class="section-header">
        <div>
          <div class="eyebrow">You might also like</div>
          <h2>Related Products</h2>
        </div>
        <a href="/shop.html?category=${product.category}" class="btn-outline-custom">View All →</a>
      </div>
      <div class="row g-3" id="related-grid"></div>
    </div>`;

  const grid = document.getElementById("related-grid");
  related.forEach(p => {
    const col = document.createElement("div");
    col.className = "col-6 col-md-3";
    col.appendChild(createProductCard(p));
    grid.appendChild(col);
  });
}

function updatePageMeta(p) {
  document.title = `${p.name} — ShopFront`;
  document.querySelector('meta[name="description"]')?.setAttribute("content", p.description);
}

function cap(s) { return s ? s[0].toUpperCase() + s.slice(1) : ""; }
