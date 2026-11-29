/* Mission 2 · Es werde Licht! — Deutsch */
Quest.i18n.add("de", { m02: {
  pageTitle: "Es werde Licht! · Mission 2",
  art: { dark: "Der dunkle Leuchtturm", lit: "Der Leuchtturm strahlt", bonk: "BONK!" },
  hook: [
    { t: "Ach du dicker Tintenfisch, Funkenprofi! Da bist du ja!", mood: "wow" },
    "Letzte Nacht ist ein Riesensturm durch <b>Voltopia</b> gefegt, meine Stadt im Korallenriff. Er hat alle Kabel am Meeresgrund durcheinandergewirbelt.",
    { t: "Jetzt ist der Leuchtturm dunkel, und die Nachtfische knallen gegen die Felsen. <i>Bonk. Bonk. Bonk.</i>", mood: "oops" },
    "Ich habe acht Arme, aber ich brauche einen klugen Kopf. Hilfst du mir, das Licht zurückzuholen?"
  ],
  loop: {
    label: "Das große Geheimnis", h2: "Strom braucht einen Kreis",
    hint: "Tippe auf das kaputte Stück und schließ den Kreis!", found: "Du hast das große Geheimnis gelüftet! ★",
    battery: "BATTERIE", gap: "LÜCKE!", gapAria: "Kaputtes Kabelstück. Tippe, um den Kreis zu schließen.",
    intro: [
      "Hier kommt das größte Geheimnis des Stroms: Er fließt nur, wenn er <b>einmal ganz herum</b> kann. Raus aus der Batterie und wieder hinein.",
      "So einen geschlossenen Weg nennt man <b>Stromkreis</b>: einen Rundweg, auf dem der Strom fließen kann. Da steckt schon das Wort <i>Kreis</i> drin!",
      { t: "Aber schau, der Sturm hat ein Stück zerbrochen! Tippe darauf und schließ den Kreis.", mood: "think" }
    ],
    learned: [
      { t: "WOW! Hast du das gesehen? Der Kreis ist zu, und <i>alle</i> kleinen blauen Punkte flitzen gleichzeitig los!", mood: "wow" },
      "Diese Punkte sind <b>Elektronen</b>: winzige Strom-Teilchen, viel zu klein zum Sehen. Die Batterie schubst sie hinaus, durch das Lämpchen und wieder nach Hause.",
      { t: "Tippe noch mal auf das Stück, dann ist die Lücke wieder offen. Pass gut auf: Bleiben die Punkte <i>nur an der Lücke</i> stehen oder <i>überall</i>?", mood: "think" }
    ],
    again: { t: "Kreis zu, Licht an! Und rundherum geht's.", mood: "happy" },
    stopped: { t: "Sie bleiben <b>überall</b> stehen! Eine winzige Lücke, egal wo, legt den ganzen Kreis lahm. Das ist das große Geheimnis!", mood: "proud" }
  },
  parts: {
    label: "Die Strom-Bande", h2: "Vier Teile, ein Team",
    intro: "Jeder Stromkreis braucht ein Team. Tippe auf die Karten und lerne die <b>Strom-Bande</b> kennen. Sie sehen aus wie die grünen Teile in deinem Kasten!",
    flipAll: "Alle 4 Karten umdrehen", flipped: "{n} von 4 umgedreht", done: "Die ganze Bande ist da! ★", tap: "zum Umdrehen tippen",
    allMet: { t: "Jetzt kennst du die ganze Strom-Bande! Die Batterie schubst, die Kabel leiten, das Lämpchen leuchtet und der Schalter bestimmt. Ab an die Arbeit!", mood: "proud" },
    cards: {
      battery: { name: "Batterie", nick: "Das Kraftpaket", back: "In einer <b>Batterie</b> steckt gespeicherte Energie. Damit <b>schubst</b> sie den Strom durch den Kreis. Sie hat zwei Enden: <b>+</b> (Plus) und <b>−</b> (Minus). Der Strom fließt an einem Ende hinaus und muss am anderen wieder hinein." },
      wire: { name: "Kabel", nick: "Die Straße", back: "Ein <b>Kabel</b> ist eine Straße für den Strom. Innen ist Metall, und durch Metall fließt Strom am liebsten. Die Kunststoffhülle außen ist wie ein Zaun: Sie hält den Strom auf seiner Straße." },
      bulb: { name: "Lämpchen", nick: "Der Glühwurm", back: "Im <b>Lämpchen</b> steckt ein <b>Glühfaden</b>: ein Metallfaden, dünner als ein Haar. Wenn sich der Strom da hindurchzwängt, wird der Faden so heiß, dass er <b>glüht</b> und leuchtet!" },
      switch: { name: "Schalter", nick: "Die Zugbrücke", back: "Ein <b>Schalter</b> ist eine Zugbrücke für den Strom. <b>Geschlossen</b> (Hebel unten): Die Straße ist ganz, der Strom fließt, Licht AN. <b>Offen</b> (Hebel oben): Da ist eine Lücke, Licht AUS. Merk dir: Geschlossen heißt hier „an“!" }
    }
  },
  play: {
    l1name: "Pulpos Patzer", l2name: "Bau es selbst",
    l1intro: [
      { t: "Ich wollte die Leuchtturmlampe selbst reparieren. Ich habe überall Kabel angeklemmt, der Schalter ist zu... und trotzdem bleibt es dunkel!", mood: "oops" },
      { t: "Findest du meinen Fehler? Denk an das große Geheimnis: Der Strom braucht einen <b>ganzen Kreis</b> zurück zur Batterie.", mood: "think" }
    ],
    l2intro: { t: "Level 2: Diesmal helfe ich dir nicht! Bau den ganzen Stromkreis so, dass der <b>Schalter</b> das Licht an- <i>und</i> ausmachen kann.", mood: "happy" },
    l1win: { t: "DA haben wir's! Ein einziges Kabel hat gefehlt, und schon war der ganze Kreis unterbrochen. Du bist ein Naturtalent, Funkenprofi! Bereit für Level 2?", mood: "proud" },
    l2win: { t: "Du hast einen Stromkreis ganz allein gebaut! Batterie → Schalter → Lämpchen → zurück zur Batterie. Probier den Schalter aus: aus, an, aus, an!", mood: "proud" },
    noswitch: { t: "Es leuchtet! Aber Moment: Meine Zugbrücke ist gar nicht im Kreis. So kann sie das Licht nicht ausmachen. Baust du den Schalter mit in den Kreis ein?", mood: "think" },
    closeit: { t: "Alles verbunden... aber die Zugbrücke ist oben! Tippe auf den Schalthebel und <b>schließ</b> den Schalter.", mood: "think" },
    bypass: { t: "Hmm, der Strom hat eine Abkürzung <i>am</i> Lämpchen vorbei gefunden. Darum bekommt es nichts ab. Jedes Kabel sollte zu einem <i>anderen</i> Teil führen.", mood: "think" },
    wire: { t: "Kabel {n} sitzt! Weiter so. Folge dem Kreis: <b>+</b> → Schalter → Lämpchen → <b>−</b>.", mood: "happy" },
    lost: { t: "Ganz schön viele Kabel, aber der Kreis ist noch nicht zu. Fahr ihn mit dem Finger nach. Fang beim roten <b>+</b>-Anschluss an.", mood: "think" },
    hint1: { t: "Fahr den Kreis mit dem Finger nach: Start beim roten <b>+</b>-Anschluss, dann durch den Schalter, dann durchs Lämpchen... Kommst du wieder beim schwarzen <b>−</b>-Anschluss an?", mood: "think" },
    hint2: { t: "Drei Kabel ergeben den Kreis: <b>+</b> → Schalter, Schalter → Lämpchen, Lämpchen → <b>−</b>. Dann schließ den Schalter!", mood: "think" }
  },
  build: {
    intro: "Jetzt bauen wir es IN ECHT mit deinem Kasten. Hake jeden Schritt ab, sobald du ihn geschafft hast.",
    steps: [
      "Trommel die Bande zusammen: den <b>Batteriehalter</b>, den <b>Schalter</b>, die <b>Lampenfassung</b>, ein <b>2,5-V-Lämpchen</b> und <b>3 Kabel</b>.",
      "Leg eine AA-Batterie in den Halter. Der kleine <b>+</b>-Knubbel der Batterie kommt auf die <b>+</b>-Seite. (Klemmt es? Frag einen Erwachsenen.)",
      "Schraub das 2,5-V-Lämpchen vorsichtig in die Fassung. Nicht zu fest!",
      "Klapp den Schalthebel <b>NACH OBEN</b>. Jetzt ist der Schalter offen (die Zugbrücke ist oben).",
      "Kabel 1: <span class=\"red-dot\"></span> roter Anschluss (+) der Batterie → ein Anschluss am Schalter. Dreh den Anschluss ein bisschen auf, steck das Kabel drunter und dreh ihn wieder fest.",
      "Kabel 2: der andere Anschluss am Schalter → ein Anschluss an der Lampenfassung.",
      "Kabel 3: der andere Anschluss an der Fassung → <span class=\"black-dot\"></span> schwarzer Anschluss (−) der Batterie. Der Kreis ist fertig!",
      "Drück den Schalthebel <b>NACH UNTEN</b>... und ruf: „Es werde Licht!“ 💡"
    ],
    picture: "So sollte dein Stromkreis aussehen", path: "+ → Schalter → Lämpchen → −",
    done: { t: "Leuchtet es?! Du hast gerade einen <b>echten</b> Stromkreis gebaut. Mit nur zwei Händen! Ich habe acht Arme und hätte es nicht besser hingekriegt.", mood: "proud" }
  },
  mystery: {
    h2: "Das Wackel-Lämpchen",
    intro: "Rätselzeit! Stell zuerst eine <b>Vermutung</b> auf: Was glaubst du, passiert gleich? Dann testen wir es.",
    q: "Dein Licht ist AN. Pulpo schleicht sich an und dreht das Lämpchen <i>ein klitzekleines bisschen</i> heraus, bis es wackelt. Was passiert?",
    opts: { bright: "Es leuchtet noch heller", off: "Es geht aus", blue: "Es wird blau" },
    test: "Jetzt <b>test es</b>: Dreh dein echtes Lämpchen ein bisschen heraus. Oder tippe auf den Knopf und schau Pulpo zu.",
    answer: "🌑 <b>Es geht aus!</b> In der Fassung muss der Boden des Lämpchens ein kleines Metallplättchen berühren. Wackelt das Lämpchen, verliert es den Kontakt. Schon ist da eine winzige <b>Lücke</b> im Kreis. Kein Kreis, kein Licht – obwohl alle Kabel noch dran sind!",
    fact: "🐌 <b>Kaum zu glauben:</b> Die Elektronen kriechen <i>langsamer als eine Schnecke</i> durch das Kabel! Aber das Kabel ist schon randvoll mit ihnen, wie ein Rohr voller Murmeln. Schiebst du vorne eine Murmel hinein, plumpst hinten sofort eine heraus. Darum geht das Licht an, sobald du den Schalter schließt.",
    star: "Machst du die Kühlschranktür zu, geht drinnen das Licht aus. Irgendwo steckt also ein versteckter Schalter. Wo könnte er sein? Und wie findest du es heraus, ohne hineinzuklettern?"
  },
  draw: {
    h2: "Zeichne deinen ersten Stromkreis",
    intro: [
      "Alle großen Erfinderinnen und Erfinder zeichnen ihre Ideen auf. Zeichne <b>deinen</b> Stromkreis: Batterie, Schalter, Lämpchen und Kabel.",
      { t: "Nimm die Stempel, wenn du magst. Und mal <b>Pfeile</b> dazu: Welchen Weg nimmt der Strom durch den Kreis?", mood: "think" }
    ],
    check: ["🔋 Batterie mit + und −", "🎚️ Schalter", "💡 Lämpchen", "〰️ Kabel, die einen ganzen Kreis bilden", "➡️ Pfeile, die den Weg zeigen"],
    nice: { t: "Oh, das gefällt mir! Vergiss die Pfeile nicht: Sie zeigen, wohin der Strom fließt. Speichere dein Bild, wenn du fertig bist!", mood: "proud" },
    file: "erstes-licht-stromkreis.png"
  },
  badge: {
    h1: "Der Leuchtturm strahlt wieder!", name: "Leuchtturmwache",
    lines: [
      { t: "Geschafft, Funkenprofi! Der Leuchtturm strahlt, und die Nachtfische sehen wieder was. Schluss mit Bonk!", mood: "proud" },
      "Du bekommst das Abzeichen <b>Leuchtturmwache</b>. Heute hast du gelernt: Strom fließt nur in einem <b>geschlossenen Kreis</b>, dem <b>Stromkreis</b>. Und ein <b>Schalter</b> öffnet und schließt diesen Kreis.",
      { t: "Nächste Mission: Ich verrate dir meinen <b>Geheimcode</b>. Damit zeichnest du Stromkreise blitzschnell. Wir sehen uns auf der Karte!", mood: "happy" }
    ]
  }
}});
