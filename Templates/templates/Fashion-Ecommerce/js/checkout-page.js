/* ============================================================
   CHECKOUT PAGE
   ============================================================ */
import { initNavbar, initFooter, showToast, formatPrice } from "./ui.js";
import { getCart, getCartSummary, clearCart } from "./cart.js";
import { getCurrentUser, isLoggedIn } from "./auth.js";
import { placeOrder } from "./orders.js";

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initFooter();

  const cart = getCart();
  if (!cart.length) {
    window.location.href = "/cart.html";
    return;
  }

  renderOrderPreview();
  initSteps();
});

function renderOrderPreview() {
  const summary = getCartSummary();
  const cart    = getCart();

  const itemsEl = document.getElementById("checkout-items");
  if (itemsEl) {
    itemsEl.innerHTML = cart.map(item => `
      <div class="d-flex align-items-center gap-3 mb-3">
        <img src="${item.image}" alt="${item.name}"
             style="width:56px;height:56px;border-radius:8px;object-fit:cover;flex-shrink:0">
        <div class="flex-fill min-width-0">
          <div style="font-size:var(--text-sm);font-weight:600">${item.name}</div>
          <div style="font-size:var(--text-xs);color:var(--color-gray-500)">
            ${[item.size, item.color].filter(Boolean).join(" · ")} × ${item.qty}
          </div>
        </div>
        <div style="font-weight:700;white-space:nowrap">${formatPrice(item.price * item.qty)}</div>
      </div>
    `).join("");
  }

  const summaryEl = document.getElementById("checkout-summary");
  if (summaryEl) {
    summaryEl.innerHTML = `
      <div class="summary-row"><span>Subtotal</span><span>${formatPrice(summary.subtotal)}</span></div>
      <div class="summary-row"><span>Shipping</span><span>${summary.shipping === 0 ? "Free" : formatPrice(summary.shipping)}</span></div>
      <div class="summary-row"><span>Tax</span><span>${formatPrice(summary.tax)}</span></div>
      <div class="summary-row total"><span>Total</span><span>${formatPrice(summary.total)}</span></div>
    `;
  }
}

function initSteps() {
  let step = 1;
  const steps = [1, 2, 3];
  const stepPanels = steps.map(s => document.getElementById(`step-${s}`));
  const stepCircles = steps.map(s => document.querySelector(`.step-circle[data-step="${s}"]`));
  const stepNames   = steps.map(s => document.querySelector(`.step-name[data-step="${s}"]`));

  function goToStep(n) {
    step = n;
    stepPanels.forEach((p, i) => { if (p) p.style.display = i + 1 === n ? "block" : "none"; });
    stepCircles.forEach((c, i) => {
      if (!c) return;
      c.classList.toggle("active", i + 1 === n);
      c.classList.toggle("done",   i + 1 < n);
      if (i + 1 < n) c.textContent = "✓"; else c.textContent = i + 1;
    });
    stepNames.forEach((name, i) => { if (name) name.classList.toggle("active", i + 1 === n); });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  goToStep(1);

  // Step 1 → 2
  document.getElementById("step1-next")?.addEventListener("click", () => {
    const form = document.getElementById("shipping-form");
    if (!validateForm(form)) return;
    goToStep(2);
    prefillConfirmation(form);
  });

  // Step 2 → 3
  document.getElementById("step2-next")?.addEventListener("click", () => {
    const form = document.getElementById("payment-form");
    if (!validateForm(form)) return;
    goToStep(3);
  });

  // Back buttons
  document.getElementById("step2-back")?.addEventListener("click", () => goToStep(1));
  document.getElementById("step3-back")?.addEventListener("click", () => goToStep(2));

  // Place order
  document.getElementById("place-order-btn")?.addEventListener("click", () => {
    const shippingForm = document.getElementById("shipping-form");
    const paymentForm  = document.getElementById("payment-form");

    const user = getCurrentUser();
    const cart = getCart();
    const summary = getCartSummary();

    const shippingData = new FormData(shippingForm);
    const paymentData  = new FormData(paymentForm);

    const order = placeOrder({
      userId: user?.id || "guest",
      items: cart,
      shipping: {
        name:    shippingData.get("full-name"),
        email:   shippingData.get("email"),
        address: shippingData.get("address"),
        city:    shippingData.get("city"),
        zip:     shippingData.get("zip"),
        country: shippingData.get("country") || "United States",
      },
      payment: {
        method: paymentData.get("payment-method") || "card",
        last4:  (paymentData.get("card-number") || "").slice(-4),
      },
      summary,
    });

    clearCart();

    // Show success
    const successEl = document.getElementById("order-success");
    const checkoutEl = document.getElementById("checkout-main");
    if (successEl && checkoutEl) {
      checkoutEl.style.display = "none";
      successEl.style.display  = "block";
      document.getElementById("success-order-id").textContent = order.id;
    }
  });
}

function prefillConfirmation(form) {
  const data = new FormData(form);
  const el = document.getElementById("confirm-address");
  if (el) {
    el.innerHTML = `
      <strong>${data.get("full-name")}</strong><br>
      ${data.get("address")}, ${data.get("city")}, ${data.get("zip")}<br>
      ${data.get("country") || "United States"}
    `;
  }
}

function validateForm(form) {
  if (!form) return true;
  let valid = true;
  form.querySelectorAll("[required]").forEach(input => {
    if (!input.value.trim()) {
      input.classList.add("is-invalid");
      valid = false;
    } else {
      input.classList.remove("is-invalid");
    }
  });
  if (!valid) showToast("Please fill in all required fields", "error");
  return valid;
}
