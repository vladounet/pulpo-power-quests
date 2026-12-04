/* Mission 10 · Pulpo's Push-o-Meter — English */
Quest.i18n.add("en", { m10: {
  pageTitle: "Pulpo's Push-o-Meter · Mission 10",
  art: { dark: "The Splash Tower water slide, all dark", lit: "The Splash Tower, lit up, with kids whooshing down the slide" },
  hook: [
    { t: "Welcome to the <b>Measuring Trench</b>, Cadet! Down here, everything is about one big question: <b>how much</b>?", mood: "wow" },
    "This is the <b>Splash Tower</b>, Voltopia's favourite water slide. Its lights run on batteries, and they're all dark.",
    { t: "The engineers left a note: <i>needs more push</i>. So I pushed the tower with all eight arms. It didn't move one bit!", mood: "oops" },
    { t: "Wait. Maybe they mean the <b>batteries'</b> push. Let's find out how to measure it!", mood: "think" }
  ],
  slide: {
    label: "The secret", h2: "Electricity is like a water slide",
    intro: [
      "Here's my favourite way to picture electricity: a <b>water slide</b>!",
      { t: "The battery is the tower. The taller the tower, the harder the kids whoosh down. Tap <b>Add a battery</b> and watch.", mood: "think" }
    ],
    aria: "A water slide that grows taller with each battery, next to a bulb and a voltmeter",
    add: "+ Add a battery", remove: "− Remove", push: "PUSH",
    count: "{n} × 🔋",
    progress: "Try 1, 2 and 3 batteries",
    n1: "One battery: a little slide. The kids trickle down, and the bulb glows dimly. The meter says <b>1.5</b>.",
    n2: { t: "Two batteries: the slide is twice as tall! More kids zoom down every second, and the bulb shines properly. The meter says <b>3</b>.", mood: "wow" },
    n3: { t: "Three batteries: a giant slide! Whoosh! The bulb is extra bright, and the meter says <b>4.5</b>.", mood: "wow" },
    done: [
      { t: "So a battery gives electricity a <b>push</b>, like the height of a slide. This push is called <b>voltage</b>, and we measure it in <b>volts</b>.", mood: "proud" },
      "One AA battery pushes with 1.5 volts. Put batteries in a Conga Line, and their pushes add up: 1.5, 3, 4.5!",
      { t: "And the gadget that measures the push is a <b>voltmeter</b>. My Push-o-Meter!", mood: "happy" }
    ]
  },
  meet: {
    label: "Meet the voltmeter", h2: "How to use a Push-o-Meter",
    intro: "My Push-o-Meter has a real name: a <b>voltmeter</b>. Flip the cards to learn how to use it!",
    tap: "tap me", flipAll: "Flip all 3 cards", flipped: "{n} of 3 flipped", done: "All flipped! ★",
    allMet: { t: "Plus to plus, the right scale, and always beside. You're ready to measure!", mood: "proud" },
    cards: {
      knobs: { name: "Plus and minus", nick: "Red and black", back: "The voltmeter's <b>+</b> knob goes to the battery's <b>+</b> side. The <b>−</b> knob goes to the <b>−</b> side. Mix them up, and the needle tries to go backwards!" },
      ranges: { name: "Two scales", nick: "3 V and 15 V", icon: "🎚️", back: "Your kit's voltmeter can measure up to <b>3 volts</b>, or up to <b>15 volts</b>. For one or two batteries, use 3. For three batteries, use 15, or the needle bumps into the end!" },
      beside: { name: "Side by side", nick: "The watcher", icon: "👀", back: "A voltmeter doesn't join the loop. It sits <b>beside</b> a part, one wire on each side, and just watches. Like someone at the pool, measuring how tall the slide is." }
    }
  },
  play: {
    help: "The voltmeter's red <b>+</b> knob goes on the battery's <b>+</b> side.",
    l1name: "Measure one battery", l2name: "Light and measure", l3name: "Three batteries",
    l1intro: { t: "Level 1: one battery and the voltmeter. Clip the voltmeter's red <b>+</b> knob to the battery's <b>+</b>, and its black knob to <b>−</b>. How much push?", mood: "happy" },
    l2intro: { t: "Level 2: two batteries! Light the bulb. Then clip the voltmeter <b>beside</b> the bulb, to measure the push it gets.", mood: "happy" },
    l3intro: { t: "Level 3: three batteries in a Conga Line. Light the bulb and measure again. What will the meter say?", mood: "think" },
    l1win: { t: "<b>1.5 volts!</b> That's the push of one AA battery. It's printed on the battery too. Go and check!", mood: "proud" },
    l2win: { t: "<b>3 volts</b>, and the bulb shines nicely. Two batteries, double the push!", mood: "proud" },
    l3win: [
      { t: "<b>4.5 volts!</b> The bulb is blazing, and the needle shot right past the end of the scale!", mood: "wow" },
      "On the real voltmeter, that's when you use the <b>15</b> knob. 1.5, 3, 4.5: each battery adds the same push!"
    ],
    hint1: { t: "Just two wires: battery <b>+</b> to the voltmeter's <span class=\"red-dot\"></span> red knob, and battery <b>−</b> to its black knob.", mood: "think" },
    hint2: { t: "First make a loop: battery <b>+</b> to the bulb, bulb to battery <b>−</b>. Then two more wires, from each side of the bulb to the voltmeter. Red knob on the <b>+</b> side.", mood: "think" },
    hint3: { t: "Same as before: battery, bulb, battery. Then the voltmeter beside the bulb, red knob on the <b>+</b> side.", mood: "think" },
    backwards: { t: "The needle wants to go <b>backwards</b>! The red and black knobs are swapped. Swap the voltmeter's two wires.", mood: "oops" },
    inLoop: { t: "The bulb is dark! The voltmeter is <b>in</b> the loop, and it hardly lets any electricity through. It's a watcher: put it <b>beside</b> the bulb instead.", mood: "think" },
    addMeter: { t: "The bulb glows! Now measure its push: clip the voltmeter beside it.", mood: "happy" }
  },
  build: {
    intro: "Time for the real Push-o-Meter! Find the <b>voltmeter</b>, three <b>battery holders</b>, a bulb and some wires.",
    steps: [
      "Put one AA battery in a holder. On the voltmeter, find the <b>−</b> knob and the knob marked <b>3</b>.",
      "Wire battery <b>+</b> to the <b>3</b> knob, and battery <b>−</b> to the <b>−</b> knob. Read the needle. Is it close to 1.5?",
      "Now make a loop with a bulb, and clip the voltmeter beside the bulb. Write down the volts, and how bright the bulb is.",
      "Clip on a second holder, so two batteries are in a Conga Line. Measure again, and look at the bulb.",
      "Third holder! First move the voltmeter's wire from the <b>3</b> knob to the <b>15</b> knob. Use a <b>3.8 V</b> bulb this time: a 2.5 V bulb might burn out with that much push.",
      "Done? Open the loop and take the batteries out of their holders."
    ],
    done: { t: "You measured real push with a real meter. Electricians do exactly that every day!", mood: "proud" }
  },
  mystery: {
    h2: "The Side-by-Side Mystery",
    intro: "Make your <b>prediction</b>!",
    q: "Pulpo joins two batteries <b>side by side</b>, Octopus Arms style: + to +, and − to −. What does the voltmeter say?",
    opts: { same: "1.5 volts", double: "3 volts", zero: "0 volts" },
    test: "Think of the water slide. Two slides side by side: is either one taller?",
    answer: "🔋 <b>1.5 volts!</b> Two slides side by side are each just as tall as one. Batteries side by side don't push harder, but together they keep going for longer. For more push, batteries must be in a <b>Conga Line</b>, + to −.",
    fact: "⚡ <b>True story:</b> the electric eel, a fish from South American rivers, can make a shock of more than <b>500 volts</b>. That's the push of over 300 AA batteries in a Conga Line! It uses its shocks to hunt, and to defend itself.",
    star: "A voltmeter lets us see something invisible: the push inside a battery. People have invented meters for heat, wind, time and even earthquakes. Is there anything important that no meter could ever measure? Kindness? Curiosity? What do you think?"
  },
  draw: {
    h2: "Draw a push bar chart",
    intro: [
      "Make a bar chart! Draw three bars: one for 1 battery, one for 2, one for 3. Make each bar as tall as its push: 1.5, 3 and 4.5 volts.",
      { t: "Above each bar, draw the bulb: dim, normal, or super bright. Do you see a pattern?", mood: "think" }
    ],
    check: ["📊 three bars", "🔋 1, 2 and 3 batteries", "📏 1.5, 3 and 4.5 volts", "💡 how bright the bulb was"],
    nice: { t: "Taller bar, brighter bulb. That's a real science chart!", mood: "proud" },
    file: "push-o-meter.png"
  },
  badge: {
    h1: "The Splash Tower is on!", name: "Push-o-Meter Pro",
    lines: [
      { t: "The Splash Tower is shining, and the kids are whooshing down the slide again!", mood: "proud" },
      "Today you learned that a battery's push is called <b>voltage</b>. We measure it in <b>volts</b>, with a <b>voltmeter</b>. Batteries in a Conga Line add up their push: 1.5, 3, 4.5.",
      { t: "Next: the push makes electricity <b>flow</b>. But how much flows? I've got a flow counter to show you. See you on the map!", mood: "happy" }
    ]
  }
}});
