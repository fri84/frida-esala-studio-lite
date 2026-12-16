export default [
  { beat: 1, type: 'titre', sur: 'Arnaque', texte: 'Le message de sa *banque*…', emoji: '📱' },
  { beat: 2, type: 'chat', titre: 'Banque', messages: [{ de: 'eux', texte: 'Votre compte est bloqué ⚠️' }, { de: 'eux', texte: 'Cliquez ici pour le débloquer : bit.ly/xxx' }, { de: 'moi', texte: 'Ah bon ?? 😳' }] },
  { beat: 3, type: 'question', texte: 'Quel *détail* trahit l’arnaque ?', choix: ['Le lien raccourci', 'L’émoji', 'L’heure du message'], bonne: 0 },
  { beat: 4, type: 'mots' },
  { beat: 5, type: 'cta', emoji: '🛡️', texte: 'Partage à tes *proches*' },
];
