'use client';

import React from 'react';
import { MONTHS } from '@/lib/storage';
import { Switch } from './Switch';

interface MonthYearPickerProps {
  startMonth: string;
  startYear: string;
  endMonth: string;
  endYear: string;
  isCurrent: boolean;
  onStartChange: (month: string, year: string) => void;
  onEndChange: (month: string, year: string) => void;
  onCurrentToggle: (isCurrent: boolean) => void;
  currentLabel?: string;
}

const currentYear = new Date().getFullYear();
const YEARS = Array.from({ length: 55 }, (_, i) => String(currentYear + 5 - i));

export function MonthYearPicker({
  startMonth,
  startYear,
  endMonth,
  endYear,
  isCurrent,
  onStartChange,
  onEndChange,
  onCurrentToggle,
  currentLabel = 'Currently Active / Ongoing',
}: MonthYearPickerProps) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Start Date */}
        <div>
          <label className="block text-[11px] font-medium text-neutral-500 uppercase tracking-wider mb-1">
            Start Date
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            <select
              value={startMonth}
              onChange={(e) => onStartChange(e.target.value, startYear)}
              className="text-xs py-1.5 px-2 bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 rounded-md text-neutral-800 focus:outline-hidden focus:ring-1 focus:ring-neutral-400"
            >
              <option value="">Month</option>
              {MONTHS.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>

            <select
              value={startYear}
              onChange={(e) => onStartChange(startMonth, e.target.value)}
              className="text-xs py-1.5 px-2 bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 rounded-md text-neutral-800 focus:outline-hidden focus:ring-1 focus:ring-neutral-400"
            >
              <option value="">Year</option>
              {YEARS.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* End Date */}
        <div>
          <label className="block text-[11px] font-medium text-neutral-500 uppercase tracking-wider mb-1">
            End Date
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            <select
              disabled={isCurrent}
              value={isCurrent ? '' : endMonth}
              onChange={(e) => onEndChange(e.target.value, endYear)}
              className="text-xs py-1.5 px-2 bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 rounded-md text-neutral-800 focus:outline-hidden focus:ring-1 focus:ring-neutral-400 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <option value="">{isCurrent ? 'Present' : 'Month'}</option>
              {MONTHS.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>

            <select
              disabled={isCurrent}
              value={isCurrent ? '' : endYear}
              onChange={(e) => onEndChange(endMonth, e.target.value)}
              className="text-xs py-1.5 px-2 bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 rounded-md text-neutral-800 focus:outline-hidden focus:ring-1 focus:ring-neutral-400 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <option value="">{isCurrent ? 'Present' : 'Year'}</option>
              {YEARS.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Ongoing switch */}
      <div className="pt-0.5">
        <Switch
          checked={isCurrent}
          onChange={onCurrentToggle}
          label={currentLabel}
        />
      </div>
    </div>
  );
}
