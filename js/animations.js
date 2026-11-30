// animations.js — fade-up ringan via Intersection Observer
import { $$ } from "./utils.js";

export function initAnimations() {
  const items = $$(".reveal");
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach((i) => i.classList.add("is-visible")); return;
  }
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  items.forEach((i) => io.observe(i));
}
