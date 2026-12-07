# Bark Bottler — The Hundred-Play Pitch Jam

A deterministic plain-text entry for make.fun's Hundred-Play Pitch Jam: a four-line pitch for **Bark Bottler**, a compact stealth-puzzle game about bottling sounds, spending them once, and living with the silences left behind.

[![make.fun · u-stephenc98-the-hundred-play-pitch-jam-03cea4bd](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/verrysimatupang99/makefun-stephenc-hundred-12062154/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/verrysimatupang99/makefun-stephenc-hundred-12062154/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

## Run

```sh
MAKEFUN_OUTPUT_DIR=/path/to/output /opt/node22/bin/node main.ts
```

The program writes `$MAKEFUN_OUTPUT_DIR/entry.txt`, or `/output/entry.txt` when the variable is unset. It validates the artifact before writing: exactly four labeled lines, one hook sentence, at most 120 whitespace-delimited words, at most 800 UTF-8 bytes, Unix newlines, and a read-back check after writing.

## Source layout

- `main.ts` — program entrypoint, output-directory handling, write verification, and failure reporting.
- `src/pitch.ts` — the authored four-part game pitch as typed data.
- `src/render.ts` — canonical plain-text rendering.
- `src/validate.ts` — independent constraint inspection and measurement.
