import { json } from "../../_lib/auth.js";
import { shapeJob } from "../../_lib/shape.js";

export async function onRequestGet({ params, env }) {
  const id = parseInt(params.id, 10);
  const row = await env.DB.prepare("SELECT * FROM jobs WHERE id = ?").bind(id).first();
  if (!row) return json({ ok: false, error: "Offre introuvable." }, 404);
  return json({ ok: true, job: shapeJob(row) });
}
