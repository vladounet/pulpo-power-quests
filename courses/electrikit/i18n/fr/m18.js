/* Mission 18 · Ça tourne ! — français */
Quest.i18n.add("fr", { m18: {
  pageTitle: "Ça tourne ! · Mission 18",
  art: { dark: "La Laverie des Bulles, avec ses machines à laver à l'arrêt", lit: "La Laverie des Bulles, avec ses machines à laver qui tournent", sign: "LAVERIE DES BULLES", socks: "8 chaussettes ?!" },
  hook: [
    { t: "Capitaine, j'ai un problème de pieuvre. J'ai huit bras, alors je porte <b>huit chaussettes</b>. Et elles sont toutes sales !", mood: "oops" },
    "Je les ai apportées à la <b>Laverie des Bulles</b>, mais les machines à laver ne font rien. Les tambours ne tournent plus. Pas d'essorage, pas de bulles, pas de chaussettes propres.",
    { t: "Dans chaque machine à laver, il y a une pièce qui transforme l'électricité en rotation. Ça s'appelle un <b>moteur</b>.", mood: "think" },
    { t: "Découvrons comment marche un moteur. Ensuite, on le fera tourner dans un sens… puis dans l'autre !", mood: "wow" }
  ],
  inside: {
    label: "Dans le moteur", h2: "Comment tourne un moteur",
    aria: "Un moteur ouvert : deux aimants, une bobine qui peut tourner entre eux, une pile et une hélice",
    intro: [
      "Voici un moteur, ouvert. Sur les côtés, il y a deux aimants : un <b>nord</b> rouge et un <b>sud</b> bleu. Au milieu, une <b>bobine</b> de fil qui peut tourner.",
      { t: "Branche la pile et observe. Puis retourne la pile ! Dans quel sens tourne l'hélice ?", mood: "think" }
    ],
    coil: "BOBINE", fan: "HÉLICE",
    connect: "🔌 Brancher la pile", disconnect: "✋ Débrancher", flip: "↻ Retourner la pile",
    goals: { f: "Tourne dans un sens", b: "Tourne dans l'autre sens" },
    fwd: { t: "Ça tourne ! L'électricité transforme la bobine en électroaimant. Les aimants poussent et attirent ses bouts, alors elle tourne, et tourne, et tourne.", mood: "wow" },
    back: { t: "Saperlipoulpe, ça tourne dans l'<b>autre sens</b> ! L'électricité circule maintenant à l'envers, alors le nord et le sud de la bobine s'échangent, et les aimants la poussent dans l'autre sens.", mood: "wow" },
    off: { t: "Pile débranchée : la bobine redevient une simple bobine, et l'hélice ralentit, puis s'arrête.", mood: "happy" },
    flippedOff: { t: "Tu as retourné la pile. Maintenant, branche-la, et regarde ce qui se passe !", mood: "think" },
    progress: "Fais-le tourner dans les deux sens",
    done: [
      { t: "Un <b>moteur</b> transforme l'électricité en rotation. Retourne la pile, et il tourne dans l'autre sens !", mood: "proud" },
      "Encore un secret : un petit anneau malin, sur la bobine, inverse l'électricité à chaque demi-tour. C'est pour ça que la poussée ne s'arrête jamais, et que la bobine continue de tourner."
    ]
  },
  play: {
    l1name: "Fais-le tourner", l2name: "Dans l'autre sens !", l3name: "Les leviers marche avant, marche arrière",
    l1intro: { t: "Démarrons la machine à laver : branche le moteur sur la pile.", mood: "happy" },
    l1win: { t: "Vrrrr ! Ça tourne ! Mes chaussettes ont déjà le tournis.", mood: "wow" },
    l2intro: { t: "L'hélice tourne en marche avant. Maintenant, fais-la tourner en <b>marche arrière</b> ! Change les fils.", mood: "happy" },
    l2win: { t: "Marche arrière ! Tu as échangé les fils, alors l'électricité traverse le moteur dans l'autre sens.", mood: "proud" },
    stillForward: { t: "Ça tourne toujours dans le même sens. Essaie d'échanger les deux fils du moteur !", mood: "think" },
    l3intro: { t: "Échanger les fils toute la journée, c'est pénible. Ces deux leviers sont déjà reliés à la pile. Place le moteur entre eux, puis bascule les leviers pour le faire tourner <b>dans les deux sens</b>, sans toucher à un seul fil !", mood: "happy" },
    l3win: { t: "Marche avant, arrêt, marche arrière, rien qu'avec des leviers ! C'est comme ça qu'une petite voiture télécommandée avance et recule.", mood: "proud" },
    flipIt: { t: "Le moteur est branché. Maintenant, bascule <b>un</b> levier, et regarde-le démarrer !", mood: "think" },
    nowOther: { t: "Ça tourne ! Maintenant, bascule les leviers pour le faire tourner dans l'<b>autre sens</b>.", mood: "think" },
    oneWay: { t: "Hum, il ne peut tourner que dans un sens. Chaque bout du moteur doit aller vers la <b>borne du milieu</b> d'un levier.", mood: "think" },
    hint1: { t: "Le <b>+</b> de la pile → moteur → le <b>−</b> de la pile. C'est tout !", mood: "think" },
    hint2: { t: "Touche les deux fils pour les enlever. Puis relie le <b>+</b> de la pile à l'<b>autre</b> borne du moteur, et le <b>−</b> de la pile à la première.", mood: "think" },
    hint3: { t: "Relie la borne du milieu du levier gauche à une borne du moteur, et l'autre borne du moteur à la borne du milieu du levier droit. Puis bascule un levier.", mood: "think" },
    left: "LEVIER GAUCHE", right: "LEVIER DROIT"
  },
  build: {
    intro: "Faisons tourner le vrai moteur ! Il te faut le <b>moteur avec son hélice</b>, 2 piles dans leurs supports, et 2 fils.",
    steps: [
      "D'abord, la sécurité de l'hélice : garde tes doigts, tes cheveux et tes manches loin des pales quand elles tournent. Tiens le moteur bien posé sur la table, sinon il risque de sautiller partout.",
      "Mets 2 piles dans leurs supports et accroche les supports ensemble.",
      "Relie le <b>+</b> de la pile à une borne du moteur, et le <b>−</b> de la pile à l'autre. Vrrrr ! Dans quel sens souffle l'air ? Sens-le avec le dos de ta main, devant l'hélice.",
      "Maintenant, échange les deux fils sur la pile. Sens encore l'air : a-t-il changé de sens ?",
      "Essaie avec <b>une seule</b> pile. L'hélice tourne-t-elle plus vite ou moins vite ?",
      "Quand tu as fini, débranche un fil, attends que l'hélice s'arrête, et sors les piles."
    ],
    done: { t: "Ton ventilateur souffle, et il souffle aussi à l'envers ! La laverie tourne de nouveau.", mood: "proud" }
  },
  mystery: {
    h2: "Le mystère du moteur qu'on tourne à la main",
    intro: "Une énigme corsée ! Fais ta <b>prédiction</b>.",
    q: "Pulpo enlève la pile. À la place, elle branche le moteur sur le <b>voltmètre</b>, et elle fait tourner l'axe du moteur très vite avec son bras. Que se passe-t-il ?",
    opts: { nothing: "Rien du tout", glow: "L'aiguille bouge", boom: "Le moteur explose" },
    test: "Dans le moteur, il y a des aimants et une bobine. Et si c'était toi qui faisais bouger la bobine, au lieu de l'électricité ?",
    answer: "📟 <b>L'aiguille bouge !</b> Quand tu fais tourner un moteur à la main, sa bobine passe devant les aimants, et ça <b>fabrique</b> un peu d'électricité. Un moteur qu'on tourne à la main devient un <b>générateur</b>. C'est notre prochaine mission !",
    fact: "🧺 <b>Histoire vraie :</b> beaucoup de machines à laver font tourner leur tambour dans un sens, s'arrêtent, puis le font tourner dans l'autre. Changer de sens aide à bien brasser le linge, et l'empêche de s'emmêler.",
    star: "Un moteur fait le travail difficile à notre place : laver, souffler, percer. Si tu pouvais mettre un moteur dans n'importe quel objet, lequel choisirais-tu ? Est-ce que ça rendrait la vie meilleure, ou est-ce que ça nous rendrait juste plus paresseux ?"
  },
  draw: {
    h2: "Invente un ventilateur",
    intro: [
      "Invente un ventilateur que personne n'a encore inventé ! Un chapeau-ventilateur ? Un ventilateur pour un escargot qui a trop chaud ? Un ventilateur qui souffle des bulles ?",
      { t: "Dessine le moteur, les piles et les pales. Ajoute une flèche pour montrer le sens de rotation, et un levier pour le faire tourner à l'envers !", mood: "think" }
    ],
    check: ["⚙️ le moteur", "🔋 les piles", "🌀 les pales", "↻ une flèche pour le sens de rotation"],
    nice: { t: "Quelle invention géniale ! J'en veux un pour chaque bras.", mood: "proud" },
    file: "ventilateur-ca-tourne.png"
  },
  badge: {
    h1: "La Laverie des Bulles tourne !", name: "Crack du moteur",
    lines: [
      { t: "Mes huit chaussettes sont propres, sèches, et elles sentent la fleur d'algue. Je n'ai jamais été aussi fraîche ! 🧦", mood: "proud" },
      "Aujourd'hui, tu as découvert le <b>moteur</b> : une bobine devient un électroaimant, et des aimants la poussent et l'attirent pour la faire tourner. Inverse l'électricité, et le moteur tourne dans l'autre sens.",
      { t: "Prochaine étape : et si on tournait un moteur à la main, pour <b>fabriquer</b> de l'électricité ? Rendez-vous sur la carte !", mood: "happy" }
    ]
  }
}});
