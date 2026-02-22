# VoltCoach Pro - SaaS Fitness Coaches

Projet Next.js complet (App Router) pour un SaaS coach fitness, prêt à déployer sur Vercel.

## Fonctionnalités incluses

- Landing premium avec hero dynamique + CTA essai gratuit
- Section fonctionnalités avec effets 3D interactifs
- Dashboard utilisateur:
  - Liste des clients
  - Création/édition de programme
  - Graphique de suivi des performances
  - Messagerie coach-client
  - Paiement Stripe/PayPal (endpoint mock)
- Page produit/service:
  - Vidéo démo
  - Témoignages
  - Pricing mensuel
  - Boutons d'inscription
- Authentification (login/register mock)
- Dashboard admin
- Export CSV clients + performances via API
- Responsive mobile/desktop
- SEO de base (`metadata` Next.js)

## Lancer en local

```bash
npm install
npm run dev
```

Ouvrir `http://localhost:3000`.

## Déploiement Vercel

1. Push le projet sur GitHub
2. Import du repo sur Vercel
3. Framework détecté automatiquement: Next.js
4. Build command: `next build` (par défaut)
5. Deploy

## Arborescence principale

- `app/page.js` (Accueil)
- `app/produit/page.js` (Produit / service)
- `app/dashboard/page.js` (Dashboard utilisateur)
- `app/admin/page.js` (Admin)
- `app/auth/page.js` (Connexion / Inscription)
- `app/api/*` (auth, checkout, export csv)
- `components/*` (UI réutilisable)
- `lib/data.js` (données mock)
