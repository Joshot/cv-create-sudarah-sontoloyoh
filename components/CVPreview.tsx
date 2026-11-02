'use client';

import React from 'react';
import { CVDocument } from '@/lib/types';
import { paginateCV } from '@/lib/pagination';
import {
  ClassicTemplate,
  ModernTemplate,
  MinimalistTemplate,
  ExecutiveTemplate,
  CreativeTemplate,
  AcademicTemplate,
} from './templates';
import { FileText } from 'lucide-react';

interface CVPreviewProps {
  cv: CVDocument;
  scale?: number;
}

export function CVPreview({ cv, scale = 1 }: CVPreviewProps) {
  const { toggles, personal, experience, education, projects, skills, certifications, languages, customSections } = cv;

  const hasPersonal = Boolean(personal.fullName || personal.jobTitle || personal.email || personal.phone || personal.links.length > 0);
  const showSummary = toggles.summary && Boolean(personal.summary.trim());
  const showExp = toggles.experience && experience.length > 0;
  const showEdu = toggles.education && education.length > 0;
  const showProj = toggles.projects && projects.length > 0;
  const showSkills = toggles.skills && skills.some((s) => s.items.trim());
  const showCerts = toggles.certifications && certifications.length > 0;
  const showLangs = toggles.languages && languages.length > 0;
  const activeCustomSections = customSections.filter((cs) => cs.enabled && cs.items.length > 0);

  const isCompletelyEmpty =
    !hasPersonal &&
    !showSummary &&
    !showExp &&
    !showEdu &&
    !showProj &&
    !showSkills &&
    !showCerts &&
    !showLangs &&
    activeCustomSections.length === 0;

  const pages = paginateCV(cv);
  const totalPages = pages.length;

  const renderTemplateContent = () => {
    if (isCompletelyEmpty) {
      return (
        <div className="flex flex-col items-center">
          <div className="cv-page-indicator no-print text-[11px] font-mono tracking-widest text-neutral-400 mb-2 uppercase select-none">
            Page 1 of 1
          </div>
          <div
            id="cv-page-1"
            className="cv-a4-page bg-white shadow-xl border border-neutral-200 text-neutral-900 p-12 font-sans relative overflow-hidden flex flex-col items-center justify-center text-center"
            style={{
              width: '794px',
              minHeight: '1123px',
              maxHeight: '1123px',
              padding: '42px 44px',
              boxSizing: 'border-box',
            }}
          >
            <div className="w-12 h-12 rounded-2xl bg-neutral-100 flex items-center justify-center text-neutral-400 mb-3">
              <FileText className="w-6 h-6 stroke-[1.5]" />
            </div>
            <h3 className="text-sm font-semibold text-neutral-800 mb-1">
              Document is Empty
            </h3>
            <p className="text-xs text-neutral-400 max-w-xs leading-relaxed">
              Fill in your details in the editor. Your changes will automatically appear here with multi-page pagination.
            </p>
          </div>
        </div>
      );
    }

    switch (cv.template) {
      case 'modern':
        return <ModernTemplate cv={cv} pages={pages} totalPages={totalPages} />;
      case 'minimalist':
        return <MinimalistTemplate cv={cv} pages={pages} totalPages={totalPages} />;
      case 'executive':
        return <ExecutiveTemplate cv={cv} pages={pages} totalPages={totalPages} />;
      case 'creative':
        return <CreativeTemplate cv={cv} pages={pages} totalPages={totalPages} />;
      case 'academic':
        return <AcademicTemplate cv={cv} pages={pages} totalPages={totalPages} />;
      case 'classic':
      default:
        return <ClassicTemplate cv={cv} pages={pages} totalPages={totalPages} />;
    }
  };

  return (
    <div
      id="cv-document-container"
      className="space-y-10 flex flex-col items-center select-none"
      style={{
        transform: `scale(${scale})`,
        transformOrigin: 'top center',
      }}
    >
      {renderTemplateContent()}
    </div>
  );
}
