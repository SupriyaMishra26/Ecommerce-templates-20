/* ============================================================
   ORDERS PAGE
   ============================================================ */
import { initNavbar, initFooter, showToast, formatPrice } from "./ui.js";
import { getUserOrders, cancelOrder, ORDER_STATUS_COLORS, ORDER_STATUS_LABELS } from "./orders.js";
import { getCurrentUser, isLoggedIn, requireAuth } from "./auth.js";

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initFooter();

  if (!requireAuth("/auth.html")) return;

  renderOrders();
});

function renderOrders() {
  const user = getCurrentUser();
  const orders = getUserOrders(user.id);
  const container = document.getElementById("orders-list");
  const empty = document.getElementById("orders-empty");
  const welcomeEl = document.getElementById("orders-welcome");

  if (welcomeEl) welcomeEl.textContent = `Welcome back, ${user.name}`;

  if (!container) return;

  if (!orders.length) {
    if (container) container.style.display = "none";
    if (empty)     empty.style.display = "block";
    return;
  }

  if (empty) empty.style.display = "none";
  container.style.display = "";

  container.innerHTML = orders.map(order => {
    const statusColor = ORDER_STATUS_COLORS[order.status] || "secondary";
    const statusLabel = ORDER_STATUS_LABELS[order.status] || order.status;
    const date = new Date(order.createdAt).toLocaleDateString("en-US", { year:"numeric", month:"long", day:"numeric" });
    const itemCount = order.items.reduce((s, i) => s + i.qty, 0);

    return `
      <div class="order-card" id="order-${order.id}">
        <div class="order-card-header">
          <div>
            <div class="order-id">Order ${order.id}</div>
            <div class="order-date">${date}</div>
          </div>
          <span class="badge bg-${statusColor} text-white px-3 py-2" style="border-radius:20px;font-size:12px">
            ${statusLabel}
          </span>
        </div>

        <div class="order-card-body">
          <div class="order-items-preview">
            ${order.items.slice(0, 4).map(item => `
              <div class="order-item-thumb">
                <img src="${item.image}" alt="${item.name}">
              </div>
            `).join("")}
            ${order.items.length > 4 ? `
              <div class="order-item-thumb" style="display:flex;align-items:center;justify-content:center;background:var(--color-gray-100);font-size:var(--text-xs);font-weight:600;color:var(--color-gray-500)">
                +${order.items.length - 4}
              </div>
            ` : ""}
          </div>

          <div style="font-size:var(--text-sm);color:var(--color-gray-500)">
            ${itemCount} item${itemCount !== 1 ? "s" : ""} · Shipped to ${order.shipping?.city || "—"}
          </div>
        </div>

        <div class="order-card-footer">
          <div class="order-total">Total: ${formatPrice(order.summary.total)}</div>
          <div class="d-flex gap-2">
            <button class="btn-outline-custom btn-sm-custom btn-view-order" data-id="${order.id}">
              View Details
            </button>
            ${order.status === "processing" ? `
              <button class="btn-danger-custom btn-sm-custom btn-cancel-order" data-id="${order.id}">
                Cancel
              </button>
            ` : ""}
          </div>
        </div>

        <!-- Order detail panel (hidden by default) -->
        <div class="order-detail-panel" id="detail-${order.id}" style="display:none;padding:var(--space-5);border-top:var(--border)">
          <h6 class="mb-3" style="font-weight:700">Order Items</h6>
          ${order.items.map(item => `
            <div class="d-flex align-items-center gap-3 mb-3">
              <img src="${item.image}" alt="${item.name}" style="width:48px;height:48px;border-radius:8px;object-fit:cover">
              <div class="flex-fill">
                <div style="font-size:var(--text-sm);font-weight:600">${item.name}</div>
                <div style="font-size:var(--text-xs);color:var(--color-gray-500)">
                  ${[item.size,item.color].filter(Boolean).join(" · ")} × ${item.qty}
                </div>
              </div>
              <div style="font-weight:700">${formatPrice(item.price * item.qty)}</div>
            </div>
          `).join("")}

          <hr>
          <div style="font-size:var(--text-sm)">
            <div class="d-flex justify-content-between mb-1">
              <span class="text-muted">Subtotal</span>
              <span>${formatPrice(order.summary.subtotal)}</span>
            </div>
            <div class="d-flex justify-content-between mb-1">
              <span class="text-muted">Shipping</span>
              <span>${order.summary.shipping === 0 ? "Free" : formatPrice(order.summary.shipping)}</span>
            </div>
            <div class="d-flex justify-content-between mb-1">
              <span class="text-muted">Tax</span>
              <span>${formatPrice(order.summary.tax)}</span>
            </div>
            <div class="d-flex justify-content-between fw-bold mt-2">
              <span>Total</span>
              <span>${formatPrice(order.summary.total)}</span>
            </div>
          </div>

          ${order.shipping ? `
          <hr>
          <h6 class="mb-2" style="font-weight:700">Shipping Address</h6>
          <div style="font-size:var(--text-sm);color:var(--color-gray-600)">
            ${order.shipping.name}<br>
            ${order.shipping.address}<br>
            ${order.shipping.city}, ${order.shipping.zip}
          </div>` : ""}
        </div>
      </div>
    `;
  }).join("");

  // Events
  container.addEventListener("click", (e) => {
    const viewBtn   = e.target.closest(".btn-view-order");
    const cancelBtn = e.target.closest(".btn-cancel-order");

    if (viewBtn) {
      const id = viewBtn.dataset.id;
      const panel = document.getElementById(`detail-${id}`);
      if (panel) {
        const isOpen = panel.style.display !== "none";
        panel.style.display = isOpen ? "none" : "block";
        viewBtn.textContent = isOpen ? "View Details" : "Hide Details";
      }
    }

    if (cancelBtn) {
      const id = cancelBtn.dataset.id;
      if (cancelOrder(id)) {
        showToast(`Order ${id} cancelled`, "info");
        renderOrders();
      } else {
        showToast("Order cannot be cancelled", "error");
      }
    }
  });
}
