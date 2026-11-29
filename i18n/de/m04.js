/* Mission 4 · Leiter-Detektive — Deutsch */
Quest.i18n.add("de", { m04: {
  pageTitle: "Leiter-Detektive · Mission 4",
  art: { sign: "DETEKTEI" },
  hook: [
    { t: "Funkenprofi, Notfall! Ich wollte die Lampe in der <b>Detektei</b> reparieren... und dabei ist mir das letzte Ersatzkabel in den Sand gefallen. Weg!", mood: "oops" },
    "Ohne Kabel hat der Kreis eine Lücke, und die Detektei bleibt dunkel. Wir brauchen etwas anderes, das den Strom trägt.",
    { t: "Aber jetzt kommt das Rätsel: <b>Nicht alles</b> lässt Strom durch. Manche Dinge schon, manche nicht. Welche?", mood: "think" },
    "Schnapp dir deine Lupe. Heute sind wir <b>Detektive</b>! 🔍"
  ],
  learn: {
    label: "Detektiv-Schule", h2: "Zwei Arten von Stoffen",
    intro: "Jeder Detektiv muss die Verdächtigen kennen. Dreh die Karten um und lerne die zwei Arten von Stoffen kennen, plus einen schlauen Zwischendrin!",
    flipped: "{n} von 3 umgedreht", done: "Bereit zum Ermitteln! ★", tap: "zum Umdrehen tippen",
    allMet: { t: "Jetzt kennst du die Verdächtigen. Zeit, echte Dinge in meinem Labor zu testen!", mood: "proud" },
    cards: {
      conductor: { icon: "⚡", name: "Leiter", nick: "Der beste Freund des Stroms", back: "Ein <b>Leiter</b> ist ein Stoff, durch den Strom leicht fließen kann. Fast alle <b>Metalle</b> sind tolle Leiter: Kupfer, Eisen, Stahl, Aluminium, Gold... Ihre Elektronen können frei weiterhüpfen." },
      insulator: { icon: "🛑", name: "Isolator", nick: "Die Mauer", back: "Ein <b>Isolator</b> ist ein Stoff, der Strom blockiert. <b>Kunststoff, Gummi, Holz, Glas, Stoff und Papier</b> sind Isolatoren. Sie halten ihre Elektronen so fest, dass nichts fließen kann." },
      graphite: { icon: "✏️", name: "Graphit", nick: "Der Schlaue", back: "Die graue Spitze eines Bleistifts ist aus <b>Graphit</b>. Graphit ist kein Metall, lässt aber trotzdem <i>ein bisschen</i> Strom durch. Er ist ein <b>schwacher Leiter</b>. Achte im Labor auf ihn!" }
    }
  },
  lab: {
    label: "Das Labor", h2: "Teste die Verdächtigen",
    intro: [
      "Das ist mein Labor. Der Stromkreis ist fertig, aber zwischen den zwei <b>Testklemmen</b> ist eine Lücke. Was du in die Klemmen steckst, wird Teil des Kreises!",
      { t: "Tippe auf einen Gegenstand, um ihn einzuklemmen. Schau auf das Lämpchen und entscheide: <b>Leiter</b> oder <b>Isolator</b>?", mood: "think" }
    ],
    tray: "Verdächtige", conductors: "⚡ Leiter", insulators: "🛑 Isolatoren",
    sortC: "⚡ Leiter", sortI: "🛑 Isolator",
    ask: { t: "Schau auf das Lämpchen! Ist der Gegenstand „<b>{name}</b>“ also ein Leiter oder ein Isolator?", mood: "think" },
    pickFirst: "Tippe zuerst auf einen Verdächtigen!",
    progress: "{n} von 8 sortiert",
    wrong: { t: "Hmm, schau nochmal auf das Lämpchen. Licht heißt: Der Strom ist durchgekommen!", mood: "think" },
    done: [
      { t: "Fall gelöst! Alle Verdächtigen sind sortiert.", mood: "proud" },
      "Hast du das Muster entdeckt? Alle guten Leiter waren aus <b>Metall</b>. Kunststoff, Gummi, Holz und Stoff waren alles Isolatoren. Und der schlaue Graphit war ein schwacher Leiter."
    ],
    objects: {
      coin: { name: "Münze", say: "Münzen sind aus Metall, also saust der Strom einfach durch. Leiter!" },
      key: { name: "Schlüssel", say: "Schlüssel sind auch aus Metall. Strom liebt Metall!" },
      clip: { name: "Büroklammer", say: "Eine Büroklammer ist ein gebogener Stahldraht. Stahl ist ein Metall, also leitet sie." },
      spoon: { name: "Metalllöffel", say: "Ein Metalllöffel leitet. Ein Plastiklöffel nicht! Probier beide zu Hause aus." },
      graphite: { name: "Bleistiftspitze (Graphit)", say: "Hast du's gesehen? Das Lämpchen leuchtet nur <i>ein bisschen</i>. Graphit ist ein <b>schwacher Leiter</b>: Er lässt Strom durch, aber nur widerwillig." },
      duck: { name: "Quietscheente", say: "Gummi und Kunststoff halten ihre Elektronen fest. Isolator! Quak." },
      wood: { name: "Holzstück", say: "Trockenes Holz blockiert den Strom. Isolator!" },
      sock: { name: "Socke", say: "Baumwolle und Wolle sind Isolatoren. Deine Socke ist eine Mauer für den Strom." }
    }
  },
  build: {
    intro: "Jetzt verwandelst du deinen Kasten in einen echten <b>Leiter-Tester</b> und ermittelst bei dir zu Hause!",
    steps: [
      "Bau den Stromkreis vom ersten Licht nochmal: Batterie → Schalter → Lämpchen → Batterie. Schließ den Schalter: Licht an.",
      "Klemm das Kabel von <i>einem</i> Anschluss des Lämpchens ab. Klemm ein zweites Kabel an diesen freien Anschluss.",
      "Jetzt hast du zwei lose Kabelenden: Das sind deine <b>Detektiv-Sonden</b>! 🕵️",
      "Halte die beiden Metallenden aneinander. Licht? Dein Tester funktioniert!",
      "Klemm beide Sonden an einen Gegenstand (sie dürfen sich nicht berühren). Licht AN = Leiter. Licht AUS = Isolator."
    ],
    table: "Detektiv-Notizbuch", object: "Gegenstand", guess: "Meine Vermutung", result: "Ergebnis",
    rows: ["Alufolie", "Plastiklöffel", "Metallgabel", "Papier", "Radiergummi", "Spielbaustein", "Bleistiftspitze", "Münze"],
    yourOwn: "deine eigene Idee...",
    score: "Richtig vermutet: {n} von {m}",
    need: "Teste mindestens 4 Gegenstände",
    done: { t: "Was für ein Notizbuch! Du hast dein Zuhause wie ein echter Detektiv untersucht.", mood: "proud" }
  },
  mystery: {
    h2: "Das Rätsel der Kunststoffhülle",
    intro: "Detektiv, hier ist ein Fall für dich. Stell deine <b>Vermutung</b> auf!",
    q: "Schau dir irgendein Kabel an: Das Metall innen ist in eine Hülle aus Kunststoff eingepackt. Warum?",
    opts: { pretty: "Damit Kabel schön bunt sind", safe: "Damit der Strom drinbleibt und unsere Finger sicher sind", fast: "Damit der Strom schneller fließt" },
    test: "Denk ans Labor zurück: Was macht Kunststoff mit dem Strom?",
    answer: "🛡️ <b>Damit der Strom drinbleibt und wir sicher sind!</b> Das Metall innen ist der Leiter: die Straße. Der Kunststoff ist ein Isolator: ein Zaun, der verhindert, dass der Strom in andere Kabel entwischt... oder in uns!",
    fact: "💧 <b>Wichtig:</b> Dein Körper leitet Strom ein bisschen, und <b>nasse</b> Haut leitet viel besser, weil Wasser mit Salz und Schmutz darin ein Leiter ist. Deshalb fassen wir nie die Steckdose oder elektrische Geräte mit nassen Händen an. Die kleinen Batterien in unserem Kasten sind zu schwach, um dir wehzutun. Du kannst also sicher forschen.",
    star: "Elektriker tragen Gummihandschuhe und stehen manchmal auf Gummimatten. Kannst du mit dem, was du heute entdeckt hast, erklären, warum?"
  },
  draw: {
    h2: "Zeichne deine Detektiv-Tabelle",
    intro: [
      "Jeder Detektiv führt eine Akte. Zeichne eine Tabelle: <b>Leiter</b> auf die eine Seite, <b>Isolatoren</b> auf die andere.",
      { t: "Zeichne die Gegenstände, die du getestet hast, und füge deine eigenen Entdeckungen von zu Hause hinzu!", mood: "think" }
    ],
    check: ["⚡ eine Seite für Leiter", "🛑 eine Seite für Isolatoren", "🔍 mindestens 3 Gegenstände pro Seite", "✏️ wohin gehört Graphit?"],
    nice: { t: "Eine erstklassige Akte! Häng sie in deiner Detektei an die Wand.", mood: "proud" },
    file: "detektiv-tabelle.png"
  },
  badge: {
    h1: "Die Detektei leuchtet!", name: "Detektiv-Profi",
    lines: [
      { t: "Wir haben die Lücke mit einer Büroklammer geschlossen, natürlich einem Leiter, und die Detektei leuchtet! Großartige Arbeit, Detektiv.", mood: "proud" },
      "Heute hast du gelernt, dass <b>Leiter</b> (wie Metalle) Strom durchlassen und <b>Isolatoren</b> (wie Kunststoff, Gummi und Holz) ihn blockieren. Darum haben Kabel eine Kunststoffhülle.",
      { t: "Nächste Mission: Was passiert, wenn man <b>zwei</b> Lämpchen anschließt? Polonaise oder Krakenarme... du wirst sehen!", mood: "happy" }
    ]
  }
}});
