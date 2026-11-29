/* Mission 6 · The Staircase Riddle — English */
Quest.i18n.add("en", { m06: {
  pageTitle: "The Staircase Riddle · Mission 6",
  art: { dark: "The Shell Tower stairs in the dark", lit: "The Shell Tower stairs, lit up" },
  hook: [
    { t: "Cadet, meet <b>Grandpa Turtle</b>. He lives at the very top of the <b>Shell Tower</b>, up a long, twisty staircase.", mood: "happy" },
    "Every night he switches on the stair lamp at the bottom and climbs up, step... by step... by step.",
    { t: "But when he gets to the top, the switch is all the way down at the bottom! So the lamp stays on <b>all night</b>, or he climbs back down in the dark. Bonk!", mood: "oops" },
    { t: "Here's the riddle: <b>one lamp, two switches</b>. Either switch must turn the lamp on <i>or</i> off. Can a circuit do that?", mood: "think" }
  ],
  junction: {
    label: "A new switch", h2: "Meet the two-way switch",
    intro: [
      "This is a <b>two-way switch</b>. It doesn't just open and close. It has <b>three</b> knobs: one in the middle, and two exits.",
      { t: "It's like a railway junction: the lever sends the electricity down track <b>A</b> or track <b>B</b>. Tap the lever and watch!", mood: "think" }
    ],
    progress: "Flip the lever both ways",
    up: { t: "Lever up: the electricity takes the <b>top</b> track, so the top lamp shines.", mood: "wow" },
    down: { t: "Lever down: now it takes the <b>bottom</b> track! Same switch, a different path.", mood: "wow" },
    done: [
      { t: "A two-way switch never stops the electricity. It just <b>chooses the path</b>.", mood: "proud" },
      { t: "Now imagine <b>two</b> two-way switches, one at the bottom of the stairs and one at the top, joined by two tracks... Hmm! Let's try it.", mood: "think" }
    ],
    labelA: "TRACK A", labelB: "TRACK B"
  },
  play: {
    l1name: "Finish the staircase", l2name: "Build it from scratch",
    l1intro: { t: "The bottom switch is joined to the battery and the top switch to the lamp. Your job: lay the <b>two tracks</b> between the switches.", mood: "happy" },
    l2intro: { t: "Now the whole staircase, from nothing! Battery, two two-way switches and a lamp. Then test: each switch must turn the lamp on <i>and</i> off.", mood: "happy" },
    l1win: { t: "It works! Flip the bottom switch: the light changes. Flip the top one: it changes again! Grandpa Turtle can switch it from anywhere.", mood: "proud" },
    l2win: { t: "A real staircase circuit, built by you! That's exactly how the stairs in your home are wired.", mood: "proud" },
    onlyBottom: { t: "Only the <b>bottom</b> switch changes the lamp. The top one does nothing yet. Both tracks must go between the two switches.", mood: "think" },
    onlyTop: { t: "Only the <b>top</b> switch changes the lamp. The bottom one does nothing yet. Both tracks must go between the two switches.", mood: "think" },
    always: { t: "Hmm, the lamp won't switch off at all! Electricity is skipping the switches. Join the middle knob of each switch to the outside of the loop, and the two side knobs to each other.", mood: "think" },
    hint1: { t: "Two wires: the top exit of one switch to the top exit of the other, and the bottom exit to the bottom exit.", mood: "think" },
    hint2: { t: "Battery <b>+</b> → middle knob of switch 1. Its two exits → the two exits of switch 2. Middle knob of switch 2 → lamp → battery <b>−</b>.", mood: "think" },
    bottom: "BOTTOM", top: "TOP"
  },
  build: {
    intro: "Your kit has <b>one</b> two-way switch. No problem: we'll make the second one by hand, with two paper clips and a wire!",
    steps: [
      "Put a battery in a holder, and screw a bulb into a socket.",
      "Find the <b>two-way switch</b> (the one with three knobs). That's your bottom switch. Wire battery <b>+</b> to its middle knob.",
      "Hand-made top switch: push <b>two metal paper clips</b> through a piece of cardboard, a finger apart. Call them A and B.",
      "Wire the two exits of the two-way switch to paper clip A and paper clip B.",
      "Wire one knob of the bulb to battery <b>−</b>. Clip one more wire to the bulb's other knob: its free metal end is the lever of your top switch.",
      "Touch the free end to paper clip A, then to B. Flip the real switch too. Can you turn the light on and off from both ends?"
    ],
    done: { t: "Two switches, one light! Grandpa Turtle will never climb in the dark again.", mood: "proud" }
  },
  mystery: {
    h2: "The Long Corridor",
    intro: "A tricky one! Make your <b>prediction</b>.",
    q: "A long corridor has a switch at each end <b>and one in the middle</b>. Can all three switches control the same lamp?",
    opts: { yes: "Yes, it's possible", no: "No, two is the limit", magic: "Only with magic" },
    test: "Think about the two tracks between the switches. What if a switch in the middle could swap them over?",
    answer: "✅ <b>Yes!</b> The middle one is a special <b>crossover switch</b>. It has four knobs and <b>swaps the two tracks</b>, so flipping it always changes the lamp. Add as many as you like!",
    fact: "🏨 <b>True story:</b> long hotel corridors and big staircases often have three, four or even more switches for the same lights: two two-way switches at the ends and crossover switches in between.",
    star: "Each switch in a staircase circuit is equally powerful. None of them is \"the boss\". Can you think of a game or a team where everyone has the same power? Is that a good idea?"
  },
  draw: {
    h2: "Draw your staircase",
    intro: [
      "Draw the stairs in <b>your</b> home (or a dream tower!), with a lamp, a switch at the bottom and a switch at the top.",
      { t: "Then draw the wires: the two tracks between the switches. Use the two-way switch symbol if you like!", mood: "think" }
    ],
    check: ["🪜 stairs", "💡 one lamp", "🔀 two two-way switches", "〰️ the two tracks"],
    nice: { t: "Wonderful! An electrician could follow that drawing.", mood: "proud" },
    file: "staircase-riddle.png"
  },
  badge: {
    h1: "The Shell Tower is lit!", name: "Stair Master",
    lines: [
      { t: "Grandpa Turtle switched the lamp off from the top, and he says thank you, very... very... slowly. 🐢", mood: "proud" },
      "Today you learned about the <b>two-way switch</b>: it chooses between two paths. Two of them, joined by two tracks, make a <b>staircase circuit</b>.",
      { t: "Next stop: a door that only opens one way. Spooky! See you on the map.", mood: "happy" }
    ]
  }
}});
