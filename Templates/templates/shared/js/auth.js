/* AUTH — global scope */
const AUTH_KEY = "ec_user";

function getCurrentUser() {
  try { return JSON.parse(localStorage.getItem(AUTH_KEY) || "null"); } catch { return null; }
}
function isLoggedIn() { return getCurrentUser() !== null; }
function login(email, name) {
  const user = { email, name: name || email.split("@")[0], joinedAt: new Date().toISOString() };
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  window.dispatchEvent(new CustomEvent("authChanged", { detail: { user } }));
  return user;
}
function logout() {
  localStorage.removeItem(AUTH_KEY);
  window.dispatchEvent(new CustomEvent("authChanged", { detail: { user: null } }));
}
