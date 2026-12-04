/* Mission 10 · Pulpos Schubsometer — Deutsch */
Quest.i18n.add("de", { m10: {
  pageTitle: "Pulpos Schubsometer · Mission 10",
  art: { dark: "Die Wasserrutsche am Platschturm, ganz dunkel", lit: "Der Platschturm, hell erleuchtet, und Kinder sausen die Rutsche hinunter" },
  hook: [
    { t: "Willkommen im <b>Messgraben</b>, Funkenprofi! Hier unten dreht sich alles um eine große Frage: <b>Wie viel</b>?", mood: "wow" },
    "Das ist der <b>Platschturm</b>, die beliebteste Wasserrutsche von Voltopia. Seine Lichter laufen mit Batterien. Und alle sind dunkel.",
    { t: "Die Technikfische haben einen Zettel dagelassen: <i>Braucht mehr Schubs</i>. Also habe ich mit allen acht Armen gegen den Turm geschubst. Er hat sich keinen Millimeter bewegt!", mood: "oops" },
    { t: "Moment mal. Vielleicht meinen sie den Schubs der <b>Batterien</b>. Finden wir heraus, wie man den misst!", mood: "think" }
  ],
  slide: {
    label: "Das Geheimnis", h2: "Strom ist wie eine Wasserrutsche",
    intro: [
      "So stelle ich mir Strom am liebsten vor: als <b>Wasserrutsche</b>!",
      { t: "Die Batterie ist der Turm. Je höher der Turm, desto schneller sausen die Kinder hinunter. Tippe auf <b>Batterie dazu</b> und schau zu.", mood: "think" }
    ],
    aria: "Eine Wasserrutsche, die mit jeder Batterie höher wird, daneben ein Lämpchen und ein Voltmeter",
    add: "+ Batterie dazu", remove: "− Weg damit", push: "SCHUBS",
    count: "{n} × 🔋",
    progress: "Probier 1, 2 und 3 Batterien",
    n1: "Eine Batterie: eine kleine Rutsche. Die Kinder tröpfeln nur so hinunter, und das Lämpchen glimmt schwach. Das Messgerät zeigt <b>1,5</b>.",
    n2: { t: "Zwei Batterien: Die Rutsche ist doppelt so hoch! Jede Sekunde sausen mehr Kinder hinunter, und das Lämpchen leuchtet richtig. Das Messgerät zeigt <b>3</b>.", mood: "wow" },
    n3: { t: "Drei Batterien: eine Riesenrutsche! Wuuusch! Das Lämpchen strahlt extra hell, und das Messgerät zeigt <b>4,5</b>.", mood: "wow" },
    done: [
      { t: "Eine Batterie gibt dem Strom also einen <b>Schubs</b>, so wie die Höhe einer Rutsche. Diesen Schubs nennt man <b>Spannung</b>. Wir messen sie in <b>Volt</b>.", mood: "proud" },
      "Eine AA-Batterie schubst mit 1,5 Volt. Stell Batterien in eine Polonaise, und ihr Schubs zählt sich zusammen: 1,5, dann 3, dann 4,5!",
      { t: "Und das Gerät, das den Schubs misst, heißt <b>Voltmeter</b>. Mein Schubsometer!", mood: "happy" }
    ]
  },
  meet: {
    label: "Das Voltmeter", h2: "So benutzt du ein Schubsometer",
    intro: "Mein Schubsometer hat einen richtigen Namen: <b>Voltmeter</b>. In der Schule sagt man auch <b>Spannungsmesser</b>. Dreh die Karten um und lerne, wie es geht!",
    tap: "zum Umdrehen tippen", flipAll: "Alle 3 Karten umdrehen", flipped: "{n} von 3 umgedreht", done: "Alle umgedreht! ★",
    allMet: { t: "Plus an Plus, der richtige Messbereich, und immer daneben. Du bist bereit zum Messen!", mood: "proud" },
    cards: {
      knobs: { name: "Plus und Minus", nick: "Rot und Schwarz", back: "Der <b>+</b>-Anschluss vom Voltmeter kommt an die <b>+</b>-Seite der Batterie. Der <b>−</b>-Anschluss kommt an die <b>−</b>-Seite. Vertauschst du sie, will der Zeiger rückwärts laufen!" },
      ranges: { name: "Zwei Messbereiche", nick: "3 V und 15 V", icon: "🎚️", back: "Das Voltmeter aus deinem Kasten misst bis <b>3 Volt</b> oder bis <b>15 Volt</b>. Für ein oder zwei Batterien nimmst du 3. Für drei Batterien nimmst du 15. Sonst knallt der Zeiger ans Ende!" },
      beside: { name: "Daneben", nick: "Der Beobachter", icon: "👀", back: "Ein Voltmeter kommt nicht mit in den Kreis. Es sitzt <b>neben</b> einem Teil, mit einem Kabel auf jeder Seite, und schaut nur zu. Wie jemand im Schwimmbad, der nachmisst, wie hoch die Rutsche ist." }
    }
  },
  play: {
    help: "Der rote <b>+</b>-Anschluss vom Voltmeter kommt an die <b>+</b>-Seite der Batterie.",
    l1name: "Miss eine Batterie", l2name: "Leuchten und messen", l3name: "Drei Batterien",
    l1intro: { t: "Level 1: eine Batterie und das Voltmeter. Klemm den roten <b>+</b>-Anschluss vom Voltmeter an das <b>+</b> der Batterie und den schwarzen an das <b>−</b>. Wie viel Schubs?", mood: "happy" },
    l2intro: { t: "Level 2: zwei Batterien! Bring das Lämpchen zum Leuchten. Dann klemm das Voltmeter <b>neben</b> das Lämpchen. So misst du, wie viel Schubs es bekommt.", mood: "happy" },
    l3intro: { t: "Level 3: drei Batterien in einer Polonaise. Bring das Lämpchen zum Leuchten und miss noch einmal. Was wird das Messgerät zeigen?", mood: "think" },
    l1win: { t: "<b>1,5 Volt!</b> So viel Schubs hat eine AA-Batterie. Das steht sogar auf der Batterie drauf. Schau mal nach!", mood: "proud" },
    l2win: { t: "<b>3 Volt</b>, und das Lämpchen leuchtet schön. Zwei Batterien, doppelter Schubs!", mood: "proud" },
    l3win: [
      { t: "<b>4,5 Volt!</b> Das Lämpchen strahlt wie verrückt, und der Zeiger ist glatt über das Ende der Skala hinausgeschossen!", mood: "wow" },
      "Am echten Voltmeter nimmst du dafür den Anschluss <b>15</b>. 1,5, dann 3, dann 4,5: Jede Batterie gibt gleich viel Schubs dazu!"
    ],
    hint1: { t: "Nur zwei Kabel: <b>+</b> der Batterie an den <span class=\"red-dot\"></span> roten Anschluss vom Voltmeter, und <b>−</b> der Batterie an den schwarzen.", mood: "think" },
    hint2: { t: "Bau erst einen Kreis: <b>+</b> der Batterie zum Lämpchen, Lämpchen zum <b>−</b> der Batterie. Dann noch zwei Kabel, von jeder Seite des Lämpchens zum Voltmeter. Der rote Anschluss kommt auf die <b>+</b>-Seite.", mood: "think" },
    hint3: { t: "Wie vorhin: Batterie, Lämpchen, Batterie. Dann das Voltmeter neben das Lämpchen, den roten Anschluss auf die <b>+</b>-Seite.", mood: "think" },
    backwards: { t: "Der Zeiger will <b>rückwärts</b> laufen! Roter und schwarzer Anschluss sind vertauscht. Tausch die zwei Kabel am Voltmeter.", mood: "oops" },
    inLoop: { t: "Das Lämpchen ist dunkel! Das Voltmeter sitzt <b>im</b> Kreis, und es lässt fast keinen Strom durch. Es ist ein Beobachter: Setz es lieber <b>neben</b> das Lämpchen.", mood: "think" },
    addMeter: { t: "Das Lämpchen leuchtet! Jetzt miss seinen Schubs: Klemm das Voltmeter daneben.", mood: "happy" }
  },
  build: {
    intro: "Jetzt kommt das echte Schubsometer! Such das <b>Voltmeter</b>, drei <b>Batteriehalter</b>, ein Lämpchen und ein paar Kabel heraus.",
    steps: [
      "Leg eine AA-Batterie in einen Halter. Such am Voltmeter den <b>−</b>-Anschluss und den Anschluss mit der <b>3</b>.",
      "Verbinde das <b>+</b> der Batterie mit dem Anschluss <b>3</b> und das <b>−</b> der Batterie mit dem <b>−</b>-Anschluss. Lies den Zeiger ab. Steht er ungefähr bei 1,5?",
      "Bau jetzt einen Kreis mit einem Lämpchen und klemm das Voltmeter neben das Lämpchen. Schreib die Volt auf und wie hell das Lämpchen leuchtet.",
      "Steck einen zweiten Halter dazu, sodass zwei Batterien in einer Polonaise sind. Miss noch einmal und schau dir das Lämpchen an.",
      "Dritter Halter! Steck vorher das Kabel am Voltmeter vom Anschluss <b>3</b> auf den Anschluss <b>15</b> um. Nimm diesmal ein <b>3,8-V-Lämpchen</b>: Ein 2,5-V-Lämpchen könnte bei so viel Schubs durchbrennen.",
      "Fertig? Mach den Kreis auf und nimm die Batterien aus den Haltern."
    ],
    done: { t: "Du hast echten Schubs mit einem echten Messgerät gemessen. Genau das machen Elektrikerinnen und Elektriker jeden Tag!", mood: "proud" }
  },
  mystery: {
    h2: "Das Nebeneinander-Rätsel",
    intro: "Stell deine <b>Vermutung</b> auf!",
    q: "Pulpo schließt zwei Batterien <b>nebeneinander</b> an, wie Krakenarme: + an + und − an −. Was zeigt das Voltmeter?",
    opts: { same: "1,5 Volt", double: "3 Volt", zero: "0 Volt" },
    test: "Denk an die Wasserrutsche. Zwei Rutschen nebeneinander: Ist eine davon höher?",
    answer: "🔋 <b>1,5 Volt!</b> Zwei Rutschen nebeneinander sind jede genauso hoch wie eine einzelne. Batterien nebeneinander schubsen nicht stärker. Dafür halten sie zusammen länger durch. Für mehr Schubs müssen Batterien in eine <b>Polonaise</b>, + an −.",
    fact: "⚡ <b>Wirklich wahr:</b> Der Zitteraal, ein Fisch aus den Flüssen Südamerikas, kann einen Schlag mit mehr als <b>500 Volt</b> austeilen. Das ist so viel Schubs wie von über 300 AA-Batterien in einer Polonaise! Mit seinen Schlägen jagt er und verteidigt sich.",
    star: "Mit einem Voltmeter sehen wir etwas Unsichtbares: den Schubs in einer Batterie. Menschen haben Messgeräte für Wärme, Wind, Zeit und sogar Erdbeben erfunden. Gibt es etwas Wichtiges, das kein Messgerät jemals messen könnte? Freundlichkeit? Neugier? Was meinst du?"
  },
  draw: {
    h2: "Zeichne ein Schubs-Diagramm",
    intro: [
      "Mal ein Balkendiagramm! Zeichne drei Balken: einen für 1 Batterie, einen für 2, einen für 3. Jeder Balken ist so hoch wie sein Schubs: 1,5, 3 und 4,5 Volt.",
      { t: "Über jeden Balken malst du das Lämpchen: schwach, normal oder superhell. Erkennst du ein Muster?", mood: "think" }
    ],
    check: ["📊 drei Balken", "🔋 1, 2 und 3 Batterien", "📏 1,5, 3 und 4,5 Volt", "💡 wie hell das Lämpchen war"],
    nice: { t: "Höherer Balken, helleres Lämpchen. Das ist ein echtes Forschungsdiagramm!", mood: "proud" },
    file: "schubsometer.png"
  },
  badge: {
    h1: "Der Platschturm leuchtet!", name: "Schubsometer-Profi",
    lines: [
      { t: "Der Platschturm strahlt, und die Kinder sausen wieder die Rutsche hinunter!", mood: "proud" },
      "Heute hast du gelernt: Den Schubs einer Batterie nennt man <b>Spannung</b>. Wir messen sie in <b>Volt</b>, mit einem <b>Voltmeter</b>. Batterien in einer Polonaise zählen ihren Schubs zusammen: 1,5, dann 3, dann 4,5.",
      { t: "Als Nächstes: Der Schubs bringt den Strom zum <b>Fließen</b>. Aber wie viel fließt da? Ich zeige dir meinen Strom-Tacho. Wir sehen uns auf der Karte!", mood: "happy" }
    ]
  }
}});
