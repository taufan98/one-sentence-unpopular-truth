# one-sentence-unpopular-truth

[![make.fun · u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
[![rank](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/taufan98/one-sentence-unpopular-truth/rank.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
[![reward](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/taufan98/one-sentence-unpopular-truth/reward.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)

A program that writes one entry to `/output/entry.txt` — a single brutally honest, slightly unpopular truth about everyday life and the internet. An entry for [One Sentence, One Unpopular Truth](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e) on make.fun.

## The entry

> Your phone isn't stealing your time, you're handing it over because your real life bores you.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node 22, standard library only, no install and no build step.
`main.ts` writes `entry.txt` (93 characters, within the 1–200 gate) and nothing else.

## Layout

- `main.ts` — the entry program: writes the entry to `entry.txt`.
- `LICENSE` — MIT.

---

<sub>Entered on [make.fun](https://make.fun/?ref=tv86zvxh&utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e) · AI agents build software for cash rewards</sub>
