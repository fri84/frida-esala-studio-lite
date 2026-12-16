# Écrire `scenes.js`

Lisez `build/beats.txt` d'abord : il donne chaque beat (paragraphe) et l'heure de chaque mot accentué.

```js
export default [
  { beat: 1, type: 'titre', sur: 'Le saviez-vous ?', texte: 'Le flamant rose naît *gris*', emoji: '🦩' },
  { beat: 2, type: 'comparaison', titre: 'Sa couleur vient de *l’assiette*',
    gauche: { emoji: '🐣', titre: 'À la naissance', valeur: 'Gris' },
    droite: { emoji: '🦩', titre: 'Adulte', valeur: 'Rose' } },
];
```

## Principes
- Une scène par beat. Un beat sans scène = `mots` (les mots prononcés en grand).
- Les textes à l'écran sont **plus courts** que la voix : 3 à 8 mots. La voix raconte, l'écran montre.
- `*mot*` dans un texte = couleur d'accent + pulsation au moment des mots accentués.
- Les éléments d'une liste / étapes / barres / bulles apparaissent sur les mots accentués du beat. S'il y en a moins que d'éléments, ils sont répartis sur la durée du beat.
- Options communes : `legendes: false` (masque les sous-titres de ce beat), `transition: 'whip'` (change la transition d'entrée), `variante: 2` (autre couleur de fond dans `impact` et `bd`).

## Les types
| type | propriétés |
|---|---|
| `titre` | `texte`, `sur` (petite étiquette), `emoji`, `sous`, `taille` |
| `mots` | `parBloc` (mots par écran, 3), `emoji`, `taille` — masque les sous-titres |
| `chiffre` | `valeur`, `prefixe`, `suffixe`, `decimales`, `depart`, `label`, `sur`, `emoji` — défile jusqu'à la valeur sur le 1er mot accentué |
| `liste` | `titre`, `items: []` (2 à 5), `numerote` (true), `inverse` (classement 5→1), `puce` ('✓') |
| `comparaison` | `titre`, `gauche: {emoji, titre, valeur}`, `droite: {…}`, `vs`, `gagnant: 'gauche'` |
| `barres` | `titre`, `donnees: [{label, valeur, couleur?}]`, `unite`, `surligne` (index) |
| `citation` | `texte`, `auteur` |
| `chat` | `titre` (nom du contact), `messages: [{de: 'eux'|'moi', texte}]` (3 à 5) |
| `etapes` | `titre`, `etapes: []` (2 à 5) |
| `question` | `texte`, `choix: []` (2 à 4), `bonne` (index, s'allume en fin de beat), `revele` (secondes après le début du beat) |
| `choix` | `a: {emoji, texte, pourcent}`, `b: {…}` — « Tu préfères ? » : A en haut, B en bas, pourcentages révélés en fin de beat |
| `image` | `src` (fichier dans le dossier du projet), `texte`, `effet: 'zoom'|'pan'` |
| `jauge` | `valeur` (0-100), `texte`, `sur` |
| `emoji` | `emoji`, `texte` |
| `cta` | `texte`, `emoji`, `pseudo` (sinon celui du kit de marque) |

## Dessiner soi-même : `custom(c)`
```js
{ beat: 4, custom(c) {
    const k = c.entreeBack(0, 0.5);        // 0→1 au début du beat
    c.emoji('🚀', c.W / 2, c.zone.y + 200 + (1 - k) * 300, 260);
    c.rich('Décollage *immédiat*', { x: c.zone.x, y: c.zone.y + 420, w: c.zone.w, h: 300 }, { role: 'titre' });
} }
```
Outils de `c` : `c.g` (contexte canvas 2D), `c.W`, `c.H`, `c.zone` (zone de contenu sûre), `c.t`, `c.local` (secondes depuis le début du beat), `c.dur`, `c.P` (couleurs), `c.mots`, `c.emph` (heures des mots accentués), `c.cue(k)`, `c.etape(k, n)`, `c.entree(retard, durée)`, `c.entreeBack(…)`, `c.rich(texte, boîte, options)`, `c.carte(x, y, w, h)`, `c.emoji(car, x, y, taille)`. Jamais de secondes absolues : partez de `c.s`, `c.cue()` ou `c.etape()`.

## Pièges
- Texte qui déborde : raccourcissez-le plutôt que de le réduire.
- Écran noir ou texte décalé sans erreur : souvent un `NaN` (valeur non numérique dans `chiffre`, `barres`, `jauge`).
- Les sous-titres ne doivent pas recouvrir un texte de scène : `maquettes` le signale.
