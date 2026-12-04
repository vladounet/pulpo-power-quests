/* Mission 14 · Les tentacules invisibles — français */
Quest.i18n.add("fr", { m14: {
  pageTitle: "Les tentacules invisibles · Mission 14",
  art: { dark: "Les Abysses Aimantés dans le noir, avec un énorme rocher-aimant qui tire le bras de Pulpo", lit: "Les Abysses Aimantés, avec leurs tentacules invisibles qui brillent" },
  hook: [
    { t: "Capitaine, bienvenue dans la zone 4 : <b>les Abysses Aimantés</b>. C'est le coin le plus profond et le plus sombre de tout le récif.", mood: "wow" },
    { t: "Et ici, il se passe un truc qui donne la chair de poule. Mes bras se font <b>tirer</b>… par rien du tout ! Regarde : un de mes bras est collé à ce gros rocher, et personne ne le tient !", mood: "oops" },
    "Ah, attends. Ce rocher est un <b>aimant</b> géant, et mes ventouses collent aux aimants. Les vraies pieuvres, non, je te rassure. Mes ventouses sont juste un peu spéciales.",
    { t: "Un aimant peut donc attirer de loin, sans toucher. Comme s'il avait des <b>tentacules invisibles</b>. Aujourd'hui, on va les rendre visibles !", mood: "think" }
  ],
  field: {
    label: "Voir l'invisible", h2: "Les tentacules invisibles",
    intro: [
      "Voici un aimant droit. Un bout s'appelle le <b>nord</b>, N, et l'autre bout s'appelle le <b>sud</b>, S.",
      { t: "Cette petite <b>boussole</b> a une aiguille qui peut tourner. Promène-la tout autour de l'aimant, et regarde où pointe son bout rouge !", mood: "think" }
    ],
    aria: "Un aimant posé sur une feuille de papier. Touche ou fais glisser pour déplacer la boussole autour.",
    compassAria: "Boussole : fais-la glisser, ou utilise les flèches du clavier pour la déplacer",
    help: "🖐️ Fais glisser la boussole autour de l'aimant, ou touche n'importe où pour l'y poser.",
    goals: { lines: "Trouve {n} tentacules invisibles", filings: "Saupoudre la limaille de fer", u: "Essaie l'aimant en U" },
    sprinkle: "✨ Saupoudrer la limaille", clear: "🧹 Nettoyer la feuille", bar: "Aimant droit", u: "Aimant en U",
    progress: "Réussis les 3 objectifs",
    first: { t: "Regarde ! L'aiguille ne pointe pas n'importe où. Elle suit un chemin invisible, et je te l'ai dessiné en bleu.", mood: "wow" },
    found: [
      { t: "Cinq tentacules invisibles ! Ils partent tous du bout <b>nord</b>, font une courbe, et reviennent dans le bout <b>sud</b>.", mood: "wow" },
      "L'espace autour d'un aimant, là où il peut pousser et attirer, s'appelle son <b>champ magnétique</b>. Les scientifiques appellent les tentacules des <b>lignes de champ</b>.",
      { t: "Maintenant, voyons <i>toutes</i> les lignes d'un coup. Saupoudre la limaille de fer !", mood: "think" }
    ],
    filings: [
      { t: "Saperlipoulpe ! Des milliers de minuscules grains de fer, et chacun tourne comme une petite aiguille de boussole. Ensemble, ils dessinent tout le champ !", mood: "wow" },
      "Tu vois comme ils s'entassent aux deux bouts ? C'est là que l'aimant est le <b>plus fort</b>.",
      { t: "Maintenant, passe à l'<b>aimant en U</b>, et trouve ses tentacules à lui aussi.", mood: "think" }
    ],
    uIntro: { t: "Un aimant en U, c'est un aimant droit plié en deux : son nord et son sud sont tout près l'un de l'autre. Saupoudre la limaille, ou promène la boussole autour !", mood: "think" },
    uDone: { t: "Regarde l'espace entre les deux pointes : les lignes y sont toutes serrées. Voilà pourquoi un aimant en U est si fort pour attraper les objets !", mood: "wow" },
    done: { t: "Tu as rendu l'invisible visible. Ça, c'est de la vraie science !", mood: "proud" }
  },
  poles: {
    label: "Le jeu des pôles", h2: "Ça colle ou ça repousse ?",
    intro: [
      "Les deux bouts d'un aimant s'appellent ses <b>pôles</b> : le pôle nord et le pôle sud.",
      { t: "Place à un jeu. Je vais approcher deux objets l'un de l'autre. À toi de deviner : vont-ils se <b>coller</b>, ou se <b>repousser</b> ?", mood: "think" }
    ],
    aria: "Deux aimants face à face",
    stick: "🤝 Ils se collent", push: "💨 Ils se repoussent", more: "Paire suivante ▸",
    round: "Paire {n} sur {m} · {s} bonnes réponses",
    yes: { t: "Bonne réponse !", mood: "proud" },
    no: { t: "Surprise !", mood: "oops" },
    why: {
      opposite: { t: "Un nord et un sud : des pôles <b>opposés</b> s'attirent l'un vers l'autre. CLAC ! Les scientifiques disent qu'ils s'<b>attirent</b>.", mood: "wow" },
      same: { t: "Deux pôles <b>pareils</b> se repoussent. BOING ! Les scientifiques disent qu'ils se <b>repoussent</b>. Avec de vrais aimants, tu peux sentir cette poussée !", mood: "wow" },
      clip: { t: "Un trombone n'est pas un aimant, c'est juste du fer. Et un aimant attire le fer avec <b>n'importe lequel</b> de ses pôles. Mes ventouses en savent quelque chose !", mood: "happy" }
    },
    done: [
      { t: "Voici donc la règle secrète : <b>les pôles opposés s'attirent, les pôles pareils se repoussent</b>.", mood: "proud" },
      "Et seul un aimant peut en repousser un autre. Le fer tout simple, lui, est toujours attiré, quel que soit le bout qu'on approche."
    ]
  },
  build: {
    intro: "Allons voir les tentacules invisibles pour de vrai ! Il te faut l'<b>aimant droit</b>, l'<b>aimant en U</b>, la <b>limaille de fer</b>, la <b>boussole</b> et une feuille de papier blanc. Demande à un adulte de rester près de toi.",
    steps: [
      "D'abord, les règles des aimants : garde-les loin des <b>téléphones</b>, des tablettes, des cartes bancaires, et de toute personne qui porte un <b>pacemaker</b> (un stimulateur pour le cœur). Les aimants peuvent les abîmer.",
      "Pose l'aimant droit sur la table, et pose la feuille bien à plat par-dessus. La limaille ne doit <b>jamais</b> toucher l'aimant lui-même : elle s'y colle, et c'est très difficile à enlever.",
      "Saupoudre doucement la limaille de fer sur la feuille, d'un peu plus haut. Puis tapote la feuille doucement avec un doigt. Regarde les lignes apparaître !",
      "Où les lignes sont-elles serrées ? Où font-elles des courbes ? Maintenant, essaie avec l'aimant en U sous la feuille.",
      "Promène lentement la boussole autour de l'aimant. Son aiguille suit-elle les lignes de limaille ?",
      "Rangement : plie la feuille en entonnoir et reverse la limaille dans sa boîte. Lave-toi les mains, et ne te frotte pas les yeux avant de l'avoir fait.",
      "Range chaque aimant dans le kit. Les petits aimants ne doivent <b>jamais</b> aller dans la bouche : si un petit frère ou une petite sœur en avale deux, ils peuvent se coller l'un à l'autre à l'intérieur du ventre, et c'est très dangereux."
    ],
    troubleList: [
      "Pas de dessin ? Tapote encore un peu la feuille, ou mets moins de limaille.",
      "De la limaille partout ? Mets la feuille et la limaille dans un sachet en plastique transparent, ferme-le, et pose le sachet sur l'aimant. Zéro saleté !",
      "Pas de limaille de fer ? Utilise seulement la boussole : pose-la à un endroit, dessine une petite flèche sur la feuille dans le sens de l'aiguille, puis déplace-la un peu et recommence. Relie les flèches : tu as dessiné une ligne de champ !"
    ],
    done: { t: "Tu as vu un champ magnétique de tes propres yeux. La plupart des gens ne l'ont jamais vu !", mood: "proud" }
  },
  mystery: {
    h2: "Le mystère de l'aimant cassé",
    intro: "Fais ta <b>prédiction</b> !",
    q: "Oups ! Pulpo laisse tomber un aimant droit, et il se casse en deux, pile au milieu, entre N et S. Qu'est-ce qu'on obtient ?",
    opts: { two: "Deux aimants plus petits, chacun avec un N et un S", alone: "Un nord tout seul et un sud tout seul", none: "Plus d'aimant du tout" },
    test: "Un indice : à l'intérieur d'un aimant, c'est comme si des millions de minuscules aimants étaient alignés, tous tournés dans le même sens. Que se passe-t-il quand on coupe cette rangée en deux ?",
    answer: "🧲 <b>Deux aimants plus petits !</b> Chaque morceau a tout de suite son propre nord et son propre sud. Coupe-les encore et encore : chaque morceau, même minuscule, a toujours deux pôles.",
    fact: "🔭 <b>Histoire vraie :</b> depuis presque 100 ans, des scientifiques cherchent un aimant avec <b>un seul</b> pôle. Ils l'appellent un <b>monopôle</b>. Personne n'en a jamais trouvé.",
    star: "Le nord et le sud vont toujours ensemble. Impossible d'avoir l'un sans l'autre. Connais-tu d'autres choses qui n'ont de sens qu'avec leur contraire, comme le haut et le bas ? Saurais-tu ce qu'est la lumière s'il n'y avait jamais de nuit ?"
  },
  draw: {
    h2: "Dessine les tentacules invisibles",
    intro: [
      "Dessine les lignes de champ que tu as vues : l'aimant avec son N et son S, et les lignes qui font une courbe d'un pôle à l'autre.",
      { t: "Bonus : dessine aussi les lignes de l'aimant en U, et ajoute des petites flèches qui vont du nord vers le sud !", mood: "think" }
    ],
    check: ["🧲 l'aimant", "🔴 N et 🔵 S", "🌀 les lignes de champ en courbe", "➡️ des flèches du N vers le S"],
    nice: { t: "Magnifique ! On dirait de la vraie limaille de fer.", mood: "proud" },
    file: "tentacules-invisibles.png"
  },
  badge: {
    h1: "Les Abysses brillent !", name: "Pro des aimants",
    lines: [
      { t: "Regarde ! Les Abysses Aimantés sont remplis de tentacules qui brillent. Et maintenant, je sais pourquoi mon bras se faisait tirer.", mood: "proud" },
      "Aujourd'hui, tu as appris qu'un aimant a deux <b>pôles</b>, le nord et le sud. Les pôles opposés s'attirent, les pôles pareils se repoussent. Et tout autour d'un aimant, il y a un <b>champ magnétique</b> invisible, que la limaille de fer et les boussoles peuvent révéler.",
      { t: "Prochaine étape : il fait si noir ici que je n'arrête pas de me perdre. Un aimant peut-il nous montrer le chemin ? Rendez-vous sur la carte !", mood: "happy" }
    ]
  }
}});
