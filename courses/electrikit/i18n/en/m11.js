/* Mission 11 · The Flow Counter — English */
Quest.i18n.add("en", { m11: {
  pageTitle: "The Flow Counter · Mission 11",
  art: { dark: "The Lazy River ride, dark and still", lit: "The Lazy River, lit up, with swim rings floating round the loop" },
  hook: [
    { t: "Cadet, look! The <b>Lazy River</b>, the ride that goes round and round the Splash Tower. It's dark and still.", mood: "oops" },
    "To switch it back on, the engineers need to know how much electricity <b>flows</b> around its loop.",
    { t: "I have a theory. Every light in the loop eats a bit of the electricity. So less comes back to the battery than goes out. Right?", mood: "think" },
    { t: "Hmm, you don't look sure. Let's count the flow and find out!", mood: "happy" }
  ],
  river: {
    label: "The secret", h2: "Count the kids on the slides",
    intro: [
      "Remember the water slide? Now it's a whole <b>loop</b>! The battery is the <b>lift</b> that carries the kids up. The bulbs are two narrow slides.",
      { t: "I put three <b>flow counters</b> around the loop. Tap each one to see how many kids go past every second. I bet they're all different!", mood: "think" }
    ],
    aria: "A water park loop: a lift, two slides and a river back to the lift, with three counters A, B and C",
    gateAria: "Counter {g}: tap to read it",
    perSec: "3 / sec",
    lift: "LIFT", slide1: "SLIDE 1", slide2: "SLIDE 2", river: "RIVER BACK",
    progress: "Tap all 3 counters",
    first: { t: "Counter {g}: <b>3 kids every second</b>. I bet the others count fewer!", mood: "happy" },
    second: { t: "Counter {g}: <b>3 every second</b> again? Hmm. I was sure it would be different.", mood: "think" },
    third: { t: "Counter {g}: <b>3 every second</b>! The same, again!", mood: "wow" },
    done: [
      { t: "Holy calamari, I was wrong! Every counter counts the same. No kid gets lost on the way.", mood: "wow" },
      "In electricity, this flow is called <b>current</b>: how much electricity goes past a spot every second. We measure it in <b>amps</b>, with an <b>ammeter</b>. That's a flow counter!",
      { t: "In a single loop, the current is the <b>same everywhere</b>. The bulbs don't eat it. They use up its <b>push</b>, like kids losing height on a slide.", mood: "proud" }
    ]
  },
  oops: {
    label: "Danger zone", h2: "Pulpo's brilliant idea",
    intro: [
      { t: "Ooh, I just had a brilliant idea! I want to know how much flow a battery makes <b>all by itself</b>.", mood: "happy" },
      { t: "So I'll clip the ammeter straight onto the battery: <b>+</b> to the ammeter, and the ammeter to <b>−</b>. No bulb needed! Shall I?", mood: "wow" }
    ],
    stop: "🛑 STOP, Pulpo!",
    go: "Go ahead, Pulpo",
    safeBtn: "Show me the safe way",
    progress: "Choose, then see the safe way",
    rule: "⚠️ In the loop, it counts the flow. Across the battery? No, no, no!",
    saved: { t: "Eek! I froze! Thank you, Cadet. You just saved my ink.", mood: "oops" },
    zapped: { t: "YIKES! My ink! Everything went black! Good thing this is only the screen.", mood: "oops" },
    why: [
      "An ammeter is a flow counter, so it lets electricity through <b>super easily</b>. It's like a slide with no walls, going straight down a cliff.",
      { t: "Clip it straight across a battery, and nothing slows the flow down. That's a <b>short circuit</b>! The battery gets hot, and the ammeter can be ruined.", mood: "think" },
      { t: "So here is Pulpo's rule. Say it with me: <b>In the loop, it counts the flow. Across the battery? No, no, no!</b>", mood: "proud" }
    ],
    safe: { t: "Here's the safe way: the ammeter goes <b>in</b> the loop, together with a bulb. The bulb keeps the flow gentle, and the ammeter counts <b>0.3 amps</b>. Perfect!", mood: "happy" }
  },
  play: {
    help: "The ammeter goes <b>in</b> the loop, never straight across the battery.",
    l1name: "Count the flow", l2name: "Two bulbs in a Conga Line", l3name: "Move the counter",
    l1intro: { t: "Level 1: build a loop with the battery, the ammeter and the bulb. The ammeter goes <b>in</b> the loop, like a turnstile that every bit of electricity must pass.", mood: "happy" },
    l2intro: { t: "Level 2: two bulbs in a <b>Conga Line</b>, one after the other, with the ammeter in the loop too. How much flow now?", mood: "happy" },
    l3intro: { t: "Level 3: now put the ammeter <b>between</b> the two bulbs. The electricity has already passed one bulb there. Will it count less?", mood: "think" },
    l1win: { t: "<b>0.3 amps</b> flowing round the loop. You counted the flow!", mood: "proud" },
    l2win: { t: "<b>0.15 amps</b>: half as much! Two narrow slides in a row make the whole loop slower. Remember that number...", mood: "think" },
    l3win: [
      { t: "<b>0.15 amps</b> again! Exactly the same as next to the battery.", mood: "wow" },
      "The current is the same everywhere in the loop. The first bulb didn't eat any of it!"
    ],
    hint1: { t: "Battery <b>+</b> to the ammeter's <span class=\"red-dot\"></span> red knob. The ammeter's black knob to the bulb. The bulb back to battery <b>−</b>.", mood: "think" },
    hint2: { t: "Battery <b>+</b> to the ammeter, the ammeter to the first bulb, the first bulb to the second bulb, the second bulb back to battery <b>−</b>.", mood: "think" },
    hint3: { t: "The battery wires are done. Now wire the first bulb's free knob to the ammeter's red knob, and the ammeter's black knob to the second bulb.", mood: "think" },
    notInLoop: { t: "The light glows, but the ammeter isn't <b>in</b> the loop, so the electricity doesn't go through it. Open the loop, and put the ammeter in the gap.", mood: "think" },
    parallel: { t: "Those bulbs are in <b>Octopus Arms</b>, each with its own path. Make a <b>Conga Line</b> instead: one bulb after the other.", mood: "think" }
  },
  build: {
    intro: "Now the real flow counter! Find the <b>ammeter</b>, two battery holders, two bulbs and some wires. And remember Pulpo's rule: in the loop, never across the battery!",
    steps: [
      "Clip two battery holders together, with an AA battery in each. Build a loop: battery, one bulb, battery. Does it glow?",
      "Now open the loop: unclip one wire. The ammeter goes into that <b>gap</b>, so the electricity has to flow through it.",
      "On the ammeter, use the <b>−</b> knob and the knob marked <b>3</b> first. The <b>−</b> knob faces the battery's <b>−</b> side.",
      "Before you close the loop, check: is the bulb in the loop with the ammeter? Never wire the ammeter straight from + to −!",
      "Read the needle. If it hardly moves, switch to the <b>0.6</b> knob for a better reading.",
      "Add the second bulb in a Conga Line. Measure the flow before the first bulb, between the bulbs, and after the second bulb. What do you notice?",
      "Done? Open the loop and take the batteries out."
    ],
    done: { t: "The same flow everywhere in the loop! You just checked a real law of electricity with your own hands.", mood: "proud" }
  },
  mystery: {
    h2: "The Third Bulb Mystery",
    intro: "Make your <b>prediction</b>!",
    q: "Pulpo adds a <b>third bulb</b> to the Conga Line. What happens to the current?",
    opts: { less: "Less current", same: "The same current", more: "More current" },
    test: "Think of the water park. Three narrow slides in a row, with the same lift. Do the kids get round faster or slower?",
    answer: "🐢 <b>Less current!</b> Each bulb makes the whole loop harder to get through, so fewer kids go round every second. And the current gets smaller <b>everywhere at once</b>: it's still the same at every spot in the loop.",
    fact: "⚡ <b>True story:</b> when you flip a switch, the light comes on at once. But the tiny electrons inside the wire drift along <b>slower than a snail</b>! The wire is already full of them, like a hose full of water, so they all start moving together.",
    star: "In the loop, nothing gets lost: all the electricity that leaves the battery comes back to it. What else goes round and round without being used up? Think of the water in rain, rivers and the sea. Could anything go round forever?"
  },
  draw: {
    h2: "Draw the water-slide loop",
    intro: [
      "Draw your circuit as a water park: the battery is the lift that carries the kids up, the bulbs are narrow slides, and the wires are the lazy river that brings them back.",
      { t: "Add three flow counters around the loop, each showing the same number. And draw the ammeter sitting <b>in</b> the loop!", mood: "think" }
    ],
    check: ["🔋 the lift (battery)", "💡 the slides (bulbs)", "🌊 the river (wires)", "🔢 the same number on every counter"],
    nice: { t: "A water park and a circuit at the same time. I want to ride it!", mood: "proud" },
    file: "flow-counter.png"
  },
  badge: {
    h1: "The Lazy River flows again!", name: "Flow Counter Champion",
    lines: [
      { t: "The Lazy River is going round again, with all its lights on!", mood: "proud" },
      "Today you learned that <b>current</b> is the flow of electricity. We measure it in <b>amps</b>, with an <b>ammeter</b>. In a single loop, the current is the <b>same everywhere</b>.",
      { t: "And never forget: in the loop, it counts the flow. Across the battery? No, no, no! Next: a dial that makes lights dim like a sunset. See you on the map!", mood: "happy" }
    ]
  }
}});
