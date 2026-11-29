/* Boss 2 · Le feu tricolore de Voltopia — français */
Quest.i18n.add("fr", { b2: {
  pageTitle: "Boss : le feu tricolore de Voltopia · Zone 2",
  label: "Boss de la zone 2",
  art: { dark: "Le Rond-point des Algues, avec des poissons qui se cognent", lit: "Le Rond-point des Algues, avec un feu tricolore qui marche" },
  hook: [
    { t: "Capitaine ! C'est la catastrophe au <b>Rond-point des Algues</b> ! C'est le croisement le plus animé de Voltopia, et le feu tricolore est en panne.", mood: "oops" },
    "Les espadons foncent à gauche, les hippocampes sautillent à droite, un banc de sardines part dans tous les sens… BONK ! BONK ! BONK !",
    { t: "Voici la <b>quête de boss de la zone 2</b>. Pas d'aide étape par étape : il te faudra tes interrupteurs, ta Pieuvre et ton serment de sécurité.", mood: "think" },
    { t: "Construis un feu tricolore pour Voltopia. Les poissons comptent sur toi !", mood: "happy" }
  ],
  brief: {
    label: "Ordre de mission", h2: "Ce dont le carrefour a besoin",
    intro: "Voici la liste des ingénieurs de la circulation. Chaque objectif utilise quelque chose que tu as appris au Carrefour de Corail.",
    goals: [
      { icon: "🔴", t: "Levier en <b>haut</b> : la lampe <b>rouge</b> s'allume. Stop !", hint: "Mission 6 : un va-et-vient envoie l'électricité sur une voie ou sur l'autre." },
      { icon: "🟢", t: "Levier en <b>bas</b> : la lampe <b>verte</b> s'allume. On passe !", hint: "Mission 6 : qu'est-ce qu'il y a sur l'autre voie ?" },
      { icon: "🚦", t: "Jamais le rouge et le vert <b>en même temps</b>. Ce serait la pagaille !", hint: "Chaque lampe doit être branchée sur sa propre sortie du va-et-vient." },
      { icon: "🌙", t: "Un interrupteur général éteint <b>tout</b> le feu, la nuit.", hint: "Mission 3 : où placer un interrupteur pour que tous les chemins passent par lui ?" },
      { icon: "🚫", t: "Aucun court-circuit !", hint: "Le serment de sécurité : on ne relie jamais le + directement au −." }
    ],
    stars: "Tu commences avec ⭐⭐⭐. Chaque indice te coûte une étoile, mais tu gardes toujours au moins ⭐."
  },
  play: {
    label: "Quête de boss",
    goalsTitle: "Liste du feu tricolore", hint: "💡 Indice (−1 ⭐)",
    intro: { t: "Tout est sur la plaque : une pile, un interrupteur général, un va-et-vient, une lampe rouge et une lampe verte. La liste passe au vert au fur et à mesure. Bonne chance !", mood: "happy" },
    hints: [
      { t: "Commence par le chemin principal : <b>+</b> de la pile → interrupteur général → borne du <b>milieu</b> du va-et-vient.", mood: "think" },
      { t: "Maintenant, les deux voies : une sortie du va-et-vient va vers la lampe rouge, l'autre sortie vers la lampe verte.", mood: "think" },
      { t: "Pour finir, ramène <b>chaque</b> lampe au <b>−</b> de la pile, avec son propre fil. Puis ferme l'interrupteur général et bascule le levier !", mood: "think" }
    ],
    both: { t: "Oh là là, le rouge et le vert en même temps ! Les poissons ne savent plus quoi faire. Chaque lampe a besoin de sa <b>propre</b> sortie du va-et-vient.", mood: "oops" },
    swapped: { t: "Ça marche… mais à l'envers ! Levier en haut, ça doit être le <b>rouge</b>. Échange les deux voies.", mood: "think" },
    win: [
      { t: "ROUGE… VERT… ROUGE… La circulation reprend ! Fini les bonks ! 🚦", mood: "proud" },
      "Tu as utilisé un va-et-vient pour choisir la lampe, donné à chaque lampe son propre chemin, et placé l'interrupteur général là où passent tous les chemins. Du vrai travail d'ingénieur de la circulation !"
    ],
    test: "Vérifie : bascule le levier, puis ouvre l'interrupteur général pour le mode nuit !",
    red: "ROUGE", green: "VERT", main: "INTERRUPTEUR GÉNÉRAL", lever: "STOP / PASSEZ"
  },
  build: {
    intro: "Maintenant, construis un vrai feu tricolore avec ton kit, rien qu'avec la liste. Tu peux le faire !",
    steps: [
      "Colorie une ampoule en rouge et l'autre en vert avec un feutre, ou tiens devant elles un papier de bonbon transparent rouge et un vert.",
      "Levier d'un côté : la lampe rouge s'allume.",
      "Levier de l'autre côté : la lampe verte s'allume.",
      "Le rouge et le vert ne sont jamais allumés ensemble.",
      "Ouvre l'interrupteur général : tout le feu s'éteint."
    ],
    done: { t: "Un vrai feu tricolore, construit sans mode d'emploi ! Les poissons de Voltopia te saluent. Avec leurs nageoires.", mood: "proud" }
  },
  draw: {
    h2: "Dessine le schéma du feu tricolore",
    intro: [
      "Dessine ton feu tricolore sous forme de <b>schéma</b>, en code secret : la pile, l'interrupteur général, le va-et-vient et les deux lampes.",
      { t: "Indique quelle lampe est rouge et laquelle est verte, et dans quel sens va le levier pour chacune.", mood: "think" }
    ],
    check: ["🔋 la pile", "🌙 l'interrupteur général", "🔀 le va-et-vient", "🔴🟢 deux lampes, une sur chaque voie"],
    nice: { t: "Un schéma que les ingénieurs de la circulation vont recopier pour tous les carrefours de Voltopia !", mood: "proud" },
    file: "schema-du-feu-tricolore.png"
  },
  badge: {
    h1: "Zone 2 terminée !", name: "Légende du Carrefour",
    stars: "Ton score : {stars}",
    lines: [
      { t: "Le calme est revenu au Rond-point des Algues : rouge, on s'arrête ; vert, on passe. Même les sardines font bien la queue !", mood: "proud" },
      "Tu as conquis le <b>Carrefour de Corail</b> : circuits en série et en dérivation, interrupteurs va-et-vient, LED, alarmes et piles-citrons. Quel voyage !",
      { t: "Prochaine étape : la <b>Fosse des Mesures</b>, où l'on mesurera l'électricité avec de vrais appareils. Je t'éclairerai le chemin. À bientôt, Légende !", mood: "happy" }
    ]
  }
}});
