/* Mission 4 · Conductor Detective — English */
Quest.i18n.add("en", { m04: {
  pageTitle: "Conductor Detective · Mission 4",
  art: { sign: "DETECTIVE" },
  hook: [
    { t: "Cadet, emergency! I was fixing the lamp at the <b>Detective Office</b>... and I dropped the last spare wire into the sand. It's gone!", mood: "oops" },
    "Without a wire, the loop has a gap, and the office stays dark. We need something else to carry the electricity.",
    { t: "But here's the mystery: <b>not everything</b> lets electricity through. Some things do, some things don't. Which ones?", mood: "think" },
    "Grab your magnifying glass. Today we're <b>detectives</b>! 🔍"
  ],
  learn: {
    label: "Detective school", h2: "Two kinds of stuff",
    intro: "Every detective needs to know the suspects. Flip the cards to meet the two kinds of stuff, plus one sneaky in-between!",
    flipped: "Flipped {n} of 3", done: "Ready to investigate! ★", tap: "tap to flip",
    allMet: { t: "Now you know the suspects. Time to put real objects to the test in my lab!", mood: "proud" },
    cards: {
      conductor: { icon: "⚡", name: "Conductor", nick: "Electricity's best friend", back: "A <b>conductor</b> is a material that lets electricity flow through it easily. Almost all <b>metals</b> are great conductors: copper, iron, steel, aluminium, gold... Their electrons are free to hop along." },
      insulator: { icon: "🛑", name: "Insulator", nick: "The wall", back: "An <b>insulator</b> is a material that blocks electricity. <b>Plastic, rubber, wood, glass, cloth and paper</b> are insulators. They hold on to their electrons so tightly that nothing can flow." },
      graphite: { icon: "✏️", name: "Graphite", nick: "The sneaky one", back: "The grey tip of a pencil is made of <b>graphite</b>. It isn't a metal, but it still lets <i>some</i> electricity through. It's a <b>weak conductor</b>. Watch out for it in the lab!" }
    }
  },
  lab: {
    label: "The lab", h2: "Test the suspects",
    intro: [
      "This is my lab. The circuit is ready, but there's a gap between the two <b>test clips</b>. Whatever you put in the clips becomes part of the loop!",
      { t: "Tap an object to clip it in. Watch the bulb, then decide: <b>conductor</b> or <b>insulator</b>?", mood: "think" }
    ],
    tray: "Suspects", conductors: "⚡ Conductors", insulators: "🛑 Insulators",
    sortC: "⚡ Conductor", sortI: "🛑 Insulator",
    ask: { t: "Look at the bulb! So is the <b>{name}</b> a conductor or an insulator?", mood: "think" },
    pickFirst: "Tap a suspect first!",
    progress: "{n} of 8 sorted",
    wrong: { t: "Hmm, look at the bulb again. Light means electricity got through!", mood: "think" },
    done: [
      { t: "Case closed! Every suspect is sorted.", mood: "proud" },
      "Did you spot the pattern? All the strong conductors were <b>metal</b>. Plastic, rubber, wood and cloth were all insulators. And sneaky graphite was a weak conductor."
    ],
    objects: {
      coin: { name: "coin", say: "Coins are made of metal, so electricity zooms right through. Conductor!" },
      key: { name: "key", say: "Keys are metal too. Electricity loves metal!" },
      clip: { name: "paperclip", say: "A paperclip is a thin bent steel wire. Steel is a metal, so it conducts." },
      spoon: { name: "metal spoon", say: "A metal spoon conducts. A plastic spoon wouldn't! Try both at home." },
      graphite: { name: "pencil tip (graphite)", say: "Did you see? The bulb only glows a <i>little</i>. Graphite is a <b>weak conductor</b>: it lets electricity through, but grumpily." },
      duck: { name: "rubber duck", say: "Rubber and plastic hold their electrons tight. Insulator! Quack." },
      wood: { name: "piece of wood", say: "Dry wood blocks electricity. Insulator!" },
      sock: { name: "sock", say: "Cotton and wool are insulators. Your sock is a wall for electricity." }
    }
  },
  build: {
    intro: "Now turn your kit into a real <b>conductor tester</b> and investigate your home!",
    steps: [
      "Build the First Light circuit again: battery → switch → bulb → battery. Close the switch: light on.",
      "Unclip the wire from <i>one</i> knob of the bulb. Clip a second wire onto that free bulb knob.",
      "Now you have two loose wire ends: these are your <b>detective probes</b>! 🕵️",
      "Touch the two metal ends together. Light? Your tester works!",
      "Clip both probes onto an object (not touching each other). Light ON = conductor. Light OFF = insulator."
    ],
    table: "Detective notebook", object: "Object", guess: "My guess", result: "Result",
    rows: ["aluminium foil", "plastic spoon", "metal fork", "paper", "eraser", "toy brick", "pencil tip", "coin"],
    yourOwn: "your own idea...",
    score: "Guessed right: {n} of {m}",
    need: "Test at least 4 objects",
    done: { t: "What a notebook! You've investigated your home like a real detective.", mood: "proud" }
  },
  mystery: {
    h2: "The Plastic Coat Mystery",
    intro: "Detective, here's a case for you. Make your <b>prediction</b>!",
    q: "Look at any wire: the metal inside is wrapped in a coat of plastic. Why?",
    opts: { pretty: "To make wires colourful", safe: "To keep the electricity in, and our fingers safe", fast: "To make electricity go faster" },
    test: "Think back to the lab: what does plastic do to electricity?",
    answer: "🛡️ <b>To keep the electricity in, and us safe!</b> The metal inside is the conductor: the road. The plastic is an insulator: a fence that stops the electricity from escaping into other wires... or into us!",
    fact: "💧 <b>Important:</b> your body conducts electricity a little, and <b>wet</b> skin conducts much better, because water with salt and dirt in it is a conductor. That's why we never touch the wall socket or electrical things with wet hands. The small batteries in our kit are too weak to hurt you, so you can explore safely.",
    star: "Electricians wear rubber gloves and sometimes stand on rubber mats. Using what you discovered today, can you explain why?"
  },
  draw: {
    h2: "Draw your detective chart",
    intro: [
      "Every detective keeps a case file. Draw a chart: <b>conductors</b> on one side, <b>insulators</b> on the other.",
      { t: "Draw the objects you tested, and add your own discoveries from home!", mood: "think" }
    ],
    check: ["⚡ a conductors side", "🛑 an insulators side", "🔍 at least 3 objects in each", "✏️ where does graphite go?"],
    nice: { t: "A first-class case file! Pin it on the wall of your detective office.", mood: "proud" },
    file: "detective-chart.png"
  },
  badge: {
    h1: "The Detective Office is lit!", name: "Master Detective",
    lines: [
      { t: "We fixed the gap with a paperclip, a conductor of course, and the Detective Office is glowing! Brilliant work, Detective.", mood: "proud" },
      "Today you learned that <b>conductors</b> (like metals) let electricity through, and <b>insulators</b> (like plastic, rubber and wood) block it. That's why wires have a plastic coat.",
      { t: "Next mission: what happens when you connect <b>two</b> bulbs? Conga line or octopus arms... you'll see!", mood: "happy" }
    ]
  }
}});
