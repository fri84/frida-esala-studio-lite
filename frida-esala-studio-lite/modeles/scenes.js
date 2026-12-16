// Scènes du reel : une entrée par beat (= un paragraphe de script.txt).
// Types : titre, mots, chiffre, liste, comparaison, barres, citation, chat, etapes,
//         question, image, jauge, emoji, cta — ou custom(c) pour dessiner soi-même.
// Texte : *mot* = mot accentué (couleur d'accent + pulsation).
// Les éléments arrivent sur les mots accentués du script : pas de secondes codées en dur.
export default [
  { beat: 1, type: 'titre', sur: 'Le saviez-vous ?', texte: 'Votre *accroche* ici', emoji: '✨' },
  { beat: 2, type: 'mots' },
];
