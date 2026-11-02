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

export function ClassicTemplate({ cv, pages, totalPages }: TemplateProps) {
  const { personal } = cv;
  const activeLinks = personal.links.filter((l) => l.enabled && l.url.trim());

  return (
    <>
      {pages.map((page) => (
        <div key={page.pageNumber} className="flex flex-col items-center">
          {/* Page Indicator Tag */}
          <div className="cv-page-indicator no-print text-[11px] font-mono tracking-widest text-neutral-400 mb-2 uppercase select-none flex items-center gap-1.5">
            <span>Page {page.pageNumber} of {totalPages}</span>
          </div>

          {/* A4 Sheet Container */}
          <div
            id={`cv-page-${page.pageNumber}`}
            className="cv-a4-page bg-white shadow-xl border border-neutral-200 text-neutral-900 p-12 font-sans relative overflow-hidden flex flex-col justify-between"
            style={{
              width: '210mm',
              minHeight: '297mm',
              maxHeight: '297mm',
              boxSizing: 'border-box',
            }}
          >
            {/* Page Content */}
            <div className="flex-1 space-y-5">
              {page.blocks.map((block) => {
                switch (block.type) {
                  case 'header':
                    return (
                      <header key={block.id} className="pb-2 mb-1">
                        <h1 className="text-3xl font-bold tracking-tight text-neutral-950">
                          {personal.fullName || 'Your Name'}
                        </h1>
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 mt-2 text-[11px] text-neutral-600">
                          {personal.jobTitle && (
                            <span className="font-semibold text-neutral-800">{personal.jobTitle}</span>
                          )}
                          {personal.email && (
                            <>
                              <span className="text-neutral-400">|</span>
                              <a href={`mailto:${personal.email}`} className="hover:text-neutral-950 hover:underline">
                                {personal.email}
                              </a>
                            </>
                          )}
                          {personal.phone && (
                            <>
                              <span className="text-neutral-400">|</span>
                              <span>{personal.phone}</span>
                            </>
                          )}
                          {personal.location && (
                            <>
                              <span className="text-neutral-400">|</span>
                              <span>{personal.location}</span>
                            </>
                          )}
                          {activeLinks.map((link) => (
                            <React.Fragment key={link.id}>
                              <span className="text-neutral-400">|</span>
                              <a
                                href={link.url.startsWith('http') ? link.url : `https://${link.url}`}
                                target="_blank"
                                rel="noreferrer"
                                className="text-neutral-800 hover:text-neutral-950 hover:underline"
                              >
                                {link.name || link.url.replace(/^https?:\/\//, '')}
                              </a>
                            </React.Fragment>
                          ))}
                        </div>
                      </header>
                    );

                  case 'summary':
                    return (
                      <div key={block.id} className="text-[11px] leading-relaxed text-neutral-800 text-justify mb-2">
                        <p>{block.data}</p>
                      </div>
                    );

                  case 'experience_header':
                    return (
                      <div key={block.id} className="pt-3 pb-0.5">
                        <h2 className="text-[13px] font-bold text-neutral-950 border-b border-neutral-300 pb-1">
                          Work Experience
                        </h2>
                      </div>
                    );

                  case 'experience_item': {
                    const exp = block.data as ExperienceItem;
                    const period = formatPeriod(exp.startMonth, exp.startYear, exp.endMonth, exp.endYear, exp.isCurrent);
                    return (
                      <div key={block.id} className="text-[11px] space-y-1.5 mb-3.5">
                        <div className="flex justify-between items-baseline font-bold text-neutral-950 text-[11.5px]">
                          <span>
                            {exp.company}
                            {exp.location && <span className="font-normal text-neutral-500"> - {exp.location}</span>}
                          </span>
                          {period && <span className="text-[11px] font-normal text-neutral-600">{period}</span>}
                        </div>
                        {exp.position && (
                          <div className="text-neutral-800 font-medium">
                            {exp.position}
                          </div>
                        )}
                        {exp.responsibilities && exp.responsibilities.length > 0 && (
                          <ul className="list-disc list-outside ml-4 mt-1.5 space-y-1 text-neutral-700 leading-relaxed">
                            {exp.responsibilities.map((r, i) => (
                              <li key={i}>{r}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  }

                  case 'education_header':
                    return (
                      <div key={block.id} className="pt-3 pb-0.5">
                        <h2 className="text-[13px] font-bold text-neutral-950 border-b border-neutral-300 pb-1">
                          Education
                        </h2>
                      </div>
                    );

                  case 'education_item': {
                    const edu = block.data as EducationItem;
                    const period = formatPeriod(edu.startMonth, edu.startYear, edu.endMonth, edu.endYear, edu.isCurrent);
                    return (
                      <div key={block.id} className="text-[11px] space-y-1.5 mb-3.5">
                        <div className="flex justify-between items-baseline font-bold text-neutral-950 text-[11.5px]">
                          <span>
                            {edu.institution}
                            {edu.location && <span className="font-normal text-neutral-500"> - {edu.location}</span>}
                          </span>
                          {period && <span className="text-[11px] font-normal text-neutral-600">{period}</span>}
                        </div>
                        <div className="text-neutral-800">
                          <span className="font-medium">{edu.degree}</span>
                          {edu.major && <span>, {edu.major}</span>}
                          {edu.gpa && <span className="text-neutral-600 font-medium">, GPA: {edu.gpa}</span>}
                        </div>
                        {edu.description && (
                          <p className="text-neutral-700 mt-1.5 leading-relaxed">{edu.description}</p>
                        )}
                      </div>
                    );
                  }

                  case 'project_header':
                    return (
                      <div key={block.id} className="pt-3 pb-0.5">
                        <h2 className="text-[13px] font-bold text-neutral-950 border-b border-neutral-300 pb-1">
                          Project Experience
                        </h2>
                      </div>
                    );

                  case 'project_item': {
                    const proj = block.data as ProjectItem;
                    const period = formatPeriod(proj.startMonth, proj.startYear, proj.endMonth, proj.endYear, proj.isCurrent);
                    return (
                      <div key={block.id} className="text-[11px] space-y-1.5 mb-3.5">
                        <div className="flex justify-between items-baseline font-bold text-neutral-950 text-[11.5px]">
                          <span>
                            {proj.name}
                            {proj.link && (
                              <a
                                href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`}
                                target="_blank"
                                rel="noreferrer"
                                className="text-neutral-600 font-normal underline ml-1 text-[11px]"
                              >
                                ({proj.link.replace(/^https?:\/\//, '')})
                              </a>
                            )}
                          </span>
                          {period && <span className="text-[11px] font-normal text-neutral-600">{period}</span>}
                        </div>
                        {proj.role && (
                          <div className="text-neutral-800 font-medium">{proj.role}</div>
                        )}
                        {proj.description && (
                          <p className="text-neutral-700 mt-1.5 leading-relaxed">{proj.description}</p>
                        )}
                        {proj.technologies && (
                          <div className="text-[10.5px] text-neutral-500 mt-1">
                            <span className="font-semibold text-neutral-700">Technologies:</span> {proj.technologies}
                          </div>
                        )}
                        {proj.highlights && proj.highlights.length > 0 && (
                          <ul className="list-disc list-outside ml-4 mt-1.5 space-y-1 text-neutral-700 leading-relaxed">
                            {proj.highlights.map((h, i) => (
                              <li key={i}>{h}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  }

                  case 'skills': {
                    const skillsList = block.data as SkillCategory[];
                    return (
                      <div key={block.id} className="pt-3 pb-0.5">
                        <h2 className="text-[13px] font-bold text-neutral-950 border-b border-neutral-300 pb-1 mb-2.5">
                          Skill
                        </h2>
                        <div className="space-y-2">
                          {skillsList.map((sk) => (
                            <div key={sk.id} className="flex text-[11px] leading-relaxed">
                              <span className="font-semibold text-neutral-950 shrink-0">• {sk.name} :&nbsp;</span>
                              <span className="text-neutral-800 flex-1">{sk.items}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  }

                  case 'certifications': {
                    const certs = block.data as CertificationItem[];
                    return (
                      <div key={block.id} className="pt-3 pb-0.5">
                        <h2 className="text-[13px] font-bold text-neutral-950 border-b border-neutral-300 pb-1 mb-2.5">
                          Certifications
                        </h2>
                        <div className="space-y-2">
                          {certs.map((c) => {
                            const dateStr = [c.issueMonth, c.issueYear].filter(Boolean).join(' ');
                            return (
                              <div key={c.id} className="flex justify-between items-baseline text-[11px]">
                                <div>
                                  <span className="font-semibold text-neutral-950">{c.name}</span>
                                  {c.issuer && <span className="text-neutral-600"> - {c.issuer}</span>}
                                </div>
                                {dateStr && <span className="text-neutral-500">{dateStr}</span>}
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
                      <div key={block.id} className="pt-3 pb-0.5">
                        <h2 className="text-[13px] font-bold text-neutral-950 border-b border-neutral-300 pb-1 mb-2.5">
                          Languages
                        </h2>
                        <div className="grid grid-cols-2 gap-2.5 text-[11px]">
                          {langs.map((l) => (
                            <div key={l.id}>
                              <span className="font-semibold text-neutral-950">{l.name}</span>
                              {l.proficiency && <span className="text-neutral-500 ml-1">({l.proficiency})</span>}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  }

                  case 'custom_section_header':
                    return (
                      <div key={block.id} className="pt-3 pb-0.5">
                        <h2 className="text-[13px] font-bold text-neutral-950 border-b border-neutral-300 pb-1">
                          {block.data}
                        </h2>
                      </div>
                    );

                  case 'custom_section_item': {
                    const item = block.data as CustomSectionItem;
                    const period = formatPeriod(item.startMonth, item.startYear, item.endMonth, item.endYear, item.isCurrent);
                    return (
                      <div key={block.id} className="text-[11px] space-y-1.5 mb-3.5">
                        <div className="flex justify-between items-baseline font-bold text-neutral-950 text-[11.5px]">
                          <span>{item.title}</span>
                          {period && <span className="text-[11px] font-normal text-neutral-600">{period}</span>}
                        </div>
                        {item.subtitle && (
                          <div className="text-neutral-600 italic">{item.subtitle}</div>
                        )}
                        {item.description && (
                          <p className="text-neutral-700 mt-1.5 leading-relaxed">{item.description}</p>
                        )}
                        {item.bullets && item.bullets.length > 0 && (
                          <ul className="list-disc list-outside ml-4 mt-1.5 space-y-1 text-neutral-700 leading-relaxed">
                            {item.bullets.map((b, i) => (
                              <li key={i}>{b}</li>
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
            <div className="pt-3 border-t border-neutral-200 text-[9.5px] text-neutral-400 flex justify-between items-center select-none font-mono">
              <span>{personal.fullName || 'Curriculum Vitae'}</span>
              <span>Page {page.pageNumber} of {totalPages}</span>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
