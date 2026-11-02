'use client';

import React, { useState, useEffect, useRef, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { CVDocument, TemplateId } from '@/lib/types';
import { getCVById, saveCV } from '@/lib/storage';
import { FormEditor } from '@/components/FormEditor';
import { PreviewContainer } from '@/components/PreviewContainer';
import { downloadCVAsPDF } from '@/lib/pdf-export';
import {
  ArrowLeft,
  Check,
  Loader2,
  AlertCircle,
  Download,
  Eye,
  Edit3,
} from 'lucide-react';

export default function CVEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const unwrappedParams = use(params);
  const cvId = unwrappedParams.id;
  const router = useRouter();

  const [cv, setCv] = useState<CVDocument | null>(() => {
    return getCVById(cvId);
  });
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'error'>('saved');
  const [isExporting, setIsExporting] = useState(false);
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Debounced auto-save whenever CV changes
  const handleCVChange = (updated: CVDocument) => {
    setCv(updated);
    setSaveStatus('saving');

    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    saveTimeoutRef.current = setTimeout(() => {
      try {
        saveCV(updated);
        setSaveStatus('saved');
      } catch (err) {
        console.error('Auto-save error', err);
        setSaveStatus('error');
      }
    }, 600);
  };

  const handleTemplateChange = (template: TemplateId) => {
    if (!cv) return;
    handleCVChange({ ...cv, template });
  };

  const handleDownload = async () => {
    if (!cv) return;
    setIsExporting(true);
    const safeTitle = (cv.title || 'CV_Document').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '_');
    await downloadCVAsPDF('cv-document-container', `${safeTitle}.pdf`);
    setIsExporting(false);
  };

  if (!cv) {
    return (
      <div className="min-h-screen bg-neutral-50 flex flex-col items-center justify-center p-6 text-center font-sans">
        <h2 className="text-base font-semibold text-neutral-900 mb-2">
          Document Not Found
        </h2>
        <p className="text-xs text-neutral-500 mb-4 max-w-xs">
          The requested CV document could not be located in your browser storage.
        </p>
        <Link
          href="/dashboard"
          className="px-4 py-2 text-xs font-semibold text-white bg-neutral-900 rounded-xl"
        >
          Return to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-neutral-50 font-sans text-neutral-900">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-neutral-200/80 px-4 sm:px-6 h-14 flex items-center justify-between gap-3 shrink-0 no-print">
        {/* Left: Back & Document Title */}
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/dashboard"
            className="flex items-center gap-1 text-xs font-medium text-neutral-500 hover:text-neutral-900 transition-colors shrink-0"
            title="Back to Dashboard"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Dashboard</span>
          </Link>

          <div className="h-4 w-px bg-neutral-200 shrink-0" />

          {/* Editable Document Title */}
          <input
            type="text"
            value={cv.title}
            onChange={(e) => handleCVChange({ ...cv, title: e.target.value })}
            className="text-xs sm:text-sm font-semibold text-neutral-900 bg-transparent hover:bg-neutral-50 focus:bg-white border border-transparent hover:border-neutral-200 focus:border-neutral-300 rounded-lg px-2 py-1 truncate max-w-[150px] sm:max-w-xs transition-colors"
            placeholder="Document Name"
            title="Click to rename document"
          />

          {/* Auto-save Status Indicator */}
          <div className="hidden md:flex items-center gap-1.5 text-[11px] text-neutral-400 shrink-0">
            {saveStatus === 'saving' && (
              <>
                <Loader2 className="w-3 h-3 animate-spin text-neutral-500" />
                <span>Saving...</span>
              </>
            )}
            {saveStatus === 'saved' && (
              <>
                <Check className="w-3 h-3 text-neutral-600" />
                <span className="text-neutral-500">Saved</span>
              </>
            )}
            {saveStatus === 'error' && (
              <>
                <AlertCircle className="w-3 h-3 text-red-500" />
                <span className="text-red-500">Storage Error</span>
              </>
            )}
          </div>
        </div>

        {/* Center: Mobile Switcher */}
        <div className="flex lg:hidden bg-neutral-100 p-0.5 rounded-lg border border-neutral-200">
          <button
            onClick={() => setActiveTab('edit')}
            className={`flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-md transition-all ${
              activeTab === 'edit'
                ? 'bg-white text-neutral-900 shadow-2xs font-semibold'
                : 'text-neutral-500 hover:text-neutral-900'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Editor</span>
          </button>
          <button
            onClick={() => setActiveTab('preview')}
            className={`flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-md transition-all ${
              activeTab === 'preview'
                ? 'bg-white text-neutral-900 shadow-2xs font-semibold'
                : 'text-neutral-500 hover:text-neutral-900'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Preview</span>
          </button>
        </div>

        {/* Right: Download PDF */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleDownload}
            disabled={isExporting}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-neutral-900 hover:bg-neutral-800 rounded-xl shadow-xs transition-colors disabled:opacity-50"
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
      </header>

      {/* Main Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Desktop Split Workspace */}
        <div className="hidden lg:flex flex-1 overflow-hidden">
          <FormEditor cv={cv} onChange={handleCVChange} />
          <PreviewContainer cv={cv} onTemplateChange={handleTemplateChange} />
        </div>

        {/* Mobile / Tablet Tabbed Workspace */}
        <div className="flex lg:hidden flex-1 overflow-hidden">
          {activeTab === 'edit' ? (
            <FormEditor cv={cv} onChange={handleCVChange} />
          ) : (
            <PreviewContainer cv={cv} onTemplateChange={handleTemplateChange} />
          )}
        </div>
      </div>
    </div>
  );
}
