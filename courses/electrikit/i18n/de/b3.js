/* Boss 3 · Das Helligkeits-Rennen — Deutsch */
Quest.i18n.add("de", { b3: {
  pageTitle: "Boss: Das Helligkeits-Rennen · Zone 3",
  label: "Boss von Zone 3",
  art: { dark: "Das Stadion der Leuchtspiele mit einer leeren Ergebnistafel", lit: "Das Stadion der Leuchtspiele, hell erleuchtet, mit voller Ergebnistafel und einem Pokal" },
  hook: [
    { t: "Funkenprofi! Willkommen bei den <b>Leuchtspielen</b>, dem Helligkeits-Rennen von Voltopia. Alle Lampenbauer der Stadt wollen das hellste Stadionlicht bauen.", mood: "wow" },
    "Aber sie streiten sich, <i>warum</i> manche Lampen heller leuchten. Der Kugelfisch sagt: „Mehr Schubs!“ Der Aal sagt: „Dickere Drähte!“ Und jetzt sind alle aufgeblasen und schreien durcheinander.",
    { t: "Das ist die <b>Boss-Mission von Zone 3</b>, ein Bonus für große Spürnasen. Keine Schritt-für-Schritt-Hilfe: nur zwei Messgeräte, ein Dimmer, zwei Widerstände und dein Kopf.", mood: "think" },
    { t: "Messen, aufschreiben und die <b>geheime Regel</b> finden. Genau so arbeiten echte Forscherinnen und Forscher!", mood: "happy" }
  ],
  brief: {
    label: "Einsatzbesprechung", h2: "Was die Jury sehen will",
    intro: "Hier ist die Liste von der Jury der Leuchtspiele. Für jedes Ziel brauchst du etwas, das du im Messgraben gelernt hast.",
    goals: [
      { icon: "📏", t: "<b>Miss</b> einen Widerstand: den <b>Schubs</b> an ihm mit dem Voltmeter und den <b>Strom</b> durch ihn mit dem Amperemeter.", hint: "Das Voltmeter sitzt <i>neben</i> dem Widerstand, ein Anschluss auf jeder Seite. Das Amperemeter kommt <i>in</i> den Kreis, hintereinander." },
      { icon: "🎛️", t: "Bau den <b>Dimmer</b> in den Kreis, damit du den Schubs am Widerstand verändern kannst.", hint: "Mission 12: Mehr Widerstand im Dimmer lässt weniger Schubs für den Widerstand übrig." },
      { icon: "📈", t: "Schreib <b>3 oder mehr</b> Ergebnisse für denselben Widerstand auf, jedes mit anderem Schubs.", hint: "Schieb den Dimmer, dann tippe auf „Aufschreiben“. Verteil deine Ergebnisse: ein paar mit wenig Schubs, ein paar mit viel." },
      { icon: "🛝", t: "Schreib auch Ergebnisse für die <b>enge Rutsche</b> auf, nicht nur für die breite.", hint: "Tausch den Widerstand aus: derselbe Kreis, eine engere Rutsche." },
      { icon: "🚫", t: "Kein Kurzschluss!", hint: "Das Amperemeter hat fast keinen Widerstand. Allein quer an der Batterie ist es ein Kurzschluss." }
    ],
    stars: "Du startest mit ⭐⭐⭐. Jeder Tipp kostet einen Stern. Aber weniger als ⭐ bekommst du nie."
  },
  play: {
    label: "Boss-Mission",
    goalsTitle: "Checkliste der Jury", hint: "💡 Tipp (−1 ⭐)",
    helpDial: "Tippe auf die dunkle Schiene des Dimmers, um den Schieber zu verschieben. Tippe auf „Aufschreiben“, dann kommen die Messwerte in deine Tabelle.",
    intro: { t: "Alles liegt auf dem Brett: Batterie, Dimmer, Amperemeter, Voltmeter, eine breite und eine enge Rutsche. Deine Ergebnistabelle ist darunter. Viel Glück, Spürnase!", mood: "happy" },
    hints: [
      { t: "Bau einen einzigen Kreis: <b>+</b> der Batterie → Dimmer → Amperemeter → breite Rutsche → <b>−</b> der Batterie.", mood: "think" },
      { t: "Jetzt das Voltmeter: Sein <span class=\"red-dot\"></span> roter <b>+</b>-Anschluss kommt an die Seite vom Widerstand, die vom <b>+</b> der Batterie kommt. Sein schwarzer Anschluss an die andere Seite.", mood: "think" },
      { t: "Schieb den Dimmer an drei verschiedene Stellen und schreib jedes Ergebnis auf. Dann bau den Kreis und das Voltmeter an die <b>enge Rutsche</b> um und mach das Ganze noch einmal!", mood: "think" }
    ],
    flipV: { t: "Der Zeiger vom Voltmeter will <b>unter null</b>! Es ist falsch herum angeschlossen. Tausch seine zwei Kabel.", mood: "oops" },
    noFlow: { t: "Das Voltmeter zeigt etwas an, aber das Amperemeter zeigt nichts. Das Amperemeter muss <b>im</b> Kreis sitzen, damit der Strom hindurchfließt.", mood: "think" },
    record: { t: "Beide Messgeräte zeigen etwas an! Tippe auf <b>Aufschreiben</b>, dann kommt das Ergebnis in deine Tabelle.", mood: "wow" },
    slideMore: { t: "Jetzt schieb den Dimmer, um den Schubs zu ändern, und schreib noch ein Ergebnis auf. Achte auf den Strom!", mood: "think" },
    swap: { t: "Tolle Ergebnisse! Jetzt die <b>enge Rutsche</b>: Bau sie statt der breiten in den Kreis, mit dem Voltmeter daneben.", mood: "think" },
    readNow: { t: "Deine Tabelle ist voll! Jetzt sorg dafür, dass beide Messgeräte wieder etwas anzeigen. Dann sieht die Jury es mit eigenen Augen.", mood: "think" },
    win: [
      { t: "Der Jury bleibt die Spucke weg! Das Stadionlicht flammt auf! 🏁", mood: "proud" },
      "Schau dir deine Tabelle an. Mehr <b>Schubs</b> gibt mehr <b>Strom</b>: doppelter Schubs, doppelter Strom. Und bei der <b>engen Rutsche</b> gibt derselbe Schubs nur <b>halb</b> so viel Strom."
    ],
    ohm: [
      { t: "Das ist die geheime Regel! Ein Forscher namens <b>Georg Ohm</b> hat sie vor ungefähr 200 Jahren entdeckt. Heute heißt sie das <b>ohmsche Gesetz</b>.", mood: "wow" },
      { t: "Schubs geteilt durch Strom ergibt den Widerstand, gemessen in <b>Ohm</b>. Deine breite Rutsche hat 10 Ohm, die enge 20 Ohm. Rechne mit deinen eigenen Zahlen nach!", mood: "think" }
    ],
    wide: "BREITE RUTSCHE", narrow: "ENGE RUTSCHE"
  },
  table: {
    title: "📋 Ergebnistabelle",
    write: "✏️ Aufschreiben",
    slide: "Rutsche", push: "Schubs", flow: "Strom",
    X: "Breit", Y: "Eng",
    now: "Jetzt: {v} V und {a} A · Rutsche: {slide}",
    noReading: "Noch kein Messwert: Miss zuerst einen Widerstand.",
    empty: "Noch nichts aufgeschrieben.",
    same: "Dieses Ergebnis steht schon in deiner Tabelle. Schieb zuerst den Dimmer!"
  },
  build: {
    intro: "Jetzt mach das Experiment mit deinem echten Kasten, nur mit der Checkliste der Jury. Du brauchst beide Messgeräte, den Dimmer, zwei Batterien und die Widerstands-Bausteine.",
    steps: [
      "Zuerst die Messgeräte-Regeln: Das Amperemeter kommt immer <b>in</b> den Kreis, nie direkt quer an die Batterie. Stell das Voltmeter zuerst auf <b>15 V</b> und das Amperemeter auf <b>3 A</b>. Bewegt sich der Zeiger kaum, nimm den kleineren Messbereich.",
      "Miss den Schubs an einem Widerstand und den Strom durch ihn.",
      "Schieb den Dimmer und schreib mindestens 3 Ergebnisse in eine Tabelle.",
      "Mach das Ganze noch einmal mit einem anderen Widerstand (in deinem Kasten gibt es einen festen und einen „unbekannten“). Kein zweiter Widerstand? Probier ein Lämpchen: Sein Widerstand wächst, wenn es heiß wird. Darum knickt sein Muster ein bisschen ab!",
      "Deine Zahlen werden nicht genau wie auf dem Bildschirm sein. Echte Batterien und Teile sind nämlich nie perfekt. Siehst du das Muster trotzdem?"
    ],
    done: { t: "Echte Messungen, eine echte Tabelle, ein echtes Muster. Das ist richtige Forschung, Funkenprofi!", mood: "proud" }
  },
  draw: {
    h2: "Zeichne deine Ergebnistabelle",
    intro: [
      "Zeichne deine <b>Ergebnistabelle</b>: den Schubs, den Strom und welche Rutsche du benutzt hast. Wenn du magst, mal den Stromkreis mit seinen Messgeräten dazu.",
      { t: "Bonus: Zeichne ein Diagramm. Der Schubs geht nach rechts, der Strom nach oben. Welche Form ergeben deine Punkte?", mood: "think" }
    ],
    check: ["📋 eine Ergebnistabelle", "📏 Schubs (Volt)", "🛝 Strom (Ampere)", "🔍 das Muster, das du gefunden hast"],
    nice: { t: "Eine Ergebnistabelle, auf die jede Forscherin und jeder Forscher stolz wäre. Die Jury will eine Kopie!", mood: "proud" },
    file: "helligkeits-rennen.png"
  },
  badge: {
    h1: "Zone 3 geschafft!", name: "Messgraben-Champion",
    stars: "Deine Wertung: {stars}",
    lines: [
      { t: "Das Stadion der Leuchtspiele strahlt heller als je zuvor. Und der Kugelfisch und der Aal geben sich die Flosse. <b>Beide</b> hatten recht!", mood: "proud" },
      "Du hast den <b>Messgraben</b> erobert: Schubs, Strom, Widerstand, Dimmer und Sonnenschein. Und das ohmsche Gesetz hast du selbst gefunden, mit echten Messungen.",
      { t: "Als Nächstes kommt die <b>Magnet-Tiefsee</b>. Dort verheddern sich Strom und Magnete miteinander. Wir sehen uns dort, Champion!", mood: "happy" }
    ]
  }
}});
