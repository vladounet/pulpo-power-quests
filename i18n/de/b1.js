/* Boss 1 · Der Leuchtturm — Deutsch */
Quest.i18n.add("de", { b1: {
  pageTitle: "Boss: Der Leuchtturm · Zone 1",
  label: "Boss von Zone 1",
  hook: [
    { t: "Funkenprofi... ich hab schlechte Nachrichten. Letzte Nacht ist eine <b>Riesenwelle</b> gegen den Leuchtturm gekracht!", mood: "oops" },
    "Sie hat alle Kabel herausgerissen UND das Kabel an der Tür zerfetzt. Ein Stück davon ist einfach... weg.",
    { t: "Das ist eine <b>Boss-Mission</b>. Diesmal gibt es keine Schritt-für-Schritt-Hilfe. Du brauchst <i>alles</i>, was du in der Funkenbucht gelernt hast.", mood: "think" },
    "Aber ich glaube an dich. Alle acht Arme glauben an dich!"
  ],
  brief: {
    label: "Einsatzbesprechung", h2: "Was der Leuchtturm braucht",
    intro: "Hier ist die Liste aus der Schaltplan-Bibliothek. Lies sie gut durch: Für jedes Ziel brauchst du etwas, das du schon gelernt hast.",
    goals: [
      { icon: "🔗", t: "Flick das kaputte Türkabel: Klemm einen Gegenstand zwischen die Testklemmen.", hint: "Mission 4: Welche Dinge lassen Strom durch?" },
      { icon: "💡", t: "Beide Lampen leuchten <b>hell</b>.", hint: "Mission 5: Bei welcher Schaltung bleiben die Lämpchen hell?" },
      { icon: "🛟", t: "Geht eine Lampe kaputt, <b>leuchtet die andere weiter</b>. Die Schiffe müssen immer ein Licht sehen!", hint: "Mission 5: Polonaise oder Krakenarme?" },
      { icon: "🎚️", t: "Ein einziger Schalter macht <b>alles</b> aus.", hint: "Mission 3: Wo muss der Schalter sitzen, damit jeder Weg durch ihn führt?" },
      { icon: "🚫", t: "Kein Kurzschluss!", hint: "Der Sicherheits-Schwur: nie + direkt mit − verbinden." }
    ],
    stars: "Du startest mit ⭐⭐⭐. Jeder Tipp kostet einen Stern. Aber weniger als ⭐ bekommst du nie."
  },
  play: {
    label: "Boss-Mission", tray: "Gegenstände fürs Türkabel",
    goalsTitle: "Leuchtturm-Checkliste", hint: "💡 Tipp (−1 ⭐)",
    intro: { t: "Alles liegt auf dem Brett. Such einen Gegenstand für die Klemmen aus und verkabel dann alles. Jedes geschaffte Ziel wird grün. Viel Glück!", mood: "happy" },
    hints: [
      { t: "Fang mit dem Kabel an: Klemm einen Gegenstand aus <b>Metall</b> zwischen die Testklemmen. Der Strom aus der Batterie muss zuerst da durch.", mood: "think" },
      { t: "Bau einen Hauptweg: <b>+</b> → Testklemmen → Schalter. Der ganze Strom muss durch diesen Weg, bevor er zu den Lampen kommt.", mood: "think" },
      { t: "Jetzt die Krakenarme: Führ vom Schalter aus <b>zu jeder Lampe ein eigenes Kabel</b>. Und von jeder Lampe ein eigenes Kabel zurück zum <b>−</b>.", mood: "think" }
    ],
    weak: { t: "Hmm, die Lampen glimmen nur ganz schwach. Ist der Gegenstand in den Klemmen ein <i>guter</i> Leiter? Denk an den Trickser aus Mission 4...", mood: "think" },
    blocked: { t: "Mit diesem Gegenstand in den Klemmen bleibt alles dunkel. Ist er ein Leiter oder ein Nichtleiter?", mood: "think" },
    win: [
      { t: "ALLE ZIELE GRÜN! Der Leuchtturm strahlt wie nie zuvor! 🗼✨", mood: "proud" },
      "Du hast das Kabel mit einem Leiter geflickt, die Lampen als Krakenarme geschaltet und den Schalter auf den Hauptweg gesetzt. So arbeiten echte Profis!"
    ],
    test: "Teste es: Schraub eine Lampe heraus und leg den Schalter um!",
    objects: { coin: "Münze", key: "Schlüssel", graphite: "Bleistiftmine", duck: "Quietscheente", sock: "Socke" }
  },
  build: {
    intro: "Bereit für die größte Herausforderung? Bau den Leuchtturm-Stromkreis mit deinem echten Kasten. Nur mit der Checkliste, ganz ohne Schritte!",
    steps: [
      "Zwei zusammengesteckte Batteriehalter geben genug Schubs für zwei Lampen.",
      "Ein Gegenstand aus Metall (eine Münze oder ein Schlüssel) überbrückt die Lücke zwischen zwei Kabelenden: Das ist dein Türkabel.",
      "Beide Lampen leuchten hell.",
      "Schraub eine Lampe heraus: Die andere leuchtet weiter.",
      "Mach den Schalter auf: Alles wird dunkel."
    ],
    done: { t: "Du hast den Boss-Stromkreis in echt gebaut. Mir fehlen die Worte... dabei hätte ich acht Arme zum Jubeln!", mood: "proud" }
  },
  draw: {
    h2: "Zeichne den Schaltplan vom Leuchtturm",
    intro: [
      "Die Bibliothek will eine Kopie haben. Zeichne deinen Leuchtturm-Stromkreis als <b>Schaltplan</b>, im Geheimcode!",
      { t: "Batterie, Testklemmen, Schalter, zwei Lampen... und zeig, welche Wege die Krakenarme sind.", mood: "think" }
    ],
    check: ["🔋 Batterie", "🔗 das Türkabel (Testklemmen)", "🎚️ Schalter auf dem Hauptweg", "💡💡 zwei Lampen, jede an ihrem eigenen Arm"],
    nice: { t: "Ein Schaltplan, wie er in die Bibliothek gehört! Der kommt sofort in einen goldenen Rahmen.", mood: "proud" },
    file: "leuchtturm-schaltplan.png"
  },
  badge: {
    h1: "Zone 1 geschafft!", name: "Funkenbucht-Ass",
    stars: "Deine Wertung: {stars}",
    lines: [
      { t: "Der Leuchtturm strahlt über ganz Voltopia. Schiffe, Fische, sogar verschlafene Meeresschildkröten finden wieder nach Hause. Und das warst DU!", mood: "proud" },
      "Du hast die <b>Funkenbucht</b> erobert: statische Elektrizität, geschlossene Stromkreise, Schaltzeichen, Leiter und Nichtleiter, Reihen- und Parallelschaltung. Ganz schön viel Wissen!",
      { t: "Nächster Halt: die <b>Korallen-Kreuzung</b> mit Treppenhaus-Schaltern, Einbahnstraßen für den Strom und Zitronenbatterien. Wir sehen uns auf der Karte, Champion!", mood: "happy" }
    ]
  }
}});
