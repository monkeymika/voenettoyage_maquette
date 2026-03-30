# CLAUDE.md — Voenettoyage

## Projet
Refonte complète du site voenettoyage.fr (Val d'Oise Entretien) pour l'agence Skypeo.

## Stack technique
- HTML5 vanilla + Tailwind CDN (Play CDN)
- CSS custom : `css/main.css`
- JS vanilla : `js/main.js`
- Aucun framework, aucun build step requis

## Skills appliqués
- `high-end-visual-design` — Design Awwwards-tier
- `redesign-existing-projects` — Refonte depuis l'existant
- `stitch-design-taste` — Système design anti-générique
- `full-output-enforcement` — Code complet sans placeholder
- `design-taste-frontend` — Goût design frontend

## Design System
- **Vibe** : Soft Structuralism (fond Zinc-50, ombres douces)
- **Layout** : Editorial Split hero + Bento asymétrique services
- **Police** : Plus Jakarta Sans (Inter INTERDIT)
- **Accent** : #1E40AF (bleu profond, UN SEUL accent)
- **Texte principal** : #18181B (Zinc-950, jamais #000000 pur)
- **Canvas** : #FAFAFA
- **Cards** : Double-bezel (outer shell + inner core)
- **Motion** : cubic-bezier(0.32, 0.72, 0, 1)
- **Nav** : Floating glass pill + hamburger morph en X

## Fichiers principaux
- `index.html` — Page d'accueil
- `a-propos.html` — À propos
- `nettoyage-locaux.html` — Nettoyage de locaux
- `nettoyage-sols.html` — Nettoyage de sols
- `nettoyage-fin-chantier.html` — Fin de chantier
- `nettoyage-industriel.html` — Nettoyage industriel
- `contact.html` — Formulaire de contact
- `css/main.css` — Tous les styles (variables, composants, responsive)
- `js/main.js` — Interactions (sidebar, scroll reveal, form validation)
- `images/` — Toutes les images du client (webp)

## Client
- **Nom** : Val d'Oise Entretien (VOE)
- **Adresse** : 7 Rue du Clos Pollet, 95620 Parmain
- **Horaires** : Lun-Ven 08:30-18:00, Sam-Dim fermé
- **Fondé** : 1980 (40+ ans d'expérience)
- **Slogan** : "Notre mission, votre satisfaction"

## Décisions importantes
- Inter est BANNI → Plus Jakarta Sans
- Pas de 3 cards égales → Bento asymétrique (1.5fr + 1fr + 1fr)
- Hero non centré → Editorial Split gauche/droite
- Un seul accent couleur (#1E40AF)
- `min-h-[100dvh]` au lieu de `h-screen`
- Sidebar off-canvas avec swipe-to-close sur mobile
