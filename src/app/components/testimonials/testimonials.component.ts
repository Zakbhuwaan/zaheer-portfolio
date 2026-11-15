import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Star, Quote } from 'lucide-angular';
import { Testimonial } from '../../data/testimonials.model';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule
  ],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.css'
})
export class TestimonialsComponent implements OnInit {
  readonly Star = Star;
  readonly Quote = Quote;

  testimonials: Testimonial[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.dataService.getTestimonials().subscribe(data => {
      this.testimonials = data;
    });
  }

  starsArray(rating: number): number[] {
    return Array.from({ length: rating });
  }
}
