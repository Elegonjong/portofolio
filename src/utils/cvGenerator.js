/**
 * Generates a clean single-page PDF CV in browser memory
 * without requiring any backend service.
 */
function escapePdfText(text) {
  return text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

export function downloadPortfolioCV() {
  const lines = [
    { text: 'FAISAL RAMADHAN', size: 20, bold: true, y: 760 },
    { text: 'Web Developer  |  Informatics Student', size: 11, bold: false, y: 740 },
    { text: 'Email: faisalramadhan.work@gmail.com   |   Indonesia', size: 9.5, bold: false, y: 724 },
    { text: 'GitHub: github.com/faisalramadhan   |   LinkedIn: linkedin.com/in/faisalramadhan', size: 9.5, bold: false, y: 710 },

    { text: 'TENTANG SAYA', size: 12, bold: true, y: 676 },
    { text: 'Mahasiswa Informatika yang memiliki ketertarikan dalam pengembangan aplikasi web,', size: 10, bold: false, y: 658 },
    { text: 'khususnya backend development menggunakan Laravel, PHP, MySQL, serta IT Support.', size: 10, bold: false, y: 644 },

    { text: 'PENGALAMAN KERJA', size: 12, bold: true, y: 610 },
    { text: 'Fullstack Developer Intern (MBKM) - PT Winnicode Garuda Teknologi (Feb - Jun 2025)', size: 10, bold: true, y: 592 },
    { text: '- Mengembangkan aplikasi portal berita berbasis web (frontend, backend, CRUD, database).', size: 9.5, bold: false, y: 576 },
    { text: 'IT Support (Freelance) - PT Global Alfa Solusindo (7 Bulan)', size: 10, bold: true, y: 556 },
    { text: '- Troubleshooting hardware/software, upgrade RAM, computer imaging, setup PC & NVR CCTV.', size: 9.5, bold: false, y: 540 },

    { text: 'PENDIDIKAN', size: 12, bold: true, y: 506 },
    { text: 'Mahasiswa Informatika - Universitas Mercu Buana  |  IPK: 3.71 / 4.00', size: 10.5, bold: true, y: 488 },
    { text: 'Fokus: Rekayasa Perangkat Lunak, Basis Data, Struktur Data, & Pengembangan Web.', size: 9.5, bold: false, y: 473 },

    { text: 'KEAHLIAN', size: 12, bold: true, y: 439 },
    { text: 'Web & Database : HTML, CSS, JavaScript, PHP, Laravel, React, Python, MySQL, CRUD', size: 9.5, bold: false, y: 422 },
    { text: 'IT & Network   : Troubleshooting, Computer Imaging/Staging, Windows, CCTV/NVR, Ivanti', size: 9.5, bold: false, y: 407 },
    { text: 'Engineering    : System Analysis, UML, ERD, DFD, Software Testing, Git/GitHub, Figma', size: 9.5, bold: false, y: 392 },

    { text: 'PROYEK', size: 12, bold: true, y: 358 },
    { text: '1. Portal Berita (Web Development - Magang PT Winnicode Garuda Teknologi)', size: 9.8, bold: true, y: 340 },
    { text: '2. LiterasiID (Web Application - Skripsi / Tugas Akhir)', size: 9.8, bold: true, y: 324 },
    { text: '3. Cinema Ticket Booking UI/UX & Online Food Ordering UI/UX (Figma)', size: 9.8, bold: true, y: 308 },

    { text: 'SERTIFIKAT', size: 12, bold: true, y: 274 },
    { text: '- Fullstack Developer Internship Certificate - PT Winnicode Garuda Teknologi (2025)', size: 9.5, bold: false, y: 257 },
    { text: '- Backend Web Development & REST API (2025)', size: 9.5, bold: false, y: 243 },
    { text: '- Relational Database & SQL Fundamentals (2025)', size: 9.5, bold: false, y: 229 },

    { text: 'PENGALAMAN ORGANISASI', size: 12, bold: true, y: 195 },
    { text: 'Kepala Divisi Humas - UKM Badminton Universitas Mercu Buana (2024-2025)', size: 9.8, bold: true, y: 178 },
    { text: '- Mengelola komunikasi eksternal, kerja sama sparing/lomba, dan pencarian sponsor UKM.', size: 9.2, bold: false, y: 163 },
    { text: 'Anggota Himpunan Mahasiswa Teknik Informatika (HUMAS) - UMB (2024-2025)', size: 9.8, bold: true, y: 145 },
    { text: '- Menjalin komunikasi calon sponsor dan membantu pelaksanaan program kerja himpunan.', size: 9.2, bold: false, y: 130 }
  ];

  const streamParts = [
    '0.12 0.35 0.78 RG',
    '1.5 w',
    '54 696 m 558 696 l S',
    '0.85 0.88 0.94 RG',
    '0.5 w',
    '54 628 m 558 628 l S',
    '54 524 m 558 524 l S',
    '54 457 m 558 457 l S',
    '54 376 m 558 376 l S',
    '54 292 m 558 292 l S',
    '54 213 m 558 213 l S'
  ];

  for (const line of lines) {
    const fontKey = line.bold ? '/F2' : '/F1';
    streamParts.push(
      `BT ${fontKey} ${line.size} Tf 0.08 0.1 0.14 rg 54 ${line.y} Td (${escapePdfText(line.text)}) Tj ET`
    );
  }

  const streamContent = streamParts.join('\n');

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n'
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }

  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'CV-Faisal-Ramadhan.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
