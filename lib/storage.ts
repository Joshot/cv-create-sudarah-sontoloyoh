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

export function getDefaultJoshuaHotamaCV(): CVDocument {
  const now = new Date().toISOString();
  return {
    id: 'cv-joshua-hotama-default',
    title: 'Joshua Hotama - Software Developer',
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
      fullName: 'Joshua Hotama',
      jobTitle: 'Software Developer',
      email: 'joshuahh554@gmail.com',
      phone: '+62 897 6672 244',
      location: 'Tangerang, Indonesia',
      summary:
        'Full-stack developer with 2+ years of experience building scalable web applications across front-end, back-end, and UI/UX — proficient in Next.js, React, Laravel, Node.js, and Tailwind CSS, with additional exposure to .NET, Kotlin, and Android development. Proven track record delivering production-ready systems including multi-role platforms, intelligent tutoring systems with Bayesian Network algorithms, e-commerce, and ERP-integrated tools across the healthcare and pharmaceutical industries. Comfortable working independently or in distributed teams following Agile/Scrum workflows, with strong skills in Figma-based UI/UX design, RESTful API integration, and database management (MySQL, MongoDB, PostgreSQL). Committed to clean code, fast iteration, and continuous growth in every project.',
      links: [
        {
          id: 'link-li',
          name: 'LinkedIn',
          url: 'linkedin.com/in/joshuahotama',
          enabled: true,
        },
        {
          id: 'link-port',
          name: 'Portfolio',
          url: 'joshuahotama.netlify.app',
          enabled: true,
        },
      ],
    },
    experience: [
      {
        id: 'exp-1',
        company: 'PT. Eagle Indo Pharma',
        position: 'Software Developer',
        location: 'Tangerang',
        startMonth: '11',
        startYear: '2025',
        endMonth: '',
        endYear: '',
        isCurrent: true,
        responsibilities: [
          'Developed a company E-Training platform (learning center) using Next.js and Bootstrap, with UI/UX designed in Figma.',
          'Engineered a comprehensive E-Training system supporting three user roles (users, trainers, and administrators) with distinct permissions and functionalities.',
          'Implemented backend enhancements for the company profile website.',
          'Developed new features to support production-related workflows.',
        ],
      },
      {
        id: 'exp-2',
        company: 'PT. Cermai Makmur Abadi International',
        position: 'IT Intern',
        location: 'Tangerang',
        startMonth: '07',
        startYear: '2024',
        endMonth: '12',
        endYear: '2024',
        isCurrent: false,
        responsibilities: [
          'Built "Cermai Shop", an internal web application to view stock, manage orders, and process payments using Laravel.',
          'Studied and demonstrated ERP system setup from company establishment phase.',
          'Maintained the KITEC website used by Bea Cukai (Indonesian Customs) for recording goods imported for export purposes, built with .NET Framework.',
        ],
      },
      {
        id: 'exp-3',
        company: 'PT. Kalbe Farma TBK',
        position: 'Web Developer Intern',
        location: 'Cikarang',
        startMonth: '02',
        startYear: '2024',
        endMonth: '06',
        endYear: '2024',
        isCurrent: false,
        responsibilities: [
          'Built several internal tools to increase input efficiency using MERN Stack and Laravel.',
          'Developed a machine scheduling website for the production department (scheduling span: 1 week / 8 days).',
          'Created a Preventive Maintenance (PM) system enabling engineers to add and manage monthly maintenance schedules.',
          'Created UI/UX designs in Figma for two additional conceptual projects.',
        ],
      },
    ],
    education: [
      {
        id: 'edu-1',
        institution: 'Multimedia Nusantara University',
        degree: 'Bachelor of Information Technology',
        major: 'Information Technology',
        location: 'Tangerang',
        startMonth: '',
        startYear: '2021',
        endMonth: '',
        endYear: '2025',
        isCurrent: false,
        gpa: '3.59/4.00',
        description:
          'During my studies, I learned web programming, which includes web development, computer networks, internet technologies, network and internet security, programming language concepts, artificial intelligence algorithms, and human-computer interaction concepts. I graduated with a GPA of 3.59.',
      },
    ],
    projects: [
      {
        id: 'proj-1',
        name: 'Elearning-Ku Website (elearningku.online)',
        role: 'Software Developer',
        link: 'elearningku.online',
        startMonth: '02',
        startYear: '2025',
        endMonth: '07',
        endYear: '2025',
        isCurrent: false,
        technologies: 'Next.js, Bayesian Network, MySQL',
        description:
          'Developed eLearningku.online a full-stack e-learning platform implementing an Intelligent Tutoring System (ITS) combined with a Bayesian Network model. The system delivers core e-learning features such as course materials, assignments, and quizzes, while automatically analyzing student performance over four tasks in a semester. Based on error analysis, it generates personalized additional assignments with adaptive difficulty distribution (easy, medium, hard) calculated using Bayesian posterior probabilities. This approach ensures targeted remediation by adjusting question difficulty according to each student’s learning needs.',
        highlights: [],
      },
      {
        id: 'proj-2',
        name: 'Project Chamberlain',
        role: 'Front End Android Studio & UI/UX',
        link: '',
        startMonth: '08',
        startYear: '2023',
        endMonth: '12',
        endYear: '2023',
        isCurrent: false,
        technologies: 'Android Studio, Kotlin, Figma',
        description:
          'Created a front end and designed an Android application called chamberlain, used for organizations at universities that have a fine system, all fines are recorded there and can be saved if you still need it.',
        highlights: [],
      },
      {
        id: 'proj-3',
        name: 'Project The Struggles',
        role: 'Game Developer',
        link: '',
        startMonth: '08',
        startYear: '2023',
        endMonth: '12',
        endYear: '2023',
        isCurrent: false,
        technologies: 'Unity, C#',
        description:
          'Creating an FPS game using Unity. I made a map set in a hospital, the hospital is a maze so players have to find their own way out using the weapons that have been prepared while being careful because there will be zombies chasing the player.',
        highlights: [],
      },
      {
        id: 'proj-4',
        name: 'Medang Lestari',
        role: 'Back End Developer',
        link: '',
        startMonth: '02',
        startYear: '2023',
        endMonth: '09',
        endYear: '2023',
        isCurrent: false,
        technologies: 'PHP, MySQL, PDF Generation',
        description:
          'Backend responsibility for the entire website from the admin or website user. To enter input such as reports and reports, the function is to save several images at once, using different database tables and then calling them into 1 file which will be generated in PDF. The purpose of this website is to make it easier to create reports so that security does not need to send them manually.',
        highlights: [],
      },
      {
        id: 'proj-5',
        name: 'Project Website OMB (Orientasi Mahasiswa baru)',
        role: 'Front End & UI/UX',
        link: '',
        startMonth: '02',
        startYear: '2023',
        endMonth: '09',
        endYear: '2023',
        isCurrent: false,
        technologies: 'HTML, CSS, JavaScript, Tap Tap Game',
        description:
          'An information website used for new students entering the new world of college. This information is made in the form of a website that is pleasing to the eye and has a tap tap game.',
        highlights: [],
      },
      {
        id: 'proj-6',
        name: 'Cendana Motor',
        role: 'Back End Developer',
        link: '',
        startMonth: '08',
        startYear: '2022',
        endMonth: '12',
        endYear: '2022',
        isCurrent: false,
        technologies: 'PHP, Auth, Session Management',
        description:
          'Working on the backend for the website which functions as a monitor from admin to user. This input system is carried out by the admin and will be visible to the user, has a security system for logging in and registering (only for admins).',
        highlights: [],
      },
      {
        id: 'proj-7',
        name: 'Project UMN Life & 7Days',
        role: 'Front End Developer',
        link: '',
        startMonth: '02',
        startYear: '2022',
        endMonth: '06',
        endYear: '2022',
        isCurrent: false,
        technologies: 'JavaScript Game, State Management',
        description:
          'A website that functions as a university introductory game website using javascript. This game is made like a college student from actually entering until the end of the semester when the game is finished. But to complete the game there are several bars that must be maintained and everything must be balanced. There is a button that must be clicked and when the button is clicked it will affect other bars and also affect the clock.',
        highlights: [],
      },
    ],
    skills: [
      {
        id: 'sk-1',
        name: 'Front-End',
        items: 'HTML, CSS, JavaScript, TypeScript, React, Next.js, jQuery, Tailwind CSS, Bootstrap, Kotlin',
      },
      {
        id: 'sk-2',
        name: 'Back-End',
        items: 'PHP, Node.js, Express.js, Laravel, C#, Java, Python, .NET',
      },
      {
        id: 'sk-3',
        name: 'Database',
        items: 'MySQL, MongoDB, PostgreSQL, SQL Server',
      },
      {
        id: 'sk-4',
        name: 'Tools',
        items: 'Git, Figma, Canva, Jira, Notion, Microsoft Office, Android Studio',
      },
      {
        id: 'sk-5',
        name: 'Concepts',
        items: 'RESTful API, MERN Stack, Agile/Scrum, ERP, API Integration, JSON, R, C',
      },
      {
        id: 'sk-6',
        name: 'Other',
        items: 'UI/UX Design, Wireframing, Version Control, Debugging, Problem-Solving',
      },
    ],
    certifications: [],
    languages: [],
    customSections: [],
  };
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
      // Initialize with default Joshua Hotama CV
      const defaultCV = getDefaultJoshuaHotamaCV();
      localStorage.setItem(STORAGE_KEY, JSON.stringify([defaultCV]));
      return [defaultCV];
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    const defaultCV = getDefaultJoshuaHotamaCV();
    localStorage.setItem(STORAGE_KEY, JSON.stringify([defaultCV]));
    return [defaultCV];
  } catch (err) {
    console.warn('Failed to load CV documents from LocalStorage', err);
    return [getDefaultJoshuaHotamaCV()];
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
