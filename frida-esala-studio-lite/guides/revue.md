# Vérifier son travail (obligatoire)

1. **Maquettes** : `node tools/studio.mjs maquettes <projet>` (ajoutez `--zones` pour voir en rouge les zones cachées par l'interface Instagram/TikTok). Lisez `maquettes/planche.jpg` vous-même. Critères, image par image :
   - lisible en une seconde sur un téléphone, aucun mot coupé ;
   - une seule idée à l'écran, et elle correspond à ce que dit la voix ;
   - rien d'important dans les zones rouges ; aucun ⚠ dans le rapport ;
   - les sous-titres ne recouvrent pas un texte de scène ;
   - deux scènes qui se suivent ne se ressemblent pas.
2. **Brouillon** : `node tools/studio.mjs video <projet> --brouillon`. Extrayez 4 à 6 images autour des changements de scène et regardez : pas de saut, pas de vide, pas de chevauchement. Les heures sont dans `build/beats.txt`.
3. **Écoute** : la voix commence tout de suite, les sons ne couvrent pas la voix (`"sons": "discrets"` ou `false` dans `projet.json` sinon).
4. **Export** : une seule fois, quand tout est propre.

Si « erreur pendant le dessin » apparaît : corrigez la scène fautive avant d'aller plus loin.
