import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Code, Layers, Database, Cloud, Network, Wrench } from 'lucide-angular';
import { SkillsData } from '../../data/skills.model';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule
  ],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css'
})
export class SkillsComponent implements OnInit {
  readonly Code = Code;
  readonly Layers = Layers;
  readonly Database = Database;
  readonly Cloud = Cloud;
  readonly Network = Network;
  readonly Wrench = Wrench;

  skillsData?: SkillsData;

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.dataService.getSkills().subscribe(data => {
      this.skillsData = data;
    });
  }

  getIconForName(iconName: string) {
    switch (iconName) {
      case 'Code': return this.Code;
      case 'Layers': return this.Layers;
      case 'Database': return this.Database;
      case 'Cloud': return this.Cloud;
      case 'Network': return this.Network;
      case 'Wrench': return this.Wrench;
      default: return this.Code;
    }
  }
}
