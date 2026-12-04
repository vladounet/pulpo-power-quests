/* Boss final · Rallume Voltopia ! — français */
Quest.i18n.add("fr", { b4: {
  pageTitle: "Boss final : rallume Voltopia ! · Zone 4",
  label: "Boss final",
  art: { dark: "Voltopia la nuit : la ville clignote, et le Port des Abysses est encore dans le noir sous un nuage d'orage", lit: "Tout Voltopia qui brille, avec un feu d'artifice" },
  hook: [
    { t: "Capitaine… regarde Voltopia. Le phare, le carrefour, le coffre au trésor : toutes les lumières que tu as rallumées brillent de nouveau !", mood: "wow" },
    { t: "Mais un quartier est encore plongé dans le noir complet : le <b>Port des Abysses</b>, tout au fond des Abysses Aimantés. Et la tempête revient ce soir !", mood: "oops" },
    "Tu vois comme la ville clignote ? Si le port reste dans le noir, la tempête pourrait <b>tout</b> éteindre de nouveau. Chaque bâtiment que tu as rallumé est en danger.",
    { t: "Voici le <b>boss final</b>. Pas d'aide étape par étape. Il te faudra tout : les boucles, les interrupteurs, la Pieuvre, les LED, les aimants et les moteurs.", mood: "think" },
    { t: "Aujourd'hui, tu n'es plus seulement Capitaine. Tu passes à l'<b>invention</b> : tu vas construire une machine que personne n'a jamais construite. On y va ?", mood: "happy" }
  ],
  toolbox: {
    label: "Ta boîte à outils", h2: "Tout ce que tu as appris",
    intro: "Avant le grand montage, ouvrons ta boîte à outils. Chaque carte est une zone de Voltopia. Touche-les toutes pour te rappeler tout ce que tu sais faire !",
    tap: "touche pour ouvrir",
    flipped: "Zones retrouvées : {n} / 4",
    done: "Boîte à outils pleine ! 🧰",
    allMet: { t: "Saperlipoulpe, regarde-moi tout ça ! Huit bras, et je ne pourrais même pas porter tout ce que tu sais.", mood: "proud" },
    cards: {
      z1: { icon: "⚡", name: "La Lagune des Étincelles", nick: "Zone 1",
            back: "Une baguette frottée porte des charges <b>statiques</b>. L'électricité ne circule que dans une <b>boucle fermée</b>. Les <b>symboles</b> des circuits sont notre code secret. Les <b>conducteurs</b> laissent passer l'électricité ; les <b>isolants</b> la bloquent." },
      z2: { icon: "🪸", name: "Le Carrefour de Corail", nick: "Zone 2",
            back: "La Chenille partage la poussée ; la <b>Pieuvre</b> donne à chaque pièce son propre chemin. Un va-et-vient choisit une voie. Une LED est une porte à sens unique. Un interrupteur magnétique garde le trésor. Même les citrons peuvent devenir des piles !" },
      z3: { icon: "📏", name: "La Fosse des Mesures", nick: "Zone 3",
            back: "Un <b>voltmètre</b> mesure la poussée, un <b>ampèremètre</b> mesure le courant. Un variateur rend le toboggan plus étroit, alors il passe moins de courant. Un <b>panneau solaire</b> transforme la lumière en électricité." },
      z4: { icon: "🧲", name: "Les Abysses Aimantés", nick: "Zone 4",
            back: "Les aimants ont un pôle nord et un pôle sud. L'électricité dans une bobine fabrique un aimant : c'est comme ça que marchent les sonnettes et les moteurs. Échange les fils, et un moteur tourne dans l'autre sens. Tourne un moteur à la main, et il fabrique de l'électricité !" }
    }
  },
  brief: {
    label: "Ordre de mission", h2: "Ce dont le Port des Abysses a besoin",
    intro: "Voici la liste du capitaine du port. Chaque objectif utilise quelque chose de ta boîte à outils. C'est toi qui choisis comment tout brancher !",
    goals: [
      { icon: "💡", t: "La <b>lampe du port</b> brille à pleine puissance.", hint: "La chenille contre la pieuvre : en Chenille, la lampe doit partager la poussée, alors elle brille faiblement." },
      { icon: "🌀", t: "Le <b>ventilateur</b> tourne dans le bon sens, pour chasser les nuages de boue de la tempête hors du port.", hint: "Ça tourne ! : un moteur tourne dans l'autre sens quand l'électricité le traverse dans l'autre sens." },
      { icon: "🔴", t: "L'<b>enseigne LED</b> brille, pour que les bateaux trouvent le port.", hint: "La porte à sens unique : le côté <b>+</b> de la LED doit être tourné vers le <b>+</b> de la pile." },
      { icon: "🚨", t: "L'<b>alarme de nuit</b> ne sonne que quand le portail s'ouvre et que son aimant arrive devant le détecteur du portail.", hint: "Alerte au coffre ! : l'interrupteur magnétique et le buzzer vont sur le même chemin." },
      { icon: "🌙", t: "<b>Un seul</b> interrupteur général éteint tout le port.", hint: "Le feu de Voltopia : place l'interrupteur général là où passent tous les chemins." },
      { icon: "🚫", t: "Aucun court-circuit !", hint: "Le serment de sécurité : on ne relie jamais le + directement au −." }
    ],
    stars: "Tu commences avec ⭐⭐⭐. Chaque indice te coûte une étoile, mais tu gardes toujours au moins ⭐."
  },
  play: {
    label: "Boss final",
    goalsTitle: "La liste du port", hint: "💡 Indice (−1 ⭐)",
    intro: { t: "Voici le port : une pile, un interrupteur général, un détecteur de portail, une alarme, une lampe, un ventilateur et une enseigne LED. La liste passe au vert au fur et à mesure. À toi de jouer, génie !", mood: "happy" },
    helpMagnet: "Touche l'aimant pour ouvrir ou fermer le portail.",
    hints: [
      { t: "Commence par le chemin principal : <b>+</b> de la pile → interrupteur général. Tout le reste part de l'<b>autre</b> borne de l'interrupteur général.", mood: "think" },
      { t: "La Pieuvre ! Donne à la lampe, au ventilateur et à l'enseigne LED <b>chacun</b> son propre fil depuis l'interrupteur général, et son propre fil de retour vers le <b>−</b> de la pile. Bornes rouges du côté de l'interrupteur général.", mood: "think" },
      { t: "L'alarme, c'est un bras de plus : interrupteur général → détecteur du portail → alarme → <b>−</b> de la pile. Puis ferme l'interrupteur général !", mood: "think" }
    ],
    closeit: { t: "Tout est branché… mais le port dort encore ! Touche l'<b>interrupteur général</b> pour le fermer.", mood: "think" },
    noMain: { t: "Quelque chose marche même avec l'interrupteur général ouvert ! La nuit, le port doit s'éteindre <b>complètement</b>. Chaque chemin doit passer par l'interrupteur général.", mood: "think" },
    backwards: { t: "Le ventilateur tourne à l'envers ! Il aspire les nuages de boue <b>dans</b> le port. Beurk ! Échange les deux fils du ventilateur.", mood: "oops" },
    ledBack: { t: "L'enseigne LED reste éteinte : sa porte à sens unique est tournée dans le mauvais sens. Inverse ses fils !", mood: "think" },
    dim: { t: "La lampe brille, mais tout faiblement, comme un ver luisant à moitié endormi. Partagerait-elle la poussée dans une Chenille ? Donne-lui son <b>propre</b> bras.", mood: "think" },
    alarmAlways: { t: "BZZZ ! L'alarme sonne, alors que le portail est fermé ! Le détecteur du portail doit être sur le <b>même</b> chemin que l'alarme.", mood: "oops" },
    win: [
      { t: "La lampe brille ! Le ventilateur souffle ! L'enseigne s'allume ! LE PORT DES ABYSSES EST RALLUMÉ ! 🌟", mood: "proud" },
      "Tu as utilisé la Pieuvre pour que tout reçoive toute la poussée, une porte à sens unique dans le bon sens, un moteur qui tourne dans le bon sens, et un détecteur à aimant sur son propre bras. Ça, c'est de la vraie invention !"
    ],
    test: "Teste l'alarme de nuit : touche l'aimant pour ouvrir le portail. Puis ouvre l'interrupteur général, et regarde tout le port s'endormir.",
    main: "INTERRUPTEUR GÉNÉRAL", sensor: "DÉTECTEUR DU PORTAIL", alarm: "ALARME", lamp: "LAMPE", fan: "VENTILATEUR", sign: "ENSEIGNE"
  },
  invent: {
    label: "Avec le vrai kit", h2: "Choisis ton invention",
    intro: "Maintenant, c'est à ton tour d'inventer quelque chose de réel avec ton kit. Choisis l'une de ces trois inventions, ou sers-t'en comme point de départ pour ta propre idée !",
    opts: {
      car: {
        name: "La voiture aimantée", tag: "🅴 voiture aimantée · ou n'importe quelle petite voiture",
        what: "Une voiture qui avance sans qu'on la touche, poussée par la force invisible d'un aimant. Et avec des phares !",
        needs: ["la petite voiture aimantée (ou une petite voiture avec un petit aimant scotché dessus)", "l'aimant droit", "un support de pile, un interrupteur, une LED et 3 fils (pour les phares)"],
        note: "🅴 La voiture aimantée est seulement dans la liste des pièces EUDAX. Pas de voiture aimantée ? Scotche un des petits aimants sur n'importe quelle petite voiture. Garde les aimants loin des téléphones, des cartes et des petits frères et sœurs.",
        steps: [
          "Pose la voiture sur une table ou un sol bien lisse.",
          "Tiens l'aimant droit tout près de l'arrière de la voiture, sans la toucher. La voiture s'enfuit-elle, ou se rapproche-t-elle ? Retourne l'aimant pour trouver le bout qui <b>repousse</b>.",
          "Fais un slalom autour de deux gobelets, rien qu'avec la poussée invisible !",
          "Les phares : scotche le support de pile sur la voiture, et branche le <b>+</b> de la pile → interrupteur → LED (la grande patte en premier) → <b>−</b> de la pile.",
          "Ferme l'interrupteur, éteins la lumière de la pièce, et pilote ta voiture lumineuse dans le noir !"
        ],
        say: { t: "Oh, une voiture poussée par rien du tout ! Un nord repousse un nord, tu te souviens ?", mood: "wow" },
        done: { t: "Vroum ! Poussée par la force invisible d'un aimant, éclairée par ton propre circuit. Une conduite de génie !", mood: "proud" }
      },
      trolley: {
        name: "Le chariot à vent", tag: "🅴 châssis de voiture · ou une voiture en carton",
        what: "Un petit chariot poussé par sa propre hélice, comme un ventilateur sur roues.",
        needs: ["le châssis de voiture (ou une petite voiture, ou une petite boîte en carton)", "le moteur avec son hélice", "un support de pile, un interrupteur et 3 fils", "du scotch"],
        note: "🅴 Le châssis de voiture est seulement dans la liste des pièces EUDAX. Pas de châssis ? Scotche tout sur une petite voiture, ou sur un couvercle de petite boîte posé sur quatre crayons ronds. Garde tes doigts et tes cheveux loin de l'hélice qui tourne.",
        steps: [
          "Scotche le moteur à l'<b>arrière</b> du châssis, avec l'hélice qui dépasse derrière. Scotche le support de pile au milieu.",
          "Branche-le : <b>+</b> de la pile → interrupteur → moteur → <b>−</b> de la pile.",
          "Ferme l'interrupteur et tiens une bande de papier derrière l'hélice. Dans quel sens souffle l'air ?",
          "L'air doit souffler <b>vers l'arrière</b> pour pousser le chariot vers l'avant. Mauvais sens ? Échange les deux fils du moteur.",
          "Pose-le sur un sol lisse, et que la course commence ! Ouvre l'interrupteur quand tu as fini."
        ],
        say: { t: "Un chariot à vent ! L'hélice pousse l'air vers l'arrière, et l'air pousse le chariot vers l'avant. Chaque poussée reçoit une poussée en retour !", mood: "wow" },
        done: { t: "Fiou ! Tu as transformé l'électricité en vent, et le vent en balade. Huit bras levés pour toi !", mood: "proud" }
      },
      combo: {
        name: "Lumière + alarme", tag: "marche avec tous les kits",
        what: "L'invention du Port des Abysses, pour ta chambre : une lampe qui reste allumée, et une alarme qui ne sonne que quand la porte s'ouvre.",
        needs: ["des supports de pile, un interrupteur général, une ampoule et un buzzer", "l'interrupteur magnétique 🅼 et un petit aimant (ou ton deuxième interrupteur)", "6 ou 7 fils, du scotch, une porte ou une boîte avec un couvercle"],
        note: "Marche avec tous les kits. L'interrupteur magnétique est seulement dans la liste Mysterystone 🅼. Pas d'interrupteur magnétique ? Utilise le deuxième interrupteur normal, scotché pour que la porte ou le couvercle, en s'ouvrant, appuie dessus et le ferme, comme pour l'alarme du coffre.",
        steps: [
          "Le chemin principal : <b>+</b> de la pile → interrupteur général.",
          "Bras 1 : interrupteur général → ampoule → <b>−</b> de la pile. Ferme l'interrupteur général : la lampe brille.",
          "Bras 2 : interrupteur général → interrupteur magnétique → buzzer → <b>−</b> de la pile.",
          "Scotche l'aimant et l'interrupteur magnétique sur une porte ou un couvercle de boîte, pour que l'aimant arrive devant l'interrupteur quand ça s'ouvre. Souviens-toi du coffre de Pinçou !",
          "Teste : lampe allumée, porte fermée, silence. Porte ouverte : BZZZ ! Interrupteur général ouvert : tout s'endort."
        ],
        say: { t: "Le Port des Abysses dans ta propre chambre ! La lampe sur un bras, l'alarme sur un autre. Une Pieuvre, la grande classe !", mood: "happy" },
        done: { t: "De la lumière ET une alarme, chacune sur son propre bras, avec un seul interrupteur général. Un vrai système de sécurité !", mood: "proud" }
      }
    }
  },
  draw: {
    label: "Le plan de ton invention", h2: "Dessine le plan de ton invention",
    intro: [
      "Toute grande invention commence par un <b>plan</b> : un dessin soigné qui montre comment elle marche, pour que n'importe qui puisse la reconstruire.",
      { t: "Dessine ton invention, puis son circuit en code secret. Écris le nom des pièces, et donne un nom à ton invention !", mood: "think" }
    ],
    check: ["✏️ ton invention, dessinée", "🔋 son circuit en symboles", "🏷️ le nom des pièces", "⭐ un nom pour ton invention"],
    nice: { t: "Quel plan ! Il ne manque plus qu'une chose : la signature de son auteur.", mood: "proud" },
    file: "plan-de-mon-invention.png"
  },
  sign: {
    label: "Signe-le", h2: "Ton brevet d'invention",
    intro: [
      "Les vrais inventeurs et inventrices signent leur travail. Tape ton <b>prénom</b>, et signe ton brevet.",
      { t: "Ensuite, tu peux l'imprimer, et l'accrocher à côté de ton plan !", mood: "happy" }
    ],
    nameLabel: "Ton prénom",
    placeholder: "Prénom",
    signBtn: "✍️ Signer",
    print: "🖨️ Imprimer",
    privacy: "Ton prénom reste seulement sur cet appareil. Il n'est jamais envoyé nulle part.",
    star: "Toutes les machines du monde ont commencé par une idée dans la tête de quelqu'un. Quel problème aimerais-<i>tu</i> résoudre avec ta prochaine invention ? Et à qui est-ce que ça rendrait service ?",
    empty: { t: "Tape d'abord ton prénom dans la case, puis signe !", mood: "think" },
    signed: { t: "C'est signé ! Saperlipoulpe, c'est officiel : Voltopia compte un tout nouveau génie de l'invention !", mood: "proud" },
    cert: {
      title: "Brevet d'invention",
      certifies: "Ce brevet certifie que",
      relit: "a ramené la lumière dans tous les recoins de Voltopia, et a inventé :",
      anything: "une toute nouvelle machine",
      pulpo: "Électricienne en chef de Voltopia",
      inventor: "Génie de l'invention",
      date: "Date"
    }
  },
  badge: {
    h1: "Voltopia est rallumée !", name: "Génie de l'invention de Voltopia",
    stars: "Ton score : {stars}",
    lines: [
      { t: "Regarde, Capitaine ! Le Port des Abysses brille, et la tempête est passée juste à côté. Toutes les lumières de Voltopia sont allumées ! 🎆", mood: "wow" },
      "D'une toute petite étincelle sur une baguette jusqu'aux moteurs, aux aimants et à ta propre invention. Tout ça, c'est toi qui l'as fait.",
      { t: "J'ai huit bras, et il m'en faudrait environ quatre-vingts pour te faire un vrai câlin. Alors en voici un très, très grand !", mood: "proud" },
      { t: "Voltopia ne sera plus jamais dans le noir, parce que maintenant, elle t'a, toi. Continue de poser des questions, de construire, d'inventer. À bientôt, génie de l'invention !", mood: "happy" }
    ]
  }
}});
