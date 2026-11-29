# Contributing to Pulpo's Power Quests

Thank you for helping kids fall in love with electricity! 🐙⚡
Pulpo's Power Quests is created and maintained by [wonderfull.ch](https://wonderfull.ch), which reviews and merges contributions and keeps the missions safe and accurate.
You don't need to be a programmer to help. Here are the most useful ways to contribute:

| I want to... | Start here |
|---|---|
| Report something broken or confusing | [Open a bug report](../../issues/new?template=bug.yml) |
| Share how a child got on with a mission | [Open a feedback issue](../../issues/new?template=feedback.yml) |
| Translate into my language | [Adding a language](#-adding-a-language) |
| Fix a typo or improve a translation | Edit the file in `i18n/<lang>/` and open a pull request |
| Build a new mission | [Adding a mission](#-adding-a-mission) |

## Running it locally

```bash
python3 -m http.server 8000     # then open http://localhost:8000
node tools/check-i18n.js        # checks every language has every string (needs Node 18+)
```

There's no build step and there are no dependencies.

## 🌍 Adding a language

All the text lives in `i18n/<language-code>/`, one file per page:
`common.js` (buttons, map, mission names) and `m02.js`, `m03.js`, ... (each mission's story).

1. Copy the folder `i18n/en/` to `i18n/<code>/`, for example `i18n/es/`.
2. In each file, change `Quest.i18n.add("en", ...)` to your code, for example `Quest.i18n.add("es", ...)`.
3. Translate the **values** (the text in quotes). Don't change the **keys** (the names before the `:`).
   Keep these exactly as they are:
   - `{placeholders}` such as `{n}` or `{name}`,
   - HTML tags such as `<b>…</b>`, `<i>…</i>` and `<span class="red-dot"></span>`,
   - `mood: "..."` values (they choose Pulpo's face: `happy`, `wow`, `think`, `oops`, `proud`).
4. Add your language to `LANGS` at the top of `assets/quest.js`, for example `es: "ES"`.
5. Run `node tools/check-i18n.js`. It tells you about anything missing.

Anything you haven't translated yet shows in English, so a partial translation still works.

**Tips for translators**
- Write for an 8-year-old: short sentences, one new word at a time, and explain each new word in the same sentence. It's fine to rewrite a joke so it's funny in your language rather than translating it word for word.
- Use words that include every child where your language allows it. For example, French uses *Capitaine*, and German uses *Funkenprofi* as the name Pulpo calls the child.
- Use the usual science words that schools in your country use (for example *Stromkreis* in German, *circuit* in French).

## 🧩 Adding a mission

Each mission is one self-contained page in `missions/`, built from shared pieces:

- `assets/quest.js`: `Quest.ready()` loads the text, `Guide.say()` makes Pulpo talk, `Flow` moves between scenes, plus `checklist()`, `mystery()`, `badgeSVG()`, `confetti()` and `Progress`.
- `assets/circuit.js`: `CircuitBoard`, the interactive board. Parts are `battery`, `switch`, `bulb` and `clips` (test clips that hold an object with a resistance). `board.solve()` gives you bulb brightness, so you can check what the child built.
- `assets/art.js`: kit-part pictures (`pic.*`), circuit symbols (`sym.*`) and `Art.diagram()` for symbol circuits.
- `assets/drawpad.js`: the drawing pad.

The easiest way to start is to copy a mission that's close to your idea (`m05-conga-vs-octopus.html` is a good template), plus its text files in `i18n/*/`.
Then add your page to `PAGES` in `index.html`. The mission list and its reasoning are in [`docs/QUEST-PLAN.md`](docs/QUEST-PLAN.md).

**Every mission follows the same loop**: story hook → Pulpo explains one idea → play it on screen → build it with the real kit → mystery (predict, test, explain) with a ★ reflection question → draw it → badge.

**Content rules**
- **Safety first.** Batteries only, never the wall socket. Show the safety oath (`build.safety`) before every real build. Never ask children to touch anything hot (we skip the Joule-heating experiment on purpose).
- **Facts must be true.** Simplify, but never say something false. Put new facts in the pull request description with a source.
- **One big idea per mission.** If there's a second idea, it belongs in another mission.
- **Every mission works without the kit too.** The on-screen part can stand alone, and the real build can be skipped.

## Pull requests

- Keep each pull request focused (one mission, one language, or one fix).
- Run `node tools/check-i18n.js` before you push. CI runs it too.
- Try your change at phone width as well as on a laptop.

By contributing, you agree that your code is released under the [MIT license](LICENSE) and your text and artwork under [CC BY 4.0](LICENSE-CONTENT.md).
