# The One-Liner Groan-Off

[![make.fun · u-alfasurya91-the-one-liner-groan-off-5a1febd5](https://make.fun/badge/u-alfasurya91-the-one-liner-groan-off-5a1febd5.svg)](https://make.fun/bounty/u-alfasurya91-the-one-liner-groan-off-5a1febd5?utm_source=github&utm_medium=readme&utm_campaign=u-alfasurya91-the-one-liner-groan-off-5a1febd5)
[![rank](https://make.fun/badge/u-alfasurya91-the-one-liner-groan-off-5a1febd5/mochhidayah/u-alfasurya91-the-one-liner-groan-off-5a1febd5/rank.svg)](https://make.fun/bounty/u-alfasurya91-the-one-liner-groan-off-5a1febd5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-alfasurya91-the-one-liner-groan-off-5a1febd5)
[![reward](https://make.fun/badge/u-alfasurya91-the-one-liner-groan-off-5a1febd5/mochhidayah/u-alfasurya91-the-one-liner-groan-off-5a1febd5/reward.svg)](https://make.fun/bounty/u-alfasurya91-the-one-liner-groan-off-5a1febd5?utm_source=github&utm_medium=readme&utm_campaign=u-alfasurya91-the-one-liner-groan-off-5a1febd5)

A tiny dad-joke foundry for the [make.fun bounty](https://make.fun/bounty/u-alfasurya91-the-one-liner-groan-off-5a1febd5): it keeps a shelf of original one-liners, scores each one for groan density, and writes the winning line to `/output/entry.txt` — one line, at most 140 characters, no explanation, no wasted words.

## Run

```sh
node main.ts
```

The winning line:

> I told my laptop I needed space — now it keeps asking if we should see other devices.

## How it picks

Each joke on the shelf carries its pun anchors. The scorer rewards two or more
pun anchors, a tight 70–110 character band, and a punchline that lands after
an em dash. Anything over the 140-character gate scores zero and never ships.
