'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { createAndSaveCV } from '@/lib/storage';
import { FileText, ArrowRight, ArrowLeft } from 'lucide-react';

export default function CreateCVPage() {
  const router = useRouter();
  const [docName, setDocName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName.trim()) return;

    setIsSubmitting(true);
    const newDoc = createAndSaveCV(docName.trim());
    router.push(`/cv/${newDoc.id}/edit`);
  };

  return (
    <div className="min-h-screen bg-neutral-50/70 font-sans text-neutral-900 flex flex-col justify-center items-center p-4 sm:p-6">
      {/* Top back navigation */}
      <div className="w-full max-w-md mb-4">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-neutral-900 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Dashboard</span>
        </Link>
      </div>

      {/* Creation Card */}
      <div className="bg-white border border-neutral-200/80 rounded-3xl shadow-xl p-6 sm:p-8 max-w-md w-full space-y-6">
        <div className="space-y-1.5 text-center">
          <Image
            src="/assets/aistudio/sudarah_logo_square.png"
            alt="CV Sudarah Sontoloyoh"
            width={64}
            height={64}
            className="w-16 h-16 rounded-full object-cover mx-auto mb-3 shadow-xs border border-neutral-200/60"
            referrerPolicy="no-referrer"
          />
          <h1 className="text-xl font-semibold tracking-tight text-neutral-950">
            Create New CV Document
          </h1>
          <p className="text-xs text-neutral-500 leading-relaxed max-w-xs mx-auto">
            Give your document a title to organize it on your dashboard. You will start with a fresh, empty workspace.
          </p>
        </div>

        <form onSubmit={handleCreate} className="space-y-4 pt-1">
          <div>
            <label className="block text-xs font-semibold text-neutral-800 mb-1.5">
              CV Document Name
            </label>
            <input
              type="text"
              value={docName}
              onChange={(e) => setDocName(e.target.value)}
              placeholder="e.g. Senior Financial Analyst 2026"
              className="w-full text-xs p-3 bg-neutral-50/70 hover:bg-neutral-50 focus:bg-white border border-neutral-200 rounded-xl text-neutral-900 focus:outline-hidden focus:ring-1 focus:ring-neutral-400 transition-colors"
              autoFocus
              required
            />
            <span className="text-[11px] text-neutral-400 mt-1 block">
              You can rename this document at any time.
            </span>
          </div>

          <div className="pt-2 flex items-center justify-between gap-3">
            <Link
              href="/dashboard"
              className="px-4 py-2.5 text-xs font-medium text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-xl transition-colors"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={!docName.trim() || isSubmitting}
              className="px-5 py-2.5 text-xs font-semibold text-white bg-neutral-900 hover:bg-neutral-800 disabled:opacity-40 rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
            >
              <span>{isSubmitting ? 'Creating...' : 'Create & Open Editor'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
