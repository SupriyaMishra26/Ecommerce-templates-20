/* ============================================================
   CART MODULE
   All cart state lives in localStorage key "sf_cart"
   ============================================================ */

const STORAGE_KEY = "sf_cart";

/* ── Storage helpers ─────────────────────────────────────────── */
export function getCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  window.dispatchEvent(new CustomEvent("cartUpdated", { detail: { cart } }));
}

/* ── Core operations ─────────────────────────────────────────── */
export function addToCart(product, qty = 1, size = null, color = null) {
  const cart = getCart();
  const key = `${product.id}_${size}_${color}`;
  const existing = cart.find((i) => i.key === key);

  if (existing) {
    existing.qty = Math.min(existing.qty + qty, 10);
  } else {
    cart.push({
      key,
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      category: product.category,
      size,
      color,
      qty,
    });
  }

  saveCart(cart);
  return cart;
}

export function removeFromCart(key) {
  const cart = getCart().filter((i) => i.key !== key);
  saveCart(cart);
  return cart;
}

export function updateQty(key, qty) {
  const cart = getCart();
  const item = cart.find((i) => i.key === key);
  if (item) {
    if (qty <= 0) return removeFromCart(key);
    item.qty = Math.min(qty, 10);
    saveCart(cart);
  }
  return getCart();
}

export function clearCart() {
  saveCart([]);
}

export function isInCart(productId) {
  return getCart().some((i) => i.id === productId);
}

/* ── Aggregates ──────────────────────────────────────────────── */
export function getCartCount() {
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}

export function getCartSubtotal() {
  return getCart().reduce((sum, i) => sum + i.price * i.qty, 0);
}

export function getCartTax(rate = 0.08) {
  return getCartSubtotal() * rate;
}

export function getCartTotal(shippingCost = 0) {
  return getCartSubtotal() + getCartTax() + shippingCost;
}

export function getShipping(subtotal) {
  return subtotal >= 100 ? 0 : 9.99;
}

export function getCartSummary() {
  const subtotal = getCartSubtotal();
  const shipping = getShipping(subtotal);
  const tax = getCartTax();
  const total = subtotal + shipping + tax;
  return { subtotal, shipping, tax, total, count: getCartCount() };
}
