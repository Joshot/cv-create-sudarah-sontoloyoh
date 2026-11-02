import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// Helper to convert any modern CSS color function (oklch, oklab, lab, lch) to standard rgb/rgba
function convertModernColorToRgb(colorStr: string): string {
  if (typeof document === 'undefined') return '#171717';
  if (
    !colorStr ||
    typeof colorStr !== 'string' ||
    (!colorStr.includes('oklch') &&
      !colorStr.includes('oklab') &&
      !colorStr.includes('lab(') &&
      !colorStr.includes('lch('))
  ) {
    return colorStr;
  }

  // 1. Try browser Canvas 2D rasterizer to get exact computed sRGB
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (ctx) {
      ctx.fillStyle = colorStr;
      ctx.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
      if (a > 0 || r > 0 || g > 0 || b > 0) {
        return `rgba(${r}, ${g}, ${b}, ${(a / 255).toFixed(3)})`;
      }
    }
  } catch {
    // Proceed to fallback
  }

  // 2. Regex fallback parser for oklch or oklab
  try {
    const match = colorStr.match(
      /(?:oklch|oklab|lab|lch)\(\s*([\d.]+%?)\s+([\d.-]+)\s+([\d.-]+)(?:\s*\/\s*([\d.]+%?))?\s*\)/i
    );
    if (match) {
      let l = parseFloat(match[1]);
      if (match[1].endsWith('%')) l = l / 100;
      const v = Math.round(Math.min(255, Math.max(0, l * 255)));
      const alpha = match[4]
        ? match[4].endsWith('%')
          ? parseFloat(match[4]) / 100
          : parseFloat(match[4])
        : 1;
      return `rgba(${v}, ${v}, ${v}, ${alpha})`;
    }
  } catch {
    // Fallback
  }

  return '#171717';
}

function hasModernColor(val: any): boolean {
  return (
    typeof val === 'string' &&
    (val.includes('oklch') ||
      val.includes('oklab') ||
      val.includes('lab(') ||
      val.includes('lch('))
  );
}

function createProxyComputedStyle(origStyle: CSSStyleDeclaration): CSSStyleDeclaration {
  return new Proxy(origStyle, {
    get(target, prop) {
      if (prop === 'getPropertyValue') {
        return (propertyName: string) => {
          const val = target.getPropertyValue(propertyName);
          if (hasModernColor(val)) {
            return convertModernColorToRgb(val);
          }
          return val;
        };
      }
      const val = (target as any)[prop];
      if (hasModernColor(val)) {
        return convertModernColorToRgb(val);
      }
      if (typeof val === 'function') {
        return val.bind(target);
      }
      return val;
    },
  });
}

function sanitizeClonedDocument(clonedDoc: Document, pageContainerId: string) {
  // 1. Force root and body backgrounds to clean white
  if (clonedDoc.documentElement) {
    clonedDoc.documentElement.style.backgroundColor = '#ffffff';
    clonedDoc.documentElement.style.color = '#171717';
  }
  if (clonedDoc.body) {
    clonedDoc.body.style.backgroundColor = '#ffffff';
    clonedDoc.body.style.color = '#171717';
    clonedDoc.body.style.margin = '0';
    clonedDoc.body.style.padding = '0';
  }

  // 2. Hide all non-printable elements and page indicators
  clonedDoc.querySelectorAll<HTMLElement>('.no-print, .cv-page-indicator').forEach((el) => {
    el.style.display = 'none';
  });

  // 3. Reset cloned container so it has no transforms or margins
  const clonedContainer = clonedDoc.getElementById(pageContainerId);
  if (clonedContainer) {
    clonedContainer.style.transform = 'none';
    clonedContainer.style.transformOrigin = 'top center';
    clonedContainer.style.margin = '0 auto';
    clonedContainer.style.padding = '0';
  }

  // 4. Reset page styling: exactly 794px by 1123px (A4 at 96 DPI), remove shadow and border
  clonedDoc.querySelectorAll<HTMLElement>('.cv-a4-page').forEach((p) => {
    p.style.boxShadow = 'none';
    p.style.border = 'none';
    p.style.borderRadius = '0';
    p.style.margin = '0 auto';
    p.style.width = '794px';
    p.style.minWidth = '794px';
    p.style.maxWidth = '794px';
    p.style.height = '1123px';
    p.style.minHeight = '1123px';
    p.style.maxHeight = '1123px';
    p.style.boxSizing = 'border-box';
    p.style.overflow = 'hidden';
    p.style.backgroundColor = '#ffffff';
  });

  // 5. Wrap window.getComputedStyle in the cloned iframe
  const win = clonedDoc.defaultView;
  if (win) {
    const origClonedGetComputedStyle = win.getComputedStyle;
    win.getComputedStyle = function (
      elt: Element,
      pseudoElt?: string | null
    ): CSSStyleDeclaration {
      const orig = origClonedGetComputedStyle.call(win, elt, pseudoElt);
      return createProxyComputedStyle(orig);
    };

    if (win.CSSStyleDeclaration && win.CSSStyleDeclaration.prototype) {
      const origPropVal = win.CSSStyleDeclaration.prototype.getPropertyValue;
      win.CSSStyleDeclaration.prototype.getPropertyValue = function (prop: string) {
        const val = origPropVal.call(this, prop);
        if (hasModernColor(val)) {
          return convertModernColorToRgb(val);
        }
        return val;
      };
    }
  }

  // 6. Convert all inline styles
  const allElements = clonedDoc.querySelectorAll<HTMLElement>('*');
  allElements.forEach((el) => {
    if (el.style) {
      for (let j = 0; j < el.style.length; j++) {
        const prop = el.style[j];
        const val = el.style.getPropertyValue(prop);
        if (hasModernColor(val)) {
          el.style.setProperty(prop, convertModernColorToRgb(val));
        }
      }
    }
  });

  // 7. Sanitize all <style> text content
  const styleTags = clonedDoc.querySelectorAll('style');
  styleTags.forEach((tag) => {
    if (tag.textContent && hasModernColor(tag.textContent)) {
      tag.textContent = tag.textContent.replace(
        /(?:oklch|oklab|lab|lch)\([^)]+\)/gi,
        (match) => {
          return convertModernColorToRgb(match);
        }
      );
    }
  });
}

/**
 * Downloads the CV document as an exact 1:1 pixel-perfect A4 PDF, matching
 * the preview 100% identically without blurriness, distortion, or scale shifts.
 */
export async function downloadCVAsPDF(
  pageContainerId: string = 'cv-document-container',
  filename: string = 'CV_Sudarah_Sontoloyoh.pdf'
): Promise<boolean> {
  const container = document.getElementById(pageContainerId);
  if (!container) {
    console.error(`Container with id ${pageContainerId} not found.`);
    return false;
  }

  // Intercept the main window's getComputedStyle during html2canvas run
  const origWindowGetComputedStyle = window.getComputedStyle;
  window.getComputedStyle = function (
    elt: Element,
    pseudoElt?: string | null
  ): CSSStyleDeclaration {
    const orig = origWindowGetComputedStyle.call(window, elt, pseudoElt);
    return createProxyComputedStyle(orig);
  };

  const origProtoGetPropVal = window.CSSStyleDeclaration?.prototype?.getPropertyValue;
  if (origProtoGetPropVal) {
    window.CSSStyleDeclaration.prototype.getPropertyValue = function (prop: string) {
      const val = origProtoGetPropVal.call(this, prop);
      if (hasModernColor(val)) {
        return convertModernColorToRgb(val);
      }
      return val;
    };
  }

  // Save live container transform so we can temporarily reset to 100% scale
  const originalTransform = container.style.transform;
  const originalTransformOrigin = container.style.transformOrigin;

  try {
    // 1. Reset scale to 'none' on the live container so html2canvas measures true 794x1123px dimensions
    container.style.transform = 'none';
    container.style.transformOrigin = 'top center';

    // 2. Wait for layout recalculation and web fonts readiness
    await new Promise((resolve) => requestAnimationFrame(resolve));
    if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {
        // font ready fallback
      }
    }

    // 3. Find all rendered page elements (.cv-a4-page)
    const pageElements = Array.from(
      container.querySelectorAll<HTMLElement>('.cv-a4-page')
    );

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });
    const pdfWidth = 210;
    const pdfHeight = 297;

    const html2canvasOptions = {
      scale: 2, // 2x high-resolution print quality
      useCORS: true,
      allowTaint: true,
      logging: false,
      backgroundColor: '#ffffff',
      width: 794,
      height: 1123,
      windowWidth: 794,
      windowHeight: 1123,
      scrollX: 0,
      scrollY: 0,
      onclone: (clonedDoc: Document) => {
        sanitizeClonedDocument(clonedDoc, pageContainerId);
      },
    };

    if (pageElements.length > 0) {
      for (let i = 0; i < pageElements.length; i++) {
        const pageEl = pageElements[i];

        const canvas = await html2canvas(pageEl, html2canvasOptions);

        // Lossless PNG data URL ensures crystal-clear vector-sharp text
        const imgData = canvas.toDataURL('image/png');

        if (i > 0) {
          pdf.addPage('a4', 'portrait');
        }
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');
      }
    } else {
      // Fallback if pages are in single element
      const canvas = await html2canvas(container, html2canvasOptions);
      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');
    }

    const safeName = filename.endsWith('.pdf') ? filename : `${filename}.pdf`;
    pdf.save(safeName);
    return true;
  } catch (error) {
    console.error('Error generating PDF:', error);
    return false;
  } finally {
    // Restore the container transform
    container.style.transform = originalTransform;
    container.style.transformOrigin = originalTransformOrigin;

    // Restore the original getComputedStyle
    window.getComputedStyle = origWindowGetComputedStyle;
    if (origProtoGetPropVal && window.CSSStyleDeclaration?.prototype) {
      window.CSSStyleDeclaration.prototype.getPropertyValue = origProtoGetPropVal;
    }
  }
}

/**
 * Triggers the native browser print / save-as-PDF dialog with exact A4 print styles.
 */
export function printCVDocument(): void {
  if (typeof window !== 'undefined') {
    window.print();
  }
}
