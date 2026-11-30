// render.js — mengubah data.js menjadi HTML (data-driven rendering)
import { $, esc, t, img, linkBtn, isPlaceholder } from "./utils.js";
import { registerGallery } from "./gallery.js";

const put = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
const chips = (arr) => `<ul class="chips">${arr.map((x) => `<li class="chip">${t(x)}</li>`).join("")}</ul>`;

function socials(c) {
  const wa = isPlaceholder(c.whatsapp) ? c.whatsapp : `https://wa.me/${String(c.whatsapp).replace(/\D/g, "")}`;
  const list = [["in", "LinkedIn", c.linkedin], ["GH", "GitHub", c.github], ["IG", "Instagram", c.instagram], ["WA", "WhatsApp", wa]];
  return list.map(([ic, name, url]) => isPlaceholder(url)
    ? `<span class="social is-disabled" title="Isi link ${name} di data.js" aria-label="${name} (belum diisi)">${ic}</span>`
    : `<a class="social" href="${esc(url)}" target="_blank" rel="noopener" aria-label="${name}">${ic}</a>`).join("");
}

export function renderHero(d) {
  const p = $("#heroPhoto");
  p.src = d.profile.photo; p.alt = `Foto ${d.profile.fullName}`;
  $("#cvBtn").href = d.profile.cv;
  put("heroSocials", socials(d.contact));
  put("footerSocials", socials(d.contact));
}

export function renderAbout(d) {
  put("aboutText", d.about.summary.map((s) => `<p>${esc(s)}</p>`).join(""));
  put("aboutHighlights", d.about.highlights.map((h) =>
    `<div class="highlight reveal"><strong>${esc(h.value)}</strong><span>${esc(h.label)}</span></div>`).join(""));
}

export function renderExperience(list) {
  put("experienceList", list.map((e) => {
    registerGallery(`exp-${e.id}`, e.gallery);
    const thumbs = e.gallery.map((g, i) =>
      `<button class="thumb" data-gallery="exp-${e.id}" data-index="${i}" aria-label="Buka foto: ${esc(g.caption)}">${img(g.src, g.caption)}</button>`).join("");
    return `<article class="timeline__item card reveal">
      <div class="card__meta"><h3 class="card__title">${t(e.org)}</h3><span class="badge">${t(e.period)}</span></div>
      <p class="card__sub">${t(e.role)} · ${t(e.field)}</p>
      <p class="card__text">${t(e.description)}</p>
      <h4 class="card__label">Tanggung jawab utama</h4>
      <ul class="list">${e.responsibilities.map((r) => `<li>${t(r)}</li>`).join("")}</ul>
      <h4 class="card__label">Keahlian yang diperoleh</h4>${chips(e.skills)}
      <p class="card__text"><strong>Hasil / sertifikat:</strong> ${t(e.credential)}</p>
      <h4 class="card__label">Dokumentasi</h4><div class="thumbs">${thumbs}</div>
    </article>`;
  }).join(""));
}

export function renderEducation(list) {
  put("educationList", list.map((e) => `<article class="timeline__item card reveal ${e.featured ? "card--feature" : ""}">
      <div class="card__meta"><h3 class="card__title">${t(e.level)}</h3><span class="badge">${t(e.period)}</span></div>
      <p class="card__sub">${t(e.school)}</p>
      ${e.detail ? `<p class="card__text">${t(e.detail)}</p>` : ""}
      ${e.gpa ? `<p class="gpa"><span>${esc(e.gpa)}</span> IPK</p>` : ""}
    </article>`).join(""));
}

export function renderSkills(list) {
  put("skillsGrid", list.map((s) => `<article class="card reveal"><h3 class="card__title">${esc(s.category)}</h3>${chips(s.items)}</article>`).join(""));
}

export function renderCreative(c) {
  put("creativeIntro", esc(c.intro));
  put("creativeGrid", c.items.map((i) => `<article class="creative-item reveal">
      ${img(i.thumb, `${i.type}: ${i.title}`)}
      <div class="creative-item__body"><span class="sticker">${esc(i.type)}</span><h3>${t(i.title)}</h3>
      ${linkBtn(i.link, "Lihat karya", "btn btn--outline", 'target="_blank" rel="noopener"')}</div></article>`).join(""));
}

export function renderCertifications(groups) {
  put("certGroups", Object.entries(groups).filter(([, v]) => v.length).map(([name, items]) => `
    <div class="cert-group"><h3 class="cert-group__title">${esc(name)}</h3>
      <div class="cert-grid">${items.map((c) => `<article class="card reveal">
        <h4 class="card__title">${t(c.name)}</h4>
        <p class="card__sub">${t(c.issuer)} · ${t(c.year)}</p>
        <p class="card__text">${t(c.description)}</p>
        ${isPlaceholder(c.file) ? `<span class="btn btn--outline is-disabled">Sertifikat akan ditambahkan</span>`
          : linkBtn(c.file, "Lihat Sertifikat", "btn btn--outline", 'target="_blank" rel="noopener"')}
      </article>`).join("")}</div></div>`).join(""));
}

export function renderContact(c) {
  put("contactClosing", esc(c.closing));
  const mail = isPlaceholder(c.email);
  const wa = isPlaceholder(c.whatsapp) ? c.whatsapp : `https://wa.me/${String(c.whatsapp).replace(/\D/g, "")}`;
  put("contactActions", `
    ${linkBtn(mail ? c.email : `mailto:${c.email}`, "Kirim Email", "btn btn--primary")}
    ${linkBtn(wa, "WhatsApp", "btn btn--outline", 'target="_blank" rel="noopener"')}
    <button class="btn btn--outline" id="copyEmail" ${mail ? "disabled" : ""} data-email="${esc(c.email)}">Salin email</button>`);
}
