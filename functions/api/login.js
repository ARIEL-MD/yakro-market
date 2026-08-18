import { verifyPassword, randomToken, sessionCookie, json } from "../_lib/auth.js";

export async function onRequestPost({ request, env }) {
  const body = await request.json().catch(() => null);
  if (!body) return json({ ok: false, error: "Requête invalide." }, 400);

  const cleanPhone = (body.phone || "").replace(/\s+/g, "");
  const password = body.password || "";

  const user = await env.DB.prepare("SELECT * FROM users WHERE phone = ?").bind(cleanPhone).first();
  if (!user || !(await verifyPassword(password, user.password_hash, user.password_salt))) {
    return json({ ok: false, error: "Numéro de téléphone ou mot de passe incorrect." }, 401);
  }

  const token = randomToken();
  await env.DB.prepare("INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)")
    .bind(token, user.id, Date.now() + 30 * 24 * 60 * 60 * 1000)
    .run();

  return json(
    { ok: true, user: { id: user.id, firstName: user.first_name, lastName: user.last_name, phone: user.phone } },
    200,
    { "Set-Cookie": sessionCookie(token) }
  );
}
