import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Code, Server, Brain, Database, Zap, Globe } from 'lucide-angular';
import { ClipboardService } from '../../services/clipboard.service';
import { APP_CONSTANTS } from '../../constants/app.constants';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule
  ],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent implements OnInit {
  readonly Code = Code;
  readonly Server = Server;
  readonly Brain = Brain;
  readonly Database = Database;
  readonly Zap = Zap;
  readonly Globe = Globe;

  emailButtonText = 'Start Your Project Today';

  techStacks = [
    {
      icon: this.Code,
      title: 'Frontend Development',
      technologies: ['Angular (Monorepo Architecture)', 'TypeScript', 'JavaScript', 'RESTful APIs']
    },
    {
      icon: this.Server,
      title: 'Backend & APIs',
      technologies: ['.NET / ASP.NET Core Web API', 'C#', 'Entity Framework Core', 'NUnit']
    },
    {
      icon: this.Brain,
      title: 'AI & GenAI',
      technologies: ['MCP Server Integration', 'LangChain', 'Groq / Llama 3.3', 'Azure AI-900']
    },
    {
      icon: this.Database,
      title: 'Cloud & Data',
      technologies: ['Azure App Services', 'Azure DevOps', 'SQL Server', 'MongoDB']
    }
  ];

  constructor(private clipboardService: ClipboardService) {}

  ngOnInit() {}

  async copyEmailToClipboard(): Promise<void> {
    try {
      await this.clipboardService.copyToClipboard(APP_CONSTANTS.EMAIL);

      const originalText = this.emailButtonText;
      this.emailButtonText = 'Email Copied!';

      setTimeout(() => {
        this.emailButtonText = originalText;
      }, 2000);

    } catch (error) {
      console.error('Failed to copy email to clipboard:', error);
      alert(`Please copy this email: ${APP_CONSTANTS.EMAIL}`);
    }
  }
}
