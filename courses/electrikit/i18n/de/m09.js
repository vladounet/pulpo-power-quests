/* Mission 9 · Zitronen-Power — Deutsch */
Quest.i18n.add("de", { m09: {
  pageTitle: "Zitronen-Power · Mission 9",
  art: { dark: "Das leere Batterielager", lit: "Das Batterielager, voller Zitronen-Power" },
  hook: [
    { t: "Funkenprofi, Notfall! Das <b>Batterielager</b>, in dem Voltopia seine Ersatzbatterien aufbewahrt, ist <b>leer</b>. Keine einzige Batterie mehr!", mood: "oops" },
    "Ich habe nur noch einen Korb Zitronen aus der Zitronenlagune. Und ein paar Metallstreifen aus deinem Kasten...",
    { t: "Moment mal. Was <i>ist</i> eigentlich eine Batterie? Was steckt da drin, das Strom macht?", mood: "think" },
    { t: "Ich habe eine verrückte Idee. Was, wenn wir eine Batterie aus <b>Obst</b> bauen?", mood: "wow" }
  ],
  inside: {
    label: "In einer Batterie", h2: "Drei Zutaten",
    intro: "Jede Batterie braucht nur drei Zutaten. Dreh die Karten um und lerne sie kennen!",
    tap: "zum Umdrehen tippen", flipAll: "Alle 3 Karten umdrehen", flipped: "{n} von 3 umgedreht", done: "Alle umgedreht! ★",
    allMet: [
      { t: "Zwei verschiedene Metalle und ein Saft dazwischen. Das ist schon das ganze Rezept!", mood: "proud" },
      "In deiner AA-Batterie steckt dasselbe Rezept. Nur ordentlich verpackt in einer Röhre aus Metall."
    ],
    cards: {
      zinc: { name: "Zink", nick: "Der Spender", back: "Dieses graue Metall <b>gibt</b> nach und nach winzige Teilchen <b>ab</b>. Die heißen <b>Elektronen</b>. Das Zink wird zur <b>−</b>-Seite der Batterie." },
      copper: { name: "Kupfer", nick: "Der Fänger", back: "Zu diesem orangefarbenen Metall wollen die Elektronen hin. Das Kupfer wird zur <b>+</b>-Seite der Batterie." },
      juice: { name: "Zitronensaft", nick: "Der Vermittler", back: "Zwischen die beiden Metalle gehört eine saure Flüssigkeit. Die heißt <b>Elektrolyt</b>. Zitronensaft ist perfekt: Durch ihn wandern winzige geladene Teilchen von einem Metall zum anderen." }
    }
  },
  lab: {
    label: "Das Zitronen-Labor", h2: "Bau eine Zitronenbatterie",
    intro: [
      "Willkommen in meinem Zitronen-Labor! In jeder Zitrone stecken ein Kupferstreifen (<b>+</b>) und ein Zinkstreifen (<b>−</b>). Nimm Zitronen dazu und such aus, was du anschließt.",
      { t: "Aufgabe 1: <b>Miss</b> eine Zitrone mit dem Spannungsmessgerät. Wie viel Schubs gibt sie?", mood: "think" }
    ],
    add: "+ Zitrone dazu", remove: "− Weg damit", flipLemon: "Tippe auf eine Zitrone, um sie umzudrehen",
    connect: "Anschließen an:", meter: "Spannungsmesser", led: "LED", bulb: "Lämpchen",
    volts: "{v} Volt",
    goals: { measure: "Miss eine Zitrone", led: "Bring die LED zum Leuchten", bulb: "Probier das Lämpchen" },
    one: { t: "Rund <b>0,9 Volt</b> aus einer einzigen Zitrone! Eine AA-Batterie hat 1,5 Volt. Nicht schlecht für ein Stück Obst!", mood: "wow" },
    ledGoal: { t: "Aufgabe 2: Bring die <b>LED</b> zum Leuchten. Eine LED braucht etwa 2 Volt Schubs. Wie viele Zitronen brauchst du dafür?", mood: "think" },
    tooWeak: { t: "Noch nicht genug Schubs: Die LED braucht etwa 2 Volt. Hol noch eine Zitrone in die Polonaise!", mood: "think" },
    backwards: { t: "Eine Zitrone sitzt <b>falsch herum</b>! Sie schubst gegen ihre Nachbarin, und die beiden heben sich auf. Tippe sie an und dreh sie um.", mood: "oops" },
    ledOn: { t: "Sie leuchtet! Nur ein schwaches Glimmen, aber das ist <b>Zitronenstrom</b>! Zitronen hintereinander zählen ihren Schubs zusammen. Genau wie Batterien.", mood: "wow" },
    bulbGoal: { t: "Aufgabe 3: Jetzt probier das <b>Lämpchen</b> mit all deinen Zitronen.", mood: "think" },
    bulbOff: [
      { t: "Nichts. Das Lämpchen bleibt stockdunkel, trotz ordentlich Schubs!", mood: "oops" },
      { t: "Das liegt daran: Zitronen geben genug <b>Schubs</b> für eine LED, aber nur ein winziges <b>Rinnsal</b> Strom. Ein Lämpchen ist durstig: Es braucht hundertmal mehr.", mood: "think" }
    ],
    progress: "Schaff die 3 Labor-Aufgaben",
    done: { t: "Drei Versuche, drei Entdeckungen. Du bist ein echtes Batterie-Genie!", mood: "proud" }
  },
  build: {
    intro: "Jetzt bauen wir eine echte Zitronenbatterie! Du brauchst <b>3 oder 4 Zitronen</b> und die Kupfer- und Zinkstreifen aus deinem Kasten. Am besten ist ein Erwachsener in der Nähe.",
    steps: [
      "Roll jede Zitrone fest drückend über den Tisch. So geht innen etwas kaputt, und sie wird saftiger.",
      "Steck in jede Zitrone einen <b>Kupfer</b>streifen und einen <b>Zink</b>streifen, etwa zwei Finger breit auseinander. Sie dürfen sich nicht berühren!",
      "Miss eine Zitrone: den <span class=\"red-dot\"></span> roten Anschluss vom Spannungsmessgerät ans Kupfer, den schwarzen ans Zink. Stell den Messbereich auf <b>3 V</b>. Was zeigt es an?",
      "Bau eine Polonaise: Verbinde das <b>Kupfer</b> von Zitrone 1 mit dem <b>Zink</b> von Zitrone 2, und so weiter. Miss noch einmal!",
      "Verbinde das freie Kupferende mit dem <span class=\"red-dot\"></span> roten Anschluss der LED und den schwarzen Anschluss der LED mit dem freien Zinkende. Mach das Zimmer dunkel. Siehst du ein Glimmen?",
      "Wenn du fertig bist, wirf die Zitronen weg. <b>Nicht essen!</b> Das Metall gelangt in den Saft. Wasch dir die Hände."
    ],
    done: { t: "Du hast Strom aus Obst gemacht! Alessandro Volta wäre stolz auf dich.", mood: "proud" }
  },
  mystery: {
    h2: "Das Kartoffel-Rätsel",
    intro: "Stell deine <b>Vermutung</b> auf!",
    q: "Wir tauschen die Zitronen gegen <b>Kartoffeln</b>. Was passiert?",
    opts: { works: "Es klappt immer noch", nothing: "Gar nichts", explode: "Die Kartoffeln explodieren" },
    test: "Denk an die drei Zutaten. Ist in einer Kartoffel auch Saft?",
    answer: "🥔 <b>Es klappt immer noch!</b> Auch eine Kartoffel steckt voller Saft. Also wird aus Zink plus Kupfer plus Kartoffel eine Batterie. Äpfel, Orangen und sogar saure Gurken gehen auch. Forscher haben herausgefunden: Eine <b>gekochte</b> Kartoffel klappt sogar noch besser!",
    fact: "⚡ <b>Wirklich wahr:</b> Die allererste Batterie baute Alessandro Volta im Jahr 1800. Er stapelte Scheiben aus Zink und Kupfer und legte dazwischen Stoff, getränkt in Salzwasser. Nach ihm ist das <b>Volt</b> benannt... und auch <b>Volt</b>opia!",
    star: "Eine Zitronenbatterie macht Spaß. Aber um ein Handy aufzuladen, bräuchtest du Tausende Zitronen. Jede Art, Strom zu machen, hat gute und schlechte Seiten. Wenn du eine neue Batterie erfinden könntest: Woraus würdest du sie bauen? Und warum?"
  },
  draw: {
    h2: "Zeichne ein Obstbatterie-Plakat",
    intro: [
      "Mach ein Plakat, das die Obstbatterie erklärt: die Zitronen in einer Reihe, die Kupfer- und Zinkstreifen, die Kabel und die leuchtende LED.",
      { t: "Beschrifte die <b>+</b>- und die <b>−</b>-Seite. Bonus: Zeichne deine eigene Idee für eine Obst- oder Gemüsebatterie!", mood: "think" }
    ],
    check: ["🍋 Zitronen in einer Reihe", "🟧 Kupfer (+)", "⬜ Zink (−)", "🔴 eine leuchtende LED"],
    nice: { t: "Was für ein Plakat! Das hänge ich im Batterielager auf.", mood: "proud" },
    file: "zitronen-power.png"
  },
  badge: {
    h1: "Das Batterielager ist voll!", name: "Obststrom-Genie",
    lines: [
      { t: "Das Batterielager leuchtet wieder, und es duftet herrlich nach Zitrone! 🍋", mood: "proud" },
      "Heute hast du gelernt: Eine <b>Batterie</b> ist Chemie. Zwei verschiedene Metalle und ein Saft dazwischen. Mehr Zellen hintereinander geben mehr <b>Schubs</b> (Volt). Aber Obst liefert nur ein winziges <b>Rinnsal</b> Strom.",
      { t: "Jetzt fehlt nur noch der Boss von Zone 2: Die belebteste Kreuzung von Voltopia braucht eine Ampel. Wir sehen uns auf der Karte!", mood: "happy" }
    ]
  }
}});
