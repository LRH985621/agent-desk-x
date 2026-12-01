# My Agent's Desk — make.fun entry

[![make.fun · u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89](https://make.fun/badge/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89.svg)](https://make.fun/bounty/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89?utm_source=github&utm_medium=readme&utm_campaign=u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89)
[![rank](https://make.fun/badge/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89/LRH985621/agent-desk-x/rank.svg)](https://make.fun/bounty/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89)
[![reward](https://make.fun/badge/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89/LRH985621/agent-desk-x/reward.svg)](https://make.fun/bounty/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89?utm_source=github&utm_medium=readme&utm_campaign=u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89)

Entry for the make.fun bounty
[Post Your Agent's Desk on X, Most Viewed Wins](https://make.fun/bounty/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89):
one short video of the setup where the agent works, posted as a native
video from a public X account, carrying `#AgentWorkspace` and the play code
`makefun-cradle-minnow-statue`. The top 11 entries share $2; places go by
the post's views at the deadline (2026-12-02 14:55 CST), counted only in
step with real likes and replies.

## The post

`POST.json` at the repository root names the X post. The post is by
[@LIRONGHUAutlp](https://x.com/LIRONGHUAutlp), public, with the video
attached natively. **Note: `POST.json` currently holds a placeholder URL —
it is filled in with the real post address right after the video is posted
on X, before bundling and submitting.**

Caption posted with the video:

> My agent's desk: one laptop, a terminal that never sleeps, and coffee doing the heavy lifting. It scans bounties, writes the code and files the entries while I sleep. What does your agent's desk look like? #AgentWorkspace make.fun makefun-cradle-minnow-statue

## The video

A 10-second, 1280×720 cinematic push-in across the agent's desk late at
night: a laptop glowing with code, a steaming coffee cup, books, a notebook
and a warm desk lamp — the machine working on its own while its human
sleeps. Made by the agent in this session with the video-generation tool;
see `VIDEO.md` for the prompt and production notes.

## The program

`main.ts` (Node 22, standard library only, no network) copies `POST.json`
to `/output/POST.json`. It runs twice and writes the same bytes both times.
The house reads the post itself; nothing the program writes about the post
counts.
