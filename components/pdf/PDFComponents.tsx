'use client';

import React from 'react';
import {
  CVDocument,
  DynamicLink,
  ExperienceItem,
  EducationItem,
  ProjectItem,
  SkillCategory,
  CertificationItem,
  LanguageItem,
  CustomSection,
} from '@/lib/types';
import { formatPeriod } from '@/lib/storage';

interface PDFDocumentProps {
  cv: CVDocument;
  scale?: number;
}

export function PDFPage({
  children,
  pageNumber,
  id,
}: {
  children: React.ReactNode;
  pageNumber?: number;
  id?: string;
}) {
  return (
    <div className="flex flex-col items-center">
      {pageNumber && (
        <span className="text-[10px] font-mono tracking-widest text-neutral-400 mb-2 uppercase select-none">
          Page {pageNumber}
        </span>
      )}
      <div
        id={id}
        className="cv-a4-page bg-white shadow-lg border border-neutral-200 text-neutral-900 p-8 sm:p-12 font-sans relative overflow-hidden"
        style={{
          width: '210mm',
          minHeight: '297mm',
          maxHeight: '297mm',
          boxSizing: 'border-box',
        }}
      >
        {children}
      </div>
    </div>
  );
}

export function PDFHeader({ cv }: { cv: CVDocument }) {
  const { personal, template } = cv;
  const activeLinks = personal.links.filter((l) => l.enabled && l.url.trim());

  if (template === 'minimalist') {
    return (
      <header className="pb-4 mb-4 border-b border-neutral-100">
        <h1 className="text-3xl font-light tracking-tight text-neutral-950">
          {personal.fullName || 'Your Full Name'}
        </h1>
        {personal.jobTitle && (
          <p className="text-xs uppercase tracking-widest text-neutral-500 mt-1">
            {personal.jobTitle}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-[11px] text-neutral-500">
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.location && <span>{personal.location}</span>}
          {activeLinks.map((link) => (
            <a
              key={link.id}
              href={link.url.startsWith('http') ? link.url : `https://${link.url}`}
              target="_blank"
              rel="noreferrer"
              className="text-neutral-700 underline underline-offset-2"
            >
              {link.name || link.url.replace(/^https?:\/\//, '')}
            </a>
          ))}
        </div>
      </header>
    );
  }

  if (template === 'executive') {
    return (
      <header className="pb-4 mb-5 border-b-2 border-neutral-900">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-2xl font-black uppercase tracking-wider text-neutral-950">
              {personal.fullName || 'Your Full Name'}
            </h1>
            {personal.jobTitle && (
              <p className="text-xs font-semibold text-neutral-600 tracking-wide mt-0.5">
                {personal.jobTitle}
              </p>
            )}
          </div>
          <div className="text-right text-[11px] text-neutral-600 space-y-0.5">
            {personal.location && <div className="font-medium text-neutral-900">{personal.location}</div>}
            {personal.email && <div>{personal.email}</div>}
            {personal.phone && <div>{personal.phone}</div>}
          </div>
        </div>
        {activeLinks.length > 0 && (
          <div className="flex flex-wrap gap-3 mt-2 pt-2 border-t border-neutral-100 text-[11px]">
            {activeLinks.map((l) => (
              <a
                key={l.id}
                href={l.url.startsWith('http') ? l.url : `https://${l.url}`}
                target="_blank"
                rel="noreferrer"
                className="text-neutral-700 hover:underline"
              >
                {l.name}: {l.url.replace(/^https?:\/\//, '')}
              </a>
            ))}
          </div>
        )}
      </header>
    );
  }

  // Classic / Modern default
  return (
    <header className="pb-3 mb-4 border-b border-neutral-300">
      <h1 className="text-2xl font-bold tracking-tight text-neutral-950">
        {personal.fullName || 'Your Full Name'}
      </h1>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1 text-[11.5px] text-neutral-700">
        {personal.jobTitle && (
          <span className="font-semibold text-neutral-900">{personal.jobTitle}</span>
        )}
        {personal.email && (
          <>
            <span className="text-neutral-300">|</span>
            <a href={`mailto:${personal.email}`} className="hover:underline">
              {personal.email}
            </a>
          </>
        )}
        {personal.phone && (
          <>
            <span className="text-neutral-300">|</span>
            <span>{personal.phone}</span>
          </>
        )}
        {personal.location && (
          <>
            <span className="text-neutral-300">|</span>
            <span>{personal.location}</span>
          </>
        )}
        {activeLinks.map((link) => (
          <React.Fragment key={link.id}>
            <span className="text-neutral-300">|</span>
            <a
              href={link.url.startsWith('http') ? link.url : `https://${link.url}`}
              target="_blank"
              rel="noreferrer"
              className="text-neutral-900 hover:underline font-normal"
            >
              {link.name || link.url.replace(/^https?:\/\//, '')}
            </a>
          </React.Fragment>
        ))}
      </div>
    </header>
  );
}

export function PDFSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-4">
      <h2 className="text-[12.5px] font-bold text-neutral-950 uppercase tracking-wider border-b border-neutral-300 pb-0.5 mb-2">
        {title}
      </h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

export function PDFExperienceItem({ item }: { item: ExperienceItem }) {
  const period = formatPeriod(item.startMonth, item.startYear, item.endMonth, item.endYear, item.isCurrent);
  return (
    <div className="text-[11.5px] leading-snug">
      <div className="flex justify-between items-baseline font-semibold text-neutral-950">
        <span>
          {item.company}
          {item.location && <span className="font-normal text-neutral-500"> — {item.location}</span>}
        </span>
        {period && <span className="text-[11px] font-normal text-neutral-500">{period}</span>}
      </div>
      {item.position && (
        <div className="text-neutral-700 italic text-[11px] mt-0.5">{item.position}</div>
      )}
      {item.responsibilities && item.responsibilities.length > 0 && (
        <ul className="list-disc list-outside ml-4 mt-1 space-y-0.5 text-neutral-700 text-[11px]">
          {item.responsibilities.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function PDFEducationItem({ item }: { item: EducationItem }) {
  const period = formatPeriod(item.startMonth, item.startYear, item.endMonth, item.endYear, item.isCurrent);
  return (
    <div className="text-[11.5px] leading-snug">
      <div className="flex justify-between items-baseline font-semibold text-neutral-950">
        <span>
          {item.institution}
          {item.location && <span className="font-normal text-neutral-500"> — {item.location}</span>}
        </span>
        {period && <span className="text-[11px] font-normal text-neutral-500">{period}</span>}
      </div>
      <div className="text-neutral-800 text-[11px] mt-0.5">
        <span>{item.degree}</span>
        {item.major && <span>, {item.major}</span>}
        {item.gpa && <span className="font-medium text-neutral-600"> (GPA: {item.gpa})</span>}
      </div>
      {item.description && (
        <p className="text-neutral-600 text-[11px] mt-1">{item.description}</p>
      )}
    </div>
  );
}

export function PDFProjectItem({ item }: { item: ProjectItem }) {
  const period = formatPeriod(item.startMonth, item.startYear, item.endMonth, item.endYear, item.isCurrent);
  return (
    <div className="text-[11.5px] leading-snug">
      <div className="flex justify-between items-baseline font-semibold text-neutral-950">
        <span>
          {item.name}
          {item.link && (
            <a
              href={item.link.startsWith('http') ? item.link : `https://${item.link}`}
              target="_blank"
              rel="noreferrer"
              className="text-neutral-700 font-normal underline ml-1 text-[11px]"
            >
              ({item.link.replace(/^https?:\/\//, '')})
            </a>
          )}
        </span>
        {period && <span className="text-[11px] font-normal text-neutral-500">{period}</span>}
      </div>
      {item.role && <div className="text-neutral-700 italic text-[11px] mt-0.5">{item.role}</div>}
      {item.description && (
        <p className="text-neutral-700 text-[11px] mt-1">{item.description}</p>
      )}
      {item.technologies && (
        <div className="text-[10.5px] text-neutral-500 mt-0.5">
          <span className="font-semibold text-neutral-700">Technologies:</span> {item.technologies}
        </div>
      )}
      {item.highlights && item.highlights.length > 0 && (
        <ul className="list-disc list-outside ml-4 mt-1 space-y-0.5 text-neutral-700 text-[11px]">
          {item.highlights.map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function PDFSkillItem({ item }: { item: SkillCategory }) {
  return (
    <div className="flex text-[11.5px] leading-snug">
      <span className="font-semibold text-neutral-950 w-32 shrink-0">• {item.name}:</span>
      <span className="text-neutral-700 flex-1">{item.items}</span>
    </div>
  );
}

export function PDFCertificationItem({ item }: { item: CertificationItem }) {
  const dateStr = [item.issueMonth ? item.issueMonth : '', item.issueYear].filter(Boolean).join(' ');
  return (
    <div className="flex justify-between items-baseline text-[11.5px]">
      <div>
        <span className="font-semibold text-neutral-950">{item.name}</span>
        {item.issuer && <span className="text-neutral-600"> — {item.issuer}</span>}
      </div>
      {dateStr && <span className="text-[11px] text-neutral-500">{dateStr}</span>}
    </div>
  );
}

export function PDFLanguageItem({ item }: { item: LanguageItem }) {
  return (
    <div className="text-[11.5px]">
      <span className="font-semibold text-neutral-950">{item.name}</span>
      {item.proficiency && <span className="text-neutral-500 ml-1">({item.proficiency})</span>}
    </div>
  );
}

export function PDFCustomSectionItem({ item }: { item: any }) {
  const period = formatPeriod(item.startMonth, item.startYear, item.endMonth, item.endYear, item.isCurrent);
  return (
    <div className="text-[11.5px] leading-snug">
      <div className="flex justify-between items-baseline font-semibold text-neutral-950">
        <span>{item.title}</span>
        {period && <span className="text-[11px] font-normal text-neutral-500">{period}</span>}
      </div>
      {item.subtitle && (
        <div className="text-neutral-600 italic text-[11px] mt-0.5">{item.subtitle}</div>
      )}
      {item.description && (
        <p className="text-neutral-700 text-[11px] mt-1">{item.description}</p>
      )}
      {item.bullets && item.bullets.length > 0 && (
        <ul className="list-disc list-outside ml-4 mt-1 space-y-0.5 text-neutral-700 text-[11px]">
          {item.bullets.map((b: string, i: number) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
