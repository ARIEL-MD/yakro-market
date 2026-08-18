// Rendu des cartes et pages de détail — maquette statique, pas de backend

function listingCard(l){
  const colors = CATEGORY_COLORS[l.category] || ["#ef6c19","#c9540c"];
  const iconName = CATEGORY_ICONS[l.category] || "package";
  const media = l.image
    ? `<img src="${l.image}" alt="${l.title}" loading="lazy">`
    : icon(iconName, {size:34});
  return `
  <a class="card" href="listing.html?id=${l.id}">
    <div class="thumb${l.image ? ' has-photo' : ''}" style="--c1:${colors[0]};--c2:${colors[1]}">
      ${media}
      <span class="badge">${l.category}</span>
      <span class="fav">${icon('heart',{size:16})}</span>
    </div>
    <div class="card-body">
      <span class="cat">${l.category}</span>
      <h3>${l.title}</h3>
      <div class="price">${money(l.price)}${l.priceSuffix || ""}</div>
      <div class="meta"><span>${l.location}</span><span>${l.posted}</span></div>
    </div>
  </a>`;
}

function jobCard(j){
  return `
  <a class="card" href="job.html?id=${j.id}">
    <div class="thumb" style="--c1:#171717;--c2:#333">${icon('briefcase',{size:32})}<span class="badge">${j.contract}</span></div>
    <div class="card-body">
      <span class="cat">${j.contract}</span>
      <h3>${j.title}</h3>
      <div class="price" style="font-size:16px">${j.company}</div>
      <div class="meta"><span>${j.location}</span><span>${j.posted}</span></div>
    </div>
  </a>`;
}

function renderGrid(elId, items, cardFn, emptyMsg){
  const el = document.getElementById(elId);
  if(!el) return;
  if(!items.length){
    el.innerHTML = `<div class="empty" style="grid-column:1/-1;text-align:center;padding:60px;background:#fff;border:1px dashed #ddd;border-radius:16px;color:#777">${emptyMsg || "Aucun résultat pour le moment."}</div>`;
    return;
  }
  el.innerHTML = items.map(cardFn).join("");
}

function getParam(name){
  return new URLSearchParams(window.location.search).get(name);
}
