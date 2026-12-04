/* Mission 14 · The Invisible Tentacles — English */
Quest.i18n.add("en", { m14: {
  pageTitle: "The Invisible Tentacles · Mission 14",
  art: { dark: "The dark Magnet Abyss, with a giant magnet rock pulling at Pulpo's arm", lit: "The Magnet Abyss, its invisible tentacles glowing" },
  hook: [
    { t: "Cadet, welcome to Zone 4: <b>the Magnet Abyss</b>. It's the deepest, darkest part of the whole reef.", mood: "wow" },
    { t: "And something spooky happens down here. My arms keep getting <b>pulled</b>... by nothing! Look: one arm is stuck to that big rock, and nothing is holding it!", mood: "oops" },
    "Oh, wait. That rock is a giant <b>magnet</b>, and my suckers stick to magnets. Real octopuses don't, by the way. My suckers are just a bit special.",
    { t: "So a magnet can pull from far away, without touching. It's like it has <b>invisible tentacles</b>. Today, let's make them visible!", mood: "think" }
  ],
  field: {
    label: "See the invisible", h2: "The invisible tentacles",
    intro: [
      "Here's a bar magnet. One end is called <b>north</b>, N, and the other end is called <b>south</b>, S.",
      { t: "This little <b>compass</b> has a needle that can spin. Drag it all around the magnet, and watch where its red end points!", mood: "think" }
    ],
    aria: "A magnet on a sheet of paper. Tap or drag to move the compass around it.",
    compassAria: "Compass: drag it, or use the arrow keys to move it",
    help: "🖐️ Drag the compass around the magnet, or tap anywhere to put it there.",
    goals: { lines: "Find {n} invisible tentacles", filings: "Sprinkle iron filings", u: "Try the U magnet" },
    sprinkle: "✨ Sprinkle iron filings", clear: "🧹 Clear the paper", bar: "Bar magnet", u: "U magnet",
    progress: "Finish the 3 goals",
    first: { t: "Look! The needle doesn't point anywhere it likes. It follows an invisible path, and I drew that path for you in blue.", mood: "wow" },
    found: [
      { t: "Five invisible tentacles! They all leave the <b>north</b> end, curve around, and come back into the <b>south</b> end.", mood: "wow" },
      "The space around a magnet, where it can push and pull, is called its <b>magnetic field</b>. Scientists call the tentacles <b>field lines</b>.",
      { t: "Now let's see <i>all</i> the lines at once. Sprinkle the iron filings!", mood: "think" }
    ],
    filings: [
      { t: "Holy calamari! Thousands of tiny bits of iron, and each one turns like a tiny compass needle. Together they draw the whole field!", mood: "wow" },
      "See how they crowd together at the two ends? That's where the magnet is <b>strongest</b>.",
      { t: "Now switch to the <b>U magnet</b>, and find its tentacles too.", mood: "think" }
    ],
    uIntro: { t: "A U magnet is a bar magnet bent round, so its north and south ends are close together. Sprinkle the filings, or move the compass around!", mood: "think" },
    uDone: { t: "Look at the gap between the two tips: the lines are packed tight there. That's why a U magnet is so good at grabbing things!", mood: "wow" },
    done: { t: "You made the invisible visible. That's real science!", mood: "proud" }
  },
  poles: {
    label: "The poles game", h2: "Stick or push?",
    intro: [
      "The two ends of a magnet are called its <b>poles</b>: the north pole and the south pole.",
      { t: "Now, a game. I'll push two things together. You guess: will they <b>stick</b>, or <b>push</b> each other away?", mood: "think" }
    ],
    aria: "Two magnets facing each other",
    stick: "🤝 They stick", push: "💨 They push apart", more: "Next pair ▸",
    round: "Pair {n} of {m} · {s} right",
    yes: { t: "Correct!", mood: "proud" },
    no: { t: "Surprise!", mood: "oops" },
    why: {
      opposite: { t: "A north and a south: <b>opposite</b> poles pull each other close. CLACK! Scientists say they <b>attract</b>.", mood: "wow" },
      same: { t: "Two of the <b>same</b> pole push each other away. BOING! Scientists say they <b>repel</b>. You can feel the push with real magnets!", mood: "wow" },
      clip: { t: "A paper clip isn't a magnet, it's just iron. And a magnet pulls iron with <b>either</b> pole. My suckers know all about that!", mood: "happy" }
    },
    done: [
      { t: "So here's the secret rule: <b>opposite poles attract, the same poles repel</b>.", mood: "proud" },
      "And only a magnet can push another magnet away. Plain iron always gets pulled, whichever end comes near."
    ]
  },
  build: {
    intro: "Let's see the invisible tentacles for real! You need the <b>bar magnet</b>, the <b>U magnet</b>, the <b>iron filings</b>, the <b>compass</b> and a sheet of white paper. Ask a grown-up to stay nearby.",
    steps: [
      "First, the magnet rules: keep magnets away from <b>phones</b>, tablets, bank cards, and anyone with a heart <b>pacemaker</b>. Magnets can damage them.",
      "Put the bar magnet on the table and lay the paper flat on top of it. The filings must <b>never</b> touch the magnet itself: they stick, and they're very hard to clean off.",
      "Sprinkle the iron filings gently over the paper, from a little height. Then tap the paper softly with one finger. Watch the lines appear!",
      "Where are the lines crowded together? Where do they curve? Now try it with the U magnet under the paper.",
      "Move the compass slowly around the magnet. Does its needle follow the lines of filings?",
      "Clean up: fold the paper into a funnel and pour the filings back into their box. Wash your hands, and don't rub your eyes until you have.",
      "Put every magnet back in the kit. Small magnets must <b>never</b> go in a mouth: if a little brother or sister swallows two, they can pinch together inside the tummy, and that's very dangerous."
    ],
    troubleList: [
      "No pattern? Tap the paper a bit more, or use fewer filings.",
      "Filings everywhere? Put the paper and filings inside a clear plastic bag, close it, and lay the bag on the magnet. No mess at all!",
      "No iron filings? Use the compass alone: put it in one spot, draw a small arrow on the paper where the needle points, then move it a little and do it again. Join up the arrows, and you've drawn a field line!"
    ],
    done: { t: "You saw a magnetic field with your own eyes. Most people never have!", mood: "proud" }
  },
  mystery: {
    h2: "The Broken Magnet Mystery",
    intro: "Make your <b>prediction</b>!",
    q: "Oops! Pulpo drops a bar magnet and it snaps in half, right in the middle, between N and S. What do you get?",
    opts: { two: "Two smaller magnets, each with N and S", alone: "A north on its own and a south on its own", none: "No magnet at all" },
    test: "Here's a clue: inside a magnet, it's as if millions of tiny magnets are all lined up, pointing the same way. What happens when you cut that line in half?",
    answer: "🧲 <b>Two smaller magnets!</b> Each piece gets its own north and its own south straight away. Cut them again and again, and every piece, however tiny, still has two poles.",
    fact: "🔭 <b>True story:</b> scientists have searched for nearly 100 years for a magnet with only <b>one</b> pole. They call it a <b>monopole</b>. Nobody has ever found one.",
    star: "North and south always come together. You can't have one without the other. Can you think of other things that only make sense with their opposite, like up and down? Could you know what light is if there were no dark?"
  },
  draw: {
    h2: "Draw the invisible tentacles",
    intro: [
      "Draw the field lines you saw: the magnet with its N and S, and the lines curving from one pole to the other.",
      { t: "Bonus: draw the U magnet's lines too, and add little arrows going from north to south!", mood: "think" }
    ],
    check: ["🧲 the magnet", "🔴 N and 🔵 S", "🌀 curving field lines", "➡️ arrows from N to S"],
    nice: { t: "Beautiful! Those lines look just like real iron filings.", mood: "proud" },
    file: "invisible-tentacles.png"
  },
  badge: {
    h1: "The Abyss is glowing!", name: "Magnet Explorer",
    lines: [
      { t: "Look! The Magnet Abyss is full of glowing tentacles. And now I know why my arm kept getting pulled.", mood: "proud" },
      "Today you learned that a magnet has two <b>poles</b>, north and south. Opposite poles attract, the same poles repel. And all around a magnet there's an invisible <b>magnetic field</b> that iron filings and compasses can show.",
      { t: "Next: it's so dark down here that I keep getting lost. Can a magnet show us the way? See you on the map!", mood: "happy" }
    ]
  }
}});
