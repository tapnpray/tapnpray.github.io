# Read-aloud audio credits

## Text
King James Version (1611/1769). Public domain.

## Voice: Hope
Every recording in `kjv/heart/` is spoken by **Hope**, the Kokoro text-to-speech voice
`af_heart`. It's the same narrator the Walk with Jesus game uses as its default.

- Model: Kokoro-82M by hexgrad, Apache License 2.0. The voices are also Apache 2.0, so the
  recordings can be shipped with the site, including commercially.
- Run with the `kokoro-onnx` package (MIT License) and its v1.0 model files
  (`kokoro-v1.0.onnx`, `voices-v1.0.bin`).
- Settings: speed 0.9, each verse spoken separately with a 0.55 s pause between verses,
  48 kbps mono MP3 at 24 kHz. A few names are spelled out phonetically for the voice (see
  `RESPELL` in `tools/hope_tts.py`).

Matthew 1-4, Mark 1 and Luke 1, 2 and 5 are the recordings from Walk with Jesus (same voice
and settings). The rest were made with `tools/hope_tts.py` on 2026-12-18.

## What's here
- `kjv/heart/<book>-<chapter>.mp3`: one file per chapter of Matthew, Mark, Luke and John.
  Each starts with the chapter name ("Matthew, chapter 5."). The `.json` file beside it holds
  the verse start times in seconds.
- `kjv/heart/daily/<reference>.mp3`: one file per curated daily verse in
  `BIBLE/KJV/daily.json`: the verse, then its reference.
- `index.json`: the list the site reads. Rebuild it with `python3 tools/hope_tts.py index`.

- `bible.json`: the length and verse start times of every other chapter. Those 1,100 recordings
  were made with the same script and settings on 2027-01-01 and 02. They are too big for this
  repository, so they are in the `tapnpray-audio` bucket at Cloudflare R2, under `kjv/heart/`, and
  are served from https://tapnpray-audio.tapnpray.workers.dev. Rebuild the list from a folder of
  their `.json` files with `python3 tools/hope_tts.py bible --from DIR`.

## Adding more
If curated verses are added to `daily.json`, run `python3 tools/hope_tts.py daily --model DIR`
and then `python3 tools/hope_tts.py index`. To add a book, run
`python3 tools/hope_tts.py chapters --model DIR <Book>` and then `index`. Setup steps are at
the top of the script.
