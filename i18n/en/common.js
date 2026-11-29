/* Shared strings: buttons, simulator, drawing pad, map, mission names.
   To translate: copy this file to i18n/<lang>/common.js and translate the values (keep the keys and {placeholders}). */
Quest.i18n.add("en", {
  game: { title: "Pulpo's Power Quests", cadet: "Cadet" },
  credit: { line: "🐙 Pulpo's Power Quests is created by {creator}: stories that make kids curious about the world. Free and open source on {github}." },
  voice: { listen: "▶ Listen", replay: "🔁 Replay", stop: "Stop", auto: "AUTO", autoOn: "Pulpo reads aloud automatically", autoOff: "Automatic reading is off: tap ▶ to listen" },
  nav: { map: "◂ Map", mapAria: "Back to the Voltopia map", step: "Step {n}", skip: "Skip ›", resume: "↪ Resume at step {n}" },
  sound: { on: "Sound on", off: "Sound off" },

  btn: {
    nextLine: "Next ▸", ready: "I'm ready! ▸", gotIt: "Got it ▸", letsBuild: "Let's build ▸",
    realKit: "Now the real kit ▸", itWorks: "It works! ▸", mystery: "Mystery time ▸", drawTime: "Time to draw ▸",
    finish: "Finish mission ▸", backMap: "🗺️ Back to Voltopia", again: "↺ Play again", showMe: "Show me! 👀",
    level2: "Level 2 ▸", reset: "↺ Start over", hint: "💡 Hint",
    skipKit: "No kit right now? Skip", skipDraw: "I drew it on paper instead"
  },

  label: {
    mission: "Mission {n}", learn: "Pulpo explains", play: "Play it", build: "Build it for real",
    mystery: "Mystery question", draw: "Draw it", complete: "Mission complete"
  },

  part: { battery: "BATTERY", switch: "SWITCH", bulb: "BULB", clips: "TEST CLIPS" },

  sim: {
    aria: "Circuit board: tap one knob, then another knob, to connect a wire",
    knobAria: "Knob", switchAria: "Switch handle: tap to flip it", bulbAria: "Bulb: tap to screw it in or out",
    help: "🖐️ Tap a knob, then tap another knob to clip a wire between them. Tap a wire to remove it.",
    helpSwitch: "Tap the switch handle to flip it.",
    helpBulb: "Tap a bulb to unscrew it.",
    already: "Those two are already connected!",
    zap: "ZAP!", open: "OPEN", closed: "CLOSED",
    level: "Level {n} of {m}",
    closeit: { t: "Everything is connected... but the drawbridge is up! Tap the switch handle to <b>close</b> it.", mood: "think" },
    bypass: { t: "Hmm, the electricity found a shortcut <i>around</i> a bulb, so that bulb gets nothing. Each wire should go to a <i>different</i> part.", mood: "think" },
    noswitch: { t: "It glows! But the switch isn't part of the loop, so it can't turn the light off. Put the switch inside the loop.", mood: "think" },
    short: { t: "YIKES! My ink! You joined <b>+</b> straight to <b>−</b> without going through a bulb. That's a <b>short circuit</b>: the electricity races round doing no work, and the battery gets hot. Tap that wire to remove it!", mood: "oops" }
  },

  build: {
    title: "Open your kit!",
    trouble: "🔧 Not working? Detective checklist",
    troubleList: [
      "Is every knob screwed tight onto the <b>bare metal</b> end of the wire (not onto the plastic)?",
      "Are the bulbs screwed in, not loose and not too tight?",
      "Is the battery the right way round (+ to +)? Is it new?",
      "If there's a switch: is the handle pushed all the way down into its clip?",
      "Still nothing? Try another bulb. Bulbs can burn out."
    ],
    safety: { t: "Safety oath: we <b>never</b> use the wall socket, only batteries. And we never join + straight to −. Pinky-tentacle promise?", mood: "think" }
  },

  mystery: {
    guess: { t: "Ooh, interesting guess! But a real scientist doesn't just guess. A scientist <b>tests</b>.", mood: "think" },
    right: { t: "You predicted it! That's real scientist thinking.", mood: "proud" },
    surprise: { t: "Surprise! Being surprised is how scientists learn the most.", mood: "wow" }
  },

  draw: {
    colour: "Colour", pen: "Pen", thin: "Thin", mid: "Medium", fat: "Fat", eraser: "Eraser",
    stamps: "Stamps", oops: "Oops", undo: "↶ Undo", clear: "🗑 Clear", save: "💾 Save picture",
    placeStamp: "Tap the page to place it!", saved: "Saved! Show it to a grown-up 🎉",
    padAria: "Drawing pad", stampAria: "Stamp",
    caption: "{mission} · Pulpo's Power Quests"
  },

  missions: {
    m00: { title: "Unpack the Treasure Chest", topic: "Meet your kit" },
    m01: { title: "The Hair-Raising Rod", topic: "Static electricity" },
    m02: { title: "First Light", topic: "Closed loops" },
    m03: { title: "Pulpo's Secret Code", topic: "Circuit symbols" },
    m04: { title: "Conductor Detective", topic: "Conductors & insulators" },
    b1: { title: "The Lighthouse", topic: "Build a lamp, no help!" },
    m05: { title: "Conga Line vs Octopus Arms", topic: "Series & parallel" },
    m06: { title: "The Staircase Riddle", topic: "Two-way switch" },
    m07: { title: "The One-Way Door", topic: "LEDs" },
    m08: { title: "Treasure Chest Alarm", topic: "Buzzer & magnet switch" },
    m09: { title: "Lemon Power", topic: "Fruit battery" },
    b2: { title: "Voltopia Traffic Light", topic: "Red / green" },
    m10: { title: "Pulpo's Push-o-Meter", topic: "Voltmeter" },
    m11: { title: "The Flow Counter", topic: "Ammeter" },
    m12: { title: "The Dimmer Dial", topic: "Resistance" },
    m13: { title: "Sun Catcher", topic: "Solar power" },
    b3: { title: "Brightness Race", topic: "Bonus · ages 10+" },
    m14: { title: "The Invisible Tentacles", topic: "Magnetic fields" },
    m15: { title: "Never Get Lost", topic: "Make a compass" },
    m16: { title: "The Wire That Became a Magnet", topic: "Electromagnets" },
    m17: { title: "Ding-Dong Doorbell", topic: "Electric bell" },
    m18: { title: "Spin Cycle", topic: "DC motor" },
    m19: { title: "Crank It Back!", topic: "Generator" },
    b4: { title: "Re-light Voltopia", topic: "Invent anything" }
  },

  map: {
    welcome: "Welcome, Spark Cadet",
    h1: "Light up Voltopia!",
    count: "Lights on: {n} / {total}",
    zone: "Zone {n}",
    missionN: "Mission {n}", boss: "Boss", final: "Final",
    soon: "soon", lit: "★ lit",
    zones: [
      { name: "The Spark Shallows", sub: "What is electricity?" },
      { name: "The Coral Crossroads", sub: "Paths for electricity" },
      { name: "The Measuring Trench", sub: "How much electricity?" },
      { name: "The Magnet Abyss", sub: "Electricity ↔ magnetism" }
    ],
    hello: [
      { t: "Hello, Cadet! I'm <b>Pulpo</b>: eight arms, one big heart, and zero lights. 🐙", mood: "wow" },
      "A storm knocked out every light in Voltopia, my underwater city. Each mission you finish switches a building back on.",
      { t: "Tap a glowing mission to start. The night-fish are counting on us!", mood: "happy" }
    ],
    back: [
      { t: "Welcome back, Cadet! Lights back on in Voltopia: <b>{n}</b>. Look how the reef sparkles!", mood: "proud" },
      "Pick the next glowing mission. Keep your kit ready!"
    ],
    parents: "<b>For grown-ups:</b> each mission takes 20–40 minutes and uses the EUDAX electricity &amp; magnetism kit. AA batteries are not included in the kit. Kids only ever use batteries, never the wall socket. Progress is saved in this browser only."
  }
});
