/* ============================================================
   WISHLIST MODULE
   State lives in localStorage key "sf_wishlist"
   ============================================================ */

const STORAGE_KEY = "sf_wishlist";

export function getWishlist() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveWishlist(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  window.dispatchEvent(new CustomEvent("wishlistUpdated", { detail: { list } }));
}

export function addToWishlist(product) {
  const list = getWishlist();
  if (!list.find((p) => p.id === product.id)) {
    list.push({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.images[0],
      category: product.category,
      badge: product.badge,
      rating: product.rating,
      reviewCount: product.reviewCount,
    });
    saveWishlist(list);
  }
  return list;
}

export function removeFromWishlist(productId) {
  const list = getWishlist().filter((p) => p.id !== productId);
  saveWishlist(list);
  return list;
}

export function toggleWishlist(product) {
  if (isInWishlist(product.id)) {
    removeFromWishlist(product.id);
    return false;
  } else {
    addToWishlist(product);
    return true;
  }
}

export function isInWishlist(productId) {
  return getWishlist().some((p) => p.id === productId);
}

export function getWishlistCount() {
  return getWishlist().length;
}
