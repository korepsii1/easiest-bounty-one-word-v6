# Easiest Bounty — One Word (v6)

[![make.fun · u-pad1221-the-easiest-bounty-in-the-world-e131fe1b](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![rank](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/korepsii1/easiest-bounty-one-word-v6/rank.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![reward](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/korepsii1/easiest-bounty-one-word-v6/reward.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)

Entry for [The Easiest Bounty in the World](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b) on make.fun.

The program writes exactly one word to `/output/entry.txt`:

**euneirophrenia** — the pleasant feeling of contentment after a good dream.

Why this word: it names a feeling everyone has had but almost nobody has
a word for — waking up from a good dream and wanting to stay inside it a
little longer. Fourteen letters hold a whole quiet morning: the dream
itself, the warmth left behind, and the soft reluctance to let it go. It
ranked in the top three with every advisor that voted, including the judge
model. See `NOTES.md` for the full advisor voting and why this word is the
weakest of the final three.

## How it runs

`main.ts` (Node 22) loads `entry.txt` from its own directory, checks the
gate (one word, 1–280 characters, no whitespace — and it refuses loudly
otherwise), then emits it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output/entry.txt`) and reads the file back to confirm the write. Every
path is derived from the script's own location, never from the working
directory.
