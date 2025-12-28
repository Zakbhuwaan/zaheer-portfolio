import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HlmButtonDirective } from '@spartan-ng/ui-button-helm';
import { LucideAngularModule, ExternalLink, Github, Eye, Star, Filter } from 'lucide-angular';
import { Project } from '../../data/project.model';
import { DataService } from '../../services/data.service';
import { STATUS_COLORS, PROJECT_CATEGORIES } from '../../constants/app.constants';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    CommonModule, 
    RouterModule, 
    HlmButtonDirective,
    LucideAngularModule
  ],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent implements OnInit {
  readonly ExternalLink = ExternalLink;
  readonly Github = Github;
  readonly Eye = Eye;
  readonly Star = Star;
  readonly Filter = Filter;

  allProjects: Project[] = [];
  projects: Project[] = [];
  displayedProjects: Project[] = [];
  selectedCategory: string = 'all';
  itemsPerPage: number = 6;
  showAll: boolean = false;

  categories = [
    { id: 'all', label: 'All Projects', icon: this.Filter },
    { id: 'ai', label: 'AI/ML', icon: this.Github },
    { id: 'fullstack', label: 'Full Stack', icon: this.Github }
  ];

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.dataService.getProjects().subscribe(projects => {
      this.allProjects = projects;
      this.projects = projects;
      this.updateDisplayedProjects();
    });
  }

  filterByCategory(category: string): void {
    this.selectedCategory = category;
    this.showAll = false;

    if (category === 'all') {
      this.projects = this.allProjects;
    } else {
      this.projects = this.allProjects.filter(p => p.category === category);
    }

    this.updateDisplayedProjects();
  }

  updateDisplayedProjects(): void {
    if (this.showAll) {
      this.displayedProjects = this.projects;
    } else {
      this.displayedProjects = this.projects.slice(0, this.itemsPerPage);
    }
  }

  toggleShowAll(): void {
    this.showAll = !this.showAll;
    this.updateDisplayedProjects();
  }

  get hasMoreProjects(): boolean {
    return this.projects.length > this.itemsPerPage;
  }

  get remainingCount(): number {
    return this.projects.length - this.itemsPerPage;
  }

  getStatusColor(status: string): string {
    return STATUS_COLORS[status as keyof typeof STATUS_COLORS] || 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  }
}
