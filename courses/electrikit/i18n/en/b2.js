/* Boss 2 · Voltopia Traffic Light — English */
Quest.i18n.add("en", { b2: {
  pageTitle: "Boss: Voltopia Traffic Light · Zone 2",
  label: "Zone 2 boss",
  art: { dark: "The Kelp Crossroads, with fish crashing", lit: "The Kelp Crossroads, with a working traffic light" },
  hook: [
    { t: "Cadet! The <b>Kelp Crossroads</b> is a disaster! It's the busiest crossing in Voltopia, and the traffic light is broken.", mood: "oops" },
    "Swordfish zooming left, seahorses bobbing right, a school of sardines going every which way... BONK! BONK! BONK!",
    { t: "This is the <b>Zone 2 boss quest</b>. No step-by-step help: you'll need your switches, your Octopus Arms and your safety oath.", mood: "think" },
    { t: "Build Voltopia a traffic light. The fish are counting on you!", mood: "happy" }
  ],
  brief: {
    label: "Mission briefing", h2: "What the crossroads needs",
    intro: "Here's the list from the traffic engineers. Each goal uses something you've learned in the Coral Crossroads.",
    goals: [
      { icon: "🔴", t: "With the lever <b>up</b>, the <b>red</b> lamp shines: stop!", hint: "Mission 6: a two-way switch sends the electricity down one track or the other." },
      { icon: "🟢", t: "With the lever <b>down</b>, the <b>green</b> lamp shines: go!", hint: "Mission 6: what's on the other track?" },
      { icon: "🚦", t: "Never red and green <b>at the same time</b>. That would be chaos!", hint: "Each lamp should hang on its own exit of the two-way switch." },
      { icon: "🌙", t: "A main switch turns the <b>whole</b> traffic light off at night.", hint: "Mission 3: where must a switch go so that every path goes through it?" },
      { icon: "🚫", t: "No short circuits!", hint: "The Safety Oath: never join + straight to −." }
    ],
    stars: "Start with ⭐⭐⭐. Each hint you use costs one star, but you can never drop below ⭐."
  },
  play: {
    label: "Boss quest",
    goalsTitle: "Traffic light checklist", hint: "💡 Hint (−1 ⭐)",
    intro: { t: "Everything's on the board: battery, main switch, two-way switch, a red lamp and a green lamp. The checklist turns green as you go. Good luck!", mood: "happy" },
    hints: [
      { t: "Start with the main path: battery <b>+</b> → main switch → the <b>middle</b> knob of the two-way switch.", mood: "think" },
      { t: "Now the two tracks: one exit of the two-way switch goes to the red lamp, the other exit goes to the green lamp.", mood: "think" },
      { t: "Finally, bring <b>each</b> lamp back to battery <b>−</b> on its own wire. Then close the main switch and flip the lever!", mood: "think" }
    ],
    both: { t: "Whoa, red and green at the same time! The fish don't know what to do. Each lamp needs its <b>own</b> exit of the two-way switch.", mood: "oops" },
    swapped: { t: "It's working... but the wrong way round! Lever up should mean <b>red</b>. Swap the two tracks.", mood: "think" },
    win: [
      { t: "RED... GREEN... RED... The crossroads is flowing! No more bonks! 🚦", mood: "proud" },
      "You used a two-way switch to choose the lamp, gave each lamp its own path, and put the main switch where every path goes through it. Traffic engineering!"
    ],
    test: "Test it: flip the lever, then open the main switch for night mode!",
    red: "RED", green: "GREEN", main: "MAIN SWITCH", lever: "STOP / GO"
  },
  build: {
    intro: "Now build a real traffic light with your kit, using only the checklist. You can do it!",
    steps: [
      "Colour one bulb red and one green with a felt-tip pen, or hold a red and a green see-through sweet wrapper in front of them.",
      "Lever one way: the red lamp shines.",
      "Lever the other way: the green lamp shines.",
      "Red and green are never on together.",
      "Open the main switch: the whole traffic light goes dark."
    ],
    done: { t: "A real traffic light, built with no instructions! The fish of Voltopia salute you. With their fins.", mood: "proud" }
  },
  draw: {
    h2: "Draw the traffic-light blueprint",
    intro: [
      "Draw your traffic light as a <b>blueprint</b> in secret code: battery, main switch, two-way switch and two lamps.",
      { t: "Mark which lamp is red and which is green, and which way the lever goes for each.", mood: "think" }
    ],
    check: ["🔋 battery", "🌙 main switch", "🔀 two-way switch", "🔴🟢 two lamps, one on each track"],
    nice: { t: "A blueprint the traffic engineers will copy for every crossing in Voltopia!", mood: "proud" },
    file: "traffic-light-blueprint.png"
  },
  badge: {
    h1: "Zone 2 complete!", name: "Coral Crossroads Champion",
    stars: "Your score: {stars}",
    lines: [
      { t: "The Kelp Crossroads is calm again: red, stop; green, go. Even the sardines are queuing nicely!", mood: "proud" },
      "You've conquered the <b>Coral Crossroads</b>: series and parallel, two-way switches, LEDs, alarms and lemon batteries. What a journey!",
      { t: "Next comes the <b>Measuring Trench</b>, where we'll measure electricity with real meters. I'll light the way. See you soon, Champion!", mood: "happy" }
    ]
  }
}});
