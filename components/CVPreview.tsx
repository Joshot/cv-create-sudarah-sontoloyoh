'use client';

import React from 'react';
import { CVData } from '@/lib/types';
import { formatDateRange } from '@/lib/cv-logic';

interface CVPreviewProps {
  cv: CVData;
  scale?: number;
}

export function CVPreview({ cv, scale = 1 }: CVPreviewProps) {
  const { personal, toggles, experience, education, projects, skills, certifications, languages } = cv;

  const hasPersonal = Boolean(personal.fullName || personal.jobTitle || personal.email || personal.phone);
  const showSummary = toggles.summary && Boolean(personal.summary);
  const showExperience = toggles.experience && experience.length > 0;
  const showEducation = toggles.education && education.length > 0;
  const showProjects = toggles.projects && projects.length > 0;
  const showSkills = toggles.skills && skills.some((s) => s.items.trim());
  const showCerts = toggles.certifications && certifications.length > 0;
  const showLangs = toggles.languages && languages.length > 0;

  // Render header
  const renderHeader = () => (
    <div className="pb-3 border-b border-slate-300 mb-3">
      <h1 className="text-2xl font-bold tracking-tight text-slate-950">
        {personal.fullName || 'Nama Lengkap Anda'}
      </h1>

      <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11.5px] text-slate-700">
        {personal.jobTitle && (
          <span className="font-semibold text-slate-900">{personal.jobTitle}</span>
        )}
        {personal.email && (
          <>
            <span className="text-slate-400">|</span>
            <a href={`mailto:${personal.email}`} className="hover:underline">
              {personal.email}
            </a>
          </>
        )}
        {personal.phone && (
          <>
            <span className="text-slate-400">|</span>
            <span>{personal.phone}</span>
          </>
        )}
        {personal.location && (
          <>
            <span className="text-slate-400">|</span>
            <span>{personal.location}</span>
          </>
        )}
        {personal.linkedin && (
          <>
            <span className="text-slate-400">|</span>
            <span className="text-blue-900">{personal.linkedin}</span>
          </>
        )}
        {personal.website && (
          <>
            <span className="text-slate-400">|</span>
            <span className="text-blue-900">{personal.website}</span>
          </>
        )}
        {personal.github && (
          <>
            <span className="text-slate-400">|</span>
            <span className="text-blue-900">{personal.github}</span>
          </>
        )}
      </div>
    </div>
  );

  // Render Summary
  const renderSummary = () => {
    if (!showSummary && !personal.summary) return null;
    return (
      <div className="mb-4 text-[11.5px] leading-relaxed text-slate-800 text-justify">
        <p>{personal.summary || 'Tulis ringkasan profil profesional Anda di sini...'}</p>
      </div>
    );
  };

  // Render Experience
  const renderExperience = () => {
    if (!toggles.experience) return null;
    if (experience.length === 0) return null;
    return (
      <div className="mb-4">
        <h2 className="text-[13px] font-bold text-slate-950 uppercase tracking-wide border-b border-slate-300 pb-0.5 mb-2">
          Work Experience
        </h2>
        <div className="space-y-3">
          {experience.map((exp) => (
            <div key={exp.id} className="text-[11.5px]">
              <div className="flex justify-between items-baseline font-semibold text-slate-900">
                <span>
                  {exp.company}
                  {exp.location ? <span className="font-normal text-slate-600"> — {exp.location}</span> : null}
                </span>
                <span className="text-[11px] font-normal text-slate-600">
                  {formatDateRange(exp.startDate, exp.endDate, exp.isCurrent)}
                </span>
              </div>
              {exp.position && (
                <div className="text-slate-800 italic text-[11px] mb-1">{exp.position}</div>
              )}
              {exp.responsibilities && exp.responsibilities.length > 0 && (
                <ul className="list-disc list-outside ml-4 space-y-0.5 text-slate-700">
                  {exp.responsibilities.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Render Education
  const renderEducation = () => {
    if (!toggles.education) return null;
    if (education.length === 0) return null;
    return (
      <div className="mb-4">
        <h2 className="text-[13px] font-bold text-slate-950 uppercase tracking-wide border-b border-slate-300 pb-0.5 mb-2">
          Education
        </h2>
        <div className="space-y-3">
          {education.map((edu) => (
            <div key={edu.id} className="text-[11.5px]">
              <div className="flex justify-between items-baseline font-semibold text-slate-900">
                <span>
                  {edu.institution}
                  {edu.location ? <span className="font-normal text-slate-600"> — {edu.location}</span> : null}
                </span>
                <span className="text-[11px] font-normal text-slate-600">
                  {formatDateRange(edu.startDate, edu.endDate)}
                </span>
              </div>
              <div className="text-slate-800 text-[11px]">
                <span>{edu.degree}</span>
                {edu.major ? <span>, {edu.major}</span> : null}
                {edu.gpa ? <span className="font-medium text-slate-600">, GPA: {edu.gpa}</span> : null}
              </div>
              {edu.description && (
                <p className="text-slate-700 text-[11px] mt-0.5">{edu.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Render Project Experience
  const renderProjects = () => {
    if (!toggles.projects) return null;
    if (projects.length === 0) return null;
    return (
      <div className="mb-4">
        <h2 className="text-[13px] font-bold text-slate-950 uppercase tracking-wide border-b border-slate-300 pb-0.5 mb-2">
          Project Experience
        </h2>
        <div className="space-y-3">
          {projects.map((proj) => (
            <div key={proj.id} className="text-[11.5px]">
              <div className="flex justify-between items-baseline font-semibold text-slate-900">
                <span>
                  {proj.name}
                  {proj.link ? (
                    <span className="font-normal text-blue-900 ml-1">({proj.link})</span>
                  ) : null}
                </span>
                <span className="text-[11px] font-normal text-slate-600">
                  {formatDateRange(proj.startDate, proj.endDate)}
                </span>
              </div>
              {proj.role && (
                <div className="text-slate-800 italic text-[11px] mb-0.5">{proj.role}</div>
              )}
              {proj.description && (
                <p className="text-slate-700 text-[11px] mb-1">{proj.description}</p>
              )}
              {proj.technologies && (
                <div className="text-[10.5px] text-slate-600 mb-1">
                  <span className="font-semibold text-slate-700">Teknologi:</span> {proj.technologies}
                </div>
              )}
              {proj.highlights && proj.highlights.length > 0 && (
                <ul className="list-disc list-outside ml-4 space-y-0.5 text-slate-700">
                  {proj.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Render Skills
  const renderSkills = () => {
    if (!toggles.skills) return null;
    const activeSkills = skills.filter((s) => s.items.trim());
    if (activeSkills.length === 0) return null;
    return (
      <div className="mb-4">
        <h2 className="text-[13px] font-bold text-slate-950 uppercase tracking-wide border-b border-slate-300 pb-0.5 mb-2">
          Skill
        </h2>
        <div className="space-y-1 text-[11.5px]">
          {activeSkills.map((sk) => (
            <div key={sk.id} className="flex">
              <span className="font-semibold text-slate-900 w-28 shrink-0">• {sk.name} :</span>
              <span className="text-slate-800 flex-1">{sk.items}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Render Certifications
  const renderCertifications = () => {
    if (!toggles.certifications || certifications.length === 0) return null;
    return (
      <div className="mb-4">
        <h2 className="text-[13px] font-bold text-slate-950 uppercase tracking-wide border-b border-slate-300 pb-0.5 mb-2">
          Certifications
        </h2>
        <div className="space-y-1.5 text-[11.5px]">
          {certifications.map((c) => (
            <div key={c.id} className="flex justify-between items-baseline">
              <span className="font-semibold text-slate-900">
                {c.name} {c.issuer && <span className="font-normal text-slate-600">— {c.issuer}</span>}
              </span>
              <span className="text-[11px] text-slate-600">{c.issueDate}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Render Languages
  const renderLanguages = () => {
    if (!toggles.languages || languages.length === 0) return null;
    return (
      <div className="mb-4">
        <h2 className="text-[13px] font-bold text-slate-950 uppercase tracking-wide border-b border-slate-300 pb-0.5 mb-2">
          Languages
        </h2>
        <div className="grid grid-cols-2 gap-2 text-[11.5px]">
          {languages.map((l) => (
            <div key={l.id}>
              <span className="font-semibold text-slate-900">{l.name}</span>
              {l.proficiency && <span className="text-slate-600 ml-1">({l.proficiency})</span>}
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Empty state guide when user hasn't typed anything
  const isCompletelyEmpty =
    !personal.fullName &&
    !personal.jobTitle &&
    !personal.summary &&
    experience.length === 0 &&
    education.length === 0 &&
    projects.length === 0 &&
    skills.every((s) => !s.items);

  return (
    <div
      id="cv-document-container"
      className="space-y-8 flex flex-col items-center"
      style={{
        transform: `scale(${scale})`,
        transformOrigin: 'top center',
      }}
    >
      {/* Page 1 Card */}
      <div className="flex flex-col items-center">
        <div className="text-[11px] font-mono text-slate-500 mb-1.5 font-medium tracking-wider">
          HALAMAN 1
        </div>
        <div
          id="cv-page-1"
          className="cv-a4-page bg-white shadow-md border border-slate-200 text-slate-900 p-8 sm:p-10 font-sans"
          style={{
            width: '210mm',
            minHeight: '297mm',
            maxHeight: '297mm',
            overflow: 'hidden',
            boxSizing: 'border-box',
          }}
        >
          {isCompletelyEmpty ? (
            <div className="h-full flex flex-col justify-center items-center text-center p-8 text-slate-400 border-2 border-dashed border-slate-200 rounded-lg">
              <h3 className="text-base font-semibold text-slate-600 mb-1">
                CV Masih Kosong
              </h3>
              <p className="text-xs max-w-sm text-slate-400 leading-relaxed">
                Silakan isi data Anda di formulir sebelah kiri. Semua perubahan akan langsung muncul di sini secara otomatis.
              </p>
            </div>
          ) : (
            <div>
              {renderHeader()}
              {renderSummary()}
              {renderExperience()}
              {renderEducation()}
              {/* If projects and skills fit on page 1, render them */}
              {experience.length <= 2 && (
                <>
                  {renderProjects()}
                  {renderSkills()}
                  {renderCertifications()}
                  {renderLanguages()}
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Page 2 Card (shown if experience > 2 or projects exist with multiple experiences) */}
      {(experience.length > 2 || (experience.length >= 2 && projects.length >= 2)) && (
        <div className="flex flex-col items-center">
          <div className="text-[11px] font-mono text-slate-500 mb-1.5 font-medium tracking-wider">
            HALAMAN 2
          </div>
          <div
            id="cv-page-2"
            className="cv-a4-page bg-white shadow-md border border-slate-200 text-slate-900 p-8 sm:p-10 font-sans"
            style={{
              width: '210mm',
              minHeight: '297mm',
              maxHeight: '297mm',
              overflow: 'hidden',
              boxSizing: 'border-box',
            }}
          >
            <div>
              {renderProjects()}
              {renderSkills()}
              {renderCertifications()}
              {renderLanguages()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
