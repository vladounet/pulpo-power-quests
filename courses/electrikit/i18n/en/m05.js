/* Mission 5 · Conga Line vs Octopus Arms — English */
Quest.i18n.add("en", { m05: {
  pageTitle: "Conga Line vs Octopus Arms · Mission 5",
  hook: [
    { t: "Cadet! Tonight is the big party at the <b>Coral Dance Hall</b>, and it needs <b>two</b> lamps, one for each side of the dance floor!", mood: "wow" },
    "Here's the thing: there are two different ways to connect two bulbs to one battery.",
    { t: "The <b>Conga Line</b>: all in one long line, one after the other. Or the <b>Octopus Arms</b>: each bulb gets its very own arm back to the battery.", mood: "think" },
    "They look almost the same... but they behave <i>very</i> differently. Let's find out which one is best for the party!"
  ],
  compare: {
    label: "Two ways", h2: "Conga Line vs Octopus Arms",
    series: "🐛 Conga Line", parallel: "🐙 Octopus Arms",
    seriesNote: "One single path through both bulbs.", parallelNote: "Each bulb has its own path.",
    intro: [
      "Here are both circuits, already built. Look at the bulbs. Do you notice anything different about how <b>bright</b> they are?",
      { t: "Now be a scientist: <b>unscrew one bulb</b> in each circuit (tap the glass) and watch what happens to the <i>other</i> bulb.", mood: "think" }
    ],
    seriesOff: { t: "Whoa! In the Conga Line, when one bulb goes out, <b>both</b> go dark! There's only one path, so one gap stops everything.", mood: "wow" },
    parallelOff: { t: "In the Octopus Arms, the other bulb keeps glowing! It has its <b>own</b> path back to the battery.", mood: "wow" },
    done: [
      { t: "You discovered both secrets!", mood: "proud" },
      "<b>Conga Line</b> (scientists call it a <b>series circuit</b>): one path. The bulbs share the battery's push, so they're <b>dimmer</b>. One gap and they all go out.",
      "<b>Octopus Arms</b> (scientists call it a <b>parallel circuit</b>): many paths. Each bulb gets the full push, so they're <b>bright</b>. One goes out, the others keep shining."
    ],
    progress: "Unscrew a bulb in each circuit"
  },
  play: {
    l1name: "Build a Conga Line", l2name: "Build Octopus Arms",
    l1intro: { t: "Your turn! Build a <b>Conga Line</b>: battery → bulb → bulb → back to the battery. One single path!", mood: "happy" },
    l2intro: { t: "Now build <b>Octopus Arms</b>: each bulb gets its own wires to the battery. Tip: a knob can hold more than one wire!", mood: "happy" },
    l1win: { t: "A perfect Conga Line! See how both bulbs are a bit dim? They share the push. Try unscrewing one!", mood: "proud" },
    l2win: { t: "Octopus Arms! Both bulbs shine at full brightness. Unscrew one: the other keeps glowing. That's what the party needs!", mood: "proud" },
    wrongParallel: { t: "Both bulbs are bright: that's the <b>Octopus Arms</b> way! For this level we need the Conga Line: one single path through both bulbs.", mood: "think" },
    wrongSeries: { t: "They glow, but they're dim, and that's a <b>Conga Line</b>. For Octopus Arms, give each bulb its <i>own</i> wires to the <b>+</b> and <b>−</b> knobs.", mood: "think" },
    oneBulb: { t: "One bulb glows, but the other one isn't in the loop yet. We need <b>both</b> bulbs working!", mood: "think" },
    hint1: { t: "Three wires: <b>+</b> → first bulb, first bulb → second bulb, second bulb → <b>−</b>.", mood: "think" },
    hint2: { t: "Four wires: <b>+</b> → bulb 1, <b>+</b> → bulb 2, bulb 1 → <b>−</b>, bulb 2 → <b>−</b>. Two wires can share one knob!", mood: "think" }
  },
  build: {
    intro: "Time to throw the party for real! You'll need <b>two</b> battery holders clipped together, because two bulbs need more push.",
    steps: [
      "Clip <b>two battery holders</b> together (+ of one to − of the other) and put an AA battery in each.",
      "Screw a 2.5 V bulb into each of <b>two bulb sockets</b>.",
      "Conga Line: battery <b>+</b> → bulb 1 → bulb 2 → battery <b>−</b>. Look how bright they are.",
      "Unscrew bulb 1 a little. What happens to bulb 2? Screw it back in.",
      "Octopus Arms: rebuild so each bulb has its own two wires, one to battery <b>+</b> and one to battery <b>−</b>.",
      "Compare: brighter or dimmer than the Conga Line? Now unscrew bulb 1 again. What happens to bulb 2?"
    ],
    done: { t: "Party lights ready! You've built both kinds of circuit with your own hands.", mood: "proud" }
  },
  mystery: {
    h2: "The House Mystery",
    intro: "A mystery about <b>your</b> home! Make your <b>prediction</b>.",
    q: "At home, when one lamp breaks, all the other lamps stay on. So how is your house wired?",
    opts: { series: "As a Conga Line (series)", parallel: "As Octopus Arms (parallel)", magic: "With magic" },
    test: "Think about what you saw: in which circuit did the other bulb keep glowing?",
    answer: "🐙 <b>Octopus Arms (parallel)!</b> Every lamp and every socket in your home has its own path. That's why you can switch off the kitchen light and the TV keeps working.",
    fact: "🎄 <b>True story:</b> old Christmas tree lights used to be wired as a Conga Line. When <i>one</i> tiny bulb broke, the <i>whole</i> string went dark, and someone had to test every single bulb to find the broken one!",
    star: "Octopus Arms bulbs are brighter... but there's a catch: they use up the battery <b>faster</b>, because each arm takes its own share of electricity. For a torch on a long camping trip, which would you choose, and why?"
  },
  draw: {
    h2: "Draw both circuits",
    intro: [
      "Draw the <b>Conga Line</b> on one side and the <b>Octopus Arms</b> on the other. Use pictures or the secret code symbols!",
      { t: "Bonus: draw arrows to show the path the electricity takes in each one.", mood: "think" }
    ],
    check: ["🐛 a Conga Line (series)", "🐙 Octopus Arms (parallel)", "💡 bright or dim bulbs?", "➡️ arrows for each path"],
    nice: { t: "Beautiful! You could teach this to a grown-up now. Seriously, try it!", mood: "proud" },
    file: "conga-vs-octopus.png"
  },
  badge: {
    h1: "The Coral Dance Hall is lit!", name: "Party Electrician",
    lines: [
      { t: "The Dance Hall is glowing and the fish are dancing! 🐠💃 And if one lamp breaks, the party goes on, thanks to your Octopus Arms.", mood: "proud" },
      "Today you learned about <b>series circuits</b> (one path: dimmer, and all go out together) and <b>parallel circuits</b> (many paths: brighter, and each bulb works on its own).",
      { t: "That's Zone 1 nearly done! Next, there are new paths to explore at the Coral Crossroads. See you on the map!", mood: "happy" }
    ]
  }
}});
