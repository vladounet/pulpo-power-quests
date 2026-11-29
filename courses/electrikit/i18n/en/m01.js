/* Mission 1 · The Hair-Raising Rod — English */
Quest.i18n.add("en", { m01: {
  pageTitle: "The Hair-Raising Rod · Mission 1",
  art: { wool: "WOOL", paper: "PAPER BITS", rub: "Rub me on the wool!" },
  hook: [
    { t: "Cadet, did you see the storm last night? <b>CRACK!</b> Giant lightning bolts, right over the Weather Station!", mood: "wow" },
    "The lightning knocked out the station's lights. But here's a secret: lightning is just electricity that jumped through the air.",
    { t: "And today, you're going to make your own <i>mini</i> lightning, with nothing but a rod and a piece of wool. No batteries needed!", mood: "happy" }
  ],
  charges: {
    label: "Tiny charges", h2: "What happens when you rub?",
    intro: [
      "Everything is made of teeny-tiny bits with <b>charges</b>: some are <b>+</b> (plus), some are <b>−</b> (minus). Usually there are just as many of each, so they cancel out.",
      { t: "Now rub the rod on the wool. Tap <b>Rub!</b> again and again, and watch the little <b>−</b> charges.", mood: "think" }
    ],
    rub: "Rub! 🧶",
    rubs: "Rubs: {n}",
    done: [
      { t: "Did you see? Rubbing made <b>−</b> charges jump from the wool onto the rod!", mood: "wow" },
      "Now the rod has <b>extra −</b>, and the wool is missing some, so it's <b>+</b>. When things have extra charges like that, we call it <b>static electricity</b>: electricity that sits still instead of flowing round a loop."
    ],
    rod: "rod", wool: "wool"
  },
  rules: {
    label: "The charge rules", h2: "Pull together or push apart?",
    intro: "Charged things push and pull each other without even touching. Look at the two balls: will they <b>pull together</b> or <b>push apart</b>? Make your guess!",
    attract: "🧲 Pull together", repel: "↔️ Push apart",
    round: "Round {n} of {m}",
    feedback: [
      "Opposites attract! <b>−</b> and <b>+</b> pull towards each other.",
      "Two <b>−</b> charges push each other away!",
      "Two <b>+</b> charges push apart too. Same charges always repel."
    ],
    wrong: { t: "Look closely at the signs. Are they the same, or opposite?", mood: "think" },
    done: [
      { t: "You've cracked the charge rules!", mood: "proud" },
      "<b>Opposite</b> charges <b>attract</b> (pull together). <b>Same</b> charges <b>repel</b> (push apart). Now let's use that in my lab!"
    ]
  },
  lab: {
    label: "The static lab", h2: "Pick up the paper with magic",
    intro: [
      "Here's my static lab. <b>Drag the rod</b> back and forth across the wool to charge it up. The more you rub, the stronger it gets!",
      { t: "Then bring it close to the paper bits... and watch. Can you pick up <b>10</b> of them without touching?", mood: "think" }
    ],
    charge: "Charge", picked: "Paper bits picked up: {n} / {m}",
    tip: "Drag the rod over the wool, then near the paper",
    weak: { t: "The rod's not charged enough yet. Rub it on the wool some more!", mood: "think" },
    first: { t: "WHOA! The paper jumped up to the rod! The rod's <b>−</b> charges pull on the paper. Keep going!", mood: "wow" },
    done: [
      { t: "10 paper bits! You're a static wizard! 🪄", mood: "proud" },
      "Here's the clever bit: the paper wasn't charged at all. But the rod's <b>−</b> charges pushed the paper's own <b>−</b> charges to the far side. That left the near side <b>+</b>, and + and − attract!"
    ]
  },
  build: {
    intro: "Now make real mini lightning with your kit! You'll need the <b>black plastic rod</b>, the <b>wool</b> and some paper.",
    steps: [
      "Tear some paper into <b>tiny bits</b>, smaller than your fingernail. Put them on the table.",
      "Make sure the rod and wool are <b>dry</b>. Rub the plastic rod with the wool, about 20 times, fast!",
      "Slowly hold the rod about 2 cm above the paper bits. Do they jump up?",
      "Now try the <b>glass rod</b> rubbed with the <b>silk</b> cloth. Does it work too?",
      "If your kit has an <b>electroscope</b> (a jar with thin metal leaves inside): touch the charged rod to its top and watch the leaves spread apart. They both got the same charge, so they repel!",
      "Bonus: turn on a tap to a very thin trickle and bring the charged rod close. The water bends! 🚰"
    ],
    done: { t: "You made static electricity with your own hands! Did the paper dance?", mood: "proud" }
  },
  mystery: {
    h2: "The Rainy Day Mystery",
    intro: "Here's a mystery that puzzled scientists for a long time. Make your <b>prediction</b>!",
    q: "Static tricks work brilliantly on a cold, dry winter day... but badly on a damp, rainy day. Why?",
    opts: { water: "Tiny water droplets in the air carry the charges away", cold: "The rain makes the rod too cold", clouds: "The clouds steal all the electricity" },
    test: "Clue: the water in the air isn't pure. It carries tiny bits of salt and dust, and that kind of water lets electricity through a little.",
    answer: "💧 <b>The water in the air carries the charges away!</b> On a damp day the air is full of tiny water droplets. Water is a weak conductor, so the extra charges slowly leak off the rod into the air. On a dry day they stay put, so static is much stronger.",
    fact: "⚡ <b>Wild fact:</b> lightning is static electricity on a gigantic scale: charges build up in storm clouds as ice and water bump into each other. A lightning bolt is about <b>five times hotter</b> than the surface of the Sun!",
    star: "Have you ever felt a tiny <i>zap</i> from a door handle, a trampoline or a fluffy jumper? Using today's ideas, what do you think was happening?"
  },
  draw: {
    h2: "Draw a static comic",
    intro: [
      "Draw a comic in 3 boxes: 1. rubbing the rod on the wool, 2. the charges jumping across, 3. the paper flying up to the rod!",
      { t: "Use <b>+</b> and <b>−</b> signs to show where the charges are. That's how real scientists draw it.", mood: "think" }
    ],
    check: ["🧶 rod + wool", "➖ the − charges jumping", "📄 paper jumping up", "⚡ + and − signs"],
    nice: { t: "What a comic! That's exactly what scientists imagine happening.", mood: "proud" },
    file: "static-comic.png"
  },
  badge: {
    h1: "The Weather Station is lit!", name: "Lightning Tamer",
    lines: [
      { t: "The Weather Station is glowing again, and it's ready for the next storm. Thank you, Lightning Tamer!", mood: "proud" },
      "Today you learned that rubbing makes <b>static electricity</b>: <b>−</b> charges jump from one thing to another. <b>Opposite</b> charges attract and <b>same</b> charges repel.",
      { t: "Next mission: we make electricity <b>flow</b> round a loop, and light up the Lighthouse!", mood: "happy" }
    ]
  }
}});
