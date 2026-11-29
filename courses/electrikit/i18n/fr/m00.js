/* Mission 0 · Le coffre au trésor — français */
Quest.i18n.add("fr", { m00: {
  pageTitle: "Le coffre au trésor · Mission 0",
  hook: [
    { t: "Capitaine, regarde ce que la tempête a rejeté sur le sable… un <b>coffre au trésor</b> !", mood: "wow" },
    "Pas d'or, pas de perles. Mieux que ça : tout ce qu'il faut à un inventeur pour rallumer les lumières de Voltopia.",
    { t: "Ce coffre, c'est ton kit ! Avant la moindre mission, un bon inventeur connaît chaque outil de sa boîte. On l'ouvre ensemble ?", mood: "happy" }
  ],
  hunt: {
    label: "Chasse au trésor", h2: "Qu'y a-t-il dans le coffre ?",
    intro: [
      "Ouvre ton vrai kit à côté de l'écran. Pour chaque trésor, trouve-le dans la boîte, puis touche <b>Trouvé !</b>",
      { t: "Pas de panique s'il en manque un : les kits ne sont pas tous pareils. Ceux qui ont une ⭐ sont ceux dont on a besoin en premier.", mood: "think" }
    ],
    found: "Trouvé !", missing: "Pas dans mon kit",
    progress: "Indispensables trouvés : {n} sur {m}",
    core: "⭐ indispensable",
    done: { t: "Tu as tous les indispensables ! Chacun des autres trésors aura sa mission plus tard. Regarde tout ce qu'on va construire !", mood: "proud" },
    parts: {
      battery: { name: "Support de pile", does: "Il tient la pile AA : la <b>pousseuse</b> qui met l'électricité en mouvement." },
      socket: { name: "Support d'ampoule + ampoules", does: "L'ampoule s'allume quand l'électricité la traverse. Cherche les tout petits 2,5 V et 3,8 V écrits dessus." },
      switch: { name: "Interrupteur", does: "Un petit pont-levis qui ouvre et ferme le chemin de l'électricité." },
      wires: { name: "Fils à pinces", does: "Les routes de l'électricité. Leurs pinces en métal mordent les bornes." },
      screwdriver: { name: "Tournevis", does: "Pour desserrer et resserrer les bornes. Petit, mais indispensable !" },
      buzzer: { name: "Buzzer", does: "Il fait un gros BZZZ. Parfait pour une alarme ! (Mission 8)" },
      motor: { name: "Moteur + hélice", does: "Il transforme l'électricité en mouvement qui tourne. Vrouuum ! (Mission 18)" },
      led: { name: "LED", does: "Une toute petite lumière qui ne laisse passer l'électricité que dans un sens. (Mission 7)" },
      magnets: { name: "Aimants", does: "Aimants droit, en U et en anneau, aux pouvoirs d'attraction invisibles. (Mission 14)" },
      compass: { name: "Boussole", does: "Son aiguille est un minuscule aimant qui montre le nord. (Mission 15)" },
      coil: { name: "Bobine (électroaimant)", does: "Un fil enroulé, enroulé, enroulé… Ajoute de l'électricité, et hop, c'est un aimant ! (Mission 16)" },
      meters: { name: "Appareils de mesure", does: "Ils mesurent avec quelle force l'électricité pousse, et combien il en passe. (Missions 10–11)" },
      rods: { name: "Baguettes + chiffons", does: "Frotte-les l'un contre l'autre pour fabriquer des mini-éclairs : c'est l'électricité statique. (Mission 1)" }
    }
  },
  jobs: {
    label: "Qui fait quoi ?", h2: "À chaque métier sa pièce",
    intro: "Chaque pièce a un métier. Je lis un métier, et toi, tu choisis la pièce qui le fait. Prêts, partez !",
    q: "Métier {n} sur {m}",
    list: [
      { q: "Je <b>pousse</b> l'électricité tout le long de la boucle.", a: "battery" },
      { q: "Je <b>brille</b> quand l'électricité se faufile en moi.", a: "socket" },
      { q: "J'<b>ouvre et je ferme</b> le chemin, comme un pont-levis.", a: "switch" },
      { q: "Je suis la <b>route</b> sur laquelle voyage l'électricité.", a: "wires" },
      { q: "Je fais <b>BZZZ</b> quand l'électricité passe.", a: "buzzer" },
      { q: "Je <b>tourne</b>, je tourne, je tourne…", a: "motor" }
    ],
    right: ["Exactement !", "Oui !", "Pile poil !", "Bravo !", "Tu t'y connais !", "Parfait !"],
    wrong: { t: "Pas celle-là ! Pense à ce qu'elle fait dans la vraie vie.", mood: "think" },
    done: { t: "Six métiers sur six ! Tu parles déjà comme un inventeur.", mood: "proud" }
  },
  oath: {
    label: "Le serment de sécurité", h2: "Le serment des inventeurs",
    intro: [
      "Les vrais inventeurs sont courageux, mais aussi prudents. Avant de construire quoi que ce soit, on prête le <b>serment de sécurité</b>.",
      { t: "Lis chaque règle et touche <b>Pourquoi ?</b> Puis garde le doigt <b>appuyé</b> sur le bouton pour promettre. Et pas de tentacules croisés dans le dos !", mood: "think" }
    ],
    why: "Pourquoi ?", hold: "Appuie pour promettre ✋", promised: "Promis ! ✓",
    rules: [
      { rule: "🔋 On utilise seulement des <b>piles</b>. Jamais la prise de courant !", why: "Une prise de courant pousse l'électricité environ 150 fois plus fort que notre pile. C'est assez puissant pour blesser gravement quelqu'un. Nos piles, elles, sont douces." },
      { rule: "⚡ On ne relie jamais le <b>+ directement au −</b> avec un simple fil.", why: "Ça, c'est un <b>court-circuit</b>. L'électricité fonce sans rien pour la freiner, et la pile et le fil peuvent chauffer." },
      { rule: "🧲 Les <b>aimants</b> restent loin des téléphones, des cartes bancaires et des petits enfants.", why: "Les aimants puissants peuvent dérégler les téléphones et les cartes. Et les petits aimants sont dangereux si un jeune enfant les avale." },
      { rule: "🧹 Quand on a fini : <b>interrupteur ouvert</b>, piles enlevées, pièces rangées dans le coffre.", why: "Un circuit resté fermé vide la pile. Et des pièces bien rangées ne se perdent pas : elles sont prêtes pour la prochaine mission !" }
    ],
    done: { t: "Tu as prêté le serment de sécurité ! J'y appose mon sceau officiel à ventouses. 🐙 Bienvenue dans le club des inventeurs de Voltopia !", mood: "proud" }
  },
  build: {
    intro: "Installons ton labo d'inventeur, pour que chaque mission démarre en un éclair.",
    steps: [
      "Trouve une <b>table</b> pour travailler, loin de l'eau et des boissons.",
      "Demande des <b>piles AA</b> à un adulte : elles ne sont pas fournies avec le kit.",
      "Mets une pile AA dans chaque support de pile, <b>+</b> contre <b>+</b>.",
      "Range les petites pièces (ampoules, aimants, pinces) dans les compartiments du coffre, pour que rien ne roule par terre.",
      "Vérifie les ampoules : regarde dedans. Le fil très fin (le <b>filament</b>) ne doit pas être cassé.",
      "Garde le tournevis sous la main : il sert à desserrer et resserrer les bornes."
    ],
    done: { t: "Ton labo est prêt ! Toutes les grandes inventions commencent sur une table bien rangée.", mood: "proud" }
  },
  mystery: {
    h2: "Le mystère de la puissance",
    intro: "Une dernière énigme avant ta première vraie mission. Fais ta <b>prédiction</b> !",
    q: "Qui pousse l'électricité le plus fort : la petite pile AA de ton kit, ou la prise de courant de la maison ?",
    opts: { battery: "La pile AA", same: "À peu près pareil", socket: "La prise, et de loin !" },
    test: "Un indice : la poussée de l'électricité se mesure en <b>volts</b>. Regarde bien ta pile : trouves-tu combien de volts elle a ?",
    answer: "🔌 <b>La prise, et de loin !</b> Une pile AA pousse avec <b>1,5 volt</b>. Une prise de courant en Europe pousse avec <b>230 volts</b> : environ 150 fois plus. Voilà pourquoi on utilise toujours des piles.",
    fact: "🇮🇹 <b>Le savais-tu ?</b> Le mot <b>volt</b> vient d'Alessandro Volta, un savant italien. En 1800, il a fabriqué la toute première pile en empilant des disques de métal et des rondelles de carton trempées dans de l'eau salée. Une pile… parce qu'il avait tout empilé !",
    star: "Trouve chez toi 5 objets qui marchent avec des piles, et 5 qui se branchent sur une prise. À ton avis, pourquoi certains ont-ils besoin de la prise ?"
  },
  draw: {
    h2: "Dessine ton trésor",
    intro: [
      "Choisis tes <b>trois trésors préférés</b> dans le coffre, et dessine-les.",
      { t: "À côté de chacun, écris ou dessine ce qu'il va faire, <i>d'après toi</i>. On verra bien si tu as raison !", mood: "think" }
    ],
    check: ["🧰 trois trésors de ton kit", "💭 ce que chacun va faire, d'après toi", "⭐ entoure ton préféré"],
    nice: { t: "Des dessins fantastiques ! Garde-les bien, et vérifie tes idées au fil des missions.", mood: "proud" },
    file: "mes-tresors.png"
  },
  badge: {
    h1: "Le Port de Voltopia brille !", name: "Pirate des trésors",
    lines: [
      { t: "Regarde ! Le Port de Voltopia est rallumé. Les bateaux retrouvent le chemin de la maison. Bravo, Pirate des trésors !", mood: "proud" },
      "Aujourd'hui, tu as découvert tous les trésors de ton kit, appris à quoi sert chaque pièce, et prêté le <b>serment de sécurité</b>.",
      { t: "Prochaine mission : on fabrique des mini-éclairs avec juste une baguette et un chiffon. Prépare-toi à avoir les cheveux qui se dressent sur la tête !", mood: "happy" }
    ]
  }
}});
