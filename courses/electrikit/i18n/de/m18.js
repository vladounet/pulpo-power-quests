/* Mission 18 · Schleudergang! — Deutsch */
Quest.i18n.add("de", { m18: {
  pageTitle: "Schleudergang! · Mission 18",
  art: { dark: "Der Blubber-Waschsalon, die Waschmaschinen stehen still", lit: "Der Blubber-Waschsalon mit sausenden Waschmaschinen", sign: "BLUBBER-WASCHSALON", socks: "8 Socken?!" },
  hook: [
    { t: "Funkenprofi, ich habe ein echtes Kraken-Problem. Ich habe acht Arme, also trage ich <b>acht Socken</b>. Und alle sind dreckig!", mood: "oops" },
    "Ich habe sie in den <b>Blubber-Waschsalon</b> gebracht, aber die Waschmaschinen stehen nur herum. Die Trommeln drehen sich nicht. Kein Schleudern, keine Blubberblasen, keine sauberen Socken.",
    { t: "In jeder Waschmaschine steckt ein Teil, das aus Strom eine Drehung macht. Es heißt <b>Elektromotor</b>, kurz <b>Motor</b>.", mood: "think" },
    { t: "Finden wir heraus, wie ein Motor funktioniert. Dann lassen wir einen vorwärts drehen... und rückwärts!", mood: "wow" }
  ],
  inside: {
    label: "Im Motor", h2: "So dreht sich ein Motor",
    aria: "Ein aufgeschnittener Motor: zwei Magnete, eine Spule, die sich dazwischen drehen kann, eine Batterie und ein Propeller",
    intro: [
      "Das ist ein aufgeschnittener Motor. An den Seiten sitzen zwei Magnete, ein roter <b>Nordpol</b> und ein blauer <b>Südpol</b>. In der Mitte ist eine <b>Spule</b> aus Draht, die sich drehen kann.",
      { t: "Schließ die Batterie an und schau zu. Dann dreh die Batterie um! In welche Richtung dreht sich der Propeller?", mood: "think" }
    ],
    coil: "SPULE", fan: "PROPELLER",
    connect: "🔌 Batterie anschließen", disconnect: "✋ Abklemmen", flip: "↻ Batterie umdrehen",
    goals: { f: "In eine Richtung drehen", b: "In die andere Richtung drehen" },
    fwd: { t: "Er dreht sich! Der Strom macht die Spule zu einem Elektromagneten. Die Magnete schubsen und ziehen an ihren Enden, also dreht sie sich rundherum.", mood: "wow" },
    back: { t: "Ach du dicker Tintenfisch, er dreht sich <b>andersherum</b>! Der Strom fließt jetzt rückwärts. Also tauschen Nord und Süd der Spule die Plätze, und die Magnete schubsen sie in die andere Richtung.", mood: "wow" },
    off: { t: "Batterie abgeklemmt: Die Spule ist wieder nur eine Spule, und der Propeller wird langsamer und bleibt stehen.", mood: "happy" },
    flippedOff: { t: "Du hast die Batterie umgedreht. Jetzt schließ sie an und schau, was passiert!", mood: "think" },
    progress: "Lass ihn in beide Richtungen drehen",
    done: [
      { t: "Ein <b>Motor</b> macht aus Strom eine Drehung. Dreh die Batterie um, und er dreht sich andersherum!", mood: "proud" },
      "Noch ein Geheimnis: Ein schlauer kleiner Ring an der Spule dreht den Strom bei jeder halben Umdrehung um. Darum hört das Schubsen nie auf, und die Spule dreht sich immer weiter."
    ]
  },
  play: {
    l1name: "Lass ihn drehen", l2name: "Andersrum!", l3name: "Die Vor-und-zurück-Hebel",
    l1intro: { t: "Starten wir die Waschmaschine: Schließ den Motor an die Batterie an.", mood: "happy" },
    l1win: { t: "Surrr! Er dreht sich! Meinen Socken wird schon ganz schwindelig.", mood: "wow" },
    l2intro: { t: "Der Propeller dreht sich vorwärts. Jetzt lass ihn <b>rückwärts</b> drehen! Ändere die Kabel.", mood: "happy" },
    l2win: { t: "Rückwärts! Du hast die Kabel vertauscht, also fließt der Strom andersherum durch den Motor.", mood: "proud" },
    stillForward: { t: "Er dreht sich immer noch in dieselbe Richtung. Vertausch mal die zwei Kabel am Motor!", mood: "think" },
    l3intro: { t: "Den ganzen Tag Kabel tauschen ist langweilig. Diese zwei Hebel hängen schon an der Batterie. Setz den Motor zwischen sie und leg die Hebel um. So dreht er sich in <b>beide Richtungen</b>, ohne dass du ein Kabel anfasst!", mood: "happy" },
    l3win: { t: "Vorwärts, Stopp, rückwärts, alles mit Hebeln! So kann ein Spielzeugauto vorwärts und rückwärts fahren.", mood: "proud" },
    flipIt: { t: "Der Motor ist angeschlossen. Jetzt leg <b>einen</b> Hebel um und schau zu!", mood: "think" },
    nowOther: { t: "Er dreht sich! Jetzt leg die Hebel so um, dass er sich <b>andersherum</b> dreht.", mood: "think" },
    oneWay: { t: "Hmm, er kann sich nur in eine Richtung drehen. Jedes Ende vom Motor muss an den <b>mittleren Anschluss</b> von einem Hebel.", mood: "think" },
    hint1: { t: "<b>+</b> der Batterie → Motor → <b>−</b> der Batterie. Das ist alles!", mood: "think" },
    hint2: { t: "Tippe auf die zwei Kabel, um sie wegzunehmen. Dann verbinde das <b>+</b> der Batterie mit dem <b>anderen</b> Anschluss vom Motor und das <b>−</b> der Batterie mit dem ersten.", mood: "think" },
    hint3: { t: "Verbinde den mittleren Anschluss vom linken Hebel mit einem Anschluss vom Motor und den anderen Anschluss vom Motor mit dem mittleren Anschluss vom rechten Hebel. Dann leg einen Hebel um.", mood: "think" },
    left: "HEBEL LINKS", right: "HEBEL RECHTS"
  },
  build: {
    intro: "Lassen wir den echten Motor drehen! Du brauchst den <b>Motor mit dem Propeller</b>, 2 Batterien in ihren Haltern und 2 Kabel.",
    steps: [
      "Zuerst die Propeller-Regel: Halte Finger, Haare und weite Ärmel von den Flügeln fern, solange sie sich drehen. Drück den Motor auf den Tisch, sonst hüpft er vielleicht herum.",
      "Leg 2 Batterien in ihre Halter und steck die Halter zusammen.",
      "Verbinde das <b>+</b> der Batterie mit einem Anschluss vom Motor und das <b>−</b> der Batterie mit dem anderen. Surrr! In welche Richtung bläst der Wind? Fühl es von vorne mit dem Handrücken.",
      "Vertausch jetzt die zwei Kabel an der Batterie. Fühl noch einmal den Wind: Hat er die Richtung gewechselt?",
      "Probier es mit nur <b>einer</b> Batterie. Dreht sich der Propeller schneller oder langsamer?",
      "Wenn du fertig bist, klemm ein Kabel ab, warte, bis der Propeller stillsteht, und nimm die Batterien heraus."
    ],
    done: { t: "Dein Propeller bläst, und zwar auch rückwärts! Im Waschsalon wird wieder geschleudert.", mood: "proud" }
  },
  mystery: {
    h2: "Das Selbst-gedreht-Rätsel",
    intro: "Eine knifflige Frage! Stell deine <b>Vermutung</b> auf.",
    q: "Pulpo nimmt die Batterie weg und schließt stattdessen das <b>Voltmeter</b> an den Motor an. Dann dreht Pulpo die Achse vom Motor mit einem Arm ganz schnell. Was passiert?",
    opts: { nothing: "Gar nichts", glow: "Der Zeiger bewegt sich", boom: "Der Motor explodiert" },
    test: "Im Motor gibt es Magnete und eine Spule. Was ist, wenn du die Spule selbst bewegst, statt dass der Strom sie bewegt?",
    answer: "📟 <b>Der Zeiger bewegt sich!</b> Wenn du einen Motor mit der Hand drehst, bewegt sich seine Spule an den Magneten vorbei. Und das <b>macht</b> ein bisschen Strom. Ein Motor, den man von Hand dreht, wird zum <b>Generator</b>. Das ist unsere nächste Mission!",
    fact: "🧺 <b>Wirklich wahr:</b> Viele Waschmaschinen drehen ihre Trommel in eine Richtung, halten an und drehen sie dann in die andere Richtung. Durch das Hin und Her wird die Wäsche besser durchgewirbelt und verheddert sich nicht.",
    star: "Ein Motor nimmt uns schwere Arbeit ab: waschen, pusten, bohren. Wenn du in irgendeinen Gegenstand einen Motor einbauen könntest, welchen würdest du nehmen? Würde das das Leben besser machen, oder uns nur fauler?"
  },
  draw: {
    h2: "Erfinde einen Ventilator",
    intro: [
      "Erfinde einen Ventilator, den es noch nicht gibt! Einen Hut mit Ventilator? Einen Ventilator für eine schwitzende Schnecke? Einen Ventilator, der Seifenblasen pustet?",
      { t: "Zeichne den Motor, die Batterien und die Flügel. Mal einen Pfeil dazu, der zeigt, wie er sich dreht, und einen Hebel, mit dem er rückwärts dreht!", mood: "think" }
    ],
    check: ["⚙️ der Motor", "🔋 die Batterien", "🌀 die Flügel", "↻ ein Pfeil für die Drehung"],
    nice: { t: "Geniale Erfindung! Ich will einen für jeden Arm.", mood: "proud" },
    file: "schleudergang-ventilator.png"
  },
  badge: {
    h1: "Der Blubber-Waschsalon schleudert!", name: "Motoren-Ass",
    lines: [
      { t: "Alle acht Socken sind sauber, trocken und duften nach Seetangblüten. So frisch war ich noch nie! 🧦", mood: "proud" },
      "Heute hast du den <b>Motor</b> kennengelernt: Eine Spule wird zum Elektromagneten, und Magnete schubsen und ziehen sie rundherum. Dreh den Strom um, und der Motor dreht sich andersherum.",
      { t: "Als Nächstes: Was, wenn wir einen Motor mit der Hand drehen, um Strom zu <b>machen</b>? Wir sehen uns auf der Karte!", mood: "happy" }
    ]
  }
}});
