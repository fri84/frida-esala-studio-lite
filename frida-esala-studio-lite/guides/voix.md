# La voix

| | Gratuit | ElevenLabs | Sa propre voix |
|---|---|---|---|
| Commande | `--fournisseur gratuit` | `--fournisseur elevenlabs --voix <id>` | `--fournisseur fichier --audio <fichier>` |
| Clé | aucune | `~/.config/frida-esala-studio-lite/elevenlabs.key` | aucune |
| Coût | 0 | ≈ 1 crédit / caractère | 0 |
| Minutage mot à mot | exact | exact | exact avec faster-whisper, sinon estimé sur la vraie durée |

- **Voix gratuites conseillées** : `python3 tools/voix.py --liste-gratuit`. Français : `fr-FR-DeniseNeural` (femme, défaut), `fr-FR-VivienneMultilingualNeural`, `fr-FR-HenriNeural`, `fr-FR-RemyMultilingualNeural`. Anglais : `en-US-AvaMultilingualNeural` (défaut), `en-US-AndrewMultilingualNeural`. Ce service gratuit n'est pas garanti pour un usage commercial : pour des vidéos de clientes ou des publicités, conseillez ElevenLabs (offre payante) ou sa propre voix.
- **ElevenLabs** : `python3 tools/voix.py --liste-elevenlabs` liste ses voix. Montrez toujours la ligne `--cout` et attendez son accord avant `--oui`. Modèle par défaut `eleven_multilingual_v2` (`--modele` pour changer). L'usage commercial dépend de son abonnement ElevenLabs.
- **Sa voix** : un mémo vocal, un MP3, un M4A ou un WAV. Le script doit correspondre à ce qu'elle dit. Pour un minutage parfait : `pip install faster-whisper` (une fois).
- **Vitesse** : `--vitesse 1.08` par défaut (un peu plus vif que la normale). Enregistrée dans `projet.json` → `voix.vitesse`.
- Choix enregistré dans `projet.json` → `voix.fournisseur` et `voix.id` : la prochaine fois, `python3 tools/voix.py <projet>` suffit.
- Ne régénérez pas la voix si le script n'a pas changé.
