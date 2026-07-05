import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HlmButtonDirective } from '@spartan-ng/ui-button-helm';
import { LucideAngularModule, Download, Mail, Github, ExternalLink, User } from 'lucide-angular';
import { ClipboardService } from '../../services/clipboard.service';
import { APP_CONSTANTS, TOAST_MESSAGES } from '../../constants/app.constants';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [
    CommonModule,
    HlmButtonDirective,
    LucideAngularModule
  ],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent implements OnInit, OnDestroy {
  readonly Download = Download;
  readonly Mail = Mail;
  readonly Github = Github;
  readonly ExternalLink = ExternalLink;
  readonly User = User;

  displayedText = '';
  private roles = [
    'GenAI Engineer',
    'Full-Stack Developer',
    'AI/ML Engineer',
    '.NET & Angular Developer'
  ];
  private currentRoleIndex = 0;
  private currentCharIndex = 0;
  private isDeleting = false;
  private typewriterTimeout?: ReturnType<typeof setTimeout>;

  constructor(private clipboardService: ClipboardService) {}

  ngOnInit() {
    this.typeWriter();
  }

  ngOnDestroy() {
    if (this.typewriterTimeout) {
      clearTimeout(this.typewriterTimeout);
    }
  }

  async copyEmailToClipboard() {
    try {
      await this.clipboardService.copyToClipboard(APP_CONSTANTS.EMAIL);
      alert(TOAST_MESSAGES.EMAIL_COPIED);
    } catch (err) {
      alert(TOAST_MESSAGES.EMAIL_COPY_ERROR);
    }
  }

  private typeWriter() {
    const currentRole = this.roles[this.currentRoleIndex];

    if (this.isDeleting) {
      this.displayedText = currentRole.substring(0, this.currentCharIndex - 1);
      this.currentCharIndex--;
    } else {
      this.displayedText = currentRole.substring(0, this.currentCharIndex + 1);
      this.currentCharIndex++;
    }

    let typeSpeed = this.isDeleting ? 50 : 100;

    if (!this.isDeleting && this.currentCharIndex === currentRole.length) {
      typeSpeed = 2000;
      this.isDeleting = true;
    } else if (this.isDeleting && this.currentCharIndex === 0) {
      this.isDeleting = false;
      this.currentRoleIndex = (this.currentRoleIndex + 1) % this.roles.length;
    }

    this.typewriterTimeout = setTimeout(() => this.typeWriter(), typeSpeed);
  }
}
