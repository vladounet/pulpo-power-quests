/* Mission 2 · Das erste Licht — Deutsch */
Quest.i18n.add("de", { m02: {
  pageTitle: "Das erste Licht · Mission 2",
  art: { dark: "Der dunkle Leuchtturm", lit: "Der leuchtende Leuchtturm", bonk: "BONK!" },
  hook: [
    { t: "Heiliger Tintenfisch, Funkenprofi! Du bist da!", mood: "wow" },
    "Letzte Nacht ist ein riesiger Sturm durch <b>Voltopia</b> gewirbelt, meine Stadt im Riff, und hat alle Kabel am Meeresboden durcheinandergebracht.",
    { t: "Jetzt ist der Leuchtturm dunkel, und die Nachtfische schwimmen gegen die Felsen. <i>Bonk. Bonk. Bonk.</i>", mood: "oops" },
    "Ich habe acht Arme, aber ich brauche einen schlauen Kopf. Hilfst du mir, das Licht zurückzubringen?"
  ],
  loop: {
    label: "Das große Geheimnis", h2: "Strom braucht einen Kreis",
    hint: "Tippe auf das kaputte Stück, um den Kreis zu schließen!", found: "Du hast das große Geheimnis entdeckt! ★",
    battery: "BATTERIE", gap: "LÜCKE!", gapAria: "Kaputtes Kabelstück. Tippe, um den Kreis zu schließen.",
    intro: [
      "Hier ist das größte Geheimnis des Stroms: Er fließt nur, wenn er <b>ganz herum</b> kann, aus der Batterie heraus und wieder hinein.",
      "So ein geschlossener Weg heißt <b>Stromkreis</b>: ein Kreis, durch den der Strom reisen kann.",
      { t: "Aber schau, der Sturm hat ein Stück kaputt gemacht! Tippe auf das kaputte Stück, um den Kreis zu schließen.", mood: "think" }
    ],
    learned: [
      { t: "WOW! Hast du das gesehen? Der Kreis ist geschlossen, also bewegen sich <i>alle</i> kleinen blauen Punkte gleichzeitig!", mood: "wow" },
      "Diese Punkte sind <b>Elektronen</b>: winzig kleine Stromteilchen, viel zu klein zum Sehen. Die Batterie schiebt sie hinaus, durch das Lämpchen und wieder nach Hause.",
      { t: "Tippe jetzt nochmal auf das Stück, um die Lücke zu öffnen. Pass gut auf: Halten die Punkte <i>nur bei der Lücke</i> an oder <i>überall</i>?", mood: "think" }
    ],
    again: { t: "Kreis zu, Licht an! Rundherum geht's.", mood: "happy" },
    stopped: { t: "Sie halten <b>überall</b> an! Eine einzige kleine Lücke, egal wo, stoppt den ganzen Kreis. Das ist das große Geheimnis!", mood: "proud" }
  },
  parts: {
    label: "Das Strom-Team", h2: "Vier Teile, ein Team",
    intro: "Jeder Stromkreis braucht ein Team. Tippe auf jede Karte, um das <b>Strom-Team</b> kennenzulernen. Sie sehen genauso aus wie die grünen Teile in deinem Kasten!",
    flipAll: "Dreh alle 4 Karten um", flipped: "{n} von 4 umgedreht", done: "Das ganze Team ist da! ★", tap: "zum Umdrehen tippen",
    allMet: { t: "Du kennst jetzt das ganze Strom-Team! Die Batterie schiebt, die Kabel tragen, das Lämpchen leuchtet und der Schalter entscheidet. An die Arbeit!", mood: "proud" },
    cards: {
      battery: { name: "Batterie", nick: "Der Schieber", back: "Eine <b>Batterie</b> ist ein kleines Kästchen voll gespeicherter Energie, das den Strom durch den Kreis <b>schiebt</b>. Sie hat zwei Enden: <b>+</b> (Plus) und <b>−</b> (Minus). Der Strom fließt aus einem Ende heraus und muss zum anderen zurückkommen." },
      wire: { name: "Kabel", nick: "Die Straße", back: "Ein <b>Kabel</b> ist eine Straße für den Strom. Innen ist Metall, durch das der Strom am liebsten reist. Die Kunststoffhülle außen ist wie ein Zaun, der ihn auf der Straße hält." },
      bulb: { name: "Lämpchen", nick: "Der Leuchter", back: "In einem <b>Lämpchen</b> steckt ein <b>Glühfaden</b>: ein Metallfaden, dünner als ein Haar. Wenn sich der Strom hindurchquetscht, wird er so heiß, dass er <b>leuchtet</b>!" },
      switch: { name: "Schalter", nick: "Die Zugbrücke", back: "Ein <b>Schalter</b> ist eine Zugbrücke für den Strom. <b>Geschlossen</b> (Hebel unten): Die Straße ist ganz, Licht AN. <b>Offen</b> (Hebel oben): Da ist eine Lücke, Licht AUS. Schlau, oder?" }
    }
  },
  play: {
    l1name: "Repariere Pulpos Patzer", l2name: "Bau es selbst",
    l1intro: [
      { t: "Ich wollte die Leuchtturmlampe selbst reparieren. Ich habe überall Kabel angeklemmt, der Schalter ist geschlossen... und es ist immer noch dunkel!", mood: "oops" },
      { t: "Findest du meinen Fehler? Denk an das große Geheimnis: Strom braucht einen <b>ganzen Kreis</b> zurück zur Batterie.", mood: "think" }
    ],
    l2intro: { t: "Level 2: Diesmal helfe ich nicht! Bau den ganzen Stromkreis so, dass der <b>Schalter</b> das Licht ein- <i>und</i> ausschalten kann.", mood: "happy" },
    l1win: { t: "DA ist es! Ein einziges fehlendes Kabel, und der ganze Kreis war unterbrochen. Du bist ein Naturtalent, Funkenprofi! Bereit für Level 2?", mood: "proud" },
    l2win: { t: "Du hast einen ganzen Stromkreis allein gebaut! Batterie → Schalter → Lämpchen → zurück zur Batterie. Probier den Schalter aus: aus, an, aus, an!", mood: "proud" },
    noswitch: { t: "Es leuchtet! Aber Moment: Meine Zugbrücke gehört nicht zum Kreis, also kann sie das Licht nicht ausschalten. Kannst du den Schalter in den Kreis einbauen?", mood: "think" },
    closeit: { t: "Alles ist verbunden... aber die Zugbrücke ist oben! Tippe auf den Schalthebel, um ihn zu <b>schließen</b>.", mood: "think" },
    bypass: { t: "Hmm, der Strom hat eine Abkürzung <i>um</i> das Lämpchen herum gefunden, also bekommt das Lämpchen nichts. Jedes Kabel sollte zu einem <i>anderen</i> Teil führen.", mood: "think" },
    wire: { t: "Kabel {n} angeklemmt! Weiter so. Folge dem Kreis: <b>+</b> → Schalter → Lämpchen → <b>−</b>.", mood: "happy" },
    lost: { t: "Viele Kabel, aber der Kreis ist nicht geschlossen. Fahr ihn mit dem Finger nach, angefangen beim roten <b>+</b>-Anschluss.", mood: "think" },
    hint1: { t: "Fahr den Kreis mit dem Finger nach: Fang beim roten <b>+</b>-Anschluss an, geh durch den Schalter, dann durch das Lämpchen... Kommt der Weg zurück zum schwarzen <b>−</b>-Anschluss?", mood: "think" },
    hint2: { t: "Drei Kabel bilden den Kreis: <b>+</b> → Schalter, Schalter → Lämpchen, Lämpchen → <b>−</b>. Dann schließ den Schalter!", mood: "think" }
  },
  build: {
    intro: "Jetzt machen wir es IN ECHT mit deinem Kasten. Hake jeden Schritt ab, wenn du ihn geschafft hast.",
    steps: [
      "Such das Team zusammen: den <b>Batteriehalter</b>, den <b>Schalter</b>, die <b>Lampenfassung</b>, ein <b>2,5-V-Lämpchen</b> und <b>3 Kabel</b>.",
      "Leg eine AA-Batterie in den Halter. Der <b>+</b>-Knubbel der Batterie kommt auf die <b>+</b>-Seite. (Frag einen Erwachsenen, wenn es klemmt.)",
      "Schraub das 2,5-V-Lämpchen vorsichtig in die Fassung. Nicht zu fest!",
      "Klapp den Schalthebel <b>NACH OBEN</b>: Der Schalter ist offen (die Zugbrücke ist oben).",
      "Kabel 1: <span class=\"red-dot\"></span> roter Anschluss (+) der Batterie → ein Anschluss des Schalters. Dreh den Anschluss etwas auf, schieb das Kabel hinein und schraub ihn wieder fest.",
      "Kabel 2: der andere Schalter-Anschluss → ein Anschluss der Lampenfassung.",
      "Kabel 3: der andere Lampen-Anschluss → <span class=\"black-dot\"></span> schwarzer Anschluss (−) der Batterie. Der Kreis ist fertig!",
      "Drück den Schalthebel <b>NACH UNTEN</b>... und sag: „Es werde Licht!“ 💡"
    ],
    picture: "So sollte dein Stromkreis aussehen", path: "+ → Schalter → Lämpchen → −",
    done: { t: "Leuchtet es?! Du hast gerade einen <b>echten</b> Stromkreis mit deinen eigenen Händen gebaut. (Das sind sechs Hände weniger als bei mir, und du hast es trotzdem geschafft!)", mood: "proud" }
  },
  mystery: {
    h2: "Das wackelige Lämpchen",
    intro: "Rätselzeit! Stell zuerst eine <b>Vermutung</b> auf: Was glaubst du, was passiert? Dann testen wir es.",
    q: "Dein Licht ist AN. Pulpo schleicht sich heran und schraubt das Lämpchen <i>nur ein kleines bisschen</i> heraus, bis es wackelt. Was passiert?",
    opts: { bright: "Es leuchtet noch heller", off: "Es geht aus", blue: "Es wird blau" },
    test: "Jetzt <b>teste es</b>: Schraub dein echtes Lämpchen ein bisschen heraus, oder tippe auf den Knopf und schau Pulpo zu.",
    answer: "🌑 <b>Es geht aus!</b> In der Fassung muss der Boden des Lämpchens ein kleines Metallplättchen berühren. Wenn das Lämpchen wackelt, berührt es das Plättchen nicht mehr, und es entsteht eine winzige <b>Lücke</b> im Kreis. Kein Kreis, kein Licht, obwohl noch alle Kabel angeklemmt sind!",
    fact: "🐌 <b>Verrückt, aber wahr:</b> Die Elektronen selbst kriechen <i>langsamer als eine Schnecke</i> durch ein Kabel! Aber das Kabel ist schon voll mit ihnen, wie ein Rohr voller Murmeln. Schiebst du an einem Ende eine Murmel hinein, fällt am anderen Ende sofort eine heraus. Darum geht das Licht genau in dem Moment an, in dem du den Schalter schließt.",
    star: "Wenn du die Kühlschranktür zumachst, geht das Licht drinnen aus. Irgendwo ist ein versteckter Schalter. Wo glaubst du, ist er, und wie könntest du es prüfen, ohne hineinzuklettern?"
  },
  draw: {
    h2: "Zeichne deinen Stromkreis vom ersten Licht",
    intro: [
      "Alle großen Erfinder zeichnen ihre Ideen. Zeichne <b>deinen</b> Stromkreis: die Batterie, den Schalter, das Lämpchen und die Kabel.",
      { t: "Nimm die Stempel, wenn du magst, und zeichne <b>Pfeile</b> ein, die zeigen, welchen Weg der Strom durch den Kreis nimmt.", mood: "think" }
    ],
    check: ["🔋 Batterie mit + und −", "🎚️ Schalter", "💡 Lämpchen", "〰️ Kabel im geschlossenen Kreis", "➡️ Pfeile für den Weg des Stroms"],
    nice: { t: "Oh, das gefällt mir! Vergiss die Pfeile nicht, die zeigen, in welche Richtung der Strom reist. Speichere dein Bild, wenn du fertig bist!", mood: "proud" },
    file: "erstes-licht-stromkreis.png"
  },
  badge: {
    h1: "Der Leuchtturm leuchtet wieder!", name: "Leuchtturm-Wache",
    lines: [
      { t: "Geschafft, Funkenprofi! Der Leuchtturm leuchtet und die Nachtfische sehen wieder etwas. Kein Bonk mehr!", mood: "proud" },
      "Du hast das Abzeichen <b>Leuchtturm-Wache</b> verdient. Heute hast du gelernt, dass Strom nur in einem <b>geschlossenen Kreis</b> fließt, dem <b>Stromkreis</b>, und dass ein <b>Schalter</b> diesen Kreis öffnet und schließt.",
      { t: "Nächste Mission: Ich bringe dir meinen <b>Geheimcode</b> bei, mit dem man Stromkreise superschnell zeichnet. Wir sehen uns auf der Karte!", mood: "happy" }
    ]
  }
}});
