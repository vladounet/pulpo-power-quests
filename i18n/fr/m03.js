/* Mission 3 · Le code secret de Pulpo — français */
Quest.i18n.add("fr", { m03: {
  pageTitle: "Le code secret de Pulpo · Mission 3",
  hook: [
    { t: "Psst, Capitaine ! Approche. Je vais te confier un <b>secret</b>.", mood: "think" },
    "Les ingénieurs de Voltopia rangent tous leurs plans dans la <b>Bibliothèque des Plans</b>. Un <b>plan</b>, c'est un dessin qui montre comment construire quelque chose.",
    { t: "Mais les plans sont écrits avec un code secret, et la tempête a emporté le livre du code ! Plus personne ne peut les lire, et la Bibliothèque est dans le noir.", mood: "oops" },
    "Dessiner chaque pile et chaque ampoule, c'est trop long, même avec huit bras. Alors les ingénieurs utilisent des <b>symboles</b> : de petits dessins sur lesquels tout le monde est d'accord. Allez, on casse le code !"
  ],
  names: { battery: "Pile", lamp: "Ampoule", switchOpen: "Interrupteur ouvert", switchClosed: "Interrupteur fermé", wire: "Fil" },
  code: {
    label: "Casse le code", h2: "Relie chaque pièce à son symbole",
    intro: [
      "À gauche, il y a les pièces de ton kit. À droite, leurs <b>symboles</b>.",
      { t: "Touche une pièce, puis le symbole qui va avec, d'après toi. Cherche les indices !", mood: "think" }
    ],
    parts: "Pièces du kit", symbols: "Code secret",
    hint: "Touche une pièce, puis son symbole", progress: "{n} sur 5 décodés",
    wrong: { t: "Pas celui-là ! Regarde encore : quelle forme a la vraie pièce ?", mood: "think" },
    right: ["Oui !", "Décodé !", "Code-tastique !", "Parfait !", "Génial !"],
    done: [
      { t: "Tu as cassé tout le code ! Voici mes indices préférés :", mood: "proud" },
      "Le symbole de la <b>pile</b> a un long trait et un trait court et épais. Le long trait, c'est le côté <b>+</b>.",
      "Le symbole de l'<b>ampoule</b> est un rond avec une croix, comme une ampoule en verre avec son filament.",
      "Et l'<b>interrupteur</b> ressemble exactement à un pont-levis : levé quand il est <b>ouvert</b>, à plat quand il est <b>fermé</b>."
    ]
  },
  read: {
    label: "Lis le plan", h2: "L'ampoule va-t-elle s'allumer ?",
    intro: "Maintenant, lis de vrais plans ! Pour chacun, suis les traits avec ton doigt et décide : l'ampoule s'allume, ou reste éteinte ?",
    yes: "💡 Elle s'allume", no: "🌑 Elle reste éteinte",
    progress: "{n} sur 4 résolus",
    why: [
      "La boucle est complète et l'interrupteur est fermé. Lumière !",
      "L'interrupteur est ouvert : le pont-levis est levé, donc il y a un trou dans la boucle.",
      "Regarde le côté droit : il y a un trou dans le fil. Pas de boucle, pas de lumière.",
      "Deux ampoules, un interrupteur fermé, et la boucle est complète. Les deux s'allument !"
    ],
    wrong: { t: "Hmm, suis-le encore avec ton doigt. Y a-t-il un trou quelque part ? Le pont-levis est-il levé ou baissé ?", mood: "think" },
    done: { t: "Tu lis les plans comme un vrai ingénieur ! Maintenant, on en construit un.", mood: "proud" }
  },
  play: {
    blueprint: "Plan",
    l1name: "Construis le plan", l2name: "Un nouveau plan",
    l1intro: { t: "Voici un plan de la Bibliothèque. Construis exactement ce qu'il montre : pars du <b>+</b> de la pile et suis les traits.", mood: "happy" },
    l2intro: { t: "Regarde bien : ce plan est différent ! Où est l'interrupteur maintenant ? Construis-le exactement comme le dit le code.", mood: "think" },
    l1win: { t: "Exactement comme le plan ! Tu as lu le code secret et tu l'as construit. Le niveau 2 cache une surprise...", mood: "proud" },
    l2win: [
      { t: "Ça marche ! Cette fois, l'interrupteur était de l'<b>autre</b> côté de l'ampoule, et il allume et éteint quand même la lumière.", mood: "wow" },
      "Tu sais pourquoi ? Souviens-toi du grand secret : un seul trou, <b>n'importe où</b>, arrête toute la boucle. Alors l'interrupteur peut aller n'importe où dans la boucle !"
    ],
    mismatch: { t: "Ça brille ! Mais regarde encore le plan : l'interrupteur est à un autre endroit. Tu peux le construire exactement comme le dit le code ?", mood: "think" },
    hint1: { t: "Le long trait de la pile, c'est le <b>+</b>. Suis le trait du + vers l'interrupteur, puis vers l'ampoule, puis retour au <b>−</b>.", mood: "think" },
    hint2: { t: "Cette fois : <b>+</b> → ampoule, ampoule → interrupteur, interrupteur → <b>−</b>. Ensuite, ferme l'interrupteur !", mood: "think" }
  },
  build: {
    intro: "Les vrais ingénieurs construisent à partir de plans, sans images. Tu peux construire celui-ci avec ton kit, seulement avec le code secret ?",
    steps: [
      "Trouve les pièces grâce à leurs symboles : le support de pile, un support d'ampoule avec une ampoule 2,5 V, l'interrupteur et 3 fils.",
      "Ouvre l'interrupteur (manette EN HAUT) avant de commencer.",
      "Pars de la borne <span class=\"red-dot\"></span> <b>+</b> de la pile (le long trait du symbole). Accroche un fil jusqu'à l'ampoule.",
      "Suis le plan : ampoule → interrupteur. Chaque trait du plan, c'est un fil.",
      "Dernier trait : interrupteur → borne <span class=\"black-dot\"></span> <b>−</b> de la pile.",
      "Ferme l'interrupteur. De la lumière ? Tu l'as construit rien qu'avec le code ! 🎉",
      "Bonus : mets l'interrupteur de l'autre côté de l'ampoule. Est-ce que ça marche encore ?"
    ],
    blueprint: "Construis ce plan",
    done: { t: "Un vrai ingénieur ! Tu as transformé un code secret en lumière.", mood: "proud" }
  },
  mystery: {
    h2: "Le mystère du code",
    intro: "Voici une énigme sur le code lui-même. Fais ta <b>prédiction</b> !",
    q: "Partout dans le monde, du Japon au Brésil, les ingénieurs utilisent les <i>mêmes</i> symboles. Pourquoi ?",
    opts: { world: "Pour que tout le monde, partout, puisse lire le plan", rule: "Parce que c'est interdit de dessiner", secret: "Pour garder l'électricité secrète" },
    test: "Réfléchis : que se passerait-il si chaque pays utilisait un code différent ?",
    answer: "🌍 <b>Pour que tout le monde, partout, puisse lire le plan !</b> Un plan dessiné en Suisse peut être construit au Japon, même si les constructeurs ne parlent pas la même langue. Les symboles, c'est comme une langue sans mots.",
    fact: "🇨🇭 <b>Le savais-tu ?</b> Les symboles sont choisis par une grande équipe d'ingénieurs du monde entier, la <b>CEI</b> (Commission électrotechnique internationale). Elle a été créée en 1906 et aujourd'hui, elle se trouve à Genève, en Suisse.",
    star: "Invente ton propre symbole pour un objet de ta maison : un grille-pain, un ventilateur, une sonnette... Qu'est-ce qui rend un symbole facile à comprendre pour <i>tout le monde</i> ?"
  },
  draw: {
    h2: "Écris ton circuit en code secret",
    intro: [
      "Tu te souviens du circuit Première lumière ? Dessine-le à nouveau, mais cette fois <b>seulement</b> avec le code secret.",
      { t: "Utilise les tampons de symboles et trace des traits bien droits pour les fils. Les ingénieurs adorent les lignes droites et les angles droits !", mood: "think" }
    ],
    check: ["➖ symbole de la pile (long trait = +)", "⊗ symbole de l'ampoule", "⟋ symbole de l'interrupteur", "📐 des fils bien droits qui font une boucle"],
    nice: { t: "Ça, c'est un vrai plan ! N'importe quel ingénieur du monde pourrait construire ton circuit.", mood: "proud" },
    file: "plan-code-secret.png"
  },
  badge: {
    h1: "La Bibliothèque des Plans est allumée !", name: "Casseur de code",
    lines: [
      { t: "Les lumières de la Bibliothèque sont revenues, et les ingénieurs peuvent relire leurs plans. Merci, Casseur de code !", mood: "proud" },
      "Aujourd'hui, tu as appris que les <b>symboles électriques</b> sont un code secret que tous les ingénieurs du monde comprennent, et qu'un <b>interrupteur</b> fonctionne n'importe où dans la boucle.",
      { t: "Prochaine mission : on devient détectives pour découvrir quelles choses laissent passer l'électricité. Prends ta loupe !", mood: "happy" }
    ]
  }
}});
