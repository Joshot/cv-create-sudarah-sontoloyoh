'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { CVDocument } from '@/lib/types';
import { getAllCVs, duplicateCV, renameCV, deleteCV } from '@/lib/storage';
import { useI18n } from '@/lib/i18n';
import { LanguageToggle } from '@/components/LanguageToggle';
import {
  FileText,
  Plus,
  Copy,
  Pencil,
  Trash2,
  Calendar,
  MoreVertical,
  ArrowRight,
  Activity,
} from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const { t } = useI18n();
  const [documents, setDocuments] = useState<CVDocument[]>(() => {
    return getAllCVs();
  });
  const [isLoaded, setIsLoaded] = useState(true);

  // Rename modal state
  const [renameState, setRenameState] = useState<{ id: string; name: string } | null>(null);

  // Delete confirmation state
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  // Active dropdown id
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  useEffect(() => {
    loadDocs();
  }, []);

  const loadDocs = () => {
    const list = getAllCVs();
    setDocuments(list);
  };

  const handleDuplicate = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    duplicateCV(id);
    loadDocs();
    setActiveMenuId(null);
  };

  const handleSaveRename = (e: React.FormEvent) => {
    e.preventDefault();
    if (!renameState || !renameState.name.trim()) return;
    renameCV(renameState.id, renameState.name.trim());
    setRenameState(null);
    loadDocs();
  };

  const handleConfirmDelete = () => {
    if (!deleteTargetId) return;
    deleteCV(deleteTargetId);
    setDeleteTargetId(null);
    loadDocs();
    setActiveMenuId(null);
  };

  const formatDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return 'Recently';
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50/60 font-sans text-neutral-900 flex flex-col">
      {/* Apple-style Minimal Navigation */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-neutral-200/80 px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Image
            src="/assets/aistudio/sudarah_logo_square.png"
            alt="CV Sudarah Sontoloyoh"
            width={36}
            height={36}
            className="w-9 h-9 rounded-full object-cover shadow-xs border border-neutral-200/60"
            referrerPolicy="no-referrer"
          />
          <span className="text-sm font-semibold tracking-tight text-neutral-900">
            {t.brandName}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/admin/dev"
            title="Admin & Developer Console"
            className="p-2 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors flex items-center gap-1.5 text-xs font-mono"
          >
            <Activity className="w-3.5 h-3.5 text-cyan-600" />
            <span className="hidden sm:inline">Admin/Dev</span>
          </Link>
          <LanguageToggle />
          <Link
            href="/create"
            className="px-3.5 py-1.5 text-xs font-semibold text-white bg-neutral-900 hover:bg-neutral-800 rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t.createNewCv}</span>
          </Link>
        </div>
      </header>

      {/* Main Dashboard Workspace */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-8 space-y-6">
        {/* Welcome Section */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-neutral-200/60">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-950">
              {t.documentsTitle}
            </h1>
            <p className="text-xs text-neutral-500 mt-1">
              {t.documentsDesc}
            </p>
          </div>

          <div className="text-xs text-neutral-500 font-medium">
            {documents.length} {documents.length === 1 ? t.docCountSingle : t.docCountPlural}
          </div>
        </div>

        {/* Content Area */}
        {!isLoaded ? (
          <div className="py-20 text-center text-xs text-neutral-400">{t.loadingDocs}</div>
        ) : documents.length === 0 ? (
          /* Empty State */
          <div className="py-20 flex flex-col items-center justify-center text-center p-8 bg-white border border-neutral-200/80 rounded-2xl shadow-xs max-w-lg mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-neutral-100 flex items-center justify-center text-neutral-400 mb-4">
              <FileText className="w-7 h-7 stroke-[1.5]" />
            </div>
            <h2 className="text-base font-semibold text-neutral-900 mb-1.5">
              {t.noDocsTitle}
            </h2>
            <p className="text-xs text-neutral-500 max-w-sm leading-relaxed mb-6">
              {t.noDocsDesc}
            </p>
            <Link
              href="/create"
              className="px-4 py-2.5 text-xs font-semibold text-white bg-neutral-900 hover:bg-neutral-800 rounded-xl shadow-xs transition-colors flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>{t.createNewCv}</span>
            </Link>
          </div>
        ) : (
          /* Documents Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {documents.map((doc) => (
              <div
                key={doc.id}
                onClick={() => router.push(`/cv/${doc.id}/edit`)}
                className="group relative bg-white border border-neutral-200/80 hover:border-neutral-400 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="w-9 h-9 rounded-xl bg-neutral-100 text-neutral-800 flex items-center justify-center group-hover:bg-neutral-900 group-hover:text-white transition-colors">
                      <FileText className="w-4 h-4" />
                    </div>

                    {/* Actions Menu Trigger */}
                    <div className="relative">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveMenuId(activeMenuId === doc.id ? null : doc.id);
                        }}
                        className="p-1.5 text-neutral-400 hover:text-neutral-900 rounded-lg hover:bg-neutral-100 transition-colors"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>

                      {/* Dropdown Menu */}
                      {activeMenuId === doc.id && (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="absolute right-0 mt-1 w-36 bg-white rounded-xl shadow-xl border border-neutral-200 py-1 z-30 animate-in fade-in zoom-in-95 duration-100"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              router.push(`/cv/${doc.id}/edit`);
                              setActiveMenuId(null);
                            }}
                            className="w-full text-left px-3 py-1.5 text-xs text-neutral-700 hover:bg-neutral-100 flex items-center gap-2"
                          >
                            <Pencil className="w-3.5 h-3.5 text-neutral-500" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              setRenameState({ id: doc.id, name: doc.title });
                              setActiveMenuId(null);
                            }}
                            className="w-full text-left px-3 py-1.5 text-xs text-neutral-700 hover:bg-neutral-100 flex items-center gap-2"
                          >
                            <Pencil className="w-3.5 h-3.5 text-neutral-500" />
                            <span>{t.rename}</span>
                          </button>
                          <button
                            type="button"
                            onClick={(e) => handleDuplicate(doc.id, e)}
                            className="w-full text-left px-3 py-1.5 text-xs text-neutral-700 hover:bg-neutral-100 flex items-center gap-2"
                          >
                            <Copy className="w-3.5 h-3.5 text-neutral-500" />
                            <span>{t.duplicate}</span>
                          </button>
                          <div className="h-px bg-neutral-100 my-1" />
                          <button
                            type="button"
                            onClick={() => {
                              setDeleteTargetId(doc.id);
                              setActiveMenuId(null);
                            }}
                            className="w-full text-left px-3 py-1.5 text-xs text-red-600 hover:bg-red-50 flex items-center gap-2"
                          >
                            <Trash2 className="w-3.5 h-3.5 text-red-500" />
                            <span>{t.delete}</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <h3 className="text-sm font-semibold text-neutral-900 group-hover:text-black line-clamp-1">
                    {doc.title || t.untitledCv}
                  </h3>
                  <p className="text-[11px] text-neutral-500 line-clamp-1 mt-0.5">
                    {doc.personal.fullName || 'Blank Document'}
                    {doc.personal.jobTitle ? ` • ${doc.personal.jobTitle}` : ''}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-neutral-100 flex items-center justify-between text-[11px] text-neutral-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{formatDate(doc.updatedAt)}</span>
                  </span>
                  <span className="text-neutral-700 group-hover:translate-x-0.5 transition-transform font-medium flex items-center gap-0.5">
                    Open <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Rename Modal */}
      {renameState && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-xl border border-neutral-200 max-w-sm w-full p-5 space-y-4">
            <h3 className="text-sm font-semibold text-neutral-900">{t.rename} CV</h3>
            <form onSubmit={handleSaveRename} className="space-y-3">
              <input
                type="text"
                value={renameState.name}
                onChange={(e) => setRenameState({ ...renameState, name: e.target.value })}
                placeholder={t.enterNewName}
                className="w-full text-xs p-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-neutral-900 focus:outline-hidden focus:ring-1 focus:ring-neutral-400"
                autoFocus
              />
              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setRenameState(null)}
                  className="px-3 py-1.5 text-xs font-medium text-neutral-600 hover:bg-neutral-100 rounded-lg"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="px-3 py-1.5 text-xs font-semibold text-white bg-neutral-900 hover:bg-neutral-800 rounded-lg"
                >
                  {t.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTargetId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-xl border border-neutral-200 max-w-sm w-full p-5 space-y-3">
            <h3 className="text-sm font-semibold text-neutral-900">{t.confirmDeleteTitle}</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              {t.confirmDeleteDesc}
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTargetId(null)}
                className="px-3 py-1.5 text-xs font-medium text-neutral-600 hover:bg-neutral-100 rounded-lg"
              >
                {t.cancel}
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-3 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg"
              >
                {t.delete}
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Footer */}
      <footer className="mt-auto border-t border-neutral-200/80 py-6 px-4 bg-white/50 backdrop-blur-xs">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-3">
          <div>CV Sudarah Sontoloyoh • ATS-Ready Professional Platform</div>
          <div className="flex items-center gap-4">
            <Link
              href="/admin/dev"
              className="text-neutral-600 hover:text-neutral-900 font-mono text-[11px] flex items-center gap-1.5 transition-colors"
            >
              <Activity className="w-3.5 h-3.5 text-cyan-600" />
              <span>Admin / Dev Console & PDF Hub</span>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
