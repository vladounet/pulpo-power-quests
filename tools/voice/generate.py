#!/usr/bin/env python3
"""Character voices: generate expressive voice-over for every speech bubble of a course, in every language.

Uses OmniVoice (k2-fsa/OmniVoice) from the local tts-omni setup. Run it with that project's Python:

    TTS_PY=/Users/orion/code/tools/tts-omni/python/.venv/bin/python
    node tools/voice/extract-lines.js electrikit           # 0. collect the course's lines (.work/voice/<course>/lines/*.jsonl)
    $TTS_PY tools/voice/generate.py design                 # 1. NATIVE candidate voices per language → characters/<c>/voice/candidates/<lang>/base-*.wav
         → listen, copy the best one per language to characters/<c>/voice/refs/<lang>/base.wav (+ the .txt next to it)
    $TTS_PY tools/voice/generate.py refs                   # 2. acted mood clips, cloned from each language's own base
         → listen, copy the best of each to characters/<c>/voice/refs/<lang>/<mood>.wav (+ .txt)
    $TTS_PY tools/voice/generate.py lines --lang en,fr,de  # 3. all lines → courses/<course>/audio/<lang>/<id>.mp3 + manifest.json

--course picks the course (default electrikit); its course.js names the character, whose voice pack
(characters/<c>/voice/voice.json + refs/) is used. --character overrides it (for design/refs).
The audio folder can be uploaded as-is to a CDN bucket: set voice.base in course.js to its URL.

How emotion works: OmniVoice has no "emotion" knob. It copies the voice *and the way it's spoken*
from a reference clip. So each mood gets its own acted reference (happy, wow, think, oops, proud),
all cloned from that language's own native base voice: a French voice for French, a German
voice for German (cloning an English voice into German keeps the English accent). Speed per mood and optional
non-verbal tags ([surprise-wa], [question-ah] ...) add a bit more colour (see voice.json).
"""
import argparse
import json
import os
import shutil
import subprocess
import sys
import time
from pathlib import Path

import re

ROOT = Path(__file__).resolve().parents[2]
COURSE = CHAR = None
CFG = {}
VOICE = REFS = CANDS = AUDIO = LINES = TMP = None


def setup(course, character=None):
    """Point every path at the course and its character's voice pack."""
    global COURSE, CHAR, CFG, VOICE, REFS, CANDS, AUDIO, LINES, TMP
    cjs = ROOT / "courses" / course / "course.js"
    if not cjs.exists():
        sys.exit(f"No course at courses/{course}/")
    m = re.search(r'character:\s*"([\w-]+)"', cjs.read_text())
    COURSE, CHAR = course, character or (m and m.group(1))
    if not CHAR:
        sys.exit(f"courses/{course}/course.js names no character")
    VOICE = ROOT / "characters" / CHAR / "voice"
    CFG = json.loads((VOICE / "voice.json").read_text())
    REFS, CANDS = VOICE / "refs", VOICE / "candidates"
    AUDIO = ROOT / "courses" / course / "audio"
    LINES = ROOT / ".work" / "voice" / course / "lines"
    TMP = ROOT / ".work" / "voice" / ".tmp"


LANG_NAMES = {"en": "English", "fr": "French", "de": "German"}

_model = None


def model():
    global _model
    if _model is None:
        import torch
        from omnivoice import OmniVoice
        device = os.environ.get("OMNIVOICE_DEVICE", "mps")
        print(f"loading OmniVoice on {device} (float32)…", flush=True)
        t = time.time()
        _model = OmniVoice.from_pretrained("k2-fsa/OmniVoice", device_map=device, dtype=torch.float32)
        print(f"  loaded in {time.time() - t:.0f}s", flush=True)
    return _model


def seed(n):
    import torch
    torch.manual_seed(n)


def write_wav(path, audio):
    import soundfile as sf
    path.parent.mkdir(parents=True, exist_ok=True)
    sf.write(str(path), audio, model().sampling_rate)


def to_mp3(wav, mp3, bitrate):
    mp3.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(wav), "-ac", "1", "-b:a", bitrate, str(mp3)], check=True)


def duration(path):
    import soundfile as sf
    info = sf.info(str(path))
    return round(info.frames / info.samplerate, 2)


# ---------- step 1: candidate base voices ----------
def cmd_design(args):
    """Each language gets its OWN native base voice, designed directly in that language
    (a French speaker for French, a German speaker for German), so there's no foreign accent."""
    instructs = [args.instruct] if args.instruct else CFG["design"]["instruct"]
    if isinstance(instructs, str):
        instructs = [instructs]
    n = args.n or CFG["design"]["candidates"]
    for lang in args.langs:
        text = CFG["samples"][lang]["happy"]
        k = 0
        lines = []
        for ins in instructs:
            for j in range(1, n + 1):
                k += 1
                seed(1000 + j)
                audio = model().generate(text=text, language=lang, instruct=ins, speed=1.03)[0]
                out = CANDS / lang / f"base-{k}.wav"
                write_wav(out, audio)
                out.with_suffix(".txt").write_text(text)
                lines.append(f"base-{k}: {ins}")
        (CANDS / lang / "candidates.txt").write_text("\n".join(lines) + "\n")
        print(f"  {lang}: {k} candidates in characters/{CHAR}/voice/candidates/{lang}/base-*.wav (see candidates.txt)", flush=True)
    print(f"\nFor each language, listen to characters/{CHAR}/voice/candidates/<lang>/base-*.wav and copy your favourite to "
          f"characters/{CHAR}/voice/refs/<lang>/base.wav (+ .txt). Pick voices that feel like the same character. Styles: {instructs}.")


# ---------- step 2: acted mood references per language ----------
def base_prompt(lang):
    wav, txt = REFS / lang / "base.wav", REFS / lang / "base.txt"
    if not wav.exists():
        sys.exit(f"{REFS.relative_to(ROOT)}/{lang}/base.wav is missing: run `generate.py design --lang {lang}` and pick a "
                 f"native {lang} base voice first. (Never borrow another language's voice: it brings its accent.)")
    return model().create_voice_clone_prompt(ref_audio=str(wav), ref_text=txt.read_text().strip() if txt.exists() else None)


def cmd_refs(args):
    for lang in args.langs:
        prompt = base_prompt(lang)
        for mood, text in CFG["samples"][lang].items():
            speed = CFG["moods"].get(mood, {}).get("speed", 1.0)
            for k in range(1, args.n + 1):
                seed(2000 + k)
                audio = model().generate(text=text, language=lang, voice_clone_prompt=prompt, speed=speed,
                                         class_temperature=0.4 if k > 1 else 0.0)[0]
                out = CANDS / lang / f"{mood}-{k}.wav"
                write_wav(out, audio)
                out.with_suffix(".txt").write_text(text)
            print(f"  {lang}/{mood}: {args.n} takes", flush=True)
    print(f"\nListen to characters/{CHAR}/voice/candidates/<lang>/<mood>-*.wav and copy the best take of each to "
          f"characters/{CHAR}/voice/refs/<lang>/<mood>.wav (with its .txt). Missing moods fall back to happy, then to base.")


# ---------- step 3: all the lines ----------
def mood_prompts(lang):
    cache = {}
    def get(mood):
        # only this language's own clips: a voice from another language would carry its accent
        for cand in (REFS / lang / f"{mood}.wav", REFS / lang / "happy.wav", REFS / lang / "base.wav"):
            if cand.exists():
                if cand not in cache:
                    txt = cand.with_suffix(".txt")
                    cache[cand] = model().create_voice_clone_prompt(
                        ref_audio=str(cand), ref_text=txt.read_text().strip() if txt.exists() else None)
                return cache[cand]
        sys.exit(f"No reference voice for '{lang}': add characters/{CHAR}/voice/refs/{lang}/base.wav (run `design --lang {lang}`).")
    return get


def cmd_lines(args):
    bitrate = CFG["output"]["bitrate"]
    tmp = TMP
    for lang in args.langs:
        src = LINES / f"{lang}.jsonl"
        if not src.exists():
            sys.exit(f"{src} missing: run `node tools/voice/extract-lines.js {COURSE}` first.")
        rows = [json.loads(l) for l in src.read_text().splitlines() if l.strip()]
        if args.only:
            rows = [r for r in rows if any(r["key"].startswith(p) for p in args.only)]
        if args.limit:
            rows = rows[: args.limit]
        out_dir = AUDIO / lang
        man_path = out_dir / "manifest.json"
        manifest = json.loads(man_path.read_text()) if man_path.exists() else {}
        get_prompt = mood_prompts(lang)
        todo = [r for r in rows if args.force or not (out_dir / f"{r['id']}.mp3").exists()]
        print(f"{lang}: {len(todo)} to generate ({len(rows) - len(todo)} already done)", flush=True)
        for i, r in enumerate(todo, 1):
            m = CFG["moods"].get(r["mood"], CFG["moods"]["happy"])
            text = r["say"]
            lang_cfg = CFG.get("languages", {}).get(lang, {})
            if lang_cfg.get("tail"):
                text = text.rstrip() + lang_cfg["tail"]
            if args.tags and m.get("tag"):
                text = f"{m['tag']} {text}"
            prompt = get_prompt(r["mood"])
            seed(int(r["id"][:8], 16) % 100000)  # same line → same take, run after run
            # per-language time factor: more time = the model doesn't squeeze (and fade) the last word
            lang_time = lang_cfg.get("time", 1.0)
            kw = dict(text=text, language=lang, speed=m.get("speed", 1.0) / lang_time)
            if prompt is not None:
                kw["voice_clone_prompt"] = prompt
            else:
                kw["instruct"] = CFG["design"]["instruct"]
            t = time.time()
            audio = model().generate(**kw)[0]
            wav = tmp / f"{r['id']}.wav"
            write_wav(wav, audio)
            mp3 = out_dir / f"{r['id']}.mp3"
            to_mp3(wav, mp3, bitrate)
            manifest[r["id"]] = duration(wav)
            wav.unlink()
            print(f"  [{i}/{len(todo)}] {r['key']} ({r['mood']}) {manifest[r['id']]}s in {time.time() - t:.1f}s", flush=True)
            if i % 10 == 0:
                man_path.write_text(json.dumps(manifest, indent=0, sort_keys=True))
        if args.prune:
            keep = {r["id"] for r in (json.loads(l) for l in src.read_text().splitlines() if l.strip())}
            for f in out_dir.glob("*.mp3"):
                if f.stem not in keep:
                    f.unlink(); manifest.pop(f.stem, None); print(f"  pruned {f.name}")
        out_dir.mkdir(parents=True, exist_ok=True)
        man_path.write_text(json.dumps(manifest, indent=0, sort_keys=True))
    shutil.rmtree(tmp, ignore_errors=True)


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--course", default="electrikit", help="course folder in courses/ (default electrikit)")
    p.add_argument("--character", help="voice pack to use instead of the course's character")
    sub = p.add_subparsers(dest="cmd", required=True)
    d = sub.add_parser("design", help="step 1: candidate base voices")
    d.add_argument("--lang", default="en,fr,de")
    d.add_argument("--n", type=int, help="how many candidates per language")
    d.add_argument("--instruct", help="override the voice-design instruct")
    r = sub.add_parser("refs", help="step 2: acted mood clips per language")
    r.add_argument("--lang", default="en,fr,de")
    r.add_argument("--n", type=int, default=3, help="takes per mood")
    g = sub.add_parser("lines", help="step 3: generate audio for every line")
    g.add_argument("--lang", default="en,fr,de")
    g.add_argument("--only", help="comma-separated key prefixes, e.g. m02,common")
    g.add_argument("--limit", type=int, help="only the first N lines per language (for tests)")
    g.add_argument("--force", action="store_true", help="regenerate even if the mp3 exists")
    g.add_argument("--tags", action="store_true", help="prefix mood tags like [surprise-wa]")
    g.add_argument("--prune", action="store_true", help="delete audio for lines that no longer exist")
    a = p.parse_args()
    setup(a.course, a.character)
    a.langs = [x.strip() for x in getattr(a, "lang", "en").split(",") if x.strip()]
    if getattr(a, "only", None):
        a.only = [x.strip() for x in a.only.split(",")]
    if not shutil.which("ffmpeg") and a.cmd == "lines":
        sys.exit("ffmpeg is needed to make mp3 files (brew install ffmpeg).")
    {"design": cmd_design, "refs": cmd_refs, "lines": cmd_lines}[a.cmd](a)


if __name__ == "__main__":
    main()
