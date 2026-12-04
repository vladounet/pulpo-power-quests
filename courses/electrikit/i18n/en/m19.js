/* Mission 19 · Crank It Back! — English */
Quest.i18n.add("en", { m19: {
  pageTitle: "Crank It Back! · Mission 19",
  art: { dark: "Voltopia Power Station, with its big wheel standing still", lit: "Voltopia Power Station, with its wheel turning and its windows bright" },
  hook: [
    { t: "Cadet, this is the <b>Voltopia Power Station</b>, the heart of the whole city. And it's completely silent.", mood: "oops" },
    "Outside there's a giant wheel. The sea current used to turn it, day and night. But the storm jammed it with seaweed, and now it won't budge.",
    { t: "Wait. Why would a <b>wheel</b> make electricity? Wheels just... turn. Don't they?", mood: "think" },
    { t: "Remember how a motor turns electricity into spinning? I have a wild idea: what if we do it <b>backwards</b>?", mood: "wow" }
  ],
  twins: {
    label: "Two twins", h2: "Motor and generator",
    intro: "Meet two machines that are secretly twins. Flip the cards to find out how!",
    tap: "tap me", flipAll: "Flip all 3 cards", flipped: "{n} of 3 flipped", done: "All flipped! ★",
    allMet: [
      { t: "A motor and a generator are the same idea, running in opposite directions!", mood: "proud" },
      "Let's see the secret for ourselves: a magnet, a coil, and some movement."
    ],
    cards: {
      motor: { icon: "⚙️", name: "Motor", nick: "Electricity in", back: "Electricity goes <b>in</b>, spinning comes <b>out</b>. That's what made the laundromat drums turn." },
      generator: { icon: "⚡", name: "Generator", nick: "Spinning in", back: "Spinning goes <b>in</b>, electricity comes <b>out</b>! A <b>generator</b> is a machine that turns movement into electricity." },
      secret: { icon: "🧲", name: "The secret", nick: "Magnet + coil", back: "Both have a magnet and a coil of wire inside. In a motor, electricity makes them move. In a generator, movement makes electricity." }
    }
  },
  coil: {
    label: "Magic in motion", h2: "A magnet and a coil",
    aria: "A bar magnet, a coil of wire, and a meter joined to the coil",
    intro: [
      "Here's a coil of wire, joined to a meter. The meter's needle shows when electricity flows, and which way.",
      { t: "Push the magnet into the coil. Then hold it still. Then pull it out. Watch the needle!", mood: "think" }
    ],
    coil: "COIL", meter: "METER",
    push: "➡️ Push the magnet in", pull: "⬅️ Pull the magnet out", hold: "✋ Hold it still",
    goals: { in: "Push it in", still: "Hold it still", out: "Pull it out" },
    in: { t: "Whoa, the needle jumped! The moving magnet pushed electricity around the coil.", mood: "wow" },
    still: { t: "Magnet inside, but not moving... and the needle stays at zero. No movement, no electricity!", mood: "think" },
    stillAgain: { t: "Still nothing. A magnet that sits still makes no electricity, however strong it is.", mood: "think" },
    stillOutside: { t: "First push the magnet into the coil, then hold it still there.", mood: "think" },
    out: { t: "The needle jumped the <b>other way</b>! Pulling the magnet out pushes the electricity backwards.", mood: "wow" },
    progress: "Push in, hold still, pull out",
    done: [
      { t: "You found the secret: a magnet makes electricity in a coil <b>only while it moves</b>.", mood: "proud" },
      "A generator keeps the magnet and the coil moving all the time, by spinning. Round and round, electricity, electricity, electricity!"
    ]
  },
  play: {
    l1name: "Crank up the light", l2name: "Hand → generator → motor",
    helpCrank: "Tap the generator's handle again and again to turn it. It slows down by itself!",
    l1intro: { t: "No battery today! Connect the <b>generator</b> to the bulb. Then turn the handle, fast!", mood: "happy" },
    l1win: { t: "Light! And it comes from <b>your</b> tapping. Stop turning, and the light fades away.", mood: "wow" },
    l2intro: { t: "Now connect the generator to a <b>motor</b>. Can your turning in one place make something spin in another place?", mood: "happy" },
    l2win: { t: "Your hand turns the generator, the generator makes electricity, and the electricity spins the motor. A chain of energy!", mood: "proud" },
    turnIt: { t: "It's connected! Now tap the handle again and again to turn the generator.", mood: "think" },
    faster: { t: "Something's happening! Faster, Cadet, faster!", mood: "wow" },
    hint1: { t: "Generator <b>+</b> → bulb → generator <b>−</b>. Then tap the handle quickly, several times.", mood: "think" },
    hint2: { t: "Generator <b>+</b> → motor → generator <b>−</b>. Then keep tapping the handle.", mood: "think" }
  },
  build: {
    intro: "Let's make electricity with our own arms! You need the <b>hand-crank generator</b>, a bulb in its socket, and 2 wires. No batteries at all!",
    steps: [
      "Screw the <b>3.8 V</b> bulb into its socket. It's the tougher one: a very fast crank can burn out the little 2.5 V bulb.",
      "Wire the generator's two knobs to the two knobs of the bulb.",
      "Hold the generator firmly on the table and turn the handle slowly. Then a bit faster. What happens to the light?",
      "Stop turning. How long does the light stay on?",
      "Swap the bulb for the <b>motor</b>. Turn the handle: does the motor spin? Now turn the handle the other way!",
      "Got the <b>induction module</b>? Join it to the ammeter on its smallest setting, and move a magnet quickly in and out. Watch for a tiny twitch of the needle!"
    ],
    done: { t: "You made light with nothing but your arm. You are a human power station!", mood: "proud" }
  },
  mystery: {
    h2: "The Heavy Handle Mystery",
    intro: "Make your <b>prediction</b>!",
    q: "Pulpo turns the generator with <b>nothing</b> connected. Then she connects a bulb and turns again, to make it shine. Is the handle easier to turn, the same, or harder?",
    opts: { easier: "Easier", same: "The same", harder: "Harder" },
    test: "Try it with your kit if you can: turn the handle with the bulb unclipped, then clipped in. Feel the difference?",
    answer: "🏋️ <b>Harder!</b> With nothing connected, no electricity flows, so the handle spins freely. When the bulb is lit, the electricity in the coil makes its own magnet, and it pushes <b>against</b> your turning. The light's energy comes from your arm!",
    fact: "🏭 <b>True story:</b> Michael Faraday discovered in 1831 that a moving magnet makes electricity in a wire. Today most of the world's electricity comes from giant spinning generators, turned by falling water, by the wind, or by steam.",
    star: "The bulb only shines while you keep working: energy is never free, it always comes from somewhere. Your arm's energy came from your breakfast. Where did your breakfast get its energy from? Can you follow the chain all the way back?"
  },
  draw: {
    h2: "Draw an energy chain",
    intro: [
      "Draw a comic of the <b>energy chain</b>: your hand turns the crank, the generator makes electricity, and the bulb lights up.",
      { t: "Want a challenge? Add the links before your hand: your breakfast, and the Sun that made it grow!", mood: "think" }
    ],
    check: ["✋ a hand", "⚙️ the crank", "💡 the light", "➡️ arrows between them"],
    nice: { t: "What a chain! Every arrow is energy moving along.", mood: "proud" },
    file: "crank-it-back.png"
  },
  badge: {
    h1: "The Power Station is turning!", name: "Power Generator",
    lines: [
      { t: "We pulled the seaweed out of the wheel, the current turned it, and the whole Power Station hummed back to life! ⚡", mood: "proud" },
      "Today you learned about the <b>generator</b>: a moving magnet and a coil make electricity. It's a motor running backwards, and it's how most of the world's power stations work.",
      { t: "Zone 4 is almost done. Only the final boss is left: re-light all of Voltopia with your own invention! See you on the map.", mood: "happy" }
    ]
  }
}});
