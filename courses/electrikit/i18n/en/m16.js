/* Mission 16 · The Wire That Became a Magnet — English */
Quest.i18n.add("en", { m16: {
  pageTitle: "The Wire That Became a Magnet · Mission 16",
  art: { dark: "The Scrap Crane, switched off, next to piles of iron junk", lit: "The Scrap Crane, its magnet glowing, lifting the iron junk" },
  hook: [
    { t: "Cadet, the storm swept tons of old iron onto the Abyss road: anchors, chains, rusty pots. Nobody can get through!", mood: "oops" },
    "Voltopia has a <b>Scrap Crane</b> to clear it away. Its giant magnet grabs the iron, lifts it... and then lets it go. Whenever the driver wants!",
    { t: "Wait. How can a magnet let go? My suckers never let go of a magnet! Can you switch a magnet <b>off</b>?", mood: "think" },
    { t: "The secret is <b>electricity</b>. Let's find out how a plain old wire can become a magnet!", mood: "wow" }
  ],
  wire: {
    label: "A famous surprise", h2: "The wire that moved a compass",
    intro: [
      "In 1820, the Danish scientist <b>Hans Christian Oersted</b> noticed something strange. Whenever electricity flowed through a wire, a compass needle nearby swung to the side!",
      { t: "Let's try it. The wire lies right on top of the compass. Close the switch, and watch the needle!", mood: "think" }
    ],
    aria: "Seen from above: a wire lying across a compass, with a battery, a switch and a bulb",
    goals: { on: "Switch it on", off: "Switch it off", flip: "Make it swing the other way" },
    close: "⚡ Close the switch", open: "✋ Open the switch", flip: "🔄 Turn the battery around",
    progress: "Finish the 3 goals",
    swing: { t: "Whoa! The needle swung to the side! The wire is pushing it, without touching it. So the wire is acting like a <b>magnet</b>!", mood: "wow" },
    back: { t: "Switch open, electricity stopped... and the needle swings back to north. No electricity, no magnet!", mood: "think" },
    flipped: { t: "The battery is turned around now. Close the switch: which way will the needle go this time?", mood: "think" },
    reversed: { t: "It swung the <b>other</b> way! The electricity flows the other way, so the magnetism flips too.", mood: "wow" },
    done: [
      { t: "That's Oersted's discovery: <b>electricity flowing in a wire makes magnetism</b> all around it.", mood: "proud" },
      "Electricity and magnetism are not two separate things. They're two sides of the same coin!"
    ]
  },
  play: {
    l1name: "Make a magnet", l2name: "Stronger, then let go",
    helpCoil: "Tap the coil to change its number of turns.",
    l1intro: [
      "One wire makes only a little bit of magnetism. So what if we wind the wire round and round, many times, into a <b>coil</b>? Every turn adds its magnetism to the others.",
      { t: "Put an iron core inside, and you get an <b>electromagnet</b>: a magnet made by electricity. Build the loop: battery, switch, coil. Then switch it on!", mood: "happy" }
    ],
    l1win: { t: "It picks up paper clips! A magnet made from a wire and some electricity. Holy calamari!", mood: "wow" },
    l2intro: { t: "Now the crane challenge: pick up <b>8 paper clips</b>. Close the switch, and tap the coil to give it more turns.", mood: "happy" },
    more10: { t: "Only 2 clips with 10 turns. Tap the coil to wind more turns!", mood: "think" },
    more20: { t: "20 turns, 4 clips: twice the turns, twice the clips! Tap the coil again.", mood: "wow" },
    nowDrop: { t: "8 clips with 40 turns! Now the crane trick: drop them all. How do you switch off a magnet?", mood: "think" },
    l2win: { t: "You opened the switch and they all fell off! An electromagnet is only a magnet while the electricity flows. That's how the Scrap Crane lets go.", mood: "proud" },
    hint1: { t: "Battery <b>+</b> → switch → coil → battery <b>−</b>. Then close the switch.", mood: "think" },
    hint2: { t: "Close the switch, then tap the coil until it has <b>40</b> turns. Once it holds 8 clips, open the switch.", mood: "think" }
  },
  build: {
    intro: "Two real experiments today! You need the <b>compass</b>, a <b>bulb</b>, the <b>switch</b>, a long wire, the <b>electromagnet coil</b> with its <b>iron core</b>, the batteries, and a few paper clips from home.",
    steps: [
      "Oersted's test: put the compass flat on the table, far from any magnets, and wait until the needle stops.",
      "Build a loop: battery <b>+</b> → switch → bulb → the long wire → battery <b>−</b>. The bulb is important: it stops the loop from being a short circuit.",
      "Lay the long wire straight across the top of the compass, along the needle. Close the switch for a few seconds: does the needle move? Open it again.",
      "Turn the battery around and try again. Which way does the needle swing now? (Small swing? Wrap the wire around the compass two or three times.)",
      "The electromagnet: push the iron core into the coil. Build a new loop: battery <b>+</b> → switch → coil → battery <b>−</b>.",
      "Hold the core over a little pile of paper clips. Close the switch, lift, and count the clips! Then open the switch. What happens?",
      "Only a few seconds at a time! The coil gets warm and the battery runs flat very quickly. When you're done, open the switch and take the batteries out."
    ],
    done: { t: "You turned electricity into magnetism with your own hands. Oersted would be proud!", mood: "proud" }
  },
  mystery: {
    h2: "The Wooden Core Mystery",
    intro: "Make your <b>prediction</b>!",
    q: "Pulpo winds the coil around a <b>wooden stick</b> instead of the iron core. What happens when she switches it on?",
    opts: { stronger: "It gets stronger", weaker: "It still works, but it's weaker", nothing: "Nothing at all" },
    test: "Remember Oersted: does the wire need iron to make magnetism? And what is special about iron and magnets?",
    answer: "🪶 <b>It still works, but it's much weaker!</b> The electricity in the coil makes magnetism all by itself, even with wood inside. But iron is special: the coil turns the iron core into a magnet too, and together they are many times stronger. Try it with your coil: take the core out and count the clips!",
    fact: "🏗️ <b>True story:</b> scrapyards use huge electromagnets, strong enough to lift a whole car. To drop it, the driver simply switches off the electricity. Electromagnets are also inside doorbells, loudspeakers and electric motors.",
    star: "Oersted saw a tiny twitch of a compass needle, and he didn't ignore it. Lots of big discoveries start with a small surprise that someone could have ignored. When something surprises you, do you look away, or look closer?"
  },
  draw: {
    h2: "Draw a coil diagram",
    intro: [
      "Draw your electromagnet: the battery, the switch, and the wire wound around the iron core, with paper clips hanging on.",
      { t: "Bonus: draw two coils side by side, one with a few turns and a few clips, one with lots of turns and lots of clips!", mood: "think" }
    ],
    check: ["🔋 the battery", "🔘 the switch", "🌀 the coil around the core", "📎 paper clips"],
    nice: { t: "Brilliant diagram! The crane driver could build one from that.", mood: "proud" },
    file: "electromagnet.png"
  },
  badge: {
    h1: "The road is clear!", name: "Electromagnet Engineer",
    lines: [
      { t: "The Scrap Crane hums, its magnet glows, and the Abyss road is clear. CLONK, CLONK, all the junk is gone!", mood: "proud" },
      "Today you learned that <b>electricity flowing in a wire makes magnetism</b>. Wind the wire into a coil around iron and you get an <b>electromagnet</b>: more turns make it stronger, and you can switch it off.",
      { t: "Next: what rings when a visitor presses a button? An electromagnet, of course! See you on the map!", mood: "happy" }
    ]
  }
}});
