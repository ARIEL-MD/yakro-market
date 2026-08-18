import { json } from "../../_lib/auth.js";
import { shapeListing } from "../../_lib/shape.js";

export async function onRequestGet({ params, env }) {
  const id = parseInt(params.id, 10);
  const row = await env.DB.prepare(
    `SELECT listings.*, users.first_name, users.last_name, users.created_at as user_created_at
     FROM listings JOIN users ON listings.user_id = users.id
     WHERE listings.id = ?`
  )
    .bind(id)
    .first();

  if (!row) return json({ ok: false, error: "Annonce introuvable." }, 404);

  await env.DB.prepare("UPDATE listings SET views = views + 1 WHERE id = ?").bind(id).run();
  row.views = row.views + 1;

  return json({ ok: true, listing: shapeListing(row) });
}
