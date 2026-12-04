/* Mission 10 · Le pousse-mètre de Pulpo — français */
Quest.i18n.add("fr", { m10: {
  pageTitle: "Le pousse-mètre de Pulpo · Mission 10",
  art: { dark: "Le grand toboggan de la Tour Plouf, tout éteint", lit: "La Tour Plouf illuminée, avec des enfants qui dévalent le toboggan" },
  hook: [
    { t: "Bienvenue dans la <b>Fosse des Mesures</b>, Capitaine ! Ici, tout tourne autour d'une grande question : <b>combien</b> ?", mood: "wow" },
    "Voici la <b>Tour Plouf</b>, le toboggan aquatique préféré de Voltopia. Ses lumières marchent avec des piles, et elles sont toutes éteintes.",
    { t: "Les ingénieurs ont laissé un mot : <i>il manque de la poussée</i>. Alors j'ai poussé la tour de mes huit bras. Elle n'a pas bougé d'un millimètre !", mood: "oops" },
    { t: "Attends… Ils parlent peut-être de la poussée des <b>piles</b>. Découvrons comment la mesurer !", mood: "think" }
  ],
  slide: {
    label: "Le secret", h2: "L'électricité, c'est comme un toboggan",
    intro: [
      "Voici ma façon préférée d'imaginer l'électricité : un <b>toboggan aquatique</b> !",
      { t: "La pile, c'est la tour du toboggan. Plus la tour est haute, plus les enfants descendent vite. Touche <b>Ajouter une pile</b> et regarde.", mood: "think" }
    ],
    aria: "Un toboggan aquatique qui grandit à chaque pile ajoutée, à côté d'une ampoule et d'un voltmètre",
    add: "+ Ajouter une pile", remove: "− Enlever", push: "POUSSÉE",
    count: "{n} × 🔋",
    progress: "Essaie avec 1, 2 et 3 piles",
    n1: "Une pile : un petit toboggan. Les enfants glissent tout doucement, et l'ampoule brille faiblement. L'appareil indique <b>1,5</b>.",
    n2: { t: "Deux piles : le toboggan est deux fois plus haut ! Il descend plus d'enfants chaque seconde, et l'ampoule brille bien. L'appareil indique <b>3</b>.", mood: "wow" },
    n3: { t: "Trois piles : un toboggan géant ! Zioum ! L'ampoule brille très fort, et l'appareil indique <b>4,5</b>.", mood: "wow" },
    done: [
      { t: "Une pile donne donc une <b>poussée</b> à l'électricité, comme la hauteur d'un toboggan. Cette poussée s'appelle la <b>tension</b>, et on la mesure en <b>volts</b>.", mood: "proud" },
      "Une pile AA pousse avec 1,5 volt. Mets des piles en Chenille, et leurs poussées s'additionnent : 1,5, puis 3, puis 4,5 !",
      { t: "Et l'appareil qui mesure la poussée, c'est le <b>voltmètre</b>. Mon pousse-mètre !", mood: "happy" }
    ]
  },
  meet: {
    label: "Voici le voltmètre", h2: "Comment se servir d'un pousse-mètre",
    intro: "Mon pousse-mètre a un vrai nom : le <b>voltmètre</b>. Retourne les cartes pour apprendre à t'en servir !",
    tap: "touche-moi", flipAll: "Retourne les 3 cartes", flipped: "{n} sur 3 retournées", done: "Tout est retourné ! ★",
    allMet: { t: "Le plus sur le plus, le bon calibre, et toujours à côté. Tu peux mesurer !", mood: "proud" },
    cards: {
      knobs: { name: "Plus et moins", nick: "Rouge et noir", back: "La borne <b>+</b> du voltmètre va du côté <b>+</b> de la pile. La borne <b>−</b> va du côté <b>−</b>. Si tu les inverses, l'aiguille essaie de partir à reculons !" },
      ranges: { name: "Deux calibres", nick: "3 V et 15 V", icon: "🎚️", back: "Le voltmètre de ton kit peut mesurer jusqu'à <b>3 volts</b>, ou jusqu'à <b>15 volts</b>. Pour une ou deux piles, prends 3. Pour trois piles, prends 15, sinon l'aiguille se cogne au bout !" },
      beside: { name: "Côte à côte", nick: "L'observateur", icon: "👀", back: "Un voltmètre n'entre pas dans la boucle. Il se place <b>à côté</b> d'une pièce, un fil de chaque côté, et il observe. Comme quelqu'un au bord de la piscine qui mesure la hauteur du toboggan." }
    }
  },
  play: {
    help: "La borne rouge <b>+</b> du voltmètre va du côté <b>+</b> de la pile.",
    l1name: "Mesure une pile", l2name: "Allume et mesure", l3name: "Trois piles",
    l1intro: { t: "Niveau 1 : une pile et le voltmètre. Relie la borne rouge <b>+</b> du voltmètre au <b>+</b> de la pile, et sa borne noire au <b>−</b>. Combien de poussée ?", mood: "happy" },
    l2intro: { t: "Niveau 2 : deux piles ! Allume l'ampoule. Puis branche le voltmètre <b>à côté</b> de l'ampoule, pour mesurer la poussée qu'elle reçoit.", mood: "happy" },
    l3intro: { t: "Niveau 3 : trois piles en Chenille. Allume l'ampoule et mesure encore. Que va indiquer l'appareil ?", mood: "think" },
    l1win: { t: "<b>1,5 volt !</b> C'est la poussée d'une pile AA. C'est même écrit dessus. Va vérifier !", mood: "proud" },
    l2win: { t: "<b>3 volts</b>, et l'ampoule brille bien. Deux piles, deux fois plus de poussée !", mood: "proud" },
    l3win: [
      { t: "<b>4,5 volts !</b> L'ampoule brille de mille feux, et l'aiguille a filé tout au bout de l'échelle !", mood: "wow" },
      "Sur le vrai voltmètre, c'est le moment de prendre la borne <b>15</b>. 1,5, puis 3, puis 4,5 : chaque pile ajoute la même poussée !"
    ],
    hint1: { t: "Deux fils seulement : le <b>+</b> de la pile vers la borne <span class=\"red-dot\"></span> rouge du voltmètre, et le <b>−</b> de la pile vers sa borne noire.", mood: "think" },
    hint2: { t: "D'abord, fais une boucle : le <b>+</b> de la pile vers l'ampoule, l'ampoule vers le <b>−</b> de la pile. Puis deux fils de plus, de chaque côté de l'ampoule vers le voltmètre. Borne rouge du côté <b>+</b>.", mood: "think" },
    hint3: { t: "Comme avant : pile, ampoule, pile. Puis le voltmètre à côté de l'ampoule, borne rouge du côté <b>+</b>.", mood: "think" },
    backwards: { t: "L'aiguille veut partir <b>à reculons</b> ! Les bornes rouge et noire sont inversées. Échange les deux fils du voltmètre.", mood: "oops" },
    inLoop: { t: "L'ampoule est éteinte ! Le voltmètre est <b>dans</b> la boucle, et il ne laisse presque pas passer l'électricité. C'est un observateur : place-le plutôt <b>à côté</b> de l'ampoule.", mood: "think" },
    addMeter: { t: "L'ampoule brille ! Maintenant, mesure sa poussée : branche le voltmètre à côté d'elle.", mood: "happy" }
  },
  build: {
    intro: "Place au vrai pousse-mètre ! Prends le <b>voltmètre</b>, trois <b>supports de pile</b>, une ampoule et quelques fils.",
    steps: [
      "Mets une pile AA dans un support. Sur le voltmètre, repère la borne <b>−</b> et la borne marquée <b>3</b>.",
      "Relie le <b>+</b> de la pile à la borne <b>3</b>, et le <b>−</b> de la pile à la borne <b>−</b>. Lis l'aiguille. Est-elle près de 1,5 ?",
      "Maintenant, fais une boucle avec une ampoule, et branche le voltmètre à côté de l'ampoule. Note les volts, et la force de la lumière.",
      "Accroche un deuxième support : deux piles en Chenille. Mesure encore, et regarde l'ampoule.",
      "Troisième support ! D'abord, déplace le fil du voltmètre de la borne <b>3</b> vers la borne <b>15</b>. Cette fois, prends une ampoule de <b>3,8 V</b> : une ampoule de 2,5 V risquerait de griller avec autant de poussée.",
      "Fini ? Ouvre la boucle et sors les piles de leurs supports."
    ],
    done: { t: "Tu as mesuré une vraie poussée avec un vrai appareil. Les électriciens font exactement ça tous les jours !", mood: "proud" }
  },
  mystery: {
    h2: "Le mystère des piles côte à côte",
    intro: "Fais ta <b>prédiction</b> !",
    q: "Pulpo branche deux piles <b>côte à côte</b>, en Pieuvre : le + avec le +, et le − avec le −. Qu'indique le voltmètre ?",
    opts: { same: "1,5 volt", double: "3 volts", zero: "0 volt" },
    test: "Pense au toboggan. Deux toboggans côte à côte : est-ce que l'un des deux est plus haut ?",
    answer: "🔋 <b>1,5 volt !</b> Deux toboggans côte à côte sont chacun aussi hauts qu'un seul. Des piles côte à côte ne poussent pas plus fort, mais ensemble, elles durent plus longtemps. Pour plus de poussée, il faut mettre les piles en <b>Chenille</b>, le + contre le −.",
    fact: "⚡ <b>Histoire vraie :</b> l'anguille électrique, un poisson des rivières d'Amérique du Sud, peut produire une décharge de plus de <b>500 volts</b>. C'est la poussée de plus de 300 piles AA en Chenille ! Elle s'en sert pour chasser, et pour se défendre.",
    star: "Un voltmètre nous fait voir quelque chose d'invisible : la poussée cachée dans une pile. On a inventé des appareils pour mesurer la chaleur, le vent, le temps et même les tremblements de terre. Y a-t-il des choses importantes qu'aucun appareil ne pourra jamais mesurer ? La gentillesse ? La curiosité ? Qu'en penses-tu ?"
  },
  draw: {
    h2: "Dessine un graphique de la poussée",
    intro: [
      "Fais un graphique en barres ! Dessine trois barres : une pour 1 pile, une pour 2, une pour 3. Chaque barre est aussi haute que sa poussée : 1,5 volt, 3 volts et 4,5 volts.",
      { t: "Au-dessus de chaque barre, dessine l'ampoule : faible, normale ou super brillante. Tu vois une règle se dessiner ?", mood: "think" }
    ],
    check: ["📊 trois barres", "🔋 1, 2 et 3 piles", "📏 1,5 V, 3 V et 4,5 V", "💡 la force de la lumière"],
    nice: { t: "Barre plus haute, ampoule plus brillante. Ça, c'est un vrai graphique de scientifique !", mood: "proud" },
    file: "pousse-metre.png"
  },
  badge: {
    h1: "La Tour Plouf est rallumée !", name: "Pro du pousse-mètre",
    lines: [
      { t: "La Tour Plouf brille, et les enfants dévalent de nouveau le toboggan !", mood: "proud" },
      "Aujourd'hui, tu as appris que la poussée d'une pile s'appelle la <b>tension</b>. On la mesure en <b>volts</b>, avec un <b>voltmètre</b>. Des piles en Chenille additionnent leur poussée : 1,5, puis 3, puis 4,5.",
      { t: "Prochaine étape : la poussée fait <b>couler</b> l'électricité. Mais combien en passe ? J'ai un compteur de courant à te montrer. Rendez-vous sur la carte !", mood: "happy" }
    ]
  }
}});
