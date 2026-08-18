export function relativeTimeFr(timestamp) {
  const diffSec = Math.floor((Date.now() - timestamp) / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);
  if (diffSec < 60) return "À l'instant";
  if (diffMin < 60) return `Il y a ${diffMin} minute${diffMin > 1 ? "s" : ""}`;
  if (diffHour < 24) return `Il y a ${diffHour} heure${diffHour > 1 ? "s" : ""}`;
  if (diffDay < 30) return `Il y a ${diffDay} jour${diffDay > 1 ? "s" : ""}`;
  const diffMonth = Math.floor(diffDay / 30);
  return `Il y a ${diffMonth} mois`;
}

export function initialsFromName(name) {
  if (!name) return "YM";
  return name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0].toUpperCase())
    .slice(0, 2)
    .join("");
}
