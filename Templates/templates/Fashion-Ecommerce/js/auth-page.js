/* ============================================================
   AUTH PAGE (Login / Sign Up)
   ============================================================ */
import { initNavbar, initFooter, showToast } from "./ui.js";
import { signUp, logIn, isLoggedIn } from "./auth.js";

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initFooter();

  if (isLoggedIn()) {
    const redirect = localStorage.getItem("sf_redirect_after_login") || "/index.html";
    localStorage.removeItem("sf_redirect_after_login");
    window.location.href = redirect;
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const tab = params.get("tab") || "login";
  switchTab(tab);

  // Tab buttons
  document.getElementById("tab-login")?.addEventListener("click", () => switchTab("login"));
  document.getElementById("tab-signup")?.addEventListener("click", () => switchTab("signup"));

  // Login form
  document.getElementById("login-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email    = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;
    const result   = logIn({ email, password });

    if (result.ok) {
      showToast(`Welcome back, ${result.user.name}!`, "success");
      const redirect = localStorage.getItem("sf_redirect_after_login") || "/index.html";
      localStorage.removeItem("sf_redirect_after_login");
      setTimeout(() => window.location.href = redirect, 800);
    } else {
      showToast(result.error, "error");
      document.getElementById("login-email").classList.add("is-invalid");
      document.getElementById("login-password").classList.add("is-invalid");
    }
  });

  // Signup form
  document.getElementById("signup-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name     = document.getElementById("signup-name").value.trim();
    const email    = document.getElementById("signup-email").value.trim();
    const password = document.getElementById("signup-password").value;
    const confirm  = document.getElementById("signup-confirm").value;

    if (password !== confirm) {
      showToast("Passwords do not match", "error");
      document.getElementById("signup-confirm").classList.add("is-invalid");
      return;
    }

    const result = signUp({ name, email, password });

    if (result.ok) {
      showToast(`Account created! Welcome, ${result.user.name}!`, "success");
      setTimeout(() => window.location.href = "/index.html", 800);
    } else {
      showToast(result.error, "error");
    }
  });

  // Clear invalid on input
  document.querySelectorAll(".form-control-custom").forEach(input => {
    input.addEventListener("input", () => input.classList.remove("is-invalid"));
  });
});

function switchTab(tab) {
  const loginPanel  = document.getElementById("panel-login");
  const signupPanel = document.getElementById("panel-signup");
  const tabLogin    = document.getElementById("tab-login");
  const tabSignup   = document.getElementById("tab-signup");

  if (loginPanel)  loginPanel.style.display  = tab === "login"  ? "block" : "none";
  if (signupPanel) signupPanel.style.display  = tab === "signup" ? "block" : "none";
  tabLogin?.classList.toggle("active",  tab === "login");
  tabSignup?.classList.toggle("active", tab === "signup");

  history.replaceState({}, "", tab === "signup" ? "?tab=signup" : "?tab=login");
}
