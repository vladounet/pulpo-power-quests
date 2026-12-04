/* Mission 14 · Die unsichtbaren Tentakel — Deutsch */
Quest.i18n.add("de", { m14: {
  pageTitle: "Die unsichtbaren Tentakel · Mission 14",
  art: { dark: "Die dunkle Magnet-Tiefsee, ein riesiger Magnetfelsen zieht an Pulpos Arm", lit: "Die Magnet-Tiefsee, ihre unsichtbaren Tentakel leuchten" },
  hook: [
    { t: "Funkenprofi, willkommen in Zone 4: <b>der Magnet-Tiefsee</b>. Das ist der tiefste, dunkelste Ort im ganzen Riff.", mood: "wow" },
    { t: "Und hier unten passiert etwas Unheimliches. Meine Arme werden immer wieder <b>angezogen</b>... von nichts! Schau: Ein Arm klebt an dem großen Felsen, und nichts hält ihn fest!", mood: "oops" },
    "Ach so. Der Felsen ist ein riesiger <b>Magnet</b>, und meine Saugnäpfe kleben an Magneten. Echte Kraken können das übrigens nicht. Meine Saugnäpfe sind nur ein bisschen besonders.",
    { t: "Ein Magnet kann also von Weitem ziehen, ohne etwas zu berühren. Als hätte er <b>unsichtbare Tentakel</b>. Heute machen wir sie sichtbar!", mood: "think" }
  ],
  field: {
    label: "Sieh das Unsichtbare", h2: "Die unsichtbaren Tentakel",
    intro: [
      "Das ist ein Stabmagnet. Ein Ende heißt <b>Nordpol</b>, N, und das andere Ende heißt <b>Südpol</b>, S.",
      { t: "Dieser kleine <b>Kompass</b> hat eine Nadel, die sich drehen kann. Zieh ihn rund um den Magneten und schau, wohin ihr rotes Ende zeigt!", mood: "think" }
    ],
    aria: "Ein Magnet auf einem Blatt Papier. Tippe oder ziehe, um den Kompass um ihn herum zu bewegen.",
    compassAria: "Kompass: Zieh ihn oder bewege ihn mit den Pfeiltasten",
    help: "🖐️ Zieh den Kompass um den Magneten herum, oder tippe irgendwohin, um ihn dort hinzusetzen.",
    goals: { lines: "Finde {n} unsichtbare Tentakel", filings: "Streu Eisenfeilspäne", u: "Probier den Hufeisenmagneten" },
    sprinkle: "✨ Eisenspäne streuen", clear: "🧹 Papier leeren", bar: "Stabmagnet", u: "Hufeisen",
    progress: "Schaff die 3 Ziele",
    first: { t: "Schau! Die Nadel zeigt nicht einfach irgendwohin. Sie folgt einem unsichtbaren Weg. Den habe ich dir blau eingezeichnet.", mood: "wow" },
    found: [
      { t: "Fünf unsichtbare Tentakel! Alle kommen aus dem <b>Nordpol</b>, machen einen Bogen und gehen in den <b>Südpol</b> zurück.", mood: "wow" },
      "Der Raum um einen Magneten, in dem er schieben und ziehen kann, heißt <b>Magnetfeld</b>. Forscher nennen die Tentakel <b>Feldlinien</b>.",
      { t: "Jetzt schauen wir uns <i>alle</i> Linien auf einmal an. Streu die Eisenfeilspäne!", mood: "think" }
    ],
    filings: [
      { t: "Ach du dicker Tintenfisch! Tausende winzige Eisenkrümel, und jeder dreht sich wie eine winzige Kompassnadel. Zusammen malen sie das ganze Feld!", mood: "wow" },
      "Siehst du, wie sie sich an den beiden Enden drängeln? Dort ist der Magnet am <b>stärksten</b>.",
      { t: "Jetzt schalte um auf den <b>Hufeisenmagneten</b> und finde auch seine Tentakel.", mood: "think" }
    ],
    uIntro: { t: "Ein Hufeisenmagnet ist ein gebogener Stabmagnet. So liegen sein Nordpol und sein Südpol nah beieinander. Streu die Späne oder bewege den Kompass herum!", mood: "think" },
    uDone: { t: "Schau dir die Lücke zwischen den beiden Spitzen an: Dort liegen die Linien ganz dicht. Darum kann ein Hufeisenmagnet so gut Dinge packen!", mood: "wow" },
    done: { t: "Du hast das Unsichtbare sichtbar gemacht. Das ist echte Forschung!", mood: "proud" }
  },
  poles: {
    label: "Das Pol-Spiel", h2: "Kleben oder schubsen?",
    intro: [
      "Die beiden Enden eines Magneten heißen <b>Pole</b>: der Nordpol und der Südpol.",
      { t: "Jetzt ein Spiel. Ich schiebe zwei Dinge aufeinander zu. Du rätst: Werden sie <b>zusammenkleben</b> oder sich <b>wegschubsen</b>?", mood: "think" }
    ],
    aria: "Zwei Magnete, die sich gegenüberliegen",
    stick: "🤝 Sie kleben", push: "💨 Sie schubsen sich weg", more: "Nächstes Paar ▸",
    round: "Paar {n} von {m} · {s} richtig",
    yes: { t: "Richtig!", mood: "proud" },
    no: { t: "Überraschung!", mood: "oops" },
    why: {
      opposite: { t: "Ein Nordpol und ein Südpol: <b>Ungleiche</b> Pole holen sich ganz nah heran. KLACK! Forscher sagen, sie <b>ziehen sich an</b>.", mood: "wow" },
      same: { t: "Zwei <b>gleiche</b> Pole schubsen sich weg. BOING! Forscher sagen, sie <b>stoßen sich ab</b>. Mit echten Magneten kannst du das Schubsen spüren!", mood: "wow" },
      clip: { t: "Eine Büroklammer ist kein Magnet, nur Eisen. Und ein Magnet zieht Eisen mit <b>jedem</b> seiner Pole an. Davon können meine Saugnäpfe ein Lied singen!", mood: "happy" }
    },
    done: [
      { t: "Hier ist also die geheime Regel: <b>Ungleiche Pole ziehen sich an, gleiche Pole stoßen sich ab</b>.", mood: "proud" },
      "Und nur ein Magnet kann einen anderen Magneten wegschubsen. Normales Eisen wird immer angezogen, egal welches Ende in die Nähe kommt."
    ]
  },
  build: {
    intro: "Jetzt schauen wir uns die unsichtbaren Tentakel in echt an! Du brauchst den <b>Stabmagneten</b>, den <b>Hufeisenmagneten</b>, die <b>Eisenfeilspäne</b>, den <b>Kompass</b> und ein weißes Blatt Papier. Bitte einen Erwachsenen, in der Nähe zu bleiben.",
    steps: [
      "Zuerst die Magnet-Regeln: Halte Magnete fern von <b>Handys</b>, Tablets, Bankkarten und von allen, die einen <b>Herzschrittmacher</b> haben. Magnete können sie beschädigen.",
      "Leg den Stabmagneten auf den Tisch und das Papier flach darüber. Die Späne dürfen den Magneten selbst <b>nie</b> berühren: Sie bleiben kleben und gehen ganz schwer wieder ab.",
      "Streu die Eisenfeilspäne vorsichtig aus ein bisschen Höhe auf das Papier. Dann klopf mit einem Finger sanft aufs Papier. Schau, wie die Linien erscheinen!",
      "Wo drängeln sich die Linien? Wo machen sie einen Bogen? Jetzt probier es mit dem Hufeisenmagneten unter dem Papier.",
      "Beweg den Kompass langsam um den Magneten herum. Folgt seine Nadel den Linien aus Spänen?",
      "Aufräumen: Falte das Papier zu einem Trichter und schütte die Späne zurück in ihre Dose. Wasch dir die Hände. Und reib dir vorher nicht die Augen!",
      "Leg jeden Magneten zurück in den Kasten. Kleine Magnete gehören <b>nie</b> in den Mund: Wenn ein kleines Geschwisterkind zwei verschluckt, können sie sich im Bauch zusammenklemmen. Das ist sehr gefährlich."
    ],
    troubleList: [
      "Kein Muster? Klopf noch ein bisschen aufs Papier, oder nimm weniger Späne.",
      "Überall Späne? Gib Papier und Späne in eine durchsichtige Plastiktüte, mach sie zu und leg die Tüte auf den Magneten. Ganz ohne Sauerei!",
      "Keine Eisenfeilspäne? Nimm nur den Kompass: Leg ihn an eine Stelle und mal einen kleinen Pfeil aufs Papier, dorthin, wo die Nadel zeigt. Dann schieb ihn ein Stückchen weiter und mach es noch mal. Verbinde die Pfeile, und schon hast du eine Feldlinie gezeichnet!"
    ],
    done: { t: "Du hast ein Magnetfeld mit eigenen Augen gesehen. Das haben die meisten Menschen noch nie!", mood: "proud" }
  },
  mystery: {
    h2: "Das Rätsel vom zerbrochenen Magneten",
    intro: "Stell deine <b>Vermutung</b> auf!",
    q: "Hoppla! Pulpo lässt einen Stabmagneten fallen, und er bricht genau in der Mitte durch, zwischen N und S. Was bekommst du?",
    opts: { two: "Zwei kleinere Magnete, jeder mit N und S", alone: "Einen Nordpol allein und einen Südpol allein", none: "Gar keinen Magneten mehr" },
    test: "Ein Tipp: In einem Magneten ist es so, als lägen Millionen winzige Magnete in einer Reihe, alle in dieselbe Richtung. Was passiert, wenn du diese Reihe in der Mitte durchschneidest?",
    answer: "🧲 <b>Zwei kleinere Magnete!</b> Jedes Stück bekommt sofort einen eigenen Nordpol und einen eigenen Südpol. Schneide sie immer wieder durch: Jedes Stück, egal wie winzig, hat immer noch zwei Pole.",
    fact: "🔭 <b>Wirklich wahr:</b> Seit fast 100 Jahren suchen Forscher nach einem Magneten mit nur <b>einem</b> Pol. Sie nennen ihn <b>Monopol</b>. Gefunden hat ihn noch niemand.",
    star: "Nord und Süd gibt es immer nur zusammen. Das eine geht nicht ohne das andere. Fallen dir andere Dinge ein, die nur mit ihrem Gegenteil Sinn ergeben, wie oben und unten? Wüsstest du, was Licht ist, wenn es kein Dunkel gäbe?"
  },
  draw: {
    h2: "Zeichne die unsichtbaren Tentakel",
    intro: [
      "Zeichne die Feldlinien, die du gesehen hast: den Magneten mit N und S und die Linien, die im Bogen von einem Pol zum anderen laufen.",
      { t: "Bonus: Zeichne auch die Linien vom Hufeisenmagneten, und mal kleine Pfeile dazu, die von Nord nach Süd zeigen!", mood: "think" }
    ],
    check: ["🧲 der Magnet", "🔴 N und 🔵 S", "🌀 Feldlinien im Bogen", "➡️ Pfeile von N nach S"],
    nice: { t: "Wunderschön! Die Linien sehen aus wie echte Eisenspäne.", mood: "proud" },
    file: "unsichtbare-tentakel.png"
  },
  badge: {
    h1: "Die Tiefsee leuchtet!", name: "Magnet-Spürnase",
    lines: [
      { t: "Schau! Die Magnet-Tiefsee ist voller leuchtender Tentakel. Und jetzt weiß ich auch, warum mein Arm immer angezogen wurde.", mood: "proud" },
      "Heute hast du gelernt: Ein Magnet hat zwei <b>Pole</b>, den Nordpol und den Südpol. Ungleiche Pole ziehen sich an, gleiche Pole stoßen sich ab. Und um jeden Magneten herum ist ein unsichtbares <b>Magnetfeld</b>. Eisenfeilspäne und Kompasse können es zeigen.",
      { t: "Als Nächstes: Hier unten ist es so dunkel, dass ich mich ständig verirre. Kann uns ein Magnet den Weg zeigen? Wir sehen uns auf der Karte!", mood: "happy" }
    ]
  }
}});
