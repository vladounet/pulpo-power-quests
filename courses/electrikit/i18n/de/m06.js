/* Mission 6 · Das Treppenhaus-Rätsel — Deutsch */
Quest.i18n.add("de", { m06: {
  pageTitle: "Das Treppenhaus-Rätsel · Mission 6",
  art: { dark: "Die Treppe im Muschelturm, ganz dunkel", lit: "Die Treppe im Muschelturm, hell erleuchtet" },
  hook: [
    { t: "Funkenprofi, darf ich vorstellen? Das ist <b>Opa Schildkröte</b>. Er wohnt ganz oben im <b>Muschelturm</b>. Eine lange, verschnörkelte Treppe führt hinauf.", mood: "happy" },
    "Jeden Abend knipst er unten das Treppenlicht an und steigt hinauf. Stufe... für Stufe... für Stufe.",
    { t: "Aber oben angekommen, merkt er: Der Schalter ist ganz unten! Also brennt das Licht <b>die ganze Nacht</b>. Oder er tappt im Dunkeln wieder runter. Bonk!", mood: "oops" },
    { t: "Hier kommt das Rätsel: <b>eine Lampe, zwei Schalter</b>. Jeder Schalter soll die Lampe an- <i>und</i> ausmachen können. Schafft ein Stromkreis das?", mood: "think" }
  ],
  junction: {
    label: "Ein neuer Schalter", h2: "Das ist der Wechselschalter",
    intro: [
      "Das ist ein <b>Wechselschalter</b>, kurz <b>Wechsler</b>. Er kann nicht nur auf und zu. Er hat <b>drei</b> Anschlüsse: einen in der Mitte und zwei Ausgänge.",
      { t: "Er funktioniert wie eine Weiche bei der Eisenbahn: Der Hebel schickt den Strom auf Gleis <b>A</b> oder auf Gleis <b>B</b>. Tippe auf den Hebel und schau zu!", mood: "think" }
    ],
    progress: "Leg den Hebel in beide Richtungen um",
    up: { t: "Hebel oben: Der Strom nimmt das <b>obere</b> Gleis. Also leuchtet die obere Lampe.", mood: "wow" },
    down: { t: "Hebel unten: Jetzt nimmt er das <b>untere</b> Gleis! Derselbe Schalter, ein anderer Weg.", mood: "wow" },
    done: [
      { t: "Ein Wechselschalter hält den Strom nie an. Er <b>sucht nur den Weg aus</b>.", mood: "proud" },
      { t: "Und jetzt stell dir <b>zwei</b> Wechselschalter vor. Einer unten an der Treppe, einer oben. Dazwischen zwei Gleise... Hmm! Probieren wir's aus.", mood: "think" }
    ],
    labelA: "GLEIS A", labelB: "GLEIS B"
  },
  play: {
    l1name: "Bau die Treppe fertig", l2name: "Bau alles ganz neu",
    l1intro: { t: "Der untere Schalter hängt schon an der Batterie, der obere an der Lampe. Deine Aufgabe: Leg die <b>zwei Gleise</b> zwischen den Schaltern.", mood: "happy" },
    l2intro: { t: "Jetzt das ganze Treppenhaus, aus dem Nichts! Batterie, zwei Wechselschalter und eine Lampe. Dann testen: Jeder Schalter muss die Lampe an- <i>und</i> ausmachen.", mood: "happy" },
    l1win: { t: "Es klappt! Leg den unteren Schalter um: Das Licht wechselt. Leg den oberen um: Es wechselt wieder! Opa Schildkröte kann jetzt von überall schalten.", mood: "proud" },
    l2win: { t: "Eine echte Treppenhausschaltung, von dir gebaut! Genau so ist das Treppenlicht bei dir zu Hause verkabelt.", mood: "proud" },
    onlyBottom: { t: "Nur der <b>untere</b> Schalter verändert die Lampe. Der obere tut noch gar nichts. Beide Gleise müssen zwischen den zwei Schaltern liegen.", mood: "think" },
    onlyTop: { t: "Nur der <b>obere</b> Schalter verändert die Lampe. Der untere tut noch gar nichts. Beide Gleise müssen zwischen den zwei Schaltern liegen.", mood: "think" },
    always: { t: "Hmm, die Lampe geht gar nicht mehr aus! Der Strom schleicht an den Schaltern vorbei. Verbinde den mittleren Anschluss jedes Schalters mit dem Rest vom Kreis. Und die Ausgänge der beiden Schalter miteinander.", mood: "think" },
    hint1: { t: "Zwei Kabel: den oberen Ausgang des einen Schalters mit dem oberen Ausgang des anderen. Und unten mit unten.", mood: "think" },
    hint2: { t: "Batterie <b>+</b> → Mitte von Schalter 1. Seine zwei Ausgänge → die zwei Ausgänge von Schalter 2. Mitte von Schalter 2 → Lampe → Batterie <b>−</b>.", mood: "think" },
    bottom: "UNTEN", top: "OBEN"
  },
  build: {
    intro: "In deinem Kasten ist nur <b>ein</b> Wechselschalter. Kein Problem: Den zweiten basteln wir selbst, aus zwei Büroklammern und einem Kabel!",
    steps: [
      "Leg eine Batterie in einen Halter und schraub ein Lämpchen in eine Fassung.",
      "Such den <b>Wechselschalter</b> (den mit drei Anschlüssen). Das ist dein unterer Schalter. Verbinde <b>+</b> der Batterie mit seinem mittleren Anschluss.",
      "Der selbst gebastelte obere Schalter: Steck <b>zwei Büroklammern aus Metall</b> durch ein Stück Pappe, einen Finger breit auseinander. Das sind A und B.",
      "Verbinde die zwei Ausgänge des Wechselschalters mit Büroklammer A und Büroklammer B.",
      "Verbinde einen Anschluss vom Lämpchen mit <b>−</b> der Batterie. Klemm noch ein Kabel an den anderen Anschluss vom Lämpchen. Sein freies Metallende ist der Hebel deines oberen Schalters.",
      "Tipp mit dem freien Ende an Büroklammer A, dann an B. Leg auch den echten Schalter um. Kannst du das Licht von beiden Enden an- und ausmachen?"
    ],
    done: { t: "Zwei Schalter, ein Licht! Opa Schildkröte muss nie wieder im Dunkeln klettern.", mood: "proud" }
  },
  mystery: {
    h2: "Der lange Flur",
    intro: "Eine knifflige Frage! Stell deine <b>Vermutung</b> auf.",
    q: "Ein langer Flur hat an jedem Ende einen Schalter <b>und noch einen in der Mitte</b>. Können alle drei Schalter dieselbe Lampe steuern?",
    opts: { yes: "Ja, das geht", no: "Nein, mehr als zwei geht nicht", magic: "Nur mit Zauberei" },
    test: "Denk an die zwei Gleise zwischen den Schaltern. Was wäre, wenn ein Schalter in der Mitte die beiden Gleise vertauschen könnte?",
    answer: "✅ <b>Ja!</b> In der Mitte sitzt ein besonderer Schalter: der <b>Kreuzschalter</b>. Er hat vier Anschlüsse und <b>vertauscht die zwei Gleise</b>. Darum verändert er die Lampe jedes Mal, wenn du ihn umlegst. Davon kannst du so viele einbauen, wie du willst!",
    fact: "🏨 <b>Wirklich wahr:</b> In langen Hotelfluren und großen Treppenhäusern gibt es oft drei, vier oder noch mehr Schalter für dasselbe Licht: zwei Wechselschalter an den Enden und Kreuzschalter dazwischen.",
    star: "In einer Treppenhausschaltung ist jeder Schalter gleich stark. Keiner ist „der Chef“. Kennst du ein Spiel oder eine Mannschaft, in der alle gleich viel zu sagen haben? Ist das eine gute Idee?"
  },
  draw: {
    h2: "Zeichne dein Treppenhaus",
    intro: [
      "Zeichne die Treppe bei <b>dir</b> zu Hause (oder einen Traumturm!), mit einer Lampe, einem Schalter unten und einem Schalter oben.",
      { t: "Dann zeichne die Kabel dazu: die zwei Gleise zwischen den Schaltern. Wenn du magst, mit dem Schaltzeichen für den Wechselschalter!", mood: "think" }
    ],
    check: ["🪜 eine Treppe", "💡 eine Lampe", "🔀 zwei Wechselschalter", "〰️ die zwei Gleise"],
    nice: { t: "Wunderbar! Nach dieser Zeichnung könnte ein Elektriker arbeiten.", mood: "proud" },
    file: "treppenhaus-raetsel.png"
  },
  badge: {
    h1: "Der Muschelturm leuchtet!", name: "Treppenhaus-Genie",
    lines: [
      { t: "Opa Schildkröte hat das Licht oben ausgeknipst. Er sagt danke. Ganz... ganz... langsam. 🐢", mood: "proud" },
      "Heute hast du den <b>Wechselschalter</b> kennengelernt: Er wählt zwischen zwei Wegen. Zwei davon, verbunden durch zwei Gleise, ergeben eine <b>Wechselschaltung</b>. Man sagt auch Treppenhausschaltung.",
      { t: "Nächster Halt: eine Tür, die nur in eine Richtung aufgeht. Unheimlich! Wir sehen uns auf der Karte.", mood: "happy" }
    ]
  }
}});
