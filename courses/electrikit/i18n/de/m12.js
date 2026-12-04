/* Mission 12 · Dreh am Dimmer! — Deutsch */
Quest.i18n.add("de", { m12: {
  pageTitle: "Dreh am Dimmer! · Mission 12",
  art: { dark: "Pulpos Schlafzimmer mit einer grellen Lampe", lit: "Pulpos Schlafzimmer mit einem sanften Nachtlicht", glare: "ZU HELL!" },
  hook: [
    { t: "Funkenprofi, ich habe seit <b>drei Nächten</b> nicht geschlafen. Schau dir meine Augen an! Sogar alle acht Arme gähnen.", mood: "oops" },
    "Meine Nachttischlampe in der <b>Schlummergrotte</b> kennt nur zwei Stufen. <b>Aus</b>: so dunkel, dass jeder Schatten wie ein Hai aussieht. <b>An</b>: so hell, als würde ich in der Sonne schlafen!",
    { t: "Ich brauche etwas dazwischen. Ein sanftes, schläfriges Glimmen. Kann man eine Lampe <i>ein kleines bisschen</i> anmachen?", mood: "think" },
    { t: "Ich glaube, wir müssen den Strom bremsen. Ab zu den Wasserrutschen, da finden wir heraus, wie das geht!", mood: "happy" }
  ],
  slide: {
    label: "Der Rutschen-Trick", h2: "Breite Rutsche, enge Rutsche",
    intro: [
      "Stell dir den Strom als Wasserrutsche vor. Die <b>Höhe</b> der Rutsche ist der Schubs. Die <b>Kinder</b>, die hinuntersausen, sind der Strom.",
      { t: "Diesmal bleibt die Höhe gleich. Aber du kannst die Rutsche <b>breit</b> oder <b>eng</b> machen. Probier die breiteste und die engste Rutsche aus!", mood: "think" }
    ],
    aria: "Eine Wasserrutsche, auf der Kinder in ein Becken rutschen",
    pick: "Die Rutsche ist:", wide: "Breit", medium: "Mittel", narrow: "Eng",
    rate: "Kinder pro Sekunde: {n}", heightTag: "gleiche Höhe",
    legend: {
      height: "📏 <b>Höhe</b> der Rutsche = der <b>Schubs</b> (Volt)",
      kids: "🛝 <b>Kinder pro Sekunde</b> = der <b>Strom</b> (Stromstärke)",
      narrow: "🤏 <b>Enge</b> Rutsche = mehr <b>Widerstand</b>"
    },
    wideSay: { t: "Breite Rutsche: Wuuusch! Jede Sekunde sausen jede Menge Kinder hinunter. Das ist ein großer Strom.", mood: "wow" },
    mediumSay: "Mittlere Rutsche: ein gleichmäßiger Strom von Kindern. Nicht zu viele, nicht zu wenige.",
    narrowSay: { t: "Enge Rutsche: Die Kinder müssen sich einzeln durchquetschen. Nur ein Rinnsal kommt unten an!", mood: "oops" },
    progress: "Probier die breite und die enge Rutsche",
    done: [
      { t: "Eine enge Rutsche bremst die Kinder. Forscher nennen das <b>Widerstand</b>: wie schwer es der Strom hat, durchzukommen.", mood: "proud" },
      "Bei Drähten ist es genauso. Ein <b>langer, dünner</b> Draht ist wie eine enge Rutsche: viel Widerstand. Ein <b>kurzer, dicker</b> Draht ist wie eine breite Rutsche.",
      { t: "In deinem Kasten steckt ein Teil, dessen Widerstand du mit einem Fingerschieben ändern kannst. Fachleute sagen <b>Schiebewiderstand</b>, wir sagen einfach <b>Dimmer</b>. Probieren wir ihn aus!", mood: "happy" }
    ]
  },
  play: {
    l1name: "Dreh am Regler", l2name: "Pulpos Gute-Nacht-Licht",
    helpDial: "Tippe auf die dunkle Schiene des Dimmers, um seinen gelben Schieber zu verschieben.",
    l1intro: { t: "Das ist ein <b>Dimmer</b>. Darin steckt ein langer, aufgewickelter Draht. Der gelbe Schieber bestimmt, durch wie viel von diesem Draht sich der Strom quetschen muss. Bau einen Kreis: Batterie, Dimmer, Lämpchen.", mood: "happy" },
    l2intro: { t: "Jetzt meine Nachttischlampe! Ich brauche einen <b>Schalter</b> zum Ausmachen und den Dimmer auf ein sanftes, schläfriges Glimmen gestellt. Nicht dunkel, nicht grell.", mood: "happy" },
    glows: { t: "Es leuchtet! Jetzt schieb den Schieber an der Schiene entlang und schau dir das Lämpchen an.", mood: "wow" },
    nowBright: { t: "Schön schwach. Jetzt schieb ihn in die andere Richtung: Schaffst du es, dass es <b>hell</b> leuchtet?", mood: "think" },
    nowDim: { t: "Hell! Jetzt schieb ihn in die andere Richtung: Schaffst du es, dass es ganz <b>schwach</b> leuchtet?", mood: "think" },
    bypass: { t: "Das Lämpchen leuchtet, aber der Dimmer tut gar nichts! Der Strom fließt <i>an ihm vorbei</i>. Setz den Dimmer <b>in</b> den Kreis, hintereinander mit dem Lämpchen.", mood: "think" },
    noBulb: { t: "Vorsicht! Der Dimmer hängt direkt an der Batterie, ganz ohne Lämpchen. Rutscht der Schieber ans Ende, wo es keinen Widerstand mehr gibt, ist das fast ein <b>Kurzschluss</b>! Lass immer das Lämpchen im Kreis.", mood: "oops" },
    tooBright: { t: "Immer noch zu hell für meine müden Augen! Schieb den Dimmer so, dass mehr Widerstand dazukommt.", mood: "think" },
    l1win: { t: "Geschafft! Mehr Widerstand, weniger Strom, ein schwächeres Lämpchen. Weniger Widerstand, mehr Strom, ein helleres Lämpchen. Du drehst am Strom selbst!", mood: "proud" },
    l2win: { t: "Aaah, perfekt. Ein sanftes kleines Glimmen und ein Schalter für den Morgen. Gute Nacht, Funkenprofi... chrrr...", mood: "proud" },
    hint1: { t: "<b>+</b> der Batterie → ein Ende vom Dimmer. Anderes Ende vom Dimmer → Lämpchen. Lämpchen → <b>−</b> der Batterie. Dann schieb den Schieber.", mood: "think" },
    hint2: { t: "Bau einen einzigen Kreis: Batterie → Schalter → Dimmer → Lämpchen → Batterie. Schließ den Schalter und schieb den Schieber, bis das Lämpchen nur noch sanft glimmt.", mood: "think" }
  },
  build: {
    intro: "Bauen wir einen echten Dimmer! Such den <b>Dimmer</b>: eine lange Drahtspule mit einem Metallschieber obendrauf. Du brauchst außerdem zwei Batterien, ein Lämpchen und einen Schalter.",
    steps: [
      "Schau dir den Dimmer genau an. Die Spule hat an jedem <b>Ende</b> einen Anschluss. Und die Stange, an der der Schieber hängt, hat auch einen.",
      "Verbinde das <b>+</b> der Batterie mit dem Schalter. Verbinde den Schalter mit dem Anschluss an <b>einem Ende</b> der Spule.",
      "Verbinde den Anschluss an der <b>Stange vom Schieber</b> mit dem Lämpchen. Und das Lämpchen zurück mit dem <b>−</b> der Batterie.",
      "Schließ den Schalter. Schieb den Schieber langsam von einem Ende zum anderen. Schau aufs Lämpchen!",
      "Verbinde den Dimmer nie ohne Lämpchen direkt mit der Batterie: An einem Ende der Schiene ist das fast ein Kurzschluss.",
      "Bonus, falls dein Kasten eine <b>Widerstandsschiene</b> hat: Setz ihren Draht statt des Dimmers in den Kreis mit dem Lämpchen. Klemm erst ein <b>langes</b> Stück Draht an, dann ein <b>kurzes</b>. Wann leuchtet das Lämpchen heller? Hat die Schiene einen dünnen und einen dicken Draht, probier beide aus!"
    ],
    done: { t: "Du hast einen echten Dimmer gebaut! Je länger der Weg durch die Spule, desto schwächer das Licht.", mood: "proud" }
  },
  mystery: {
    h2: "Der verschwundene Strom",
    intro: "Stell deine <b>Vermutung</b> auf!",
    q: "Wenn der Dimmer das Lämpchen schwächer macht, kommt der Strom schwerer durch. Was macht der Dimmer mit dem Teil, den er zurückhält?",
    opts: { vanish: "Er verschwindet einfach", warm: "Er wird zu ein bisschen Wärme", back: "Er geht zurück in die Batterie" },
    test: "Denk an die enge Rutsche: Die Kinder quetschen sich durch und reiben an den Wänden. Was spürst du, wenn du deine Hände schnell aneinanderreibst?",
    answer: "♨️ <b>Er wird zu Wärme!</b> Die Spule wird ein winziges bisschen warm, genau wie deine Hände beim Reiben. Und weil weniger Strom fließt, halten die Batterien auch länger.",
    fact: "🎭 <b>Wirklich wahr:</b> Vor mehr als hundert Jahren dimmten Theater ihre Bühnenlichter mit riesigen Widerständen. Die wurden dabei ganz schön heiß. Heutige Dimmer sind schlauer: Sie schalten die Lampe mindestens hundertmal pro Sekunde an und aus. Das ist zu schnell für deine Augen, und es wird viel weniger Strom verschwendet.",
    star: "Widerstand klingt erst mal nach etwas Schlechtem: etwas, das im Weg ist. Aber ohne ihn gäbe es keinen Dimmer und kein schläfriges Glimmen. Fällt dir ein Moment ein, in dem dir etwas im Weg stand, und das war am Ende sogar nützlich?"
  },
  draw: {
    h2: "Erfinde einen Gute-Nacht-Dimmer",
    intro: [
      "Erfinde einen Dimmer für meine Nachttischlampe! Zeichne die Lampe, die Batterie, einen Schalter und den Dimmer mit seinem Schieber oder Drehknopf.",
      { t: "Bonus: Zeichne den Stromkreis im Geheimcode. Das Zeichen für einen Dimmer ist ein Kästchen mit einem Pfeil quer hindurch.", mood: "think" }
    ],
    check: ["💡 die Lampe", "🎛️ der Dimmer", "🔋 die Batterie", "🌙 ein sanftes Glimmen"],
    nice: { t: "Oh, wie gemütlich! Ich werde schon ganz müde...", mood: "proud" },
    file: "dreh-am-dimmer.png"
  },
  badge: {
    h1: "Die Schlummergrotte glimmt!", name: "Dimmer-Genie",
    lines: [
      { t: "Ich habe zwölf Stunden am Stück geschlafen! Die Schlummergrotte glimmt sanft, genau richtig. 🌙", mood: "proud" },
      "Heute hast du den <b>Widerstand</b> kennengelernt: wie schwer es der Strom hat, durchzukommen. Mehr Widerstand heißt weniger Strom und ein schwächeres Lämpchen. Mit einem <b>Dimmer</b> änderst du den Widerstand mit einem Schieben.",
      { t: "Als Nächstes: eine Mission, in der wir Strom direkt von der Sonne einfangen! Wir sehen uns auf der Karte.", mood: "happy" }
    ]
  }
}});
