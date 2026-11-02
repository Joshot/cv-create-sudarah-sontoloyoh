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

export function ModernTemplate({ cv, pages, totalPages }: TemplateProps) {
  const { personal } = cv;
  const activeLinks = personal.links.filter((l) => l.enabled && l.url.trim());

  return (
    <>
      {pages.map((page) => (
        <div key={page.pageNumber} className="flex flex-col items-center">
          <div className="cv-page-indicator no-print text-[11px] font-mono tracking-widest text-neutral-400 mb-2 uppercase select-none">
            Page {page.pageNumber} of {totalPages}
          </div>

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
            <div className="flex-1 space-y-4">
              {page.blocks.map((block) => {
                switch (block.type) {
                  case 'header':
                    return (
                      <header key={block.id} className="pb-4 mb-2 border-b border-neutral-200">
                        <div className="flex justify-between items-start">
                          <div>
                            <h1 className="text-2xl font-extrabold tracking-tight text-neutral-900">
                              {personal.fullName || 'Your Full Name'}
                            </h1>
                            {personal.jobTitle && (
                              <p className="text-xs font-semibold text-blue-700 tracking-wider uppercase mt-1">
                                {personal.jobTitle}
                              </p>
                            )}
                          </div>
                          {personal.location && (
                            <span className="text-[11px] font-medium text-neutral-500 bg-neutral-100 px-2.5 py-1 rounded-md">
                              {personal.location}
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-3 text-[11px] text-neutral-600">
                          {personal.email && (
                            <a href={`mailto:${personal.email}`} className="text-neutral-700 hover:text-blue-600 hover:underline">
                              {personal.email}
                            </a>
                          )}
                          {personal.phone && (
                            <>
                              <span className="text-neutral-300">•</span>
                              <span>{personal.phone}</span>
                            </>
                          )}
                          {activeLinks.map((link) => (
                            <React.Fragment key={link.id}>
                              <span className="text-neutral-300">•</span>
                              <a
                                href={link.url.startsWith('http') ? link.url : `https://${link.url}`}
                                target="_blank"
                                rel="noreferrer"
                                className="text-blue-700 hover:underline font-medium"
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
                      <div key={block.id} className="text-[11.5px] leading-relaxed text-neutral-700 bg-neutral-50/70 p-3 rounded-lg border-l-2 border-blue-600">
                        <p>{block.data}</p>
                      </div>
                    );

                  case 'experience_header':
                    return (
                      <div key={block.id} className="pt-2">
                        <div className="flex items-center gap-2 border-b border-neutral-200 pb-1">
                          <div className="w-1.5 h-3.5 bg-blue-600 rounded-xs" />
                          <h2 className="text-xs font-bold text-neutral-900 uppercase tracking-wider">
                            Work Experience
                          </h2>
                        </div>
                      </div>
                    );

                  case 'experience_item': {
                    const exp = block.data as ExperienceItem;
                    const period = formatPeriod(exp.startMonth, exp.startYear, exp.endMonth, exp.endYear, exp.isCurrent);
                    return (
                      <div key={block.id} className="text-[11.5px] leading-snug pl-3 border-l border-neutral-100">
                        <div className="flex justify-between items-baseline font-bold text-neutral-900">
                          <span className="text-neutral-950 font-bold">
                            {exp.company}
                            {exp.location && <span className="font-normal text-neutral-500"> — {exp.location}</span>}
                          </span>
                          {period && <span className="text-[11px] font-medium text-neutral-500">{period}</span>}
                        </div>
                        {exp.position && (
                          <div className="text-blue-700 font-semibold text-[11px] mt-0.5">
                            {exp.position}
                          </div>
                        )}
                        {exp.responsibilities && exp.responsibilities.length > 0 && (
                          <ul className="list-disc list-outside ml-4 mt-1 space-y-0.5 text-neutral-700 text-[11px]">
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
                      <div key={block.id} className="pt-2">
                        <div className="flex items-center gap-2 border-b border-neutral-200 pb-1">
                          <div className="w-1.5 h-3.5 bg-blue-600 rounded-xs" />
                          <h2 className="text-xs font-bold text-neutral-900 uppercase tracking-wider">
                            Education
                          </h2>
                        </div>
                      </div>
                    );

                  case 'education_item': {
                    const edu = block.data as EducationItem;
                    const period = formatPeriod(edu.startMonth, edu.startYear, edu.endMonth, edu.endYear, edu.isCurrent);
                    return (
                      <div key={block.id} className="text-[11.5px] leading-snug pl-3 border-l border-neutral-100">
                        <div className="flex justify-between items-baseline font-bold text-neutral-900">
                          <span>
                            {edu.institution}
                            {edu.location && <span className="font-normal text-neutral-500"> — {edu.location}</span>}
                          </span>
                          {period && <span className="text-[11px] font-medium text-neutral-500">{period}</span>}
                        </div>
                        <div className="text-neutral-800 text-[11px] mt-0.5">
                          <span className="font-semibold text-blue-800">{edu.degree}</span>
                          {edu.major && <span>, {edu.major}</span>}
                          {edu.gpa && <span className="text-neutral-600 font-medium"> (GPA: {edu.gpa})</span>}
                        </div>
                        {edu.description && (
                          <p className="text-neutral-600 text-[11px] mt-1">{edu.description}</p>
                        )}
                      </div>
                    );
                  }

                  case 'project_header':
                    return (
                      <div key={block.id} className="pt-2">
                        <div className="flex items-center gap-2 border-b border-neutral-200 pb-1">
                          <div className="w-1.5 h-3.5 bg-blue-600 rounded-xs" />
                          <h2 className="text-xs font-bold text-neutral-900 uppercase tracking-wider">
                            Projects & Initiatives
                          </h2>
                        </div>
                      </div>
                    );

                  case 'project_item': {
                    const proj = block.data as ProjectItem;
                    const period = formatPeriod(proj.startMonth, proj.startYear, proj.endMonth, proj.endYear, proj.isCurrent);
                    return (
                      <div key={block.id} className="text-[11.5px] leading-snug pl-3 border-l border-neutral-100">
                        <div className="flex justify-between items-baseline font-bold text-neutral-900">
                          <span>
                            {proj.name}
                            {proj.link && (
                              <a
                                href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`}
                                target="_blank"
                                rel="noreferrer"
                                className="text-blue-700 font-normal underline ml-1 text-[11px]"
                              >
                                ({proj.link.replace(/^https?:\/\//, '')})
                              </a>
                            )}
                          </span>
                          {period && <span className="text-[11px] font-medium text-neutral-500">{period}</span>}
                        </div>
                        {proj.role && (
                          <div className="text-neutral-700 italic text-[11px] mt-0.5">{proj.role}</div>
                        )}
                        {proj.description && (
                          <p className="text-neutral-700 text-[11px] mt-1">{proj.description}</p>
                        )}
                        {proj.technologies && (
                          <div className="text-[10.5px] text-neutral-500 mt-0.5">
                            <span className="font-semibold text-neutral-700">Technologies:</span> {proj.technologies}
                          </div>
                        )}
                        {proj.highlights && proj.highlights.length > 0 && (
                          <ul className="list-disc list-outside ml-4 mt-1 space-y-0.5 text-neutral-700 text-[11px]">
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
                      <div key={block.id} className="pt-2">
                        <div className="flex items-center gap-2 border-b border-neutral-200 pb-1 mb-2">
                          <div className="w-1.5 h-3.5 bg-blue-600 rounded-xs" />
                          <h2 className="text-xs font-bold text-neutral-900 uppercase tracking-wider">
                            Skills & Expertise
                          </h2>
                        </div>
                        <div className="space-y-1.5">
                          {skillsList.map((sk) => (
                            <div key={sk.id} className="flex text-[11.5px] leading-snug">
                              <span className="font-semibold text-neutral-900 w-32 shrink-0">{sk.name}:</span>
                              <span className="text-neutral-700 flex-1">{sk.items}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  }

                  case 'certifications': {
                    const certs = block.data as CertificationItem[];
                    return (
                      <div key={block.id} className="pt-2">
                        <div className="flex items-center gap-2 border-b border-neutral-200 pb-1 mb-2">
                          <div className="w-1.5 h-3.5 bg-blue-600 rounded-xs" />
                          <h2 className="text-xs font-bold text-neutral-900 uppercase tracking-wider">
                            Certifications
                          </h2>
                        </div>
                        <div className="space-y-1">
                          {certs.map((c) => {
                            const dateStr = [c.issueMonth, c.issueYear].filter(Boolean).join(' ');
                            return (
                              <div key={c.id} className="flex justify-between items-baseline text-[11.5px]">
                                <div>
                                  <span className="font-semibold text-neutral-900">{c.name}</span>
                                  {c.issuer && <span className="text-neutral-600"> — {c.issuer}</span>}
                                </div>
                                {dateStr && <span className="text-[11px] text-neutral-500">{dateStr}</span>}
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
                      <div key={block.id} className="pt-2">
                        <div className="flex items-center gap-2 border-b border-neutral-200 pb-1 mb-2">
                          <div className="w-1.5 h-3.5 bg-blue-600 rounded-xs" />
                          <h2 className="text-xs font-bold text-neutral-900 uppercase tracking-wider">
                            Languages
                          </h2>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-[11.5px]">
                          {langs.map((l) => (
                            <div key={l.id}>
                              <span className="font-semibold text-neutral-900">{l.name}</span>
                              {l.proficiency && <span className="text-neutral-500 ml-1">({l.proficiency})</span>}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  }

                  case 'custom_section_header':
                    return (
                      <div key={block.id} className="pt-2">
                        <div className="flex items-center gap-2 border-b border-neutral-200 pb-1">
                          <div className="w-1.5 h-3.5 bg-blue-600 rounded-xs" />
                          <h2 className="text-xs font-bold text-neutral-900 uppercase tracking-wider">
                            {block.data}
                          </h2>
                        </div>
                      </div>
                    );

                  case 'custom_section_item': {
                    const item = block.data as CustomSectionItem;
                    const period = formatPeriod(item.startMonth, item.startYear, item.endMonth, item.endYear, item.isCurrent);
                    return (
                      <div key={block.id} className="text-[11.5px] leading-snug pl-3 border-l border-neutral-100">
                        <div className="flex justify-between items-baseline font-bold text-neutral-900">
                          <span>{item.title}</span>
                          {period && <span className="text-[11px] font-medium text-neutral-500">{period}</span>}
                        </div>
                        {item.subtitle && (
                          <div className="text-neutral-600 italic text-[11px] mt-0.5">{item.subtitle}</div>
                        )}
                        {item.description && (
                          <p className="text-neutral-700 text-[11px] mt-1">{item.description}</p>
                        )}
                        {item.bullets && item.bullets.length > 0 && (
                          <ul className="list-disc list-outside ml-4 mt-1 space-y-0.5 text-neutral-700 text-[11px]">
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

            <div className="pt-3 border-t border-neutral-100 text-[9.5px] text-neutral-400 flex justify-between items-center select-none font-mono">
              <span>{personal.fullName || 'Curriculum Vitae'}</span>
              <span>Page {page.pageNumber} of {totalPages}</span>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
