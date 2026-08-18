// Helpers d'authentification — hachage de mot de passe (PBKDF2 via Web Crypto),
// gestion des sessions et des cookies. Pas de mot de passe en clair, jamais.

function bytesToHex(bytes) {
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function hexToBytes(hex) {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(hex.substr(i * 2, 2), 16);
  }
  return bytes;
}

export async function hashPassword(password, saltHex) {
  const enc = new TextEncoder();
  const salt = saltHex ? hexToBytes(saltHex) : crypto.getRandomValues(new Uint8Array(16));
  const keyMaterial = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" },
    keyMaterial,
    256
  );
  return { hash: bytesToHex(new Uint8Array(bits)), salt: bytesToHex(salt) };
}

export async function verifyPassword(password, hash, salt) {
  const { hash: computed } = await hashPassword(password, salt);
  return computed === hash;
}

export function randomToken() {
  return bytesToHex(crypto.getRandomValues(new Uint8Array(32)));
}

export async function getSessionUser(request, env) {
  const cookie = request.headers.get("Cookie") || "";
  const match = cookie.match(/yakro_session=([a-f0-9]+)/);
  if (!match) return null;
  const token = match[1];
  const session = await env.DB.prepare("SELECT * FROM sessions WHERE token = ? AND expires_at > ?")
    .bind(token, Date.now())
    .first();
  if (!session) return null;
  const user = await env.DB.prepare(
    "SELECT id, first_name, last_name, phone, created_at FROM users WHERE id = ?"
  )
    .bind(session.user_id)
    .first();
  return user;
}

export function sessionCookie(token) {
  const maxAge = 60 * 60 * 24 * 30; // 30 jours
  return `yakro_session=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${maxAge}`;
}

export function clearCookie() {
  return `yakro_session=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0`;
}

export function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...extraHeaders },
  });
}
