/* ============================================================
   ORDERS MODULE
   Simulated order storage in localStorage key "sf_orders"
   ============================================================ */

const STORAGE_KEY = "sf_orders";

export function getOrders() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
  catch { return []; }
}

function saveOrders(orders) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

export function getUserOrders(userId) {
  return getOrders().filter((o) => o.userId === userId);
}

export function placeOrder({ userId, items, shipping, payment, summary }) {
  const orders = getOrders();

  const orderId = `SF-${Date.now().toString(36).toUpperCase()}`;
  const order = {
    id: orderId,
    userId,
    items,
    shipping,
    payment: { method: payment.method, last4: payment.last4 || null },
    summary,
    status: "processing",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    timeline: [
      { status: "Order Placed",    date: new Date().toISOString(), done: true },
      { status: "Processing",      date: null, done: false },
      { status: "Shipped",         date: null, done: false },
      { status: "Out for Delivery",date: null, done: false },
      { status: "Delivered",       date: null, done: false },
    ],
  };

  orders.unshift(order);
  saveOrders(orders);
  window.dispatchEvent(new CustomEvent("orderPlaced", { detail: { order } }));
  return order;
}

export function getOrderById(orderId) {
  return getOrders().find((o) => o.id === orderId) || null;
}

export function cancelOrder(orderId) {
  const orders = getOrders();
  const order = orders.find((o) => o.id === orderId);
  if (order && order.status === "processing") {
    order.status = "cancelled";
    order.updatedAt = new Date().toISOString();
    saveOrders(orders);
    return true;
  }
  return false;
}

export const ORDER_STATUS_COLORS = {
  processing: "warning",
  shipped:    "info",
  delivered:  "success",
  cancelled:  "danger",
};

export const ORDER_STATUS_LABELS = {
  processing: "Processing",
  shipped:    "Shipped",
  delivered:  "Delivered",
  cancelled:  "Cancelled",
};
