/* Mission 13 · Sun Catcher — English */
Quest.i18n.add("en", { m13: {
  pageTitle: "Sun Catcher · Mission 13",
  art: { dark: "The Sun Dome, with flat batteries", lit: "The Sun Dome, with its solar roof sparkling" },
  hook: [
    { t: "Cadet, up here! This is the <b>Sun Dome</b>, on the highest reef in Voltopia. It's so close to the surface that sunlight dances on its roof.", mood: "wow" },
    "The sea-gardeners grow their kelp in here. But every week their batteries run flat, and someone has to swim all the way down for new ones.",
    { t: "Batteries run out. Lemons run out. But the sun shines down here <b>every single day</b>... and nobody is using it!", mood: "think" },
    { t: "What if the roof could <b>catch sunlight</b> and turn it into electricity? Holy calamari, let's try!", mood: "happy" }
  ],
  inside: {
    label: "Inside a solar panel", h2: "How to catch the sun",
    intro: "A <b>solar panel</b> turns light into electricity. No fuel, no lemons, no moving parts! Flip the cards to find out how.",
    tap: "tap me", flipAll: "Flip all 3 cards", flipped: "{n} of 3 flipped", done: "All flipped! ★",
    allMet: [
      { t: "Light in, electricity out. The brighter the light, the bigger the push!", mood: "proud" },
      "And when there's no light at all, the panel gives nothing. Remember that, it will be important!"
    ],
    cards: {
      silicon: { name: "Silicon", nick: "Made from sand", back: "A solar cell is a thin slice of <b>silicon</b>, a material made from ordinary sand. It's the same stuff that's inside computer chips." },
      light: { name: "Light", nick: "The kick", back: "When light hits the silicon, it gives tiny particles called <b>electrons</b> a kick. The cell is built so they can only move one way, and that makes a <b>push</b>." },
      row: { name: "Many cells", nick: "A Conga Line", back: "One cell gives only a small push. So a panel has many cells joined in a row, like batteries in a Conga Line, and their push adds up." }
    }
  },
  play: {
    l1name: "Sun motor", l2name: "Solar LED",
    helpSun: "Tap the sun to change the light: cloudy, full sun or night.",
    motor: "SOLAR MOTOR",
    l1intro: { t: "No battery today! Only a <b>solar panel</b> and a motor. Wire them into a loop, then give the panel some sunshine.", mood: "happy" },
    l2intro: { t: "Now an <b>LED</b>. Careful, it's a one-way door: its <b>+</b> knob must face the panel's <b>+</b>.", mood: "happy" },
    cloudy: { t: "A cloud is in the way, so the motor spins only slowly. Tap the sun to chase the cloud away!", mood: "think" },
    dark: { t: "It's night: no light, no electricity. The panel can't push anything. Tap the sun!", mood: "oops" },
    moreSun: { t: "The loop is right, but the LED needs a bigger push than a cloudy panel can give. More light!", mood: "think" },
    reversed: { t: "The LED is facing the <b>wrong way</b>, so its door is shut. Swap its two wires.", mood: "think" },
    l1win: { t: "Look at it spin! That motor is running on pure sunshine. No battery at all!", mood: "wow" },
    l2win: [
      { t: "It glows! Sunlight in, light out. Holy calamari!", mood: "wow" },
      { t: "Our panel can light an LED and spin a small motor. But a <b>bulb</b> is much thirstier. A small panel makes a bulb glow only weakly, or not at all.", mood: "think" }
    ],
    hint1: { t: "Panel <b>+</b> → one knob of the motor. Other knob of the motor → panel <b>−</b>. Then tap the sun until it's fully out.", mood: "think" },
    hint2: { t: "Panel <b>+</b> → the LED's <span class=\"red-dot\"></span> red knob. LED's black knob → panel <b>−</b>. Then full sun!", mood: "think" }
  },
  build: {
    intro: "Time to catch real sunshine! The <b>solar panel</b> and <b>solar motor</b> are on the EUDAX parts list. Not every box has them, so check yours. A sunny day works best.",
    steps: [
      "Never look straight at the sun, not even for a second. Look at your panel instead!",
      "Wire the solar panel's <span class=\"red-dot\"></span> red knob to one knob of the solar motor, and the black knob to the other.",
      "Take the panel outside or to a sunny window, and point it at the sun. Does the motor spin?",
      "Cover the panel with your hand, then uncover it. Tip it away from the sun. What happens to the motor?",
      "Swap the motor for the LED (red knob to red knob). Bonus: try a bulb. A small panel gives only a little power, so the bulb glows weakly, if at all.",
      "No solar panel? If your box has the <b>light-controlled LED</b>, wire it to two batteries and cover its little light sensor with your hand. It doesn't make electricity, it uses light to <i>control</i> it. Or look for a calculator with a small dark strip above its screen: on many calculators, that's a solar cell!"
    ],
    done: { t: "You caught sunshine and turned it into movement! The sea-gardeners will never need to fetch batteries again.", mood: "proud" }
  },
  mystery: {
    h2: "The Moonlight Mystery",
    intro: "Make your <b>prediction</b>!",
    q: "It's night, and a big, bright <b>full moon</b> is shining. Can our solar panel spin the motor with moonlight?",
    opts: { same: "Yes, just like the sun", slow: "Yes, but slower", nothing: "Practically nothing happens" },
    test: "Think about where moonlight comes from. Does the Moon make its own light?",
    answer: "🚫 <b>Practically nothing!</b> The Moon doesn't make light: moonlight is sunlight bouncing off it. And a full moon is about <b>400,000 times</b> dimmer than the sun. That's far too little to spin a motor.",
    fact: "☀️ <b>True story:</b> sunlight takes about <b>8 minutes</b> to travel from the Sun to Earth. The light that spun your motor left the Sun before you even started this mission!",
    star: "Plants have been catching sunlight with their leaves for hundreds of millions of years, long before people invented solar panels. What else could people learn by copying nature?"
  },
  draw: {
    h2: "Draw Voltopia's solar roof",
    intro: [
      "Design a <b>solar roof</b> for a building in Voltopia, or for your own home! Draw the panels, the sun, and the wires going inside.",
      { t: "What will the sunshine power? A fan, lights, a kelp-watering pump? You decide!", mood: "think" }
    ],
    check: ["☀️ the sun", "🟦 solar panels", "〰️ wires", "🌀 what it powers"],
    nice: { t: "A roof that drinks sunshine! The sea-gardeners love it.", mood: "proud" },
    file: "solar-roof.png"
  },
  badge: {
    h1: "The Sun Dome is shining!", name: "Sun Catcher",
    lines: [
      { t: "The Sun Dome's roof sparkles, the pumps hum, and the kelp is growing like crazy! 🌿", mood: "proud" },
      "Today you learned that a <b>solar panel</b> turns <b>light</b> into electricity. More light gives more push, and no light gives nothing. A small panel is great for LEDs and small motors, but too weak for a thirsty bulb.",
      { t: "Next: the bonus Zone 3 boss, for big detectives! Bring your meters and your best detective brain. See you on the map.", mood: "happy" }
    ]
  }
}});
