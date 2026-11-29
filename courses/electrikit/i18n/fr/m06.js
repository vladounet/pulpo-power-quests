/* Mission 6 · L'énigme de l'escalier — français */
Quest.i18n.add("fr", { m06: {
  pageTitle: "L'énigme de l'escalier · Mission 6",
  art: { dark: "L'escalier de la Tour Coquillage, dans le noir", lit: "L'escalier de la Tour Coquillage, tout éclairé" },
  hook: [
    { t: "Capitaine, je te présente <b>Papy Tortue</b>. Il habite tout en haut de la <b>Tour Coquillage</b>, au bout d'un long escalier qui tourne, qui tourne…", mood: "happy" },
    "Chaque soir, il allume la lampe en bas de l'escalier, puis il monte. Une marche… une marche… encore une marche.",
    { t: "Mais une fois en haut, l'interrupteur est resté tout en bas ! Alors soit la lampe brûle <b>toute la nuit</b>, soit il redescend dans le noir. Et bing, la tête dans le mur !", mood: "oops" },
    { t: "Voici l'énigme : <b>une lampe, deux interrupteurs</b>. Chacun des deux doit pouvoir allumer <i>ou</i> éteindre la lampe. Un circuit peut-il faire ça ?", mood: "think" }
  ],
  junction: {
    label: "Un nouvel interrupteur", h2: "Voici l'interrupteur va-et-vient",
    intro: [
      "Voici un <b>interrupteur va-et-vient</b>. Lui, il ne fait pas qu'ouvrir et fermer. Il a <b>trois</b> bornes : une au milieu, et deux sorties.",
      { t: "C'est comme un aiguillage de train : le levier envoie l'électricité sur la voie <b>A</b> ou sur la voie <b>B</b>. Touche le levier et regarde bien !", mood: "think" }
    ],
    progress: "Bascule le levier dans les deux sens",
    up: { t: "Levier en haut : l'électricité prend la voie du <b>haut</b>, et la lampe du haut s'allume.", mood: "wow" },
    down: { t: "Levier en bas : hop, elle prend la voie du <b>bas</b> ! Le même interrupteur, un autre chemin.", mood: "wow" },
    done: [
      { t: "Un va-et-vient n'arrête jamais l'électricité. Il <b>choisit son chemin</b>, c'est tout.", mood: "proud" },
      { t: "Maintenant, imagine <b>deux</b> va-et-vient : un en bas de l'escalier, un en haut, reliés par deux voies… Hum ! Essayons.", mood: "think" }
    ],
    labelA: "VOIE A", labelB: "VOIE B"
  },
  play: {
    l1name: "Termine l'escalier", l2name: "Monte tout toi-même",
    l1intro: { t: "L'interrupteur du bas est relié à la pile, celui du haut à la lampe. Ta mission : poser les <b>deux voies</b> entre les deux interrupteurs.", mood: "happy" },
    l2intro: { t: "Maintenant, tout l'escalier, en partant de rien ! Une pile, deux va-et-vient et une lampe. Ensuite, teste : chaque interrupteur doit allumer <i>et</i> éteindre la lampe.", mood: "happy" },
    l1win: { t: "Ça marche ! Bascule l'interrupteur du bas : la lumière change. Bascule celui du haut : elle change encore ! Papy Tortue peut allumer et éteindre d'où il veut.", mood: "proud" },
    l2win: { t: "Un vrai circuit d'escalier, monté par toi ! C'est exactement comme ça qu'est branché l'escalier de ta maison.", mood: "proud" },
    onlyBottom: { t: "Seul l'interrupteur du <b>bas</b> change la lampe. Celui du haut ne sert à rien pour l'instant. Les deux voies doivent aller d'un interrupteur à l'autre.", mood: "think" },
    onlyTop: { t: "Seul l'interrupteur du <b>haut</b> change la lampe. Celui du bas ne sert à rien pour l'instant. Les deux voies doivent aller d'un interrupteur à l'autre.", mood: "think" },
    always: { t: "Hum, impossible d'éteindre la lampe ! L'électricité passe à côté des interrupteurs. Relie la borne du milieu de chaque interrupteur au reste de la boucle, et les bornes des côtés entre elles.", mood: "think" },
    hint1: { t: "Deux fils : la sortie du haut d'un interrupteur vers la sortie du haut de l'autre, et la sortie du bas vers la sortie du bas.", mood: "think" },
    hint2: { t: "<b>+</b> de la pile → borne du milieu de l'interrupteur 1. Ses deux sorties → les deux sorties de l'interrupteur 2. Borne du milieu de l'interrupteur 2 → lampe → <b>−</b> de la pile.", mood: "think" },
    bottom: "BAS", top: "HAUT"
  },
  build: {
    intro: "Ton kit n'a qu'<b>un seul</b> va-et-vient. Pas de souci : on va fabriquer le deuxième à la main, avec deux trombones et un fil !",
    steps: [
      "Mets une pile dans un support, et visse une ampoule dans son support.",
      "Trouve l'<b>interrupteur va-et-vient</b> (celui qui a trois bornes). Ce sera ton interrupteur du bas. Relie le <b>+</b> de la pile à sa borne du milieu.",
      "L'interrupteur du haut, fait maison : plante <b>deux trombones en métal</b> dans un morceau de carton, à un doigt l'un de l'autre. Appelle-les A et B.",
      "Relie les deux sorties du va-et-vient au trombone A et au trombone B.",
      "Relie une borne de l'ampoule au <b>−</b> de la pile. Accroche encore un fil à l'autre borne de l'ampoule : son bout de métal libre sera le levier de ton interrupteur du haut.",
      "Touche le trombone A avec le bout libre, puis le trombone B. Bascule aussi le vrai interrupteur. Arrives-tu à allumer et éteindre des deux côtés ?"
    ],
    done: { t: "Deux interrupteurs, une seule lampe ! Papy Tortue ne montera plus jamais dans le noir.", mood: "proud" }
  },
  mystery: {
    h2: "Le long couloir",
    intro: "Une colle ! Fais ta <b>prédiction</b>.",
    q: "Un long couloir a un interrupteur à chaque bout, <b>et un au milieu</b>. Les trois interrupteurs peuvent-ils commander la même lampe ?",
    opts: { yes: "Oui, c'est possible", no: "Non, deux, c'est le maximum", magic: "Seulement par magie" },
    test: "Pense aux deux voies entre les interrupteurs. Et si un interrupteur, au milieu, pouvait les croiser ?",
    answer: "✅ <b>Oui !</b> Celui du milieu est un interrupteur spécial, appelé <b>permutateur</b>. Il a quatre bornes et il <b>croise les deux voies</b> : chaque fois qu'on le bascule, la lampe change. On peut en mettre autant qu'on veut !",
    fact: "🏨 <b>Histoire vraie :</b> dans les longs couloirs d'hôtel et les grands escaliers, il y a souvent trois, quatre interrupteurs, ou même plus, pour les mêmes lampes : deux va-et-vient aux deux bouts, et des permutateurs entre les deux.",
    star: "Dans un circuit d'escalier, tous les interrupteurs ont le même pouvoir. Aucun n'est « le chef ». Connais-tu un jeu ou une équipe où tout le monde a le même pouvoir ? Est-ce une bonne idée ?"
  },
  draw: {
    h2: "Dessine ton escalier",
    intro: [
      "Dessine l'escalier de <b>ta</b> maison (ou d'une tour de tes rêves !), avec une lampe, un interrupteur en bas et un interrupteur en haut.",
      { t: "Puis dessine les fils : les deux voies entre les interrupteurs. Tu peux utiliser le symbole du va-et-vient, si tu veux !", mood: "think" }
    ],
    check: ["🪜 l'escalier", "💡 une lampe", "🔀 deux va-et-vient", "〰️ les deux voies"],
    nice: { t: "Magnifique ! Un électricien pourrait suivre ton dessin.", mood: "proud" },
    file: "enigme-de-l-escalier.png"
  },
  badge: {
    h1: "La Tour Coquillage est éclairée !", name: "As du va-et-vient",
    lines: [
      { t: "Papy Tortue a éteint la lampe depuis le haut de l'escalier. Il te dit merci… tout… doucement. 🐢", mood: "proud" },
      "Aujourd'hui, tu as découvert l'<b>interrupteur va-et-vient</b> : il choisit entre deux chemins. Deux va-et-vient reliés par deux voies, et voilà un <b>circuit d'escalier</b> !",
      { t: "Prochaine étape : une porte qui ne s'ouvre que dans un sens. Mystérieux ! Rendez-vous sur la carte.", mood: "happy" }
    ]
  }
}});
