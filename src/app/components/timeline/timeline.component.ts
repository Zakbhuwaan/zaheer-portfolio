import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HlmButtonDirective } from '@spartan-ng/ui-button-helm';
import { LucideAngularModule, Briefcase, GraduationCap, Code, Calendar, MapPin } from 'lucide-angular';
import { TimelineEntry } from '../../data/timeline.model';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-timeline',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule
  ],
  templateUrl: './timeline.component.html',
  styleUrl: './timeline.component.css'
})
export class TimelineComponent implements OnInit {
  readonly Briefcase = Briefcase;
  readonly GraduationCap = GraduationCap;
  readonly Code = Code;
  readonly Calendar = Calendar;
  readonly MapPin = MapPin;

  timeline: TimelineEntry[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.dataService.getTimeline().subscribe(entries => {
      this.timeline = entries;
    });
  }

  getIconForName(iconName: string) {
    switch (iconName) {
      case 'Briefcase': return this.Briefcase;
      case 'GraduationCap': return this.GraduationCap;
      case 'Code': return this.Code;
      case 'Calendar': return this.Calendar;
      case 'MapPin': return this.MapPin;
      default: return this.Briefcase;
    }
  }
}
