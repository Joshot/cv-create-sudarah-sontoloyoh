'use client';

import React, { useState, useRef, useEffect } from 'react';
import { CVData } from '@/lib/types';
import { CVPreview } from './CVPreview';
import { ZoomIn, ZoomOut, Maximize2, Download, Loader2 } from 'lucide-react';
import { downloadCVAsPDF } from '@/lib/pdf-export';

interface PreviewContainerProps {
  cv: CVData;
}

export function PreviewContainer({ cv }: PreviewContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState<number>(0.55);
  const [isExporting, setIsExporting] = useState<boolean>(false);

  // Auto-fit zoom on mount and resize
  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        const availableWidth = containerRef.current.clientWidth - 32;
        const a4WidthPx = 794;
        const calculatedZoom = Math.min(1.0, Math.max(0.35, Number((availableWidth / a4WidthPx).toFixed(2))));
        setZoom(calculatedZoom);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleDownload = async () => {
    setIsExporting(true);
    const filename = cv.personal.fullName
      ? `${cv.personal.fullName.replace(/\s+/g, '_')}_CV.pdf`
      : 'Sudarah_Sontoloyo_CV.pdf';
    await downloadCVAsPDF('cv-document-container', filename);
    setIsExporting(false);
  };

  return (
    <div className="flex-1 bg-slate-100 flex flex-col h-full overflow-hidden border-l border-slate-200">
      {/* Top Preview Control Bar */}
      <div className="h-12 bg-white border-b border-slate-200 px-4 flex items-center justify-between gap-2 shrink-0 no-print">
        <div className="text-xs font-semibold text-slate-700 truncate">
          <span className="hidden sm:inline">Preview Dokumen CV </span>(A4)
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => setZoom((z) => Math.max(0.3, Number((z - 0.08).toFixed(2))))}
            className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded"
            title="Perkecil"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono font-medium text-slate-600 w-9 text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={() => setZoom((z) => Math.min(1.2, Number((z + 0.08).toFixed(2))))}
            className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded"
            title="Perbesar"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              if (containerRef.current) {
                const availableWidth = containerRef.current.clientWidth - 32;
                setZoom(Math.min(1.0, Math.max(0.3, Number((availableWidth / 794).toFixed(2)))));
              }
            }}
            className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded"
            title="Sesuaikan Lebar Layar"
          >
            <Maximize2 className="w-4 h-4" />
          </button>

          <div className="hidden sm:block h-4 w-px bg-slate-200 mx-1" />

          <button
            onClick={handleDownload}
            disabled={isExporting}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded shadow-xs transition-colors disabled:opacity-50"
          >
            {isExporting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Menyiapkan PDF...</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Sheet Preview Scrollport */}
      <div
        ref={containerRef}
        className="flex-1 overflow-auto p-4 sm:p-6 flex justify-center items-start bg-slate-200/60"
      >
        <div
          id="cv-preview-root"
          className="transition-transform duration-100 origin-top flex flex-col items-center"
        >
          <CVPreview cv={cv} scale={zoom} />
        </div>
      </div>
    </div>
  );
}
