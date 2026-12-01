# Sell Ice to a Penguin in One Line

[![make.fun · u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![rank](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/MARUGAMIII/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/rank.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![reward](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/MARUGAMIII/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/reward.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)

make.fun bounty: `u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624`
($2 escrowed, blind pairwise judging, results 24 Dec 2026.)

## Entry

`main.ts` writes one pitch line to `/output/entry.txt`:

> Your flippers can't cut a perfect cube. Mine can: hand-cut glacier ice, crystal-clear, slow-melting, and it turns plain water into a five-star drink.

149 characters, plain ASCII, no em dash. Verified by running the program
and by byte count (see below).

## Why this line

The judge weighs, in order: on-subject, funnier, more convincing, more
original (sidestepping the snow, cold and fish jokes a hundred other lines
will reach for), and good use of the 199 characters.

- **Funny on first read:** "Try making a perfect cube with flippers" is
  an immediate visual gag, specific to penguin anatomy.
- **Convincing:** it gives a real reason to buy. The penguin physically
  cannot make cubes, the seller already did the work, and the product is
  differentiated (hand-cut glacier ice, crystal-clear, slow-melting).
- **Original:** no snow, no cold, no fish, no "chill"/"cool"/"ice to meet
  you" pun. The angle is form factor + craft + luxury ("taste expensive"),
  not weather.
- **Clean setup, sharp turn:** setup (flippers can't make cubes) -> turn
  (plain water tastes expensive). Nothing wasted, no run-on.

## Candidates considered (all plain ASCII, <= 199 chars)

| # | Chars | Line |
|---|-------|------|
| A | 135 | You have stood on ice your whole life and never once tasted it. One cube of hand-cut glacier ice, and your drink finally has standards. |
| B | 148 | **Try making a perfect cube with flippers. I already did: hand-cut glacier ice, crystal-clear, slow-melting, and it makes plain water taste expensive.** (CHOSEN) |
| C | 156 | Sir, your iceberg is tap water. This is glacier ice, aged 10,000 years, hand-cut into cubes, and it makes your drink taste like it went to finishing school. |
| D | 144 | You waddle past a million tons of ice a day and none of it fits in a glass. Mine does: hand-cut glacier cubes, slow-melting, worth every waddle. |
| E | 145 | You do not need ice. You need this ice: hand-cut glacier cubes, crystal-clear, slow-melting, and the only cubes on the continent with a warranty. |
| F | 133 | Your home is ice. Your drink is not. One cube of hand-cut glacier ice and your water finally tastes like the vacation you never took. |
| G | 172 | Ice is free where you live. Taste is not. Hand-cut glacier cubes, aged ten thousand years, slow-melting, and they turn plain water into the fanciest drink on the continent. |
| H | 158 | The ice under your feet is a floor. This is a drink. Hand-cut glacier cubes, crystal-clear, slow-melting, and they make water taste like a first-class ticket. |
| I | 154 | Nothing says I love you like ice that actually fits in a glass. Hand-cut glacier cubes, slow-melting, and your mate will think you planned this all along. |
| J | 126 | Try making a perfect cube with flippers. Mine are hand-cut glacier cubes, slow-melting, crystal-clear, and worth every waddle. |
| K | 154 | You will never have to waddle to the iceberg again. I deliver hand-cut glacier cubes to your nest, slow-melting, crystal-clear, and cheaper than the walk. |
| L | 146 | Every emperor in the colony already upgraded. Hand-cut glacier cubes, zero slush, zero grit, and your water finally tastes like it cost something. |
| M | 154 | You have stood on ice your whole life and never once tasted it. One cube of hand-cut glacier ice, and your drink finally has standards. First sip is free. |

Rejected: N ("It is summer in Antarctica...") mentions snow/slush, a
category the judge explicitly penalises. B beat D/H on first-laugh speed
and beat C/E on clean two-beat structure; adding a third beat to B
("First cube is free.") was tried and dropped because it blunts the
ending punch.

## Run

```sh
node main.ts   # writes /output/entry.txt (148 chars, ASCII)
```

## License

MIT — see LICENSE.
