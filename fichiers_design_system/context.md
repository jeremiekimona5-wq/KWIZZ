# PLAN DE CONCETPTION

1. Génère le backend d'abord (Worker + D1)

Génère le frontend ensuite (HTML + GSAP)

Intègre les deux avec 

Teste et déploie


# Monetisation
 (apres mise a jour)

1. ​Publicités intermédiaires : Afficher une bannière publicitaire entre chaque série de questions.

2. ​Sponsorisation : Créer des quiz personnalisés pour des marques ou des événements locaux.

# OUTILS APRES ET PEENDANT CREATION


| Outil              | Usage                                    |
| ------------------ | ---------------------------------------- |
| GitHub Copilot     | Auto-completion IA dans VS Code / GitHub |
| GitHub Actions     | CI/CD pour build et deploy tes jeux      |
| GitHub Pages       | Héberger tes jeux gratuitement           |
| GitHub Discussions | Poser des questions à la communauté      |


# STACKS
| Élément     | Outil                           | Pourquoi                   |
| ----------- | ------------------------------- | -------------------------- |
| Structure   | HTML5                           | Sémantique, accessible     |
| Design      | CSS3 (Flexbox, Grid, Variables) | Moderne, responsive        |
| Logique     | JavaScript ES6+                 | Classes, modules, async    |
| Animations  | GSAP 3.12+                      | Pro, performant, timelines |
| Audio       | Howler.js                       | Simple, multi-formats      |
| Polices     | Google Fonts                    | Gratuit, CDN, large choix  |
| Hébergement | GitHub Pages                    | Gratuit, simple            |
| Versioning  | Git + GitHub                    | Indispensable              |

Plugins (ScrollTrigger, MorphSVG, etc.)

Classes pour structurer le code

Async/await pour charger les questions

Modules ES6 pour organiser le code

# STACK
┌─────────────────────────────────────────────────────┐
│  FRONTEND (Statique)                                │
│  • HTML + CSS + JS + GSAP + Howler                 │
│  • localStorage (backup local)                      │
│  • Appels API vers Workers                          │
│  • Hébergé sur Cloudflare Pages (gratuit)          │
└─────────────────────────────────────────────────────┘
                        ↓
              (appels API ~50ms)
                        ↓
┌─────────────────────────────────────────────────────┐
│  BACKEND (Serverless)                               │
│  • Cloudflare Workers (code backend)               │
│  • Cloudflare D1 (base de données SQLite)          │
│  • Gratuit : 100k req/jour + 5M lectures/mois    │
└─────────────────────────────────────────────────────┘

| Bibliothèque        | Type      | Usage                            |
| ------------------- | --------- | -------------------------------- |
| DOM + CSS           | Native    | UI simple (menus, scores)        |
| React / Vue         | Framework | UI complexe (inventaires, shops) |
| Tweakpane / dat.GUI | Debug     | UI de debug (params, cheats)     |

# LANGUES:
1. FRANCAIS
2. ANGLAIS


# MECANIQUES DE JEU:
1. Classement(pour prochaine mise a jour)
2. SCORE APPARAISSANT A LA FIN ou si l utilisateur abondonnent
3. EFFETS VISUELS ET MUSICAUX
4. 

# MECANIQUES IMPORTANTES POUR MVP
1. prevoir un espace pour les pubs( qui viendront apres mise a jour)


1. POSSIBILITé d enregistrer son score( si il CREE UN COMPTE)
2. 

Creer une MVP VIABLE LE PLUS RAPIDEMENT POSSIBLLE, pour obtenir les feedbacks,tests et monetisation plus tard


# A SAVOIR
1. comment rendre ce jeu addictif?



| GameBench     | Performance et profiling      | Gratuit - Pro |