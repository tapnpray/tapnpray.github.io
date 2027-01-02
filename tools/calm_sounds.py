"""Turns the recordings made with Suno into the calm sounds in sounds/.

    pip install numpy scipy
    python3 tools/calm_sounds.py FOLDER [name ...]   # FOLDER holds the .wav files; needs ffmpeg

Music keeps its own length, with soft ends. The nature sounds are only about 13 seconds long, so the
good part of each is laid out in overlapping pieces, in changing order and sometimes with left and
right swapped, until there are three minutes: the same few seconds never come round in the same way.
They all end at the same quiet level, and each gets a much quieter copy in sounds/low/ for while Hope
reads, because an iPhone ignores the volume a web page asks for.
"""
import os, subprocess, sys, tempfile
import numpy as np
from scipy.io import wavfile

LOUDNESS, SECS = -26.0, 180  # LUFS (Hope is about -22.5), and seconds for the nature sounds
UNDER = -20.0  # dB, for the quiet copies: the same as CALM_UNDER in index.html
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "sounds")
# name: (file, title, None for music or the good part's (start, end), shortest and longest piece, overlap)
SOUNDS = {
    "piano": ("Quiet piano", None), "strings": ("Warm strings", None), "guitar": ("Gentle guitar", None),
    "campfire": ("Campfire", (0.1, 9.6, 5.0, 7.5, 1.5)), "waves": ("Ocean waves", (0.1, 12.6, 9.0, 12.0, 2.5)),
    "rain": ("Soft rain", (0.3, 16.0, 7.0, 11.0, 2.0)), "stream": ("Little stream", (0.1, 8.6, 5.0, 7.0, 1.5)),
    "night": ("Summer night", (0.1, 11.2, 7.0, 10.0, 2.0)),
}


def read(path):
    sr, x = wavfile.read(path)
    return sr, x / np.iinfo(x.dtype).max if x.dtype.kind == "i" else x.astype(float)


def ends(x, sr, rise, fall):
    t = np.arange(len(x)) / sr
    return x * (np.sin(np.clip(t / rise, 0, 1) * np.pi / 2) * np.sin(np.clip((t[-1] - t) / fall, 0, 1) * np.pi / 2))[:, None]


def music(x, sr):
    loud = np.flatnonzero(np.abs(x).max(axis=1) > 0.002)  # leave out silence at either end
    x = ends(x[loud[0]:loud[-1] + 1], sr, 0.05, 5)
    return np.concatenate([x, np.zeros((int(1.5 * sr), 2))])  # a breath before it repeats


def nature(x, sr, rng, start, end, short, long, over):
    n, o = int(SECS * sr), int(over * sr)
    out, at, last = np.zeros((n + int(long * sr) + 1, 2)), 0, -9.0
    up = np.sin(np.linspace(0, np.pi / 2, o))[:, None]  # equal power, so the join doesn't dip
    while at < n:
        secs = rng.uniform(short, long)
        begin = max((rng.uniform(start, end - secs) for _ in range(6)), key=lambda b: abs(b - last)) if at else start
        last = begin
        piece = x[int(begin * sr):int((begin + secs) * sr)].copy()
        if rng.random() < 0.5: piece = piece[:, ::-1].copy()
        piece[:o] *= up; piece[-o:] *= up[::-1]
        out[at:at + len(piece)] += piece
        at += len(piece) - o
    return ends(out[:n], sr, 2.5, 3)


def make(folder, name):
    title, plan = SOUNDS[name]
    sr, x = read(os.path.join(folder, title + ".wav"))
    x = nature(x, sr, np.random.default_rng(7), *plan) if plan else music(x, sr)
    with tempfile.TemporaryDirectory() as d:
        wav = os.path.join(d, "a.wav"); wavfile.write(wav, sr, x.astype(np.float32))
        log = subprocess.run(["ffmpeg", "-hide_banner", "-i", wav, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
        gain = LOUDNESS - float(log.rsplit("I:", 1)[1].split("LUFS")[0])
        # The limiter only ever touches a stray loud crackle.
        for to, less, rate in (("", 0, "96k"), ("low", UNDER, "64k")):
            os.makedirs(os.path.join(OUT, to), exist_ok=True)
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wav, "-af", f"volume={gain}dB,alimiter=limit=0.5:level=0,volume={less}dB", "-map_metadata", "-1", "-metadata", f"title={title}", "-metadata", "artist=Tap N Pray",
                            "-ar", "44100", "-c:a", "libmp3lame", "-b:a", rate, os.path.join(OUT, to, name + ".mp3")], check=True)
    print(f"{name}: {len(x) / sr:.0f} s, gain {gain:.1f} dB, peak before limiter {np.abs(x).max() * 10 ** (gain / 20):.2f}")


if __name__ == "__main__":
    for n in sys.argv[2:] or SOUNDS: make(sys.argv[1], n)
