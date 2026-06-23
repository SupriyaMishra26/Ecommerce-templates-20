/* ============================================================
   MAIN ENTRY — Home Page (index.html)
   Monochrome editorial redesign with Unsplash images
   ============================================================ */

import { initNavbar, initFooter, renderProductGrid, showToast } from "./ui.js";
import { getFeaturedProducts, getNewArrivals } from "./data/products.js";

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initFooter();
  renderHero();
  renderCollectionsBento();
  renderFeatured();
  renderGallery();
  renderTestimonials();
  renderReels();
  renderSaleBanner();
});

/* ── HERO ─────────────────────────────────────────────────────── */
function renderHero() {
  const el = document.getElementById("hero-section");
  if (!el) return;

  el.innerHTML = `
    <div class="hero-layout">
      <!-- LEFT: editorial text -->
      <div class="hero-left">
        <div class="hero-season">Spring · Summer Edit 2025</div>

        <h1 class="hero-headline">
          Considered<br>
          <em>by design.</em>
        </h1>

        <p class="hero-body">
          A wardrobe of weightless silks, soft tailoring, and cashmere knits —
          made in small batches with enduring craftsmanship.
        </p>

        <div class="hero-cta-row">
          <a href="/shop.html" class="btn-primary-custom btn-lg-custom">Shop the Edit</a>
          <div class="hero-divider"></div>
          <a href="/collections.html" class="btn-outline-custom btn-lg-custom" style="border-color:var(--color-gray-300)">View Collections</a>
        </div>

        <div class="hero-stats">
          <div class="hero-stat-item">
            <span class="hero-stat-num">500</span>
            <span class="hero-stat-label">Products</span>
          </div>
          <div class="hero-stat-item">
            <span class="hero-stat-num">4.8</span>
            <span class="hero-stat-label">Avg Rating</span>
          </div>
          <div class="hero-stat-item">
            <span class="hero-stat-num">Free</span>
            <span class="hero-stat-label">Returns</span>
          </div>
        </div>
      </div>

      <!-- RIGHT: image grid -->
      <div class="hero-right">
        <div class="hero-img-top">
          <img
            src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&h=600&fit=crop&q=80"
            alt="Editorial fashion" loading="eager">
        </div>
        <div class="hero-img-btm">
          <div class="hero-img-btm-a">
            <img
              src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&h=400&fit=crop&q=80"
              alt="Fashion detail" loading="lazy">
          </div>
          <div class="hero-img-btm-b">
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop&q=80"
              alt="Style lookbook" loading="lazy">
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ── BENTO COLLECTIONS GRID ──────────────────────────────────── */
function renderCollectionsBento() {
  const el = document.getElementById("collections-bento");
  if (!el) return;

  el.innerHTML = `
    <div class="bento-grid">

      <!-- Row 1: 3 collection tiles -->

      <!-- Women's -->
      <a href="/shop.html?category=women" class="bento-cell">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=500&fit=crop&q=80"
          alt="Women's Collection" loading="lazy">
        <div class="bento-overlay">
          <span class="bento-eyebrow">New Season</span>
          <div class="bento-title">Women's<br>Collection</div>
          <span class="bento-link">Shop Now</span>
        </div>
      </a>

      <!-- Men's — tall, spans 2 rows -->
      <a href="/shop.html?category=men" class="bento-cell" style="grid-row: span 2">
        <img
          src="https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&h=800&fit=crop&q=80"
          alt="Men's Collection" loading="lazy">
        <div class="bento-overlay">
          <span class="bento-eyebrow">Spring Edit</span>
          <div class="bento-title">New<br>For Men</div>
          <span class="bento-link">View Collection</span>
        </div>
      </a>

      <!-- Accessories -->
      <a href="/shop.html?category=accessories" class="bento-cell">
        <img
          src="https://images.unsplash.com/photo-1584917865442-a6609b1d25d3?w=600&h=500&fit=crop&q=80"
          alt="Accessories" loading="lazy">
        <div class="bento-overlay">
          <span class="bento-eyebrow">Find</span>
          <div class="bento-title">Your Bags</div>
          <span class="bento-link">Browse</span>
        </div>
      </a>

      <!-- Row 2: promo tiles (men spans) -->

      <!-- Free shipping promo -->
      <a href="/shop.html" class="bento-cell bento-promo" style="text-decoration:none">
        <div class="bento-promo-title">Free Shipping</div>
        <div class="bento-promo-sub">On orders over $100</div>
      </a>

      <!-- Footwear -->
      <a href="/shop.html?category=footwear" class="bento-cell bento-promo light" style="text-decoration:none">
        <div class="bento-promo-title" style="color:var(--color-gray-900)">Footwear</div>
        <div class="bento-promo-sub" style="color:var(--color-gray-500)">New styles →</div>
      </a>

    </div>
  `;
}

/* ── FEATURED PRODUCTS ────────────────────────────────────────── */
function renderFeatured() {
  const el = document.getElementById("featured-section");
  if (!el) return;

  el.innerHTML = `
    <div class="container-custom">
      <div class="section-header">
        <div>
          <div class="eyebrow">Curated for You</div>
          <h2>Featured Pieces</h2>
        </div>
        <a href="/shop.html" class="btn-outline-custom">View All →</a>
      </div>
      <div class="row g-3" id="featured-grid"></div>
    </div>
  `;

  const grid = document.getElementById("featured-grid");
  import("./ui.js").then(({ renderProductGrid }) => {
    renderProductGrid(getFeaturedProducts(8), grid);
  });
}

/* ── GALLERY STRIP ────────────────────────────────────────────── */
function renderGallery() {
  const el = document.getElementById("gallery-section");
  if (!el) return;

  const images = [
    { src: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400&h=600&fit=crop&q=80", label: "SS25 Editorial" },
    { src: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=600&fit=crop&q=80", label: "Womenswear" },
    { src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=600&fit=crop&q=80", label: "The Shoe Edit" },
    { src: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&h=600&fit=crop&q=80", label: "Street Style" },
    { src: "https://images.unsplash.com/photo-1475180098004-ca77a66827be?w=400&h=600&fit=crop&q=80", label: "Lookbook" },
  ];

  el.innerHTML = `
    <div style="max-width:var(--container-max);margin:0 auto;padding:var(--space-3) var(--space-8) 0">
      <div class="d-flex align-items-center justify-content-between mb-0" style="padding-bottom:var(--space-3)">
        <span class="eyebrow">Instagram · @shopfront</span>
        <a href="#" class="btn-outline-custom btn-sm-custom">Follow Us</a>
      </div>
    </div>
    <div class="gallery-strip">
      ${images.map(img => `
        <div class="gallery-cell">
          <img src="${img.src}" alt="${img.label}" loading="lazy">
          <div class="gallery-cell-overlay">
            <span class="gallery-cell-label">${img.label}</span>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

/* ── TESTIMONIALS ─────────────────────────────────────────────── */
function renderTestimonials() {
  const el = document.getElementById("testimonials-section");
  if (!el) return;

  const testimonials = [
    {
      quote: "The quality is unlike anything I've found online. My linen shirt arrived beautifully packaged and the fabric feels extraordinary. I'll be a customer for life.",
      name: "Amelia R.",
      detail: "Verified Buyer · Oxford Shirt",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&q=80",
      stars: 5,
    },
    {
      quote: "I was hesitant to shop online for shoes, but the sizing guide was perfect. The Chelsea boots fit like they were made for me — and the leather is already beautiful.",
      name: "Marcus T.",
      detail: "Verified Buyer · Chelsea Boots",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&q=80",
      stars: 5,
    },
    {
      quote: "ShopFront has completely replaced my trips to the high street. The curation is spot-on, delivery is fast, and returns are effortless. Truly a best-in-class experience.",
      name: "Sophia L.",
      detail: "Verified Buyer · Trench Coat",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&q=80",
      stars: 5,
    },
  ];

  el.innerHTML = `
    <div class="container-custom">
      <div class="section-header">
        <div>
          <div class="eyebrow">What customers say</div>
          <h2>Worn & Loved</h2>
        </div>
        <div style="font-family:var(--font-serif);font-size:var(--text-2xl);color:var(--color-gray-300);font-weight:400;line-height:1">4.8 / 5.0</div>
      </div>
      <div class="row g-4">
        ${testimonials.map(t => `
          <div class="col-md-4">
            <div class="testimonial-card">
              <div class="testimonial-stars">${"★".repeat(t.stars)}</div>
              <p class="testimonial-quote">${t.quote}</p>
              <div class="testimonial-author">
                <div class="testimonial-avatar">
                  <img src="${t.avatar}" alt="${t.name}" loading="lazy">
                </div>
                <div>
                  <div class="testimonial-name">${t.name}</div>
                  <div class="testimonial-detail">${t.detail}</div>
                </div>
              </div>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

/* ── REELS ────────────────────────────────────────────────────── */
function renderReels() {
  const el = document.getElementById("reels-section");
  if (!el) return;

  const reels = [
    { src: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&h=530&fit=crop&q=80", label: "Summer Lookbook" },
    { src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=530&fit=crop&q=80", label: "How to Style: Trench" },
    { src: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=300&h=530&fit=crop&q=80", label: "New Arrivals Drop" },
    { src: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=300&h=530&fit=crop&q=80", label: "SS25 Campaign" },
    { src: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&h=530&fit=crop&q=80", label: "Street Style Edit" },
    { src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=530&fit=crop&q=80", label: "The Shoe Edit" },
    { src: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=300&h=530&fit=crop&q=80", label: "Off-Duty Looks" },
  ];

  el.innerHTML = `
    <div class="container-custom mb-6">
      <div class="d-flex align-items-end justify-content-between">
        <div>
          <div class="eyebrow">Watch & Shop</div>
          <h2 style="margin-bottom:0">Reels</h2>
        </div>
        <a href="#" class="btn-outline-custom btn-sm-custom">View All</a>
      </div>
    </div>
    <div class="reels-scroll-wrapper">
      <div class="reels-track">
        ${reels.map(r => `
          <a href="/shop.html" class="reel-card">
            <div class="reel-img-wrap">
              <img src="${r.src}" alt="${r.label}" loading="lazy">
              <div class="reel-overlay">
                <div class="reel-play">▶</div>
              </div>
            </div>
            <div class="reel-label">${r.label}</div>
          </a>
        `).join("")}
      </div>
    </div>
  `;
}

/* ── SALE BANNER ─────────────────────────────────────────────── */
function renderSaleBanner() {
  const el = document.getElementById("sale-banner-section");
  if (!el) return;

  el.innerHTML = `
    <div class="sale-percent">40%</div>
    <div class="sale-banner-inner">
      <div class="sale-banner-text">
        <div class="eyebrow">Limited Time Offer</div>
        <h2>Up to<br>40% Off</h2>
        <p>Our biggest sale of the season. Discover hundreds of reduced styles — updated every week.</p>
        <a href="/shop.html?badge=Sale" class="btn-outline-white btn-lg-custom" style="align-self:flex-start">
          Shop the Sale →
        </a>
      </div>
      <div class="sale-banner-visual">
        <img
          src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&h=500&fit=crop&q=80"
          alt="Sale items" loading="lazy">
      </div>
    </div>
  `;
}
