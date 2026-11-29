/* Mission 7 · The One-Way Door — English */
Quest.i18n.add("en", { m07: {
  pageTitle: "The One-Way Door · Mission 7",
  art: { dark: "The Jellyfish Gate, all dark", lit: "The Jellyfish Gate, glowing" },
  hook: [
    { t: "Cadet! The <b>Jellyfish Gate</b> is the door to Voltopia's night market. Its sign is made of tiny, super-bright lights called <b>LEDs</b>.", mood: "wow" },
    "I connected one to a battery, just like a bulb... and nothing. Not a flicker!",
    { t: "So I turned it around, and <b>poof</b>, it lit up! Same LED, same battery, same wires. Holy calamari, what is going on?", mood: "think" },
    { t: "I think this little light has a secret. Let's crack it together!", mood: "happy" }
  ],
  door: {
    label: "The secret", h2: "A door that only opens one way",
    intro: [
      "Here's an LED, joined to a battery. It's dark. Tap the button to <b>turn the LED around</b>.",
      { t: "Turn it back again too. Watch closely!", mood: "think" }
    ],
    flip: "↻ Turn the LED around",
    lit: { t: "It shines! Now the long leg, the <b>+</b> side, faces the battery's <b>+</b>.", mood: "wow" },
    dark: { t: "Dark again! The other way round, the electricity can't get through.", mood: "oops" },
    progress: "Turn the LED around twice",
    done: [
      { t: "You cracked it! An LED is a <b>one-way door</b> for electricity.", mood: "proud" },
      "Scientists call a one-way door a <b>diode</b>. LED stands for <b>L</b>ight <b>E</b>mitting <b>D</b>iode: a one-way door that makes light.",
      { t: "So an LED has a right way round. Its longer leg is the <b>+</b> side. It must face the battery's <b>+</b>.", mood: "think" }
    ]
  },
  meet: {
    label: "Bulb vs LED", h2: "Two kinds of light",
    intro: "Bulbs and LEDs both make light, but in very different ways. Tap each card to find out how!",
    tap: "tap me", flipAll: "Flip all 3 cards", flipped: "{n} of 3 flipped", done: "All flipped! ★",
    allMet: { t: "Now you know why the whole world is switching to LEDs!", mood: "proud" },
    cards: {
      bulb: { name: "Bulb", nick: "The hot one", back: "Inside, a super-thin wire gets so <b>hot</b> that it glows. Most of the electricity turns into heat, not light. Careful, bulbs can burn your fingers!" },
      led: { name: "LED", nick: "The cool one", back: "Inside is a tiny chip, about the size of a grain of sand. Electricity makes it glow <b>without getting hot</b>. Each LED makes one colour: red, green, blue…" },
      legs: { name: "LED legs", nick: "Long + / short −", back: "An LED has two legs. The <b>long leg</b> is <b>+</b>, the short leg is <b>−</b>. In your kit's LED module, the long leg goes to the <span class=\"red-dot\"></span> red knob." }
    }
  },
  play: {
    l1name: "Light the LED", l2name: "Two LEDs, two colours",
    l1intro: { t: "Build a loop: battery, switch and LED. Remember the one-way door: the LED's <b>+</b> knob must face the battery's <b>+</b>.", mood: "happy" },
    l2intro: { t: "Light up the gate sign: make the <b>red</b> LED and the <b>green</b> LED shine at the same time!", mood: "happy" },
    l1win: { t: "It glows! And you got the direction right. You're thinking like an engineer!", mood: "proud" },
    l2win: { t: "Red and green, side by side, each with its own path. Very fancy!", mood: "proud" },
    reversed: { t: "The loop is closed, but an LED is facing the <b>wrong way</b>, so its door is shut. Swap its two wires.", mood: "think" },
    conga: { t: "Hmm, both LEDs stay dark. Two LEDs in a <b>Conga Line</b> need more push than one battery has. Give each one its own arms!", mood: "think" },
    hint1: { t: "Battery <b>+</b> → switch → the LED's <span class=\"red-dot\"></span> red <b>+</b> knob. LED's black knob → battery <b>−</b>. Then close the switch.", mood: "think" },
    hint2: { t: "Octopus Arms! Each LED gets its own two wires: its <b>+</b> knob to battery <b>+</b>, its <b>−</b> knob to battery <b>−</b>.", mood: "think" },
    red: "RED LED", green: "GREEN LED"
  },
  build: {
    intro: "Find the <b>LED module</b> in your kit. It has a tiny resistor built in that protects the LED. Never join a bare LED straight to batteries: it can burn out!",
    steps: [
      "Clip <b>two battery holders</b> together and put an AA battery in each. LEDs need a bit more push than one battery gives.",
      "Wire battery <b>+</b> to the switch, and the switch to the LED module's <span class=\"red-dot\"></span> red knob (the long leg).",
      "Wire the LED's black knob to battery <b>−</b>.",
      "Close the switch. Does it glow? If not, check that the red knob really goes to <b>+</b>.",
      "Now swap the two wires on the LED. What happens? Swap them back.",
      "Bonus: put a bulb in the loop too, after the LED. Is the bulb as bright as usual?"
    ],
    done: { t: "You tamed the one-way door! Most lights in the world are LEDs now, and you know their secret.", mood: "proud" }
  },
  mystery: {
    h2: "The Energy Mystery",
    intro: "Make your <b>prediction</b>!",
    q: "A bulb and an LED give out <b>the same amount of light</b>. Which one uses less electricity?",
    opts: { bulb: "The bulb", led: "The LED", same: "They use the same" },
    test: "Remember the cards: what does a bulb make a lot of, apart from light?",
    answer: "💡 <b>The LED!</b> A bulb turns most of its electricity into <b>heat</b>. An LED turns much more of it into light, so it needs about <b>four times less</b> electricity for the same glow.",
    fact: "🌍 <b>True story:</b> because of this, many countries stopped selling old-style bulbs. Switching to LEDs saves a huge amount of electricity all over the world, every single night.",
    star: "A diode only lets things through one way. Can you think of other one-way doors? Here are three to get you started: a cat flap, a turnstile... and the little valves in your own heart, which keep your blood flowing the right way!"
  },
  draw: {
    h2: "Draw the one-way door",
    intro: [
      "Make a comic about the LED's one-way door: electricity arriving the right way and getting in, and arriving the wrong way and getting stuck.",
      { t: "Bonus: draw the LED symbol: a triangle pointing at a line, with two little arrows for the light.", mood: "think" }
    ],
    check: ["🚪 the one-way door", "➡️ the right way: it glows", "⛔ the wrong way: dark", "🔺 the LED symbol"],
    nice: { t: "Ha! That's a comic I'd read twice. Great work!", mood: "proud" },
    file: "one-way-door.png"
  },
  badge: {
    h1: "The Jellyfish Gate glows!", name: "LED Ace",
    lines: [
      { t: "The night market is open, and the jellyfish are glowing along with your LEDs! 🪼", mood: "proud" },
      "Today you learned that an <b>LED</b> is a <b>diode</b>, a one-way door for electricity: the long leg, <b>+</b>, must face the battery's <b>+</b>. And LEDs make light using much less electricity than bulbs.",
      { t: "Next: Pinchy the crab has been stealing my treasure. Time to build an alarm! See you on the map.", mood: "happy" }
    ]
  }
}});
