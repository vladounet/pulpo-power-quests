/* Mission 5 · Polonaise oder Krakenarme? — Deutsch */
Quest.i18n.add("de", { m05: {
  pageTitle: "Polonaise oder Krakenarme? · Mission 5",
  hook: [
    { t: "Funkenprofi! Heute Abend steigt die große Party im <b>Korallen-Tanzsaal</b>. Und dafür brauchen wir <b>zwei</b> Lampen, für jede Seite der Tanzfläche eine!", mood: "wow" },
    "Jetzt kommt's: Es gibt zwei verschiedene Arten, zwei Lämpchen an eine Batterie anzuschließen.",
    { t: "Die <b>Polonaise</b>: Alle hängen in einer langen Schlange hintereinander. Oder die <b>Krakenarme</b>: Jedes Lämpchen bekommt seinen eigenen Arm zurück zur Batterie.", mood: "think" },
    "Die beiden sehen fast gleich aus... aber sie benehmen sich <i>total</i> verschieden. Finden wir heraus, welche besser zur Party passt!"
  ],
  compare: {
    label: "Zwei Arten", h2: "Polonaise oder Krakenarme?",
    series: "🐛 Polonaise", parallel: "🐙 Krakenarme",
    seriesNote: "Ein einziger Weg durch beide Lämpchen.", parallelNote: "Jedes Lämpchen hat seinen eigenen Weg.",
    intro: [
      "Hier sind beide Stromkreise, schon fertig gebaut. Schau dir die Lämpchen an. Leuchten sie gleich <b>hell</b>, oder siehst du einen Unterschied?",
      { t: "Jetzt wird geforscht: <b>Schraub in jedem Stromkreis ein Lämpchen heraus</b> (tippe aufs Glas). Was passiert mit dem <i>anderen</i> Lämpchen?", mood: "think" }
    ],
    seriesOff: { t: "Hui! Bei der Polonaise geht ein Lämpchen aus, und <b>beide</b> sind dunkel! Es gibt nur einen Weg. Eine Lücke, und alles steht still.", mood: "wow" },
    parallelOff: { t: "Bei den Krakenarmen leuchtet das andere Lämpchen einfach weiter! Es hat seinen <b>eigenen</b> Weg zur Batterie.", mood: "wow" },
    done: [
      { t: "Du hast beide Geheimnisse gelüftet!", mood: "proud" },
      "<b>Polonaise</b> (in der Schule heißt das <b>Reihenschaltung</b>): ein einziger Weg. Die Lämpchen teilen sich den Schubs der Batterie. Darum leuchten sie <b>schwächer</b>. Eine Lücke, und alle gehen aus.",
      "<b>Krakenarme</b> (in der Schule heißt das <b>Parallelschaltung</b>): viele Wege. Jedes Lämpchen bekommt den vollen Schubs. Darum leuchten sie <b>hell</b>. Geht eins aus, leuchten die anderen weiter."
    ],
    progress: "Schraub in jedem Stromkreis ein Lämpchen heraus"
  },
  play: {
    l1name: "Bau eine Polonaise", l2name: "Bau Krakenarme",
    l1intro: { t: "Du bist dran! Bau eine <b>Polonaise</b>: Batterie → Lämpchen → Lämpchen → zurück zur Batterie. Ein einziger Weg!", mood: "happy" },
    l2intro: { t: "Jetzt bau <b>Krakenarme</b>: Jedes Lämpchen bekommt eigene Kabel zur Batterie. Tipp: An einen Anschluss passen mehrere Kabel!", mood: "happy" },
    l1win: { t: "Eine perfekte Polonaise! Siehst du? Beide Lämpchen leuchten etwas schwächer. Sie teilen sich den Schubs. Schraub doch mal eins heraus!", mood: "proud" },
    l2win: { t: "Krakenarme! Beide Lämpchen strahlen mit voller Kraft. Schraub eins heraus: Das andere leuchtet weiter. Genau das braucht unsere Party!", mood: "proud" },
    wrongParallel: { t: "Beide Lämpchen leuchten hell. Das sind die <b>Krakenarme</b>! In diesem Level brauchen wir aber die Polonaise: einen einzigen Weg durch beide Lämpchen.", mood: "think" },
    wrongSeries: { t: "Sie leuchten, aber nur schwach. Das ist eine <b>Polonaise</b>. Für Krakenarme braucht jedes Lämpchen <i>eigene</i> Kabel zum <b>+</b>- und zum <b>−</b>-Anschluss.", mood: "think" },
    oneBulb: { t: "Ein Lämpchen leuchtet, aber das andere ist noch nicht im Kreis. Wir brauchen <b>beide</b>!", mood: "think" },
    hint1: { t: "Drei Kabel: <b>+</b> → erstes Lämpchen, erstes Lämpchen → zweites Lämpchen, zweites Lämpchen → <b>−</b>.", mood: "think" },
    hint2: { t: "Vier Kabel: <b>+</b> → Lämpchen 1, <b>+</b> → Lämpchen 2, Lämpchen 1 → <b>−</b>, Lämpchen 2 → <b>−</b>. Zwei Kabel dürfen sich einen Anschluss teilen!", mood: "think" }
  },
  build: {
    intro: "Jetzt steigt die Party in echt! Du brauchst <b>zwei</b> Batteriehalter, die du zusammensteckst. Denn zwei Lämpchen brauchen mehr Schubs.",
    steps: [
      "Steck <b>zwei Batteriehalter</b> zusammen (+ vom einen an − vom anderen) und leg in jeden eine AA-Batterie.",
      "Schraub in <b>zwei Lampenfassungen</b> je ein 2,5-V-Lämpchen.",
      "Polonaise: <b>+</b> der Batterie → Lämpchen 1 → Lämpchen 2 → <b>−</b> der Batterie. Schau, wie hell sie leuchten.",
      "Dreh Lämpchen 1 ein bisschen heraus. Was passiert mit Lämpchen 2? Dann dreh es wieder fest.",
      "Krakenarme: Bau um, sodass jedes Lämpchen zwei eigene Kabel hat: eins zum <b>+</b> und eins zum <b>−</b> der Batterie.",
      "Vergleiche: heller oder schwächer als bei der Polonaise? Dreh wieder Lämpchen 1 heraus. Was passiert mit Lämpchen 2?"
    ],
    done: { t: "Die Partylichter sind startklar! Du hast beide Arten von Stromkreisen mit deinen eigenen Händen gebaut.", mood: "proud" }
  },
  mystery: {
    h2: "Das Haus-Rätsel",
    intro: "Ein Rätsel über <b>dein</b> Zuhause! Stell deine <b>Vermutung</b> auf.",
    q: "Geht zu Hause eine Lampe kaputt, bleiben alle anderen Lampen an. Wie sind die Leitungen in deinem Haus also verlegt?",
    opts: { series: "Als Polonaise (Reihenschaltung)", parallel: "Als Krakenarme (Parallelschaltung)", magic: "Mit Zauberei" },
    test: "Denk an deinen Versuch: In welchem Stromkreis hat das andere Lämpchen weitergeleuchtet?",
    answer: "🐙 <b>Als Krakenarme (Parallelschaltung)!</b> Jede Lampe und jede Steckdose bei dir zu Hause hat ihren eigenen Weg. Darum kannst du das Küchenlicht ausmachen, und der Fernseher läuft trotzdem weiter.",
    fact: "🎄 <b>Wirklich wahr:</b> Früher waren Lichterketten für den Weihnachtsbaum wie eine Polonaise geschaltet. Ging <i>ein</i> winziges Lämpchen kaputt, war die <i>ganze</i> Kette dunkel. Dann hieß es: jedes einzelne Lämpchen prüfen, bis das kaputte gefunden war!",
    star: "Krakenarm-Lämpchen leuchten heller... aber die Sache hat einen Haken: Sie leeren die Batterie <b>schneller</b>, weil sich jeder Arm seinen eigenen Teil vom Strom holt. Was würdest du für eine Taschenlampe auf einer langen Zeltreise nehmen? Und warum?"
  },
  draw: {
    h2: "Zeichne beide Stromkreise",
    intro: [
      "Zeichne die <b>Polonaise</b> auf die eine Seite und die <b>Krakenarme</b> auf die andere. Mit Bildern oder mit den Zeichen aus dem Geheimcode!",
      { t: "Bonus: Mal Pfeile dazu, die bei jedem Stromkreis den Weg des Stroms zeigen.", mood: "think" }
    ],
    check: ["🐛 eine Polonaise (Reihenschaltung)", "🐙 Krakenarme (Parallelschaltung)", "💡 helle oder schwache Lämpchen?", "➡️ Pfeile für jeden Weg"],
    nice: { t: "Wunderschön! Jetzt könntest du das einem Erwachsenen erklären. Echt, probier's mal aus!", mood: "proud" },
    file: "polonaise-oder-krakenarme.png"
  },
  badge: {
    h1: "Der Korallen-Tanzsaal leuchtet!", name: "Partylicht-Profi",
    lines: [
      { t: "Der Tanzsaal leuchtet, und die Fische tanzen! 🐠💃 Und wenn eine Lampe kaputtgeht, feiern alle weiter. Dank deiner Krakenarme!", mood: "proud" },
      "Heute hast du die <b>Reihenschaltung</b> kennengelernt (ein Weg: schwächeres Licht, und alle gehen zusammen aus) und die <b>Parallelschaltung</b> (viele Wege: helleres Licht, und jedes Lämpchen leuchtet für sich).",
      { t: "Damit ist Zone 1 fast geschafft! An der Korallen-Kreuzung warten schon neue Wege für den Strom. Wir sehen uns auf der Karte!", mood: "happy" }
    ]
  }
}});
