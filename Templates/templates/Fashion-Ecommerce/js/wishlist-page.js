/* ============================================================
   WISHLIST PAGE
   ============================================================ */
import { initNavbar, initFooter, showToast, formatPrice, renderStars, renderBadge } from "./ui.js";
import { getWishlist, removeFromWishlist } from "./wishlist.js";
import { getProductById } from "./data/products.js";
import { addToCart } from "./cart.js";

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initFooter();
  renderWishlist();
  window.addEventListener("wishlistUpdated", renderWishlist);
});

function renderWishlist() {
  const list  = getWishlist();
  const grid  = document.getElementById("wishlist-grid");
  const count = document.getElementById("wishlist-count-label");
  const empty = document.getElementById("wishlist-empty");
  const main  = document.getElementById("wishlist-main");

  if (!grid) return;

  if (count) count.textContent = `${list.length} item${list.length !== 1 ? "s" : ""}`;

  if (!list.length) {
    if (main)  main.style.display  = "none";
    if (empty) empty.style.display = "block";
    return;
  }

  if (main)  main.style.display  = "";
  if (empty) empty.style.display = "none";

  grid.innerHTML = "";

  list.forEach(item => {
    const col = document.createElement("div");
    col.className = "col-6 col-md-4 col-lg-3";
    col.innerHTML = `
      <div class="wishlist-item-card">
        <a href="/product.html?id=${item.id}" class="wishlist-item-img">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
          ${renderBadge(item.badge)}
        </a>
        <div class="wishlist-item-body">
          <a href="/product.html?id=${item.id}">
            <div class="wishlist-item-name">${item.name}</div>
          </a>
          <div class="d-flex align-items-center gap-2 mb-2">
            ${renderStars(item.rating)}
            <span style="font-size:var(--text-xs);color:var(--color-gray-400)">(${item.reviewCount})</span>
          </div>
          <div class="wishlist-item-price">${formatPrice(item.price)}</div>
          <div class="wishlist-item-actions">
            <button class="btn-add-cart btn-add-from-wishlist" data-id="${item.id}">Add to Cart</button>
            <button class="btn-outline-custom btn-sm-custom btn-remove-wishlist" data-id="${item.id}" title="Remove">✕</button>
          </div>
        </div>
      </div>
    `;
    grid.appendChild(col);
  });

  // Event delegation
  grid.addEventListener("click", (e) => {
    const addBtn = e.target.closest(".btn-add-from-wishlist");
    const removeBtn = e.target.closest(".btn-remove-wishlist");

    if (addBtn) {
      const product = getProductById(addBtn.dataset.id);
      if (product) {
        addToCart(product);
        showToast(`${product.name} added to cart`, "success");
      }
    }

    if (removeBtn) {
      removeFromWishlist(Number(removeBtn.dataset.id));
      showToast("Removed from wishlist", "info");
    }
  });

  // Clear all
  document.getElementById("clear-wishlist")?.addEventListener("click", () => {
    list.forEach(item => removeFromWishlist(item.id));
  });
}
