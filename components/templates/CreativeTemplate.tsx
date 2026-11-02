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
 * CreativeTemplate: 100% synchronized with getTemplateConfig('creative') in lib/pdf-export.ts
 * - Top violet banner (8px)
 * - Primary: #18181b, Accent: #6d28d9 (violet-700), Line: #e4e4e7
 * - Section Style: 'pill-underline' (violet pill accent + thin line)
 * - Position / Role in violet #6d28d9
 * - Skill title: 'SKILLS & TOOLKIT'
 * - Footer: Enabled with bottom line
 */
export function CreativeTemplate({ cv, pages, totalPages }: TemplateProps) {
  const { personal } = cv;
  const activeLinks = (personal.links || []).filter((l) => l.enabled && l.url && l.url.trim());

  const contactParts: { text: string; url?: string }[] = [];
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
          <div className="cv-page-indicator no-print text-[11px] font-mono tracking-widest text-neutral-400 mb-2 uppercase select-none flex items-center gap-1.5">
            <span>Page {page.pageNumber} of {totalPages}</span>
          </div>

          <div
            id={`cv-page-${page.pageNumber}`}
            className="cv-a4-page bg-white shadow-xl border border-neutral-200 text-[#18181b] font-sans relative overflow-hidden flex flex-col justify-between"
            style={{
              width: '794px',
              minHeight: '1123px',
              maxHeight: '1123px',
              padding: '0px',
              boxSizing: 'border-box',
            }}
          >
            {/* Top Creative Banner Bar (8px height) matching lib/pdf-export.ts */}
            <div className="w-full h-[8px] bg-[#6d28d9] shrink-0" />

            <div className="flex-1 flex flex-col justify-between" style={{ padding: '34px 44px 42px 44px' }}>
              <div className="flex-1 space-y-0">
                {page.blocks.map((block) => {
                  switch (block.type) {
                    case 'header':
                      return (
                        <header key={block.id} className="pb-1 mb-[12px]">
                          <h1 className="text-[28px] font-bold tracking-tight text-[#18181b] leading-none mb-[6px]">
                            {personal.fullName || 'Your Name'}
                          </h1>

                          {personal.jobTitle && (
                            <div className="text-[14px] font-bold text-[#6d28d9] mb-[6px]">
                              {personal.jobTitle}
                            </div>
                          )}

                          {contactParts.length > 0 && (
                            <div className="flex flex-wrap items-center text-[12.2px] leading-[17px] text-[#71717a]">
                              {contactParts.map((item, idx) => (
                                <React.Fragment key={idx}>
                                  {idx > 0 && <span className="mx-2 text-[#71717a]">•</span>}
                                  {item.url ? (
                                    <a
                                      href={item.url}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="hover:text-[#6d28d9] hover:underline"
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
                          <div className="relative border-b border-[#e4e4e7] pb-[4px] mb-[10px]">
                            <h2 className="text-[13.5px] font-bold text-[#6d28d9] uppercase tracking-wide">
                              Professional Summary
                            </h2>
                            <div className="absolute -bottom-[1px] left-0 w-[42px] h-[2px] bg-[#6d28d9]" />
                          </div>
                          <p className="text-[12.6px] leading-[18px] text-[#3f3f46] text-justify">
                            {block.data}
                          </p>
                        </div>
                      );

                    case 'experience_header':
                      return (
                        <div key={block.id} className="pt-[10px] mb-[12px]">
                          <div className="relative border-b border-[#e4e4e7] pb-[4px]">
                            <h2 className="text-[13.5px] font-bold text-[#6d28d9] uppercase tracking-wide">
                              Work Experience
                            </h2>
                            <div className="absolute -bottom-[1px] left-0 w-[42px] h-[2px] bg-[#6d28d9]" />
                          </div>
                        </div>
                      );

                    case 'experience_item': {
                      const exp = block.data as ExperienceItem;
                      const period = formatPeriod(exp.startMonth, exp.startYear, exp.endMonth, exp.endYear, exp.isCurrent);
                      return (
                        <div key={block.id} className="mb-[13px] text-[12.6px]">
                          <div className="flex justify-between items-baseline leading-[18px]">
                            <div>
                              <span className="font-bold text-[13.6px] text-[#18181b]">{exp.company}</span>
                              {exp.location && (
                                <span className="font-normal text-[13px] text-[#71717a]"> - {exp.location}</span>
                              )}
                            </div>
                            {period && (
                              <span className="font-normal text-[12.6px] text-[#71717a]">{period}</span>
                            )}
                          </div>

                          {exp.position && (
                            <div className="text-[12.6px] font-medium text-[#6d28d9] leading-[18px] mt-[1px] mb-[2px]">
                              {exp.position}
                            </div>
                          )}

                          {exp.responsibilities && exp.responsibilities.length > 0 && (
                            <ul className="space-y-[2px] text-[12.6px] leading-[17.5px] text-[#3f3f46] mt-[2px]">
                              {exp.responsibilities.map((r, i) => (
                                <li key={i} className="flex items-start">
                                  <span className="w-[20px] shrink-0 text-center select-none text-[#6d28d9] leading-[17.5px]">•</span>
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
                          <div className="relative border-b border-[#e4e4e7] pb-[4px]">
                            <h2 className="text-[13.5px] font-bold text-[#6d28d9] uppercase tracking-wide">
                              Education
                            </h2>
                            <div className="absolute -bottom-[1px] left-0 w-[42px] h-[2px] bg-[#6d28d9]" />
                          </div>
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
                              <span className="font-bold text-[13.6px] text-[#18181b]">{edu.institution}</span>
                              {edu.location && (
                                <span className="font-normal text-[13px] text-[#71717a]"> - {edu.location}</span>
                              )}
                            </div>
                            {period && (
                              <span className="font-normal text-[12.6px] text-[#71717a]">{period}</span>
                            )}
                          </div>

                          {degreeParts.length > 0 && (
                            <div className="text-[12.6px] text-[#3f3f46] leading-[18px] mt-[1px] mb-[2px]">
                              {degreeParts.join(', ')}
                            </div>
                          )}

                          {edu.description && (
                            <p className="text-[12.6px] leading-[17.5px] text-[#3f3f46] text-justify mt-[2px]">{edu.description}</p>
                          )}
                        </div>
                      );
                    }

                    case 'project_header':
                      return (
                        <div key={block.id} className="pt-[10px] mb-[12px]">
                          <div className="relative border-b border-[#e4e4e7] pb-[4px]">
                            <h2 className="text-[13.5px] font-bold text-[#6d28d9] uppercase tracking-wide">
                              Project Experience
                            </h2>
                            <div className="absolute -bottom-[1px] left-0 w-[42px] h-[2px] bg-[#6d28d9]" />
                          </div>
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
                              <span className="font-bold text-[13.6px] text-[#18181b]">{proj.name}</span>
                              {cleanLink && (
                                <span className="font-bold text-[13.6px] text-[#6d28d9]"> ({cleanLink})</span>
                              )}
                            </div>
                            {period && (
                              <span className="font-normal text-[12.6px] text-[#71717a]">{period}</span>
                            )}
                          </div>

                          {proj.role && (
                            <div className="text-[12.6px] font-medium text-[#6d28d9] leading-[18px] mt-[1px] mb-[2px]">
                              {proj.role}
                            </div>
                          )}

                          {proj.description && (
                            <p className="text-[12.6px] leading-[17.5px] text-[#3f3f46] text-justify mt-[2px]">{proj.description}</p>
                          )}

                          {proj.highlights && proj.highlights.length > 0 && (
                            <ul className="space-y-[2px] text-[12.6px] leading-[17.5px] text-[#3f3f46] mt-[2px]">
                              {proj.highlights.map((h, i) => (
                                <li key={i} className="flex items-start">
                                  <span className="w-[20px] shrink-0 text-center select-none text-[#6d28d9] leading-[17.5px]">•</span>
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
                          <div className="relative border-b border-[#e4e4e7] pb-[4px] mb-[10px]">
                            <h2 className="text-[13.5px] font-bold text-[#6d28d9] uppercase tracking-wide">
                              Skills & Toolkit
                            </h2>
                            <div className="absolute -bottom-[1px] left-0 w-[42px] h-[2px] bg-[#6d28d9]" />
                          </div>

                          <div className="space-y-[3px]">
                            {skillsList.map((sk) => (
                              <div
                                key={sk.id}
                                className="flex items-start text-[12.6px] leading-[17.5px] text-[#3f3f46]"
                              >
                                <span className="w-[20px] shrink-0 text-center select-none text-[#6d28d9] leading-[17.5px]">•</span>
                                <div className="flex-1">
                                  <span className="font-bold text-[#18181b]">{sk.name} : </span>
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
                          <div className="relative border-b border-[#e4e4e7] pb-[4px] mb-[10px]">
                            <h2 className="text-[13.5px] font-bold text-[#6d28d9] uppercase tracking-wide">
                              Certifications
                            </h2>
                            <div className="absolute -bottom-[1px] left-0 w-[42px] h-[2px] bg-[#6d28d9]" />
                          </div>

                          <div className="space-y-[6px]">
                            {certs.map((c) => {
                              const dateStr = [c.issueMonth, c.issueYear].filter(Boolean).join(' ');
                              return (
                                <div
                                  key={c.id}
                                  className="flex justify-between items-baseline text-[12.6px] leading-[18px]"
                                >
                                  <div>
                                    <span className="font-bold text-[#18181b]">{c.name}</span>
                                    {c.issuer && <span className="text-[#71717a]"> - {c.issuer}</span>}
                                  </div>
                                  {dateStr && <span className="text-[#71717a]">{dateStr}</span>}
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
                          <div className="relative border-b border-[#e4e4e7] pb-[4px] mb-[10px]">
                            <h2 className="text-[13.5px] font-bold text-[#6d28d9] uppercase tracking-wide">
                              Languages
                            </h2>
                            <div className="absolute -bottom-[1px] left-0 w-[42px] h-[2px] bg-[#6d28d9]" />
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-[12.6px] leading-[18px]">
                            {langs.map((l) => (
                              <div key={l.id}>
                                <span className="font-bold text-[#18181b]">{l.name}</span>
                                {l.proficiency && <span className="text-[#71717a] ml-1">({l.proficiency})</span>}
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    }

                    case 'custom_section_header':
                      return (
                        <div key={block.id} className="pt-[10px] mb-[12px]">
                          <div className="relative border-b border-[#e4e4e7] pb-[4px]">
                            <h2 className="text-[13.5px] font-bold text-[#6d28d9] uppercase tracking-wide">
                              {block.data || 'Additional Information'}
                            </h2>
                            <div className="absolute -bottom-[1px] left-0 w-[42px] h-[2px] bg-[#6d28d9]" />
                          </div>
                        </div>
                      );

                    case 'custom_section_item': {
                      const item = block.data as CustomSectionItem;
                      const period = formatPeriod(item.startMonth, item.startYear, item.endMonth, item.endYear, item.isCurrent);
                      return (
                        <div key={block.id} className="mb-[13px] text-[12.6px]">
                          <div className="flex justify-between items-baseline leading-[18px]">
                            <span className="font-bold text-[13.6px] text-[#18181b]">{item.title}</span>
                            {period && <span className="text-[#71717a]">{period}</span>}
                          </div>
                          {item.subtitle && (
                            <div className="text-[#71717a] italic mt-[1px] mb-[2px]">{item.subtitle}</div>
                          )}
                          {item.description && (
                            <p className="text-[#3f3f46] leading-[17.5px] text-justify mt-[2px]">{item.description}</p>
                          )}
                          {item.bullets && item.bullets.length > 0 && (
                            <ul className="space-y-[2px] text-[12.6px] leading-[17.5px] text-[#3f3f46] mt-[2px]">
                              {item.bullets.map((b, i) => (
                                <li key={i} className="flex items-start">
                                  <span className="w-[20px] shrink-0 text-center select-none text-[#6d28d9] leading-[17.5px]">•</span>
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
              <div className="pt-3 border-t border-[#e4e4e7] text-[11px] text-[#71717a] flex justify-between items-center select-none font-sans">
                <span>{personal.fullName || 'Curriculum Vitae'}</span>
                <span>Page {page.pageNumber} of {totalPages}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
