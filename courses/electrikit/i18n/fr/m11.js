/* Mission 11 · Le compteur de courant — français */
Quest.i18n.add("fr", { m11: {
  pageTitle: "Le compteur de courant · Mission 11",
  art: { dark: "La Rivière Pépère, sombre et immobile", lit: "La Rivière Pépère illuminée, avec des bouées qui font le tour de la boucle" },
  hook: [
    { t: "Capitaine, regarde ! La <b>Rivière Pépère</b>, l'attraction qui fait le tour de la Tour Plouf. Elle est éteinte, et l'eau ne bouge plus.", mood: "oops" },
    "Pour la remettre en marche, les ingénieurs doivent savoir combien d'électricité <b>circule</b> dans sa boucle.",
    { t: "J'ai une théorie. Chaque lampe de la boucle mange un peu d'électricité. Donc il en revient moins à la pile qu'il n'en est parti. Pas vrai ?", mood: "think" },
    { t: "Hum, tu as l'air d'avoir des doutes. Comptons le débit, et on verra bien !", mood: "happy" }
  ],
  river: {
    label: "Le secret", h2: "Compte les enfants sur les toboggans",
    intro: [
      "Tu te souviens du toboggan ? Maintenant, c'est toute une <b>boucle</b> ! La pile, c'est l'<b>ascenseur</b> qui remonte les enfants tout en haut. Les ampoules sont deux toboggans étroits.",
      { t: "J'ai placé trois <b>compteurs</b> autour de la boucle. Touche-les un par un pour voir combien d'enfants passent chaque seconde. Je parie qu'ils indiquent tous un nombre différent !", mood: "think" }
    ],
    aria: "La boucle d'un parc aquatique : un ascenseur, deux toboggans et une rivière qui ramène à l'ascenseur, avec trois compteurs A, B et C",
    gateAria: "Compteur {g} : touche pour le lire",
    perSec: "3 / s",
    lift: "ASCENSEUR", slide1: "TOBOGGAN 1", slide2: "TOBOGGAN 2", river: "RIVIÈRE RETOUR",
    progress: "Touche les 3 compteurs",
    first: { t: "Compteur {g} : <b>3 enfants par seconde</b>. Je parie que les autres en comptent moins !", mood: "happy" },
    second: { t: "Compteur {g} : encore <b>3 par seconde</b> ? Hum. J'étais sûre que ce serait différent.", mood: "think" },
    third: { t: "Compteur {g} : <b>3 par seconde</b> ! Pareil, encore une fois !", mood: "wow" },
    done: [
      { t: "Saperlipoulpe, je me suis trompée ! Tous les compteurs indiquent la même chose. Aucun enfant ne se perd en route.", mood: "wow" },
      "En électricité, ce débit s'appelle le <b>courant</b> (les scientifiques disent aussi l'<b>intensité</b>) : la quantité d'électricité qui passe à un endroit chaque seconde. On le mesure en <b>ampères</b>, avec un <b>ampèremètre</b>. C'est un compteur de courant !",
      { t: "Dans une boucle toute simple, le courant est <b>le même partout</b>. Les ampoules ne le mangent pas. Elles utilisent sa <b>poussée</b>, comme les enfants qui perdent de la hauteur en glissant.", mood: "proud" }
    ]
  },
  oops: {
    label: "Zone de danger", h2: "L'idée géniale de Pulpo",
    intro: [
      { t: "Oh, je viens d'avoir une idée géniale ! Je veux savoir combien de courant une pile donne <b>toute seule</b>.", mood: "happy" },
      { t: "Alors je vais brancher l'ampèremètre directement sur la pile : le <b>+</b> vers l'ampèremètre, et l'ampèremètre vers le <b>−</b>. Pas besoin d'ampoule ! J'y vais ?", mood: "wow" }
    ],
    stop: "🛑 STOP, Pulpo !",
    go: "Vas-y, Pulpo",
    safeBtn: "Montre-moi la bonne façon",
    progress: "Choisis, puis découvre la bonne façon",
    rule: "⚠️ Dans la boucle, il compte le débit. Branché sur la pile ? Non, non, interdit !",
    saved: { t: "Hiii ! Je n'ai plus bougé un tentacule ! Merci, Capitaine. Tu viens de sauver mon encre.", mood: "oops" },
    zapped: { t: "AÏE AÏE AÏE ! Mon encre ! Tout est devenu noir ! Heureusement que ce n'est qu'un écran.", mood: "oops" },
    why: [
      "Un ampèremètre est un compteur de courant : il laisse passer l'électricité <b>super facilement</b>. C'est comme un toboggan sans bords, qui plonge tout droit du haut d'une falaise.",
      { t: "Branche-le directement sur une pile, et plus rien ne freine le courant. C'est un <b>court-circuit</b> ! La pile chauffe, et l'ampèremètre peut être abîmé.", mood: "think" },
      { t: "Voici donc la règle de Pulpo. Répète-la avec moi : <b>Dans la boucle, il compte le débit. Branché sur la pile ? Non, non, interdit !</b>", mood: "proud" }
    ],
    safe: { t: "Voici la bonne façon : l'ampèremètre va <b>dans</b> la boucle, avec une ampoule. L'ampoule garde le courant tranquille, et l'ampèremètre compte <b>0,3 ampère</b>. Parfait !", mood: "happy" }
  },
  play: {
    help: "L'ampèremètre va <b>dans</b> la boucle, jamais directement sur la pile.",
    l1name: "Compte le courant", l2name: "Deux ampoules en Chenille", l3name: "Déplace le compteur",
    l1intro: { t: "Niveau 1 : monte une boucle avec la pile, l'ampèremètre et l'ampoule. L'ampèremètre va <b>dans</b> la boucle, comme un tourniquet par lequel toute l'électricité doit passer.", mood: "happy" },
    l2intro: { t: "Niveau 2 : deux ampoules en <b>Chenille</b>, l'une après l'autre, avec l'ampèremètre dans la boucle aussi. Combien de courant, maintenant ?", mood: "happy" },
    l3intro: { t: "Niveau 3 : maintenant, place l'ampèremètre <b>entre</b> les deux ampoules. À cet endroit, l'électricité est déjà passée par une ampoule. Va-t-il compter moins ?", mood: "think" },
    l1win: { t: "<b>0,3 ampère</b> circule dans la boucle. Tu as compté le courant !", mood: "proud" },
    l2win: { t: "<b>0,15 ampère</b> : moitié moins ! Deux toboggans étroits à la suite ralentissent toute la boucle. Retiens bien ce nombre…", mood: "think" },
    l3win: [
      { t: "Encore <b>0,15 ampère</b> ! Exactement comme à côté de la pile.", mood: "wow" },
      "Le courant est le même partout dans la boucle. La première ampoule n'en a pas mangé une miette !"
    ],
    hint1: { t: "Le <b>+</b> de la pile vers la borne <span class=\"red-dot\"></span> rouge de l'ampèremètre. La borne noire de l'ampèremètre vers l'ampoule. L'ampoule vers le <b>−</b> de la pile.", mood: "think" },
    hint2: { t: "Le <b>+</b> de la pile vers l'ampèremètre, l'ampèremètre vers la première ampoule, la première ampoule vers la deuxième, la deuxième ampoule vers le <b>−</b> de la pile.", mood: "think" },
    hint3: { t: "Les fils de la pile sont déjà en place. Relie maintenant la borne libre de la première ampoule à la borne rouge de l'ampèremètre, et la borne noire de l'ampèremètre à la deuxième ampoule.", mood: "think" },
    notInLoop: { t: "La lumière brille, mais l'ampèremètre n'est pas <b>dans</b> la boucle : l'électricité ne passe pas par lui. Ouvre la boucle, et place l'ampèremètre dans le trou.", mood: "think" },
    parallel: { t: "Ces ampoules sont en <b>Pieuvre</b>, chacune avec son propre chemin. Fais plutôt une <b>Chenille</b> : une ampoule après l'autre.", mood: "think" }
  },
  build: {
    intro: "Place au vrai compteur de courant ! Prends l'<b>ampèremètre</b>, deux supports de pile, deux ampoules et quelques fils. Et n'oublie pas la règle de Pulpo : dans la boucle, jamais directement sur la pile !",
    steps: [
      "Accroche deux supports de pile ensemble, avec une pile AA dans chacun. Monte une boucle : pile, une ampoule, pile. Ça brille ?",
      "Maintenant, ouvre la boucle : détache un fil. L'ampèremètre va se placer dans ce <b>trou</b>, pour que l'électricité soit obligée de passer par lui.",
      "Sur l'ampèremètre, commence par la borne <b>−</b> et la borne marquée <b>3</b>. La borne <b>−</b> est du côté du <b>−</b> de la pile.",
      "Avant de fermer la boucle, vérifie : l'ampoule est-elle dans la boucle avec l'ampèremètre ? Ne branche jamais l'ampèremètre directement du + au − !",
      "Lis l'aiguille. Si elle bouge à peine, passe sur la borne <b>0,6</b> pour une mesure plus précise.",
      "Ajoute la deuxième ampoule en Chenille. Mesure le courant avant la première ampoule, entre les deux ampoules, puis après la deuxième. Que remarques-tu ?",
      "Fini ? Ouvre la boucle et sors les piles."
    ],
    done: { t: "Le même courant partout dans la boucle ! Tu viens de vérifier une vraie loi de l'électricité, de tes propres mains.", mood: "proud" }
  },
  mystery: {
    h2: "Le mystère de la troisième ampoule",
    intro: "Fais ta <b>prédiction</b> !",
    q: "Pulpo ajoute une <b>troisième ampoule</b> à la Chenille. Que devient le courant ?",
    opts: { less: "Moins de courant", same: "Le même courant", more: "Plus de courant" },
    test: "Pense au parc aquatique. Trois toboggans étroits à la suite, avec le même ascenseur. Les enfants font-ils le tour plus vite ou plus lentement ?",
    answer: "🐢 <b>Moins de courant !</b> Chaque ampoule rend toute la boucle plus difficile à traverser, donc moins d'enfants font le tour chaque seconde. Et le courant baisse <b>partout à la fois</b> : il reste le même à chaque endroit de la boucle.",
    fact: "⚡ <b>Histoire vraie :</b> quand tu appuies sur l'interrupteur, la lumière s'allume tout de suite. Pourtant, les minuscules électrons dans le fil avancent <b>plus lentement qu'un escargot</b> ! Le fil en est déjà plein, comme un tuyau d'arrosage plein d'eau, alors ils se mettent tous en marche en même temps.",
    star: "Dans la boucle, rien ne se perd : toute l'électricité qui sort de la pile y revient. Qu'est-ce qui tourne aussi en rond sans jamais s'épuiser ? Pense à l'eau de la pluie, des rivières et de la mer. Est-ce que quelque chose pourrait tourner pour toujours ?"
  },
  draw: {
    h2: "Dessine la boucle des toboggans",
    intro: [
      "Dessine ton circuit comme un parc aquatique : la pile est l'ascenseur qui remonte les enfants, les ampoules sont des toboggans étroits, et les fils sont la rivière tranquille qui les ramène.",
      { t: "Ajoute trois compteurs autour de la boucle, qui indiquent tous le même nombre. Et dessine l'ampèremètre bien installé <b>dans</b> la boucle !", mood: "think" }
    ],
    check: ["🔋 l'ascenseur (la pile)", "💡 les toboggans (les ampoules)", "🌊 la rivière (les fils)", "🔢 le même nombre sur chaque compteur"],
    nice: { t: "Un parc aquatique et un circuit en même temps. Je veux l'essayer !", mood: "proud" },
    file: "compteur-de-courant.png"
  },
  badge: {
    h1: "La Rivière Pépère coule de nouveau !", name: "As du courant",
    lines: [
      { t: "La Rivière Pépère tourne de nouveau, avec toutes ses lumières allumées !", mood: "proud" },
      "Aujourd'hui, tu as appris que le <b>courant</b>, c'est le débit de l'électricité. On le mesure en <b>ampères</b>, avec un <b>ampèremètre</b>. Dans une boucle toute simple, le courant est <b>le même partout</b>.",
      { t: "Et n'oublie jamais : dans la boucle, il compte le débit. Branché sur la pile ? Non, non, interdit ! Prochaine étape : une molette qui fait baisser la lumière comme un coucher de soleil. Rendez-vous sur la carte !", mood: "happy" }
    ]
  }
}});
