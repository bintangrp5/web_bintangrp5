# Bintang.dev — Portfolio Website

Website portofolio pribadi **Bintang Rafli Priatama** yang dibangun dengan **React**, **Vite**, **Three.js**, **GSAP**, dan **Lenis** dalam tema *dark-space glassmorphism* interaktif.

---

## Fitur Utama

- **Interactive 3D ID Card Lanyard (`Lanyard3D.jsx`)**
  - Kartu ID 3D dua sisi dengan holder plastik transparan/gelap, slot lanyard, ring metalik, dan tali tenun datar yang merespons gerakan kursor, dapat ditarik (*drag*), serta diputar 360°.
- **Smooth Scrolling & Reveal Animations**
  - Navigasi halaman mulus menggunakan **Lenis** serta animasi masuk berbasis scroll dengan **GSAP + ScrollTrigger**.
- **Web Audio API Sound Effects (`sfx.js`)**
  - Efek suara klik, perpindahan tab, dan notifikasi sukses yang disintesis langsung via Web Audio API, lengkap dengan tombol mute/unmute di Navbar.
- **About Me & Statistik Ringkas**
  - Profil singkat, riwayat pendidikan (*Education*), pengalaman magang (*Experience*), kartu statistik interaktif, serta modul Spotify Embed (dapat diaktifkan/nonaktifkan melalui `portfolioData.spotify.enabled`).
- **Portfolio Showcase 4 Tab + Halaman Detail (`/project/:slug`)**
  - **Projects:** Kartu proyek dilengkapi tag teknologi dan halaman detail (`/project/:slug`) yang menampilkan deskripsi lengkap, fitur utama, teknologi, serta tautan repositori.
  - **Certificates:** Galeri sertifikat dengan *lightbox modal* dan tombol buka PDF asli untuk sertifikat berformat PDF.
  - **Leadership & Community:** Dokumentasi pengalaman organisasi, kepanitiaan, volunteer, dan *soft skills* terkait.
  - **Tech Stack:** Daftar teknologi utama yang digunakan.
- **Contact & Find Me**
  - Formulir pesan interaktif serta tautan langsung ke **LinkedIn**, **GitHub**, **Instagram**, dan **Gmail**.

---

## Tech Stack

- **Framework & Build Tool:** React 19, Vite 8
- **3D & Animasi:** Three.js, GSAP, Lenis
- **Ikon & Audio:** Lucide React, Web Audio API
- **Linter:** Oxlint

---

## Struktur Direktori

```text
porto_web_bintang/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx                     # Root layout, Lenis, GSAP, & routing /project/:slug
    ├── index.css                   # Global styles & dark-space glassmorphism theme
    ├── main.jsx
    ├── assets/
    │   ├── bintang_nobg_profile.png
    │   ├── lanyard-front.jpg       # Desain sisi depan ID card 3D
    │   ├── lanyard-back.jpg        # Desain sisi belakang ID card 3D
    │   ├── projects/               # Screenshot 7 proyek
    │   └── sertifikat/             # File sertifikat (JPG/PNG & PDF)
    ├── components/
    │   ├── AboutSection.jsx
    │   ├── AmbientBackground.jsx
    │   ├── ContactSection.jsx
    │   ├── Footer.jsx
    │   ├── HeroSection.jsx
    │   ├── Lanyard3D.jsx
    │   ├── Navbar.jsx
    │   ├── PortfolioSection.jsx
    │   ├── ProjectDetail.jsx
    │   ├── SocialIcons.jsx
    │   └── WelcomeScreen.jsx
    ├── data/
    │   └── portfolioData.js        # Sumber data utama (profil, proyek, sertifikat, kontak)
    └── utils/
        ├── sfx.js                  # Synthesizer efek suara Web Audio API
        └── visualAssets.js         # Generator thumbnail SVG fallback
```

---

## Cara Menjalankan Secara Lokal

Pastikan **Node.js** (disarankan v18+) sudah terpasang.

1. **Install dependensi**
   ```bash
   npm install
   ```

2. **Jalankan server development**
   ```bash
   npm run dev
   ```
   Lalu buka URL yang tampil di terminal (umumnya `http://localhost:5173`).

3. **Build untuk produksi**
   ```bash
   npm run build
   ```

4. **Preview hasil build**
   ```bash
   npm run preview
   ```

5. **Cek lint**
   ```bash
   npm run lint
   ```

---

## Kustomisasi Cepat

Sebagian besar konten website diatur secara terpusat di [`src/data/portfolioData.js`](src/data/portfolioData.js):

- **Profil, Pendidikan, Pengalaman, & Sosial Media:** Ubah objek `brand`, `hero`, `about`, `education`, `experience`, dan `socials`.
- **Proyek, Sertifikat, & Leadership:** Tambah atau edit item pada array `projects`, `certificates`, dan `leadership`.
- **Tampilkan / Sembunyikan Kartu Spotify:** Ubah `spotify.enabled` antara `true` atau `false`.
- **Desain ID Card 3D:** Ganti gambar `src/assets/lanyard-front.jpg` dan `src/assets/lanyard-back.jpg` (rasio vertikal `~1 : 1.42`, disarankan `768 × 1088 px` atau `1536 × 2176 px`).

---

## Kontak

- **LinkedIn:** [Bintang Rafli Priatama](https://www.linkedin.com/in/bintangraflipriatama/)
- **GitHub:** [@bintangrp5](https://github.com/bintangrp5/)
- **Instagram:** [@minke.rp](https://www.instagram.com/minke.rp/)
- **Email:** bintangrafli73@gmail.com
