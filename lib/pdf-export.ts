import jsPDF from 'jspdf';
import { CVDocument } from './types';
import { formatPeriod, getCVById, getAllCVs } from './storage';

const PAGE_W = 595.28; // Standar A4 dalam satuan pt (72 DPI) atau tetap gunakan 794 jika proyek Anda berbasis px
const PAGE_H = 841.89;

// Catatan: Kita tetap menggunakan ukuran kanvas Anda (794 x 1123) agar 100% konsisten dengan preview web Anda
const CANVAS_W = 794;
const CANVAS_H = 1123;
const PAD_X = 44;
const PAD_Y = 42;
const CONTENT_W = CANVAS_W - PAD_X * 2;

type TemplateId = 'classic' | 'modern' | 'executive' | 'minimalist' | 'creative' | 'academic';

interface TemplateConfig {
  id: TemplateId;
  fontFamily: 'helvetica' | 'times';
  primaryColor: [number, number, number];
  accentColor: [number, number, number];
  secondaryColor: [number, number, number];
  mutedColor: [number, number, number];
  lineColor: [number, number, number];
  headerAlign: 'left' | 'center';
  headerUppercase: boolean;
  sectionUppercase: boolean;
  sectionStyle: 'underline' | 'accent-bar' | 'thick-bottom' | 'minimal' | 'pill-underline';
  showSummaryHeading: boolean;
  skillTitle: string;
  contactSeparator: string;
  justifyText: boolean;
  showFooter: boolean;
  topBannerColor?: [number, number, number];
}

function getTemplateConfig(template?: string): TemplateConfig {
  switch (template) {
    case 'modern':
      // Gaya FAANG / Big Tech (Google, Meta, Tokopedia, GoTo)
      return {
        id: 'modern',
        fontFamily: 'helvetica',
        primaryColor: [15, 23, 42], // slate-900
        accentColor: [37, 99, 235], // blue-600
        secondaryColor: [51, 65, 85], // slate-700
        mutedColor: [100, 116, 139], // slate-500
        lineColor: [226, 232, 240], // slate-200
        headerAlign: 'left',
        headerUppercase: false,
        sectionUppercase: true,
        sectionStyle: 'accent-bar',
        showSummaryHeading: true,
        skillTitle: 'TECHNICAL SKILLS',
        contactSeparator: '  •  ',
        justifyText: true,
        showFooter: true,
      };

    case 'executive':
      // Gaya Harvard / McKinsey / Corporate Multinasional
      return {
        id: 'executive',
        fontFamily: 'times',
        primaryColor: [10, 10, 10],
        accentColor: [30, 41, 59],
        secondaryColor: [38, 38, 38],
        mutedColor: [82, 82, 91],
        lineColor: [24, 24, 27],
        headerAlign: 'center',
        headerUppercase: true,
        sectionUppercase: true,
        sectionStyle: 'thick-bottom',
        showSummaryHeading: true,
        skillTitle: 'CORE COMPETENCIES & SKILLS',
        contactSeparator: '  |  ',
        justifyText: true,
        showFooter: true,
      };

    case 'minimalist':
      // Gaya Swiss Clean / International Remote Tech
      return {
        id: 'minimalist',
        fontFamily: 'helvetica',
        primaryColor: [23, 23, 23],
        accentColor: [64, 64, 64],
        secondaryColor: [64, 64, 64],
        mutedColor: [115, 115, 115],
        lineColor: [229, 229, 229],
        headerAlign: 'left',
        headerUppercase: false,
        sectionUppercase: true,
        sectionStyle: 'minimal',
        showSummaryHeading: false,
        skillTitle: 'SKILLS',
        contactSeparator: '   ·   ',
        justifyText: true,
        showFooter: false,
      };

    case 'creative':
      // Gaya Product Designer / Full-Stack UI/UX Engineer
      return {
        id: 'creative',
        fontFamily: 'helvetica',
        primaryColor: [24, 24, 27], // zinc-900
        accentColor: [109, 40, 217], // violet-700
        secondaryColor: [63, 63, 70], // zinc-700
        mutedColor: [113, 113, 122], // zinc-500
        lineColor: [228, 228, 231], // zinc-200
        headerAlign: 'left',
        headerUppercase: false,
        sectionUppercase: true,
        sectionStyle: 'pill-underline',
        showSummaryHeading: true,
        skillTitle: 'SKILLS & TOOLKIT',
        contactSeparator: '  •  ',
        justifyText: true,
        showFooter: true,
        topBannerColor: [109, 40, 217],
      };

    case 'academic':
      // Gaya Riset / S2 / Beasiswa Internasional / R&D
      return {
        id: 'academic',
        fontFamily: 'times',
        primaryColor: [0, 0, 0],
        accentColor: [30, 41, 59],
        secondaryColor: [20, 20, 20],
        mutedColor: [75, 85, 99],
        lineColor: [100, 116, 139],
        headerAlign: 'center',
        headerUppercase: false,
        sectionUppercase: true,
        sectionStyle: 'underline',
        showSummaryHeading: true,
        skillTitle: 'TECHNICAL SKILLS & COMPETENCIES',
        contactSeparator: '  |  ',
        justifyText: true,
        showFooter: true,
      };

    case 'classic':
    default:
      // 100% PERSIS SEPERTI PDF CV_JoshuaHotama.pdf
      return {
        id: 'classic',
        fontFamily: 'helvetica',
        primaryColor: [15, 15, 15],
        accentColor: [30, 30, 30],
        secondaryColor: [45, 45, 45],
        mutedColor: [105, 105, 105],
        lineColor: [200, 200, 200],
        headerAlign: 'left',
        headerUppercase: false,
        sectionUppercase: false,
        sectionStyle: 'underline',
        showSummaryHeading: false,
        skillTitle: 'Skill', // Persis "Skill" seperti di PDF Anda
        contactSeparator: ' | ',
        justifyText: true,
        showFooter: false, // Persis PDF Anda: bersih tanpa footer nomor halaman
      };
  }
}

/**
 * Generates an exact, pixel-perfect A4 PDF.
 * - 'classic' matches CV_JoshuaHotama.pdf 100% down to the typography, separators, and spacing.
 * - Other templates adapt layout, fonts, headers, and visual hierarchy for top-tier companies.
 */
export function generateCVPDF(cv: CVDocument, filename: string = 'Curriculum_Vitae.pdf'): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: [CANVAS_W, CANVAS_H],
    compress: true,
  });

  const cfg = getTemplateConfig(cv.template);
  const f = cfg.fontFamily;
  let currentY = PAD_Y + 14;
  const bottomLimit = cfg.showFooter ? CANVAS_H - PAD_Y - 28 : CANVAS_H - PAD_Y;

  const drawTopBannerIfNeeded = () => {
    if (cfg.topBannerColor) {
      doc.setFillColor(...cfg.topBannerColor);
      doc.rect(0, 0, CANVAS_W, 8, 'F');
    }
  };

  drawTopBannerIfNeeded();

  const ensureSpace = (neededHeight: number) => {
    if (currentY + neededHeight > bottomLimit) {
      doc.addPage([CANVAS_W, CANVAS_H], 'portrait');
      drawTopBannerIfNeeded();
      currentY = PAD_Y + 16;
    }
  };

  const { personal, toggles, experience, education, projects, skills, certifications, languages, customSections } = cv;
  const activeLinks = (personal.links || []).filter((l) => l.enabled && l.url && l.url.trim());

  const hasPersonal = Boolean(
    personal.fullName || personal.jobTitle || personal.email || personal.phone || activeLinks.length > 0
  );
  const showSummary = toggles.summary && Boolean(personal.summary && personal.summary.trim());
  const showExp = toggles.experience && experience && experience.length > 0;
  const showEdu = toggles.education && education && education.length > 0;
  const showProj = toggles.projects && projects && projects.length > 0;
  const showSkills = toggles.skills && skills && skills.some((s) => s.items && s.items.trim());
  const showCerts = toggles.certifications && certifications && certifications.length > 0;
  const showLangs = toggles.languages && languages && languages.length > 0;
  const activeCustom = (customSections || []).filter((cs) => cs.enabled && cs.items && cs.items.length > 0);

  const isCompletelyEmpty =
    !hasPersonal &&
    !showSummary &&
    !showExp &&
    !showEdu &&
    !showProj &&
    !showSkills &&
    !showCerts &&
    !showLangs &&
    activeCustom.length === 0;

  if (isCompletelyEmpty) {
    doc.setFont(f, 'bold');
    doc.setFontSize(22);
    doc.setTextColor(...cfg.primaryColor);
    doc.text('Curriculum Vitae', PAD_X, 100);

    doc.setFont(f, 'normal');
    doc.setFontSize(11);
    doc.setTextColor(...cfg.mutedColor);
    doc.text('Document is empty. Please fill in your CV details in the editor.', PAD_X, 130);
    return doc;
  }

  // Helper untuk merender paragraf (mendukung rata kiri maupun justify)
  const renderParagraph = (
    text: string,
    x: number,
    maxWidth: number,
    fontSize: number,
    lineHeight: number,
    color: [number, number, number]
  ) => {
    doc.setFont(f, 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);
    const lines: string[] = doc.splitTextToSize(text, maxWidth);
    ensureSpace(lines.length * lineHeight + 4);

    if (cfg.justifyText && lines.length > 1) {
      doc.text(text, x, currentY, { maxWidth, align: 'justify', lineHeightFactor: lineHeight / fontSize });
    } else {
      lines.forEach((line, idx) => {
        doc.text(line, x, currentY + idx * lineHeight);
      });
    }
    currentY += lines.length * lineHeight;
  };

  // Helper untuk merender bullet point yang rapi
  const renderBullet = (text: string, fontSize: number = 9.5, lineHeight: number = 13.5) => {
    doc.setFont(f, 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(...cfg.secondaryColor);

    const bulletIndent = cfg.id === 'classic' ? 13 : 4;
    const textIndent = cfg.id === 'classic' ? 23 : 14;
    const maxW = CONTENT_W - textIndent;
    const lines: string[] = doc.splitTextToSize(text.trim(), maxW);

    ensureSpace(lines.length * lineHeight + 2);
    doc.text('•', PAD_X + bulletIndent, currentY);

    if (cfg.justifyText && lines.length > 1) {
      doc.text(text.trim(), PAD_X + textIndent, currentY, {
        maxWidth: maxW,
        align: 'justify',
        lineHeightFactor: lineHeight / fontSize,
      });
    } else {
      lines.forEach((line, i) => {
        doc.text(line, PAD_X + textIndent, currentY + i * lineHeight);
      });
    }

    currentY += lines.length * lineHeight + 1.5;
  };

  // ================= 1. HEADER =================
  const rawName = (personal.fullName || 'Your Name').trim();
  const displayName = cfg.headerUppercase ? rawName.toUpperCase() : rawName;

  if (cfg.id === 'classic') {
    // HEADER CLASSIC: Persis CV_JoshuaHotama.pdf
    doc.setFont(f, 'bold');
    doc.setFontSize(20.5);
    doc.setTextColor(...cfg.primaryColor);
    doc.text(displayName, PAD_X, currentY);
    currentY += 18;

    const contactParts: string[] = [];
    if (personal.jobTitle && personal.jobTitle.trim()) contactParts.push(personal.jobTitle.trim());
    if (personal.email && personal.email.trim()) contactParts.push(personal.email.trim());
    if (personal.phone && personal.phone.trim()) contactParts.push(personal.phone.trim());
    if (personal.location && personal.location.trim()) contactParts.push(personal.location.trim());
    activeLinks.forEach((link) => {
      const linkText = (link.url || link.name || '').replace(/^https?:\/\//, '').replace(/\/$/, '').trim();
      if (linkText) contactParts.push(linkText);
    });

    if (contactParts.length > 0) {
      const contactLine = contactParts.join(' | ');
      doc.setFont(f, 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(...cfg.mutedColor);
      const wrappedContact: string[] = doc.splitTextToSize(contactLine, CONTENT_W);
      wrappedContact.forEach((line, idx) => {
        doc.text(line, PAD_X, currentY + idx * 13);
      });
      currentY += wrappedContact.length * 13 + 8;
    } else {
      currentY += 8;
    }
  } else if (cfg.headerAlign === 'center') {
    // HEADER EXECUTIVE & ACADEMIC (Centered Formal)
    const centerX = CANVAS_W / 2;
    doc.setFont(f, 'bold');
    doc.setFontSize(cfg.id === 'executive' ? 22 : 20);
    doc.setTextColor(...cfg.primaryColor);
    doc.text(displayName, centerX, currentY, { align: 'center' });
    currentY += 16;

    if (personal.jobTitle && personal.jobTitle.trim()) {
      doc.setFont(f, 'italic');
      doc.setFontSize(11);
      doc.setTextColor(...cfg.secondaryColor);
      doc.text(personal.jobTitle.trim(), centerX, currentY, { align: 'center' });
      currentY += 14;
    }

    const contactParts: string[] = [];
    if (personal.location && personal.location.trim()) contactParts.push(personal.location.trim());
    if (personal.email && personal.email.trim()) contactParts.push(personal.email.trim());
    if (personal.phone && personal.phone.trim()) contactParts.push(personal.phone.trim());
    activeLinks.forEach((link) => {
      const linkText = (link.url || link.name || '').replace(/^https?:\/\//, '').replace(/\/$/, '').trim();
      if (linkText) contactParts.push(linkText);
    });

    if (contactParts.length > 0) {
      const contactLine = contactParts.join(cfg.contactSeparator);
      doc.setFont(f, 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(...cfg.mutedColor);
      const wrappedContact: string[] = doc.splitTextToSize(contactLine, CONTENT_W);
      wrappedContact.forEach((line, idx) => {
        doc.text(line, centerX, currentY + idx * 12.5, { align: 'center' });
      });
      currentY += wrappedContact.length * 12.5 + 10;
    } else {
      currentY += 8;
    }
  } else {
    // HEADER MODERN, MINIMALIST, CREATIVE
    doc.setFont(f, 'bold');
    doc.setFontSize(23);
    doc.setTextColor(...cfg.primaryColor);
    doc.text(displayName, PAD_X, currentY);
    currentY += 17;

    if (personal.jobTitle && personal.jobTitle.trim()) {
      doc.setFont(f, 'bold');
      doc.setFontSize(11.5);
      doc.setTextColor(...cfg.accentColor);
      doc.text(personal.jobTitle.trim(), PAD_X, currentY);
      currentY += 15;
    }

    const contactParts: string[] = [];
    if (personal.email && personal.email.trim()) contactParts.push(personal.email.trim());
    if (personal.phone && personal.phone.trim()) contactParts.push(personal.phone.trim());
    if (personal.location && personal.location.trim()) contactParts.push(personal.location.trim());
    activeLinks.forEach((link) => {
      const linkText = (link.url || link.name || '').replace(/^https?:\/\//, '').replace(/\/$/, '').trim();
      if (linkText) contactParts.push(linkText);
    });

    if (contactParts.length > 0) {
      const contactLine = contactParts.join(cfg.contactSeparator);
      doc.setFont(f, 'normal');
      doc.setFontSize(9.2);
      doc.setTextColor(...cfg.mutedColor);
      const wrappedContact: string[] = doc.splitTextToSize(contactLine, CONTENT_W);
      wrappedContact.forEach((line, idx) => {
        doc.text(line, PAD_X, currentY + idx * 12.5);
      });
      currentY += wrappedContact.length * 12.5 + 10;
    } else {
      currentY += 8;
    }
  }

  // ================= SECTION HEADING RENDERER =================
  const renderSectionHeading = (rawTitle: string) => {
    ensureSpace(40);
    const title = cfg.sectionUppercase ? rawTitle.toUpperCase() : rawTitle;

    if (cfg.sectionStyle === 'underline') {
      // Digunakan oleh CLASSIC & ACADEMIC: Title di atas, garis penuh di bawahnya
      doc.setFont(f, 'bold');
      doc.setFontSize(cfg.id === 'classic' ? 11.5 : 11);
      doc.setTextColor(...cfg.primaryColor);
      doc.text(title, PAD_X, currentY);
      currentY += 4.5;

      doc.setDrawColor(...cfg.lineColor);
      doc.setLineWidth(0.75);
      doc.line(PAD_X, currentY, PAD_X + CONTENT_W, currentY);
      currentY += 14;
    } else if (cfg.sectionStyle === 'accent-bar') {
      // Digunakan oleh MODERN: Bar vertikal biru di kiri + garis halus
      doc.setFillColor(...cfg.accentColor);
      doc.rect(PAD_X, currentY - 9, 3.5, 12, 'F');

      doc.setFont(f, 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(...cfg.primaryColor);
      doc.text(title, PAD_X + 9, currentY);
      currentY += 5;

      doc.setDrawColor(...cfg.lineColor);
      doc.setLineWidth(0.6);
      doc.line(PAD_X, currentY, PAD_X + CONTENT_W, currentY);
      currentY += 14;
    } else if (cfg.sectionStyle === 'thick-bottom') {
      // Digunakan oleh EXECUTIVE: Garis hitam tegas ala Harvard CV
      doc.setFont(f, 'bold');
      doc.setFontSize(11);
      doc.setTextColor(...cfg.primaryColor);
      doc.text(title, PAD_X, currentY);
      currentY += 4;

      doc.setDrawColor(...cfg.primaryColor);
      doc.setLineWidth(1.1);
      doc.line(PAD_X, currentY, PAD_X + CONTENT_W, currentY);
      currentY += 14;
    } else if (cfg.sectionStyle === 'pill-underline') {
      // Digunakan oleh CREATIVE: Garis aksen pendek tebal + garis tipis panjang
      doc.setFont(f, 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(...cfg.accentColor);
      doc.text(title, PAD_X, currentY);
      currentY += 4.5;

      doc.setDrawColor(...cfg.lineColor);
      doc.setLineWidth(0.6);
      doc.line(PAD_X, currentY, PAD_X + CONTENT_W, currentY);

      doc.setDrawColor(...cfg.accentColor);
      doc.setLineWidth(2);
      doc.line(PAD_X, currentY, PAD_X + 42, currentY);
      currentY += 14;
    } else {
      // Digunakan oleh MINIMALIST: Tanpa garis, tipografi bersih
      doc.setFont(f, 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(...cfg.mutedColor);
      doc.text(title, PAD_X, currentY);
      currentY += 14;
    }
  };

  // ================= 2. SUMMARY =================
  if (showSummary && personal.summary.trim()) {
    if (cfg.showSummaryHeading) {
      renderSectionHeading(cfg.id === 'executive' ? 'Executive Summary' : 'Professional Summary');
    } else {
      ensureSpace(36);
    }
    renderParagraph(personal.summary.trim(), PAD_X, CONTENT_W, 9.5, 13.5, cfg.secondaryColor);
    currentY += 12;
  }

  // ================= 3. WORK EXPERIENCE =================
  if (showExp) {
    renderSectionHeading('Work Experience');

    experience.forEach((exp, index) => {
      const period = formatPeriod(exp.startMonth, exp.startYear, exp.endMonth, exp.endYear, exp.isCurrent);
      ensureSpace(36);

      // Baris 1: Company + Location (Kiri), Period (Kanan)
      doc.setFont(f, 'bold');
      doc.setFontSize(10.2);
      doc.setTextColor(...cfg.primaryColor);
      const compName = (exp.company || 'Company').trim();
      doc.text(compName, PAD_X, currentY);

      if (exp.location && exp.location.trim()) {
        const compW = doc.getTextWidth(compName);
        doc.setFont(f, 'normal');
        doc.setFontSize(9.8);
        doc.setTextColor(...cfg.mutedColor);
        doc.text(` - ${exp.location.trim()}`, PAD_X + compW, currentY);
      }

      if (period) {
        doc.setFont(f, 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(...cfg.mutedColor);
        doc.text(period, PAD_X + CONTENT_W, currentY, { align: 'right' });
      }
      currentY += 13.5;

      // Baris 2: Position / Role
      if (exp.position && exp.position.trim()) {
        ensureSpace(15);
        doc.setFont(f, cfg.id === 'executive' || cfg.id === 'academic' ? 'italic' : 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(...(cfg.id === 'modern' || cfg.id === 'creative' ? cfg.accentColor : cfg.secondaryColor));
        doc.text(exp.position.trim(), PAD_X, currentY);
        currentY += 13.5;
      }

      // Bullet Points Responsibilities
      if (exp.responsibilities && exp.responsibilities.length > 0) {
        exp.responsibilities.forEach((resp) => {
          if (!resp || !resp.trim()) return;
          renderBullet(resp.trim(), 9.5, 13.2);
        });
      }

      currentY += index < experience.length - 1 ? 10 : 12;
    });
  }

  // ================= 4. EDUCATION =================
  if (showEdu) {
    renderSectionHeading('Education');

    education.forEach((edu, index) => {
      const period = formatPeriod(edu.startMonth, edu.startYear, edu.endMonth, edu.endYear, edu.isCurrent);
      ensureSpace(36);

      // Baris 1: Institution + Location (Kiri), Period (Kanan)
      doc.setFont(f, 'bold');
      doc.setFontSize(10.2);
      doc.setTextColor(...cfg.primaryColor);
      const instName = (edu.institution || 'Institution').trim();
      doc.text(instName, PAD_X, currentY);

      if (edu.location && edu.location.trim()) {
        const instW = doc.getTextWidth(instName);
        doc.setFont(f, 'normal');
        doc.setFontSize(9.8);
        doc.setTextColor(...cfg.mutedColor);
        doc.text(` - ${edu.location.trim()}`, PAD_X + instW, currentY);
      }

      if (period) {
        doc.setFont(f, 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(...cfg.mutedColor);
        doc.text(period, PAD_X + CONTENT_W, currentY, { align: 'right' });
      }
      currentY += 13.5;

      // Baris 2: Degree, Major, GPA (Persis: "Bachelor of Information Technology, GPA: 3.59/4.00")
      const degreeParts: string[] = [];
      if (edu.degree && edu.degree.trim()) degreeParts.push(edu.degree.trim());
      if (edu.major && edu.major.trim()) degreeParts.push(edu.major.trim());
      if (edu.gpa && edu.gpa.trim()) degreeParts.push(`GPA: ${edu.gpa.trim()}`);

      if (degreeParts.length > 0) {
        ensureSpace(15);
        doc.setFont(f, cfg.id === 'executive' || cfg.id === 'academic' ? 'italic' : 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(...cfg.secondaryColor);
        doc.text(degreeParts.join(', '), PAD_X, currentY);
        currentY += 13.5;
      }

      // Baris 3: Deskripsi Pendidikan
      if (edu.description && edu.description.trim()) {
        renderParagraph(edu.description.trim(), PAD_X, CONTENT_W, 9.5, 13.2, cfg.secondaryColor);
      }

      currentY += index < education.length - 1 ? 10 : 12;
    });
  }

  // ================= 5. PROJECT EXPERIENCE =================
  if (showProj) {
    renderSectionHeading('Project Experience');

    projects.forEach((proj, index) => {
      const period = formatPeriod(proj.startMonth, proj.startYear, proj.endMonth, proj.endYear, proj.isCurrent);
      ensureSpace(36);

      // Baris 1: Project Name + (link) di Kiri, Period di Kanan
      // Persis: "Elearning-Ku Website (elearningku.online)"
      doc.setFont(f, 'bold');
      doc.setFontSize(10.2);
      doc.setTextColor(...cfg.primaryColor);
      const projName = (proj.name || 'Project Name').trim();
      doc.text(projName, PAD_X, currentY);

      if (proj.link && proj.link.trim()) {
        const nameW = doc.getTextWidth(projName);
        const linkClean = proj.link.replace(/^https?:\/\//, '').replace(/\/$/, '').trim();
        doc.setFont(f, 'bold');
        doc.setFontSize(10.2);
        doc.setTextColor(...cfg.primaryColor);
        doc.text(` (${linkClean})`, PAD_X + nameW, currentY);
      }

      if (period) {
        doc.setFont(f, 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(...cfg.mutedColor);
        doc.text(period, PAD_X + CONTENT_W, currentY, { align: 'right' });
      }
      currentY += 13.5;

      // Baris 2: Role
      if (proj.role && proj.role.trim()) {
        ensureSpace(15);
        doc.setFont(f, cfg.id === 'executive' || cfg.id === 'academic' ? 'italic' : 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(...(cfg.id === 'modern' || cfg.id === 'creative' ? cfg.accentColor : cfg.secondaryColor));
        doc.text(proj.role.trim(), PAD_X, currentY);
        currentY += 13.5;
      }

      // Technologies (jika diisi dan bukan classic, atau jika diisi di semua template)
      if (proj.technologies && proj.technologies.trim() && cfg.id !== 'classic') {
        ensureSpace(15);
        doc.setFont(f, 'bold');
        doc.setFontSize(9);
        doc.setTextColor(...cfg.secondaryColor);
        const techLabel = 'Tech Stack: ';
        doc.text(techLabel, PAD_X, currentY);
        const techLabelW = doc.getTextWidth(techLabel);

        doc.setFont(f, 'normal');
        doc.setTextColor(...cfg.mutedColor);
        const techLines: string[] = doc.splitTextToSize(proj.technologies.trim(), CONTENT_W - techLabelW);
        techLines.forEach((line, idx) => {
          doc.text(line, PAD_X + techLabelW, currentY + idx * 12.5);
        });
        currentY += techLines.length * 12.5 + 3;
      }

      // Di PDF Classic Anda, deskripsi/highlights proyek dirender dengan bullet "•" di depannya
      const hasHighlights = proj.highlights && proj.highlights.some((h) => h && h.trim());
      if (cfg.id === 'classic') {
        if (proj.description && proj.description.trim()) {
          renderBullet(proj.description.trim(), 9.5, 13.2);
        }
        if (hasHighlights) {
          proj.highlights.forEach((hl) => {
            if (!hl || !hl.trim()) return;
            renderBullet(hl.trim(), 9.5, 13.2);
          });
        }
      } else {
        if (proj.description && proj.description.trim()) {
          renderParagraph(proj.description.trim(), PAD_X, CONTENT_W, 9.5, 13.2, cfg.secondaryColor);
          currentY += 2;
        }
        if (hasHighlights) {
          proj.highlights.forEach((hl) => {
            if (!hl || !hl.trim()) return;
            renderBullet(hl.trim(), 9.5, 13.2);
          });
        }
      }

      currentY += index < projects.length - 1 ? 10 : 12;
    });
  }

  // ================= 6. SKILLS =================
  if (showSkills) {
    renderSectionHeading(cfg.skillTitle);

    skills.forEach((sk) => {
      if (!sk.items || !sk.items.trim()) return;
      ensureSpace(18);

      const bulletX = cfg.id === 'classic' ? PAD_X + 13 : PAD_X + 4;
      const textStartX = cfg.id === 'classic' ? PAD_X + 23 : PAD_X + 14;

      doc.setFont(f, 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(...cfg.secondaryColor);
      doc.text('•', bulletX, currentY);

      // Render Nama Kategori Skill (Bold): misal "Front-End : "
      doc.setFont(f, 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(...cfg.primaryColor);
      const catLabel = sk.name ? `${sk.name.trim()} : ` : '';
      doc.text(catLabel, textStartX, currentY);
      const labelW = doc.getTextWidth(catLabel);

      // Render Daftar Skill (Normal) dengan wrapping rapi
      doc.setFont(f, 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(...cfg.secondaryColor);
      const availW = CONTENT_W - (textStartX - PAD_X) - labelW;
      const itemLines: string[] = doc.splitTextToSize(sk.items.trim(), availW);

      itemLines.forEach((line, idx) => {
        doc.text(line, textStartX + labelW, currentY + idx * 13.2);
      });

      currentY += itemLines.length * 13.2 + 2;
    });
    currentY += 10;
  }

  // ================= 7. CERTIFICATIONS =================
  if (showCerts) {
    renderSectionHeading('Certifications');

    certifications.forEach((c) => {
      ensureSpace(18);
      doc.setFont(f, 'bold');
      doc.setFontSize(9.8);
      doc.setTextColor(...cfg.primaryColor);
      const certName = (c.name || 'Certification').trim();
      doc.text(certName, PAD_X, currentY);

      if (c.issuer && c.issuer.trim()) {
        const nw = doc.getTextWidth(certName);
        doc.setFont(f, 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(...cfg.mutedColor);
        doc.text(` - ${c.issuer.trim()}`, PAD_X + nw, currentY);
      }

      const dateStr = [c.issueMonth, c.issueYear].filter(Boolean).join(' ');
      if (dateStr) {
        doc.setFont(f, 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(...cfg.mutedColor);
        doc.text(dateStr, PAD_X + CONTENT_W, currentY, { align: 'right' });
      }
      currentY += 15;
    });
    currentY += 8;
  }

  // ================= 8. LANGUAGES =================
  if (showLangs) {
    renderSectionHeading('Languages');

    languages.forEach((l) => {
      ensureSpace(18);
      doc.setFont(f, 'bold');
      doc.setFontSize(9.8);
      doc.setTextColor(...cfg.primaryColor);
      const langName = (l.name || 'Language').trim();
      doc.text(langName, PAD_X, currentY);

      if (l.proficiency && l.proficiency.trim()) {
        const nw = doc.getTextWidth(langName);
        doc.setFont(f, 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(...cfg.mutedColor);
        doc.text(` (${l.proficiency.trim()})`, PAD_X + nw, currentY);
      }
      currentY += 15;
    });
    currentY += 8;
  }

  // ================= 9. CUSTOM SECTIONS =================
  activeCustom.forEach((cs) => {
    renderSectionHeading(cs.title || 'Additional Information');

    cs.items.forEach((item, index) => {
      const period = formatPeriod(item.startMonth, item.startYear, item.endMonth, item.endYear, item.isCurrent);
      ensureSpace(32);

      doc.setFont(f, 'bold');
      doc.setFontSize(10.2);
      doc.setTextColor(...cfg.primaryColor);
      doc.text((item.title || 'Title').trim(), PAD_X, currentY);

      if (period) {
        doc.setFont(f, 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(...cfg.mutedColor);
        doc.text(period, PAD_X + CONTENT_W, currentY, { align: 'right' });
      }
      currentY += 13.5;

      if (item.subtitle && item.subtitle.trim()) {
        ensureSpace(15);
        doc.setFont(f, 'italic');
        doc.setFontSize(9.5);
        doc.setTextColor(...cfg.secondaryColor);
        doc.text(item.subtitle.trim(), PAD_X, currentY);
        currentY += 13.5;
      }

      if (item.description && item.description.trim()) {
        renderParagraph(item.description.trim(), PAD_X, CONTENT_W, 9.5, 13.2, cfg.secondaryColor);
      }

      if (item.bullets && item.bullets.length > 0) {
        item.bullets.forEach((b) => {
          if (!b || !b.trim()) return;
          renderBullet(b.trim(), 9.5, 13.2);
        });
      }

      currentY += index < cs.items.length - 1 ? 10 : 12;
    });
  });

  // ================= 10. OPTIONAL FOOTER =================
  if (cfg.showFooter) {
    const totalPages = doc.getNumberOfPages();
    for (let p = 1; p <= totalPages; p++) {
      doc.setPage(p);
      doc.setDrawColor(...cfg.lineColor);
      doc.setLineWidth(0.5);
      doc.line(PAD_X, CANVAS_H - PAD_Y + 4, PAD_X + CONTENT_W, CANVAS_H - PAD_Y + 4);

      doc.setFont(f, 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(...cfg.mutedColor);
      doc.text(rawName, PAD_X, CANVAS_H - PAD_Y + 16);
      doc.text(`Page ${p} of ${totalPages}`, PAD_X + CONTENT_W, CANVAS_H - PAD_Y + 16, { align: 'right' });
    }
  }

  return doc;
}

/**
 * Downloads the active CV as a 100% pixel-perfect vector A4 PDF.
 */
export async function downloadCVAsPDF(
  cvOrContainerId: CVDocument | string = 'cv-document-container',
  filename: string = 'Curriculum_Vitae.pdf',
  explicitCV?: CVDocument
): Promise<boolean> {
  try {
    let cvToRender: CVDocument | null = null;

    if (typeof cvOrContainerId !== 'string' && cvOrContainerId && cvOrContainerId.id) {
      cvToRender = cvOrContainerId;
    } else if (explicitCV && explicitCV.id) {
      cvToRender = explicitCV;
    } else if (typeof window !== 'undefined') {
      const match = window.location.pathname.match(/\/cv\/([^/]+)/);
      if (match && match[1]) {
        cvToRender = getCVById(match[1]);
      }
      if (!cvToRender) {
        const all = getAllCVs();
        if (all.length > 0) cvToRender = all[0];
      }
    }

    if (!cvToRender) {
      console.error('Could not locate CV document to export');
      return false;
    }

    const safeName = filename.endsWith('.pdf') ? filename : `${filename}.pdf`;
    const doc = generateCVPDF(cvToRender, safeName);
    doc.save(safeName);
    return true;
  } catch (error) {
    console.error('Error generating vector PDF:', error);
    return false;
  }
}

export function printCVDocument(): void {
  if (typeof window !== 'undefined') {
    window.print();
  }
}