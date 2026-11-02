'use client';

import React from 'react';
import { Sparkles, Check, X, ArrowRight, Globe } from 'lucide-react';

interface AiReviewModalProps {
  isOpen: boolean;
  title?: string;
  originalText: string;
  enhancedText: string;
  onApply: () => void;
  onCancel: () => void;
}

export function AiReviewModal({
  isOpen,
  title = 'AI Professional English Enhancement',
  originalText,
  enhancedText,
  onApply,
  onCancel,
}: AiReviewModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-900/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl border border-neutral-200/80 max-w-xl w-full overflow-hidden flex flex-col max-h-[88vh]">
        {/* Modal Header */}
        <div className="px-5 py-4 border-b border-neutral-100 flex items-center justify-between shrink-0 bg-neutral-50/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-neutral-900 text-white flex items-center justify-center shadow-xs">
              <Sparkles className="w-4 h-4 text-amber-300" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-neutral-900 flex items-center gap-2">
                <span>{title}</span>
                <span className="inline-flex items-center gap-1 text-[10px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full">
                  <Globe className="w-2.5 h-2.5" />
                  Auto-Translated to English
                </span>
              </h3>
              <p className="text-[11px] text-neutral-500 flex items-center gap-1.5 mt-0.5">
                <span>Powered by Gemini Flash 3.8 and Joshua Ganteng</span>
                <span>•</span>
                <span>Executive CV Standards</span>
              </p>
            </div>
          </div>
          <button
            onClick={onCancel}
            className="p-1.5 text-neutral-400 hover:text-neutral-700 rounded-lg hover:bg-neutral-100 transition-colors"
            title="Cancel"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body: Comparison */}
        <div className="p-5 overflow-y-auto space-y-4">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
                Original Draft (Input)
              </span>
            </div>
            <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-200/80 text-xs text-neutral-600 leading-relaxed font-sans whitespace-pre-wrap">
              {originalText || '(Empty)'}
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-7 h-7 rounded-full bg-neutral-100 border border-neutral-200 text-neutral-500 flex items-center justify-center">
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-semibold text-neutral-900 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-amber-500" />
                Professional English CV Version
              </span>
            </div>
            <div className="p-4 bg-neutral-900 text-neutral-100 rounded-xl border border-neutral-800 text-xs leading-relaxed font-sans shadow-md whitespace-pre-wrap font-medium">
              {enhancedText}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3.5 bg-neutral-50 border-t border-neutral-100 flex items-center justify-between gap-2 shrink-0">
          <span className="text-[11px] text-neutral-400">
            Click Apply to update this field
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onCancel}
              className="px-3.5 py-2 text-xs font-medium text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/60 rounded-xl transition-colors"
            >
              Keep Original
            </button>
            <button
              type="button"
              onClick={onApply}
              className="px-4 py-2 text-xs font-semibold text-white bg-neutral-900 hover:bg-neutral-800 rounded-xl shadow-xs flex items-center gap-1.5 transition-colors"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Apply Changes</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
