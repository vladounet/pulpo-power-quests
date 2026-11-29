/* Mission 1 · Haare zu Berge! — Deutsch */
Quest.i18n.add("de", { m01: {
  pageTitle: "Haare zu Berge! · Mission 1",
  art: { wool: "WOLLE", paper: "SCHNIPSEL", rub: "Reib mich an der Wolle!" },
  hook: [
    { t: "Funkenprofi, hast du letzte Nacht das Gewitter gesehen? <b>KRAWUMM!</b> Riesige Blitze, genau über der Wetterstation!", mood: "wow" },
    "Die Blitze haben in der Station das Licht ausgeknipst. Aber jetzt ein Geheimnis: Ein Blitz ist nichts anderes als Strom, der durch die Luft springt.",
    { t: "Und heute machst du deine eigenen <i>Mini</i>-Blitze. Nur mit einem Stab und einem Stück Wolle. Ganz ohne Batterie!", mood: "happy" }
  ],
  charges: {
    label: "Winzige Ladungen", h2: "Was passiert beim Reiben?",
    intro: [
      "Alles besteht aus winzig kleinen Teilchen mit <b>Ladungen</b>: Manche sind <b>+</b> (plus), manche <b>−</b> (minus). Meistens gibt es von beiden genau gleich viele. Dann heben sie sich auf.",
      { t: "Jetzt reib den Stab an der Wolle. Tippe immer wieder auf <b>Reiben!</b> und beobachte die kleinen <b>−</b>-Ladungen.", mood: "think" }
    ],
    rub: "Reiben! 🧶",
    rubs: "Gerieben: {n}-mal",
    done: [
      { t: "Hast du's gesehen? Beim Reiben sind <b>−</b>-Ladungen von der Wolle auf den Stab gesprungen!", mood: "wow" },
      "Jetzt hat der Stab <b>zu viel −</b>. Der Wolle fehlen welche, darum ist sie <b>+</b>. Wenn Dinge so aufgeladen sind, nennt man das <b>statische Elektrizität</b>: Elektrizität, die still sitzen bleibt, statt im Kreis zu fließen."
    ],
    rod: "Stab", wool: "Wolle"
  },
  rules: {
    label: "Die Ladungs-Regeln", h2: "Anziehen oder abstoßen?",
    intro: "Geladene Dinge ziehen und schubsen einander, ohne sich überhaupt zu berühren. Schau dir die zwei Kugeln an: <b>Ziehen</b> sie sich <b>an</b>, oder <b>stoßen</b> sie sich <b>ab</b>? Was meinst du?",
    attract: "🧲 Ziehen sich an", repel: "↔️ Stoßen sich ab",
    round: "Runde {n} von {m}",
    feedback: [
      "Gegensätze ziehen sich an! <b>−</b> und <b>+</b> ziehen einander zu sich.",
      "Zwei <b>−</b>-Ladungen schubsen sich weg!",
      "Auch zwei <b>+</b>-Ladungen stoßen sich ab. Gleiche Ladungen stoßen sich immer ab."
    ],
    wrong: { t: "Schau dir die Zeichen genau an. Sind sie gleich oder verschieden?", mood: "think" },
    done: [
      { t: "Du hast die Ladungs-Regeln geknackt!", mood: "proud" },
      "<b>Verschiedene</b> Ladungen <b>ziehen sich an</b>. <b>Gleiche</b> Ladungen <b>stoßen sich ab</b>. Und das probieren wir jetzt in meinem Labor aus!"
    ]
  },
  lab: {
    label: "Das Funken-Labor", h2: "Papier zaubern ohne Anfassen",
    intro: [
      "Willkommen in meinem Funken-Labor! <b>Zieh den Stab</b> über die Wolle, hin und her, dann lädt er sich auf. Je mehr du reibst, desto stärker wird er!",
      { t: "Dann halt ihn nah an die Papierschnipsel... und schau genau hin. Schaffst du es, <b>10</b> Schnipsel hochzuheben, ohne sie zu berühren?", mood: "think" }
    ],
    charge: "Ladung", picked: "Schnipsel hochgehoben: {n} / {m}",
    tip: "Zieh den Stab über die Wolle, dann nah ans Papier",
    weak: { t: "Der Stab ist noch nicht genug aufgeladen. Reib ihn noch ein bisschen an der Wolle!", mood: "think" },
    first: { t: "WOAH! Das Papier ist zum Stab hochgesprungen! Die <b>−</b>-Ladungen im Stab ziehen am Papier. Weiter so!", mood: "wow" },
    done: [
      { t: "10 Schnipsel! Du hast echte Zauberhände! 🪄", mood: "proud" },
      "Und jetzt der Trick: Das Papier war gar nicht geladen. Aber die <b>−</b>-Ladungen im Stab haben die <b>−</b>-Ladungen im Papier ans andere Ende geschubst. Die Seite zum Stab hin war dann <b>+</b>. Und + und − ziehen sich an!"
    ]
  },
  build: {
    intro: "Jetzt machst du echte Mini-Blitze mit deinem Kasten! Du brauchst den <b>schwarzen Kunststoffstab</b>, die <b>Wolle</b> und etwas Papier.",
    steps: [
      "Reiß Papier in <b>winzige Schnipsel</b>, kleiner als dein Fingernagel. Leg sie auf den Tisch.",
      "Stab und Wolle müssen <b>trocken</b> sein. Reib den Kunststoffstab mit der Wolle, ungefähr 20-mal, und zwar schnell!",
      "Halt den Stab langsam etwa 2 cm über die Schnipsel. Springen sie hoch?",
      "Jetzt probier den <b>Glasstab</b>, gerieben mit dem <b>Seidentuch</b>. Klappt das auch?",
      "Ist in deinem Kasten ein <b>Elektroskop</b> (ein Glas mit dünnen Metallblättchen darin)? Dann berühr oben mit dem geladenen Stab und schau: Die Blättchen spreizen sich! Beide haben die gleiche Ladung bekommen, darum stoßen sie sich ab.",
      "Bonus: Dreh einen Wasserhahn ganz dünn auf und halt den geladenen Stab nah an den Strahl. Das Wasser macht einen Bogen! 🚰"
    ],
    done: { t: "Du hast mit deinen eigenen Händen statische Elektrizität gemacht! Haben die Schnipsel getanzt?", mood: "proud" }
  },
  mystery: {
    h2: "Das Regenwetter-Rätsel",
    intro: "Über dieses Rätsel haben Forscherinnen und Forscher lange gegrübelt. Stell deine <b>Vermutung</b> auf!",
    q: "An einem kalten, trockenen Wintertag klappen die Ladungs-Tricks super... an einem feuchten Regentag aber kaum. Warum?",
    opts: { water: "Winzige Wassertröpfchen in der Luft tragen die Ladungen weg", cold: "Der Regen macht den Stab zu kalt", clouds: "Die Wolken klauen den ganzen Strom" },
    test: "Ein Tipp: Das Wasser in der Luft ist nicht ganz sauber. Es trägt winzige Teilchen Salz und Staub mit sich. Und solches Wasser lässt ein bisschen Strom durch.",
    answer: "💧 <b>Das Wasser in der Luft trägt die Ladungen weg!</b> An einem feuchten Tag ist die Luft voller winziger Wassertröpfchen. Wasser ist ein schwacher Leiter. Darum sickern die Ladungen langsam vom Stab in die Luft. An einem trockenen Tag bleiben sie, wo sie sind. Dann klappt alles viel besser.",
    fact: "⚡ <b>Kaum zu glauben:</b> Ein Blitz ist statische Elektrizität in riesengroß. In Gewitterwolken stoßen Eis und Wasser aneinander, und dabei sammeln sich Ladungen. Ein Blitz ist ungefähr <b>fünfmal heißer</b> als die Oberfläche der Sonne!",
    star: "Hat es bei dir schon mal an der Türklinke, auf dem Trampolin oder beim Kuschelpulli kurz <i>gezwickt</i>? Was ist da wohl passiert? Denk an das, was du heute gelernt hast!"
  },
  draw: {
    h2: "Zeichne einen Funken-Comic",
    intro: [
      "Zeichne einen Comic mit 3 Bildern: 1. Der Stab wird an der Wolle gerieben. 2. Die Ladungen springen hinüber. 3. Das Papier fliegt zum Stab hoch!",
      { t: "Zeichne <b>+</b> und <b>−</b> ein, damit man sieht, wo die Ladungen sind. So zeichnen es auch echte Forscherinnen und Forscher.", mood: "think" }
    ],
    check: ["🧶 Stab + Wolle", "➖ die springenden −-Ladungen", "📄 hochspringendes Papier", "⚡ + und − eingezeichnet"],
    nice: { t: "Was für ein Comic! Genau so stellt man sich das in der Forschung vor.", mood: "proud" },
    file: "funken-comic.png"
  },
  badge: {
    h1: "Die Wetterstation leuchtet!", name: "Blitz-Ass",
    lines: [
      { t: "Die Wetterstation leuchtet wieder und ist bereit fürs nächste Gewitter. Danke, du Blitz-Ass!", mood: "proud" },
      "Heute hast du gelernt: Durch Reiben entsteht <b>statische Elektrizität</b>. Dabei springen <b>−</b>-Ladungen von einem Ding aufs andere. <b>Verschiedene</b> Ladungen ziehen sich an, <b>gleiche</b> Ladungen stoßen sich ab.",
      { t: "Nächste Mission: Es werde Licht! Wir lassen Strom im Kreis <b>fließen</b> und bringen den Leuchtturm zum Strahlen!", mood: "happy" }
    ]
  }
}});
