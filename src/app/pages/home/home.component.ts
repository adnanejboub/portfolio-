import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="pt-20">
      <!-- Hero Section -->
      <section class="container mx-auto px-4 py-20">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div class="animate-fade-in">
            <h1 class="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Ingénierie logicielle &<br/>
              <span class="text-primary-600">Architecture Cloud</span>
            </h1>
            <p class="text-xl text-gray-600 mb-8 leading-relaxed">
              Je construis des ponts entre besoins complexes et solutions techniques élégantes. 
              Spécialisé dans le développement full-stack et l'infrastructure cloud, je transforme 
              vos idées en applications performantes et scalables.
            </p>
            <div class="flex flex-col sm:flex-row gap-4">
              <a routerLink="/projects" class="btn-primary text-center">Voir mes projets</a>
              <a routerLink="/contact" class="btn-secondary text-center">Contactez-moi</a>
            </div>
          </div>
          <div class="relative animate-slide-in-right">
            <div class="relative z-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl p-8 shadow-2xl">
              <div class="bg-white rounded-lg p-6 shadow-lg">
                <div class="flex items-center space-x-2 mb-4">
                  <div class="w-3 h-3 rounded-full bg-red-500"></div>
                  <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div class="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <pre class="text-sm text-gray-800 font-mono"><code>{{ codeExample }}</code></pre>
              </div>
            </div>
            <div class="absolute -top-4 -right-4 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
            <div class="absolute -bottom-4 -left-4 w-72 h-72 bg-secondary-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
          </div>
        </div>
      </section>

      <!-- Expertise Technique Section -->
      <section class="bg-gray-50 py-20">
        <div class="container mx-auto px-4">
          <div class="text-center mb-16">
            <h2 class="section-title">Expertise Technique</h2>
            <p class="section-subtitle mx-auto">
              Une palette complète de compétences pour répondre à tous vos besoins technologiques
            </p>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="card group">
              <div class="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors">
                <svg class="w-8 h-8 text-primary-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-4">Frontend Development</h3>
              <p class="text-gray-600 mb-4">
                Interfaces utilisateur modernes et réactives avec les dernières technologies.
              </p>
              <ul class="space-y-2 text-gray-600">
                <li class="flex items-center">
                  <span class="text-primary-600 mr-2">✓</span>
                  React, Angular, Vue.js
                </li>
                <li class="flex items-center">
                  <span class="text-primary-600 mr-2">✓</span>
                  TypeScript, JavaScript ES6+
                </li>
                <li class="flex items-center">
                  <span class="text-primary-600 mr-2">✓</span>
                  Tailwind CSS, Material Design
                </li>
              </ul>
            </div>

            <div class="card group">
              <div class="w-16 h-16 bg-secondary-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-secondary-600 transition-colors">
                <svg class="w-8 h-8 text-secondary-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"/>
                </svg>
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-4">Backend Architecture</h3>
              <p class="text-gray-600 mb-4">
                APIs robustes et architectures scalables pour applications enterprise.
              </p>
              <ul class="space-y-2 text-gray-600">
                <li class="flex items-center">
                  <span class="text-secondary-600 mr-2">✓</span>
                  Node.js, Python, Java
                </li>
                <li class="flex items-center">
                  <span class="text-secondary-600 mr-2">✓</span>
                  REST, GraphQL, Microservices
                </li>
                <li class="flex items-center">
                  <span class="text-secondary-600 mr-2">✓</span>
                  PostgreSQL, MongoDB, Redis
                </li>
              </ul>
            </div>

            <div class="card group">
              <div class="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors">
                <svg class="w-8 h-8 text-primary-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/>
                </svg>
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-4">DevOps & Cloud</h3>
              <p class="text-gray-600 mb-4">
                Infrastructure as Code et déploiement automatisé sur AWS, Azure, GCP.
              </p>
              <ul class="space-y-2 text-gray-600">
                <li class="flex items-center">
                  <span class="text-primary-600 mr-2">✓</span>
                  Docker, Kubernetes, CI/CD
                </li>
                <li class="flex items-center">
                  <span class="text-primary-600 mr-2">✓</span>
                  AWS, Azure, Terraform
                </li>
                <li class="flex items-center">
                  <span class="text-primary-600 mr-2">✓</span>
                  Monitoring & Observability
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- Projets Récents Section -->
      <section class="py-20">
        <div class="container mx-auto px-4">
          <div class="flex justify-between items-center mb-16">
            <div>
              <h2 class="section-title">Projets Récents</h2>
              <p class="section-subtitle">
                Une sélection de mes réalisations les plus marquantes
              </p>
            </div>
            <a routerLink="/projects" class="text-primary-600 hover:text-primary-700 font-semibold hidden md:block">
              Voir GitHub →
            </a>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div *ngFor="let project of featuredProjects" class="card overflow-hidden">
              <div class="h-48 bg-gradient-to-br from-primary-400 to-primary-600 mb-4 rounded-lg"></div>
              <h3 class="text-xl font-bold text-gray-900 mb-2">{{ project.title }}</h3>
              <p class="text-gray-600 mb-4">{{ project.description }}</p>
              <div class="flex flex-wrap gap-2 mb-4">
                <span *ngFor="let tech of project.techs" 
                      class="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                  {{ tech }}
                </span>
              </div>
              <a routerLink="/projects" class="text-primary-600 hover:text-primary-700 font-semibold">
                Voir détails →
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Contact CTA Section -->
      <section class="bg-primary-600 text-white py-20">
        <div class="container mx-auto px-4 text-center">
          <h2 class="text-4xl md:text-5xl font-bold mb-6">Parlons de votre projet</h2>
          <p class="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            Prêt à transformer vos idées en réalité ? Discutons de votre prochain projet innovant.
          </p>
          <a routerLink="/contact" class="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl inline-block transform hover:-translate-y-0.5">
            Discuter de votre projet
          </a>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .animation-delay-2000 {
      animation-delay: 2s;
    }
  `]
})
export class HomeComponent {
  codeExample = `const engineer = {
  name: "Ingénieur Informatique",
  skills: ["Full-Stack", "Cloud", "DevOps"],
  passion: "Solutions innovantes"
};`;

  featuredProjects = [
    {
      title: 'Plateforme de Testing Algo',
      description: 'Solution complète de test algorithmique avec interface intuitive et analytics avancés.',
      techs: ['Angular', 'Node.js', 'MongoDB']
    },
    {
      title: 'Système de Gestion Hospitalière',
      description: 'Application web pour la gestion complète des ressources hospitalières.',
      techs: ['React', 'Python', 'PostgreSQL']
    },
    {
      title: 'Marketplace B2B',
      description: 'Plateforme e-commerce B2B avec système de commandes et facturation automatisée.',
      techs: ['Vue.js', 'Laravel', 'MySQL']
    }
  ];
}

