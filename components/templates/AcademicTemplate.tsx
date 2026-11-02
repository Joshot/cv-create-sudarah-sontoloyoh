'use client';

import React from 'react';
import { TemplateProps } from './types';
import { formatPeriod } from '@/lib/storage';
import {
  ExperienceItem,
  EducationItem,
  ProjectItem,
  SkillCategory,
  CertificationItem,
  LanguageItem,
  CustomSectionItem,
} from '@/lib/types';

/**
 * AcademicTemplate: 100% synchronized with getTemplateConfig('academic') in lib/pdf-export.ts
 * - Font: Times / Serif
 * - Primary: #000000, Secondary: #141414, Line: #64748b
 * - Centered Header with Separator ' | '
 * - Section Style: 'underline' with UPPERCASE headings
 * - Summary Heading: 'RESEARCH & PROFESSIONAL SUMMARY'
 * - Text Justify enabled
 * - Skill title: 'TECHNICAL SKILLS & COMPETENCIES'
 * - Footer: Enabled with bottom line
 */
export function AcademicTemplate({ cv, pages, totalPages }: TemplateProps) {
  const { personal } = cv;
  const activeLinks = (personal.links || []).filter((l) => l.enabled && l.url && l.url.trim());

  const contactParts: { text: string; url?: string }[] = [];
  if (personal.location && personal.location.trim()) {
    contactParts.push({ text: personal.location.trim() });
  }
  if (personal.email && personal.email.trim()) {
    contactParts.push({ text: personal.email.trim(), url: `mailto:${personal.email.trim()}` });
  }
  if (personal.phone && personal.phone.trim()) {
    contactParts.push({ text: personal.phone.trim() });
  }
  activeLinks.forEach((link) => {
    const cleanUrl = (link.url || link.name || '').replace(/^https?:\/\//, '').replace(/\/$/, '').trim();
    if (cleanUrl) {
      contactParts.push({
        text: cleanUrl,
        url: link.url.startsWith('http') ? link.url : `https://${link.url}`,
      });
    }
  });

  return (
    <>
      {pages.map((page) => (
        <div key={page.pageNumber} className="flex flex-col items-center">
          <div className="cv-page-indicator no-print text-[11px] font-mono tracking-widest text-neutral-400 mb-2 uppercase select-none flex items-center gap-1.5">
            <span>Page {page.pageNumber} of {totalPages}</span>
          </div>

          <div
            id={`cv-page-${page.pageNumber}`}
            className="cv-a4-page bg-white shadow-xl border border-neutral-200 text-[#000000] font-serif relative overflow-hidden flex flex-col justify-between"
            style={{
              width: '794px',
              minHeight: '1123px',
              maxHeight: '1123px',
              padding: '42px 44px',
              boxSizing: 'border-box',
            }}
          >
            <div className="flex-1 space-y-0">
              {page.blocks.map((block) => {
                switch (block.type) {
                  case 'header':
                    return (
                      <header key={block.id} className="pb-1 mb-[14px] text-center">
                        <h1 className="text-[26px] font-bold tracking-wide text-[#000000] leading-none mb-[6px]">
                          {personal.fullName || 'Your Name'}
                        </h1>

                        {personal.jobTitle && (
                          <div className="text-[13.5px] italic text-[#141414] mb-[6px]">
                            {personal.jobTitle}
                          </div>
                        )}

                        {contactParts.length > 0 && (
                          <div className="flex flex-wrap justify-center items-center text-[12.6px] leading-[17px] text-[#4b5563]">
                            {contactParts.map((item, idx) => (
                              <React.Fragment key={idx}>
                                {idx > 0 && <span className="mx-2 text-[#4b5563]">|</span>}
                                {item.url ? (
                                  <a
                                    href={item.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="hover:text-[#000000] hover:underline"
                                  >
                                    {item.text}
                                  </a>
                                ) : (
                                  <span>{item.text}</span>
                                )}
                              </React.Fragment>
                            ))}
                          </div>
                        )}
                      </header>
                    );

                  case 'summary':
                    return (
                      <div key={block.id} className="mb-[14px]">
                        <h2 className="text-[14px] font-bold text-[#000000] uppercase tracking-wider border-b border-[#64748b] pb-[3px] mb-[10px]">
                          Research & Professional Summary
                        </h2>
                        <p className="text-[12.6px] leading-[18px] text-[#141414] text-justify">
                          {block.data}
                        </p>
                      </div>
                    );

                  case 'experience_header':
                    return (
                      <div key={block.id} className="pt-[10px] mb-[12px]">
                        <h2 className="text-[14px] font-bold text-[#000000] uppercase tracking-wider border-b border-[#64748b] pb-[3px]">
                          Work Experience
                        </h2>
                      </div>
                    );

                  case 'experience_item': {
                    const exp = block.data as ExperienceItem;
                    const period = formatPeriod(exp.startMonth, exp.startYear, exp.endMonth, exp.endYear, exp.isCurrent);
                    return (
                      <div key={block.id} className="mb-[13px] text-[12.6px]">
                        <div className="flex justify-between items-baseline leading-[18px]">
                          <div>
                            <span className="font-bold text-[13.6px] text-[#000000]">{exp.company}</span>
                            {exp.location && (
                              <span className="font-normal text-[13px] text-[#4b5563]"> - {exp.location}</span>
                            )}
                          </div>
                          {period && (
                            <span className="font-normal text-[12.6px] text-[#4b5563]">{period}</span>
                          )}
                        </div>

                        {exp.position && (
                          <div className="text-[12.6px] italic text-[#141414] leading-[18px] mt-[1px] mb-[2px]">
                            {exp.position}
                          </div>
                        )}

                        {exp.responsibilities && exp.responsibilities.length > 0 && (
                          <ul className="space-y-[2px] text-[12.6px] leading-[17.5px] text-[#141414] mt-[2px]">
                            {exp.responsibilities.map((r, i) => (
                              <li key={i} className="flex items-start">
                                <span className="w-[20px] shrink-0 text-center select-none leading-[17.5px]">•</span>
                                <span className="flex-1 text-justify">{r}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  }

                  case 'education_header':
                    return (
                      <div key={block.id} className="pt-[10px] mb-[12px]">
                        <h2 className="text-[14px] font-bold text-[#000000] uppercase tracking-wider border-b border-[#64748b] pb-[3px]">
                          Education
                        </h2>
                      </div>
                    );

                  case 'education_item': {
                    const edu = block.data as EducationItem;
                    const period = formatPeriod(edu.startMonth, edu.startYear, edu.endMonth, edu.endYear, edu.isCurrent);
                    const degreeParts: string[] = [];
                    if (edu.degree && edu.degree.trim()) degreeParts.push(edu.degree.trim());
                    if (edu.major && edu.major.trim()) degreeParts.push(edu.major.trim());
                    if (edu.gpa && edu.gpa.trim()) degreeParts.push(`GPA: ${edu.gpa.trim()}`);

                    return (
                      <div key={block.id} className="mb-[13px] text-[12.6px]">
                        <div className="flex justify-between items-baseline leading-[18px]">
                          <div>
                            <span className="font-bold text-[13.6px] text-[#000000]">{edu.institution}</span>
                            {edu.location && (
                              <span className="font-normal text-[13px] text-[#4b5563]"> - {edu.location}</span>
                            )}
                          </div>
                          {period && (
                            <span className="font-normal text-[12.6px] text-[#4b5563]">{period}</span>
                          )}
                        </div>

                        {degreeParts.length > 0 && (
                          <div className="text-[12.6px] italic text-[#141414] leading-[18px] mt-[1px] mb-[2px]">
                            {degreeParts.join(', ')}
                          </div>
                        )}

                        {edu.description && (
                          <p className="text-[12.6px] leading-[17.5px] text-[#141414] text-justify mt-[2px]">
                            {edu.description}
                          </p>
                        )}
                      </div>
                    );
                  }

                  case 'project_header':
                    return (
                      <div key={block.id} className="pt-[10px] mb-[12px]">
                        <h2 className="text-[14px] font-bold text-[#000000] uppercase tracking-wider border-b border-[#64748b] pb-[3px]">
                          Project Experience
                        </h2>
                      </div>
                    );

                  case 'project_item': {
                    const proj = block.data as ProjectItem;
                    const period = formatPeriod(proj.startMonth, proj.startYear, proj.endMonth, proj.endYear, proj.isCurrent);
                    const cleanLink = (proj.link || '').replace(/^https?:\/\//, '').replace(/\/$/, '').trim();

                    return (
                      <div key={block.id} className="mb-[13px] text-[12.6px]">
                        <div className="flex justify-between items-baseline leading-[18px]">
                          <div>
                            <span className="font-bold text-[13.6px] text-[#000000]">{proj.name}</span>
                            {cleanLink && (
                              <span className="font-bold text-[13.6px] text-[#000000]"> ({cleanLink})</span>
                            )}
                          </div>
                          {period && (
                            <span className="font-normal text-[12.6px] text-[#4b5563]">{period}</span>
                          )}
                        </div>

                        {proj.role && (
                          <div className="text-[12.6px] italic text-[#141414] leading-[18px] mt-[1px] mb-[2px]">
                            {proj.role}
                          </div>
                        )}

                        {proj.description && (
                          <p className="text-[12.6px] leading-[17.5px] text-[#141414] text-justify mt-[2px]">
                            {proj.description}
                          </p>
                        )}

                        {proj.highlights && proj.highlights.length > 0 && (
                          <ul className="space-y-[2px] text-[12.6px] leading-[17.5px] text-[#141414] mt-[2px]">
                            {proj.highlights.map((h, i) => (
                              <li key={i} className="flex items-start">
                                <span className="w-[20px] shrink-0 text-center select-none leading-[17.5px]">•</span>
                                <span className="flex-1 text-justify">{h}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  }

                  case 'skills': {
                    const skillsList = block.data as SkillCategory[];
                    return (
                      <div key={block.id} className="pt-[10px] mb-[12px]">
                        <h2 className="text-[14px] font-bold text-[#000000] uppercase tracking-wider border-b border-[#64748b] pb-[3px] mb-[10px]">
                          Technical Skills & Competencies
                        </h2>

                        <div className="space-y-[3px]">
                          {skillsList.map((sk) => (
                            <div
                              key={sk.id}
                              className="flex items-start text-[12.6px] leading-[17.5px] text-[#141414]"
                            >
                              <span className="w-[20px] shrink-0 text-center select-none leading-[17.5px]">•</span>
                              <div className="flex-1">
                                <span className="font-bold text-[#000000]">{sk.name} : </span>
                                <span>{sk.items}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  }

                  case 'certifications': {
                    const certs = block.data as CertificationItem[];
                    return (
                      <div key={block.id} className="pt-[10px] mb-[12px]">
                        <h2 className="text-[14px] font-bold text-[#000000] uppercase tracking-wider border-b border-[#64748b] pb-[3px] mb-[10px]">
                          Certifications
                        </h2>

                        <div className="space-y-[6px]">
                          {certs.map((c) => {
                            const dateStr = [c.issueMonth, c.issueYear].filter(Boolean).join(' ');
                            return (
                              <div
                                key={c.id}
                                className="flex justify-between items-baseline text-[12.6px] leading-[18px]"
                              >
                                <div>
                                  <span className="font-bold text-[#000000]">{c.name}</span>
                                  {c.issuer && <span className="text-[#4b5563]"> - {c.issuer}</span>}
                                </div>
                                {dateStr && <span className="text-[#4b5563]">{dateStr}</span>}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  }

                  case 'languages': {
                    const langs = block.data as LanguageItem[];
                    return (
                      <div key={block.id} className="pt-[10px] mb-[12px]">
                        <h2 className="text-[14px] font-bold text-[#000000] uppercase tracking-wider border-b border-[#64748b] pb-[3px] mb-[10px]">
                          Languages
                        </h2>

                        <div className="grid grid-cols-2 gap-2 text-[12.6px] leading-[18px]">
                          {langs.map((l) => (
                            <div key={l.id}>
                              <span className="font-bold text-[#000000]">{l.name}</span>
                              {l.proficiency && <span className="text-[#4b5563] ml-1">({l.proficiency})</span>}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  }

                  case 'custom_section_header':
                    return (
                      <div key={block.id} className="pt-[10px] mb-[12px]">
                        <h2 className="text-[14px] font-bold text-[#000000] uppercase tracking-wider border-b border-[#64748b] pb-[3px]">
                          {block.data || 'Additional Information'}
                        </h2>
                      </div>
                    );

                  case 'custom_section_item': {
                    const item = block.data as CustomSectionItem;
                    const period = formatPeriod(item.startMonth, item.startYear, item.endMonth, item.endYear, item.isCurrent);
                    return (
                      <div key={block.id} className="mb-[13px] text-[12.6px]">
                        <div className="flex justify-between items-baseline leading-[18px]">
                          <span className="font-bold text-[13.6px] text-[#000000]">{item.title}</span>
                          {period && <span className="text-[#4b5563]">{period}</span>}
                        </div>
                        {item.subtitle && (
                          <div className="text-[#4b5563] italic mt-[1px] mb-[2px]">{item.subtitle}</div>
                        )}
                        {item.description && (
                          <p className="text-[#141414] leading-[17.5px] text-justify mt-[2px]">{item.description}</p>
                        )}
                        {item.bullets && item.bullets.length > 0 && (
                          <ul className="space-y-[2px] text-[12.6px] leading-[17.5px] text-[#141414] mt-[2px]">
                            {item.bullets.map((b, i) => (
                              <li key={i} className="flex items-start">
                                <span className="w-[20px] shrink-0 text-center select-none leading-[17.5px]">•</span>
                                <span className="flex-1 text-justify">{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  }

                  default:
                    return null;
                }
              })}
            </div>

            {/* Document Bottom Footer */}
            <div className="pt-3 border-t border-[#64748b] text-[11px] text-[#4b5563] flex justify-between items-center select-none font-serif">
              <span>{personal.fullName || 'Curriculum Vitae'}</span>
              <span>Page {page.pageNumber} of {totalPages}</span>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
