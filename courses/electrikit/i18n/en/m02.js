/* Mission 2 · First Light — English */
Quest.i18n.add("en", { m02: {
  pageTitle: "First Light · Mission 2",
  art: { dark: "The dark lighthouse", lit: "The lighthouse shining", bonk: "BONK!" },
  hook: [
    { t: "Holy calamari, Cadet! You made it!", mood: "wow" },
    "Last night a giant storm swirled through <b>Voltopia</b>, my reef city, and scrambled every wire on the seabed.",
    { t: "Now the Lighthouse is dark, and the night-fish keep swimming into the rocks. <i>Bonk. Bonk. Bonk.</i>", mood: "oops" },
    "I have eight arms, but I need one clever brain. Will you help me bring back the light?"
  ],
  loop: {
    label: "The big secret", h2: "Electricity needs a loop",
    hint: "Tap the broken piece to close the loop!", found: "You found the big secret! ★",
    battery: "BATTERY", gap: "GAP!", gapAria: "Broken piece of wire. Tap to close the loop.",
    intro: [
      "Here's the biggest secret of electricity: it only moves when it can go <b>all the way around</b>, out of the battery and back in again.",
      "A full loop like that is called a <b>circuit</b>, a closed path that electricity can travel around. It sounds like \"circle\", right?",
      { t: "But look, the storm broke a piece! Tap the broken bit to close the loop.", mood: "think" }
    ],
    learned: [
      { t: "WOW! Did you see that? The loop is closed, so <i>all</i> the little blue dots started moving at the same time!", mood: "wow" },
      "Those dots are <b>electrons</b>, teeny-tiny bits of electricity, way too small to see. The battery pushes them out, through the bulb, and back home again.",
      { t: "Now tap the piece again to open the gap. Watch closely: do the dots stop <i>only near the gap</i>, or <i>everywhere</i>?", mood: "think" }
    ],
    again: { t: "Loop closed, light on! Round and round they go.", mood: "happy" },
    stopped: { t: "They stopped <b>everywhere</b>! One small gap anywhere stops the whole loop. That's the big secret!", mood: "proud" }
  },
  parts: {
    label: "Meet the Power Crew", h2: "Four parts, one team",
    intro: "Every circuit needs a team. Tap each card to meet the <b>Power Crew</b>. They look just like the green pieces in your kit!",
    flipAll: "Flip all 4 cards", flipped: "Flipped {n} of 4", done: "Whole crew met! ★", tap: "tap to flip",
    allMet: { t: "You've met the whole Power Crew! The battery pushes, the wires carry, the bulb glows and the switch decides. Let's put them to work!", mood: "proud" },
    cards: {
      battery: { name: "Battery", nick: "The Pusher", back: "A <b>battery</b> is a little box of stored energy that <b>pushes</b> electricity around the loop. It has two ends: <b>+</b> (plus) and <b>−</b> (minus). Electricity leaves one end and has to come back to the other." },
      wire: { name: "Wire", nick: "The Road", back: "A <b>wire</b> is a road for electricity. The inside is metal, which electricity loves to travel through. The plastic coat outside is like a fence that keeps it on the road." },
      bulb: { name: "Bulb", nick: "The Glow", back: "Inside a <b>bulb</b> is a <b>filament</b>, a metal thread thinner than a hair. When electricity squeezes through it, it gets so hot that it <b>glows</b>!" },
      switch: { name: "Switch", nick: "The Drawbridge", back: "A <b>switch</b> is a drawbridge for electricity. <b>Closed</b> (handle down) means the road is complete: light ON. <b>Open</b> (handle up) means there's a gap: light OFF. Sneaky, right?" }
    }
  },
  play: {
    l1name: "Fix Pulpo's oops", l2name: "Build it yourself",
    l1intro: [
      { t: "I tried to fix the lighthouse lamp myself. I clipped wires everywhere, the switch is closed... and it's still dark!", mood: "oops" },
      { t: "Can you find my mistake? Remember the big secret: electricity needs a <b>full loop</b> back to the battery.", mood: "think" }
    ],
    l2intro: { t: "Level 2: no help from me this time! Build the whole circuit, so the <b>switch</b> can turn the light on <i>and</i> off.", mood: "happy" },
    l1win: { t: "THERE it is! One missing wire, and the whole loop was broken. You're a natural, Cadet! Ready for Level 2?", mood: "proud" },
    l2win: { t: "You built a whole circuit by yourself! Battery → switch → bulb → back to the battery. Try flipping the switch: off, on, off, on!", mood: "proud" },
    noswitch: { t: "It glows! But wait: my drawbridge isn't part of the loop, so it can't turn the light off. Can you put the switch inside the loop?", mood: "think" },
    closeit: { t: "Everything is connected... but the drawbridge is up! Tap the switch handle to <b>close</b> it.", mood: "think" },
    bypass: { t: "Hmm, the electricity found a shortcut <i>around</i> the bulb, so the bulb gets nothing. Each wire should go to a <i>different</i> part.", mood: "think" },
    wire: { t: "Wire {n} clipped! Keep going. Follow the loop: <b>+</b> → switch → bulb → <b>−</b>.", mood: "happy" },
    lost: { t: "Lots of wires, but the loop isn't complete. Trace it with your finger, starting at the red <b>+</b> knob.", mood: "think" },
    hint1: { t: "Trace the loop with your finger: start at the red <b>+</b> knob, go through the switch, then the bulb... does the path get back to the black <b>−</b> knob?", mood: "think" },
    hint2: { t: "Three wires make the loop: <b>+</b> → switch, switch → bulb, bulb → <b>−</b>. Then close the switch!", mood: "think" }
  },
  build: {
    intro: "Now let's do it for REAL with your kit. Tick each step when you've done it.",
    steps: [
      "Find the crew: the <b>battery holder</b>, the <b>switch</b>, the <b>bulb socket</b>, a <b>2.5 V bulb</b> and <b>3 wires</b>.",
      "Put an AA battery in the holder. The <b>+</b> bump on the battery goes to the <b>+</b> side. (Ask a grown-up if it's stiff.)",
      "Gently screw the 2.5 V bulb into its socket. Not too tight!",
      "Lift the switch handle <b>UP</b>, so the switch is open (the drawbridge is up).",
      "Wire 1: battery <span class=\"red-dot\"></span> red knob (+) → one knob of the switch. Unscrew the knob a little, slide the wire in, then screw it tight.",
      "Wire 2: the other switch knob → one knob of the bulb socket.",
      "Wire 3: the other bulb knob → battery <span class=\"black-dot\"></span> black knob (−). The loop is ready!",
      "Push the switch handle <b>DOWN</b>... and say \"Let there be light!\" 💡"
    ],
    picture: "Your circuit should look like this", path: "+ → switch → bulb → −",
    done: { t: "Is it glowing?! You just built a <b>real</b> circuit with your own two hands. (That's six fewer hands than me, and you still did it!)", mood: "proud" }
  },
  mystery: {
    h2: "The Wobbly Bulb",
    intro: "Mystery time! First make a <b>prediction</b>, which means a smart guess about what will happen. Then test it.",
    q: "Your light is ON. Pulpo sneaks over and unscrews the bulb <i>just a little</i>, until it wobbles. What will happen?",
    opts: { bright: "It glows even brighter", off: "It goes out", blue: "It turns blue" },
    test: "Now <b>test it</b>: unscrew your real bulb a little, or tap the button to watch Pulpo do it.",
    answer: "🌑 <b>It goes out!</b> Inside the socket, the bottom of the bulb has to touch a little metal tab. When the bulb wobbles loose, it stops touching, and that makes a tiny <b>gap</b> in the loop. No loop, no light, even though every wire is still clipped on!",
    fact: "🐌 <b>Wild fact:</b> the electrons themselves crawl through a wire <i>slower than a snail</i>! But the wire is already full of them, like a tube packed with marbles. Push one marble in at one end, and one pops out at the other end right away. That's why the light comes on the instant you close the switch.",
    star: "When you close the fridge door, the light inside goes off. Somewhere there's a hidden switch. Where do you think it is, and how could you check without climbing in?"
  },
  draw: {
    h2: "Draw your First Light circuit",
    intro: [
      "Every great inventor draws their ideas. Draw <b>your</b> circuit: the battery, the switch, the bulb and the wires.",
      { t: "Use the stamps if you like, and add <b>arrows</b> to show the way the electricity goes round the loop.", mood: "think" }
    ],
    check: ["🔋 battery with + and −", "🎚️ switch", "💡 bulb", "〰️ wires in a full loop", "➡️ arrows showing the way round"],
    nice: { t: "Ooh, I love it! Don't forget the arrows showing which way the electricity travels. Save it when you're done!", mood: "proud" },
    file: "first-light-circuit.png"
  },
  badge: {
    h1: "The Lighthouse shines again!", name: "Lighthouse Keeper",
    lines: [
      { t: "You did it, Cadet! The Lighthouse is shining and the night-fish can see again. No more bonks!", mood: "proud" },
      "You earned the <b>Lighthouse Keeper</b> badge. Today you learned that electricity only flows in a <b>closed loop</b>, called a <b>circuit</b>, and that a <b>switch</b> opens and closes that loop.",
      { t: "Next mission: I'll teach you my <b>secret code</b> for drawing circuits super fast. See you on the map!", mood: "happy" }
    ]
  }
}});
