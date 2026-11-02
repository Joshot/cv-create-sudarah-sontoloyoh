'use client';

import React, { useState } from 'react';
import {
  CVData,
  ExperienceItem,
  EducationItem,
  ProjectItem,
  SkillCategory,
  CertificationItem,
  LanguageItem,
  SectionToggles,
} from '@/lib/types';
import { Plus, Trash2, Sparkles, Loader2, Check } from 'lucide-react';

interface FormEditorProps {
  cv: CVData;
  onChange: (updated: CVData) => void;
}

export function FormEditor({ cv, onChange }: FormEditorProps) {
  const [aiLoadingKey, setAiLoadingKey] = useState<string | null>(null);

  // Helper to toggle sections
  const handleToggle = (key: keyof SectionToggles) => {
    onChange({
      ...cv,
      toggles: {
        ...cv.toggles,
        [key]: !cv.toggles[key],
      },
    });
  };

  // Helper for AI Enhancement
  const handleAiEnhance = async (
    action: string,
    text: string,
    key: string,
    onSuccess: (result: string) => void,
    jobTitle?: string
  ) => {
    if (!text.trim()) return;
    try {
      setAiLoadingKey(key);
      const res = await fetch('/api/gemini/enhance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          text,
          jobTitle: jobTitle || cv.personal.jobTitle,
        }),
      });
      const data = await res.json();
      if (data.result) {
        onSuccess(data.result);
      }
    } catch (err) {
      console.error('AI Error:', err);
    } finally {
      setAiLoadingKey(null);
    }
  };

  // Personal Info update
  const updatePersonal = (fields: Partial<CVData['personal']>) => {
    onChange({
      ...cv,
      personal: { ...cv.personal, ...fields },
    });
  };

  // Experience handlers
  const addExperience = () => {
    const newItem: ExperienceItem = {
      id: 'exp-' + Date.now(),
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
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

  // Education handlers
  const addEducation = () => {
    const newItem: EducationItem = {
      id: 'edu-' + Date.now(),
      institution: '',
      degree: '',
      major: '',
      location: '',
      startDate: '',
      endDate: '',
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

  // Project handlers
  const addProject = () => {
    const newItem: ProjectItem = {
      id: 'proj-' + Date.now(),
      name: '',
      link: '',
      role: '',
      startDate: '',
      endDate: '',
      description: '',
      technologies: '',
      highlights: [''],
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

  // Skill category handlers
  const updateSkillCategory = (index: number, items: string) => {
    const updated = [...cv.skills];
    updated[index] = { ...updated[index], items };
    onChange({ ...cv, skills: updated });
  };

  const addSkillCategory = () => {
    const newCat: SkillCategory = {
      id: 'sk-' + Date.now(),
      name: 'Kategori Lain',
      items: '',
    };
    onChange({ ...cv, skills: [...cv.skills, newCat] });
  };

  const removeSkillCategory = (index: number) => {
    onChange({
      ...cv,
      skills: cv.skills.filter((_, i) => i !== index),
    });
  };

  return (
    <div className="flex-1 bg-white p-4 sm:p-6 lg:p-8 overflow-y-auto no-print">
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Section Toggles Panel */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
            Pilihan Bagian CV (Tombol ON / OFF)
          </h3>
          <p className="text-xs text-slate-500 mb-3">
            Aktifkan atau nonaktifkan bagian dokumen sesuai kebutuhan Anda.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(
              [
                { key: 'summary', label: 'Ringkasan' },
                { key: 'experience', label: 'Pengalaman' },
                { key: 'education', label: 'Pendidikan' },
                { key: 'projects', label: 'Proyek' },
                { key: 'skills', label: 'Keahlian' },
                { key: 'certifications', label: 'Sertifikasi' },
                { key: 'languages', label: 'Bahasa' },
              ] as const
            ).map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => handleToggle(item.key)}
                className={`py-1.5 px-2.5 rounded-lg text-xs font-semibold flex items-center justify-between border transition-all ${
                  cv.toggles[item.key]
                    ? 'bg-slate-900 text-white border-slate-900 shadow-2xs'
                    : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300'
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`text-[10px] px-1 rounded ${
                    cv.toggles[item.key] ? 'bg-slate-700 text-white' : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {cv.toggles[item.key] ? 'ON' : 'OFF'}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* 1. DATA PRIBADI */}
        <section className="space-y-4">
          <div className="border-b border-slate-200 pb-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              Informasi Pribadi & Kontak
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nama Lengkap
              </label>
              <input
                type="text"
                value={cv.personal.fullName}
                onChange={(e) => updatePersonal({ fullName: e.target.value })}
                placeholder="Contoh: Joshua Hotama"
                className="w-full text-xs p-2 border border-slate-300 rounded-md text-slate-900 focus:outline-hidden focus:border-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Profesi / Jabatan
              </label>
              <input
                type="text"
                value={cv.personal.jobTitle}
                onChange={(e) => updatePersonal({ jobTitle: e.target.value })}
                placeholder="Contoh: Software Developer"
                className="w-full text-xs p-2 border border-slate-300 rounded-md text-slate-900 focus:outline-hidden focus:border-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={cv.personal.email}
                onChange={(e) => updatePersonal({ email: e.target.value })}
                placeholder="Contoh: joshua@example.com"
                className="w-full text-xs p-2 border border-slate-300 rounded-md text-slate-900 focus:outline-hidden focus:border-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nomor Telepon
              </label>
              <input
                type="text"
                value={cv.personal.phone}
                onChange={(e) => updatePersonal({ phone: e.target.value })}
                placeholder="Contoh: +62 812 3456 7890"
                className="w-full text-xs p-2 border border-slate-300 rounded-md text-slate-900 focus:outline-hidden focus:border-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Kota / Lokasi
              </label>
              <input
                type="text"
                value={cv.personal.location}
                onChange={(e) => updatePersonal({ location: e.target.value })}
                placeholder="Contoh: Tangerang, Indonesia"
                className="w-full text-xs p-2 border border-slate-300 rounded-md text-slate-900 focus:outline-hidden focus:border-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                LinkedIn (Opsional)
              </label>
              <input
                type="text"
                value={cv.personal.linkedin}
                onChange={(e) => updatePersonal({ linkedin: e.target.value })}
                placeholder="linkedin.com/in/username"
                className="w-full text-xs p-2 border border-slate-300 rounded-md text-slate-900 focus:outline-hidden focus:border-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Website / Portofolio (Opsional)
              </label>
              <input
                type="text"
                value={cv.personal.website}
                onChange={(e) => updatePersonal({ website: e.target.value })}
                placeholder="namadomain.com"
                className="w-full text-xs p-2 border border-slate-300 rounded-md text-slate-900 focus:outline-hidden focus:border-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                GitHub (Opsional)
              </label>
              <input
                type="text"
                value={cv.personal.github}
                onChange={(e) => updatePersonal({ github: e.target.value })}
                placeholder="github.com/username"
                className="w-full text-xs p-2 border border-slate-300 rounded-md text-slate-900 focus:outline-hidden focus:border-slate-900"
              />
            </div>
          </div>
        </section>

        {/* 2. RINGKASAN PROFIL */}
        {cv.toggles.summary && (
          <section className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                Ringkasan Profesional
              </h2>
              <button
                type="button"
                onClick={() =>
                  handleAiEnhance(
                    'improve-summary',
                    cv.personal.summary,
                    'summary',
                    (result) => updatePersonal({ summary: result })
                  )
                }
                disabled={aiLoadingKey === 'summary' || !cv.personal.summary}
                className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-800 rounded border border-slate-200 transition-colors disabled:opacity-40"
              >
                {aiLoadingKey === 'summary' ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                )}
                <span>Bagusin kata-kata pakai AI</span>
              </button>
            </div>

            <textarea
              rows={4}
              value={cv.personal.summary}
              onChange={(e) => updatePersonal({ summary: e.target.value })}
              placeholder="Tulis ringkasan profil keahlian Anda (bisa bahasa Indonesia atau Inggris)..."
              className="w-full text-xs p-3 border border-slate-300 rounded-md text-slate-900 focus:outline-hidden focus:border-slate-900 leading-relaxed"
            />
          </section>
        )}

        {/* 3. PENGALAMAN KERJA */}
        {cv.toggles.experience && (
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                Pengalaman Kerja
              </h2>
              <button
                type="button"
                onClick={addExperience}
                className="flex items-center gap-1 px-3 py-1 bg-slate-900 hover:bg-slate-800 text-white rounded text-xs font-semibold"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Pekerjaan</span>
              </button>
            </div>

            {cv.experience.length === 0 ? (
              <p className="text-xs text-slate-400 italic">
                Belum ada pengalaman kerja ditambahkan. Klik tombol di atas untuk menambah.
              </p>
            ) : (
              <div className="space-y-4">
                {cv.experience.map((exp, index) => (
                  <div
                    key={exp.id}
                    className="p-4 border border-slate-200 rounded-lg bg-slate-50/50 space-y-3"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-700">
                        Pekerjaan #{index + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeExperience(index)}
                        className="text-slate-400 hover:text-red-600 p-1"
                        title="Hapus pekerjaan"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Nama Perusahaan
                        </label>
                        <input
                          type="text"
                          value={exp.company}
                          onChange={(e) => updateExperience(index, { company: e.target.value })}
                          placeholder="Contoh: PT. Eagle Indo Pharma"
                          className="w-full text-xs p-2 border border-slate-300 rounded bg-white text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Posisi / Jabatan
                        </label>
                        <input
                          type="text"
                          value={exp.position}
                          onChange={(e) => updateExperience(index, { position: e.target.value })}
                          placeholder="Contoh: Software Developer"
                          className="w-full text-xs p-2 border border-slate-300 rounded bg-white text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Lokasi (Kota)
                        </label>
                        <input
                          type="text"
                          value={exp.location}
                          onChange={(e) => updateExperience(index, { location: e.target.value })}
                          placeholder="Contoh: Tangerang"
                          className="w-full text-xs p-2 border border-slate-300 rounded bg-white text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Periode Tanggal
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={exp.startDate}
                            onChange={(e) => updateExperience(index, { startDate: e.target.value })}
                            placeholder="Mulai (Nov 2025)"
                            className="w-1/2 text-xs p-2 border border-slate-300 rounded bg-white text-slate-900"
                          />
                          <input
                            type="text"
                            disabled={exp.isCurrent}
                            value={exp.isCurrent ? 'Now' : exp.endDate}
                            onChange={(e) => updateExperience(index, { endDate: e.target.value })}
                            placeholder="Selesai (Now)"
                            className="w-1/2 text-xs p-2 border border-slate-300 rounded bg-white text-slate-900 disabled:bg-slate-100"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id={`curr-${exp.id}`}
                        checked={exp.isCurrent}
                        onChange={(e) =>
                          updateExperience(index, {
                            isCurrent: e.target.checked,
                            endDate: e.target.checked ? 'Now' : '',
                          })
                        }
                        className="rounded border-slate-300"
                      />
                      <label htmlFor={`curr-${exp.id}`} className="text-xs text-slate-600">
                        Masih bekerja di posisi ini saat ini
                      </label>
                    </div>

                    {/* Bullet Points */}
                    <div className="space-y-2 pt-2 border-t border-slate-200">
                      <div className="flex justify-between items-center">
                        <label className="text-xs font-semibold text-slate-700">
                          Tanggung Jawab & Pencapaian
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            handleAiEnhance(
                              'suggest-bullets',
                              exp.position,
                              `exp-suggest-${exp.id}`,
                              (bullets) => {
                                const lines = bullets
                                  .split('\n')
                                  .map((l) => l.replace(/^[-*•]\s*/, '').trim())
                                  .filter(Boolean);
                                updateExperience(index, {
                                  responsibilities: [...exp.responsibilities, ...lines],
                                });
                              },
                              exp.position
                            )
                          }
                          disabled={aiLoadingKey === `exp-suggest-${exp.id}` || !exp.position}
                          className="text-[11px] text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1 disabled:opacity-40"
                        >
                          <Sparkles className="w-3 h-3" />
                          <span>Saran Poin dari AI</span>
                        </button>
                      </div>

                      {exp.responsibilities.map((resp, bulletIdx) => (
                        <div key={bulletIdx} className="flex items-center gap-2">
                          <span className="text-slate-400 text-xs">•</span>
                          <input
                            type="text"
                            value={resp}
                            onChange={(e) => {
                              const updatedBullets = [...exp.responsibilities];
                              updatedBullets[bulletIdx] = e.target.value;
                              updateExperience(index, { responsibilities: updatedBullets });
                            }}
                            placeholder="Contoh: Mengembangkan sistem manajemen stok menggunakan Next.js"
                            className="flex-1 text-xs p-2 border border-slate-300 rounded bg-white text-slate-900"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              handleAiEnhance(
                                'improve-text',
                                resp,
                                `exp-bullet-${exp.id}-${bulletIdx}`,
                                (result) => {
                                  const updatedBullets = [...exp.responsibilities];
                                  updatedBullets[bulletIdx] = result;
                                  updateExperience(index, { responsibilities: updatedBullets });
                                }
                              )
                            }
                            disabled={!resp.trim() || aiLoadingKey === `exp-bullet-${exp.id}-${bulletIdx}`}
                            className="p-1.5 text-slate-500 hover:text-blue-600"
                            title="Bagusin kalimat ini pakai AI"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const updatedBullets = exp.responsibilities.filter((_, i) => i !== bulletIdx);
                              updateExperience(index, { responsibilities: updatedBullets });
                            }}
                            className="p-1.5 text-slate-400 hover:text-red-600"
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
                        className="text-xs text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1 mt-1"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Tambah Poin</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* 4. PENDIDIKAN */}
        {cv.toggles.education && (
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                Pendidikan
              </h2>
              <button
                type="button"
                onClick={addEducation}
                className="flex items-center gap-1 px-3 py-1 bg-slate-900 hover:bg-slate-800 text-white rounded text-xs font-semibold"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Pendidikan</span>
              </button>
            </div>

            {cv.education.length === 0 ? (
              <p className="text-xs text-slate-400 italic">
                Belum ada data pendidikan. Klik tombol di atas untuk menambah.
              </p>
            ) : (
              <div className="space-y-4">
                {cv.education.map((edu, index) => (
                  <div
                    key={edu.id}
                    className="p-4 border border-slate-200 rounded-lg bg-slate-50/50 space-y-3"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-700">
                        Pendidikan #{index + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeEducation(index)}
                        className="text-slate-400 hover:text-red-600 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Nama Institusi / Universitas / Sekolah
                        </label>
                        <input
                          type="text"
                          value={edu.institution}
                          onChange={(e) => updateEducation(index, { institution: e.target.value })}
                          placeholder="Contoh: Multimedia Nusantara University"
                          className="w-full text-xs p-2 border border-slate-300 rounded bg-white text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Gelar & Jurusan
                        </label>
                        <input
                          type="text"
                          value={edu.degree}
                          onChange={(e) => updateEducation(index, { degree: e.target.value })}
                          placeholder="Contoh: Bachelor of Information Technology"
                          className="w-full text-xs p-2 border border-slate-300 rounded bg-white text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Lokasi (Kota)
                        </label>
                        <input
                          type="text"
                          value={edu.location}
                          onChange={(e) => updateEducation(index, { location: e.target.value })}
                          placeholder="Contoh: Tangerang"
                          className="w-full text-xs p-2 border border-slate-300 rounded bg-white text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Periode Tahun
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={edu.startDate}
                            onChange={(e) => updateEducation(index, { startDate: e.target.value })}
                            placeholder="Mulai (2021)"
                            className="w-1/2 text-xs p-2 border border-slate-300 rounded bg-white text-slate-900"
                          />
                          <input
                            type="text"
                            value={edu.endDate}
                            onChange={(e) => updateEducation(index, { endDate: e.target.value })}
                            placeholder="Lulus (2025)"
                            className="w-1/2 text-xs p-2 border border-slate-300 rounded bg-white text-slate-900"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          IPK / Nilai (Opsional)
                        </label>
                        <input
                          type="text"
                          value={edu.gpa}
                          onChange={(e) => updateEducation(index, { gpa: e.target.value })}
                          placeholder="Contoh: 3.59/4.00"
                          className="w-full text-xs p-2 border border-slate-300 rounded bg-white text-slate-900"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Keterangan Tambahan / Prestasi (Opsional)
                      </label>
                      <textarea
                        rows={2}
                        value={edu.description}
                        onChange={(e) => updateEducation(index, { description: e.target.value })}
                        placeholder="Mata kuliah relevan, pencapaian, dll..."
                        className="w-full text-xs p-2 border border-slate-300 rounded bg-white text-slate-900"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* 5. PROYEK */}
        {cv.toggles.projects && (
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                Pengalaman Proyek
              </h2>
              <button
                type="button"
                onClick={addProject}
                className="flex items-center gap-1 px-3 py-1 bg-slate-900 hover:bg-slate-800 text-white rounded text-xs font-semibold"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Proyek</span>
              </button>
            </div>

            {cv.projects.length === 0 ? (
              <p className="text-xs text-slate-400 italic">
                Belum ada proyek ditambahkan.
              </p>
            ) : (
              <div className="space-y-4">
                {cv.projects.map((proj, index) => (
                  <div
                    key={proj.id}
                    className="p-4 border border-slate-200 rounded-lg bg-slate-50/50 space-y-3"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-700">
                        Proyek #{index + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeProject(index)}
                        className="text-slate-400 hover:text-red-600 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Nama Proyek
                        </label>
                        <input
                          type="text"
                          value={proj.name}
                          onChange={(e) => updateProject(index, { name: e.target.value })}
                          placeholder="Contoh: Elearning-Ku Website"
                          className="w-full text-xs p-2 border border-slate-300 rounded bg-white text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Peran / Posisi
                        </label>
                        <input
                          type="text"
                          value={proj.role}
                          onChange={(e) => updateProject(index, { role: e.target.value })}
                          placeholder="Contoh: Software Developer"
                          className="w-full text-xs p-2 border border-slate-300 rounded bg-white text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Link / URL Proyek (Opsional)
                        </label>
                        <input
                          type="text"
                          value={proj.link}
                          onChange={(e) => updateProject(index, { link: e.target.value })}
                          placeholder="Contoh: elearningku.online"
                          className="w-full text-xs p-2 border border-slate-300 rounded bg-white text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Periode Tanggal
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={proj.startDate}
                            onChange={(e) => updateProject(index, { startDate: e.target.value })}
                            placeholder="Mulai (Feb 2025)"
                            className="w-1/2 text-xs p-2 border border-slate-300 rounded bg-white text-slate-900"
                          />
                          <input
                            type="text"
                            value={proj.endDate}
                            onChange={(e) => updateProject(index, { endDate: e.target.value })}
                            placeholder="Selesai (Jul 2025)"
                            className="w-1/2 text-xs p-2 border border-slate-300 rounded bg-white text-slate-900"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Teknologi yang Digunakan
                      </label>
                      <input
                        type="text"
                        value={proj.technologies}
                        onChange={(e) => updateProject(index, { technologies: e.target.value })}
                        placeholder="Contoh: Next.js, Node.js, PostgreSQL, Tailwind CSS"
                        className="w-full text-xs p-2 border border-slate-300 rounded bg-white text-slate-900"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="text-xs font-semibold text-slate-700">
                          Deskripsi Proyek
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            handleAiEnhance(
                              'improve-text',
                              proj.description,
                              `proj-desc-${proj.id}`,
                              (result) => updateProject(index, { description: result })
                            )
                          }
                          disabled={!proj.description.trim() || aiLoadingKey === `proj-desc-${proj.id}`}
                          className="text-[11px] text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1"
                        >
                          <Sparkles className="w-3 h-3" />
                          <span>Bagusin pakai AI</span>
                        </button>
                      </div>
                      <textarea
                        rows={3}
                        value={proj.description}
                        onChange={(e) => updateProject(index, { description: e.target.value })}
                        placeholder="Jelaskan sistem yang dibangun, algoritma, atau fitur utama..."
                        className="w-full text-xs p-2 border border-slate-300 rounded bg-white text-slate-900"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* 6. SKILL */}
        {cv.toggles.skills && (
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                Keahlian / Skill
              </h2>
              <button
                type="button"
                onClick={addSkillCategory}
                className="flex items-center gap-1 px-3 py-1 bg-slate-900 hover:bg-slate-800 text-white rounded text-xs font-semibold"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Kategori</span>
              </button>
            </div>

            <div className="space-y-3">
              {cv.skills.map((sk, index) => (
                <div key={sk.id} className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-700 w-28 shrink-0">
                    {sk.name}:
                  </span>
                  <input
                    type="text"
                    value={sk.items}
                    onChange={(e) => updateSkillCategory(index, e.target.value)}
                    placeholder="Contoh: HTML, CSS, JavaScript, React, Next.js..."
                    className="flex-1 text-xs p-2 border border-slate-300 rounded text-slate-900"
                  />
                  {index >= 4 && (
                    <button
                      type="button"
                      onClick={() => removeSkillCategory(index)}
                      className="text-slate-400 hover:text-red-600 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
