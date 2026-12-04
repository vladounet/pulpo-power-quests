/* Mission 13 · Der Sonnenfänger — Deutsch */
Quest.i18n.add("de", { m13: {
  pageTitle: "Der Sonnenfänger · Mission 13",
  art: { dark: "Die Sonnenkuppel mit leeren Batterien", lit: "Die Sonnenkuppel mit funkelndem Solardach" },
  hook: [
    { t: "Funkenprofi, hier oben! Das ist die <b>Sonnenkuppel</b>, auf dem höchsten Riff von Voltopia. Sie ist so nah an der Wasseroberfläche, dass das Sonnenlicht auf ihrem Dach tanzt.", mood: "wow" },
    "Hier drin ziehen die Seetang-Gärtner ihren Seetang. Aber jede Woche sind ihre Batterien leer, und jemand muss den ganzen Weg hinunterschwimmen und neue holen.",
    { t: "Batterien werden leer. Zitronen werden leer. Aber die Sonne scheint hier <b>jeden einzelnen Tag</b>... und keiner nutzt sie!", mood: "think" },
    { t: "Was, wenn das Dach <b>Sonnenlicht einfangen</b> und daraus Strom machen könnte? Ach du dicker Tintenfisch, das probieren wir aus!", mood: "happy" }
  ],
  inside: {
    label: "In einem Solarpanel", h2: "So fängst du die Sonne ein",
    intro: "Ein <b>Solarpanel</b> macht aus Licht Strom. Ohne Brennstoff, ohne Zitronen, ohne bewegliche Teile! Dreh die Karten um und finde heraus, wie das geht.",
    tap: "zum Umdrehen tippen", flipAll: "Alle 3 Karten umdrehen", flipped: "{n} von 3 umgedreht", done: "Alle umgedreht! ★",
    allMet: [
      { t: "Licht rein, Strom raus. Je heller das Licht, desto größer der Schubs!", mood: "proud" },
      "Und wenn gar kein Licht da ist, gibt das Panel nichts. Merk dir das, das wird noch wichtig!"
    ],
    cards: {
      silicon: { name: "Silizium", nick: "Aus Sand gemacht", back: "Eine Solarzelle ist eine dünne Scheibe aus <b>Silizium</b>. Das ist ein Stoff, den man aus ganz normalem Sand gewinnt. Er steckt auch in Computerchips." },
      light: { name: "Licht", nick: "Der Stups", back: "Wenn Licht auf das Silizium trifft, gibt es winzigen Teilchen einen Stups. Die heißen <b>Elektronen</b>. Die Zelle ist so gebaut, dass sie nur in eine Richtung wandern können. Und das gibt einen <b>Schubs</b>." },
      row: { name: "Viele Zellen", nick: "Eine Polonaise", back: "Eine Zelle allein gibt nur einen kleinen Schubs. Darum stecken in einem Panel viele Zellen hintereinander, wie Batterien in einer Polonaise. Und ihr Schubs zählt sich zusammen." }
    }
  },
  play: {
    l1name: "Sonnenmotor", l2name: "Solar-LED",
    helpSun: "Tippe auf die Sonne, um das Licht zu ändern: Wolken, volle Sonne oder Nacht.",
    motor: "SOLARMOTOR",
    l1intro: { t: "Heute keine Batterie! Nur ein <b>Solarpanel</b> und ein Motor. Verbinde sie zu einem Kreis und gib dem Panel dann etwas Sonnenschein.", mood: "happy" },
    l2intro: { t: "Jetzt eine <b>LED</b>. Vorsicht, sie ist eine Einbahnstraße: Ihr <b>+</b>-Anschluss muss zum <b>+</b> vom Panel zeigen.", mood: "happy" },
    cloudy: { t: "Eine Wolke ist im Weg, darum dreht sich der Motor nur langsam. Tippe auf die Sonne und verjag die Wolke!", mood: "think" },
    dark: { t: "Es ist Nacht: kein Licht, kein Strom. Das Panel kann gar nichts schubsen. Tippe auf die Sonne!", mood: "oops" },
    moreSun: { t: "Der Kreis stimmt, aber die LED braucht mehr Schubs, als ein Panel unter Wolken geben kann. Mehr Licht!", mood: "think" },
    reversed: { t: "Die LED ist <b>falsch herum</b>, darum ist ihre Einbahnstraße gesperrt. Tausch ihre zwei Kabel.", mood: "think" },
    l1win: { t: "Schau, wie er sich dreht! Dieser Motor läuft mit reinem Sonnenschein. Ganz ohne Batterie!", mood: "wow" },
    l2win: [
      { t: "Sie leuchtet! Sonnenlicht rein, Licht raus. Ach du dicker Tintenfisch!", mood: "wow" },
      { t: "Unser Panel kann eine LED leuchten lassen und einen kleinen Motor drehen. Aber ein <b>Lämpchen</b> ist viel durstiger. Mit einem kleinen Panel glimmt ein Lämpchen nur schwach, oder gar nicht.", mood: "think" }
    ],
    hint1: { t: "<b>+</b> vom Panel → ein Anschluss vom Motor. Anderer Anschluss vom Motor → <b>−</b> vom Panel. Dann tippe auf die Sonne, bis sie ganz da ist.", mood: "think" },
    hint2: { t: "<b>+</b> vom Panel → <span class=\"red-dot\"></span> roter Anschluss der LED. Schwarzer Anschluss der LED → <b>−</b> vom Panel. Dann volle Sonne!", mood: "think" }
  },
  build: {
    intro: "Jetzt fangen wir echten Sonnenschein ein! <b>Solarpanel</b> und <b>Solarmotor</b> stehen auf der Teileliste von EUDAX. Aber nicht jeder Kasten hat sie, schau also in deinem nach. Am besten klappt es an einem sonnigen Tag.",
    steps: [
      "Schau nie direkt in die Sonne, nicht einmal eine Sekunde lang. Schau lieber auf dein Panel!",
      "Verbinde den <span class=\"red-dot\"></span> roten Anschluss vom Solarpanel mit einem Anschluss vom Solarmotor und den schwarzen Anschluss mit dem anderen.",
      "Bring das Panel nach draußen oder an ein sonniges Fenster und richte es auf die Sonne. Dreht sich der Motor?",
      "Deck das Panel mit der Hand ab, dann nimm die Hand wieder weg. Kipp es von der Sonne weg. Was macht der Motor?",
      "Tausch den Motor gegen die LED (roter Anschluss an roten Anschluss). Bonus: Probier ein Lämpchen. Ein kleines Panel gibt nur wenig Strom. Darum glimmt das Lämpchen nur schwach, wenn überhaupt.",
      "Kein Solarpanel? Wenn dein Kasten die <b>lichtgesteuerte LED</b> hat, schließ sie an zwei Batterien an und deck ihren kleinen Lichtsensor mit der Hand ab. Sie macht keinen Strom, sie <i>steuert</i> ihn mit Licht. Oder such einen Taschenrechner mit einem kleinen dunklen Streifen über dem Display: Bei vielen Taschenrechnern ist das eine Solarzelle!"
    ],
    done: { t: "Du hast Sonnenschein eingefangen und daraus Bewegung gemacht! Die Seetang-Gärtner müssen nie wieder Batterien holen.", mood: "proud" }
  },
  mystery: {
    h2: "Das Mondschein-Rätsel",
    intro: "Stell deine <b>Vermutung</b> auf!",
    q: "Es ist Nacht, und ein großer, heller <b>Vollmond</b> scheint. Kann unser Solarpanel den Motor mit Mondlicht drehen?",
    opts: { same: "Ja, genau wie mit der Sonne", slow: "Ja, aber langsamer", nothing: "Es passiert so gut wie nichts" },
    test: "Denk daran, woher das Mondlicht kommt. Macht der Mond sein eigenes Licht?",
    answer: "🚫 <b>So gut wie nichts!</b> Der Mond macht kein eigenes Licht: Mondlicht ist Sonnenlicht, das vom Mond zurückgeworfen wird. Und ein Vollmond ist ungefähr <b>400.000-mal</b> schwächer als die Sonne. Das ist viel zu wenig, um einen Motor zu drehen.",
    fact: "☀️ <b>Wirklich wahr:</b> Sonnenlicht braucht ungefähr <b>8 Minuten</b> von der Sonne bis zur Erde. Das Licht, das deinen Motor gedreht hat, war schon unterwegs, bevor du mit dieser Mission angefangen hast!",
    star: "Pflanzen fangen schon seit Hunderten Millionen Jahren Sonnenlicht mit ihren Blättern ein. Lange bevor Menschen Solarpanels erfunden haben. Was könnten Menschen noch lernen, wenn sie sich etwas von der Natur abschauen?"
  },
  draw: {
    h2: "Zeichne ein Solardach für Voltopia",
    intro: [
      "Erfinde ein <b>Solardach</b> für ein Haus in Voltopia, oder für dein eigenes Zuhause! Zeichne die Panels, die Sonne und die Kabel, die nach drinnen führen.",
      { t: "Was soll der Sonnenschein antreiben? Einen Ventilator, Lampen, eine Seetang-Gießpumpe? Du entscheidest!", mood: "think" }
    ],
    check: ["☀️ die Sonne", "🟦 Solarpanels", "〰️ Kabel", "🌀 was es antreibt"],
    nice: { t: "Ein Dach, das Sonnenschein trinkt! Die Seetang-Gärtner sind begeistert.", mood: "proud" },
    file: "solardach.png"
  },
  badge: {
    h1: "Die Sonnenkuppel strahlt!", name: "Sonnenfang-Profi",
    lines: [
      { t: "Das Dach der Sonnenkuppel funkelt, die Pumpen summen, und der Seetang wächst wie verrückt! 🌿", mood: "proud" },
      "Heute hast du gelernt: Ein <b>Solarpanel</b> macht aus <b>Licht</b> Strom. Mehr Licht gibt mehr Schubs, und ohne Licht gibt es nichts. Ein kleines Panel ist super für LEDs und kleine Motoren, aber zu schwach für ein durstiges Lämpchen.",
      { t: "Als Nächstes: der Bonus-Boss von Zone 3, für große Spürnasen! Bring deine Messgeräte und deinen schärfsten Spürnasen-Verstand mit. Wir sehen uns auf der Karte.", mood: "happy" }
    ]
  }
}});
