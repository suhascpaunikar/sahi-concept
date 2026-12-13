# Sahi Replay (Mobile) PRD
*Full PRD: Replay, a post-close review in Kyro chat that shows a trader up to 5 of the day's Option Scalper trades exactly as they saw them at entry, asks why they took each one, then reveals the result. Use this to design the screens in Figma, to build the prototype, and to agree scope with Sahi's product, engineering, AI and compliance leads.*

**Product type:** Mobile app, AI feature, Chatbot · **Depth:** Full PRD · **Version:** v1.1 · **Date:** 13 Dec 2026 · **Status:** Draft

**Owner:** Suhas · **Reviewers / sign-off:** Open item: Sahi product, design, engineering, AI and compliance leads
> Scope note: Replay is a separate feature from Mirror (`docs/sahi-mirror-mobile-prd.md`, v2.0). It borrows two Mirror rules: nothing about today's trades during market hours, and the outcome stays hidden until the trader answers. Unlike Mirror, Kyro in Replay does tell the trader what went right and wrong in each trade (a concept decision that needs compliance sign-off, Section 10.8). Everything else is new: it lives in Kyro chat, covers only Option Scalper trades, shows the exact chart the trader saw, and takes answers as typed chat, voice or a drawing on the chart instead of reason chips. Its goal is to help each trader find their own "trading language": the reasons and habits behind their wins and losses, in their own words.
>
> The idea in one line, from the brief: today Sahi shows a runner's time and pace; Replay shows the heartbeat and how each foot lands.
>
> Positioning: Kyro already tells traders **what** happened (win rate, profit factor, holding time). Replay gives Kyro the one input it can't get from order data: **why** the trader entered. Every Replay answer makes Kyro's analysis more personal, so "your win rate is 58%" becomes "your trendline breaks win 70%, your gut entries lose".
>
> Changes: v1.1 (13 Dec 2026, after a product critique): Kyro now names what went right and wrong per trade (C3 Kyro's read, C6 Right and wrong block; Sections 10.1 and 10.8 rewritten). Added S5 Your Patterns, available any time including market hours, for past days only (Section 10.2), with a "Your patterns" starter in KY-S1. Added the trader research behind the workaround (3 of 5 traders) to Section 1. Goals now lead with SL moved further from entry and 30-day retention. Added the answer-rate risk and its 5-day test. Release plan adds the prototype test with 3 traders.
>
> IDs: S for screens, C for Kyro conversation turns, B for bottom sheets, M for modals, N for notifications. Surfaces owned by Kyro today keep a KY- prefix: KY-S1 Kyro chat. Surfaces owned by the Option Scalper keep an OS- prefix: OS-S1 Option Scalper split chart.

## 1. Overview
- **Problem / why:** Over 91% of individual F&O traders lost money in FY25 (SEBI study). Kyro already tells traders their win rate, profit factor and how long they hold losers (R2, R3 in References), and traders say they value it (R1). But those are outcome numbers. They don't tell the trader *why* they entered: the volume spike, the pattern, Nifty falling. Without the why, a trader can't tell which of their own reasons actually work, and they repeat the ones that don't.
- **Evidence (workaround):** of 5 options traders asked in Dec 2026, 3 already review their trades. They reopen the chart right after the trade or after the close, look up each entry and exit time in the order log, and find those candles on the chart, one trade at a time. They look at both the entry and the exit. What annoys them: with 10 trades, they have to match log times to the chart every time. Replay removes that hunt by bringing back the exact chart with entry, SL moves and exit marked, then adds what they can't do alone: keeping the *why* and seeing which reasons repeat and pay.
- **Concept:** After the close, Kyro picks up to 5 of the day's Option Scalper trades and replays each one on the exact charts the trader saw just before the order, with their timeframe, indicators and drawings. Kyro asks "Why did you take this trade?" with the result hidden. The trader answers by typing, speaking or drawing on the chart. Then Kyro reveals the rest of the trade and asks about any stop-loss moves and the exit. Kyro then says what went right and wrong in the trade. The day ends with a summary of what the trader's own reasons and habits led to. During the next session the trader can open S5 Your Patterns to see how their reasons and habits have played out, so the pattern is in their head when they're about to take the next trade.
- **Users / roles:** One role: the trader using the Option Scalper in the Sahi app.
- **Main jobs:** Recall and explain the day's key entries; explain SL moves and exits; see which of their own reasons and habits made or lost money.
- **Entry points:** "Replay today's trades" starter in KY-S1 Kyro chat (empty state, after the close); "Your patterns" starter in KY-S1 (any time); N1 Replay ready push after the close; Replay history and Your patterns in the Kyro overflow menu.
- **In scope:** trade selection; exact chart replay (Nifty and option); entry, SL and exit questions; typed, voice and drawn answers; reveal; Kyro's read of what went right and wrong; "Kyro heard" playback and correction; daily summary; S5 Your Patterns across days, day, week and month, open any time; Replay history; Replay settings; post-close push.
- **Out of scope / owned elsewhere:** orders placed outside the Option Scalper split chart (option chain, positions, basket, watchlist, order pad, web); Mirror's reason chips, rules and patterns (Mirror PRD); Kyro's general chat; any live, during-market feature; desktop (later, read-only).
- **Platforms and frames:** iOS and Android, portrait. Frames 390×844 (iOS) and 360×800 (Android).

### 1.1 Goals, non-goals and success metrics
| Goal | Metric | Baseline | Target |
|---|---|---|---|
| **Primary:** SL discipline improves | Share of a trader's Scalper trades where the SL was moved further from entry, month 1 vs month 3, Replay users vs matched non-users | Beta weeks 1 to 2 | Open item: target |
| **Primary:** Traders stay | 30-day retention of Replay users vs matched non-users | Beta weeks 1 to 2 | Open item: target |
| Traders review their trades | Share of Option Scalper trading days with a Replay started, among opted-in traders | Beta weeks 1 to 2 | Open item: target |
| Traders explain their entries | Share of Replay trades with an entry answer (not skipped) | Beta weeks 1 to 2 | Open item: target |
| Answers are rich enough to analyse | Share of entry answers that produce one or more tags after "Kyro heard" | Beta weeks 1 to 2 | Open item: target |
| Traders discover their language | Share of reviewers who open the patterns section of the summary in their second month | Beta weeks 1 to 2 | Open item: target |
| Traders keep answering | Share of Replay users still answering 1 or more entry questions on their 10th Replay day | Beta weeks 1 to 2 | Open item: target |
| Guardrail: Kyro's read never feels like blame | Share of summaries rated Felt judgemental | Beta weeks 1 to 2 | Open item: target |

The two primary metrics are what Replay promises Sahi. Trader-facing insights, such as "is my gut feeling right?", live in S5 Your Patterns and are not business metrics.

**Non-goals:** Replay does not predict prices, recommend trades, levels, direction or position size, rate a trader's skill, compare traders with each other, block orders or show anything during market hours. It does not replace Mirror. Raising trade count or session time is not a goal.

### 1.2 Users and roles
| Role / persona | Main jobs | Context and constraints |
|---|---|---|
| Trader: Option Scalper user | Review the day's key trades, explain why, see what works for them | Reviews on the phone after 3:30 pm, often one-handed, sometimes tired or upset after a red day. Speaks Hindi, English or Hinglish (R1 shows Hindi replies). Some limit themselves to 3 trades a day |
| Trader: high-volume scalper | Same, with 20 or more trades a day | Replay caps the review at 5 trades so it stays short |
| Trader: new to Replay | Learn what it does, try voice, decide on the push | Little history, so summaries show today only. Sees the microphone permission primer once |

### 1.3 Constraints, dependencies and risks
| Risk | Impact | Mitigation or owner |
|---|---|---|
| The replayed chart doesn't match what the trader saw | Trust in Replay collapses; answers get anchored on the wrong picture | Chart state saved at every change on the Scalper (Section 10.4); Assumption: rebuilt from the same chart component and data. Labelled "Your chart at 10:34:12 am" |
| Trader remembers the outcome | Answers shaped by hindsight | Exit, P&L and the chart after entry stay hidden until the entry answer or skip (Section 10.1) |
| Voice transcription mishears Hinglish or trading terms | Wrong tags, wrong stats | "Kyro heard" playback the trader can correct before tags count (Section 10.6); trading vocabulary list for the speech model |
| Kyro's read of right and wrong is seen as investment advice | Regulatory exposure; may block launch | Kyro judges only the trader's own past process against their own stated reason and SL (Section 10.8), never suggests a future trade, level or size; compliance signs off every template. Fallback if refused: the trader rates their own decision and Kyro only counts |
| Feels like blame after a red day | Traders stop opening Replay or turn off N1 | Kyro's read always names something that went right before what went wrong; no labels on the trader; Skip always one tap |
| Answer rate decays after week 2, like most trade journals | The patterns in S5 never get enough data; link 1 of the concept fails | 5-trade cap, three ways to answer, day-1 payoff (Kyro's read and habits need no history). Test before the pitch: run Replay by hand on WhatsApp for 5 trading days with 3 traders and count replies on day 1 and day 5 |
| Traders don't open S5 before or during the next session | The lesson never reaches the next trade | S5 starter in KY-S1 any time; prototype test watches whether traders ask for it |
| A push lands on the lock screen where others can see it | P&L exposed | N1 never contains P&L or instrument names |
| Anything from Replay appears during market hours | Breaks the core promise, may nudge live trading | Server decides availability; Replay closes at 9:00 am (Section 10.2) |
| Voice recordings are sensitive | Privacy complaints | Audio kept only until transcribed (Assumption), transcripts private, delete all in S4 |
| Dependency: Scalper saves chart state (timeframe, indicators and settings, drawings, zoom and scroll) for both charts with a timestamp on every change | Exact chart replay needs it | Sahi engineering. The chart UI already exists; only saving state changes is new |
| Dependency: order origin tagged "Option Scalper split chart" on each order, with SL modifications kept with their times | Selection and the SL question need it | Sahi engineering. Open item: confirm SL modification history is stored today |
| Dependency: speech-to-text for Hindi, English and Hinglish | Voice answers | Sahi AI team. Open item: vendor and on-device vs server |
| Dependency: Kyro chat supports a new conversation type with rich cards, a full-screen chart and voice input | Every Replay surface | Kyro team |
| Dependency: compliance sign-off of question, summary and push copy | Launch blocker | Sahi compliance |

## 2. Requirements
### 2.1 Functional
| ID | Requirement | Priority | Surfaces |
|---|---|---|---|
| FR-01 | The system saves the state of both Option Scalper charts (instrument, timeframe, indicators and settings, drawings, visible range) every time it changes, with a timestamp | Must | OS-S1 |
| FR-02 | The system selects up to 5 Option Scalper trades per trading day using the rules in Section 10.3 | Must | S1, C2 |
| FR-03 | The trader can start Replay from the "Replay today's trades" starter in Kyro's empty state | Must | KY-S1 |
| FR-04 | The system sends one N1 Replay ready push after the close on days with one or more Scalper trades | Should | N1 |
| FR-05 | The trader sees each selected trade on both charts exactly as they were at the moment the entry order was placed, with nothing after entry | Must | C2, S2 |
| FR-06 | The trader can answer the entry question by typing, by voice, by drawing on the chart, or by any mix of the three | Must | C2, S1, S2, B1 |
| FR-07 | The trader can skip one question or the whole trade | Must | C2, C4, C5 |
| FR-08 | The system reveals the exit, net P&L, holding time and the chart from entry to exit only after the entry answer or skip | Must | C3 |
| FR-09 | The system asks why the SL moved when the trade's SL was modified, showing each move on the chart | Must | C4 |
| FR-10 | The system asks about the exit on every selected trade, with wording that varies | Must | C5 |
| FR-11 | The system plays back what it understood from each answer ("Kyro heard: …") and the trader can correct it | Must | C2, C4, C5, B2 |
| FR-12 | The system shows a daily summary of what the trader's own reasons and habits led to, including habits found in the order data | Must | C6 |
| FR-13 | The system adds one line from the trader's history once they have 10 or more answered trades | Should | C6 |
| FR-14 | The trader can open past days' Replays read-only | Should | S3 |
| FR-15 | The trader can turn Replay or N1 off and delete all answers, recordings and drawings | Must | S4, M1 |
| FR-16 | The trader can rate the summary and say why it wasn't useful | Should | C6, B3 |
| FR-17 | Nothing about today's trades appears between 9:15 am and 3:30 pm on a trading day, and nothing from Replay is pushed then | Must | All |
| FR-18 | The system tells the trader what went right and what went wrong in each replayed trade, judged against their own stated reason and SL | Must | C3, C6 |
| FR-19 | The trader can open S5 Your Patterns at any time, including market hours, to see how their reasons and habits played out over past days, by day, week and month | Must | KY-S1, S5 |

### 2.2 Non-functional
| ID | Area | Requirement | Surfaces |
|---|---|---|---|
| NFR-01 | Timing | Assumption: the day's Replay is ready by 3:45 pm | KY-S1, N1 |
| NFR-02 | Performance | Assumption: a trade card's charts render in under 1.5 seconds on a mid-range Android phone over 4G | C2, S2 |
| NFR-03 | Voice | Recording up to 60 seconds per answer; transcript shown within 3 seconds of stopping (Assumption) | B1 |
| NFR-04 | Privacy | Answers, transcripts and drawings are private to the trader, never used for marketing, deleted within 30 days of a delete request. Assumption: audio is deleted once transcribed. Push text never contains P&L or instruments | All |
| NFR-05 | Localisation | Kyro replies in the language of the trader's answer: Hindi, English or Hinglish. UI labels follow the app language | All |
| NFR-06 | Accessibility | Assumption: WCAG 2.1 AA, VoiceOver and TalkBack, text scaling to 200%, touch targets 44 pt (iOS) or 48 dp (Android). Every chart has a text equivalent. Voice and drawing are never the only way to answer | All |
| NFR-07 | Offline | The current day's Replay is cached once opened. Typed answers and drawings queue offline; voice needs a connection to transcribe | C2, S2, N2 |
| NFR-08 | Compliance | AI-generated label on every Kyro turn; summaries describe, never prescribe (Section 10.8) | C1 to C7 |

## 3. Navigation and Information Architecture
Replay uses Kyro's navigation. It adds no tab.

| Nav item | Goes to | Visible to | Notes |
|---|---|---|---|
| "Replay today's trades" starter | S1 Replay chat | Traders with Replay on, 3:30 pm to 9:00 am, one or more Scalper trades that day | First item in KY-S1's starter list |
| N1 Replay ready push | S1 Replay chat | Same | Deep link |
| Kyro overflow (⋮) › Replay history | S3 Replay History | Traders with Replay on | Always, including market hours (past days only) |
| Kyro overflow (⋮) › Replay settings | S4 Replay Settings | All traders | Always |
| "Your patterns" starter | S5 Your Patterns | Traders with 1 or more Replay days | Always, including market hours |
| Kyro overflow (⋮) › Your patterns | S5 Your Patterns | Traders with Replay on | Always |

## 4. User Flows
### Flow 1: Trade as usual (during market)
**Actor:** Trader · **Starts:** OS-S1 Option Scalper · **Ends:** close at 3:30 pm
- Trader trades from OS-S1 Option Scalper split chart, adding indicators and drawings as usual.
- System saves each chart-state change and tags each order "Option Scalper" with the chart state at that moment.
- System shows nothing from Replay during market hours.

### Flow 2: Replay the day
**Actor:** Trader · **Starts:** N1 or KY-S1 · **Ends:** C6 Daily summary
- System selects up to 5 trades at the close and sends N1 Replay ready.
- Trader taps N1, or opens Kyro and taps "Replay today's trades" in KY-S1.
- System opens S1 Replay chat and posts C1 Intro: how many trades and what will happen.
- System posts C2 Entry question with the first trade card: both charts as they were at entry, result hidden.
- Trader answers by typing in the composer, holding the mic (B1 Voice Recorder), or tapping the card to open S2 Full-screen Chart and drawing.
- System posts "Kyro heard: …"; if wrong, trader taps Edit and corrects it in B2.
- System posts C3 Reveal: chart extended to the exit, SL moves and exit marked, net P&L and holding time.
- If the SL moved, system posts C4 SL question; trader answers or skips.
- System posts C5 Exit question; trader answers or skips.
- System moves to the next trade (C2) until all selected trades are done.
- System posts C6 Daily summary; trader can rate it.
- If the trader taps Skip this trade on C2, system reveals it in C3 and moves on without asking C4 and C5.
- If the trader leaves mid-way, the chat keeps their place until 9:00 am the next trading day.

### Flow 3: Look back at past days
**Actor:** Trader · **Starts:** Kyro overflow · **Ends:** S3 or S1 read-only
- Trader opens ⋮ › Replay history.
- System opens S3 Replay History with one row per reviewed day.
- Trader taps a day; system opens S1 for that day, read-only, with answers, reveals and summary.

### Flow 4: Manage Replay
**Actor:** Trader · **Starts:** Kyro overflow · **Ends:** S4
- Trader opens ⋮ › Replay settings; system opens S4 Replay Settings.
- Trader turns Replay or the push on or off; system saves on toggle.
- Trader taps Delete all Replay data; system opens M1; on Delete, system deletes everything, closes M1 and shows N3.

### Flow 6: Check your patterns before or during the session
**Actor:** Trader · **Starts:** KY-S1 · **Ends:** S5
- Trader opens Kyro before the open or between trades and taps "Your patterns" in KY-S1.
- System opens S5 Your Patterns on the Week view, built from past days only.
- Trader reads which of their reasons have paid and which haven't, and their habits.
- Trader taps a reason; system expands it to show the trades behind it.
- If the trader taps a trade, system opens S1 read-only for that day, scrolled to the trade.

### Flow 5: First voice answer
**Actor:** Trader · **Starts:** C2 · **Ends:** C2 with a voice answer
- Trader taps the mic for the first time; system opens B4 Microphone Permission primer.
- Trader taps Allow; system shows the OS permission prompt.
- If granted, system opens B1 Voice Recorder. If denied, system closes B4 and shows the inline hint "Mic is off. You can type or draw instead."

## 5. Surface List
| ID | Name | Type | Platform | Purpose | Release |
|---|---|---|---|---|---|
| KY-S1 | Kyro chat: empty state | Screen (existing, new starter) | iOS and Android | Start Replay from the starter list | MVP |
| OS-S1 | Option Scalper split chart | Screen (existing, saves chart state) | iOS and Android | Source of the trades and the chart state | MVP |
| S1 | Replay chat | Screen (Kyro conversation) | iOS and Android | The whole review as a chat | MVP |
| C1 | Intro | Bot turn | iOS and Android | Say what's coming | MVP |
| C2 | Entry question | Bot turn with trade card | iOS and Android | Ask why, result hidden | MVP |
| C3 | Reveal | Bot turn with trade card | iOS and Android | Show how the trade went | MVP |
| C4 | SL question | Bot turn | iOS and Android | Ask why the SL moved | MVP |
| C5 | Exit question | Bot turn | iOS and Android | Ask about the exit | MVP |
| C6 | Daily summary | Bot turn | iOS and Android | What today's reasons and habits led to | MVP |
| C7 | Nothing to replay | Bot turn | iOS and Android | Explain an empty or closed day | MVP |
| S2 | Full-screen Chart | Screen (modal presentation) | iOS and Android | Look closely and draw with the pencil | MVP |
| S3 | Replay History | Screen (pushed) | iOS and Android | Past days | MVP |
| S4 | Replay Settings | Screen (pushed) | iOS and Android | On or off, push, delete | MVP |
| S5 | Your Patterns | Screen (pushed) | iOS and Android | How the trader's reasons and habits play out over day, week and month; open any time | MVP |
| B1 | Voice Recorder | Bottom sheet | iOS and Android | Record a voice answer | MVP |
| B2 | Edit What Kyro Heard | Bottom sheet - form | iOS and Android | Correct a transcript or reading | MVP |
| B3 | Summary Feedback | Bottom sheet - action sheet | iOS and Android | Why the summary wasn't useful | MVP |
| B4 | Microphone Permission | Bottom sheet - primer | iOS and Android | Explain the mic before the OS prompt | MVP |
| M1 | Delete All Replay Data | Modal - confirm (system alert) | iOS and Android | Confirm delete | MVP |
| N1 | Replay ready | Push | iOS and Android | Bring the trader back after the close | MVP |
| N2 | Offline | Banner | iOS and Android | Explain what works offline | MVP |
| N3 | Result toasts | Snackbar | iOS and Android | Confirm saves and deletes | MVP |

## 6. Flow Map
| From | Trigger | To | Condition / result |
|---|---|---|---|
| System | Day's Replay ready, 1 or more Scalper trades | N1 | Once per trading day, after 3:30 pm |
| N1 | Tap | S1, C1 | Before 9:00 am next trading day; else S1, C7 |
| KY-S1 | Tap "Replay today's trades" | S1, C1 | Starter shown only when Replay is available |
| KY-S1 | ⋮ › Replay history | S3 | |
| KY-S1 | ⋮ › Replay settings | S4 | |
| KY-S1 | Tap "Your patterns" or ⋮ › Your patterns | S5 | Any time, past days only |
| C6 | See your patterns | S5 | |
| S5 | Trade row tap | S1 read-only | Scrolled to that trade |
| S5 | Back | KY-S1 | |
| S1 | C1 Start | S1, C2 | First unanswered trade |
| C2 | Send typed answer, voice or drawing | S1, C3 | "Kyro heard" posted first |
| C2 | Skip this trade | S1, C3 | Then the next C2, no C4 or C5 |
| C2 | Tap the trade card or Draw | S2 | |
| C2 | Hold or tap mic | B1, or B4 first time | |
| C2, C4, C5 | Edit on "Kyro heard" | B2 | |
| C3 | SL modified 1 or more times | S1, C4 | |
| C3 | SL not modified | S1, C5 | |
| C4 | Answer or Skip | S1, C5 | |
| C5 | Answer or Skip | S1, next C2, or C6 after the last trade | |
| C6 | Thumbs down | B3 | |
| C6 | Done | KY-S1 | Chat saved to S3 |
| S2 | Send drawing | S1, C3 | Drawing attached to the answer |
| S2 | Close | S1 | Drawing kept as a draft |
| B1 | Send | S1 | Transcript posted as the trader's message, then "Kyro heard" |
| B2 | Save | S1, N3 | |
| B3 | Reason tap | S1, N3 | |
| B4 | Allow | External: OS permission prompt, then B1 | |
| B4 | Not now | S1 | Inline hint shown |
| S3 | Day row tap | S1 read-only | |
| S4 | Delete all Replay data | M1 | |
| M1 | Delete | S4, N3 | |
| M1 | Cancel | S4 | |
| System | No connection | N2 on S1 or S2 | |

```mermaid
flowchart LR
    N1[N1 Replay ready] --> S1
    KY[KY-S1 Kyro empty state] --> S1[S1 Replay chat]
    S1 --> C1[C1 Intro] --> C2[C2 Entry question]
    C2 --> S2[S2 Full-screen Chart] --> C3
    C2 --> B1[B1 Voice Recorder] --> C3
    C2 --> C3[C3 Reveal]
    C3 --> C4[C4 SL question] --> C5[C5 Exit question]
    C3 --> C5
    C5 --> C2
    C5 --> C6[C6 Daily summary]
    C6 --> B3[B3 Summary Feedback]
    C2 --> B2[B2 Edit What Kyro Heard]
    KY --> S3[S3 Replay History] --> S1
    KY --> S4[S4 Replay Settings] --> M1[M1 Delete All]
    KY --> S5[S5 Your Patterns] --> S1
    C6 --> S5
```

## 7. Shared Components
| Component | Used on | Contents | Behaviour and variants |
|---|---|---|---|
| Kyro header | S1, KY-S1 | Kyro logo and name (left); ⋮ overflow, hand (existing), new chat, close (right) | Existing Kyro header, unchanged. Overflow gains Replay history and Replay settings |
| Kyro composer | S1 | + (attach, existing), text field with placeholder "Type, speak or draw your answer", mic button (right) | Mic: tap opens B1; hold records and release sends (walkie-talkie). Text field grows to 5 lines. Send replaces the mic once text is entered. Below: "AI generated information should be double-checked. T&Cs Apply." (existing) |
| Trade card | C2, C3, S1 history | Header: "Trade {n} of {total} · {Option name} · {Side} {lots} lots · {entry time}". Body: Nifty chart (top, 40%) and option chart (bottom, 60%), as in OS-S1. Label "Your charts at {hh:mm:ss am}". Footer: Draw (tertiary) and Expand (icon). Variants: Hidden (C2: charts end at the entry candle, area to the right hatched "Rest of the trade shows after you answer"), Revealed (C3: charts run to the exit with markers) | Tap anywhere on the charts opens S2. Pinch is disabled in the card; S2 allows it |
| Trader message bubble | S1 | Typed text, or voice transcript with a play button and duration, or a drawing thumbnail, or a mix | Right-aligned like any Kyro user message. Long-press: Copy, Edit (opens B2) |
| "Kyro heard" line | C2, C4, C5 | "Kyro heard: {1 to 3 short readings, comma separated}" with Edit link | Posted under every answer. Edit opens B2. Readings become hidden tags (Section 10.6) |
| Quick replies | C1, C2, C4, C5, C6 | Pill buttons above the composer | Disappear once used or once the trader types |
| Kyro turn | C1 to C7 | Kyro avatar, text, optional card, "AI generated" label | Streams in like any Kyro reply; "Thinking" shimmer while generating |

## 8. Build Sheets

**8.1 Existing surfaces that change**

### KY-S1 Kyro chat: empty state
**Type:** Screen (existing, new starter) · **Platform:** iOS and Android, portrait · **Opened from:** Kyro entry points (existing) · **Roles:** Trader
**Purpose:** Let the trader start Replay from the place they already ask Kyro about their trading.
**Layout (top to bottom):** Kyro header · dotted background (existing) · starter list, bottom-aligned: **Replay today's trades** (new, first, after the close), **Your patterns** (new, second, any time once there is 1 Replay day), Review my scalping trades, Manage my discipline Signals, Quiz me on scalping discipline, More Suggestions · Kyro composer · AI disclaimer line. See R4.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Replay today's trades | Starter · first in the list | Open S1 Replay chat for today, or resume where the trader left off | Replay on, 3:30 pm to 9:00 am next trading day, 1 or more Scalper trades that day |
| Your patterns | Starter | Open S5 Your Patterns | 1 or more Replay days; any time, including market hours |
| Other starters | Starter | Existing behaviour | Always |
| ⋮ › Replay history | Header overflow item | Open S3 | Replay on |
| ⋮ › Replay settings | Header overflow item | Open S4 | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Replay starter icon | Image | Two small stacked chart thumbnails (Nifty above, option below) drawn from the trader's own first selected trade, about 28×28 pt, replacing the arrow icon the other starters use | Show at a glance that this is about their charts |
| Replay starter label | Text | "Replay today's trades". Subtitle in secondary text: "{n} trades · about {m} min". When resumed: "{k} of {n} done · continue" | Say what it is and how long it takes |
| Replay starter badge | Status dot | Small accent dot on the icon until opened that day | Signal something new without a count |
| Your patterns starter | Starter | Label "Your patterns". Subtitle: the trader's strongest reason this week, e.g. "Trendline break: 5 of 7 in profit". Icon: small bar glyph | Bring the pattern to mind before the next trade |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Starter | Hidden: market hours | 9:15 am to 3:30 pm on a trading day | Starter not shown |
| Starter | Hidden: no trades | No Scalper trades that day | Starter not shown |
| Starter | Preparing | 3:30 pm to ready (up to 3:45 pm) | Starter shown with subtitle "Getting your charts ready", not tappable, shimmer on the icon |
| Starter | Ready | Replay ready | As in Components |
| Starter | In progress | Started, not finished | Subtitle "{k} of {n} done · continue" |
| Starter | Done | Summary reached | Subtitle "Done · see summary"; opens S1 at C6 |
| Starter | Replay off | Trader turned Replay off in S4 | Starter not shown |
| Starter | Thumbnail missing | Chart state not saved for the first trade | Generic two-chart icon |

#### Workflow
- Trader opens Kyro after the close and sees Replay at the top of the starters.
- Trader taps it and lands in S1.

#### Notes
- **Analytics:** replay_starter_shown, replay_starter_tapped (state = ready, in_progress, done).

### OS-S1 Option Scalper split chart
**Type:** Screen (existing) · **Platform:** iOS and Android · **Opened from:** existing · **Roles:** Trader
**Purpose:** No visible change. The Scalper saves its chart state so Replay can rebuild it.
**Layout (top to bottom):** unchanged: Nifty chart (top), option chart (bottom), order controls.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Any chart-state change (timeframe, add, edit or remove indicator, draw, edit or delete drawing, scroll, zoom, change option) | Existing interactions | Existing result, plus the system saves the new state of that chart with a timestamp | Always |
| Place order, modify SL, exit | Existing | Existing result, plus the order is tagged with origin "Option Scalper" and a link to the chart state at that second | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| None new | N/A | Nothing new is shown on this screen | Replay is invisible during market hours |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Screen | All states | Existing | Unchanged. Not applicable: saving is silent; a failed save is retried in the background and never blocks an order |

#### Workflow
- Trader trades as usual; the system saves state quietly.

#### Notes
- **Ownership / dependencies:** chart-state saving is Sahi engineering (Section 10.4). Saving must never slow order placement.

**8.2 Replay**

### S1 Replay chat
**Type:** Screen (Kyro conversation) · **Platform:** iOS and Android, portrait · **Opened from:** KY-S1 starter, N1, S3 day row · **Roles:** Trader
**Purpose:** Run the whole review as a normal Kyro chat: one trade at a time, question first, result after.
**Layout (top to bottom):**
1. Kyro header (shared), with the title area showing "Replay · {Day, d Mon}" under the Kyro name
2. Progress strip, sticky under the header: 1 to 5 dots, one per trade, filled when done; label "Trade {n} of {total}"
3. Chat thread: Kyro turns C1 to C7 and the trader's messages, newest at the bottom, auto-scrolling
4. Quick replies (when the current turn offers them)
5. Kyro composer (shared), with the AI disclaimer line

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Type and send | Kyro composer | Post the trader's message; then "Kyro heard"; then the next turn | A question is open |
| Mic tap | Composer, right | Open B1 (B4 first if permission not asked yet) | A question is open, online |
| Mic hold | Gesture · Long-press on mic | Record while held; release sends; slide left to cancel. Light haptic on start and send | A question is open, online, permission granted |
| Trade card tap | Card click | Open S2 for that trade, in the card's current state (Hidden or Revealed) | Always |
| Draw | Tertiary · Trade card footer | Open S2 with the pencil selected | A question is open on that trade |
| Quick reply | Pill · above composer | Acts as described in the turn (C1 to C6) | Shown by the turn |
| Edit on "Kyro heard" | Inline link | Open B2 | The line exists and Replay is open (until 9:00 am) |
| Play voice | Inline button · trader bubble | Play the recording | Audio still stored (Section 10.7) |
| Progress dot tap | Progress strip | Scroll the thread to that trade's card | Trade started |
| Back / close | Header close (×); iOS edge swipe; Android system back | Return to KY-S1. Progress is kept | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Progress strip | Progress indicator | Dots, one per selected trade (1 to 5); label "Trade {n} of {total}"; after the last, "Summary" | Show it's short |
| Thread | List | C1 to C7 turns, trader bubbles, trade cards (shared) | The review |
| Composer placeholder | Text | Question open: "Type, speak or draw your answer". No question open: "Ask Kyro about today" | Prompt the three ways to answer |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Screen | Loading | Opening | Header, progress strip skeleton, one Kyro "Thinking" shimmer |
| Screen | Live | 3:30 pm to 9:00 am, Replay ready | Interactive thread |
| Screen | Resumed | Opened again before 9:00 am | Thread restored, scrolled to the open question |
| Screen | Closed | Opened after 9:00 am the next trading day from N1 or an old link | C7 Closed variant; link to S3 |
| Screen | Read-only | Opened from S3 | Full thread; composer replaced by "Replay closed for this day"; Edit links hidden |
| Screen | Market hours | Opened 9:15 am to 3:30 pm for today | C7 Market hours variant only |
| Screen | Offline | No connection | N2 banner; typing and drawing work and queue; mic disabled with "Voice needs a connection" |
| Screen | Load error | Thread failed to load | "Couldn't load today's Replay." Retry |
| Section | Generating | Kyro turn being written | "Thinking" shimmer in the turn |
| Section | Turn error | A turn failed | "Kyro couldn't answer. Retry" inside the turn |
| Section | Keyboard open | Text field focused | Thread scrolls so the current card stays visible above the keyboard |
| Section | Very long answer | Over 1,000 characters | Bubble collapses after 8 lines with "Show more" |

#### Workflow
- Trader opens S1; C1 explains what's coming.
- For each trade: C2 question, answer, "Kyro heard", C3 reveal, C4 if the SL moved, C5.
- After the last trade, C6 summary.
- Trader can leave and come back until 9:00 am.

#### Notes
- **Responsive / platform:** at 360 wide the trade card keeps both charts; the card header wraps to two lines. iOS edge swipe and Android back return to KY-S1.
- **Analytics:** replay_opened (source = starter, push, history), replay_trade_started (n), replay_completed, replay_abandoned (last_step).

### C1 Intro
**Type:** Bot turn · **Platform:** iOS and Android · **Opened from:** S1 first open of the day · **Roles:** Trader
**Purpose:** Tell the trader what Replay will do and how to answer, in one short turn.
**Layout (top to bottom):** Kyro avatar · text · quick replies.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Start | Quick reply, primary | Post C2 for trade 1 | First open |
| Not today | Quick reply | Return to KY-S1; starter stays "Ready" | First open |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Text, 3 or more trades | Kyro text | "You took {n} Scalper trades today. Let's replay {k} of them on the charts you saw just before each order. Tell me why you took each one: type, speak, or draw on the chart. I'll show you how it went after you answer." | Set expectations |
| Text, 1 or 2 trades | Kyro text | "You took {n} Scalper trade(s) today. Let's replay them on the charts you saw just before each order. …" (rest as above) | Same, for small days |
| Language | Rule | Same text in Hindi when the app language is Hindi | Match the trader |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Turn | First open | Never started today | Text and quick replies |
| Turn | Resumed | Started before | C1 kept in the thread without quick replies |

#### Workflow
- Kyro posts C1; trader taps Start.

#### Notes
- **Analytics:** replay_intro_shown, replay_not_today.

### C2 Entry question
**Type:** Bot turn with trade card · **Platform:** iOS and Android · **Opened from:** C1 Start, previous trade's C5 · **Roles:** Trader
**Purpose:** Ask why the trader took this trade, showing only what they saw at that moment.
**Layout (top to bottom):** Kyro avatar · trade card (Hidden) · question text · quick replies.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Answer by typing | Composer | Trader bubble, then "Kyro heard", then C3 | Always |
| Answer by voice | Composer mic, B1 | Trader bubble with transcript and play button, then "Kyro heard", then C3 | Online |
| Answer by drawing | Draw or card tap, S2 | Trader bubble with drawing thumbnail (and any text or voice added in S2), then "Kyro heard", then C3 | Always |
| Skip this question | Quick reply | Trader bubble "Skipped", then C3; C4 and C5 still asked | Always |
| Skip this trade | Quick reply | Trader bubble "Skipped this trade", then C3; no C4 or C5 | Always |
| Edit on "Kyro heard" | Inline link | Open B2 | After an answer |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Trade card, Hidden | Trade card (shared) | Both charts exactly as at the entry order's timestamp: the trader's timeframe on each chart, indicators with their settings, drawings, visible range. An entry marker on the option chart at the entry candle; a matching vertical line on Nifty. Everything after entry hatched: "Rest of the trade shows after you answer". Header shows lots, side and entry time; no P&L, no exit, no SL | What they saw |
| Question | Kyro text | "Why did you take this trade?" Later trades may vary: "What made you enter here?", "What did you see before this one?" Hindi when the trader writes in Hindi | The entry why |
| Hint, first trade only | Secondary text | "Circle what you saw, say it, or type it. Anything helps." | Teach the three ways once |
| Quick replies | Pills | Skip this question · Skip this trade | Skip without guilt |
| "Kyro heard" line | Shared | e.g. "Kyro heard: volume spike, near 22,500, Nifty falling" | Confirm understanding |

#### AI behaviour ("Kyro heard")
- **Inputs:** the trader's text, voice transcript and drawing (strokes and the candles and price they cover); the chart state.
- **Output:** 1 to 3 readings, each 2 to 5 words, in the trader's language, using their own words where possible ("volume spike", not "high relative volume"). From a drawing alone, describe what it covers: "circled 10:28 to 10:33 candles", "line at 22,480 on Nifty".
- **Never:** add a reason the trader didn't give; judge the reason ("good setup"); say whether the reason was right.
- **Good:** Trader says "volume aa raha tha aur nifty gir raha tha" → "Kyro heard: volume aa raha tha, Nifty girna". Trader circles three red candles and types "this" → "Kyro heard: circled 3 falling candles, 10:29 to 10:32".
- **Bad (never):** "Kyro heard: classic bearish engulfing, a strong signal." (adds a term and a judgement)

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Card | Chart state exact | State saved for both charts | Card label "Your charts at {time}" |
| Card | Chart state partial | Only one chart's state saved, or saved state is older than the order by over 60 seconds | Missing chart shown with default settings; label "Your charts at {time} · some settings may differ" |
| Card | Chart state missing | No saved state | Both charts with default settings; label "Default charts · your settings weren't saved for this trade" |
| Turn | Waiting | Question open | Composer active, quick replies shown |
| Turn | Answered | Answer sent | Quick replies gone; "Kyro heard" under the trader bubble |
| Turn | Skipped | Skip used | "Skipped" bubble; no "Kyro heard" |
| Turn | Transcribing | Voice sent, transcript pending | Trader bubble with waveform and "Transcribing…" |
| Turn | Transcription failed | Speech-to-text failed | Bubble "Couldn't transcribe. Retry · Type instead"; audio kept until resolved |
| Turn | Unclear | Nothing readable in the answer (e.g. "hmm") | Kyro: "Got it. Anything you remember seeing on the chart?" once; any second reply or Skip moves on |

#### Workflow
- Kyro posts the card and question; trader answers in any way or skips.
- Kyro posts "Kyro heard"; trader can edit it.
- Kyro moves to C3.

#### Notes
- **Analytics:** entry_question_shown, entry_answered (modes = text, voice, draw; combination), entry_skipped, trade_skipped, kyro_heard_edited, chart_state (exact, partial, missing).
- **Accessibility:** card label reads "Two charts at 10:34:12 am. Nifty 3-minute with VWAP and EMA 20, one horizontal line at 22,480. NIFTY 19 Oct 22500 Put 1-minute. Entry marked. Rest hidden."

### C3 Reveal
**Type:** Bot turn with trade card · **Platform:** iOS and Android · **Opened from:** C2 answer or skip · **Roles:** Trader
**Purpose:** Show how the trade went, with every SL move and the exit on the chart.
**Layout (top to bottom):** Kyro avatar · trade card (Revealed) · result line · Kyro's read (what went right, what went wrong).

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Trade card tap | Card click | Open S2 Revealed | Always |
| Thumbs down on Kyro's read | Inline action | Open B3 | Always |
| (none else) | N/A | Kyro posts C4 or C5 right after | N/A |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Trade card, Revealed | Trade card (shared) | Charts extended from entry to exit on the same timeframes, hatch removed with a short wipe. Option chart markers: Entry (price, time), SL at entry (dashed line), each SL move (numbered dot and a step in the SL line), Exit (price, time). Nifty: matching vertical lines at entry and exit. The trader's drawing from C2, if any, stays on the chart | The outcome in context |
| Result line | Kyro text | "{Profit / Loss} of ₹{net P&L} after charges · held {holding time} · SL moved {k} times" (omit the SL part when k = 0). No adjective | The facts |
| Kyro's read | Kyro text, two short lists | "What went right" (1 to 2 lines) then "What went wrong" (0 to 2 lines), each judged against the trader's own reason, their SL at entry and the order data. e.g. Right: "Your entry matched what you said: the 3-min trendline broke and you entered on the next candle." Wrong: "Your SL moved from ₹82 to ₹74 while in loss, so the loss ran ₹520 past your first stop." When the entry was skipped, judges SL and exit only | The day-1 payoff: what went right and wrong |
| Haptic | Device | Light tick on reveal | Mark the moment |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Turn | Revealed | Always | As above |
| Card | No SL at entry | No SL order at entry | No dashed line; result line adds "no SL at entry" |
| Card | Partial exits | Exited in parts | One exit marker per fill; result line uses total net P&L |
| Card | Still open | Carried overnight (should not happen on intraday Scalper) | Result line "Still open at the close"; C5 skipped |

#### Workflow
#### AI behaviour (Kyro's read)
- **Inputs:** the trader's entry answer and readings, the chart state at entry, the trade's orders, fills and SL modifications.
- **Judges only the trader's own process:** did the entry match the reason they gave; was there an SL; did they keep it; did the exit follow their stop or their reason. Never judges the market or what a better trade would have been.
- **Always** names at least one thing that went right, first, even on a loss (e.g. "You had an SL at entry").
- **Never:** suggest a future trade, level, direction, size or time window; predict prices; label the trader ("impulsive", "greedy"); compare with other traders.
- **Good:** "Right: you exited at your SL without moving it. Wrong: you entered 2 candles after the breakout you described, ₹6 higher."
- **Bad (never):** "Next time buy the Put instead." · "You were greedy." · "Halve your size on expiry mornings."

#### Workflow
- Kyro reveals and gives its read; then C4 if SL moved, else C5.

#### Notes
- **Analytics:** reveal_shown (pnl_sign, sl_moves).

### C4 SL question
**Type:** Bot turn · **Platform:** iOS and Android · **Opened from:** C3 when the SL was modified · **Roles:** Trader
**Purpose:** Ask why the trader moved their stop-loss, pointing at each move.
**Layout (top to bottom):** Kyro avatar · question text · quick replies. (The card above in C3 already shows the numbered moves.)

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Answer (type, voice, draw) | Composer, B1, S2 | Trader bubble, "Kyro heard", then C5 | Always |
| Skip | Quick reply | "Skipped" bubble, then C5 | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Question, 1 move | Kyro text | "You moved your SL once, from ₹{a} to ₹{b} at {time}. What made you move it?" | Specific |
| Question, 2 or more moves | Kyro text | "Your SL moved {k} times: {a} → {b} → {c}. What was going on each time?" | Specific |
| Direction note | Kyro text, appended | When any move took the SL further from entry: "{m} of these moved it further from your entry." Stated as fact | The discipline fact |
| Quick replies | Pills | Skip | |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Turn | Waiting / Answered / Skipped | As C2 | As C2 |
| Turn | Trailing only | Every move brought the SL closer to price in profit | Question as above, no direction note |

#### Workflow
- Kyro asks; trader answers or skips; Kyro moves to C5.

#### Notes
- **Analytics:** sl_question_shown (moves, moved_away), sl_answered (modes), sl_skipped.

### C5 Exit question
**Type:** Bot turn · **Platform:** iOS and Android · **Opened from:** C3 or C4 · **Roles:** Trader
**Purpose:** Ask what made the trader close, with wording that doesn't repeat.
**Layout (top to bottom):** Kyro avatar · question text · quick replies.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Answer (type, voice, draw) | Composer, B1, S2 | Trader bubble, "Kyro heard", then the next C2 or C6 | Always |
| Skip | Quick reply | "Skipped", then next | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Question | Kyro text | One of, rotating so the same wording isn't used twice in a day: "What made you close here?" · "What told you it was time to get out?" · "You exited at ₹{price} at {time}. What happened there?" · "Was this exit your plan, or did something change?" · When the SL was hit: "Your SL closed this one at ₹{price}. What did you make of that?" | Natural, not robotic |
| Quick replies | Pills | Skip | |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Turn | Waiting / Answered / Skipped | As C2 | As C2 |
| Turn | Last trade | Final selected trade | After the answer, Kyro posts C6 |

#### Workflow
- Kyro asks; trader answers or skips; next trade or summary.

#### Notes
- **Analytics:** exit_question_shown (variant), exit_answered (modes), exit_skipped.

### C6 Daily summary
**Type:** Bot turn · **Platform:** iOS and Android · **Opened from:** last C5 · **Roles:** Trader
**Purpose:** Show what the trader's own reasons and habits led to today, and once there's history, how today compares.
**Layout (top to bottom):** Kyro avatar · heading "Your day in your words" · Reasons block · Right and wrong block · Habits block · History line (conditional) · feedback row · quick replies.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Reason row tap | Row tap · Reasons block | Scroll to that trade's card in the thread | Always |
| Habit row tap | Row tap · Habits block | Scroll to the first trade it refers to | Always |
| Thumbs up | Inline action | Save, N3 "Thanks" | Always |
| Thumbs down | Inline action | Open B3 | Always |
| See your patterns | Quick reply | Open S5 Your Patterns | 1 or more past Replay days |
| Ask Kyro | Quick reply "Ask about today" | Focus the composer; free chat about today, descriptive only | Always |
| Done | Quick reply | Return to KY-S1; day saved to S3 | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Reasons block | List, 1 to 5 rows | One row per answered entry, grouped when readings match: "{reading, in the trader's words}" · "{k} trade(s)" · "{net P&L}" . e.g. "Volume spike near a level · 2 trades · +₹3,240" · "Nifty falling · 1 trade · −₹1,180" · "Skipped · 1 trade · +₹420" | Which reasons paid today |
| Right and wrong block | Two short lists | "Went right today" (1 to 3 lines) and "Went wrong today" (0 to 3 lines), drawn from the day's Kyro's reads, e.g. "You kept your SL in 3 of 5 trades." · "Both losses came from entries you called 'gut feeling'." | The day-1 lesson |
| Habits block | List, 0 to 4 rows | Facts found in the order data, worded neutrally, each with the trade numbers: "Trade 4 was 2× the lots of trade 3, placed 90 s after its loss." · "SL moved further from entry in 2 of 5 trades." · "Losing trades held 3× longer than winning ones today (14 min vs 4.6 min)." · "Re-entered the same option within 2 min of an SL exit once." Rules in Section 10.5 | The heartbeat and foot strike |
| History line | Kyro text, 1 line | Only with 10 or more answered entries in history: e.g. "Across your last 18 answered trades, 'volume spike near a level' came up 7 times: 5 in profit." or "3rd day this week your SL moved further from entry after a loss." | Patterns across days |
| Feedback row | Inline | Thumbs up, thumbs down | Quality signal |
| AI label | Text | "AI generated · about your past trades, not advice" | Disclosure |

#### AI behaviour
- **Division of work:** the system computes every number and picks the habit rows from fixed rules (Section 10.5); the model groups the trader's readings and phrases rows.
- **Tone:** second person, plain, in the trader's language.
- **Never:** suggest a future action ("reduce size", "set a 15-minute stop", "avoid expiry mornings"); predict anything; label the trader; compare with other traders; state a history pattern from fewer than 10 answered trades. Right and wrong are about today's process only (Section 10.8).
- **Good:** "Nifty falling · 3 trades · −₹2,140." · "Trade 2 was entered 40 s after trade 1's SL exit, at 2× the lots."
- **Bad (never):** "Stop trading when Nifty is falling." · "Your volume setup is your edge, size up on it." · "You revenge-traded."

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Section | Not enough history | Fewer than 10 answered entries | No history line |
| Section | No habits | No rule triggered | Habits block reads "Nothing unusual in how you placed and managed today's trades." |
| Section | All skipped | Every entry skipped | Reasons block replaced by "No reasons today. Habits are below." |
| Turn | Generating | Summary being written | "Thinking" shimmer |
| Turn | Error | Failed | "Summary unavailable. Retry." |

#### Workflow
- Kyro posts the summary; trader reads, can rate, ask, or tap Done.

#### Notes
- **Analytics:** summary_shown (reasons, habits, history_line), summary_feedback (value, reason), summary_row_tapped (type).

### C7 Nothing to replay
**Type:** Bot turn · **Platform:** iOS and Android · **Opened from:** S1 in a state with nothing to review · **Roles:** Trader
**Purpose:** Explain why there's no Replay and where to go.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| See past days | Quick reply | Open S3 | Closed, Market hours variants |
| Back | Header close | KY-S1 | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Market hours variant | Kyro text | "Replay opens after 3:30 pm." | Keep the market-hours rule |
| Closed variant | Kyro text | "{Day}'s Replay closed at 9:00 am. Your answers are saved in Replay history." | Explain the window |
| No trades variant | Kyro text | "No Option Scalper trades today, so nothing to replay." | Explain |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Turn | Variants | As above | As above |

#### Workflow
- Kyro explains; trader goes to S3 or back.

#### Notes
- **Analytics:** replay_unavailable (reason).

### S2 Full-screen Chart
**Type:** Screen (modal presentation) · **Platform:** iOS and Android, portrait · **Opened from:** trade card tap or Draw in C2, C3 · **Roles:** Trader
**Purpose:** Let the trader look closely and draw on the exact charts they saw, then send the drawing as an answer.
**Layout (top to bottom):**
1. Nav bar: Close (×, left); title "Trade {n} · {entry time}"; Undo and Clear (right, while drawing)
2. Nifty chart, 40% of the remaining height
3. Option chart, 60%
4. Drawing toolbar, floating at the bottom: Pencil (on/off), colour (3 swatches), Pan (on/off)
5. Answer bar, sticky at the bottom: text field "Add a few words (optional)", mic, Send

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Draw | Gesture · one-finger drag on either chart | Freehand stroke on that chart, anchored to time and price so it stays on the candles | Pencil on and a question open |
| Pan / zoom | Gesture · two-finger drag and pinch | Move and zoom the chart; Hidden state can't scroll past entry | Always |
| Crosshair | Gesture · long-press (Pencil off) | Show time and price | Pencil off |
| Undo | Nav bar right | Remove the last stroke | 1 or more strokes |
| Clear | Nav bar right | Remove all strokes | 1 or more strokes |
| Colour swatch | Toolbar | Change stroke colour: accent, yellow, white | Pencil on |
| Mic | Answer bar | Open B1; transcript joins the drawing as one answer | Online |
| Send | Primary · Answer bar | Close S2; post one trader bubble with a drawing thumbnail plus any text or transcript; then "Kyro heard" and C3 (or the next step) | 1 or more strokes, text or voice |
| Close | Nav bar left; iOS swipe down; Android back | Return to S1; strokes and text kept as a draft on the card ("Draft drawing" tag) | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Charts | Chart | Same as the trade card, full size, Hidden or Revealed to match the card | Room to look and draw |
| Strokes | Drawing layer | 2 pt freehand, smoothed; max 20 strokes | The trader's own pattern |
| Read-only view | Mode | From S3 or after the question is answered: strokes shown, Pencil hidden, Send hidden | Look back |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Screen | Hidden | Opened from C2 | Hatch after entry, Pencil on if opened by Draw |
| Screen | Revealed | Opened from C3 or later | Full trade with markers; Pencil available for C4 and C5 |
| Screen | Read-only | Question answered or Replay closed | No toolbar or answer bar |
| Screen | Loading | Charts loading | Skeleton charts |
| Screen | Offline | No connection | N2; drawing and text still work and queue; mic disabled |
| Screen | Stroke limit | 20 strokes | Pencil disabled with "Up to 20 strokes. Undo to draw more." |

#### Workflow
- Trader opens the chart, draws on what they saw, optionally adds words or voice, taps Send.

#### Notes
- **Analytics:** fullscreen_opened (state), stroke_count, drawing_sent (with_text, with_voice).
- **Accessibility:** Pencil needs fine touch; VoiceOver and TalkBack users get a "Mark a time" alternative: pick a candle range from a list, which counts as a drawing.

### S3 Replay History
**Type:** Screen (pushed) · **Platform:** iOS and Android · **Opened from:** Kyro ⋮ › Replay history, C7 See past days · **Roles:** Trader
**Purpose:** Let the trader reopen past days, read-only.
**Layout (top to bottom):** Nav bar: Back, title "Replay history" · list of days, newest first, 20 per load with load more.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Day row | Row tap | Open S1 read-only for that day | Always |
| Load more | Scroll · infinite load | Next 20 days | More days |
| Back | Nav bar; edge swipe; system back | KY-S1 | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Day row | List item | Leading: two-chart thumbnail of that day's first trade. Title: "{Day, d Mon}". Subtitle: "{k} of {n} trades answered". Trailing: day net P&L of the replayed trades | Find a day |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Screen | Loading | Opening | Skeleton rows |
| Screen | Empty | No Replays yet | "Your replayed days will show here." |
| Screen | Load error | Failed | "Couldn't load history." Retry |
| Screen | Offline | No connection | N2; cached rows only |
| Row | Not started | Day had a Replay but trader never opened it | Subtitle "Not replayed"; opens S1 read-only with cards and reveals but no answers |

#### Workflow
- Trader scrolls, taps a day, reads.

#### Notes
- **Analytics:** history_opened, history_day_opened.

### S4 Replay Settings
**Type:** Screen (pushed) · **Platform:** iOS and Android · **Opened from:** Kyro ⋮ › Replay settings · **Roles:** Trader
**Purpose:** Turn Replay and its push on or off, and delete Replay data.
**Layout (top to bottom):** Nav bar: Back, title "Replay settings" · Replay toggle with helper · Push toggle with helper · Language note · Danger section: Delete all Replay data.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Replay | Toggle | Save on toggle; Off hides the starter and stops N1 and selection | Always |
| Replay ready notification | Toggle | Save on toggle | Replay on |
| Delete all Replay data | Danger · text button | Open M1 | Always |
| Back | Nav bar; edge swipe; system back | KY-S1 | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Replay toggle | Toggle | Label "Replay"; helper "After the close, Kyro replays up to 5 of your Option Scalper trades and asks why you took them." Default: On (Assumption) | Control |
| Push toggle | Toggle | Label "Replay ready notification"; helper "One notification after 3:30 pm on days you traded on the Scalper." Default: On | Control |
| Language note | Read-only text | "Kyro replies in the language you answer in." | Explain |
| Delete | Danger text button | "Delete all Replay data" with helper "Answers, voice notes, transcripts and drawings." | Privacy |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Field | Saving failed | Toggle didn't save | Toggle reverts; N3 "Couldn't save. Try again." |
| Screen | Offline | No connection | Toggles disabled with "Needs a connection" |
| Field | Push blocked by OS | Notifications off at OS level | Helper "Notifications are off for Sahi" with Open settings (External: OS settings) |

#### Workflow
- Trader toggles or deletes.

#### Notes
- **Analytics:** replay_toggled, replay_push_toggled, replay_delete_started.

### S5 Your Patterns
**Type:** Screen (pushed) · **Platform:** iOS and Android, portrait · **Opened from:** KY-S1 "Your patterns" starter, Kyro ⋮ › Your patterns, C6 See your patterns · **Roles:** Trader
**Purpose:** Show the trader their own trading language: which of their reasons and habits have made or lost money over past days, so it's in their head before the next trade. Open any time, including market hours.
**Layout (top to bottom):**
1. Nav bar: Back, title "Your patterns"
2. Segmented control: Day, Week, Month. Default: Week
3. Period line: "Mon 5 Oct to Fri 9 Oct · 14 trades replayed, 11 answered"
4. Headline card: one sentence for the period, e.g. "Trendline breaks paid. Gut entries didn't."
5. Your reasons: list of the trader's readings for the period
6. Gut feeling check: how the trader's "gut" entries did
7. Your habits: the habit rows for the period with counts
8. Footnote: "Built from your answers and orders up to yesterday's close. Today's trades show after 3:30 pm."

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Day / Week / Month | Segmented control | Switch period; Day shows the last trading day | Always |
| Reason row | Row tap · Your reasons | Expand to show its trades: date, option, P&L | Always |
| Trade row (expanded) | Row tap | Open S1 read-only for that day, scrolled to the trade | Always |
| Habit row | Row tap | Expand to show the trades it counted | Always |
| Back | Nav bar; edge swipe; system back | KY-S1 | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Headline card | Summary card | One sentence comparing the best- and worst-paying reasons in the period, in the trader's words. Hidden when fewer than 5 answered trades | The pattern in one line |
| Your reasons | List, 1 to 8 rows | Per reading: label in the trader's words, trades, in profit (e.g. "5 of 7"), net P&L, a small win/loss bar. Sorted by trades, most first. Readings with fewer than 3 trades grouped under "Other reasons" | Which reasons pay |
| Gut feeling check | Summary card | "Gut feeling: {k} trades · {w} in profit · {net}". Shown when 2 or more answers were gut or "just felt it" | Answer "is my gut right?" |
| Your habits | List, 0 to 5 rows | Habit rows from Section 10.5 counted over the period, e.g. "SL moved further from entry: 4 of 14 trades · those 4 lost ₹3,880" | The heartbeat |
| Footnote | Secondary text | As in Layout | Make clear today isn't included |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Screen | Loading | Opening | Skeleton cards |
| Screen | Not enough yet | Fewer than 5 answered trades in the period | "Replay a few more days to see your patterns. {k} answered so far." Lists shown without the headline |
| Screen | Empty | No Replay days | "Your patterns show after your first Replay." |
| Screen | Market hours | Opened 9:15 am to 3:30 pm | Same content, past days only; footnote shown in accent |
| Screen | Load error | Failed | "Couldn't load your patterns." Retry |
| Screen | Offline | No connection | N2; last cached view |

#### Workflow
- Trader opens S5 before the open or between trades.
- Reads the headline, their reasons and habits.
- Expands a reason to see its trades; may open one.

#### Notes
- **AI behaviour:** the headline is phrased by the model from computed numbers only; same limits as C6. Never says what to do next.
- **Analytics:** patterns_opened (source, during_market), patterns_period_changed, patterns_reason_expanded.

### B1 Voice Recorder
**Type:** Bottom sheet · **Platform:** iOS and Android · **Opened from:** composer mic tap, S2 mic · **Roles:** Trader
**Purpose:** Record a spoken answer, in Hindi, English or Hinglish.
**Layout (top to bottom):** grabber · live waveform · timer "0:12 / 1:00" · hint "Speak in any language" · row: Cancel (left), Stop and send (centre, primary).

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Stop and send | Primary · centre | Stop, close B1, post the bubble with "Transcribing…" | Recording 1 second or longer |
| Cancel | Tertiary · left; swipe down | Discard and close | Always |
| Auto-stop | System | At 60 s, stop and send | 60 s reached |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Waveform | Progress indicator | Live input level | Show it's listening |
| Timer | Read-only value | Elapsed / 1:00 | Limit |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Sheet | Recording | Open | Waveform, timer |
| Sheet | Too short | Under 1 s | "Hold a little longer" and stays open |
| Sheet | Interrupted | Call or other app takes the mic | Recording stops; "Recording stopped." Send what's recorded or Cancel |
| Sheet | Offline | No connection | Not opened; composer shows "Voice needs a connection" |

#### Workflow
- Trader speaks, taps Stop and send.

#### Notes
- **Analytics:** voice_started, voice_sent (seconds), voice_cancelled.

### B2 Edit What Kyro Heard
**Type:** Bottom sheet - form · **Platform:** iOS and Android · **Opened from:** Edit on any "Kyro heard" line, long-press › Edit on a trader bubble · **Roles:** Trader
**Purpose:** Let the trader fix a wrong transcript or reading before it counts.
**Layout (top to bottom):** title "What did you mean?" · Transcript field (voice answers only) · Readings: removable pills plus "Add" · footer Save (primary), Cancel.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Edit transcript | Multi-line text input | Edits text; readings refresh on Save | Voice answer |
| Remove reading | Pill × | Removes it | 1 or more readings |
| Add | Inline action | Adds a text input for a new reading, max 40 characters | Fewer than 5 readings |
| Save | Primary · footer | Update the bubble and "Kyro heard"; N3 "Updated" | Changes made |
| Cancel | Tertiary; swipe down | Close without changes | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Transcript | Multi-line text input | Current transcript, max 1,000 characters | Fix mishearing |
| Readings | Pills | Current readings, 0 to 5 | Fix interpretation |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Form | Default / Saving / Saved / Failed | Standard | Failed: "Couldn't save. Try again", input kept |
| Form | Closed day | Opened after 9:00 am | Not opened; Edit links hidden |

#### Workflow
- Trader fixes text or readings, taps Save.

#### Notes
- **Analytics:** kyro_heard_edited (changed = transcript, readings).

### B3 Summary Feedback
**Type:** Bottom sheet - action sheet · **Platform:** iOS and Android · **Opened from:** C6 thumbs down · **Roles:** Trader
**Purpose:** Learn why a summary didn't help.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Reason | List item tap | Save, close, N3 "Thanks for telling us" | Always |
| Cancel | Tertiary | Close | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Reasons | List | Wrong numbers · Misunderstood my answer · Felt judgemental · Felt like advice · Not useful · Other | Quality signal |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Sheet | Default | Open | List |

#### Workflow
- Trader picks one reason.

#### Notes
- **Analytics:** summary_feedback (reason).

### B4 Microphone Permission
**Type:** Bottom sheet - primer · **Platform:** iOS and Android · **Opened from:** first mic use · **Roles:** Trader
**Purpose:** Explain why Kyro wants the mic before the OS asks.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Allow | Primary | External: OS mic prompt; if granted, open B1 | First time |
| Not now | Tertiary | Close; inline hint in S1 | First time |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Title | Text | "Answer with your voice" | |
| Body | Text | "Say why you took a trade, in any language. Kyro writes it down for you. Recordings are deleted once written down." (Assumption: deletion rule, Section 10.7) | Trust |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Sheet | Denied before | OS permission denied | Primer replaced by "Mic is off for Sahi" with Open settings (External: OS settings) |

#### Workflow
- Trader allows or declines once.

#### Notes
- **Analytics:** mic_primer_shown, mic_permission (granted, denied).

## 9. Supporting Surfaces
| ID | Surface | Parent | Trigger | Contains | Exit |
|---|---|---|---|---|---|
| M1 | Delete All Replay Data | S4 | Delete all Replay data | Title "Delete all Replay data?" Body "This deletes your answers, voice notes, transcripts and drawings for every day. Your trades aren't affected. This can't be undone." Buttons: Delete (danger), Cancel | Delete: S4 with N3 "Replay data deleted". Cancel: S4 |
| N1 | Replay ready | System | Day's Replay ready, 1 or more Scalper trades, push on, after 3:30 pm | Title "Replay is ready". Body "{k} of today's trades are ready to replay." No P&L, no instruments. Max one per trading day | Opens S1 (or S1 with C7 Closed after 9:00 am). Expires at 9:00 am next trading day |
| N2 | Offline | System | No connection on S1, S2, S3 | Banner "You're offline. Typing and drawing still work and will send when you're back. Voice needs a connection." | Clears on reconnect, queued answers send in order |
| N3 | Result toasts | S1, S4, B2, B3 | Save, delete, feedback | "Updated" · "Thanks for telling us" · "Thanks" · "Replay data deleted" · "Couldn't save. Try again." | Auto-dismiss after 3 s |

## 10. Business Rules

### 10.1 Replay principles
1. **Outcome hidden until you answer.** Exit, P&L, SL moves and the chart after entry stay hidden until the entry answer or a skip.
2. **Your words, not ours.** No reason chips or categories in the UI. Kyro plays back readings in the trader's own words; tags stay internal.
3. **Judge the past, never prescribe the future.** Kyro says what went right and wrong in the trader's own process, against their own reason and SL. It never suggests a future trade, level, size or rule (Section 10.8).
4. **Process over P&L.** SL breaks are picked first, a lucky win with a broken SL is shown, and right and wrong are about how the trade was taken, not whether it made money.
5. **Your history only.** No comparisons with other traders or market averages.
6. **Skipping is fine.** Every question can be skipped, with no follow-up nudge.

### 10.2 Timing
- Nothing about the current day's trades renders between 9:15 am and 3:30 pm IST on a trading day: no Replay starter, push, badge or Replay screen content for today. Nothing from Replay is pushed during those hours.
- Past days stay available any time, on demand: S3 Replay History and S5 Your Patterns can be opened during market hours, so the trader can look at their patterns before or between trades.
- Replay for day D is available from when it's ready (target 3:45 pm) until 9:00 am on the next trading day. After that, the day is read-only in S3.
- Times come from the server; the app checks on resume.

### 10.3 Trade selection
- **Eligible trades:** intraday trades whose entry order was placed from the Option Scalper split chart (OS-S1) on day D. A trade is one entry and its exits in the same option.
- **SL broken (a trade qualifies if any is true):** the SL was moved further from the entry price at any time; the SL was cancelled with the position open; the trade had no SL at entry. Assumption: these three conditions; confirm with Suhas and compliance.
- **Selection, up to 5:**
  1. SL-broken trades, largest loss first, up to 2.
  2. The biggest win (highest net P&L), if not already picked.
  3. The biggest loss (lowest net P&L), if not already picked.
  4. The median trade by net P&L among the rest.
  5. Remaining SL-broken trades, largest loss first, until 5.
- With fewer than 5 eligible trades, all are shown. With 1 or 2, all are shown.
- Trades are presented in time order, not in selection order, so the label "biggest loss" is never implied by position.

### 10.4 Chart state
- On OS-S1 the system saves, per chart, every change to: instrument, timeframe, indicators and their settings, drawings, visible time range and price scale, with a timestamp to the second.
- The trade card shows, for each chart, the last saved state at or before the entry order's timestamp, rendered with Sahi's chart component and the same market data.
- If a state is older than 60 seconds before the order, or missing, the card says so (C2 states).
- Saving never blocks or slows order placement; failed saves retry in the background.

### 10.5 Habit rows (C6)
Each fires from order data only. Thresholds are Assumptions to calibrate in beta.
| Habit | Fires when | Row copy pattern |
|---|---|---|
| Size up after loss | A trade's lots are 1.5× or more the previous trade's, entered within 10 min of that trade's losing exit | "Trade {n} was {x}× the lots of trade {m}, placed {t} after its loss." |
| Quick re-entry | Same or opposite option entered within 2 min of an SL exit | "Re-entered {t} after an SL exit on trade {m}." |
| SL moved away | Any trade with an SL moved further from entry | "SL moved further from entry in {k} of {n} trades." |
| Losers held longer | Average holding time of losing trades is 2× or more that of winners, with 1 or more of each | "Losing trades held {x}× longer than winning ones today ({a} vs {b})." |
| No SL | Any trade with no SL at entry | "{k} trade(s) had no SL at entry." |
- Max 4 rows, in this order of priority: size up after loss, quick re-entry, SL moved away, no SL, losers held longer.
- The history line needs 10 or more answered entries across all days; a reading is mentioned only if it appears in 3 or more trades.

### 10.6 Answers and readings
- Any answer may combine text, voice and drawing. One trader message per question; additions before Kyro replies merge into it.
- Kyro generates 1 to 5 readings per answer, shown as "Kyro heard". Readings map to internal tags (e.g. volume, level, Nifty direction, pattern, indicator, news, gut) used only to group stats. Tags are never shown as chips or categories.
- Edits in B2 replace the readings. Readings count for stats only once Replay closes at 9:00 am, so late corrections still count.
- Skipped questions and "Unclear" answers are excluded from reason stats; habits still count.

### 10.7 Data and privacy
- Assumption: audio is deleted once transcribed and confirmed (trader didn't edit within the session, or Replay closed). Transcripts, readings and drawings are kept while the account is active.
- Delete all (M1) removes answers, audio, transcripts, readings and drawings within 30 days, including backups.
- Support staff can't view answers. Data isn't used for marketing or to train models outside Sahi. Open item: model-training policy.

### 10.8 Compliance and Kyro's limits
- Kyro in Replay talks only about the trader's own past trades. It may say what went right and wrong in how a trade was taken, judged against the trader's own stated reason, their SL and their order data (C3 Kyro's read, C6, S5). This is a concept decision (13 Dec 2026) and needs Sahi compliance sign-off.
- Never: suggest a future trade, instrument, level, direction, size, stop distance, time window or rule; predict prices; label the trader (impulsive, greedy); compare with others.
- The current Kyro reply in R1 suggests halving size in the first 90 minutes on expiry day and a 15-minute stop rule. Those forward-looking lines are not allowed in Replay.
- Fallback if compliance refuses right and wrong: the trader rates each decision themselves after the reveal ("Looking back, was this a good decision, whatever the result?") and Kyro only counts ("You rated 3 of 5 decisions good; 2 of those lost").
- If the trader asks Kyro "what should I do?" in Replay, Kyro answers: "I can show you what happened in your trades, but I can't suggest what to do. Want to see how this reason has worked for you before?" Open item: compliance wording.
- Every Kyro turn shows the AI label; C6 and S5 add "about your past trades, not advice".

## 11. Roles and Permissions
Not applicable: single role (Trader). Each trader sees only their own trades and Replay data.

Assumption: Sahi support staff cannot view a trader's answers, recordings, transcripts or drawings.

## 12. Release Plan
- **MVP (v1.1, app):** OS-S1 chart-state saving, KY-S1 starters, S1 to S5, C1 to C7, B1 to B4, M1, N1 to N3. iOS and Android, portrait. English and Hindi UI; Hindi, English and Hinglish voice and replies.
- **Later:** desktop Kyro read-only Replay; a pre-market card (9:00 to 9:15 am) with one line from S5; an in-trade echo on the Scalper showing how similar past trades went (breaks the market-hours rule on purpose; needs its own decision); weekly summary; replay of trades placed from the option chain and other screens; share a replay card.
- **Concept validation (before the pitch):** show `prototype/replay/` to the 3 traders who already review by hand; watch them replay 3 trades without help; count answers (and how: type, voice, draw), reactions at the reveal, and whether they ask for S5; write down their exact words. Then run Replay by hand on WhatsApp for 5 trading days and count replies on day 1 and day 5.
- **Rollout:** remote feature flag; 4-week opt-in beta for active Option Scalper users; then wider release. Chart-state saving ships first, at least 2 weeks before the beta, so beta traders have exact charts from day one.
- **Launch criteria (proposed):**
  - Compliance has signed off question, Kyro's read, summary, patterns, refusal and push copy, including right and wrong.
  - Chart replay matches the live chart on a test set of 100 recorded sessions (same indicators, drawings and visible range).
  - Every summary number matches order records on a 200-session test set; reviewers rate 95% or more of Kyro's reads fair to the trader and free of forward-looking advice.
  - Voice transcripts on a Hinglish trading test set are good enough that fewer than an agreed share need editing. Open item: threshold.
  - Automated test: nothing from Replay renders and no push is sent between 9:15 am and 3:30 pm, including with a wrong phone clock and on resume.
  - Delete all works end to end.
  - VoiceOver and TalkBack can complete a 3-trade Replay without drawing or voice.
- **Measured after launch:** the metrics in 1.1.

## 13. Open Items
| # | Where | Open item / assumption |
|---|---|---|
| 1 | Header | Open item: reviewers and sign-off owners |
| 2 | 1.1 Goals | Open item: all metric targets; baselines from beta weeks 1 to 2 |
| 3 | 1.3 Risks | Assumption: the trade card is rendered by Sahi's own chart component with the same data, so it matches what the trader saw |
| 4 | 1.3 Risks | Open item: confirm SL modification history (each move with time and price) is stored today |
| 5 | 1.3 Risks | Open item: speech-to-text vendor, on-device or server, Hinglish accuracy |
| 6 | 1.3 Risks | Open item: Kyro platform support for rich cards, full-screen chart and voice input |
| 7 | NFR-01 | Assumption: Replay ready by 3:45 pm |
| 8 | NFR-02 | Assumption: trade card renders in under 1.5 s on a mid-range Android phone over 4G |
| 9 | NFR-03 | Assumption: transcript within 3 s; 60 s recording limit |
| 10 | NFR-04, 10.7 | Assumption: audio deleted once transcribed and confirmed |
| 11 | NFR-06 | Assumption: WCAG 2.1 AA target |
| 12 | 10.3 | Assumption: definition of SL broken (moved away, cancelled while open, none at entry) |
| 13 | 10.3 | Assumption: selection order (SL broken first up to 2, biggest win, biggest loss, median, then more SL broken) |
| 14 | 10.4 | Assumption: 60-second staleness limit for chart state |
| 15 | 10.5 | Assumption: habit thresholds (1.5× size within 10 min, 2 min re-entry, 2× holding time) |
| 16 | 10.5 | Assumption: history line needs 10 answered entries and 3 trades per reading |
| 17 | 10.7 | Open item: whether Replay answers may be used to train Sahi's models |
| 18 | 10.8 | Open item: compliance wording for Kyro's refusal to advise |
| 19 | 12 | Open item: voice accuracy launch threshold |
| 20 | S4 | Assumption: Replay on by default for Option Scalper users |
| 21 | KY-S1 | Assumption: Replay starter goes first in the starter list, above Review my scalping trades |
| 22 | 1 Overview | Open item: how Replay and Mirror coexist for a trader who uses both (two post-close reviews, two pushes). Proposed: one combined push when both are on |
| 23 | 10.8 | Open item: compliance sign-off for Kyro saying what went right and wrong; fallback is the trader's own rating |
| 24 | S5 | Open item: whether traders open S5 before or during a session; tested in the prototype session |
| 25 | 1.3 Risks | Open item: answer rate after 2 weeks; tested by the 5-day WhatsApp run |
| 26 | 1 Overview | Assumption: the 3 of 5 traders' workaround is typical of Option Scalper users; small sample |

## 14. References
| Reference | Relates to |
|---|---|
| R1 `docs/img/replay/r1-kyro-whatsapp-feedback.png`: Kyro's Hindi post-close analysis and trader feedback in the Sahi community ("कायरो ये फीचर मुझे बहुत अच्छा लगा") | 1 Overview, 10.8 |
| R2 `docs/img/replay/r2-kyro-win-rate-chart.png`: Kyro reply comparing today's win rate and profit factor with baselines | 1 Overview |
| R3 `docs/img/replay/r3-kyro-benchmark-table.png`: Kyro historical benchmark table and loser holding ratio | 1 Overview, 10.5 |
| R4 `docs/img/replay/r4-kyro-empty-state.jpg`: Kyro chat empty state with starters | KY-S1 |
| Sahi Mirror (Mobile) PRD v2.0, `docs/sahi-mirror-mobile-prd.md` | Principles, 10.1, 10.2 |
| Sahi Payoff (Mobile) PRD v1.0 and `prototype/payoff-mobile/`: Option Scalper split chart rebuild | OS-S1, trade card |
| `prototype/payoff/data/`: real 1-minute Kite data used by the prototype | Prototype |
| [Business Standard: F&O net losses widened in FY25 (SEBI study)](https://www.business-standard.com/markets/news/net-losses-of-traders-in-fo-widens-in-fy25-sebi-study-125070701221_1.html) | 1 Overview |
| Grilling session with Suhas, 12 Dec 2026 (Q1 to Q25) | Whole PRD |
| Product critique with Suhas, 13 Dec 2026 (emil-product-thinking, 13 questions and verdict) | v1.1 changes |
| Trader conversations, Dec 2026: 5 options traders asked how they review; 3 reopen the chart and match order-log times to candles | 1 Overview |
| `prototype/replay/index.html`: clickable prototype of KY-S1, S1 to S5, C1 to C7, B1 to B4 | Whole PRD |
