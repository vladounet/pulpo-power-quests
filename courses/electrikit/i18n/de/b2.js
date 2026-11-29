/* Boss 2 · Die Ampel von Voltopia — Deutsch */
Quest.i18n.add("de", { b2: {
  pageTitle: "Boss: Die Ampel von Voltopia · Zone 2",
  label: "Boss von Zone 2",
  art: { dark: "Die Seetang-Kreuzung, und überall krachen Fische zusammen", lit: "Die Seetang-Kreuzung mit einer funktionierenden Ampel" },
  hook: [
    { t: "Funkenprofi! An der <b>Seetang-Kreuzung</b> herrscht das reinste Chaos! Das ist die belebteste Kreuzung von Voltopia, und die Ampel ist kaputt.", mood: "oops" },
    "Schwertfische sausen nach links, Seepferdchen schaukeln nach rechts, ein Sardinenschwarm wuselt kreuz und quer... BONK! BONK! BONK!",
    { t: "Das ist die <b>Boss-Mission von Zone 2</b>. Keine Schritt-für-Schritt-Hilfe: Du brauchst deine Schalter, deine Krakenarme und deinen Sicherheits-Schwur.", mood: "think" },
    { t: "Bau Voltopia eine Ampel. Die Fische zählen auf dich!", mood: "happy" }
  ],
  brief: {
    label: "Einsatzbesprechung", h2: "Was die Kreuzung braucht",
    intro: "Hier ist die Liste von den Verkehrsplanern. Für jedes Ziel brauchst du etwas, das du an der Korallen-Kreuzung gelernt hast.",
    goals: [
      { icon: "🔴", t: "Ist der Hebel <b>oben</b>, leuchtet die <b>rote</b> Lampe: Halt!", hint: "Mission 6: Ein Wechselschalter schickt den Strom auf das eine oder das andere Gleis." },
      { icon: "🟢", t: "Ist der Hebel <b>unten</b>, leuchtet die <b>grüne</b> Lampe: Los!", hint: "Mission 6: Was liegt auf dem anderen Gleis?" },
      { icon: "🚦", t: "Nie Rot und Grün <b>gleichzeitig</b>. Das gäbe ein Chaos!", hint: "Jede Lampe sollte an ihrem eigenen Ausgang vom Wechselschalter hängen." },
      { icon: "🌙", t: "Ein Hauptschalter macht nachts die <b>ganze</b> Ampel aus.", hint: "Mission 3: Wo muss ein Schalter sitzen, damit jeder Weg durch ihn führt?" },
      { icon: "🚫", t: "Kein Kurzschluss!", hint: "Der Sicherheits-Schwur: nie + direkt mit − verbinden." }
    ],
    stars: "Du startest mit ⭐⭐⭐. Jeder Tipp kostet einen Stern. Aber weniger als ⭐ bekommst du nie."
  },
  play: {
    label: "Boss-Mission",
    goalsTitle: "Ampel-Checkliste", hint: "💡 Tipp (−1 ⭐)",
    intro: { t: "Alles liegt auf dem Brett: Batterie, Hauptschalter, Wechselschalter, eine rote und eine grüne Lampe. Jedes geschaffte Ziel wird grün. Viel Glück!", mood: "happy" },
    hints: [
      { t: "Fang mit dem Hauptweg an: Batterie <b>+</b> → Hauptschalter → der <b>mittlere</b> Anschluss vom Wechselschalter.", mood: "think" },
      { t: "Jetzt die zwei Gleise: Ein Ausgang vom Wechselschalter führt zur roten Lampe, der andere Ausgang zur grünen Lampe.", mood: "think" },
      { t: "Zum Schluss führst du von <b>jeder</b> Lampe ein eigenes Kabel zurück zum <b>−</b> der Batterie. Dann schließ den Hauptschalter und leg den Hebel um!", mood: "think" }
    ],
    both: { t: "Huch, Rot und Grün gleichzeitig! Die Fische wissen nicht mehr, was sie tun sollen. Jede Lampe braucht ihren <b>eigenen</b> Ausgang vom Wechselschalter.", mood: "oops" },
    swapped: { t: "Es klappt... aber genau verkehrt herum! Hebel oben soll <b>Rot</b> heißen. Vertausch die zwei Gleise.", mood: "think" },
    win: [
      { t: "ROT... GRÜN... ROT... Der Verkehr rollt! Kein Bonk mehr! 🚦", mood: "proud" },
      "Du hast mit einem Wechselschalter die Lampe ausgewählt, jeder Lampe ihren eigenen Weg gegeben und den Hauptschalter dorthin gesetzt, wo jeder Weg durchführt. Echte Verkehrstechnik!"
    ],
    test: "Teste es: Leg den Hebel um. Dann mach den Hauptschalter auf, für den Nachtbetrieb!",
    red: "ROT", green: "GRÜN", main: "HAUPTSCHALTER", lever: "HALT / LOS"
  },
  build: {
    intro: "Jetzt bau eine echte Ampel mit deinem Kasten. Nur mit der Checkliste. Du schaffst das!",
    steps: [
      "Mal ein Lämpchen mit Filzstift rot an und eins grün. Oder halt ein rotes und ein grünes durchsichtiges Bonbonpapier davor.",
      "Hebel in die eine Richtung: Die rote Lampe leuchtet.",
      "Hebel in die andere Richtung: Die grüne Lampe leuchtet.",
      "Rot und Grün leuchten nie zusammen.",
      "Mach den Hauptschalter auf: Die ganze Ampel wird dunkel."
    ],
    done: { t: "Eine echte Ampel, ganz ohne Anleitung gebaut! Die Fische von Voltopia salutieren dir. Mit ihren Flossen.", mood: "proud" }
  },
  draw: {
    h2: "Zeichne den Schaltplan der Ampel",
    intro: [
      "Zeichne deine Ampel als <b>Schaltplan</b>, im Geheimcode: Batterie, Hauptschalter, Wechselschalter und zwei Lampen.",
      { t: "Markier, welche Lampe rot ist und welche grün. Und in welche Richtung der Hebel jeweils zeigt.", mood: "think" }
    ],
    check: ["🔋 Batterie", "🌙 Hauptschalter", "🔀 Wechselschalter", "🔴🟢 zwei Lampen, auf jedem Gleis eine"],
    nice: { t: "Ein Schaltplan, den die Verkehrsplaner für jede Kreuzung in Voltopia abzeichnen werden!", mood: "proud" },
    file: "ampel-schaltplan.png"
  },
  badge: {
    h1: "Zone 2 geschafft!", name: "Korallen-Champion",
    stars: "Deine Wertung: {stars}",
    lines: [
      { t: "An der Seetang-Kreuzung ist wieder Ruhe eingekehrt: Rot heißt Halt, Grün heißt Los. Sogar die Sardinen stellen sich brav an!", mood: "proud" },
      "Du hast die <b>Korallen-Kreuzung</b> erobert: Reihen- und Parallelschaltung, Wechselschalter, LEDs, Alarmanlagen und Zitronenbatterien. Was für eine Reise!",
      { t: "Als Nächstes kommt der <b>Messgraben</b>. Dort messen wir Strom mit echten Messgeräten. Ich leuchte dir den Weg. Bis bald, Champion!", mood: "happy" }
    ]
  }
}});
