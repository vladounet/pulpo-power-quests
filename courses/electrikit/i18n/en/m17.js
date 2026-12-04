/* Mission 17 · Ding-Dong Doorbell — English */
Quest.i18n.add("en", { m17: {
  pageTitle: "Ding-Dong Doorbell · Mission 17",
  art: { dark: "Professor Puffer's house, with a visitor knocking", lit: "Professor Puffer's house, with a ringing doorbell", knock: "knock… knock…" },
  hook: [
    { t: "Cadet, meet <b>Professor Puffer</b>. He reads books all day long, with his nose so deep in the pages that he hears nothing at all.", mood: "happy" },
    "His friends knock on his door. Knock, knock... Nothing. They knock harder. KNOCK, KNOCK! Still nothing. One friend has been waiting since Tuesday!",
    { t: "He needs a <b>doorbell</b>. A loud one. With a real metal bell that goes DING-DING-DING!", mood: "wow" },
    { t: "But how can electricity <i>hit</i> a bell? Electricity has no arms! I have eight, but I can't stand at his door all day. Let's look inside a bell.", mood: "think" }
  ],
  inside: {
    label: "Inside the bell", h2: "The bell that switches itself off",
    aria: "An electric bell, cut open: battery, button, electromagnet, iron arm with a hammer, spring, contact screw and gong",
    intro: [
      "Here is an electric bell, cut open so we can see its secrets. There's a <b>coil</b> of wire, an iron <b>arm</b> with a hammer, a spring, and a little <b>contact screw</b>.",
      { t: "Tap the button, then keep tapping <b>Next step</b>. Watch the arm and the yellow wires very closely!", mood: "think" }
    ],
    button: "BUTTON", magnet: "COIL", spring: "SPRING", screw: "CONTACT SCREW", arm: "IRON ARM",
    press: "👆 Press the button", next: "Next step ▸", fast: "⚡ Run it fast!",
    stepOf: "Step {n} of {m}",
    s1: { t: "Step 1: the button closes the loop. Electricity flows through the coil, and the coil becomes an <b>electromagnet</b>: a magnet you can switch on and off with electricity.", mood: "wow" },
    s2: { t: "Step 2: the electromagnet pulls the iron arm towards it. The hammer swings and hits the bell. DING!", mood: "wow" },
    s3: { t: "Step 3: but look at the contact screw! The arm has moved away from it. There's a gap, so the loop is <b>broken</b>. The electromagnet switches off.", mood: "think" },
    s4: { t: "Step 4: nothing pulls the arm any more, so the spring pulls it back. It touches the screw again, the loop closes, the electromagnet switches on... and it starts all over again!", mood: "wow" },
    progress: "Tap through all 4 steps",
    progress2: "Now run it fast!",
    running: { t: "Holy calamari, listen to it go!", mood: "wow" },
    done: [
      { t: "That's the BRRRRING sound: pull, ding, break, spring back, many times every second, all by itself!", mood: "proud" },
      "The clever part is the <b>contact screw</b>. Every time the hammer hits the bell, the arm switches its own electricity off. So it can't get stuck."
    ]
  },
  play: {
    l1name: "Ring the bell", l2name: "Two doors, one bell",
    helpButton: "Tap the button to press it. It springs back up by itself.",
    button: "BUTTON", front: "FRONT DOOR", back: "BACK DOOR",
    l1intro: { t: "Build a doorbell: battery, button and bell, all in one loop. Then press the button!", mood: "happy" },
    l1win: { t: "DING-DING-DING! Ow, my ears are ringing too! It works!", mood: "wow" },
    l2intro: { t: "Professor Puffer's house has <b>two</b> doors, but only one bell. Wire it so that <b>either</b> button rings the bell. Then press one!", mood: "happy" },
    l2win: { t: "Front door: DING! Back door: DING! Each button has its own path to the bell, like octopus arms. Nobody waits until Tuesday again!", mood: "proud" },
    pressIt: { t: "The loop looks ready. Now tap the button to press it!", mood: "think" },
    onlyFront: { t: "The front button rings the bell. But try the back one: nothing! The back door button needs its own path too.", mood: "think" },
    onlyBack: { t: "The back button rings the bell. But try the front one: nothing! The front door button needs its own path too.", mood: "think" },
    always: { t: "The bell rings without anyone pressing a button! The electricity found a way around the buttons. Every path to the bell must go through a button.", mood: "oops" },
    hint1: { t: "Battery <b>+</b> → button → bell → battery <b>−</b>. Then tap the button.", mood: "think" },
    hint2: { t: "Put the two buttons side by side, like octopus arms: battery <b>+</b> to the left knob of <b>both</b> buttons, the right knob of <b>both</b> buttons to the bell, and the bell to battery <b>−</b>.", mood: "think" }
  },
  build: {
    intro: "Let's ring the real bell! You need the <b>electric bell</b> module, a switch, 2 batteries in their holders and 3 wires.",
    steps: [
      "Put 2 batteries in their holders and clip the holders together.",
      "Build the loop: battery <b>+</b> → switch → bell → battery <b>−</b>.",
      "Your switch is the doorbell button: push the handle down to ring, then lift it up again. Don't leave it ringing for long: it's loud, and it uses up the batteries.",
      "Look closely at the bell while it rings. Can you see the arm shaking, and the tiny gap opening and closing at the contact screw?",
      "Only a single click, no ringing? Ask an adult to turn the little contact screw a tiny bit, until the arm just touches it.",
      "If your kit has the <b>solenoid</b> module (a coil with an iron rod inside), wire it in place of the bell. Close the switch: the electromagnet pulls the rod in with a clack!",
      "When you're done, open the switch and take the batteries out."
    ],
    done: { t: "A real doorbell, built by you! Professor Puffer will never miss a visitor again.", mood: "proud" }
  },
  mystery: {
    h2: "The Backwards Battery",
    intro: "Make your <b>prediction</b>!",
    q: "Pulpo takes the batteries out and puts them back in <b>the other way round</b>. Now the electricity flows backwards through the coil. Does the bell still ring?",
    opts: { rings: "Yes, it still rings", silent: "No, it stays silent", backwards: "It rings backwards" },
    test: "Think about what the electromagnet pulls. Does a magnet pull iron with its north end, its south end, or both?",
    answer: "🔔 <b>It still rings!</b> With the electricity flowing backwards, the electromagnet's north and south ends swap places. But a magnet pulls iron with <b>either</b> end, so the arm is pulled just the same. Pull, ding, break, spring back!",
    fact: "🔔 <b>True story:</b> the first electromagnet was made in the 1820s. A few years later, inventors added a hammer and a bell, and made the kind of electric bell that rang in schools, shops and fire stations for over a hundred years.",
    star: "The bell works because it keeps switching itself off. Stopping is part of how it works! Do <i>you</i> work better when you take little breaks? When is stopping for a moment a good idea?"
  },
  draw: {
    h2: "Draw the bell, step by step",
    intro: [
      "Draw a comic of the electric bell in <b>4 boxes</b>: press the button, the magnet pulls the hammer, the loop breaks, the spring pulls it back.",
      { t: "Use arrows to show which way the arm moves. And a big DING in box 2!", mood: "think" }
    ],
    check: ["👆 the button", "🧲 the electromagnet", "🔨 the hammer and the bell", "🌀 the spring", "➡️ arrows"],
    nice: { t: "A bell comic! You could teach this to a whole class.", mood: "proud" },
    file: "ding-dong-doorbell.png"
  },
  badge: {
    h1: "Professor Puffer heard the bell!", name: "Bell Builder",
    lines: [
      { t: "DING-DING-DING! Professor Puffer opened the door so fast that he puffed up with surprise. His friend from Tuesday finally got a cup of tea. 🐡", mood: "proud" },
      "Today you learned how an electric bell works: an <b>electromagnet</b> pulls the hammer, the moving arm breaks the loop, and the spring pulls it back, over and over again.",
      { t: "Next: we make an electromagnet spin round and round. Get ready for a whirlwind! See you on the map.", mood: "happy" }
    ]
  }
}});
