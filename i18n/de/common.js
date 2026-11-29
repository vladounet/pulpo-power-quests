/* Gemeinsame Texte — Deutsch */
Quest.i18n.add("de", {
  game: { title: "Pulpos Strom-Abenteuer", cadet: "Funkenprofi" },
  credit: { line: "🐙 Pulpos Strom-Abenteuer kommt von {creator} – Geschichten, die Kinder neugierig auf die Welt machen. Kostenlos und Open Source auf {github}." },
  voice: { listen: "▶ Anhören", replay: "🔁 Nochmal", stop: "Stopp", auto: "AUTO", autoOn: "Pulpo liest automatisch vor", autoOff: "Automatisches Vorlesen ist aus: Tippe auf ▶ zum Anhören" },
  nav: { map: "◂ Karte", mapAria: "Zurück zur Karte von Voltopia", step: "Schritt {n}", skip: "Überspringen ›", resume: "↪ Weiter bei Schritt {n}" },
  sound: { on: "Ton an", off: "Ton aus" },

  btn: {
    nextLine: "Weiter ▸", ready: "Ich bin bereit! ▸", gotIt: "Alles klar ▸", letsBuild: "Jetzt wird gebaut ▸",
    realKit: "Jetzt in echt ▸", itWorks: "Es klappt! ▸", mystery: "Rätselzeit ▸", drawTime: "Ab ans Zeichnen ▸",
    finish: "Mission beenden ▸", backMap: "🗺️ Zurück nach Voltopia", again: "↺ Noch mal spielen", showMe: "Zeig's mir! 👀",
    level2: "Level 2 ▸", reset: "↺ Von vorn", hint: "💡 Tipp",
    skipKit: "Kein Kasten zur Hand? Überspringen", skipDraw: "Ich habe auf Papier gezeichnet"
  },

  label: {
    mission: "Mission {n}", learn: "Pulpo erklärt", play: "Ausprobieren", build: "Jetzt in echt",
    mystery: "Rätselfrage", draw: "Zeichnen", complete: "Mission geschafft"
  },

  part: { battery: "BATTERIE", switch: "SCHALTER", bulb: "LÄMPCHEN", clips: "TESTKLEMMEN" },

  sim: {
    aria: "Schaltbrett: Tippe auf einen Anschluss und dann auf einen zweiten, um ein Kabel dazwischen zu klemmen",
    knobAria: "Anschluss", switchAria: "Schalthebel: Tippe, um ihn umzulegen", bulbAria: "Lämpchen: Tippe, um es hinein- oder herauszuschrauben",
    help: "🖐️ Tippe auf einen Anschluss, dann auf einen zweiten: Schon klemmt ein Kabel dazwischen. Tippst du auf ein Kabel, ist es wieder weg.",
    helpSwitch: "Tippe auf den Schalthebel, um ihn umzulegen.",
    helpBulb: "Tippe auf ein Lämpchen, um es herauszuschrauben.",
    already: "Die beiden sind schon verbunden!",
    zap: "ZAPP!", open: "OFFEN", closed: "GESCHLOSSEN",
    level: "Level {n} von {m}",
    closeit: { t: "Alles verbunden... aber die Zugbrücke ist oben! Tippe auf den Schalthebel und <b>schließ</b> den Schalter.", mood: "think" },
    bypass: { t: "Hmm, der Strom hat eine Abkürzung <i>am</i> Lämpchen vorbei gefunden. Darum bekommt es nichts ab. Jedes Kabel sollte zu einem <i>anderen</i> Teil führen.", mood: "think" },
    noswitch: { t: "Es leuchtet! Aber der Schalter ist nicht im Kreis. So kann er das Licht nicht ausschalten. Bau ihn mit in den Kreis ein.", mood: "think" },
    short: { t: "AU WEIA! Vor Schreck spritzt mir die Tinte raus! Du hast <b>+</b> direkt mit <b>−</b> verbunden, ganz ohne Lämpchen. Das ist ein <b>Kurzschluss</b>: Der Strom rast im Kreis, ohne etwas zu tun, und die Batterie wird heiß. Schnell, tippe auf das Kabel und nimm es weg!", mood: "oops" }
  },

  build: {
    title: "Mach deinen Kasten auf!",
    trouble: "🔧 Klappt nicht? Die Spürnasen-Checkliste",
    troubleList: [
      "Sitzt jedes Kabel mit dem <b>blanken Metall</b> fest unter seinem Anschluss (nicht mit dem Kunststoff)?",
      "Sind die Lämpchen eingeschraubt? Nicht zu locker, nicht zu fest?",
      "Liegt die Batterie richtig herum (+ an +)? Ist sie neu?",
      "Ist ein Schalter dabei? Dann drück den Hebel ganz bis in die Klemme.",
      "Immer noch dunkel? Nimm ein anderes Lämpchen. Lämpchen können durchbrennen."
    ],
    safety: { t: "Unser Sicherheits-Schwur: Wir nehmen <b>nie</b> Strom aus der Steckdose, nur aus Batterien. Und wir verbinden nie + direkt mit −. Versprochen? Tentakel drauf!", mood: "think" }
  },

  mystery: {
    guess: { t: "Spannende Vermutung! Aber wer forscht, rät nicht einfach. Wer forscht, <b>testet</b>.", mood: "think" },
    right: { t: "Richtig vorhergesagt! Genau so denken echte Forscherinnen und Forscher.", mood: "proud" },
    surprise: { t: "Überraschung! Und genau dann lernt man beim Forschen am meisten.", mood: "wow" }
  },

  draw: {
    colour: "Farbe", pen: "Stift", thin: "Dünn", mid: "Mittel", fat: "Dick", eraser: "Radiergummi",
    stamps: "Stempel", oops: "Hoppla", undo: "↶ Zurück", clear: "🗑 Alles weg", save: "💾 Bild speichern",
    placeStamp: "Tippe aufs Blatt, dann klebt der Stempel dort!", saved: "Gespeichert! Zeig es einem Erwachsenen 🎉",
    padAria: "Zeichenblock", stampAria: "Stempel",
    caption: "{mission} · Pulpos Strom-Abenteuer"
  },

  missions: {
    m00: { title: "Die Schatztruhe", topic: "Dein Experimentierkasten" },
    m01: { title: "Haare zu Berge!", topic: "Elektrische Ladung" },
    m02: { title: "Es werde Licht!", topic: "Der geschlossene Stromkreis" },
    m03: { title: "Pulpos Geheimcode", topic: "Schaltzeichen" },
    m04: { title: "Die Spürnasen-Detektei", topic: "Leiter und Nichtleiter" },
    b1: { title: "Der Leuchtturm", topic: "Bau eine Lampe – ganz allein!" },
    m05: { title: "Polonaise oder Krakenarme?", topic: "Reihen- und Parallelschaltung" },
    m06: { title: "Das Treppenhaus-Rätsel", topic: "Wechselschaltung" },
    m07: { title: "Die Einbahnstraße", topic: "Leuchtdioden (LEDs)" },
    m08: { title: "Alarm an der Schatztruhe", topic: "Summer und Magnetschalter" },
    m09: { title: "Zitronen-Power", topic: "Obstbatterie" },
    b2: { title: "Die Ampel von Voltopia", topic: "Rot und Grün" },
    m10: { title: "Pulpos Schubsometer", topic: "Spannungsmesser" },
    m11: { title: "Der Strom-Tacho", topic: "Strommesser" },
    m12: { title: "Dreh am Dimmer!", topic: "Widerstand" },
    m13: { title: "Der Sonnenfänger", topic: "Solarstrom" },
    b3: { title: "Das Helligkeits-Rennen", topic: "Bonus · ab 10 Jahren" },
    m14: { title: "Die unsichtbaren Tentakel", topic: "Magnetfelder" },
    m15: { title: "Nie mehr verirrt!", topic: "Bau einen Kompass" },
    m16: { title: "Der Draht, der zum Magneten wurde", topic: "Elektromagnete" },
    m17: { title: "Ding-Dong!", topic: "Die elektrische Klingel" },
    m18: { title: "Schleudergang!", topic: "Elektromotor" },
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
      { name: "Die Funkenbucht", sub: "Was ist Strom?" },
      { name: "Die Korallen-Kreuzung", sub: "Wege für den Strom" },
      { name: "Der Messgraben", sub: "Wie viel Strom?" },
      { name: "Die Magnet-Tiefsee", sub: "Strom ↔ Magnetismus" }
    ],
    hello: [
      { t: "Hallo, Funkenprofi! Ich bin <b>Pulpo</b>: acht Arme, ein großes Herz – und null Licht. 🐙", mood: "wow" },
      "Ein Sturm hat alle Lichter in Voltopia ausgepustet. Das ist meine Stadt tief unten im Meer. Mit jeder Mission, die du schaffst, geht in einem Haus das Licht wieder an.",
      { t: "Tippe auf eine leuchtende Mission und leg los. Die Nachtfische zählen auf uns!", mood: "happy" }
    ],
    back: [
      { t: "Da bist du ja wieder, Funkenprofi! In Voltopia leuchten schon <b>{n}</b> Lichter. Schau mal, wie das Riff funkelt!", mood: "proud" },
      "Such dir die nächste leuchtende Mission aus. Und halte deinen Kasten bereit!"
    ],
    parents: "<b>Für Erwachsene:</b> Jede Mission dauert 20–40 Minuten und nutzt den EUDAX-Experimentierkasten Elektrizität &amp; Magnetismus. AA-Batterien (Mignon) liegen dem Kasten nicht bei. Kinder arbeiten nur mit Batterien, niemals mit der Steckdose. Der Spielstand wird nur in diesem Browser gespeichert."
  }
});
