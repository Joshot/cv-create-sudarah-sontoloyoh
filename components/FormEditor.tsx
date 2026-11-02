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
        throw new Error(data.error || 'Failed to enhance with AI. Please try again.');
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
      console.error('Enhance failed:', err);
      setAiError(typeof err === 'string' ? err : err?.message || 'AI Enhancement failed. Please try again.');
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
    onChange({ ...cv, experience: [newItem, ...cv.experience] });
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
    onChange({ ...cv, education: [newItem, ...cv.education] });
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

  // Projects Handlers
  const addProject = () => {
    const newItem: ProjectItem = {
      id: 'proj-' + Date.now().toString(36),
      name: '',
      link: '',
      role: '',
      startMonth: '',
      startYear: '',
      endMonth: '',
      endYear: '',
      isCurrent: false,
      description: '',
      technologies: '',
      highlights: [''],
    };
    onChange({ ...cv, projects: [newItem, ...cv.projects] });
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

  // Skills Handlers
  const addSkillCategory = () => {
    const newCategory: SkillCategory = {
      id: 'sk-' + Date.now().toString(36),
      name: 'Category Name',
      items: '',
    };
    onChange({ ...cv, skills: [...cv.skills, newCategory] });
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

  // Custom Sections
  const addCustomSection = () => {
    const newSection: CustomSection = {
      id: 'custom-' + Date.now().toString(36),
      title: 'Additional Section',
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
    onChange({ ...cv, customSections: [...cv.customSections, newSection] });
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
    <div
      className="flex-1 min-h-0 h-full bg-white p-4 sm:p-6 lg:p-8 overflow-y-auto no-print font-sans touch-pan-y overscroll-contain pb-28"
      style={{ WebkitOverflowScrolling: 'touch' }}
    >
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Error Notification Banner */}
        {aiError && (
          <div className="p-3.5 bg-red-50 border border-red-200 text-red-800 rounded-2xl text-xs flex items-center justify-between shadow-xs animate-in fade-in">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{aiError}</span>
            </div>
            <button
              type="button"
              onClick={() => setAiError(null)}
              className="text-red-400 hover:text-red-700 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Apple-style Section Management Control Center */}
        <div className="bg-neutral-50/80 border border-neutral-200/80 rounded-2xl p-4 sm:p-5 shadow-xs">
          <div className="flex items-center gap-2 mb-2">
            <Layers className="w-4 h-4 text-neutral-600" />
            <h3 className="text-xs font-semibold text-neutral-900 uppercase tracking-wider">
              Section Visibility
            </h3>
          </div>
          <p className="text-xs text-neutral-500 mb-4">
            Toggle sections to show or hide them from your final document.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="p-2.5 bg-white rounded-xl border border-neutral-200/60 shadow-2xs">
              <Switch
                label="Professional Summary"
                checked={cv.toggles.summary}
                onChange={() => toggleSection('summary')}
              />
            </div>
            <div className="p-2.5 bg-white rounded-xl border border-neutral-200/60 shadow-2xs">
              <Switch
                label="Work Experience"
                checked={cv.toggles.experience}
                onChange={() => toggleSection('experience')}
              />
            </div>
            <div className="p-2.5 bg-white rounded-xl border border-neutral-200/60 shadow-2xs">
              <Switch
                label="Education"
                checked={cv.toggles.education}
                onChange={() => toggleSection('education')}
              />
            </div>
            <div className="p-2.5 bg-white rounded-xl border border-neutral-200/60 shadow-2xs">
              <Switch
                label="Projects"
                checked={cv.toggles.projects}
                onChange={() => toggleSection('projects')}
              />
            </div>
            <div className="p-2.5 bg-white rounded-xl border border-neutral-200/60 shadow-2xs">
              <Switch
                label="Skills"
                checked={cv.toggles.skills}
                onChange={() => toggleSection('skills')}
              />
            </div>
            <div className="p-2.5 bg-white rounded-xl border border-neutral-200/60 shadow-2xs">
              <Switch
                label="Certifications"
                checked={cv.toggles.certifications}
                onChange={() => toggleSection('certifications')}
              />
            </div>
            <div className="p-2.5 bg-white rounded-xl border border-neutral-200/60 shadow-2xs">
              <Switch
                label="Languages"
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
                Personal Information
              </h2>
              <p className="text-[11px] text-neutral-400">Your core contact information</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={cv.personal.fullName}
                onChange={(e) => updatePersonal({ fullName: e.target.value })}
                placeholder="e.g. Alex Morgan"
                className="w-full text-xs p-2.5 bg-neutral-50/50 hover:bg-neutral-50 focus:bg-white border border-neutral-200 rounded-xl text-neutral-900 focus:outline-hidden focus:ring-1 focus:ring-neutral-400 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">
                Job Title / Profession
              </label>
              <input
                type="text"
                value={cv.personal.jobTitle}
                onChange={(e) => updatePersonal({ jobTitle: e.target.value })}
                placeholder="e.g. Financial Analyst"
                className="w-full text-xs p-2.5 bg-neutral-50/50 hover:bg-neutral-50 focus:bg-white border border-neutral-200 rounded-xl text-neutral-900 focus:outline-hidden focus:ring-1 focus:ring-neutral-400 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={cv.personal.email}
                onChange={(e) => updatePersonal({ email: e.target.value })}
                placeholder="e.g. alex.morgan@example.com"
                className="w-full text-xs p-2.5 bg-neutral-50/50 hover:bg-neutral-50 focus:bg-white border border-neutral-200 rounded-xl text-neutral-900 focus:outline-hidden focus:ring-1 focus:ring-neutral-400 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">
                Phone Number
              </label>
              <input
                type="text"
                value={cv.personal.phone}
                onChange={(e) => updatePersonal({ phone: e.target.value })}
                placeholder="e.g. +1 555-019-2834"
                className="w-full text-xs p-2.5 bg-neutral-50/50 hover:bg-neutral-50 focus:bg-white border border-neutral-200 rounded-xl text-neutral-900 focus:outline-hidden focus:ring-1 focus:ring-neutral-400 transition-colors"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-neutral-700 mb-1">
                Location (City, Country)
              </label>
              <input
                type="text"
                value={cv.personal.location}
                onChange={(e) => updatePersonal({ location: e.target.value })}
                placeholder="e.g. New York, NY or Jakarta, Indonesia"
                className="w-full text-xs p-2.5 bg-neutral-50/50 hover:bg-neutral-50 focus:bg-white border border-neutral-200 rounded-xl text-neutral-900 focus:outline-hidden focus:ring-1 focus:ring-neutral-400 transition-colors"
              />
            </div>
          </div>

          {/* DYNAMIC SOCIAL LINKS */}
          <div className="pt-2">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-medium text-neutral-700">
                Online Profiles & Links
              </label>
              <button
                type="button"
                onClick={addLink}
                className="text-xs font-medium text-neutral-900 hover:text-neutral-700 flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Link</span>
              </button>
            </div>

            {cv.personal.links.length === 0 ? (
              <p className="text-[11px] text-neutral-400 italic">
                No links added. Click &quot;Add Link&quot; to include LinkedIn, Portfolio, GitHub, Behance, or any website.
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
                      placeholder="Platform (e.g. LinkedIn, Portfolio)"
                      className="w-1/3 text-xs p-2 bg-white border border-neutral-200 rounded-lg text-neutral-900"
                    />
                    <input
                      type="text"
                      value={link.url}
                      onChange={(e) => updateLink(idx, { url: e.target.value })}
                      placeholder="URL (e.g. linkedin.com/in/username)"
                      className="flex-1 text-xs p-2 bg-white border border-neutral-200 rounded-lg text-neutral-900"
                    />
                    <button
                      type="button"
                      onClick={() => removeLink(idx)}
                      className="p-1.5 text-neutral-400 hover:text-red-500 rounded-lg hover:bg-white"
                      title="Remove link"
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
                  Professional Summary
                </h2>
                <p className="text-[11px] text-neutral-400">A concise executive overview of your background</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleEnhance({
                    action: 'enhance-section',
                    text: cv.personal.summary,
                    id: 'summary',
                    title: 'Enhance Professional Summary (English)',
                    sectionType: 'Professional Summary',
                    onApply: (enhanced) => updatePersonal({ summary: enhanced }),
                  })
                }
                disabled={aiLoadingId === 'summary' || !cv.personal.summary.trim()}
                className="px-3 py-1.5 text-xs font-semibold text-neutral-800 hover:text-neutral-950 bg-neutral-100 hover:bg-neutral-200 rounded-xl border border-neutral-200/80 transition-all flex items-center gap-1.5 disabled:opacity-40 shadow-2xs"
              >
                {aiLoadingId === 'summary' ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                )}
                <span>Auto-Translate & Enhance with AI</span>
              </button>
            </div>

            <textarea
              rows={4}
              value={cv.personal.summary}
              onChange={(e) => updatePersonal({ summary: e.target.value })}
              placeholder="Highlight your key achievements, years of experience, and primary strengths in Indonesian or English..."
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
                  Work Experience
                </h2>
                <p className="text-[11px] text-neutral-400">Employment history and positions held</p>
              </div>
              <button
                type="button"
                onClick={addExperience}
                className="px-3 py-1.5 text-xs font-semibold text-white bg-neutral-900 hover:bg-neutral-800 rounded-lg shadow-xs flex items-center gap-1.5 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Position</span>
              </button>
            </div>

            {cv.experience.length === 0 ? (
              <p className="text-xs text-neutral-400 italic">
                No work experience added. Click &quot;Add Position&quot; to add your career history.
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
                        Position #{index + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeExperience(index)}
                        className="text-neutral-400 hover:text-red-500 p-1 rounded-md"
                        title="Delete position"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-medium text-neutral-700 mb-1">
                          Company / Organization
                        </label>
                        <input
                          type="text"
                          value={exp.company}
                          onChange={(e) => updateExperience(index, { company: e.target.value })}
                          placeholder="e.g. Acme Corporation"
                          className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-neutral-700 mb-1">
                          Job Title / Role
                        </label>
                        <input
                          type="text"
                          value={exp.position}
                          onChange={(e) => updateExperience(index, { position: e.target.value })}
                          placeholder="e.g. Lead Project Manager"
                          className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-900"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-medium text-neutral-700 mb-1">
                          Location (City, Country)
                        </label>
                        <input
                          type="text"
                          value={exp.location}
                          onChange={(e) => updateExperience(index, { location: e.target.value })}
                          placeholder="e.g. London, UK or Remote"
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
                        currentLabel="I currently work in this role"
                      />
                    </div>

                    {/* Bullet Points with Per-Line and All-Bullets AI */}
                    <div className="pt-2 border-t border-neutral-200/60 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-medium text-neutral-700">
                          Responsibilities & Key Achievements
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            const combined = exp.responsibilities.filter(Boolean).join('\n');
                            handleEnhance({
                              action: 'enhance-section',
                              text: combined,
                              id: `exp-sec-${exp.id}`,
                              title: `Enhance & Translate Role at ${exp.company || 'Company'}`,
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
                          title="Translate and elevate all bullet points in this role"
                        >
                          {aiLoadingId === `exp-sec-${exp.id}` ? (
                            <Loader2 className="w-3 h-3 animate-spin text-neutral-800" />
                          ) : (
                            <Sparkles className="w-3 h-3 text-amber-500" />
                          )}
                          <span>Auto-Translate All Points</span>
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
                            placeholder="Tulis dalam Bahasa Indonesia atau English..."
                            className="flex-1 text-xs p-2 bg-white border border-neutral-200 rounded-lg text-neutral-900"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              handleEnhance({
                                action: 'enhance-line',
                                text: resp,
                                id: `exp-line-${exp.id}-${bulletIdx}`,
                                title: 'Enhance Bullet Point (English CV)',
                                onApply: (enhanced) => {
                                  const updated = [...exp.responsibilities];
                                  updated[bulletIdx] = enhanced.replace(/^[-*•\d.]\s*/, '').trim();
                                  updateExperience(index, { responsibilities: updated });
                                },
                              })
                            }
                            disabled={!resp.trim() || aiLoadingId === `exp-line-${exp.id}-${bulletIdx}`}
                            className="p-1.5 text-neutral-500 hover:text-neutral-950 hover:bg-neutral-200/80 rounded-md transition-colors disabled:opacity-40"
                            title="Auto-translate and polish this line into professional English CV statement"
                          >
                            {aiLoadingId === `exp-line-${exp.id}-${bulletIdx}` ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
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
                        <span>Add Bullet Point</span>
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
                  Education
                </h2>
                <p className="text-[11px] text-neutral-400">Degrees, certifications, and academic background</p>
              </div>
              <button
                type="button"
                onClick={addEducation}
                className="px-3 py-1.5 text-xs font-semibold text-white bg-neutral-900 hover:bg-neutral-800 rounded-lg shadow-xs flex items-center gap-1.5 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Education</span>
              </button>
            </div>

            {cv.education.length === 0 ? (
              <p className="text-xs text-neutral-400 italic">
                No education records added. Click &quot;Add Education&quot; to get started.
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
                        Education #{index + 1}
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
                          Institution / University / School
                        </label>
                        <input
                          type="text"
                          value={edu.institution}
                          onChange={(e) => updateEducation(index, { institution: e.target.value })}
                          placeholder="e.g. Oxford University or Universitas Indonesia"
                          className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-neutral-700 mb-1">
                          Degree / Qualification
                        </label>
                        <input
                          type="text"
                          value={edu.degree}
                          onChange={(e) => updateEducation(index, { degree: e.target.value })}
                          placeholder="e.g. Bachelor of Science"
                          className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-neutral-700 mb-1">
                          Major / Field of Study
                        </label>
                        <input
                          type="text"
                          value={edu.major}
                          onChange={(e) => updateEducation(index, { major: e.target.value })}
                          placeholder="e.g. Accounting & Finance"
                          className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-neutral-700 mb-1">
                          GPA / Grade (Optional)
                        </label>
                        <input
                          type="text"
                          value={edu.gpa}
                          onChange={(e) => updateEducation(index, { gpa: e.target.value })}
                          placeholder="e.g. 3.8 / 4.0 or Honors"
                          className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-900"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-medium text-neutral-700 mb-1">
                          Location (City, Country)
                        </label>
                        <input
                          type="text"
                          value={edu.location}
                          onChange={(e) => updateEducation(index, { location: e.target.value })}
                          placeholder="e.g. Boston, MA or Jakarta, Indonesia"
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
                      currentLabel="Currently studying here"
                    />

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs font-medium text-neutral-700">
                          Coursework or Honors (Optional)
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            handleEnhance({
                              action: 'enhance-line',
                              text: edu.description,
                              id: `edu-desc-${edu.id}`,
                              title: 'Enhance Education Details (English)',
                              onApply: (enhanced) => updateEducation(index, { description: enhanced }),
                            })
                          }
                          disabled={!edu.description.trim() || aiLoadingId === `edu-desc-${edu.id}`}
                          className="text-[11px] font-semibold text-neutral-700 hover:text-black flex items-center gap-1 disabled:opacity-40"
                        >
                          <Sparkles className="w-3 h-3 text-amber-500" />
                          <span>Translate & Enhance</span>
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        value={edu.description}
                        onChange={(e) => updateEducation(index, { description: e.target.value })}
                        placeholder="Relevant coursework, awards, honors..."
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
                  Projects
                </h2>
                <p className="text-[11px] text-neutral-400">Initiatives, portfolios, and key casework</p>
              </div>
              <button
                type="button"
                onClick={addProject}
                className="px-3 py-1.5 text-xs font-semibold text-white bg-neutral-900 hover:bg-neutral-800 rounded-lg shadow-xs flex items-center gap-1.5 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Project</span>
              </button>
            </div>

            {cv.projects.length === 0 ? (
              <p className="text-xs text-neutral-400 italic">
                No projects added. Click &quot;Add Project&quot; to highlight your initiatives.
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
                        Project #{index + 1}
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
                          Project Name
                        </label>
                        <input
                          type="text"
                          value={proj.name}
                          onChange={(e) => updateProject(index, { name: e.target.value })}
                          placeholder="e.g. Audit Automation Workflow"
                          className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-neutral-700 mb-1">
                          Your Role / Position
                        </label>
                        <input
                          type="text"
                          value={proj.role}
                          onChange={(e) => updateProject(index, { role: e.target.value })}
                          placeholder="e.g. Lead Analyst"
                          className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-900"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-medium text-neutral-700 mb-1">
                          Project URL or Reference Link (Optional)
                        </label>
                        <input
                          type="text"
                          value={proj.link}
                          onChange={(e) => updateProject(index, { link: e.target.value })}
                          placeholder="e.g. projectdemo.com"
                          className="w-full text-xs p-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-900"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-medium text-neutral-700 mb-1">
                          Tools / Technologies / Methodologies
                        </label>
                        <input
                          type="text"
                          value={proj.technologies}
                          onChange={(e) => updateProject(index, { technologies: e.target.value })}
                          placeholder="e.g. SAP ERP, Excel Modeling, SQL, Power BI"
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
                      currentLabel="Ongoing project"
                    />

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs font-medium text-neutral-700">
                          Description
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            handleEnhance({
                              action: 'enhance-line',
                              text: proj.description,
                              id: `proj-desc-${proj.id}`,
                              title: 'Enhance Project Description (English)',
                              onApply: (enhanced) => updateProject(index, { description: enhanced }),
                            })
                          }
                          disabled={!proj.description.trim() || aiLoadingId === `proj-desc-${proj.id}`}
                          className="text-[11px] font-semibold text-neutral-700 hover:text-black flex items-center gap-1 disabled:opacity-40"
                        >
                          <Sparkles className="w-3 h-3 text-amber-500" />
                          <span>Translate & Enhance</span>
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        value={proj.description}
                        onChange={(e) => updateProject(index, { description: e.target.value })}
                        placeholder="Explain project objectives, leadership, and deliverables..."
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
                  Skills & Competencies
                </h2>
                <p className="text-[11px] text-neutral-400">Categorized abilities, tools, and technical areas</p>
              </div>
              <button
                type="button"
                onClick={addSkillCategory}
                className="px-3 py-1.5 text-xs font-semibold text-white bg-neutral-900 hover:bg-neutral-800 rounded-lg shadow-xs flex items-center gap-1.5 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Category</span>
              </button>
            </div>

            {cv.skills.length === 0 ? (
              <p className="text-xs text-neutral-400 italic">
                No skill categories added. Click &quot;Add Category&quot; to list your competencies.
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
                      placeholder="Category (e.g. Core Skills)"
                      className="w-1/3 text-xs p-2 bg-white border border-neutral-200 rounded-lg text-neutral-900 font-medium"
                    />
                    <input
                      type="text"
                      value={cat.items}
                      onChange={(e) => updateSkillCategory(index, { items: e.target.value })}
                      placeholder="Items (e.g. Financial Reporting, Tax Planning, GAAP, Excel)"
                      className="flex-1 text-xs p-2 bg-white border border-neutral-200 rounded-lg text-neutral-900"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        handleEnhance({
                          action: 'enhance-line',
                          text: cat.items,
                          id: `skill-cat-${cat.id}`,
                          title: `Elevate Skills in ${cat.name || 'Category'}`,
                          onApply: (enhanced) => updateSkillCategory(index, { items: enhanced.replace(/\.$/, '') }),
                        })
                      }
                      disabled={!cat.items.trim() || aiLoadingId === `skill-cat-${cat.id}`}
                      className="p-2 text-neutral-500 hover:text-neutral-900 hover:bg-white rounded-lg transition-colors disabled:opacity-40"
                      title="Translate and polish skills list into professional English terminology"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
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
            <span>Add Custom Section (e.g. Publications, Volunteer, Leadership)</span>
          </button>
        </div>

        {cv.customSections.map((sec, secIdx) => (
          <section key={sec.id} className="p-5 border border-neutral-200 rounded-2xl bg-white space-y-4 shadow-xs">
            <div className="flex items-center justify-between pb-2 border-b border-neutral-100">
              <input
                type="text"
                value={sec.title}
                onChange={(e) => updateCustomSection(secIdx, { title: e.target.value })}
                placeholder="Section Title"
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
                    placeholder="Item / Role / Title"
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
                    placeholder="Organization / Subtitle"
                    className="text-xs p-2 bg-white border border-neutral-200 rounded-lg text-neutral-900"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] text-neutral-500 font-medium">Description</span>
                    <button
                      type="button"
                      onClick={() =>
                        handleEnhance({
                          action: 'enhance-line',
                          text: item.description,
                          id: `custom-desc-${item.id}`,
                          title: 'Enhance Custom Item (English)',
                          onApply: (enhanced) => {
                            const updatedItems = [...sec.items];
                            updatedItems[itemIdx] = { ...item, description: enhanced };
                            updateCustomSection(secIdx, { items: updatedItems });
                          },
                        })
                      }
                      disabled={!item.description.trim() || aiLoadingId === `custom-desc-${item.id}`}
                      className="text-[11px] font-semibold text-neutral-700 hover:text-black flex items-center gap-1 disabled:opacity-40"
                    >
                      <Sparkles className="w-3 h-3 text-amber-500" />
                      <span>Translate & Enhance</span>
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
                    placeholder="Details, achievements, or summary..."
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
