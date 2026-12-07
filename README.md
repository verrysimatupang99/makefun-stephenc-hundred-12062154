# Mothwire — The Hundred-Play Pitch Jam

A deterministic plain-text entry for make.fun's Hundred-Play Pitch Jam: a four-line pitch for **Mothwire**, a one-screen musical stealth game about a moth playing spiderwebs like harps while every useful note sharpens the spider's aim.

[![make.fun · u-stephenc98-the-hundred-play-pitch-jam-03cea4bd](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/verrysimatupang99/makefun-stephenc-hundred-12062154/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/verrysimatupang99/makefun-stephenc-hundred-12062154/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

## Iteration hypothesis

Round evidence favored the earlier **Mothwire** pitch (round 2: rank 26, score 681481) over the sound-bottling replacement (round 4: rank 492, score 512359). This version preserves the proven spiderweb-harp fantasy and sharpens the replay claim into an adaptive loop: snapped strands regrow out of tune, rescued fireflies return as lookouts, and the spider remembers repeated rhythms.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/path/to/output /opt/node22/bin/node main.ts
```

The program writes `$MAKEFUN_OUTPUT_DIR/entry.txt`, or `/output/entry.txt` when the variable is unset. It validates the artifact before writing: exactly four labeled lines, one hook sentence, at most 120 whitespace-delimited words, at most 800 UTF-8 bytes, Unix newlines, judge-facing replay evidence, and a read-back check after writing.

The verified artifact is 730 UTF-8 bytes, 119 whitespace-delimited words, and exactly four lines: inside both the 120-word ceiling and the sealed gate's 800-byte constraint.

## Source layout

- `main.ts` — program entrypoint, output-directory handling, write verification, and failure reporting.
- `src/pitch.ts` — the authored four-part game pitch as typed data.
- `src/render.ts` — canonical plain-text rendering.
- `src/validate.ts` — byte, word, line, label, whitespace, newline, and hook-shape validation.
- `src/rubric.ts` — regression checks for the judge-visible qualities this entry depends on: small scope, explicit first-30-second action, quantified variety, persistent consequences, adaptive opposition, and a concrete hundred-play pull.
