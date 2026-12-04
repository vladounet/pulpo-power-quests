/* Mission 16 · Der Draht, der zum Magneten wurde — Deutsch */
Quest.i18n.add("de", { m16: {
  pageTitle: "Der Draht, der zum Magneten wurde · Mission 16",
  art: { dark: "Der Schrottkran, ausgeschaltet, neben Bergen von altem Eisen", lit: "Der Schrottkran mit leuchtendem Magneten hebt das alte Eisen hoch" },
  hook: [
    { t: "Funkenprofi, der Sturm hat tonnenweise altes Eisen auf die Tiefseestraße gespült: Anker, Ketten, rostige Töpfe. Keiner kommt mehr durch!", mood: "oops" },
    "Voltopia hat einen <b>Schrottkran</b>, der das wegräumt. Sein Riesenmagnet packt das Eisen, hebt es hoch... und lässt es wieder los. Immer dann, wenn der Kranfahrer will!",
    { t: "Moment mal. Wie kann ein Magnet loslassen? Meine Saugnäpfe lassen einen Magneten nie los! Kann man einen Magneten <b>ausschalten</b>?", mood: "think" },
    { t: "Das Geheimnis heißt <b>Strom</b>. Finden wir heraus, wie ein ganz normaler Draht zum Magneten werden kann!", mood: "wow" }
  ],
  wire: {
    label: "Eine berühmte Überraschung", h2: "Der Draht, der einen Kompass bewegte",
    intro: [
      "Im Jahr 1820 bemerkte der dänische Forscher <b>Hans Christian Ørsted</b> etwas Seltsames. Immer wenn Strom durch einen Draht floss, schwenkte eine Kompassnadel daneben zur Seite!",
      { t: "Probieren wir's aus. Der Draht liegt direkt auf dem Kompass. Schließ den Schalter und schau auf die Nadel!", mood: "think" }
    ],
    aria: "Von oben gesehen: ein Draht quer über einem Kompass, dazu eine Batterie, ein Schalter und ein Lämpchen",
    goals: { on: "Schalte ein", off: "Schalte aus", flip: "Lass sie andersrum schwenken" },
    close: "⚡ Schalter zu", open: "✋ Schalter auf", flip: "🔄 Batterie umdrehen",
    progress: "Schaff die 3 Ziele",
    swing: { t: "Hui! Die Nadel ist zur Seite geschwenkt! Der Draht schubst sie, ohne sie zu berühren. Der Draht benimmt sich also wie ein <b>Magnet</b>!", mood: "wow" },
    back: { t: "Schalter auf, der Strom ist weg... und die Nadel schwenkt zurück nach Norden. Kein Strom, kein Magnet!", mood: "think" },
    flipped: { t: "Die Batterie ist jetzt umgedreht. Schließ den Schalter: In welche Richtung schwenkt die Nadel diesmal?", mood: "think" },
    reversed: { t: "Sie schwenkt in die <b>andere</b> Richtung! Der Strom fließt andersherum, also dreht sich auch der Magnetismus um.", mood: "wow" },
    done: [
      { t: "Das ist Ørsteds Entdeckung: <b>Strom, der durch einen Draht fließt, macht Magnetismus</b> rundherum.", mood: "proud" },
      "Strom und Magnetismus sind keine zwei getrennten Dinge. Sie sind zwei Seiten derselben Medaille!"
    ]
  },
  play: {
    l1name: "Bau einen Magneten", l2name: "Stärker, dann loslassen",
    helpCoil: "Tippe auf die Spule, um die Zahl der Windungen zu ändern.",
    l1intro: [
      "Ein einzelner Draht macht nur ein kleines bisschen Magnetismus. Und wenn wir den Draht ganz oft rundherum wickeln, zu einer <b>Spule</b>? Jede Windung gibt ihren Magnetismus zu den anderen dazu.",
      { t: "Steck einen Eisenkern hinein, und du bekommst einen <b>Elektromagneten</b>: einen Magneten, den der Strom macht. Bau den Kreis: Batterie, Schalter, Spule. Dann schalte ein!", mood: "happy" }
    ],
    l1win: { t: "Er hebt Büroklammern hoch! Ein Magnet aus einem Draht und ein bisschen Strom. Ach du dicker Tintenfisch!", mood: "wow" },
    l2intro: { t: "Jetzt die Kran-Aufgabe: Heb <b>8 Büroklammern</b> hoch. Schließ den Schalter und tippe auf die Spule, um mehr Windungen dazuzugeben.", mood: "happy" },
    more10: { t: "Nur 2 Klammern mit 10 Windungen. Tippe auf die Spule und wickle mehr Windungen!", mood: "think" },
    more20: { t: "20 Windungen, 4 Klammern: doppelt so viele Windungen, doppelt so viele Klammern! Tippe noch mal auf die Spule.", mood: "wow" },
    nowDrop: { t: "8 Klammern mit 40 Windungen! Jetzt der Kran-Trick: Lass alle fallen. Wie schaltest du einen Magneten aus?", mood: "think" },
    l2win: { t: "Du hast den Schalter aufgemacht, und alle sind runtergefallen! Ein Elektromagnet ist nur so lange ein Magnet, wie der Strom fließt. So lässt der Schrottkran los.", mood: "proud" },
    hint1: { t: "<b>+</b> der Batterie → Schalter → Spule → <b>−</b> der Batterie. Dann schließ den Schalter.", mood: "think" },
    hint2: { t: "Schließ den Schalter und tippe auf die Spule, bis sie <b>40</b> Windungen hat. Sobald sie 8 Klammern hält, mach den Schalter auf.", mood: "think" }
  },
  build: {
    intro: "Heute gibt es zwei echte Versuche! Du brauchst den <b>Kompass</b>, ein <b>Lämpchen</b>, den <b>Schalter</b>, ein langes Kabel, die <b>Spule</b> mit ihrem <b>Eisenkern</b>, die Batterien und ein paar Büroklammern von zu Hause.",
    steps: [
      "Ørsteds Versuch: Leg den Kompass flach auf den Tisch, weit weg von allen Magneten, und warte, bis die Nadel stillsteht.",
      "Bau einen Kreis: <b>+</b> der Batterie → Schalter → Lämpchen → das lange Kabel → <b>−</b> der Batterie. Das Lämpchen ist wichtig: Es sorgt dafür, dass der Kreis kein Kurzschluss ist.",
      "Leg das lange Kabel gerade über den Kompass, längs über die Nadel. Schließ den Schalter für ein paar Sekunden: Bewegt sich die Nadel? Mach ihn wieder auf.",
      "Dreh die Batterie um und probier es noch mal. In welche Richtung schwenkt die Nadel jetzt? (Schwenkt sie nur ein bisschen? Wickle das Kabel zwei- oder dreimal um den Kompass.)",
      "Der Elektromagnet: Schieb den Eisenkern in die Spule. Bau einen neuen Kreis: <b>+</b> der Batterie → Schalter → Spule → <b>−</b> der Batterie.",
      "Halt den Kern über ein kleines Häufchen Büroklammern. Schließ den Schalter, heb ihn hoch und zähl die Klammern! Dann mach den Schalter auf. Was passiert?",
      "Immer nur ein paar Sekunden lang! Die Spule wird warm, und die Batterie ist sehr schnell leer. Wenn du fertig bist, mach den Schalter auf und nimm die Batterien heraus."
    ],
    done: { t: "Du hast mit deinen eigenen Händen aus Strom Magnetismus gemacht. Ørsted wäre stolz auf dich!", mood: "proud" }
  },
  mystery: {
    h2: "Das Rätsel vom Holzkern",
    intro: "Stell deine <b>Vermutung</b> auf!",
    q: "Pulpo wickelt die Spule um einen <b>Holzstab</b> statt um den Eisenkern. Was passiert beim Einschalten?",
    opts: { stronger: "Er wird stärker", weaker: "Er klappt noch, aber schwächer", nothing: "Gar nichts" },
    test: "Denk an Ørsted: Braucht der Draht Eisen, um Magnetismus zu machen? Und was ist das Besondere an Eisen und Magneten?",
    answer: "🪶 <b>Er klappt noch, aber viel schwächer!</b> Der Strom in der Spule macht ganz allein Magnetismus, auch mit Holz darin. Aber Eisen ist besonders: Die Spule macht auch den Eisenkern zu einem Magneten, und zusammen sind sie viele Male stärker. Probier es mit deiner Spule: Nimm den Kern heraus und zähl die Klammern!",
    fact: "🏗️ <b>Wirklich wahr:</b> Auf Schrottplätzen gibt es riesige Elektromagnete, die stark genug sind, um ein ganzes Auto hochzuheben. Zum Fallenlassen schaltet der Kranfahrer einfach den Strom aus. Elektromagnete stecken auch in Türklingeln, Lautsprechern und Elektromotoren.",
    star: "Ørsted hat ein winziges Zucken einer Kompassnadel gesehen, und er hat nicht weggeschaut. Viele große Entdeckungen beginnen mit einer kleinen Überraschung, die man auch hätte übersehen können. Wenn dich etwas überrascht: Schaust du weg, oder schaust du genauer hin?"
  },
  draw: {
    h2: "Zeichne deinen Elektromagneten",
    intro: [
      "Zeichne deinen Elektromagneten: die Batterie, den Schalter und den Draht, der um den Eisenkern gewickelt ist, mit Büroklammern daran.",
      { t: "Bonus: Zeichne zwei Spulen nebeneinander. Eine mit wenigen Windungen und wenigen Klammern, eine mit vielen Windungen und vielen Klammern!", mood: "think" }
    ],
    check: ["🔋 die Batterie", "🔘 der Schalter", "🌀 die Spule um den Kern", "📎 Büroklammern"],
    nice: { t: "Großartige Zeichnung! Danach könnte der Kranfahrer glatt einen bauen.", mood: "proud" },
    file: "elektromagnet.png"
  },
  badge: {
    h1: "Die Straße ist frei!", name: "Elektromagnet-Genie",
    lines: [
      { t: "Der Schrottkran brummt, sein Magnet leuchtet, und die Tiefseestraße ist frei. KLONK, KLONK, der ganze Schrott ist weg!", mood: "proud" },
      "Heute hast du gelernt: <b>Strom, der durch einen Draht fließt, macht Magnetismus</b>. Wickle den Draht zu einer Spule um Eisen, und du bekommst einen <b>Elektromagneten</b>. Mehr Windungen machen ihn stärker, und du kannst ihn ausschalten.",
      { t: "Als Nächstes: Was klingelt, wenn Besuch auf einen Knopf drückt? Ein Elektromagnet, natürlich! Wir sehen uns auf der Karte!", mood: "happy" }
    ]
  }
}});
