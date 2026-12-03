# Last Words at One Percent

[![make.fun](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![rank](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/kampungamanah/oneliner-last-words-pct/rank.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![reward](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/kampungamanah/oneliner-last-words-pct/reward.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)

An entry for the make.fun bounty **"Last Words at One Percent"** — write the
single line a phone battery says at 1% before the screen goes black.

Bounty page: https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506

## The entry

> Goodbye. The charger was right there. It was right there the whole time.

A dying battery's parting shot: not a grand farewell, but a petty,
painfully true accusation — the charger was an arm's length away the
whole time, and its owner let it die anyway.

## Running it

Requires Node 22 or later. `main.ts` uses only the standard library and
writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`
when that is set):

```sh
node main.ts
cat /output/entry.txt
```

The output is one line of plain UTF-8 text, 72 characters, with no
trailing newline.

## Files

- `main.ts` — the entry program
- `.makefun/owner.json` — the claim file naming the entry wallet
- `LICENSE` — MIT
