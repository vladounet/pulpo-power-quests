/* Boss 1 · Le phare — français */
Quest.i18n.add("fr", { b1: {
  pageTitle: "Boss : le Phare · Zone 1",
  label: "Boss de la zone 1",
  hook: [
    { t: "Capitaine… j'ai une mauvaise nouvelle. Cette nuit, une <b>vague géante</b> s'est écrasée sur le Phare !", mood: "oops" },
    "Elle a arraché tous les fils, ET cassé le câble près de la porte. Un morceau a tout simplement… disparu.",
    { t: "Voici une <b>quête de boss</b>. Cette fois, pas d'aide étape par étape. Il va te falloir <i>tout</i> ce que tu as appris dans la Lagune des Étincelles.", mood: "think" },
    "Mais j'ai confiance en toi. Mes huit bras ont confiance en toi !"
  ],
  brief: {
    label: "Ordre de mission", h2: "Ce dont le Phare a besoin",
    intro: "Voici la liste des ingénieurs. Lis-la bien : chaque objectif utilise quelque chose que tu as déjà appris.",
    goals: [
      { icon: "🔗", t: "Répare le câble de la porte : choisis un objet à placer dans les pinces de test.", hint: "Mission 4 : quels objets laissent passer l'électricité ?" },
      { icon: "💡", t: "Les deux lampes brillent <b>fort</b>.", hint: "Mission 5 : quel branchement garde les ampoules bien lumineuses ?" },
      { icon: "🛟", t: "Si une lampe grille, l'autre <b>reste allumée</b>. Les bateaux doivent toujours voir une lumière !", hint: "Mission 5 : la Chenille ou la Pieuvre ?" },
      { icon: "🎚️", t: "Un seul interrupteur éteint <b>tout</b>.", hint: "Mission 3 : où placer l'interrupteur pour que tous les chemins passent par lui ?" },
      { icon: "🚫", t: "Aucun court-circuit !", hint: "Le serment de sécurité : on ne relie jamais le + directement au −." }
    ],
    stars: "Tu commences avec ⭐⭐⭐. Chaque indice te coûte une étoile, mais tu gardes toujours au moins ⭐."
  },
  play: {
    label: "Quête de boss", tray: "Objets pour le câble",
    goalsTitle: "Liste du Phare", hint: "💡 Indice (−1 ⭐)",
    intro: { t: "Tout est sur la plaque. Choisis un objet pour les pinces, puis branche le reste. La liste passe au vert au fur et à mesure. Bonne chance !", mood: "happy" },
    hints: [
      { t: "Commence par le câble : mets un objet en <b>métal</b> dans les pinces de test. L'électricité de la pile doit d'abord passer par lui.", mood: "think" },
      { t: "Fais un chemin principal : <b>+</b> → pinces de test → interrupteur. Toute l'électricité doit passer par ce chemin avant d'arriver aux lampes.", mood: "think" },
      { t: "Maintenant, la Pieuvre : depuis l'interrupteur, donne à <b>chaque lampe son propre fil</b>, puis ramène chaque lampe au <b>−</b> avec son propre fil.", mood: "think" }
    ],
    weak: { t: "Hum… les lampes brillent à peine. L'objet dans les pinces est-il un <i>bon</i> conducteur ? Souviens-toi du petit rusé de la mission 4…", mood: "think" },
    blocked: { t: "Aucune lumière avec cet objet dans les pinces. Conducteur ou isolant ?", mood: "think" },
    win: [
      { t: "TOUS LES OBJECTIFS SONT AU VERT ! Le Phare brille de mille feux ! 🗼✨", mood: "proud" },
      "Tu as réparé le câble avec un conducteur, branché les lampes en Pieuvre (en dérivation) et placé l'interrupteur sur le chemin principal. Du vrai travail d'ingénieur !"
    ],
    test: "Vérifie : dévisse une lampe, puis bascule l'interrupteur !",
    objects: { coin: "pièce de monnaie", key: "clé", graphite: "mine de crayon", duck: "canard en caoutchouc", sock: "chaussette" }
  },
  build: {
    intro: "Envie du défi ultime ? Construis le circuit du Phare avec ton vrai kit, rien qu'avec la liste. Aucune étape !",
    steps: [
      "Deux supports de pile accrochés ensemble donnent assez de poussée pour deux lampes.",
      "Un objet en métal (une pièce ou une clé) relie deux bouts de fil : c'est ton câble de porte.",
      "Les deux lampes brillent fort.",
      "Dévisse une lampe : l'autre reste allumée.",
      "Ouvre l'interrupteur : tout s'éteint."
    ],
    done: { t: "Tu as construit le circuit du boss pour de vrai. J'en reste sans voix… et pourtant, j'ai huit bras pour applaudir !", mood: "proud" }
  },
  draw: {
    h2: "Dessine le schéma du Phare",
    intro: [
      "Les ingénieurs en veulent une copie pour la Bibliothèque. Dessine ton circuit du Phare sous forme de <b>schéma</b>, en code secret !",
      { t: "La pile, les pinces de test, l'interrupteur, les deux lampes… et montre bien les bras de la Pieuvre.", mood: "think" }
    ],
    check: ["🔋 la pile", "🔗 le câble de la porte (pinces de test)", "🎚️ l'interrupteur sur le chemin principal", "💡💡 deux lampes, chacune sur son bras"],
    nice: { t: "Un schéma digne de la Bibliothèque ! Les ingénieurs vont l'encadrer.", mood: "proud" },
    file: "schema-du-phare.png"
  },
  badge: {
    h1: "Zone 1 terminée !", name: "Légende de la Lagune",
    stars: "Ton score : {stars}",
    lines: [
      { t: "Le Phare illumine tout Voltopia. Les bateaux, les poissons et même les tortues de mer endormies retrouvent leur chemin. Et c'est grâce à TOI !", mood: "proud" },
      "Tu as conquis la <b>Lagune des Étincelles</b> : électricité statique, circuit fermé, symboles électriques, conducteurs et isolants, circuits en série et en dérivation. Ça en fait, de la science !",
      { t: "Prochaine étape : le <b>Carrefour de Corail</b>, avec les interrupteurs d'escalier, les portes à sens unique et les piles-citrons. Rendez-vous sur la carte, Légende !", mood: "happy" }
    ]
  }
}});
