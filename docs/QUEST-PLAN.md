# Pulpo's Power Quests — kit research & mission plan

Interactive HTML mission pages for the EUDAX electricity & magnetism kit, for kids aged 8–10.
Guide: **Pulpo**, a big yellow octopus. This file covers what's in the kit, the story, and the full list of missions.

---

## 1. Which kit this is

Two sources describe the same family of kits: green or teal plastic modules, each with red and black screw terminals, joined with alligator-clip wires and powered by AA batteries.

| Source | What it gave us |
|---|---|
| [manuals.plus — EUDAX DCXQTZ](https://manuals.plus/ae/1005003115531672) | Full parts list, specs, safety rules, and a list of 34 experiments. Box is 41×28×8 cm, 1.7 kg, in a zip carry case. |
| [Scribd — "Electricity & Magnetism Experiment kit" (Mysterystone)](https://www.scribd.com/document/774015496/Electricity-Magnetism-Experiment-Kit) | A 30-page photo manual with a labelled parts sheet and 23 chapters. The modules look the same, but some parts differ. |

Retail listings agree on the rest. The small "Basic" EUDAX kit has 17 units and only covers series and parallel circuits. The big box has "56 electrical + 21 magnetic components". It runs on AA batteries, which are **not included**. Listings disagree on how many: 2 or 3.
Reviews say the same thing over and over: **the parts are good, but the instructions are poor.** That is the gap this project fills.

> ⚠️ **Please confirm your box.** The two manuals differ on a few parts. Missions that need one of those parts are marked 🅴 (EUDAX list only) or 🅼 (Mysterystone list only). A photo of your open case would settle it.

## 2. Parts inventory (the merged list)

**Power**
- Battery holders ×3 (AA; they clip together into a pack)
- Solar panel 🅴
- Hand-crank generator
- Copper and zinc electrodes, ×4 each (for a fruit battery)

**Paths & control**
- Alligator-clip wires, plus plain wires
- Single-pole switches ×2 (knife switch)
- Single/double-pole switch (two-way, used for the stair-light circuit)
- Magnetic switch (reed switch) 🅼
- U-shaped cross conductor / copper rod

**Things that do something**
- Bulb sockets ×3, with bulbs 2.5 V ×3 and 3.8 V ×3
- LED (one-way / "unidirectional")
- Light-controlled LED 🅼
- Buzzer
- Open DC motor
- Motor with fan blade
- Solar motor 🅴
- Electric bell + solenoid module

**Resistance & measuring**
- Ammeter (0.6 A / 3 A)
- Voltmeter (3 V / 15 V)
- Fixed resistor module, "unknown" resistor
- Sliding rheostat (potentiometer)
- Resistance-law rail (copper guide rail)
- Joule's-law heating module 🅼

**Magnetism**
- Bar magnet, U (horseshoe) magnet
- Ring magnets, small square magnets ×2, small round magnets ×3
- Compass(es)
- Box of iron filings
- Electromagnet coil + iron core
- Double-rail electromagnetic-induction module (also shows the force on a current-carrying wire)
- Stand

**Static electricity**
- Glass rod + black plastic rod
- Silk cloth, wool / fur
- Electroscope 🅼

**Vehicles & extras**
- Small magnet car
- Multifunction car chassis 🅴
- Fan propellers
- Screwdriver, wrench, assorted small parts

**Safety rules (from the manuals; they go into Mission 0)**
- Never use a wall socket. Batteries only.
- Never connect a wire straight from + to − with nothing in between (a short circuit).
- Open the switch when you're done.
- Magnets pinch fingers and hurt phones.
- Keep small parts away from little siblings.
- Take the batteries out after use.

## 3. The story frame

**Voltopia, Pulpo's reef city, has gone dark.** A storm scrambled every wire on the seabed. Pulpo has 8 arms, so he can hold 8 wires at once, but he needs a **Spark Cadet** (the child) to bring the city back, one district at a time.

- Every mission switches on one building in Voltopia. The home page is a map of the city that **lights up** as missions are finished.
- Pulpo's quirks: he counts on his arms, says "Holy calamari!", and gets things comically wrong so the kid can correct him. His suckers stick to magnets, and he's scared of short circuits ("they make my ink squirt!").
- Missions are grouped into 4 reef zones. Each zone ends with a **boss quest**: a challenge with no step-by-step instructions.

## 4. Mission list

Each mission is one HTML page, and each page follows the same loop:

1. **Hook**: a short animated story beat.
2. **Pulpo explains**: speech bubbles, one idea at a time.
3. **Play it**: an on-screen simulator. The kid drags wires and flips switches.
4. **Build it**: the same circuit on the real kit, with a checklist.
5. **Mystery question**: predict → test → explain.
6. **Draw it**: a drawing task.
7. **Badge + light-up** of a building on the city map.

### Zone 1 — The Spark Shallows (what electricity is)

| # | Mission | Concept | Kit parts | Draw it |
|---|---|---|---|---|
| 0 | **Unpack the Treasure Chest** | Name the parts, safety oath | Whole kit | Your 3 favourite parts, and what you think they do |
| 1 | **The Hair-Raising Rod** | Static electricity (charges attract and repel) | Glass rod, plastic rod, silk, wool, electroscope 🅼, paper bits | Charged rod pulling paper, drawn with + and − signs |
| 2 | **First Light** | A circuit must be a closed loop | Battery, switch, bulb, wires | Your circuit as a picture |
| 3 | **Pulpo's Secret Code** | Circuit symbols | — (the simulator does the work) | Mission 2 again, in symbols only |
| 4 | **Conductor Detective** | Conductors vs insulators | Circuit + test objects from home (coin, spoon, eraser, pencil lead, foil) | A "pass / blocked" chart |
| 🏆 | **Boss: The Lighthouse** | Make a lamp that switches on and off, with no instructions | — | Blueprint of the lighthouse |

### Zone 2 — The Coral Crossroads (paths for electricity)

| # | Mission | Concept | Kit parts | Draw it |
|---|---|---|---|---|
| 5 | **Conga Line vs Octopus Arms** | Series vs parallel: unscrew one bulb and see what happens | Batteries, 2–3 bulbs, wires | Both circuits side by side |
| 6 | **The Staircase Riddle** | Two-way switch: one light, two switches | 2-way switch + switch, bulb | Your house's stairs with the wiring |
| 7 | **The One-Way Door** | LED and diode polarity | LED, battery, wires | An arrow-door comic |
| 8 | **Treasure Chest Alarm** | Buzzer + magnetic (reed) switch 🅼 | Buzzer, reed switch, magnet | Alarm plan for your bedroom door |
| 9 | **Lemon Power** | Batteries are chemistry (galvanic cell) | Copper/zinc electrodes, lemons/potatoes, LED or voltmeter | A fruit-battery poster |
| 🏆 | **Boss: Voltopia Traffic Light** | Switch between red and green lights | 2-way switch, bulbs or LEDs | Traffic-light blueprint |

### Zone 3 — The Measuring Trench (how much electricity)

For ages 8–10 we use the **water-slide picture** for electricity: voltage = how high the slide is (the push), current = how many kids go down each second (the flow), resistance = how narrow the slide is. Ohm's law becomes a story, not a formula.

| # | Mission | Concept | Kit parts | Draw it |
|---|---|---|---|---|
| 10 | **Pulpo's Push-o-Meter** | Voltmeter: more batteries = more push | Voltmeter, 1–3 battery holders, bulb | Bar chart: batteries vs brightness |
| 11 | **The Flow Counter** | Ammeter: current is the same everywhere in a series loop | Ammeter, bulbs | Water-slide drawing of the loop |
| 12 | **The Dimmer Dial** | Resistance; rheostat as a dimmer | Rheostat, bulb, resistance rail | A dimmer for Pulpo's bedtime |
| 13 | **Sun Catcher** | Solar panel: light → electricity 🅴 / light-controlled LED 🅼 | Solar panel, solar motor | Voltopia's solar roof |
| 🏆 | **Boss: Brightness Race** *(bonus, ages 10+)* | Hands-on Ohm's law: measure V and I, spot the pattern | Meters, rheostat, resistors | A results table |

### Zone 4 — The Magnet Abyss (electricity ↔ magnetism)

| # | Mission | Concept | Kit parts | Draw it |
|---|---|---|---|---|
| 14 | **The Invisible Tentacles** | Magnetic fields, poles, iron-filing patterns | Bar and U magnets, iron filings, paper | The field lines you saw |
| 15 | **Never Get Lost** | Compass; make your own with a magnetised needle | Compass, needle, cork, water, magnet | Treasure map with a compass rose |
| 16 | **The Wire That Became a Magnet** | Oersted (a wire moves a compass) → electromagnet picks up paperclips | Compass, wire, electromagnet coil, batteries | Coil diagram: more turns = stronger |
| 17 | **Ding-Dong Doorbell** | How an electric bell works | Electric bell + solenoid module | Bell cutaway, step by step |
| 18 | **Spin Cycle** | DC motor; reverse the battery to reverse the spin | Motor + fan, batteries | A fan you'd invent |
| 19 | **Crank It Back!** | Generator: motion → electricity (the motor in reverse) | Hand-crank generator, bulb, induction module | Energy-chain comic: hand → crank → light |
| 🏆 | **Final Boss: Re-light Voltopia** | Free invention: a magnet car 🅴, wind trolley 🅴, or alarm + light combo | Anything | **Inventor's blueprint**, signed by the cadet |

That's **20 missions plus 4 bosses**. The core path for ages 8–9 is missions 0–12 and 14–19. Missions 13 and the Zone 3 boss are bonus.
Left out on purpose: Joule's law heating (hot wire, not a good fit for this age) and the full Ohm's law maths. Both are only hinted at in the bonus boss.

## 5. Page design (proposal for phase 2)

- **Pure HTML**: one file per mission, plus a shared `pulpo.css` and `quest.js`. No build step, and it works offline (open from a folder or a USB stick).
- **Pulpo** is an inline SVG drawn from the plush: a round yellow head, cream suckers, black dot eyes, and arms that wiggle on a CSS idle animation. He has 5 or 6 expressions (happy, shocked, thinking, ink-squirt, proud).
- **Simulator**: an SVG board where the kit's modules are drawn the way they really look (green bases, red and black terminals). The kid drags wire ends between terminals; the bulb glows and the motor spins only when the loop is right. A short circuit makes Pulpo squirt ink.
- **Real-kit checklist** with big tick boxes. **Draw it** uses a built-in canvas (pen, colours, symbol stamps) with "save picture", plus a printable PDF option for paper.
- **Progress** (badges and the lit-up city) is saved in the browser. It's per device, which is fine for a home kit.
- **Language**: short sentences, one new word per screen, the word in bold with its meaning in the same sentence, and a ★ "think about it" moment on every page.

## 6. Status & structure

**Built (EN / FR / DE):** the Voltopia map, plus Missions 2 (First Light), 3 (Secret Code), 4 (Conductor Detective) and 5 (Conga Line vs Octopus Arms).

```
index.html                 Voltopia map (add new mission pages to PAGES)
missions/mNN-*.html        one page per mission: scenes + mission logic
assets/quest.js            i18n loader, Pulpo, speech bubbles, sound, progress, scenes, badge, checklist, mystery
assets/circuit.js          interactive circuit board + brightness solver (series really is dimmer)
assets/art.js              kit-part pictures, circuit symbols, symbol diagrams
assets/drawpad.js          drawing pad with stamps + save as PNG
assets/quest.css           shared look
i18n/<lang>/common.js      shared strings (buttons, map, mission names)
i18n/<lang>/mNN.js         each mission's story and text
```

To add a language, copy `i18n/en/` to `i18n/<code>/`, translate the values and add the code to `LANGS` in `quest.js`. Anything left untranslated falls back to English.
There's no build step. The most reliable way to run it is a tiny local server (`python3 -m http.server` in this folder, then open http://localhost:8000).
