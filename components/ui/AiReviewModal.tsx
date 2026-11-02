'use client';

import React from 'react';
import { Sparkles, Check, X, ArrowRight } from 'lucide-react';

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
  title = 'Review AI Enhancement',
  originalText,
  enhancedText,
  onApply,
  onCancel,
}: AiReviewModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-900/40 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl border border-neutral-200/80 max-w-xl w-full overflow-hidden flex flex-col max-h-[85vh]">
        {/* Modal Header */}
        <div className="px-5 py-4 border-b border-neutral-100 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-neutral-100 flex items-center justify-center text-neutral-800">
              <Sparkles className="w-4 h-4 text-neutral-700" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-neutral-900">{title}</h3>
              <p className="text-[11px] text-neutral-400">Review changes before applying to your CV</p>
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
                Original Version
              </span>
            </div>
            <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-200/60 text-xs text-neutral-600 leading-relaxed font-sans whitespace-pre-wrap">
              {originalText || '(Empty)'}
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-6 h-6 rounded-full bg-neutral-100 text-neutral-400 flex items-center justify-center">
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-semibold text-neutral-900 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-neutral-700" />
                Enhanced Professional Version
              </span>
            </div>
            <div className="p-3.5 bg-neutral-900 text-neutral-50 rounded-xl border border-neutral-800 text-xs leading-relaxed font-sans shadow-xs whitespace-pre-wrap">
              {enhancedText}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3.5 bg-neutral-50 border-t border-neutral-100 flex items-center justify-end gap-2 shrink-0">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-xs font-medium text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/60 rounded-lg transition-colors"
          >
            Keep Original
          </button>
          <button
            type="button"
            onClick={onApply}
            className="px-4 py-2 text-xs font-semibold text-white bg-neutral-900 hover:bg-neutral-800 rounded-lg shadow-xs flex items-center gap-1.5 transition-colors"
          >
            <Check className="w-3.5 h-3.5" />
            Apply Changes
          </button>
        </div>
      </div>
    </div>
  );
}
