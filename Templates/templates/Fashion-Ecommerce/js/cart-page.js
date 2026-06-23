/* ============================================================
   CART PAGE
   ============================================================ */
import { initNavbar, initFooter, showToast, formatPrice } from "./ui.js";
import { getCart, removeFromCart, updateQty, getCartSummary } from "./cart.js";

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initFooter();
  renderCart();
  window.addEventListener("cartUpdated", renderCart);
});

function renderCart() {
  const cart      = getCart();
  const cartItems = document.getElementById("cart-items");
  const cartMain  = document.getElementById("cart-main");
  const cartEmpty = document.getElementById("cart-empty");
  const summary   = getCartSummary();

  if (!cartItems) return;

  if (!cart.length) {
    if (cartMain)  cartMain.style.display  = "none";
    if (cartEmpty) cartEmpty.style.display = "block";
    return;
  }

  if (cartMain)  cartMain.style.display  = "";
  if (cartEmpty) cartEmpty.style.display = "none";

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item-row" data-key="${item.key}">
      <a href="/product.html?id=${item.id}" class="cart-item-img">
        <img src="${item.image}" alt="${item.name}">
      </a>
      <div class="cart-item-info">
        <a href="/product.html?id=${item.id}">
          <div class="cart-item-name">${item.name}</div>
        </a>
        <div class="cart-item-meta">
          ${item.size  ? `<span>Size: ${item.size}</span>` : ""}
          ${item.color ? `${item.size ? " · " : ""}<span>Color: ${item.color}</span>` : ""}
        </div>
        <div class="cart-item-controls">
          <div class="qty-stepper">
            <button class="qty-btn btn-qty-dec" data-key="${item.key}">−</button>
            <input class="qty-input" type="number" value="${item.qty}" min="1" max="10" data-key="${item.key}" readonly>
            <button class="qty-btn btn-qty-inc" data-key="${item.key}">+</button>
          </div>
          <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
          <button class="cart-item-remove btn-remove" data-key="${item.key}">Remove</button>
        </div>
      </div>
    </div>
  `).join("");

  // Event delegation on cart items
  cartItems.addEventListener("click", handleCartEvent);

  // Summary
  renderSummary(summary);
}

function handleCartEvent(e) {
  const dec    = e.target.closest(".btn-qty-dec");
  const inc    = e.target.closest(".btn-qty-inc");
  const remove = e.target.closest(".btn-remove");

  if (dec) {
    const cart = getCart();
    const item = cart.find(i => i.key === dec.dataset.key);
    if (item) updateQty(item.key, item.qty - 1);
  }
  if (inc) {
    const cart = getCart();
    const item = cart.find(i => i.key === inc.dataset.key);
    if (item) updateQty(item.key, item.qty + 1);
  }
  if (remove) {
    removeFromCart(remove.dataset.key);
    showToast("Item removed from cart", "info");
  }
}

function renderSummary({ subtotal, shipping, tax, total }) {
  const el = document.getElementById("order-summary-body");
  if (!el) return;

  el.innerHTML = `
    <div class="summary-row">
      <span>Subtotal</span>
      <span>${formatPrice(subtotal)}</span>
    </div>
    <div class="summary-row ${shipping === 0 ? "free" : ""}">
      <span>Shipping</span>
      <span>${shipping === 0 ? "Free" : formatPrice(shipping)}</span>
    </div>
    <div class="summary-row">
      <span>Tax (8%)</span>
      <span>${formatPrice(tax)}</span>
    </div>
    <div class="summary-row total">
      <span>Total</span>
      <span>${formatPrice(total)}</span>
    </div>
    ${subtotal < 100 && subtotal > 0 ? `
      <p class="text-small text-muted mt-3">
        Add ${formatPrice(100 - subtotal)} more for <strong>free shipping</strong>!
      </p>
    ` : ""}
  `;
}
