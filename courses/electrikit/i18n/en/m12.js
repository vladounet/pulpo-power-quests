/* Mission 12 · The Dimmer Dial — English */
Quest.i18n.add("en", { m12: {
  pageTitle: "The Dimmer Dial · Mission 12",
  art: { dark: "Pulpo's bedroom with a blinding lamp", lit: "Pulpo's bedroom with a soft night-light", glare: "TOO BRIGHT!" },
  hook: [
    { t: "Cadet, I haven't slept for <b>three nights</b>. Look at my eyes! All eight of my arms are yawning.", mood: "oops" },
    "My bedroom lamp in the <b>Snooze Grotto</b> has only two settings. <b>Off</b>: so dark that every shadow looks like a shark. <b>On</b>: so bright it's like sleeping inside the sun!",
    { t: "What I need is something in between. A soft, sleepy glow. Is there a way to make a lamp <i>a little bit</i> on?", mood: "think" },
    { t: "I think we need to slow the electricity down. Let's go down to the water slides and find out how!", mood: "happy" }
  ],
  slide: {
    label: "The water-slide trick", h2: "Wide slide, narrow slide",
    intro: [
      "Picture electricity as a water slide. The <b>height</b> of the slide is the push. The <b>kids</b> going down are the electricity.",
      { t: "This time the height stays the same. But you can make the slide <b>wide</b> or <b>narrow</b>. Try the widest and the narrowest slide!", mood: "think" }
    ],
    aria: "A water slide with kids sliding down into a pool",
    pick: "The slide is:", wide: "Wide", medium: "Medium", narrow: "Narrow",
    rate: "Kids per second: {n}", heightTag: "same height",
    legend: {
      height: "📏 <b>Height</b> of the slide = the <b>push</b> (volts)",
      kids: "🛝 <b>Kids per second</b> = the <b>flow</b> (current)",
      narrow: "🤏 <b>Narrow</b> slide = more <b>resistance</b>"
    },
    wideSay: { t: "Wide slide: whoosh! Lots of kids zoom down every second. That's a big flow.", mood: "wow" },
    mediumSay: "Medium slide: a steady stream of kids. Not too many, not too few.",
    narrowSay: { t: "Narrow slide: the kids have to squeeze through one at a time. Only a trickle gets down!", mood: "oops" },
    progress: "Try the wide and the narrow slide",
    done: [
      { t: "A narrow slide holds the kids back. Scientists call that <b>resistance</b>: how hard it is for electricity to get through.", mood: "proud" },
      "Wires work the same way. A <b>long, thin</b> wire is like a narrow slide: lots of resistance. A <b>short, thick</b> wire is like a wide slide.",
      { t: "Your kit has a part that can change its resistance with one slide of your finger. It's called a <b>rheostat</b>, a dimmer. Let's play with it!", mood: "happy" }
    ]
  },
  play: {
    l1name: "Turn the dial", l2name: "Pulpo's bedtime glow",
    helpDial: "Tap along the dimmer's dark track to slide its yellow knob.",
    l1intro: { t: "Here's a <b>dimmer</b>. Inside it is a long, coiled wire. Its yellow knob chooses how much of that wire the electricity has to squeeze through. Build a loop: battery, dimmer, bulb.", mood: "happy" },
    l2intro: { t: "Now my bedtime lamp! I need a <b>switch</b> to turn it off, and the dimmer set to a soft, sleepy glow. Not dark, not dazzling.", mood: "happy" },
    glows: { t: "It glows! Now slide the dimmer's knob along the track and watch the bulb.", mood: "wow" },
    nowBright: { t: "Nice and dim. Now slide the knob the other way: can you make it shine <b>brightly</b>?", mood: "think" },
    nowDim: { t: "Bright! Now slide the knob the other way: can you make it really <b>dim</b>?", mood: "think" },
    bypass: { t: "The bulb shines, but the dimmer does nothing! The electricity goes <i>around</i> it. Put the dimmer <b>inside</b> the loop, one after the other with the bulb.", mood: "think" },
    noBulb: { t: "Careful! The dimmer is joined straight to the battery, with no bulb. If the knob slides to the end with no resistance, that's almost a <b>short circuit</b>! Always keep the bulb in the loop.", mood: "oops" },
    tooBright: { t: "Still too bright for my sleepy eyes! Slide the dimmer to add more resistance.", mood: "think" },
    l1win: { t: "You did it! More resistance, less flow, a dimmer bulb. Less resistance, more flow, a brighter bulb. You're turning the dial on electricity itself!", mood: "proud" },
    l2win: { t: "Ahhh, perfect. A soft little glow, and a switch for the morning. Goodnight, Cadet... zzz...", mood: "proud" },
    hint1: { t: "Battery <b>+</b> → one end of the dimmer. Other end of the dimmer → bulb. Bulb → battery <b>−</b>. Then slide the knob.", mood: "think" },
    hint2: { t: "Make one loop: battery → switch → dimmer → bulb → battery. Close the switch, then slide the knob until the bulb only glows softly.", mood: "think" }
  },
  build: {
    intro: "Let's build a real dimmer! Find the <b>sliding rheostat</b>: a long coil of wire with a metal slider on top. You also need two batteries, a bulb and a switch.",
    steps: [
      "Look closely at the rheostat. The coil has a knob at each <b>end</b>, and the bar that holds the slider has a knob too.",
      "Wire battery <b>+</b> to the switch. Wire the switch to the knob at <b>one end</b> of the coil.",
      "Wire the knob on the <b>slider's bar</b> to the bulb. Wire the bulb back to battery <b>−</b>.",
      "Close the switch. Push the slider slowly from one end to the other. Watch the bulb!",
      "Never join the rheostat straight to the battery without the bulb: at one end of its track, that's almost a short circuit.",
      "Bonus, if your kit has the <b>resistance rail</b>: put its wire in the bulb's loop instead of the rheostat. Clip onto a <b>long</b> piece of the wire, then a <b>short</b> piece. When is the bulb brighter? If the rail has a thin and a thick wire, try both!"
    ],
    done: { t: "You built a real dimmer! The longer the path through the coil, the dimmer the light.", mood: "proud" }
  },
  mystery: {
    h2: "The Missing Electricity",
    intro: "Make your <b>prediction</b>!",
    q: "When the dimmer makes the bulb dim, the electricity has a harder time getting through. What does the dimmer do with the part it holds back?",
    opts: { vanish: "It just vanishes", warm: "It turns it into a little heat", back: "It sends it back into the battery" },
    test: "Think about the narrow slide: the kids squeeze and rub against the sides. What do you feel when you rub your hands together fast?",
    answer: "♨️ <b>It turns it into heat!</b> The coil gets a tiny bit warm, the same way your hands get warm when you rub them. And because less electricity flows, the batteries also last longer.",
    fact: "🎭 <b>True story:</b> more than a hundred years ago, theatres dimmed their stage lights with giant resistance dimmers, and they got very hot. Today's dimmers are cleverer: they switch the lamp on and off at least a hundred times every second, too fast for your eyes to see, and waste much less.",
    star: "Resistance sounds like a bad thing: something that gets in the way. But without it, there would be no dimmer and no sleepy glow. Can you think of a time when something getting in your way was actually useful?"
  },
  draw: {
    h2: "Design a bedtime dimmer",
    intro: [
      "Design a dimmer for my bedtime lamp! Draw the lamp, the battery, a switch, and the dimmer with its knob or dial.",
      { t: "Bonus: draw the circuit in secret code. A dimmer's symbol is a box with an arrow through it.", mood: "think" }
    ],
    check: ["💡 the lamp", "🎛️ the dimmer", "🔋 the battery", "🌙 a soft glow"],
    nice: { t: "Ooh, cosy! I can already feel myself getting sleepy...", mood: "proud" },
    file: "dimmer-dial.png"
  },
  badge: {
    h1: "The Snooze Grotto glows!", name: "Dimmer Wizard",
    lines: [
      { t: "I slept for twelve hours straight! The Snooze Grotto glows softly, just right. 🌙", mood: "proud" },
      "Today you learned about <b>resistance</b>: how hard it is for electricity to get through. More resistance means less flow and a dimmer bulb. A <b>rheostat</b> lets you change the resistance with a slide.",
      { t: "Next: a mission that catches power straight from the sun! See you on the map.", mood: "happy" }
    ]
  }
}});
