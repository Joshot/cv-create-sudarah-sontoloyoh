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
 * ClassicTemplate: 100% IDENTICAL to CV_JoshuaHotama.pdf and lib/pdf-export.ts (classic configuration)
 * - Canvas size: 794px x 1123px (A4)
 * - Padding: 42px top/bottom, 44px left/right
 * - Typography: Helvetica / sans-serif
 * - Primary color: #0f0f0f, Secondary: #2d2d2d, Muted: #696969, Line: #c8c8c8
 * - Title Case section titles with thin divider line
 * - Project description and highlights rendered as bullet points (•)
 * - Clean, no page number footer (exactly matching CV_JoshuaHotama.pdf)
 */
export function ClassicTemplate({ cv, pages, totalPages }: TemplateProps) {
  const { personal, toggles } = cv;
  const activeLinks = (personal.links || []).filter((l) => l.enabled && l.url && l.url.trim());

  // Prepare contact items exactly like lib/pdf-export.ts
  const contactParts: { text: string; url?: string }[] = [];
  if (personal.jobTitle && personal.jobTitle.trim()) {
    contactParts.push({ text: personal.jobTitle.trim() });
  }
  if (personal.email && personal.email.trim()) {
    contactParts.push({ text: personal.email.trim(), url: `mailto:${personal.email.trim()}` });
  }
  if (personal.phone && personal.phone.trim()) {
    contactParts.push({ text: personal.phone.trim() });
  }
  if (personal.location && personal.location.trim()) {
    contactParts.push({ text: personal.location.trim() });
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
          {/* Page Indicator Tag (Preview Only) */}
          <div className="cv-page-indicator no-print text-[11px] font-mono tracking-widest text-neutral-400 mb-2 uppercase select-none flex items-center gap-1.5">
            <span>Page {page.pageNumber} of {totalPages}</span>
          </div>

          {/* A4 Sheet Container: Exact 794px x 1123px, PAD_X = 44px, PAD_Y = 42px */}
          <div
            id={`cv-page-${page.pageNumber}`}
            className="cv-a4-page bg-white shadow-xl border border-neutral-200 text-[#0f0f0f] font-sans relative overflow-hidden flex flex-col justify-between"
            style={{
              width: '794px',
              minHeight: '1123px',
              maxHeight: '1123px',
              padding: '42px 44px',
              boxSizing: 'border-box',
            }}
          >
            {/* Page Content */}
            <div className="flex-1 space-y-0">
              {page.blocks.map((block) => {
                switch (block.type) {
                  case 'header':
                    return (
                      <header key={block.id} className="pb-1 mb-[10px]">
                        {/* Name: 20.5pt (~27px), bold #0f0f0f */}
                        <h1 className="text-[26.5px] font-bold tracking-tight text-[#0f0f0f] leading-none mb-[8px]">
                          {personal.fullName || 'Your Name'}
                        </h1>

                        {/* Contacts: 9.5pt (~12.6px), #696969 separated by ' | ' */}
                        {contactParts.length > 0 && (
                          <div className="flex flex-wrap items-center text-[12.6px] leading-[17px] text-[#696969]">
                            {contactParts.map((item, idx) => (
                              <React.Fragment key={idx}>
                                {idx > 0 && <span className="mx-1.5 text-[#696969]">|</span>}
                                {item.url ? (
                                  <a
                                    href={item.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="hover:text-[#0f0f0f] hover:underline"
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
                      <div
                        key={block.id}
                        className="text-[12.6px] leading-[18px] text-[#2d2d2d] text-justify mb-[16px]"
                      >
                        <p>{block.data}</p>
                      </div>
                    );

                  case 'experience_header':
                    return (
                      <div key={block.id} className="pt-[10px] mb-[12px]">
                        <h2 className="text-[15.3px] font-bold text-[#0f0f0f] border-b border-[#c8c8c8] pb-[3px]">
                          Work Experience
                        </h2>
                      </div>
                    );

                  case 'experience_item': {
                    const exp = block.data as ExperienceItem;
                    const period = formatPeriod(exp.startMonth, exp.startYear, exp.endMonth, exp.endYear, exp.isCurrent);
                    return (
                      <div key={block.id} className="mb-[13px] text-[12.6px]">
                        {/* Row 1: Company + Location (Left), Period (Right) */}
                        <div className="flex justify-between items-baseline leading-[18px]">
                          <div>
                            <span className="font-bold text-[13.6px] text-[#0f0f0f]">{exp.company}</span>
                            {exp.location && (
                              <span className="font-normal text-[13px] text-[#696969]"> - {exp.location}</span>
                            )}
                          </div>
                          {period && (
                            <span className="font-normal text-[12.6px] text-[#696969]">{period}</span>
                          )}
                        </div>

                        {/* Row 2: Position */}
                        {exp.position && (
                          <div className="text-[12.6px] text-[#2d2d2d] leading-[18px] mt-[1px] mb-[2px]">
                            {exp.position}
                          </div>
                        )}

                        {/* Row 3: Bullet points with exact indents: bullet at 13px, text at 23px */}
                        {exp.responsibilities && exp.responsibilities.length > 0 && (
                          <ul className="space-y-[2px] text-[12.6px] leading-[17.5px] text-[#2d2d2d] mt-[2px]">
                            {exp.responsibilities.map((r, i) => (
                              <li key={i} className="flex items-start">
                                <span className="w-[23px] shrink-0 text-center select-none leading-[17.5px]">•</span>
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
                        <h2 className="text-[15.3px] font-bold text-[#0f0f0f] border-b border-[#c8c8c8] pb-[3px]">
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
                        {/* Row 1: Institution + Location (Left), Period (Right) */}
                        <div className="flex justify-between items-baseline leading-[18px]">
                          <div>
                            <span className="font-bold text-[13.6px] text-[#0f0f0f]">{edu.institution}</span>
                            {edu.location && (
                              <span className="font-normal text-[13px] text-[#696969]"> - {edu.location}</span>
                            )}
                          </div>
                          {period && (
                            <span className="font-normal text-[12.6px] text-[#696969]">{period}</span>
                          )}
                        </div>

                        {/* Row 2: Degree, Major, GPA */}
                        {degreeParts.length > 0 && (
                          <div className="text-[12.6px] text-[#2d2d2d] leading-[18px] mt-[1px] mb-[2px]">
                            {degreeParts.join(', ')}
                          </div>
                        )}

                        {/* Row 3: Description paragraph */}
                        {edu.description && (
                          <p className="text-[12.6px] leading-[17.5px] text-[#2d2d2d] text-justify mt-[2px]">
                            {edu.description}
                          </p>
                        )}
                      </div>
                    );
                  }

                  case 'project_header':
                    return (
                      <div key={block.id} className="pt-[10px] mb-[12px]">
                        <h2 className="text-[15.3px] font-bold text-[#0f0f0f] border-b border-[#c8c8c8] pb-[3px]">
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
                        {/* Row 1: Project Name + (link) on Left, Period on Right */}
                        <div className="flex justify-between items-baseline leading-[18px]">
                          <div>
                            <span className="font-bold text-[13.6px] text-[#0f0f0f]">{proj.name}</span>
                            {cleanLink && (
                              <span className="font-bold text-[13.6px] text-[#0f0f0f]"> ({cleanLink})</span>
                            )}
                          </div>
                          {period && (
                            <span className="font-normal text-[12.6px] text-[#696969]">{period}</span>
                          )}
                        </div>

                        {/* Row 2: Role */}
                        {proj.role && (
                          <div className="text-[12.6px] text-[#2d2d2d] leading-[18px] mt-[1px] mb-[2px]">
                            {proj.role}
                          </div>
                        )}

                        {/* In Classic PDF: Description and Highlights are rendered with bullet points (•) */}
                        <ul className="space-y-[2px] text-[12.6px] leading-[17.5px] text-[#2d2d2d] mt-[2px]">
                          {proj.description && proj.description.trim() && (
                            <li className="flex items-start">
                              <span className="w-[23px] shrink-0 text-center select-none leading-[17.5px]">•</span>
                              <span className="flex-1 text-justify">{proj.description.trim()}</span>
                            </li>
                          )}
                          {proj.highlights &&
                            proj.highlights.map(
                              (hl, i) =>
                                hl &&
                                hl.trim() && (
                                  <li key={i} className="flex items-start">
                                    <span className="w-[23px] shrink-0 text-center select-none leading-[17.5px]">•</span>
                                    <span className="flex-1 text-justify">{hl.trim()}</span>
                                  </li>
                                )
                            )}
                        </ul>
                      </div>
                    );
                  }

                  case 'skills': {
                    const skillsList = block.data as SkillCategory[];
                    return (
                      <div key={block.id} className="pt-[10px] mb-[12px]">
                        {/* Heading: Exact 'Skill' matching CV_JoshuaHotama.pdf and lib/pdf-export.ts */}
                        <h2 className="text-[15.3px] font-bold text-[#0f0f0f] border-b border-[#c8c8c8] pb-[3px] mb-[12px]">
                          Skill
                        </h2>

                        <div className="space-y-[3px]">
                          {skillsList.map((sk) => (
                            <div
                              key={sk.id}
                              className="flex items-start text-[12.6px] leading-[17.5px] text-[#2d2d2d]"
                            >
                              <span className="w-[23px] shrink-0 text-center select-none leading-[17.5px]">•</span>
                              <div className="flex-1">
                                <span className="font-bold text-[#0f0f0f]">{sk.name} : </span>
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
                        <h2 className="text-[15.3px] font-bold text-[#0f0f0f] border-b border-[#c8c8c8] pb-[3px] mb-[12px]">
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
                                  <span className="font-bold text-[#0f0f0f]">{c.name}</span>
                                  {c.issuer && <span className="text-[#696969]"> - {c.issuer}</span>}
                                </div>
                                {dateStr && <span className="text-[#696969]">{dateStr}</span>}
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
                        <h2 className="text-[15.3px] font-bold text-[#0f0f0f] border-b border-[#c8c8c8] pb-[3px] mb-[12px]">
                          Languages
                        </h2>

                        <div className="grid grid-cols-2 gap-2 text-[12.6px] leading-[18px]">
                          {langs.map((l) => (
                            <div key={l.id}>
                              <span className="font-bold text-[#0f0f0f]">{l.name}</span>
                              {l.proficiency && <span className="text-[#696969] ml-1">({l.proficiency})</span>}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  }

                  case 'custom_section_header':
                    return (
                      <div key={block.id} className="pt-[10px] mb-[12px]">
                        <h2 className="text-[15.3px] font-bold text-[#0f0f0f] border-b border-[#c8c8c8] pb-[3px]">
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
                          <span className="font-bold text-[13.6px] text-[#0f0f0f]">{item.title}</span>
                          {period && <span className="text-[#696969]">{period}</span>}
                        </div>
                        {item.subtitle && (
                          <div className="text-[#696969] italic mt-[1px] mb-[2px]">{item.subtitle}</div>
                        )}
                        {item.description && (
                          <p className="text-[#2d2d2d] leading-[17.5px] text-justify mt-[2px]">{item.description}</p>
                        )}
                        {item.bullets && item.bullets.length > 0 && (
                          <ul className="space-y-[2px] text-[12.6px] leading-[17.5px] text-[#2d2d2d] mt-[2px]">
                            {item.bullets.map((b, i) => (
                              <li key={i} className="flex items-start">
                                <span className="w-[23px] shrink-0 text-center select-none leading-[17.5px]">•</span>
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
          </div>
        </div>
      ))}
    </>
  );
}
