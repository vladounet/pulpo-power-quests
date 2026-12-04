/* Final Boss · Re-light Voltopia — English */
Quest.i18n.add("en", { b4: {
  pageTitle: "Final Boss: Re-light Voltopia · Zone 4",
  label: "Final boss",
  art: { dark: "Voltopia at night: the city flickers, and Abyss Harbour is still dark under a storm cloud", lit: "All of Voltopia shining, with fireworks" },
  hook: [
    { t: "Cadet... look at Voltopia. The lighthouse, the crossroads, the treasure chest: every light you switched on is glowing again!", mood: "wow" },
    { t: "But one district is still pitch black: <b>Abyss Harbour</b>, at the very bottom of the Magnet Abyss. And the storm is coming back tonight!", mood: "oops" },
    "See how the city flickers? If the harbour stays dark, the storm could knock out <b>everything</b> again. Every building you lit is on the line.",
    { t: "This is the <b>final boss</b>. No step-by-step help. You'll need it all: loops, switches, Octopus Arms, LEDs, magnets and motors.", mood: "think" },
    { t: "Today you're not just a cadet. You're an <b>inventor</b>: someone who builds a machine nobody has built before. Ready?", mood: "happy" }
  ],
  toolbox: {
    label: "Your toolbox", h2: "Everything you've learned",
    intro: "Before the big build, let's open your toolbox. Each card is one zone of Voltopia. Tap them all to remember what you can do!",
    tap: "tap to open",
    flipped: "Zones remembered: {n} / 4",
    done: "Toolbox full! 🧰",
    allMet: { t: "Holy calamari, look at all that! Eight arms, and I still couldn't carry everything you know.", mood: "proud" },
    cards: {
      z1: { icon: "⚡", name: "Spark Shallows", nick: "Zone 1",
            back: "Rubbed rods carry <b>static</b> charges. Electricity only flows round a <b>closed loop</b>. Circuit <b>symbols</b> are our secret code. <b>Conductors</b> let electricity through; <b>insulators</b> block it." },
      z2: { icon: "🪸", name: "Coral Crossroads", nick: "Zone 2",
            back: "A conga line shares the push; <b>Octopus Arms</b> give every part its own path. A two-way switch picks a track. An LED is a one-way door. A magnet switch guards treasure. Even lemons can be batteries!" },
      z3: { icon: "📏", name: "Measuring Trench", nick: "Zone 3",
            back: "A <b>voltmeter</b> measures the push, an <b>ammeter</b> measures the flow. A dimmer makes the water slide narrower, so less flows. A <b>solar panel</b> turns light into electricity." },
      z4: { icon: "🧲", name: "Magnet Abyss", nick: "Zone 4",
            back: "Magnets have a north and a south pole. Electricity in a coil makes a magnet: that's how bells and motors work. Swap the wires and a motor spins the other way. Turn a motor by hand, and it makes electricity!" }
    }
  },
  brief: {
    label: "Mission briefing", h2: "What Abyss Harbour needs",
    intro: "Here's the harbour master's wish list. Every goal uses something from your toolbox. You choose how to wire it!",
    goals: [
      { icon: "💡", t: "The <b>harbour lamp</b> shines at full brightness.", hint: "Conga Line vs Octopus Arms: in a conga line the lamp has to share the push, so it's dim." },
      { icon: "🌀", t: "The <b>fan</b> spins the right way, to blow the storm's mud clouds out of the harbour.", hint: "Spin Cycle: a motor turns the other way when the electricity goes through it the other way." },
      { icon: "🔴", t: "The <b>LED sign</b> glows, so ships can find the harbour.", hint: "The One-Way Door: the LED's <b>+</b> side must point towards battery <b>+</b>." },
      { icon: "🚨", t: "The <b>night alarm</b> buzzes only when the gate opens and its magnet reaches the gate sensor.", hint: "Treasure Chest Alarm: the magnet switch and the buzzer belong on the same path." },
      { icon: "🌙", t: "<b>One</b> main switch turns the whole harbour off.", hint: "Voltopia Traffic Light: put the main switch where every path goes through it." },
      { icon: "🚫", t: "No short circuits!", hint: "The Safety Oath: never join + straight to −." }
    ],
    stars: "Start with ⭐⭐⭐. Each hint you use costs one star, but you can never drop below ⭐."
  },
  play: {
    label: "Final boss",
    goalsTitle: "Harbour checklist", hint: "💡 Hint (−1 ⭐)",
    intro: { t: "Here's the harbour: a battery, a main switch, a gate sensor, an alarm, a lamp, a fan and an LED sign. The checklist turns green as you go. Over to you, inventor!", mood: "happy" },
    helpMagnet: "Tap the magnet to open or close the gate.",
    hints: [
      { t: "Start with the main path: battery <b>+</b> → main switch. Everything else hangs off the <b>other</b> knob of the main switch.", mood: "think" },
      { t: "Octopus Arms! Give the lamp, the fan and the LED sign <b>each</b> their own wire from the main switch, and their own wire back to battery <b>−</b>. Red knobs towards the main switch.", mood: "think" },
      { t: "The alarm is one more arm: main switch → gate sensor → alarm → battery <b>−</b>. Then close the main switch!", mood: "think" }
    ],
    closeit: { t: "Everything is wired... but the harbour is still asleep! Tap the <b>main switch</b> to close it.", mood: "think" },
    noMain: { t: "Something works even with the main switch open! At night, the harbour must go <b>completely</b> dark. Every path needs to go through the main switch.", mood: "think" },
    backwards: { t: "The fan is spinning backwards! It's sucking the mud clouds <b>into</b> the harbour. Bleurgh! Swap the fan's two wires.", mood: "oops" },
    ledBack: { t: "The LED sign stays dark: its one-way door is facing the wrong way. Turn its wires round!", mood: "think" },
    dim: { t: "The lamp glows, but only dimly, like a sleepy glow-worm. Is it sharing the push in a conga line? Give it its <b>own</b> arm.", mood: "think" },
    alarmAlways: { t: "BZZZ! The alarm is ringing, and the gate is shut! The gate sensor must be on the <b>same</b> path as the alarm.", mood: "oops" },
    win: [
      { t: "The lamp shines! The fan blows! The sign glows! ABYSS HARBOUR IS LIT! 🌟", mood: "proud" },
      "You used Octopus Arms so everything gets the full push, a one-way door the right way round, a motor spinning the right way, and a magnet sensor on its own arm. That's real inventing!"
    ],
    test: "Test the night alarm: tap the magnet to open the gate. Then open the main switch and watch the whole harbour go to sleep.",
    main: "MAIN SWITCH", sensor: "GATE SENSOR", alarm: "ALARM", lamp: "LAMP", fan: "FAN", sign: "SIGN"
  },
  invent: {
    label: "Build it for real", h2: "Choose your invention",
    intro: "Now it's your turn to invent something real with your kit. Pick one of these three inventions, or use them as a start for your own idea!",
    opts: {
      car: {
        name: "Magnet car", tag: "🅴 magnet car · or any toy car",
        what: "A car that moves without being touched, pushed by the invisible force of a magnet. Plus headlights!",
        needs: ["the small magnet car (or a toy car with a small magnet taped on top)", "the bar magnet", "battery holder, switch, LED and 3 wires (for the headlights)"],
        note: "🅴 The magnet car is on the EUDAX parts list only. No magnet car? Tape one of the small magnets onto any toy car. Keep magnets away from phones, cards and little brothers and sisters.",
        steps: [
          "Put the car on a smooth table or floor.",
          "Hold the bar magnet close behind the car, without touching it. Does the car run away, or come closer? Turn the magnet round to find the end that <b>pushes</b>.",
          "Drive the car around two cups, a slalom, using only the invisible push!",
          "Headlights: tape the battery holder onto the car, and wire battery <b>+</b> → switch → LED (long leg first) → battery <b>−</b>.",
          "Close the switch, switch off the room light, and drive your glowing car through the dark!"
        ],
        say: { t: "Ooh, a car that's pushed by nothing at all! North pushes north away, remember?", mood: "wow" },
        done: { t: "Vroom! Pushed by an invisible magnet force, lit by your own circuit. Inventor-level driving!", mood: "proud" }
      },
      trolley: {
        name: "Wind trolley", tag: "🅴 car chassis · or a cardboard car",
        what: "A little cart pushed along by its own propeller, like a fan on wheels.",
        needs: ["the car chassis (or a toy car, or a small cardboard box)", "the motor with the fan blade", "battery holder, switch and 3 wires", "sticky tape"],
        note: "🅴 The car chassis is on the EUDAX parts list only. No chassis? Tape everything onto a toy car, or onto a small box lid resting on four round pencils. Keep fingers and hair away from the spinning propeller.",
        steps: [
          "Tape the motor at the <b>back</b> of the chassis, with the propeller sticking out behind. Tape the battery holder in the middle.",
          "Wire it: battery <b>+</b> → switch → motor → battery <b>−</b>.",
          "Close the switch and hold a strip of paper behind the propeller. Which way does the air blow?",
          "The air must blow <b>backwards</b> to push the trolley forwards. Wrong way? Swap the motor's two wires.",
          "Put it on a smooth floor and let it race! Open the switch when you're done."
        ],
        say: { t: "A wind trolley! The propeller pushes the air backwards, and the air pushes the trolley forwards. Every push gets a push back!", mood: "wow" },
        done: { t: "Whoosh! You turned electricity into wind, and wind into a ride. Eight arms up for that!", mood: "proud" }
      },
      combo: {
        name: "Light + alarm", tag: "works with every kit",
        what: "The Abyss Harbour invention for your own room: a lamp that stays on, and an alarm that only rings when the door opens.",
        needs: ["battery holders, main switch, bulb and buzzer", "the magnet switch 🅼 and a small magnet (or your second switch)", "6 or 7 wires, sticky tape, a door or a box with a lid"],
        note: "Works with every kit. The magnet switch is on the Mysterystone list only 🅼. No magnet switch? Use the second normal switch, taped so the opening door or lid pushes it closed, like the Treasure Chest Alarm.",
        steps: [
          "Main path: battery <b>+</b> → main switch.",
          "Arm 1: main switch → bulb → battery <b>−</b>. Close the main switch: the lamp shines.",
          "Arm 2: main switch → magnet switch → buzzer → battery <b>−</b>.",
          "Tape the magnet and the magnet switch on a door or a box lid, so the magnet arrives at the switch when it opens. Remember Pinchy's chest!",
          "Test it: lamp on, door shut, quiet. Door open: BZZZ! Main switch open: everything sleeps."
        ],
        say: { t: "Abyss Harbour in your own bedroom! Lamp on one arm, alarm on another. Classic Octopus Arms!", mood: "happy" },
        done: { t: "Light AND an alarm, on their own arms, with one main switch. That's a real security system!", mood: "proud" }
      }
    }
  },
  draw: {
    label: "Inventor's blueprint", h2: "Draw your Inventor's blueprint",
    intro: [
      "Every great invention starts as a <b>blueprint</b>: a careful drawing that shows how it works, so anyone can build it again.",
      { t: "Draw your invention, then its circuit in secret code. Label the parts, and give your invention a name!", mood: "think" }
    ],
    check: ["✏️ your invention, drawn", "🔋 its circuit in symbols", "🏷️ labels for the parts", "⭐ a name for your invention"],
    nice: { t: "What a blueprint! Now it just needs one more thing: the inventor's signature.", mood: "proud" },
    file: "inventors-blueprint.png"
  },
  sign: {
    label: "Sign it", h2: "Your Inventor's certificate",
    intro: [
      "Real inventors sign their work. Type your <b>first name</b> and sign your certificate.",
      { t: "Then you can print it, and pin it next to your blueprint!", mood: "happy" }
    ],
    nameLabel: "Your first name",
    placeholder: "First name",
    signBtn: "✍️ Sign it",
    print: "🖨️ Print",
    privacy: "Your name stays on this device only. It is never sent anywhere.",
    star: "Every machine in the world started as an idea in somebody's head. What problem would <i>you</i> like to solve with your next invention? And who would it help?",
    empty: { t: "Type your first name in the box first, then sign!", mood: "think" },
    signed: { t: "Signed! Holy calamari, it's official: Voltopia has a brand-new inventor!", mood: "proud" },
    cert: {
      title: "Inventor's Certificate",
      certifies: "This certifies that",
      relit: "brought the light back to every corner of Voltopia, and invented:",
      anything: "a brand-new machine",
      pulpo: "Chief Electrician of Voltopia",
      inventor: "Inventor",
      date: "Date"
    }
  },
  badge: {
    h1: "Voltopia is lit!", name: "Chief Inventor of Voltopia",
    stars: "Your score: {stars}",
    lines: [
      { t: "Look, Cadet! Abyss Harbour is shining, and the storm rolled right past. Every single light in Voltopia is on! 🎆", mood: "wow" },
      "From one little spark on a rod, all the way to motors, magnets and your own invention. You did all of that.",
      { t: "I have eight arms, and I'd need about eighty to hug you properly. So here's a very big one!", mood: "proud" },
      { t: "Voltopia will never be dark again, because now it has you. Keep asking questions, keep building, keep inventing. Goodbye for now, Chief Inventor!", mood: "happy" }
    ]
  }
}});
