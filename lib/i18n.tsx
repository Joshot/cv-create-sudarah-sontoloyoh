'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'en' | 'id';

export const translations = {
  en: {
    // Brand
    brandName: 'CV Sudarah Sontoloyoh',

    // Top Nav / Header
    dashboard: 'Dashboard',
    documentName: 'Document Name',
    renameTooltip: 'Click to rename document',
    saving: 'Saving...',
    saved: 'Saved',
    storageError: 'Storage Error',
    editor: 'Editor',
    preview: 'Preview',
    printPage: 'Print Page',
    printTooltip: 'Print or Save as PDF via browser',
    downloadPdf: 'Download PDF',
    exporting: 'Exporting...',
    preparingPdf: 'Preparing PDF...',
    formTab: 'Form',
    previewTab: 'Preview CV',

    // Dashboard
    documentsTitle: 'Documents',
    documentsDesc: 'Create, organize, and export your universal curriculum vitae documents.',
    docCountSingle: 'Document',
    docCountPlural: 'Documents',
    createNewCv: 'Create New CV',
    noDocsTitle: 'No CV Documents Yet',
    noDocsDesc: 'Create your first CV document to start building your professional profile from scratch. Everything will save automatically.',
    loadingDocs: 'Loading documents...',
    rename: 'Rename',
    duplicate: 'Duplicate',
    delete: 'Delete',
    cancel: 'Cancel',
    save: 'Save',
    confirmDeleteTitle: 'Delete CV Document?',
    confirmDeleteDesc: 'This action cannot be undone. Are you sure you want to remove this CV document permanently?',
    enterNewName: 'Enter new document name',
    untitledCv: 'Untitled CV',
    lastModified: 'Last updated',

    // Create Page
    backToDashboard: 'Back to Dashboard',
    createTitle: 'Create New CV Document',
    createDesc: 'Give your document a title to organize it on your dashboard. You will start with a fresh, empty workspace.',
    cvNameLabel: 'CV Document Name',
    cvNamePlaceholder: 'e.g. Senior Software Engineer 2026',
    cvNameHint: 'You can rename this document at any time.',
    createBtn: 'Create & Open Editor',
    creatingBtn: 'Creating...',

    // Form Editor - Sections
    personalInfoTitle: 'Personal Information',
    personalInfoDesc: 'Your primary contact details and professional identity',
    fullNameLabel: 'Full Name',
    fullNamePlaceholder: 'e.g. John Doe',
    jobTitleLabel: 'Job Title / Headline',
    jobTitlePlaceholder: 'e.g. Senior Software Engineer',
    emailLabel: 'Email Address',
    emailPlaceholder: 'e.g. john.doe@example.com',
    phoneLabel: 'Phone Number',
    phonePlaceholder: 'e.g. +1 (555) 019-2834',
    locationLabel: 'Location / City',
    locationPlaceholder: 'e.g. New York, USA',
    linksTitle: 'Websites & Social Links',
    addLinkBtn: 'Add Link',
    linkNamePlaceholder: 'Label (e.g. LinkedIn)',
    linkUrlPlaceholder: 'e.g. linkedin.com/in/johndoe',

    summaryTitle: 'Professional Summary',
    summaryDesc: 'A concise executive overview of your background',
    summaryPlaceholder: 'Write a compelling 2-4 sentence executive summary highlighting your background, core strengths, and career objectives...',

    experienceTitle: 'Work Experience',
    experienceDesc: 'Employment history, roles, and major accomplishments',
    addPositionBtn: 'Add Position',
    companyLabel: 'Company / Organization',
    companyPlaceholder: 'e.g. Acme Corporation',
    positionLabel: 'Position / Role',
    positionPlaceholder: 'e.g. Senior Frontend Engineer',
    locationCityLabel: 'Location (Optional)',
    locationCityPlaceholder: 'e.g. San Francisco, CA',
    currentWorkLabel: 'Currently working here',
    bulletPointsLabel: 'Responsibilities & Achievements (Bullet Points)',
    addBulletBtn: 'Add Bullet Point',
    bulletPlaceholder: 'Describe key responsibilities or measurable achievements (e.g. Spearheaded, Engineered...)',

    educationTitle: 'Education',
    educationDesc: 'Degrees, institutions, and academic achievements',
    addEducationBtn: 'Add Education',
    institutionLabel: 'School / University',
    institutionPlaceholder: 'e.g. Stanford University',
    degreeLabel: 'Degree / Certification',
    degreePlaceholder: 'e.g. Bachelor of Science',
    fieldOfStudyLabel: 'Field of Study / Major',
    fieldOfStudyPlaceholder: 'e.g. Computer Science',
    gpaLabel: 'GPA / Grade (Optional)',
    gpaPlaceholder: 'e.g. 3.85 / 4.00',
    notesLabel: 'Coursework, Honors, or Notes (Optional)',
    notesPlaceholder: 'Describe relevant coursework, honors, or thesis achievements...',

    skillsTitle: 'Skills',
    skillsDesc: 'Technical and professional competencies grouped by category',
    addSkillCategoryBtn: 'Add Skill Category',
    categoryNamePlaceholder: 'Category Name (e.g. Programming Languages)',
    skillItemsPlaceholder: 'Items separated by commas (e.g. HTML, CSS, React, Next.js, Node.js)',

    projectsTitle: 'Projects',
    projectsDesc: 'Personal, open-source, or commercial project highlights',
    addProjectBtn: 'Add Project',
    projectTitleLabel: 'Project Name',
    projectTitlePlaceholder: 'e.g. Enterprise E-Commerce Platform',
    projectRoleLabel: 'Role in Project',
    projectRolePlaceholder: 'e.g. Lead Full-Stack Architect',
    technologiesLabel: 'Technologies Used',
    technologiesPlaceholder: 'e.g. React, TypeScript, Next.js, PostgreSQL',
    projectLinkLabel: 'Project Link / Demo (Optional)',
    projectLinkPlaceholder: 'e.g. github.com/username/project',
    projectDescLabel: 'Description',
    projectDescPlaceholder: 'Explain project objectives, architecture, and deliverables...',

    certificationsTitle: 'Certifications',
    certificationsDesc: 'Licenses, professional certifications, and credentials',
    addCertificationBtn: 'Add Certification',
    certNameLabel: 'Certification Name',
    certNamePlaceholder: 'e.g. AWS Certified Solutions Architect',
    certIssuerLabel: 'Issuing Organization',
    certIssuerPlaceholder: 'e.g. Amazon Web Services',
    certDateLabel: 'Issue Date',
    certUrlLabel: 'Credential URL / ID',
    certUrlPlaceholder: 'e.g. aws.amazon.com/verify/123456',

    languagesTitle: 'Languages',
    languagesDesc: 'Language proficiencies and fluency levels',
    addLanguageBtn: 'Add Language',
    languageNameLabel: 'Language',
    languageNamePlaceholder: 'e.g. English, Indonesian, Japanese',
    languageProficiencyLabel: 'Proficiency Level',
    proficiencyNative: 'Native / Bilingual',
    proficiencyFluent: 'Full Professional Proficiency',
    proficiencyIntermediate: 'Professional Working Proficiency',
    proficiencyBasic: 'Elementary Proficiency',

    customSectionsTitle: 'Custom Sections',
    addCustomSectionBtn: 'Add Custom Section',
    sectionTitlePlaceholder: 'Section Title (e.g. Publications, Volunteer Work)',
    itemTitlePlaceholder: 'Item Title / Role',
    itemSubtitlePlaceholder: 'Organization / Subtitle',
    itemDatePlaceholder: 'Date / Period',
    itemDescPlaceholder: 'Description or highlights...',
    addItemBtn: 'Add Item',

    manageSectionsTitle: 'Manage CV Sections',
    manageSectionsDesc: 'Enable or disable sections to customize your layout',
    hideSection: 'Hide section',
    showSection: 'Show section',
    removeItem: 'Remove',

    // Month & Date Picker
    startDate: 'Start Date',
    endDate: 'End Date',
    month: 'Month',
    year: 'Year',
    present: 'Present',
    currentlyActive: 'Currently Active / Ongoing',

    // AI Enhancement
    aiEnhanceBtn: 'AI Enhance',
    aiEnhancingBtn: 'Enhancing...',
    aiModalTitle: 'AI Enhance',
    aiAutoTranslatedBadge: 'Auto-Translated to English',
    aiPoweredBySubtitle: 'Powered by Gemini Flash 3.8 • Executive CV Standards',
    originalDraftHeader: 'Original Draft (Input)',
    aiEnhancedVersionHeader: 'AI Enhanced Version (Professional Executive English)',
    clickApplyNotice: 'Click Apply to update this field with the professional English version',
    keepOriginalBtn: 'Keep Original',
    applyChangesBtn: 'Apply Changes',
    aiFailedError: 'AI enhancement failed. Please try again.',

    // Preview Container
    templateLabel: 'Template:',
    chooseCvTemplate: 'Choose CV Template',
    zoomInTooltip: 'Zoom In',
    zoomOutTooltip: 'Zoom Out',
    resetZoomTooltip: 'Reset Zoom',
    pageWord: 'Page',
    ofWord: 'of',
  },
  id: {
    // Brand
    brandName: 'CV Sudarah Sontoloyoh',

    // Top Nav / Header
    dashboard: 'Dasbor',
    documentName: 'Nama Dokumen',
    renameTooltip: 'Klik untuk mengubah nama dokumen',
    saving: 'Menyimpan...',
    saved: 'Tersimpan',
    storageError: 'Gagal Menyimpan',
    editor: 'Editor',
    preview: 'Pratinjau',
    printPage: 'Cetak Halaman',
    printTooltip: 'Cetak atau Simpan sebagai PDF via peramban',
    downloadPdf: 'Unduh PDF',
    exporting: 'Mengekspor...',
    preparingPdf: 'Menyiapkan PDF...',
    formTab: 'Formulir',
    previewTab: 'Pratinjau CV',

    // Dashboard
    documentsTitle: 'Dokumen',
    documentsDesc: 'Buat, kelola, dan ekspor dokumen kurikulum vitae universal Anda.',
    docCountSingle: 'Dokumen',
    docCountPlural: 'Dokumen',
    createNewCv: 'Buat CV Baru',
    noDocsTitle: 'Belum Ada Dokumen CV',
    noDocsDesc: 'Buat dokumen CV pertama Anda untuk mulai membangun profil profesional dari awal. Semua data tersimpan otomatis.',
    loadingDocs: 'Memuat dokumen...',
    rename: 'Ubah Nama',
    duplicate: 'Duplikat',
    delete: 'Hapus',
    cancel: 'Batal',
    save: 'Simpan',
    confirmDeleteTitle: 'Hapus Dokumen CV?',
    confirmDeleteDesc: 'Tindakan ini tidak dapat dibatalkan. Apakah Anda yakin ingin menghapus dokumen CV ini secara permanen?',
    enterNewName: 'Masukkan nama dokumen baru',
    untitledCv: 'CV Tanpa Judul',
    lastModified: 'Terakhir diperbarui',

    // Create Page
    backToDashboard: 'Kembali ke Dasbor',
    createTitle: 'Buat Dokumen CV Baru',
    createDesc: 'Beri judul dokumen untuk merapikannya di dasbor Anda. Anda akan mulai dengan lembar kerja baru yang bersih.',
    cvNameLabel: 'Nama Dokumen CV',
    cvNamePlaceholder: 'cth. Senior Software Engineer 2026',
    cvNameHint: 'Anda dapat mengubah nama dokumen ini kapan saja.',
    createBtn: 'Buat & Buka Editor',
    creatingBtn: 'Membuat...',

    // Form Editor - Sections
    personalInfoTitle: 'Informasi Pribadi',
    personalInfoDesc: 'Detail kontak utama dan identitas profesional Anda',
    fullNameLabel: 'Nama Lengkap',
    fullNamePlaceholder: 'cth. John Doe',
    jobTitleLabel: 'Posisi / Jabatan',
    jobTitlePlaceholder: 'cth. Senior Software Engineer',
    emailLabel: 'Alamat Email',
    emailPlaceholder: 'cth. john.doe@example.com',
    phoneLabel: 'Nomor Telepon',
    phonePlaceholder: 'cth. +62 812 3456 7890',
    locationLabel: 'Lokasi / Kota',
    locationPlaceholder: 'cth. Jakarta, Indonesia',
    linksTitle: 'Tautan & Media Sosial',
    addLinkBtn: 'Tambah Tautan',
    linkNamePlaceholder: 'Label (cth. LinkedIn)',
    linkUrlPlaceholder: 'cth. linkedin.com/in/johndoe',

    summaryTitle: 'Ringkasan Profesional',
    summaryDesc: 'Ikhtisar eksekutif ringkas tentang latar belakang Anda',
    summaryPlaceholder: 'Tulis 2-4 kalimat yang menyoroti latar belakang, keahlian utama, dan tujuan karier Anda...',

    experienceTitle: 'Pengalaman Kerja',
    experienceDesc: 'Riwayat pekerjaan, peran, dan pencapaian utama',
    addPositionBtn: 'Tambah Posisi',
    companyLabel: 'Perusahaan / Organisasi',
    companyPlaceholder: 'cth. Acme Corporation',
    positionLabel: 'Jabatan / Peran',
    positionPlaceholder: 'cth. Senior Frontend Engineer',
    locationCityLabel: 'Lokasi (Opsional)',
    locationCityPlaceholder: 'cth. Jakarta, Indonesia',
    currentWorkLabel: 'Masih bekerja di sini',
    bulletPointsLabel: 'Tanggung Jawab & Pencapaian (Poin-Poin)',
    addBulletBtn: 'Tambah Poin',
    bulletPlaceholder: 'Jelaskan tanggung jawab utama atau pencapaian terukur (cth. Memimpin, Merancang...)',

    educationTitle: 'Pendidikan',
    educationDesc: 'Gelar, institusi, dan pencapaian akademik',
    addEducationBtn: 'Tambah Pendidikan',
    institutionLabel: 'Sekolah / Universitas',
    institutionPlaceholder: 'cth. Universitas Indonesia',
    degreeLabel: 'Gelar / Sertifikasi',
    degreePlaceholder: 'cth. Sarjana Komputer',
    fieldOfStudyLabel: 'Bidang Studi / Jurusan',
    fieldOfStudyPlaceholder: 'cth. Ilmu Komputer',
    gpaLabel: 'IPK / Nilai (Opsional)',
    gpaPlaceholder: 'cth. 3.85 / 4.00',
    notesLabel: 'Mata Kuliah, Penghargaan, atau Catatan (Opsional)',
    notesPlaceholder: 'Jelaskan mata kuliah relevan, penghargaan, atau pencapaian skripsi...',

    skillsTitle: 'Keahlian',
    skillsDesc: 'Kompetensi teknis dan profesional yang dikelompokkan berdasarkan kategori',
    addSkillCategoryBtn: 'Tambah Kategori Keahlian',
    categoryNamePlaceholder: 'Nama Kategori (cth. Bahasa Pemrograman)',
    skillItemsPlaceholder: 'Daftar dipisahkan koma (cth. HTML, CSS, React, Next.js, Node.js)',

    projectsTitle: 'Proyek',
    projectsDesc: 'Sorotan proyek pribadi, sumber terbuka, atau komersial',
    addProjectBtn: 'Tambah Proyek',
    projectTitleLabel: 'Nama Proyek',
    projectTitlePlaceholder: 'cth. Platform E-Commerce Enterprise',
    projectRoleLabel: 'Peran dalam Proyek',
    projectRolePlaceholder: 'cth. Lead Full-Stack Architect',
    technologiesLabel: 'Teknologi yang Digunakan',
    technologiesPlaceholder: 'cth. React, TypeScript, Next.js, PostgreSQL',
    projectLinkLabel: 'Tautan Proyek / Demo (Opsional)',
    projectLinkPlaceholder: 'cth. github.com/username/project',
    projectDescLabel: 'Deskripsi',
    projectDescPlaceholder: 'Jelaskan tujuan proyek, arsitektur, dan hasil kerja...',

    certificationsTitle: 'Sertifikasi',
    certificationsDesc: 'Lisensi, sertifikasi profesional, dan kredensial',
    addCertificationBtn: 'Tambah Sertifikasi',
    certNameLabel: 'Nama Sertifikasi',
    certNamePlaceholder: 'cth. AWS Certified Solutions Architect',
    certIssuerLabel: 'Organisasi Penerbit',
    certIssuerPlaceholder: 'cth. Amazon Web Services',
    certDateLabel: 'Tanggal Terbit',
    certUrlLabel: 'URL / ID Kredensial',
    certUrlPlaceholder: 'cth. aws.amazon.com/verify/123456',

    languagesTitle: 'Bahasa',
    languagesDesc: 'Kemampuan bahasa dan tingkat kemahiran',
    addLanguageBtn: 'Tambah Bahasa',
    languageNameLabel: 'Bahasa',
    languageNamePlaceholder: 'cth. Bahasa Inggris, Bahasa Indonesia',
    languageProficiencyLabel: 'Tingkat Kemahiran',
    proficiencyNative: 'Penutur Asli / Dwibahasa',
    proficiencyFluent: 'Kemahiran Profesional Penuh',
    proficiencyIntermediate: 'Kemahiran Kerja Profesional',
    proficiencyBasic: 'Kemahiran Dasar',

    customSectionsTitle: 'Bagian Khusus',
    addCustomSectionBtn: 'Tambah Bagian Khusus',
    sectionTitlePlaceholder: 'Judul Bagian (cth. Publikasi, Relawan)',
    itemTitlePlaceholder: 'Judul Item / Peran',
    itemSubtitlePlaceholder: 'Organisasi / Subjudul',
    itemDatePlaceholder: 'Tanggal / Periode',
    itemDescPlaceholder: 'Deskripsi atau sorotan...',
    addItemBtn: 'Tambah Item',

    manageSectionsTitle: 'Kelola Bagian CV',
    manageSectionsDesc: 'Aktifkan atau nonaktifkan bagian untuk menyesuaikan tata letak Anda',
    hideSection: 'Sembunyikan bagian',
    showSection: 'Tampilkan bagian',
    removeItem: 'Hapus',

    // Month & Date Picker
    startDate: 'Tanggal Mulai',
    endDate: 'Tanggal Selesai',
    month: 'Bulan',
    year: 'Tahun',
    present: 'Sekarang',
    currentlyActive: 'Sedang Aktif / Berjalan',

    // AI Enhancement
    aiEnhanceBtn: 'AI Enhance',
    aiEnhancingBtn: 'Meningkatkan...',
    aiModalTitle: 'AI Enhance',
    aiAutoTranslatedBadge: 'Otomatis Diterjemahkan ke Bahasa Inggris',
    aiPoweredBySubtitle: 'Ditenagai oleh Gemini Flash 3.8 • Standar CV Eksekutif',
    originalDraftHeader: 'Draf Asli (Masukan)',
    aiEnhancedVersionHeader: 'Versi Peningkatan AI (Bahasa Inggris Profesional)',
    clickApplyNotice: 'Klik Terapkan untuk memperbarui kolom ini dengan versi bahasa Inggris profesional',
    keepOriginalBtn: 'Pertahankan Asli',
    applyChangesBtn: 'Terapkan Perubahan',
    aiFailedError: 'Peningkatan AI gagal. Silakan coba lagi.',

    // Preview Container
    templateLabel: 'Templat:',
    chooseCvTemplate: 'Pilih Templat CV',
    zoomInTooltip: 'Perbesar',
    zoomOutTooltip: 'Perkecil',
    resetZoomTooltip: 'Reset Zoom',
    pageWord: 'Halaman',
    ofWord: 'dari',
  },
};

export type TranslationKeys = keyof typeof translations.en;

interface I18nContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: typeof translations.en;
}

const I18nContext = createContext<I18nContextType>({
  lang: 'en',
  setLang: () => {},
  t: translations.en,
});

const STORAGE_LANG_KEY = 'cv_studio_language_v1';

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>('en');

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_LANG_KEY);
      if (stored === 'en' || stored === 'id') {
        setLangState(stored);
      } else {
        // Default is strictly English as requested
        setLangState('en');
        localStorage.setItem(STORAGE_LANG_KEY, 'en');
      }
    } catch {
      // Ignore storage errors on SSR
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    try {
      localStorage.setItem(STORAGE_LANG_KEY, newLang);
      document.documentElement.lang = newLang;
    } catch {
      // Ignore storage errors
    }
  };

  const t = translations[lang] || translations.en;

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
