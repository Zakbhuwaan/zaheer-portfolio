import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Brain, Code, Lightbulb, CheckCircle, ArrowRight, Clock, DollarSign } from 'lucide-angular';
import { ServicesData } from '../../data/services.model';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule
  ],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css'
})
export class ServicesComponent implements OnInit {
  readonly Brain = Brain;
  readonly Code = Code;
  readonly Lightbulb = Lightbulb;
  readonly CheckCircle = CheckCircle;
  readonly ArrowRight = ArrowRight;
  readonly Clock = Clock;
  readonly DollarSign = DollarSign;

  servicesData?: ServicesData;

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.dataService.getServices().subscribe(data => {
      this.servicesData = data;
    });
  }

  getIconForName(iconName: string) {
    switch (iconName) {
      case 'Brain': return this.Brain;
      case 'Code': return this.Code;
      case 'Lightbulb': return this.Lightbulb;
      default: return this.Code;
    }
  }
}
