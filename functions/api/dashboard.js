import { getSessionUser, json } from "../_lib/auth.js";
import { shapeListing, shapeJob } from "../_lib/shape.js";

export async function onRequestGet({ request, env }) {
  const user = await getSessionUser(request, env);
  if (!user) return json({ ok: false, error: "Non connecté." }, 401);

  const { results: listingRows } = await env.DB.prepare(
    "SELECT * FROM listings WHERE user_id = ? ORDER BY created_at DESC"
  )
    .bind(user.id)
    .all();
  const { results: jobRows } = await env.DB.prepare("SELECT * FROM jobs WHERE user_id = ? ORDER BY created_at DESC")
    .bind(user.id)
    .all();

  const listings = listingRows.map((row) =>
    shapeListing({ ...row, first_name: user.first_name, last_name: user.last_name, user_created_at: user.created_at })
  );
  const jobs = jobRows.map(shapeJob);

  return json({ ok: true, listings, jobs });
}
