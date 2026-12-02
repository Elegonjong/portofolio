// ─── Bilingual text helper ───────────────────────────────────────────────────
// Every user-facing string is stored as { id: '...', en: '...' }.
// Components call  t(obj)  to pick the right language.
// ─────────────────────────────────────────────────────────────────────────────

// ─── Centralized Contact & Social Configuration ──────────────────────────────
// Perbarui nomor WhatsApp atau URL profil Anda di objek ini agar otomatis
// terhubung ke tombol WhatsApp, Instagram, LinkedIn, GitHub, dan Email.
// ─────────────────────────────────────────────────────────────────────────────
export const contactConfig = {
  email: 'faisalramadhan.work@gmail.com',
  whatsappNumber: '087876149868',
  whatsappPrefill: {
    id: 'Halo Faisal, saya ingin berdiskusi mengenai proyek atau peluang kerja sama.',
    en: 'Hi Faisal, I would like to discuss a project or collaboration opportunity.'
  },
  instagramUrl: 'https://www.instagram.com/faisa1_rm?jplx=eWg1NW5vb2FxdHdm',
  instagramHandle: '@faisa1_rm',
  linkedinUrl: 'https://www.linkedin.com/in/faisal-ramadhan21?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  linkedinHandle: 'in/faisalramadhan',
  githubUrl: 'https://github.com/faisalramadhan',
  githubHandle: 'github.com/faisalramadhan'
};

export function buildWhatsAppUrl(language = 'id') {
  const digits = String(contactConfig.whatsappNumber || '').replace(/\D/g, '');
  if (!digits) return '';
  const text = encodeURIComponent(
    contactConfig.whatsappPrefill[language] || contactConfig.whatsappPrefill.id
  );
  return `https://wa.me/${digits}?text=${text}`;
}

export const profileData = {
  name: 'Faisal Ramadhan',
  shortName: 'Faisal',
  role: 'Web Developer',
  education: 'Informatics Student',
  gpa: '3.71 / 4.00',
  avatarUrl: '/images/profile.jpg',
  description: {
    id: 'Saya adalah mahasiswa Informatika yang memiliki ketertarikan dalam pengembangan aplikasi web, khususnya backend development.',
    en: 'I am an Informatics student with a strong interest in web application development, especially backend development.'
  },
  extendedBio: [
    {
      id: 'Selama kuliah di jurusan Informatika dan mengerjakan berbagai proyek web, saya banyak berfokus pada bagaimana sebuah sistem bekerja di balik layar — mulai dari merancang struktur database MySQL, menulis logic server dengan PHP, Laravel, maupun Python, hingga memastikan alur data ke sisi pengguna berjalan lancar.',
      en: 'Throughout my studies in Informatics and working on various web projects, I have focused on how systems work behind the scenes — from designing MySQL database structures, writing server logic with PHP, Laravel, and Python, to ensuring smooth data flow to the user side.'
    },
    {
      id: 'Saat menjalani magang sebagai Fullstack Developer di PT Winnicode Garuda Teknologi, saya terbiasa menangani sisi backend sekaligus frontend menggunakan JavaScript dan React agar fitur yang dibangun bisa langsung dipakai dengan nyaman oleh pengguna.',
      en: 'During my internship as a Fullstack Developer at PT Winnicode Garuda Teknologi, I gained experience handling both backend and frontend using JavaScript and React, ensuring features could be used comfortably by end users.'
    }
  ],
  location: 'Indonesia',
  email: contactConfig.email,
  availability: {
    id: 'Terbuka untuk peluang kerja, magang, atau proyek web',
    en: 'Open for job opportunities, internships, or web projects'
  },
  socials: [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      handle: contactConfig.whatsappNumber
        ? `+${contactConfig.whatsappNumber.replace(/\D/g, '')}`
        : { id: 'Chat via WhatsApp', en: 'Chat on WhatsApp' },
      url: contactConfig.whatsappNumber
        ? `https://wa.me/${contactConfig.whatsappNumber.replace(/\D/g, '')}`
        : ''
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: contactConfig.instagramHandle,
      url: contactConfig.instagramUrl
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: contactConfig.linkedinHandle,
      url: contactConfig.linkedinUrl
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: contactConfig.githubHandle,
      url: contactConfig.githubUrl
    },
    {
      id: 'email',
      label: 'Email',
      handle: contactConfig.email,
      url: `mailto:${contactConfig.email}`
    }
  ],
  stats: [
    {
      value: 'Fullstack',
      label: { id: 'Pengalaman Magang', en: 'Internship' },
      detail: 'PT Winnicode Garuda Teknologi'
    },
    {
      value: 'Backend',
      label: { id: 'Fokus Utama', en: 'Main Focus' },
      detail: 'PHP, Laravel, Python, MySQL'
    },
    {
      value: 'Informatics',
      label: { id: 'Latar Pendidikan', en: 'Education' },
      detail: { id: 'Mahasiswa Aktif • IPK 3.71 / 4.00', en: 'Active Student • GPA 3.71 / 4.00' }
    }
  ]
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' }
];

export const engineeringPillars = [
  {
    id: 'backend',
    title: 'Backend Development',
    description: {
      id: 'Membangun REST API, autentikasi pengguna, validasi input, dan business logic menggunakan PHP, Laravel, atau Python.',
      en: 'Building REST APIs, user authentication, input validation, and business logic using PHP, Laravel, or Python.'
    },
    tags: ['PHP', 'Laravel', 'Python']
  },
  {
    id: 'database',
    title: 'Database & Query MySQL',
    description: {
      id: 'Merancang struktur tabel dan relasi data yang efisien, menjaga konsistensi transaksi, serta mengoptimalkan query.',
      en: 'Designing efficient table structures and data relations, maintaining transaction consistency, and optimizing queries.'
    },
    tags: ['MySQL', 'ERD', 'Eloquent ORM']
  },
  {
    id: 'frontend',
    title: 'Frontend Integration',
    description: {
      id: 'Menyusun tampilan web yang responsif dan menghubungkan data API ke antarmuka menggunakan HTML, CSS, JavaScript, dan React.',
      en: 'Building responsive web interfaces and connecting API data to the UI using HTML, CSS, JavaScript, and React.'
    },
    tags: ['React', 'JavaScript', 'HTML & CSS']
  }
];

// ─── Skills (grouped by category, logo/icon tiles only) ─────────────────────
export const skillsData = [
  {
    category: { id: 'Web & Application Development', en: 'Web & Application Development' },
    items: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Laravel', 'React', 'Python', 'Bootstrap']
  },
  {
    category: { id: 'Database', en: 'Database' },
    items: ['MySQL', 'SQL', 'Database Design', 'CRUD', 'Database Management']
  },
  {
    category: { id: 'IT Support & Hardware', en: 'IT Support & Hardware' },
    items: [
      'IT Support',
      'Troubleshooting Hardware & Software',
      'RAM Replacement/Upgrade',
      'Computer Imaging',
      'Computer Staging',
      'Windows Installation',
      'PC Setup & Configuration'
    ]
  },
  {
    category: { id: 'Network & CCTV', en: 'Network & CCTV' },
    items: ['CCTV Configuration', 'NVR Configuration', 'HDD Installation', 'CCTV Storage Configuration', 'Basic Networking']
  },
  {
    category: { id: 'IT Operations & Asset Management', en: 'IT Operations & Asset Management' },
    items: ['Ivanti', 'PC & Monitor Inventory', 'IT Asset Management']
  },
  {
    category: { id: 'Software Engineering', en: 'Software Engineering' },
    items: ['System Analysis', 'UML', 'ERD', 'DFD', 'Software Testing', 'Git', 'GitHub']
  },
  {
    category: { id: 'Tools', en: 'Tools' },
    items: ['Visual Studio Code', 'XAMPP', 'Figma', 'Microsoft Office']
  }
];

// ─── Projects ────────────────────────────────────────────────────────────────
export const projectsData = [
  {
    id: 'portal-berita',
    title: 'Portal Berita',
    category: 'Web Development',
    year: '2025',
    badge: null,
    shortDesc: {
      id: 'Aplikasi portal berita berbasis web yang dikerjakan selama program magang di PT Winnicode Garuda Teknologi, berfokus pada pengembangan fitur website, frontend, backend, dan pengelolaan data berita.',
      en: 'A web-based news portal application developed during the internship program at PT Winnicode Garuda Teknologi, focusing on website features, frontend, backend, and news data management.'
    },
    fullDesc: {
      id: 'Proyek pengembangan aplikasi portal berita berbasis web selama program magang di PT Winnicode Garuda Teknologi. Berfokus pada pengembangan fitur website, frontend, backend, dan pengelolaan data berita.',
      en: 'A news portal web application developed during the internship program at PT Winnicode Garuda Teknologi. Focused on website feature development, frontend, backend, and news data management.'
    },
    techStack: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    highlights: {
      id: [
        'Pengembangan fitur frontend dan backend portal berita',
        'Implementasi CRUD untuk manajemen konten berita',
        'Integrasi database untuk penyimpanan dan pengelolaan data',
        'Pengujian aplikasi dan perbaikan bug'
      ],
      en: [
        'Frontend and backend development of the news portal',
        'CRUD implementation for news content management',
        'Database integration for data storage and management',
        'Application testing and bug fixing'
      ]
    },
    metrics: [
      { label: 'Stack', value: 'Laravel' },
      { label: 'Database', value: 'MySQL' },
      { label: { id: 'Tipe', en: 'Type' }, value: 'Fullstack' }
    ],
    repoUrl: '#',
    demoUrl: '#'
  },
  {
    id: 'literasiid',
    title: 'LiterasiID',
    category: {
      id: 'Web Application — Skripsi / Tugas Akhir',
      en: 'Web Application — Final Thesis'
    },
    year: '2025',
    badge: { id: 'Skripsi', en: 'Skripsi (Thesis)' },
    shortDesc: {
      id: 'Aplikasi pembelajaran dan evaluasi literasi untuk siswa sekolah dasar kelas 2 dan 3, dilengkapi latihan, ujian literasi, serta dashboard pemantauan hasil belajar.',
      en: 'A literacy learning and evaluation application for 2nd and 3rd grade elementary students, featuring exercises, literacy tests, and a learning outcome monitoring dashboard.'
    },
    fullDesc: {
      id: 'LiterasiID merupakan aplikasi pembelajaran dan evaluasi literasi untuk siswa sekolah dasar, khususnya kelas 2 dan 3. Dirancang untuk membantu mengukur dan meningkatkan pemahaman siswa terhadap bacaan melalui latihan dan ujian literasi, serta menyediakan dashboard untuk pengelolaan dan pemantauan hasil siswa.',
      en: 'LiterasiID is a literacy learning and evaluation application for elementary school students, specifically grades 2 and 3. Designed to help measure and improve students\' reading comprehension through exercises and literacy tests, with a dashboard for managing and monitoring student outcomes.'
    },
    techStack: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
    highlights: {
      id: [
        'Fitur latihan dan ujian literasi untuk siswa SD kelas 2 dan 3',
        'Dashboard admin untuk pengelolaan soal dan pemantauan hasil siswa',
        'Sistem evaluasi otomatis dengan rekapitulasi nilai',
        'Antarmuka ramah anak dan mudah digunakan'
      ],
      en: [
        'Literacy exercises and tests for 2nd and 3rd grade students',
        'Admin dashboard for question management and student outcome monitoring',
        'Automatic evaluation system with grade summary',
        'Child-friendly and easy-to-use interface'
      ]
    },
    metrics: [
      { label: 'Stack', value: 'Laravel' },
      { label: 'Database', value: 'MySQL' },
      { label: { id: 'Kategori', en: 'Category' }, value: { id: 'Tugas Akhir', en: 'Thesis' } }
    ],
    repoUrl: '#',
    demoUrl: '#'
  },
  {
    id: 'cinema-ticket-uiux',
    title: 'Cinema Ticket Booking UI/UX',
    category: 'UI/UX Design — Figma',
    year: '2024',
    badge: null,
    shortDesc: {
      id: 'Perancangan antarmuka aplikasi pemesanan tiket bioskop menggunakan Figma, mencakup desain tampilan, alur pemesanan, dan pengalaman pengguna.',
      en: 'UI/UX design of a cinema ticket booking app using Figma, covering visual design, booking flow, and user experience.'
    },
    fullDesc: {
      id: 'Perancangan antarmuka aplikasi pemesanan tiket bioskop menggunakan Figma, mencakup desain tampilan, alur pemesanan, serta pengalaman pengguna agar proses pemilihan film dan pembelian tiket lebih mudah.',
      en: 'UI/UX design of a cinema ticket booking application using Figma, covering visual design, booking flow, and user experience to make film selection and ticket purchasing easier.'
    },
    techStack: ['Figma', 'UI/UX Design', 'Prototyping'],
    highlights: {
      id: [
        'Desain tampilan halaman utama dan detail film',
        'Alur pemesanan tiket dari pemilihan film hingga pembayaran',
        'Prototype interaktif untuk pengujian user flow',
        'Desain responsif untuk perangkat mobile'
      ],
      en: [
        'Main page and movie detail visual design',
        'Ticket booking flow from film selection to payment',
        'Interactive prototype for user flow testing',
        'Responsive design for mobile devices'
      ]
    },
    metrics: [
      { label: 'Tool', value: 'Figma' },
      { label: { id: 'Tipe', en: 'Type' }, value: 'UI/UX' },
      { label: 'Prototype', value: { id: 'Interaktif', en: 'Interactive' } }
    ],
    repoUrl: '#',
    demoUrl: '#'
  },
  {
    id: 'food-ordering-uiux',
    title: 'Online Food Ordering UI/UX',
    category: 'UI/UX Design — Figma',
    year: '2024',
    badge: null,
    shortDesc: {
      id: 'Perancangan UI/UX aplikasi pemesanan makanan online menggunakan Figma, mencakup tampilan aplikasi, alur pemesanan, dan desain antarmuka yang mudah digunakan.',
      en: 'UI/UX design of an online food ordering app using Figma, covering application layout, ordering flow, and user-friendly interface design.'
    },
    fullDesc: {
      id: 'Perancangan UI/UX aplikasi pemesanan makanan online menggunakan Figma, mencakup tampilan aplikasi, alur pemesanan makanan, dan desain antarmuka yang mudah digunakan.',
      en: 'UI/UX design of an online food ordering application using Figma, covering application layout, food ordering flow, and user-friendly interface design.'
    },
    techStack: ['Figma', 'UI/UX Design', 'Prototyping'],
    highlights: {
      id: [
        'Desain tampilan menu dan detail makanan',
        'Alur pemesanan dari pemilihan menu hingga checkout',
        'Prototype interaktif untuk validasi user experience',
        'Desain antarmuka yang bersih dan intuitif'
      ],
      en: [
        'Menu and food detail visual design',
        'Ordering flow from menu selection to checkout',
        'Interactive prototype for UX validation',
        'Clean and intuitive interface design'
      ]
    },
    metrics: [
      { label: 'Tool', value: 'Figma' },
      { label: { id: 'Tipe', en: 'Type' }, value: 'UI/UX' },
      { label: 'Prototype', value: { id: 'Interaktif', en: 'Interactive' } }
    ],
    repoUrl: '#',
    demoUrl: '#'
  }
];

// ─── Experience (hanya 2 pengalaman kerja) ───────────────────────────────────
export const experienceData = [
  {
    id: 'global-alfa-solusindo',
    role: 'IT Support',
    organization: 'PT Global Alfa Solusindo',
    period: { id: '7 Bulan', en: '7 Months' },
    type: 'Freelance',
    current: false,
    summary: {
      id: 'Menangani troubleshooting perangkat keras dan perangkat lunak, instalasi sistem, serta mendukung operasional IT sehari-hari.',
      en: 'Handled hardware and software troubleshooting, system installation, and supported daily IT operations.'
    },
    responsibilities: {
      id: [
        'Melakukan troubleshooting komputer, laptop, perangkat keras, dan perangkat lunak.',
        'Melakukan upgrade RAM dan penggantian komponen hardware jika diperlukan.',
        'Melakukan instalasi dan konfigurasi Windows serta aplikasi.',
        'Melakukan computer imaging dan deployment perangkat komputer.',
        'Melakukan pemasangan HDD pada perangkat NVR CCTV serta membantu konfigurasi CCTV.',
        'Melakukan setup dan konfigurasi PC, monitor, serta perangkat IT lainnya.',
        'Menangani kendala teknis dan membantu operasional IT sehari-hari.'
      ],
      en: [
        'Troubleshot computers, laptops, hardware, and software.',
        'Performed RAM upgrades and hardware component replacements as needed.',
        'Installed and configured Windows OS and applications.',
        'Performed computer imaging and device deployment.',
        'Installed HDDs on NVR CCTV devices and assisted with CCTV configuration.',
        'Set up and configured PCs, monitors, and other IT equipment.',
        'Handled technical issues and supported daily IT operations.'
      ]
    },
    techStack: ['Windows', 'Hardware', 'NVR CCTV', 'Computer Imaging']
  },
  {
    id: 'winnicode',
    role: 'Fullstack Developer Intern (MBKM)',
    organization: 'PT Winnicode Garuda Teknologi',
    period: { id: 'Februari 2025 – Juni 2025', en: 'February 2025 – June 2025' },
    type: 'Intern',
    current: false,
    summary: {
      id: 'Mengikuti program magang MBKM sebagai Fullstack Developer, terlibat dalam pengembangan aplikasi web, frontend, backend, integrasi database, dan pengujian.',
      en: 'Participated in the MBKM internship program as a Fullstack Developer, involved in web application development, frontend, backend, database integration, and testing.'
    },
    responsibilities: {
      id: [
        'Mengikuti program magang MBKM sebagai Fullstack Developer.',
        'Terlibat dalam pengembangan aplikasi web.',
        'Membantu pengembangan frontend dan backend.',
        'Mengimplementasikan fitur dan fungsionalitas aplikasi.',
        'Melakukan CRUD serta membantu integrasi database dan pengujian aplikasi.'
      ],
      en: [
        'Participated in the MBKM internship program as a Fullstack Developer.',
        'Involved in web application development.',
        'Assisted in frontend and backend development.',
        'Implemented application features and functionality.',
        'Performed CRUD operations, assisted with database integration and application testing.'
      ]
    },
    techStack: ['Laravel', 'PHP', 'MySQL', 'JavaScript']
  }
];

// ─── Organizational Experience (hanya 2 pengalaman organisasi) ───────────────
export const organizationData = [
  {
    id: 'ukm-badminton-umb',
    role: {
      id: 'Kepala Divisi Humas',
      en: 'Head of Public Relations Division'
    },
    organization: 'UKM Badminton Universitas Mercu Buana',
    division: null,
    period: '2024–2025',
    badge: {
      id: 'Organisasi',
      en: 'Organization'
    },
    responsibilities: {
      id: [
        'Mengelola komunikasi dan hubungan eksternal dengan UKM badminton dari universitas lain.',
        'Mencari informasi perlombaan serta menjalin kerja sama untuk kegiatan sparing dan latihan bersama.',
        'Mencari sponsor untuk mendukung program kerja UKM.'
      ],
      en: [
        'Managed external communication and relationships with badminton clubs from other universities.',
        'Sought tournament information and established partnerships for sparring and joint training activities.',
        'Sought sponsors to support UKM work programs.'
      ]
    }
  },
  {
    id: 'hima-ti-umb',
    role: {
      id: 'Anggota Himpunan Mahasiswa Teknik Informatika',
      en: 'Member of Informatics Engineering Student Association'
    },
    organization: 'Universitas Mercu Buana',
    division: {
      id: 'Divisi: Hubungan Masyarakat (HUMAS)',
      en: 'Division: Public Relations (HUMAS)'
    },
    period: '2024–2025',
    badge: {
      id: 'Organisasi',
      en: 'Organization'
    },
    responsibilities: {
      id: [
        'Menjalin komunikasi dengan calon sponsor untuk mendukung kegiatan himpunan.',
        'Membantu koordinasi dan pelaksanaan program kerja Himpunan Mahasiswa Teknik Informatika.'
      ],
      en: [
        'Established communication with prospective sponsors to support student association activities.',
        'Assisted in coordinating and executing work programs of the Informatics Engineering Student Association.'
      ]
    }
  }
];

/**
 * Daftar Sertifikat — letakkan gambar sertifikat di: public/images/certificates/
 * Contoh: imageUrl: '/images/certificates/sertifikat-winnicode.jpg'
 */
export const certificatesData = [
  {
    id: 'cert-winnicode',
    title: 'Fullstack Developer Internship Certificate',
    issuer: 'PT Winnicode Garuda Teknologi',
    date: '2025',
    category: 'Fullstack',
    credentialId: 'WGT-FS-2025-001',
    imageUrl: '/images/certificates/winnicode-fullstack.jpg',
    credentialUrl: '',
    description: {
      id: 'Sertifikat penyelesaian program magang sebagai Fullstack Developer dalam pengembangan aplikasi web.',
      en: 'Certificate of completion for the Fullstack Developer internship program in web application development.'
    },
    skills: ['Laravel', 'PHP', 'MySQL', 'JavaScript']
  },
  {
    id: 'cert-backend-web',
    title: 'Backend Web Development & REST API',
    issuer: 'Dicoding / Platform Pelatihan',
    date: '2025',
    category: 'Backend',
    credentialId: 'CERT-BE-2025-104',
    imageUrl: '/images/certificates/backend-api.jpg',
    credentialUrl: '',
    description: {
      id: 'Sertifikasi kompetensi pembangunan layanan server-side, pengelolaan routing, validasi request, dan integrasi API.',
      en: 'Competency certification in building server-side services, routing management, request validation, and API integration.'
    },
    skills: ['REST API', 'Backend', 'Authentication']
  },
  {
    id: 'cert-mysql-db',
    title: 'Relational Database & SQL Fundamentals',
    issuer: 'Lembaga Sertifikasi / Course',
    date: '2025',
    category: 'Database',
    credentialId: 'CERT-DB-2025-088',
    imageUrl: '/images/certificates/mysql-database.jpg',
    credentialUrl: '',
    description: {
      id: 'Mencakup perancangan ERD, normalisasi tabel, join query, serta manajemen data relasional di MySQL.',
      en: 'Covers ERD design, table normalization, join queries, and relational data management in MySQL.'
    },
    skills: ['MySQL', 'ERD', 'SQL Query']
  },
  {
    id: 'cert-python-prog',
    title: 'Python Programming Foundations',
    issuer: 'Platform Pembelajaran Online',
    date: '2024',
    category: 'Backend',
    credentialId: 'CERT-PY-2024-052',
    imageUrl: '/images/certificates/python-foundations.jpg',
    credentialUrl: '',
    description: {
      id: 'Pemahaman struktur data, pemrograman modular, pengolahan file, dan dasar scripting dengan Python.',
      en: 'Understanding data structures, modular programming, file processing, and Python scripting fundamentals.'
    },
    skills: ['Python', 'OOP', 'Scripting']
  }
];

// ─── UI text translations ────────────────────────────────────────────────────
export const uiText = {
  heroKicker: { id: 'Halo, saya', en: 'Hi, I\'m' },
  downloadCV: { id: 'Download CV', en: 'Download CV' },
  contactMe: { id: 'Hubungi Saya', en: 'Contact Me' },
  links: { id: 'Links', en: 'Links' },
  backendFocus: { id: 'Backend Focus • Fullstack Ready', en: 'Backend Focus • Fullstack Ready' },

  aboutEyebrow: { id: 'About Me', en: 'About Me' },
  aboutTitle: { id: 'Tentang Saya', en: 'About Me' },
  aboutSubtitle: {
    id: 'Mengenal latar belakang pendidikan, ketertarikan pada pengembangan backend, serta pengalaman dalam membangun aplikasi web.',
    en: 'Learn about my educational background, interest in backend development, and experience building web applications.'
  },
  aboutEduTitle: { id: 'Informatics Student', en: 'Informatics Student' },
  aboutEduSub: {
    id: 'Mempelajari rekayasa perangkat lunak, struktur data, sistem basis data, serta pengembangan aplikasi web dari sisi server hingga antarmuka.',
    en: 'Studying software engineering, data structures, database systems, and web application development from server-side to user interface.'
  },

  skillsEyebrow: { id: 'Technical Skills', en: 'Technical Skills' },
  skillsTitle: { id: 'Keahlian & Teknologi', en: 'Skills & Technologies' },
  skillsSubtitle: {
    id: 'Teknologi dan keahlian yang saya kuasai berdasarkan pengalaman kerja, magang, dan proyek.',
    en: 'Technologies and skills I have mastered based on work experience, internships, and projects.'
  },

  projectsEyebrow: { id: 'Featured Projects', en: 'Featured Projects' },
  projectsTitle: { id: 'Proyek Pilihan', en: 'Featured Projects' },
  projectsSubtitle: {
    id: 'Proyek yang pernah saya kerjakan selama magang, kuliah, maupun pengembangan mandiri.',
    en: 'Projects I have worked on during internships, college, and independent development.'
  },
  viewDetail: { id: 'Lihat Detail', en: 'View Details' },
  viewRepo: { id: 'Lihat Repository', en: 'View Repository' },
  documentation: { id: 'Dokumentasi', en: 'Documentation' },
  featureDetail: { id: 'Fitur & Detail Implementasi', en: 'Features & Implementation Details' },

  expEyebrow: { id: 'Experience', en: 'Experience' },
  expTitle: { id: 'Pengalaman Kerja', en: 'Work Experience' },
  expSubtitle: {
    id: 'Riwayat pengalaman kerja dan program magang yang pernah saya jalani.',
    en: 'My work and internship experience history.'
  },

  orgTitle: { id: 'Pengalaman Organisasi', en: 'Organizational Experience' },
  orgSubtitle: {
    id: 'Keterlibatan aktif dalam organisasi kemahasiswaan selama perkuliahan.',
    en: 'Active involvement in student organizations during university.'
  },
  gpaLabel: { id: 'IPK', en: 'GPA' },

  certEyebrow: { id: 'Certificates', en: 'Certificates' },
  certTitle: { id: 'Sertifikat & Pencapaian', en: 'Certificates & Achievements' },
  certSubtitle: {
    id: 'Dokumentasi sertifikat pelatihan, kompetensi teknis, dan pengalaman magang yang pernah saya peroleh.',
    en: 'Documentation of training certificates, technical competencies, and internship experience I have obtained.'
  },
  viewCert: { id: 'Lihat Sertifikat', en: 'View Certificate' },
  downloadCert: { id: 'Download', en: 'Download' },
  preview: { id: 'Preview', en: 'Preview' },
  verifyCert: { id: 'Verifikasi Sertifikat', en: 'Verify Certificate' },

  contactEyebrow: { id: 'Get In Touch', en: 'Get In Touch' },
  contactTitle: { id: 'Hubungi Saya', en: 'Contact Me' },
  contactSubtitle: {
    id: 'Punya pertanyaan atau ingin bekerja sama? Jangan ragu untuk menghubungi saya.',
    en: 'Have a question or want to work together? Feel free to reach out.'
  },
  sendMessage: { id: 'Kirim Pesan', en: 'Send Message' },
  yourName: { id: 'Nama Anda', en: 'Your Name' },
  yourEmail: { id: 'Email Anda', en: 'Your Email' },
  subject: { id: 'Subjek', en: 'Subject' },
  message: { id: 'Pesan', en: 'Message' },

  cvDownloaded: { id: 'CV Berhasil Diunduh', en: 'CV Downloaded' },
  cvDownloadedMsg: { id: 'File CV-Faisal-Ramadhan.pdf telah disimpan.', en: 'CV-Faisal-Ramadhan.pdf has been saved.' },

  prev: { id: 'Prev', en: 'Prev' },
  next: { id: 'Next', en: 'Next' },

  close: { id: 'Tutup', en: 'Close' },
  letsTalk: { id: 'Mari Bicara', en: "Let's Talk" }
};
