/* Mission 19 · À la manivelle ! — français */
Quest.i18n.add("fr", { m19: {
  pageTitle: "À la manivelle ! · Mission 19",
  art: { dark: "La Centrale de Voltopia, avec sa grande roue à l'arrêt", lit: "La Centrale de Voltopia, avec sa roue qui tourne et ses fenêtres illuminées" },
  hook: [
    { t: "Capitaine, voici la <b>Centrale de Voltopia</b>, le cœur de toute la ville. Et elle est complètement silencieuse.", mood: "oops" },
    "Dehors, il y a une roue géante. Avant, le courant marin la faisait tourner, jour et nuit. Mais la tempête l'a bloquée avec des algues, et maintenant, elle ne bouge plus d'un poil.",
    { t: "Attends. Pourquoi une <b>roue</b> fabriquerait-elle de l'électricité ? Une roue, ça… tourne, c'est tout. Non ?", mood: "think" },
    { t: "Tu te souviens ? Un moteur transforme l'électricité en rotation. J'ai une idée folle : et si on faisait la même chose <b>à l'envers</b> ?", mood: "wow" }
  ],
  twins: {
    label: "Deux jumeaux", h2: "Le moteur et le générateur",
    intro: "Voici deux machines qui sont des jumeaux secrets. Retourne les cartes pour découvrir pourquoi !",
    tap: "touche-moi", flipAll: "Retourne les 3 cartes", flipped: "{n} sur 3 retournées", done: "Tout est retourné ! ★",
    allMet: [
      { t: "Un moteur et un générateur, c'est la même idée, qui marche dans des sens opposés !", mood: "proud" },
      "Voyons ce secret de nos propres yeux : un aimant, une bobine, et du mouvement."
    ],
    cards: {
      motor: { icon: "⚙️", name: "Le moteur", nick: "L'électricité entre", back: "L'électricité <b>entre</b>, la rotation <b>sort</b>. C'est ce qui faisait tourner les tambours de la laverie." },
      generator: { icon: "⚡", name: "Le générateur", nick: "La rotation entre", back: "La rotation <b>entre</b>, l'électricité <b>sort</b> ! Un <b>générateur</b> est une machine qui transforme le mouvement en électricité." },
      secret: { icon: "🧲", name: "Le secret", nick: "Aimant + bobine", back: "Les deux contiennent un aimant et une bobine de fil. Dans un moteur, l'électricité les fait bouger. Dans un générateur, c'est le mouvement qui fabrique l'électricité." }
    }
  },
  coil: {
    label: "La magie du mouvement", h2: "Un aimant et une bobine",
    aria: "Un aimant droit, une bobine de fil, et un appareil de mesure relié à la bobine",
    intro: [
      "Voici une bobine de fil, reliée à un appareil de mesure. Son aiguille montre quand l'électricité circule, et dans quel sens.",
      { t: "Enfonce l'aimant dans la bobine. Puis tiens-le immobile. Puis retire-le. Regarde l'aiguille !", mood: "think" }
    ],
    coil: "BOBINE", meter: "COMPTEUR",
    push: "➡️ Enfoncer l'aimant", pull: "⬅️ Retirer l'aimant", hold: "✋ Le tenir immobile",
    goals: { in: "Enfonce-le", still: "Tiens-le immobile", out: "Retire-le" },
    in: { t: "Waouh, l'aiguille a sauté ! L'aimant qui bouge a poussé l'électricité dans la bobine.", mood: "wow" },
    still: { t: "L'aimant est dedans, mais il ne bouge pas… et l'aiguille reste à zéro. Pas de mouvement, pas d'électricité !", mood: "think" },
    stillAgain: { t: "Toujours rien. Un aimant qui ne bouge pas ne fabrique pas d'électricité, même s'il est très fort.", mood: "think" },
    stillOutside: { t: "D'abord, enfonce l'aimant dans la bobine, puis tiens-le immobile à l'intérieur.", mood: "think" },
    out: { t: "L'aiguille a sauté de l'<b>autre côté</b> ! Quand on retire l'aimant, l'électricité est poussée dans l'autre sens.", mood: "wow" },
    progress: "Enfonce, tiens immobile, retire",
    done: [
      { t: "Tu as trouvé le secret : un aimant fabrique de l'électricité dans une bobine <b>seulement quand il bouge</b>.", mood: "proud" },
      "Un générateur fait bouger l'aimant et la bobine sans arrêt, en tournant. Un tour, de l'électricité, encore un tour, encore de l'électricité !"
    ]
  },
  play: {
    l1name: "Allume à la manivelle", l2name: "Main → générateur → moteur",
    helpCrank: "Touche la manivelle du générateur encore et encore pour la faire tourner. Elle ralentit toute seule !",
    l1intro: { t: "Pas de pile aujourd'hui ! Relie le <b>générateur</b> à l'ampoule. Puis tourne la manivelle, vite !", mood: "happy" },
    l1win: { t: "De la lumière ! Et elle vient de <b>tes</b> doigts. Arrête de tourner, et la lumière s'éteint doucement.", mood: "wow" },
    l2intro: { t: "Maintenant, relie le générateur à un <b>moteur</b>. Est-ce que tourner à un endroit peut faire tourner quelque chose ailleurs ?", mood: "happy" },
    l2win: { t: "Ta main tourne le générateur, le générateur fabrique de l'électricité, et l'électricité fait tourner le moteur. Une chaîne d'énergie !", mood: "proud" },
    turnIt: { t: "C'est branché ! Maintenant, touche la manivelle encore et encore pour faire tourner le générateur.", mood: "think" },
    faster: { t: "Il se passe quelque chose ! Plus vite, Capitaine, plus vite !", mood: "wow" },
    hint1: { t: "Le <b>+</b> du générateur → ampoule → le <b>−</b> du générateur. Puis touche la manivelle plusieurs fois, vite.", mood: "think" },
    hint2: { t: "Le <b>+</b> du générateur → moteur → le <b>−</b> du générateur. Puis continue de toucher la manivelle.", mood: "think" }
  },
  build: {
    intro: "Fabriquons de l'électricité à la force de nos bras ! Il te faut le <b>générateur à manivelle</b>, une ampoule sur son support, et 2 fils. Pas de pile du tout !",
    steps: [
      "Visse l'ampoule de <b>3,8 V</b> sur son support. C'est la plus solide : si tu tournes très vite, la petite ampoule de 2,5 V peut griller.",
      "Relie les deux bornes du générateur aux deux bornes de l'ampoule.",
      "Tiens bien le générateur sur la table et tourne la manivelle lentement. Puis un peu plus vite. Que devient la lumière ?",
      "Arrête de tourner. Combien de temps la lumière reste-t-elle allumée ?",
      "Remplace l'ampoule par le <b>moteur</b>. Tourne la manivelle : le moteur tourne-t-il ? Maintenant, tourne la manivelle dans l'autre sens !",
      "Tu as le <b>module d'induction</b> ? Relie-le à l'ampèremètre sur son plus petit calibre, et fais entrer et sortir un aimant très vite. Guette un tout petit frémissement de l'aiguille !"
    ],
    done: { t: "Tu as fait de la lumière rien qu'avec ton bras. Une vraie centrale électrique humaine !", mood: "proud" }
  },
  mystery: {
    h2: "Le mystère de la manivelle qui résiste",
    intro: "Fais ta <b>prédiction</b> !",
    q: "Pulpo tourne le générateur sans <b>rien</b> de branché. Puis elle branche une ampoule et tourne encore, pour la faire briller. La manivelle est-elle plus facile à tourner, pareille, ou plus dure ?",
    opts: { easier: "Plus facile", same: "Pareille", harder: "Plus dure" },
    test: "Essaie avec ton kit si tu peux : tourne la manivelle avec l'ampoule débranchée, puis branchée. Tu sens la différence ?",
    answer: "🏋️ <b>Plus dure !</b> Quand rien n'est branché, aucune électricité ne circule, alors la manivelle tourne librement. Quand l'ampoule est allumée, l'électricité dans la bobine fabrique son propre aimant, qui pousse <b>contre</b> ton mouvement. L'énergie de la lumière vient de ton bras !",
    fact: "🏭 <b>Histoire vraie :</b> en 1831, Michael Faraday a découvert qu'un aimant qui bouge fabrique de l'électricité dans un fil. Aujourd'hui, la plus grande partie de l'électricité du monde vient d'énormes générateurs qui tournent, entraînés par des chutes d'eau, par le vent, ou par de la vapeur.",
    star: "L'ampoule ne brille que tant que tu travailles : l'énergie n'est jamais gratuite, elle vient toujours de quelque part. L'énergie de ton bras vient de ton petit-déjeuner. Et ton petit-déjeuner, d'où tenait-il son énergie ? Peux-tu remonter la chaîne jusqu'au bout ?"
  },
  draw: {
    h2: "Dessine une chaîne d'énergie",
    intro: [
      "Dessine une BD de la <b>chaîne d'énergie</b> : ta main tourne la manivelle, le générateur fabrique de l'électricité, et l'ampoule s'allume.",
      { t: "Envie d'un défi ? Ajoute les maillons d'avant ta main : ton petit-déjeuner, et le Soleil qui l'a fait pousser !", mood: "think" }
    ],
    check: ["✋ une main", "⚙️ la manivelle", "💡 la lumière", "➡️ des flèches entre eux"],
    nice: { t: "Quelle chaîne ! Chaque flèche, c'est de l'énergie qui voyage.", mood: "proud" },
    file: "a-la-manivelle.png"
  },
  badge: {
    h1: "La Centrale tourne !", name: "Centrale humaine",
    lines: [
      { t: "On a retiré les algues de la roue, le courant marin l'a fait tourner, et toute la Centrale s'est remise à ronronner ! ⚡", mood: "proud" },
      "Aujourd'hui, tu as découvert le <b>générateur</b> : un aimant qui bouge et une bobine fabriquent de l'électricité. C'est un moteur qui marche à l'envers, et c'est comme ça que fonctionnent la plupart des centrales électriques du monde.",
      { t: "La zone 4 est presque terminée. Il ne reste que le boss final : rallumer tout Voltopia avec ta propre invention ! Rendez-vous sur la carte.", mood: "happy" }
    ]
  }
}});
