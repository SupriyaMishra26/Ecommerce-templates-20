/* ============================================================
   AUTH MODULE
   Fake auth using localStorage — no server required.
   Keys: "sf_users", "sf_session"
   ============================================================ */

const USERS_KEY   = "sf_users";
const SESSION_KEY = "sf_session";

function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY) || "[]"); }
  catch { return []; }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getCurrentUser() {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); }
  catch { return null; }
}

export function isLoggedIn() {
  return getCurrentUser() !== null;
}

export function signUp({ name, email, password }) {
  if (!name || !email || !password) return { ok: false, error: "All fields are required." };
  if (password.length < 6) return { ok: false, error: "Password must be at least 6 characters." };

  const users = getUsers();
  if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
    return { ok: false, error: "An account with this email already exists." };
  }

  const user = {
    id: Date.now(),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password,           // NOTE: plain-text only for demo; never do this in production
    createdAt: new Date().toISOString(),
    avatar: `https://placehold.co/80x80/4f46e5/ffffff?text=${encodeURIComponent(name.trim()[0].toUpperCase())}`,
  };

  users.push(user);
  saveUsers(users);

  const session = { id: user.id, name: user.name, email: user.email, avatar: user.avatar };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  window.dispatchEvent(new CustomEvent("authChanged", { detail: { user: session } }));

  return { ok: true, user: session };
}

export function logIn({ email, password }) {
  if (!email || !password) return { ok: false, error: "Email and password are required." };

  const user = getUsers().find(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
  );

  if (!user) return { ok: false, error: "Invalid email or password." };

  const session = { id: user.id, name: user.name, email: user.email, avatar: user.avatar };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  window.dispatchEvent(new CustomEvent("authChanged", { detail: { user: session } }));

  return { ok: true, user: session };
}

export function logOut() {
  localStorage.removeItem(SESSION_KEY);
  window.dispatchEvent(new CustomEvent("authChanged", { detail: { user: null } }));
}

export function requireAuth(redirectTo = "/auth.html") {
  if (!isLoggedIn()) {
    localStorage.setItem("sf_redirect_after_login", window.location.pathname);
    window.location.href = redirectTo;
    return false;
  }
  return true;
}
