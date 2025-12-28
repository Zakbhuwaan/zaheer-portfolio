import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HlmButtonDirective } from '@spartan-ng/ui-button-helm';
import { LucideAngularModule, Brain, Monitor, Zap, Code, Database, Globe, Cpu, Shield, BarChart3, Rocket, Mail } from 'lucide-angular';
import { SkillsData } from '../../data/skills.model';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [
    CommonModule,
    HlmButtonDirective,
    LucideAngularModule
  ],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css'
})
export class SkillsComponent implements OnInit {
  readonly Code = Code;
  readonly Database = Database;
  readonly Globe = Globe;
  readonly Cpu = Cpu;
  readonly Shield = Shield;
  readonly BarChart3 = BarChart3;
  readonly Brain = Brain;
  readonly Monitor = Monitor;
  readonly Zap = Zap;
  readonly Rocket = Rocket;
  readonly Mail = Mail;

  skillsData?: SkillsData;

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.dataService.getSkills().subscribe(data => {
      this.skillsData = data;
    });
  }

  getIconForName(iconName: string) {
    switch (iconName) {
      case 'Brain': return this.Brain;
      case 'Monitor': return this.Monitor;
      case 'Zap': return this.Zap;
      case 'Mail': return this.Mail;
      case 'Code': return this.Code;
      case 'Database': return this.Database;
      case 'Globe': return this.Globe;
      case 'Cpu': return this.Cpu;
      case 'Shield': return this.Shield;
      case 'BarChart3': return this.BarChart3;
      case 'Rocket': return this.Rocket;
      default: return this.Code;
    }
  }
}
