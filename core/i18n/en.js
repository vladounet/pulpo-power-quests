/* Core strings (en): navigation, buttons, voice, drawing pad. Shared by every course.
   A course can override any of these in its own i18n/<lang>/common.js. */
Quest.i18n.add("en", {
  nav: {
    "map": "◂ Map",
    "mapAria": "Back to the map",
    "step": "Step {n}",
    "skip": "Skip ›",
    "notFound": "This mission doesn't exist (yet).",
    "resume": "↪ Resume at step {n}"
  },

  voice: {
    "listen": "▶ Listen",
    "replay": "🔁 Replay",
    "stop": "Stop",
    "auto": "AUTO",
    "autoOn": "{name} reads aloud automatically",
    "autoOff": "Automatic reading is off: tap ▶ to listen"
  },

  sound: {
    "on": "Sound on",
    "off": "Sound off"
  },

  btn: {
    "nextLine": "Next ▸",
    "ready": "I'm ready! ▸",
    "gotIt": "Got it ▸",
    "letsBuild": "Let's build ▸",
    "realKit": "Now for real ▸",
    "itWorks": "It works! ▸",
    "mystery": "Mystery time ▸",
    "drawTime": "Time to draw ▸",
    "finish": "Finish mission ▸",
    "backMap": "🗺️ Back to the map",
    "again": "↺ Play again",
    "showMe": "Show me! 👀",
    "level2": "Level 2 ▸",
    "level": "Level {n} ▸",
    "reset": "↺ Start over",
    "hint": "💡 Hint",
    "skipKit": "Can't do it right now? Skip",
    "skipDraw": "I drew it on paper instead"
  },

  label: {
    "mission": "Mission {n}",
    "learn": "{name} explains",
    "play": "Play it",
    "build": "Make it for real",
    "mystery": "Mystery question",
    "draw": "Draw it",
    "complete": "Mission complete"
  },

  mystery: {
    "guess": {
      "t": "Ooh, interesting guess! But a real scientist doesn't just guess. A scientist <b>tests</b>.",
      "mood": "think"
    },
    "right": {
      "t": "You predicted it! That's real scientist thinking.",
      "mood": "proud"
    },
    "surprise": {
      "t": "Surprise! Being surprised is how scientists learn the most.",
      "mood": "wow"
    }
  },

  draw: {
    "colour": "Colour",
    "pen": "Pen",
    "thin": "Thin",
    "mid": "Medium",
    "fat": "Fat",
    "eraser": "Eraser",
    "stamps": "Stamps",
    "oops": "Oops",
    "undo": "↶ Undo",
    "clear": "🗑 Clear",
    "save": "💾 Save picture",
    "placeStamp": "Tap the page to place it!",
    "saved": "Saved! Show it to a grown-up 🎉",
    "padAria": "Drawing pad",
    "stampAria": "Stamp",
    "caption": "{mission} · {course}"
  }
}, "core");
