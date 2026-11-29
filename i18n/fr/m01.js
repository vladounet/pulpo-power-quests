/* Mission 1 · La baguette à dresser les cheveux — français */
Quest.i18n.add("fr", { m01: {
  pageTitle: "La baguette à dresser les cheveux · Mission 1",
  art: { wool: "LAINE", paper: "CONFETTIS", rub: "Frotte-moi sur la laine !" },
  hook: [
    { t: "Capitaine, tu as vu l'orage cette nuit ? <b>CRAAAC !</b> Des éclairs géants, juste au-dessus de la Station Météo !", mood: "wow" },
    "La foudre a éteint toutes les lumières de la station. Mais je vais te dire un secret : un éclair, c'est simplement de l'électricité qui a sauté à travers l'air.",
    { t: "Et aujourd'hui, tu vas fabriquer ton propre <i>mini</i>-éclair, rien qu'avec une baguette et un bout de laine. Même pas besoin de piles !", mood: "happy" }
  ],
  charges: {
    label: "Les charges", h2: "Que se passe-t-il quand on frotte ?",
    intro: [
      "Tout ce qui nous entoure est fait de grains minuscules qui portent des <b>charges</b> : certaines sont <b>+</b> (plus), d'autres <b>−</b> (moins). D'habitude, il y en a autant des deux, alors elles s'équilibrent.",
      { t: "Maintenant, frotte la baguette sur la laine. Touche <b>Frotte !</b> encore et encore, et surveille les petites charges <b>−</b>.", mood: "think" }
    ],
    rub: "Frotte ! 🧶",
    rubs: "Frottements : {n}",
    done: [
      { t: "Tu as vu ? En frottant, des charges <b>−</b> ont sauté de la laine sur la baguette !", mood: "wow" },
      "Maintenant, la baguette a des <b>−</b> en trop, et il en manque à la laine : elle est devenue <b>+</b>. Quand un objet a des charges en trop comme ça, on parle d'<b>électricité statique</b> : une électricité qui reste sur place au lieu de circuler dans une boucle."
    ],
    rod: "baguette", wool: "laine"
  },
  rules: {
    label: "Les lois des charges", h2: "Elles s'attirent ou se repoussent ?",
    intro: "Les objets chargés s'attirent ou se repoussent sans même se toucher. Regarde les deux boules : vont-elles <b>s'attirer</b> ou <b>se repousser</b> ? À toi de deviner !",
    attract: "🧲 Elles s'attirent", repel: "↔️ Elles se repoussent",
    round: "Manche {n} sur {m}",
    feedback: [
      "Les contraires s'attirent ! Le <b>−</b> et le <b>+</b> se rapprochent.",
      "Deux charges <b>−</b> se repoussent !",
      "Deux charges <b>+</b> se repoussent aussi. Des charges pareilles se repoussent toujours."
    ],
    wrong: { t: "Regarde bien les signes. Sont-ils pareils, ou contraires ?", mood: "think" },
    done: [
      { t: "Tu as percé les lois des charges !", mood: "proud" },
      "Des charges <b>contraires</b> s'<b>attirent</b> (elles se rapprochent). Des charges <b>pareilles</b> se <b>repoussent</b> (elles s'écartent). Allez, on teste ça dans mon labo !"
    ]
  },
  lab: {
    label: "Le labo statique", h2: "Soulève les papiers par magie",
    intro: [
      "Voici mon labo statique. <b>Fais glisser la baguette</b> d'avant en arrière sur la laine pour la charger. Plus tu frottes, plus elle devient forte !",
      { t: "Ensuite, approche-la des confettis de papier… et regarde bien. Arriveras-tu à en soulever <b>10</b> sans les toucher ?", mood: "think" }
    ],
    charge: "Charge", picked: "Confettis attrapés : {n} / {m}",
    tip: "Frotte la baguette sur la laine, puis approche-la du papier",
    weak: { t: "La baguette n'est pas encore assez chargée. Frotte-la encore sur la laine !", mood: "think" },
    first: { t: "OUAH ! Le papier a sauté sur la baguette ! Les charges <b>−</b> de la baguette attirent le papier. Continue !", mood: "wow" },
    done: [
      { t: "10 confettis ! Abracadabra ! L'électricité statique n'a plus de secrets pour toi ! 🪄", mood: "proud" },
      "Et voici le plus malin : le papier, lui, n'était pas chargé du tout. Mais les charges <b>−</b> de la baguette ont repoussé les charges <b>−</b> du papier tout au fond. Le côté le plus proche est donc devenu <b>+</b>… et le + et le − s'attirent !"
    ]
  },
  build: {
    intro: "Maintenant, fabrique de vrais mini-éclairs avec ton kit ! Il te faut la <b>baguette en plastique noir</b>, la <b>laine</b> et un peu de papier.",
    steps: [
      "Déchire du papier en <b>tout petits morceaux</b>, plus petits que ton ongle. Pose-les sur la table.",
      "Vérifie que la baguette et la laine sont bien <b>sèches</b>. Frotte la baguette en plastique avec la laine, une vingtaine de fois, vite !",
      "Approche doucement la baguette à environ 2 cm au-dessus des papiers. Est-ce qu'ils sautent ?",
      "Essaie maintenant la <b>baguette en verre</b>, frottée avec le chiffon en <b>soie</b>. Ça marche aussi ?",
      "Si ton kit contient un <b>électroscope</b> (un bocal avec de fines feuilles de métal dedans) : touche le haut avec la baguette chargée, et regarde les feuilles s'écarter. Elles ont reçu la même charge, alors elles se repoussent !",
      "Bonus : ouvre un robinet pour faire couler un tout petit filet d'eau, et approche la baguette chargée. L'eau se courbe ! 🚰"
    ],
    done: { t: "Tu as fabriqué de l'électricité statique de tes propres mains ! Alors, les papiers ont dansé ?", mood: "proud" }
  },
  mystery: {
    h2: "Le mystère des jours de pluie",
    intro: "Voici un mystère qui a longtemps fait se gratter la tête les scientifiques. Fais ta <b>prédiction</b> !",
    q: "Les tours d'électricité statique marchent super bien par une journée d'hiver froide et sèche… mais mal quand il pleut et que tout est humide. Pourquoi ?",
    opts: { water: "Les gouttelettes d'eau dans l'air emportent les charges", cold: "La pluie rend la baguette trop froide", clouds: "Les nuages volent toute l'électricité" },
    test: "Un indice : l'eau de l'air n'est pas pure. Elle transporte de minuscules grains de sel et de poussière… et une eau comme ça laisse un peu passer l'électricité.",
    answer: "💧 <b>L'eau dans l'air emporte les charges !</b> Par temps humide, l'air est plein de minuscules gouttelettes d'eau. Cette eau laisse un peu passer l'électricité : les charges en trop s'échappent peu à peu de la baguette dans l'air. Par temps sec, elles restent en place, alors l'électricité statique est bien plus forte.",
    fact: "⚡ <b>Incroyable mais vrai :</b> la foudre, c'est de l'électricité statique en version géante ! Dans les nuages d'orage, la glace et l'eau se cognent et accumulent des charges. Un éclair est environ <b>cinq fois plus chaud</b> que la surface du Soleil !",
    star: "As-tu déjà senti une petite <i>décharge</i> en touchant une poignée de porte, sur un trampoline ou en enlevant un pull tout doux ? Avec ce que tu as appris aujourd'hui, que s'est-il passé, à ton avis ?"
  },
  draw: {
    h2: "Dessine une BD statique",
    intro: [
      "Dessine une BD en 3 cases : 1. on frotte la baguette sur la laine, 2. les charges sautent, 3. le papier s'envole jusqu'à la baguette !",
      { t: "Ajoute des signes <b>+</b> et <b>−</b> pour montrer où sont les charges. C'est comme ça que les scientifiques les dessinent.", mood: "think" }
    ],
    check: ["🧶 la baguette + la laine", "➖ les charges − qui sautent", "📄 le papier qui s'envole", "⚡ des signes + et −"],
    nice: { t: "Quelle BD ! C'est exactement ce que les scientifiques imaginent.", mood: "proud" },
    file: "bd-statique.png"
  },
  badge: {
    h1: "La Station Météo brille !", name: "Attrape-Éclairs",
    lines: [
      { t: "La Station Météo est rallumée, et prête pour le prochain orage. Merci, l'Attrape-Éclairs !", mood: "proud" },
      "Aujourd'hui, tu as appris qu'en frottant, on crée de l'<b>électricité statique</b> : des charges <b>−</b> sautent d'un objet à l'autre. Les charges <b>contraires</b> s'attirent, et les charges <b>pareilles</b> se repoussent.",
      { t: "Prochaine mission : « Que la lumière soit ! » On fait <b>circuler</b> l'électricité dans une boucle pour rallumer le Phare !", mood: "happy" }
    ]
  }
}});
