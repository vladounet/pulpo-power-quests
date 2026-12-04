/* Mission 18 · Spin Cycle — English */
Quest.i18n.add("en", { m18: {
  pageTitle: "Spin Cycle · Mission 18",
  art: { dark: "The Bubble Laundromat, with its washing machines standing still", lit: "The Bubble Laundromat, with spinning washing machines", sign: "BUBBLE LAUNDROMAT", socks: "8 socks?!" },
  hook: [
    { t: "Cadet, I have a very octopus problem. I have eight arms, so I wear <b>eight socks</b>. And they are all dirty!", mood: "oops" },
    "I took them to the <b>Bubble Laundromat</b>, but the washing machines just sit there. The drums won't turn. No spinning, no bubbles, no clean socks.",
    { t: "Inside every washing machine there's a part that turns electricity into spinning. It's called a <b>motor</b>.", mood: "think" },
    { t: "Let's find out how a motor works. Then we'll make one spin forwards... and backwards!", mood: "wow" }
  ],
  inside: {
    label: "Inside the motor", h2: "How a motor spins",
    aria: "A motor cut open: two magnets, a coil that can spin between them, a battery and a fan",
    intro: [
      "Here's a motor, cut open. On the sides are two magnets, a red <b>north</b> one and a blue <b>south</b> one. In the middle is a <b>coil</b> of wire that can turn.",
      { t: "Connect the battery and watch. Then turn the battery around! Which way does the fan spin?", mood: "think" }
    ],
    coil: "COIL", fan: "FAN",
    connect: "🔌 Connect the battery", disconnect: "✋ Disconnect", flip: "↻ Turn the battery around",
    goals: { f: "Spin one way", b: "Spin the other way" },
    fwd: { t: "It spins! Electricity turns the coil into an electromagnet. The magnets push and pull its ends, so it turns round and round.", mood: "wow" },
    back: { t: "Holy calamari, it spins the <b>other way</b>! The electricity now flows backwards, so the coil's north and south swap, and the magnets push it the other way.", mood: "wow" },
    off: { t: "Battery disconnected: the coil is just a coil again, and the fan slows down and stops.", mood: "happy" },
    flippedOff: { t: "You turned the battery around. Now connect it and see what happens!", mood: "think" },
    progress: "Make it spin both ways",
    done: [
      { t: "A <b>motor</b> turns electricity into spinning. Turn the battery around, and it spins the other way!", mood: "proud" },
      "One more secret: a clever little ring on the coil swaps the electricity every half turn. That's why the pushing never stops, and the coil keeps going round."
    ]
  },
  play: {
    l1name: "Make it spin", l2name: "The other way!", l3name: "The forwards-backwards levers",
    l1intro: { t: "Let's start the washing machine: connect the motor to the battery.", mood: "happy" },
    l1win: { t: "Whirr! It spins! My socks are getting dizzy already.", mood: "wow" },
    l2intro: { t: "The fan is spinning forwards. Now make it spin <b>backwards</b>! Change the wires.", mood: "happy" },
    l2win: { t: "Backwards! You swapped the wires, so the electricity flows through the motor the other way.", mood: "proud" },
    stillForward: { t: "It's still spinning the same way. Try swapping the two wires on the motor!", mood: "think" },
    l3intro: { t: "Swapping wires all day is boring. These two levers are already joined to the battery. Put the motor between them, then flip the levers to make it spin <b>both ways</b>, without touching a wire!", mood: "happy" },
    l3win: { t: "Forwards, stop, backwards, all with levers! That's how a toy car can drive forwards and backwards.", mood: "proud" },
    flipIt: { t: "The motor is connected. Now flip <b>one</b> lever and watch it go!", mood: "think" },
    nowOther: { t: "It spins! Now flip the levers to make it go the <b>other way</b>.", mood: "think" },
    oneWay: { t: "Hmm, it can only spin one way. Each end of the motor must go to the <b>middle knob</b> of a lever.", mood: "think" },
    hint1: { t: "Battery <b>+</b> → motor → battery <b>−</b>. That's all!", mood: "think" },
    hint2: { t: "Tap the two wires to remove them. Then join battery <b>+</b> to the motor's <b>other</b> knob, and battery <b>−</b> to the first one.", mood: "think" },
    hint3: { t: "Join the middle knob of the left lever to one knob of the motor, and the motor's other knob to the middle knob of the right lever. Then flip one lever.", mood: "think" },
    left: "LEFT LEVER", right: "RIGHT LEVER"
  },
  build: {
    intro: "Let's spin the real motor! You need the <b>motor with the fan</b>, 2 batteries in their holders, and 2 wires.",
    steps: [
      "Fan safety first: keep fingers, hair and loose sleeves away from the blades while they spin. Hold the motor down on the table, or it may hop around.",
      "Put 2 batteries in their holders and clip the holders together.",
      "Wire battery <b>+</b> to one knob of the motor, and battery <b>−</b> to the other. Whirr! Which way does the air blow? Feel it with the back of your hand, from the front.",
      "Now swap the two wires at the battery. Feel the air again: has it changed direction?",
      "Try just <b>one</b> battery. Does the fan spin faster or slower?",
      "When you're done, disconnect a wire, wait for the fan to stop, and take the batteries out."
    ],
    done: { t: "Your fan blows, and blows backwards too! The laundromat is spinning again.", mood: "proud" }
  },
  mystery: {
    h2: "The Spin-It-Yourself Mystery",
    intro: "A tricky one! Make your <b>prediction</b>.",
    q: "Pulpo takes the battery away. She connects the motor to the <b>voltmeter</b> instead, and spins the motor's shaft round really fast with her arm. What happens?",
    opts: { nothing: "Nothing at all", glow: "The needle moves", boom: "The motor explodes" },
    test: "Inside the motor, there are magnets and a coil. What if you move the coil yourself, instead of the electricity moving it?",
    answer: "📟 <b>The needle moves!</b> When you spin a motor by hand, its coil moves past the magnets, and that <b>makes</b> a little electricity. A motor spun by hand becomes a <b>generator</b>. That's our next mission!",
    fact: "🧺 <b>True story:</b> many washing machines turn their drum one way, stop, then turn it the other way. Swapping directions helps tumble the clothes and stops them getting tangled up.",
    star: "A motor does the hard work for us: washing, blowing, drilling. If you could put a motor in any object, what would you choose? Would it make life better, or just make us lazier?"
  },
  draw: {
    h2: "Invent a fan",
    intro: [
      "Design a fan nobody has invented yet! A hat with a fan? A fan for a hot snail? A fan that blows bubbles?",
      { t: "Draw the motor, the batteries and the blades. Add an arrow to show which way it spins, and a lever to make it spin backwards!", mood: "think" }
    ],
    check: ["⚙️ the motor", "🔋 the batteries", "🌀 the blades", "↻ an arrow for the spin"],
    nice: { t: "Brilliant invention! I want one for each arm.", mood: "proud" },
    file: "spin-cycle-fan.png"
  },
  badge: {
    h1: "The Bubble Laundromat is spinning!", name: "Motor Mechanic",
    lines: [
      { t: "All eight socks are clean, dry and smell of seaweed flowers. I've never been so fresh! 🧦", mood: "proud" },
      "Today you learned about the <b>motor</b>: a coil becomes an electromagnet, and magnets push and pull it round. Turn the electricity around, and the motor spins the other way.",
      { t: "Next: what if we turn a motor by hand, to <b>make</b> electricity? See you on the map!", mood: "happy" }
    ]
  }
}});
