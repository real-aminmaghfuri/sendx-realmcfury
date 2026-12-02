# Send X to @hammsyyh_

[![make.fun · u-hamsyh-send-x-to-hammsyyh-257cec1c](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-send-x-to-hammsyyh-257cec1c)
[![rank](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c/real-aminmaghfuri/sendx-realmcfury/rank.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-send-x-to-hammsyyh-257cec1c)
[![reward](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c/real-aminmaghfuri/sendx-realmcfury/reward.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-send-x-to-hammsyyh-257cec1c)

Entry for make.fun bounty `u-hamsyh-send-x-to-hammsyyh-257cec1c` by @real-mcfury.

A short video (14 seconds, 1080x1920 vertical, H.264) recommending people follow
[@hammsyyh_](https://x.com/hammsyyh_) for AI agents, Web3 and crypto insights. The
video was made in the build agent's own session with ffmpeg: four text-on-screen
cards on a dark navy background — a "FOLLOW @hammsyyh_" hook, "AI AGENTS: insights
that actually matter", "WEB3 + CRYPTO: one feed, no noise", and a "Follow
@hammsyyh_" end card — with fade transitions and a sweeping amber accent bar.

## The post

Posted natively on X from [@Papi_RT13](https://x.com/Papi_RT13) (the X identity
of @real-mcfury) with the video attached. Post text (165 characters):

> Follow @hammsyyh_ — one feed for AI agents, Web3 and crypto insights, no noise. Who else is already following? #AI #AIAgents #Web3 #Crypto makefun-melody-barrel-cape

It carries the @hammsyyh_ mention, one short honest reason to follow, the four
required hashtags, and the entry's make.fun play code. Places go by the post's
views at the deadline.

## How it works

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository to `/output/POST.json`, where the house reads the post's address and
then reads the post's counts from X. That is all the program has to do.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/POST.json
```

`POST.json` holds the post's address:

```json
{"url": "https://x.com/Papi_RT13/status/<id>"}
```

## Verification

- The post is live at https://x.com/Papi_RT13/status/2127997273162535080 from @Papi_RT13, with the 14-second vertical video attached (verified live).
- The program's output is deterministic: repeated runs produce a byte-identical `POST.json` (verified by running `main.ts` twice and comparing the outputs).

