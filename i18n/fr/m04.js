/* Mission 4 · Détective des conducteurs — français */
Quest.i18n.add("fr", { m04: {
  pageTitle: "Détective des conducteurs · Mission 4",
  art: { sign: "DÉTECTIVE" },
  hook: [
    { t: "Capitaine, urgence ! Je réparais la lampe du <b>Bureau des Détectives</b>... et j'ai fait tomber le dernier fil de rechange dans le sable. Disparu !", mood: "oops" },
    "Sans fil, la boucle a un trou, et le bureau reste dans le noir. Il nous faut autre chose pour transporter l'électricité.",
    { t: "Mais voilà le mystère : <b>tout ne laisse pas passer</b> l'électricité. Certaines choses oui, d'autres non. Lesquelles ?", mood: "think" },
    "Prends ta loupe. Aujourd'hui, on est <b>détectives</b> ! 🔍"
  ],
  learn: {
    label: "L'école des détectives", h2: "Deux sortes de matières",
    intro: "Tout détective doit connaître ses suspects. Retourne les cartes pour découvrir les deux sortes de matières, et une petite rusée entre les deux !",
    flipped: "{n} cartes retournées sur 3", done: "Prêt·e pour l'enquête ! ★", tap: "touche pour retourner",
    allMet: { t: "Maintenant, tu connais les suspects. Testons de vrais objets dans mon labo !", mood: "proud" },
    cards: {
      conductor: { icon: "⚡", name: "Conducteur", nick: "Le meilleur ami de l'électricité", back: "Un <b>conducteur</b> est une matière qui laisse facilement passer l'électricité. Presque tous les <b>métaux</b> sont d'excellents conducteurs : le cuivre, le fer, l'acier, l'aluminium, l'or... Leurs électrons peuvent sauter librement." },
      insulator: { icon: "🛑", name: "Isolant", nick: "Le mur", back: "Un <b>isolant</b> est une matière qui bloque l'électricité. <b>Le plastique, le caoutchouc, le bois, le verre, le tissu et le papier</b> sont des isolants. Ils retiennent leurs électrons si fort que rien ne peut circuler." },
      graphite: { icon: "✏️", name: "Graphite", nick: "Le petit rusé", back: "La pointe grise d'un crayon est en <b>graphite</b>. Ce n'est pas un métal, mais il laisse quand même passer <i>un peu</i> d'électricité. C'est un <b>conducteur faible</b>. Méfie-toi de lui au labo !" }
    }
  },
  lab: {
    label: "Le labo", h2: "Teste les suspects",
    intro: [
      "Voici mon labo. Le circuit est prêt, mais il y a un trou entre les deux <b>pinces de test</b>. Ce que tu mets dans les pinces devient une partie de la boucle !",
      { t: "Touche un objet pour le pincer. Regarde l'ampoule, puis décide : <b>conducteur</b> ou <b>isolant</b> ?", mood: "think" }
    ],
    tray: "Suspects", conductors: "⚡ Conducteurs", insulators: "🛑 Isolants",
    sortC: "⚡ Conducteur", sortI: "🛑 Isolant",
    ask: { t: "Regarde l'ampoule ! Alors, l'objet « <b>{name}</b> » est-il conducteur ou isolant ?", mood: "think" },
    pickFirst: "Touche d'abord un suspect !",
    progress: "{n} sur 8 triés",
    wrong: { t: "Hmm, regarde encore l'ampoule. De la lumière, ça veut dire que l'électricité est passée !", mood: "think" },
    done: [
      { t: "Affaire classée ! Tous les suspects sont triés.", mood: "proud" },
      "Tu as remarqué ? Tous les bons conducteurs étaient en <b>métal</b>. Le plastique, le caoutchouc, le bois et le tissu étaient tous isolants. Et le graphite, ce petit rusé, était un conducteur faible."
    ],
    objects: {
      coin: { name: "pièce de monnaie", say: "Les pièces sont en métal, alors l'électricité passe à toute vitesse. Conducteur !" },
      key: { name: "clé", say: "Les clés aussi sont en métal. L'électricité adore le métal !" },
      clip: { name: "trombone", say: "Un trombone, c'est un fil d'acier tordu. L'acier est un métal, donc il conduit." },
      spoon: { name: "cuillère en métal", say: "Une cuillère en métal conduit. Une cuillère en plastique, non ! Essaie les deux à la maison." },
      graphite: { name: "pointe de crayon (graphite)", say: "Tu as vu ? L'ampoule brille <i>à peine</i>. Le graphite est un <b>conducteur faible</b> : il laisse passer l'électricité, mais en ronchonnant." },
      duck: { name: "canard en caoutchouc", say: "Le caoutchouc et le plastique retiennent leurs électrons. Isolant ! Coin-coin." },
      wood: { name: "morceau de bois", say: "Le bois sec bloque l'électricité. Isolant !" },
      sock: { name: "chaussette", say: "Le coton et la laine sont des isolants. Ta chaussette est un mur pour l'électricité." }
    }
  },
  build: {
    intro: "Maintenant, transforme ton kit en vrai <b>testeur de conducteurs</b> et enquête dans ta maison !",
    steps: [
      "Reconstruis le circuit Première lumière : pile → interrupteur → ampoule → pile. Ferme l'interrupteur : lumière.",
      "Décroche le fil d'<i>une</i> des bornes de l'ampoule. Accroche un deuxième fil sur cette borne libre.",
      "Tu as maintenant deux bouts de fil libres : ce sont tes <b>sondes de détective</b> ! 🕵️",
      "Fais toucher les deux bouts en métal. De la lumière ? Ton testeur marche !",
      "Pince les deux sondes sur un objet (sans qu'elles se touchent). Lumière ALLUMÉE = conducteur. Lumière ÉTEINTE = isolant."
    ],
    table: "Carnet du détective", object: "Objet", guess: "Mon idée", result: "Résultat",
    rows: ["papier d'aluminium", "cuillère en plastique", "fourchette en métal", "papier", "gomme", "brique de jeu", "pointe de crayon", "pièce de monnaie"],
    yourOwn: "ton idée à toi...",
    score: "Bonnes prédictions : {n} sur {m}",
    need: "Teste au moins 4 objets",
    done: { t: "Quel carnet ! Tu as enquêté dans ta maison comme un vrai détective.", mood: "proud" }
  },
  mystery: {
    h2: "Le mystère de la gaine en plastique",
    intro: "Détective, voici une affaire pour toi. Fais ta <b>prédiction</b> !",
    q: "Regarde n'importe quel fil : le métal à l'intérieur est entouré d'une gaine en plastique. Pourquoi ?",
    opts: { pretty: "Pour que les fils soient colorés", safe: "Pour garder l'électricité dedans, et protéger nos doigts", fast: "Pour que l'électricité aille plus vite" },
    test: "Repense au labo : que fait le plastique à l'électricité ?",
    answer: "🛡️ <b>Pour garder l'électricité dedans, et nous protéger !</b> Le métal à l'intérieur, c'est le conducteur : la route. Le plastique, c'est un isolant : une barrière qui empêche l'électricité de s'échapper vers d'autres fils... ou vers nous !",
    fact: "💧 <b>Important :</b> ton corps conduit un peu l'électricité, et la peau <b>mouillée</b> la conduit beaucoup mieux, parce que l'eau avec du sel et des saletés dedans est conductrice. C'est pour ça qu'on ne touche jamais la prise du mur ni les appareils électriques avec les mains mouillées. Les petites piles de notre kit sont trop faibles pour te faire mal : tu peux explorer sans danger.",
    star: "Les électriciens portent des gants en caoutchouc et se mettent parfois debout sur des tapis en caoutchouc. Avec ce que tu as découvert aujourd'hui, peux-tu expliquer pourquoi ?"
  },
  draw: {
    h2: "Dessine ton tableau de détective",
    intro: [
      "Tout détective tient un dossier. Dessine un tableau : les <b>conducteurs</b> d'un côté, les <b>isolants</b> de l'autre.",
      { t: "Dessine les objets que tu as testés, et ajoute tes propres découvertes de la maison !", mood: "think" }
    ],
    check: ["⚡ un côté conducteurs", "🛑 un côté isolants", "🔍 au moins 3 objets de chaque côté", "✏️ où va le graphite ?"],
    nice: { t: "Un dossier de première classe ! Accroche-le au mur de ton bureau de détective.", mood: "proud" },
    file: "tableau-detective.png"
  },
  badge: {
    h1: "Le Bureau des Détectives est allumé !", name: "Super Détective",
    lines: [
      { t: "On a bouché le trou avec un trombone, un conducteur bien sûr, et le Bureau des Détectives brille ! Excellent travail, Détective.", mood: "proud" },
      "Aujourd'hui, tu as appris que les <b>conducteurs</b> (comme les métaux) laissent passer l'électricité, et que les <b>isolants</b> (comme le plastique, le caoutchouc et le bois) la bloquent. C'est pour ça que les fils ont une gaine en plastique.",
      { t: "Prochaine mission : que se passe-t-il quand on branche <b>deux</b> ampoules ? La chenille ou les tentacules... tu vas voir !", mood: "happy" }
    ]
  }
}});
