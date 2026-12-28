# Sahi Concept: task register

The single list of work in this repo. Every new request is logged here first, then worked on, then closed with a link to its PR.

Last reviewed: 28 Dec 2026 · Default branch: `claude/zealous-planck-09pa7l`

## Status key
`Waiting on Suhas` needs a decision or review · `In progress` · `Blocked` waiting on someone outside the repo · `Backlog` not started · `Done`

## Active

| ID | Task | Area | Status | Where | Next step |
|---|---|---|---|---|---|
| T-01 | F&O Problem Bank fifth pass (P175–P186, 5 rows to Solved), offline chart concept, futures rollover prototype | Research, prototypes | Waiting on Suhas | PR #16, branch `claude/magical-davinci-dva1xa`, open since 7 Dec, merges cleanly | Review and merge |
| T-03 | Delete stray branch `ccr-3f66ba84-ibdtf9` (superseded by PR #14) | Housekeeping | Waiting on Suhas | GitHub branches page | Claude sessions can't delete other branches; delete it on GitHub |
| T-04 | Mirror (mobile) PRD v2.0 open items | PRD | Blocked | `docs/sahi-mirror-mobile-prd.md` §13: 24 items | Owners named in §13: sign-off, N7 targets, order-origin logging, event calendar source, Android notification category, tab position, compliance wording |
| T-05 | Payoff (desktop) PRD v1.7 open items | PRD | Blocked | `docs/sahi-payoff-desktop-prd.md` §13: 45 items | Highest impact: compliance wording, pricing model (BR-08), IV range method (BR-09), square-off time 3:20 vs 3:15 (BR-04), staleness threshold, Windows desktop app |
| T-06 | Payoff (mobile) PRD v1.0 open items | PRD | Blocked | `docs/sahi-payoff-mobile-prd.md` §13: 53 items | Highest impact: direct entry if the wheel ships later, reference phones, min OS versions, compliance wording |
| T-08 | Replay: post-close trade review in Kyro chat. Kyro replays up to 5 Option Scalper trades on the exact charts the trader saw, asks why (type, voice or draw), reveals the result with what went right and wrong, then summarises the trader's reasons and habits; Your patterns open any time | Concept | Waiting on Suhas | PR #17, branch `claude/loving-edison-4jscmi`: `docs/sahi-replay-mobile-prd.md` v1.1 (26 open items), `prototype/replay/index.html` | Review and merge PR #17; show the prototype to the 3 traders |
| T-09 | Trade Stories: after the close, the trader tells the story of a closed Option Scalper trade in Kyro (edge at the entry, a reason at each add and exit) on the exact charts they traded, saves good and bad ones to a Library of references, and shares any of them as an image with a link to the interactive chart on Sahicharts, never showing P&L | Concept | Waiting on Suhas | PR #18, branch `claude/trade-stories` (stacked on T-08's PR #17): `docs/sahi-trade-stories-mobile-prd.md` v1.13, complete; `prototype/trade-stories/index.html`, with stories told in Playback (picked 24 Dec over Chat and Storyboard; PRD 1.4) | Review PR #18; merge it after PR #17 |
| T-10 | Smooth chart movement in the mobile Payoff prototype: price scale, flick, pinch, crosshair, Payoff ring, live prices | Prototype | Waiting on Suhas | PR #18, branch `claude/trade-stories`: `prototype/payoff-mobile/src/35_move.js`; Trade Stories shares it. Replay keeps its old build until it is rebuilt | Try it on a phone, then review with PR #18 |
| T-07 | Merged branches left on the remote | Housekeeping | Backlog | `claude/intelligent-davinci-nw3k07` (0 unmerged commits) | Delete once T-01 to T-03 are settled |

## Done

| ID | Task | PR |
|---|---|---|
| D-01 | Payoff (desktop) PRD | #1 |
| D-02 | Quick Action Wheel PRD and haptic prototype, then PRD v1.4 rebuild | #2, #3 |
| D-03 | Quick Action Wheel placement study: PRD and six-placement prototype | #4 |
| D-04 | Payoff on mobile: PRD v1.0, prototype, wheel label stress test | #5 |
| D-05 | V6 list flicker fix; mobile Payoff UX research note | #6 |
| D-06 | Mobile Payoff prototype iterations: seller panel, payoff box, option chart, SL/target markers, Kite crosshair, timeframe menu, final settings, On tags, templates, Quick view picks, SAHI Sans, phone frame | #7, #9, #10, #12, #13, #14, #15 |
| D-08 | Quick View panel PR closed as superseded (12 Dec) | #8 |
| D-07 | F&O Discipline Study and F&O Problem Bank as Markdown | #11 |
