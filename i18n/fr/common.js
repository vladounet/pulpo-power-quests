/* Textes partagés — français */
Quest.i18n.add("fr", {
  game: { title: "Les Quêtes Électriques de Pulpo", cadet: "Capitaine" },
  nav: { map: "◂ Carte", mapAria: "Retour à la carte de Voltopia" },
  sound: { on: "Son activé", off: "Son coupé" },

  btn: {
    nextLine: "Suite ▸", ready: "Je suis prêt·e ! ▸", gotIt: "Compris ▸", letsBuild: "On construit ▸",
    realKit: "Maintenant, le vrai kit ▸", itWorks: "Ça marche ! ▸", mystery: "L'heure du mystère ▸", drawTime: "On dessine ▸",
    finish: "Terminer la mission ▸", backMap: "🗺️ Retour à Voltopia", again: "↺ Rejouer", showMe: "Montre-moi ! 👀",
    level2: "Niveau 2 ▸", reset: "↺ Recommencer", hint: "💡 Indice",
    skipKit: "Pas de kit sous la main ? Passer", skipDraw: "J'ai dessiné sur papier"
  },

  label: {
    mission: "Mission {n}", learn: "Pulpo explique", play: "À toi de jouer", build: "Construis-le pour de vrai",
    mystery: "Question mystère", draw: "Dessine-le", complete: "Mission accomplie"
  },

  part: { battery: "PILE", switch: "INTERRUPTEUR", bulb: "AMPOULE", clips: "PINCES DE TEST" },

  sim: {
    aria: "Plaque de circuit : touche une borne, puis une autre borne, pour brancher un fil",
    knobAria: "Borne", switchAria: "Manette de l'interrupteur : touche pour la basculer", bulbAria: "Ampoule : touche pour la visser ou la dévisser",
    help: "🖐️ Touche une borne, puis une autre borne, pour accrocher un fil entre les deux. Touche un fil pour l'enlever.",
    helpSwitch: "Touche la manette de l'interrupteur pour la basculer.",
    helpBulb: "Touche une ampoule pour la dévisser.",
    already: "Ces deux-là sont déjà reliés !",
    zap: "ZAP !", open: "OUVERT", closed: "FERMÉ",
    level: "Niveau {n} sur {m}",
    closeit: { t: "Tout est branché... mais le pont-levis est levé ! Touche la manette de l'interrupteur pour le <b>fermer</b>.", mood: "think" },
    bypass: { t: "Hmm, l'électricité a trouvé un raccourci <i>autour</i> d'une ampoule, alors cette ampoule ne reçoit rien. Chaque fil doit aller vers une pièce <i>différente</i>.", mood: "think" },
    noswitch: { t: "Ça brille ! Mais l'interrupteur ne fait pas partie de la boucle, alors il ne peut pas éteindre la lumière. Mets l'interrupteur dans la boucle.", mood: "think" },
    short: { t: "AÏE ! Mon encre ! Tu as relié le <b>+</b> directement au <b>−</b> sans passer par une ampoule. C'est un <b>court-circuit</b> : l'électricité fonce sans rien faire d'utile, et la pile chauffe. Touche ce fil pour l'enlever !", mood: "oops" }
  },

  build: {
    title: "Ouvre ton kit !",
    trouble: "🔧 Ça ne marche pas ? La checklist du détective",
    troubleList: [
      "Chaque borne est-elle bien vissée sur le <b>métal nu</b> au bout du fil (et pas sur le plastique) ?",
      "Les ampoules sont-elles vissées : ni trop lâches, ni trop serrées ?",
      "La pile est-elle dans le bon sens (+ avec +) ? Est-elle neuve ?",
      "S'il y a un interrupteur : la manette est-elle bien enfoncée dans sa pince ?",
      "Toujours rien ? Essaie une autre ampoule. Les ampoules peuvent griller."
    ],
    safety: { t: "Le serment de sécurité : on n'utilise <b>jamais</b> la prise du mur, seulement des piles. Et on ne relie jamais le + directement au −. Promis, juré, tentacule levé ?", mood: "think" }
  },

  mystery: {
    guess: { t: "Oh, intéressant ! Mais un vrai scientifique ne se contente pas de deviner. Un scientifique <b>vérifie</b>.", mood: "think" },
    right: { t: "Tu l'avais prédit ! Ça, c'est penser comme un vrai scientifique.", mood: "proud" },
    surprise: { t: "Surprise ! C'est en étant surpris que les scientifiques apprennent le plus.", mood: "wow" }
  },

  draw: {
    colour: "Couleur", pen: "Crayon", thin: "Fin", mid: "Moyen", fat: "Épais", eraser: "Gomme",
    stamps: "Tampons", oops: "Oups", undo: "↶ Annuler", clear: "🗑 Effacer", save: "💾 Enregistrer",
    placeStamp: "Touche la page pour le poser !", saved: "Enregistré ! Montre-le à un adulte 🎉",
    padAria: "Zone de dessin", stampAria: "Tampon",
    caption: "{mission} · Les Quêtes Électriques de Pulpo"
  },

  missions: {
    m00: { title: "Le coffre au trésor", topic: "Découvre ton kit" },
    m01: { title: "La baguette qui dresse les cheveux", topic: "L'électricité statique" },
    m02: { title: "Première lumière", topic: "Les boucles fermées" },
    m03: { title: "Le code secret de Pulpo", topic: "Les symboles électriques" },
    m04: { title: "Détective des conducteurs", topic: "Conducteurs et isolants" },
    b1: { title: "Le phare", topic: "Une lampe, sans aide !" },
    m05: { title: "La chenille ou les tentacules", topic: "Série et parallèle" },
    m06: { title: "L'énigme de l'escalier", topic: "Le va-et-vient" },
    m07: { title: "La porte à sens unique", topic: "Les LED" },
    m08: { title: "L'alarme du coffre", topic: "Buzzer et interrupteur aimanté" },
    m09: { title: "La pile citron", topic: "Pile en fruit" },
    b2: { title: "Le feu tricolore de Voltopia", topic: "Rouge / vert" },
    m10: { title: "Le pousse-o-mètre de Pulpo", topic: "Le voltmètre" },
    m11: { title: "Le compteur de courant", topic: "L'ampèremètre" },
    m12: { title: "Le bouton variateur", topic: "La résistance" },
    m13: { title: "L'attrape-soleil", topic: "L'énergie solaire" },
    b3: { title: "La course à la lumière", topic: "Bonus · 10 ans et +" },
    m14: { title: "Les tentacules invisibles", topic: "Les champs magnétiques" },
    m15: { title: "Ne jamais se perdre", topic: "Fabrique une boussole" },
    m16: { title: "Le fil devenu aimant", topic: "Les électroaimants" },
    m17: { title: "Ding-dong la sonnette", topic: "La sonnette électrique" },
    m18: { title: "Ça tourne !", topic: "Le moteur" },
    m19: { title: "Tourne la manivelle !", topic: "La génératrice" },
    b4: { title: "Rallume Voltopia", topic: "Invente ce que tu veux" }
  },

  map: {
    welcome: "Bienvenue, Capitaine Étincelle",
    h1: "Rallume Voltopia !",
    count: "Lumières allumées : {n} / {total}",
    zone: "Zone {n}",
    missionN: "Mission {n}", boss: "Boss", final: "Final",
    soon: "bientôt", lit: "★ allumé",
    zones: [
      { name: "Les Bas-Fonds Étincelants", sub: "C'est quoi, l'électricité ?" },
      { name: "Le Carrefour de Corail", sub: "Les chemins de l'électricité" },
      { name: "La Fosse des Mesures", sub: "Combien d'électricité ?" },
      { name: "L'Abysse Magnétique", sub: "Électricité ↔ magnétisme" }
    ],
    hello: [
      { t: "Salut, Capitaine ! Moi, c'est <b>Pulpo</b> : huit bras, un grand cœur, et zéro lumière. 🐙", mood: "wow" },
      "Une tempête a éteint toutes les lumières de Voltopia, ma ville sous-marine. Chaque mission réussie rallume un bâtiment.",
      { t: "Touche une mission qui brille pour commencer. Les poissons de nuit comptent sur nous !", mood: "happy" }
    ],
    back: [
      { t: "Re-bonjour, Capitaine ! Lumières rallumées dans Voltopia : <b>{n}</b>. Regarde comme le récif scintille !", mood: "proud" },
      "Choisis la prochaine mission qui brille. Garde ton kit à portée de tentacule !"
    ],
    parents: "<b>Pour les adultes :</b> chaque mission dure 20 à 40 minutes et utilise le kit électricité &amp; magnétisme EUDAX. Les piles AA ne sont pas fournies. Les enfants utilisent uniquement des piles, jamais la prise du mur. La progression est enregistrée dans ce navigateur uniquement."
  }
});
