// utils.js — fungsi kecil yang dipakai banyak modul
export const PLACEHOLDER_IMG = "./assets/images/placeholder.svg";
export const $ = (s, scope = document) => scope.querySelector(s);
export const $$ = (s, scope = document) => [...scope.querySelectorAll(s)];
export const getByPath = (obj, path) => path.split(".").reduce((c, k) => c?.[k], obj);

export const isPlaceholder = (v) => typeof v === "string" && /^\[ISI/i.test(v.trim());
export const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Teks biasa; kalau placeholder → tampil redup
export const t = (v) => (isPlaceholder(v) ? `<span class="ph">${esc(v)}</span>` : esc(v));

export const img = (src, alt, cls = "") =>
  `<img class="${cls}" src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async" />`;

// Tombol link; kalau link masih placeholder → tombol nonaktif (bukan link rusak)
export const linkBtn = (href, label, cls = "btn btn--outline", extra = "") =>
  isPlaceholder(href) || !href
    ? `<span class="${cls} is-disabled" title="Isi link di data.js">${esc(label)}</span>`
    : `<a class="${cls}" href="${esc(href)}" ${extra}>${esc(label)}</a>`;

export async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch {
    const ta = document.createElement("textarea");
    ta.value = text; document.body.append(ta); ta.select();
    const ok = document.execCommand("copy"); ta.remove(); return ok;
  }
}

export function toast(msg) {
  let el = $("#toast");
  if (!el) { el = document.createElement("div"); el.id = "toast"; el.className = "toast"; el.setAttribute("role", "status"); document.body.append(el); }
  el.textContent = msg; el.classList.add("is-show");
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("is-show"), 2200);
}
