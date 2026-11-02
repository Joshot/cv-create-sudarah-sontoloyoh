'use client';

import React, { useState, useRef, useEffect } from 'react';
import { CVDocument, TemplateId } from '@/lib/types';
import { CVPreview } from './CVPreview';
import { ZoomIn, ZoomOut, Maximize2, Download, Loader2 } from 'lucide-react';
import { downloadCVAsPDF } from '@/lib/pdf-export';

interface PreviewContainerProps {
  cv: CVDocument;
  onTemplateChange: (t: TemplateId) => void;
}

const TEMPLATES: { id: TemplateId; label: string }[] = [
  { id: 'classic', label: 'Classic' },
  { id: 'modern', label: 'Modern' },
  { id: 'minimalist', label: 'Minimalist' },
  { id: 'executive', label: 'Executive' },
  { id: 'creative', label: 'Creative' },
  { id: 'academic', label: 'Academic' },
];

export function PreviewContainer({ cv, onTemplateChange }: PreviewContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState<number>(0.55);
  const [isExporting, setIsExporting] = useState<boolean>(false);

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
    const safeTitle = (cv.title || 'CV_Document').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '_');
    await downloadCVAsPDF('cv-document-container', `${safeTitle}.pdf`);
    setIsExporting(false);
  };

  return (
    <div className="flex-1 bg-neutral-100 flex flex-col h-full overflow-hidden border-l border-neutral-200">
      {/* Top Preview Control Bar */}
      <div className="h-13 bg-white border-b border-neutral-200 px-4 flex items-center justify-between gap-3 shrink-0 no-print">
        {/* Template Selector */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1">
          <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider hidden sm:inline">
            Template:
          </span>
          <div className="flex bg-neutral-100 p-0.5 rounded-lg border border-neutral-200/60">
            {TEMPLATES.map((t) => (
              <button
                key={t.id}
                onClick={() => onTemplateChange(t.id)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                  cv.template === t.id
                    ? 'bg-white text-neutral-900 shadow-2xs font-semibold'
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Zoom Controls & Direct Download */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => setZoom((z) => Math.max(0.3, Number((z - 0.08).toFixed(2))))}
            className="p-1.5 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono font-medium text-neutral-600 w-9 text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={() => setZoom((z) => Math.min(1.2, Number((z + 0.08).toFixed(2))))}
            className="p-1.5 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              if (containerRef.current) {
                const availableWidth = containerRef.current.clientWidth - 32;
                setZoom(Math.min(1.0, Math.max(0.35, Number((availableWidth / 794).toFixed(2)))));
              }
            }}
            className="p-1.5 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
            title="Fit to Width"
          >
            <Maximize2 className="w-4 h-4" />
          </button>

          <div className="h-4 w-px bg-neutral-200 mx-1" />

          <button
            onClick={handleDownload}
            disabled={isExporting}
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-neutral-900 hover:bg-neutral-800 rounded-lg shadow-xs transition-colors disabled:opacity-50"
          >
            {isExporting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Exporting...</span>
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
        className="flex-1 overflow-auto p-4 sm:p-6 flex justify-center items-start bg-neutral-200/50"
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
