/* Mission 9 · L'énergie du citron — français */
Quest.i18n.add("fr", { m09: {
  pageTitle: "L'énergie du citron · Mission 9",
  art: { dark: "La Banque des Piles, toute vide", lit: "La Banque des Piles, pleine d'énergie citronnée" },
  hook: [
    { t: "Capitaine, c'est urgent ! La <b>Banque des Piles</b>, là où Voltopia garde ses piles de secours, est <b>vide</b>. Plus une seule pile !", mood: "oops" },
    "Tout ce qui me reste, c'est un panier de citrons du Lagon aux Citrons. Et quelques lamelles de métal de ton kit…",
    { t: "Attends. Une pile, au fond, qu'est-ce que <i>c'est</i> ? Qu'est-ce qu'il y a dedans pour fabriquer de l'électricité ?", mood: "think" },
    { t: "J'ai une idée complètement folle. Et si on fabriquait une pile avec des <b>fruits</b> ?", mood: "wow" }
  ],
  inside: {
    label: "Dans une pile", h2: "Trois ingrédients",
    intro: "Pour faire une pile, il ne faut que trois ingrédients. Retourne les cartes pour les découvrir !",
    tap: "touche-moi", flipAll: "Retourne les 3 cartes", flipped: "{n} sur 3 retournées", done: "Toutes retournées ! ★",
    allMet: [
      { t: "Deux métaux différents, et un jus entre les deux. C'est toute la recette !", mood: "proud" },
      "Ta pile AA cache la même recette, simplement bien rangée dans un petit tube en métal."
    ],
    cards: {
      zinc: { name: "Zinc", nick: "Le généreux", back: "Ce métal gris <b>donne</b> peu à peu de minuscules particules appelées <b>électrons</b>. Il devient le côté <b>−</b> de la pile." },
      copper: { name: "Cuivre", nick: "L'attrapeur", back: "Ce métal orangé, c'est là que les électrons veulent aller. Il devient le côté <b>+</b> de la pile." },
      juice: { name: "Jus de citron", nick: "Le passeur", back: "Entre les deux métaux, il faut un liquide acide, appelé <b>électrolyte</b>. Le jus de citron est parfait : il laisse de minuscules grains chargés voyager d'un métal à l'autre." }
    }
  },
  lab: {
    label: "Le labo des citrons", h2: "Fabrique une pile-citron",
    intro: [
      "Bienvenue dans mon labo des citrons ! Chaque citron a une lamelle de cuivre (<b>+</b>) et une lamelle de zinc (<b>−</b>). Ajoute des citrons, et choisis ce que tu branches.",
      { t: "Mission 1 : <b>mesure</b> un citron avec le voltmètre. Quelle poussée donne-t-il ?", mood: "think" }
    ],
    add: "+ Ajouter un citron", remove: "− Enlever", flipLemon: "Touche un citron pour le retourner",
    connect: "Brancher sur :", meter: "Voltmètre", led: "LED", bulb: "Ampoule",
    volts: "{v} volts",
    goals: { measure: "Mesure un citron", led: "Allume la LED", bulb: "Essaie l'ampoule" },
    one: { t: "Environ <b>0,9 volt</b> pour un seul citron ! Une pile AA donne 1,5 volt. Pas mal, pour un fruit !", mood: "wow" },
    ledGoal: { t: "Mission 2 : allume la <b>LED</b>. Une LED a besoin d'environ 2 volts de poussée. Combien de citrons te faudra-t-il ?", mood: "think" },
    tooWeak: { t: "Pas encore assez de poussée : la LED a besoin d'environ 2 volts. Ajoute un citron à la Chenille !", mood: "think" },
    backwards: { t: "Un citron est dans le <b>mauvais sens</b> ! Il pousse contre son voisin, et leurs poussées s'annulent. Touche-le pour le retourner.", mood: "oops" },
    ledOn: { t: "Elle brille ! Une toute petite lueur, mais c'est de l'<b>électricité de citron</b> ! Des citrons à la queue leu leu additionnent leur poussée, exactement comme des piles.", mood: "wow" },
    bulbGoal: { t: "Mission 3 : maintenant, essaie l'<b>ampoule</b> avec tous tes citrons.", mood: "think" },
    bulbOff: [
      { t: "Rien du tout. L'ampoule reste complètement éteinte, même avec beaucoup de poussée !", mood: "oops" },
      { t: "Voilà pourquoi : les citrons donnent assez de <b>poussée</b> pour une LED, mais seulement un tout petit <b>filet</b> d'électricité. Une ampoule, elle, a très soif : il lui en faut des centaines de fois plus.", mood: "think" }
    ],
    progress: "Termine les 3 missions du labo",
    done: { t: "Trois expériences, trois découvertes. Quel génie des piles !", mood: "proud" }
  },
  build: {
    intro: "Fabriquons une vraie pile-citron ! Il te faut <b>3 ou 4 citrons</b>, et les lamelles de cuivre et de zinc de ton kit. Mieux vaut avoir un adulte à côté de toi.",
    steps: [
      "Roule chaque citron sur la table en appuyant fort. Ça écrase l'intérieur et le rend plus juteux.",
      "Plante une lamelle de <b>cuivre</b> et une lamelle de <b>zinc</b> dans chaque citron, à deux doigts l'une de l'autre. Elles ne doivent pas se toucher !",
      "Mesure un citron : borne <span class=\"red-dot\"></span> rouge du voltmètre sur le cuivre, borne noire sur le zinc, sur le calibre <b>3 V</b>. Qu'est-ce qui s'affiche ?",
      "Fais une Chenille : relie le <b>cuivre</b> du citron 1 au <b>zinc</b> du citron 2, et ainsi de suite. Mesure encore !",
      "Relie le bout de cuivre libre à la borne <span class=\"red-dot\"></span> rouge de la LED, et la borne noire de la LED au bout de zinc libre. Fais le noir dans la pièce. Vois-tu une lueur ?",
      "Quand tu as fini, jette les citrons. <b>Ne les mange pas</b> : le métal passe dans le jus. Lave-toi les mains."
    ],
    done: { t: "Tu as fabriqué de l'électricité avec des fruits ! Alessandro Volta serait fier de toi.", mood: "proud" }
  },
  mystery: {
    h2: "Le mystère de la patate",
    intro: "Fais ta <b>prédiction</b> !",
    q: "On remplace les citrons par des <b>pommes de terre</b>. Que se passe-t-il ?",
    opts: { works: "Ça marche toujours", nothing: "Il ne se passe rien", explode: "Les patates explosent" },
    test: "Repense aux trois ingrédients. Est-ce qu'il y a du jus dans une pomme de terre ?",
    answer: "🥔 <b>Ça marche toujours !</b> Une pomme de terre est pleine de jus, elle aussi : zinc, cuivre et patate, ça fait une pile. Les pommes, les oranges et même les cornichons marchent aussi. Des scientifiques ont découvert qu'une patate <b>cuite à l'eau</b> marche encore mieux !",
    fact: "⚡ <b>Histoire vraie :</b> la toute première pile a été fabriquée en 1800 par Alessandro Volta. C'était une pile, au sens propre : des disques de zinc et de cuivre empilés, avec entre eux du tissu trempé dans de l'eau salée. Le <b>volt</b> porte son nom… et <b>Volt</b>opia aussi !",
    star: "Une pile-citron, c'est amusant, mais il faudrait des milliers de citrons pour recharger un téléphone. Chaque façon de fabriquer de l'électricité a ses bons et ses mauvais côtés. Si tu pouvais inventer une nouvelle sorte de pile, avec quoi la fabriquerais-tu, et pourquoi ?"
  },
  draw: {
    h2: "Dessine une affiche de la pile-fruit",
    intro: [
      "Fais une affiche qui explique la pile-fruit : les citrons à la queue leu leu, les lamelles de cuivre et de zinc, les fils et la LED qui brille.",
      { t: "Indique les côtés <b>+</b> et <b>−</b>. Bonus : dessine ta propre idée de pile en fruit ou en légume !", mood: "think" }
    ],
    check: ["🍋 des citrons à la queue leu leu", "🟧 le cuivre (+)", "⬜ le zinc (−)", "🔴 une LED qui brille"],
    nice: { t: "Quelle affiche ! Je l'accrocherais bien dans la Banque des Piles.", mood: "proud" },
    file: "energie-du-citron.png"
  },
  badge: {
    h1: "La Banque des Piles est rechargée !", name: "Scientifique des fruits",
    lines: [
      { t: "La Banque des Piles brille à nouveau, et elle sent délicieusement bon le citron ! 🍋", mood: "proud" },
      "Aujourd'hui, tu as appris qu'une <b>pile</b>, c'est de la chimie : deux métaux différents, et un jus entre les deux. Plus on met de cellules à la queue leu leu, plus la <b>poussée</b> est forte (les volts), mais les fruits ne donnent qu'un tout petit <b>filet</b> d'électricité.",
      { t: "Il ne reste plus que le boss de la Zone 2 : le carrefour le plus animé de Voltopia a besoin d'un feu tricolore. Rendez-vous sur la carte !", mood: "happy" }
    ]
  }
}});
