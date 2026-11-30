// navigation.js — hamburger, scroll spy, navbar saat scroll, back to top
import { $, $$ } from "./utils.js";

export function initNavigation() {
  const header = $(".site-header"), menu = $("#navMenu"), toggle = $("#navToggle"), top = $("#backToTop");
  const links = $$(".nav__link");

  const close = () => { menu.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); };
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.forEach((l) => l.addEventListener("click", close));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
    top.classList.toggle("is-show", window.scrollY > 600);
  };
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
  top.addEventListener("click", () => window.scrollTo({ top: 0 }));

  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((l) => {
        const active = l.getAttribute("href") === `#${en.target.id}`;
        l.classList.toggle("is-active", active);
        active ? l.setAttribute("aria-current", "true") : l.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  links.forEach((l) => { const s = $(l.getAttribute("href")); if (s) spy.observe(s); });
}
