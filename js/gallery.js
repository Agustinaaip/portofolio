// gallery.js — lightbox (next/prev, caption, keyboard)
import { esc } from "./utils.js";

const galleries = {};
let dlg, state = { key: null, i: 0 };

export const registerGallery = (key, items) => { galleries[key] = items; };

function show() {
  const item = galleries[state.key][state.i];
  const total = galleries[state.key].length;
  dlg.querySelector("img").src = item.src;
  dlg.querySelector("img").alt = item.caption;
  dlg.querySelector("figcaption").textContent = `${item.caption} (${state.i + 1}/${total})`;
  const single = total < 2;
  dlg.querySelector(".lb-prev").hidden = single;
  dlg.querySelector(".lb-next").hidden = single;
}

function step(d) {
  const n = galleries[state.key].length;
  state.i = (state.i + d + n) % n; show();
}

function build() {
  dlg = document.createElement("dialog");
  dlg.className = "lightbox";
  dlg.setAttribute("aria-label", "Galeri foto");
  dlg.innerHTML = `<button class="lb-btn lb-close" aria-label="Tutup galeri">×</button>
    <button class="lb-btn lb-prev" aria-label="Foto sebelumnya">‹</button>
    <figure><img alt="" /><figcaption></figcaption></figure>
    <button class="lb-btn lb-next" aria-label="Foto berikutnya">›</button>`;
  document.body.append(dlg);
  dlg.querySelector(".lb-close").addEventListener("click", () => dlg.close());
  dlg.querySelector(".lb-prev").addEventListener("click", () => step(-1));
  dlg.querySelector(".lb-next").addEventListener("click", () => step(1));
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
  dlg.querySelector("img").addEventListener("error", (e) => {
    if (!e.target.dataset.fb) { e.target.dataset.fb = 1; e.target.src = "./assets/images/placeholder.svg"; }
  });
}

export function openGallery(key, index = 0) {
  if (!galleries[key]?.length) return;
  if (!dlg) build();
  state = { key, i: index }; show(); dlg.showModal();
}

export function initGallery() {
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-gallery]");
    if (b) openGallery(b.dataset.gallery, Number(b.dataset.index) || 0);
  });
}
