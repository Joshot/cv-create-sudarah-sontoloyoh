const fs = require('fs');
const path = require('path');
const { jsPDF } = require('jspdf');

function generateSystemAnalysisPDF() {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const PAGE_WIDTH = 210;
  const PAGE_HEIGHT = 297;
  const MARGIN_LEFT = 18;
  const MARGIN_RIGHT = 18;
  const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_LEFT - MARGIN_RIGHT;

  // Color Palette (Executive Navy & Slate)
  const COLOR_PRIMARY = [15, 23, 42];     // #0f172a (Navy Dark)
  const COLOR_SECONDARY = [30, 41, 59];  // #1e293b (Slate Dark)
  const COLOR_ACCENT = [14, 116, 144];    // #0e7490 (Cyan Blue)
  const COLOR_MUTED = [100, 116, 139];   // #64748b (Muted Slate)
  const COLOR_LIGHT_BG = [248, 250, 252];// #f8fafc (Card Background)
  const COLOR_BORDER = [226, 232, 240];  // #e2e8f0 (Border)

  function addHeader(pageNum, totalPages, title = 'LAPORAN ANALISIS SISTEM & INTEGRASI AI - CV SUDARAH SONTOLOYOH') {
    if (pageNum === 1) return; // Cover page doesn't need small top header
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...COLOR_MUTED);
    doc.text(title, MARGIN_LEFT, 12);
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.3);
    doc.line(MARGIN_LEFT, 14, PAGE_WIDTH - MARGIN_RIGHT, 14);
  }

  function addFooter(pageNum, totalPages) {
    const y = PAGE_HEIGHT - 10;
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.3);
    doc.line(MARGIN_LEFT, y - 2, PAGE_WIDTH - MARGIN_RIGHT, y - 2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...COLOR_MUTED);
    doc.text('Dokumentasi Resmi Arsitektur & Rekayasa Fitur AI • Rahasia & Internal', MARGIN_LEFT, y + 2);
    doc.text(`Halaman ${pageNum} dari ${totalPages}`, PAGE_WIDTH - MARGIN_RIGHT, y + 2, { align: 'right' });
  }

  function drawCard(x, y, w, h, radius = 2) {
    doc.setFillColor(...COLOR_LIGHT_BG);
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.3);
    doc.roundedRect(x, y, w, h, radius, radius, 'FD');
  }

  function drawBadge(text, x, y, bg = [224, 242, 254], fg = [3, 105, 161]) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    const tw = doc.getTextWidth(text);
    doc.setFillColor(...bg);
    doc.roundedRect(x, y - 3.2, tw + 4, 4.6, 1, 1, 'F');
    doc.setTextColor(...fg);
    doc.text(text, x + 2, y);
  }

  // ==========================================
  // HALAMAN 1: COVER & RINGKASAN EKSEKUTIF
  // ==========================================
  
  // Decorative top banner bar
  doc.setFillColor(...COLOR_PRIMARY);
  doc.rect(0, 0, PAGE_WIDTH, 14, 'F');
  doc.setFillColor(...COLOR_ACCENT);
  doc.rect(0, 14, PAGE_WIDTH, 2, 'F');

  // Title Block
  let curY = 32;
  drawBadge('DOKUMEN SPESIFIKASI TEKNIK & ARSITEKTUR', MARGIN_LEFT, curY, [238, 242, 255], [67, 56, 202]);

  curY += 10;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text('Analisis Menyeluruh Web Aplikasi', MARGIN_LEFT, curY);

  curY += 8.5;
  doc.setFontSize(18);
  doc.setTextColor(...COLOR_ACCENT);
  doc.text('CV Sudarah Sontoloyoh & Integrasi AI', MARGIN_LEFT, curY);

  curY += 6;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...COLOR_MUTED);
  doc.text('Platform Pembuatan Curriculum Vitae Standar Eksekutif, Auto-Save Storage, dan Multimodel Gemini Flash Engine', MARGIN_LEFT, curY);

  curY += 6;
  doc.setDrawColor(...COLOR_BORDER);
  doc.line(MARGIN_LEFT, curY, PAGE_WIDTH - MARGIN_RIGHT, curY);

  // Metadata Box
  curY += 5;
  drawCard(MARGIN_LEFT, curY, CONTENT_WIDTH, 20);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...COLOR_SECONDARY);
  doc.text('INFORMASI PROYEK:', MARGIN_LEFT + 4, curY + 5);
  doc.text('TEKNOLOGI INTI:', MARGIN_LEFT + 60, curY + 5);
  doc.text('MESIN AI:', MARGIN_LEFT + 120, curY + 5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...COLOR_MUTED);
  doc.text('Nama: CV Sudarah Sontoloyoh', MARGIN_LEFT + 4, curY + 10);
  doc.text('Versi: 2.1 (Executive Dual-Language)', MARGIN_LEFT + 4, curY + 14);

  doc.text('Next.js 15.5 App Router + React 19', MARGIN_LEFT + 60, curY + 10);
  doc.text('Tailwind CSS v4 + TypeScript 5.9', MARGIN_LEFT + 60, curY + 14);

  doc.text('Google Gemini Flash 3.8 / 3.5 Cascade', MARGIN_LEFT + 120, curY + 10);
  doc.text('Ultra-Fast Zero-Thinking Latency (<1s)', MARGIN_LEFT + 120, curY + 14);

  curY += 27;

  // Ringkasan Eksekutif
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text('1. Ringkasan Eksekutif & Apa Saja yang Dilakukan Web Ini', MARGIN_LEFT, curY);
  curY += 5;

  const summaryP1 = 
    'Aplikasi "CV Sudarah Sontoloyoh" adalah sistem pembuatan Curriculum Vitae (CV) profesional tingkat tinggi yang dirancang khusus untuk menghasilkan CV standar internasional dan ATS-friendly (Applicant Tracking System). Aplikasi ini menyelesaikan masalah klasik pembuatan CV: format yang berantakan, kalimat draf yang pasif atau berbahasa Indonesia informal, serta hasil cetak PDF yang seringkali buram, bergeser, atau terpotong.';
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLOR_SECONDARY);
  const splittedSummary1 = doc.splitTextToSize(summaryP1, CONTENT_WIDTH);
  doc.text(splittedSummary1, MARGIN_LEFT, curY);
  curY += splittedSummary1.length * 4.2 + 2;

  // Key Features Grid (3 Columns)
  const colW = (CONTENT_WIDTH - 6) / 3;
  
  // Col 1
  drawCard(MARGIN_LEFT, curY, colW, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text('Manajemen Dokumen', MARGIN_LEFT + 3, curY + 6);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLOR_SECONDARY);
  const c1Text = 'Memungkinkan pengguna membuat banyak CV sekaligus di dasbor lokal, melakukan duplikasi draf, mengubah nama dokumen, serta menghapus dengan konfirmasi modal yang aman.';
  doc.text(doc.splitTextToSize(c1Text, colW - 6), MARGIN_LEFT + 3, curY + 12);

  // Col 2
  drawCard(MARGIN_LEFT + colW + 3, curY, colW, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text('Live Dual-Pane Editor', MARGIN_LEFT + colW + 6, curY + 6);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLOR_SECONDARY);
  const c2Text = 'Pengisian formulir terstruktur dengan auto-save debounced (600ms), switch aktifasi bagian dinamis, dwi-bahasa (EN/ID), serta pratinjau lembar A4 secara real-time berskala responsif.';
  doc.text(doc.splitTextToSize(c2Text, colW - 6), MARGIN_LEFT + colW + 6, curY + 12);

  // Col 3
  drawCard(MARGIN_LEFT + (colW * 2) + 6, curY, colW, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text('Ekspor Vektor Presisi 100%', MARGIN_LEFT + (colW * 2) + 9, curY + 6);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLOR_SECONDARY);
  const c3Text = 'Menghasilkan file PDF murni menggunakan engine jsPDF berbasis koordinat vektor. Teks dapat diseleksi, dapat dibaca mesin ATS recruiter, dan 100% identik dengan tampilan pratinjau.';
  doc.text(doc.splitTextToSize(c3Text, colW - 6), MARGIN_LEFT + (colW * 2) + 9, curY + 12);

  curY += 48;

  // Daftar Fitur Utama Bullet Points
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text('Kemampuan Unggulan Sistem:', MARGIN_LEFT, curY);
  curY += 5;

  const bullets = [
    ['Penyusunan Profil Holistik:', 'Mendukung Informasi Kontak, Link Sosial Portofolio, Ringkasan Eksekutif, Pengalaman Kerja, Riwayat Pendidikan, Portofolio Proyek, Pengelompokan Keahlian, Sertifikasi, Bahasa, hingga Bagian Kustom bebas.'],
    ['AI Enhancement Terpadu:', 'Mentransformasi draf kasar bahasa Indonesia menjadi bahasa Inggris profesional eksekutif dengan action verbs kuat, zero filler, dan tanpa kata ganti orang pertama.'],
    ['Sistem Dwi-Bahasa (EN / ID):', 'Bahasa default seluruh platform adalah bahasa Inggris, dilengkapi tombol sakelar instan EN/ID yang merubah seluruh label antarmuka tanpa merusak tata letak sama sekali.'],
    ['Multi-Template Standar Global:', 'Menyediakan 6 varian tata letak CV: Classic Corporate, Modern Sleek, Minimalist Swiss, Executive Leadership, Creative Design, dan Academic Curriculum.'],
  ];

  bullets.forEach(([title, desc]) => {
    doc.setFillColor(...COLOR_ACCENT);
    doc.circle(MARGIN_LEFT + 2, curY - 1, 1, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text(title, MARGIN_LEFT + 5, curY);

    const tw = doc.getTextWidth(title);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...COLOR_SECONDARY);
    const splittedDesc = doc.splitTextToSize(desc, CONTENT_WIDTH - 6 - tw);
    doc.text(splittedDesc[0], MARGIN_LEFT + 6 + tw, curY);
    if (splittedDesc.length > 1) {
      curY += 4;
      doc.text(splittedDesc.slice(1).join(' '), MARGIN_LEFT + 5, curY);
    }
    curY += 5;
  });

  addFooter(1, 4);

  // ==========================================
  // HALAMAN 2: ARSITEKTUR HALAMAN & ALUR KERJA
  // ==========================================
  doc.addPage();
  addHeader(2, 4);

  curY = 22;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text('2. Struktur Halaman, Komponen, dan Alur Pengguna (User Flow)', MARGIN_LEFT, curY);

  curY += 7;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLOR_SECONDARY);
  doc.text('Aplikasi disusun menggunakan Next.js App Router dengan pemisahan peran yang modular, cepat, dan reaktif:', MARGIN_LEFT, curY);

  curY += 6;

  // Table of Pages
  const pages = [
    {
      route: '/',
      file: 'app/page.tsx',
      role: 'Root Gateway',
      desc: 'Secara instan me-redirect pengguna ke rute /dashboard menggunakan server-side redirect bawaan Next.js.',
    },
    {
      route: '/dashboard',
      file: 'app/dashboard/page.tsx',
      role: 'Hub Dokumen Utama',
      desc: 'Menampilkan katalog kartu CV yang tersimpan di LocalStorage. Dilengkapi tombol "+ Create New CV", menu titik tiga (Edit, Rename dengan modal dialog, Duplicate salinan instan, dan Delete dengan konfirmasi permanen), pemilih bahasa EN/ID, dan fallback dummy data.',
    },
    {
      route: '/create',
      file: 'app/create/page.tsx',
      role: 'Pembuat Dokumen Baru',
      desc: 'Formulir sederhana untuk menetapkan nama CV (misal: "Software Engineer 2026"). Memvalidasi input, menginisialisasi state CVDocument kosong, menyimpannya ke storage, dan mengarahkan otomatis ke editor.',
    },
    {
      route: '/cv/[id]/edit',
      file: 'app/cv/[id]/edit/page.tsx',
      role: 'Dual-Pane Workspace Editor',
      desc: 'Jantung interaksi pengguna. Memadukan panel formulir (FormEditor) dan lembar pratinjau A4 (PreviewContainer). Memiliki navigasi atas dengan indikator auto-save otomatis, pengubah nama dokumen inline, tombol cetak peramban, dan tombol Download PDF.',
    },
    {
      route: '/api/gemini/enhance',
      file: 'app/api/gemini/enhance/route.ts',
      role: 'AI Enhancement API',
      desc: 'Endpoint API Next.js Route Handler yang menangani permintaan peningkatan CV, cascading multimodel Gemini, penghapusan token thinking, dan fallback kamus penerjemah offline.',
    },
  ];

  pages.forEach((p, idx) => {
    drawCard(MARGIN_LEFT, curY, CONTENT_WIDTH, 17);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text(`${p.route} (${p.role})`, MARGIN_LEFT + 3, curY + 4.5);

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7);
    doc.setTextColor(...COLOR_MUTED);
    doc.text(`File: ${p.file}`, MARGIN_LEFT + 3, curY + 8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLOR_SECONDARY);
    const splittedDesc = doc.splitTextToSize(p.desc, CONTENT_WIDTH - 6);
    doc.text(splittedDesc, MARGIN_LEFT + 3, curY + 12);

    curY += 19;
  });

  curY += 3;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text('3. Sistem Dwi-Bahasa (Bilingual EN/ID) & 6 Template CV', MARGIN_LEFT, curY);

  curY += 5;
  const i18nDesc = 
    'Aplikasi mengimplementasikan lib/i18n.tsx berbasis React Context (I18nProvider). Bahasa baku (default) adalah Bahasa Inggris ("en"), dan dapat dialihkan ke Bahasa Indonesia ("id") kapan saja melalui pil toggle [ EN | ID ] di navigasi atas. Pilihan tersimpan di localStorage ("cv_studio_language_v1") sehingga konsisten di semua rute.';
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLOR_SECONDARY);
  const splittedI18n = doc.splitTextToSize(i18nDesc, CONTENT_WIDTH);
  doc.text(splittedI18n, MARGIN_LEFT, curY);
  curY += splittedI18n.length * 4.2 + 3;

  // 6 Templates Showcase Box
  drawCard(MARGIN_LEFT, curY, CONTENT_WIDTH, 34);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text('6 Template CV Standar Internasional (Tersedia di PreviewContainer):', MARGIN_LEFT + 3, curY + 5);

  const templateList = [
    ['Classic Corporate', 'Format tradisional formal dengan garis pemisah tipis dan tipografi Helvetica, 100% identik dengan standar Harvard/Stanford.'],
    ['Modern Sleek', 'Header tegas kontemporer dengan aksen garis modern yang rapi untuk profesional teknologi dan korporat.'],
    ['Minimalist Swiss', 'Penerapan prinsip desain Swiss: tipografi presisi, whitespace lega, dan struktur informasi tanpa dekorasi berlebih.'],
    ['Executive Leadership', 'Hierarki judul berbobot tegas untuk level Manajerial, Direktur, atau Konsultan Senior.'],
    ['Creative Design', 'Sentuhan visual elegan yang tetap ATS-friendly untuk praktisi UI/UX, Desainer Grafis, dan Kreator Konten.'],
    ['Academic Curriculum', 'Format terstruktur yang dirancang khusus untuk publikasi ilmiah, riset akademik, dan pengajaran.'],
  ];

  let tY = curY + 9;
  templateList.forEach(([tName, tDesc], tIdx) => {
    const colOffset = tIdx % 2 === 0 ? 0 : (CONTENT_WIDTH / 2);
    const lineY = tIdx % 2 === 0 ? tY : tY;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLOR_ACCENT);
    doc.text(`• ${tName}:`, MARGIN_LEFT + 3 + colOffset, lineY);

    const nLen = doc.getTextWidth(`• ${tName}: `);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(...COLOR_SECONDARY);
    const descSplitted = doc.splitTextToSize(tDesc, (CONTENT_WIDTH / 2) - nLen - 4);
    doc.text(descSplitted, MARGIN_LEFT + 3 + colOffset + nLen, lineY);

    if (tIdx % 2 === 1) {
      tY += 7.5;
    }
  });

  addFooter(2, 4);

  // ==========================================
  // HALAMAN 3: STORAGE, SKEMA DATA & PDF EXPORTER
  // ==========================================
  doc.addPage();
  addHeader(3, 4);

  curY = 22;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text('4. Detail Arsitektur Penyimpanan (Storage Engine) & Data Flow', MARGIN_LEFT, curY);

  curY += 6;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLOR_SECONDARY);
  doc.text('Aplikasi bekerja dengan prinsip Local-First Architecture yang menjamin kecepatan kilat, zero-server database overhead, dan privasi penuh data pribadi pengguna.', MARGIN_LEFT, curY);

  curY += 6;

  // Box: Skema Data CVDocument
  drawCard(MARGIN_LEFT, curY, CONTENT_WIDTH, 48);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text('Struktur Data Lengkap (TypeScript Interface: CVDocument di lib/types.ts):', MARGIN_LEFT + 3, curY + 5);

  const schemaItems = [
    ['id & title', 'UUID dokumen unik dan judul kustom dokumen (string).'],
    ['toggles', 'Object boolean penentu visibilitas seksi: summary, experience, education, skills, projects, certifications, languages.'],
    ['personal', 'Informasi identitas: fullName, jobTitle, email, phone, location, summary, dan array tautan dinamis links (DynamicLink[]).'],
    ['experience', 'Array riwayat kerja: company, position, location, startMonth, startYear, endMonth, endYear, isCurrent, responsibilities[].'],
    ['education', 'Array pendidikan: institution, degree, major, location, startMonth, startYear, endMonth, endYear, isCurrent, gpa, description.'],
    ['projects', 'Array proyek: name, role, link, startMonth, startYear, endMonth, endYear, isCurrent, technologies, description, highlights[].'],
    ['skills', 'Array kategori keahlian: name (nama grup) dan items (daftar skill dipisahkan koma).'],
    ['customSections', 'Array seksi bebas tak terbatas: title, enabled, dan array item berkonten title, subtitle, dates, description.'],
  ];

  let sY = curY + 9;
  schemaItems.forEach(([fName, fDesc]) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLOR_SECONDARY);
    doc.text(`- ${fName}:`, MARGIN_LEFT + 3, sY);

    const fLen = doc.getTextWidth(`- ${fName}: `);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...COLOR_MUTED);
    const dSplitted = doc.splitTextToSize(fDesc, CONTENT_WIDTH - fLen - 6);
    doc.text(dSplitted[0], MARGIN_LEFT + 3 + fLen, sY);
    sY += 4.5;
  });

  curY += 54;

  // Auto-Save Mechanism
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text('Mekanisme Auto-Save Debounced (600ms) di lib/storage.ts & app/cv/[id]/edit', MARGIN_LEFT, curY);

  curY += 5;
  const autoSaveText = 
    'Setiap kali pengguna mengetik huruf atau mengubah switch pada formulir, handleCVChange menerima objek mutasi baru dan memperbarui React state lokal secara instan. Pada saat yang sama, timer useRef debounce 600 milidetik dijalankan. Jika tidak ada ketikan baru dalam 600ms, fungsi saveCV() dipanggil untuk menyerialisasi array dokumen ke localStorage dengan kunci "cv_studio_documents_v2". Siklus status ditampilkan ke pengguna: "Saving..." -> "Saved" (atau "Storage Error" jika memori peramban meluap).';
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLOR_SECONDARY);
  const splittedAutoSave = doc.splitTextToSize(autoSaveText, CONTENT_WIDTH);
  doc.text(splittedAutoSave, MARGIN_LEFT, curY);
  curY += splittedAutoSave.length * 4.2 + 4;

  // Komparasi PDF Vektor vs Canvas
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text('5. Rekayasa Ekspor PDF: Mengapa Vektor jsPDF Murni (lib/pdf-export.ts)?', MARGIN_LEFT, curY);

  curY += 5;
  const pdfComparisonDesc = 
    'Banyak aplikasi CV generator lain menggunakan pendekatan kloning HTML canvas (html2canvas) yang sering menghasilkan gambar buram, teks tidak bisa dicari (bukan teks asli), dan batas halaman (page breaks) yang memotong tulisan di tengah baris. Proyek ini merekayasa ulang sistem ekspor menjadi Direct jsPDF Vector Rendering:';
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLOR_SECONDARY);
  const splittedPdfComp = doc.splitTextToSize(pdfComparisonDesc, CONTENT_WIDTH);
  doc.text(splittedPdfComp, MARGIN_LEFT, curY);
  curY += splittedPdfComp.length * 4.2 + 3;

  const pdfAdvBoxW = (CONTENT_WIDTH - 4) / 2;
  drawCard(MARGIN_LEFT, curY, pdfAdvBoxW, 36);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(220, 38, 38); // Red
  doc.text('Kelemahan HTML2Canvas (Ditinggalkan):', MARGIN_LEFT + 3, curY + 5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLOR_SECONDARY);
  const badPdf = '• Menghasilkan gambar bitmap raster yang kabur jika diperbesar.\n• Teks tidak dapat diblok, dicopy, atau dipindai oleh parser ATS recruiter.\n• Ukuran file PDF membengkak karena menyimpan gambar kanvas besar.\n• Rentan halaman kosong (blank page) akibat kegagalan rendering DOM eksternal.';
  doc.text(badPdf, MARGIN_LEFT + 3, curY + 10);

  drawCard(MARGIN_LEFT + pdfAdvBoxW + 4, curY, pdfAdvBoxW, 36);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(16, 185, 129); // Green
  doc.text('Keunggulan Direct jsPDF Vector (Dipakai Sekarang):', MARGIN_LEFT + pdfAdvBoxW + 7, curY + 5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLOR_SECONDARY);
  const goodPdf = '• Teks vektor sejati: 100% ATS-Friendly dan dapat di-copy paste.\n• Hasil tajam tanpa pikselasi pada printer maupun layar resolusi tinggi 4K.\n• Perhitungan pagination matematis otomatis mencegah teks terpotong.\n• Ukuran file sangat ringan (~35 KB - 80 KB) dengan kecepatan ekspor milidetik.';
  doc.text(goodPdf, MARGIN_LEFT + pdfAdvBoxW + 7, curY + 10);

  addFooter(3, 4);

  // ==========================================
  // HALAMAN 4: HALAMAN TERPISAH KHUSUS AI
  // ==========================================
  doc.addPage();
  addHeader(4, 4, 'LAPORAN KHUSUS: ANALISIS LENGKAP INTEGRASI AI (GEMINI ENGINE)');

  curY = 22;
  drawBadge('HALAMAN KHUSUS ANALISIS AI', MARGIN_LEFT, curY, [254, 243, 199], [180, 83, 9]);

  curY += 8;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text('6. Analisis Lengkap Integrasi AI (Gemini Flash Engine)', MARGIN_LEFT, curY);

  curY += 5.5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLOR_SECONDARY);
  doc.text('Bagian ini membedah secara mendalam seluruh kecerdasan buatan (AI) yang tertanam di dalam aplikasi ini:', MARGIN_LEFT, curY);

  curY += 5;

  // AI Spec Card
  drawCard(MARGIN_LEFT, curY, CONTENT_WIDTH, 30);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text('Spesifikasi Arsitektur Model AI & Parameter Eksekusi:', MARGIN_LEFT + 3, curY + 5);

  const aiSpecs = [
    ['Model Prioritas Utama:', 'gemini-3.8-flash (Model terbaru Google Gemini Flash dengan efisiensi tinggi).'],
    ['Cascade Fallback Aktif:', 'gemini-3.5-flash (kecepatan stabil ~860ms) -> gemini-3.1-flash-lite -> gemini-flash-latest.'],
    ['Optimalisasi Latensi:', 'thinkingConfig: { thinkingBudget: 0 } (mematikan token thinking internal sehingga respon kilat <1s).'],
    ['Parameter Generasi:', 'temperature: 0.1 (ekstrem presisi & deterministik), maxOutputTokens: 2048, format: Plain Executive Text.'],
  ];

  let aiSY = curY + 9;
  aiSpecs.forEach(([specTitle, specDesc]) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLOR_ACCENT);
    doc.text(`• ${specTitle}`, MARGIN_LEFT + 3, aiSY);

    const sLen = doc.getTextWidth(`• ${specTitle} `);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...COLOR_SECONDARY);
    doc.text(specDesc, MARGIN_LEFT + 3 + sLen, aiSY);
    aiSY += 4.5;
  });

  curY += 34;

  // Sebaran Fitur AI di Seluruh Antarmuka
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text('A. Di Mana Saja Fitur AI Ditaruh & Apa Fungsinya?', MARGIN_LEFT, curY);

  curY += 5;
  const aiLocations = [
    {
      loc: '1. Professional Summary (FormEditor.tsx:540)',
      role: 'Paragraf Profil Eksekutif',
      desc: 'Menerima draf ringkasan kasar (misal: "saya lulusan universitas...") lalu mengubahnya menjadi paragraf eksekutif 2-3 kalimat berbahasa Inggris padat yang menonjolkan nilai kompetensi, mindset strategis, dan keahlian bidang tanpa kata ganti "I/my".',
    },
    {
      loc: '2. Work Experience - Batch All Bullets (FormEditor.tsx:693)',
      role: 'Peningkatan Seluruh Poin Pengalaman',
      desc: 'Menerjemahkan dan meningkatkan seluruh daftar tanggung jawab pekerjaan sekaligus menjadi bullet points berstandar resume global, di mana setiap poin otomatis diawali Action Verb masa lampau (Spearheaded, Architected, Engineered).',
    },
    {
      loc: '3. Work Experience - Single Bullet Line (FormEditor.tsx:738)',
      role: 'Peningkatan Poin Perorangan',
      desc: 'Tombol AI Enhance di samping setiap baris bullet point, memungkinkan revisi terarah pada kalimat spesifik tanpa mengganggu poin lain.',
    },
    {
      loc: '4. Education Coursework & Notes (FormEditor.tsx:935)',
      role: 'Penguatan Catatan Prestasi Akademik',
      desc: 'Menerjemahkan catatan kuliah, skripsi, atau honors (contoh: "mempelajari sistem fullstack pakai laravel...") menjadi pencapaian akademik terstruktur (contoh: "Mastered full-stack web development methodologies utilizing Laravel...").',
    },
    {
      loc: '5. Projects Description (FormEditor.tsx:1095)',
      role: 'Deskripsi Dampak Proyek',
      desc: 'Mengubah penjelasan proyek informal menjadi narasi arsitektur dan kapabilitas deliverables yang mengesankan bagi tech recruiter.',
    },
    {
      loc: '6. Technical Skills Categorization (FormEditor.tsx:1175)',
      role: 'Standarisasi Keyword Keahlian Teknis',
      desc: 'Mengubah istilah bahasa Indonesia (misal: "pemrograman web, basis data") menjadi kata kunci resmi industri (misal: "Full-Stack Web Development, Relational Databases, MySQL").',
    },
  ];

  aiLocations.forEach((item) => {
    drawCard(MARGIN_LEFT, curY, CONTENT_WIDTH, 13);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text(item.loc, MARGIN_LEFT + 3, curY + 4);

    drawBadge(item.role, MARGIN_LEFT + CONTENT_WIDTH - 48, curY + 4, [240, 253, 244], [22, 101, 52]);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(...COLOR_SECONDARY);
    const splitted = doc.splitTextToSize(item.desc, CONTENT_WIDTH - 6);
    doc.text(splitted, MARGIN_LEFT + 3, curY + 8.5);

    curY += 15;
  });

  curY += 2;

  // Prompt Engineering Rules & Modal Approval Flow
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text('B. Aturan Prompt Engineering & Alur Persetujuan (AiReviewModal.tsx)', MARGIN_LEFT, curY);

  curY += 4.5;
  const promptRulesDesc = 
    '1. Mandatori Terjemahan 100%: Draf bahasa Indonesia informal wajib diterjemahkan penuh ke Bahasa Inggris profesional eksekutif.\n2. Action Verbs: Seluruh poin wajib diawali kata kerja tindakan kuat (Spearheaded, Engineered, Directed, Optimized).\n3. Eliminasi Pronouns & Filler: Dilarang menggunakan kata ganti orang pertama (I, my, me, we, our) dan dilarang basa-basi.\n4. Human-in-the-Loop Review: AI TIDAK PERNAH langsung menimpa data pengguna! Modal AiReviewModal akan membuka tampilan komparasi bersisian ("Original Draft" vs "AI Enhanced Version"). Pengguna menekan tombol "Apply Changes" untuk menyetujui atau "Keep Original" untuk membatalkan.\n5. Failsafe Offline Dictionary: Jika koneksi internet putus atau API Google 503, kamus regex lokal INDO_PHRASE_DICTIONARY tetap menerjemahkan kata-kata kunci secara instan dalam 5 milidetik.';
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLOR_SECONDARY);
  const splittedPromptRules = doc.splitTextToSize(promptRulesDesc, CONTENT_WIDTH);
  doc.text(splittedPromptRules, MARGIN_LEFT, curY);

  addFooter(4, 4);

  // Output buffer to file
  const pdfBytes = doc.output('arraybuffer');
  const outputPath = path.join(process.cwd(), 'Analisis_Sistem_CV_Sontoloyoh_dan_Integrasi_AI.pdf');
  fs.writeFileSync(outputPath, Buffer.from(pdfBytes));

  // Also copy to artifact directory for easy browsing
  const artifactDir = path.join(
    'C:', 'Users', 'joshua.hotama', '.gemini', 'antigravity', 'brain', 'b6556e85-cf30-4a47-9dc4-17500b15b284'
  );
  if (fs.existsSync(artifactDir)) {
    const artifactPath = path.join(artifactDir, 'Analisis_Sistem_CV_Sontoloyoh_dan_Integrasi_AI.pdf');
    fs.writeFileSync(artifactPath, Buffer.from(pdfBytes));
  }

  console.log('PDF successfully generated at:', outputPath);
  return outputPath;
}

generateSystemAnalysisPDF();
