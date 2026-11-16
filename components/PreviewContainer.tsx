'use client';

import React, { useState, useRef, useEffect } from 'react';
import { CVDocument, TemplateId } from '@/lib/types';
import { useI18n } from '@/lib/i18n';
import { CVPreview } from './CVPreview';
import { ZoomIn, ZoomOut, Maximize2, ChevronDown, Check } from 'lucide-react';

interface PreviewContainerProps {
  cv: CVDocument;
  onTemplateChange: (t: TemplateId) => void;
}

const TEMPLATE_DEFINITIONS: {
  id: TemplateId;
  labelEn: string;
  descEn: string;
  labelId: string;
  descId: string;
}[] = [
  { id: 'classic', labelEn: 'Classic Corporate', descEn: 'Traditional formal layout', labelId: 'Klasik Korporat', descId: 'Tata letak formal tradisional' },
  { id: 'modern', labelEn: 'Modern Sleek', descEn: 'Contemporary crisp headers', labelId: 'Modern Ramping', descId: 'Header kontemporer yang tegas' },
  { id: 'minimalist', labelEn: 'Minimalist Swiss', descEn: 'Pure typography and white space', labelId: 'Minimalis Presisi', descId: 'Tipografi murni dan ruang bersih' },
  { id: 'executive', labelEn: 'Executive Leadership', descEn: 'Bold commanding hierarchy', labelId: 'Kepemimpinan Eksekutif', descId: 'Hierarki tegas berwibawa' },
  { id: 'creative', labelEn: 'Creative Design', descEn: 'Clean modern flair for creatives', labelId: 'Desain Kreatif', descId: 'Sentuhan modern untuk profil kreatif' },
  { id: 'academic', labelEn: 'Academic Curriculum', descEn: 'Structured research and publications', labelId: 'Kurikulum Akademik', descId: 'Penelitian dan publikasi terstruktur' },
];

export function PreviewContainer({ cv, onTemplateChange }: PreviewContainerProps) {
  const { lang, t } = useI18n();
  const containerRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState<number>(0.55);
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Compute responsive auto zoom based on container width
  useEffect(() => {
    const computeAutoZoom = () => {
      if (containerRef.current) {
        const availableWidth = containerRef.current.clientWidth - 24;
        const a4WidthPx = 794;
        const calculatedZoom = Math.min(1.0, Math.max(0.32, Number((availableWidth / a4WidthPx).toFixed(2))));
        setZoom(calculatedZoom);
      }
    };

    computeAutoZoom();
    const timer = setTimeout(computeAutoZoom, 150);
    window.addEventListener('resize', computeAutoZoom);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', computeAutoZoom);
    };
  }, []);

  const currentTemplateDef = TEMPLATE_DEFINITIONS.find((tDef) => tDef.id === cv.template) || TEMPLATE_DEFINITIONS[0];
  const currentLabel = lang === 'id' ? currentTemplateDef.labelId : currentTemplateDef.labelEn;

  return (
    <div className="flex-1 bg-neutral-100 flex flex-col h-full min-h-0 overflow-hidden border-l border-neutral-200">
      {/* Top Preview Control Bar */}
      <div className="h-13 bg-white border-b border-neutral-200 px-3 sm:px-5 flex items-center justify-between gap-3 shrink-0 no-print z-20">
        {/* Template Selector Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider hidden sm:inline">
              {t.templateLabel}
            </span>
            <button
              type="button"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 bg-neutral-50 hover:bg-neutral-100 active:bg-neutral-200 border border-neutral-200 rounded-xl text-xs font-semibold text-neutral-800 transition-all shadow-2xs"
            >
              <div className="w-2 h-2 rounded-full bg-neutral-900 shrink-0" />
              <span>{currentLabel}</span>
              <ChevronDown className={`w-3.5 h-3.5 text-neutral-500 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute top-full left-0 mt-1.5 w-64 bg-white border border-neutral-200 rounded-xl shadow-xl py-1.5 z-50 animate-in fade-in zoom-in-95 duration-100">
              <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-neutral-400 border-b border-neutral-100">
                {t.chooseCvTemplate}
              </div>
              <div className="max-h-72 overflow-y-auto py-1">
                {TEMPLATE_DEFINITIONS.map((tDef) => {
                  const isSelected = cv.template === tDef.id;
                  const itemLabel = lang === 'id' ? tDef.labelId : tDef.labelEn;
                  const itemDesc = lang === 'id' ? tDef.descId : tDef.descEn;
                  return (
                    <button
                      key={tDef.id}
                      type="button"
                      onClick={() => {
                        onTemplateChange(tDef.id);
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-neutral-50 transition-colors ${
                        isSelected ? 'bg-neutral-50 font-semibold text-neutral-950' : 'text-neutral-700'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-medium text-neutral-900">{itemLabel}</div>
                        <div className="text-[10px] text-neutral-400 leading-tight">{itemDesc}</div>
                      </div>
                      {isSelected && <Check className="w-3.5 h-3.5 text-neutral-900 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={() => setZoom((z) => Math.max(0.3, Number((z - 0.08).toFixed(2))))}
            className="p-1.5 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
            title={t.zoomOutTooltip}
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono font-medium text-neutral-600 w-10 text-center select-none">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={() => setZoom((z) => Math.min(1.2, Number((z + 0.08).toFixed(2))))}
            className="p-1.5 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
            title={t.zoomInTooltip}
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              if (containerRef.current) {
                const availableWidth = containerRef.current.clientWidth - 24;
                setZoom(Math.min(1.0, Math.max(0.32, Number((availableWidth / 794).toFixed(2)))));
              }
            }}
            className="p-1.5 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
            title={t.resetZoomTooltip}
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Sheet Preview Scrollport */}
      <div
        ref={containerRef}
        className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden p-3 sm:p-6 flex justify-center items-start bg-neutral-200/50 touch-pan-y"
        style={{
          WebkitOverflowScrolling: 'touch',
        }}
      >
        <div
          id="cv-preview-root"
          className="transition-transform duration-100 origin-top flex flex-col items-center pb-16"
        >
          <CVPreview cv={cv} scale={zoom} />
        </div>
      </div>
    </div>
  );
}
