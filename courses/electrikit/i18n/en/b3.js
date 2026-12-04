/* Boss 3 · Brightness Race — English */
Quest.i18n.add("en", { b3: {
  pageTitle: "Boss: Brightness Race · Zone 3",
  label: "Zone 3 boss",
  art: { dark: "The Glow Games stadium, with an empty results board", lit: "The Glow Games stadium, floodlit, with a full results board and a trophy" },
  hook: [
    { t: "Cadet! Welcome to the <b>Glow Games</b>, Voltopia's brightness race. Every lamp-maker in the city wants to build the brightest stadium lights.", mood: "wow" },
    "But they can't agree on <i>why</i> some lamps shine brighter. The pufferfish says: \"More push!\" The eel says: \"Wider wires!\" And now everyone is puffed up and shouting.",
    { t: "This is the <b>Zone 3 boss quest</b>, a bonus for big detectives. No step-by-step help: just two meters, a dimmer, two resistors and your brain.", mood: "think" },
    { t: "Measure, write it down, and find the <b>secret rule</b>. Real scientists work exactly like this!", mood: "happy" }
  ],
  brief: {
    label: "Mission briefing", h2: "What the judges need",
    intro: "Here's what the Glow Games judges want to see. Each goal uses something from the Measuring Trench.",
    goals: [
      { icon: "📏", t: "<b>Measure</b> a resistor: the <b>push</b> across it on the voltmeter, and the <b>flow</b> through it on the ammeter.", hint: "The voltmeter sits <i>beside</i> the resistor, one knob on each side. The ammeter goes <i>in</i> the loop, one after the other." },
      { icon: "🎛️", t: "Put the <b>dimmer</b> in the loop, so you can change the push on the resistor.", hint: "Mission 12: more resistance from the dimmer leaves less push for the resistor." },
      { icon: "📈", t: "Write down <b>3 or more</b> results for the same resistor, with different push.", hint: "Slide the dimmer, then tap “Write down”. Spread your results out: some low push, some high." },
      { icon: "🛝", t: "Write down results for the <b>narrow slide</b> too, not just the wide one.", hint: "Swap the resistor: same circuit, a narrower slide." },
      { icon: "🚫", t: "No short circuits!", hint: "The ammeter has almost no resistance. Across the battery on its own, it's a short circuit." }
    ],
    stars: "Start with ⭐⭐⭐. Each hint you use costs one star, but you can never drop below ⭐."
  },
  play: {
    label: "Boss quest",
    goalsTitle: "Judges' checklist", hint: "💡 Hint (−1 ⭐)",
    helpDial: "Tap along the dimmer's dark track to slide its knob. Tap “Write down” to add the meters' reading to your table.",
    intro: { t: "Everything's on the board: battery, dimmer, ammeter, voltmeter, a wide slide and a narrow slide. Your results table is below. Good luck, detective!", mood: "happy" },
    hints: [
      { t: "Make one loop: battery <b>+</b> → dimmer → ammeter → the wide slide → battery <b>−</b>.", mood: "think" },
      { t: "Now the voltmeter: its <span class=\"red-dot\"></span> red <b>+</b> knob to the side of the resistor that comes from battery <b>+</b>, its black knob to the other side.", mood: "think" },
      { t: "Slide the dimmer to three different places and write each result down. Then move the loop and the voltmeter to the <b>narrow slide</b> and do it again!", mood: "think" }
    ],
    flipV: { t: "The voltmeter's needle wants to go <b>below zero</b>! It's the wrong way round. Swap its two wires.", mood: "oops" },
    noFlow: { t: "The voltmeter reads, but the ammeter shows nothing. The ammeter must be <b>in</b> the loop, so the flow goes through it.", mood: "think" },
    record: { t: "Both meters are reading! Tap <b>Write down</b> to put this result in your table.", mood: "wow" },
    slideMore: { t: "Now slide the dimmer to change the push, and write down another result. Watch the flow!", mood: "think" },
    swap: { t: "Great results! Now the <b>narrow slide</b>: put it in the loop instead, with the voltmeter beside it.", mood: "think" },
    readNow: { t: "Your table is full! Now make both meters show a reading again, so the judges can see it with their own eyes.", mood: "think" },
    win: [
      { t: "The judges are speechless! The stadium lights blaze on! 🏁", mood: "proud" },
      "Look at your table. More <b>push</b> gives more <b>flow</b>: double the push, and the flow doubles too. And with the <b>narrow slide</b>, the same push gives only <b>half</b> the flow."
    ],
    ohm: [
      { t: "That's the secret rule! A scientist called <b>Georg Ohm</b> discovered it about 200 years ago. Today it's called <b>Ohm's law</b>.", mood: "wow" },
      { t: "Push divided by flow tells you the resistance, measured in <b>ohms</b>. Your wide slide is 10 ohms, and the narrow one is 20 ohms. Check it with your own numbers!", mood: "think" }
    ],
    wide: "WIDE SLIDE", narrow: "NARROW SLIDE"
  },
  table: {
    title: "📋 Results table",
    write: "✏️ Write down",
    slide: "Slide", push: "Push", flow: "Flow",
    X: "Wide", Y: "Narrow",
    now: "Now: {v} V and {a} A · {slide} slide",
    noReading: "No reading yet: measure a resistor first.",
    empty: "Nothing written down yet.",
    same: "That result is already in your table. Slide the dimmer first!"
  },
  build: {
    intro: "Now do the experiment with your real kit, using only the judges' checklist. You'll need both meters, the rheostat, two batteries and the resistor modules.",
    steps: [
      "Meter rules first: the ammeter always goes <b>in</b> the loop, never straight across the battery. Start the voltmeter on <b>15 V</b> and the ammeter on <b>3 A</b>, then switch to the smaller range if the needle barely moves.",
      "Measure the push across a resistor and the flow through it.",
      "Slide the rheostat and write down at least 3 results in a table.",
      "Do it again with a different resistor (your kit has a fixed one and an \"unknown\" one). No second resistor? Try a bulb: its resistance grows as it gets hot, so its pattern bends a little!",
      "Your numbers won't match the screen exactly, because real batteries and parts are never perfect. Do you still see the pattern?"
    ],
    done: { t: "Real measurements, a real table, a real pattern. You're doing actual science, Cadet!", mood: "proud" }
  },
  draw: {
    h2: "Draw your results table",
    intro: [
      "Draw your <b>results table</b>: the push, the flow, and which slide you used. Add the circuit with its meters if you like.",
      { t: "Bonus: draw a graph. Push along the bottom, flow going up. What shape do your dots make?", mood: "think" }
    ],
    check: ["📋 a results table", "📏 push (volts)", "🛝 flow (amps)", "🔍 the pattern you found"],
    nice: { t: "A results table any scientist would be proud of. The judges want a copy!", mood: "proud" },
    file: "brightness-race-results.png"
  },
  badge: {
    h1: "Zone 3 complete!", name: "Measuring Trench Champion",
    stars: "Your score: {stars}",
    lines: [
      { t: "The Glow Games stadium shines brighter than ever, and the pufferfish and the eel are shaking fins. They were <b>both</b> right!", mood: "proud" },
      "You've conquered the <b>Measuring Trench</b>: push, flow, resistance, dimmers and sunshine. And you found Ohm's law yourself, with real measurements.",
      { t: "Next comes the <b>Magnet Abyss</b>, where electricity and magnets get tangled up together. See you there, Champion!", mood: "happy" }
    ]
  }
}});
