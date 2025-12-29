# Portfolio - Ingénieur en Informatique

Portfolio professionnel moderne construit avec Angular, Tailwind CSS et design moderne.

## 🚀 Technologies utilisées

- **Angular 17** - Framework frontend
- **Tailwind CSS** - Framework CSS utility-first
- **TypeScript** - Langage de programmation
- **Angular Router** - Navigation entre les pages

## 📦 Installation

1. Installer les dépendances :
```bash
npm install
```

2. Démarrer le serveur de développement :
```bash
npm start
```

3. Ouvrir le navigateur sur `http://localhost:4200`

## 🏗️ Structure du projet

```
src/
├── app/
│   ├── components/
│   │   ├── header/     # Composant header/navigation
│   │   └── footer/     # Composant footer
│   ├── pages/
│   │   ├── home/       # Page d'accueil
│   │   ├── about/      # Page À propos
│   │   ├── skills/     # Page Compétences
│   │   ├── projects/   # Page Projets
│   │   └── contact/    # Page Contact
│   ├── app.component.ts
│   └── app.routes.ts
├── styles.css          # Styles globaux avec Tailwind
└── index.html
```

## 🎨 Personnalisation

Le portfolio est entièrement personnalisable :

- Modifiez les données dans les composants (projets, compétences, expérience)
- Personnalisez les couleurs dans `tailwind.config.js`
- Ajoutez vos propres images dans `src/assets/`
- Modifiez le contenu des pages selon vos besoins

## 📝 Build pour production

```bash
npm run build
```

Les fichiers de production seront dans le dossier `dist/portfolio/`

## 📄 Licence

Ce projet est sous licence MIT.

