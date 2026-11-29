# 🐙 Pulpo's Power Quests

**A playful, game-like manual for kids' electricity & magnetism kits.** Ages 8–10 · English · Français · Deutsch

**Created and maintained by [wonderfull.ch](https://wonderfull.ch)**, makers of stories that make kids curious about the world. Free and open source.

A storm has knocked out every light in **Voltopia**, an underwater city. Pulpo, a big yellow octopus, needs a *Spark Cadet* to bring the power back. Each mission is one web page. In each one, the child:

1. hears a short story,
2. learns one idea from Pulpo,
3. plays with an on-screen circuit board,
4. builds the same thing with a **real kit**,
5. solves a predict → test → explain mystery,
6. draws what they learned.

Finish a mission and a building in Voltopia lights up again.

| The Voltopia map | A mission: series vs parallel |
|---|---|
| ![Voltopia map](docs/screenshot-map.jpg) | ![Mission 5](docs/screenshot-mission5.jpg) |

> Made for the green-module "school physics" electricity & magnetism kits, such as the **EUDAX** DCXQTZ kit and the very similar Mysterystone kit, whose printed instructions are thin. Most missions also work with any basic kit that has a battery holder, bulbs, a switch and alligator-clip wires.
> This project is **not affiliated with** EUDAX, Mysterystone or any kit maker.

## ▶️ Play it

**Online: <https://pulpo-power.netlify.app>**

To run it yourself: there's nothing to install and no build step. It's plain HTML, CSS and JavaScript.

```bash
git clone https://github.com/vladounet/pulpo-power-quests.git
cd pulpo-power-quests
python3 -m http.server 8000
```

Then open <http://localhost:8000>. To host it, any static host works. `netlify.toml` is included: connect the repo in Netlify and every push to `main` deploys automatically. Use the **EN / FR / DE** switch in the top bar to change language. It works on tablets, phones and laptops. Progress is saved in the browser only, so nothing leaves the device.

## 🗺️ Missions

| # | Mission | Big idea | Status |
|---|---|---|---|
| 0 | **Unpack the Treasure Chest** | Meet the kit, safety oath | ✅ |
| 1 | **The Hair-Raising Rod** | Static electricity: charges attract and repel | ✅ |
| 2 | **First Light** | A circuit must be a closed loop; switches | ✅ |
| 3 | **Pulpo's Secret Code** | Circuit symbols and diagrams | ✅ |
| 4 | **Conductor Detective** | Conductors vs insulators | ✅ |
| 5 | **Conga Line vs Octopus Arms** | Series vs parallel circuits | ✅ |
| 🏆 | **Boss: The Lighthouse** | Zone 1 finale: everything at once, no step-by-step help | ✅ |
| 6–19 | Staircase switch, LEDs, buzzer alarm, lemon battery, meters, dimmer, solar, magnets, compass, electromagnet, bell, motor, generator | | planned |

The full plan is in [`docs/QUEST-PLAN.md`](docs/QUEST-PLAN.md): the kit inventory, the story, all 24 missions and the reasoning behind them.

## 🧪 What's inside

- **A real circuit simulator.** Kids clip wires between knobs on parts that look like the kit's green modules. A small solver works out the actual current, so two bulbs in series really are dimmer, and unscrewing a bulb really breaks the loop. Short circuits make Pulpo squirt ink.
- **Pulpo**, drawn in SVG, with moods (happy, wow, thinking, oops, proud), talking speech bubbles, and sounds made in the browser (no audio files).
- **Pulpo's voice (optional):** expressive voice-over for every speech bubble in every language, generated locally with OmniVoice. Each language has its own native voice (no foreign accent), and each mood (happy, wow, think, oops, proud) uses its own acted reference clip. Pulpo reads each line aloud as you land on a page (switch it off with the AUTO button next to the speaker), with a 🔁 Replay button in every bubble. See [`tools/voice/`](tools/voice/README.md).
- **A drawing pad** with kit-part and circuit-symbol stamps, saved as a PNG.
- **Three languages**, with all text kept outside the code so translators never touch JavaScript.

```
index.html               Voltopia map
missions/mNN-*.html      one page per mission
assets/                  shared engine: quest.js, circuit.js, art.js, drawpad.js, quest.css
i18n/<lang>/*.js         all the text, one folder per language
tools/check-i18n.js      checks that every language has every string
docs/                    the mission plan and screenshots
```

## 💛 Who's behind this

Pulpo's Power Quests is created, owned and maintained by **[wonderfull.ch](https://wonderfull.ch)**. Wonderfull makes stories that sneak science, history and big ideas into adventures kids actually want to read. We're the project's patron: we write the stories, design Pulpo, and keep the missions safe and accurate.

We made it open source because every child with a kit in a cupboard deserves a great guide. Use it, translate it, improve it. Just keep the credit to *Pulpo's Power Quests by wonderfull.ch* (see [License](#-license)).

## 🤝 Contributing

Contributions are very welcome, especially **new translations**, **new missions**, and **feedback from kids, parents and teachers** who've used it. See [CONTRIBUTING.md](CONTRIBUTING.md).

## 🦺 Safety

The missions only ever use the kit's AA batteries. Pulpo teaches the safety oath at the start of every build: **never use the wall socket, and never connect + straight to −.** An adult should be nearby for younger children, because small parts and magnets aren't toys for little siblings.

## 📄 License

- **Code** (HTML, CSS, JavaScript): [MIT](LICENSE)
- **Content** (stories, mission texts, translations, Pulpo and other artwork): [CC BY 4.0](LICENSE-CONTENT.md)

You're free to use, adapt and share both, including in classrooms and commercial projects, as long as you credit **Pulpo's Power Quests by [wonderfull.ch](https://wonderfull.ch)**. "Pulpo's Power Quests", Pulpo and wonderfull.ch are names of wonderfull.ch. If you publish a modified version, please give it a name that makes clear it isn't the official one.

---

### 🇫🇷 En français

*Les Quêtes Électriques de Pulpo* : un manuel interactif, comme un jeu, pour les kits électricité & magnétisme, pour les 8–10 ans. Pulpo le poulpe guide l'enfant de mission en mission : une histoire, une expérience à l'écran, une construction avec le vrai kit, une énigme et un dessin. Pour jouer, lance `python3 -m http.server` dans ce dossier et ouvre <http://localhost:8000>, puis choisis **FR** en haut de la page. Les traductions et nouvelles idées sont les bienvenues !

### 🇩🇪 Auf Deutsch

*Pulpos Strom-Abenteuer*: ein spielerisches, interaktives Handbuch für Experimentierkästen zu Elektrizität & Magnetismus, für Kinder von 8–10 Jahren. Pulpo, der Krake, führt das Kind von Mission zu Mission: Geschichte, Experiment am Bildschirm, Aufbau mit dem echten Kasten, Rätsel und Zeichnung. Zum Spielen in diesem Ordner `python3 -m http.server` starten, <http://localhost:8000> öffnen und oben **DE** wählen. Übersetzungen und Ideen sind herzlich willkommen!
