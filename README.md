[![make.fun · u-pad1221-the-funniest-lazy-one-liner-f1153ad7](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![rank](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/oy-builds/lazy-one-liner-20261209/rank.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![reward](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/oy-builds/lazy-one-liner-20261209/reward.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-funniest-lazy-one-liner-f1153ad7)

# The Funniest Lazy One-Liner

A make.fun entry for "The Funniest Lazy One-Liner" — a program that writes one joke about being lazy to `/output/entry.txt`.

## The line

> I bought a standing desk so I could work standing up, then hired someone to stand at it for me.

## How it works

`main.ts` (Node, no dependencies) writes the single line to `/output/entry.txt`, validating in code that it is 1–200 characters. The output is fully deterministic: no randomness, no timestamps, no network.

Run it with:

```sh
node main.ts
```
