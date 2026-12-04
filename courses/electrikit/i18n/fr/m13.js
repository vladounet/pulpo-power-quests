/* Mission 13 · L'attrape-soleil — français */
Quest.i18n.add("fr", { m13: {
  pageTitle: "L'attrape-soleil · Mission 13",
  art: { dark: "Le Dôme Soleil, avec ses piles à plat", lit: "Le Dôme Soleil, avec son toit solaire qui scintille" },
  hook: [
    { t: "Capitaine, par ici, tout en haut ! Voici le <b>Dôme Soleil</b>, sur le plus haut récif de Voltopia. Il est si près de la surface que la lumière du soleil danse sur son toit.", mood: "wow" },
    "C'est ici que les jardiniers de la mer font pousser leurs algues géantes. Mais chaque semaine, leurs piles sont à plat, et quelqu'un doit nager tout en bas pour en chercher des neuves.",
    { t: "Les piles s'épuisent. Les citrons s'épuisent. Mais le soleil brille ici <b>tous les jours</b>… et personne ne s'en sert !", mood: "think" },
    { t: "Et si le toit pouvait <b>attraper la lumière du soleil</b> pour la transformer en électricité ? Saperlipoulpe, essayons !", mood: "happy" }
  ],
  inside: {
    label: "Dans un panneau solaire", h2: "Comment attraper le soleil",
    intro: "Un <b>panneau solaire</b> transforme la lumière en électricité. Sans carburant, sans citron, sans rien qui bouge ! Retourne les cartes pour découvrir comment.",
    tap: "touche-moi", flipAll: "Retourne les 3 cartes", flipped: "{n} sur 3 retournées", done: "Tout est retourné ! ★",
    allMet: [
      { t: "La lumière entre, l'électricité sort. Plus la lumière est forte, plus la poussée est grande !", mood: "proud" },
      "Et quand il n'y a pas de lumière du tout, le panneau ne donne rien. Retiens bien ça, ce sera important !"
    ],
    cards: {
      silicon: { name: "Le silicium", nick: "Fait de sable", back: "Une cellule solaire est une fine tranche de <b>silicium</b>, un matériau qu'on fabrique à partir de sable ordinaire. C'est le même matériau que dans les puces des ordinateurs." },
      light: { name: "La lumière", nick: "La pichenette", back: "Quand la lumière frappe le silicium, elle donne une pichenette à de minuscules particules, les <b>électrons</b>. La cellule est fabriquée pour qu'ils ne puissent aller que dans un sens, et ça crée une <b>poussée</b>." },
      row: { name: "Plein de cellules", nick: "Une Chenille", back: "Une cellule seule ne donne qu'une petite poussée. Alors un panneau contient plein de cellules reliées à la file, comme des piles en Chenille, et leurs poussées s'additionnent." }
    }
  },
  play: {
    l1name: "Moteur à soleil", l2name: "LED solaire",
    helpSun: "Touche le soleil pour changer la lumière : nuageux, plein soleil ou nuit.",
    motor: "MOTEUR SOLAIRE",
    l1intro: { t: "Pas de pile aujourd'hui ! Seulement un <b>panneau solaire</b> et un moteur. Relie-les en boucle, puis donne un peu de soleil au panneau.", mood: "happy" },
    l2intro: { t: "Maintenant, une <b>LED</b>. Attention, c'est une porte à sens unique : sa borne <b>+</b> doit être du côté du <b>+</b> du panneau.", mood: "happy" },
    cloudy: { t: "Un nuage cache le soleil, alors le moteur tourne tout doucement. Touche le soleil pour chasser le nuage !", mood: "think" },
    dark: { t: "C'est la nuit : pas de lumière, pas d'électricité. Le panneau ne peut rien pousser. Touche le soleil !", mood: "oops" },
    moreSun: { t: "La boucle est bonne, mais la LED a besoin de plus de poussée que ce qu'un panneau sous les nuages peut donner. Plus de lumière !", mood: "think" },
    reversed: { t: "La LED est <b>dans le mauvais sens</b>, alors sa porte reste fermée. Échange ses deux fils.", mood: "think" },
    l1win: { t: "Regarde-le tourner ! Ce moteur marche au soleil, rien qu'au soleil. Pas la moindre pile !", mood: "wow" },
    l2win: [
      { t: "Elle brille ! La lumière du soleil entre, de la lumière sort. Saperlipoulpe !", mood: "wow" },
      { t: "Notre panneau peut allumer une LED et faire tourner un petit moteur. Mais une <b>ampoule</b> est bien plus gourmande. Avec un petit panneau, une ampoule brille à peine, ou pas du tout.", mood: "think" }
    ],
    hint1: { t: "Le <b>+</b> du panneau → une borne du moteur. L'autre borne du moteur → le <b>−</b> du panneau. Puis touche le soleil jusqu'à ce qu'il brille en grand.", mood: "think" },
    hint2: { t: "Le <b>+</b> du panneau → la borne <span class=\"red-dot\"></span> rouge de la LED. La borne noire de la LED → le <b>−</b> du panneau. Puis plein soleil !", mood: "think" }
  },
  build: {
    intro: "À toi d'attraper du vrai soleil ! Le <b>panneau solaire</b> et le <b>moteur solaire</b> sont dans la liste des pièces EUDAX. Toutes les boîtes ne les ont pas, alors vérifie la tienne. Ça marche mieux par une journée ensoleillée.",
    steps: [
      "Ne regarde jamais le soleil en face, pas même une seconde. Regarde plutôt ton panneau !",
      "Relie la borne <span class=\"red-dot\"></span> rouge du panneau solaire à une borne du moteur solaire, et la borne noire à l'autre.",
      "Emporte le panneau dehors ou près d'une fenêtre ensoleillée, et tourne-le vers le soleil. Le moteur tourne-t-il ?",
      "Cache le panneau avec ta main, puis découvre-le. Penche-le pour qu'il ne soit plus face au soleil. Que fait le moteur ?",
      "Remplace le moteur par la LED (borne rouge vers borne rouge). Bonus : essaie une ampoule. Un petit panneau ne donne qu'un peu d'énergie, alors l'ampoule brille faiblement, ou pas du tout.",
      "Pas de panneau solaire ? Si ta boîte contient la <b>LED à capteur de lumière</b>, branche-la sur deux piles et cache son petit capteur avec ta main. Elle ne fabrique pas d'électricité : elle utilise la lumière pour la <i>commander</i>. Ou cherche une calculatrice avec une petite bande sombre au-dessus de l'écran : sur beaucoup de calculatrices, c'est une cellule solaire !"
    ],
    done: { t: "Tu as attrapé du soleil et tu l'as transformé en mouvement ! Les jardiniers de la mer n'auront plus jamais besoin d'aller chercher des piles.", mood: "proud" }
  },
  mystery: {
    h2: "Le mystère du clair de lune",
    intro: "Fais ta <b>prédiction</b> !",
    q: "C'est la nuit, et une grosse <b>pleine lune</b> brille dans le ciel. Notre panneau solaire peut-il faire tourner le moteur au clair de lune ?",
    opts: { same: "Oui, comme avec le soleil", slow: "Oui, mais moins vite", nothing: "Il ne se passe presque rien" },
    test: "Réfléchis : d'où vient la lumière de la Lune ? La Lune fabrique-t-elle sa propre lumière ?",
    answer: "🚫 <b>Presque rien !</b> La Lune ne fabrique pas de lumière : le clair de lune, c'est de la lumière du Soleil qui rebondit sur elle. Et une pleine lune est environ <b>400 000 fois</b> moins lumineuse que le Soleil. Beaucoup trop peu pour faire tourner un moteur.",
    fact: "☀️ <b>Histoire vraie :</b> la lumière du Soleil met environ <b>8 minutes</b> pour arriver jusqu'à la Terre. La lumière qui a fait tourner ton moteur avait déjà quitté le Soleil avant même que tu commences cette mission !",
    star: "Les plantes attrapent la lumière du soleil avec leurs feuilles depuis des centaines de millions d'années, bien avant qu'on invente les panneaux solaires. Qu'est-ce qu'on pourrait encore apprendre en imitant la nature ?"
  },
  draw: {
    h2: "Dessine le toit solaire de Voltopia",
    intro: [
      "Imagine un <b>toit solaire</b> pour un bâtiment de Voltopia, ou pour ta maison ! Dessine les panneaux, le soleil, et les fils qui vont à l'intérieur.",
      { t: "Qu'est-ce que le soleil va faire marcher ? Un ventilateur, des lampes, une pompe pour arroser les algues ? C'est toi qui décides !", mood: "think" }
    ],
    check: ["☀️ le soleil", "🟦 les panneaux solaires", "〰️ les fils", "🌀 ce qu'ils font marcher"],
    nice: { t: "Un toit qui boit du soleil ! Les jardiniers de la mer l'adorent.", mood: "proud" },
    file: "toit-solaire.png"
  },
  badge: {
    h1: "Le Dôme Soleil brille !", name: "Attrape-soleil",
    lines: [
      { t: "Le toit du Dôme Soleil scintille, les pompes ronronnent, et les algues poussent à toute vitesse ! 🌿", mood: "proud" },
      "Aujourd'hui, tu as appris qu'un <b>panneau solaire</b> transforme la <b>lumière</b> en électricité. Plus de lumière donne plus de poussée, et pas de lumière, ça ne donne rien. Un petit panneau est parfait pour des LED et de petits moteurs, mais trop faible pour une ampoule gourmande.",
      { t: "Prochaine étape : le boss bonus de la zone 3, pour les grands détectives ! Apporte tes appareils de mesure et ton meilleur cerveau de détective. Rendez-vous sur la carte.", mood: "happy" }
    ]
  }
}});
