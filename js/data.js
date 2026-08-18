// Données — Yakro Market (chargées depuis l'API Cloudflare, plus de données statiques)

const CATEGORY_COLORS = {
  "Véhicules": ["#ef6c19", "#c9540c"],
  "Immobilier": ["#2f5d50", "#1c3d34"],
  "Électronique": ["#2b4a8f", "#1c3364"],
  "Mode": ["#a3345f", "#7a2447"],
  "Maison & Jardin": ["#5c7a2b", "#3e561b"],
  "Services": ["#6b5b95", "#4d4069"]
};

const CATEGORY_ICONS = {
  "Véhicules": "car",
  "Immobilier": "home",
  "Électronique": "smartphone",
  "Mode": "shirt",
  "Maison & Jardin": "sofa",
  "Services": "wrench"
};

async function fetchListings(params = {}) {
  const qs = new URLSearchParams(params).toString();
  const res = await fetch(`/api/listings${qs ? "?" + qs : ""}`);
  const data = await res.json();
  return data.listings || [];
}

async function fetchListing(id) {
  const res = await fetch(`/api/listings/${id}`);
  return res.json();
}

async function fetchJobs(params = {}) {
  const qs = new URLSearchParams(params).toString();
  const res = await fetch(`/api/jobs${qs ? "?" + qs : ""}`);
  const data = await res.json();
  return data.jobs || [];
}

async function fetchJob(id) {
  const res = await fetch(`/api/jobs/${id}`);
  return res.json();
}

async function fetchSeller(userId) {
  const res = await fetch(`/api/sellers/${userId}`);
  return res.json();
}
