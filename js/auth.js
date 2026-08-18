// Authentification — Yakro Market (connectée à l'API Cloudflare, sessions par cookie sécurisé)

async function apiFetch(path, options = {}) {
  const res = await fetch(path, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    credentials: "include"
  });
  return res.json();
}

async function registerUser({ firstName, lastName, phone, password }) {
  return apiFetch("/api/register", { method: "POST", body: JSON.stringify({ firstName, lastName, phone, password }) });
}

async function loginUser(phone, password) {
  return apiFetch("/api/login", { method: "POST", body: JSON.stringify({ phone, password }) });
}

async function logoutUser() {
  return apiFetch("/api/logout", { method: "POST" });
}

async function getCurrentUser() {
  const res = await apiFetch("/api/me");
  return res.user || null;
}

async function renderAuthNav() {
  const wrap = document.getElementById("nav-auth-wrap");
  if (!wrap) return;
  const user = await getCurrentUser();
  if (user) {
    const name = user.first_name ? user.first_name : "Mon compte";
    wrap.innerHTML = `<a href="dashboard.html">${name}</a><a href="#" id="nav-logout">Déconnexion</a>`;
    document.getElementById("nav-logout").addEventListener("click", async function (e) {
      e.preventDefault();
      await logoutUser();
      window.location.href = "index.html";
    });
  }
}

document.addEventListener("DOMContentLoaded", renderAuthNav);
