# Handoff Design — Zozz Life (jeu coopératif navigateur)

## Vue d'ensemble

**Zozz Life** est un jeu coopératif par navigateur (mobile-first, PWA installable) pour
10 joueurs max. Ils construisent et décorent ensemble une **demeure commune** en accomplissant
jusqu'à **3 actions par cycle de 12h**. Le design s'inspire des jeux sociaux isométriques
type Habbo Hotel — pixel art, contours noirs marqués, ombres dures, teintes chaudes et saturées.

---

## À propos des fichiers de design

Les fichiers HTML fournis (`Zozz Life - Visuels.html` + `zozz-app.jsx`) sont des
**maquettes haute-fidélité** réalisées en React/JSX dans l'outil de design. Ils montrent
le rendu visuel attendu, les composants, la typographie, les couleurs et les flux de navigation
**mais ne sont pas du code de production à copier directement**.

La mission est de **recréer ces interfaces dans la stack cible React + Firebase**, en
appliquant les mêmes couleurs, espacements et comportements décrits dans ce document.

---

## Fidelité : haute (hifi)

Les maquettes sont pixel-accurate :
- Couleurs finales (hex documentés ci-dessous)
- Typographie finale (Pixel Six + VT323 via Google Fonts/self-hosted)
- Espacements et rayons de bords exacts
- Comportements hover/press documentés
- Contenu/copies finaux (en français)

---

## Stack cible

| Couche | Choix |
|---|---|
| Frontend | **React** (hooks, context) |
| Styling | CSS-in-JS ou modules CSS (reproduire les tokens ci-dessous) |
| Backend/DB | **Firebase Firestore** (Realtime + Auth) |
| Deploy | **Netlify** (gratuit) |
| PWA | `manifest.json` + service worker |
| Responsive | Mobile-first, `360px` de base, tablette/PC en bonus |

---

## Structure de données Firebase

```
/users/{userId}
  - name           : string   // blaze affiché
  - surnom         : string   // surnom affiché
  - seed           : 0–4      // skin de l'avatar
  - cosmetics_equipped : { shirt, pants, shoes, hair, hat, glasses }
  - cosmetics_unlocked : string[]  // ids des items débloqués
  - actions_this_cycle : string[]  // max 3 ids, reset toutes les 12h
  - last_cycle_start : timestamp

/game_state (singleton)
  - habitat_level  : 1–9      // 1=Tente … 9=Royaume
  - habitat_pez    : number   // Pez accumulés vers le prochain palier
  - pez_total      : number   // Pez en caisse commune
  - frigo_count    : number   // plateaux repas disponibles (max 60)
  - energy_base    : number   // énergie de construction (max 10)
  - zones          : {
      potager:  { level:1–9, points:0–100, unlocked:bool }
      parking:  { level:1–9, points:0–100, unlocked:bool }
      piscine:  { level:1–9, points:0–100, unlocked:bool }
      jacuzzi:  { … }
      spa:      { … }
      sport:    { … }
      foret:    { … }
      lac:      { … }
      plage:    { … }
    }
  - furniture      : { [itemId]: count }  // inventaire mobilier

/actions_log/{logId}
  - timestamp      : timestamp
  - user_id        : string
  - action_type    : string   // voir liste des 10 actions
  - result         : object   // ex. { pez_gained:10 }

/cosmetics_global
  - unlocked_items : string[]  // pool collectif débloqué pour toute la bande
```

---

## Mécanique de jeu

### Ressources
| Ressource | Icône | Gain | Usage |
|---|---|---|---|
| **Pez** | pièce dorée | Au taf (+10), Danser×2 | Construction, mobilier |
| **Plateaux repas** | couverts | Faire les courses (+10) | Manger (−1) |
| **Énergie construction** | pousse verte | Récolter (quand potager full) | Construire les zones |

### Cycle temporel
- Reset toutes les 12h : 02h–14h / 14h–02h
- Chaque joueur : **3 actions max par cycle, toutes différentes**
- Si 0 action restante : afficher écran de fin de cycle avec countdown

### Les 10 actions
| ID | Label | Coût | Effet |
|---|---|---|---|
| `taf` | Au taf | 1 énergie | +10 Pez |
| `courses` | Faire les courses | 1 énergie | +10 plateaux (frigo commun) |
| `manger` | Manger | 1 énergie | −1 plateau du frigo |
| `reposer` | Se reposer | 1 énergie | +1 cosmétique aléatoire pour **toute la bande** |
| `construire` | Construire | 1 énergie | Choisir cible (habitat ou zone) → accumule Pez vers déverrouillage |
| `amenager` | Aménager | 1 énergie | Ouvre le shop de mobilier |
| `danser` | Danser | 1 énergie | Double l'action **suivante** du joueur dans ce cycle |
| `cultiver` | Cultiver | 1 énergie | Ajoute points au potager (quand full → ressource récoltable) |
| `recolter` | Récolter | 1 énergie + potager full | +1 énergie construction à la base commune |
| `explorer` | Explorer | 1 énergie | Découvre prochaines améliorations/zones (hint contenu) |

### Règle "Danser"
Si les 3 actions du cycle sont [A, `danser`, B], l'action B reçoit un multiplicateur ×2.
Exemples : `taf` = +20 Pez / `courses` = +20 plateaux. L'action `danser` elle-même ne se double pas.

### Habitat — 9 paliers
| Niv. | Nom | Coût Pez (à définir) |
|---|---|---|
| 1 | Tente | — (départ) |
| 2 | Cabane | ~200 |
| 3 | Appartement | ~500 |
| 4 | Maison | ~1000 |
| 5 | Villa | ~2000 |
| 6 | Hôtel | ~4000 |
| 7 | Manoir | ~7500 |
| 8 | Château | ~12000 |
| 9 | Royaume | ~20000 |

### Zones extérieures — 9 zones × 9 niveaux
Chaque zone = débloquée avec des Pez (coût croissant), puis montée de niveau avec énergie construction.

| Zone | Coût débloc. | Actions liées |
|---|---|---|
| Potager | gratuit (départ) | Cultiver, Récolter |
| Parking | ~500 Pez | — |
| Piscine | ~800 Pez | — |
| Jacuzzi | ~1 200 Pez | — |
| Spa | ~1 600 Pez | — |
| Salle de sport | ~2 000 Pez | — |
| Forêt | ~2 600 Pez | — |
| Lac | ~3 200 Pez | — |
| Plage privée | ~4 000 Pez | — |

---

## Écrans

### 1 — Login / code d'accès

**But :** accéder à la session privée du groupe.

**Layout (360×780) :**
```
┌─────────────────────────────┐
│  StatusBar (dark, h:30)     │
│                             │
│   [image scene plein cadre] │
│   + scrim gradient          │
│                             │
│   [Logo Zozz w:230]         │
│   "La demeure de la bande"  │
│                             │
│   ─────────── bas ───────── │
│   label: CODE D'ACCÈS...    │
│   [input mono, texte centré]│
│   [Bouton primaire plein]   │
│   texte aide (petit)        │
│                             │
│  HomeIndicator (h:18)       │
└─────────────────────────────┘
```

**Composants :**
- **Background image** : scène isométrique pixel-art plein cadre (`objectFit:cover`), `imageRendering:pixelated`
- **Scrim** : `linear-gradient(rgba(26,18,6,.15), rgba(26,18,6,.78))` overlay
- **Logo** : `assets/zozz-logo.png`, `width:230px`, `drop-shadow(3px 4px 0 rgba(26,18,6,.4))`
- **Tagline** : `font-family:PixelSix Text`, `font-size:17px`, `font-weight:700`, `color:#fff`, `text-shadow:1px 2px 0 rgba(26,18,6,.6)`
- **Label input** : caps, `font-size:11px`, `letter-spacing:.5px`, `color:rgba(255,255,255,.85)`
- **Input** : `background:#FFF`, `border:2px solid #1A1206`, `border-radius:6px`, `box-shadow:inset 0 2px 0 0 rgba(26,18,6,.18)`, `font-family:VT323`, `font-size:22px`, `letter-spacing:2px`, `text-align:center`
- **Bouton primaire** : `background:linear-gradient(#FFE45C, #FFC81A)`, `border:3px solid #1A1206`, `border-radius:6px`, `box-shadow:0 4px 0 0 #C24A00, inset 0 2px 0 0 rgba(255,255,255,.55)`, `font-size:19px`, `font-weight:700`, `width:100%`
  - `:active` → `translateY(4px)`, shadow `0 0`
- **Texte aide** : `font-size:13px`, `color:rgba(255,255,255,.75)`

---

### 2 — Choix du perso

**But :** chaque joueur identifie son personnage pré-existant. Tap → écran principal.

**Layout :**
```
┌─────────────────────────────┐
│ StatusBar (light)           │
│ Header: Logo + "Qui joues-tu?" + "Touche ton perso"│
│─────────────────────────────│
│ Grid 2 colonnes, gap:12     │
│ [card][card]                │
│ [card][card]                │
│ [card][card]                │
│                             │
│ Texte bas : "Personnalise   │
│ dans onglet Moi"            │
│ HomeIndicator               │
└─────────────────────────────┘
```

**Carte joueur** (fond blanc ou or-pâle pour "moi") :
- `padding:14px 10px 12px`, `border:3px solid #1A1206`, `border-radius:10px`
- `box-shadow:3px 3px 0 0 rgba(26,18,6,.18)`
- Avatar pixel (composant Avatar, voir ci-dessous)
- Nom : `font-weight:700`, `font-size:15px`
- Surnom en italique : `font-size:12px`, `color:#7A6A45`
- Badge "C'est moi" (fond `#FFC81A`) ou dot vert/gris online status

**Données joueurs** (à stocker dans Firebase) :
```js
const BANDE = [
  { id:'maya',  name:'Maya',  surnom:'la cheffe',  seed:0, shirt:'#E84F8C', hair:'#1A1206' },
  { id:'tom',   name:'Tom',   surnom:'Tomtom',     seed:1, shirt:'#3FA0DA', hair:'#1A1206' },
  { id:'ines',  name:'Inès',  surnom:'Nesnes',     seed:4, shirt:'#5BA630', hair:'#6A4A22' },
  { id:'leo',   name:'Léo',   surnom:'Léonard',    seed:2, shirt:'#FF8A00', hat:'#C0392B' },
  { id:'sarah', name:'Sarah', surnom:'Sasa',       seed:3, shirt:'#7E5BD0', hair:'#2A1A10' },
  { id:'hugo',  name:'Hugo',  surnom:'Hugozz',     seed:1, shirt:'#E0402C', glasses:true  },
]
```

---

### 3 — Écran principal (Dashboard)

**But :** hub central — état de la demeure, ressources, choisir ses 3 actions du cycle.

**Layout (360×780) :**
```
┌─────────────────────────────┐
│ StatusBar (light)           │
│ Header: Logo | "NOTRE DEMEURE" + "reset 11:58" | ResPill Pez│
│─────────────────────────────│
│ Scroll area :               │
│  ┌ Panel "Appartement Niv3"┐│
│  │ Scène iso (h:150)       ││
│  │ [progress → Maison]     ││
│  └─────────────────────────┘│
│  ┌ Card "Stock commun"     ┐│
│  │ Pez en caisse     1 250 ││
│  │ Frigo commun 38/60 [bar]││
│  │ Énergie base   7/10[bar]││
│  └─────────────────────────┘│
│  ┌ Card "Tes 3 actions"    ┐│
│  │ [Stamp1][Stamp2][Stamp3]││
│  └─────────────────────────┘│
│  "Actions disponibles"      │
│  [ActionRow] × n dispo      │
│  ┌ Card zones mini         ┐│
│  └─────────────────────────┘│
│─────────────────────────────│
│ BottomNav (5 tabs)          │
│ HomeIndicator               │
└─────────────────────────────┘
```

**Header :**
- `height:56px`, `background:linear-gradient(#FFF7E6,#FBEFD2)`, `border-bottom:3px solid #1A1206`
- Logo `height:30px` + titre display `font-size:14px` + sous-titre small
- ResPill (voir Composants communs)

**Panel maison (window card) :**
- `.zz-panel` : `background:#FFF`, `border:3px solid #1A1206`, `border-radius:10px`, `box-shadow:5px 5px 0 0 rgba(26,18,6,.28)`
- Barre titre (`.zz-panel__bar`) : `background:linear-gradient(#FFE45C,#FFC81A)`, `border-bottom:3px solid #1A1206`, `height:38px`, `padding:0 14px`, label + badge niveau
- Image scène : `height:150px`, `objectFit:cover`, `imageRendering:pixelated`
- Progress bar en pied de panel

**Card "Stock commun" :**
- `background:#FFF7E6`, `border:3px solid #1A1206`, `border-radius:10px`
- 3 lignes "ledger" : icône resource + label + valeur mono (VT323 19px) + mini barre optionnelle
- Séparateurs en pointillés : `border-bottom:2px dotted #C9B68A`

**Timeline cycle (3 stamps) :**
- 3 cercles `width/height:54px`, `border-radius:50%`, `border:3px solid #1A1206`
- Connectés par une ligne pointillée horizontale
- État `done` : fond accent de l'action, icône blanche
- État `vide` : fond `#FBEFD2`, numéro affiché
- Badge `×2` (si Danser précède) : `background:#7E5BD0`, `border-radius:999px`, coin supérieur droit

**ActionListRow :**
- `height:58px`, `border:2.5px solid #1A1206`, `border-radius:10px`, `background:#FFF`
- Icône colorée 38×38 + label + note mono + bouton `+` primaire (si dispo) ou cadenas

**ZoneRow (mini) :**
- `height:32px`, icône verte 32×32 + nom + badge niveau

---

### 4 — La demeure

**But :** vue complète de ce qui est bâti — maison + 9 paliers d'habitat + 9 zones extérieures.

**Layout :**
```
┌─────────────────────────────┐
│ StatusBar                   │
│ Header: Logo | "LA DEMEURE" + "Ce qu'on a bâti" | Pez│
│─────────────────────────────│
│ Scroll :                    │
│  [Panel maison h:280 total] │
│                             │
│  "Habitat · 9 paliers"      │
│  [HScroll: 9 chips 72px]    │
│  →  ✓ ✓ [ici] 🔒 🔒 🔒 🔒 🔒│
│                             │
│  "Zones extérieures" 2/9    │
│  [Grid 3×3 de ZoneTiles]    │
│─────────────────────────────│
│ BottomNav active=Demeure    │
└─────────────────────────────┘
```

**HabitatChip (width:72px) :**
- Carré arrondi 52×52 `border-radius:12px`, `border:2.5px solid #1A1206`
  - `done` → fond `#5BA630`, icône blanche + badge ✓ vert coin
  - `current` → fond `linear-gradient(#FFE45C,#FFC81A)`, `box-shadow:0 4px 0 0 #C24A00, var(--sh-inset)`, badge "ici" doré
  - `locked` → fond `#FBEFD2`, icône cadenas, `opacity:.7`
- Nom centré `font-size:11.5px`, `font-weight:700`
- Tag ou label niveau

**ZoneTile :**
- `border:2.5px solid #1A1206`, `border-radius:10px`, `background:#FFF` (ou `#FBEFD2` si locked)
- Icône 40×40 `border-radius:9px` : fond vert si ouvert, sable si locked
- Nom `font-size:12.5px`
- Badge vert "NIV. X" si ouvert, sinon coût Pez en mono

---

### 5 — Équipe

**But :** voir les contributions de toute la bande (tableau de Pez).

**Layout :**
```
┌─────────────────────────────┐
│ StatusBar                   │
│ Header: "NOTRE ÉQUIPE" + "Contributions de la semaine"│
│─────────────────────────────│
│ Scroll :                    │
│  [Card totaux: 840 Pez | 5/6 actifs]│
│  [Card ledger contributions]│
│  → [Avatar][Nom] [barre Pez]│
│  → ...×6                    │
│  Texte bas                  │
│─────────────────────────────│
│ BottomNav active=Équipe     │
└─────────────────────────────┘
```

**Barre de contribution :**
- `height:10px`, fond `#F3E4C2`, `border:2px solid #1A1206`
- Leader : `background:linear-gradient(#FFE45C,#FFC81A)`
- Autres : `background:linear-gradient(#F0A878,#FF8A00)`
- Valeur en VT323 `font-size:16px` à droite
- Avatar 36×36 à gauche, ring or si `me:true`

---

### 6 — Moi

**But :** voir son perso de base et équiper les cosmétiques débloqués par l'équipe.

**Layout :**
```
┌─────────────────────────────┐
│ StatusBar                   │
│ Header: Logo | "MOI" | nom + surnom│
│─────────────────────────────│
│ Scroll :                    │
│  [Preview ciel+checker]     │
│  PixFigure debout (base)    │
│  badge "look de base"       │
│                             │
│  [Info band cosmétiques]    │
│                             │
│  T-shirt  [tile][tile]...   │
│  Pantalon [tile][tile]...   │
│  Chapeau  [tile][tile]...   │
│  Lunettes [tile][tile]...   │
│─────────────────────────────│
│ BottomNav active=Moi        │
└─────────────────────────────┘
```

**Personnage de BASE (inchangeable sans cosmétique débloqué) :**
- `hair: #1A1206` (noir)
- `shirt: #FFFFFF` (blanc)
- `pants: #2A4A7A` (bleu denim)
- `shoes: #1A1206` (noir)

**CosmTile (46×46) :**
- `border:2.5px solid #1A1206`, `border-radius:9px`
- Sélectionné : `box-shadow:0 0 0 3px #FFC81A, var(--sh-inset)`, `border:3px solid #1A1206`
- Verrouillé : `filter:grayscale(.7) opacity(.6)` + overlay `rgba(26,18,6,.25)` + icône cadenas

**Cosmétiques initiaux (à stocker dans `/cosmetics_global`) :**
| Catégorie | Items débloqués dès le départ | Items verrouillés |
|---|---|---|
| T-shirt | blanc (base), rose, bleu | vert, orange, violet |
| Pantalon | bleu (base), noir | brique, marron, vert foncé |
| Chapeau | aucun (base=sans) | couronne dorée, casque, bonnet, toque |
| Lunettes | aucun (base=sans) | noires, roses, vertes |

---

## Composants communs

### Avatar (buste)
```
Tête  : cercle SKINS[seed], border:2px solid #1A1206
Cheveux : demi-cercle hair-color (si pas de chapeau)
Torse  : arrondi shirt-color, border:2px solid #1A1206
Hat (opt) : bandeau hat-color
Glasses (opt) : bande sombre
Ring (opt) : bordure colorée autour de la tête
```
`SKINS = ['#F2C49B','#E8B07A','#C68A5E','#8D5A3C','#F7D2B0']`

### Figure complète (buste + jambes + chaussures)
Utilisée sur l'écran Moi. Mêmes règles de couleur + jambes + chaussures. Dimensions : `size × 1.5 = height`.

### ResPill
```
display:inline-flex, gap:7px, padding:4px 10px 4px 5px
background:#FFF7E6, border:2px solid #1A1206, border-radius:999px
box-shadow:inset 0 2px 0 0 rgba(255,255,255,.55)
Icône : pièce (pez), couverts (tray), feuille (energy)
Valeur : VT323 18px
```

### ProgressBar
```
background:#F3E4C2, border:2px solid #1A1206, border-radius:999px
box-shadow:inset 0 2px 0 0 rgba(26,18,6,.18)
Fill : background[couleur], inset 0 2px 0 rgba(255,255,255,.5), border-radius:999px
```

### BottomNav (5 onglets)
```
background:linear-gradient(#FFF7E6,#F3E4C2), border-top:3px solid #1A1206
height:64px, padding:8px 6px 6px
Onglet actif : fond linear-gradient(#FFE45C,#FFC81A), box-shadow:0 3px 0 #C24A00
Onglet inactif : fond #FFF, shadow soft
Icônes : 20px, Lucide, couleur #1A1206
Labels : PixelSix Tag, 10px, uppercase, letter-spacing:.3px
```
Onglets : `home`=Demeure | `hammer`=Construire | `sofa`=Aménager | `users`=Équipe | `user`=Moi

---

## Tokens de design

### Couleurs
```css
--zozz-gold:        #FFC81A;   /* primaire, fonds boutons */
--zozz-gold-light:  #FFE45C;   /* gradient haut */
--zozz-gold-pale:   #FFF1B8;   /* fond hover/card "moi" */
--zozz-orange:      #FF8A00;   /* accent chaud */
--zozz-orange-deep: #C24A00;   /* extrusion bouton (ombre bas) */
--zozz-ink:         #1A1206;   /* TOUS les contours */

--world-sky:    #5BB8E6;
--world-water:  #7FD2EA;
--world-grass:  #5BA630;
--world-grass-deep: #3E7C1F;
--world-sand:   #E8C98F;
--world-brick:  #C0392B;
--world-pink:   #E84F8C;
--world-violet: #7E5BD0;

--paper:   #FFFFFF;
--cream:   #FFF7E6;
--sand-50: #FBEFD2;
--sand-100:#F3E4C2;
--line:    #1A1206;
--line-soft:#C9B68A;

--text:       #1A1206;
--text-muted: #7A6A45;
--text-faint: #A89668;

--success: #57A639;
--info:    #3FA0DA;
--warning: #FFB300;
--danger:  #E0402C;
--credits: #FFC81A;
--diamonds:#46C7E8;
```

### Typographie
```
Police principale : "Pixel Six Text" (pixelsix00.ttf)
  → body, labels, boutons, toute UI
  → font-size minimum : 13px (pixel face lisible)

Police display : "Pixel Six Display" (pixelsix14.ttf)
  → titres UPPERCASE uniquement
  → sizes : 14–28px selon contexte

Police tags : "Pixel Six Tag" (pixelsix10.ttf)
  → badges, HUD chips, nav labels
  → toujours uppercase, letter-spacing:.3–.5px

Police mono : "VT323" (Google Fonts CDN)
  → compteurs, monnaies, codes
  → font-size : 16–26px selon contexte

Fallback accents français : VT323 (les polices Pixel Six mappent é/è/à
vers des glyphes vides → forcer VT323 pour U+C0 et plus via unicode-range)
```

### Espacement (base 8px)
```
4 | 8 | 12 | 16 | 24 | 32 | 48 | 64 px
```

### Rayons de bords
```
0px   → coin pixel dur
3px   → chips, tags
6px   → boutons, inputs
10px  → cards, panels
999px → pill (avatars, toggles, pills)
```

### Ombres (toutes SANS blur)
```
Bouton primaire (bas) : 0 4px 0 0 #C24A00
Card légère           : 3px 3px 0 0 rgba(26,18,6,.30)
Card normale          : 5px 5px 0 0 rgba(26,18,6,.28)
Panel/modal           : 8px 8px 0 0 rgba(26,18,6,.26)
Gloss inset (top)     : inset 0 2px 0 0 rgba(255,255,255,.55)
Well (track)          : inset 0 2px 0 0 rgba(26,18,6,.18)
```

### États d'interaction
```
:hover → filter:brightness(1.04)
:active (bouton primaire) → translateY(4px), shadow-y → 0
  (le bouton s'enfonce — l'extrusion orange disparaît)
Transitions → 40–80ms, steps(2) ou ease-out court
```

---

## Assets

| Fichier | Usage |
|---|---|
| `assets/zozz-logo.png` | Logo Zozz Life (PNG transparent) |
| `assets/scene-park.jpg` | Scène isométrique placeholder (parc) |
| `assets/scene-beach.jpg` | Scène isométrique placeholder (plage/lido) |
| `assets/scene-club.webp` | Scène isométrique placeholder (nightclub) |
| `assets/scene-world.jpg` | Scène isométrique placeholder (world/bus) |
| `fonts/pixelsix00.ttf` | PixelSix Text (UI/body) |
| `fonts/pixelsix10.ttf` | PixelSix Tag (chips/nav) |
| `fonts/pixelsix14.ttf` | PixelSix Display (titres) |

> **Note :** les scènes pixel-art sont des **placeholders** du design system Zozz Life.
> Elles seront remplacées par l'art isométrique de la vraie demeure une fois disponible.
> Pour les niveaux d'habitat (Tente → Royaume), prévoir 9 images distinctes.

---

## Fichiers de design inclus

| Fichier | Contenu |
|---|---|
| `Zozz Life - Visuels.html` | Canvas interactif — pinch/zoom pour naviguer, clic ⤢ pour plein écran |
| `zozz-app.jsx` | Code source JSX des 6 écrans (React + Babel in-browser) |
| `colors_and_type.css` | Tous les tokens CSS (couleurs, typo, espacement, rayons, ombres) |
| `components.css` | Composants CSS de base (.zz-btn, .zz-card, .zz-panel, .zz-input…) |

---

## Écrans manquants (prochaines itérations)

Ces écrans sont définis dans la spec (PROJECT_BASE.md) mais pas encore maquettés :

- **Construire** — choix de la cible (habitat ou zone) + barre de progression vers déverrouillage
- **Aménager** — shop de mobilier (grille 2 colonnes, prix en Pez, bouton Acheter)
- **Détail d'une zone** — vue de la zone + niveaux + actions liées (Cultiver/Récolter pour potager)
- **Fin de cycle** — tous les slots utilisés → countdown vers prochain reset
- **Panel admin** — reset manuel, debug état global (pour le dev/admin)

---

## Priorités de développement recommandées

Suivant la roadmap PROJECT_BASE.md :

1. **Sprint 0** — Setup React + Netlify + Firebase init + Auth code d'accès
2. **Sprint 1 (core)** — Login → Roster → Dashboard (écran principal avec les 3 actions du cycle)
3. **Sprint 2 (progression)** — Construire + Aménager + Cultiver/Récolter
4. **Sprint 3** — Danser, Se reposer (unlock cosmétiques), Explorer
5. **Sprint 4** — Écran Moi (customisation perso avec cosmétiques débloqués)
6. **Sprint 5** — Polish + admin panel + deploy + tests avec 10 joueurs
