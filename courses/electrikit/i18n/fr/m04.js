/* Mission 4 · Détective des conducteurs — français */
Quest.i18n.add("fr", { m04: {
  pageTitle: "Détective des conducteurs · Mission 4",
  art: { sign: "DÉTECTIVE" },
  hook: [
    { t: "Capitaine, c'est la catastrophe ! Je réparais la lampe de l'<b>Agence des Détectives</b>… et j'ai laissé tomber mon dernier fil de rechange dans le sable. Envolé !", mood: "oops" },
    "Sans fil, la boucle est coupée, et l'agence reste dans le noir. Il nous faut autre chose pour faire passer l'électricité.",
    { t: "Mais voilà le mystère : l'électricité ne passe <b>pas partout</b>. Certaines choses la laissent passer, d'autres non. Lesquelles ?", mood: "think" },
    "Sors ta loupe. Aujourd'hui, on mène l'<b>enquête</b> ! 🔍"
  ],
  learn: {
    label: "L'école des détectives", h2: "Deux familles de matières",
    intro: "Un bon détective connaît ses suspects. Retourne les cartes : voici les deux grandes familles de matières… et une petite rusée entre les deux !",
    flipped: "Cartes retournées : {n} sur 3", done: "Que l'enquête commence ! ★", tap: "touche pour retourner",
    allMet: { t: "Tu connais les suspects. Maintenant, place aux vrais objets : direction mon labo !", mood: "proud" },
    cards: {
      conductor: { icon: "⚡", name: "Conducteur", nick: "Le grand copain de l'électricité", back: "Un <b>conducteur</b> est une matière qui laisse facilement passer l'électricité. Presque tous les <b>métaux</b> sont d'excellents conducteurs : le cuivre, le fer, l'acier, l'aluminium, l'or… Leurs électrons peuvent se balader librement." },
      insulator: { icon: "🛑", name: "Isolant", nick: "Le mur", back: "Un <b>isolant</b> est une matière qui bloque l'électricité. <b>Le plastique, le caoutchouc, le bois, le verre, le tissu et le papier</b> sont des isolants. Ils retiennent si fort leurs électrons que rien ne peut circuler." },
      graphite: { icon: "✏️", name: "Graphite", nick: "Le petit rusé", back: "La mine grise d'un crayon est en <b>graphite</b>. Ce n'est pas un métal, et pourtant il laisse passer <i>un peu</i> d'électricité. C'est un <b>conducteur faible</b>. Garde-le à l'œil, au labo !" }
    }
  },
  lab: {
    label: "Le labo", h2: "Interrogatoire des suspects",
    intro: [
      "Bienvenue dans mon labo ! Le circuit est prêt, mais il est coupé entre les deux <b>pinces de test</b>. L'objet que tu glisses entre les pinces devient un morceau de la boucle !",
      { t: "Touche un objet pour le mettre dans les pinces. Regarde l'ampoule, puis décide : <b>conducteur</b> ou <b>isolant</b> ?", mood: "think" }
    ],
    tray: "Suspects", conductors: "⚡ Conducteurs", insulators: "🛑 Isolants",
    sortC: "⚡ Conducteur", sortI: "🛑 Isolant",
    ask: { t: "Regarde l'ampoule ! Alors, verdict pour « <b>{name}</b> » : conducteur ou isolant ?", mood: "think" },
    pickFirst: "Choisis d'abord un suspect !",
    progress: "Triés : {n} sur 8",
    wrong: { t: "Hum… regarde encore l'ampoule. Si elle s'allume, c'est que l'électricité est passée !", mood: "think" },
    done: [
      { t: "Affaire classée ! Tous les suspects sont triés.", mood: "proud" },
      "Tu as repéré l'indice ? Tous les bons conducteurs étaient en <b>métal</b>. Le plastique, le caoutchouc, le bois et le tissu étaient tous des isolants. Et ce petit rusé de graphite ? Un conducteur faible."
    ],
    objects: {
      coin: { name: "pièce de monnaie", say: "Une pièce, c'est du métal : l'électricité passe comme une fusée. Conducteur !" },
      key: { name: "clé", say: "Une clé, c'est du métal aussi. Et l'électricité adore le métal !" },
      clip: { name: "trombone", say: "Un trombone, c'est un fil d'acier plié. L'acier est un métal : il conduit." },
      spoon: { name: "cuillère en métal", say: "Une cuillère en métal conduit. Une cuillère en plastique, non ! Essaie les deux à la maison." },
      graphite: { name: "mine de crayon (graphite)", say: "Tu as vu ? L'ampoule brille <i>à peine</i>. Le graphite est un <b>conducteur faible</b> : il laisse passer l'électricité, mais en traînant les pieds." },
      duck: { name: "canard en caoutchouc", say: "Le caoutchouc et le plastique ne lâchent pas leurs électrons. Isolant ! Coin-coin." },
      wood: { name: "morceau de bois", say: "Le bois sec bloque l'électricité. Isolant !" },
      sock: { name: "chaussette", say: "Le coton et la laine sont des isolants. Pour l'électricité, ta chaussette, c'est un mur !" }
    }
  },
  build: {
    intro: "Maintenant, transforme ton kit en vrai <b>détecteur de conducteurs</b>, et mène l'enquête chez toi !",
    steps: [
      "Remonte le circuit du phare : pile → interrupteur → ampoule → pile. Ferme l'interrupteur : la lumière s'allume.",
      "Détache le fil d'<i>une</i> des bornes de l'ampoule. Sur cette borne libre, accroche un deuxième fil.",
      "Te voilà avec deux bouts de fil libres : ce sont tes <b>sondes de détective</b> ! 🕵️",
      "Fais se toucher les deux bouts en métal. Ça s'allume ? Ton détecteur marche !",
      "Pose les deux sondes sur un objet, sans qu'elles se touchent. Lumière ALLUMÉE = conducteur. Lumière ÉTEINTE = isolant."
    ],
    table: "Carnet d'enquête", object: "Objet", guess: "Mon idée", result: "Résultat",
    rows: ["papier d'aluminium", "cuillère en plastique", "fourchette en métal", "feuille de papier", "gomme", "bouchon en liège", "mine de crayon", "pièce de monnaie"],
    yourOwn: "ton idée à toi…",
    score: "Bonnes prédictions : {n} sur {m}",
    need: "Teste au moins 4 objets",
    done: { t: "Quel carnet ! Tu as passé ta maison au peigne fin, comme les meilleurs détectives.", mood: "proud" }
  },
  mystery: {
    h2: "Le mystère de la gaine en plastique",
    intro: "Détective, une nouvelle affaire t'attend. Fais ta <b>prédiction</b> !",
    q: "Regarde n'importe quel fil : le métal à l'intérieur est enveloppé dans une gaine en plastique. Pourquoi ?",
    opts: { pretty: "Pour que les fils soient jolis et colorés", safe: "Pour garder l'électricité dedans et protéger nos doigts", fast: "Pour que l'électricité aille plus vite" },
    test: "Repense au labo : que fait le plastique à l'électricité ?",
    answer: "🛡️ <b>Pour garder l'électricité dedans, et nous protéger !</b> Le métal à l'intérieur est le conducteur : c'est la route. Le plastique est un isolant : c'est la barrière qui empêche l'électricité de s'échapper vers d'autres fils… ou vers nous !",
    fact: "💧 <b>Important :</b> ton corps conduit un peu l'électricité, et la peau <b>mouillée</b> la conduit beaucoup mieux, car l'eau qui contient du sel et des saletés est conductrice. Voilà pourquoi on ne touche jamais une prise de courant ou un appareil électrique avec les mains mouillées. Les petites piles de notre kit, elles, sont trop faibles pour te faire mal : tu peux explorer sans danger.",
    star: "Les électriciens portent des gants en caoutchouc, et ils se tiennent parfois debout sur un tapis en caoutchouc. Avec ce que tu as découvert aujourd'hui, saurais-tu expliquer pourquoi ?"
  },
  draw: {
    h2: "Dessine ton tableau d'enquête",
    intro: [
      "Tout détective tient un dossier. Dessine un tableau : les <b>conducteurs</b> d'un côté, les <b>isolants</b> de l'autre.",
      { t: "Dessine les objets que tu as testés, et ajoute tes propres découvertes faites à la maison !", mood: "think" }
    ],
    check: ["⚡ un côté conducteurs", "🛑 un côté isolants", "🔍 au moins 3 objets de chaque côté", "✏️ et le graphite, il va où ?"],
    nice: { t: "Un dossier en béton ! Accroche-le au mur de ton agence de détective.", mood: "proud" },
    file: "tableau-enquete.png"
  },
  badge: {
    h1: "L'Agence des Détectives brille !", name: "As de l'enquête",
    lines: [
      { t: "On a refermé la boucle avec un trombone (un conducteur, évidemment !), et l'Agence des Détectives brille de nouveau. Superbe travail, Détective !", mood: "proud" },
      "Aujourd'hui, tu as appris que les <b>conducteurs</b> (comme les métaux) laissent passer l'électricité, et que les <b>isolants</b> (comme le plastique, le caoutchouc ou le bois) la bloquent. C'est pour ça que les fils sont entourés d'une gaine en plastique.",
      { t: "Prochaine mission : que se passe-t-il quand on branche <b>deux</b> ampoules ? La chenille ou la pieuvre… surprise !", mood: "happy" }
    ]
  }
}});
