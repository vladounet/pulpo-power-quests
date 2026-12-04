/* Mission 15 · Ne perds pas le nord ! — français */
Quest.i18n.add("fr", { m15: {
  pageTitle: "Ne perds pas le nord ! · Mission 15",
  art: { dark: "Le chemin de Pulpo, perdue, qui tourne en rond dans le noir", lit: "La Place de la Boussole, avec sa grande rose des vents qui brille" },
  hook: [
    { t: "Saperlipoulpe, Capitaine, je suis <b>perdue</b> ! Ici, dans les Abysses Aimantés, il fait si noir que toutes les directions se ressemblent.", mood: "oops" },
    "J'ai nagé en rond pendant une heure. Je suis passée trois fois devant le même rocher ! Je l'ai appelé Gérard. Re-bonjour, Gérard.",
    { t: "Les explorateurs de Voltopia ont besoin de trouver la bonne direction, même dans le noir. Les marins ont résolu ce problème il y a des centaines d'années, avec un tout petit aimant…", mood: "think" },
    { t: "Aujourd'hui, on va découvrir comment marche une <b>boussole</b>, et tu vas même fabriquer la tienne !", mood: "wow" }
  ],
  secret: {
    label: "Le secret de la boussole", h2: "Comment la boussole sait-elle ?",
    intro: "Une boussole sait toujours où est le nord. Comment ? Retourne les cartes pour le découvrir !",
    tap: "touche-moi", flipAll: "Retourne les 3 cartes", flipped: "{n} sur 3 retournées", done: "Tout est retourné ! ★",
    allMet: [
      { t: "Une boussole, c'est donc un tout petit aimant qui écoute un aimant géant : la Terre elle-même !", mood: "wow" },
      "Son bout rouge, le bout nord, se tourne toujours vers le nord magnétique. Maintenant, tu sais t'orienter, où que tu sois."
    ],
    cards: {
      needle: { name: "L'aiguille", nick: "Le tout petit aimant", back: "L'aiguille d'une boussole est un fin <b>aimant</b>, posée en équilibre sur une pointe pour pouvoir tourner librement. Son bout nord est souvent peint en rouge." },
      earth: { name: "La Terre", nick: "L'aimant géant", back: "Tout au fond de la Terre, du fer liquide brûlant tourbillonne. Résultat : notre planète entière se comporte comme un aimant géant, entouré de lignes de champ invisibles." },
      north: { name: "Le nord magnétique", nick: "Près du haut, mais pas pile dessus", back: "L'aiguille pointe vers le <b>nord magnétique</b>. Il se trouve près du pôle Nord, mais à quelques centaines de kilomètres de lui, et il se déplace doucement chaque année." }
    }
  },
  lab: {
    label: "Le labo de l'aiguille", h2: "Fabrique une boussole",
    intro: [
      "On peut transformer une simple aiguille à coudre en aimant ! Fais glisser l'aimant le long de l'aiguille, du <b>chas</b> (le petit trou) jusqu'à la <b>pointe</b>.",
      { t: "Puis soulève-le et recommence depuis le chas. Toujours dans le même sens, comme quand on caresse un chat !", mood: "think" }
    ],
    aria: "Une aiguille sur une table, et un aimant que tu peux faire glisser le long de l'aiguille",
    magnetAria: "Aimant : fais-le glisser le long de l'aiguille, du chas vers la pointe",
    help: "🖐️ Fais glisser l'aimant le long de l'aiguille, du chas vers la pointe. Ou touche le bouton.",
    helpFloat: "🖐️ Attends que l'aiguille s'arrête, puis tourne le bol.",
    eye: "chas", point: "pointe", real: "boussole",
    meter: "Aimantation : {n} sur {m}",
    strokeBtn: "🧲 Frotter une fois", floatBtn: "💧 Faire flotter sur un bouchon", turnBtn: "🔄 Tourner le bol",
    progress: "Aimante, fais flotter, puis tourne le bol deux fois",
    first: { t: "Un coup ! Chaque passage aligne un peu plus les minuscules morceaux à l'intérieur de l'acier, tous dans le même sens.", mood: "happy" },
    backwards: { t: "Oh là, à l'envers ! Frotter dans le mauvais sens remélange les minuscules morceaux. Va toujours du chas vers la pointe.", mood: "oops" },
    ready: { t: "L'aiguille est devenue un aimant ! Posons-la sur un bouchon, qui flotte dans un bol d'eau.", mood: "wow" },
    floating: { t: "C'est parti. Le bouchon flotte, alors l'aiguille peut tourner librement… exactement comme l'aiguille d'une boussole sur sa pointe.", mood: "think" },
    north: { t: "Elle s'est arrêtée ! Regarde la vraie boussole : les deux pointent dans la même direction, vers le <b>nord</b>. Maintenant, tourne le bol pour voir ce qui se passe.", mood: "wow" },
    back: { t: "Elle est revenue tout droit vers le nord ! Tourne le bol encore une fois.", mood: "happy" },
    done: [
      { t: "Peu importe comment tu tournes le bol, l'aiguille revient vers le nord. Tu as fabriqué une vraie boussole !", mood: "proud" },
      "C'est exactement comme ça que les marins fabriquaient leurs boussoles, autrefois : une aiguille aimantée qui flotte sur l'eau."
    ]
  },
  map: {
    label: "Trouve le trésor", h2: "Une chasse au trésor dans le noir",
    intro: [
      "Utilisons notre boussole pour trouver un trésor englouti ! Il fait nuit noire, mais la boussole montre où est le <b>nord</b> : tout en haut.",
      { t: "Lis chaque indice et touche la bonne direction. Une astuce pour les retenir dans le sens des aiguilles d'une montre : <b>N</b>os <b>É</b>léphants <b>S</b>ont <b>O</b>range ! Nord, Est, Sud, Ouest.", mood: "think" }
    ],
    aria: "Une carte sombre faite de cases, avec Pulpo dans un coin",
    dirs: { N: "le nord", E: "l'est", S: "le sud", W: "l'ouest" },
    letters: { N: "N", E: "E", S: "S", W: "O" },
    clue: "Indice {n} : nage vers <b>{dir}</b> · encore {steps}",
    found: "💎 Trésor trouvé !",
    progress: "Suis les 4 indices",
    wrong: "Ça, c'est <b>{dir}</b>. L'indice dit <b>{want}</b>. Regarde la boussole !",
    next: { t: "Indice suivant !", mood: "happy" },
    done: [
      { t: "UN TRÉSOR ! Un coffre entier de capsules qui brillent ! Et pas un seul rocher qui s'appelle Gérard.", mood: "wow" },
      "Avec une boussole, tu peux trouver ton chemin même quand tu n'y vois rien."
    ]
  },
  build: {
    intro: "Fabriquons une vraie boussole ! Il te faut une <b>aiguille à coudre</b>, l'<b>aimant droit</b>, une petite rondelle de <b>bouchon en liège</b> (ou un bouchon de bouteille en plastique), un <b>bol d'eau</b> en plastique ou en verre, et la <b>boussole</b> du kit pour vérifier. Les aiguilles piquent : pour celle-ci, un <b>adulte</b> t'aide.",
    steps: [
      "Demande à un adulte de t'aider. Tiens l'aiguille par le chas, jamais par la pointe.",
      "Frotte l'aiguille avec un bout de l'aimant, du chas vers la pointe, environ 30 fois. Toujours dans le même sens ! Soulève bien l'aimant entre deux passages.",
      "Demande à l'adulte de scotcher l'aiguille sur le bouchon. Puis pose doucement le bouchon au milieu de l'eau.",
      "Attends et observe : le bouchon tourne lentement, puis s'arrête. Pose la boussole du kit un peu à l'écart du bol. Pointent-elles dans la même direction ?",
      "Marque au feutre le bout de l'aiguille qui pointe vers le nord. Puis tourne doucement le bol. L'aiguille revient-elle ?",
      "Garde l'aimant bien loin de ta boussole pendant le test. Pourquoi ? C'est le mystère du jour !",
      "Quand tu as fini, l'adulte range l'aiguille en lieu sûr, et chaque aimant retourne dans le kit, loin des téléphones, des cartes et des petits frères et sœurs."
    ],
    troubleList: [
      "Le bouchon se colle au bord du bol ? Repousse-le doucement au milieu. Un bol plus grand aide.",
      "Il ne tourne pas du tout ? Frotte l'aiguille 20 fois de plus, toujours du chas vers la pointe.",
      "Il pointe dans la mauvaise direction ? Éloigne-toi des gros objets en fer ou en acier, comme un radiateur, un frigo ou une table en métal. Ils embrouillent les boussoles.",
      "Prends un bol en plastique, en verre ou en céramique, pas en métal."
    ],
    done: { t: "Tu as fabriqué une boussole de tes propres mains. Tu ne perdras plus jamais le nord !", mood: "proud" }
  },
  mystery: {
    h2: "Le mystère de l'aimant de frigo",
    intro: "Fais ta <b>prédiction</b> !",
    q: "Pulpo pose un aimant de frigo juste à côté de sa boussole. Que fait l'aiguille ?",
    opts: { north: "Elle continue de pointer vers le nord", magnet: "Elle pointe vers l'aimant", spin: "Elle tourne en rond sans jamais s'arrêter" },
    test: "Souviens-toi du jeu des pôles. Et réfléchis : qui tire le plus fort sur l'aiguille, un aimant à quelques centimètres, ou le magnétisme de la Terre ?",
    answer: "🧲 <b>Elle pointe vers l'aimant !</b> De tout près, même un petit aimant tire sur l'aiguille bien plus fort que la Terre. Enlève l'aimant, et l'aiguille revient vers le nord. Voilà pourquoi on garde les boussoles loin des aimants, et aussi des gros objets en fer.",
    fact: "🧭 <b>Histoire vraie :</b> il y a plus de 900 ans, le savant chinois Shen Kuo a décrit une aiguille aimantée qui indique le nord et le sud. Peu après, les marins utilisaient des boussoles pour trouver leur route en mer.",
    star: "Une boussole ne te dit pas où aller. Elle te montre seulement où est le nord, et c'est toi qui choisis ton chemin. Quand tu ne sais pas quelle direction prendre dans la vie, qu'est-ce qui t'aide à choisir ?"
  },
  draw: {
    h2: "Dessine une carte au trésor",
    intro: [
      "Dessine une carte au trésor de ta maison, de ton jardin ou de ta rue, avec une grande <b>rose des vents</b> dans un coin.",
      { t: "Marque le trésor d'une croix, et écris les indices : combien de pas vers le nord, l'est, le sud ou l'ouest ?", mood: "think" }
    ],
    check: ["🧭 une rose des vents avec N, E, S, O", "❌ une croix pour le trésor", "👣 des indices avec des directions", "🪨 un rocher qui s'appelle Gérard (si tu veux)"],
    nice: { t: "Quelle carte ! Je la suivrais jusqu'au bout du monde.", mood: "proud" },
    file: "carte-au-tresor.png"
  },
  badge: {
    h1: "La Place de la Boussole brille !", name: "Boussole vivante",
    lines: [
      { t: "La Place de la Boussole brille dans le noir, et tous les explorateurs de Voltopia retrouvent le chemin de la maison. Même moi !", mood: "proud" },
      "Aujourd'hui, tu as appris que l'aiguille d'une <b>boussole</b> est un tout petit aimant, et que la Terre se comporte comme un aimant géant. Le bout nord de l'aiguille se tourne vers le nord magnétique, qui se trouve près du pôle Nord.",
      { t: "Prochaine étape : un truc incroyable. L'électricité peut-elle transformer un simple fil en aimant ? Rendez-vous sur la carte !", mood: "happy" }
    ]
  }
}});
