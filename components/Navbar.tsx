'use client';

import React from 'react';
import { Download, Loader2 } from 'lucide-react';

interface NavbarProps {
  onDownloadPdf: () => void;
  isDownloadingPdf: boolean;
  activeTab: 'edit' | 'preview';
  onTabChange: (tab: 'edit' | 'preview') => void;
}

export function Navbar({
  onDownloadPdf,
  isDownloadingPdf,
  activeTab,
  onTabChange,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* Brand strictly "Sudarah Sontoloyo CV" */}
        <div className="flex items-center gap-2">
          <span className="text-sm sm:text-base font-bold tracking-tight text-slate-900">
            Sudarah Sontoloyo CV
          </span>
        </div>

        {/* Mobile / Tablet Switcher */}
        <div className="flex lg:hidden bg-slate-100 p-0.5 rounded-lg border border-slate-200">
          <button
            onClick={() => onTabChange('edit')}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
              activeTab === 'edit'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Formulir
          </button>
          <button
            onClick={() => onTabChange('preview')}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
              activeTab === 'preview'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Preview CV
          </button>
        </div>

        {/* Right side: strictly Download PDF button */}
        <div>
          <button
            onClick={onDownloadPdf}
            disabled={isDownloadingPdf}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white transition-colors disabled:opacity-50"
          >
            {isDownloadingPdf ? (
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
    </header>
  );
}
