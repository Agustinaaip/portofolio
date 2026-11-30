// theme.js — toggle light/dark, simpan di localStorage
import { $ } from "./utils.js";

export function initTheme() {
  const btn = $("#themeToggle"), meta = $('meta[name="theme-color"]');
  const apply = (mode) => {
    document.documentElement.dataset.theme = mode;
    btn.setAttribute("aria-pressed", String(mode === "dark"));
    btn.setAttribute("aria-label", mode === "dark" ? "Ganti ke mode terang" : "Ganti ke mode gelap");
    btn.textContent = mode === "dark" ? "☀" : "☾";
    if (meta) meta.content = mode === "dark" ? "#1A0E12" : "#781F35";
  };
  apply(document.documentElement.dataset.theme || "light");
  btn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    apply(next);
    try { localStorage.setItem("theme", next); } catch { /* storage diblokir: abaikan */ }
  });
}
