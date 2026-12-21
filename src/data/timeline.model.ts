export interface TimelineEntry {
  year: string;
  role: string;
  company: string;
  location: string;
  type: 'work' | 'education';
  icon: string;
  description: string;
  achievements: string[];
  technologies: string[];
}
