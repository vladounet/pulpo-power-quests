/* Mission 16 · Le fil qui devint aimant — français */
Quest.i18n.add("fr", { m16: {
  pageTitle: "Le fil qui devint aimant · Mission 16",
  art: { dark: "La Grue à Ferraille, éteinte, à côté de tas de vieux fer", lit: "La Grue à Ferraille, avec son aimant qui brille et soulève le vieux fer" },
  hook: [
    { t: "Capitaine, la tempête a déversé des tonnes de vieux fer sur la route des Abysses : des ancres, des chaînes, des casseroles rouillées. Plus personne ne peut passer !", mood: "oops" },
    "Voltopia a une <b>Grue à Ferraille</b> pour tout dégager. Son aimant géant attrape le fer, le soulève… et puis le lâche. Quand le grutier le décide !",
    { t: "Attends. Comment un aimant peut-il lâcher prise ? Mes ventouses, elles, ne lâchent jamais un aimant ! Est-ce qu'on peut <b>éteindre</b> un aimant ?", mood: "think" },
    { t: "Le secret, c'est l'<b>électricité</b>. Découvrons comment un simple fil peut devenir un aimant !", mood: "wow" }
  ],
  wire: {
    label: "Une surprise célèbre", h2: "Le fil qui fit bouger la boussole",
    intro: [
      "En 1820, le savant danois <b>Hans Christian Œrsted</b> a remarqué un truc bizarre. Chaque fois que l'électricité passait dans un fil, l'aiguille d'une boussole posée tout près pivotait sur le côté !",
      { t: "Essayons. Le fil est posé juste au-dessus de la boussole. Ferme l'interrupteur, et regarde l'aiguille !", mood: "think" }
    ],
    aria: "Vu de dessus : un fil posé en travers d'une boussole, avec une pile, un interrupteur et une ampoule",
    goals: { on: "Allume", off: "Éteins", flip: "Fais-la pivoter de l'autre côté" },
    close: "⚡ Fermer l'interrupteur", open: "✋ Ouvrir l'interrupteur", flip: "🔄 Retourner la pile",
    progress: "Réussis les 3 objectifs",
    swing: { t: "Waouh ! L'aiguille a pivoté sur le côté ! Le fil la pousse, sans la toucher. Le fil se comporte donc comme un <b>aimant</b> !", mood: "wow" },
    back: { t: "Interrupteur ouvert, électricité coupée… et l'aiguille revient vers le nord. Pas d'électricité, pas d'aimant !", mood: "think" },
    flipped: { t: "La pile est retournée. Ferme l'interrupteur : de quel côté l'aiguille va-t-elle aller, cette fois ?", mood: "think" },
    reversed: { t: "Elle a pivoté de l'<b>autre</b> côté ! L'électricité circule dans l'autre sens, alors le magnétisme s'inverse aussi.", mood: "wow" },
    done: [
      { t: "C'est la découverte d'Œrsted : <b>l'électricité qui circule dans un fil crée du magnétisme</b> tout autour de lui.", mood: "proud" },
      "L'électricité et le magnétisme, ce ne sont pas deux choses séparées. Ce sont les deux faces d'une même pièce !"
    ]
  },
  play: {
    l1name: "Fabrique un aimant", l2name: "Plus fort, puis lâche tout",
    helpCoil: "Touche la bobine pour changer son nombre de tours.",
    l1intro: [
      "Un seul fil ne crée qu'un tout petit peu de magnétisme. Alors, et si on enroulait le fil plein de fois, en <b>bobine</b> ? Chaque tour ajoute son magnétisme à celui des autres.",
      { t: "Mets un noyau de fer à l'intérieur, et tu obtiens un <b>électroaimant</b> : un aimant fabriqué par l'électricité. Monte la boucle : pile, interrupteur, bobine. Puis allume !", mood: "happy" }
    ],
    l1win: { t: "Il soulève des trombones ! Un aimant fait d'un fil et d'un peu d'électricité. Saperlipoulpe !", mood: "wow" },
    l2intro: { t: "Maintenant, le défi de la grue : soulève <b>8 trombones</b>. Ferme l'interrupteur, et touche la bobine pour lui ajouter des tours.", mood: "happy" },
    more10: { t: "Seulement 2 trombones avec 10 tours. Touche la bobine pour enrouler plus de tours !", mood: "think" },
    more20: { t: "20 tours, 4 trombones : deux fois plus de tours, deux fois plus de trombones ! Touche encore la bobine.", mood: "wow" },
    nowDrop: { t: "8 trombones avec 40 tours ! Maintenant, le tour de la grue : fais-les tous tomber. Comment éteint-on un aimant ?", mood: "think" },
    l2win: { t: "Tu as ouvert l'interrupteur, et ils sont tous tombés ! Un électroaimant n'est un aimant que tant que l'électricité passe. Voilà comment la Grue à Ferraille lâche prise.", mood: "proud" },
    hint1: { t: "Le <b>+</b> de la pile → interrupteur → bobine → le <b>−</b> de la pile. Puis ferme l'interrupteur.", mood: "think" },
    hint2: { t: "Ferme l'interrupteur, puis touche la bobine jusqu'à ce qu'elle ait <b>40</b> tours. Quand elle tient 8 trombones, ouvre l'interrupteur.", mood: "think" }
  },
  build: {
    intro: "Deux vraies expériences aujourd'hui ! Il te faut la <b>boussole</b>, une <b>ampoule</b>, l'<b>interrupteur</b>, un long fil, la <b>bobine d'électroaimant</b> avec son <b>noyau de fer</b>, les piles, et quelques trombones de la maison.",
    steps: [
      "Le test d'Œrsted : pose la boussole à plat sur la table, loin de tout aimant, et attends que l'aiguille s'arrête.",
      "Monte une boucle : <b>+</b> de la pile → interrupteur → ampoule → le long fil → <b>−</b> de la pile. L'ampoule est importante : elle empêche la boucle d'être un court-circuit.",
      "Pose le long fil bien droit par-dessus la boussole, dans le sens de l'aiguille. Ferme l'interrupteur quelques secondes : l'aiguille bouge-t-elle ? Puis rouvre-le.",
      "Retourne la pile et recommence. De quel côté l'aiguille pivote-t-elle, maintenant ? (Elle bouge à peine ? Enroule le fil deux ou trois fois autour de la boussole.)",
      "L'électroaimant : enfonce le noyau de fer dans la bobine. Monte une nouvelle boucle : <b>+</b> de la pile → interrupteur → bobine → <b>−</b> de la pile.",
      "Tiens le noyau au-dessus d'un petit tas de trombones. Ferme l'interrupteur, soulève, et compte les trombones ! Puis ouvre l'interrupteur. Que se passe-t-il ?",
      "Seulement quelques secondes à la fois ! La bobine chauffe et la pile se vide très vite. Quand tu as fini, ouvre l'interrupteur et sors les piles."
    ],
    done: { t: "Tu as transformé de l'électricité en magnétisme, de tes propres mains. Œrsted serait fier de toi !", mood: "proud" }
  },
  mystery: {
    h2: "Le mystère du noyau en bois",
    intro: "Fais ta <b>prédiction</b> !",
    q: "Pulpo enroule la bobine autour d'un <b>bâton en bois</b> au lieu du noyau de fer. Que se passe-t-il quand elle allume ?",
    opts: { stronger: "Il devient plus fort", weaker: "Il marche encore, mais il est plus faible", nothing: "Rien du tout" },
    test: "Souviens-toi d'Œrsted : le fil a-t-il besoin de fer pour créer du magnétisme ? Et qu'est-ce que le fer a de spécial avec les aimants ?",
    answer: "🪶 <b>Il marche encore, mais il est beaucoup plus faible !</b> L'électricité dans la bobine crée du magnétisme toute seule, même avec du bois à l'intérieur. Mais le fer est spécial : la bobine transforme aussi le noyau de fer en aimant, et ensemble, ils sont bien plus forts. Essaie avec ta bobine : enlève le noyau et compte les trombones !",
    fact: "🏗️ <b>Histoire vraie :</b> les casses auto utilisent d'énormes électroaimants, assez puissants pour soulever une voiture entière. Pour la lâcher, le grutier coupe simplement l'électricité. Il y a aussi des électroaimants dans les sonnettes, les haut-parleurs et les moteurs électriques.",
    star: "Œrsted a vu une aiguille de boussole frémir à peine, et il ne l'a pas ignorée. Beaucoup de grandes découvertes commencent par une petite surprise que quelqu'un aurait pu ignorer. Quand quelque chose te surprend, est-ce que tu détournes les yeux, ou est-ce que tu regardes de plus près ?"
  },
  draw: {
    h2: "Dessine le schéma d'une bobine",
    intro: [
      "Dessine ton électroaimant : la pile, l'interrupteur, et le fil enroulé autour du noyau de fer, avec des trombones accrochés dessous.",
      { t: "Bonus : dessine deux bobines côte à côte, une avec peu de tours et peu de trombones, une avec plein de tours et plein de trombones !", mood: "think" }
    ],
    check: ["🔋 la pile", "🔘 l'interrupteur", "🌀 la bobine autour du noyau", "📎 des trombones"],
    nice: { t: "Schéma génial ! Le grutier pourrait en construire un rien qu'en le regardant.", mood: "proud" },
    file: "electroaimant.png"
  },
  badge: {
    h1: "La route est dégagée !", name: "As de l'électroaimant",
    lines: [
      { t: "La Grue à Ferraille ronronne, son aimant brille, et la route des Abysses est dégagée. CLONK, CLONK, toute la ferraille a disparu !", mood: "proud" },
      "Aujourd'hui, tu as appris que <b>l'électricité qui circule dans un fil crée du magnétisme</b>. Enroule le fil en bobine autour d'un morceau de fer, et tu obtiens un <b>électroaimant</b> : plus il y a de tours, plus il est fort, et on peut l'éteindre.",
      { t: "Prochaine étape : qu'est-ce qui sonne quand un visiteur appuie sur un bouton ? Un électroaimant, bien sûr ! Rendez-vous sur la carte !", mood: "happy" }
    ]
  }
}});
