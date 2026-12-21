import projectData from './projects.json';
import timelineData from './timeline.json';
import certificationData from './certifications.json';
import testimonialData from './testimonials.json';
import skillData from './skills.json';
import serviceData from './services.json';
import type { Project } from './project.model';
import type { TimelineEntry } from './timeline.model';
import type { Certification } from './certifications.model';
import type { Testimonial } from './testimonials.model';
import type { SkillsData } from './skills.model';
import type { ServicesData } from './services.model';

// Imported JSON is structurally checked by TypeScript; narrow its domain values
// at this boundary rather than casting unvalidated strings inside components.
export const projects: Project[] = projectData.map((project) => {
  const { category, status } = project;
  if (category !== 'ai' && category !== 'fullstack')
    throw new Error('Invalid project category');
  if (status !== 'Completed' && status !== 'In Progress')
    throw new Error('Invalid project status');
  return { ...project, category, status };
});
export const timeline: TimelineEntry[] = timelineData.map((entry) => {
  const { type } = entry;
  if (type !== 'work' && type !== 'education')
    throw new Error('Invalid timeline type');
  return { ...entry, type };
});
export const certifications: Certification[] = certificationData;
export const testimonials: Testimonial[] = testimonialData;
export const skills: SkillsData = skillData;
export const services: ServicesData = serviceData;
export const identity = {
  name: 'Zaheer Khan',
  studio: 'Praxis North',
  email: 'zaheerkhan.khalid@proton.me',
  resume: '/assets/ZaheerKhalidKhan_CV.pdf',
  github: 'https://github.com/Zakbhuwaan',
  linkedin: 'https://www.linkedin.com/in/zaheer-khan77',
};
