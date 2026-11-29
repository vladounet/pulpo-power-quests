/* Gemeinsame Texte — Deutsch */
Quest.i18n.add("de", {
  game: { title: "Pulpos Strom-Abenteuer", cadet: "Funkenprofi" },
  nav: { map: "◂ Karte", mapAria: "Zurück zur Karte von Voltopia" },
  sound: { on: "Ton an", off: "Ton aus" },

  btn: {
    nextLine: "Weiter ▸", ready: "Ich bin bereit! ▸", gotIt: "Verstanden ▸", letsBuild: "Los, wir bauen ▸",
    realKit: "Jetzt mit dem echten Kasten ▸", itWorks: "Es funktioniert! ▸", mystery: "Rätselzeit ▸", drawTime: "Jetzt wird gezeichnet ▸",
    finish: "Mission beenden ▸", backMap: "🗺️ Zurück nach Voltopia", again: "↺ Nochmal spielen", showMe: "Zeig es mir! 👀",
    level2: "Level 2 ▸", reset: "↺ Von vorne", hint: "💡 Tipp",
    skipKit: "Gerade keinen Kasten da? Überspringen", skipDraw: "Ich habe auf Papier gezeichnet"
  },

  label: {
    mission: "Mission {n}", learn: "Pulpo erklärt", play: "Probier es aus", build: "Bau es in echt",
    mystery: "Rätselfrage", draw: "Zeichne es", complete: "Mission geschafft"
  },

  part: { battery: "BATTERIE", switch: "SCHALTER", bulb: "LÄMPCHEN", clips: "TESTKLEMMEN" },

  sim: {
    aria: "Schaltbrett: Tippe auf einen Anschluss und dann auf einen anderen, um ein Kabel anzuschließen",
    knobAria: "Anschluss", switchAria: "Schalthebel: Tippe, um ihn umzulegen", bulbAria: "Lämpchen: Tippe, um es ein- oder auszuschrauben",
    help: "🖐️ Tippe auf einen Anschluss und dann auf einen anderen, um ein Kabel dazwischen zu klemmen. Tippe auf ein Kabel, um es zu entfernen.",
    helpSwitch: "Tippe auf den Schalthebel, um ihn umzulegen.",
    helpBulb: "Tippe auf ein Lämpchen, um es herauszuschrauben.",
    already: "Die zwei sind schon verbunden!",
    zap: "ZAPP!", open: "OFFEN", closed: "GESCHLOSSEN",
    level: "Level {n} von {m}",
    closeit: { t: "Alles ist verbunden... aber die Zugbrücke ist oben! Tippe auf den Schalthebel, um ihn zu <b>schließen</b>.", mood: "think" },
    bypass: { t: "Hmm, der Strom hat eine Abkürzung <i>um</i> ein Lämpchen herum gefunden, also bekommt dieses Lämpchen nichts. Jedes Kabel sollte zu einem <i>anderen</i> Teil führen.", mood: "think" },
    noswitch: { t: "Es leuchtet! Aber der Schalter gehört nicht zum Kreis, also kann er das Licht nicht ausschalten. Bau den Schalter in den Kreis ein.", mood: "think" },
    short: { t: "OH NEIN! Meine Tinte! Du hast <b>+</b> direkt mit <b>−</b> verbunden, ohne Lämpchen dazwischen. Das ist ein <b>Kurzschluss</b>: Der Strom rast herum, ohne etwas zu tun, und die Batterie wird heiß. Tippe auf das Kabel, um es zu entfernen!", mood: "oops" }
  },

  build: {
    title: "Öffne deinen Kasten!",
    trouble: "🔧 Klappt nicht? Die Detektiv-Checkliste",
    troubleList: [
      "Ist jeder Anschluss fest auf das <b>blanke Metall</b> am Kabelende geschraubt (nicht auf den Kunststoff)?",
      "Sind die Lämpchen eingeschraubt: nicht zu locker und nicht zu fest?",
      "Liegt die Batterie richtig herum (+ zu +)? Ist sie neu?",
      "Falls ein Schalter dabei ist: Ist der Hebel ganz in die Klemme gedrückt?",
      "Immer noch nichts? Probiere ein anderes Lämpchen. Lämpchen können durchbrennen."
    ],
    safety: { t: "Sicherheits-Schwur: Wir benutzen <b>niemals</b> die Steckdose, nur Batterien. Und wir verbinden nie + direkt mit −. Großes Tentakel-Ehrenwort?", mood: "think" }
  },

  mystery: {
    guess: { t: "Oh, spannende Vermutung! Aber echte Forscher raten nicht nur. Echte Forscher <b>testen</b>.", mood: "think" },
    right: { t: "Du hast es vorhergesagt! So denken echte Forscher.", mood: "proud" },
    surprise: { t: "Überraschung! Wenn Forscher überrascht werden, lernen sie am meisten.", mood: "wow" }
  },

  draw: {
    colour: "Farbe", pen: "Stift", thin: "Dünn", mid: "Mittel", fat: "Dick", eraser: "Radierer",
    stamps: "Stempel", oops: "Hoppla", undo: "↶ Zurück", clear: "🗑 Löschen", save: "💾 Bild speichern",
    placeStamp: "Tippe aufs Blatt, um ihn zu setzen!", saved: "Gespeichert! Zeig es einem Erwachsenen 🎉",
    padAria: "Zeichenblock", stampAria: "Stempel",
    caption: "{mission} · Pulpos Strom-Abenteuer"
  },

  missions: {
    m00: { title: "Die Schatztruhe", topic: "Lerne deinen Kasten kennen" },
    m01: { title: "Der Haarsträube-Stab", topic: "Statische Elektrizität" },
    m02: { title: "Das erste Licht", topic: "Geschlossene Stromkreise" },
    m03: { title: "Pulpos Geheimcode", topic: "Schaltzeichen" },
    m04: { title: "Leiter-Detektive", topic: "Leiter und Isolatoren" },
    b1: { title: "Der Leuchtturm", topic: "Eine Lampe, ganz ohne Hilfe!" },
    m05: { title: "Polonaise oder Krakenarme", topic: "Reihe und parallel" },
    m06: { title: "Das Treppenhaus-Rätsel", topic: "Wechselschaltung" },
    m07: { title: "Die Einbahntür", topic: "LEDs" },
    m08: { title: "Der Schatztruhen-Alarm", topic: "Summer und Magnetschalter" },
    m09: { title: "Zitronen-Power", topic: "Obstbatterie" },
    b2: { title: "Die Ampel von Voltopia", topic: "Rot / Grün" },
    m10: { title: "Pulpos Schubs-o-Meter", topic: "Spannungsmesser" },
    m11: { title: "Der Strom-Zähler", topic: "Strommesser" },
    m12: { title: "Der Dimmer-Regler", topic: "Widerstand" },
    m13: { title: "Der Sonnenfänger", topic: "Solarstrom" },
    b3: { title: "Das Helligkeits-Rennen", topic: "Bonus · ab 10 Jahren" },
    m14: { title: "Die unsichtbaren Tentakel", topic: "Magnetfelder" },
    m15: { title: "Nie mehr verirren", topic: "Bau einen Kompass" },
    m16: { title: "Das Kabel, das zum Magneten wurde", topic: "Elektromagnete" },
    m17: { title: "Ding-Dong-Klingel", topic: "Elektrische Klingel" },
    m18: { title: "Dreh dich!", topic: "Elektromotor" },
    m19: { title: "Kurbel los!", topic: "Generator" },
    b4: { title: "Voltopia leuchtet wieder", topic: "Erfinde, was du willst" }
  },

  map: {
    welcome: "Willkommen, Funkenprofi",
    h1: "Bring Voltopia zum Leuchten!",
    count: "Lichter an: {n} / {total}",
    zone: "Zone {n}",
    missionN: "Mission {n}", boss: "Boss", final: "Finale",
    soon: "bald", lit: "★ leuchtet",
    zones: [
      { name: "Die Funken-Untiefen", sub: "Was ist Strom?" },
      { name: "Die Korallen-Kreuzung", sub: "Wege für den Strom" },
      { name: "Der Mess-Graben", sub: "Wie viel Strom?" },
      { name: "Der Magnet-Abgrund", sub: "Strom ↔ Magnetismus" }
    ],
    hello: [
      { t: "Hallo, Funkenprofi! Ich bin <b>Pulpo</b>: acht Arme, ein großes Herz und null Licht. 🐙", mood: "wow" },
      "Ein Sturm hat alle Lichter in Voltopia ausgeknipst, meiner Stadt unter dem Meer. Jede Mission, die du schaffst, schaltet ein Gebäude wieder ein.",
      { t: "Tippe auf eine leuchtende Mission, um loszulegen. Die Nachtfische zählen auf uns!", mood: "happy" }
    ],
    back: [
      { t: "Willkommen zurück, Funkenprofi! Wieder leuchtende Lichter in Voltopia: <b>{n}</b>. Schau, wie das Riff funkelt!", mood: "proud" },
      "Such dir die nächste leuchtende Mission aus. Halte deinen Kasten bereit!"
    ],
    parents: "<b>Für Erwachsene:</b> Jede Mission dauert 20–40 Minuten und nutzt den EUDAX-Experimentierkasten Elektrizität &amp; Magnetismus. AA-Batterien sind nicht enthalten. Kinder benutzen nur Batterien, niemals die Steckdose. Der Fortschritt wird nur in diesem Browser gespeichert."
  }
});
