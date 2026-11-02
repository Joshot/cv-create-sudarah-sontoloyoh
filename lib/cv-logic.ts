import { CVDocument } from './types';
import { createEmptyCV } from './storage';

export function formatDateRange(startDate?: string, endDate?: string, isCurrent?: boolean): string {
  if (!startDate && !endDate) return '';
  if (isCurrent) {
    return startDate ? `${startDate} - Now` : 'Now';
  }
  if (startDate && endDate) {
    return `${startDate} - ${endDate}`;
  }
  return startDate || endDate || '';
}

export function getDefaultDocument(): CVDocument {
  return createEmptyCV('Untitled CV');
}
