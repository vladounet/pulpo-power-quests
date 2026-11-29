/* Mission 9 · Lemon Power — English */
Quest.i18n.add("en", { m09: {
  pageTitle: "Lemon Power · Mission 9",
  art: { dark: "The empty Battery Bank", lit: "The Battery Bank, full of lemon power" },
  hook: [
    { t: "Cadet, emergency! The <b>Battery Bank</b>, where Voltopia keeps its spare batteries, is <b>empty</b>. Not one battery left!", mood: "oops" },
    "All I have is a basket of lemons from the Lemon Lagoon. And some strips of metal from your kit...",
    { t: "Wait. What <i>is</i> a battery, actually? What's inside it that makes electricity?", mood: "think" },
    { t: "I have a wild idea. What if we could make a battery out of <b>fruit</b>?", mood: "wow" }
  ],
  inside: {
    label: "Inside a battery", h2: "Three ingredients",
    intro: "Every battery needs just three ingredients. Flip the cards to meet them!",
    tap: "tap me", flipAll: "Flip all 3 cards", flipped: "{n} of 3 flipped", done: "All flipped! ★",
    allMet: [
      { t: "Two different metals and a juice in between. That's the whole recipe!", mood: "proud" },
      "Your AA battery has the same recipe inside, just packed into a neat metal tube."
    ],
    cards: {
      zinc: { name: "Zinc", nick: "The giver", back: "This grey metal slowly <b>gives away</b> tiny particles called <b>electrons</b>. It becomes the battery's <b>−</b> side." },
      copper: { name: "Copper", nick: "The catcher", back: "This orange metal is where the electrons want to go. It becomes the battery's <b>+</b> side." },
      juice: { name: "Lemon juice", nick: "The go-between", back: "The two metals need a sour liquid between them, called an <b>electrolyte</b>. Lemon juice is perfect: it lets tiny charged bits travel from one metal to the other." }
    }
  },
  lab: {
    label: "The lemon lab", h2: "Build a lemon battery",
    intro: [
      "Welcome to my lemon lab! Each lemon has a copper strip (<b>+</b>) and a zinc strip (<b>−</b>). Add lemons, and choose what to connect.",
      { t: "Mission 1: <b>measure</b> one lemon with the voltmeter. How much push does it give?", mood: "think" }
    ],
    add: "+ Add a lemon", remove: "− Remove", flipLemon: "Tap a lemon to turn it around",
    connect: "Connect to:", meter: "Voltmeter", led: "LED", bulb: "Bulb",
    volts: "{v} volts",
    goals: { measure: "Measure one lemon", led: "Light the LED", bulb: "Try the bulb" },
    one: { t: "About <b>0.9 volts</b> from one lemon! An AA battery gives 1.5 volts. Not bad for a fruit!", mood: "wow" },
    ledGoal: { t: "Mission 2: light the <b>LED</b>. An LED needs about 2 volts of push. How many lemons will you need?", mood: "think" },
    tooWeak: { t: "Not enough push yet: the LED needs about 2 volts. Add another lemon to the Conga Line!", mood: "think" },
    backwards: { t: "One lemon is facing the <b>wrong way</b>! It pushes against its neighbour, and they cancel out. Tap it to turn it around.", mood: "oops" },
    ledOn: { t: "It glows! A faint little glow, but it's <b>lemon electricity</b>! Lemons in a row add up their push, just like batteries.", mood: "wow" },
    bulbGoal: { t: "Mission 3: now try the <b>bulb</b> with all your lemons.", mood: "think" },
    bulbOff: [
      { t: "Nothing. The bulb stays completely dark, even with lots of push!", mood: "oops" },
      { t: "Here's why: lemons can give enough <b>push</b> for an LED, but only a tiny <b>trickle</b> of electricity. A bulb is thirsty: it needs hundreds of times more.", mood: "think" }
    ],
    progress: "Finish the 3 lab missions",
    done: { t: "Three experiments, three discoveries. You're a real battery scientist!", mood: "proud" }
  },
  build: {
    intro: "Let's build a real lemon battery! You need <b>3 or 4 lemons</b>, and the copper and zinc strips from your kit. An adult nearby is a good idea.",
    steps: [
      "Roll each lemon on the table, pressing hard. This breaks the insides and makes them juicier.",
      "Push one <b>copper</b> strip and one <b>zinc</b> strip into each lemon, about two fingers apart. They must not touch!",
      "Measure one lemon: voltmeter <span class=\"red-dot\"></span> red knob to copper, black knob to zinc, on the <b>3 V</b> setting. What does it show?",
      "Make a Conga Line: wire the <b>copper</b> of lemon 1 to the <b>zinc</b> of lemon 2, and so on. Measure again!",
      "Connect the free copper end to the LED's <span class=\"red-dot\"></span> red knob, and the LED's black knob to the free zinc end. Darken the room. Do you see a glow?",
      "When you're done, throw the lemons away. <b>Don't eat them</b>: the metal gets into the juice. Wash your hands."
    ],
    done: { t: "You made electricity from fruit! Alessandro Volta would be proud of you.", mood: "proud" }
  },
  mystery: {
    h2: "The Potato Mystery",
    intro: "Make your <b>prediction</b>!",
    q: "We swap the lemons for <b>potatoes</b>. What happens?",
    opts: { works: "It still works", nothing: "Nothing at all", explode: "The potatoes explode" },
    test: "Think about the three ingredients. Does a potato have a juice inside?",
    answer: "🥔 <b>It still works!</b> A potato is full of juice too, so zinc + copper + potato makes a battery. Apples, oranges and even pickles work. Scientists found that a <b>boiled</b> potato works even better!",
    fact: "⚡ <b>True story:</b> the very first battery was built in 1800 by Alessandro Volta, from a pile of zinc and copper discs with cloth soaked in salt water between them. The <b>volt</b> is named after him... and so is <b>Volt</b>opia!",
    star: "A lemon battery is fun, but you would need thousands of lemons to charge a phone. Every way of making electricity has good sides and bad sides. If you could invent a new kind of battery, what would you make it from, and why?"
  },
  draw: {
    h2: "Draw a fruit-battery poster",
    intro: [
      "Make a poster that explains the fruit battery: the lemons in a row, the copper and zinc strips, the wires and the glowing LED.",
      { t: "Label the <b>+</b> and <b>−</b> sides. Bonus: draw your own fruit or vegetable battery idea!", mood: "think" }
    ],
    check: ["🍋 lemons in a row", "🟧 copper (+)", "⬜ zinc (−)", "🔴 a glowing LED"],
    nice: { t: "What a poster! I'd hang that in the Battery Bank.", mood: "proud" },
    file: "lemon-power.png"
  },
  badge: {
    h1: "The Battery Bank is charged!", name: "Fruit Power Scientist",
    lines: [
      { t: "The Battery Bank is glowing again, and it smells wonderfully of lemons! 🍋", mood: "proud" },
      "Today you learned that a <b>battery</b> is chemistry: two different metals and a juice between them. More cells in a row give more <b>push</b> (volts), but fruit only gives a tiny <b>trickle</b>.",
      { t: "Only the Zone 2 boss is left: Voltopia's busiest crossroads needs a traffic light. See you on the map!", mood: "happy" }
    ]
  }
}});
