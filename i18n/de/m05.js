/* Mission 5 · Polonaise oder Krakenarme — Deutsch */
Quest.i18n.add("de", { m05: {
  pageTitle: "Polonaise oder Krakenarme · Mission 5",
  hook: [
    { t: "Funkenprofi! Heute Abend ist die große Party im <b>Korallen-Tanzsaal</b>, und dafür brauchen wir <b>zwei</b> Lampen, eine für jede Seite der Tanzfläche!", mood: "wow" },
    "Die Sache ist die: Es gibt zwei verschiedene Arten, zwei Lämpchen an eine Batterie anzuschließen.",
    { t: "Die <b>Polonaise</b>: alle in einer langen Reihe, eins nach dem anderen. Oder die <b>Krakenarme</b>: Jedes Lämpchen bekommt seinen eigenen Arm zurück zur Batterie.", mood: "think" },
    "Sie sehen fast gleich aus... aber sie verhalten sich <i>ganz</i> unterschiedlich. Finden wir heraus, welche für die Party am besten ist!"
  ],
  compare: {
    label: "Zwei Arten", h2: "Polonaise oder Krakenarme",
    series: "🐛 Polonaise", parallel: "🐙 Krakenarme",
    seriesNote: "Ein einziger Weg durch beide Lämpchen.", parallelNote: "Jedes Lämpchen hat seinen eigenen Weg.",
    intro: [
      "Hier sind beide Stromkreise, schon fertig gebaut. Schau dir die Lämpchen an. Fällt dir ein Unterschied auf, wie <b>hell</b> sie leuchten?",
      { t: "Jetzt sei ein Forscher: <b>Schraub ein Lämpchen heraus</b> in jedem Stromkreis (tippe auf das Glas) und schau, was mit dem <i>anderen</i> Lämpchen passiert.", mood: "think" }
    ],
    seriesOff: { t: "Wow! Bei der Polonaise gehen <b>beide</b> aus, wenn ein Lämpchen ausgeht! Es gibt nur einen Weg, also stoppt eine Lücke alles.", mood: "wow" },
    parallelOff: { t: "Bei den Krakenarmen leuchtet das andere Lämpchen weiter! Es hat seinen <b>eigenen</b> Weg zur Batterie.", mood: "wow" },
    done: [
      { t: "Du hast beide Geheimnisse entdeckt!", mood: "proud" },
      "<b>Polonaise</b> (Forscher sagen <b>Reihenschaltung</b>): ein Weg. Die Lämpchen teilen sich den Schubs der Batterie, also sind sie <b>dunkler</b>. Eine Lücke, und alle gehen aus.",
      "<b>Krakenarme</b> (Forscher sagen <b>Parallelschaltung</b>): viele Wege. Jedes Lämpchen bekommt den vollen Schubs, also leuchten sie <b>hell</b>. Geht eins aus, leuchten die anderen weiter."
    ],
    progress: "Schraub in jedem Stromkreis ein Lämpchen heraus"
  },
  play: {
    l1name: "Bau eine Polonaise", l2name: "Bau Krakenarme",
    l1intro: { t: "Du bist dran! Bau eine <b>Polonaise</b>: Batterie → Lämpchen → Lämpchen → zurück zur Batterie. Ein einziger Weg!", mood: "happy" },
    l2intro: { t: "Jetzt bau <b>Krakenarme</b>: Jedes Lämpchen bekommt eigene Kabel zur Batterie. Tipp: An einen Anschluss passen mehrere Kabel!", mood: "happy" },
    l1win: { t: "Eine perfekte Polonaise! Siehst du, wie beide Lämpchen etwas dunkler sind? Sie teilen sich den Schubs. Schraub mal eins heraus!", mood: "proud" },
    l2win: { t: "Krakenarme! Beide Lämpchen leuchten mit voller Kraft. Schraub eins heraus: Das andere leuchtet weiter. Genau das braucht die Party!", mood: "proud" },
    wrongParallel: { t: "Beide Lämpchen sind hell: Das sind die <b>Krakenarme</b>! Für dieses Level brauchen wir die Polonaise: einen einzigen Weg durch beide Lämpchen.", mood: "think" },
    wrongSeries: { t: "Sie leuchten, aber schwach: Das ist eine <b>Polonaise</b>. Für Krakenarme bekommt jedes Lämpchen <i>eigene</i> Kabel zum <b>+</b>- und zum <b>−</b>-Anschluss.", mood: "think" },
    oneBulb: { t: "Ein Lämpchen leuchtet, aber das andere ist noch nicht im Kreis. Wir brauchen <b>beide</b>!", mood: "think" },
    hint1: { t: "Drei Kabel: <b>+</b> → erstes Lämpchen, erstes Lämpchen → zweites Lämpchen, zweites Lämpchen → <b>−</b>.", mood: "think" },
    hint2: { t: "Vier Kabel: <b>+</b> → Lämpchen 1, <b>+</b> → Lämpchen 2, Lämpchen 1 → <b>−</b>, Lämpchen 2 → <b>−</b>. Zwei Kabel können sich einen Anschluss teilen!", mood: "think" }
  },
  build: {
    intro: "Zeit für die echte Party! Du brauchst <b>zwei</b> zusammengesteckte Batteriehalter, denn zwei Lämpchen brauchen mehr Schubs.",
    steps: [
      "Steck <b>zwei Batteriehalter</b> zusammen (+ des einen an − des anderen) und leg in jeden eine AA-Batterie.",
      "Schraub in <b>zwei Lampenfassungen</b> je ein 2,5-V-Lämpchen.",
      "Polonaise: <b>+</b> der Batterie → Lämpchen 1 → Lämpchen 2 → <b>−</b> der Batterie. Schau, wie hell sie sind.",
      "Schraub Lämpchen 1 ein bisschen heraus. Was passiert mit Lämpchen 2? Schraub es wieder fest.",
      "Krakenarme: Bau um, sodass jedes Lämpchen zwei eigene Kabel hat, eins zum <b>+</b> und eins zum <b>−</b> der Batterie.",
      "Vergleiche: heller oder dunkler als die Polonaise? Schraub wieder Lämpchen 1 heraus. Was passiert mit Lämpchen 2?"
    ],
    done: { t: "Die Partylichter sind bereit! Du hast beide Arten von Stromkreisen mit deinen eigenen Händen gebaut.", mood: "proud" }
  },
  mystery: {
    h2: "Das Haus-Rätsel",
    intro: "Ein Rätsel über <b>dein</b> Zuhause! Stell deine <b>Vermutung</b> auf.",
    q: "Wenn zu Hause eine Lampe kaputtgeht, bleiben alle anderen Lampen an. Wie ist dein Haus also verkabelt?",
    opts: { series: "Als Polonaise (Reihe)", parallel: "Als Krakenarme (parallel)", magic: "Mit Zauberei" },
    test: "Denk an das, was du gesehen hast: In welchem Stromkreis hat das andere Lämpchen weitergeleuchtet?",
    answer: "🐙 <b>Als Krakenarme (parallel)!</b> Jede Lampe und jede Steckdose bei dir zu Hause hat ihren eigenen Weg. Deshalb kannst du das Küchenlicht ausschalten, und der Fernseher läuft trotzdem weiter.",
    fact: "🎄 <b>Wahre Geschichte:</b> Früher waren Lichterketten für den Weihnachtsbaum als Polonaise verkabelt. Wenn <i>ein</i> winziges Lämpchen kaputtging, war die <i>ganze</i> Kette dunkel, und jemand musste jedes einzelne Lämpchen testen, um das kaputte zu finden!",
    star: "Krakenarm-Lämpchen sind heller... aber es gibt einen Haken: Sie verbrauchen die Batterie <b>schneller</b>, weil jeder Arm seinen eigenen Teil vom Strom nimmt. Was würdest du für eine Taschenlampe auf einer langen Campingreise wählen, und warum?"
  },
  draw: {
    h2: "Zeichne beide Stromkreise",
    intro: [
      "Zeichne die <b>Polonaise</b> auf die eine Seite und die <b>Krakenarme</b> auf die andere. Nimm Bilder oder die Zeichen aus dem Geheimcode!",
      { t: "Bonus: Zeichne Pfeile, die den Weg des Stroms in jedem Stromkreis zeigen.", mood: "think" }
    ],
    check: ["🐛 eine Polonaise (Reihe)", "🐙 Krakenarme (parallel)", "💡 helle oder dunkle Lämpchen?", "➡️ Pfeile für jeden Weg"],
    nice: { t: "Wunderschön! Das könntest du jetzt einem Erwachsenen erklären. Echt, probier's aus!", mood: "proud" },
    file: "polonaise-oder-krakenarme.png"
  },
  badge: {
    h1: "Der Korallen-Tanzsaal leuchtet!", name: "Party-Profi",
    lines: [
      { t: "Der Tanzsaal leuchtet und die Fische tanzen! 🐠💃 Und wenn eine Lampe kaputtgeht, geht die Party weiter, dank deiner Krakenarme.", mood: "proud" },
      "Heute hast du die <b>Reihenschaltung</b> kennengelernt (ein Weg: dunkler, und alle gehen zusammen aus) und die <b>Parallelschaltung</b> (viele Wege: heller, und jedes Lämpchen funktioniert für sich).",
      { t: "Zone 1 ist fast geschafft! Als Nächstes warten neue Wege an der Korallen-Kreuzung. Wir sehen uns auf der Karte!", mood: "happy" }
    ]
  }
}});
