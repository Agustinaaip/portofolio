// pwa.js — service worker, tombol install, indikator offline
import { $ } from "./utils.js";

export function initPWA() {
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", () =>
      navigator.serviceWorker.register("./service-worker.js").catch((e) => console.warn("SW gagal:", e)));
  }

  const btn = $("#installBtn"); let deferred;
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e; btn.hidden = false; });
  btn.addEventListener("click", async () => {
    if (!deferred) return;
    deferred.prompt(); await deferred.userChoice; deferred = null; btn.hidden = true;
  });
  window.addEventListener("appinstalled", () => { btn.hidden = true; });

  const banner = $("#offlineBanner");
  const sync = () => { banner.hidden = navigator.onLine; };
  window.addEventListener("online", sync); window.addEventListener("offline", sync); sync();
}
