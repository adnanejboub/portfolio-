import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="pt-20 pb-20">
      <!-- Hero Section -->
      <section class="container mx-auto px-4 py-16">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            À propos de moi
          </h1>
          <p class="text-2xl text-gray-600 italic mb-8">
            "Je construis des ponts entre besoins complexes et solutions techniques élégantes."
          </p>
          <p class="text-xl text-gray-600 leading-relaxed">
            Passionné par l'innovation technologique, j'allie expertise technique et vision stratégique 
            pour créer des solutions qui résolvent des problèmes réels et génèrent de la valeur.
          </p>
        </div>
      </section>

      <!-- Mon Parcours -->
      <section class="bg-gray-50 py-20">
        <div class="container mx-auto px-4">
          <div class="max-w-4xl mx-auto">
            <h2 class="section-title">Mon Parcours</h2>
            <div class="prose prose-lg max-w-none">
              <p class="text-gray-600 mb-6 leading-relaxed">
                Diplômé en Ingénierie Informatique, j'ai développé une expertise approfondie dans le 
                développement full-stack et l'architecture cloud au fil de mes années d'expérience. 
                Mon parcours m'a conduit à travailler sur des projets variés, allant des startups 
                innovantes aux grandes entreprises, toujours avec le même objectif : créer des solutions 
                robustes, scalables et centrées sur l'utilisateur.
              </p>
              <p class="text-gray-600 mb-6 leading-relaxed">
                J'ai une passion particulière pour les architectures microservices, le cloud computing 
                et les pratiques DevOps modernes. Mon approche combine rigueur technique, innovation 
                et pragmatisme pour livrer des produits de qualité qui répondent aux besoins métier.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Ma Philosophie de Travail -->
      <section class="py-20">
        <div class="container mx-auto px-4">
          <div class="text-center mb-16">
            <h2 class="section-title">Ma Philosophie de Travail</h2>
            <p class="section-subtitle mx-auto">
              Les valeurs qui guident mon approche professionnelle
            </p>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div class="card text-center">
              <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg class="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-4">Qualité & Rigueur</h3>
              <p class="text-gray-600">
                Code propre, tests complets et documentation exhaustive. Chaque ligne de code est 
                écrite avec attention et chaque décision technique est réfléchie.
              </p>
            </div>

            <div class="card text-center">
              <div class="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg class="w-8 h-8 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-4">Transparence</h3>
              <p class="text-gray-600">
                Communication claire et honnête à chaque étape du projet. Vous êtes informé des 
                avancées, des défis rencontrés et des solutions proposées.
              </p>
            </div>

            <div class="card text-center">
              <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg class="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-4">Pragmatisme</h3>
              <p class="text-gray-600">
                Solutions adaptées aux contraintes réelles. Je privilégie l'efficacité et la 
                simplicité, en évitant la sur-ingénierie tout en gardant la qualité.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Expérience Professionnelle -->
      <section class="bg-gray-50 py-20">
        <div class="container mx-auto px-4">
          <div class="max-w-4xl mx-auto">
            <h2 class="section-title mb-16">Expérience Professionnelle</h2>
            
            <div class="space-y-8">
              <div class="bg-white rounded-xl p-6 shadow-lg">
                <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <h3 class="text-2xl font-bold text-gray-900">Senior Fullstack Engineer</h3>
                  <span class="text-primary-600 font-semibold">2022 - Présent</span>
                </div>
                <p class="text-gray-600 font-medium mb-2">Freelance / Consultant</p>
                <p class="text-gray-600">
                  Développement d'applications web complexes pour clients variés. Architecture et 
                  mise en place de solutions cloud scalables. Mentoring d'équipes techniques et 
                  conduite de projets agiles.
                </p>
              </div>

              <div class="bg-white rounded-xl p-6 shadow-lg">
                <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <h3 class="text-2xl font-bold text-gray-900">Lead Developer</h3>
                  <span class="text-primary-600 font-semibold">2020 - 2022</span>
                </div>
                <p class="text-gray-600 font-medium mb-2">Tech Company</p>
                <p class="text-gray-600">
                  Direction technique d'une équipe de 5 développeurs. Conception et implémentation 
                  d'une architecture microservices. Migration vers le cloud et optimisation des performances.
                </p>
              </div>

              <div class="bg-white rounded-xl p-6 shadow-lg">
                <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <h3 class="text-2xl font-bold text-gray-900">Ingénieur Logiciel</h3>
                  <span class="text-primary-600 font-semibold">2018 - 2020</span>
                </div>
                <p class="text-gray-600 font-medium mb-2">Startup Innovation</p>
                <p class="text-gray-600">
                  Développement full-stack d'une plateforme SaaS. Mise en place de l'infrastructure 
                  DevOps et des pipelines CI/CD. Collaboration étroite avec le produit et le design.
                </p>
              </div>

              <div class="bg-white rounded-xl p-6 shadow-lg">
                <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <h3 class="text-2xl font-bold text-gray-900">Master en Ingénierie Informatique</h3>
                  <span class="text-primary-600 font-semibold">2016 - 2018</span>
                </div>
                <p class="text-gray-600 font-medium mb-2">Université Technique</p>
                <p class="text-gray-600">
                  Spécialisation en architecture logicielle et systèmes distribués. Mémoire sur 
                  l'optimisation des performances dans les applications cloud.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section class="py-20">
        <div class="container mx-auto px-4 text-center">
          <h2 class="text-4xl font-bold text-gray-900 mb-6">Prêt à lancer votre prochain projet ?</h2>
          <p class="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Discutons de vos besoins et explorons ensemble les meilleures solutions pour votre entreprise.
          </p>
          <a routerLink="/contact" class="btn-primary inline-block">
            Discuter de votre projet
          </a>
        </div>
      </section>
    </div>
  `,
  styles: []
})
export class AboutComponent {
}

