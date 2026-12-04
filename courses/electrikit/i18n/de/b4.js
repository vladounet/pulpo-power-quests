/* Endboss · Voltopia leuchtet wieder — Deutsch */
Quest.i18n.add("de", { b4: {
  pageTitle: "Endboss: Voltopia leuchtet wieder · Zone 4",
  label: "Endboss",
  art: { dark: "Voltopia bei Nacht: Die Stadt flackert, und der Tiefseehafen liegt dunkel unter einer Sturmwolke", lit: "Ganz Voltopia leuchtet, mit Feuerwerk" },
  hook: [
    { t: "Funkenprofi... schau dir Voltopia an. Der Leuchtturm, die Kreuzung, die Schatztruhe: Jedes Licht, das du angeknipst hast, leuchtet wieder!", mood: "wow" },
    { t: "Aber ein Viertel ist noch stockdunkel: der <b>Tiefseehafen</b>, ganz unten in der Magnet-Tiefsee. Und heute Nacht kommt der Sturm zurück!", mood: "oops" },
    "Siehst du, wie die Stadt flackert? Bleibt der Hafen dunkel, könnte der Sturm wieder <b>alles</b> ausknipsen. Jedes Haus, das du zum Leuchten gebracht hast, steht auf dem Spiel.",
    { t: "Das ist der <b>Endboss</b>. Keine Schritt-für-Schritt-Hilfe. Du brauchst alles: Stromkreise, Schalter, Krakenarme, LEDs, Magnete und Motoren.", mood: "think" },
    { t: "Heute bist du nicht nur Funkenprofi. Heute wird <b>erfunden</b>: Du baust eine Maschine, die noch niemand vor dir gebaut hat. Bereit?", mood: "happy" }
  ],
  toolbox: {
    label: "Dein Werkzeugkasten", h2: "Alles, was du gelernt hast",
    intro: "Vor dem großen Bau machen wir deinen Werkzeugkasten auf. Jede Karte ist eine Zone von Voltopia. Tippe alle an und erinnere dich, was du alles kannst!",
    tap: "zum Öffnen tippen",
    flipped: "Zonen erinnert: {n} / 4",
    done: "Werkzeugkasten voll! 🧰",
    allMet: { t: "Ach du dicker Tintenfisch, schau dir das an! Acht Arme, und trotzdem könnte ich nicht alles tragen, was du weißt.", mood: "proud" },
    cards: {
      z1: { icon: "⚡", name: "Die Funkenbucht", nick: "Zone 1",
            back: "Geriebene Stäbe tragen elektrische <b>Ladung</b>. Strom fließt nur in einem <b>geschlossenen Stromkreis</b>. <b>Schaltzeichen</b> sind unser Geheimcode. <b>Leiter</b> lassen den Strom durch, <b>Nichtleiter</b> halten ihn auf." },
      z2: { icon: "🪸", name: "Die Korallen-Kreuzung", nick: "Zone 2",
            back: "Bei der Polonaise teilen sich alle den Schubs. Bei den <b>Krakenarmen</b> bekommt jedes Teil seinen eigenen Weg. Ein Wechselschalter wählt das Gleis. Eine LED ist eine Einbahnstraße. Ein Magnetschalter bewacht Schätze. Und sogar Zitronen können Batterien sein!" },
      z3: { icon: "📏", name: "Der Messgraben", nick: "Zone 3",
            back: "Ein <b>Voltmeter</b> misst den Schubs, ein <b>Amperemeter</b> misst den Strom. Ein Dimmer macht die Wasserrutsche enger, also fließt weniger. Ein <b>Solarpanel</b> macht aus Licht Strom." },
      z4: { icon: "🧲", name: "Die Magnet-Tiefsee", nick: "Zone 4",
            back: "Magnete haben einen Nordpol und einen Südpol. Strom in einer Spule macht einen Magneten: So funktionieren Klingeln und Motoren. Vertausch die Kabel, und ein Motor dreht sich andersherum. Dreh einen Motor mit der Hand, und er macht Strom!" }
    }
  },
  brief: {
    label: "Einsatzbesprechung", h2: "Was der Tiefseehafen braucht",
    intro: "Hier ist die Wunschliste von der Hafenmeisterei. Für jedes Ziel brauchst du etwas aus deinem Werkzeugkasten. Wie du es verkabelst, entscheidest du!",
    goals: [
      { icon: "💡", t: "Die <b>Hafenlampe</b> leuchtet mit voller Kraft.", hint: "Polonaise oder Krakenarme: In der Polonaise muss sich die Lampe den Schubs teilen. Darum leuchtet sie schwach." },
      { icon: "🌀", t: "Der <b>Propeller</b> dreht sich richtig herum und pustet die Schlammwolken vom Sturm aus dem Hafen.", hint: "Schleudergang: Ein Motor dreht sich andersherum, wenn der Strom andersherum durch ihn fließt." },
      { icon: "🔴", t: "Das <b>LED-Schild</b> leuchtet, damit die Schiffe den Hafen finden.", hint: "Die Einbahnstraße: Die <b>+</b>-Seite der LED muss zum <b>+</b> der Batterie zeigen." },
      { icon: "🚨", t: "Der <b>Nachtalarm</b> summt nur, wenn das Tor aufgeht und sein Magnet beim Tor-Sensor ankommt.", hint: "Alarm an der Schatztruhe: Magnetschalter und Summer gehören auf denselben Weg." },
      { icon: "🌙", t: "<b>Ein</b> Hauptschalter macht den ganzen Hafen aus.", hint: "Die Ampel von Voltopia: Setz den Hauptschalter dorthin, wo jeder Weg durchführt." },
      { icon: "🚫", t: "Kein Kurzschluss!", hint: "Der Sicherheits-Schwur: nie + direkt mit − verbinden." }
    ],
    stars: "Du startest mit ⭐⭐⭐. Jeder Tipp kostet einen Stern. Aber weniger als ⭐ bekommst du nie."
  },
  play: {
    label: "Endboss",
    goalsTitle: "Hafen-Checkliste", hint: "💡 Tipp (−1 ⭐)",
    intro: { t: "Das ist der Hafen: eine Batterie, ein Hauptschalter, ein Tor-Sensor, ein Alarm, eine Lampe, ein Propeller und ein LED-Schild. Jedes geschaffte Ziel wird grün. Jetzt bist du dran!", mood: "happy" },
    helpMagnet: "Tippe auf den Magneten, um das Tor auf- oder zuzumachen.",
    hints: [
      { t: "Fang mit dem Hauptweg an: <b>+</b> der Batterie → Hauptschalter. Alles andere hängt am <b>anderen</b> Anschluss vom Hauptschalter.", mood: "think" },
      { t: "Krakenarme! Gib der Lampe, dem Propeller und dem LED-Schild <b>jeweils</b> ein eigenes Kabel vom Hauptschalter und ein eigenes Kabel zurück zum <b>−</b> der Batterie. Die roten Anschlüsse zeigen zum Hauptschalter.", mood: "think" },
      { t: "Der Alarm ist noch ein Arm: Hauptschalter → Tor-Sensor → Alarm → <b>−</b> der Batterie. Dann schließ den Hauptschalter!", mood: "think" }
    ],
    closeit: { t: "Alles ist verkabelt... aber der Hafen schläft noch! Tippe auf den <b>Hauptschalter</b> und schließ ihn.", mood: "think" },
    noMain: { t: "Da funktioniert etwas, obwohl der Hauptschalter offen ist! Nachts muss der Hafen <b>ganz</b> dunkel sein. Jeder Weg muss durch den Hauptschalter führen.", mood: "think" },
    backwards: { t: "Der Propeller dreht sich rückwärts! Er saugt die Schlammwolken <b>in</b> den Hafen hinein. Bäh! Tausch die zwei Kabel am Propeller.", mood: "oops" },
    ledBack: { t: "Das LED-Schild bleibt dunkel: Seine Einbahnstraße zeigt in die falsche Richtung. Dreh seine Kabel um!", mood: "think" },
    dim: { t: "Die Lampe leuchtet, aber nur schwach, wie ein verschlafenes Glühwürmchen. Muss sie sich in einer Polonaise den Schubs teilen? Gib ihr einen <b>eigenen</b> Arm.", mood: "think" },
    alarmAlways: { t: "BSSSS! Der Alarm geht los, und das Tor ist zu! Der Tor-Sensor muss auf <b>demselben</b> Weg sitzen wie der Alarm.", mood: "oops" },
    win: [
      { t: "Die Lampe strahlt! Der Propeller pustet! Das Schild leuchtet! DER TIEFSEEHAFEN LEUCHTET! 🌟", mood: "proud" },
      "Du hast Krakenarme gebaut, damit alles den vollen Schubs bekommt. Eine Einbahnstraße richtig herum, einen Motor, der sich richtig herum dreht, und einen Magnet-Sensor auf einem eigenen Arm. Das ist echtes Erfinden!"
    ],
    test: "Teste den Nachtalarm: Tippe auf den Magneten und mach das Tor auf. Dann mach den Hauptschalter auf und schau zu, wie der ganze Hafen schlafen geht.",
    main: "HAUPTSCHALTER", sensor: "TOR-SENSOR", alarm: "ALARM", lamp: "LAMPE", fan: "PROPELLER", sign: "SCHILD"
  },
  invent: {
    label: "Bau es in echt", h2: "Such dir deine Erfindung aus",
    intro: "Jetzt bist du dran: Erfinde mit deinem Kasten etwas Echtes. Such dir eine dieser drei Erfindungen aus, oder nimm sie als Startpunkt für deine eigene Idee!",
    opts: {
      car: {
        name: "Magnetauto", tag: "🅴 Magnetauto · oder ein Spielzeugauto",
        what: "Ein Auto, das fährt, ohne dass es jemand berührt. Angeschubst von der unsichtbaren Kraft eines Magneten. Und mit Scheinwerfern!",
        needs: ["das kleine Magnetauto (oder ein Spielzeugauto mit einem kleinen Magneten obendrauf geklebt)", "den Stabmagneten", "Batteriehalter, Schalter, LED und 3 Kabel (für die Scheinwerfer)"],
        note: "🅴 Das Magnetauto steht nur auf der Teileliste von EUDAX. Kein Magnetauto? Kleb einen der kleinen Magnete auf irgendein Spielzeugauto. Halte Magnete fern von Handys, Karten und kleinen Geschwistern.",
        steps: [
          "Stell das Auto auf einen glatten Tisch oder Boden.",
          "Halt den Stabmagneten nah hinter das Auto, ohne es zu berühren. Fährt das Auto weg, oder kommt es näher? Dreh den Magneten um und finde das Ende, das <b>schubst</b>.",
          "Fahr mit dem Auto einen Slalom um zwei Becher, nur mit dem unsichtbaren Schubs!",
          "Scheinwerfer: Kleb den Batteriehalter aufs Auto und verkabel <b>+</b> der Batterie → Schalter → LED (langes Bein zuerst) → <b>−</b> der Batterie.",
          "Schließ den Schalter, mach das Zimmerlicht aus und fahr mit deinem leuchtenden Auto durchs Dunkle!"
        ],
        say: { t: "Oh, ein Auto, das von gar nichts angeschubst wird! Nordpol schubst Nordpol weg, weißt du noch?", mood: "wow" },
        done: { t: "Brumm! Angeschubst von einer unsichtbaren Magnetkraft, beleuchtet von deinem eigenen Stromkreis. Fahren wie ein echtes Erfindungsgenie!", mood: "proud" }
      },
      trolley: {
        name: "Windwagen", tag: "🅴 Fahrgestell · oder ein Pappauto",
        what: "Ein kleiner Wagen, den sein eigener Propeller vorwärtsschiebt. Wie ein Ventilator auf Rädern.",
        needs: ["das Fahrgestell (oder ein Spielzeugauto, oder eine kleine Pappschachtel)", "den Motor mit dem Propeller", "Batteriehalter, Schalter und 3 Kabel", "Klebeband"],
        note: "🅴 Das Fahrgestell steht nur auf der Teileliste von EUDAX. Kein Fahrgestell? Kleb alles auf ein Spielzeugauto, oder auf einen kleinen Schachteldeckel, der auf vier runden Stiften liegt. Halte Finger und Haare vom drehenden Propeller fern.",
        steps: [
          "Kleb den Motor <b>hinten</b> aufs Fahrgestell, sodass der Propeller nach hinten herausragt. Kleb den Batteriehalter in die Mitte.",
          "Verkabel ihn: <b>+</b> der Batterie → Schalter → Motor → <b>−</b> der Batterie.",
          "Schließ den Schalter und halt einen Papierstreifen hinter den Propeller. In welche Richtung bläst der Wind?",
          "Der Wind muss nach <b>hinten</b> blasen, damit der Wagen nach vorne fährt. Falsche Richtung? Vertausch die zwei Kabel am Motor.",
          "Stell ihn auf einen glatten Boden und lass ihn flitzen! Mach den Schalter auf, wenn du fertig bist."
        ],
        say: { t: "Ein Windwagen! Der Propeller schubst die Luft nach hinten, und die Luft schubst den Wagen nach vorne. Jeder Schubs bekommt einen Schubs zurück!", mood: "wow" },
        done: { t: "Wuuusch! Du hast aus Strom Wind gemacht, und aus Wind eine Fahrt. Dafür reiße ich alle acht Arme hoch!", mood: "proud" }
      },
      combo: {
        name: "Licht + Alarm", tag: "klappt mit jedem Kasten",
        what: "Die Erfindung aus dem Tiefseehafen für dein eigenes Zimmer: eine Lampe, die anbleibt, und ein Alarm, der nur losgeht, wenn die Tür aufgeht.",
        needs: ["Batteriehalter, Hauptschalter, Lämpchen und Summer", "den Magnetschalter 🅼 und einen kleinen Magneten (oder deinen zweiten Schalter)", "6 oder 7 Kabel, Klebeband, eine Tür oder eine Schachtel mit Deckel"],
        note: "Klappt mit jedem Kasten. Den Magnetschalter gibt es nur bei Mysterystone 🅼. Kein Magnetschalter? Nimm den zweiten normalen Schalter. Kleb ihn so fest, dass die aufgehende Tür oder der Deckel ihn zudrückt, wie beim Alarm an der Schatztruhe.",
        steps: [
          "Hauptweg: <b>+</b> der Batterie → Hauptschalter.",
          "Arm 1: Hauptschalter → Lämpchen → <b>−</b> der Batterie. Schließ den Hauptschalter: Die Lampe leuchtet.",
          "Arm 2: Hauptschalter → Magnetschalter → Summer → <b>−</b> der Batterie.",
          "Kleb den Magneten und den Magnetschalter an eine Tür oder einen Schachteldeckel, sodass der Magnet beim Aufmachen beim Schalter ankommt. Denk an Zwickis Truhe!",
          "Teste es: Lampe an, Tür zu, Ruhe. Tür auf: BSSSS! Hauptschalter auf: Alles schläft."
        ],
        say: { t: "Der Tiefseehafen in deinem eigenen Zimmer! Die Lampe auf einem Arm, der Alarm auf einem anderen. Klassische Krakenarme!", mood: "happy" },
        done: { t: "Licht UND Alarm, jedes auf seinem eigenen Arm, mit einem Hauptschalter. Das ist eine echte Sicherheitsanlage!", mood: "proud" }
      }
    }
  },
  draw: {
    label: "Bauplan", h2: "Zeichne deinen Bauplan",
    intro: [
      "Jede große Erfindung beginnt als <b>Bauplan</b>: eine sorgfältige Zeichnung, die zeigt, wie sie funktioniert. Damit jeder sie nachbauen kann.",
      { t: "Zeichne deine Erfindung und dann ihren Stromkreis im Geheimcode. Beschrifte die Teile und gib deiner Erfindung einen Namen!", mood: "think" }
    ],
    check: ["✏️ deine Erfindung, gezeichnet", "🔋 ihr Stromkreis in Schaltzeichen", "🏷️ Beschriftungen für die Teile", "⭐ ein Name für deine Erfindung"],
    nice: { t: "Was für ein Bauplan! Jetzt fehlt nur noch eins: die Unterschrift vom Erfindungsgenie.", mood: "proud" },
    file: "bauplan.png"
  },
  sign: {
    label: "Unterschreib", h2: "Deine Erfindungs-Urkunde",
    intro: [
      "Wer etwas erfindet, unterschreibt sein Werk. Tipp deinen <b>Vornamen</b> ein und unterschreib deine Urkunde.",
      { t: "Dann kannst du sie ausdrucken und neben deinen Bauplan hängen!", mood: "happy" }
    ],
    nameLabel: "Dein Vorname",
    placeholder: "Vorname",
    signBtn: "✍️ Unterschreiben",
    print: "🖨️ Drucken",
    privacy: "Dein Name bleibt nur auf diesem Gerät. Er wird nirgendwohin geschickt.",
    star: "Jede Maschine auf der Welt war zuerst eine Idee in irgendeinem Kopf. Welches Problem würdest <i>du</i> gern mit deiner nächsten Erfindung lösen? Und wem würde sie helfen?",
    empty: { t: "Tipp zuerst deinen Vornamen ins Feld, dann unterschreib!", mood: "think" },
    signed: { t: "Unterschrieben! Ach du dicker Tintenfisch, jetzt ist es amtlich: Voltopia hat ein brandneues Erfindungsgenie!", mood: "proud" },
    cert: {
      title: "Erfindungs-Urkunde",
      certifies: "Hiermit wird bestätigt:",
      relit: "hat das Licht in jeden Winkel von Voltopia zurückgebracht und das hier erfunden:",
      anything: "eine brandneue Maschine",
      pulpo: "Chef-Elektrikerin von Voltopia",
      inventor: "Erfindungsgenie",
      date: "Datum"
    }
  },
  badge: {
    h1: "Voltopia leuchtet!", name: "Erfindungsgenie von Voltopia",
    stars: "Deine Wertung: {stars}",
    lines: [
      { t: "Schau, Funkenprofi! Der Tiefseehafen leuchtet, und der Sturm ist einfach vorbeigezogen. Jedes einzelne Licht in Voltopia ist an! 🎆", mood: "wow" },
      "Von einem kleinen Funken an einem Stab bis zu Motoren, Magneten und deiner eigenen Erfindung. Das hast du alles geschafft.",
      { t: "Ich habe acht Arme, aber um dich richtig zu drücken, bräuchte ich ungefähr achtzig. Also bekommst du jetzt eine ganz, ganz große Umarmung!", mood: "proud" },
      { t: "Voltopia wird nie wieder dunkel sein, denn jetzt hat es dich. Frag weiter, bau weiter, erfinde weiter. Mach's gut, du Erfindungsgenie!", mood: "happy" }
    ]
  }
}});
