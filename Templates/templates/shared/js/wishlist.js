/* WISHLIST — global scope */
const WL_KEY = "ec_wishlist";

function getWishlist() {
  try { return JSON.parse(localStorage.getItem(WL_KEY) || "[]"); } catch { return []; }
}
function saveWishlist(list) {
  localStorage.setItem(WL_KEY, JSON.stringify(list));
  window.dispatchEvent(new CustomEvent("wishlistUpdated", { detail: { list } }));
}
function isInWishlist(id) { return getWishlist().includes(Number(id)); }
function getWishlistCount() { return getWishlist().length; }
function toggleWishlist(id) {
  id = Number(id);
  const list = getWishlist();
  const idx = list.indexOf(id);
  if (idx > -1) list.splice(idx, 1); else list.push(id);
  saveWishlist(list); return isInWishlist(id);
}
function removeFromWishlist(id) { saveWishlist(getWishlist().filter(i => i !== Number(id))); }
