'use client';

import React, { useState } from 'react';
import {
  CVDocument,
  DynamicLink,
  ExperienceItem,
  EducationItem,
  ProjectItem,
  SkillCategory,
  CustomSection,
} from '@/lib/types';
import { MonthYearPicker } from './ui/MonthYearPicker';
import { Switch } from './ui/Switch';
import { AiReviewModal } from './ui/AiReviewModal';
import { useI18n } from '@/lib/i18n';
import {
  Plus,
  Trash2,
  Sparkles,
  Loader2,
  Layers,
  AlertCircle,
  X,
} from 'lucide-react';

interface FormEditorProps {
  cv: CVDocument;
  onChange: (updated: CVDocument) => void;
}

export function FormEditor({ cv, onChange }: FormEditorProps) {
  const { t } = useI18n();

  // AI Loading & Modal State
  const [aiLoadingId, setAiLoadingId] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [reviewState, setReviewState] = useState<{
    isOpen: boolean;
    title: string;
    original: string;
    enhanced: string;
    onApply: () => void;
  }>({
    isOpen: false,
    title: '',
    original: '',
    enhanced: '',
    onApply: () => {},
  });

  // Call AI enhancement API
  const handleEnhance = async ({
    action,
    text,
    id,
    title,
    sectionType,
    onApply,
  }: {
    action: 'enhance-line' | 'enhance-section';
    text: string;
    id: string;
    title: string;
    sectionType?: string;
    onApply: (enhancedText: string) => void;
  }) => {
    if (!text.trim()) return;

    try {
      setAiLoadingId(id);
      setAiError(null);
      const res = await fetch('/api/gemini/enhance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          text,
          sectionType,
          roleTitle: cv.personal.jobTitle,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.result) {
        throw new Error(data.error || t.aiFailedError);
      }

      setReviewState({
        isOpen: true,
        title,
        original: text,
        enhanced: data.result,
        onApply: () => {
          onApply(data.result);
          setReviewState((prev) => ({ ...prev, isOpen: false }));
        },
      });
    } catch (err: any) {
      console.error('AI Enhance failed:', err);
      setAiError(typeof err === 'string' ? err : err?.message || t.aiFailedError);
      setTimeout(() => setAiError(null), 5000);
    } finally {
      setAiLoadingId(null);
    }
  };

  // Section Toggle Helper
  const toggleSection = (key: keyof CVDocument['toggles']) => {
    onChange({
      ...cv,
      toggles: {
        ...cv.toggles,
        [key]: !cv.toggles[key],
      },
    });
  };

  // Personal Info update
  const updatePersonal = (fields: Partial<CVDocument['personal']>) => {
    onChange({
      ...cv,
      personal: { ...cv.personal, ...fields },
    });
  };

  // Dynamic Links
  const addLink = () => {
    const newLink: DynamicLink = {
      id: 'link-' + Date.now().toString(36),
      name: '',
      url: '',
      enabled: true,
    };
    updatePersonal({ links: [...cv.personal.links, newLink] });
  };

  const updateLink = (index: number, fields: Partial<DynamicLink>) => {
    const updated = [...cv.personal.links];
    updated[index] = { ...updated[index], ...fields };
    updatePersonal({ links: updated });
  };

  const removeLink = (index: number) => {
    updatePersonal({
      links: cv.personal.links.filter((_, i) => i !== index),
    });
  };

  // Experience Handlers
  const addExperience = () => {
    const newItem: ExperienceItem = {
      id: 'exp-' + Date.now().toString(36),
      company: '',
      position: '',
      location: '',
      startMonth: '',
      startYear: '',
      endMonth: '',
      endYear: '',
      isCurrent: false,
      responsibilities: [''],
    };
    onChange({
      ...cv,
      experience: [...cv.experience, newItem],
    });
  };

  const updateExperience = (index: number, fields: Partial<ExperienceItem>) => {
    const updated = [...cv.experience];
    updated[index] = { ...updated[index], ...fields };
    onChange({ ...cv, experience: updated });
  };

  const removeExperience = (index: number) => {
    onChange({
      ...cv,
      experience: cv.experience.filter((_, i) => i !== index),
    });
  };

  // Education Handlers
  const addEducation = () => {
    const newItem: EducationItem = {
      id: 'edu-' + Date.now().toString(36),
      institution: '',
      degree: '',
      major: '',
      location: '',
      startMonth: '',
      startYear: '',
      endMonth: '',
      endYear: '',
      isCurrent: false,
      gpa: '',
      description: '',
    };
    onChange({
      ...cv,
      education: [...cv.education, newItem],
    });
  };

  const updateEducation = (index: number, fields: Partial<EducationItem>) => {
    const updated = [...cv.education];
    updated[index] = { ...updated[index], ...fields };
    onChange({ ...cv, education: updated });
  };

  const removeEducation = (index: number) => {
    onChange({
      ...cv,
      education: cv.education.filter((_, i) => i !== index),
    });
  };

  // Project Handlers
  const addProject = () => {
    const newItem: ProjectItem = {
      id: 'proj-' + Date.now().toString(36),
      name: '',
      role: '',
      link: '',
      startMonth: '',
      startYear: '',
      endMonth: '',
      endYear: '',
      isCurrent: false,
      technologies: '',
      description: '',
      highlights: [],
    };
    onChange({
      ...cv,
      projects: [...cv.projects, newItem],
    });
  };

  const updateProject = (index: number, fields: Partial<ProjectItem>) => {
    const updated = [...cv.projects];
    updated[index] = { ...updated[index], ...fields };
    onChange({ ...cv, projects: updated });
  };

  const removeProject = (index: number) => {
    onChange({
      ...cv,
      projects: cv.projects.filter((_, i) => i !== index),
    });
  };

  // Skill Handlers
  const addSkillCategory = () => {
    const newCat: SkillCategory = {
      id: 'skill-' + Date.now().toString(36),
      name: '',
      items: '',
    };
    onChange({
      ...cv,
      skills: [...cv.skills, newCat],
    });
  };

  const updateSkillCategory = (index: number, fields: Partial<SkillCategory>) => {
    const updated = [...cv.skills];
    updated[index] = { ...updated[index], ...fields };
    onChange({ ...cv, skills: updated });
  };

  const removeSkillCategory = (index: number) => {
    onChange({
      ...cv,
      skills: cv.skills.filter((_, i) => i !== index),
    });
  };

  // Custom Sections Handlers
  const addCustomSection = () => {
    const newSec: CustomSection = {
      id: 'custom-' + Date.now().toString(36),
      title: 'Custom Section',
      enabled: true,
      items: [
        {
          id: 'item-' + Date.now().toString(36),
          title: '',
          subtitle: '',
          startMonth: '',
          startYear: '',
          endMonth: '',
          endYear: '',
          isCurrent: false,
          description: '',
          bullets: [],
        },
      ],
    };
    onChange({
      ...cv,
      customSections: [...cv.customSections, newSec],
    });
  };

  const updateCustomSection = (index: number, fields: Partial<CustomSection>) => {
    const updated = [...cv.customSections];
    updated[index] = { ...updated[index], ...fields };
    onChange({ ...cv, customSections: updated });
  };

  const removeCustomSection = (index: number) => {
    onChange({
      ...cv,
      customSections: cv.customSections.filter((_, i) => i !== index),
    });
  };

  return (
    <div className="flex-1 bg-white h-full min-h-0 flex flex-col overflow-hidden">
      {/* Scrollable Form Body */}
      <div className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-8 py-6 space-y-8">
        {/* Error notification banner if AI fails */}
        {aiError && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-center justify-between text-xs text-red-700 animate-in fade-in">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{aiError}</span>
            </div>
            <button
              onClick={() => setAiError(null)}
              className="p-1 hover:bg-red-100 rounded-lg"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* SECTION TOGGLE BAR */}
        <div className="p-4 bg-neutral-50/80 rounded-2xl border border-neutral-200/80 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              {t.manageSectionsTitle}
            </span>
            <span className="text-[11px] text-neutral-400">
              {t.manageSectionsDesc}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="p-2.5 bg-white rounded-xl border border-neutral-200/60 shadow-2xs">
              <Switch
                label={t.summaryTitle}
                checked={cv.toggles.summary}
                onChange={() => toggleSection('summary')}
              />
            </div>
            <div className="p-2.5 bg-white rounded-xl border border-neutral-200/60 shadow-2xs">
              <Switch
                label={t.experienceTitle}
                checked={cv.toggles.experience}
                onChange={() => toggleSection('experience')}
              />
            </div>
            <div className="p-2.5 bg-white rounded-xl border border-neutral-200/60 shadow-2xs">
              <Switch
                label={t.educationTitle}
                checked={cv.toggles.education}
                onChange={() => toggleSection('education')}
              />
            </div>
            <div className="p-2.5 bg-white rounded-xl border border-neutral-200/60 shadow-2xs">
              <Switch
                label={t.projectsTitle}
                checked={cv.toggles.projects}
                onChange={() => toggleSection('projects')}
              />
            </div>
            <div className="p-2.5 bg-white rounded-xl border border-neutral-200/60 shadow-2xs">
              <Switch
                label={t.skillsTitle}
                checked={cv.toggles.skills}
                onChange={() => toggleSection('skills')}
              />
            </div>
            <div className="p-2.5 bg-white rounded-xl border border-neutral-200/60 shadow-2xs">
              <Switch
                label={t.certificationsTitle}
                checked={cv.toggles.certifications}
                onChange={() => toggleSection('certifications')}
              />
            </div>
            <div className="p-2.5 bg-white rounded-xl border border-neutral-200/60 shadow-2xs">
              <Switch
                label={t.languagesTitle}
                checked={cv.toggles.languages}
                onChange={() => toggleSection('languages')}
              />
            </div>
          </div>
        </div>

        {/* 1. PERSONAL INFORMATION */}
        <section className="space-y-4 pt-2">
          <div className="border-b border-neutral-100 pb-2.5 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold tracking-tight text-neutral-900">
                {t.personalInfoTitle}
              </h2>
              <p className="text-[11px] text-neutral-400">{t.personalInfoDesc}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">
                {t.fullNameLabel}
              </label>
              <input
                type="text"
                value={cv.personal.fullName}
                onChange={(e) => updatePersonal({ fullName: e.target.value })}
                placeholder={t.fullNamePlaceholder}
                className="w-full text-xs p-2.5 bg-neutral-50/50 hover:bg-neutral-50 focus:bg-white border border-neutral-200 rounded-xl text-neutral-900 focus:outline-hidden focus:ring-1 focus:ring-neutral-400 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">
                {t.jobTitleLabel}
              </label>
              <input
                type="text"
                value={cv.personal.jobTitle}
                onChange={(e) => updatePersonal({ jobTitle: e.target.value })}
                placeholder={t.jobTitlePlaceholder}
                className="w-full text-xs p-2.5 bg-neutral-50/50 hover:bg-neutral-50 focus:bg-white border border-neutral-200 rounded-xl text-neutral-900 focus:outline-hidden focus:ring-1 focus:ring-neutral-400 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">
                {t.emailLabel}
              </label>
              <input
                type="email"
                value={cv.personal.email}
                onChange={(e) => updatePersonal({ email: e.target.value })}
                placeholder={t.emailPlaceholder}
                className="w-full text-xs p-2.5 bg-neutral-50/50 hover:bg-neutral-50 focus:bg-white border border-neutral-200 rounded-xl text-neutral-900 focus:outline-hidden focus:ring-1 focus:ring-neutral-400 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">
                {t.phoneLabel}
              </label>
              <input
                type="text"
                value={cv.personal.phone}
                onChange={(e) => updatePersonal({ phone: e.target.value })}
                placeholder={t.phonePlaceholder}
                className="w-full text-xs p-2.5 bg-neutral-50/50 hover:bg-neutral-50 focus:bg-white border border-neutral-200 rounded-xl text-neutral-900 focus:outline-hidden focus:ring-1 focus:ring-neutral-400 transition-colors"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-neutral-700 mb-1">
                {t.locationLabel}
              </label>
              <input
                type="text"
                value={cv.personal.location}
                onChange={(e) => updatePersonal({ location: e.target.value })}
                placeholder={t.locationPlaceholder}
                className="w-full text-xs p-2.5 bg-neutral-50/50 hover:bg-neutral-50 focus:bg-white border border-neutral-200 rounded-xl text-neutral-900 focus:outline-hidden focus:ring-1 focus:ring-neutral-400 transition-colors"
              />
            </div>
          </div>

          {/* DYNAMIC SOCIAL LINKS */}
          <div className="pt-2">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-medium text-neutral-700">
                {t.linksTitle}
              </label>
              <button
                type="button"
                onClick={addLink}
                className="text-xs font-medium text-neutral-900 hover:text-neutral-700 flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t.addLinkBtn}</span>
              </button>
            </div>

            {cv.personal.links.length === 0 ? (
              <p className="text-[11px] text-neutral-400 italic">
                {t.linkUrlPlaceholder}
              </p>
            ) : (
              <div className="space-y-2">
                {cv.personal.links.map((link, idx) => (
                  <div
                    key={link.id}
                    className="flex items-center gap-2 p-2 bg-neutral-50/70 rounded-xl border border-neutral-200/60"
                  >
                    <input
                      type="text"
                      value={link.name}
                      onChange={(e) => updateLink(idx, { name: e.target.value })}
                      placeholder={t.linkNamePlaceholder}
                      className="w-1/3 text-xs p-2 bg-white border border-neutral-200 rounded-lg text-neutral-900"
                    />
                    <input
                      type="text"
                      value={link.url}
                      onChange={(e) => updateLink(idx, { url: e.target.value })}
                      placeholder={t.linkUrlPlaceholder}
                      className="flex-1 text-xs p-2 bg-white border border-neutral-200 rounded-lg text-neutral-900"
                    />
                    <button
                      type="button"
                      onClick={() => removeLink(idx)}
                      className="p-1.5 text-neutral-400 hover:text-red-500 rounded-lg hover:bg-white"
                      title={t.removeItem}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 2. PROFESSIONAL SUMMARY */}
        {cv.toggles.summary && (
          <section className="space-y-3">
            <div className="border-b border-neutral-100 pb-2.5 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold tracking-tight text-neutral-900">
                  {t.summaryTitle}
                </h2>
                <p className="text-[11px] text-neutral-400">{t.summaryDesc}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleEnhance({
                    action: 'enhance-section',
                    text: cv.personal.summary,
                    id: 'summary',
                    title: `${t.aiModalTitle} - ${t.summaryTitle}`,
                    sectionType: 'Professional Summary',
                    onApply: (enhanced) => updatePersonal({ summary: enhanced }),
                  })
                }
                disabled={aiLoadingId === 'summary' || !cv.personal.summary.trim()}
                className="px-3 py-1.5 text-xs font-semibold text-neutral-800 hover:text-neutral-950 bg-neutral-100 hover:bg-neutral-200 rounded-xl border border-neutral-200/80 transition-all flex items-center gap-1.5 disabled:opacity-40 shadow-2xs"
                title={t.aiEnhanceBtn}
              >
                {aiLoadingId === 'summary' ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-neutral-800" />
                ) : (
                  <Sparkles className="w-3.5 h-3.5 text-neutral-800" />
                )}
                <span>{t.aiEnhanceBtn}</span>
              </button>
            </div>

            <textarea
              rows={4}
              value={cv.personal.summary}
              onChange={(e) => updatePersonal({ summary: e.target.value })}
              placeholder={t.summaryPlaceholder}
              className="w-full text-xs p-3 bg-neutral-50/50 hover:bg-neutral-50 focus:bg-white border border-neutral-200 rounded-xl text-neutral-900 focus:outline-hidden focus:ring-1 focus:ring-neutral-400 leading-relaxed transition-colors"
            />
          </section>
        )}

        {/* 3. WORK EXPERIENCE */}
        {cv.toggles.experience && (
          <section className="space-y-4">
            <div className="border-b border-neutral-100 pb-2.5 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold tracking-tight text-neutral-900">
                  {t.experienceTitle}
                </h2>
                <p className="text-[11px] text-neutral-400">{t.experienceDesc}</p>
              </div>
              <button
                type="button"
                onClick={addExperience}
                className="px-3 py-1.5 text-xs font-semibold text-white bg-neutral-900 hover:bg-neutral-800 rounded-lg shadow-xs flex items-center gap-1.5 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t.addPositionBtn}</span>
              </button>
            </div>

            {cv.experience.length === 0 ? (
              <p className="text-xs text-neutral-400 italic">
                {t.experienceDesc}
              </p>
            ) : (
              <div className="space-y-5">
                {cv.experience.map((exp, index) => (
                  <div
                    key={exp.id}
                    className="p-4 sm:p-5 rounded-2xl border border-neutral-200/80 bg-neutral-50/40 space-y-4 shadow-xs"
                  >
                    <div className="flex justify-between items-center pb-2 border-b border-neutral-200/60">
                      <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                        {t.experienceTitle} #{index + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeExperience(index)}
                        className="text-neutral-400 hover:text-red-500 p-1 rounded-md"
                        title={t.removeItem}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-medium text-neutral-700 mb-1">
                          {t.companyLabel}
                        </label>
                        <input
                          type="text"
                          value={exp.company}
                          onChange={(e) => updateExperience(index, { company: e.target.value })}
                          placeholder={t.companyPlaceholder}
                          className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-neutral-700 mb-1">
                          {t.positionLabel}
                        </label>
                        <input
                          type="text"
                          value={exp.position}
                          onChange={(e) => updateExperience(index, { position: e.target.value })}
                          placeholder={t.positionPlaceholder}
                          className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-900"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-medium text-neutral-700 mb-1">
                          {t.locationCityLabel}
                        </label>
                        <input
                          type="text"
                          value={exp.location}
                          onChange={(e) => updateExperience(index, { location: e.target.value })}
                          placeholder={t.locationCityPlaceholder}
                          className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-900"
                        />
                      </div>
                    </div>

                    {/* Month/Year Date Picker */}
                    <div className="pt-1">
                      <MonthYearPicker
                        startMonth={exp.startMonth}
                        startYear={exp.startYear}
                        endMonth={exp.endMonth}
                        endYear={exp.endYear}
                        isCurrent={exp.isCurrent}
                        onStartChange={(m, y) =>
                          updateExperience(index, { startMonth: m, startYear: y })
                        }
                        onEndChange={(m, y) =>
                          updateExperience(index, { endMonth: m, endYear: y })
                        }
                        onCurrentToggle={(curr) =>
                          updateExperience(index, {
                            isCurrent: curr,
                            endMonth: curr ? '' : exp.endMonth,
                            endYear: curr ? '' : exp.endYear,
                          })
                        }
                        currentLabel={t.currentWorkLabel}
                      />
                    </div>

                    {/* Bullet Points with Per-Line and All-Bullets AI Enhance */}
                    <div className="pt-2 border-t border-neutral-200/60 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-medium text-neutral-700">
                          {t.bulletPointsLabel}
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            const combined = exp.responsibilities.filter(Boolean).join('\n');
                            handleEnhance({
                              action: 'enhance-section',
                              text: combined,
                              id: `exp-sec-${exp.id}`,
                              title: `${t.aiModalTitle} - ${exp.company || 'Role'}`,
                              sectionType: 'Work Experience',
                              onApply: (enhanced) => {
                                const lines = enhanced
                                  .split('\n')
                                  .map((l) => l.replace(/^[-*•\d.]\s*/, '').trim())
                                  .filter(Boolean);
                                updateExperience(index, { responsibilities: lines.length > 0 ? lines : [enhanced] });
                              },
                            });
                          }}
                          disabled={aiLoadingId === `exp-sec-${exp.id}` || exp.responsibilities.every((r) => !r.trim())}
                          className="text-[11px] font-semibold text-neutral-800 hover:text-black flex items-center gap-1.5 px-2.5 py-1 bg-neutral-100 hover:bg-neutral-200 rounded-lg border border-neutral-200/60 transition-colors disabled:opacity-40"
                          title={t.aiEnhanceBtn}
                        >
                          {aiLoadingId === `exp-sec-${exp.id}` ? (
                            <Loader2 className="w-3 h-3 animate-spin text-neutral-800" />
                          ) : (
                            <Sparkles className="w-3 h-3 text-neutral-800" />
                          )}
                          <span>{t.aiEnhanceBtn}</span>
                        </button>
                      </div>

                      {exp.responsibilities.map((resp, bulletIdx) => (
                        <div key={bulletIdx} className="flex items-center gap-1.5">
                          <span className="text-neutral-300 text-xs">•</span>
                          <input
                            type="text"
                            value={resp}
                            onChange={(e) => {
                              const updated = [...exp.responsibilities];
                              updated[bulletIdx] = e.target.value;
                              updateExperience(index, { responsibilities: updated });
                            }}
                            placeholder={t.bulletPlaceholder}
                            className="flex-1 text-xs p-2 bg-white border border-neutral-200 rounded-lg text-neutral-900"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              handleEnhance({
                                action: 'enhance-line',
                                text: resp,
                                id: `exp-line-${exp.id}-${bulletIdx}`,
                                title: `${t.aiModalTitle} - ${exp.company || 'Experience'}`,
                                sectionType: 'Work Experience',
                                onApply: (enhanced) => {
                                  const updated = [...exp.responsibilities];
                                  updated[bulletIdx] = enhanced.replace(/^[-*•\d.]\s*/, '').trim();
                                  updateExperience(index, { responsibilities: updated });
                                },
                              })
                            }
                            disabled={!resp.trim() || aiLoadingId === `exp-line-${exp.id}-${bulletIdx}`}
                            className="p-1.5 text-neutral-500 hover:text-neutral-950 hover:bg-neutral-200/80 rounded-md transition-colors disabled:opacity-40"
                            title={t.aiEnhanceBtn}
                          >
                            {aiLoadingId === `exp-line-${exp.id}-${bulletIdx}` ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Sparkles className="w-3.5 h-3.5 text-neutral-800" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const updated = exp.responsibilities.filter((_, i) => i !== bulletIdx);
                              updateExperience(index, { responsibilities: updated });
                            }}
                            className="p-1.5 text-neutral-300 hover:text-red-500 rounded-md"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}

                      <button
                        type="button"
                        onClick={() =>
                          updateExperience(index, {
                            responsibilities: [...exp.responsibilities, ''],
                          })
                        }
                        className="text-xs text-neutral-600 hover:text-neutral-900 font-medium flex items-center gap-1 pt-1"
                      >
                        <Plus className="w-3 h-3" />
                        <span>{t.addBulletBtn}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* 4. EDUCATION */}
        {cv.toggles.education && (
          <section className="space-y-4">
            <div className="border-b border-neutral-100 pb-2.5 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold tracking-tight text-neutral-900">
                  {t.educationTitle}
                </h2>
                <p className="text-[11px] text-neutral-400">{t.educationDesc}</p>
              </div>
              <button
                type="button"
                onClick={addEducation}
                className="px-3 py-1.5 text-xs font-semibold text-white bg-neutral-900 hover:bg-neutral-800 rounded-lg shadow-xs flex items-center gap-1.5 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t.addEducationBtn}</span>
              </button>
            </div>

            {cv.education.length === 0 ? (
              <p className="text-xs text-neutral-400 italic">
                {t.educationDesc}
              </p>
            ) : (
              <div className="space-y-5">
                {cv.education.map((edu, index) => (
                  <div
                    key={edu.id}
                    className="p-4 sm:p-5 rounded-2xl border border-neutral-200/80 bg-neutral-50/40 space-y-4 shadow-xs"
                  >
                    <div className="flex justify-between items-center pb-2 border-b border-neutral-200/60">
                      <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                        {t.educationTitle} #{index + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeEducation(index)}
                        className="text-neutral-400 hover:text-red-500 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-medium text-neutral-700 mb-1">
                          {t.institutionLabel}
                        </label>
                        <input
                          type="text"
                          value={edu.institution}
                          onChange={(e) => updateEducation(index, { institution: e.target.value })}
                          placeholder={t.institutionPlaceholder}
                          className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-neutral-700 mb-1">
                          {t.degreeLabel}
                        </label>
                        <input
                          type="text"
                          value={edu.degree}
                          onChange={(e) => updateEducation(index, { degree: e.target.value })}
                          placeholder={t.degreePlaceholder}
                          className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-neutral-700 mb-1">
                          {t.fieldOfStudyLabel}
                        </label>
                        <input
                          type="text"
                          value={edu.major}
                          onChange={(e) => updateEducation(index, { major: e.target.value })}
                          placeholder={t.fieldOfStudyPlaceholder}
                          className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-neutral-700 mb-1">
                          {t.gpaLabel}
                        </label>
                        <input
                          type="text"
                          value={edu.gpa}
                          onChange={(e) => updateEducation(index, { gpa: e.target.value })}
                          placeholder={t.gpaPlaceholder}
                          className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-900"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-medium text-neutral-700 mb-1">
                          {t.locationCityLabel}
                        </label>
                        <input
                          type="text"
                          value={edu.location}
                          onChange={(e) => updateEducation(index, { location: e.target.value })}
                          placeholder={t.locationCityPlaceholder}
                          className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-900"
                        />
                      </div>
                    </div>

                    <MonthYearPicker
                      startMonth={edu.startMonth}
                      startYear={edu.startYear}
                      endMonth={edu.endMonth}
                      endYear={edu.endYear}
                      isCurrent={edu.isCurrent}
                      onStartChange={(m, y) =>
                        updateEducation(index, { startMonth: m, startYear: y })
                      }
                      onEndChange={(m, y) =>
                        updateEducation(index, { endMonth: m, endYear: y })
                      }
                      onCurrentToggle={(curr) =>
                        updateEducation(index, {
                          isCurrent: curr,
                          endMonth: curr ? '' : edu.endMonth,
                          endYear: curr ? '' : edu.endYear,
                        })
                      }
                      currentLabel={t.currentlyActive}
                    />

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs font-medium text-neutral-700">
                          {t.notesLabel}
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            handleEnhance({
                              action: 'enhance-line',
                              text: edu.description,
                              id: `edu-desc-${edu.id}`,
                              title: `${t.aiModalTitle} - ${edu.institution || 'Education'}`,
                              sectionType: 'Education',
                              onApply: (enhanced) => updateEducation(index, { description: enhanced }),
                            })
                          }
                          disabled={!edu.description.trim() || aiLoadingId === `edu-desc-${edu.id}`}
                          className="text-[11px] font-semibold text-neutral-700 hover:text-black flex items-center gap-1 disabled:opacity-40"
                          title={t.aiEnhanceBtn}
                        >
                          <Sparkles className="w-3 h-3 text-neutral-800" />
                          <span>{t.aiEnhanceBtn}</span>
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        value={edu.description}
                        onChange={(e) => updateEducation(index, { description: e.target.value })}
                        placeholder={t.notesPlaceholder}
                        className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-900"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* 5. PROJECTS */}
        {cv.toggles.projects && (
          <section className="space-y-4">
            <div className="border-b border-neutral-100 pb-2.5 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold tracking-tight text-neutral-900">
                  {t.projectsTitle}
                </h2>
                <p className="text-[11px] text-neutral-400">{t.projectsDesc}</p>
              </div>
              <button
                type="button"
                onClick={addProject}
                className="px-3 py-1.5 text-xs font-semibold text-white bg-neutral-900 hover:bg-neutral-800 rounded-lg shadow-xs flex items-center gap-1.5 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t.addProjectBtn}</span>
              </button>
            </div>

            {cv.projects.length === 0 ? (
              <p className="text-xs text-neutral-400 italic">
                {t.projectsDesc}
              </p>
            ) : (
              <div className="space-y-5">
                {cv.projects.map((proj, index) => (
                  <div
                    key={proj.id}
                    className="p-4 sm:p-5 rounded-2xl border border-neutral-200/80 bg-neutral-50/40 space-y-4 shadow-xs"
                  >
                    <div className="flex justify-between items-center pb-2 border-b border-neutral-200/60">
                      <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                        {t.projectsTitle} #{index + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeProject(index)}
                        className="text-neutral-400 hover:text-red-500 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-medium text-neutral-700 mb-1">
                          {t.projectTitleLabel}
                        </label>
                        <input
                          type="text"
                          value={proj.name}
                          onChange={(e) => updateProject(index, { name: e.target.value })}
                          placeholder={t.projectTitlePlaceholder}
                          className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-neutral-700 mb-1">
                          {t.projectRoleLabel}
                        </label>
                        <input
                          type="text"
                          value={proj.role}
                          onChange={(e) => updateProject(index, { role: e.target.value })}
                          placeholder={t.projectRolePlaceholder}
                          className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-900"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-medium text-neutral-700 mb-1">
                          {t.projectLinkLabel}
                        </label>
                        <input
                          type="text"
                          value={proj.link}
                          onChange={(e) => updateProject(index, { link: e.target.value })}
                          placeholder={t.projectLinkPlaceholder}
                          className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-900"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-medium text-neutral-700 mb-1">
                          {t.technologiesLabel}
                        </label>
                        <input
                          type="text"
                          value={proj.technologies}
                          onChange={(e) => updateProject(index, { technologies: e.target.value })}
                          placeholder={t.technologiesPlaceholder}
                          className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-900"
                        />
                      </div>
                    </div>

                    <MonthYearPicker
                      startMonth={proj.startMonth}
                      startYear={proj.startYear}
                      endMonth={proj.endMonth}
                      endYear={proj.endYear}
                      isCurrent={proj.isCurrent}
                      onStartChange={(m, y) =>
                        updateProject(index, { startMonth: m, startYear: y })
                      }
                      onEndChange={(m, y) =>
                        updateProject(index, { endMonth: m, endYear: y })
                      }
                      onCurrentToggle={(curr) =>
                        updateProject(index, {
                          isCurrent: curr,
                          endMonth: curr ? '' : proj.endMonth,
                          endYear: curr ? '' : proj.endYear,
                        })
                      }
                      currentLabel={t.currentlyActive}
                    />

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs font-medium text-neutral-700">
                          {t.projectDescLabel}
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            handleEnhance({
                              action: 'enhance-line',
                              text: proj.description,
                              id: `proj-desc-${proj.id}`,
                              title: `${t.aiModalTitle} - ${proj.name || 'Project'}`,
                              sectionType: 'Projects',
                              onApply: (enhanced) => updateProject(index, { description: enhanced }),
                            })
                          }
                          disabled={!proj.description.trim() || aiLoadingId === `proj-desc-${proj.id}`}
                          className="text-[11px] font-semibold text-neutral-700 hover:text-black flex items-center gap-1 disabled:opacity-40"
                          title={t.aiEnhanceBtn}
                        >
                          <Sparkles className="w-3 h-3 text-neutral-800" />
                          <span>{t.aiEnhanceBtn}</span>
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        value={proj.description}
                        onChange={(e) => updateProject(index, { description: e.target.value })}
                        placeholder={t.projectDescPlaceholder}
                        className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-900"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* 6. SKILLS */}
        {cv.toggles.skills && (
          <section className="space-y-4">
            <div className="border-b border-neutral-100 pb-2.5 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold tracking-tight text-neutral-900">
                  {t.skillsTitle}
                </h2>
                <p className="text-[11px] text-neutral-400">{t.skillsDesc}</p>
              </div>
              <button
                type="button"
                onClick={addSkillCategory}
                className="px-3 py-1.5 text-xs font-semibold text-white bg-neutral-900 hover:bg-neutral-800 rounded-lg shadow-xs flex items-center gap-1.5 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t.addSkillCategoryBtn}</span>
              </button>
            </div>

            {cv.skills.length === 0 ? (
              <p className="text-xs text-neutral-400 italic">
                {t.skillsDesc}
              </p>
            ) : (
              <div className="space-y-3">
                {cv.skills.map((cat, index) => (
                  <div
                    key={cat.id}
                    className="p-3 bg-neutral-50/70 border border-neutral-200/60 rounded-xl flex items-center gap-2 sm:gap-3"
                  >
                    <input
                      type="text"
                      value={cat.name}
                      onChange={(e) => updateSkillCategory(index, { name: e.target.value })}
                      placeholder={t.categoryNamePlaceholder}
                      className="w-1/3 text-xs p-2 bg-white border border-neutral-200 rounded-lg text-neutral-900 font-medium"
                    />
                    <input
                      type="text"
                      value={cat.items}
                      onChange={(e) => updateSkillCategory(index, { items: e.target.value })}
                      placeholder={t.skillItemsPlaceholder}
                      className="flex-1 text-xs p-2 bg-white border border-neutral-200 rounded-lg text-neutral-900"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        handleEnhance({
                          action: 'enhance-line',
                          text: cat.items,
                          id: `skill-cat-${cat.id}`,
                          title: `${t.aiModalTitle} - ${cat.name || 'Skills'}`,
                          sectionType: 'Technical Skills',
                          onApply: (enhanced) => updateSkillCategory(index, { items: enhanced.replace(/\.$/, '') }),
                        })
                      }
                      disabled={!cat.items.trim() || aiLoadingId === `skill-cat-${cat.id}`}
                      className="p-2 text-neutral-500 hover:text-neutral-900 hover:bg-white rounded-lg transition-colors disabled:opacity-40"
                      title={t.aiEnhanceBtn}
                    >
                      <Sparkles className="w-3.5 h-3.5 text-neutral-800" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeSkillCategory(index)}
                      className="p-1.5 text-neutral-400 hover:text-red-500 rounded-lg"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* CUSTOM SECTIONS */}
        <div className="pt-2">
          <button
            type="button"
            onClick={addCustomSection}
            className="w-full py-3 border border-dashed border-neutral-300 hover:border-neutral-900 rounded-2xl text-xs font-medium text-neutral-600 hover:text-neutral-900 bg-neutral-50/50 hover:bg-neutral-100/50 transition-colors flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>{t.addCustomSectionBtn}</span>
          </button>
        </div>

        {cv.customSections.map((sec, secIdx) => (
          <section key={sec.id} className="p-5 border border-neutral-200 rounded-2xl bg-white space-y-4 shadow-xs">
            <div className="flex items-center justify-between pb-2 border-b border-neutral-100">
              <input
                type="text"
                value={sec.title}
                onChange={(e) => updateCustomSection(secIdx, { title: e.target.value })}
                placeholder={t.sectionTitlePlaceholder}
                className="text-sm font-semibold text-neutral-900 bg-transparent border-b border-neutral-200 pb-0.5 focus:border-neutral-900 focus:outline-hidden"
              />
              <button
                type="button"
                onClick={() => removeCustomSection(secIdx)}
                className="text-neutral-400 hover:text-red-500 p-1"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {sec.items.map((item, itemIdx) => (
              <div key={item.id} className="space-y-3 p-3 bg-neutral-50 rounded-xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => {
                      const updatedItems = [...sec.items];
                      updatedItems[itemIdx] = { ...item, title: e.target.value };
                      updateCustomSection(secIdx, { items: updatedItems });
                    }}
                    placeholder={t.itemTitlePlaceholder}
                    className="text-xs p-2 bg-white border border-neutral-200 rounded-lg text-neutral-900"
                  />
                  <input
                    type="text"
                    value={item.subtitle}
                    onChange={(e) => {
                      const updatedItems = [...sec.items];
                      updatedItems[itemIdx] = { ...item, subtitle: e.target.value };
                      updateCustomSection(secIdx, { items: updatedItems });
                    }}
                    placeholder={t.itemSubtitlePlaceholder}
                    className="text-xs p-2 bg-white border border-neutral-200 rounded-lg text-neutral-900"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] text-neutral-500 font-medium">{t.projectDescLabel}</span>
                    <button
                      type="button"
                      onClick={() =>
                        handleEnhance({
                          action: 'enhance-line',
                          text: item.description,
                          id: `custom-desc-${item.id}`,
                          title: `${t.aiModalTitle} - ${sec.title || 'Custom'}`,
                          sectionType: sec.title || 'Custom Section',
                          onApply: (enhanced) => {
                            const updatedItems = [...sec.items];
                            updatedItems[itemIdx] = { ...item, description: enhanced };
                            updateCustomSection(secIdx, { items: updatedItems });
                          },
                        })
                      }
                      disabled={!item.description.trim() || aiLoadingId === `custom-desc-${item.id}`}
                      className="text-[11px] font-semibold text-neutral-700 hover:text-black flex items-center gap-1 disabled:opacity-40"
                      title={t.aiEnhanceBtn}
                    >
                      <Sparkles className="w-3 h-3 text-neutral-800" />
                      <span>{t.aiEnhanceBtn}</span>
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={item.description}
                    onChange={(e) => {
                      const updatedItems = [...sec.items];
                      updatedItems[itemIdx] = { ...item, description: e.target.value };
                      updateCustomSection(secIdx, { items: updatedItems });
                    }}
                    placeholder={t.itemDescPlaceholder}
                    className="w-full text-xs p-2 bg-white border border-neutral-200 rounded-lg text-neutral-900"
                  />
                </div>
              </div>
            ))}
          </section>
        ))}
      </div>

      {/* AI Review Modal */}
      <AiReviewModal
        isOpen={reviewState.isOpen}
        title={reviewState.title}
        originalText={reviewState.original}
        enhancedText={reviewState.enhanced}
        onApply={reviewState.onApply}
        onCancel={() => setReviewState((prev) => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
}
