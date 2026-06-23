/* E01-E19 currency and checkout rules. Loaded only by non-fashion templates. */
var FREE_SHIPPING_LIMIT = 999;
var STANDARD_SHIPPING = 79;
var EXPRESS_SHIPPING = 199;

function formatPrice(n) {
  var amount = Number(n || 0);
  return "Rs. " + amount.toLocaleString("en-IN", {
    maximumFractionDigits: amount % 1 ? 2 : 0
  });
}

function getShipping(subtotal) {
  return subtotal >= FREE_SHIPPING_LIMIT ? 0 : STANDARD_SHIPPING;
}

function getCartTax(rate) {
  return getCartSubtotal() * (rate || 0.18);
}

function getCartSummary() {
  var subtotal = getCartSubtotal();
  var shipping = getShipping(subtotal);
  var tax = getCartTax();
  return {
    subtotal: subtotal,
    shipping: shipping,
    tax: tax,
    total: subtotal + shipping + tax,
    count: getCartCount()
  };
}
