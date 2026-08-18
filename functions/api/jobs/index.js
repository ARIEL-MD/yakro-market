import { getSessionUser, json } from "../../_lib/auth.js";
import { shapeJob } from "../../_lib/shape.js";

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const contract = url.searchParams.get("contract");
  const location = url.searchParams.get("location");
  const search = url.searchParams.get("search");

  let query = "SELECT * FROM jobs WHERE 1=1";
  const params = [];
  if (contract) {
    query += " AND contract = ?";
    params.push(contract);
  }
  if (location) {
    query += " AND location LIKE ?";
    params.push(`%${location}%`);
  }
  if (search) {
    query += " AND (title LIKE ? OR company LIKE ?)";
    params.push(`%${search}%`, `%${search}%`);
  }
  query += " ORDER BY created_at DESC";

  const { results } = await env.DB.prepare(query).bind(...params).all();
  return json({ ok: true, jobs: results.map(shapeJob) });
}

export async function onRequestPost({ request, env }) {
  const user = await getSessionUser(request, env);
  if (!user) return json({ ok: false, error: "Vous devez être connecté pour publier une offre." }, 401);

  const body = await request.json().catch(() => null);
  if (!body) return json({ ok: false, error: "Requête invalide." }, 400);

  const { title, company, contract, location, salary, experience, education, description, phone, email } = body;
  if (!title || !company || !contract || !location || !description) {
    return json({ ok: false, error: "Merci de remplir tous les champs obligatoires." }, 400);
  }

  const result = await env.DB.prepare(
    "INSERT INTO jobs (user_id, title, company, contract, location, salary, experience, education, description, phone, email, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
  )
    .bind(
      user.id,
      title,
      company,
      contract,
      location,
      salary || "",
      experience || "",
      education || "",
      description,
      phone || "",
      email || "",
      Date.now()
    )
    .run();

  return json({ ok: true, id: result.meta.last_row_id });
}
