// ==========================================================
// data.js — SATU-SATUNYA file yang perlu kamu edit untuk isi konten.
// Teks berawalan "[ISI" = placeholder (tampil redup di website).
// Foto: taruh file di assets/images/... lalu samakan nama file di sini.
// Foto yang belum ada otomatis diganti gambar placeholder.
// ==========================================================
const PH = "./assets/documents/transkrip.jpeg";

export const siteData = {
  profile: {
    fullName: "Agustina Inka Putri",
    initials: "AIP",
    greeting: "Halo, saya",
    title: "Lulusan Teknik Informatika | Calon Profesional IT",
    tagline: "Membangun pengalaman digital lewat teknologi dan kreativitas.",
    photo: "./assets/images/profile/profile.jpg",
    cv: "./assets/documents/cv.pdf",
    degree: "Sarjana Teknik Informatika",
    university: "Universitas Islam Syekh-Yusuf Tangerang", // ← cek ejaan resmi
    gpa: "3.83",
  },

  about: {
    summary: [
      "Lulusan Teknik Informatika dengan IPK 3.83 yang tertarik pada pengembangan perangkat lunak, data, dan teknologi. Saya telah mengikuti program pelatihan teknologi dan mengerjakan proyek berbasis web serta machine learning, termasuk Progressive Web App untuk tugas akhir saya.",
      "Melalui magang di dinas pendidikan pemerintah daerah, saya mendapat pengalaman langsung di bidang administrasi, pengarsipan dokumen, dan pengelolaan data. Di luar coding, saya menyukai desain grafis dan video editing, dan senang membawa sentuhan kreatif ke pekerjaan teknis.",
    ],
    highlights: [
      { value: "S1", label: "Teknik Informatika" },
      { value: "3.83", label: "IPK" },
      { value: "Web", label: "Pengembangan Web" },
      { value: "ML", label: "Machine Learning" },
      { value: "Data", label: "Pengelolaan Data" },
      { value: "Kreatif", label: "Media Kreatif" },
    ],
  },

  contact: {
    email: "agustinaofficiall@gmail.com",
    whatsapp: "6285697192302",
    linkedin: "www.linkedin.com/in/agustinaofficiall",
    github: "https://github.com/Agustinaaip",
    instagram: "https://www.instagram.com/_gstnput/",
    closing:
      "Punya proyek atau peluang yang ingin didiskusikan? Saya senang berkenalan.",
  },

  experience: [
    {
      id: "coding-camp",
      org: "Coding Camp by DBS Foundation",
      role: "Frontend-Backend Dev",
      period: "Februari 2025 - Juni 2025",
      field: "Pengembangan Web",
      description:
        "Mengikuti program pelatihan teknologi yang diselenggarakan oleh DBS Foundation dengan fokus pada pengembangan keterampilan teknis di bidang web development serta pengembangan soft skills untuk mempersiapkan diri menghadapi dunia kerja profesional.",
      responsibilities: [
        "Mempelajari dasar-dasar pengembangan web menggunakan HTML, CSS, dan JavaScript.",
        "Mengikuti pembelajaran terstruktur serta mengerjakan latihan dan tugas pemrograman.",
        "Menerapkan materi pembelajaran melalui praktik dan pengerjaan proyek.",
        "Mengikuti pelatihan pengembangan soft skills untuk meningkatkan kemampuan komunikasi dan profesionalisme.",
        "Mengembangkan kemampuan kerja sama tim, manajemen waktu, dan pemecahan masalah.",
        "Meningkatkan kemampuan berpikir kritis, adaptabilitas, serta kesiapan menghadapi lingkungan kerja.",
      ],
      skills: ["Pengembangan Web"],
      credential: "94,24",
      gallery: [
        {
          src: "./assets/images/experience/coding-camp-1.png",
          caption: "Belajar Soft Skill",
        },
        {
          src: "./assets/images/experience/coding-camp-2.png",
          caption: "Belajar FeBe",
        },
      ],
    },
    {
      id: "kkn",
      org: "Kuliah Kerja Kemasyarakatan (KKK)",
      role: "Koordinator Divisi Gender",
      period: "5 Agustus 2025 - 5 September 2025",
      field: "Gunung Kaler, Kab. Tangerang",
      description:
        "Berpartisipasi dalam kegiatan Kuliah Kerja Nyata (KKN) sebagai Koordinator Divisi Gender dengan fokus pada peningkatan kesadaran masyarakat mengenai kesetaraan gender. Selain menjalankan program kerja divisi, turut berkontribusi dalam pelaksanaan program kerja utama serta membantu berbagai kegiatan dari divisi lainnya.",
      responsibilities: [
        "Mengoordinasikan anggota Divisi Gender dalam merencanakan dan melaksanakan program kerja.",
        "Menyusun dan menjalankan kegiatan yang berfokus pada edukasi serta peningkatan kesadaran mengenai kesetaraan gender.",
        "Berkolaborasi dengan anggota tim dalam mempersiapkan dan melaksanakan kegiatan divisi.",
        "Membantu pelaksanaan program kerja dari divisi lain sesuai kebutuhan kegiatan.",
        "Berpartisipasi aktif dalam perencanaan dan pelaksanaan program kerja utama KKN.",
        "Menjalin koordinasi dan komunikasi dengan anggota tim serta masyarakat selama kegiatan berlangsung.",
      ],
      skills: [
        "Kepemimpinan · Koordinasi Tim · Komunikasi · Kerja Sama Tim · Manajemen Kegiatan · Pemecahan Masalah · Adaptabilitas",
      ],
      credential: "89",
      gallery: [
        {
          src: "./assets/images/experience/kkn-1.jpg",
          caption: "",
        },
        {
          src: "./assets/images/experience/kkn-2.jpg",
          caption: "",
        },
        {
          src: "./assets/images/experience/kkn-3.jpg",
          caption: "",
        },
        {
          src: "./assets/images/experience/kkn-4.jpg",
          caption: "",
        },
      ],
    },
    {
      id: "internship",
      org: "Dinas Pendidikan Pemerintah Daerah Tigaraksa",
      role: "Peserta Magang",
      period: "20 Oktober 2025 – 16 Januari 2026",
      field: "Magang",
      description:
        "Laporan magang: “Digitalisasi dan Optimalisasi Pengelolaan Data Surat Masuk dan Keluar”.",
      responsibilities: [
        "Mengelola data surat masuk dan keluar menggunakan Microsoft Excel.",
        "Melakukan pengarsipan dan scanning dokumen.",
        "Mengelola surat pelayanan dan disposisi.",
        "Menginput data menggunakan sistem Simangpepen.",
        "Membantu pengolahan dokumen administrasi.",
        "Membantu pengelolaan data dan laporan.",
      ],
      skills: [
        "Microsoft Excel",
        "Pengelolaan Data",
        "Pengarsipan Dokumen",
        "Administrasi",
      ],
      credential: "89,6",
      gallery: [
        {
          src: "./assets/images/experience/internship-1.jpeg",
          caption: "",
        },
        {
          src: "./assets/images/experience/internship-2.jpeg",
          caption: "",
        },
      ],
    },
  ],

  education: [
    {
      level: "S1 — Teknik Informatika",
      school: "Universitas Islam Syekh-Yusuf Tangerang",
      detail: "Sarjana (S1)",
      period: "2022 - 2026",
      gpa: "3.83",
      featured: true,
    },
    {
      level: "SMA",
      school: "SMA Negeri 10 Tangerang",
      detail: "Jurusan: IPS",
      period: "2019 - 2022",
    },
    {
      level: "SMP",
      school: "MTs Negeri 1 Tangerang",
      detail: "",
      period: "2016 - 2019",
    },
  ],

  // Tambah proyek baru = tambah satu objek di array ini.
  // tags dipakai untuk tombol filter (Pengembangan Web, Progressive Web App, Machine Learning, Desain UI/UX, Proyek Kreatif).

  projects: [
    {
      id: "gejalaku",
      name: "GEJALAKU",
      category: "Aplikasi Web / Teknologi Kesehatan",
      tags: ["Web Development", "Machine Learning", "Progressive Web App"],

      thumb: "./assets/images/projects/gejalaku-1.png",

      description:
        "GEJALAKU adalah aplikasi berbasis Progressive Web App (PWA) yang dikembangkan untuk membantu pengguna mengenali kemungkinan penyakit berdasarkan gejala yang dialami menggunakan algoritma Random Forest.",

      goal: "Mengembangkan platform digital yang dapat membantu pengguna memperoleh informasi awal mengenai kemungkinan penyakit berdasarkan gejala yang dialami secara praktis dan mudah diakses.",

      features: [
        "Input gejala kesehatan yang dialami pengguna",
        "Prediksi kemungkinan penyakit menggunakan algoritma Random Forest",
        "Menampilkan hasil prediksi berdasarkan gejala yang dipilih",
        "Akses aplikasi melalui teknologi Progressive Web App (PWA)",
      ],

      tech: [
        "HTML",
        "CSS",
        "JavaScript",
        "Progressive Web App (PWA)",
        "Random Forest",
        "Git",
        "GitHub",
      ],

      role: "Berperan dalam pengembangan frontend, integrasi aplikasi dengan backend, serta melakukan testing dan debugging untuk memastikan fitur aplikasi berjalan dengan baik.",

      status:
        "Completed — Team Capstone Project (Coding Camp by DBS Foundation)",

      screenshots: [
        {
          src: "./assets/images/projects/gejalaku-2.png",
          caption: "GEJALAKU — tangkapan layar",
        },
      ],

      github: "https://github.com/Agustinaaip/gejalaku-app",
    },

    {
      id: "ispa-check",
      name: "ISPA Check",
      category: "Progressive Web App / Machine Learning",
      tags: ["Progressive Web App", "Machine Learning", "Web Development"],

      thumb: "./assets/images/projects/ispa-check-1.png",

      description:
        "ISPA Check merupakan aplikasi Progressive Web App (PWA) untuk melakukan skrining awal kemungkinan penyakit berdasarkan gejala yang dialami pengguna dengan menerapkan algoritma Random Forest. Proyek ini dikembangkan sebagai tugas akhir (skripsi) untuk menyelesaikan studi S1 Teknik Informatika.",

      problem:
        "Kurangnya akses terhadap informasi awal yang dapat membantu masyarakat mengenali kemungkinan penyakit berdasarkan gejala yang dialami, sehingga diperlukan aplikasi yang dapat memberikan informasi dan gambaran awal secara praktis.",

      solution:
        "Mengembangkan aplikasi berbasis PWA yang memungkinkan pengguna memasukkan gejala kesehatan, kemudian memperoleh hasil prediksi kemungkinan penyakit menggunakan algoritma Random Forest, disertai informasi penyakit, pertolongan pertama, serta rekomendasi tindak lanjut.",

      implementation:
        "Mengembangkan dan melatih model klasifikasi Random Forest menggunakan Python dan Scikit-learn. Model diintegrasikan dengan aplikasi web yang dibangun menggunakan HTML, CSS, dan JavaScript. MySQL digunakan untuk mengelola data riwayat pemeriksaan pengguna.",

      features: [
        "Input gejala berdasarkan kondisi pengguna",
        "Prediksi kemungkinan penyakit menggunakan Random Forest",
        "Menampilkan hasil prediksi beserta persentase hasil model",
        "Informasi mengenai penyakit yang diprediksi",
        "Informasi pertolongan pertama",
        "Riwayat pemeriksaan pengguna",
        "Rekomendasi tindak lanjut dan bantuan medis",
      ],

      tech: [
        "HTML",
        "CSS",
        "JavaScript",
        "Python",
        "Scikit-learn",
        "Random Forest",
        "MySQL",
        "Progressive Web App (PWA)",
      ],

      role: "Full-stack Developer & Machine Learning Developer. Bertanggung jawab atas keseluruhan proses pengembangan aplikasi, mulai dari analisis kebutuhan, pengolahan dataset, pengembangan dan evaluasi model Random Forest, pembuatan antarmuka, integrasi frontend dan backend, hingga pengujian aplikasi.",

      status: "Completed — Undergraduate Thesis Project",

      disclaimer:
        "ISPA Check merupakan alat skrining awal untuk membantu mengenali kemungkinan penyakit berdasarkan gejala, bukan sebagai pengganti diagnosis atau konsultasi dengan tenaga medis.",

      screenshots: [
        {
          src: "./assets/images/projects/ispa-check-1.png",
          caption: "ISPA Check — tangkapan layar",
        },
      ],

      github: "",
    },
  ],

  skills: [
    {
      category: "Keahlian Teknis",
      items: [
        "HTML",
        "CSS",
        "JavaScript",
        "Python",
        "MySQL",
        "Progressive Web App",
        "Machine Learning",
        "Random Forest",
        "Scikit-learn",
        "Microsoft Excel",
      ],
    },
    {
      category: "Keahlian Kreatif",
      items: [
        "Video Editing",
        "Desain Grafis",
        "Pembuatan Konten",
        "Visual Storytelling",
        "Dasar Branding",
      ],
    },
    {
      category: "Perangkat & Aplikasi",
      items: [
        "Visual Studio Code",
        "Git & GitHub",
        "Google Colab",
        "CapCut",
        "Canva",
        "Figma",
      ],
    },
  ],

  creative: {
    intro:
      "Di luar kode: video editing, desain grafis, dan video game content creator.",
    items: [
      {
        title: "Freelance Video Tugas",
        type: "Video Editing",
        thumb: "./assets/images/creative/creative-1.png",
        link: "",
      },
      {
        title: "Logo Maker",
        type: "Desain Grafis",
        thumb: "./assets/images/creative/creative-2.png",
        link: "",
      },
      {
        title: "Konten Tiktok",
        type: "Konten Video Pendek",
        thumb: "./assets/images/creative/creative-3.jpeg",
        link: "./assets/images/creative/videos-3.mp4",
      },
    ],
  },

  certifications: {
    "Pelatihan Profesional": [
      {
        name: "Coding Camp by DBS Foundation",
        issuer: "DBS Foundation",
        year: "2025",
        description: "Program pelatihan Pengembangan Web.",
        file: "./assets/documents/cert-dbs.pdf",
      },
    ],
    "Sertifikasi Teknis": [
      {
        name: "Junior Programmer (Programmer Junior)",
        issuer: "BNSP",
        year: "2026",
        description:
          "Sertifikasi kompetensi profesi di bidang pemrograman. No. 62019 2514 0001026 2026",
        file: "./assets/documents/cert-bnsp.jpeg",
      },
    ],
    "Pencapaian Akademik": [
      {
        name: "IPK 3.83 — Teknik Informatika",
        issuer: "Universitas Islam Syekh-Yusuf Tangerang",
        year: "2026",
        description: "Lulus sarjana dengan IPK 3.83.",
        file: PH,
      },
      {
        name: "ELTSA — Tes Kemampuan Bahasa Inggris (setara TOEFL)",
        issuer: "Star Academy, Universitas Islam Syekh-Yusuf Tangerang",
        year: "2026",
        description:
          "Tes kemampuan bahasa Inggris yang diselenggarakan melalui kampus. Skor: 367.",
        file: "./assets/documents/cert-eltsa.jpeg",
      },
    ],
  },
};
