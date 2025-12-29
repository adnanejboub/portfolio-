import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-50 shadow-sm">
      <nav class="container mx-auto px-4 py-4">
        <div class="flex items-center justify-between">
          <a routerLink="/" class="text-2xl font-bold text-primary-600 hover:text-primary-700 transition-colors">
            DevEngineer
          </a>
          
          <div class="hidden md:flex items-center space-x-8">
            <a routerLink="/" routerLinkActive="text-primary-600 font-semibold" 
               [routerLinkActiveOptions]="{exact: true}" 
               class="text-gray-700 hover:text-primary-600 transition-colors">
              Accueil
            </a>
            <a routerLink="/projects" routerLinkActive="text-primary-600 font-semibold" 
               class="text-gray-700 hover:text-primary-600 transition-colors">
              Projets
            </a>
            <a routerLink="/skills" routerLinkActive="text-primary-600 font-semibold" 
               class="text-gray-700 hover:text-primary-600 transition-colors">
              Compétences
            </a>
            <a routerLink="/about" routerLinkActive="text-primary-600 font-semibold" 
               class="text-gray-700 hover:text-primary-600 transition-colors">
              À propos
            </a>
            <a routerLink="/contact" 
               class="btn-primary">
              Contactez-moi
            </a>
          </div>
          
          <button (click)="toggleMenu()" class="md:hidden text-gray-700 hover:text-primary-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    [attr.d]="isMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'"></path>
            </svg>
          </button>
        </div>
        
        <div *ngIf="isMenuOpen" class="md:hidden mt-4 space-y-4 pb-4">
          <a routerLink="/" (click)="toggleMenu()" class="block text-gray-700 hover:text-primary-600">Accueil</a>
          <a routerLink="/projects" (click)="toggleMenu()" class="block text-gray-700 hover:text-primary-600">Projets</a>
          <a routerLink="/skills" (click)="toggleMenu()" class="block text-gray-700 hover:text-primary-600">Compétences</a>
          <a routerLink="/about" (click)="toggleMenu()" class="block text-gray-700 hover:text-primary-600">À propos</a>
          <a routerLink="/contact" (click)="toggleMenu()" class="block btn-primary text-center">Contactez-moi</a>
        </div>
      </nav>
    </header>
  `,
  styles: []
})
export class HeaderComponent {
  isMenuOpen = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }
}

