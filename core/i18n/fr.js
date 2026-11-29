/* Core strings (fr): navigation, buttons, voice, drawing pad. Shared by every course.
   A course can override any of these in its own i18n/<lang>/common.js. */
Quest.i18n.add("fr", {
  nav: {
    "map": "◂ Carte",
    "mapAria": "Retour à la carte",
    "step": "Étape {n}",
    "skip": "Passer ›",
    "notFound": "Cette mission n'existe pas (encore).",
    "resume": "↪ Reprendre à l'étape {n}"
  },

  voice: {
    "listen": "▶ Écouter",
    "replay": "🔁 Réécouter",
    "stop": "Arrêter",
    "auto": "AUTO",
    "autoOn": "{name} lit tout à voix haute",
    "autoOff": "Lecture automatique coupée : touche ▶ pour écouter"
  },

  sound: {
    "on": "Son activé",
    "off": "Son coupé"
  },

  btn: {
    "nextLine": "Suite ▸",
    "ready": "C'est parti ! ▸",
    "gotIt": "Compris ! ▸",
    "letsBuild": "Au boulot ! ▸",
    "realKit": "Place au vrai ▸",
    "itWorks": "Ça marche ! ▸",
    "mystery": "Place au mystère ▸",
    "drawTime": "À tes crayons ▸",
    "finish": "Mission terminée ▸",
    "backMap": "🗺️ Retour à la carte",
    "again": "↺ Rejouer",
    "showMe": "Montre-moi ! 👀",
    "level2": "Niveau 2 ▸",
    "level": "Niveau {n} ▸",
    "reset": "↺ Recommencer",
    "hint": "💡 Un indice",
    "skipKit": "Pas possible maintenant ? Passer",
    "skipDraw": "Je l'ai dessiné sur papier"
  },

  label: {
    "mission": "Mission {n}",
    "learn": "{name} t'explique",
    "play": "À toi de jouer",
    "build": "En vrai",
    "mystery": "La question mystère",
    "draw": "À tes crayons",
    "complete": "Mission accomplie"
  },

  mystery: {
    "guess": {
      "t": "Ooh, bonne idée ! Mais un vrai scientifique ne se contente pas de deviner : il <b>vérifie</b>.",
      "mood": "think"
    },
    "right": {
      "t": "Tu l'avais prévu ! Ça, c'est raisonner comme un vrai scientifique.",
      "mood": "proud"
    },
    "surprise": {
      "t": "Surprise ! Et c'est justement quand ils sont surpris que les scientifiques apprennent le plus.",
      "mood": "wow"
    }
  },

  draw: {
    "colour": "Couleur",
    "pen": "Crayon",
    "thin": "Fin",
    "mid": "Moyen",
    "fat": "Gros",
    "eraser": "Gomme",
    "stamps": "Tampons",
    "oops": "Oups",
    "undo": "↶ Annuler",
    "clear": "🗑 Tout effacer",
    "save": "💾 Enregistrer",
    "placeStamp": "Touche la page pour le poser !",
    "saved": "Enregistré ! Va le montrer à un adulte 🎉",
    "padAria": "Feuille de dessin",
    "stampAria": "Tampon",
    "caption": "{mission} · {course}"
  }
}, "core");
