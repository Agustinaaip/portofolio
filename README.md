# Portfolio PWA — Agustina Inka Putri

HTML + CSS + Vanilla JS (ES Modules). Tanpa framework, tanpa build step.

## Menjalankan di komputer
ES Modules tidak jalan dengan klik dua kali. Buka folder ini di VS Code → pasang ekstensi **Live Server** → klik kanan `index.html` → **Open with Live Server**.

## Cara mengedit (cukup 3 hal)
1. **Teks & data** → `js/data.js`. Teks berawalan `[ISI` adalah placeholder (tampil redup).
2. **Foto** → taruh di `assets/images/...` dengan nama file seperti di `data.js` (mis. `assets/images/profile/profile.jpg`). Foto yang belum ada otomatis jadi gambar placeholder.
3. **CV** → ganti `assets/documents/cv.pdf` (nama file tetap). Sertifikat: taruh di `assets/documents/` lalu isi path-nya di `data.js`.

Tambah project baru = tambah satu objek di array `projects` di `data.js`. Tombol filter dibuat otomatis dari `tags`. Seluruh tampilan sudah berbahasa Indonesia; teks tetap di `data.js` dan beberapa label di `js/render.js` & `js/projects.js`.

## Yang perlu dilakukan sebelum deploy
- [ ] Isi semua `[ISI ...]` di `data.js` (email, WA, LinkedIn, GitHub, dll.)
- [ ] Cek ejaan nama kampus (`Syekh-Yusuf`) di `data.js`
- [ ] Ganti foto profil + `cv.pdf`
- [ ] Teks yang saya tulis sebagai draft (About, Problem/Solution ISPA Check) — baca ulang dan sesuaikan
- [ ] Kompres foto (ideal: WebP/JPG, lebar ≤ 1200px)
- [ ] Naikkan `VERSION` di `service-worker.js` (v1 → v2) setiap kali update

## Deploy ke Netlify
1. Buat repository baru di GitHub, lalu upload seluruh isi folder ini (`git init`, `git add .`, `git commit`, `git push`).
2. Netlify → **Add new site → Import an existing project** → pilih GitHub → pilih repository.
3. Build command: **kosongkan**. Publish directory: **`.`** (sudah diatur di `netlify.toml`).
4. Klik **Deploy**. Ubah nama situs di *Site configuration → Change site name*.
5. Uji: buka lewat HTTPS → Chrome DevTools → **Application** → cek *Manifest* & *Service Workers* → jalankan **Lighthouse**. Matikan jaringan (Offline) lalu refresh: halaman utama harus tetap tampil.

## Catatan
- Font masih dimuat dari Google Fonts (disimpan di cache setelah kunjungan pertama). Mau 100% lokal? Unduh font ke `assets/fonts/` dan ganti `<link>` di `index.html` dengan `@font-face`, lalu sesuaikan CSP di `netlify.toml`.
- Jika memakai custom domain, tambahkan `og:image` di `index.html`.

## Kalau halaman tampil tapi kosong
Itu tanda `index.html` dibuka dengan klik dua kali (`file://`). Browser memblokir ES Modules di mode itu. Solusi: pakai Live Server (VS Code), atau jalankan `python -m http.server 8000` di folder ini lalu buka http://localhost:8000.
