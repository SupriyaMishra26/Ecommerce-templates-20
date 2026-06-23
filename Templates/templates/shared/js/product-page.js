function initProductPage(CFG) {
  document.title = "Product - " + CFG.brand;
  initAnnounceBar(CFG.announce);
  initNavbar(CFG);
  initFooter(CFG);

  var id = new URLSearchParams(location.search).get("id") || "1";
  var product = getProductById(id);
  var recentKey = "ec_recently_viewed";

  if (!product) {
    document.getElementById("product-error").classList.remove("hidden");
    return;
  }

  document.title = product.name + " - " + CFG.brand;
  document.getElementById("product-main").classList.remove("hidden");

  var stockQty = product.stock || (product.inStock ? 18 : 0);
  var selectedColor = product.colors[0];
  var selectedSize = product.sizes[0];
  var qty = 1;
  var COLOR_HEX = {
    "White":"#fff","Black":"#111","Navy":"#1e3a5f","Gray":"#999","Grey":"#999","Ivory":"#f9f3ef",
    "Sage":"#8fae88","Dusty Rose":"#c9848a","Blue":"#4a7fd4","Pink":"#f9a8d4","Charcoal":"#4b5563",
    "Camel":"#c19a6b","Tan":"#c4a882","Oatmeal":"#d4c5a9","Dark Brown":"#3d2b1f","Cognac":"#9b4a1f",
    "Taupe":"#b5a28a","Nude":"#d4b5a0","Khaki":"#bab77a","Olive":"#7a8a4f","Forest":"#2d5a27",
    "Red":"#e53e3e","Cobalt":"#1a52a8","Natural":"#f5ede0","Sky":"#7ec8e3","Rust":"#c84b1c",
    "Terracotta":"#c4623a","Blush":"#f9c4d2","Champagne":"#f0d09a","Burgundy":"#6d1919","Stone":"#a8a090",
    "Indigo":"#3730a3","Emerald":"#059669","Gold":"#c9a84c","Silver":"#9ca3af","Cream":"#f6eadb",
    "Brown":"#7c4a2d","Bordeaux":"#641e2b","Midnight Blue":"#101d42"
  };

  function setText(id, value) {
    var el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function updateRecentlyViewed() {
    var list = JSON.parse(localStorage.getItem(recentKey) || "[]").filter(function(pid){ return pid !== product.id; });
    list.unshift(product.id);
    localStorage.setItem(recentKey, JSON.stringify(list.slice(0, 8)));
  }

  function getRecentProducts() {
    return JSON.parse(localStorage.getItem(recentKey) || "[]")
      .map(function(pid){ return getProductById(pid); })
      .filter(function(p){ return p && p.id !== product.id; })
      .slice(0, 4);
  }

  function renderGallery() {
    var mainImg = document.getElementById("main-img");
    var zoomPanel = document.getElementById("zoom-panel");
    var thumbRow = document.getElementById("thumb-row");
    mainImg.src = product.images[0];
    mainImg.alt = product.name;
    zoomPanel.style.backgroundImage = "url('" + product.images[0] + "')";

    product.images.forEach(function(src, i) {
      var img = document.createElement("img");
      img.src = src;
      img.alt = product.name + " view " + (i + 1);
      img.loading = "lazy";
      if (i === 0) img.classList.add("active");
      img.addEventListener("click", function() {
        mainImg.src = src;
        zoomPanel.style.backgroundImage = "url('" + src + "')";
        thumbRow.querySelectorAll("img").forEach(function(t){ t.classList.remove("active"); });
        img.classList.add("active");
      });
      thumbRow.appendChild(img);
    });

    mainImg.addEventListener("mousemove", function(e) {
      var rect = mainImg.getBoundingClientRect();
      var x = ((e.clientX - rect.left) / rect.width) * 100;
      var y = ((e.clientY - rect.top) / rect.height) * 100;
      zoomPanel.style.backgroundPosition = x + "% " + y + "%";
    });
    mainImg.addEventListener("mouseenter", function(){ zoomPanel.classList.add("active"); });
    mainImg.addEventListener("mouseleave", function(){ zoomPanel.classList.remove("active"); });
  }

  function renderVariants() {
    var colorSwatches = document.getElementById("color-swatches");
    product.colors.forEach(function(c) {
      var sw = document.createElement("button");
      sw.type = "button";
      sw.className = "color-swatch" + (c === selectedColor ? " active" : "");
      sw.style.background = COLOR_HEX[c] || COLOR_HEX[c.split("/")[0]] || "#ccc";
      sw.title = c;
      sw.setAttribute("aria-label", c);
      if (["White","Ivory","Off-White","Cream","Natural"].indexOf(c) > -1) sw.style.borderColor = "#d8d8d8";
      sw.addEventListener("click", function() {
        colorSwatches.querySelectorAll(".color-swatch").forEach(function(s){ s.classList.remove("active"); });
        sw.classList.add("active");
        selectedColor = c;
        setText("selected-color", c);
      });
      colorSwatches.appendChild(sw);
    });

    var sizeGrid = document.getElementById("size-grid");
    product.sizes.forEach(function(s) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "size-btn" + (s === selectedSize ? " active" : "");
      btn.textContent = s;
      btn.addEventListener("click", function() {
        sizeGrid.querySelectorAll(".size-btn").forEach(function(b){ b.classList.remove("active"); });
        btn.classList.add("active");
        selectedSize = s;
        setText("selected-size", s);
      });
      sizeGrid.appendChild(btn);
    });

    setText("selected-color", selectedColor);
    setText("selected-size", selectedSize);
  }

  function renderSpecs() {
    var specs = [
      ["SKU", "SKU-" + String(product.id).padStart(4, "0")],
      ["Category", product.category],
      ["Subcategory", product.subcategory || "Essentials"],
      ["Availability", product.inStock ? "In stock" : "Out of stock"],
      ["Material", product.features[0] || "Premium fabric"],
      ["Return Window", "30 days"]
    ];
    document.getElementById("spec-list").innerHTML = specs.map(function(row) {
      return '<div class="spec-row"><span>' + row[0] + '</span><strong>' + row[1] + '</strong></div>';
    }).join("");
  }

  function renderReviews() {
    var reviews = [
      { name:"Sarah M.", rating:5, date:"2 weeks ago", text:"Quality feels premium, sizing is accurate, and the finish is clean." },
      { name:"James K.", rating:4, date:"1 month ago", text:"Looks just like the photos and arrived packed well. Would buy again." },
      { name:"Emily R.", rating:5, date:"3 weeks ago", text:"The color and fit are excellent. Easy to style for daily wear." }
    ];
    document.getElementById("reviews-content").innerHTML = reviews.map(function(r) {
      return '<article class="review-item"><div><strong>' + r.name + '</strong><span>' + r.date + '</span></div><div class="stars">' + renderStars(r.rating) + '</div><p>' + r.text + '</p></article>';
    }).join("");
  }

  function renderProductInfo() {
    var bc = document.getElementById("bread-cat");
    bc.href = "shop.html?category=" + product.category;
    bc.textContent = product.category.charAt(0).toUpperCase() + product.category.slice(1);
    setText("bread-name", product.name);
    setText("prod-name", product.name);
    setText("prod-desc", product.description);
    setText("tab-desc", product.description);
    setText("stock-copy", stockQty > 0 ? "In stock - " + stockQty + " ready to ship" : "Currently out of stock");
    document.getElementById("stock-status").className = "stock-status " + (stockQty > 0 ? "in" : "out");
    document.getElementById("prod-stars").innerHTML = renderStars(product.rating);
    setText("prod-rating", product.rating + " (" + product.reviewCount + " reviews)");

    if (product.badge) {
      var b = document.getElementById("badge-el");
      b.textContent = product.badge;
      b.className = "product-badge badge-" + product.badge.toLowerCase();
      b.style.display = "inline-block";
    }

    var priceEl = document.getElementById("prod-price");
    if (product.originalPrice) {
      var pct = Math.round((1 - product.price / product.originalPrice) * 100);
      priceEl.innerHTML = formatPrice(product.price) + ' <span class="old-price">' + formatPrice(product.originalPrice) + '</span> <span class="save-price">-' + pct + '%</span>';
    } else {
      priceEl.textContent = formatPrice(product.price);
    }

    document.getElementById("prod-features").innerHTML = product.features.map(function(f){ return "<li>" + f + "</li>"; }).join("");
    document.getElementById("care-copy").textContent = "Machine wash cold or follow the care label. Avoid bleach, dry flat where possible, and store in a cool dry place.";
  }

  function bindActions() {
    document.getElementById("qty-dec").addEventListener("click", function() {
      if (qty > 1) qty--;
      document.getElementById("qty-val").value = qty;
    });
    document.getElementById("qty-inc").addEventListener("click", function() {
      if (qty < Math.min(stockQty || 10, 10)) qty++;
      document.getElementById("qty-val").value = qty;
    });
    document.getElementById("atc-btn").addEventListener("click", function() {
      addToCart(product, qty, selectedSize, selectedColor);
      showToast(product.name + " added to cart", "success");
      updateCartBadge();
    });
    document.getElementById("buy-now").addEventListener("click", function() {
      addToCart(product, qty, selectedSize, selectedColor);
      window.location.href = "checkout.html";
    });

    var wlBtn = document.getElementById("wl-btn");
    function updateWl() {
      wlBtn.innerHTML = isInWishlist(product.id) ? "&hearts;" : "&#9825;";
      wlBtn.style.color = isInWishlist(product.id) ? "#e53e3e" : "";
    }
    updateWl();
    wlBtn.addEventListener("click", function() {
      var now = toggleWishlist(product.id);
      showToast(now ? "Added to wishlist" : "Removed from wishlist", now ? "success" : "info");
      updateWl();
      updateWishlistBadge();
    });

    document.querySelectorAll(".tab-btn").forEach(function(btn) {
      btn.addEventListener("click", function() {
        document.querySelectorAll(".tab-btn").forEach(function(b){ b.classList.remove("active"); });
        document.querySelectorAll(".tab-content").forEach(function(c){ c.classList.remove("active"); });
        btn.classList.add("active");
        document.querySelector(".tab-content[data-tab='" + btn.dataset.tab + "']").classList.add("active");
      });
    });

    document.querySelectorAll("[data-share]").forEach(function(btn) {
      btn.addEventListener("click", function() {
        var url = location.href;
        var text = product.name + " - " + CFG.brand;
        if (navigator.share && btn.dataset.share === "native") {
          navigator.share({ title: text, url: url });
          return;
        }
        navigator.clipboard && navigator.clipboard.writeText(url);
        showToast("Product link copied", "success");
      });
    });
  }

  renderProductInfo();
  renderGallery();
  renderVariants();
  renderSpecs();
  renderReviews();
  bindActions();
  renderProductGrid(getRelated(product, 4), document.getElementById("related-grid"));
  updateRecentlyViewed();
  var recent = getRecentProducts();
  if (recent.length) {
    document.getElementById("recent-section").classList.remove("hidden");
    renderProductGrid(recent, document.getElementById("recent-grid"));
  }
}
