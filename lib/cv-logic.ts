import { CVData } from './types';
import { getBlankCV } from './sample-data';

export const STORAGE_KEY = 'sudarah_sontoloyo_cv_data';
export const COOKIE_KEY = 'sudarah_cv_backup';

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

export function saveCvDataToStorage(data: CVData): void {
  if (typeof window === 'undefined') return;
  try {
    const serialized = JSON.stringify(data);
    localStorage.setItem(STORAGE_KEY, serialized);

    // Save lightweight backup to cookies (URL encoded, expires in 30 days)
    const expires = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toUTCString();
    document.cookie = `${COOKIE_KEY}=${encodeURIComponent(serialized)}; expires=${expires}; path=/; SameSite=Lax`;
  } catch (err) {
    console.warn('Auto-save error:', err);
  }
}

export function loadCvDataFromStorage(): CVData {
  if (typeof window === 'undefined') return getBlankCV();

  // Try localStorage first
  try {
    const rawLocal = localStorage.getItem(STORAGE_KEY);
    if (rawLocal) {
      const parsed = JSON.parse(rawLocal);
      if (parsed && parsed.personal && parsed.toggles) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('LocalStorage load error:', err);
  }

  // Fallback to Cookies
  try {
    const cookies = document.cookie.split('; ');
    const cookieItem = cookies.find((row) => row.startsWith(`${COOKIE_KEY}=`));
    if (cookieItem) {
      const value = decodeURIComponent(cookieItem.split('=')[1]);
      const parsed = JSON.parse(value);
      if (parsed && parsed.personal && parsed.toggles) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Cookie load error:', err);
  }

  return getBlankCV();
}
