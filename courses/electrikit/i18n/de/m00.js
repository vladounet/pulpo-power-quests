/* Mission 0 · Die Schatztruhe — Deutsch */
Quest.i18n.add("de", { m00: {
  pageTitle: "Die Schatztruhe · Mission 0",
  hook: [
    { t: "Funkenprofi, schau mal, was der Sturm an den Strand gespült hat... eine <b>Schatztruhe</b>!", mood: "wow" },
    "Kein Gold, keine Perlen. Sondern etwas viel Besseres: alles, was man zum Erfinden braucht, um Voltopia wieder zum Leuchten zu bringen.",
    { t: "Die Truhe ist dein Experimentierkasten! Wer erfinden will, muss jedes Werkzeug darin kennen. Komm, wir machen sie zusammen auf.", mood: "happy" }
  ],
  hunt: {
    label: "Schatzsuche", h2: "Was steckt in der Truhe?",
    intro: [
      "Mach deinen echten Kasten neben dem Bildschirm auf. Such jeden Schatz in der Kiste und tippe dann auf <b>Gefunden!</b>",
      { t: "Keine Sorge, wenn mal etwas fehlt. Nicht jeder Kasten ist genau gleich. Die Schätze mit ⭐ brauchen wir zuerst.", mood: "think" }
    ],
    found: "Gefunden!", missing: "Nicht in meinem Kasten",
    progress: "Wichtigste Schätze gefunden: {n} von {m}",
    core: "⭐ ganz wichtig",
    done: { t: "Du hast alle wichtigen Schätze! Jeder andere Schatz bekommt später seine eigene Mission. Schau mal, was wir alles bauen werden!", mood: "proud" },
    parts: {
      battery: { name: "Batteriehalter", does: "Hier kommt die AA-Batterie hinein: das <b>Kraftpaket</b>, das den Strom anschubst." },
      socket: { name: "Lampenfassung + Lämpchen", does: "Das Lämpchen leuchtet, wenn Strom hindurchfließt. Such die winzigen Zahlen 2,5 V und 3,8 V darauf." },
      switch: { name: "Schalter", does: "Eine kleine Zugbrücke: Sie öffnet und schließt den Weg für den Strom." },
      wires: { name: "Kabel mit Klemmen", does: "Die Straßen für den Strom. Ihre Metallklemmen beißen sich an den Anschlüssen fest." },
      screwdriver: { name: "Schraubendreher", does: "Damit drehst du die Anschlüsse auf und zu. Klein, aber wichtig!" },
      buzzer: { name: "Summer", does: "Macht laut BZZZ. Perfekt für eine Alarmanlage! (Mission 8)" },
      motor: { name: "Motor + Propeller", does: "Macht aus Strom eine Drehung. Wusch! (Mission 18)" },
      led: { name: "LED", does: "Ein winziges Licht, das den Strom nur in eine Richtung durchlässt. (Mission 7)" },
      magnets: { name: "Magnete", does: "Stabmagnet, Hufeisenmagnet und Ringmagnete mit unsichtbaren Zieh-Kräften. (Mission 14)" },
      compass: { name: "Kompass", does: "Seine Nadel ist ein winziger Magnet und zeigt nach Norden. (Mission 15)" },
      coil: { name: "Spule (Elektromagnet)", does: "Ein Draht, der rundherum aufgewickelt ist. Fließt Strom hindurch, wird er zum Magneten! (Mission 16)" },
      meters: { name: "Messgeräte", does: "Sie messen, wie stark der Strom schubst und wie viel Strom fließt. (Mission 10–11)" },
      rods: { name: "Stäbe + Tücher", does: "Reib sie aneinander, dann gibt's Mini-Blitze: statische Elektrizität. (Mission 1)" }
    }
  },
  jobs: {
    label: "Wer macht was?", h2: "Welches Teil hat welche Aufgabe?",
    intro: "Jedes Teil hat eine Aufgabe. Ich lese dir eine Aufgabe vor, und du suchst das passende Teil aus. Bereit?",
    q: "Aufgabe {n} von {m}",
    list: [
      { q: "Ich <b>schubse</b> den Strom durch den Kreis.", a: "battery" },
      { q: "Ich <b>leuchte</b>, wenn sich der Strom durch mich hindurchzwängt.", a: "socket" },
      { q: "Ich <b>öffne und schließe</b> den Weg, wie eine Zugbrücke.", a: "switch" },
      { q: "Ich bin die <b>Straße</b>, auf der der Strom fließt.", a: "wires" },
      { q: "Ich mache <b>BZZZ</b>, wenn Strom fließt.", a: "buzzer" },
      { q: "Ich <b>drehe</b> mich im Kreis, immer rundherum.", a: "motor" }
    ],
    right: ["Genau!", "Ja!", "Volltreffer!", "Klasse!", "Du kennst dich aus!", "Perfekt!"],
    wrong: { t: "Das nicht! Überleg mal: Was macht dieses Teil in echt?", mood: "think" },
    done: { t: "Sechs von sechs Aufgaben! Du redest ja jetzt schon wie ein echter Erfinderprofi.", mood: "proud" }
  },
  oath: {
    label: "Der Sicherheits-Schwur", h2: "Diesen Schwur leisten alle, die erfinden",
    intro: [
      "Wer erfindet, ist mutig, aber auch vorsichtig. Bevor wir irgendetwas bauen, leisten wir den <b>Sicherheits-Schwur</b>.",
      { t: "Lies jede Regel und tippe auf <b>Warum?</b> Dann drück den Knopf und <b>halte</b> ihn gedrückt. Damit versprichst du es. Und keine gekreuzten Tentakel hinterm Rücken!", mood: "think" }
    ],
    why: "Warum?", hold: "Gedrückt halten ✋", promised: "Versprochen! ✓",
    rules: [
      { rule: "🔋 Wir nehmen nur <b>Batterien</b>. Niemals die Steckdose!", why: "Die Steckdose schubst den Strom etwa 150-mal stärker als unsere Batterie. Das ist so stark, dass sich ein Mensch schwer verletzen kann. Unsere Batterien sind dagegen ganz sanft." },
      { rule: "⚡ Wir verbinden <b>+ und −</b> nie direkt mit einem bloßen Kabel.", why: "Das ist ein <b>Kurzschluss</b>. Der Strom rast herum, und nichts bremst ihn. Dabei können Batterie und Kabel heiß werden." },
      { rule: "🧲 <b>Magnete</b> bleiben weg von Handys, Bankkarten und kleinen Kindern.", why: "Starke Magnete können Handys und Karten durcheinanderbringen. Und kleine Magnete sind gefährlich, wenn ein kleines Kind sie verschluckt." },
      { rule: "🧹 Wenn wir fertig sind: <b>Schalter auf</b>, Batterien raus, alle Teile zurück in die Truhe.", why: "Ein vergessener geschlossener Stromkreis leert die Batterie. Und aufgeräumte Teile gehen nicht verloren. Dann sind sie bereit für die nächste Mission!" }
    ],
    done: { t: "Du hast den Sicherheits-Schwur geleistet! Ich drücke mein offizielles Tentakel-Siegel darauf. 🐙 Jetzt gehörst du zum Erfinder-Team von Voltopia.", mood: "proud" }
  },
  build: {
    intro: "Jetzt richten wir deine Erfinder-Werkstatt ein. Dann kann jede Mission blitzschnell losgehen.",
    steps: [
      "Such dir einen <b>Tisch</b> zum Arbeiten, weit weg von Wasser und Getränken.",
      "Frag einen Erwachsenen nach <b>AA-Batterien</b>. Die sind nicht im Kasten.",
      "Leg in jeden Batteriehalter eine AA-Batterie, <b>+</b> an <b>+</b>.",
      "Sortier die kleinen Teile (Lämpchen, Magnete, Klemmen) in die Fächer der Truhe. Dann rollt nichts weg.",
      "Prüf die Lämpchen: Schau hinein. Der dünne Draht darin (der <b>Glühfaden</b>) darf nicht kaputt sein.",
      "Leg den Schraubendreher griffbereit hin: Damit drehst du die Anschlüsse auf und zu."
    ],
    done: { t: "Deine Werkstatt ist startklar! Jede große Erfindung beginnt auf einem aufgeräumten Tisch.", mood: "proud" }
  },
  mystery: {
    h2: "Das Kraft-Rätsel",
    intro: "Ein letztes Rätsel vor deiner ersten echten Mission. Stell deine <b>Vermutung</b> auf!",
    q: "Wer schubst den Strom stärker: die kleine AA-Batterie aus deinem Kasten oder die Steckdose bei dir zu Hause?",
    opts: { battery: "Die AA-Batterie", same: "Beide ungefähr gleich", socket: "Die Steckdose, und zwar viel stärker" },
    test: "Ein Tipp: Den Schubs des Stroms misst man in <b>Volt</b>. Schau dir deine Batterie genau an: Findest du die Volt-Zahl?",
    answer: "🔌 <b>Die Steckdose, und zwar viel stärker!</b> Eine AA-Batterie schubst mit <b>1,5 Volt</b>. Eine Steckdose in Europa schubst mit <b>230 Volt</b>, also etwa 150-mal so stark. Darum nehmen wir immer nur Batterien.",
    fact: "🇮🇹 <b>Wusstest du das?</b> Das Wort <b>Volt</b> kommt von Alessandro Volta. Der italienische Forscher baute im Jahr 1800 die allererste Batterie. Dafür stapelte er Metallscheiben und Pappscheiben, die in Salzwasser getränkt waren.",
    star: "Such bei dir zu Hause 5 Dinge, die mit Batterien laufen, und 5, die in die Steckdose kommen. Warum brauchen manche Dinge wohl die Steckdose?"
  },
  draw: {
    h2: "Zeichne deine Schätze",
    intro: [
      "Such dir deine <b>drei Lieblingsschätze</b> aus der Truhe aus und zeichne sie.",
      { t: "Schreib oder mal neben jeden, was er deiner <i>Meinung</i> nach kann. Wir finden heraus, ob du recht hast!", mood: "think" }
    ],
    check: ["🧰 drei Schätze aus deinem Kasten", "💭 was jeder Schatz wohl kann", "⭐ Kringel deinen Liebling ein"],
    nice: { t: "Tolle Bilder! Heb sie gut auf und prüf nach den Missionen, ob deine Vermutungen stimmen.", mood: "proud" },
    file: "meine-schaetze.png"
  },
  badge: {
    h1: "Im Hafen gehen die Lichter an!", name: "Schatzwache",
    lines: [
      { t: "Schau! Der Hafen von Voltopia leuchtet wieder. Jetzt finden die Boote nach Hause. Gut gemacht, Schatzwache!", mood: "proud" },
      "Heute hast du alle Schätze in deinem Kasten entdeckt, gelernt, was jedes Teil macht, und den <b>Sicherheits-Schwur</b> geleistet.",
      { t: "Nächste Mission: Haare zu Berge! Wir machen Mini-Blitze, nur mit einem Stab und einem Tuch.", mood: "happy" }
    ]
  }
}});
