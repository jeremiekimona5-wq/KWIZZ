# DESIGN.md — KWIZZ (Arcade Battle)

> Document de direction visuelle et système de design pour **KWIZZ**, conforme aux règles `antislop-ui`.

---

## 1. Direction Visuelle : « Arcade Tactile »

KWIZZ adopte une esthétique **arcade physique et lisible** : surfaces mates, bordures franches, effet de profondeur par bordure inférieure épaisse (`border-b-4` à `border-b-[8px]`) et retour tactile au clic (`translate-y`).

### Ce qui est exclu
- Pas de fonds à grille de points ni de halos radiaux pleine page.
- Pas de glassmorphism (`backdrop-filter`) ni d'ombres floues diffuses sur les cartes.
- Pas d'eyebrow badge redondant au-dessus du `<h1>`.
- Pas d'animations en boucle infinie à but purement décoratif.

---

## 2. Palette & Tokens CSS

### Neutres (Dark par défaut & Light)

| Token | Dark (`[data-mode="dark"]`) | Light (`[data-mode="light"]`) | Usage |
| :--- | :--- | :--- | :--- |
| `--bg-base` | `#0c0d14` | `#f0f3fa` | Fond de page |
| `--hud-bg` | `#12131e` | `#f8f9fd` | Header, cartes internes, boîte question |
| `--card-surface` | `#181926` | `#ffffff` | Panneau principal, boutons d'options |
| `--card-border` | `#2c2e43` | `#d2d7eb` | Bordures et séparateurs |
| `--text-main` | `#ffffff` | `#14172a` | Texte principal |
| `--text-muted` | `#9ba1c0` | `#5a647d` | Libellés secondaires |

### États sémantiques
- **Succès / Facile** : `#2ed573` (bordure `#178a48` / `#0f5c30`)
- **Avertissement / Moyen** : `#ffa502`
- **Erreur / Hardcore / Abandon** : `#ff4757` / `#ef4444`

### Accents par univers (`[data-theme]`)
Un seul accent actif à la fois sur l'interface, piloté par `data-theme` sur `<html>` :

| Thème | `--accent` | `--accent-dark` | `--accent-glow` |
| :--- | :--- | :--- | :--- |
| `sport` | `#ff4757` | `#b81e2c` | `rgba(255, 71, 87, 0.28)` |
| `cinema` | `#ff9f1a` | `#b86e06` | `rgba(255, 159, 26, 0.28)` |
| `tech` | `#00d2e6` | `#008ba3` | `rgba(0, 210, 230, 0.28)` |
| `histoire` | `#9b6ef3` | `#683cb8` | `rgba(155, 110, 243, 0.28)` |
| `science` | `#05d98a` | `#02965f` | `rgba(5, 217, 138, 0.28)` |
| `musique` | `#ff3399` | `#b01060` | `rgba(255, 51, 153, 0.28)` |
| `culture` | `#f5b915` | `#b38304` | `rgba(245, 185, 21, 0.28)` |
| `gastronomie` | `#ff6b35` | `#ba3c0e` | `rgba(255, 107, 53, 0.28)` |

---

## 3. Typographie (2 polices maximum)

| Rôle | Police | Graisses | Usage |
| :--- | :--- | :--- | :--- |
| **Display** (`--font-title`) | `Russo One` | `400` | Logo, `<h1>`, titres d'écran, scores, compteurs, boutons d'action |
| **UI & Lecture** (`--font-game`) | `Fredoka` | `500`, `600`, `700` | Questions, options de réponse, sous-titres, modales |

- Ne pas changer la police par catégorie : la différenciation d'univers passe par `--accent`, l'icône et le titre.

---

## 4. Rayons, Élévation & Glow

- **Rayons (3 niveaux)** :
  - `rounded-xl` (`12px`) : boutons utilitaires, pilules HUD, sélecteur de difficulté.
  - `rounded-2xl` / `rounded-[20px]` (`16px`–`20px`) : cartes de catégorie, carte question, options de réponse, boutons CTA.
  - `rounded-[28px]` (`28px`) : conteneur principal (`main` / `section`).
- **Élévation tactile** : bordures pleines (`2px`–`3px`) + bordure basse renforcée (`border-b-4` à `border-b-[8px]`), sans ombre floue sur les cartes.
- **Dose de glow (R-13)** : `--accent-glow` est réservé exclusivement à **1 élément focal** sur l'accueil : la carte **Quiz du jour** (`.daily-card`).

---

## 5. Règles d'Icônes & Emojis (R-04)

- **Icônes d'UI** : uniquement des **SVG inline** (`stroke-width="2.2"`, `currentColor`) pour tous les contrôles : logo éclair, couronne HIGH, son ON/OFF, thème clair/sombre, globe langue, joker, drapeau d'abandon, rejouer, menu, partage social.
- **Emojis** : interdits dans les titres, libellés de boutons, badges textuels et notifications toast. Ils sont tolérés uniquement comme emblèmes des 8 catégories de quiz (`⚽`, `🎬`, `👾`, `🏰`, `🧪`, `🎸`, `📚`, `🍕`) et des vies/rangs en jeu.

---

## 6. Hiérarchie des Écrans & Rythme

1. **Header HUD** : Logo retour accueil à gauche ; Score HIGH + Son + Thème + Langue à droite.
2. **Écran d'accueil (`#menu-area`)** :
   - Titre `<h1>` direct (sans badge au-dessus).
   - Sélecteur de difficulté (`FACILE 15s` / `MOYEN 10s` / `HARDCORE 6s`).
   - Carte **Quiz du jour** pleine largeur (point focal unique).
   - Grille de 8 catégories (`2` colonnes mobile, `4` colonnes desktop).
   - Bandeau **Mes Badges** séparé par un filet pointillé (`border-dashed`).
3. **Arène de jeu (`#game-area`)** :
   - HUD en ligne (catégorie, vies, barre de timer, score, joker, abandon, combo).
   - Carte question centrée avec compteur positionné sur la bordure supérieure.
   - Grille `1` colonne (mobile) / `2×2` (desktop) pour les 4 options (`A`, `B`, `C`, `D`).
4. **Écran de résultat (`#result-area`)** :
   - Rang + Score final mis en avant.
   - Actions primaires (`REJOUER`, `MENU`) en boutons 3D pleins.
   - Rangée de partage social en hiérarchie secondaire, séparée par un filet pointillé.

---

## 7. Motion & Accessibilité

- **Durées** : transitions courtes (`100ms`–`200ms`) pour le retour tactile et les changements d'état ; respecter `@media (prefers-reduced-motion: reduce)`.
- **Sémantique & Clavier** : chaque élément interactif est un `<button type="button">` avec un anneau `:focus-visible` (`3px solid var(--accent)`).
- **Raccourcis en partie** : `1`–`4` ou `A`–`D` (répondre), `J` (joker 50/50), `Échap` (modale d'abandon).
