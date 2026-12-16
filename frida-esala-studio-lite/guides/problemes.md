# Problèmes fréquents

| Message | Solution |
|---|---|
| `Impossible de lancer le navigateur de rendu` | `npm run navigateur` dans le dossier du skill. Sur un ordinateur d'entreprise : `FES_CHROME=<chemin de Chrome>` |
| `ffmpeg introuvable` | Mac : `brew install ffmpeg` · Windows : `winget install Gyan.FFmpeg`, puis rouvrir le terminal |
| `La voix gratuite a besoin du paquet edge-tts` | `npm run python` |
| `ElevenLabs a refusé la demande (401)` | clé invalide ou sans droit « Text to Speech » : recréez-la |
| `(402)` ou `quota` | plus de crédits ElevenLabs : voix gratuite ou sa propre voix |
| `Pas encore de minutage` | lancez `voix.py` (avec `--fournisseur estimation` pour les maquettes) |
| `Le minutage est estimé` à l'export | générez la vraie voix, ou `--sans-voix` pour une vidéo muette |
| `scenes.js ne se lit pas` | erreur de syntaxe : virgule ou accolade manquante, guillemet droit dans un texte (utilisez ’) |
| ⚠ `hors zone sûre` | raccourcissez le texte ou passez à un type de scène moins chargé |
| Écran noir / texte décalé | une valeur non numérique dans `chiffre`, `barres` ou `jauge` |
| Émojis différents de la maquette | chaque ordinateur a ses émojis (Apple, Windows, Google) : c'est normal |

Toujours : lire le message, corriger la cause, relancer `node tools/studio.mjs verifier` si ça ressemble à l'installation.
