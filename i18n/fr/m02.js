/* Mission 2 · Première lumière — français */
Quest.i18n.add("fr", { m02: {
  pageTitle: "Première lumière · Mission 2",
  art: { dark: "Le phare éteint", lit: "Le phare qui brille", bonk: "BONG !" },
  hook: [
    { t: "Sacrés calamars, Capitaine ! Tu es venu·e !", mood: "wow" },
    "Cette nuit, une énorme tempête a tourbillonné dans <b>Voltopia</b>, ma ville du récif, et a emmêlé tous les fils au fond de la mer.",
    { t: "Maintenant le Phare est éteint, et les poissons de nuit foncent dans les rochers. <i>Bong. Bong. Bong.</i>", mood: "oops" },
    "J'ai huit bras, mais il me faut un cerveau malin. Tu m'aides à rallumer la lumière ?"
  ],
  loop: {
    label: "Le grand secret", h2: "L'électricité a besoin d'une boucle",
    hint: "Touche le morceau cassé pour fermer la boucle !", found: "Tu as trouvé le grand secret ! ★",
    battery: "PILE", gap: "TROU !", gapAria: "Morceau de fil cassé. Touche pour fermer la boucle.",
    intro: [
      "Voici le plus grand secret de l'électricité : elle ne bouge que si elle peut faire <b>tout le tour</b>, sortir de la pile et y revenir.",
      "Une boucle complète comme ça s'appelle un <b>circuit</b> : un chemin fermé que l'électricité peut parcourir. Ça ressemble à « cercle », non ?",
      { t: "Mais regarde, la tempête a cassé un morceau ! Touche le bout cassé pour fermer la boucle.", mood: "think" }
    ],
    learned: [
      { t: "WAOUH ! Tu as vu ? La boucle est fermée, alors <i>tous</i> les petits points bleus se sont mis à bouger en même temps !", mood: "wow" },
      "Ces points, ce sont des <b>électrons</b> : des minuscules morceaux d'électricité, bien trop petits pour être vus. La pile les pousse dehors, à travers l'ampoule, puis ils rentrent à la maison.",
      { t: "Maintenant, touche encore le morceau pour ouvrir le trou. Regarde bien : les points s'arrêtent-ils <i>seulement près du trou</i>, ou <i>partout</i> ?", mood: "think" }
    ],
    again: { t: "Boucle fermée, lumière allumée ! Et ça tourne, et ça tourne.", mood: "happy" },
    stopped: { t: "Ils se sont arrêtés <b>partout</b> ! Un seul petit trou, n'importe où, arrête toute la boucle. C'est ça, le grand secret !", mood: "proud" }
  },
  parts: {
    label: "L'équipe Énergie", h2: "Quatre pièces, une équipe",
    intro: "Chaque circuit a besoin d'une équipe. Touche chaque carte pour rencontrer l'<b>équipe Énergie</b>. Elles ressemblent aux pièces vertes de ton kit !",
    flipAll: "Retourne les 4 cartes", flipped: "{n} cartes retournées sur 4", done: "Toute l'équipe est là ! ★", tap: "touche pour retourner",
    allMet: { t: "Tu connais toute l'équipe Énergie ! La pile pousse, les fils transportent, l'ampoule brille et l'interrupteur décide. Au travail !", mood: "proud" },
    cards: {
      battery: { name: "Pile", nick: "La Pousseuse", back: "Une <b>pile</b> est une petite boîte d'énergie stockée qui <b>pousse</b> l'électricité tout autour de la boucle. Elle a deux bouts : <b>+</b> (plus) et <b>−</b> (moins). L'électricité sort par un bout et doit revenir par l'autre." },
      wire: { name: "Fil", nick: "La Route", back: "Un <b>fil</b> est une route pour l'électricité. À l'intérieur, il y a du métal, où l'électricité adore voyager. La gaine en plastique autour est comme une barrière qui la garde sur la route." },
      bulb: { name: "Ampoule", nick: "La Lumière", back: "Dans une <b>ampoule</b>, il y a un <b>filament</b> : un fil de métal plus fin qu'un cheveu. Quand l'électricité se faufile dedans, il devient si chaud qu'il <b>brille</b> !" },
      switch: { name: "Interrupteur", nick: "Le Pont-levis", back: "Un <b>interrupteur</b> est un pont-levis pour l'électricité. <b>Fermé</b> (manette en bas) : la route est complète, lumière ALLUMÉE. <b>Ouvert</b> (manette en haut) : il y a un trou, lumière ÉTEINTE. Malin, non ?" }
    }
  },
  play: {
    l1name: "Répare la bêtise de Pulpo", l2name: "Construis-le toi-même",
    l1intro: [
      { t: "J'ai essayé de réparer la lampe du phare tout seul. J'ai accroché des fils partout, l'interrupteur est fermé... et c'est toujours noir !", mood: "oops" },
      { t: "Tu trouves mon erreur ? Souviens-toi du grand secret : l'électricité a besoin d'une <b>boucle complète</b> jusqu'à la pile.", mood: "think" }
    ],
    l2intro: { t: "Niveau 2 : cette fois, pas d'aide ! Construis tout le circuit, pour que l'<b>interrupteur</b> puisse allumer <i>et</i> éteindre la lumière.", mood: "happy" },
    l1win: { t: "LA VOILÀ ! Un seul fil manquant, et toute la boucle était cassée. Tu es doué·e, Capitaine ! Prêt·e pour le niveau 2 ?", mood: "proud" },
    l2win: { t: "Tu as construit un circuit complet tout·e seul·e ! Pile → interrupteur → ampoule → retour à la pile. Essaie de basculer l'interrupteur : éteint, allumé, éteint, allumé !", mood: "proud" },
    noswitch: { t: "Ça brille ! Mais attends : mon pont-levis ne fait pas partie de la boucle, alors il ne peut pas éteindre la lumière. Tu peux mettre l'interrupteur dans la boucle ?", mood: "think" },
    closeit: { t: "Tout est branché... mais le pont-levis est levé ! Touche la manette de l'interrupteur pour le <b>fermer</b>.", mood: "think" },
    bypass: { t: "Hmm, l'électricité a trouvé un raccourci <i>autour</i> de l'ampoule, alors l'ampoule ne reçoit rien. Chaque fil doit aller vers une pièce <i>différente</i>.", mood: "think" },
    wire: { t: "Fil {n} accroché ! Continue. Suis la boucle : <b>+</b> → interrupteur → ampoule → <b>−</b>.", mood: "happy" },
    lost: { t: "Plein de fils, mais la boucle n'est pas complète. Suis-la avec ton doigt, en partant de la borne rouge <b>+</b>.", mood: "think" },
    hint1: { t: "Suis la boucle avec ton doigt : pars de la borne rouge <b>+</b>, passe par l'interrupteur, puis l'ampoule... est-ce que le chemin revient jusqu'à la borne noire <b>−</b> ?", mood: "think" },
    hint2: { t: "Trois fils font la boucle : <b>+</b> → interrupteur, interrupteur → ampoule, ampoule → <b>−</b>. Ensuite, ferme l'interrupteur !", mood: "think" }
  },
  build: {
    intro: "Maintenant, on le fait POUR DE VRAI avec ton kit. Coche chaque étape quand tu l'as faite.",
    steps: [
      "Trouve l'équipe : le <b>support de pile</b>, l'<b>interrupteur</b>, le <b>support d'ampoule</b>, une <b>ampoule 2,5 V</b> et <b>3 fils</b>.",
      "Mets une pile AA dans le support. La bosse <b>+</b> de la pile va du côté <b>+</b>. (Demande à un adulte si c'est dur.)",
      "Visse doucement l'ampoule 2,5 V dans son support. Pas trop fort !",
      "Lève la manette de l'interrupteur <b>VERS LE HAUT</b> : l'interrupteur est ouvert (le pont-levis est levé).",
      "Fil 1 : borne <span class=\"red-dot\"></span> rouge (+) de la pile → une borne de l'interrupteur. Dévisse un peu la borne, glisse le fil, puis revisse bien.",
      "Fil 2 : l'autre borne de l'interrupteur → une borne du support d'ampoule.",
      "Fil 3 : l'autre borne de l'ampoule → borne <span class=\"black-dot\"></span> noire (−) de la pile. La boucle est prête !",
      "Abaisse la manette de l'interrupteur <b>VERS LE BAS</b>... et dis « Que la lumière soit ! » 💡"
    ],
    picture: "Ton circuit doit ressembler à ça", path: "+ → interrupteur → ampoule → −",
    done: { t: "Ça brille ?! Tu viens de construire un <b>vrai</b> circuit de tes propres mains. (Ça fait six mains de moins que moi, et tu as réussi quand même !)", mood: "proud" }
  },
  mystery: {
    h2: "L'ampoule qui branle",
    intro: "C'est l'heure du mystère ! D'abord, fais une <b>prédiction</b> : une supposition intelligente sur ce qui va se passer. Ensuite, on vérifie.",
    q: "Ta lumière est ALLUMÉE. Pulpo arrive en douce et dévisse l'ampoule <i>juste un petit peu</i>, jusqu'à ce qu'elle branle. Que va-t-il se passer ?",
    opts: { bright: "Elle brille encore plus fort", off: "Elle s'éteint", blue: "Elle devient bleue" },
    test: "Maintenant, <b>vérifie</b> : dévisse un peu ta vraie ampoule, ou touche le bouton pour regarder Pulpo le faire.",
    answer: "🌑 <b>Elle s'éteint !</b> Dans le support, le bas de l'ampoule doit toucher une petite languette de métal. Quand l'ampoule branle, elle ne touche plus, et ça fait un tout petit <b>trou</b> dans la boucle. Pas de boucle, pas de lumière, même si tous les fils sont encore accrochés !",
    fact: "🐌 <b>Incroyable mais vrai :</b> les électrons avancent dans un fil <i>plus lentement qu'un escargot</i> ! Mais le fil en est déjà plein, comme un tuyau rempli de billes. Pousse une bille d'un côté, et une autre sort tout de suite de l'autre côté. C'est pour ça que la lumière s'allume à l'instant où tu fermes l'interrupteur.",
    star: "Quand tu fermes la porte du frigo, la lumière à l'intérieur s'éteint. Il y a un interrupteur caché quelque part. Où crois-tu qu'il est, et comment pourrais-tu vérifier sans grimper dedans ?"
  },
  draw: {
    h2: "Dessine ton circuit Première lumière",
    intro: [
      "Tous les grands inventeurs dessinent leurs idées. Dessine <b>ton</b> circuit : la pile, l'interrupteur, l'ampoule et les fils.",
      { t: "Utilise les tampons si tu veux, et ajoute des <b>flèches</b> pour montrer le chemin de l'électricité autour de la boucle.", mood: "think" }
    ],
    check: ["🔋 la pile avec + et −", "🎚️ l'interrupteur", "💡 l'ampoule", "〰️ des fils qui font une boucle complète", "➡️ des flèches qui montrent le chemin"],
    nice: { t: "Oh, j'adore ! N'oublie pas les flèches qui montrent dans quel sens voyage l'électricité. Enregistre ton dessin quand tu as fini !", mood: "proud" },
    file: "circuit-premiere-lumiere.png"
  },
  badge: {
    h1: "Le Phare brille à nouveau !", name: "Gardien du Phare",
    lines: [
      { t: "Tu as réussi, Capitaine ! Le Phare brille et les poissons de nuit y voient de nouveau. Fini les « bong » !", mood: "proud" },
      "Tu as gagné le badge <b>Gardien du Phare</b>. Aujourd'hui, tu as appris que l'électricité ne circule que dans une <b>boucle fermée</b>, appelée <b>circuit</b>, et qu'un <b>interrupteur</b> ouvre et ferme cette boucle.",
      { t: "Prochaine mission : je t'apprends mon <b>code secret</b> pour dessiner les circuits super vite. Rendez-vous sur la carte !", mood: "happy" }
    ]
  }
}});
