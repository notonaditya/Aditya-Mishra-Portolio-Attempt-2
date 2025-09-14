import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './navbar/navbar';
import { BannerComponent } from './banner/banner';
import { AboutComponent } from './about/about';
import { ProjectsComponent } from './projects/projects';
import { ExperiencesComponent } from './experiences/experiences';
import { TechnicalSkillsComponent } from './technical-skills/technical-skills';
import { CreativeSkillsComponent } from './creative-skills/creative-skills';
import { ContactComponent } from './contact/contact';
import { FooterComponent } from './footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    NavbarComponent,
    BannerComponent,
    AboutComponent,
    ProjectsComponent,
    ExperiencesComponent,
    TechnicalSkillsComponent,
    CreativeSkillsComponent,
    ContactComponent,
    FooterComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('My Portfolio');
  protected readonly isDarkTheme = signal(false);

  toggleTheme() {
    // Add theme transition class for smooth transition
    document.body.classList.add('theme-transition');
    
    this.isDarkTheme.set(!this.isDarkTheme());
    document.body.classList.toggle('dark-theme', this.isDarkTheme());
    localStorage.setItem('theme', this.isDarkTheme() ? 'dark' : 'light');
    
    // Remove transition class after transition completes
    setTimeout(() => {
      document.body.classList.remove('theme-transition');
    }, 300);
  }

  constructor() {
    // Load saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      this.isDarkTheme.set(true);
      document.body.classList.add('dark-theme');
    }
  }
}
