# NDIAYE IMMOBILIER 3D

Site vitrine immobilier premium, conçu en React, Vite et React Three Fiber.

## Fonctionnalités
- Scène architecturale 3D interactive.
- Présentation responsive desktop et mobile.
- Cartes immobilières de démonstration et filtres Sénégal / International.
- Favoris côté navigateur (état de session).
- Simulateur indicatif de mensualité.
- Déploiement automatique sur GitHub Pages à chaque push sur `main`.

## Développement local
```bash
npm install
npm run dev
```

## Production
```bash
npm run build
npm run preview
```

## GitHub Pages
Le workflow `.github/workflows/deploy.yml` construit le projet et publie le dossier `dist`.

Dans GitHub : **Settings → Pages → Build and deployment → Source : GitHub Actions**.

URL attendue : https://ameth9ndiaye535-a11y.github.io/ndiaye-immobilier-3d/

## À personnaliser avant une mise en service commerciale
- Remplacer les annonces, photos, prix et caractéristiques de démonstration par des biens vérifiés.
- Ajouter les coordonnées officielles et le canal de contact.
- Ajouter les mentions légales, politique de confidentialité et conditions applicables.
- Vérifier les droits d'utilisation des photos et obtenir les autorisations nécessaires.

**Important :** les propriétés et montants actuellement affichés sont fictifs et servent uniquement à présenter le design et les fonctionnalités. Le simulateur n'est pas une offre bancaire.