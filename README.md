# Riverbed Receipts — The Hundred-Play Pitch Jam

[![make.fun · u-stephenc98-the-hundred-play-pitch-jam-03cea4bd](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/verrysimatupang99/makefun-stephenc-hundred-12062154/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/verrysimatupang99/makefun-stephenc-hundred-12062154/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

One deterministic plain-text entry for make.fun's Hundred-Play Pitch Jam: a compact four-line pitch for **Riverbed Receipts**, a riverboat cargo game where every sacrifice becomes a persistent feature of the river the player must run again.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/path/to/output /opt/node22/bin/node main.ts
```

The program writes `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when the variable is unset), validating the required four labeled lines, 120-word ceiling, 800-byte cap, and exact newline layout before writing. The final artifact is 730 UTF-8 bytes, exactly 120 whitespace-delimited words, and exactly four lines.

## Source layout

- `main.ts` — program entrypoint, output handling, write verification, and failure reporting.
- `src/pitch.ts` — the four authored pitch lines as typed data.
- `src/format.ts` — canonical plain-text rendering.
- `src/rules.ts` — byte, character, word, line, label, whitespace, and hook-shape validation.
