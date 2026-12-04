/* Mission 19 · Kurbel los! — Deutsch */
Quest.i18n.add("de", { m19: {
  pageTitle: "Kurbel los! · Mission 19",
  art: { dark: "Das Kraftwerk von Voltopia, sein großes Rad steht still", lit: "Das Kraftwerk von Voltopia, das Rad dreht sich, und die Fenster leuchten" },
  hook: [
    { t: "Funkenprofi, das ist das <b>Kraftwerk von Voltopia</b>, das Herz der ganzen Stadt. Und hier ist es mucksmäuschenstill.", mood: "oops" },
    "Draußen steht ein riesiges Rad. Früher hat die Meeresströmung es gedreht, Tag und Nacht. Aber der Sturm hat es mit Seetang verstopft, und jetzt rührt es sich nicht mehr.",
    { t: "Moment mal. Warum sollte ein <b>Rad</b> Strom machen? Räder drehen sich doch nur... oder?", mood: "think" },
    { t: "Weißt du noch, wie ein Motor aus Strom eine Drehung macht? Ich habe eine verrückte Idee: Was, wenn wir das <b>rückwärts</b> machen?", mood: "wow" }
  ],
  twins: {
    label: "Zwei Zwillinge", h2: "Motor und Generator",
    intro: "Darf ich vorstellen: zwei Maschinen, die heimlich Zwillinge sind. Dreh die Karten um und finde heraus, warum!",
    tap: "zum Umdrehen tippen", flipAll: "Alle 3 Karten umdrehen", flipped: "{n} von 3 umgedreht", done: "Alle umgedreht! ★",
    allMet: [
      { t: "Ein Motor und ein Generator sind dieselbe Idee, nur in entgegengesetzte Richtungen!", mood: "proud" },
      "Schauen wir uns das Geheimnis selbst an: ein Magnet, eine Spule und ein bisschen Bewegung."
    ],
    cards: {
      motor: { icon: "⚙️", name: "Motor", nick: "Strom rein", back: "Strom geht <b>rein</b>, Drehung kommt <b>raus</b>. So haben sich die Trommeln im Waschsalon gedreht." },
      generator: { icon: "⚡", name: "Generator", nick: "Drehung rein", back: "Drehung geht <b>rein</b>, Strom kommt <b>raus</b>! Ein <b>Generator</b> ist eine Maschine, die aus Bewegung Strom macht. Am Fahrrad heißt so ein kleiner Generator <b>Dynamo</b>." },
      secret: { icon: "🧲", name: "Das Geheimnis", nick: "Magnet + Spule", back: "In beiden stecken ein Magnet und eine Spule aus Draht. Im Motor bringt der Strom sie in Bewegung. Im Generator macht die Bewegung Strom." }
    }
  },
  coil: {
    label: "Zauber in Bewegung", h2: "Ein Magnet und eine Spule",
    aria: "Ein Stabmagnet, eine Spule aus Draht und ein Messgerät, das an die Spule angeschlossen ist",
    intro: [
      "Das ist eine Spule aus Draht, angeschlossen an ein Messgerät. Der Zeiger zeigt, wann Strom fließt, und in welche Richtung.",
      { t: "Schieb den Magneten in die Spule. Dann halt ihn still. Dann zieh ihn heraus. Schau auf den Zeiger!", mood: "think" }
    ],
    coil: "SPULE", meter: "MESSGERÄT",
    push: "➡️ Magnet hinein", pull: "⬅️ Magnet heraus", hold: "✋ Stillhalten",
    goals: { in: "Schieb ihn hinein", still: "Halt ihn still", out: "Zieh ihn heraus" },
    in: { t: "Hui, der Zeiger ist gehüpft! Der bewegte Magnet hat Strom durch die Spule geschubst.", mood: "wow" },
    still: { t: "Der Magnet ist drin, aber er bewegt sich nicht... und der Zeiger bleibt bei null. Keine Bewegung, kein Strom!", mood: "think" },
    stillAgain: { t: "Immer noch nichts. Ein Magnet, der stillhält, macht keinen Strom, egal wie stark er ist.", mood: "think" },
    stillOutside: { t: "Schieb den Magneten zuerst in die Spule. Dann halt ihn dort still.", mood: "think" },
    out: { t: "Der Zeiger ist in die <b>andere</b> Richtung gehüpft! Wenn du den Magneten herausziehst, schubst er den Strom rückwärts.", mood: "wow" },
    progress: "Hinein, stillhalten, heraus",
    done: [
      { t: "Du hast das Geheimnis gefunden: Ein Magnet macht in einer Spule nur Strom, <b>solange er sich bewegt</b>.", mood: "proud" },
      "Ein Generator hält Magnet und Spule die ganze Zeit in Bewegung, indem er sich dreht. Rundherum, rundherum: Strom, Strom, Strom!"
    ]
  },
  play: {
    l1name: "Kurbel das Licht an", l2name: "Hand → Generator → Motor",
    helpCrank: "Tippe immer wieder auf die Kurbel vom Generator, um sie zu drehen. Von allein wird sie langsamer!",
    l1intro: { t: "Heute keine Batterie! Schließ den <b>Generator</b> an das Lämpchen an. Dann dreh die Kurbel, schnell!", mood: "happy" },
    l1win: { t: "Licht! Und es kommt von <b>deinem</b> Tippen. Hör auf zu kurbeln, und das Licht geht langsam aus.", mood: "wow" },
    l2intro: { t: "Jetzt schließ den Generator an einen <b>Motor</b> an. Kann dein Kurbeln an der einen Stelle etwas an einer ganz anderen Stelle drehen lassen?", mood: "happy" },
    l2win: { t: "Deine Hand dreht den Generator, der Generator macht Strom, und der Strom dreht den Motor. Eine Energie-Kette!", mood: "proud" },
    turnIt: { t: "Alles angeschlossen! Jetzt tippe immer wieder auf die Kurbel, um den Generator zu drehen.", mood: "think" },
    faster: { t: "Da tut sich was! Schneller, Funkenprofi, schneller!", mood: "wow" },
    hint1: { t: "<b>+</b> vom Generator → Lämpchen → <b>−</b> vom Generator. Dann tippe ein paarmal schnell auf die Kurbel.", mood: "think" },
    hint2: { t: "<b>+</b> vom Generator → Motor → <b>−</b> vom Generator. Dann tipp weiter auf die Kurbel.", mood: "think" }
  },
  build: {
    intro: "Machen wir Strom mit unseren eigenen Armen! Du brauchst den <b>Kurbel-Generator</b>, ein Lämpchen in seiner Fassung und 2 Kabel. Ganz ohne Batterien!",
    steps: [
      "Schraub das <b>3,8-V-Lämpchen</b> in seine Fassung. Es ist das robustere: Wenn du sehr schnell kurbelst, kann das kleine 2,5-V-Lämpchen durchbrennen.",
      "Verbinde die zwei Anschlüsse vom Generator mit den zwei Anschlüssen vom Lämpchen.",
      "Halt den Generator fest auf den Tisch und dreh die Kurbel langsam. Dann etwas schneller. Was passiert mit dem Licht?",
      "Hör auf zu kurbeln. Wie lange bleibt das Licht an?",
      "Tausch das Lämpchen gegen den <b>Motor</b>. Dreh die Kurbel: Dreht sich der Motor? Jetzt kurbel in die andere Richtung!",
      "Hast du den <b>Induktions-Baustein</b>? Schließ ihn an das Amperemeter an, auf dem kleinsten Messbereich, und beweg einen Magneten schnell hinein und heraus. Achte auf ein winziges Zucken vom Zeiger!"
    ],
    done: { t: "Du hast Licht gemacht, nur mit deinem Arm. Du bist ein Kraftwerk auf zwei Beinen!", mood: "proud" }
  },
  mystery: {
    h2: "Das Rätsel der schweren Kurbel",
    intro: "Stell deine <b>Vermutung</b> auf!",
    q: "Pulpo dreht den Generator, ohne dass <b>irgendetwas</b> angeschlossen ist. Dann kommt ein Lämpchen dran, und Pulpo kurbelt wieder, bis es leuchtet. Lässt sich die Kurbel jetzt leichter drehen, gleich leicht oder schwerer?",
    opts: { easier: "Leichter", same: "Gleich leicht", harder: "Schwerer" },
    test: "Probier es mit deinem Kasten aus, wenn du kannst: Dreh die Kurbel einmal mit abgeklemmtem Lämpchen und einmal mit angeklemmtem. Spürst du den Unterschied?",
    answer: "🏋️ <b>Schwerer!</b> Ist nichts angeschlossen, fließt kein Strom, also dreht sich die Kurbel ganz frei. Leuchtet das Lämpchen, macht der Strom in der Spule seinen eigenen Magneten. Und der schubst <b>gegen</b> dein Drehen. Die Energie für das Licht kommt aus deinem Arm!",
    fact: "🏭 <b>Wirklich wahr:</b> Michael Faraday hat 1831 entdeckt, dass ein bewegter Magnet in einem Draht Strom macht. Heute kommt der meiste Strom auf der Welt aus riesigen, sich drehenden Generatoren. Angetrieben werden sie von fallendem Wasser, vom Wind oder von Dampf.",
    star: "Das Lämpchen leuchtet nur, solange du arbeitest: Energie gibt es nie umsonst, sie kommt immer von irgendwoher. Die Energie in deinem Arm kommt von deinem Frühstück. Und woher hat dein Frühstück seine Energie? Kannst du der Kette ganz bis zum Anfang folgen?"
  },
  draw: {
    h2: "Zeichne eine Energie-Kette",
    intro: [
      "Zeichne einen Comic von der <b>Energie-Kette</b>: Deine Hand dreht die Kurbel, der Generator macht Strom, und das Lämpchen leuchtet.",
      { t: "Lust auf eine Herausforderung? Mal die Kettenglieder vor deiner Hand dazu: dein Frühstück und die Sonne, die es wachsen ließ!", mood: "think" }
    ],
    check: ["✋ eine Hand", "⚙️ die Kurbel", "💡 das Licht", "➡️ Pfeile dazwischen"],
    nice: { t: "Was für eine Kette! Jeder Pfeil ist Energie, die weiterwandert.", mood: "proud" },
    file: "kurbel-los.png"
  },
  badge: {
    h1: "Das Kraftwerk dreht sich!", name: "Generator-Ass",
    lines: [
      { t: "Wir haben den Seetang aus dem Rad gezogen, die Strömung hat es gedreht, und das ganze Kraftwerk ist brummend wieder zum Leben erwacht! ⚡", mood: "proud" },
      "Heute hast du den <b>Generator</b> kennengelernt: Ein bewegter Magnet und eine Spule machen Strom. Er ist ein Motor, der rückwärts läuft. Und so funktionieren die meisten Kraftwerke der Welt.",
      { t: "Zone 4 ist fast geschafft. Nur noch der Endboss fehlt: Bring ganz Voltopia mit deiner eigenen Erfindung zum Leuchten! Wir sehen uns auf der Karte.", mood: "happy" }
    ]
  }
}});
