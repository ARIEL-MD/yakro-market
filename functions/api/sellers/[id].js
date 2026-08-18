import { json } from "../../_lib/auth.js";
import { shapeListing } from "../../_lib/shape.js";

export async function onRequestGet({ params, env }) {
  const userId = parseInt(params.id, 10);
  const user = await env.DB.prepare("SELECT id, first_name, last_name, phone, created_at FROM users WHERE id = ?")
    .bind(userId)
    .first();
  if (!user) return json({ ok: false, error: "Vendeur introuvable." }, 404);

  const { results } = await env.DB.prepare("SELECT * FROM listings WHERE user_id = ? ORDER BY created_at DESC")
    .bind(userId)
    .all();

  const listings = results.map((row) =>
    shapeListing({ ...row, first_name: user.first_name, last_name: user.last_name, user_created_at: user.created_at })
  );

  return json({ ok: true, user, listings });
}
