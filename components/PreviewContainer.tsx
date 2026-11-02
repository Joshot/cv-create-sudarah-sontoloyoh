'use client';

import React, { useState, useRef, useEffect } from 'react';
import { CVDocument, TemplateId } from '@/lib/types';
import { CVPreview } from './CVPreview';
import { ZoomIn, ZoomOut, Maximize2, ChevronDown, Check } from 'lucide-react';

interface PreviewContainerProps {
  cv: CVDocument;
  onTemplateChange: (t: TemplateId) => void;
}

const TEMPLATES: { id: TemplateId; label: string; desc: string }[] = [
  { id: 'classic', label: 'Classic Corporate', desc: 'Traditional formal layout' },
  { id: 'modern', label: 'Modern Sleek', desc: 'Contemporary crisp headers' },
  { id: 'minimalist', label: 'Minimalist Swiss', desc: 'Pure typography and white space' },
  { id: 'executive', label: 'Executive Leadership', desc: 'Bold commanding hierarchy' },
  { id: 'creative', label: 'Creative Design', desc: 'Clean modern flair for creatives' },
  { id: 'academic', label: 'Academic Curriculum', desc: 'Structured research and publications' },
];

export function PreviewContainer({ cv, onTemplateChange }: PreviewContainerProps) {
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
    // Allow slight delay for layout stabilization on tab switch
    const timer = setTimeout(computeAutoZoom, 150);
    window.addEventListener('resize', computeAutoZoom);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', computeAutoZoom);
    };
  }, []);

  const currentTemplate = TEMPLATES.find((t) => t.id === cv.template) || TEMPLATES[0];

  return (
    <div className="flex-1 bg-neutral-100 flex flex-col h-full min-h-0 overflow-hidden border-l border-neutral-200">
      {/* Top Preview Control Bar */}
      <div className="h-13 bg-white border-b border-neutral-200 px-3 sm:px-5 flex items-center justify-between gap-3 shrink-0 no-print z-20">
        {/* Template Selector Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider hidden sm:inline">
              Template:
            </span>
            <button
              type="button"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 bg-neutral-50 hover:bg-neutral-100 active:bg-neutral-200 border border-neutral-200 rounded-xl text-xs font-semibold text-neutral-800 transition-all shadow-2xs"
            >
              <div className="w-2 h-2 rounded-full bg-neutral-900 shrink-0" />
              <span>{currentTemplate.label}</span>
              <ChevronDown className={`w-3.5 h-3.5 text-neutral-500 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute top-full left-0 mt-1.5 w-64 bg-white border border-neutral-200 rounded-xl shadow-xl py-1.5 z-50 animate-in fade-in zoom-in-95 duration-100">
              <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-neutral-400 border-b border-neutral-100">
                Choose CV Template
              </div>
              <div className="max-h-72 overflow-y-auto py-1">
                {TEMPLATES.map((t) => {
                  const isSelected = cv.template === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        onTemplateChange(t.id);
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-neutral-50 transition-colors ${
                        isSelected ? 'bg-neutral-50 font-semibold text-neutral-950' : 'text-neutral-700'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-medium text-neutral-900">{t.label}</div>
                        <div className="text-[10px] text-neutral-400 leading-tight">{t.desc}</div>
                      </div>
                      {isSelected && <Check className="w-3.5 h-3.5 text-neutral-900 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Zoom Controls (Single, clean controls - NO duplicate download button!) */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={() => setZoom((z) => Math.max(0.3, Number((z - 0.08).toFixed(2))))}
            className="p-1.5 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono font-medium text-neutral-600 w-10 text-center select-none">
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
                const availableWidth = containerRef.current.clientWidth - 24;
                setZoom(Math.min(1.0, Math.max(0.32, Number((availableWidth / 794).toFixed(2)))));
              }
            }}
            className="p-1.5 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
            title="Fit to Width"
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
