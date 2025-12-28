import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HlmButtonDirective } from '@spartan-ng/ui-button-helm';
import { LucideAngularModule, Home, User, Code, Mail, Menu, Briefcase, CheckCircle } from 'lucide-angular';
import { ClipboardService } from '../../services/clipboard.service';
import { APP_CONSTANTS } from '../../constants/app.constants';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [CommonModule, HlmButtonDirective, LucideAngularModule],
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.css'
})
export class NavigationComponent {
  readonly Home = Home;
  readonly User = User;
  readonly Code = Code;
  readonly Mail = Mail;
  readonly Menu = Menu;
  readonly Briefcase = Briefcase;
  readonly CheckCircle = CheckCircle;

  emailButtonText = 'Contact Me';

  navItems = [
    { href: '#home', label: 'Home', icon: this.Home },
    { href: '#about', label: 'About', icon: this.User },
    { href: '#services', label: 'Services', icon: this.Briefcase },
    { href: '#projects', label: 'Projects', icon: this.Code },
    { href: '#contact', label: 'Contact', icon: this.Mail }
  ];

  constructor(private clipboardService: ClipboardService) {}

  async copyEmailToClipboard(): Promise<void> {
    try {
      await this.clipboardService.copyToClipboard(APP_CONSTANTS.EMAIL);

      // Update button text to show success
      const originalText = this.emailButtonText;
      this.emailButtonText = 'Email Copied!';

      // Reset button text after 2 seconds
      setTimeout(() => {
        this.emailButtonText = originalText;
      }, 2000);

    } catch (error) {
      console.error('Failed to copy email to clipboard:', error);

      // Fallback: show email in alert if clipboard fails
      alert(`Please copy this email: ${APP_CONSTANTS.EMAIL}`);
    }
  }
}
