/* Mission 5 · La chenille contre la pieuvre — français */
Quest.i18n.add("fr", { m05: {
  pageTitle: "La chenille contre la pieuvre · Mission 5",
  hook: [
    { t: "Capitaine ! Ce soir, c'est la grande fête au <b>Dancing du Corail</b>… et il faut <b>deux</b> lampes, une de chaque côté de la piste !", mood: "wow" },
    "Seulement voilà : pour brancher deux ampoules sur une même pile, il y a deux façons de faire.",
    { t: "La <b>Chenille</b> : toutes à la queue leu leu, l'une derrière l'autre. Ou la <b>Pieuvre</b> : chaque ampoule a son propre bras qui revient à la pile.", mood: "think" },
    "Elles se ressemblent beaucoup… mais elles ne se comportent pas du tout pareil. Voyons laquelle est la meilleure pour la fête !"
  ],
  compare: {
    label: "Deux façons", h2: "La chenille contre la pieuvre",
    series: "🐛 La Chenille", parallel: "🐙 La Pieuvre",
    seriesNote: "Un seul chemin, qui traverse les deux ampoules.", parallelNote: "Chaque ampoule a son propre chemin.",
    intro: [
      "Voici les deux circuits, déjà montés. Regarde bien les ampoules. Remarques-tu une différence dans leur <b>éclat</b>, c'est-à-dire la force de leur lumière ?",
      { t: "À toi de jouer les scientifiques : <b>dévisse une ampoule</b> dans chaque circuit (touche le verre) et observe ce qui arrive à l'<i>autre</i> ampoule.", mood: "think" }
    ],
    seriesOff: { t: "Ça alors ! Dans la Chenille, quand une ampoule s'éteint, les <b>deux</b> s'éteignent ! Il n'y a qu'un seul chemin : une coupure, et tout s'arrête.", mood: "wow" },
    parallelOff: { t: "Dans la Pieuvre, l'autre ampoule continue de briller ! Elle a son <b>propre</b> chemin jusqu'à la pile.", mood: "wow" },
    done: [
      { t: "Tu as percé les deux secrets !", mood: "proud" },
      "La <b>Chenille</b>, les scientifiques l'appellent un <b>circuit en série</b> : un seul chemin. Les ampoules se partagent la poussée de la pile, alors elles brillent <b>moins fort</b>. Une coupure, et tout s'éteint.",
      "La <b>Pieuvre</b>, les scientifiques l'appellent un <b>circuit en dérivation</b> (on dit aussi « en parallèle ») : plusieurs chemins. Chaque ampoule reçoit toute la poussée, alors elles brillent <b>fort</b>. Si l'une s'éteint, les autres continuent."
    ],
    progress: "Dévisse une ampoule dans chaque circuit"
  },
  play: {
    l1name: "Monte une Chenille", l2name: "Monte une Pieuvre",
    l1intro: { t: "À toi ! Monte une <b>Chenille</b> : pile → ampoule → ampoule → retour à la pile. Un seul chemin !", mood: "happy" },
    l2intro: { t: "Maintenant, monte une <b>Pieuvre</b> : chaque ampoule a ses propres fils jusqu'à la pile. Astuce : une borne peut tenir plusieurs fils !", mood: "happy" },
    l1win: { t: "Une Chenille parfaite ! Tu vois comme les deux ampoules brillent un peu faiblement ? Elles se partagent la poussée. Essaie d'en dévisser une !", mood: "proud" },
    l2win: { t: "Une Pieuvre ! Les deux ampoules brillent à fond. Dévisses-en une : l'autre reste allumée. Exactement ce qu'il faut pour la fête !", mood: "proud" },
    wrongParallel: { t: "Les deux ampoules brillent fort : ça, c'est la <b>Pieuvre</b> ! Pour ce niveau, il nous faut la Chenille : un seul chemin qui traverse les deux ampoules.", mood: "think" },
    wrongSeries: { t: "Elles brillent, mais faiblement : ça, c'est une <b>Chenille</b>. Pour la Pieuvre, donne à chaque ampoule ses <i>propres</i> fils jusqu'aux bornes <b>+</b> et <b>−</b>.", mood: "think" },
    oneBulb: { t: "Une ampoule brille, mais l'autre n'est pas encore dans la boucle. Il faut que les <b>deux</b> marchent !", mood: "think" },
    hint1: { t: "Trois fils : <b>+</b> → première ampoule, première ampoule → deuxième ampoule, deuxième ampoule → <b>−</b>.", mood: "think" },
    hint2: { t: "Quatre fils : <b>+</b> → ampoule 1, <b>+</b> → ampoule 2, ampoule 1 → <b>−</b>, ampoule 2 → <b>−</b>. Deux fils peuvent partager la même borne !", mood: "think" }
  },
  build: {
    intro: "Que la fête commence, pour de vrai ! Il te faut <b>deux</b> supports de pile accrochés ensemble : avec deux ampoules, on a besoin de plus de poussée.",
    steps: [
      "Accroche <b>deux supports de pile</b> ensemble (le + de l'un contre le − de l'autre) et mets une pile AA dans chacun.",
      "Prends <b>deux supports d'ampoule</b> et visse une ampoule 2,5 V dans chacun.",
      "La Chenille : <b>+</b> de la pile → ampoule 1 → ampoule 2 → <b>−</b> de la pile. Observe comme elles brillent.",
      "Dévisse un peu l'ampoule 1. Que devient l'ampoule 2 ? Puis revisse l'ampoule 1.",
      "La Pieuvre : refais le montage pour que chaque ampoule ait ses deux fils à elle, un vers le <b>+</b> et un vers le <b>−</b> de la pile.",
      "Compare : plus ou moins lumineux que la Chenille ? Dévisse encore l'ampoule 1. Que devient l'ampoule 2 ?"
    ],
    done: { t: "Les lumières de la fête sont prêtes ! Tu as monté les deux sortes de circuits, de tes propres mains.", mood: "proud" }
  },
  mystery: {
    h2: "Le mystère de la maison",
    intro: "Un mystère chez <b>toi</b> ! Fais ta <b>prédiction</b>.",
    q: "À la maison, quand une lampe grille, toutes les autres restent allumées. Alors, comment sont branchés les fils de ta maison ?",
    opts: { series: "En Chenille (en série)", parallel: "En Pieuvre (en dérivation)", magic: "Par magie" },
    test: "Repense à ce que tu as vu : dans quel circuit l'autre ampoule restait-elle allumée ?",
    answer: "🐙 <b>En Pieuvre (en dérivation) !</b> Chaque lampe et chaque prise de ta maison a son propre chemin. Voilà pourquoi tu peux éteindre la lumière de la cuisine sans couper la télé.",
    fact: "🎄 <b>Histoire vraie :</b> autrefois, les guirlandes du sapin de Noël étaient branchées en Chenille. Si <i>une seule</i> petite ampoule grillait, <i>toute</i> la guirlande s'éteignait… et il fallait tester les ampoules une par une pour trouver la coupable !",
    star: "Les ampoules en Pieuvre brillent plus fort… mais attention, il y a un piège : elles vident la pile <b>plus vite</b>, car chaque bras prend sa part d'électricité. Pour une lampe de poche, pendant un long séjour en camping, que choisirais-tu ? Et pourquoi ?"
  },
  draw: {
    h2: "Dessine les deux circuits",
    intro: [
      "Dessine la <b>Chenille</b> d'un côté et la <b>Pieuvre</b> de l'autre. Avec des dessins ou avec les symboles du code secret, comme tu préfères !",
      { t: "Bonus : ajoute des flèches pour montrer le chemin de l'électricité dans chaque circuit.", mood: "think" }
    ],
    check: ["🐛 une Chenille (en série)", "🐙 une Pieuvre (en dérivation)", "💡 ampoules fortes ou faibles ?", "➡️ des flèches pour chaque chemin"],
    nice: { t: "Magnifique ! Maintenant, tu pourrais l'expliquer à un adulte. Si, si, essaie !", mood: "proud" },
    file: "chenille-contre-pieuvre.png"
  },
  badge: {
    h1: "Le Dancing du Corail brille !", name: "DJ des Lumières",
    lines: [
      { t: "Le Dancing brille de mille feux et les poissons se déhanchent ! 🐠💃 Et si une lampe grille, la fête continue, grâce à ta Pieuvre.", mood: "proud" },
      "Aujourd'hui, tu as découvert les <b>circuits en série</b> (un seul chemin : les ampoules brillent moins, et elles s'éteignent toutes ensemble) et les <b>circuits en dérivation</b> (plusieurs chemins : elles brillent plus, et chacune marche de son côté).",
      { t: "La Zone 1 est presque terminée ! Bientôt, de nouveaux chemins à explorer au Carrefour de Corail. Rendez-vous sur la carte !", mood: "happy" }
    ]
  }
}});
