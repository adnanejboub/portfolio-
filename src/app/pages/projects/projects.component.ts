import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="pt-20 pb-20">
      <!-- Hero Section -->
      <section class="container mx-auto px-4 py-16">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Mes Projets
          </h1>
          <p class="text-xl text-gray-600 leading-relaxed">
            Une sélection de mes meilleurs projets
          </p>
        </div>
      </section>

      <!-- Projects Grid -->
      <section class="py-20">
        <div class="container mx-auto px-4">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div *ngFor="let project of projects" class="card group overflow-hidden">
              <div class="h-48 bg-gradient-to-br from-primary-400 to-primary-600 mb-4 rounded-lg relative overflow-hidden">
                <div class="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity"></div>
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-3">{{ project.title }}</h3>
              <p class="text-gray-600 mb-4">{{ project.description }}</p>
              <div class="flex flex-wrap gap-2 mb-4">
                <span *ngFor="let tech of project.techs" 
                      class="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                  {{ tech }}
                </span>
              </div>
              <a href="#" class="text-primary-600 hover:text-primary-700 font-semibold inline-flex items-center">
                Voir détails
                <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section class="bg-secondary-600 text-white py-20">
        <div class="container mx-auto px-4 text-center">
          <h2 class="text-4xl font-bold mb-6">Un projet en tête ?</h2>
          <p class="text-xl mb-8 text-secondary-100 max-w-2xl mx-auto">
            Discutons de votre projet et explorons ensemble comment je peux vous aider à le concrétiser.
          </p>
          <a routerLink="/contact" class="bg-white text-secondary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl inline-block transform hover:-translate-y-0.5">
            Discuter de votre projet
          </a>
        </div>
      </section>
    </div>
  `,
  styles: []
})
export class ProjectsComponent {
  projects = [
    {
      title: 'Analytics Dashboard Pro',
      description: 'Tableau de bord analytique en temps réel avec visualisations avancées et export de données.',
      techs: ['React', 'TypeScript', 'D3.js', 'Node.js']
    },
    {
      title: 'E-Commerce Platform',
      description: 'Plateforme e-commerce complète avec gestion des stocks, paiements et expédition.',
      techs: ['Angular', 'NestJS', 'PostgreSQL', 'Stripe']
    },
    {
      title: 'TaskFlow Manager',
      description: 'Application de gestion de tâches collaborative avec synchronisation en temps réel.',
      techs: ['Vue.js', 'Socket.io', 'MongoDB', 'Redis']
    },
    {
      title: 'ImageAI Generator',
      description: 'Générateur d\'images basé sur l\'IA avec intégration d\'API de machine learning.',
      techs: ['Next.js', 'Python', 'TensorFlow', 'AWS']
    },
    {
      title: 'Climate Watcher',
      description: 'Application de monitoring environnemental avec données météorologiques et alertes.',
      techs: ['React', 'Python', 'GraphQL', 'Docker']
    },
    {
      title: 'FinTech Landing Page',
      description: 'Site web moderne pour une fintech avec animations et optimisations SEO avancées.',
      techs: ['Angular', 'Tailwind CSS', 'GSAP', 'SSR']
    },
    {
      title: 'Plateforme de Testing Algo',
      description: 'Solution complète de test algorithmique avec interface intuitive et analytics avancés.',
      techs: ['Angular', 'Node.js', 'MongoDB', 'Docker']
    },
    {
      title: 'Système Hospitalier',
      description: 'Application web pour la gestion complète des ressources hospitalières.',
      techs: ['React', 'Python', 'PostgreSQL', 'Kubernetes']
    },
    {
      title: 'Marketplace B2B',
      description: 'Plateforme e-commerce B2B avec système de commandes et facturation automatisée.',
      techs: ['Vue.js', 'Laravel', 'MySQL', 'AWS']
    }
  ];
}

