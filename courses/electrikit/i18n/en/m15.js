/* Mission 15 · Never Get Lost — English */
Quest.i18n.add("en", { m15: {
  pageTitle: "Never Get Lost · Mission 15",
  art: { dark: "Pulpo's lost, looping trail in the dark", lit: "The Compass Square, its big compass rose glowing" },
  hook: [
    { t: "Holy calamari, Cadet, I'm <b>lost</b>! Down here in the Magnet Abyss it's so dark that every direction looks the same.", mood: "oops" },
    "I swam in circles for an hour. I passed the same rock three times! I've named it Steve. Hello again, Steve.",
    { t: "Voltopia's explorers need a way to find the right direction, even in the dark. Sailors solved this problem hundreds of years ago, with a tiny magnet...", mood: "think" },
    { t: "Today we'll find out how a <b>compass</b> works, and you'll even make your own!", mood: "wow" }
  ],
  secret: {
    label: "The compass secret", h2: "How does a compass know?",
    intro: "A compass always knows where north is. How? Flip the cards to find out!",
    tap: "tap me", flipAll: "Flip all 3 cards", flipped: "{n} of 3 flipped", done: "All flipped! ★",
    allMet: [
      { t: "So a compass is a tiny magnet, listening to a giant magnet: the Earth itself!", mood: "wow" },
      "Its red end, the north end, always turns towards the magnetic north. Now you know which way is which, wherever you are."
    ],
    cards: {
      needle: { name: "The needle", nick: "The tiny magnet", back: "A compass needle is a thin <b>magnet</b>, balanced on a pin so that it can spin freely. Its north end is usually painted red." },
      earth: { name: "The Earth", nick: "The giant magnet", back: "Deep inside the Earth, hot liquid iron swirls around. That makes our whole planet act like a giant magnet, with invisible field lines all around it." },
      north: { name: "Magnetic north", nick: "Near, but not at, the top", back: "The needle points to <b>magnetic north</b>. It's near the North Pole, but a few hundred kilometres away from it, and it slowly wanders every year." }
    }
  },
  lab: {
    label: "The needle lab", h2: "Make a compass",
    intro: [
      "We can turn an ordinary sewing needle into a magnet! Drag the magnet along the needle, from the <b>eye</b> to the <b>point</b>.",
      { t: "Then lift it off and start again at the eye. Always the same way, like stroking a cat!", mood: "think" }
    ],
    aria: "A needle on a table, and a magnet you can drag along it",
    magnetAria: "Magnet: drag it along the needle, from the eye to the point",
    help: "🖐️ Drag the magnet along the needle, from the eye to the point. Or tap the button.",
    helpFloat: "🖐️ Wait until the needle stops, then turn the bowl.",
    eye: "eye", point: "point", real: "compass",
    meter: "Magnetism: {n} of {m}",
    strokeBtn: "🧲 Stroke it once", floatBtn: "💧 Float it on a cork", turnBtn: "🔄 Turn the bowl",
    progress: "Magnetise, float, then turn the bowl twice",
    first: { t: "One stroke! Each stroke lines up the tiny bits inside the steel a little more, all pointing the same way.", mood: "happy" },
    backwards: { t: "Whoa, backwards! Stroking the wrong way mixes the tiny bits up again. Always go from the eye to the point.", mood: "oops" },
    ready: { t: "The needle is a magnet now! Let's put it on a cork, floating in a bowl of water.", mood: "wow" },
    floating: { t: "Here it goes. The cork floats, so the needle can turn freely... just like a compass needle on its pin.", mood: "think" },
    north: { t: "It stopped! Look at the real compass: they both point the same way, to the <b>north</b>. Now turn the bowl and see what happens.", mood: "wow" },
    back: { t: "It swung right back to north! Turn the bowl once more.", mood: "happy" },
    done: [
      { t: "Whichever way you turn the bowl, the needle comes back to north. You made a real compass!", mood: "proud" },
      "That's exactly how sailors made compasses long ago: a magnetised needle floating on water."
    ]
  },
  map: {
    label: "Find the treasure", h2: "A treasure hunt in the dark",
    intro: [
      "Let's use our compass to find a sunken treasure! It's pitch dark, but the compass shows where <b>north</b> is: straight up.",
      { t: "Read each clue and tap the right direction. A trick to remember them, going round clockwise: <b>N</b>ever <b>E</b>at <b>S</b>oggy <b>W</b>affles!", mood: "think" }
    ],
    aria: "A dark map of squares, with Pulpo in one corner",
    dirs: { N: "north", E: "east", S: "south", W: "west" },
    letters: { N: "N", E: "E", S: "S", W: "W" },
    clue: "Clue {n}: swim <b>{dir}</b> · {steps} to go",
    found: "💎 Treasure found!",
    progress: "Follow all 4 clues",
    wrong: "That way is <b>{dir}</b>. The clue says <b>{want}</b>. Look at the compass!",
    next: { t: "Next clue!", mood: "happy" },
    done: [
      { t: "TREASURE! A whole chest of shiny bottle caps! And not one rock called Steve.", mood: "wow" },
      "With a compass, you can find your way even when you can't see a thing."
    ]
  },
  build: {
    intro: "Let's make a real compass! You need a <b>sewing needle</b>, the <b>bar magnet</b>, a small slice of <b>cork</b> (or a plastic bottle cap), a plastic or glass <b>bowl of water</b>, and the kit's <b>compass</b> to check. Needles are sharp, so a <b>grown-up</b> helps with this one.",
    steps: [
      "Ask a grown-up to help. Hold the needle by its eye, never by its point.",
      "Stroke the needle with one end of the magnet, from the eye to the point, about 30 times. Always the same way! Lift the magnet up high between strokes.",
      "Ask the grown-up to tape the needle on top of the cork. Then gently put the cork in the middle of the water.",
      "Wait and watch: the cork slowly turns and stops. Put the kit's compass a little way from the bowl. Do they point the same way?",
      "Mark the end of the needle that points north with a felt pen. Then turn the bowl gently. Does the needle come back?",
      "Keep the magnet far away from your compass while you test it. Why? That's today's mystery!",
      "When you're done, the grown-up puts the needle away safely, and every magnet goes back in the kit, away from phones, cards and little siblings."
    ],
    troubleList: [
      "The cork sticks to the side of the bowl? Push it gently back to the middle. A bigger bowl helps.",
      "It doesn't turn at all? Stroke the needle 20 more times, always from the eye to the point.",
      "It points the wrong way? Move away from big iron or steel things, like a radiator, a fridge or a metal table. They confuse compasses.",
      "Use a plastic, glass or pottery bowl, not a metal one."
    ],
    done: { t: "You made a compass with your own hands. You'll never get lost again!", mood: "proud" }
  },
  mystery: {
    h2: "The Fridge Magnet Mystery",
    intro: "Make your <b>prediction</b>!",
    q: "Pulpo puts a fridge magnet right next to her compass. What does the needle do?",
    opts: { north: "It keeps pointing north", magnet: "It points at the magnet", spin: "It spins round and round forever" },
    test: "Remember the poles game. And think: who is pulling harder on the needle, a magnet a few centimetres away, or the Earth's magnetism?",
    answer: "🧲 <b>It points at the magnet!</b> Up close, even a small magnet pulls on the needle much harder than the Earth does. Take the magnet away, and the needle swings back to north. That's why we keep compasses away from magnets, and from big iron things too.",
    fact: "🧭 <b>True story:</b> more than 900 years ago, the Chinese scientist Shen Kuo wrote about a magnetised needle that points north and south. Soon after, sailors were using compasses to find their way across the sea.",
    star: "A compass doesn't tell you where to go. It only tells you where north is, and you still choose your own way. When you're not sure which way to go in life, what helps you choose?"
  },
  draw: {
    h2: "Draw a treasure map",
    intro: [
      "Draw a treasure map of your home, your garden or your street, with a big <b>compass rose</b> in the corner.",
      { t: "Mark the treasure with an X, and write the clues: how many steps north, east, south or west?", mood: "think" }
    ],
    check: ["🧭 a compass rose with N, E, S, W", "❌ an X for the treasure", "👣 clues with directions", "🪨 a rock called Steve (optional)"],
    nice: { t: "What a map! I'd follow that one anywhere.", mood: "proud" },
    file: "treasure-map.png"
  },
  badge: {
    h1: "The Compass Square is shining!", name: "Pathfinder",
    lines: [
      { t: "The Compass Square glows in the dark, and every explorer in Voltopia can find their way home. Even me!", mood: "proud" },
      "Today you learned that a <b>compass</b> needle is a tiny magnet, and that the Earth acts like a giant magnet. The needle's north end turns towards magnetic north, which is near the North Pole.",
      { t: "Next: something amazing. Can electricity turn an ordinary wire into a magnet? See you on the map!", mood: "happy" }
    ]
  }
}});
