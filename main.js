(function () {
  const setLink = (id, url) => {
    const el = document.getElementById(id);
    if (url) el.href = url; else el.style.display = "none";
  };
  setLink("link-unity", SITE.unityPublisherUrl);
  setLink("link-fab", SITE.fabSellerUrl);

  const mail = document.getElementById("contact-email");
  mail.href = "mailto:" + SITE.contactEmail;
  mail.textContent = SITE.contactEmail;
  document.getElementById("year").textContent = new Date().getFullYear();

  const grid = document.getElementById("pack-grid");
  PACKS.forEach(p => {
    const card = document.createElement("article");
    card.className = "card";
    const img = p.image
      ? `<img src="${p.image}" alt="${p.title}" loading="lazy">`
      : `<div class="placeholder">Preview coming soon</div>`;
    const links = [
      p.unityUrl && `<a href="${p.unityUrl}" target="_blank" rel="noopener">Unity</a>`,
      p.fabUrl && `<a href="${p.fabUrl}" target="_blank" rel="noopener">Fab</a>`
    ].filter(Boolean).join("");
    card.innerHTML = `
      <div class="thumb">${img}${p.status === "coming" ? '<span class="badge">Coming soon</span>' : ""}</div>
      <div class="body">
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <ul class="tags">${p.tags.map(t => `<li>${t}</li>`).join("")}</ul>
        ${links ? `<div class="card-links">${links}</div>` : ""}
      </div>`;
    grid.appendChild(card);
  });
})();
