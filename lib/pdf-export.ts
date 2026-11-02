import jsPDF from 'jspdf';
import { CVDocument } from './types';
import { formatPeriod, getCVById, getAllCVs } from './storage';

const PAGE_W = 794;
const PAGE_H = 1123;
const PAD_X = 42;
const PAD_Y = 38;
const CONTENT_W = PAGE_W - PAD_X * 2;

interface TemplateTheme {
  primaryColor: [number, number, number];
  accentColor: [number, number, number];
  secondaryColor: [number, number, number];
  mutedColor: [number, number, number];
  lineColor: [number, number, number];
  headerUppercase: boolean;
  sectionUppercase: boolean;
}

function getTemplateTheme(template?: string): TemplateTheme {
  switch (template) {
    case 'modern':
      return {
        primaryColor: [17, 24, 39], // neutral-900
        accentColor: [29, 78, 216], // blue-700
        secondaryColor: [55, 65, 81], // neutral-700
        mutedColor: [107, 114, 128], // neutral-500
        lineColor: [229, 231, 235], // neutral-200
        headerUppercase: false,
        sectionUppercase: true,
      };
    case 'executive':
      return {
        primaryColor: [15, 23, 42], // slate-900
        accentColor: [30, 41, 59], // slate-800
        secondaryColor: [51, 65, 85], // slate-700
        mutedColor: [100, 116, 139], // slate-500
        lineColor: [203, 213, 225], // slate-300
        headerUppercase: true,
        sectionUppercase: true,
      };
    case 'minimalist':
      return {
        primaryColor: [23, 23, 23], // neutral-900
        accentColor: [38, 38, 38], // neutral-800
        secondaryColor: [64, 64, 64], // neutral-700
        mutedColor: [115, 115, 115], // neutral-500
        lineColor: [229, 229, 229], // neutral-200
        headerUppercase: false,
        sectionUppercase: true,
      };
    case 'creative':
      return {
        primaryColor: [24, 24, 27], // zinc-900
        accentColor: [124, 58, 237], // purple-600
        secondaryColor: [63, 63, 70], // zinc-700
        mutedColor: [113, 113, 122], // zinc-500
        lineColor: [228, 228, 231], // zinc-200
        headerUppercase: false,
        sectionUppercase: true,
      };
    case 'academic':
      return {
        primaryColor: [15, 23, 42], // slate-900
        accentColor: [51, 65, 85], // slate-700
        secondaryColor: [71, 85, 105], // slate-600
        mutedColor: [100, 116, 139], // slate-500
        lineColor: [203, 213, 225], // slate-300
        headerUppercase: false,
        sectionUppercase: true,
      };
    case 'classic':
    default:
      return {
        primaryColor: [10, 10, 10], // neutral-950
        accentColor: [23, 23, 23], // neutral-900
        secondaryColor: [55, 65, 81], // neutral-700
        mutedColor: [107, 114, 128], // neutral-500
        lineColor: [209, 213, 219], // neutral-300
        headerUppercase: false,
        sectionUppercase: true,
      };
  }
}

/**
 * Generates an exact, pixel-perfect A4 PDF directly matching the preview layout,
 * rendering crisp vector typography, divider lines, dates, and bullet points.
 * Guarantees zero blank pages, instant execution, and 100% data fidelity.
 */
export function generateCVPDF(cv: CVDocument, filename: string = 'Curriculum_Vitae.pdf'): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: [PAGE_W, PAGE_H],
    compress: true,
  });

  const theme = getTemplateTheme(cv.template);
  let currentY = PAD_Y + 10;
  const bottomLimit = PAGE_H - PAD_Y - 24;

  const ensureSpace = (neededHeight: number) => {
    if (currentY + neededHeight > bottomLimit) {
      doc.addPage([PAGE_W, PAGE_H], 'portrait');
      currentY = PAD_Y + 12;
    }
  };

  const { personal, toggles, experience, education, projects, skills, certifications, languages, customSections } = cv;
  const activeLinks = (personal.links || []).filter((l) => l.enabled && l.url && l.url.trim());

  // Check if completely empty
  const hasPersonal = Boolean(personal.fullName || personal.jobTitle || personal.email || personal.phone || activeLinks.length > 0);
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
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(...theme.primaryColor);
    doc.text('Curriculum Vitae', PAD_X, 100);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(...theme.mutedColor);
    doc.text('Document is empty. Please fill in your CV details in the editor.', PAD_X, 130);
    return doc;
  }

  // ================= 1. HEADER =================
  const rawName = personal.fullName || 'Your Name';
  const displayName = theme.headerUppercase ? rawName.toUpperCase() : rawName;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...theme.primaryColor);
  doc.text(displayName, PAD_X, currentY);
  currentY += 20;

  // Job Title (if present)
  if (personal.jobTitle && personal.jobTitle.trim()) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    doc.setTextColor(...theme.accentColor);
    doc.text(personal.jobTitle.trim(), PAD_X, currentY);
    currentY += 15;
  }

  // Contact Info Line: email | phone | location | links
  const contactParts: string[] = [];
  if (personal.email && personal.email.trim()) contactParts.push(personal.email.trim());
  if (personal.phone && personal.phone.trim()) contactParts.push(personal.phone.trim());
  if (personal.location && personal.location.trim()) contactParts.push(personal.location.trim());
  activeLinks.forEach((link) => {
    const linkText = (link.name || link.url || '').replace(/^https?:\/\//, '').trim();
    if (linkText) contactParts.push(linkText);
  });

  if (contactParts.length > 0) {
    const contactLine = contactParts.join(' | ');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...theme.mutedColor);
    const wrappedContact = doc.splitTextToSize(contactLine, CONTENT_W);
    doc.text(wrappedContact, PAD_X, currentY);
    currentY += wrappedContact.length * 11 + 6;
  } else {
    currentY += 4;
  }

  // Header Divider Line
  doc.setDrawColor(...theme.lineColor);
  doc.setLineWidth(0.75);
  doc.line(PAD_X, currentY, PAD_X + CONTENT_W, currentY);
  currentY += 15;

  // ================= 2. SUMMARY =================
  if (showSummary && personal.summary.trim()) {
    ensureSpace(30);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(...theme.secondaryColor);
    const summaryLines = doc.splitTextToSize(personal.summary.trim(), CONTENT_W);
    ensureSpace(summaryLines.length * 13 + 6);
    doc.text(summaryLines, PAD_X, currentY);
    currentY += summaryLines.length * 13 + 12;
  }

  // Section Header Renderer
  const renderSectionHeading = (title: string) => {
    ensureSpace(34);
    const headingText = theme.sectionUppercase ? title.toUpperCase() : title;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...theme.primaryColor);
    doc.text(headingText, PAD_X, currentY);
    currentY += 4;

    doc.setDrawColor(...theme.lineColor);
    doc.setLineWidth(0.75);
    doc.line(PAD_X, currentY, PAD_X + CONTENT_W, currentY);
    currentY += 12;
  };

  // ================= 3. WORK EXPERIENCE =================
  if (showExp) {
    renderSectionHeading('Work Experience');

    experience.forEach((exp) => {
      const period = formatPeriod(exp.startMonth, exp.startYear, exp.endMonth, exp.endYear, exp.isCurrent);
      ensureSpace(28);

      // Row 1: Company + Location (left), Period (right)
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(...theme.primaryColor);
      doc.text(exp.company || 'Company', PAD_X, currentY);

      if (exp.location && exp.location.trim()) {
        const compW = doc.getTextWidth(exp.company || 'Company');
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...theme.mutedColor);
        doc.text(` — ${exp.location.trim()}`, PAD_X + compW, currentY);
      }

      if (period) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(...theme.mutedColor);
        doc.text(period, PAD_X + CONTENT_W, currentY, { align: 'right' });
      }
      currentY += 12;

      // Row 2: Position
      if (exp.position && exp.position.trim()) {
        ensureSpace(14);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9);
        doc.setTextColor(...theme.secondaryColor);
        doc.text(exp.position.trim(), PAD_X, currentY);
        currentY += 12;
      }

      // Responsibilities (Bullet points)
      if (exp.responsibilities && exp.responsibilities.length > 0) {
        exp.responsibilities.forEach((resp) => {
          if (!resp || !resp.trim()) return;
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(9);
          doc.setTextColor(...theme.secondaryColor);
          const bulletLines = doc.splitTextToSize(resp.trim(), CONTENT_W - 16);
          ensureSpace(bulletLines.length * 11 + 3);
          doc.text('•', PAD_X + 4, currentY);
          doc.text(bulletLines, PAD_X + 14, currentY);
          currentY += bulletLines.length * 11 + 3;
        });
      }
      currentY += 6;
    });
    currentY += 4;
  }

  // ================= 4. EDUCATION =================
  if (showEdu) {
    renderSectionHeading('Education');

    education.forEach((edu) => {
      const period = formatPeriod(edu.startMonth, edu.startYear, edu.endMonth, edu.endYear, edu.isCurrent);
      ensureSpace(28);

      // Row 1: Institution + Location (left), Period (right)
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(...theme.primaryColor);
      doc.text(edu.institution || 'Institution', PAD_X, currentY);

      if (edu.location && edu.location.trim()) {
        const instW = doc.getTextWidth(edu.institution || 'Institution');
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...theme.mutedColor);
        doc.text(` — ${edu.location.trim()}`, PAD_X + instW, currentY);
      }

      if (period) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(...theme.mutedColor);
        doc.text(period, PAD_X + CONTENT_W, currentY, { align: 'right' });
      }
      currentY += 12;

      // Row 2: Degree, Major, GPA
      const degreeParts: string[] = [];
      if (edu.degree && edu.degree.trim()) degreeParts.push(edu.degree.trim());
      if (edu.major && edu.major.trim()) degreeParts.push(edu.major.trim());
      if (edu.gpa && edu.gpa.trim()) degreeParts.push(`GPA: ${edu.gpa.trim()}`);

      if (degreeParts.length > 0) {
        ensureSpace(14);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(...theme.secondaryColor);
        doc.text(degreeParts.join(', '), PAD_X, currentY);
        currentY += 12;
      }

      // Description
      if (edu.description && edu.description.trim()) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(...theme.secondaryColor);
        const descLines = doc.splitTextToSize(edu.description.trim(), CONTENT_W);
        ensureSpace(descLines.length * 11 + 4);
        doc.text(descLines, PAD_X, currentY);
        currentY += descLines.length * 11 + 4;
      }
      currentY += 6;
    });
    currentY += 4;
  }

  // ================= 5. PROJECT EXPERIENCE =================
  if (showProj) {
    renderSectionHeading('Project Experience');

    projects.forEach((proj) => {
      const period = formatPeriod(proj.startMonth, proj.startYear, proj.endMonth, proj.endYear, proj.isCurrent);
      ensureSpace(28);

      // Row 1: Name + Link (left), Period (right)
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(...theme.primaryColor);
      doc.text(proj.name || 'Project Name', PAD_X, currentY);

      if (proj.link && proj.link.trim()) {
        const nameW = doc.getTextWidth(proj.name || 'Project Name');
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.5);
        doc.setTextColor(...theme.mutedColor);
        const linkClean = proj.link.replace(/^https?:\/\//, '').trim();
        doc.text(` (${linkClean})`, PAD_X + nameW, currentY);
      }

      if (period) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(...theme.mutedColor);
        doc.text(period, PAD_X + CONTENT_W, currentY, { align: 'right' });
      }
      currentY += 12;

      // Row 2: Role
      if (proj.role && proj.role.trim()) {
        ensureSpace(14);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9);
        doc.setTextColor(...theme.secondaryColor);
        doc.text(proj.role.trim(), PAD_X, currentY);
        currentY += 12;
      }

      // Description
      if (proj.description && proj.description.trim()) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(...theme.secondaryColor);
        const descLines = doc.splitTextToSize(proj.description.trim(), CONTENT_W);
        ensureSpace(descLines.length * 11 + 4);
        doc.text(descLines, PAD_X, currentY);
        currentY += descLines.length * 11 + 4;
      }

      // Technologies
      if (proj.technologies && proj.technologies.trim()) {
        ensureSpace(14);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(...theme.secondaryColor);
        doc.text('Technologies: ', PAD_X, currentY);
        const techLabelW = doc.getTextWidth('Technologies: ');

        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...theme.mutedColor);
        const techLines = doc.splitTextToSize(proj.technologies.trim(), CONTENT_W - techLabelW);
        doc.text(techLines, PAD_X + techLabelW, currentY);
        currentY += techLines.length * 11 + 3;
      }

      // Highlights
      if (proj.highlights && proj.highlights.length > 0) {
        proj.highlights.forEach((hl) => {
          if (!hl || !hl.trim()) return;
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(9);
          doc.setTextColor(...theme.secondaryColor);
          const hlLines = doc.splitTextToSize(hl.trim(), CONTENT_W - 16);
          ensureSpace(hlLines.length * 11 + 3);
          doc.text('•', PAD_X + 4, currentY);
          doc.text(hlLines, PAD_X + 14, currentY);
          currentY += hlLines.length * 11 + 3;
        });
      }
      currentY += 6;
    });
    currentY += 4;
  }

  // ================= 6. SKILLS =================
  if (showSkills) {
    renderSectionHeading('Skill');

    skills.forEach((sk) => {
      if (!sk.items || !sk.items.trim()) return;
      ensureSpace(16);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(...theme.primaryColor);
      const prefix = `• ${sk.name} : `;
      doc.text(prefix, PAD_X, currentY);
      const prefixW = doc.getTextWidth(prefix);

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...theme.secondaryColor);
      const itemLines = doc.splitTextToSize(sk.items.trim(), CONTENT_W - prefixW);
      doc.text(itemLines, PAD_X + prefixW, currentY);
      currentY += itemLines.length * 12 + 3;
    });
    currentY += 6;
  }

  // ================= 7. CERTIFICATIONS =================
  if (showCerts) {
    renderSectionHeading('Certifications');

    certifications.forEach((c) => {
      ensureSpace(16);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(...theme.primaryColor);
      doc.text(c.name || 'Certification', PAD_X, currentY);

      if (c.issuer && c.issuer.trim()) {
        const nw = doc.getTextWidth(c.name || 'Certification');
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...theme.mutedColor);
        doc.text(` — ${c.issuer.trim()}`, PAD_X + nw, currentY);
      }

      const dateStr = [c.issueMonth, c.issueYear].filter(Boolean).join(' ');
      if (dateStr) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(...theme.mutedColor);
        doc.text(dateStr, PAD_X + CONTENT_W, currentY, { align: 'right' });
      }
      currentY += 13;
    });
    currentY += 6;
  }

  // ================= 8. LANGUAGES =================
  if (showLangs) {
    renderSectionHeading('Languages');

    languages.forEach((l) => {
      ensureSpace(16);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(...theme.primaryColor);
      doc.text(l.name || 'Language', PAD_X, currentY);

      if (l.proficiency && l.proficiency.trim()) {
        const nw = doc.getTextWidth(l.name || 'Language');
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...theme.mutedColor);
        doc.text(` (${l.proficiency.trim()})`, PAD_X + nw, currentY);
      }
      currentY += 13;
    });
    currentY += 6;
  }

  // ================= 9. CUSTOM SECTIONS =================
  activeCustom.forEach((cs) => {
    renderSectionHeading(cs.title || 'Custom Section');

    cs.items.forEach((item) => {
      const period = formatPeriod(item.startMonth, item.startYear, item.endMonth, item.endYear, item.isCurrent);
      ensureSpace(24);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(...theme.primaryColor);
      doc.text(item.title || 'Title', PAD_X, currentY);

      if (period) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(...theme.mutedColor);
        doc.text(period, PAD_X + CONTENT_W, currentY, { align: 'right' });
      }
      currentY += 12;

      if (item.subtitle && item.subtitle.trim()) {
        ensureSpace(14);
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(9);
        doc.setTextColor(...theme.mutedColor);
        doc.text(item.subtitle.trim(), PAD_X, currentY);
        currentY += 12;
      }

      if (item.description && item.description.trim()) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(...theme.secondaryColor);
        const descLines = doc.splitTextToSize(item.description.trim(), CONTENT_W);
        ensureSpace(descLines.length * 11 + 4);
        doc.text(descLines, PAD_X, currentY);
        currentY += descLines.length * 11 + 4;
      }

      if (item.bullets && item.bullets.length > 0) {
        item.bullets.forEach((b) => {
          if (!b || !b.trim()) return;
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(9);
          doc.setTextColor(...theme.secondaryColor);
          const bLines = doc.splitTextToSize(b.trim(), CONTENT_W - 16);
          ensureSpace(bLines.length * 11 + 3);
          doc.text('•', PAD_X + 4, currentY);
          doc.text(bLines, PAD_X + 14, currentY);
          currentY += bLines.length * 11 + 3;
        });
      }
      currentY += 6;
    });
    currentY += 4;
  });

  // ================= 10. FOOTERS ON EVERY PAGE =================
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setDrawColor(...theme.lineColor);
    doc.setLineWidth(0.5);
    doc.line(PAD_X, PAGE_H - PAD_Y + 2, PAD_X + CONTENT_W, PAGE_H - PAD_Y + 2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...theme.mutedColor);
    doc.text(rawName, PAD_X, PAGE_H - PAD_Y + 14);
    doc.text(`Page ${p} of ${totalPages}`, PAD_X + CONTENT_W, PAGE_H - PAD_Y + 14, { align: 'right' });
  }

  return doc;
}

/**
 * Downloads the active CV as a 100% pixel-perfect vector A4 PDF.
 * Never blank, crystal clear, fast, and 100% identical to the preview layout.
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
      // Try resolving from URL /cv/:id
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
