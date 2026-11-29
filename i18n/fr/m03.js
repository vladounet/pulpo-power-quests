/* Mission 3 · Le code secret de Pulpo — français */
Quest.i18n.add("fr", { m03: {
  pageTitle: "Le code secret de Pulpo · Mission 3",
  hook: [
    { t: "Psst, Capitaine ! Approche… J'ai un <b>secret</b> à te confier.", mood: "think" },
    "Les ingénieurs de Voltopia rangent tous leurs plans dans la <b>Bibliothèque des Schémas</b>. Un <b>schéma</b>, c'est un plan qui montre comment construire un circuit.",
    { t: "Mais ces schémas sont écrits dans un code secret, et la tempête a emporté le livre du code ! Plus personne ne sait les lire, et la Bibliothèque est plongée dans le noir.", mood: "oops" },
    "Dessiner chaque pile et chaque ampoule en entier, c'est interminable, même avec huit bras. Alors les ingénieurs utilisent des <b>symboles</b> : de petits dessins que tout le monde trace de la même façon. Allez, on déchiffre le code !"
  ],
  names: { battery: "Pile", lamp: "Ampoule", switchOpen: "Interrupteur ouvert", switchClosed: "Interrupteur fermé", wire: "Fil" },
  code: {
    label: "Déchiffre le code", h2: "À chaque pièce son symbole",
    intro: [
      "À gauche, les pièces de ton kit. À droite, leurs <b>symboles</b>.",
      { t: "Touche une pièce, puis le symbole qui lui correspond, à ton avis. Cherche les indices !", mood: "think" }
    ],
    parts: "Pièces du kit", symbols: "Code secret",
    hint: "Touche une pièce, puis son symbole", progress: "Déchiffrés : {n} sur 5",
    wrong: { t: "Pas celui-là ! Regarde encore : quelle forme a la vraie pièce ?", mood: "think" },
    right: ["Oui !", "Déchiffré !", "Pile poil !", "Bien vu !", "Bravo !"],
    done: [
      { t: "Tu as déchiffré tout le code ! Voici mes indices préférés :", mood: "proud" },
      "Le symbole de la <b>pile</b> a un trait long et un trait court et épais. Le trait long, c'est la borne <b>+</b>.",
      "Le symbole de l'<b>ampoule</b> est un rond barré d'une croix, comme une bulle de verre avec son filament.",
      "Et l'<b>interrupteur</b> ressemble trait pour trait à un pont-levis : relevé quand il est <b>ouvert</b>, à plat quand il est <b>fermé</b>."
    ]
  },
  read: {
    label: "Lis le schéma", h2: "L'ampoule va-t-elle s'allumer ?",
    intro: "Place aux vrais schémas ! Pour chacun, suis les traits du doigt et décide : l'ampoule s'allume, ou elle reste éteinte ?",
    yes: "💡 Elle s'allume", no: "🌑 Elle reste éteinte",
    progress: "Résolus : {n} sur 4",
    why: [
      "La boucle est complète et l'interrupteur est fermé. Lumière !",
      "L'interrupteur est ouvert : le pont-levis est levé, la boucle est coupée.",
      "Regarde à droite : le fil est coupé. Pas de boucle, pas de lumière.",
      "Deux ampoules, un interrupteur fermé, une boucle complète : les deux s'allument !"
    ],
    wrong: { t: "Hum… suis encore les traits du doigt. Y a-t-il une coupure quelque part ? Le pont-levis est-il levé ou baissé ?", mood: "think" },
    done: { t: "Tu lis les schémas comme les ingénieurs ! Maintenant, on en construit un.", mood: "proud" }
  },
  play: {
    blueprint: "Schéma",
    l1name: "Construis le schéma", l2name: "Un nouveau schéma",
    l1intro: { t: "Voici un schéma de la Bibliothèque. Construis exactement ce qu'il montre : pars du <b>+</b> de la pile et suis les traits.", mood: "happy" },
    l2intro: { t: "Ouvre l'œil : ce schéma est différent ! Où est passé l'interrupteur ? Construis-le exactement comme le dit le code.", mood: "think" },
    l1win: { t: "Pareil que le schéma ! Tu as lu le code secret et tu l'as construit. Attention, le niveau 2 cache une surprise…", mood: "proud" },
    l2win: [
      { t: "Ça marche ! Cette fois, l'interrupteur était de l'<b>autre</b> côté de l'ampoule… et il allume et éteint quand même la lumière.", mood: "wow" },
      "Tu sais pourquoi ? Rappelle-toi le grand secret : une seule coupure, <b>n'importe où</b>, et toute la boucle s'arrête. L'interrupteur peut donc se placer n'importe où dans la boucle !"
    ],
    mismatch: { t: "Ça brille ! Mais regarde encore le schéma : l'interrupteur n'est pas au même endroit. Tu peux le construire exactement comme le dit le code ?", mood: "think" },
    hint1: { t: "Le trait long de la pile, c'est le <b>+</b>. Suis le trait du + jusqu'à l'interrupteur, puis jusqu'à l'ampoule, puis retour au <b>−</b>.", mood: "think" },
    hint2: { t: "Cette fois : <b>+</b> → ampoule, ampoule → interrupteur, interrupteur → <b>−</b>. Ensuite, ferme l'interrupteur !", mood: "think" }
  },
  build: {
    intro: "Les ingénieurs construisent à partir de schémas, sans aucune image. Et toi, tu peux monter celui-ci avec ton kit, rien qu'avec le code secret ?",
    steps: [
      "Trouve les pièces grâce à leurs symboles : le support de pile, un support d'ampoule avec une ampoule 2,5 V, l'interrupteur et 3 fils.",
      "Ouvre l'interrupteur (levier EN HAUT) avant de commencer.",
      "Pars de la borne <span class=\"red-dot\"></span> <b>+</b> de la pile (le trait long du symbole). Relie-la à l'ampoule avec un fil.",
      "Suis le schéma : ampoule → interrupteur. Sur le schéma, un trait = un fil.",
      "Dernier trait : interrupteur → borne <span class=\"black-dot\"></span> <b>−</b> de la pile.",
      "Ferme l'interrupteur. Ça s'allume ? Tu l'as construit rien qu'avec le code ! 🎉",
      "Bonus : place l'interrupteur de l'autre côté de l'ampoule. Est-ce que ça marche encore ?"
    ],
    blueprint: "Construis ce schéma",
    done: { t: "Du travail d'ingénieur ! Tu as transformé un code secret en lumière.", mood: "proud" }
  },
  mystery: {
    h2: "Le mystère du code",
    intro: "Une énigme sur le code lui-même ! Fais ta <b>prédiction</b>.",
    q: "Partout dans le monde, du Japon au Brésil, les ingénieurs utilisent les <i>mêmes</i> symboles. Pourquoi ?",
    opts: { world: "Pour que tout le monde, partout, puisse lire le schéma", rule: "Parce qu'il est interdit de faire des dessins", secret: "Pour garder l'électricité secrète" },
    test: "Réfléchis : que se passerait-il si chaque pays avait son propre code ?",
    answer: "🌍 <b>Pour que tout le monde, partout, puisse lire le schéma !</b> Un schéma dessiné en Suisse peut être construit au Japon, même si les constructeurs ne parlent pas la même langue. Les symboles, c'est une langue sans mots.",
    fact: "🇨🇭 <b>Le savais-tu ?</b> Ces symboles sont <b>normalisés</b> : ils sont fixés par une grande équipe d'ingénieurs du monde entier, la <b>CEI</b> (Commission électrotechnique internationale). Elle est née en 1906, et aujourd'hui, elle siège à Genève, en Suisse.",
    star: "Invente ton propre symbole pour un objet de ta maison : un grille-pain, un ventilateur, une sonnette… Qu'est-ce qui rend un symbole facile à comprendre pour <i>tout le monde</i> ?"
  },
  draw: {
    h2: "Écris ton circuit en code secret",
    intro: [
      "Tu te souviens du circuit du phare ? Redessine-le, mais cette fois <b>seulement</b> avec le code secret.",
      { t: "Prends les tampons de symboles et trace les fils bien droits. Les ingénieurs adorent les lignes droites et les angles droits !", mood: "think" }
    ],
    check: ["➖ le symbole de la pile (trait long = +)", "⊗ le symbole de l'ampoule", "⟋ le symbole de l'interrupteur", "📐 des fils bien droits qui forment une boucle"],
    nice: { t: "Ça, c'est un vrai schéma ! N'importe quel ingénieur, n'importe où dans le monde, pourrait construire ton circuit.", mood: "proud" },
    file: "schema-code-secret.png"
  },
  badge: {
    h1: "La Bibliothèque des Schémas brille !", name: "As du décodage",
    lines: [
      { t: "La Bibliothèque est rallumée, et les ingénieurs peuvent de nouveau lire leurs schémas. Merci, l'As du décodage !", mood: "proud" },
      "Aujourd'hui, tu as appris que les <b>symboles électriques</b> sont un code que tous les ingénieurs du monde comprennent, et qu'un <b>interrupteur</b> fonctionne n'importe où dans la boucle.",
      { t: "Prochaine mission : on mène l'enquête pour découvrir quels objets laissent passer l'électricité. Prends ta loupe !", mood: "happy" }
    ]
  }
}});
