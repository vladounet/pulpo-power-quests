/* Mission 4 · Die Spürnasen-Detektei — Deutsch */
Quest.i18n.add("de", { m04: {
  pageTitle: "Die Spürnasen-Detektei · Mission 4",
  art: { sign: "DETEKTEI" },
  hook: [
    { t: "Funkenprofi, Notfall! Ich wollte gerade die Lampe in der <b>Detektei</b> reparieren... und da ist mir das letzte Ersatzkabel in den Sand geplumpst. Weg ist es!", mood: "oops" },
    "Ohne Kabel hat der Kreis eine Lücke, und die Detektei bleibt dunkel. Wir brauchen etwas anderes, das den Strom weiterleitet.",
    { t: "Aber jetzt kommt das Rätsel: <b>Nicht alles</b> lässt Strom durch. Manche Dinge schon, andere nicht. Aber welche?", mood: "think" },
    "Schnapp dir deine Lupe. Heute sind wir <b>Spürnasen</b>! 🔍"
  ],
  learn: {
    label: "Spürnasen-Schule", h2: "Zwei Sorten Stoffe",
    intro: "Wer ermittelt, muss die Verdächtigen kennen. Dreh die Karten um: zwei Sorten Stoffe und ein Trickser dazwischen!",
    flipped: "{n} von 3 umgedreht", done: "Bereit für die Ermittlung! ★", tap: "zum Umdrehen tippen",
    allMet: { t: "Jetzt kennst du die Verdächtigen. Ab in mein Labor, da nehmen wir echte Dinge unter die Lupe!", mood: "proud" },
    cards: {
      conductor: { icon: "⚡", name: "Leiter", nick: "Der beste Freund vom Strom", back: "Ein <b>Leiter</b> ist ein Stoff, durch den Strom leicht fließen kann. (Nein, nicht die Leiter zum Klettern!) Fast alle <b>Metalle</b> sind super Leiter: Kupfer, Eisen, Stahl, Aluminium, Gold... Ihre Elektronen können frei weiterhüpfen." },
      insulator: { icon: "🛑", name: "Nichtleiter", nick: "Die Mauer", back: "Ein <b>Nichtleiter</b> (auch <b>Isolator</b> genannt) ist ein Stoff, der den Strom aufhält. <b>Kunststoff, Gummi, Holz, Glas, Stoff und Papier</b> sind Nichtleiter. Sie halten ihre Elektronen so fest, dass nichts fließen kann." },
      graphite: { icon: "✏️", name: "Graphit", nick: "Der Trickser", back: "Die graue Mine im Bleistift ist aus <b>Graphit</b>. Graphit ist kein Metall, lässt aber trotzdem <i>ein bisschen</i> Strom durch. Er ist ein <b>schwacher Leiter</b>. Behalte ihn im Labor gut im Auge!" }
    }
  },
  lab: {
    label: "Das Labor", h2: "Prüf die Verdächtigen",
    intro: [
      "Willkommen in meinem Labor! Der Stromkreis steht schon, aber zwischen den beiden <b>Testklemmen</b> ist eine Lücke. Was du dort einklemmst, wird ein Teil des Kreises!",
      { t: "Tippe auf einen Gegenstand, dann klemmen wir ihn ein. Schau aufs Lämpchen und entscheide: <b>Leiter</b> oder <b>Nichtleiter</b>?", mood: "think" }
    ],
    tray: "Verdächtige", conductors: "⚡ Leiter", insulators: "🛑 Nichtleiter",
    sortC: "⚡ Leiter", sortI: "🛑 Nichtleiter",
    ask: { t: "Schau aufs Lämpchen! Was meinst du: <b>{name}</b> – Leiter oder Nichtleiter?", mood: "think" },
    pickFirst: "Tippe zuerst auf einen Verdächtigen!",
    progress: "{n} von 8 sortiert",
    wrong: { t: "Hmm, schau noch mal aufs Lämpchen. Leuchtet es, ist der Strom durchgekommen!", mood: "think" },
    done: [
      { t: "Fall gelöst! Alle Verdächtigen sind sortiert.", mood: "proud" },
      "Ist dir was aufgefallen? Alle guten Leiter waren aus <b>Metall</b>. Kunststoff, Gummi, Holz und Stoff waren Nichtleiter. Und der Trickser Graphit war ein schwacher Leiter."
    ],
    objects: {
      coin: { name: "Münze", say: "Münzen sind aus Metall, da saust der Strom einfach durch. Leiter!" },
      key: { name: "Schlüssel", say: "Schlüssel sind auch aus Metall. Strom liebt Metall!" },
      clip: { name: "Büroklammer", say: "Eine Büroklammer ist ein gebogener Draht aus Stahl. Stahl ist ein Metall, also leitet sie." },
      spoon: { name: "Metalllöffel", say: "Ein Metalllöffel leitet. Ein Plastiklöffel nicht! Probier zu Hause mal beide aus." },
      graphite: { name: "Bleistiftmine (Graphit)", say: "Hast du's gesehen? Das Lämpchen glimmt nur <i>ein bisschen</i>. Graphit ist ein <b>schwacher Leiter</b>: Er lässt den Strom durch, aber nur mit Murren." },
      duck: { name: "Quietscheente", say: "Gummi und Kunststoff halten ihre Elektronen fest. Nichtleiter! Quak." },
      wood: { name: "Holzstück", say: "Trockenes Holz hält den Strom auf. Nichtleiter!" },
      sock: { name: "Socke", say: "Baumwolle und Wolle sind Nichtleiter. Deine Socke ist eine Mauer für den Strom." }
    }
  },
  build: {
    intro: "Jetzt machst du aus deinem Kasten einen echten <b>Leiter-Tester</b> und ermittelst bei dir zu Hause!",
    steps: [
      "Bau deinen ersten Stromkreis noch mal: Batterie → Schalter → Lämpchen → Batterie. Schließ den Schalter: Licht an.",
      "Mach das Kabel an <i>einem</i> Anschluss der Lampenfassung ab. Klemm dort ein zweites Kabel an.",
      "Jetzt hast du zwei lose Kabelenden: Das sind deine <b>Spürnasen-Fühler</b>! 🕵️",
      "Halte die beiden Metallenden aneinander. Licht? Dann funktioniert dein Tester!",
      "Klemm beide Fühler an einen Gegenstand (sie dürfen sich nicht berühren). Licht AN = Leiter. Licht AUS = Nichtleiter."
    ],
    table: "Spürnasen-Notizbuch", object: "Gegenstand", guess: "Meine Vermutung", result: "Ergebnis",
    rows: ["Alufolie", "Plastiklöffel", "Gabel aus Metall", "Papier", "Radiergummi", "Plastik-Baustein", "Bleistiftmine", "Münze"],
    yourOwn: "deine eigene Idee...",
    score: "Richtig vermutet: {n} von {m}",
    need: "Teste mindestens 4 Gegenstände",
    done: { t: "Was für ein Notizbuch! Du hast dein Zuhause durchsucht wie eine echte Spürnase.", mood: "proud" }
  },
  mystery: {
    h2: "Das Rätsel der Kunststoffhülle",
    intro: "Hier ist ein neuer Fall für dich, Spürnase. Stell deine <b>Vermutung</b> auf!",
    q: "Schau dir irgendein Kabel an: Das Metall innen steckt in einer Hülle aus Kunststoff. Warum?",
    opts: { pretty: "Damit Kabel schön bunt sind", safe: "Damit der Strom drinbleibt und unsere Finger geschützt sind", fast: "Damit der Strom schneller fließt" },
    test: "Denk ans Labor zurück: Was macht Kunststoff mit dem Strom?",
    answer: "🛡️ <b>Damit der Strom drinbleibt und wir geschützt sind!</b> Das Metall innen ist der Leiter: die Straße. Der Kunststoff ist ein Nichtleiter: ein Zaun. Er passt auf, dass der Strom nicht in andere Kabel abhaut... oder in uns!",
    fact: "💧 <b>Wichtig:</b> Dein Körper leitet Strom ein bisschen, <b>nasse</b> Haut sogar viel besser. Denn Wasser mit Salz und Schmutz darin ist ein Leiter. Darum fassen wir die Steckdose und elektrische Geräte nie mit nassen Händen an. Die kleinen Batterien in unserem Kasten sind zu schwach, um dir wehzutun. Hier kannst du also ohne Gefahr forschen.",
    star: "Elektrikerinnen und Elektriker tragen Gummihandschuhe und stellen sich manchmal auf Gummimatten. Kannst du mit dem, was du heute entdeckt hast, erklären, warum?"
  },
  draw: {
    h2: "Zeichne deine Spürnasen-Tabelle",
    intro: [
      "Jede gute Detektei führt Akten. Zeichne eine Tabelle: <b>Leiter</b> auf die eine Seite, <b>Nichtleiter</b> auf die andere.",
      { t: "Mal die Gegenstände, die du getestet hast. Und schreib deine eigenen Entdeckungen von zu Hause dazu!", mood: "think" }
    ],
    check: ["⚡ eine Seite für Leiter", "🛑 eine Seite für Nichtleiter", "🔍 mindestens 3 Gegenstände pro Seite", "✏️ Wohin gehört Graphit?"],
    nice: { t: "Eine Akte erster Klasse! Häng sie in deiner Detektei an die Wand.", mood: "proud" },
    file: "spuernasen-tabelle.png"
  },
  badge: {
    h1: "Die Detektei leuchtet!", name: "Superspürnase",
    lines: [
      { t: "Wir haben die Lücke mit einer Büroklammer geflickt. Die ist natürlich ein Leiter! Jetzt leuchtet die Detektei. Spitzenarbeit, Spürnase!", mood: "proud" },
      "Heute hast du gelernt: <b>Leiter</b> (wie Metalle) lassen Strom durch. <b>Nichtleiter</b> (wie Kunststoff, Gummi und Holz) halten ihn auf. Darum haben Kabel eine Hülle aus Kunststoff.",
      { t: "Nächste Mission: Was passiert, wenn du <b>zwei</b> Lämpchen anschließt? Polonaise oder Krakenarme... lass dich überraschen!", mood: "happy" }
    ]
  }
}});
