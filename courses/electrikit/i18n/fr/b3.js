/* Boss 3 · La course à la lumière — français */
Quest.i18n.add("fr", { b3: {
  pageTitle: "Boss : la course à la lumière · Zone 3",
  label: "Boss de la zone 3",
  art: { dark: "Le stade des Jeux Lumineux, avec un tableau des résultats vide", lit: "Le stade des Jeux Lumineux, tous projecteurs allumés, avec un tableau des résultats rempli et une coupe" },
  hook: [
    { t: "Capitaine ! Bienvenue aux <b>Jeux Lumineux</b>, la grande course à la lumière de Voltopia. Tous les fabricants de lampes de la ville veulent construire les projecteurs les plus brillants du stade.", mood: "wow" },
    "Mais personne n'est d'accord sur <i>pourquoi</i> certaines lampes brillent plus que d'autres. Le poisson-globe dit : « Plus de poussée ! » L'anguille dit : « Des fils plus épais ! » Et maintenant, tout le monde se gonfle et se dispute.",
    { t: "Voici la <b>quête de boss de la zone 3</b>, un bonus pour les grands détectives. Pas d'aide étape par étape : seulement deux appareils de mesure, un variateur, deux résistances et ton cerveau.", mood: "think" },
    { t: "Mesure, note tout, et trouve la <b>règle secrète</b>. Les vrais scientifiques travaillent exactement comme ça !", mood: "happy" }
  ],
  brief: {
    label: "Ordre de mission", h2: "Ce que veut le jury",
    intro: "Voici ce que le jury des Jeux Lumineux veut voir. Chaque objectif utilise quelque chose que tu as appris dans la Fosse des Mesures.",
    goals: [
      { icon: "📏", t: "<b>Mesure</b> une résistance : la <b>poussée</b> à ses bornes avec le voltmètre, et le <b>courant</b> qui la traverse avec l'ampèremètre.", hint: "Le voltmètre se place <i>à côté</i> de la résistance, une borne de chaque côté. L'ampèremètre va <i>dans</i> la boucle, à la suite." },
      { icon: "🎛️", t: "Place le <b>variateur</b> dans la boucle, pour pouvoir changer la poussée sur la résistance.", hint: "Mission 12 : plus le variateur fait de résistance, moins il reste de poussée pour la résistance." },
      { icon: "📈", t: "Note <b>3 résultats ou plus</b> pour la même résistance, avec des poussées différentes.", hint: "Fais glisser le variateur, puis touche « Noter ». Étale bien tes résultats : quelques poussées faibles, quelques poussées fortes." },
      { icon: "🛝", t: "Note aussi des résultats pour le <b>toboggan étroit</b>, pas seulement pour le large.", hint: "Change de résistance : même circuit, un toboggan plus étroit." },
      { icon: "🚫", t: "Aucun court-circuit !", hint: "L'ampèremètre n'a presque pas de résistance. Branché tout seul sur la pile, c'est un court-circuit." }
    ],
    stars: "Tu commences avec ⭐⭐⭐. Chaque indice te coûte une étoile, mais tu gardes toujours au moins ⭐."
  },
  play: {
    label: "Quête de boss",
    goalsTitle: "La liste du jury", hint: "💡 Indice (−1 ⭐)",
    helpDial: "Touche le long du rail foncé du variateur pour faire glisser son curseur. Touche « Noter » pour ajouter la mesure des appareils à ton tableau.",
    intro: { t: "Tout est sur la plaque : une pile, un variateur, un ampèremètre, un voltmètre, un toboggan large et un toboggan étroit. Ton tableau des résultats est juste en dessous. Bonne chance, détective !", mood: "happy" },
    hints: [
      { t: "Fais une seule boucle : <b>+</b> de la pile → variateur → ampèremètre → toboggan large → <b>−</b> de la pile.", mood: "think" },
      { t: "Maintenant, le voltmètre : sa borne <span class=\"red-dot\"></span> rouge <b>+</b> du côté de la résistance qui vient du <b>+</b> de la pile, sa borne noire de l'autre côté.", mood: "think" },
      { t: "Fais glisser le variateur à trois endroits différents et note chaque résultat. Puis déplace la boucle et le voltmètre vers le <b>toboggan étroit</b>, et recommence !", mood: "think" }
    ],
    flipV: { t: "L'aiguille du voltmètre veut descendre <b>sous zéro</b> ! Il est branché à l'envers. Échange ses deux fils.", mood: "oops" },
    noFlow: { t: "Le voltmètre mesure quelque chose, mais l'ampèremètre n'indique rien. L'ampèremètre doit être <b>dans</b> la boucle, pour que le courant passe par lui.", mood: "think" },
    record: { t: "Les deux appareils mesurent ! Touche <b>Noter</b> pour mettre ce résultat dans ton tableau.", mood: "wow" },
    slideMore: { t: "Maintenant, fais glisser le variateur pour changer la poussée, et note un autre résultat. Surveille le courant !", mood: "think" },
    swap: { t: "Super résultats ! Maintenant, le <b>toboggan étroit</b> : mets-le dans la boucle à la place, avec le voltmètre à côté de lui.", mood: "think" },
    readNow: { t: "Ton tableau est rempli ! Maintenant, fais de nouveau mesurer les deux appareils, pour que le jury le voie de ses propres yeux.", mood: "think" },
    win: [
      { t: "Le jury en reste bouche bée ! Les projecteurs du stade s'allument en grand ! 🏁", mood: "proud" },
      "Regarde ton tableau. Plus de <b>poussée</b> donne plus de <b>courant</b> : double la poussée, et le courant double aussi. Et avec le <b>toboggan étroit</b>, la même poussée ne donne que <b>la moitié</b> du courant."
    ],
    ohm: [
      { t: "C'est ça, la règle secrète ! Un scientifique nommé <b>Georg Ohm</b> l'a découverte il y a environ 200 ans. Aujourd'hui, on l'appelle la <b>loi d'Ohm</b>.", mood: "wow" },
      { t: "La poussée divisée par le courant donne la résistance, qu'on mesure en <b>ohms</b>. Ton toboggan large fait 10 ohms, et l'étroit 20 ohms. Vérifie avec tes propres nombres !", mood: "think" }
    ],
    wide: "TOBOGGAN LARGE", narrow: "TOBOGGAN ÉTROIT"
  },
  table: {
    title: "📋 Tableau des résultats",
    write: "✏️ Noter",
    slide: "Toboggan", push: "Poussée", flow: "Courant",
    X: "large", Y: "étroit",
    now: "Mesure : {v} V et {a} A · toboggan {slide}",
    noReading: "Pas encore de mesure : mesure d'abord une résistance.",
    empty: "Rien de noté pour l'instant.",
    same: "Ce résultat est déjà dans ton tableau. Fais d'abord glisser le variateur !"
  },
  build: {
    intro: "Maintenant, fais l'expérience avec ton vrai kit, rien qu'avec la liste du jury. Il te faut les deux appareils de mesure, le rhéostat, deux piles et les modules de résistance.",
    steps: [
      "D'abord, les règles des appareils : l'ampèremètre va toujours <b>dans</b> la boucle, jamais directement sur la pile. Commence avec le voltmètre sur <b>15 V</b> et l'ampèremètre sur <b>3 A</b>, puis passe au plus petit calibre si l'aiguille bouge à peine.",
      "Mesure la poussée aux bornes d'une résistance et le courant qui la traverse.",
      "Fais glisser le curseur du rhéostat et note au moins 3 résultats dans un tableau.",
      "Recommence avec une autre résistance (ton kit en a une fixe et une « inconnue »). Pas de deuxième résistance ? Essaie une ampoule : sa résistance augmente quand elle chauffe, alors sa courbe se plie un peu !",
      "Tes nombres ne seront pas exactement ceux de l'écran, parce que les vraies piles et les vraies pièces ne sont jamais parfaites. Est-ce que tu retrouves quand même la règle ?"
    ],
    done: { t: "De vraies mesures, un vrai tableau, une vraie règle. Tu fais de la vraie science, Capitaine !", mood: "proud" }
  },
  draw: {
    h2: "Dessine ton tableau des résultats",
    intro: [
      "Dessine ton <b>tableau des résultats</b> : la poussée, le courant, et le toboggan utilisé. Ajoute le circuit avec ses appareils de mesure, si tu veux.",
      { t: "Bonus : trace un graphique. La poussée le long du bas, le courant vers le haut. Quelle forme dessinent tes points ?", mood: "think" }
    ],
    check: ["📋 un tableau des résultats", "📏 la poussée (volts)", "🛝 le courant (ampères)", "🔍 la règle que tu as trouvée"],
    nice: { t: "Un tableau des résultats digne d'un vrai laboratoire. Le jury en veut une copie !", mood: "proud" },
    file: "course-a-la-lumiere-resultats.png"
  },
  badge: {
    h1: "Zone 3 terminée !", name: "Légende de la Fosse",
    stars: "Ton score : {stars}",
    lines: [
      { t: "Le stade des Jeux Lumineux brille plus que jamais, et le poisson-globe et l'anguille se serrent la nageoire. Ils avaient raison <b>tous les deux</b> !", mood: "proud" },
      "Tu as conquis la <b>Fosse des Mesures</b> : la poussée, le courant, la résistance, les variateurs et le soleil. Et tu as découvert la loi d'Ohm par toi-même, avec de vraies mesures.",
      { t: "Prochaine étape : les <b>Abysses Aimantés</b>, où l'électricité et les aimants s'emmêlent les tentacules. À bientôt, Légende !", mood: "happy" }
    ]
  }
}});
