import { Component, Input, Output, EventEmitter, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class NavbarComponent implements OnInit, OnDestroy {
  @Input() isDarkTheme: boolean = false;
  @Output() toggleTheme = new EventEmitter<void>();
  
  mobileMenuOpen = false;
  activeSection = 'home';
  
  // Navigation sections for tracking
  sections = ['home', 'about', 'technical-skills', 'experiences', 'projects', 'creative-skills', 'contact'];

  ngOnInit() {
    // Initial active section detection
    this.updateActiveSection();
  }

  ngOnDestroy() {
    // Cleanup if needed
  }

  onToggleTheme() {
    this.toggleTheme.emit();
  }
  
  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }
  
  closeMobileMenu() {
    this.mobileMenuOpen = false;
  }

  // Smooth scroll to section
  scrollToSection(sectionId: string, event?: Event) {
    if (event) {
      event.preventDefault();
    }
    
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 100; // Account for fixed navbar height
      
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
      
      // Close mobile menu if open
      this.closeMobileMenu();
      
      // Update active section immediately for responsiveness
      this.activeSection = sectionId;
    }
  }

  // Listen to scroll events to update active section
  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.updateActiveSection();
  }

  // Update active section based on scroll position
  private updateActiveSection() {
    const scrollPosition = window.scrollY + 150; // Offset for better UX
    
    for (let i = this.sections.length - 1; i >= 0; i--) {
      const section = document.getElementById(this.sections[i]);
      if (section && scrollPosition >= section.offsetTop) {
        this.activeSection = this.sections[i];
        break;
      }
    }
  }

  // Check if section is currently active
  isActiveSection(sectionId: string): boolean {
    return this.activeSection === sectionId;
  }
}
