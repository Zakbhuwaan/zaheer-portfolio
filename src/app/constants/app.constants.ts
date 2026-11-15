/**
 * Application-wide constants
 */

export const APP_CONSTANTS = {
  COMPANY_NAME: 'Praxis North',
  EMAIL: 'zaheerkhan.khalid@proton.me',
  CV_PATH: 'assets/ZaheerKhalidKhan_CV.pdf',
  GITHUB_URL: 'https://github.com/Zakbhuwaan',
  LINKEDIN_URL: 'https://www.linkedin.com/in/zaheer-khan77',
} as const;

export const PROJECT_CATEGORIES = ['ai', 'fullstack'] as const;
export type ProjectCategory = typeof PROJECT_CATEGORIES[number];

export const PROJECT_STATUS = ['Completed', 'In Progress', 'Planning'] as const;
export type ProjectStatus = typeof PROJECT_STATUS[number];

export const STATUS_COLORS = {
  Completed: 'bg-green-500/20 text-green-400 border-green-500/30',
  'In Progress': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  Planning: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
} as const;

export const TOAST_MESSAGES = {
  EMAIL_COPIED: 'Email copied to clipboard!',
  EMAIL_COPY_ERROR: 'Failed to copy email',
} as const;
