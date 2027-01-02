#!/usr/bin/env python3
# © 2026–2027 Tap N Pray, https://tapnpray.com. Terms: LICENSE.md
"""Make TapNPray's "Hope" read-aloud audio with Kokoro text-to-speech.

Hope is Kokoro-82M's af_heart voice, the same narrator as the Walk with Jesus game
(kokoro-onnx, v1.0 model, 0.9x speed, 48 kbps mono MP3). Kokoro is Apache 2.0.

Setup (once):
    pip install kokoro-onnx soundfile
    curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
    curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
    ffmpeg must be on PATH.

Usage (from the site folder):
    python3 tools/hope_tts.py chapters --model DIR Matthew Mark Luke John
    python3 tools/hope_tts.py daily --model DIR
    python3 tools/hope_tts.py bible --from DIR # audio/bible.json, for chapters kept in storage
    python3 tools/hope_tts.py index            # rebuild audio/index.json from the sidecars

Chapters go to audio/kjv/heart/<book>-<chapter>.mp3, each with a .json sidecar holding the
verse start times in seconds. Daily verses go to audio/kjv/heart/daily/<slug>.mp3.
Files that already exist are skipped, so the script can be stopped and run again.
"""
import argparse, json, os, re, subprocess, sys, tempfile
import numpy as np

SR = 24000
VOICE = "af_heart"
SPEED = 0.9
LEAD, AFTER_INTRO, BETWEEN, TAIL = 0.4, 0.8, 0.55, 1.0

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BIBLE = os.path.join(ROOT, "BIBLE", "KJV", "KJV_bible.json")
DAILY = os.path.join(ROOT, "BIBLE", "KJV", "daily.json")
OUT = os.path.join(ROOT, "audio", "kjv", "heart")

# Names the voice says badly, spelled the way they sound.
RESPELL = {
    "Esaias": "Ee-zay-us", "Zabulon": "Zab-yoo-lon", "Nephthalim": "Nef-tha-lim",
    "Capernaum": "Ka-per-nay-um", "Zebedee": "Zeb-uh-dee", "Decapolis": "Dee-kap-oh-lis",
}
ORDINAL = {"1": "First", "2": "Second", "3": "Third"}


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def spoken_book(book):
    m = re.match(r"^([123]) (.+)$", book)
    return f"{ORDINAL[m.group(1)]} {m.group(2)}" if m else book


def clean(text):
    for k, v in RESPELL.items():
        text = re.sub(rf"\b{k}\b", v, text)
    return text.replace("(", ", ").replace(")", ", ")


def load_kokoro(model_dir, threads):
    import onnxruntime as ort
    from kokoro_onnx import Kokoro
    opts = ort.SessionOptions()
    if threads:
        opts.intra_op_num_threads = threads
    sess = ort.InferenceSession(os.path.join(model_dir, "kokoro-v1.0.onnx"), opts,
                                providers=["CPUExecutionProvider"])
    return Kokoro.from_session(sess, os.path.join(model_dir, "voices-v1.0.bin"))


def say(k, text):
    samples, sr = k.create(clean(text), voice=VOICE, speed=SPEED, lang="en-us")
    assert sr == SR
    return np.asarray(samples, dtype=np.float32)


def silence(sec):
    return np.zeros(int(round(sec * SR)), dtype=np.float32)


def write_mp3(samples, path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    pcm = (np.clip(samples, -1, 1) * 32767).astype("<i2").tobytes()
    tmp = f"{path}.{os.getpid()}.part.mp3"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "1",
                    "-i", "-", "-c:a", "libmp3lame", "-b:a", "48k", "-map_metadata", "-1", tmp],
                   input=pcm, check=True)
    os.replace(tmp, path)


def do_chapters(k, books, bible):
    for book in books:
        chapters = bible[book]
        for ch in sorted(chapters, key=int):
            base = os.path.join(OUT, f"{slug(book)}-{ch}")
            if os.path.exists(base + ".mp3") and os.path.exists(base + ".json"):
                continue
            parts = [silence(LEAD), say(k, f"{spoken_book(book)}, chapter {ch}."), silence(AFTER_INTRO)]
            pos = sum(len(p) for p in parts)
            starts = []
            verses = chapters[ch]
            for i, v in enumerate(sorted(verses, key=int)):
                if i:
                    parts.append(silence(BETWEEN)); pos += int(round(BETWEEN * SR))
                starts.append(round(pos / SR, 2))
                a = say(k, verses[v]); parts.append(a); pos += len(a)
            parts.append(silence(TAIL)); pos += int(round(TAIL * SR))
            write_mp3(np.concatenate(parts), base + ".mp3")
            with open(base + ".json", "w") as f:
                json.dump({"file": f"{slug(book)}-{ch}.mp3", "verses": starts,
                           "duration": round(pos / SR, 2)}, f)
            print(f"{book} {ch}: {len(starts)} verses, {pos / SR:.0f} s", flush=True)


def do_daily(k, daily):
    for ref, text in daily.items():
        path = os.path.join(OUT, "daily", slug(ref) + ".mp3")
        if os.path.exists(path):
            continue
        m = re.match(r"^(.+) (\d+):(\d+)$", ref)
        spoken_ref = f"{spoken_book(m.group(1))}, chapter {m.group(2)}, verse {m.group(3)}."
        audio = np.concatenate([silence(0.25), say(k, text), silence(0.7), say(k, spoken_ref), silence(0.4)])
        write_mp3(audio, path)
        print(f"daily {ref}", flush=True)


def do_index(bible, daily):
    chapters = {}
    for name in sorted(os.listdir(OUT)):
        if not name.endswith(".json"):
            continue
        rec = json.load(open(os.path.join(OUT, name)))
        b, ch = name[:-5].rsplit("-", 1)
        book = next(x for x in bible if slug(x) == b)
        chapters[f"{book} {ch}"] = rec
    have = {r: f"daily/{slug(r)}.mp3" for r in daily
            if os.path.exists(os.path.join(OUT, "daily", slug(r) + ".mp3"))}
    index = {
        "note": "Hope read-aloud audio (Kokoro TTS voice af_heart, Apache 2.0). Paths are relative to audio/kjv/heart/. "
                "Verse start times are in seconds. Made with tools/hope_tts.py.",
        "narrator": {"id": "heart", "name": "Hope", "credit": "Hope (Kokoro TTS voice af_heart, Apache 2.0)"},
        "chapters": chapters,
        "daily": have,
    }
    path = os.path.join(ROOT, "audio", "index.json")
    with open(path, "w") as f:
        json.dump(index, f, separators=(",", ":"))
    print(f"index: {len(chapters)} chapters, {len(have)} daily verses -> {path}")


def do_bible(bible, src):
    """audio/bible.json: length and verse starts of the chapters kept in storage, not in the repo."""
    out = {}
    for book, chapters in bible.items():
        if os.path.exists(os.path.join(OUT, f"{slug(book)}-1.json")):
            continue  # kept with the site, listed in index.json
        rows = []
        for ch in sorted(chapters, key=int):
            rec = json.load(open(os.path.join(src, f"{slug(book)}-{ch}.json")))
            v = rec["verses"]
            if len(v) != len(chapters[ch]) or v != sorted(v) or v[-1] >= rec["duration"]:
                sys.exit(f"{book} {ch}: the verse times don't fit the chapter")
            rows.append([round(rec["duration"], 1), [round(t, 1) for t in v]])
        out[book] = rows
    path = os.path.join(ROOT, "audio", "bible.json")
    with open(path, "w") as f:
        json.dump(out, f, separators=(",", ":"))
    print(f"bible: {len(out)} books, {sum(map(len, out.values()))} chapters -> {path}")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("mode", choices=["chapters", "daily", "index", "bible"])
    ap.add_argument("books", nargs="*")
    ap.add_argument("--model", default=".", help="folder holding kokoro-v1.0.onnx and voices-v1.0.bin")
    ap.add_argument("--from", dest="src", help="bible: folder holding the chapters' .json files")
    ap.add_argument("--threads", type=int, default=0)
    a = ap.parse_args()
    bible = json.load(open(BIBLE))
    daily = json.load(open(DAILY))
    if a.mode == "index":
        do_index(bible, daily); return
    if a.mode == "bible":
        if not a.src:
            sys.exit("name the folder of .json files with --from")
        do_bible(bible, a.src); return
    k = load_kokoro(a.model, a.threads)
    if a.mode == "chapters":
        if not a.books:
            sys.exit("name the books, e.g. Matthew Mark Luke John")
        do_chapters(k, a.books, bible)
    else:
        do_daily(k, daily)


if __name__ == "__main__":
    main()
