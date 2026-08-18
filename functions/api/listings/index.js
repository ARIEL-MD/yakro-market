import { getSessionUser, json } from "../../_lib/auth.js";
import { shapeListing } from "../../_lib/shape.js";

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const category = url.searchParams.get("category");
  const location = url.searchParams.get("location");
  const search = url.searchParams.get("search");
  const sort = url.searchParams.get("sort");

  let query = `SELECT listings.*, users.first_name, users.last_name, users.created_at as user_created_at
               FROM listings JOIN users ON listings.user_id = users.id WHERE 1=1`;
  const params = [];
  if (category) {
    query += " AND listings.category = ?";
    params.push(category);
  }
  if (location) {
    query += " AND listings.location = ?";
    params.push(location);
  }
  if (search) {
    query += " AND (listings.title LIKE ? OR listings.description LIKE ?)";
    params.push(`%${search}%`, `%${search}%`);
  }
  if (sort === "asc") query += " ORDER BY listings.price ASC";
  else if (sort === "desc") query += " ORDER BY listings.price DESC";
  else query += " ORDER BY listings.created_at DESC";

  const { results } = await env.DB.prepare(query).bind(...params).all();
  return json({ ok: true, listings: results.map(shapeListing) });
}

export async function onRequestPost({ request, env }) {
  const user = await getSessionUser(request, env);
  if (!user) return json({ ok: false, error: "Vous devez être connecté pour publier une annonce." }, 401);

  const body = await request.json().catch(() => null);
  if (!body) return json({ ok: false, error: "Requête invalide." }, 400);

  const { title, category, price, location, phone, description, image } = body;
  if (!title || !category || !price || !location || !phone || !description) {
    return json({ ok: false, error: "Merci de remplir tous les champs obligatoires." }, 400);
  }

  const result = await env.DB.prepare(
    "INSERT INTO listings (user_id, title, category, price, location, phone, description, image, views, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?)"
  )
    .bind(user.id, title, category, parseInt(price, 10), location, phone, description, image || null, Date.now())
    .run();

  return json({ ok: true, id: result.meta.last_row_id });
}
