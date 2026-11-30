// main.js — pintu masuk: menyatukan data dan semua modul
import { siteData as d } from "./data.js";
import { $, $$, getByPath, copyText, toast, PLACEHOLDER_IMG } from "./utils.js";
import { renderHero, renderAbout, renderExperience, renderEducation, renderSkills, renderCreative, renderCertifications, renderContact } from "./render.js";
import { initProjects } from "./projects.js";
import { initNavigation } from "./navigation.js";
import { initTheme } from "./theme.js";
import { initGallery } from "./gallery.js";
import { initAnimations } from "./animations.js";
import { initPWA } from "./pwa.js";

function bindText() {
  $$("[data-bind]").forEach((el) => {
    const v = getByPath(d, el.dataset.bind);
    if (v === undefined) return console.warn(`data-bind tidak ditemukan: ${el.dataset.bind}`);
    el.textContent = v;
  });
}

// Gambar yang belum ada → otomatis pakai placeholder
document.addEventListener("error", (e) => {
  const el = e.target;
  if (el.tagName === "IMG" && !el.dataset.fb) { el.dataset.fb = "1"; el.src = PLACEHOLDER_IMG; }
}, true);

function init() {
  bindText();
  renderHero(d); renderAbout(d); renderExperience(d.experience); renderEducation(d.education);
  initProjects(d.projects); renderSkills(d.skills); renderCreative(d.creative);
  renderCertifications(d.certifications); renderContact(d.contact);

  $("#year").textContent = new Date().getFullYear();
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("#copyEmail"); if (!b || b.disabled) return;
    toast((await copyText(b.dataset.email)) ? "Email disalin" : "Gagal menyalin — silakan salin manual");
  });

  initTheme(); initNavigation(); initGallery(); initAnimations(); initPWA();
}
init();
window.__appReady = true;
