/* Mission 17 · Ding-dong ! — français */
Quest.i18n.add("fr", { m17: {
  pageTitle: "Ding-dong ! · Mission 17",
  art: { dark: "La maison du professeur Globule, avec un visiteur qui frappe à la porte", lit: "La maison du professeur Globule, avec une sonnette qui sonne", knock: "toc… toc…" },
  hook: [
    { t: "Capitaine, je te présente le <b>professeur Globule</b>. Il lit des livres toute la journée, le nez si plongé dans les pages qu'il n'entend plus rien du tout.", mood: "happy" },
    "Ses amis frappent à sa porte. Toc, toc… Rien. Ils frappent plus fort. TOC, TOC ! Toujours rien. Un de ses amis attend devant la porte depuis mardi !",
    { t: "Il lui faut une <b>sonnette</b>. Une sonnette qui fait du bruit. Avec une vraie cloche en métal qui fait DRING-DRING-DRING !", mood: "wow" },
    { t: "Mais comment l'électricité peut-elle <i>frapper</i> une cloche ? L'électricité n'a pas de bras ! Moi, j'en ai huit, mais je ne peux pas rester devant sa porte toute la journée. Regardons à l'intérieur d'une sonnette.", mood: "think" }
  ],
  inside: {
    label: "Dans la sonnette", h2: "La sonnette qui s'éteint toute seule",
    aria: "Une sonnette électrique ouverte : pile, bouton, électroaimant, bras en fer avec un marteau, ressort, vis de contact et timbre",
    intro: [
      "Voici une sonnette électrique, ouverte pour qu'on puisse voir ses secrets. Il y a une <b>bobine</b> de fil, un <b>bras</b> en fer avec un marteau, un ressort, et une petite <b>vis de contact</b>.",
      { t: "Touche le bouton, puis touche plusieurs fois <b>Étape suivante</b>. Observe très attentivement le bras et les fils jaunes !", mood: "think" }
    ],
    button: "BOUTON", magnet: "BOBINE", spring: "RESSORT", screw: "VIS DE CONTACT", arm: "BRAS EN FER",
    press: "👆 Appuyer sur le bouton", next: "Étape suivante ▸", fast: "⚡ À toute vitesse !",
    stepOf: "Étape {n} sur {m}",
    s1: { t: "Étape 1 : le bouton ferme la boucle. L'électricité traverse la bobine, et la bobine devient un <b>électroaimant</b> : un aimant qu'on allume et qu'on éteint avec l'électricité.", mood: "wow" },
    s2: { t: "Étape 2 : l'électroaimant attire le bras en fer. Le marteau bascule et frappe la cloche. DING !", mood: "wow" },
    s3: { t: "Étape 3 : mais regarde la vis de contact ! Le bras s'en est éloigné. Il y a un trou, alors la boucle est <b>coupée</b>. L'électroaimant s'éteint.", mood: "think" },
    s4: { t: "Étape 4 : plus rien n'attire le bras, alors le ressort le ramène en arrière. Il touche de nouveau la vis, la boucle se ferme, l'électroaimant se rallume… et tout recommence !", mood: "wow" },
    progress: "Passe les 4 étapes",
    progress2: "Maintenant, à toute vitesse !",
    running: { t: "Saperlipoulpe, écoute-la carillonner !", mood: "wow" },
    done: [
      { t: "Voilà le bruit DRRRRING : attirer, ding, couper, ressort, plein de fois par seconde, tout seul !", mood: "proud" },
      "L'astuce géniale, c'est la <b>vis de contact</b>. Chaque fois que le marteau frappe la cloche, le bras coupe lui-même son électricité. Comme ça, il ne peut pas rester coincé."
    ]
  },
  play: {
    l1name: "Fais sonner la sonnette", l2name: "Deux portes, une sonnette",
    helpButton: "Touche le bouton pour appuyer dessus. Il remonte tout seul.",
    button: "BOUTON", front: "PORTE D'ENTRÉE", back: "PORTE DE DERRIÈRE",
    l1intro: { t: "Construis une sonnette : la pile, le bouton et la sonnette, dans une seule boucle. Puis appuie sur le bouton !", mood: "happy" },
    l1win: { t: "DRING-DRING-DRING ! Aïe, mes oreilles sonnent aussi ! Ça marche !", mood: "wow" },
    l2intro: { t: "La maison du professeur Globule a <b>deux</b> portes, mais une seule sonnette. Branche-la pour que <b>chacun</b> des deux boutons la fasse sonner. Puis appuie sur l'un d'eux !", mood: "happy" },
    l2win: { t: "Porte d'entrée : DING ! Porte de derrière : DING ! Chaque bouton a son propre chemin jusqu'à la sonnette, comme les bras d'une Pieuvre. Plus personne n'attendra jusqu'à mardi !", mood: "proud" },
    pressIt: { t: "La boucle a l'air prête. Maintenant, touche le bouton pour appuyer dessus !", mood: "think" },
    onlyFront: { t: "Le bouton de la porte d'entrée fait sonner la sonnette. Mais essaie celui de derrière : rien ! Le bouton de la porte de derrière a besoin de son propre chemin, lui aussi.", mood: "think" },
    onlyBack: { t: "Le bouton de la porte de derrière fait sonner la sonnette. Mais essaie celui de l'entrée : rien ! Le bouton de la porte d'entrée a besoin de son propre chemin, lui aussi.", mood: "think" },
    always: { t: "La sonnette sonne sans que personne n'appuie sur un bouton ! L'électricité a trouvé un chemin qui contourne les boutons. Chaque chemin vers la sonnette doit passer par un bouton.", mood: "oops" },
    hint1: { t: "Le <b>+</b> de la pile → bouton → sonnette → le <b>−</b> de la pile. Puis touche le bouton.", mood: "think" },
    hint2: { t: "Place les deux boutons côte à côte, comme les bras d'une Pieuvre : le <b>+</b> de la pile vers la borne de gauche des <b>deux</b> boutons, la borne de droite des <b>deux</b> boutons vers la sonnette, et la sonnette vers le <b>−</b> de la pile.", mood: "think" }
  },
  build: {
    intro: "Faisons sonner la vraie sonnette ! Il te faut le module <b>sonnette électrique</b>, un interrupteur, 2 piles dans leurs supports et 3 fils.",
    steps: [
      "Mets 2 piles dans leurs supports et accroche les supports ensemble.",
      "Monte la boucle : <b>+</b> de la pile → interrupteur → sonnette → <b>−</b> de la pile.",
      "Ton interrupteur sert de bouton de sonnette : abaisse le levier pour sonner, puis relève-le. Ne la laisse pas sonner longtemps : elle est bruyante, et elle vide les piles.",
      "Observe bien la sonnette pendant qu'elle sonne. Vois-tu le bras qui tremble, et le petit trou qui s'ouvre et se ferme au niveau de la vis de contact ?",
      "Un seul clic, et pas de sonnerie ? Demande à un adulte de tourner un tout petit peu la vis de contact, jusqu'à ce que le bras la touche tout juste.",
      "Si ton kit contient le module <b>solénoïde</b> (une bobine avec une tige en fer à l'intérieur), branche-le à la place de la sonnette. Ferme l'interrupteur : l'électroaimant aspire la tige, clac !",
      "Quand tu as fini, ouvre l'interrupteur et sors les piles."
    ],
    done: { t: "Une vraie sonnette, construite par toi ! Le professeur Globule ne ratera plus jamais un visiteur.", mood: "proud" }
  },
  mystery: {
    h2: "Le mystère de la pile à l'envers",
    intro: "Fais ta <b>prédiction</b> !",
    q: "Pulpo enlève les piles et les remet <b>dans l'autre sens</b>. Maintenant, l'électricité traverse la bobine à l'envers. La sonnette sonne-t-elle encore ?",
    opts: { rings: "Oui, elle sonne encore", silent: "Non, elle reste muette", backwards: "Elle sonne à l'envers" },
    test: "Pense à ce qu'attire l'électroaimant. Un aimant attire-t-il le fer avec son bout nord, son bout sud, ou les deux ?",
    answer: "🔔 <b>Elle sonne encore !</b> Quand l'électricité circule à l'envers, le nord et le sud de l'électroaimant échangent leur place. Mais un aimant attire le fer avec <b>n'importe lequel</b> de ses bouts, alors le bras est attiré exactement pareil. Attirer, ding, couper, ressort !",
    fact: "🔔 <b>Histoire vraie :</b> le premier électroaimant a été fabriqué dans les années 1820. Quelques années plus tard, des inventeurs y ont ajouté un marteau et une cloche. Ainsi est née la sonnette électrique qui a sonné dans les écoles, les magasins et les casernes de pompiers pendant plus de cent ans.",
    star: "La sonnette marche parce qu'elle s'arrête sans cesse toute seule. S'arrêter fait partie de son travail ! Et <i>toi</i>, travailles-tu mieux quand tu fais de petites pauses ? Quand est-ce une bonne idée de s'arrêter un instant ?"
  },
  draw: {
    h2: "Dessine la sonnette, étape par étape",
    intro: [
      "Dessine une BD de la sonnette électrique en <b>4 cases</b> : on appuie sur le bouton, l'aimant attire le marteau, la boucle se coupe, le ressort le ramène.",
      { t: "Ajoute des flèches pour montrer dans quel sens bouge le bras. Et un énorme DING dans la case 2 !", mood: "think" }
    ],
    check: ["👆 le bouton", "🧲 l'électroaimant", "🔨 le marteau et la cloche", "🌀 le ressort", "➡️ des flèches"],
    nice: { t: "Une BD de sonnette ! Tu pourrais l'expliquer à toute une classe.", mood: "proud" },
    file: "ding-dong.png"
  },
  badge: {
    h1: "Le professeur Globule a entendu la sonnette !", name: "Star du ding-dong",
    lines: [
      { t: "DRING-DRING-DRING ! Le professeur Globule a ouvert la porte si vite qu'il s'est gonflé de surprise. Son ami de mardi a enfin eu droit à une tasse de thé. 🐡", mood: "proud" },
      "Aujourd'hui, tu as découvert comment marche une sonnette électrique : un <b>électroaimant</b> attire le marteau, le bras qui bouge coupe la boucle, et le ressort le ramène, encore et encore.",
      { t: "Prochaine étape : on va faire tourner un électroaimant, encore et encore. Prépare-toi à un vrai tourbillon ! Rendez-vous sur la carte.", mood: "happy" }
    ]
  }
}});
