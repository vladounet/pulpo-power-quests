/* Mission 15 · Nie mehr verirrt! — Deutsch */
Quest.i18n.add("de", { m15: {
  pageTitle: "Nie mehr verirrt! · Mission 15",
  art: { dark: "Pulpos verirrte Schleifenspur im Dunkeln", lit: "Der Kompassplatz mit seiner großen leuchtenden Windrose" },
  hook: [
    { t: "Ach du dicker Tintenfisch, Funkenprofi, ich habe mich <b>verirrt</b>! Hier unten in der Magnet-Tiefsee ist es so dunkel, dass jede Richtung gleich aussieht.", mood: "oops" },
    "Ich bin eine Stunde lang im Kreis geschwommen. Dreimal bin ich am selben Stein vorbeigekommen! Ich habe ihn Kalle getauft. Hallo noch mal, Kalle.",
    { t: "Die Entdecker von Voltopia brauchen etwas, womit sie die richtige Richtung finden, auch im Dunkeln. Seeleute haben das schon vor Hunderten von Jahren gelöst, mit einem winzigen Magneten...", mood: "think" },
    { t: "Heute finden wir heraus, wie ein <b>Kompass</b> funktioniert. Und du baust sogar deinen eigenen!", mood: "wow" }
  ],
  secret: {
    label: "Das Kompass-Geheimnis", h2: "Woher weiß ein Kompass das?",
    intro: "Ein Kompass weiß immer, wo Norden ist. Aber wie? Dreh die Karten um und finde es heraus!",
    tap: "zum Umdrehen tippen", flipAll: "Alle 3 Karten umdrehen", flipped: "{n} von 3 umgedreht", done: "Alle umgedreht! ★",
    allMet: [
      { t: "Ein Kompass ist also ein winziger Magnet, der auf einen riesigen Magneten hört: auf die Erde selbst!", mood: "wow" },
      "Sein rotes Ende, das Nordende, dreht sich immer zum magnetischen Norden. Jetzt weißt du, wo welche Richtung ist, egal wo du bist."
    ],
    cards: {
      needle: { name: "Die Nadel", nick: "Der winzige Magnet", back: "Eine Kompassnadel ist ein dünner <b>Magnet</b>. Sie liegt auf einer Spitze, damit sie sich frei drehen kann. Ihr Nordende ist meistens rot angemalt." },
      earth: { name: "Die Erde", nick: "Der Riesenmagnet", back: "Tief im Inneren der Erde wirbelt heißes, flüssiges Eisen herum. Dadurch wirkt unser ganzer Planet wie ein riesiger Magnet, mit unsichtbaren Feldlinien rundherum." },
      north: { name: "Magnetischer Nordpol", nick: "Fast ganz oben", back: "Die Nadel zeigt zum <b>magnetischen Nordpol</b>. Der liegt in der Nähe vom Nordpol, aber ein paar Hundert Kilometer davon entfernt. Und er wandert jedes Jahr ein Stückchen weiter." }
    }
  },
  lab: {
    label: "Das Nadel-Labor", h2: "Bau einen Kompass",
    intro: [
      "Wir können eine ganz normale Nähnadel in einen Magneten verwandeln! Zieh den Magneten an der Nadel entlang, vom <b>Öhr</b> bis zur <b>Spitze</b>.",
      { t: "Dann heb ihn hoch und fang wieder beim Öhr an. Immer in dieselbe Richtung, wie wenn du eine Katze streichelst!", mood: "think" }
    ],
    aria: "Eine Nadel auf einem Tisch und ein Magnet, den du an ihr entlangziehen kannst",
    magnetAria: "Magnet: Zieh ihn an der Nadel entlang, vom Öhr bis zur Spitze",
    help: "🖐️ Zieh den Magneten an der Nadel entlang, vom Öhr bis zur Spitze. Oder tippe auf den Knopf.",
    helpFloat: "🖐️ Warte, bis die Nadel stillsteht. Dann dreh die Schüssel.",
    eye: "Öhr", point: "Spitze", real: "Kompass",
    meter: "Magnetkraft: {n} von {m}",
    strokeBtn: "🧲 Einmal streichen", floatBtn: "💧 Auf Korken setzen", turnBtn: "🔄 Schüssel drehen",
    progress: "Magnetisieren, schwimmen lassen, dann zweimal die Schüssel drehen",
    first: { t: "Einmal gestrichen! Jeder Strich richtet die winzigen Teilchen im Stahl ein bisschen mehr aus, alle in dieselbe Richtung.", mood: "happy" },
    backwards: { t: "Hoppla, falsch herum! Wenn du in die andere Richtung streichst, bringst du die winzigen Teilchen wieder durcheinander. Immer vom Öhr zur Spitze.", mood: "oops" },
    ready: { t: "Die Nadel ist jetzt ein Magnet! Setzen wir sie auf einen Korken, der in einer Schüssel mit Wasser schwimmt.", mood: "wow" },
    floating: { t: "Los geht's. Der Korken schwimmt, also kann sich die Nadel frei drehen... genau wie eine Kompassnadel auf ihrer Spitze.", mood: "think" },
    north: { t: "Sie steht still! Schau auf den echten Kompass: Beide zeigen in dieselbe Richtung, nach <b>Norden</b>. Jetzt dreh die Schüssel und schau, was passiert.", mood: "wow" },
    back: { t: "Sie ist gleich wieder nach Norden geschwenkt! Dreh die Schüssel noch einmal.", mood: "happy" },
    done: [
      { t: "Egal wie du die Schüssel drehst, die Nadel kommt immer wieder nach Norden zurück. Du hast einen echten Kompass gebaut!", mood: "proud" },
      "Genau so haben Seeleute früher Kompasse gebaut: mit einer magnetisierten Nadel, die auf Wasser schwimmt."
    ]
  },
  map: {
    label: "Finde den Schatz", h2: "Schatzsuche im Dunkeln",
    intro: [
      "Finden wir mit unserem Kompass einen versunkenen Schatz! Es ist stockdunkel, aber der Kompass zeigt, wo <b>Norden</b> ist: genau nach oben.",
      { t: "Lies jeden Hinweis und tippe auf die richtige Richtung. Ein Merkspruch, im Uhrzeigersinn rundherum: <b>N</b>ie <b>O</b>hne <b>S</b>eife <b>W</b>aschen!", mood: "think" }
    ],
    aria: "Eine dunkle Karte aus Kästchen, mit Pulpo in einer Ecke",
    dirs: { N: "Norden", E: "Osten", S: "Süden", W: "Westen" },
    letters: { N: "N", E: "O", S: "S", W: "W" },
    clue: "Hinweis {n}: Schwimm nach <b>{dir}</b> · Felder: {steps}",
    found: "💎 Schatz gefunden!",
    progress: "Folge allen 4 Hinweisen",
    wrong: "Da geht es nach <b>{dir}</b>. Der Hinweis sagt <b>{want}</b>. Schau auf den Kompass!",
    next: { t: "Nächster Hinweis!", mood: "happy" },
    done: [
      { t: "SCHATZ! Eine ganze Truhe voller glänzender Kronkorken! Und kein einziger Stein namens Kalle.", mood: "wow" },
      "Mit einem Kompass findest du deinen Weg, auch wenn du gar nichts siehst."
    ]
  },
  build: {
    intro: "Bauen wir einen echten Kompass! Du brauchst eine <b>Nähnadel</b>, den <b>Stabmagneten</b>, eine dünne Scheibe <b>Korken</b> (oder einen Plastikdeckel von einer Flasche), eine <b>Schüssel mit Wasser</b> aus Plastik oder Glas und den <b>Kompass</b> aus dem Kasten zum Vergleichen. Nadeln sind spitz, darum hilft hier ein <b>Erwachsener</b> mit.",
    steps: [
      "Bitte einen Erwachsenen um Hilfe. Halt die Nadel am Öhr fest, nie an der Spitze.",
      "Streich mit einem Ende vom Magneten über die Nadel, vom Öhr bis zur Spitze, etwa 30-mal. Immer in dieselbe Richtung! Heb den Magneten zwischen den Strichen hoch in die Luft.",
      "Bitte den Erwachsenen, die Nadel oben auf den Korken zu kleben. Dann setz den Korken vorsichtig in die Mitte vom Wasser.",
      "Warte und schau zu: Der Korken dreht sich langsam und bleibt stehen. Leg den Kompass aus dem Kasten ein Stück neben die Schüssel. Zeigen beide in dieselbe Richtung?",
      "Markier das Ende der Nadel, das nach Norden zeigt, mit einem Filzstift. Dann dreh die Schüssel vorsichtig. Kommt die Nadel zurück?",
      "Halt den Magneten beim Testen weit weg von deinem Kompass. Warum? Das ist das Rätsel von heute!",
      "Wenn du fertig bist, räumt der Erwachsene die Nadel sicher weg. Und jeder Magnet kommt zurück in den Kasten, weit weg von Handys, Karten und kleinen Geschwistern."
    ],
    troubleList: [
      "Der Korken klebt am Rand der Schüssel? Schubs ihn vorsichtig zurück in die Mitte. Eine größere Schüssel hilft.",
      "Er dreht sich gar nicht? Streich noch 20-mal über die Nadel, immer vom Öhr zur Spitze.",
      "Er zeigt in die falsche Richtung? Geh weg von großen Dingen aus Eisen oder Stahl, wie einer Heizung, einem Kühlschrank oder einem Metalltisch. Die bringen Kompasse durcheinander.",
      "Nimm eine Schüssel aus Plastik, Glas oder Keramik, keine aus Metall."
    ],
    done: { t: "Du hast mit deinen eigenen Händen einen Kompass gebaut. Jetzt verirrst du dich nie mehr!", mood: "proud" }
  },
  mystery: {
    h2: "Das Kühlschrankmagnet-Rätsel",
    intro: "Stell deine <b>Vermutung</b> auf!",
    q: "Pulpo legt einen Kühlschrankmagneten direkt neben den Kompass. Was macht die Nadel?",
    opts: { north: "Sie zeigt weiter nach Norden", magnet: "Sie zeigt auf den Magneten", spin: "Sie dreht sich für immer im Kreis" },
    test: "Denk an das Pol-Spiel. Und überleg mal: Wer zieht stärker an der Nadel, ein Magnet ein paar Zentimeter daneben oder der Magnetismus der Erde?",
    answer: "🧲 <b>Sie zeigt auf den Magneten!</b> Aus der Nähe zieht sogar ein kleiner Magnet viel stärker an der Nadel als die Erde. Nimm den Magneten weg, und die Nadel schwenkt zurück nach Norden. Darum halten wir Kompasse fern von Magneten, und auch von großen Dingen aus Eisen.",
    fact: "🧭 <b>Wirklich wahr:</b> Vor mehr als 900 Jahren schrieb der chinesische Gelehrte Shen Kuo über eine magnetisierte Nadel, die nach Norden und Süden zeigt. Bald danach fanden Seeleute mit Kompassen ihren Weg übers Meer.",
    star: "Ein Kompass sagt dir nicht, wohin du gehen sollst. Er zeigt dir nur, wo Norden ist. Den Weg suchst du dir immer noch selbst aus. Wenn du im Leben nicht sicher bist, welchen Weg du nehmen sollst: Was hilft dir beim Entscheiden?"
  },
  draw: {
    h2: "Zeichne eine Schatzkarte",
    intro: [
      "Zeichne eine Schatzkarte von deinem Zuhause, deinem Garten oder deiner Straße. Mit einer großen <b>Windrose</b> in der Ecke.",
      { t: "Markier den Schatz mit einem X und schreib die Hinweise dazu: Wie viele Schritte nach Norden, Osten, Süden oder Westen?", mood: "think" }
    ],
    check: ["🧭 eine Windrose mit N, O, S, W", "❌ ein X für den Schatz", "👣 Hinweise mit Richtungen", "🪨 ein Stein namens Kalle (freiwillig)"],
    nice: { t: "Was für eine Karte! Der würde ich überallhin folgen.", mood: "proud" },
    file: "schatzkarte.png"
  },
  badge: {
    h1: "Der Kompassplatz leuchtet!", name: "Kompass-Ass",
    lines: [
      { t: "Der Kompassplatz leuchtet im Dunkeln, und alle Entdecker in Voltopia finden ihren Weg nach Hause. Sogar ich!", mood: "proud" },
      "Heute hast du gelernt: Eine <b>Kompassnadel</b> ist ein winziger Magnet, und die Erde wirkt wie ein riesiger Magnet. Das Nordende der Nadel dreht sich zum magnetischen Nordpol. Der liegt in der Nähe vom Nordpol.",
      { t: "Als Nächstes: etwas ganz Erstaunliches. Kann Strom einen ganz normalen Draht in einen Magneten verwandeln? Wir sehen uns auf der Karte!", mood: "happy" }
    ]
  }
}});
