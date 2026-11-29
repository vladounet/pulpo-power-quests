/* Mission 3 · Pulpos Geheimcode — Deutsch */
Quest.i18n.add("de", { m03: {
  pageTitle: "Pulpos Geheimcode · Mission 3",
  hook: [
    { t: "Psst, Funkenprofi! Komm näher. Ich verrate dir ein <b>Geheimnis</b>.", mood: "think" },
    "Die Ingenieure von Voltopia bewahren all ihre Pläne in der <b>Bauplan-Bibliothek</b> auf. Ein <b>Bauplan</b> ist eine Zeichnung, die zeigt, wie man etwas baut.",
    { t: "Aber die Pläne sind in einem Geheimcode geschrieben, und der Sturm hat das Codebuch weggeweht! Jetzt kann sie niemand mehr lesen, und die Bibliothek ist dunkel.", mood: "oops" },
    "Jede Batterie und jedes Lämpchen zu zeichnen dauert ewig, sogar mit acht Armen. Deshalb benutzen Ingenieure <b>Schaltzeichen</b>: kleine Zeichen, auf die sich alle geeinigt haben. Knacken wir den Code!"
  ],
  names: { battery: "Batterie", lamp: "Lämpchen", switchOpen: "Offener Schalter", switchClosed: "Geschlossener Schalter", wire: "Kabel" },
  code: {
    label: "Knack den Code", h2: "Finde zu jedem Teil sein Zeichen",
    intro: [
      "Links sind die Teile aus deinem Kasten. Rechts sind ihre <b>Schaltzeichen</b>.",
      { t: "Tippe auf ein Teil und dann auf das Zeichen, das deiner Meinung nach dazugehört. Achte auf die Hinweise!", mood: "think" }
    ],
    parts: "Teile im Kasten", symbols: "Geheimcode",
    hint: "Tippe auf ein Teil, dann auf sein Zeichen", progress: "{n} von 5 geknackt",
    wrong: { t: "Das nicht! Schau nochmal: Welche Form hat das echte Teil?", mood: "think" },
    right: ["Ja!", "Geknackt!", "Code-tastisch!", "Perfekt!", "Super!"],
    done: [
      { t: "Du hast den ganzen Code geknackt! Hier sind meine Lieblings-Hinweise:", mood: "proud" },
      "Das Zeichen für die <b>Batterie</b> hat einen langen Strich und einen kurzen, dicken Strich. Der lange Strich ist das <b>+</b>-Ende.",
      "Das Zeichen für das <b>Lämpchen</b> ist ein Kreis mit einem X, wie ein Glaskolben mit gekreuztem Glühfaden.",
      "Und der <b>Schalter</b> sieht genau aus wie eine Zugbrücke: schräg nach oben, wenn er <b>offen</b> ist, flach, wenn er <b>geschlossen</b> ist."
    ]
  },
  read: {
    label: "Lies den Bauplan", h2: "Leuchtet das Lämpchen?",
    intro: "Jetzt liest du echte Baupläne! Fahr bei jedem die Linien mit dem Finger nach und entscheide: Leuchtet das Lämpchen, oder bleibt es dunkel?",
    yes: "💡 Es leuchtet", no: "🌑 Es bleibt dunkel",
    progress: "{n} von 4 gelöst",
    why: [
      "Der Kreis ist geschlossen und der Schalter auch. Licht!",
      "Der Schalter ist offen: Die Zugbrücke ist oben, also hat der Kreis eine Lücke.",
      "Schau auf die rechte Seite: Da ist eine Lücke im Kabel. Kein Kreis, kein Licht.",
      "Zwei Lämpchen, ein geschlossener Schalter, und der Kreis ist ganz. Beide leuchten!"
    ],
    wrong: { t: "Hmm, fahr es nochmal mit dem Finger nach. Gibt es irgendwo eine Lücke? Ist die Zugbrücke oben oder unten?", mood: "think" },
    done: { t: "Du liest Baupläne wie ein echter Ingenieur! Jetzt bauen wir einen.", mood: "proud" }
  },
  play: {
    blueprint: "Bauplan",
    l1name: "Bau den Bauplan", l2name: "Ein neuer Bauplan",
    l1intro: { t: "Hier ist ein Bauplan aus der Bibliothek. Bau genau das, was er zeigt: Fang beim <b>+</b> der Batterie an und folge den Linien.", mood: "happy" },
    l2intro: { t: "Schau genau hin: Dieser Bauplan ist anders! Wo ist jetzt der Schalter? Bau es genau so, wie der Code es sagt.", mood: "think" },
    l1win: { t: "Genau wie im Bauplan! Du hast den Geheimcode gelesen und gebaut. Level 2 hat einen Trick...", mood: "proud" },
    l2win: [
      { t: "Es funktioniert! Diesmal war der Schalter auf der <b>anderen</b> Seite des Lämpchens, und er schaltet das Licht trotzdem ein und aus.", mood: "wow" },
      "Weißt du, warum? Denk an das große Geheimnis: Eine Lücke, <b>egal wo</b>, stoppt den ganzen Kreis. Also kann der Schalter überall im Kreis sitzen!"
    ],
    mismatch: { t: "Es leuchtet! Aber schau nochmal auf den Bauplan: Der Schalter ist an einer anderen Stelle. Kannst du es genau so bauen, wie der Code es sagt?", mood: "think" },
    hint1: { t: "Der lange Strich der Batterie ist <b>+</b>. Folge der Linie von + zum Schalter, dann zum Lämpchen, dann zurück zu <b>−</b>.", mood: "think" },
    hint2: { t: "Diesmal: <b>+</b> → Lämpchen, Lämpchen → Schalter, Schalter → <b>−</b>. Dann schließ den Schalter!", mood: "think" }
  },
  build: {
    intro: "Echte Ingenieure bauen nach Bauplänen, ganz ohne Bilder. Schaffst du es, diesen hier nur mit dem Geheimcode mit deinem Kasten zu bauen?",
    steps: [
      "Finde die Teile anhand ihrer Zeichen: den Batteriehalter, eine Lampenfassung mit 2,5-V-Lämpchen, den Schalter und 3 Kabel.",
      "Öffne den Schalter (Hebel NACH OBEN), bevor du anfängst.",
      "Fang beim <span class=\"red-dot\"></span> <b>+</b>-Anschluss der Batterie an (der lange Strich im Zeichen). Klemm ein Kabel bis zum Lämpchen.",
      "Folge dem Bauplan: Lämpchen → Schalter. Jede Linie im Plan ist ein Kabel.",
      "Letzte Linie: Schalter → <span class=\"black-dot\"></span> <b>−</b>-Anschluss der Batterie.",
      "Schließ den Schalter. Licht? Du hast es nur mit dem Code gebaut! 🎉",
      "Bonus: Setz den Schalter auf die andere Seite des Lämpchens. Funktioniert es immer noch?"
    ],
    blueprint: "Bau diesen Bauplan",
    done: { t: "Ein echter Ingenieur! Du hast einen Geheimcode in Licht verwandelt.", mood: "proud" }
  },
  mystery: {
    h2: "Das Code-Rätsel",
    intro: "Hier ist ein Rätsel über den Code selbst. Stell deine <b>Vermutung</b> auf!",
    q: "Ingenieure auf der ganzen Welt, von Japan bis Brasilien, benutzen die <i>gleichen</i> Schaltzeichen. Warum?",
    opts: { world: "Damit jeder überall den Plan lesen kann", rule: "Weil Bilder malen verboten ist", secret: "Damit der Strom geheim bleibt" },
    test: "Denk mal nach: Was würde passieren, wenn jedes Land einen anderen Code hätte?",
    answer: "🌍 <b>Damit jeder überall den Plan lesen kann!</b> Ein Bauplan aus der Schweiz kann in Japan gebaut werden, auch wenn die Leute nicht die gleiche Sprache sprechen. Schaltzeichen sind wie eine Sprache ohne Wörter.",
    fact: "🇨🇭 <b>Wusstest du schon?</b> Über die Zeichen entscheidet ein großes Team von Ingenieuren aus aller Welt, die <b>IEC</b> (Internationale Elektrotechnische Kommission). Es gibt sie seit 1906, und heute sitzt sie in Genf in der Schweiz.",
    star: "Erfinde ein eigenes Zeichen für etwas bei dir zu Hause: einen Toaster, einen Ventilator, eine Türklingel... Was macht ein Zeichen für <i>alle</i> leicht verständlich?"
  },
  draw: {
    h2: "Schreib deinen Stromkreis im Geheimcode",
    intro: [
      "Erinnerst du dich an den Stromkreis vom ersten Licht? Zeichne ihn nochmal, aber diesmal <b>nur</b> mit dem Geheimcode.",
      { t: "Nimm die Zeichen-Stempel und zeichne gerade Linien als Kabel. Ingenieure lieben gerade Linien und rechte Winkel!", mood: "think" }
    ],
    check: ["➖ Batterie-Zeichen (langer Strich = +)", "⊗ Lämpchen-Zeichen", "⟋ Schalter-Zeichen", "📐 gerade Kabel-Linien im Kreis"],
    nice: { t: "Das ist ein echter Bauplan! Jeder Ingenieur auf der Welt könnte jetzt deinen Stromkreis bauen.", mood: "proud" },
    file: "geheimcode-bauplan.png"
  },
  badge: {
    h1: "Die Bauplan-Bibliothek leuchtet!", name: "Code-Knacker",
    lines: [
      { t: "Die Lichter der Bibliothek sind zurück, und die Ingenieure können ihre Pläne wieder lesen. Danke, Code-Knacker!", mood: "proud" },
      "Heute hast du gelernt, dass <b>Schaltzeichen</b> ein Geheimcode sind, den alle Ingenieure auf der Welt verstehen, und dass ein <b>Schalter</b> überall im Kreis funktioniert.",
      { t: "Nächste Mission: Wir werden Detektive und finden heraus, welche Dinge den Strom durchlassen. Bring deine Lupe mit!", mood: "happy" }
    ]
  }
}});
