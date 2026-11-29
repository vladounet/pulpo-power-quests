/* Mission 8 · Alarm an der Schatztruhe — Deutsch */
Quest.i18n.add("de", { m08: {
  pageTitle: "Alarm an der Schatztruhe · Mission 8",
  art: { dark: "Pulpos Schatztruhe mit einer listigen Krabbe", lit: "Pulpos Schatztruhe, von einer Alarmanlage bewacht" },
  hook: [
    { t: "Funkenprofi, ich hab ein Problem. Ein <b>hinterlistiges</b> Problem mit acht Beinen und zwei Scheren.", mood: "oops" },
    "Jemand macht nachts meine Schatztruhe auf und mopst meine glänzendsten Kronkorken. Ich habe Kratzspuren gefunden... und Krümel von Algentoast. Ich habe <b>Zwicki, die Krabbe</b>, im Verdacht!",
    { t: "Wir brauchen eine <b>Alarmanlage</b>: etwas, das einen Höllenlärm macht, sobald jemand die Truhe öffnet.", mood: "think" },
    { t: "Dafür nehmen wir zwei neue Teile: einen <b>Summer</b> und einen ganz schlauen Schalter, den ein <b>Magnet</b> umlegt. Ganz ohne Finger!", mood: "wow" }
  ],
  sensor: {
    label: "Ein geheimer Schalter", h2: "Der Magnetschalter",
    intro: [
      "Das ist ein <b>Magnetschalter</b>. Fachleute sagen auch <b>Reedschalter</b>. In dem kleinen Glasröhrchen liegen zwei dünne Metallstreifen, die sich fast berühren.",
      { t: "Tippe auf den Magneten, dann kommt er näher. Tippe noch mal, dann geht er weg. Hör gut hin!", mood: "think" }
    ],
    near: { t: "BSSSSS! Der Magnet hat die zwei Metallstreifen zusammengezogen. Sie berühren sich, der Kreis ist zu, und der Summer kreischt los!", mood: "wow" },
    away: { t: "Magnet weg: Die Streifen federn auseinander, der Kreis ist offen, und es ist wieder still.", mood: "happy" },
    progress: "Bring den Magneten näher und nimm ihn wieder weg",
    done: [
      { t: "Ein Schalter, den du umlegen kannst, <b>ohne ihn anzufassen</b>! Der Magnet wirkt einfach durch das Glas hindurch.", mood: "proud" },
      "Und der <b>Summer</b>? Darin steckt ein winziges Plättchen. Wenn Strom hindurchfließt, zittert es tausende Male in jeder Sekunde hin und her. Dieses Zittern hörst du als Summen."
    ]
  },
  play: {
    l1name: "Bring ihn zum Summen", l2name: "Der Magnet-Alarm",
    l1intro: { t: "Zuerst soll der Summer summen: Batterie, Schalter und Summer in einen Kreis.", mood: "happy" },
    l2intro: { t: "Jetzt die echte Alarmanlage: Tausch den Schalter gegen den <b>Magnetschalter</b> aus. Dann teste ihn mit dem Magneten!", mood: "happy" },
    l1win: { t: "BSSSS! Au, meine Ohren! Es klappt!", mood: "wow" },
    l2win: { t: "Magnet nah: BSSSS. Magnet weg: Stille. Unser Alarm-Sensor funktioniert!", mood: "proud" },
    testIt: { t: "Der Kreis sieht gut aus. Jetzt tippe auf den Magneten, bring ihn näher und teste deine Alarmanlage!", mood: "think" },
    noReed: { t: "Es summt sogar, wenn der Magnet weit weg ist! Der Magnetschalter muss <b>im</b> Kreis sitzen. Sonst kann er nichts anhalten.", mood: "think" },
    hint1: { t: "Batterie <b>+</b> → Schalter → Summer → Batterie <b>−</b>. Dann schließ den Schalter.", mood: "think" },
    hint2: { t: "Batterie <b>+</b> → Magnetschalter → Summer → Batterie <b>−</b>. Dann bring den Magneten näher.", mood: "think" }
  },
  chest: {
    label: "Der Plan", h2: "Wohin kommt der Sensor?",
    intro: [
      "Hier siehst du meine Truhe von der Seite. Auf den Deckel habe ich einen Magneten geklebt. Wo muss der Magnetschalter hin, damit der Alarm losgeht, <b>wenn der Deckel aufgeht</b>?",
      { t: "Such dir eine Stelle aus. Dann mach den Deckel auf und zu und teste es. Probier ruhig herum!", mood: "think" }
    ],
    spots: { front: "Vorne", back: "Hinten", bottom: "Unten drunter" },
    pick: "1. Setz den Sensor:", lid: "2. Teste ihn:",
    open: "🔓 Deckel auf", close: "🔒 Deckel zu",
    frontClosed: { t: "BSSSS! Es summt, solange die Truhe <b>zu</b> ist. Die ganze Nacht lang. Ich würde kein Auge zutun! Und für Zwicki wäre es schön leise.", mood: "oops" },
    frontOpen: { t: "Der Deckel ist auf... und der Alarm verstummt! Das ist genau verkehrt herum.", mood: "oops" },
    bottom: { t: "Stille, egal was der Deckel macht. Der Magnet kommt nie in die Nähe vom Sensor. Zwicki könnte alles mitnehmen!", mood: "think" },
    backClosed: { t: "Deckel zu: Ruhe. Gut! Und jetzt mach ihn auf...", mood: "think" },
    backOpen: { t: "BSSSS! Wenn der Deckel aufgeht, klappt er nach hinten, und der Magnet landet genau neben dem Sensor. Erwischt, Zwicki!", mood: "wow" },
    progress: "Finde die Stelle, an der Zwicki in die Falle geht",
    done: { t: "Genialer Plan! Setz den Sensor <b>dorthin, wo der Magnet ankommt</b>, wenn der Deckel aufgeht.", mood: "proud" }
  },
  build: {
    intro: "Jetzt bewachen wir eine echte Schatzkiste! Du brauchst eine Schachtel mit einem Deckel, der nach hinten aufklappt. Ein Schuhkarton ist prima.",
    steps: [
      "Bau den Kreis: Batterie <b>+</b> → Magnetschalter → Summer → Batterie <b>−</b>. Teste ihn: Halt den Magneten an den Schalter.",
      "Kleb einen kleinen Magneten <b>oben</b> auf den Deckel, nahe an der vorderen Kante.",
      "Klapp den Deckel ganz auf. Wo landet der Magnet? Genau dort klebst du den Magnetschalter hinten an die Schachtel. Wenn nötig, stapel ein paar Bücher hinter die Schachtel.",
      "Deckel zu: Stille? Deckel auf: BSSSS? Schieb den Schalter so lange hin und her, bis es klappt.",
      "Kein Magnetschalter in deinem Kasten? Dann nimm den normalen Schalter. Kleb ihn so fest, dass der aufgehende Deckel seinen Hebel zudrückt.",
      "Leg deinen Schatz hinein und warte auf den Dieb... 😼"
    ],
    done: { t: "Eine Alarmanlage, die wirklich funktioniert, von dir gebaut! Da hat Zwicki keine Chance.", mood: "proud" }
  },
  mystery: {
    h2: "Das Rätsel der Ladentür",
    intro: "Stell deine <b>Vermutung</b> auf!",
    q: "Auch Ladentüren haben einen Magnet-Sensor. Aber dort sitzt der Magnet genau neben dem Sensor, wenn die Tür <b>zu</b> ist. Woher weiß der Laden dann, dass jemand die Tür aufmacht?",
    opts: { stronger: "Der Magnet wird stärker", other: "Ihr Sensor funktioniert andersherum", magic: "Zauberei" },
    test: "Denk an unsere Truhe: Was wäre, wenn der Alarm darauf achtet, dass der Strom <b>aufhört</b> zu fließen, statt darauf zu warten, dass er anfängt?",
    answer: "🔄 <b>Ihr Sensor funktioniert andersherum!</b> Ist die Tür zu, hält der Magnet den Schalter <b>geschlossen</b>, und ein winziger Strom fließt die ganze Zeit. Geht die Tür auf, springt der Schalter <b>auf</b> und der Strom hört auf. Die Alarmanlage merkt das und schlägt Alarm!",
    fact: "🧪 <b>Wirklich wahr:</b> Der Reedschalter wurde 1936 erfunden. Heute stecken Magnet-Sensoren überall: in Alarmanlagen, in Fahrradtachos, in manchen Kühlschranktüren und in vielen Laptops. Die merken so, wann du den Deckel zuklappst.",
    star: "Eine gute Alarmanlage ist fast immer still. Sie macht nur Lärm, wenn etwas Wichtiges passiert. Wann ist es besser, ruhig zu bleiben? Und wann solltest <i>du</i> Alarm schlagen?"
  },
  draw: {
    h2: "Zeichne einen Alarm-Plan",
    intro: [
      "Zeichne einen Alarm-Plan für <b>deine</b> Zimmertür: Wo käme der Magnet hin, und wo der Sensor?",
      { t: "Zeichne auch den Kreis dazu: Batterie, Magnetschalter, Summer. Und vielleicht einen sehr verdutzten Dieb!", mood: "think" }
    ],
    check: ["🚪 deine Tür", "🧲 der Magnet", "🔘 der Sensor", "🚨 der Summer im Kreis"],
    nice: { t: "Ausgezeichneter Plan, ganz schön gerissen. Äh, ich meine: ganz schön <i>sicher</i>!", mood: "proud" },
    file: "schatztruhen-alarm.png"
  },
  badge: {
    h1: "Der Schatz ist sicher!", name: "Schatzwache",
    lines: [
      { t: "Zwicki hat es letzte Nacht wieder versucht. BSSSSS! Er hat meine Kronkorken fallen lassen und ist davongeflitzt. Seitwärts. Sehr schnell seitwärts. 🦀", mood: "proud" },
      "Heute hast du den <b>Summer</b> kennengelernt, der aus Strom einen Ton macht. Und den <b>Magnetschalter</b>, den ein Magnet auf- und zumacht, ohne ihn zu berühren.",
      { t: "Als Nächstes gehen uns die Batterien aus! Können wir Strom aus... Obst machen? Wir sehen uns auf der Karte!", mood: "happy" }
    ]
  }
}});
