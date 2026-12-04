/* Mission 11 · Der Strom-Tacho — Deutsch */
Quest.i18n.add("de", { m11: {
  pageTitle: "Der Strom-Tacho · Mission 11",
  art: { dark: "Der Trödelfluss, dunkel und still", lit: "Der Trödelfluss, hell erleuchtet, mit Schwimmreifen, die im Kreis treiben" },
  hook: [
    { t: "Funkenprofi, schau! Der <b>Trödelfluss</b>, der Kanal, der rund um den Platschturm fließt. Er ist dunkel und steht still.", mood: "oops" },
    "Damit sie ihn wieder einschalten können, müssen die Technikfische wissen, wie viel Strom durch seinen Kreis <b>fließt</b>.",
    { t: "Ich habe eine Theorie. Jedes Licht im Kreis futtert ein bisschen Strom weg. Also kommt weniger zur Batterie zurück, als losgeflossen ist. Stimmt's?", mood: "think" },
    { t: "Hmm, du guckst nicht ganz überzeugt. Zählen wir den Strom und finden es heraus!", mood: "happy" }
  ],
  river: {
    label: "Das Geheimnis", h2: "Zähl die Kinder auf den Rutschen",
    intro: [
      "Weißt du noch, die Wasserrutsche? Jetzt ist sie ein ganzer <b>Kreis</b>! Die Batterie ist der <b>Aufzug</b>, der die Kinder nach oben bringt. Die Lämpchen sind zwei enge Rutschen.",
      { t: "Ich habe drei <b>Zähler</b> rund um den Kreis gestellt. Tippe jeden an und schau, wie viele Kinder pro Sekunde vorbeikommen. Ich wette, alle zählen etwas anderes!", mood: "think" }
    ],
    aria: "Ein Kreis im Wasserpark: ein Aufzug, zwei Rutschen und ein Fluss zurück zum Aufzug, dazu drei Zähler A, B und C",
    gateAria: "Zähler {g}: Tippe, um ihn abzulesen",
    perSec: "3 / Sek.",
    lift: "AUFZUG", slide1: "RUTSCHE 1", slide2: "RUTSCHE 2", river: "RÜCKWEG",
    progress: "Tippe alle 3 Zähler an",
    first: { t: "Zähler {g}: <b>3 Kinder pro Sekunde</b>. Ich wette, die anderen zählen weniger!", mood: "happy" },
    second: { t: "Zähler {g}: Schon wieder <b>3 pro Sekunde</b>? Hmm. Ich war mir so sicher, dass es anders ist.", mood: "think" },
    third: { t: "Zähler {g}: <b>3 pro Sekunde</b>! Wieder genau gleich!", mood: "wow" },
    done: [
      { t: "Ach du dicker Tintenfisch, ich lag falsch! Jeder Zähler zählt gleich viel. Unterwegs geht kein einziges Kind verloren.", mood: "wow" },
      "Beim Strom nennt man diesen Fluss die <b>Stromstärke</b>: wie viel Strom in jeder Sekunde an einer Stelle vorbeikommt. Wir messen sie in <b>Ampere</b>, mit einem <b>Amperemeter</b>. Das ist ein Strom-Tacho!",
      { t: "In einem einzigen Kreis ist die Stromstärke <b>überall gleich</b>. Die Lämpchen futtern den Strom nicht weg. Sie verbrauchen nur seinen <b>Schubs</b>, so wie die Kinder auf der Rutsche an Höhe verlieren.", mood: "proud" }
    ]
  },
  oops: {
    label: "Gefahrenzone", h2: "Pulpos geniale Idee",
    intro: [
      { t: "Oh, ich hab eine geniale Idee! Ich will wissen, wie viel Strom eine Batterie <b>ganz allein</b> macht.", mood: "happy" },
      { t: "Also klemme ich das Amperemeter direkt an die Batterie: <b>+</b> ans Amperemeter, und das Amperemeter ans <b>−</b>. Ganz ohne Lämpchen! Soll ich?", mood: "wow" }
    ],
    stop: "🛑 STOPP, Pulpo!",
    go: "Mach ruhig, Pulpo",
    safeBtn: "Zeig mir den sicheren Weg",
    progress: "Entscheide dich, dann sieh dir den sicheren Weg an",
    rule: "⚠️ Im Kreis, da zählt er mit. Quer an die Batterie? Nie, nie, nie!",
    saved: { t: "Huch! Ich bin erstarrt! Danke, Funkenprofi. Du hast gerade meine Tinte gerettet.", mood: "oops" },
    zapped: { t: "AU WEIA! Meine Tinte! Alles ist schwarz! Zum Glück ist das nur der Bildschirm.", mood: "oops" },
    why: [
      "Ein Amperemeter ist ein Strom-Tacho. Darum lässt es den Strom <b>superleicht</b> durch. Wie eine Rutsche ohne Wände, die senkrecht eine Klippe hinuntergeht.",
      { t: "Klemmst du es direkt an eine Batterie, bremst nichts mehr den Strom. Das ist ein <b>Kurzschluss</b>! Die Batterie wird heiß, und das Amperemeter kann kaputtgehen.", mood: "think" },
      { t: "Darum gibt es Pulpos Regel. Sprich sie mit mir: <b>Im Kreis, da zählt er mit. Quer an die Batterie? Nie, nie, nie!</b>", mood: "proud" }
    ],
    safe: { t: "So geht es sicher: Das Amperemeter kommt <b>in</b> den Kreis, zusammen mit einem Lämpchen. Das Lämpchen hält den Strom sanft, und das Amperemeter zählt <b>0,3 Ampere</b>. Perfekt!", mood: "happy" }
  },
  play: {
    help: "Das Amperemeter kommt <b>in</b> den Kreis, nie direkt quer an die Batterie.",
    l1name: "Zähl den Strom", l2name: "Zwei Lämpchen in Polonaise", l3name: "Versetz den Zähler",
    l1intro: { t: "Level 1: Bau einen Kreis mit Batterie, Amperemeter und Lämpchen. Das Amperemeter kommt <b>in</b> den Kreis, wie ein Drehkreuz, durch das jedes bisschen Strom hindurchmuss.", mood: "happy" },
    l2intro: { t: "Level 2: zwei Lämpchen in einer <b>Polonaise</b>, eins nach dem anderen, und das Amperemeter auch im Kreis. Wie viel Strom fließt jetzt?", mood: "happy" },
    l3intro: { t: "Level 3: Setz das Amperemeter jetzt <b>zwischen</b> die zwei Lämpchen. Dort ist der Strom schon durch ein Lämpchen geflossen. Zählt es weniger?", mood: "think" },
    l1win: { t: "<b>0,3 Ampere</b> fließen durch den Kreis. Du hast den Strom gezählt!", mood: "proud" },
    l2win: { t: "<b>0,15 Ampere</b>: nur halb so viel! Zwei enge Rutschen hintereinander machen den ganzen Kreis langsamer. Merk dir die Zahl...", mood: "think" },
    l3win: [
      { t: "Wieder <b>0,15 Ampere</b>! Genau gleich viel wie neben der Batterie.", mood: "wow" },
      "Die Stromstärke ist überall im Kreis gleich. Das erste Lämpchen hat nichts davon weggefuttert!"
    ],
    hint1: { t: "<b>+</b> der Batterie an den <span class=\"red-dot\"></span> roten Anschluss vom Amperemeter. Den schwarzen Anschluss vom Amperemeter ans Lämpchen. Das Lämpchen zurück zum <b>−</b> der Batterie.", mood: "think" },
    hint2: { t: "<b>+</b> der Batterie ans Amperemeter, das Amperemeter ans erste Lämpchen, das erste Lämpchen ans zweite, das zweite Lämpchen zurück zum <b>−</b> der Batterie.", mood: "think" },
    hint3: { t: "Die Kabel an der Batterie sind fertig. Verbinde jetzt den freien Anschluss vom ersten Lämpchen mit dem roten Anschluss vom Amperemeter. Und den schwarzen Anschluss vom Amperemeter mit dem zweiten Lämpchen.", mood: "think" },
    notInLoop: { t: "Das Licht leuchtet, aber das Amperemeter sitzt nicht <b>im</b> Kreis. Also fließt der Strom nicht hindurch. Mach den Kreis auf und setz das Amperemeter in die Lücke.", mood: "think" },
    parallel: { t: "Diese Lämpchen sind als <b>Krakenarme</b> geschaltet, jedes mit eigenem Weg. Bau lieber eine <b>Polonaise</b>: ein Lämpchen nach dem anderen.", mood: "think" }
  },
  build: {
    intro: "Jetzt kommt der echte Strom-Tacho! Such das <b>Amperemeter</b>, zwei Batteriehalter, zwei Lämpchen und ein paar Kabel heraus. Und denk an Pulpos Regel: im Kreis, nie quer an die Batterie!",
    steps: [
      "Steck zwei Batteriehalter zusammen, mit einer AA-Batterie in jedem. Bau einen Kreis: Batterie, ein Lämpchen, Batterie. Leuchtet es?",
      "Mach den Kreis jetzt auf: Löse ein Kabel. In diese <b>Lücke</b> kommt das Amperemeter. So muss der Strom hindurchfließen.",
      "Nimm am Amperemeter zuerst den <b>−</b>-Anschluss und den Anschluss mit der <b>3</b>. Der <b>−</b>-Anschluss zeigt zur <b>−</b>-Seite der Batterie.",
      "Bevor du den Kreis schließt, prüf nach: Ist das Lämpchen mit dem Amperemeter im Kreis? Verbinde das Amperemeter nie direkt von + nach −!",
      "Lies den Zeiger ab. Bewegt er sich kaum, steck auf den Anschluss <b>0,6</b> um. Dann kannst du genauer ablesen.",
      "Bau das zweite Lämpchen als Polonaise dazu. Miss den Strom vor dem ersten Lämpchen, zwischen den Lämpchen und hinter dem zweiten Lämpchen. Was fällt dir auf?",
      "Fertig? Mach den Kreis auf und nimm die Batterien heraus."
    ],
    done: { t: "Überall im Kreis fließt gleich viel Strom! Du hast gerade ein echtes Gesetz der Elektrizität mit deinen eigenen Händen überprüft.", mood: "proud" }
  },
  mystery: {
    h2: "Das Rätsel vom dritten Lämpchen",
    intro: "Stell deine <b>Vermutung</b> auf!",
    q: "Pulpo hängt ein <b>drittes Lämpchen</b> an die Polonaise. Was passiert mit der Stromstärke?",
    opts: { less: "Weniger Strom", same: "Gleich viel Strom", more: "Mehr Strom" },
    test: "Denk an den Wasserpark. Drei enge Rutschen hintereinander, aber derselbe Aufzug. Kommen die Kinder schneller oder langsamer rundherum?",
    answer: "🐢 <b>Weniger Strom!</b> Jedes Lämpchen macht es schwerer, durch den ganzen Kreis zu kommen. Also schaffen es pro Sekunde weniger Kinder rundherum. Und die Stromstärke wird <b>überall gleichzeitig</b> kleiner: An jeder Stelle im Kreis ist sie immer noch gleich.",
    fact: "⚡ <b>Wirklich wahr:</b> Wenn du einen Schalter umlegst, geht das Licht sofort an. Aber die winzigen Elektronen im Draht kriechen <b>langsamer als eine Schnecke</b>! Der Draht ist schon voll davon, wie ein Gartenschlauch voller Wasser. Darum setzen sie sich alle gleichzeitig in Bewegung.",
    star: "Im Kreis geht nichts verloren: Der ganze Strom, der aus der Batterie fließt, kommt auch wieder zu ihr zurück. Was geht noch immer im Kreis herum, ohne verbraucht zu werden? Denk an das Wasser in Regen, Flüssen und Meer. Könnte sich etwas für immer im Kreis drehen?"
  },
  draw: {
    h2: "Zeichne den Rutschen-Kreis",
    intro: [
      "Zeichne deinen Stromkreis als Wasserpark: Die Batterie ist der Aufzug, der die Kinder hochbringt. Die Lämpchen sind enge Rutschen. Und die Kabel sind der Trödelfluss, der sie zurückbringt.",
      { t: "Mal drei Zähler rund um den Kreis, und auf jedem steht dieselbe Zahl. Und zeichne das Amperemeter, wie es <b>im</b> Kreis sitzt!", mood: "think" }
    ],
    check: ["🔋 der Aufzug (Batterie)", "💡 die Rutschen (Lämpchen)", "🌊 der Fluss (Kabel)", "🔢 auf jedem Zähler dieselbe Zahl"],
    nice: { t: "Ein Wasserpark und ein Stromkreis zugleich. Da will ich sofort mitrutschen!", mood: "proud" },
    file: "strom-tacho.png"
  },
  badge: {
    h1: "Der Trödelfluss fließt wieder!", name: "Strom-Tacho-Champion",
    lines: [
      { t: "Der Trödelfluss dreht wieder seine Runden, und alle Lichter sind an!", mood: "proud" },
      "Heute hast du gelernt: Die <b>Stromstärke</b> sagt, wie viel Strom fließt. Wir messen sie in <b>Ampere</b>, mit einem <b>Amperemeter</b>. In einem einzigen Kreis ist die Stromstärke <b>überall gleich</b>.",
      { t: "Und vergiss nie: Im Kreis, da zählt er mit. Quer an die Batterie? Nie, nie, nie! Als Nächstes: ein Regler, der Lichter dämmern lässt wie einen Sonnenuntergang. Wir sehen uns auf der Karte!", mood: "happy" }
    ]
  }
}});
