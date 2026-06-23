/* CART — global scope, no ES modules */
const CART_KEY = "ec_cart";

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); } catch { return []; }
}
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  window.dispatchEvent(new CustomEvent("cartUpdated", { detail: { cart } }));
}
function addToCart(product, qty, size, color) {
  qty = qty || 1;
  const cart = getCart();
  const key = product.id + "_" + size + "_" + color;
  const ex = cart.find(i => i.key === key);
  if (ex) { ex.qty = Math.min(ex.qty + qty, 10); }
  else { cart.push({ key, id: product.id, name: product.name, price: product.price, image: product.images[0], category: product.category, size: size || null, color: color || null, qty }); }
  saveCart(cart); return cart;
}
function removeFromCart(key) { const c = getCart().filter(i => i.key !== key); saveCart(c); return c; }
function updateQty(key, qty) {
  if (qty <= 0) return removeFromCart(key);
  const cart = getCart(); const item = cart.find(i => i.key === key);
  if (item) { item.qty = Math.min(qty, 10); saveCart(cart); } return getCart();
}
function clearCart() { saveCart([]); }
function isInCart(id) { return getCart().some(i => i.id === id); }
function getCartCount() { return getCart().reduce((s, i) => s + i.qty, 0); }
function getCartSubtotal() { return getCart().reduce((s, i) => s + i.price * i.qty, 0); }
function getCartTax(rate) { return getCartSubtotal() * (rate || 0.08); }
function getShipping(sub) { return sub >= 100 ? 0 : 9.99; }
function getCartSummary() {
  const subtotal = getCartSubtotal();
  const shipping = getShipping(subtotal);
  const tax = getCartTax();
  return { subtotal, shipping, tax, total: subtotal + shipping + tax, count: getCartCount() };
}
