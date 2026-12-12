# Sahi Concept: task register

The single list of work in this repo. Every new request is logged here first, then worked on, then closed with a link to its PR.

Last reviewed: 12 Dec 2026 · Default branch: `claude/zealous-planck-09pa7l`

## Status key
`Waiting on Suhas` needs a decision or review · `In progress` · `Blocked` waiting on someone outside the repo · `Backlog` not started · `Done`

## Active

| ID | Task | Area | Status | Where | Next step |
|---|---|---|---|---|---|
| T-01 | F&O Problem Bank fifth pass (P175–P186, 5 rows to Solved), offline chart concept, futures rollover prototype | Research, prototypes | Waiting on Suhas | PR #16, branch `claude/magical-davinci-dva1xa`, open since 7 Dec, merges cleanly | Review and merge |
| T-02 | Quick View panel: drawing tools, templates, UX-19 horizon, UX-20 max loss | Mobile Payoff prototype | Waiting on Suhas | PR #8, branch `claude/great-gates-16omo2`, open since 11 Nov, has merge conflicts | Decide: close as superseded (Quick View and `55_quick.js` are already on the default branch) or rebase the 13 remaining commits |
| T-03 | Stray commit "show on or off as a tick mark in the lists" | Mobile Payoff prototype | Waiting on Suhas | Branch `ccr-3f66ba84-ibdtf9`, 15 Nov, no PR | Likely superseded by the final On tag list (PR #14). Decide: drop or open a PR |
| T-04 | Mirror (mobile) PRD v2.0 open items | PRD | Blocked | `docs/sahi-mirror-mobile-prd.md` §13: 24 items | Owners named in §13: sign-off, N7 targets, order-origin logging, event calendar source, Android notification category, tab position, compliance wording |
| T-05 | Payoff (desktop) PRD v1.7 open items | PRD | Blocked | `docs/sahi-payoff-desktop-prd.md` §13: 45 items | Highest impact: compliance wording, pricing model (BR-08), IV range method (BR-09), square-off time 3:20 vs 3:15 (BR-04), staleness threshold, Windows desktop app |
| T-06 | Payoff (mobile) PRD v1.0 open items | PRD | Blocked | `docs/sahi-payoff-mobile-prd.md` §13: 53 items | Highest impact: direct entry if the wheel ships later, reference phones, min OS versions, compliance wording |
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
| D-07 | F&O Discipline Study and F&O Problem Bank as Markdown | #11 |
