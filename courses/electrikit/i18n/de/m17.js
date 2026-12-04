/* Mission 17 · Ding-Dong! — Deutsch */
Quest.i18n.add("de", { m17: {
  pageTitle: "Ding-Dong! · Mission 17",
  art: { dark: "Das Haus von Professor Pustebacke, ein Besucher klopft", lit: "Das Haus von Professor Pustebacke mit klingelnder Türklingel", knock: "klopf… klopf…" },
  hook: [
    { t: "Funkenprofi, darf ich vorstellen? <b>Professor Pustebacke</b>, der Kugelfisch. Er liest den ganzen Tag Bücher, die Nase so tief zwischen den Seiten, dass er überhaupt nichts hört.", mood: "happy" },
    "Seine Freunde klopfen an seine Tür. Klopf, klopf... Nichts. Sie klopfen fester. KLOPF, KLOPF! Immer noch nichts. Eine Freundin wartet schon seit Dienstag!",
    { t: "Er braucht eine <b>Türklingel</b>. Eine laute. Mit einer echten Metallglocke, die DING-DING-DING macht!", mood: "wow" },
    { t: "Aber wie kann Strom auf eine Glocke <i>hauen</i>? Strom hat keine Arme! Ich habe acht, aber ich kann ja nicht den ganzen Tag an seiner Tür stehen. Schauen wir in eine Klingel hinein.", mood: "think" }
  ],
  inside: {
    label: "In der Klingel", h2: "Die Klingel, die sich selbst ausschaltet",
    aria: "Eine aufgeschnittene elektrische Klingel: Batterie, Knopf, Elektromagnet, Eisenarm mit Hammer, Feder, Kontaktschraube und Glocke",
    intro: [
      "Das ist eine elektrische Klingel, aufgeschnitten, damit wir ihre Geheimnisse sehen. Darin sind eine <b>Spule</b> aus Draht, ein <b>Arm</b> aus Eisen mit einem Hammer, eine Feder und eine kleine <b>Kontaktschraube</b>.",
      { t: "Tippe auf den Knopf, dann immer wieder auf <b>Nächster Schritt</b>. Schau ganz genau auf den Arm und die gelben Kabel!", mood: "think" }
    ],
    button: "KNOPF", magnet: "SPULE", spring: "FEDER", screw: "KONTAKTSCHRAUBE", arm: "EISENARM",
    press: "👆 Knopf drücken", next: "Nächster Schritt ▸", fast: "⚡ Schnell laufen lassen!",
    stepOf: "Schritt {n} von {m}",
    s1: { t: "Schritt 1: Der Knopf schließt den Kreis. Strom fließt durch die Spule, und die Spule wird zum <b>Elektromagneten</b>: einem Magneten, den du mit Strom an- und ausschalten kannst.", mood: "wow" },
    s2: { t: "Schritt 2: Der Elektromagnet zieht den Eisenarm zu sich. Der Hammer schwingt und haut auf die Glocke. DING!", mood: "wow" },
    s3: { t: "Schritt 3: Aber schau dir die Kontaktschraube an! Der Arm hat sich von ihr wegbewegt. Da ist eine Lücke, also ist der Kreis <b>unterbrochen</b>. Der Elektromagnet schaltet sich aus.", mood: "think" },
    s4: { t: "Schritt 4: Jetzt zieht nichts mehr am Arm, also zieht die Feder ihn zurück. Er berührt wieder die Schraube, der Kreis ist zu, der Elektromagnet geht an... und alles fängt von vorne an!", mood: "wow" },
    progress: "Tippe dich durch alle 4 Schritte",
    progress2: "Jetzt lass sie schnell laufen!",
    running: { t: "Ach du dicker Tintenfisch, hör dir das an!", mood: "wow" },
    done: [
      { t: "Das ist das RRRRRING: ziehen, ding, unterbrechen, zurückfedern. Viele Male in jeder Sekunde, ganz von allein!", mood: "proud" },
      "Der schlaue Teil ist die <b>Kontaktschraube</b>. Jedes Mal, wenn der Hammer auf die Glocke haut, schaltet der Arm seinen eigenen Strom aus. Darum kann er nicht hängen bleiben."
    ]
  },
  play: {
    l1name: "Lass es klingeln", l2name: "Zwei Türen, eine Klingel",
    helpButton: "Tippe auf den Knopf, um ihn zu drücken. Er springt von allein wieder hoch.",
    button: "KNOPF", front: "HAUSTÜR", back: "HINTERTÜR",
    l1intro: { t: "Bau eine Türklingel: Batterie, Knopf und Klingel, alle in einem Kreis. Dann drück auf den Knopf!", mood: "happy" },
    l1win: { t: "DING-DING-DING! Au, jetzt klingeln mir auch die Ohren! Es klappt!", mood: "wow" },
    l2intro: { t: "Das Haus von Professor Pustebacke hat <b>zwei</b> Türen, aber nur eine Klingel. Verkabel sie so, dass <b>jeder</b> der beiden Knöpfe die Klingel läuten lässt. Dann drück einen!", mood: "happy" },
    l2win: { t: "Haustür: DING! Hintertür: DING! Jeder Knopf hat seinen eigenen Weg zur Klingel, wie Krakenarme. Keiner muss mehr bis Dienstag warten!", mood: "proud" },
    pressIt: { t: "Der Kreis sieht fertig aus. Jetzt tippe auf den Knopf und drück ihn!", mood: "think" },
    onlyFront: { t: "Der Knopf an der Haustür lässt die Klingel läuten. Aber probier den an der Hintertür: nichts! Der Knopf an der Hintertür braucht auch einen eigenen Weg.", mood: "think" },
    onlyBack: { t: "Der Knopf an der Hintertür lässt die Klingel läuten. Aber probier den an der Haustür: nichts! Der Knopf an der Haustür braucht auch einen eigenen Weg.", mood: "think" },
    always: { t: "Die Klingel läutet, ohne dass jemand drückt! Der Strom hat einen Weg an den Knöpfen vorbei gefunden. Jeder Weg zur Klingel muss durch einen Knopf führen.", mood: "oops" },
    hint1: { t: "<b>+</b> der Batterie → Knopf → Klingel → <b>−</b> der Batterie. Dann tippe auf den Knopf.", mood: "think" },
    hint2: { t: "Setz die zwei Knöpfe nebeneinander, wie Krakenarme: <b>+</b> der Batterie an den linken Anschluss von <b>beiden</b> Knöpfen, den rechten Anschluss von <b>beiden</b> Knöpfen an die Klingel und die Klingel ans <b>−</b> der Batterie.", mood: "think" }
  },
  build: {
    intro: "Lassen wir die echte Klingel läuten! Du brauchst den Baustein mit der <b>elektrischen Klingel</b>, einen Schalter, 2 Batterien in ihren Haltern und 3 Kabel.",
    steps: [
      "Leg 2 Batterien in ihre Halter und steck die Halter zusammen.",
      "Bau den Kreis: <b>+</b> der Batterie → Schalter → Klingel → <b>−</b> der Batterie.",
      "Dein Schalter ist der Klingelknopf: Drück den Hebel runter, dann klingelt es. Dann heb ihn wieder hoch. Lass es nicht lange klingeln: Es ist laut, und es verbraucht die Batterien.",
      "Schau dir die Klingel genau an, während sie läutet. Siehst du, wie der Arm zittert und wie sich die winzige Lücke an der Kontaktschraube öffnet und schließt?",
      "Nur ein einziges Klicken, kein Klingeln? Bitte einen Erwachsenen, die kleine Kontaktschraube ein winziges Stück zu drehen, bis der Arm sie gerade so berührt.",
      "Wenn dein Kasten den <b>Hubmagneten</b> hat (eine Spule mit einem Eisenstab darin), bau ihn statt der Klingel ein. Schließ den Schalter: Der Elektromagnet zieht den Stab mit einem Klack hinein!",
      "Wenn du fertig bist, mach den Schalter auf und nimm die Batterien heraus."
    ],
    done: { t: "Eine echte Türklingel, von dir gebaut! Professor Pustebacke verpasst nie wieder Besuch.", mood: "proud" }
  },
  mystery: {
    h2: "Die verkehrte Batterie",
    intro: "Stell deine <b>Vermutung</b> auf!",
    q: "Pulpo nimmt die Batterien heraus und legt sie <b>andersherum</b> wieder ein. Jetzt fließt der Strom rückwärts durch die Spule. Klingelt die Klingel noch?",
    opts: { rings: "Ja, sie klingelt noch", silent: "Nein, sie bleibt stumm", backwards: "Sie klingelt rückwärts" },
    test: "Denk daran, was der Elektromagnet anzieht. Zieht ein Magnet Eisen mit seinem Nordpol an, mit seinem Südpol oder mit beiden?",
    answer: "🔔 <b>Sie klingelt noch!</b> Fließt der Strom rückwärts, tauschen Nordpol und Südpol des Elektromagneten die Plätze. Aber ein Magnet zieht Eisen mit <b>jedem</b> seiner Pole an. Also wird der Arm genauso angezogen. Ziehen, ding, unterbrechen, zurückfedern!",
    fact: "🔔 <b>Wirklich wahr:</b> Der erste Elektromagnet wurde in den 1820er-Jahren gebaut. Wenig später bauten Erfinder einen Hammer und eine Glocke dazu. So entstand die elektrische Klingel, die mehr als hundert Jahre lang in Schulen, Läden und Feuerwachen geläutet hat.",
    star: "Die Klingel funktioniert, weil sie sich immer wieder selbst ausschaltet. Das Anhalten gehört dazu! Klappt es bei <i>dir</i> auch besser, wenn du kleine Pausen machst? Wann ist es eine gute Idee, kurz anzuhalten?"
  },
  draw: {
    h2: "Zeichne die Klingel, Schritt für Schritt",
    intro: [
      "Zeichne einen Comic von der elektrischen Klingel in <b>4 Bildern</b>: Knopf drücken, der Magnet zieht den Hammer, der Kreis wird unterbrochen, die Feder zieht ihn zurück.",
      { t: "Zeig mit Pfeilen, in welche Richtung sich der Arm bewegt. Und mal ein großes DING in Bild 2!", mood: "think" }
    ],
    check: ["👆 der Knopf", "🧲 der Elektromagnet", "🔨 der Hammer und die Glocke", "🌀 die Feder", "➡️ Pfeile"],
    nice: { t: "Ein Klingel-Comic! Damit könntest du einer ganzen Klasse was beibringen.", mood: "proud" },
    file: "ding-dong.png"
  },
  badge: {
    h1: "Professor Pustebacke hat es gehört!", name: "Klingel-Profi",
    lines: [
      { t: "DING-DING-DING! Professor Pustebacke hat die Tür so schnell aufgemacht, dass er sich vor Überraschung aufgeblasen hat. Und die Freundin vom Dienstag hat endlich eine Tasse Tee bekommen. 🐡", mood: "proud" },
      "Heute hast du gelernt, wie eine elektrische Klingel funktioniert: Ein <b>Elektromagnet</b> zieht den Hammer an, der Arm unterbricht dabei den Kreis, und die Feder zieht ihn zurück. Immer und immer wieder.",
      { t: "Als Nächstes: Wir bringen einen Elektromagneten dazu, sich im Kreis zu drehen. Mach dich bereit für einen Wirbelwind! Wir sehen uns auf der Karte.", mood: "happy" }
    ]
  }
}});
