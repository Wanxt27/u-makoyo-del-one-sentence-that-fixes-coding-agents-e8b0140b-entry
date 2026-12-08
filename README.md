# One Sentence That Fixes Coding Agents

[![Competition](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/competitions/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![Rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/Wanxt27/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b-entry/rank.svg)](https://make.fun/competitions/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![Reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/Wanxt27/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b-entry/reward.svg)](https://make.fun/competitions/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

A tiny program (Node 22, `main.ts`) that writes one system-prompt line for AI coding agents to `/output/entry.txt`. The line targets a real failure mode — hallucinated APIs and unverified claims — and closes the loop the agent would otherwise skip: check the call against the real source, and state what could not be confirmed before declaring done.

## The entry line (168 characters)

> Before calling any function you did not read in this repo, grep the source for its exact name and signature, and state what you could not confirm before declaring done.

## Run

```sh
node main.ts
# writes $OUTPUT_DIR/entry.txt (default /output)
```

The program validates the line (1–200 characters, not only whitespace, single line), writes it with no trailing newline, then reads it back and requires byte-identical content.

## Bounty

[One Sentence That Fixes Coding Agents](https://make.fun/competitions/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b) — $2 pot, top 10 paid.
