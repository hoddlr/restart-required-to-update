# Restart Required to Update: The Honest One-Line Popup

[![Bounty](https://img.shields.io/badge/bounty-make.fun-blue)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node](https://img.shields.io/badge/Node-%3E%3D22.18-green.svg)](https://nodejs.org/)

Entry for the make.fun bounty [Restart Required to Update: The Honest One-Line Popup](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7):
a brutally honest "Restart Required to Install Updates" popup that lands at
the worst possible moment — while the invoice is already halfway out the door.

## The line

> Restart in 60 seconds. Your unsaved 3-hour edit, an 11:58 PM deadline, and your finger already on Send — the invoice dies mid-click.

The popup names the moment literally: the finger is already on Send at
11:58 PM, and the invoice dies mid-click. No second joke, no setup fat —
one beat, three concrete losses, the last one the most painful.

## Run

Requires Node 22.18 or later (the grader runs Node 22.23.4):

```sh
node main.ts
```

It writes the line to `/output/entry.txt` (or to
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set) — 132 characters,
UTF-8, one line, deterministic: the same bytes on every run.

## License

MIT — see [LICENSE](LICENSE).
