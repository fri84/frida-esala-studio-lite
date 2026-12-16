# Le kit de marque

Fichier : `~/.config/frida-esala-studio-lite/marque.json` (pour toutes ses vidéos) ou `marque.json` dans un projet (pour une cliente précise : il est prioritaire).

```json
{
  "nom": "Studio Lumière",
  "pseudo": "@studiolumiere",
  "cta": "Abonne-toi pour la suite",
  "filigrane": true,
  "appliquerCouleurs": true,
  "couleurs": { "accent": "#C8A24A", "accent2": "#1B1B1B" }
}
```
- `pseudo` : affiché discrètement en haut de chaque vidéo (`filigrane`) et en grand sur l'écran de fin (`cta`).
- `appliquerCouleurs` : remplace les couleurs du format par celles de la marque. Les clés possibles : `bg`, `fg`, `accent`, `accent2`, `muted`, `carte`, `carteFg`, `surAccent` (texte posé sur l'accent). Vérifiez le contraste sur une maquette.
- Pour une agence qui gère plusieurs clientes : un dossier par cliente, chacun avec son `marque.json`.

Créez-le avec elle en 3 questions : son @, sa phrase de fin, ses 1 ou 2 couleurs (ou un logo / une capture d'où vous les tirez). Puis faites une maquette pour qu'elle valide.
