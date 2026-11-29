/* Mission 2 · Que la lumière soit ! — français */
Quest.i18n.add("fr", { m02: {
  pageTitle: "Que la lumière soit ! · Mission 2",
  art: { dark: "Le phare éteint", lit: "Le phare qui brille", bonk: "BONG !" },
  hook: [
    { t: "Saperlipoulpe, Capitaine ! Te voilà enfin !", mood: "wow" },
    "Cette nuit, une tempête géante a tout chamboulé à <b>Voltopia</b>, ma ville du récif. Au fond de la mer, tous les fils sont emmêlés.",
    { t: "Le Phare s'est éteint, et les poissons de la nuit se cognent dans les rochers. <i>Bing. Bang. Bong.</i>", mood: "oops" },
    "J'ai huit bras, d'accord… mais il me faut une tête bien futée. Tu m'aides à rallumer la lumière ?"
  ],
  loop: {
    label: "Le grand secret", h2: "L'électricité tourne en boucle",
    hint: "Touche le morceau cassé pour fermer la boucle !", found: "Tu as percé le grand secret ! ★",
    battery: "PILE", gap: "COUPURE !", gapAria: "Morceau de fil cassé. Touche pour fermer la boucle.",
    intro: [
      "Voici le plus grand secret de l'électricité : elle ne se met en route que si elle peut faire <b>tout le tour</b>. Elle sort de la pile… et doit y revenir.",
      "Un chemin fermé comme ça, où l'électricité peut faire le tour, s'appelle un <b>circuit</b>. Circuit, comme « circuler » : l'électricité y circule !",
      { t: "Mais regarde : la tempête a cassé un morceau ! Touche le bout cassé pour refermer la boucle.", mood: "think" }
    ],
    learned: [
      { t: "WAOUH ! Tu as vu ? La boucle est fermée, et <i>tous</i> les petits points bleus se sont mis en marche en même temps !", mood: "wow" },
      "Ces points, ce sont des <b>électrons</b>, de minuscules grains d'électricité, bien trop petits pour être vus. La pile les pousse dehors, ils traversent l'ampoule, puis rentrent à la maison.",
      { t: "Maintenant, touche encore le morceau pour rouvrir la coupure. Ouvre l'œil : les points s'arrêtent-ils <i>juste à côté de la coupure</i>, ou <i>partout</i> ?", mood: "think" }
    ],
    again: { t: "Boucle fermée, lumière allumée ! Et ça tourne, et ça tourne…", mood: "happy" },
    stopped: { t: "Ils se sont arrêtés <b>partout</b> ! Une seule petite coupure, n'importe où, et toute la boucle s'arrête. Voilà le grand secret !", mood: "proud" }
  },
  parts: {
    label: "L'équipe de choc", h2: "Quatre pièces, une équipe",
    intro: "Pas de circuit sans équipe ! Touche chaque carte pour faire connaissance avec l'<b>équipe de choc</b>. Ce sont les mêmes que les pièces vertes de ton kit !",
    flipAll: "Retourne les 4 cartes", flipped: "Cartes retournées : {n} sur 4", done: "Toute l'équipe est là ! ★", tap: "touche pour retourner",
    allMet: { t: "Tu connais toute l'équipe de choc ! La pile pousse, les fils transportent, l'ampoule brille et l'interrupteur décide. Au travail !", mood: "proud" },
    cards: {
      battery: { name: "Pile", nick: "La Pousseuse", back: "Une <b>pile</b> est une petite réserve d'énergie qui <b>pousse</b> l'électricité tout le long de la boucle. Elle a deux bouts, appelés <b>bornes</b> : le <b>+</b> (plus) et le <b>−</b> (moins). L'électricité sort par une borne et doit revenir par l'autre." },
      wire: { name: "Fil", nick: "La Route", back: "Un <b>fil</b>, c'est une route pour l'électricité. Dedans, il y a du métal : l'électricité adore y voyager. Autour, la gaine en plastique fait comme une barrière pour qu'elle ne quitte pas la route." },
      bulb: { name: "Ampoule", nick: "La Lumineuse", back: "Dans une <b>ampoule</b>, il y a un <b>filament</b>, un fil de métal plus fin qu'un cheveu. Quand l'électricité s'y faufile, il chauffe tellement qu'il <b>brille</b> !" },
      switch: { name: "Interrupteur", nick: "Le Pont-levis", back: "Un <b>interrupteur</b>, c'est un pont-levis pour l'électricité. <b>Fermé</b> (levier en bas) : la route est complète, la lumière s'ALLUME. <b>Ouvert</b> (levier en haut) : la route est coupée, la lumière s'ÉTEINT. Malin, non ?" }
    }
  },
  play: {
    l1name: "Répare la boulette de Pulpo", l2name: "À toi de construire",
    l1intro: [
      { t: "J'ai voulu réparer la lampe du phare sans aide. J'ai accroché des fils partout, l'interrupteur est fermé… et il fait toujours noir !", mood: "oops" },
      { t: "Tu trouves ma boulette ? Rappelle-toi le grand secret : l'électricité a besoin d'une <b>boucle complète</b> qui revient à la pile.", mood: "think" }
    ],
    l2intro: { t: "Niveau 2 : cette fois, je ne t'aide pas ! Construis tout le circuit, pour que l'<b>interrupteur</b> puisse allumer <i>et</i> éteindre la lumière.", mood: "happy" },
    l1win: { t: "LA VOILÀ ! Il manquait un seul fil, et toute la boucle était coupée. Tu as ça dans le sang, Capitaine ! On passe au niveau 2 ?", mood: "proud" },
    l2win: { t: "Un circuit complet, construit sans aide ! Pile → interrupteur → ampoule → retour à la pile. Joue avec l'interrupteur : éteint, allumé, éteint, allumé !", mood: "proud" },
    noswitch: { t: "Ça brille ! Mais attends : mon pont-levis est resté en dehors de la boucle, il ne peut donc pas éteindre la lumière. Tu peux placer l'interrupteur dans la boucle ?", mood: "think" },
    closeit: { t: "Tout est branché… mais le pont-levis est levé ! Touche le levier pour <b>fermer</b> l'interrupteur.", mood: "think" },
    bypass: { t: "Hum… l'électricité a pris un raccourci qui <i>contourne</i> l'ampoule. Résultat : l'ampoule ne reçoit rien. Chaque fil doit aller vers une pièce <i>différente</i>.", mood: "think" },
    wire: { t: "Fil {n} accroché ! Continue. Suis la boucle : <b>+</b> → interrupteur → ampoule → <b>−</b>.", mood: "happy" },
    lost: { t: "Ça en fait, des fils ! Mais la boucle n'est pas complète. Suis-la du doigt, en partant de la borne rouge <b>+</b>.", mood: "think" },
    hint1: { t: "Suis la boucle du doigt : pars de la borne rouge <b>+</b>, passe par l'interrupteur, puis par l'ampoule… Est-ce que tu reviens bien à la borne noire <b>−</b> ?", mood: "think" },
    hint2: { t: "Il faut trois fils : <b>+</b> → interrupteur, interrupteur → ampoule, ampoule → <b>−</b>. Ensuite, ferme l'interrupteur !", mood: "think" }
  },
  build: {
    intro: "Et maintenant, POUR DE VRAI, avec ton kit ! Coche chaque étape une fois qu'elle est faite.",
    steps: [
      "Rassemble l'équipe : le <b>support de pile</b>, l'<b>interrupteur</b>, le <b>support d'ampoule</b>, une <b>ampoule 2,5 V</b> et <b>3 fils</b>.",
      "Mets une pile AA dans le support. Le petit bout bombé <b>+</b> de la pile va du côté <b>+</b>. (Si ça coince, demande à un adulte.)",
      "Visse doucement l'ampoule 2,5 V dans son support. Sans forcer !",
      "Relève le levier de l'interrupteur <b>VERS LE HAUT</b> : l'interrupteur est ouvert (le pont-levis est levé).",
      "Fil 1 : borne <span class=\"red-dot\"></span> rouge (+) de la pile → une borne de l'interrupteur. Dévisse un peu la borne, glisse le bout du fil dessous, puis revisse bien.",
      "Fil 2 : l'autre borne de l'interrupteur → une borne du support d'ampoule.",
      "Fil 3 : l'autre borne de l'ampoule → borne <span class=\"black-dot\"></span> noire (−) de la pile. La boucle est prête !",
      "Abaisse le levier de l'interrupteur <b>VERS LE BAS</b>… et lance : « Que la lumière soit ! » 💡"
    ],
    picture: "Ton circuit doit ressembler à ça", path: "+ → interrupteur → ampoule → −",
    done: { t: "Ça brille ?! Tu viens de construire un <b>vrai</b> circuit, de tes propres mains. Avec seulement deux mains, contre huit bras pour moi : chapeau !", mood: "proud" }
  },
  mystery: {
    h2: "L'ampoule qui se dévisse",
    intro: "Place au mystère ! D'abord, fais une <b>prédiction</b> : tu imagines ce qui va se passer, en réfléchissant bien. Ensuite, on vérifie.",
    q: "Ta lumière est ALLUMÉE. En douce, Pulpo dévisse l'ampoule <i>juste un petit peu</i>, jusqu'à ce qu'elle ait du jeu. Que va-t-il se passer ?",
    opts: { bright: "Elle brille encore plus fort", off: "Elle s'éteint", blue: "Elle devient bleue" },
    test: "À toi de <b>vérifier</b> : dévisse un peu ta vraie ampoule, ou touche le bouton pour regarder Pulpo faire.",
    answer: "🌑 <b>Elle s'éteint !</b> Dans le support, le culot de l'ampoule doit toucher une petite languette de métal. Quand l'ampoule a du jeu, elle ne la touche plus : ça fait une toute petite <b>coupure</b> dans la boucle. Pas de boucle, pas de lumière… même si tous les fils sont toujours accrochés !",
    fact: "🐌 <b>Incroyable mais vrai :</b> dans un fil, les électrons avancent <i>moins vite qu'un escargot</i> ! Mais le fil en est déjà rempli, comme un tuyau plein de billes. Pousse une bille à un bout, et une autre sort aussitôt à l'autre bout. Voilà pourquoi la lumière s'allume dès que tu fermes l'interrupteur.",
    star: "Quand tu fermes la porte du frigo, la lumière à l'intérieur s'éteint. Un interrupteur se cache donc quelque part. Où, à ton avis ? Et comment le vérifier sans grimper dans le frigo ?"
  },
  draw: {
    h2: "Dessine ton circuit du phare",
    intro: [
      "Tous les grands inventeurs dessinent leurs idées. À toi de dessiner <b>ton</b> circuit : la pile, l'interrupteur, l'ampoule et les fils.",
      { t: "Prends les tampons si tu veux, et ajoute des <b>flèches</b> pour montrer le trajet de l'électricité dans la boucle.", mood: "think" }
    ],
    check: ["🔋 la pile avec son + et son −", "🎚️ l'interrupteur", "💡 l'ampoule", "〰️ des fils qui forment une boucle complète", "➡️ des flèches qui montrent le trajet"],
    nice: { t: "Oh, j'adore ! N'oublie pas les flèches qui montrent dans quel sens circule l'électricité. Enregistre ton dessin quand tu as fini !", mood: "proud" },
    file: "circuit-du-phare.png"
  },
  badge: {
    h1: "Le Phare brille de nouveau !", name: "Allume-Phare",
    lines: [
      { t: "Bravo, Capitaine ! Le Phare brille, et les poissons de la nuit y voient clair. Fini, les « bong » !", mood: "proud" },
      "Tu as gagné le badge <b>Allume-Phare</b>. Aujourd'hui, tu as appris que l'électricité ne circule que dans une <b>boucle fermée</b>, qu'on appelle un <b>circuit</b>, et qu'un <b>interrupteur</b> sert à ouvrir ou fermer cette boucle.",
      { t: "Prochaine mission : je te dévoile mon <b>code secret</b> pour dessiner les circuits en un éclair. Rendez-vous sur la carte !", mood: "happy" }
    ]
  }
}});
