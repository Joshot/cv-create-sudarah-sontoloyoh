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
 * ModernTemplate: 100% synchronized with getTemplateConfig('modern') in lib/pdf-export.ts
 * - Primary: slate-900 (#0f172a), Accent: blue-600 (#2563eb), Line: slate-200 (#e2e8f0)
 * - Section Style: 'accent-bar' (blue vertical bar on left + uppercase title + thin line)
 * - Position / Role in accent blue
 * - Contact separator: ' • '
 * - Footer: Enabled with bottom line
 */
export function ModernTemplate({ cv, pages, totalPages }: TemplateProps) {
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
            className="cv-a4-page bg-white shadow-xl border border-neutral-200 text-[#0f172a] font-sans relative overflow-hidden flex flex-col justify-between"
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
                      <header key={block.id} className="pb-1 mb-[12px]">
                        <h1 className="text-[27px] font-bold tracking-tight text-[#0f172a] leading-none mb-[6px]">
                          {personal.fullName || 'Your Name'}
                        </h1>

                        {personal.jobTitle && (
                          <div className="text-[14px] font-bold text-[#2563eb] mb-[6px]">
                            {personal.jobTitle}
                          </div>
                        )}

                        {contactParts.length > 0 && (
                          <div className="flex flex-wrap items-center text-[12.2px] leading-[17px] text-[#64748b]">
                            {contactParts.map((item, idx) => (
                              <React.Fragment key={idx}>
                                {idx > 0 && <span className="mx-2 text-[#64748b]">•</span>}
                                {item.url ? (
                                  <a
                                    href={item.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="hover:text-[#2563eb] hover:underline"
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
                        {/* Summary Heading with accent-bar */}
                        <div className="flex items-center gap-2 border-b border-[#e2e8f0] pb-[4px] mb-[10px]">
                          <div className="w-[3.5px] h-[13px] bg-[#2563eb] rounded-xs" />
                          <h2 className="text-[13.5px] font-bold text-[#0f172a] uppercase tracking-wide">
                            Professional Summary
                          </h2>
                        </div>
                        <p className="text-[12.6px] leading-[18px] text-[#334155] text-justify">
                          {block.data}
                        </p>
                      </div>
                    );

                  case 'experience_header':
                    return (
                      <div key={block.id} className="pt-[10px] mb-[12px]">
                        <div className="flex items-center gap-2 border-b border-[#e2e8f0] pb-[4px]">
                          <div className="w-[3.5px] h-[13px] bg-[#2563eb] rounded-xs" />
                          <h2 className="text-[13.5px] font-bold text-[#0f172a] uppercase tracking-wide">
                            Work Experience
                          </h2>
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
                            <span className="font-bold text-[13.6px] text-[#0f172a]">{exp.company}</span>
                            {exp.location && (
                              <span className="font-normal text-[13px] text-[#64748b]"> - {exp.location}</span>
                            )}
                          </div>
                          {period && (
                            <span className="font-normal text-[12.6px] text-[#64748b]">{period}</span>
                          )}
                        </div>

                        {exp.position && (
                          <div className="text-[12.6px] font-medium text-[#2563eb] leading-[18px] mt-[1px] mb-[2px]">
                            {exp.position}
                          </div>
                        )}

                        {exp.responsibilities && exp.responsibilities.length > 0 && (
                          <ul className="space-y-[2px] text-[12.6px] leading-[17.5px] text-[#334155] mt-[2px]">
                            {exp.responsibilities.map((r, i) => (
                              <li key={i} className="flex items-start">
                                <span className="w-[20px] shrink-0 text-center select-none text-[#2563eb] leading-[17.5px]">•</span>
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
                        <div className="flex items-center gap-2 border-b border-[#e2e8f0] pb-[4px]">
                          <div className="w-[3.5px] h-[13px] bg-[#2563eb] rounded-xs" />
                          <h2 className="text-[13.5px] font-bold text-[#0f172a] uppercase tracking-wide">
                            Education
                          </h2>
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
                            <span className="font-bold text-[13.6px] text-[#0f172a]">{edu.institution}</span>
                            {edu.location && (
                              <span className="font-normal text-[13px] text-[#64748b]"> - {edu.location}</span>
                            )}
                          </div>
                          {period && (
                            <span className="font-normal text-[12.6px] text-[#64748b]">{period}</span>
                          )}
                        </div>

                        {degreeParts.length > 0 && (
                          <div className="text-[12.6px] text-[#334155] leading-[18px] mt-[1px] mb-[2px]">
                            {degreeParts.join(', ')}
                          </div>
                        )}

                        {edu.description && (
                          <p className="text-[12.6px] leading-[17.5px] text-[#334155] text-justify mt-[2px]">
                            {edu.description}
                          </p>
                        )}
                      </div>
                    );
                  }

                  case 'project_header':
                    return (
                      <div key={block.id} className="pt-[10px] mb-[12px]">
                        <div className="flex items-center gap-2 border-b border-[#e2e8f0] pb-[4px]">
                          <div className="w-[3.5px] h-[13px] bg-[#2563eb] rounded-xs" />
                          <h2 className="text-[13.5px] font-bold text-[#0f172a] uppercase tracking-wide">
                            Project Experience
                          </h2>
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
                            <span className="font-bold text-[13.6px] text-[#0f172a]">{proj.name}</span>
                            {cleanLink && (
                              <span className="font-bold text-[13.6px] text-[#2563eb]"> ({cleanLink})</span>
                            )}
                          </div>
                          {period && (
                            <span className="font-normal text-[12.6px] text-[#64748b]">{period}</span>
                          )}
                        </div>

                        {proj.role && (
                          <div className="text-[12.6px] font-medium text-[#2563eb] leading-[18px] mt-[1px] mb-[2px]">
                            {proj.role}
                          </div>
                        )}

                        {proj.technologies && (
                          <div className="text-[11.5px] text-[#64748b] mb-[2px]">
                            <span className="font-bold text-[#334155]">Tech Stack: </span>
                            <span>{proj.technologies}</span>
                          </div>
                        )}

                        {proj.description && (
                          <p className="text-[12.6px] leading-[17.5px] text-[#334155] text-justify mt-[2px]">
                            {proj.description}
                          </p>
                        )}

                        {proj.highlights && proj.highlights.length > 0 && (
                          <ul className="space-y-[2px] text-[12.6px] leading-[17.5px] text-[#334155] mt-[2px]">
                            {proj.highlights.map((h, i) => (
                              <li key={i} className="flex items-start">
                                <span className="w-[20px] shrink-0 text-center select-none text-[#2563eb] leading-[17.5px]">•</span>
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
                        <div className="flex items-center gap-2 border-b border-[#e2e8f0] pb-[4px] mb-[10px]">
                          <div className="w-[3.5px] h-[13px] bg-[#2563eb] rounded-xs" />
                          <h2 className="text-[13.5px] font-bold text-[#0f172a] uppercase tracking-wide">
                            Technical Skills
                          </h2>
                        </div>

                        <div className="space-y-[3px]">
                          {skillsList.map((sk) => (
                            <div
                              key={sk.id}
                              className="flex items-start text-[12.6px] leading-[17.5px] text-[#334155]"
                            >
                              <span className="w-[20px] shrink-0 text-center select-none text-[#2563eb] leading-[17.5px]">•</span>
                              <div className="flex-1">
                                <span className="font-bold text-[#0f172a]">{sk.name} : </span>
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
                        <div className="flex items-center gap-2 border-b border-[#e2e8f0] pb-[4px] mb-[10px]">
                          <div className="w-[3.5px] h-[13px] bg-[#2563eb] rounded-xs" />
                          <h2 className="text-[13.5px] font-bold text-[#0f172a] uppercase tracking-wide">
                            Certifications
                          </h2>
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
                                  <span className="font-bold text-[#0f172a]">{c.name}</span>
                                  {c.issuer && <span className="text-[#64748b]"> - {c.issuer}</span>}
                                </div>
                                {dateStr && <span className="text-[#64748b]">{dateStr}</span>}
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
                        <div className="flex items-center gap-2 border-b border-[#e2e8f0] pb-[4px] mb-[10px]">
                          <div className="w-[3.5px] h-[13px] bg-[#2563eb] rounded-xs" />
                          <h2 className="text-[13.5px] font-bold text-[#0f172a] uppercase tracking-wide">
                            Languages
                          </h2>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-[12.6px] leading-[18px]">
                          {langs.map((l) => (
                            <div key={l.id}>
                              <span className="font-bold text-[#0f172a]">{l.name}</span>
                              {l.proficiency && <span className="text-[#64748b] ml-1">({l.proficiency})</span>}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  }

                  case 'custom_section_header':
                    return (
                      <div key={block.id} className="pt-[10px] mb-[12px]">
                        <div className="flex items-center gap-2 border-b border-[#e2e8f0] pb-[4px]">
                          <div className="w-[3.5px] h-[13px] bg-[#2563eb] rounded-xs" />
                          <h2 className="text-[13.5px] font-bold text-[#0f172a] uppercase tracking-wide">
                            {block.data || 'Additional Information'}
                          </h2>
                        </div>
                      </div>
                    );

                  case 'custom_section_item': {
                    const item = block.data as CustomSectionItem;
                    const period = formatPeriod(item.startMonth, item.startYear, item.endMonth, item.endYear, item.isCurrent);
                    return (
                      <div key={block.id} className="mb-[13px] text-[12.6px]">
                        <div className="flex justify-between items-baseline leading-[18px]">
                          <span className="font-bold text-[13.6px] text-[#0f172a]">{item.title}</span>
                          {period && <span className="text-[#64748b]">{period}</span>}
                        </div>
                        {item.subtitle && (
                          <div className="text-[#64748b] italic mt-[1px] mb-[2px]">{item.subtitle}</div>
                        )}
                        {item.description && (
                          <p className="text-[#334155] leading-[17.5px] text-justify mt-[2px]">{item.description}</p>
                        )}
                        {item.bullets && item.bullets.length > 0 && (
                          <ul className="space-y-[2px] text-[12.6px] leading-[17.5px] text-[#334155] mt-[2px]">
                            {item.bullets.map((b, i) => (
                              <li key={i} className="flex items-start">
                                <span className="w-[20px] shrink-0 text-center select-none text-[#2563eb] leading-[17.5px]">•</span>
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
            <div className="pt-3 border-t border-[#e2e8f0] text-[11px] text-[#64748b] flex justify-between items-center select-none font-sans">
              <span>{personal.fullName || 'Curriculum Vitae'}</span>
              <span>Page {page.pageNumber} of {totalPages}</span>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
