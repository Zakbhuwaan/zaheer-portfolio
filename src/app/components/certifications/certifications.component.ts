import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Award } from 'lucide-angular';
import { Certification } from '../../data/certifications.model';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule
  ],
  templateUrl: './certifications.component.html',
  styleUrl: './certifications.component.css'
})
export class CertificationsComponent implements OnInit {
  readonly Award = Award;

  certifications: Certification[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.dataService.getCertifications().subscribe(data => {
      this.certifications = data;
    });
  }
}
