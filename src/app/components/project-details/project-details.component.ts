import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { LucideAngularModule, ArrowLeft, Github, ExternalLink, FileText, Code, Lock, AlertCircle, TrendingUp, CheckCircle, Sparkles, Image, Play } from 'lucide-angular';
import { HlmButtonDirective } from '@spartan-ng/ui-button-helm';
import { Project } from '../../data/project.model';
import { DataService } from '../../services/data.service';
import { STATUS_COLORS } from '../../constants/app.constants';

@Component({
  selector: 'app-project-details',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule, HlmButtonDirective],
  templateUrl: './project-details.component.html',
  styleUrl: './project-details.component.css'
})
export class ProjectDetailComponent implements OnInit {
  readonly ArrowLeft = ArrowLeft;
  readonly Github = Github;
  readonly ExternalLink = ExternalLink;
  readonly FileText = FileText;
  readonly Code = Code;
  readonly Lock = Lock;
  readonly AlertCircle = AlertCircle;
  readonly TrendingUp = TrendingUp;
  readonly CheckCircle = CheckCircle;
  readonly Sparkles = Sparkles;
  readonly Image = Image;
  readonly Play = Play;

  project: Project | undefined;

  constructor(
    private route: ActivatedRoute,
    private dataService: DataService
  ) {}

  ngOnInit() {
    const category = this.route.snapshot.paramMap.get('category');
    const id = this.route.snapshot.paramMap.get('id');

    if (category && id) {
      this.dataService.getProjectById(category, id).subscribe(project => {
        this.project = project;
      });
    }
  }

  getStatusColor(status: string): string {
    return STATUS_COLORS[status as keyof typeof STATUS_COLORS] || 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  }
}
