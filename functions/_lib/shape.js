import { relativeTimeFr, initialsFromName } from "./format.js";

export function shapeListing(row) {
  const sellerName =
    row.first_name || row.last_name ? `${row.first_name || ""} ${row.last_name || ""}`.trim() : "Vendeur particulier";
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    price: row.price,
    priceSuffix: "",
    image: row.image,
    location: row.location,
    posted: relativeTimeFr(row.created_at),
    views: row.views,
    description: row.description,
    specs: [],
    initials: initialsFromName(sellerName),
    seller: sellerName,
    memberSince: row.user_created_at ? new Date(row.user_created_at).getFullYear().toString() : "2026",
    verified: false,
    phone: row.phone,
    userId: row.user_id,
  };
}

export function shapeJob(row) {
  return {
    id: row.id,
    title: row.title,
    company: row.company,
    initials: initialsFromName(row.company),
    contract: row.contract,
    location: row.location,
    salary: row.salary,
    experience: row.experience,
    education: row.education,
    posted: relativeTimeFr(row.created_at),
    description: row.description,
    phone: row.phone,
    email: row.email,
  };
}
