// Jalan SEBELUM halaman tampil agar tidak "berkedip" saat dark mode.
(function () {
  try {
    var t = localStorage.getItem("theme");
    if (!t) t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.dataset.theme = t;
  } catch (e) {}
  document.documentElement.classList.add("js");
})();

// Penjaga: kalau main.js (ES Module) gagal jalan, tampilkan petunjuk — biasanya karena
// index.html dibuka dengan klik dua kali (file://), padahal harus lewat server lokal.
window.addEventListener("load", function () {
  setTimeout(function () {
    if (window.__appReady) return;
    var b = document.createElement("div");
    b.setAttribute("role", "alert");
    b.style.cssText = "position:fixed;inset:auto 0 0 0;z-index:9999;padding:14px 18px;background:#481522;color:#FAF7F2;font:15px/1.5 system-ui,sans-serif;text-align:center";
    b.textContent = location.protocol === "file:"
      ? "Konten belum tampil karena file dibuka langsung (file://). Jalankan lewat Live Server di VS Code (klik kanan index.html → Open with Live Server)."
      : "Konten gagal dimuat. Buka Console (F12) untuk melihat pesan error.";
    document.body.appendChild(b);
  }, 1200);
});
