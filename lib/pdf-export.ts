import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export async function downloadCVAsPDF(
  pageContainerId: string = 'cv-document-container',
  filename: string = 'CV_Resume.pdf'
): Promise<boolean> {
  const container = document.getElementById(pageContainerId);
  if (!container) {
    console.error(`Container with id ${pageContainerId} not found.`);
    return false;
  }

  try {
    // Find all rendered page elements (.cv-a4-page)
    const pageElements = Array.from(
      container.querySelectorAll<HTMLElement>('.cv-a4-page')
    );

    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = 210;
    const pdfHeight = 297;

    if (pageElements.length > 0) {
      for (let i = 0; i < pageElements.length; i++) {
        const pageEl = pageElements[i];

        const canvas = await html2canvas(pageEl, {
          scale: 2,
          useCORS: true,
          logging: false,
          backgroundColor: '#ffffff',
          windowWidth: pageEl.scrollWidth || 794,
        });

        const imgData = canvas.toDataURL('image/jpeg', 0.98);

        if (i > 0) {
          pdf.addPage();
        }
        pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      }
    } else {
      // Fallback if pages are in single element
      const canvas = await html2canvas(container, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
      });
      const imgData = canvas.toDataURL('image/jpeg', 0.98);
      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
    }

    const safeName = filename.endsWith('.pdf') ? filename : `${filename}.pdf`;
    pdf.save(safeName);
    return true;
  } catch (error) {
    console.error('Error generating PDF:', error);
    return false;
  }
}
