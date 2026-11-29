/* Mission 0 · Unpack the Treasure Chest — English */
Quest.i18n.add("en", { m00: {
  pageTitle: "Unpack the Treasure Chest · Mission 0",
  hook: [
    { t: "Cadet, look what the storm washed up on the sand... a <b>treasure chest</b>!", mood: "wow" },
    "Not gold, not pearls. Something even better: everything an inventor needs to bring Voltopia's lights back.",
    { t: "That chest is your kit! Before any mission, a good inventor knows every tool in the box. Let's open it together.", mood: "happy" }
  ],
  hunt: {
    label: "Treasure hunt", h2: "What's in the chest?",
    intro: [
      "Open your real kit next to the screen. For each treasure, find it in the box and tap <b>Found it!</b>",
      { t: "Don't worry if one is missing. Kits are a little different. The ones with a ⭐ are the ones we need first.", mood: "think" }
    ],
    found: "Found it!", missing: "Not in my kit",
    progress: "Must-haves found: {n} of {m}",
    core: "⭐ must-have",
    done: { t: "You've got all the must-haves! Every other treasure gets its own mission later. Look how much we'll build!", mood: "proud" },
    parts: {
      battery: { name: "Battery holder", does: "Holds the AA battery: the <b>pusher</b> that makes electricity move." },
      socket: { name: "Bulb socket + bulbs", does: "The bulb glows when electricity flows through it. Look for the tiny 2.5 V and 3.8 V written on them." },
      switch: { name: "Switch", does: "A little drawbridge that opens and closes the path for electricity." },
      wires: { name: "Wires with clips", does: "The roads for electricity. Their metal clips bite onto the knobs." },
      screwdriver: { name: "Screwdriver", does: "For loosening and tightening knobs. Small but important!" },
      buzzer: { name: "Buzzer", does: "Makes a loud BZZZ. Perfect for alarms! (Mission 8)" },
      motor: { name: "Motor + fan", does: "Turns electricity into spinning. Whoosh! (Mission 18)" },
      led: { name: "LED", does: "A tiny light that only lets electricity through one way. (Mission 7)" },
      magnets: { name: "Magnets", does: "Bar, horseshoe and ring magnets with invisible pulling powers. (Mission 14)" },
      compass: { name: "Compass", does: "Its needle is a tiny magnet that points north. (Mission 15)" },
      coil: { name: "Coil (electromagnet)", does: "A wire wound round and round. Add electricity and it becomes a magnet! (Mission 16)" },
      meters: { name: "Meters", does: "Measure how hard electricity pushes and how much flows. (Missions 10–11)" },
      rods: { name: "Rods + cloths", does: "Rub them together to make mini lightning: static electricity. (Mission 1)" }
    }
  },
  jobs: {
    label: "Who does what?", h2: "Match the job to the part",
    intro: "Every part has a job. I'll read out a job and you pick the part that does it. Ready?",
    q: "Job {n} of {m}",
    list: [
      { q: "I <b>push</b> electricity around the loop.", a: "battery" },
      { q: "I <b>glow</b> when electricity squeezes through me.", a: "socket" },
      { q: "I <b>open and close</b> the path, like a drawbridge.", a: "switch" },
      { q: "I'm the <b>road</b> that electricity travels along.", a: "wires" },
      { q: "I go <b>BZZZ</b> when electricity flows.", a: "buzzer" },
      { q: "I <b>spin</b> round and round.", a: "motor" }
    ],
    right: ["Exactly!", "Yes!", "Spot on!", "Brilliant!", "You know your stuff!", "Perfect!"],
    wrong: { t: "Not that one! Think about what it does in the real world.", mood: "think" },
    done: { t: "Six out of six jobs! You already talk like an inventor.", mood: "proud" }
  },
  oath: {
    label: "The safety oath", h2: "Every inventor swears this",
    intro: [
      "Real inventors are brave, but they're also careful. Before we build anything, we take the <b>Safety Oath</b>.",
      { t: "Read each rule and tap <b>Why?</b> Then press and <b>hold</b> the button to promise. No crossing your tentacles!", mood: "think" }
    ],
    why: "Why?", hold: "Hold to promise ✋", promised: "Promised! ✓",
    rules: [
      { rule: "🔋 We only use <b>batteries</b>. Never the wall socket!", why: "A wall socket pushes electricity about 150 times harder than our battery. That's strong enough to badly hurt a person. Our batteries are gentle." },
      { rule: "⚡ We never join <b>+ straight to −</b> with just a wire.", why: "That's a <b>short circuit</b>. The electricity rushes round with nothing to slow it down, and the battery and wire can get hot." },
      { rule: "🧲 <b>Magnets</b> stay away from phones, bank cards and little children.", why: "Strong magnets can confuse phones and cards. Small magnets are dangerous if a little child swallows them." },
      { rule: "🧹 When we're done: <b>switch open</b>, batteries out, parts back in the chest.", why: "A forgotten closed circuit drains the battery. Tidy parts don't get lost, and they're ready for the next mission!" }
    ],
    done: { t: "You've sworn the Safety Oath! I'm stamping it with my official tentacle seal. 🐙 Now you're a real Voltopia inventor.", mood: "proud" }
  },
  build: {
    intro: "Let's set up your inventor's lab, so every mission can start in a flash.",
    steps: [
      "Find a <b>table</b> to work on, away from water and drinks.",
      "Ask a grown-up for <b>AA batteries</b>. They don't come in the kit.",
      "Put an AA battery in each battery holder, <b>+</b> to <b>+</b>.",
      "Sort the small parts (bulbs, magnets, clips) into the trays of the chest, so nothing rolls away.",
      "Check the bulbs: look inside. The thin wire (the <b>filament</b>) should not be broken.",
      "Keep the screwdriver handy: you'll use it to loosen and tighten the knobs."
    ],
    done: { t: "Your lab is ready! Every great invention starts on a tidy table.", mood: "proud" }
  },
  mystery: {
    h2: "The Power Mystery",
    intro: "One last puzzle before your first real mission. Make your <b>prediction</b>!",
    q: "Which pushes electricity harder: the little AA battery from your kit, or the wall socket at home?",
    opts: { battery: "The AA battery", same: "They're about the same", socket: "The wall socket, by far" },
    test: "Here's a clue: we measure the push of electricity in <b>volts</b>. Look closely at your battery: can you find the number of volts?",
    answer: "🔌 <b>The wall socket, by far!</b> An AA battery pushes with <b>1.5 volts</b>. A wall socket in Europe pushes with <b>230 volts</b>, about 150 times more. That's why we only ever use batteries.",
    fact: "🇮🇹 <b>Did you know?</b> The word <b>volt</b> comes from Alessandro Volta, an Italian scientist who built the very first battery in 1800, by stacking discs of metal and cardboard soaked in salty water.",
    star: "Find 5 things at home that run on batteries, and 5 that plug into the wall. Why do you think some things need the wall?"
  },
  draw: {
    h2: "Draw your treasure",
    intro: [
      "Pick your <b>three favourite treasures</b> from the chest and draw them.",
      { t: "Next to each one, write or draw what you <i>think</i> it will do. We'll find out if you're right!", mood: "think" }
    ],
    check: ["🧰 three treasures from your kit", "💭 what you think each one does", "⭐ circle your favourite"],
    nice: { t: "Fantastic drawings! Keep them, and check your guesses after the missions.", mood: "proud" },
    file: "my-treasures.png"
  },
  badge: {
    h1: "The Harbour lights are on!", name: "Treasure Keeper",
    lines: [
      { t: "Look! The Harbour of Voltopia is glowing again. The boats can find their way home. Well done, Treasure Keeper!", mood: "proud" },
      "Today you discovered every treasure in your kit, learned what each part does, and swore the <b>Safety Oath</b>.",
      { t: "Next mission: we make mini lightning with nothing but a rod and a cloth. Get ready to make your hair stand up!", mood: "happy" }
    ]
  }
}});
