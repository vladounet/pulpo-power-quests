/* Pulpo's Power Quests — course configuration.
   Everything the core engine needs to know about this course: who guides it, how it looks,
   which languages it has, where the voice clips live, and the missions on the map. */
Quest.course({
  id: "electrikit",
  title: "game.title",                 // i18n key
  icon: "🐙",
  character: "pulpo",                  // characters/pulpo/
  theme: "ocean", fx: "bubbles",       // themes/ocean.css
  languages: ["en", "fr", "de"],
  creator: { name: "wonderfull.ch", url: "https://wonderfull.ch" },
  repo: "https://github.com/vladounet/pulpo-power-quests",
  license: "Code MIT · content CC BY 4.0",
  legacyStorage: "pulpo",              // progress saved before the framework existed

  /* Voice clips: <base><lang>/manifest.json + <id>.mp3. Relative to this folder, or a CDN, e.g.
     base: "https://cdn.wonderfull.ch/quests/electrikit/audio/"  (the bucket needs CORS for manifest.json).
     If the files can't be found, the course works the same, just without voice. */
  voice: { base: "audio/" },

  /* Course-specific scripts and styles, loaded by the missions that list them in `uses`. */
  scripts: {
    art: "widgets/art.js",
    circuit: "widgets/circuit.js",
    "circuit-quest": "widgets/circuit-quest.js",
    boss: "widgets/boss.js"
  },
  styles: ["widgets/circuit.css", "widgets/boss.css"],

  /* The map. A mission marked soon has no file yet. */
  zones: [
    { missions: [
      { id: "m00", icon: "🧰" }, { id: "m01", icon: "⚡" }, { id: "m02", icon: "🗼" },
      { id: "m03", icon: "📜" }, { id: "m04", icon: "🔍" }, { id: "b1", icon: "🏆", kind: "boss" }
    ] },
    { missions: [
      { id: "m05", icon: "🪸" }, { id: "m06", icon: "🪜" }, { id: "m07", icon: "🚪" },
      { id: "m08", icon: "🚨" }, { id: "m09", icon: "🍋" }, { id: "b2", icon: "🚦", kind: "boss" }
    ] },
    { missions: [
      { id: "m10", icon: "📏", soon: true }, { id: "m11", icon: "🌊", soon: true }, { id: "m12", icon: "🎛️", soon: true },
      { id: "m13", icon: "☀️", soon: true }, { id: "b3", icon: "🏁", kind: "boss", soon: true }
    ] },
    { missions: [
      { id: "m14", icon: "🧲", soon: true }, { id: "m15", icon: "🧭", soon: true }, { id: "m16", icon: "🌀", soon: true },
      { id: "m17", icon: "🔔", soon: true }, { id: "m18", icon: "🌬️", soon: true }, { id: "m19", icon: "⚙️", soon: true },
      { id: "b4", icon: "👑", kind: "final", soon: true }
    ] }
  ]
});
