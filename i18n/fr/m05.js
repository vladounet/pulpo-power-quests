/* Mission 5 · La chenille ou les tentacules — français */
Quest.i18n.add("fr", { m05: {
  pageTitle: "La chenille ou les tentacules · Mission 5",
  hook: [
    { t: "Capitaine ! Ce soir, c'est la grande fête de la <b>Salle de Bal du Corail</b>, et il lui faut <b>deux</b> lampes, une de chaque côté de la piste de danse !", mood: "wow" },
    "Le truc, c'est qu'il existe deux façons différentes de brancher deux ampoules sur une pile.",
    { t: "La <b>Chenille</b> : toutes en file, l'une après l'autre. Ou les <b>Tentacules</b> : chaque ampoule a son propre bras jusqu'à la pile.", mood: "think" },
    "Elles se ressemblent beaucoup... mais elles se comportent <i>très</i> différemment. Découvrons laquelle est la meilleure pour la fête !"
  ],
  compare: {
    label: "Deux façons", h2: "La chenille ou les tentacules",
    series: "🐛 La Chenille", parallel: "🐙 Les Tentacules",
    seriesNote: "Un seul chemin qui passe par les deux ampoules.", parallelNote: "Chaque ampoule a son propre chemin.",
    intro: [
      "Voici les deux circuits, déjà construits. Regarde les ampoules. Tu remarques une différence dans leur <b>luminosité</b> ?",
      { t: "Maintenant, fais le scientifique : <b>dévisse une ampoule</b> dans chaque circuit (touche le verre) et regarde ce qui arrive à l'<i>autre</i> ampoule.", mood: "think" }
    ],
    seriesOff: { t: "Oh ! Dans la Chenille, quand une ampoule s'éteint, les <b>deux</b> s'éteignent ! Il n'y a qu'un seul chemin, alors un seul trou arrête tout.", mood: "wow" },
    parallelOff: { t: "Dans les Tentacules, l'autre ampoule continue de briller ! Elle a son <b>propre</b> chemin jusqu'à la pile.", mood: "wow" },
    done: [
      { t: "Tu as découvert les deux secrets !", mood: "proud" },
      "La <b>Chenille</b> (les scientifiques disent un <b>circuit en série</b>) : un seul chemin. Les ampoules se partagent la poussée de la pile, alors elles sont <b>moins lumineuses</b>. Un trou, et tout s'éteint.",
      "Les <b>Tentacules</b> (les scientifiques disent un <b>circuit en parallèle</b>) : plusieurs chemins. Chaque ampoule reçoit toute la poussée, alors elles <b>brillent fort</b>. Si une s'éteint, les autres continuent."
    ],
    progress: "Dévisse une ampoule dans chaque circuit"
  },
  play: {
    l1name: "Construis une Chenille", l2name: "Construis des Tentacules",
    l1intro: { t: "À toi ! Construis une <b>Chenille</b> : pile → ampoule → ampoule → retour à la pile. Un seul chemin !", mood: "happy" },
    l2intro: { t: "Maintenant, construis des <b>Tentacules</b> : chaque ampoule a ses propres fils jusqu'à la pile. Astuce : une borne peut tenir plusieurs fils !", mood: "happy" },
    l1win: { t: "Une Chenille parfaite ! Tu vois, les deux ampoules sont un peu faibles ? Elles se partagent la poussée. Essaie d'en dévisser une !", mood: "proud" },
    l2win: { t: "Des Tentacules ! Les deux ampoules brillent à fond. Dévisses-en une : l'autre continue. C'est ce qu'il faut pour la fête !", mood: "proud" },
    wrongParallel: { t: "Les deux ampoules brillent fort : ça, ce sont les <b>Tentacules</b> ! Pour ce niveau, il faut la Chenille : un seul chemin qui passe par les deux ampoules.", mood: "think" },
    wrongSeries: { t: "Elles brillent, mais faiblement : ça, c'est une <b>Chenille</b>. Pour les Tentacules, donne à chaque ampoule ses <i>propres</i> fils vers les bornes <b>+</b> et <b>−</b>.", mood: "think" },
    oneBulb: { t: "Une ampoule brille, mais l'autre n'est pas encore dans la boucle. Il faut que les <b>deux</b> marchent !", mood: "think" },
    hint1: { t: "Trois fils : <b>+</b> → première ampoule, première ampoule → deuxième ampoule, deuxième ampoule → <b>−</b>.", mood: "think" },
    hint2: { t: "Quatre fils : <b>+</b> → ampoule 1, <b>+</b> → ampoule 2, ampoule 1 → <b>−</b>, ampoule 2 → <b>−</b>. Deux fils peuvent partager une borne !", mood: "think" }
  },
  build: {
    intro: "C'est l'heure de faire la fête pour de vrai ! Il te faut <b>deux</b> supports de pile accrochés ensemble, parce que deux ampoules ont besoin de plus de poussée.",
    steps: [
      "Accroche <b>deux supports de pile</b> ensemble (le + de l'un au − de l'autre) et mets une pile AA dans chacun.",
      "Visse une ampoule 2,5 V dans <b>deux supports d'ampoule</b>.",
      "Chenille : <b>+</b> de la pile → ampoule 1 → ampoule 2 → <b>−</b> de la pile. Regarde comme elles brillent.",
      "Dévisse un peu l'ampoule 1. Que se passe-t-il pour l'ampoule 2 ? Revisse-la.",
      "Tentacules : reconstruis pour que chaque ampoule ait ses deux fils à elle, un vers le <b>+</b> et un vers le <b>−</b> de la pile.",
      "Compare : plus ou moins lumineux que la Chenille ? Dévisse encore l'ampoule 1. Que se passe-t-il pour l'ampoule 2 ?"
    ],
    done: { t: "Les lumières de la fête sont prêtes ! Tu as construit les deux sortes de circuits de tes propres mains.", mood: "proud" }
  },
  mystery: {
    h2: "Le mystère de la maison",
    intro: "Un mystère sur <b>ta</b> maison ! Fais ta <b>prédiction</b>.",
    q: "À la maison, quand une lampe grille, toutes les autres restent allumées. Alors, comment ta maison est-elle câblée ?",
    opts: { series: "En Chenille (en série)", parallel: "En Tentacules (en parallèle)", magic: "Par magie" },
    test: "Repense à ce que tu as vu : dans quel circuit l'autre ampoule continuait-elle de briller ?",
    answer: "🐙 <b>En Tentacules (en parallèle) !</b> Chaque lampe et chaque prise de ta maison a son propre chemin. C'est pour ça que tu peux éteindre la lumière de la cuisine et que la télé continue de marcher.",
    fact: "🎄 <b>Histoire vraie :</b> autrefois, les guirlandes du sapin de Noël étaient câblées en Chenille. Quand <i>une seule</i> petite ampoule grillait, <i>toute</i> la guirlande s'éteignait, et il fallait tester chaque ampoule une par une pour trouver la coupable !",
    star: "Les ampoules en Tentacules brillent plus fort... mais il y a un piège : elles vident la pile <b>plus vite</b>, parce que chaque bras prend sa part d'électricité. Pour une lampe de poche pendant un long camping, laquelle choisirais-tu, et pourquoi ?"
  },
  draw: {
    h2: "Dessine les deux circuits",
    intro: [
      "Dessine la <b>Chenille</b> d'un côté et les <b>Tentacules</b> de l'autre. Utilise des images ou les symboles du code secret !",
      { t: "Bonus : dessine des flèches pour montrer le chemin de l'électricité dans chacun.", mood: "think" }
    ],
    check: ["🐛 une Chenille (série)", "🐙 des Tentacules (parallèle)", "💡 ampoules fortes ou faibles ?", "➡️ des flèches pour chaque chemin"],
    nice: { t: "Magnifique ! Tu pourrais l'expliquer à un adulte maintenant. Vraiment, essaie !", mood: "proud" },
    file: "chenille-ou-tentacules.png"
  },
  badge: {
    h1: "La Salle de Bal du Corail est allumée !", name: "Pro de la fête",
    lines: [
      { t: "La Salle de Bal brille et les poissons dansent ! 🐠💃 Et si une lampe grille, la fête continue, grâce à tes Tentacules.", mood: "proud" },
      "Aujourd'hui, tu as appris les <b>circuits en série</b> (un seul chemin : moins lumineux, et tout s'éteint ensemble) et les <b>circuits en parallèle</b> (plusieurs chemins : plus lumineux, et chaque ampoule marche toute seule).",
      { t: "La Zone 1 est presque finie ! Ensuite, de nouveaux chemins t'attendent au Carrefour de Corail. Rendez-vous sur la carte !", mood: "happy" }
    ]
  }
}});
