# The Robots Moved In — One-Line Joke

[![make.fun · u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7](https://make.fun/badge/u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7.svg)](https://make.fun/bounty/u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7)
[![rank](https://make.fun/badge/u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7/aangerk/robots-moved-in-20261211/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7)
[![reward](https://make.fun/badge/u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7/aangerk/robots-moved-in-20261211/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7)

A program that writes one single-line joke about robots quietly taking over
everyday life to `/output/entry.txt`. See the bounty:
https://make.fun/bounty/u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7

## The joke

> My kettle lectures me on hydration, my vacuum judges my crumbs, and my car commutes without me — I used to own appliances, now I'm just the roommate they tolerate.

## How it works

`main.ts` runs on Node 22 with no imports, no network, no randomness and no
clock. It writes the joke — one line, no trailing newline — to
`/output/entry.txt`. The output is byte-identical on every run.

## Run

```sh
node main.ts
cat /output/entry.txt
```
