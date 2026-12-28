---
name: Cricket Master v2
version: 1
colors:
  primary: "#2f5bd6"        # accent de l'appli (thème « Bleu cible »)
  ink: "#151515"            # texte, boutons sombres, marques
  page: "#f3ede2"           # fond crème de tous les écrans
  card: "#fbf8f2"           # cartes, fenêtres
  muted: "#8a8274"          # légendes, texte secondaire
  line: "#d3c8b3"           # filets, contours légers
  track: "#e1dcd2"          # rangées et touches (encre 8 % sur la page)
  track-closed: "#ebe5da"   # rangée fermée (encre 4 %)
  closed: "#cfc9bc"         # numéro fermé
  bar: "#141414"            # barre Double · Spew · Triple
  on-dark: "#ffffff"
  player: "dynamic"         # couleur du joueur (palette PCOLS) — seulement pour « qui joue »
typography:
  display:  { fontFamily: "Bricolage Grotesque", fontWeight: 800, letterSpacing: "-0.04em" }   # titres, noms, scores Cricket
  numeral:  { fontFamily: "Anton", fontWeight: 400, letterSpacing: "0" }                       # numéros de cible, pavé, score 501
  text:     { fontFamily: "Inter", fontWeight: 400 }                                           # texte courant
  text-bold:{ fontFamily: "Inter", fontWeight: 700 }                                           # MPR, moyennes, pastilles
  label:    { fontFamily: "Space Mono", fontWeight: 400, letterSpacing: "0.08em", textTransform: uppercase }  # légendes
  scale: { label: 10.5px, small: 13px, body: 15px, name: 18px, title: 46px, brand: 62px }       # noms et scores : ajustés à la case
rounded:
  pill: 999px      # numéros, rangées, touches, barre, boutons, pastilles
  card: 20px       # cartes joueur
  sheet: 24px      # fenêtres et panneaux
  field: 12px      # champs
spacing: { xs: 4px, sm: 8px, md: 12px, lg: 16px, gutter: 22px }
outline:
  default: none                       # jamais de contour noir « BD »
  ring: "0 0 0 3.5px {player}"        # anneau de la couleur du joueur, sur cases et carte active
components:
  carte-joueur-active: { backgroundColor: "{colors.player}", textColor: auto, rounded: "{rounded.card}", ring: "{outline.ring}" }
  carte-joueur:        { backgroundColor: transparent, textColor: "{colors.ink}" }
  nom:                 { typography: "{typography.display}" }
  score:               { typography: "{typography.display}" }
  stat:                { typography: "{typography.text-bold}" }            # MPR, moyenne
  case-numero:         { backgroundColor: "{colors.player}", textColor: auto, typography: "{typography.numeral}", rounded: "{rounded.pill}", ring: "{outline.ring}" }
  case-numero-fermee:  { backgroundColor: "{colors.closed}", textColor: "{colors.ink}" }
  rangee:              { backgroundColor: "{colors.track}", rounded: "{rounded.pill}", outline: none }
  rangee-fermee:       { backgroundColor: "{colors.track-closed}" }
  marque:              { stroke: "{colors.ink}", closedDisc: "{colors.player}" }
  barre:               { backgroundColor: "{colors.bar}", textColor: "{colors.on-dark}", typography: "{typography.display}", rounded: "{rounded.pill}" }
  curseur:             { backgroundColor: "{colors.player}", textColor: auto, rounded: "{rounded.pill}" }
  touche-501:          { backgroundColor: "{colors.track}", textColor: "{colors.ink}", typography: "{typography.numeral}", rounded: "{rounded.pill}" }
  pastille:            { backgroundColor: "#ffffff", textColor: "{colors.ink}", typography: "{typography.text-bold}", rounded: "{rounded.pill}" }
  bouton-principal:    { backgroundColor: "{colors.ink}", textColor: "{colors.on-dark}", typography: "{typography.display}", fontSize: 18px, height: 62px, rounded: "{rounded.pill}" }
  legende:             { typography: "{typography.label}", textColor: "{colors.muted}" }
---

## Overview
Appli de score de fléchettes, hors ligne, sur iPhone. Style éditorial épuré : fond crème, encre presque noire, grandes typos serrées, formes en pilules. La couleur sert à une seule chose : montrer **qui joue**.

## Colors
- Une seule couleur d'accent (`primary`) pour l'appli ; la **couleur du joueur** remplace l'accent sur les tableaux.
- Texte sur une couleur de joueur : **blanc** si la couleur est foncée, **encre** si elle est claire (luminance > 0,3).

## Typography
- `display` (Bricolage) pour tout ce qu'on lit de loin : noms, scores, titres, boutons.
- `numeral` (Anton) pour les chiffres qu'on touche : numéros de cible, pavé du 501.
- `text-bold` (Inter) pour les petites infos chiffrées : MPR, moyenne, pastilles.
- `label` (Space Mono, capitales) pour les légendes.

## Shapes
Tout ce qu'on touche est une **pilule**. Les cartes joueur ont 20 px d'arrondi, les fenêtres 24 px.

## Layout
Les proportions des tableaux sont fixes (largeur des colonnes, hauteur des rangées, taille des cases). Le style ne change jamais une taille ou une position.

## Do's and Don'ts
- ✅ Contours : anneau de la couleur du joueur, ou rien.
- ✅ Contraste : texte toujours lisible sur sa case (règle blanc / encre).
- ❌ Pas de contour noir épais, pas de texte cerné « BD ».
- ❌ Pas de seconde couleur d'accent sur un tableau.
- ❌ Pas de dégradés ni d'ombres portées sur les cases.

## Menus en bulles (depuis v2-32)

- Tous les menus suivent le même principe : **la taille dit l'importance, la couleur dit qui ou quoi, la grosse bulle du bas est l'action principale**.
- Accueil et choix du jeu : moteur `VM` dans `v2/index.html`. Toutes les autres pages (Joueurs, Ajouter, Règles, Profil, Victoires, Historique, Amis, Réglages) : moteur `VP`, une fonction par page dans `DEF`.
- Page de dessin : 393 x 852, mise à l'échelle automatiquement. `pack()` range seul un nombre variable de bulles.
- Passage d'une page à l'autre : `dive()`, la couleur touchée remplit l'écran depuis le doigt.
- Chaque toucher plante une croix ; dans le vide, elle tombe avec le son de spew.
- Couleurs : toujours prises dans la palette (`gc(0..5)`) ou la couleur du joueur, jamais écrites en dur.
- Accueil vers jeux : chaque bulle devient une autre bulle (table `PM`), en courbe et en changeant de couleur. Pas d'onde plein écran.
- Grosses bulles : deux petits cercles clairs au centre, comme la Bulle d'une cible.
- Réglages et règles : fonction `opt()`. Toutes les options restent visibles, le choix en grand sur sa bulle, les autres en petit et grisées.
