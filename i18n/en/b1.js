/* Boss 1 · The Lighthouse — English */
Quest.i18n.add("en", { b1: {
  pageTitle: "Boss: The Lighthouse · Zone 1",
  label: "Zone 1 boss",
  hook: [
    { t: "Cadet... I have bad news. A <b>giant wave</b> crashed into the Lighthouse last night!", mood: "oops" },
    "It ripped out the wiring, AND broke the cable by the door. A piece of it is just... gone.",
    { t: "This is a <b>boss quest</b>. No step-by-step help this time. You'll need <i>everything</i> you learned in the Spark Shallows.", mood: "think" },
    "But I believe in you. All eight of my arms believe in you!"
  ],
  brief: {
    label: "Mission briefing", h2: "What the Lighthouse needs",
    intro: "Here's the engineers' list. Read it carefully: each goal uses something you've already learned.",
    goals: [
      { icon: "🔗", t: "Fix the broken door cable: pick an object to put in the test clips.", hint: "Mission 4: which objects let electricity through?" },
      { icon: "💡", t: "Both lamps shine <b>brightly</b>.", hint: "Mission 5: which way of connecting keeps bulbs bright?" },
      { icon: "🛟", t: "If one lamp breaks, the other <b>stays on</b>. Ships must always see a light!", hint: "Mission 5: Conga Line or Octopus Arms?" },
      { icon: "🎚️", t: "One switch turns <b>everything</b> off.", hint: "Mission 3: where must the switch go so that every path goes through it?" },
      { icon: "🚫", t: "No short circuits!", hint: "The Safety Oath: never join + straight to −." }
    ],
    stars: "Start with ⭐⭐⭐. Each hint you use costs one star, but you can never drop below ⭐."
  },
  play: {
    label: "Boss quest", tray: "Door-cable objects",
    goalsTitle: "Lighthouse checklist", hint: "💡 Hint (−1 ⭐)",
    intro: { t: "Everything is on the board. Pick an object for the clips, then wire it all up. The checklist turns green as you go. Good luck!", mood: "happy" },
    hints: [
      { t: "Start with the cable: put a <b>metal</b> object in the test clips. The battery's electricity has to go through it first.", mood: "think" },
      { t: "Make a main path: <b>+</b> → test clips → switch. Every bit of electricity must go through this path before it reaches the lamps.", mood: "think" },
      { t: "Now Octopus Arms: from the switch, give <b>each lamp its own wire</b>, and bring each lamp back to <b>−</b> on its own wire.", mood: "think" }
    ],
    weak: { t: "Hmm, the lamps are only glowing faintly. Is the object in the clips a <i>strong</i> conductor? Remember the sneaky one from Mission 4...", mood: "think" },
    blocked: { t: "No light at all with that object in the clips. Is it a conductor or an insulator?", mood: "think" },
    win: [
      { t: "ALL GOALS GREEN! The Lighthouse is blazing! 🗼✨", mood: "proud" },
      "You fixed the cable with a conductor, wired the lamps as Octopus Arms, and put the switch on the main path. That's real engineering!"
    ],
    test: "Test it: unscrew a lamp and flip the switch!",
    objects: { coin: "coin", key: "key", graphite: "pencil tip", duck: "rubber duck", sock: "sock" }
  },
  build: {
    intro: "Ready for the ultimate challenge? Build the Lighthouse circuit with your real kit, using only the checklist. No steps!",
    steps: [
      "Two battery holders clipped together give enough push for two lamps.",
      "A metal object (a coin or key) bridges the gap between two wire ends: that's your door cable.",
      "Both lamps shine brightly.",
      "Unscrew one lamp: the other stays on.",
      "Open the switch: everything goes dark."
    ],
    done: { t: "You built the boss circuit for real. I'm speechless... and I've got eight arms to wave with!", mood: "proud" }
  },
  draw: {
    h2: "Draw the Lighthouse blueprint",
    intro: [
      "The engineers want a copy for the Library. Draw your Lighthouse circuit as a <b>blueprint</b>, in secret code!",
      { t: "Battery, test clips, switch, two lamps... and show which paths are the Octopus Arms.", mood: "think" }
    ],
    check: ["🔋 battery", "🔗 the door cable (test clips)", "🎚️ switch on the main path", "💡💡 two lamps, each on its own arm"],
    nice: { t: "A blueprint fit for the Library! The engineers are framing it.", mood: "proud" },
    file: "lighthouse-blueprint.png"
  },
  badge: {
    h1: "Zone 1 complete!", name: "Spark Shallows Champion",
    stars: "Your score: {stars}",
    lines: [
      { t: "The Lighthouse is shining over all of Voltopia. Ships, fish, even sleepy sea turtles can find their way home. YOU did that!", mood: "proud" },
      "You've conquered the <b>Spark Shallows</b>: static electricity, closed loops, circuit symbols, conductors and insulators, series and parallel. That's a lot of science!",
      { t: "Next stop: the <b>Coral Crossroads</b>, with staircase switches, one-way doors and lemon batteries. See you on the map, Champion!", mood: "happy" }
    ]
  }
}});
