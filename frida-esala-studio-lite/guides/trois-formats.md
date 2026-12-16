# Son sujet dans 3 styles

Avant toute voix, elle voit son propre sujet. C'est le moment où elle choisit.

1. D'après le sujet, choisissez **3 formats** très différents (`guides/formats.md`), une ligne chacun sur le pourquoi. Si elle publie avec un style fixe (journal de chaîne, kit de marque), dites-le.
2. Écrivez l'accroche (une phrase, avec un *mot* accentué).
3. Pour chaque format, un projet croquis :
   ```
   node tools/studio.mjs nouveau <videos>/<slug>/croquis/<format> --format <format>
   # écrivez l'accroche dans script.txt et UNE scène dans scenes.js (titre ou chiffre, sur SON sujet)
   python3 tools/voix.py <projet croquis> --fournisseur estimation
   node tools/studio.mjs maquettes <projet croquis>
   ```
4. Regardez chaque image vous-même et corrigez (texte coupé, scène vide).
5. Montrez les 3 images numérotées 1, 2, 3 : « Dites-moi le numéro. » Précisez que ce sont des images fixes.
6. Son numéro décide. Le croquis choisi devient la première scène du vrai projet.
