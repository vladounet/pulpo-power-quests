# 🎙️ Voices

Every speech bubble can be spoken aloud, in every language, with Pulpo's moods. The site plays a clip when a bubble appears and types the text in time with the voice. Lines without a clip stay silent, so the site always works.

Audio is generated **locally** with [OmniVoice](https://github.com/k2-fsa/OmniVoice), using the `tts-omni` setup. No cloud and no API keys are involved. Generation runs on Apple Silicon (MPS).

## How the emotion works

OmniVoice has no "emotion" setting. Instead, it copies **how** a reference clip is spoken: the energy, the pitch movement and the pace. So:

1. We pick **one native base voice per language**: a French voice for French and a German voice for German. Each one is designed directly in its own language. Cloning an English voice into German keeps the English accent ("a Brit trying to speak German"), so the generator never borrows another language's voice. Pick the three so they feel like the same character: same age, same pitch, same cheekiness.
2. From each language's base voice, we record **one acted clip per mood**: `happy`, `wow`, `think`, `oops` and `proud`. The sample sentences in `voice.json` are written to carry the emotion ("Whoa! Did you see that?…", "Uh-oh… oh no, no, no…").
3. Every line in `i18n/` already has a `mood` (it also sets Pulpo's face). The generator clones from the clip for that mood, and also applies a per-mood **speed**.
4. Optional: `--tags` adds OmniVoice's non-verbal tags at the start of a line (`[surprise-wa]` for wow, `[question-ah]` for think, `[surprise-oh]` for oops). Try them on a few lines first, because `[laughter]` is known to garble.

For the most character, have a **native speaker of each language record the mood clips**, acting them out like Pulpo would, and put them in `characters/pulpo/voice/refs/<lang>/<mood>.wav`. The clone copies your acting.

## Workflow

```bash
TTS_PY=/Users/orion/code/tools/tts-omni/python/.venv/bin/python

node tools/voice/extract-lines.js electrikit         # 0. collect all spoken lines → .work/voice/electrikit/lines/<lang>.jsonl
$TTS_PY tools/voice/generate.py design               # 1. 6 NATIVE candidates per language → characters/pulpo/voice/candidates/<lang>/base-*.wav
#    for each language, copy your favourite: e.g. base-3 → voice/refs/fr/base.wav (+ base.txt)
V=characters/pulpo/voice; mkdir -p $V/refs/fr && cp $V/candidates/fr/base-3.wav $V/refs/fr/base.wav && cp $V/candidates/fr/base-3.txt $V/refs/fr/base.txt
$TTS_PY tools/voice/generate.py refs                 # 2. 3 takes per mood, cloned from each language's base → characters/pulpo/voice/candidates/<lang>/
#    copy the best take of each to characters/pulpo/voice/refs/<lang>/<mood>.wav (+ .txt)
$TTS_PY tools/voice/generate.py lines --lang en --only m02 --limit 5   # 3a. try a few lines first
$TTS_PY tools/voice/generate.py lines                # 3b. everything → courses/electrikit/audio/<lang>/<id>.mp3 + manifest.json
```

- **Change a sentence, and only that line is redone.** Each clip is named after a hash of its language and text. Re-run steps 0 and 3: existing clips are skipped, and `--prune` deletes clips for sentences that no longer exist.
- **Try a different voice** with `generate.py design --instruct "female, young adult, high pitch"`. The words OmniVoice understands are male/female, child/teenager/young adult/middle-aged/elderly, very low pitch … very high pitch, and whisper.
- **Lines with `{placeholders}`** (like "Wire {n} clipped!") change at runtime, so they aren't pre-recorded and stay silent.
- **Size:** about 200 lines per language, roughly 5–8 MB of MP3 per language at 40 kbps.

Commit `characters/<c>/voice/refs/` and `courses/<course>/audio/` once you're happy with the voice. `characters/<c>/voice/candidates/` and `.work/` are scratch areas and are git-ignored. Add `--course <id>` to work on another course; the course's `character` picks the voice pack.

## Hosting the clips on a CDN

`courses/<course>/audio/` can be uploaded as it is to any bucket (for example the wonderfull.ch CDN). Then set the address in `course.js`:

```js
voice: { base: "https://cdn.wonderfull.ch/quests/electrikit/audio/" }
```

- The bucket must send `Access-Control-Allow-Origin: *` for `manifest.json` (the browser reads it with `fetch`). The mp3 files themselves need no CORS.
- Clip names are a hash of the text, so they never change: cache them forever, and upload only the new ones.
- Nothing breaks if the CDN is slow or a file is missing. The manifest has a 3-second limit; a language without a manifest, or a missing clip, just shows the text with no play button.
