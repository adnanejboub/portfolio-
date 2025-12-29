import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="pt-20 pb-20">
      <!-- Hero Section -->
      <section class="container mx-auto px-4 py-16">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Compétences
          </h1>
          <p class="text-xl text-gray-600 leading-relaxed">
            Un arsenal technologique complet pour vos projets
          </p>
        </div>
      </section>

      <!-- Frontend Development -->
      <section class="py-20">
        <div class="container mx-auto px-4">
          <h2 class="section-title mb-12">Frontend Development</h2>
          <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            <div *ngFor="let skill of frontendSkills" class="card text-center">
              <div class="text-4xl mb-4">{{ skill.icon }}</div>
              <h3 class="font-semibold text-gray-900">{{ skill.name }}</h3>
            </div>
          </div>
        </div>
      </section>

      <!-- Backend & Infrastructure -->
      <section class="bg-gray-50 py-20">
        <div class="container mx-auto px-4">
          <h2 class="section-title mb-12">Backend & Infrastructure</h2>
          <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            <div *ngFor="let skill of backendSkills" class="card text-center">
              <div class="text-4xl mb-4">{{ skill.icon }}</div>
              <h3 class="font-semibold text-gray-900">{{ skill.name }}</h3>
            </div>
          </div>
        </div>
      </section>

      <!-- Outils & Méthodologie -->
      <section class="py-20">
        <div class="container mx-auto px-4">
          <h2 class="section-title mb-12">Outils & Méthodologie</h2>
          <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            <div *ngFor="let skill of toolsSkills" class="card text-center">
              <div class="text-4xl mb-4">{{ skill.icon }}</div>
              <h3 class="font-semibold text-gray-900">{{ skill.name }}</h3>
            </div>
          </div>
        </div>
      </section>

      <!-- Au-delà du Code -->
      <section class="bg-gray-50 py-20">
        <div class="container mx-auto px-4">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 class="section-title mb-6">Au-delà du Code</h2>
              <p class="text-xl text-gray-600 mb-8">
                Les compétences humaines qui font la différence dans la réussite d'un projet
              </p>
              <ul class="space-y-4">
                <li class="flex items-start">
                  <svg class="w-6 h-6 text-primary-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  <div>
                    <h3 class="font-semibold text-gray-900 mb-1">Résolution de problèmes</h3>
                    <p class="text-gray-600">Approche analytique et créative pour identifier et résoudre les défis techniques complexes</p>
                  </div>
                </li>
                <li class="flex items-start">
                  <svg class="w-6 h-6 text-primary-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                  </svg>
                  <div>
                    <h3 class="font-semibold text-gray-900 mb-1">Communication Technique</h3>
                    <p class="text-gray-600">Capacité à expliquer des concepts techniques complexes à des publics variés</p>
                  </div>
                </li>
                <li class="flex items-start">
                  <svg class="w-6 h-6 text-primary-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                  </svg>
                  <div>
                    <h3 class="font-semibold text-gray-900 mb-1">Esprit d'équipe</h3>
                    <p class="text-gray-600">Collaboration efficace, partage de connaissances et support aux membres de l'équipe</p>
                  </div>
                </li>
                <li class="flex items-start">
                  <svg class="w-6 h-6 text-primary-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  <div>
                    <h3 class="font-semibold text-gray-900 mb-1">Gestion de projet</h3>
                    <p class="text-gray-600">Organisation, planification et suivi efficace des projets avec méthodes agiles</p>
                  </div>
                </li>
              </ul>
            </div>
            <div class="relative">
              <div class="bg-gradient-to-br from-primary-400 to-secondary-500 rounded-2xl p-8 h-96 flex items-center justify-center">
                <div class="text-white text-6xl font-bold opacity-50">💻</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section class="bg-secondary-600 text-white py-20">
        <div class="container mx-auto px-4 text-center">
          <h2 class="text-4xl font-bold mb-6">Besoin de ces compétences pour votre équipe ?</h2>
          <p class="text-xl mb-8 text-secondary-100 max-w-2xl mx-auto">
            Discutons de la meilleure façon d'intégrer mon expertise à votre projet.
          </p>
          <a routerLink="/contact" class="bg-white text-secondary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl inline-block transform hover:-translate-y-0.5">
            Me contacter
          </a>
        </div>
      </section>
    </div>
  `,
  styles: []
})
export class SkillsComponent {
  frontendSkills = [
    { name: 'React', icon: '⚛️' },
    { name: 'Angular', icon: '🅰️' },
    { name: 'Vue.js', icon: '💚' },
    { name: 'TypeScript', icon: '📘' },
    { name: 'JavaScript', icon: '📜' },
    { name: 'HTML/CSS', icon: '🎨' },
    { name: 'Tailwind CSS', icon: '🌊' },
    { name: 'Next.js', icon: '▲' },
    { name: 'Sass', icon: '💅' },
    { name: 'Webpack', icon: '📦' },
    { name: 'Jest', icon: '🧪' },
    { name: 'Storybook', icon: '📚' }
  ];

  backendSkills = [
    { name: 'Node.js', icon: '🟢' },
    { name: 'Python', icon: '🐍' },
    { name: 'Java', icon: '☕' },
    { name: 'PostgreSQL', icon: '🐘' },
    { name: 'MongoDB', icon: '🍃' },
    { name: 'Redis', icon: '🔴' },
    { name: 'GraphQL', icon: '🔷' },
    { name: 'REST API', icon: '🌐' },
    { name: 'Docker', icon: '🐳' },
    { name: 'Kubernetes', icon: '☸️' },
    { name: 'AWS', icon: '☁️' },
    { name: 'Azure', icon: '🔷' }
  ];

  toolsSkills = [
    { name: 'Git', icon: '🔀' },
    { name: 'GitHub', icon: '🐙' },
    { name: 'GitLab', icon: '🦊' },
    { name: 'Jira', icon: '🎯' },
    { name: 'Figma', icon: '🎨' },
    { name: 'VS Code', icon: '💻' },
    { name: 'Postman', icon: '📮' },
    { name: 'Jenkins', icon: '🤖' },
    { name: 'Terraform', icon: '🏗️' },
    { name: 'Linux', icon: '🐧' },
    { name: 'Agile', icon: '🔄' },
    { name: 'Scrum', icon: '📋' }
  ];
}

