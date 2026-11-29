/* Mission 3 · Pulpo's Secret Code — English */
Quest.i18n.add("en", { m03: {
  pageTitle: "Pulpo's Secret Code · Mission 3",
  hook: [
    { t: "Psst, Cadet! Come closer. I'm going to tell you a <b>secret</b>.", mood: "think" },
    "Voltopia's engineers keep all their plans in the <b>Blueprint Library</b>. A <b>blueprint</b> is a plan that shows how to build something.",
    { t: "But the plans are written in a secret code, and the storm blew the code book away! Now nobody can read them, and the Library is dark.", mood: "oops" },
    "Drawing every battery and bulb takes forever, even with eight arms. Engineers use <b>symbols</b> instead: tiny drawings that everyone agrees on. Let's crack the code!"
  ],
  names: { battery: "Battery", lamp: "Bulb", switchOpen: "Open switch", switchClosed: "Closed switch", wire: "Wire" },
  code: {
    label: "Crack the code", h2: "Match each part to its symbol",
    intro: [
      "On the left are the parts from your kit. On the right are their <b>symbols</b>.",
      { t: "Tap a part, then tap the symbol you think belongs to it. Look for clues!", mood: "think" }
    ],
    parts: "Kit parts", symbols: "Secret code",
    hint: "Tap a part, then its symbol", progress: "{n} of 5 cracked",
    wrong: { t: "Not that one! Look again: what shape does the real part have?", mood: "think" },
    right: ["Yes!", "Cracked it!", "Code-tastic!", "Perfect match!", "Brilliant!"],
    done: [
      { t: "You cracked the whole code! Here are my favourite clues:", mood: "proud" },
      "The <b>battery</b> symbol has a long line and a short fat line. The long line is the <b>+</b> end.",
      "The <b>bulb</b> symbol is a circle with an X, like a glass bulb with a crossed filament.",
      "And the <b>switch</b> looks exactly like a drawbridge: tilted up when it's <b>open</b>, flat when it's <b>closed</b>."
    ]
  },
  read: {
    label: "Read the blueprint", h2: "Will the bulb light up?",
    intro: "Now read real blueprints! For each one, follow the lines with your finger and decide: does the bulb light up, or stay dark?",
    yes: "💡 It lights up", no: "🌑 It stays dark",
    progress: "{n} of 4 solved",
    why: [
      "The loop is complete and the switch is closed. Light!",
      "The switch is open: the drawbridge is up, so the loop has a gap.",
      "Look at the right side: there's a gap in the wire. No loop, no light.",
      "Two bulbs, a closed switch, and the loop is complete. Both light up!"
    ],
    wrong: { t: "Hmm, trace it again with your finger. Is there a gap anywhere? Is the drawbridge up or down?", mood: "think" },
    done: { t: "You can read blueprints like a real engineer! Now let's build one.", mood: "proud" }
  },
  play: {
    blueprint: "Blueprint",
    l1name: "Build the blueprint", l2name: "A new blueprint",
    l1intro: { t: "Here's a blueprint from the Library. Build exactly what it shows: start at the <b>+</b> of the battery and follow the lines.", mood: "happy" },
    l2intro: { t: "Look closely: this blueprint is different! Where is the switch now? Build it exactly as the code says.", mood: "think" },
    l1win: { t: "Exactly like the blueprint! You read the secret code and built it. Level 2 has a twist...", mood: "proud" },
    l2win: [
      { t: "It works! The switch was on the <b>other</b> side of the bulb this time, and it still turns the light on and off.", mood: "wow" },
      "Do you know why? Remember the big secret: one gap <b>anywhere</b> stops the whole loop. So the switch can go anywhere in the loop!"
    ],
    mismatch: { t: "It glows! But check the blueprint again: the switch is in a different place. Can you build it exactly like the code says?", mood: "think" },
    hint1: { t: "The long line of the battery is <b>+</b>. Follow the line from + to the switch, then to the bulb, then back to <b>−</b>.", mood: "think" },
    hint2: { t: "This time: <b>+</b> → bulb, bulb → switch, switch → <b>−</b>. Then close the switch!", mood: "think" }
  },
  build: {
    intro: "Real engineers build from blueprints, with no pictures. Can you build this one with your kit using only the secret code?",
    steps: [
      "Find the parts by their symbols: the battery holder, a bulb socket with a 2.5 V bulb, the switch and 3 wires.",
      "Open the switch (handle UP) before you start.",
      "Start at the battery's <span class=\"red-dot\"></span> <b>+</b> knob (the long line in the symbol). Clip a wire to the bulb.",
      "Follow the blueprint: bulb → switch. Every line on the plan is one wire.",
      "Last line: switch → battery <span class=\"black-dot\"></span> <b>−</b> knob.",
      "Close the switch. Light? You built it from code alone! 🎉",
      "Bonus: move the switch to the other side of the bulb. Does it still work?"
    ],
    blueprint: "Build this blueprint",
    done: { t: "A real engineer! You turned a secret code into a glowing light.", mood: "proud" }
  },
  mystery: {
    h2: "The Code Mystery",
    intro: "Here's a puzzle about the code itself. Make your <b>prediction</b>!",
    q: "Engineers all over the world, from Japan to Brazil, use the <i>same</i> circuit symbols. Why?",
    opts: { world: "So anyone, anywhere, can read the plan", rule: "Because drawing pictures is forbidden", secret: "To keep electricity a secret" },
    test: "Think about it: what would happen if every country used a different code?",
    answer: "🌍 <b>So anyone, anywhere, can read the plan!</b> A blueprint drawn in Switzerland can be built in Japan, even if the builders don't speak the same language. The symbols are like a language without words.",
    fact: "🇨🇭 <b>Did you know?</b> The symbols are agreed by a big team of engineers from all over the world called the <b>IEC</b>. It started in 1906 and today it's based in Geneva, Switzerland.",
    star: "Invent your own symbol for something in your home: a toaster, a fan, a doorbell... What makes a symbol easy for <i>everyone</i> to understand?"
  },
  draw: {
    h2: "Write your circuit in secret code",
    intro: [
      "Remember the First Light circuit? Draw it again, but this time using <b>only</b> the secret code.",
      { t: "Use the symbol stamps and draw straight lines for wires. Engineers love straight lines and right angles!", mood: "think" }
    ],
    check: ["➖ battery symbol (long line = +)", "⊗ bulb symbol", "⟋ switch symbol", "📐 straight wire lines in a loop"],
    nice: { t: "That's a real blueprint! Any engineer in the world could build your circuit now.", mood: "proud" },
    file: "secret-code-blueprint.png"
  },
  badge: {
    h1: "The Blueprint Library is lit!", name: "Code Breaker",
    lines: [
      { t: "The Library lights are back, and the engineers can read their plans again. Thank you, Code Breaker!", mood: "proud" },
      "Today you learned that <b>circuit symbols</b> are a secret code that every engineer in the world understands, and that a <b>switch</b> works anywhere in the loop.",
      { t: "Next mission: we turn detective and find out which things let electricity through. Bring your magnifying glass!", mood: "happy" }
    ]
  }
}});
