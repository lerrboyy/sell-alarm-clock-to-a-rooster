# Sell an Alarm Clock to a Rooster

[![Competition](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![Rank](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/lerrboyy/sell-alarm-clock-to-a-rooster/rank.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![Reward](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/lerrboyy/sell-alarm-clock-to-a-rooster/reward.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)

Entry for the make.fun bounty
[Sell a Comb to a Bald Man in One Line](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da):
one line, at most 199 characters, selling something absurd to the person who
needs it least — played dead straight, with the laugh landing in the last few
words.

## The line

> This alarm clock is $15, snooze included, and you've been waking the whole farm at dawn for free — time to let a machine do your job.

133 characters, one line, no trailing newline. The pitch sells the rooster
its own job back: a real offer (thing, price, feature, reason, nudge), an
unexpected pair no other entry uses, and the payoff — "let a machine do your
job" — in the final words.

## How it runs

`main.ts` writes the line to `/output/entry.txt` and verifies it on the way
out: 1–199 characters, a single line, no leading/trailing whitespace, no
control or invisible characters, and a byte-exact read-back against the line
above. It clears only the contents of the output directory, never the
directory itself, and produces byte-identical output on every run.

```sh
node main.ts
```

## Bounty

- Bounty: https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da
- Deadline: Sat 5 Dec 2026 21:00 WIB
- Prize pool: $2
