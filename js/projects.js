// projects.js — kartu project, filter kategori, modal detail
import { $, $$, esc, t, img, linkBtn } from "./utils.js";
import { registerGallery } from "./gallery.js";

let modal;
const chips = (a) => `<ul class="chips">${a.map((x) => `<li class="chip">${t(x)}</li>`).join("")}</ul>`;

function detail(p) {
  const row = (label, v) => (v ? `<h4 class="card__label">${label}</h4><p class="card__text">${t(v)}</p>` : "");
  return `<div class="modal__body">
    <p class="card__sub">${esc(p.category)}</p>
    <h3 class="card__title modal__title">${esc(p.name)}</h3>
    <p class="card__text">${t(p.description)}</p>
    ${p.disclaimer ? `<p class="notice">${esc(p.disclaimer)}</p>` : ""}
    ${row("Tujuan", p.goal)}${row("Rumusan masalah", p.problem)}${row("Solusi", p.solution)}${row("Implementasi teknis", p.implementation)}
    <h4 class="card__label">Fitur utama</h4><ul class="list">${p.features.map((f) => `<li>${t(f)}</li>`).join("")}</ul>
    <h4 class="card__label">Teknologi</h4>${chips(p.tech)}
    ${row("Peran saya", p.role)}${row("Status", p.status)}
    <h4 class="card__label">Tangkapan layar</h4>
    <div class="thumbs">${p.screenshots.map((s, i) => `<button class="thumb" data-gallery="proj-${p.id}" data-index="${i}" aria-label="Buka tangkapan layar: ${esc(s.caption)}">${img(s.src, s.caption)}</button>`).join("")}</div>
    <div class="modal__actions">${linkBtn(p.github, "GitHub", "btn btn--outline", 'target="_blank" rel="noopener"')}${linkBtn(p.demo, "Demo langsung", "btn btn--primary", 'target="_blank" rel="noopener"')}</div>
  </div>`;
}

function openModal(p) {
  if (!modal) {
    modal = document.createElement("dialog");
    modal.className = "modal"; modal.setAttribute("aria-label", "Detail proyek");
    modal.addEventListener("click", (e) => { if (e.target === modal || e.target.closest(".modal__close")) modal.close(); });
    document.body.append(modal);
  }
  modal.innerHTML = `<button class="icon-btn modal__close" aria-label="Tutup detail">×</button>${detail(p)}`;
  modal.showModal();
}

export function initProjects(projects) {
  const tags = ["Semua", ...new Set(projects.flatMap((p) => p.tags))];
  projects.forEach((p) => registerGallery(`proj-${p.id}`, p.screenshots));

  $("#projectFilters").innerHTML = tags.map((tag, i) =>
    `<button class="filter" data-filter="${esc(tag)}" aria-pressed="${i === 0}">${esc(tag)}</button>`).join("");

  $("#projectGrid").innerHTML = projects.map((p) => `<article class="card project reveal" data-tags="${esc(p.tags.join("|"))}">
      ${img(p.thumb, `Tangkapan layar ${p.name}`, "project__img")}
      <div class="project__body">
        <span class="badge">${esc(p.category)}</span>
        <h3 class="card__title">${esc(p.name)}</h3>
        <p class="card__text">${t(p.description)}</p>
        ${chips(p.tech.slice(0, 4))}
        <button class="btn btn--primary" data-project="${esc(p.id)}">Lihat detail</button>
      </div></article>`).join("");

  $("#projectFilters").addEventListener("click", (e) => {
    const b = e.target.closest(".filter"); if (!b) return;
    $$(".filter").forEach((f) => f.setAttribute("aria-pressed", f === b));
    $$(".project").forEach((card) => {
      const show = b.dataset.filter === "Semua" || card.dataset.tags.split("|").includes(b.dataset.filter);
      card.classList.toggle("is-hidden", !show);
      if (show) { card.classList.remove("is-entering"); void card.offsetWidth; card.classList.add("is-entering"); }
    });
  });

  $("#projectGrid").addEventListener("click", (e) => {
    const b = e.target.closest("[data-project]"); if (!b) return;
    openModal(projects.find((p) => p.id === b.dataset.project));
  });
}
