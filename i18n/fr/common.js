/* Textes partagés — français */
Quest.i18n.add("fr", {
  game: { title: "Les Quêtes Électriques de Pulpo", cadet: "Capitaine" },
  credit: { line: "🐙 Les Quêtes Électriques de Pulpo sont imaginées par {creator} : des histoires qui donnent aux enfants l'envie de découvrir le monde. Gratuit et open source, sur {github}." },
  voice: { listen: "▶ Écouter", replay: "🔁 Réécouter", stop: "Arrêter", auto: "AUTO", autoOn: "Pulpo lit tout à voix haute", autoOff: "Lecture automatique coupée : touche ▶ pour écouter" },
  nav: { map: "◂ Carte", mapAria: "Retour à la carte de Voltopia", step: "Étape {n}", skip: "Passer ›", resume: "↪ Reprendre à l'étape {n}" },
  sound: { on: "Son activé", off: "Son coupé" },

  btn: {
    nextLine: "Suite ▸", ready: "C'est parti ! ▸", gotIt: "Compris ! ▸", letsBuild: "Au boulot ! ▸",
    realKit: "Place au vrai kit ▸", itWorks: "Ça marche ! ▸", mystery: "Place au mystère ▸", drawTime: "À tes crayons ▸",
    finish: "Mission terminée ▸", backMap: "🗺️ Retour à Voltopia", again: "↺ Rejouer", showMe: "Montre-moi ! 👀",
    level2: "Niveau 2 ▸", reset: "↺ Recommencer", hint: "💡 Un indice",
    skipKit: "Pas de kit sous la main ? Passer", skipDraw: "Je l'ai dessiné sur papier"
  },

  label: {
    mission: "Mission {n}", learn: "Pulpo t'explique", play: "À toi de jouer", build: "Avec le vrai kit",
    mystery: "La question mystère", draw: "À tes crayons", complete: "Mission accomplie"
  },

  part: { battery: "PILE", switch: "INTERRUPTEUR", bulb: "AMPOULE", clips: "PINCES TEST" },

  sim: {
    aria: "Plaque de montage : touche une borne, puis une autre, pour les relier par un fil",
    knobAria: "Borne", switchAria: "Levier de l'interrupteur : touche pour le basculer", bulbAria: "Ampoule : touche pour la visser ou la dévisser",
    help: "🖐️ Touche une borne, puis une autre : hop, un fil les relie ! Touche un fil pour l'enlever.",
    helpSwitch: "Touche le levier de l'interrupteur pour le basculer.",
    helpBulb: "Touche une ampoule pour la dévisser.",
    already: "Ces deux-là sont déjà reliés !",
    zap: "ZAP !", open: "OUVERT", closed: "FERMÉ",
    level: "Niveau {n} sur {m}",
    closeit: { t: "Tout est branché… mais le pont-levis est levé ! Touche le levier pour <b>fermer</b> l'interrupteur.", mood: "think" },
    bypass: { t: "Hum… l'électricité a pris un raccourci qui <i>contourne</i> une ampoule. Résultat : cette ampoule ne reçoit rien. Chaque fil doit aller vers une pièce <i>différente</i>.", mood: "think" },
    noswitch: { t: "Ça brille ! Mais l'interrupteur est resté en dehors de la boucle : il ne peut pas éteindre la lumière. Place-le dans la boucle.", mood: "think" },
    short: { t: "AÏE AÏE AÏE ! J'en lâche mon encre ! Tu as relié le <b>+</b> au <b>−</b> sans passer par une ampoule. C'est un <b>court-circuit</b> : l'électricité file à toute allure sans rien faire d'utile, et la pile chauffe. Vite, touche ce fil pour l'enlever !", mood: "oops" }
  },

  build: {
    title: "Ouvre ton kit !",
    trouble: "🔧 Ça ne marche pas ? Mène l'enquête",
    troubleList: [
      "Chaque borne est-elle bien serrée sur le <b>métal nu</b> au bout du fil (et pas sur le plastique) ?",
      "Les ampoules sont-elles bien vissées ? Ni trop lâches, ni trop serrées.",
      "La pile est-elle dans le bon sens (+ contre +) ? Est-elle neuve ?",
      "S'il y a un interrupteur : le levier est-il enfoncé jusqu'au bout dans sa pince ?",
      "Toujours rien ? Essaie une autre ampoule : une ampoule, ça peut griller."
    ],
    safety: { t: "Le serment de sécurité : on ne branche <b>jamais</b> rien sur la prise de courant, on utilise seulement des piles. Et on ne relie jamais le + directement au −. Croix de bois, croix de fer, juré sur mes huit bras ?", mood: "think" }
  },

  mystery: {
    guess: { t: "Ooh, bonne idée ! Mais un vrai scientifique ne se contente pas de deviner : il <b>vérifie</b>.", mood: "think" },
    right: { t: "Tu l'avais prévu ! Ça, c'est raisonner comme un vrai scientifique.", mood: "proud" },
    surprise: { t: "Surprise ! Et c'est justement quand ils sont surpris que les scientifiques apprennent le plus.", mood: "wow" }
  },

  draw: {
    colour: "Couleur", pen: "Crayon", thin: "Fin", mid: "Moyen", fat: "Gros", eraser: "Gomme",
    stamps: "Tampons", oops: "Oups", undo: "↶ Annuler", clear: "🗑 Tout effacer", save: "💾 Enregistrer",
    placeStamp: "Touche la page pour le poser !", saved: "Enregistré ! Va le montrer à un adulte 🎉",
    padAria: "Feuille de dessin", stampAria: "Tampon",
    caption: "{mission} · Les Quêtes Électriques de Pulpo"
  },

  missions: {
    m00: { title: "Le coffre au trésor", topic: "Découvre ton kit" },
    m01: { title: "La baguette à dresser les cheveux", topic: "L'électricité statique" },
    m02: { title: "Que la lumière soit !", topic: "Le circuit fermé" },
    m03: { title: "Le code secret de Pulpo", topic: "Les symboles électriques" },
    m04: { title: "Détective des conducteurs", topic: "Conducteurs et isolants" },
    b1: { title: "Le phare", topic: "Une lampe, sans aide !" },
    m05: { title: "La chenille contre la pieuvre", topic: "En série ou en dérivation" },
    m06: { title: "L'énigme de l'escalier", topic: "Le va-et-vient" },
    m07: { title: "La porte à sens unique", topic: "Les LED" },
    m08: { title: "Alerte au coffre !", topic: "Buzzer et interrupteur à aimant" },
    m09: { title: "Citron sous tension", topic: "La pile-fruit" },
    b2: { title: "Le feu de Voltopia", topic: "Rouge / vert" },
    m10: { title: "Le pousse-mètre de Pulpo", topic: "Le voltmètre" },
    m11: { title: "Le compteur de courant", topic: "L'ampèremètre" },
    m12: { title: "La molette magique", topic: "La résistance" },
    m13: { title: "L'attrape-soleil", topic: "L'énergie solaire" },
    b3: { title: "La course à la lumière", topic: "Bonus · 10 ans et +" },
    m14: { title: "Les tentacules invisibles", topic: "Les champs magnétiques" },
    m15: { title: "Ne perds pas le nord !", topic: "Fabrique une boussole" },
    m16: { title: "Le fil qui devint aimant", topic: "Les électroaimants" },
    m17: { title: "Ding-dong !", topic: "La sonnette électrique" },
    m18: { title: "Ça tourne !", topic: "Le moteur électrique" },
    m19: { title: "À la manivelle !", topic: "La génératrice" },
    b4: { title: "Rallume Voltopia !", topic: "Invente ce que tu veux" }
  },

  map: {
    welcome: "Bienvenue, Capitaine Étincelle",
    h1: "Rallume Voltopia !",
    count: "Lumières rallumées : {n} / {total}",
    zone: "Zone {n}",
    missionN: "Mission {n}", boss: "Boss", final: "Finale",
    soon: "bientôt", lit: "★ allumé",
    zones: [
      { name: "La Lagune des Étincelles", sub: "C'est quoi, l'électricité ?" },
      { name: "Le Carrefour de Corail", sub: "Les chemins de l'électricité" },
      { name: "La Fosse des Mesures", sub: "Combien d'électricité ?" },
      { name: "Les Abysses Aimantés", sub: "Électricité ↔ magnétisme" }
    ],
    hello: [
      { t: "Salut, Capitaine ! Moi, c'est <b>Pulpo</b> : huit bras, un grand cœur… et plus une seule lumière. 🐙", mood: "wow" },
      "Une tempête a plongé Voltopia, ma ville sous la mer, dans le noir complet. Chaque mission réussie rallume un bâtiment.",
      { t: "Touche une mission qui brille pour commencer. Les poissons de la nuit comptent sur nous !", mood: "happy" }
    ],
    back: [
      { t: "Te revoilà, Capitaine ! Bâtiments rallumés à Voltopia : <b>{n}</b>. Regarde comme le récif scintille !", mood: "proud" },
      "Choisis la prochaine mission qui brille. Et garde ton kit à portée de tentacule !"
    ],
    parents: "<b>Pour les adultes :</b> chaque mission dure de 20 à 40 minutes et utilise le kit électricité &amp; magnétisme EUDAX. Les piles AA ne sont pas fournies avec le kit. Les enfants utilisent uniquement des piles, jamais la prise de courant (230 V). La progression est enregistrée dans ce navigateur seulement."
  }
});
