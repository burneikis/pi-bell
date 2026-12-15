# pi-bell

A [pi](https://github.com/earendil-works/pi) extension that writes a terminal bell (BEL, `\x07`) when the agent run settles, i.e. after any retries, compaction and queued follow-ups, once pi is waiting for input.

The terminal decides what the bell does (urgency hint, sound, visual flash). Nothing is written in non-interactive modes (`pi -p`, `--mode json`).

## Install

```
pi install npm:@burneikis/pi-bell
```

Or from GitHub:

```
pi install git:github.com/burneikis/pi-bell
```
