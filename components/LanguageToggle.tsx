'use client';

import React from 'react';
import { useI18n } from '@/lib/i18n';

export function LanguageToggle({ className = '' }: { className?: string }) {
  const { lang, setLang } = useI18n();

  return (
    <div
      className={`flex items-center bg-neutral-100 p-0.5 rounded-lg border border-neutral-200/80 text-[11px] font-semibold shrink-0 ${className}`}
      role="group"
      aria-label="Language selector"
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`px-2 py-0.5 rounded transition-all ${
          lang === 'en'
            ? 'bg-white text-neutral-900 shadow-2xs font-bold'
            : 'text-neutral-500 hover:text-neutral-900'
        }`}
        title="English (Default)"
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('id')}
        className={`px-2 py-0.5 rounded transition-all ${
          lang === 'id'
            ? 'bg-white text-neutral-900 shadow-2xs font-bold'
            : 'text-neutral-500 hover:text-neutral-900'
        }`}
        title="Bahasa Indonesia"
      >
        ID
      </button>
    </div>
  );
}
