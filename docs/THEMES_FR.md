# Thèmes du dashboard — Pinguin BOAT

> Six palettes soignées : trois gratuites et trois réservées aux soutiens. Le choix est sauvegardé dans le navigateur.

---

## 1. Les six thèmes

| Identifiant | Nom | Fond | Encre | Accent | Portée |
|-------------|-----|------|-------|--------|--------|
| `classic` | Classique | `#1b1b19` | `#ded1bf` | `#e08a4c` | Gratuit (défaut) |
| `dark` | Sombre | `#17181c` | `#e4e6eb` | `#c3c8d4` | Gratuit |
| `light` | Clair | `#f4f0e6` | `#26231e` | `#a04f1e` | Gratuit |
| `catppuccin` | Catppuccin | `#1e1e2e` | `#cdd6f4` | `#cba6f7` | Soutien |
| `dracula` | Dracula | `#282a36` | `#f8f8f2` | `#bd93f9` | Soutien |
| `nord` | Nord | `#2e3440` | `#eceff4` | `#88c0d0` | Soutien |

`classic` est le thème appliqué par défaut. Il prolonge l'identité « editorial quiet » : papier chaud, encre claire et un seul accent braise.

Les palettes retirées (`oled`, `everforest`, `tokyo-night`, `rose-pine`, `gruvbox`, `kanagawa`, `one-dark`) sont automatiquement remplacées par `classic` lors de la lecture d'un ancien réglage. Aucune configuration n'est perdue.

---

## 2. Changer de thème

Depuis le dashboard : ouvrez le **menu avatar** en haut à droite, puis **Thème**.

Depuis la console du navigateur :

```javascript
localStorage.setItem('pinguin-theme', 'nord');
window.location.reload();
```

Le réglage est stocké sous la clé `pinguin-theme`. Les trois palettes « soutien » ne s'appliquent que si `pinguin-supporter` vaut `1`.

---

## 3. Accessibilité et contraste

Tous les thèmes visent un contraste d'au moins 4,5:1 pour le texte courant et 3:1 pour les grands titres. Le focus est un trait de 2 px de la couleur d'accent, avec un décalage de 2 px.

- `classic` et `light` conservent la palette chaude d'origine.
- `dark` offre un contraste élevé sur fond anthracite.
- `catppuccin`, `dracula` et `nord` sont des palettes communautaires soignées, sans effet de brillance.

Le respect de `prefers-reduced-motion` est identique pour tous les thèmes.

---

## 4. API du thème (développeurs)

Le paquet `@pinguin/shared` exporte la registry :

```typescript
import { getTheme, THEME_LIST, isThemeAllowed } from '@pinguin/shared';

const theme = getTheme('nord');
const available = THEME_LIST.filter((t) => isThemeAllowed(t, true));
```

`applyTheme` est fourni par `@pinguin/ui` et injecte les variables CSS sur le document. Les couleurs de chaque palette sont définies une seule fois, dans `packages/shared/src/themes.ts`, et répliquées en CSS dans `apps/web/styles/globals.css`.
