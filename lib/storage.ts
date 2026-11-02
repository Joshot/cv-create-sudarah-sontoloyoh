import { CVDocument } from './types';

export const STORAGE_KEY = 'cv_studio_documents_v2';

export const MONTHS = [
  { value: '01', label: 'Jan' },
  { value: '02', label: 'Feb' },
  { value: '03', label: 'Mar' },
  { value: '04', label: 'Apr' },
  { value: '05', label: 'May' },
  { value: '06', label: 'Jun' },
  { value: '07', label: 'Jul' },
  { value: '08', label: 'Aug' },
  { value: '09', label: 'Sep' },
  { value: '10', label: 'Oct' },
  { value: '11', label: 'Nov' },
  { value: '12', label: 'Dec' },
];

export function getMonthLabel(monthValue: string): string {
  const found = MONTHS.find((m) => m.value === monthValue);
  return found ? found.label : monthValue;
}

export function formatPeriod(
  startMonth?: string,
  startYear?: string,
  endMonth?: string,
  endYear?: string,
  isCurrent?: boolean
): string {
  const startPart = [startMonth ? getMonthLabel(startMonth) : '', startYear].filter(Boolean).join(' ');

  if (isCurrent) {
    return startPart ? `${startPart} - Present` : 'Present';
  }

  const endPart = [endMonth ? getMonthLabel(endMonth) : '', endYear].filter(Boolean).join(' ');

  if (startPart && endPart) {
    return `${startPart} - ${endPart}`;
  }
  return startPart || endPart || '';
}

export function createEmptyCV(title: string): CVDocument {
  const now = new Date().toISOString();
  return {
    id: 'cv-' + Date.now().toString(36) + Math.random().toString(36).substring(2, 6),
    title: title.trim() || 'Untitled CV',
    createdAt: now,
    updatedAt: now,
    template: 'classic',
    toggles: {
      summary: true,
      experience: true,
      education: true,
      skills: true,
      projects: true,
      certifications: false,
      languages: false,
    },
    personal: {
      fullName: '',
      jobTitle: '',
      email: '',
      phone: '',
      location: '',
      summary: '',
      links: [],
    },
    experience: [],
    education: [],
    skills: [],
    projects: [],
    certifications: [],
    languages: [],
    customSections: [],
  };
}

export function getAllCVs(): CVDocument[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initialCV = createEmptyCV('My Resume');
      localStorage.setItem(STORAGE_KEY, JSON.stringify([initialCV]));
      return [initialCV];
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    const initialCV = createEmptyCV('My Resume');
    localStorage.setItem(STORAGE_KEY, JSON.stringify([initialCV]));
    return [initialCV];
  } catch (err) {
    console.warn('Failed to load CV documents from LocalStorage', err);
    return [createEmptyCV('My Resume')];
  }
}

export function getCVById(id: string): CVDocument | null {
  const list = getAllCVs();
  return list.find((doc) => doc.id === id) || null;
}

export function saveCV(cv: CVDocument): void {
  if (typeof window === 'undefined') return;
  try {
    const list = getAllCVs();
    const updatedCV = {
      ...cv,
      updatedAt: new Date().toISOString(),
    };
    const index = list.findIndex((doc) => doc.id === cv.id);
    if (index >= 0) {
      list[index] = updatedCV;
    } else {
      list.unshift(updatedCV);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (err) {
    console.error('Failed to save CV document', err);
    throw err;
  }
}

export function createAndSaveCV(title: string): CVDocument {
  const newCV = createEmptyCV(title);
  saveCV(newCV);
  return newCV;
}

export function duplicateCV(id: string): CVDocument | null {
  const original = getCVById(id);
  if (!original) return null;

  const now = new Date().toISOString();
  const duplicated: CVDocument = {
    ...JSON.parse(JSON.stringify(original)),
    id: 'cv-' + Date.now().toString(36) + Math.random().toString(36).substring(2, 6),
    title: `${original.title} (Copy)`,
    createdAt: now,
    updatedAt: now,
  };

  saveCV(duplicated);
  return duplicated;
}

export function renameCV(id: string, newTitle: string): boolean {
  const cv = getCVById(id);
  if (!cv) return false;
  cv.title = newTitle.trim() || cv.title;
  saveCV(cv);
  return true;
}

export function deleteCV(id: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const list = getAllCVs().filter((doc) => doc.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    return true;
  } catch (err) {
    console.error('Failed to delete CV document', err);
    return false;
  }
}
