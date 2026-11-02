'use client';

import React, { useState, useEffect } from 'react';
import { CVData } from '@/lib/types';
import { getBlankCV } from '@/lib/sample-data';
import { saveCvDataToStorage, loadCvDataFromStorage } from '@/lib/cv-logic';
import { Navbar } from '@/components/Navbar';
import { FormEditor } from '@/components/FormEditor';
import { PreviewContainer } from '@/components/PreviewContainer';
import { downloadCVAsPDF } from '@/lib/pdf-export';

export default function Page() {
  const [cv, setCv] = useState<CVData>(() => {
    return loadCvDataFromStorage();
  });
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);

  // Auto-save to localStorage and Cookies on every change
  useEffect(() => {
    saveCvDataToStorage(cv);
  }, [cv]);

  const handleDownloadPdf = async () => {
    setIsDownloadingPdf(true);
    const filename = cv.personal.fullName
      ? `${cv.personal.fullName.replace(/\s+/g, '_')}_CV.pdf`
      : 'Sudarah_Sontoloyo_CV.pdf';
    await downloadCVAsPDF('cv-document-container', filename);
    setIsDownloadingPdf(false);
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-50 text-slate-900 font-sans">
      {/* Top Navbar */}
      <Navbar
        onDownloadPdf={handleDownloadPdf}
        isDownloadingPdf={isDownloadingPdf}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Main Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Desktop View: Side by Side (Left: Form, Right: Live Preview) */}
        <div className="hidden lg:flex flex-1 overflow-hidden">
          <FormEditor cv={cv} onChange={setCv} />
          <PreviewContainer cv={cv} />
        </div>

        {/* Mobile / Tablet View: Tabbed */}
        <div className="flex lg:hidden flex-1 overflow-hidden">
          {activeTab === 'edit' ? (
            <FormEditor cv={cv} onChange={setCv} />
          ) : (
            <PreviewContainer cv={cv} />
          )}
        </div>
      </div>
    </div>
  );
}
