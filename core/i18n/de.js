/* Core strings (de): navigation, buttons, voice, drawing pad. Shared by every course.
   A course can override any of these in its own i18n/<lang>/common.js. */
Quest.i18n.add("de", {
  nav: {
    "map": "◂ Karte",
    "mapAria": "Zurück zur Karte",
    "step": "Schritt {n}",
    "skip": "Überspringen ›",
    "notFound": "Diese Mission gibt es (noch) nicht.",
    "resume": "↪ Weiter bei Schritt {n}"
  },

  voice: {
    "listen": "▶ Anhören",
    "replay": "🔁 Nochmal",
    "stop": "Stopp",
    "auto": "AUTO",
    "autoOn": "{name} liest automatisch vor",
    "autoOff": "Automatisches Vorlesen ist aus: Tippe auf ▶ zum Anhören"
  },

  sound: {
    "on": "Ton an",
    "off": "Ton aus"
  },

  btn: {
    "nextLine": "Weiter ▸",
    "ready": "Ich bin bereit! ▸",
    "gotIt": "Alles klar ▸",
    "letsBuild": "Jetzt wird gebaut ▸",
    "realKit": "Jetzt in echt ▸",
    "itWorks": "Es klappt! ▸",
    "mystery": "Rätselzeit ▸",
    "drawTime": "Ab ans Zeichnen ▸",
    "finish": "Mission beenden ▸",
    "backMap": "🗺️ Zurück zur Karte",
    "again": "↺ Noch mal spielen",
    "showMe": "Zeig's mir! 👀",
    "level2": "Level 2 ▸",
    "level": "Level {n} ▸",
    "reset": "↺ Von vorn",
    "hint": "💡 Tipp",
    "skipKit": "Gerade nicht möglich? Überspringen",
    "skipDraw": "Ich habe auf Papier gezeichnet"
  },

  label: {
    "mission": "Mission {n}",
    "learn": "{name} erklärt",
    "play": "Ausprobieren",
    "build": "In echt bauen",
    "mystery": "Rätselfrage",
    "draw": "Zeichnen",
    "complete": "Mission geschafft"
  },

  mystery: {
    "guess": {
      "t": "Spannende Vermutung! Aber wer forscht, rät nicht einfach. Wer forscht, <b>testet</b>.",
      "mood": "think"
    },
    "right": {
      "t": "Richtig vorhergesagt! Genau so denken echte Forscherinnen und Forscher.",
      "mood": "proud"
    },
    "surprise": {
      "t": "Überraschung! Und genau dann lernt man beim Forschen am meisten.",
      "mood": "wow"
    }
  },

  draw: {
    "colour": "Farbe",
    "pen": "Stift",
    "thin": "Dünn",
    "mid": "Mittel",
    "fat": "Dick",
    "eraser": "Radiergummi",
    "stamps": "Stempel",
    "oops": "Hoppla",
    "undo": "↶ Zurück",
    "clear": "🗑 Alles weg",
    "save": "💾 Bild speichern",
    "placeStamp": "Tippe aufs Blatt, dann klebt der Stempel dort!",
    "saved": "Gespeichert! Zeig es einem Erwachsenen 🎉",
    "padAria": "Zeichenblock",
    "stampAria": "Stempel",
    "caption": "{mission} · {course}"
  }
}, "core");
