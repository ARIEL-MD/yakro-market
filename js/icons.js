// Petite librairie d'icônes SVG (ligne, style cohérent) — remplace les emoji du site
// Toutes les icônes héritent de la couleur du texte (currentColor)

const ICON_PATHS = {
  car: `<path d="M3 13l1.4-4.5A2 2 0 0 1 6.3 7h11.4a2 2 0 0 1 1.9 1.5L21 13"/><path d="M3 13h18v4a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H6v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><circle cx="7.5" cy="17" r="1.4"/><circle cx="16.5" cy="17" r="1.4"/>`,
  home: `<path d="M4 11.5 12 4l8 7.5"/><path d="M6 10v9.5a.5.5 0 0 0 .5.5H10v-6h4v6h3.5a.5.5 0 0 0 .5-.5V10"/>`,
  smartphone: `<rect x="7" y="2.5" width="10" height="19" rx="2"/><line x1="10.5" y1="18.5" x2="13.5" y2="18.5"/>`,
  shirt: `<path d="M8 3 12 5l4-2 4 4-3 3v11H7V10L4 7z"/>`,
  sofa: `<path d="M5 13.5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3H5z"/><path d="M5 16.5v2.3a.7.7 0 0 0 .7.7h.8a.7.7 0 0 0 .7-.7v-.8h9.6v.8a.7.7 0 0 0 .7.7h.8a.7.7 0 0 0 .7-.7v-2.3"/><path d="M6.5 11.5V8.8A1.8 1.8 0 0 1 8.3 7h7.4a1.8 1.8 0 0 1 1.8 1.8v2.7"/>`,
  wrench: `<path d="M14.7 6.3a4 4 0 0 0-5.2 5l-6 6 2.2 2.2 6-6a4 4 0 0 0 5-5.2l-2.6 2.6-2-2z"/>`,
  briefcase: `<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5.5a1.5 1.5 0 0 1 1.5-1.5h5A1.5 1.5 0 0 1 16 5.5V7"/><line x1="3" y1="12.5" x2="21" y2="12.5"/>`,
  package: `<path d="M21 8 12 3 3 8l9 5 9-5Z"/><path d="M3 8v8l9 5 9-5V8"/><line x1="12" y1="13" x2="12" y2="21"/>`,
  shield: `<path d="M12 3 19 6v5.5c0 4.6-3 8.3-7 9.5-4-1.2-7-4.9-7-9.5V6z"/>`,
  heart: `<path d="M12 20.5s-6.7-4.1-9-8C1 9.2 3.1 6 6.3 6c1.9 0 3.3 1.2 4.3 2.8C11.4 7.2 12.9 6 14.7 6 17.9 6 20 9.2 18.1 12.5c-2.3 3.9-9 8-9 8Z"/>`,
  "heart-filled": `<path d="M12 20.5s-6.7-4.1-9-8C1 9.2 3.1 6 6.3 6c1.9 0 3.3 1.2 4.3 2.8C11.4 7.2 12.9 6 14.7 6 17.9 6 20 9.2 18.1 12.5c-2.3 3.9-9 8-9 8Z" fill="currentColor"/>`,
  "map-pin": `<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.3"/>`,
  check: `<polyline points="4 12.5 9.5 18 20 6"/>`,
  "check-circle": `<circle cx="12" cy="12" r="9"/><polyline points="8 12.3 11 15.3 16 9.3"/>`,
  wallet: `<path d="M3 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M16 12.5h3v2h-3a1 1 0 0 1 0-2z"/>`,
  clock: `<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/>`,
  clipboard: `<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1"/><line x1="9" y1="10" x2="15" y2="10"/><line x1="9" y1="14" x2="15" y2="14"/>`,
  message: `<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9A1.5 1.5 0 0 1 18.5 16H10l-4.5 4v-4H5.5A1.5 1.5 0 0 1 4 14.5z"/>`,
  bell: `<path d="M6 10a6 6 0 0 1 12 0v4l1.5 3h-15L6 14z"/><path d="M10 20a2 2 0 0 0 4 0"/>`,
  user: `<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6"/>`,
  "credit-card": `<rect x="3" y="6" width="18" height="13" rx="2"/><line x1="3" y1="10.5" x2="21" y2="10.5"/><line x1="6.5" y1="15" x2="10" y2="15"/>`,
  star: `<path d="M12 3.5 14.5 9l6 .8-4.3 4.2 1 6-5.2-2.9-5.2 2.9 1-6L3.5 9.8l6-.8Z"/>`,
  "bar-chart": `<line x1="5" y1="20" x2="5" y2="12"/><line x1="12" y1="20" x2="12" y2="7"/><line x1="19" y1="20" x2="19" y2="14"/>`,
  camera: `<path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>`,
  rocket: `<path d="M14.5 3.5c2.5 1 4 3.5 4 6.5-1.5 1-3 2.5-4.5 5l-4-4c2.5-1.5 4-3 5-4.5-3-.5-5.5 1-6.5 4l-2 2 3 3 2-2c3-1 4.5-3.5 4-6.5z"/><path d="M8.5 15.5 6 18l-3 1 1-3 2.5-2.5"/>`,
  close: `<line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/>`
};

/**
 * Renvoie le markup SVG d'une icône.
 * @param {string} name - clé dans ICON_PATHS
 * @param {object} opts - { size, className, strokeWidth }
 */
function icon(name, opts = {}) {
  const size = opts.size || 20;
  const cls = opts.className ? ` class="${opts.className}"` : "";
  const sw = opts.strokeWidth || 2;
  const body = ICON_PATHS[name] || ICON_PATHS.package;
  return `<svg${cls} width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}
