/* Mission 8 · L'alarme du coffre au trésor — français */
Quest.i18n.add("fr", { m08: {
  pageTitle: "L'alarme du coffre au trésor · Mission 8",
  art: { dark: "Le coffre au trésor de Pulpo, avec un crabe qui rôde", lit: "Le coffre au trésor de Pulpo, gardé par une alarme" },
  hook: [
    { t: "Capitaine, j'ai un problème. Un problème <b>sournois</b>, avec huit pattes et deux pinces.", mood: "oops" },
    "Chaque nuit, quelqu'un ouvre mon coffre au trésor et me chipe mes plus belles capsules de bouteille. J'ai trouvé des traces de pinces… et des miettes de tartine aux algues. Je soupçonne <b>Pinçou le crabe</b> !",
    { t: "Il nous faut une <b>alarme</b> : un truc qui fait un boucan épouvantable dès qu'on ouvre le coffre.", mood: "think" },
    { t: "Pour ça, on va utiliser deux nouvelles pièces : un <b>buzzer</b>, et un interrupteur très malin qu'on actionne avec un <b>aimant</b>. Pas besoin de doigts !", mood: "wow" }
  ],
  sensor: {
    label: "Un interrupteur secret", h2: "L'interrupteur magnétique",
    intro: [
      "Voici un <b>interrupteur magnétique</b>. Les scientifiques l'appellent un <b>interrupteur à lame souple</b>. Dans le petit tube en verre, il y a deux fines lamelles de métal qui se touchent presque.",
      { t: "Touche l'aimant pour l'approcher, puis touche-le encore pour l'éloigner. Écoute bien !", mood: "think" }
    ],
    near: { t: "BZZZZ ! L'aimant a attiré les deux lamelles l'une contre l'autre. Elles se touchent, la boucle est fermée, et le buzzer hurle !", mood: "wow" },
    away: { t: "L'aimant s'éloigne : les lamelles se séparent d'un coup, la boucle s'ouvre, et le calme revient.", mood: "happy" },
    progress: "Approche l'aimant, puis éloigne-le",
    done: [
      { t: "Un interrupteur qu'on actionne <b>sans le toucher</b> ! L'aimant agit même à travers le verre.", mood: "proud" },
      "Et le <b>buzzer</b> ? C'est un petit disque qui tremble d'avant en arrière des milliers de fois par seconde quand l'électricité le traverse. Ce tremblement, c'est le bruit."
    ]
  },
  play: {
    l1name: "Fais buzzer le buzzer", l2name: "L'alarme à aimant",
    l1intro: { t: "D'abord, faisons sonner le buzzer : une pile, un interrupteur et un buzzer dans une seule boucle.", mood: "happy" },
    l2intro: { t: "Maintenant, la vraie alarme : remplace l'interrupteur par l'<b>interrupteur magnétique</b>. Puis teste-le avec l'aimant !", mood: "happy" },
    l1win: { t: "BZZZ ! Aïe, mes oreilles ! Ça marche !", mood: "wow" },
    l2win: { t: "Aimant tout près : BZZZ. Aimant au loin : silence. Le détecteur de notre alarme fonctionne !", mood: "proud" },
    testIt: { t: "La boucle a l'air bonne. Maintenant, touche l'aimant pour l'approcher, et teste ton alarme !", mood: "think" },
    noReed: { t: "Ça sonne même quand l'aimant est loin ! L'interrupteur magnétique doit être <b>dans</b> la boucle, sinon il ne peut rien arrêter.", mood: "think" },
    hint1: { t: "<b>+</b> de la pile → interrupteur → buzzer → <b>−</b> de la pile. Puis ferme l'interrupteur.", mood: "think" },
    hint2: { t: "<b>+</b> de la pile → interrupteur magnétique → buzzer → <b>−</b> de la pile. Puis approche l'aimant.", mood: "think" }
  },
  chest: {
    label: "Le plan", h2: "Où placer le détecteur ?",
    intro: [
      "Voici mon coffre, vu de côté. J'ai collé un aimant sur le couvercle. Où mettre l'interrupteur magnétique pour que l'alarme sonne <b>quand on ouvre le couvercle</b> ?",
      { t: "Choisis un endroit, puis ouvre et ferme le couvercle pour tester. Expérimente !", mood: "think" }
    ],
    spots: { front: "Devant", back: "Derrière", bottom: "Dessous" },
    pick: "1. Place le détecteur :", lid: "2. Teste-le :",
    open: "🔓 Ouvrir le couvercle", close: "🔒 Fermer le couvercle",
    frontClosed: { t: "BZZZ ! Ça sonne quand le coffre est <b>fermé</b>, toute la nuit. Je ne fermerais plus l'œil ! Et Pinçou, lui, aurait droit au silence.", mood: "oops" },
    frontOpen: { t: "Le couvercle est ouvert… et l'alarme se tait ! C'est exactement le contraire de ce qu'on veut.", mood: "oops" },
    bottom: { t: "Silence, quoi que fasse le couvercle. L'aimant ne s'approche jamais du détecteur : Pinçou pourrait tout emporter !", mood: "think" },
    backClosed: { t: "Couvercle fermé : silence. Très bien ! Maintenant, ouvre-le…", mood: "think" },
    backOpen: { t: "BZZZ ! Quand le couvercle s'ouvre, il bascule en arrière et l'aimant arrive juste à côté du détecteur. Pris la pince dans le sac, Pinçou !", mood: "wow" },
    progress: "Trouve l'endroit qui piège Pinçou",
    done: { t: "Plan génial ! On met le détecteur <b>là où l'aimant arrive</b> quand le couvercle s'ouvre.", mood: "proud" }
  },
  build: {
    intro: "Allez, on protège un vrai trésor ! Il te faut une boîte avec un couvercle qui s'ouvre vers l'arrière : une boîte à chaussures, c'est parfait.",
    steps: [
      "Monte la boucle : <b>+</b> de la pile → interrupteur magnétique → buzzer → <b>−</b> de la pile. Teste-la en tenant l'aimant près de l'interrupteur.",
      "Scotche un petit aimant sur le <b>dessus</b> du couvercle, près du bord de devant.",
      "Ouvre le couvercle en grand. Où arrive l'aimant ? Scotche l'interrupteur magnétique à l'arrière de la boîte, juste à cet endroit (empile quelques livres derrière la boîte si besoin).",
      "Ferme le couvercle : silence ? Ouvre-le : BZZZ ? Déplace l'interrupteur jusqu'à ce que ça marche.",
      "Pas d'interrupteur magnétique dans ta boîte ? Prends l'interrupteur normal : scotche-le pour que le couvercle, en s'ouvrant, pousse son levier et le ferme.",
      "Mets ton trésor dedans, et attends le voleur… 😼"
    ],
    done: { t: "Une alarme qui marche, fabriquée par toi ! Pinçou n'a aucune chance.", mood: "proud" }
  },
  mystery: {
    h2: "Le mystère de la porte du magasin",
    intro: "Fais ta <b>prédiction</b> !",
    q: "Les portes des magasins ont aussi un détecteur à aimant. Mais là, l'aimant est juste à côté du détecteur quand la porte est <b>fermée</b>. Alors comment le magasin sait-il que quelqu'un ouvre la porte ?",
    opts: { stronger: "L'aimant devient plus fort", other: "Leur détecteur marche à l'envers", magic: "C'est magique" },
    test: "Repense à notre coffre : et si l'alarme guettait le moment où l'électricité <b>s'arrête</b>, au lieu d'attendre qu'elle passe ?",
    answer: "🔄 <b>Leur détecteur marche à l'envers !</b> Porte fermée, l'aimant garde l'interrupteur <b>fermé</b> : un tout petit courant passe en permanence. Quand la porte s'ouvre, l'interrupteur s'<b>ouvre</b> et le courant s'arrête. Le boîtier d'alarme le remarque… et sonne !",
    fact: "🧪 <b>Histoire vraie :</b> l'interrupteur à lame souple a été inventé en 1936. Aujourd'hui, les détecteurs à aimant sont partout : dans les alarmes antivol, les compteurs de vélo, certaines portes de frigo, et beaucoup d'ordinateurs portables, qui savent quand tu rabats l'écran.",
    star: "Une bonne alarme reste silencieuse presque tout le temps, et ne fait du bruit que quand il se passe quelque chose d'important. Quand vaut-il mieux rester calme et discret, et quand est-ce à <i>toi</i> de donner l'alerte ?"
  },
  draw: {
    h2: "Dessine un plan d'alarme",
    intro: [
      "Dessine un plan d'alarme pour la porte de <b>ta</b> chambre : où mettrais-tu l'aimant, et où mettrais-tu le détecteur ?",
      { t: "Dessine aussi la boucle : la pile, l'interrupteur magnétique, le buzzer. Et pourquoi pas un voleur très, très surpris !", mood: "think" }
    ],
    check: ["🚪 ta porte", "🧲 l'aimant", "🔘 le détecteur", "🚨 le buzzer dans la boucle"],
    nice: { t: "Excellent plan, bien sournois. Euh, je veux dire : bien <i>sécurisé</i> !", mood: "proud" },
    file: "alarme-du-coffre.png"
  },
  badge: {
    h1: "Le trésor est à l'abri !", name: "Sentinelle du trésor",
    lines: [
      { t: "Pinçou a réessayé cette nuit. BZZZZ ! Il a lâché mes capsules et il a filé en crabe, de côté. Très vite, et de côté. 🦀", mood: "proud" },
      "Aujourd'hui, tu as découvert le <b>buzzer</b>, qui transforme l'électricité en son, et l'<b>interrupteur magnétique</b>, qu'un aimant ouvre et ferme sans le toucher.",
      { t: "Prochaine étape : on n'a plus de piles ! Et si on fabriquait de l'électricité avec… des fruits ? Rendez-vous sur la carte !", mood: "happy" }
    ]
  }
}});
