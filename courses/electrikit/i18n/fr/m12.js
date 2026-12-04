/* Mission 12 · La molette magique — français */
Quest.i18n.add("fr", { m12: {
  pageTitle: "La molette magique · Mission 12",
  art: { dark: "La chambre de Pulpo, avec une lampe aveuglante", lit: "La chambre de Pulpo, avec une douce veilleuse", glare: "ÇA ÉBLOUIT !" },
  hook: [
    { t: "Capitaine, je n'ai pas dormi depuis <b>trois nuits</b>. Regarde mes yeux ! Mes huit bras bâillent en même temps.", mood: "oops" },
    "La lampe de ma chambre, dans la <b>Grotte Roupillon</b>, n'a que deux positions. <b>Éteinte</b> : il fait si noir que chaque ombre ressemble à un requin. <b>Allumée</b> : c'est comme dormir à l'intérieur du soleil !",
    { t: "Il me faudrait un entre-deux. Une petite lumière douce, toute endormie. Est-ce qu'on peut allumer une lampe <i>juste un petit peu</i> ?", mood: "think" },
    { t: "Je crois qu'il faut freiner l'électricité. Filons au parc aquatique pour découvrir comment !", mood: "happy" }
  ],
  slide: {
    label: "L'astuce du toboggan", h2: "Toboggan large, toboggan étroit",
    intro: [
      "Imagine l'électricité comme un toboggan aquatique. La <b>hauteur</b> du toboggan, c'est la poussée. Les <b>enfants</b> qui glissent, c'est l'électricité.",
      { t: "Cette fois, la hauteur ne change pas. Mais tu peux rendre le toboggan <b>large</b> ou <b>étroit</b>. Essaie le plus large et le plus étroit !", mood: "think" }
    ],
    aria: "Un toboggan aquatique où des enfants glissent jusque dans la piscine",
    pick: "Le toboggan est :", wide: "Large", medium: "Moyen", narrow: "Étroit",
    rate: "Enfants par seconde : {n}", heightTag: "même hauteur",
    legend: {
      height: "📏 <b>Hauteur</b> du toboggan = la <b>poussée</b> (volts)",
      kids: "🛝 <b>Enfants par seconde</b> = le <b>débit</b> (le courant)",
      narrow: "🤏 Toboggan <b>étroit</b> = plus de <b>résistance</b>"
    },
    wideSay: { t: "Toboggan large : zioum ! Plein d'enfants descendent chaque seconde. Ça, c'est un gros débit.", mood: "wow" },
    mediumSay: "Toboggan moyen : les enfants descendent à la file, bien régulièrement. Ni trop, ni trop peu.",
    narrowSay: { t: "Toboggan étroit : les enfants doivent se faufiler un par un. Il n'en descend qu'un mince filet !", mood: "oops" },
    progress: "Essaie le toboggan large et le toboggan étroit",
    done: [
      { t: "Un toboggan étroit retient les enfants. Les scientifiques appellent ça la <b>résistance</b> : la difficulté qu'a l'électricité à passer.", mood: "proud" },
      "Les fils, c'est pareil. Un fil <b>long et fin</b> est comme un toboggan étroit : beaucoup de résistance. Un fil <b>court et épais</b> est comme un toboggan large.",
      { t: "Ton kit contient une pièce qui change sa résistance d'un simple glissement de doigt. C'est un <b>variateur</b> ; les scientifiques disent un <b>rhéostat</b>. Allons jouer avec !", mood: "happy" }
    ]
  },
  play: {
    l1name: "Fais glisser le curseur", l2name: "La veilleuse de Pulpo",
    helpDial: "Touche le long du rail foncé du variateur pour faire glisser son curseur jaune.",
    l1intro: { t: "Voici un <b>variateur</b>. À l'intérieur, il y a un long fil enroulé. Son curseur jaune choisit la longueur de fil à travers laquelle l'électricité doit se faufiler. Monte une boucle : pile, variateur, ampoule.", mood: "happy" },
    l2intro: { t: "Maintenant, ma veilleuse ! Il me faut un <b>interrupteur</b> pour l'éteindre, et le variateur réglé sur une lumière douce, toute endormie. Ni noir, ni éblouissant.", mood: "happy" },
    glows: { t: "Ça brille ! Maintenant, fais glisser le curseur du variateur le long du rail, et regarde l'ampoule.", mood: "wow" },
    nowBright: { t: "Joliment tamisé. Maintenant, fais glisser le curseur dans l'autre sens : peux-tu la faire briller <b>fort</b> ?", mood: "think" },
    nowDim: { t: "Ça brille fort ! Maintenant, fais glisser le curseur dans l'autre sens : peux-tu la rendre toute <b>faible</b> ?", mood: "think" },
    bypass: { t: "L'ampoule brille, mais le variateur ne sert à rien ! L'électricité passe <i>à côté</i> de lui. Place le variateur <b>dans</b> la boucle, à la suite de l'ampoule.", mood: "think" },
    noBulb: { t: "Attention ! Le variateur est branché directement sur la pile, sans ampoule. Si le curseur glisse au bout où il n'y a plus de résistance, c'est presque un <b>court-circuit</b> ! Garde toujours l'ampoule dans la boucle.", mood: "oops" },
    tooBright: { t: "Encore trop fort pour mes yeux tout ensommeillés ! Fais glisser le curseur pour ajouter de la résistance.", mood: "think" },
    l1win: { t: "Bravo ! Plus de résistance, moins de courant, une ampoule plus faible. Moins de résistance, plus de courant, une ampoule plus brillante. Tu tiens l'électricité au bout du doigt !", mood: "proud" },
    l2win: { t: "Aaah, parfait. Une petite lumière douce, et un interrupteur pour le matin. Bonne nuit, Capitaine… zzz…", mood: "proud" },
    hint1: { t: "Le <b>+</b> de la pile → un bout du variateur. L'autre bout du variateur → l'ampoule. L'ampoule → le <b>−</b> de la pile. Puis fais glisser le curseur.", mood: "think" },
    hint2: { t: "Fais une seule boucle : pile → interrupteur → variateur → ampoule → pile. Ferme l'interrupteur, puis fais glisser le curseur jusqu'à ce que l'ampoule brille tout doucement.", mood: "think" }
  },
  build: {
    intro: "Construisons un vrai variateur ! Cherche le <b>rhéostat à curseur</b> : une longue bobine de fil avec un curseur en métal posé dessus. Il te faut aussi deux piles, une ampoule et un interrupteur.",
    steps: [
      "Observe bien le variateur. La bobine a une borne à chaque <b>bout</b>, et la barre qui tient le curseur a aussi une borne.",
      "Relie le <b>+</b> de la pile à l'interrupteur. Relie l'interrupteur à la borne d'<b>un bout</b> de la bobine.",
      "Relie la borne de la <b>barre du curseur</b> à l'ampoule. Relie l'ampoule au <b>−</b> de la pile.",
      "Ferme l'interrupteur. Pousse doucement le curseur d'un bout à l'autre. Regarde l'ampoule !",
      "Ne branche jamais le variateur directement sur la pile sans l'ampoule : à un bout du rail, c'est presque un court-circuit.",
      "Bonus, si ton kit contient la <b>réglette de résistance</b> : mets son fil dans la boucle de l'ampoule, à la place du variateur. Branche-toi sur un <b>long</b> morceau du fil, puis sur un morceau <b>court</b>. Quand l'ampoule brille-t-elle le plus ? Si la réglette a un fil fin et un fil épais, essaie les deux !"
    ],
    done: { t: "Tu as construit un vrai variateur ! Plus le chemin dans la bobine est long, plus la lumière est faible.", mood: "proud" }
  },
  mystery: {
    h2: "Le mystère de l'électricité disparue",
    intro: "Fais ta <b>prédiction</b> !",
    q: "Quand le variateur rend l'ampoule faible, l'électricité a plus de mal à passer. Que fait le variateur de ce qu'il retient ?",
    opts: { vanish: "Ça disparaît, tout simplement", warm: "Il le transforme en un peu de chaleur", back: "Il le renvoie dans la pile" },
    test: "Pense au toboggan étroit : les enfants se serrent et frottent contre les bords. Que sens-tu quand tu te frottes vite les mains ?",
    answer: "♨️ <b>Il le transforme en chaleur !</b> La bobine chauffe un tout petit peu, comme tes mains quand tu les frottes. Et comme il passe moins d'électricité, les piles durent aussi plus longtemps.",
    fact: "🎭 <b>Histoire vraie :</b> il y a plus de cent ans, les théâtres baissaient la lumière de la scène avec d'énormes variateurs à résistance, qui chauffaient énormément. Les variateurs d'aujourd'hui sont plus malins : ils allument et éteignent la lampe au moins cent fois par seconde, trop vite pour tes yeux, et gaspillent beaucoup moins.",
    star: "Le mot « résistance » sonne comme quelque chose de pénible : un obstacle sur le chemin. Mais sans elle, pas de variateur et pas de douce veilleuse. Te souviens-tu d'une fois où un obstacle t'a finalement été utile ?"
  },
  draw: {
    h2: "Invente une veilleuse",
    intro: [
      "Invente un variateur pour ma lampe de chevet ! Dessine la lampe, la pile, un interrupteur, et le variateur avec son curseur ou sa molette.",
      { t: "Bonus : dessine le circuit en code secret. Le symbole d'un variateur, c'est un rectangle traversé par une flèche.", mood: "think" }
    ],
    check: ["💡 la lampe", "🎛️ le variateur", "🔋 la pile", "🌙 une lumière douce"],
    nice: { t: "Oh, que c'est douillet ! Je sens déjà le sommeil qui arrive…", mood: "proud" },
    file: "molette-magique.png"
  },
  badge: {
    h1: "La Grotte Roupillon brille doucement !", name: "Virtuose de la molette",
    lines: [
      { t: "J'ai dormi douze heures d'affilée ! La Grotte Roupillon brille tout doucement, juste comme il faut. 🌙", mood: "proud" },
      "Aujourd'hui, tu as découvert la <b>résistance</b> : la difficulté qu'a l'électricité à passer. Plus de résistance, c'est moins de courant et une ampoule plus faible. Un <b>variateur</b> permet de changer la résistance d'un simple glissement.",
      { t: "Prochaine étape : une mission où l'on attrape l'énergie directement au soleil ! Rendez-vous sur la carte.", mood: "happy" }
    ]
  }
}});
