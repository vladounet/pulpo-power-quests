/* Mission 7 · Die Einbahnstraße — Deutsch */
Quest.i18n.add("de", { m07: {
  pageTitle: "Die Einbahnstraße · Mission 7",
  art: { dark: "Das Quallentor, ganz dunkel", lit: "Das Quallentor leuchtet" },
  hook: [
    { t: "Funkenprofi! Das <b>Quallentor</b> ist der Eingang zum Nachtmarkt von Voltopia. Sein Schild besteht aus winzigen, superhellen Lichtern. Die heißen <b>LEDs</b>.", mood: "wow" },
    "Ich habe eine LED an eine Batterie angeschlossen, genau wie ein Lämpchen... und nichts. Kein Fünkchen!",
    { t: "Dann habe ich sie umgedreht, und <b>zack</b>, sie leuchtet! Dieselbe LED, dieselbe Batterie, dieselben Kabel. Ach du dicker Tintenfisch, was ist denn da los?", mood: "think" },
    { t: "Ich glaube, dieses kleine Licht hat ein Geheimnis. Knacken wir es zusammen!", mood: "happy" }
  ],
  door: {
    label: "Das Geheimnis", h2: "Eine Tür, die nur in eine Richtung aufgeht",
    intro: [
      "Hier ist eine LED an einer Batterie. Sie ist dunkel. Tippe auf den Knopf, um die <b>LED umzudrehen</b>.",
      { t: "Und dann dreh sie wieder zurück. Pass gut auf!", mood: "think" }
    ],
    flip: "↻ LED umdrehen",
    lit: { t: "Sie leuchtet! Jetzt zeigt das lange Beinchen, die <b>+</b>-Seite, zum <b>+</b> der Batterie.", mood: "wow" },
    dark: { t: "Wieder dunkel! Andersherum kommt der Strom nicht durch.", mood: "oops" },
    progress: "Dreh die LED zweimal um",
    done: [
      { t: "Geknackt! Eine LED ist eine <b>Einbahnstraße</b> für den Strom.", mood: "proud" },
      "Fachleute nennen so eine Einbahnstraße <b>Diode</b>. LED ist Englisch und heißt <b>L</b>ight <b>E</b>mitting <b>D</b>iode, auf Deutsch Leuchtdiode: eine Einbahnstraße, die Licht macht.",
      { t: "Eine LED muss also richtig herum sitzen. Ihr längeres Beinchen ist die <b>+</b>-Seite. Es muss zum <b>+</b> der Batterie zeigen.", mood: "think" }
    ]
  },
  meet: {
    label: "Lämpchen gegen LED", h2: "Zwei Sorten Licht",
    intro: "Lämpchen und LEDs machen beide Licht, aber auf ganz verschiedene Art. Tippe auf jede Karte und finde heraus, wie!",
    tap: "zum Umdrehen tippen", flipAll: "Alle 3 Karten umdrehen", flipped: "{n} von 3 umgedreht", done: "Alle umgedreht! ★",
    allMet: { t: "Jetzt weißt du, warum die ganze Welt auf LEDs umsteigt!", mood: "proud" },
    cards: {
      bulb: { name: "Lämpchen", nick: "Der Hitzkopf", back: "Darin wird ein superdünner Draht so <b>heiß</b>, dass er glüht. Der meiste Strom wird zu Wärme, nicht zu Licht. Vorsicht, an Lämpchen kannst du dir die Finger verbrennen!" },
      led: { name: "LED", nick: "Die Coole", back: "Darin steckt ein winziger Chip, ungefähr so groß wie ein Sandkorn. Der Strom bringt ihn zum Leuchten, <b>ohne dass er heiß wird</b>. Jede LED leuchtet in einer Farbe: rot, grün, blau…" },
      legs: { name: "LED-Beinchen", nick: "Lang + / kurz −", back: "Eine LED hat zwei Beinchen. Das <b>lange Beinchen</b> ist <b>+</b>, das kurze ist <b>−</b>. Beim LED-Baustein in deinem Kasten gehört das lange Beinchen zum <span class=\"red-dot\"></span> roten Anschluss." }
    }
  },
  play: {
    l1name: "Bring die LED zum Leuchten", l2name: "Zwei LEDs, zwei Farben",
    l1intro: { t: "Bau einen Kreis: Batterie, Schalter und LED. Denk an die Einbahnstraße: Der <b>+</b>-Anschluss der LED muss zum <b>+</b> der Batterie zeigen.", mood: "happy" },
    l2intro: { t: "Bring das Schild am Tor zum Leuchten: Die <b>rote</b> und die <b>grüne</b> LED sollen gleichzeitig strahlen!", mood: "happy" },
    l1win: { t: "Sie leuchtet! Und du hast die Richtung richtig erwischt. Du denkst schon wie ein echter Technik-Profi!", mood: "proud" },
    l2win: { t: "Rot und Grün, Seite an Seite, jede auf ihrem eigenen Weg. Sehr schick!", mood: "proud" },
    reversed: { t: "Der Kreis ist zu, aber eine LED sitzt <b>falsch herum</b>. Ihre Tür bleibt also zu. Vertausch ihre zwei Kabel.", mood: "think" },
    conga: { t: "Hmm, beide LEDs bleiben dunkel. Zwei LEDs in einer <b>Polonaise</b> brauchen mehr Schubs, als eine Batterie hat. Gib jeder ihre eigenen Krakenarme!", mood: "think" },
    hint1: { t: "Batterie <b>+</b> → Schalter → der <span class=\"red-dot\"></span> rote <b>+</b>-Anschluss der LED. Schwarzer Anschluss der LED → Batterie <b>−</b>. Dann schließ den Schalter.", mood: "think" },
    hint2: { t: "Krakenarme! Jede LED bekommt zwei eigene Kabel: ihren <b>+</b>-Anschluss zum <b>+</b> der Batterie, ihren <b>−</b>-Anschluss zum <b>−</b> der Batterie.", mood: "think" },
    red: "ROTE LED", green: "GRÜNE LED"
  },
  build: {
    intro: "Such den <b>LED-Baustein</b> in deinem Kasten. Darin ist ein winziger Widerstand eingebaut, der die LED schützt. Schließ nie eine nackte LED direkt an Batterien an: Sie kann durchbrennen!",
    steps: [
      "Steck <b>zwei Batteriehalter</b> zusammen und leg in jeden eine AA-Batterie. LEDs brauchen etwas mehr Schubs, als eine Batterie hergibt.",
      "Verbinde <b>+</b> der Batterie mit dem Schalter und den Schalter mit dem <span class=\"red-dot\"></span> roten Anschluss vom LED-Baustein (dem langen Beinchen).",
      "Verbinde den schwarzen Anschluss der LED mit <b>−</b> der Batterie.",
      "Schließ den Schalter. Leuchtet sie? Wenn nicht: Prüf nach, ob der rote Anschluss wirklich zum <b>+</b> führt.",
      "Jetzt vertausch die zwei Kabel an der LED. Was passiert? Tausch sie wieder zurück.",
      "Bonus: Bau zusätzlich ein Lämpchen in den Kreis ein, hinter die LED. Leuchtet das Lämpchen so hell wie sonst?"
    ],
    done: { t: "Du hast die Einbahnstraße gezähmt! Die meisten Lichter auf der Welt sind heute LEDs. Und du kennst ihr Geheimnis.", mood: "proud" }
  },
  mystery: {
    h2: "Das Energie-Rätsel",
    intro: "Stell deine <b>Vermutung</b> auf!",
    q: "Ein Lämpchen und eine LED leuchten <b>genau gleich hell</b>. Welches von beiden braucht weniger Strom?",
    opts: { bulb: "Das Lämpchen", led: "Die LED", same: "Beide gleich viel" },
    test: "Denk an die Karten: Was macht ein Lämpchen außer Licht noch jede Menge?",
    answer: "💡 <b>Die LED!</b> Ein Lämpchen macht aus dem meisten Strom <b>Wärme</b>. Eine LED macht viel mehr davon zu Licht. Darum braucht sie für dasselbe Leuchten nur etwa <b>ein Viertel</b> vom Strom.",
    fact: "🌍 <b>Wirklich wahr:</b> Deshalb verkaufen viele Länder keine alten Glühbirnen mehr. Weil überall LEDs leuchten, spart die ganze Welt riesig viel Strom. Jede einzelne Nacht.",
    star: "Eine Diode lässt nur in eine Richtung etwas durch. Kennst du noch andere Einbahnstraßen? Drei zum Anfangen: eine Katzenklappe, ein Drehkreuz... und die kleinen Klappen in deinem eigenen Herzen. Die sorgen dafür, dass dein Blut in die richtige Richtung fließt!"
  },
  draw: {
    h2: "Zeichne die Einbahnstraße",
    intro: [
      "Mach einen Comic über die Einbahnstraße in der LED: Der Strom kommt richtig herum an und darf rein. Dann kommt er falsch herum an und bleibt stecken.",
      { t: "Bonus: Zeichne das Schaltzeichen der LED: ein Dreieck, das auf einen Strich zeigt, mit zwei kleinen Pfeilen für das Licht.", mood: "think" }
    ],
    check: ["🚪 die Einbahnstraße", "➡️ richtig herum: Sie leuchtet", "⛔ falsch herum: dunkel", "🔺 das LED-Schaltzeichen"],
    nice: { t: "Ha! Den Comic würde ich glatt zweimal lesen. Super gemacht!", mood: "proud" },
    file: "einbahnstrasse.png"
  },
  badge: {
    h1: "Das Quallentor leuchtet!", name: "LED-Ass",
    lines: [
      { t: "Der Nachtmarkt hat geöffnet, und die Quallen leuchten mit deinen LEDs um die Wette! 🪼", mood: "proud" },
      "Heute hast du gelernt: Eine <b>LED</b> ist eine <b>Diode</b>, eine Einbahnstraße für den Strom. Das lange Beinchen, <b>+</b>, muss zum <b>+</b> der Batterie zeigen. Und LEDs brauchen für ihr Licht viel weniger Strom als Lämpchen.",
      { t: "Als Nächstes: Zwicki, die Krabbe, klaut meinen Schatz! Zeit für eine Alarmanlage. Wir sehen uns auf der Karte!", mood: "happy" }
    ]
  }
}});
