import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Project } from '../data/project.model';
import { SkillsData } from '../data/skills.model';
import { TimelineEntry } from '../data/timeline.model';
import { ServicesData } from '../data/services.model';
import { Testimonial } from '../data/testimonials.model';
import { Certification } from '../data/certifications.model';
import projectsData from '../data/projects.json';
import skillsData from '../data/skills.json';
import timelineData from '../data/timeline.json';
import servicesData from '../data/services.json';
import testimonialsData from '../data/testimonials.json';
import certificationsData from '../data/certifications.json';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private projectsSubject = new BehaviorSubject<Project[]>(projectsData as Project[]);
  private skillsSubject = new BehaviorSubject<SkillsData>(skillsData as SkillsData);
  private timelineSubject = new BehaviorSubject<TimelineEntry[]>(timelineData as TimelineEntry[]);
  private servicesSubject = new BehaviorSubject<ServicesData>(servicesData as ServicesData);
  private testimonialsSubject = new BehaviorSubject<Testimonial[]>(testimonialsData as Testimonial[]);
  private certificationsSubject = new BehaviorSubject<Certification[]>(certificationsData as Certification[]);

  /**
   * Get all projects as an Observable
   */
  getProjects(): Observable<Project[]> {
    return this.projectsSubject.asObservable();
  }

  /**
   * Get projects filtered by category
   * @param category The category to filter by ('ai' | 'fullstack')
   */
  getProjectsByCategory(category: string): Observable<Project[]> {
    return this.projectsSubject.asObservable().pipe(
      map(projects => projects.filter(p => p.category === category))
    );
  }

  /**
   * Get a single project by category and id
   * @param category The project category
   * @param id The project id
   */
  getProjectById(category: string, id: string): Observable<Project | undefined> {
    return this.projectsSubject.asObservable().pipe(
      map(projects => projects.find(p => p.category === category && p.id === id))
    );
  }

  /**
   * Get all skills data
   */
  getSkills(): Observable<SkillsData> {
    return this.skillsSubject.asObservable();
  }

  /**
   * Get projects synchronously (for components that need immediate access)
   * @deprecated Use getProjects() Observable instead
   */
  getProjectsSync(): Project[] {
    return this.projectsSubject.value;
  }

  /**
   * Get skills synchronously (for components that need immediate access)
   * @deprecated Use getSkills() Observable instead
   */
  getSkillsSync(): SkillsData {
    return this.skillsSubject.value;
  }

  /**
   * Add a new project (for future use)
   * @param project The project to add
   */
  addProject(project: Project): void {
    const currentProjects = this.projectsSubject.value;
    this.projectsSubject.next([...currentProjects, project]);
  }

  /**
   * Update an existing project (for future use)
   * @param id The project id
   * @param updates Partial project data to update
   */
  updateProject(id: string, updates: Partial<Project>): void {
    const currentProjects = this.projectsSubject.value;
    const updatedProjects = currentProjects.map(p =>
      p.id === id ? { ...p, ...updates } : p
    );
    this.projectsSubject.next(updatedProjects);
  }

  /**
   * Delete a project (for future use)
   * @param id The project id
   */
  deleteProject(id: string): void {
    const currentProjects = this.projectsSubject.value;
    this.projectsSubject.next(currentProjects.filter(p => p.id !== id));
  }

  /**
   * Get all timeline entries as an Observable
   */
  getTimeline(): Observable<TimelineEntry[]> {
    return this.timelineSubject.asObservable();
  }

  /**
   * Get timeline entries synchronously (for components that need immediate access)
   * @deprecated Use getTimeline() Observable instead
   */
  getTimelineSync(): TimelineEntry[] {
    return this.timelineSubject.value;
  }

  /**
   * Get timeline entries filtered by type
   * @param type The type to filter by ('work' | 'education')
   */
  getTimelineByType(type: 'work' | 'education'): Observable<TimelineEntry[]> {
    return this.timelineSubject.asObservable().pipe(
      map(entries => entries.filter(e => e.type === type))
    );
  }

  /**
   * Add a new timeline entry (for future use)
   * @param entry The timeline entry to add
   */
  addTimelineEntry(entry: TimelineEntry): void {
    const currentEntries = this.timelineSubject.value;
    this.timelineSubject.next([...currentEntries, entry]);
  }

  /**
   * Get services data
   */
  getServices(): Observable<ServicesData> {
    return this.servicesSubject.asObservable();
  }

  /**
   * Get all testimonials
   */
  getTestimonials(): Observable<Testimonial[]> {
    return this.testimonialsSubject.asObservable();
  }

  /**
   * Get all certifications
   */
  getCertifications(): Observable<Certification[]> {
    return this.certificationsSubject.asObservable();
  }
}
