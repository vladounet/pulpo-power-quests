/* Mission 3 · Pulpos Geheimcode — Deutsch */
Quest.i18n.add("de", { m03: {
  pageTitle: "Pulpos Geheimcode · Mission 3",
  hook: [
    { t: "Psst, Funkenprofi! Komm mal näher. Ich verrate dir ein <b>Geheimnis</b>.", mood: "think" },
    "In Voltopia bewahren die Ingenieurinnen und Ingenieure alle ihre Pläne in der <b>Schaltplan-Bibliothek</b> auf. Ein <b>Schaltplan</b> ist eine Zeichnung, die zeigt, wie ein Stromkreis gebaut wird.",
    { t: "Aber die Pläne sind in einem Geheimcode geschrieben, und der Sturm hat das Codebuch weggespült! Jetzt kann sie keiner mehr lesen, und in der Bibliothek ist es stockdunkel.", mood: "oops" },
    "Jede Batterie und jedes Lämpchen abzumalen dauert ewig, sogar mit acht Armen. Darum gibt es <b>Schaltzeichen</b>: kleine Zeichen, auf die sich alle geeinigt haben. Los, wir knacken den Code!"
  ],
  names: { battery: "Batterie", lamp: "Lämpchen", switchOpen: "Offener Schalter", switchClosed: "Geschlossener Schalter", wire: "Kabel" },
  code: {
    label: "Knack den Code", h2: "Welches Zeichen gehört zu welchem Teil?",
    intro: [
      "Links siehst du die Teile aus deinem Kasten. Rechts stehen ihre <b>Schaltzeichen</b>.",
      { t: "Tippe auf ein Teil und dann auf das Zeichen, das deiner Meinung nach dazugehört. Achte auf die kleinen Hinweise!", mood: "think" }
    ],
    parts: "Teile im Kasten", symbols: "Geheimcode",
    hint: "Tippe auf ein Teil, dann auf sein Zeichen", progress: "{n} von 5 geknackt",
    wrong: { t: "Das passt nicht! Schau noch mal: Welche Form hat das echte Teil?", mood: "think" },
    right: ["Ja!", "Geknackt!", "Volltreffer!", "Passt genau!", "Klasse!"],
    done: [
      { t: "Du hast den ganzen Code geknackt! Hier sind meine Lieblings-Hinweise:", mood: "proud" },
      "Das Zeichen für die <b>Batterie</b> hat einen langen Strich und einen kurzen, dicken Strich. Der lange Strich ist das <b>+</b>-Ende.",
      "Das Zeichen für das <b>Lämpchen</b> ist ein Kreis mit einem X darin. Wie ein Glaskolben mit gekreuztem Glühfaden.",
      "Und der <b>Schalter</b> sieht aus wie eine Zugbrücke: schräg hochgeklappt, wenn er <b>offen</b> ist, flach, wenn er <b>geschlossen</b> ist."
    ]
  },
  read: {
    label: "Lies den Schaltplan", h2: "Leuchtet das Lämpchen?",
    intro: "Jetzt liest du echte Schaltpläne! Fahr die Linien mit dem Finger nach und entscheide: Leuchtet das Lämpchen, oder bleibt es dunkel?",
    yes: "💡 Es leuchtet", no: "🌑 Es bleibt dunkel",
    progress: "{n} von 4 gelöst",
    why: [
      "Der Kreis ist ganz, und der Schalter ist geschlossen. Licht!",
      "Der Schalter ist offen: Die Zugbrücke ist oben, also hat der Kreis eine Lücke.",
      "Schau auf die rechte Seite: Da hat das Kabel eine Lücke. Kein Kreis, kein Licht.",
      "Zwei Lämpchen, ein geschlossener Schalter, und der Kreis ist ganz. Beide leuchten!"
    ],
    wrong: { t: "Hmm, fahr noch mal mit dem Finger nach. Gibt es irgendwo eine Lücke? Ist die Zugbrücke oben oder unten?", mood: "think" },
    done: { t: "Du liest Schaltpläne wie ein echter Profi! Jetzt bauen wir einen nach.", mood: "proud" }
  },
  play: {
    blueprint: "Schaltplan",
    l1name: "Bau den Schaltplan nach", l2name: "Ein neuer Schaltplan",
    l1intro: { t: "Hier ist ein Schaltplan aus der Bibliothek. Bau genau das nach, was er zeigt: Fang beim <b>+</b> der Batterie an und folge den Linien.", mood: "happy" },
    l2intro: { t: "Schau genau hin: Dieser Schaltplan ist anders! Wo sitzt jetzt der Schalter? Bau alles genau so, wie es der Code sagt.", mood: "think" },
    l1win: { t: "Genau wie im Schaltplan! Du hast den Geheimcode gelesen und nachgebaut. Aber Vorsicht, Level 2 hat einen Haken...", mood: "proud" },
    l2win: [
      { t: "Es klappt! Diesmal saß der Schalter auf der <b>anderen</b> Seite vom Lämpchen. Und trotzdem macht er das Licht an und aus.", mood: "wow" },
      "Weißt du, warum? Denk an das große Geheimnis: Eine Lücke, <b>egal wo</b>, legt den ganzen Kreis lahm. Also darf der Schalter überall im Kreis sitzen!"
    ],
    mismatch: { t: "Es leuchtet! Aber schau noch mal auf den Schaltplan: Der Schalter sitzt woanders. Kannst du es genau so bauen, wie der Code es sagt?", mood: "think" },
    hint1: { t: "Der lange Strich der Batterie ist <b>+</b>. Folge der Linie von + zum Schalter, dann zum Lämpchen, dann zurück zu <b>−</b>.", mood: "think" },
    hint2: { t: "Diesmal: <b>+</b> → Lämpchen, Lämpchen → Schalter, Schalter → <b>−</b>. Dann schließ den Schalter!", mood: "think" }
  },
  build: {
    intro: "Profis bauen nach Schaltplänen, ganz ohne Bilder. Schaffst du das auch? Bau diesen Plan mit deinem Kasten, nur mit dem Geheimcode!",
    steps: [
      "Such die Teile anhand ihrer Zeichen: den Batteriehalter, eine Lampenfassung mit 2,5-V-Lämpchen, den Schalter und 3 Kabel.",
      "Mach den Schalter auf (Hebel NACH OBEN), bevor du loslegst.",
      "Fang am <span class=\"red-dot\"></span> <b>+</b>-Anschluss der Batterie an (der lange Strich im Zeichen). Führe ein Kabel von dort zum Lämpchen.",
      "Folge dem Schaltplan: Lämpchen → Schalter. Jede Linie im Plan ist ein Kabel.",
      "Die letzte Linie: Schalter → <span class=\"black-dot\"></span> <b>−</b>-Anschluss der Batterie.",
      "Schließ den Schalter. Licht? Du hast es nur mit dem Code gebaut! 🎉",
      "Bonus: Setz den Schalter auf die andere Seite vom Lämpchen. Klappt es immer noch?"
    ],
    blueprint: "Bau diesen Schaltplan nach",
    done: { t: "Wie ein echter Profi! Du hast einen Geheimcode in Licht verwandelt.", mood: "proud" }
  },
  mystery: {
    h2: "Das Code-Rätsel",
    intro: "Jetzt ein Rätsel über den Code selbst. Stell deine <b>Vermutung</b> auf!",
    q: "Auf der ganzen Welt, von Japan bis Brasilien, benutzen Ingenieurinnen und Ingenieure die <i>gleichen</i> Schaltzeichen. Warum wohl?",
    opts: { world: "Damit alle überall den Plan lesen können", rule: "Weil Bilder malen verboten ist", secret: "Damit der Strom geheim bleibt" },
    test: "Überleg mal: Was wäre, wenn jedes Land einen anderen Code hätte?",
    answer: "🌍 <b>Damit alle überall den Plan lesen können!</b> Einen Schaltplan aus der Schweiz kann man in Japan nachbauen, auch wenn die Leute dort eine ganz andere Sprache sprechen. Schaltzeichen sind wie eine Sprache ohne Wörter.",
    fact: "🇨🇭 <b>Wusstest du das?</b> Über die Zeichen entscheidet ein großes Team aus Fachleuten aus aller Welt: die <b>IEC</b> (Internationale Elektrotechnische Kommission). Es gibt sie seit 1906, und heute sitzt sie in Genf in der Schweiz.",
    star: "Erfinde ein eigenes Zeichen für ein Gerät bei dir zu Hause: einen Toaster, einen Ventilator, eine Türklingel... Was macht ein Zeichen so einfach, dass <i>alle</i> es verstehen?"
  },
  draw: {
    h2: "Schreib deinen Stromkreis im Geheimcode",
    intro: [
      "Weißt du noch, dein erster Stromkreis mit dem Lämpchen? Zeichne ihn noch mal, aber diesmal <b>nur</b> im Geheimcode.",
      { t: "Nimm die Zeichen-Stempel und zieh gerade Linien als Kabel. Profis lieben gerade Linien und rechte Winkel!", mood: "think" }
    ],
    check: ["➖ Zeichen für die Batterie (langer Strich = +)", "⊗ Zeichen für das Lämpchen", "⟋ Zeichen für den Schalter", "📐 gerade Linien, die einen Kreis bilden"],
    nice: { t: "Das ist ein echter Schaltplan! Jetzt könnte jeder Profi auf der Welt deinen Stromkreis nachbauen.", mood: "proud" },
    file: "geheimcode-schaltplan.png"
  },
  badge: {
    h1: "Die Schaltplan-Bibliothek leuchtet!", name: "Code-Ass",
    lines: [
      { t: "In der Bibliothek brennt wieder Licht, und alle können ihre Pläne wieder lesen. Danke, du Code-Ass!", mood: "proud" },
      "Heute hast du gelernt: <b>Schaltzeichen</b> sind ein Geheimcode, den Fachleute auf der ganzen Welt verstehen. Und ein <b>Schalter</b> funktioniert an jeder Stelle im Kreis.",
      { t: "Nächste Mission: Wir gehen auf Spurensuche und finden heraus, welche Dinge den Strom durchlassen. Bring deine Lupe mit!", mood: "happy" }
    ]
  }
}});
