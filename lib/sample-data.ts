import { CVData } from './types';

export function getBlankCV(): CVData {
  return {
    id: 'cv-sudarah-sontoloyo',
    personal: {
      fullName: '',
      jobTitle: '',
      email: '',
      phone: '',
      location: '',
      website: '',
      linkedin: '',
      github: '',
      summary: '',
    },
    toggles: {
      summary: true,
      experience: true,
      education: true,
      projects: true,
      skills: true,
      certifications: false,
      languages: false,
    },
    experience: [],
    education: [],
    projects: [],
    skills: [
      { id: 'sk-1', name: 'Front-End', items: '' },
      { id: 'sk-2', name: 'Back-End', items: '' },
      { id: 'sk-3', name: 'Database', items: '' },
      { id: 'sk-4', name: 'Tools', items: '' },
    ],
    certifications: [],
    languages: [],
  };
}
