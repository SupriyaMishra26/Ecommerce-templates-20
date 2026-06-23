/* Modular homepage renderer for E01-E19 templates. */
(function () {
  function safeList(list) {
    return Array.isArray(list) ? list : [];
  }

  function productList(kind, limit) {
    var items = safeList(window.PRODUCTS).slice();
    if (kind === "featured") {
      items.sort(function (a, b) { return (b.rating || 0) - (a.rating || 0); });
    } else if (kind === "best") {
      items.sort(function (a, b) { return (b.reviewCount || 0) - (a.reviewCount || 0); });
    } else if (kind === "new") {
      items = items.filter(function (p) { return p.badge === "New"; }).concat(items.filter(function (p) { return p.badge !== "New"; }));
    } else if (kind === "sale") {
      items = items.filter(function (p) { return p.badge === "Sale" || p.originalPrice; }).concat(items.filter(function (p) { return p.badge !== "Sale" && !p.originalPrice; }));
    }
    return items.slice(0, limit || 4);
  }

  function sectionHead(eyebrow, title, text, href, label) {
    return '<div class="home-section-head"><div><div class="home-eyebrow">' + eyebrow + '</div><h2>' + title + '</h2>' + (text ? '<p>' + text + '</p>' : '') + '</div>' + (href ? '<a class="btn btn-ghost" href="' + href + '">' + (label || "View All") + '</a>' : '') + '</div>';
  }

  function sectionWrap(className, html) {
    return '<section class="home-section ' + (className || "") + '"><div class="container">' + html + '</div></section>';
  }

  function heroBanner(config) {
    var hero = config.hero || {};
    var categoryCount = safeList(window.CATEGORIES).length;
    var productCount = safeList(window.PRODUCTS).length;
    return '<section class="home-hero">' +
      '<div class="home-hero-copy"><div class="home-hero-inner">' +
      '<div class="home-eyebrow">' + (hero.eyebrow || "New Collection") + '</div>' +
      '<h1>' + (hero.title || (config.categoryName || "Online Store")) + '</h1>' +
      '<p>' + (hero.text || (window.CFG.tagline || "Shop curated products with a smooth demo ecommerce experience.")) + '</p>' +
      '<div class="home-actions"><a class="btn btn-primary btn-lg" href="shop.html">Shop Now</a><a class="btn btn-ghost btn-lg" href="categories.html">Explore Categories</a></div>' +
      '<div class="home-metrics"><div class="home-metric"><strong>' + productCount + '+</strong><span>Products</span></div><div class="home-metric"><strong>' + categoryCount + '</strong><span>Categories</span></div><div class="home-metric"><strong>' + formatPrice(config.freeShipping || FREE_SHIPPING_LIMIT) + '</strong><span>Free shipping</span></div></div>' +
      '</div></div>' +
      '<div class="home-hero-media"><img src="' + (hero.image || safeList(window.PRODUCTS)[0].images[0]) + '" alt="' + (hero.alt || config.categoryName || window.CFG.brand) + '" loading="eager"></div>' +
      '</section>';
  }

  function trustStrip(config) {
    var items = config.trust || ["Free shipping over " + formatPrice(config.freeShipping || FREE_SHIPPING_LIMIT), "Easy returns", "Secure checkout", "Fast support"];
    return '<div class="home-strip"><div class="container">' + items.map(function (item) { return '<span>' + item + '</span>'; }).join("") + '</div></div>';
  }

  function categoriesGrid(config) {
    var cards = safeList(window.CATEGORIES).map(function (cat) {
      return '<a class="home-category-card" href="shop.html?category=' + cat.id + '"><img src="' + cat.image + '" alt="' + cat.name + '" loading="lazy"><div><h3>' + cat.name + '</h3><span>' + (cat.count || 0) + ' items</span></div></a>';
    }).join("");
    return sectionWrap("", sectionHead("Shop by type", "Categories Grid", "Browse the core categories for " + window.CFG.brand + ".", "categories.html", "All Categories") + '<div class="home-category-grid">' + cards + '</div>');
  }

  function productSection(className, eyebrow, title, text, kind, href) {
    var id = "home-" + className + "-grid";
    setTimeout(function () {
      var node = document.getElementById(id);
      if (node) renderProductGrid(productList(kind, 4), node);
    }, 0);
    return sectionWrap(className === "new" || className === "flash" ? "alt" : "", sectionHead(eyebrow, title, text, href || "shop.html", "Shop All") + '<div class="grid grid-4" id="' + id + '"></div>');
  }

  function promotionalBanner(config) {
    var hero = config.hero || {};
    return sectionWrap("", '<div class="home-promo"><div class="home-promo-copy"><div class="home-eyebrow">Promotional Banner</div><h2>' + (config.promoTitle || "Limited time store offer") + '</h2><p>' + (config.promoText || "Build a complete order with curated picks, category deals, wishlist support, and a smooth checkout flow.") + '</p><a class="btn" style="background:#fff;color:var(--color-primary);font-weight:800" href="shop.html?badge=Sale">Shop Flash Sale</a></div><img src="' + (config.promoImage || hero.image || safeList(window.PRODUCTS)[0].images[0]) + '" alt="' + (config.categoryName || "Promotion") + '" loading="lazy"></div>');
  }

  function brandLogos(config) {
    var names = config.brands || [window.CFG.brand, "Prime", "Select", "Urban", "Daily", "Pro"];
    return sectionWrap("alt", sectionHead("Trusted labels", "Brand Logos", "Demo brand blocks for marketplace and vendor layouts.", null, null) + '<div class="home-brand-grid">' + names.map(function (name) { return '<div class="home-brand-logo">' + name + '</div>'; }).join("") + '</div>');
  }

  function testimonials(config) {
    var names = config.testimonialNames || ["Aarav Mehta", "Riya Sharma", "Kabir Rao"];
    var quotes = [
      "Clean catalogue, quick checkout, and the wishlist flow feels ready for real shoppers.",
      "The category pages and product cards make comparison simple on mobile and desktop.",
      "A polished ecommerce demo with enough sections to show a complete storefront."
    ];
    return sectionWrap("", sectionHead("Customer voices", "Testimonials", "Social proof blocks that can be swapped per category.", null, null) + '<div class="home-testimonial-grid">' + names.map(function (name, i) { return '<article class="home-testimonial"><p>' + quotes[i % quotes.length] + '</p><strong>' + name + '</strong><div class="text-muted text-sm">Verified buyer</div></article>'; }).join("") + '</div>');
  }

  function instagramFeed(config) {
    var images = safeList(window.PRODUCTS).slice(0, 6).map(function (p) { return p.images[0]; });
    return sectionWrap("alt", sectionHead("Social feed", "Instagram Feed", "A visual product feed section for lifestyle and campaign photos.", null, null) + '<div class="home-feed-grid">' + images.map(function (src, i) { return '<a class="home-feed-item" href="product.html?id=' + window.PRODUCTS[i].id + '"><img src="' + src + '" alt="' + window.PRODUCTS[i].name + '" loading="lazy"></a>'; }).join("") + '</div>');
  }

  function newsletter(config) {
    return sectionWrap("", '<div class="home-newsletter"><div class="home-eyebrow">Newsletter</div><h2>Get store updates first</h2><p class="text-muted">Subscribe for product drops, flash sale alerts, and curated buying guides from ' + window.CFG.brand + '.</p><form onsubmit="this.innerHTML=\'<p class=&quot;text-muted&quot;>Subscribed successfully.</p>\';return false"><input type="email" placeholder="Email address" required><button class="btn btn-primary" type="submit">Subscribe</button></form></div>');
  }

  window.HomeSectionTemplates = {
    heroBanner: heroBanner,
    trustStrip: trustStrip,
    categoriesGrid: categoriesGrid,
    featuredProducts: function () { return productSection("featured", "Curated picks", "Featured Products", "Top rated products selected for the first scroll.", "featured", "shop.html"); },
    bestSellers: function () { return productSection("best", "Most ordered", "Best Sellers", "Popular products ranked by demo review activity.", "best", "shop.html?sort=popular"); },
    newArrivals: function () { return productSection("new", "Fresh drops", "New Arrivals", "Recently added products and fresh catalogue highlights.", "new", "shop.html?badge=New"); },
    flashSale: function () { return productSection("flash", "Limited time", "Flash Sale", "Sale products and discounted picks with clear INR pricing.", "sale", "shop.html?badge=Sale"); },
    promotionalBanner: promotionalBanner,
    brandLogos: brandLogos,
    testimonials: testimonials,
    instagramFeed: instagramFeed,
    newsletter: newsletter
  };

  window.renderEcommerceHome = function (config) {
    config = config || {};
    var root = document.getElementById("home-root");
    if (!root) return;
    root.className = "home-shell";
    root.innerHTML =
      heroBanner(config) +
      trustStrip(config) +
      categoriesGrid(config) +
      window.HomeSectionTemplates.featuredProducts(config) +
      window.HomeSectionTemplates.bestSellers(config) +
      window.HomeSectionTemplates.newArrivals(config) +
      window.HomeSectionTemplates.flashSale(config) +
      promotionalBanner(config) +
      brandLogos(config) +
      testimonials(config) +
      instagramFeed(config) +
      newsletter(config);
  };
})();
