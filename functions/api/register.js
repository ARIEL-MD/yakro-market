import { hashPassword, randomToken, sessionCookie, json } from "../_lib/auth.js";

export async function onRequestPost({ request, env }) {
  const body = await request.json().catch(() => null);
  if (!body) return json({ ok: false, error: "Requête invalide." }, 400);

  const { firstName = "", lastName = "", phone, password } = body;
  const cleanPhone = (phone || "").replace(/\s+/g, "");

  if (!cleanPhone || !password) {
    return json({ ok: false, error: "Merci de remplir tous les champs obligatoires." }, 400);
  }
  if (password.length < 8) {
    return json({ ok: false, error: "Le mot de passe doit contenir au moins 8 caractères." }, 400);
  }

  const existing = await env.DB.prepare("SELECT id FROM users WHERE phone = ?").bind(cleanPhone).first();
  if (existing) {
    return json({ ok: false, error: "Un compte existe déjà avec ce numéro de téléphone." }, 409);
  }

  const { hash, salt } = await hashPassword(password);
  const result = await env.DB.prepare(
    "INSERT INTO users (first_name, last_name, phone, password_hash, password_salt, created_at) VALUES (?, ?, ?, ?, ?, ?)"
  )
    .bind(firstName, lastName, cleanPhone, hash, salt, Date.now())
    .run();

  const userId = result.meta.last_row_id;
  const token = randomToken();
  await env.DB.prepare("INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)")
    .bind(token, userId, Date.now() + 30 * 24 * 60 * 60 * 1000)
    .run();

  return json(
    { ok: true, user: { id: userId, firstName, lastName, phone: cleanPhone } },
    200,
    { "Set-Cookie": sessionCookie(token) }
  );
}
