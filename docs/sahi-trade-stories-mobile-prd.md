# Sahi Trade Stories (Mobile) PRD
*Full PRD: Trade Stories. After the close, a trader turns a closed options trade into a story: their edge at the entry and their reason at each add and exit, replayed on the exact charts they traded. They save the good and bad ones to a Library of references, and can share any of them as an image with a link to the interactive chart. Use this to design the screens in Figma, to build the prototype, and to pitch the concept to Sahi.*

**Product type:** Mobile app, AI feature, Chatbot, Website · **Depth:** Full PRD · **Version:** v1.13 · **Date:** 28 Dec 2026 · **Status:** Draft for review

**Owner:** Suhas · **Reviewers / sign-off:** Open item: Sahi product, design and engineering leads
> Scope note: Trade Stories (T-09) is a separate concept from Replay (T-08, `docs/sahi-replay-mobile-prd.md`). It keeps two ideas from Replay: the trade comes back on the exact charts the trader saw at the entry, and the rest of the trade stays hidden until the trader says why they entered. It drops Replay's judgement: Kyro gives no verdicts, asks no SL question and writes no daily summary. The trader tells the story; Kyro asks, listens, transcribes and draws the fills.
>
> Changes: v1.13 makes the charts move smoothly in price and time (Chart movement, Section 7; S2; S6), and lets the crosshair on the underlying chart move the time and P&L too. v1.12 clears a toast when the screen changes (Toast, Section 7). v1.11 fades the charts while a story finishes, so the wrong part of the day never shows, and fades the chart in on the shared page (S2, S6; Motion, Section 7). v1.10 sets how screens, sheets, questions and messages move, and lets a sheet be dragged down (Sheet and Motion, Section 7; NFR-09; row 35 of Section 13). v1.9 rebuilt the note on the chart to match Sahi's own callout to the pixel, in size, type, arrow, shadow and position (Note, Section 7). v1.8 asks before throwing away unsaved edits to a story (FR-27; B4; new M3), and records that the finished story keeps one total P&L (10.5). v1.7 hides each trade's P&L and number of fills in the trade list until that trade is told (FR-26; B1; 10.1, rule 1). v1.6 redesigned the timeline: a box under the charts with one coloured line for each minute, moving under a fixed centre line (decision in 1.4; Timeline, Section 7; S2). v1.5 coloured the timeline green where the trade was in profit and red where it was in loss (Timeline, Section 7; S2), and replaced the drawn Kyro logo with the real one. v1.4 redrew the Library cards in the style of Sahi's breakout cards: a line with volume instead of candles (S5). v1.3 moved the trader's words from under the timeline onto the chart, in Sahi's white callout by the fill they belong to (Note, Section 7). v1.2 added sections 7 to 14, and corrected what happens to a half-told trade at 9:00 am (kept as a draft that continues after 3:30 pm, as agreed on 21 Dec). v1.1 moved telling and viewing to one screen, S2 Playback (decision in 1.4) · C2, C3, C4 and S3 removed · C8, B7 and B8 added.
>
> IDs: S for screens and pages, C for Kyro conversation turns, B for bottom sheets, M for modals, N for notifications. Existing surfaces keep a prefix: KY-S1 Kyro chat (owned by Kyro), OS-S1 Option Scalper split chart (owned by the Option Scalper), OR-S1 Closed trade detail (owned by Orders).

## 1. Overview
- **Problem / why:** Traders tell the stories of their trades today, but with no help from their broker:
  1. On X, traders post chart screenshots marked up by hand: entered here, added more here, exited here.
  2. To share a trade's story, a trader has to narrate it, or screenshot the chart and annotate where they bought, where they added and what their edge was.
  3. Traders want a collection of their good and bad trades to come back to, the way designers keep a library of references.

  Sahi already holds every fill with its time and price, and (a dependency shared with Replay) the state of the trader's charts at the moment of each order. Nothing turns that into a story.
- **Evidence:** observation of options traders' posts on X (insights 1 and 2) and Suhas's own need as a trader (insight 3). Open item: no trader research yet; the evidence plan is left out of this pitch version.
- **Concept:** After the close, the trader asks Kyro to summarise their trades. Kyro lists the scripts they traded in the last session, for example Nifty, Reliance and Bank Nifty. The trader picks Nifty, and Kyro opens their first Nifty trade on both Option Scalper charts exactly as they were at the entry, with their indicators and drawings, and everything after the entry hidden. The screen asks what their edge was. The trader types, says or draws it: "a classic flag and pole, and the volume was good". The trade then plays forward from that point along a timeline and stops at each add and each exit ("Added 50%. What made you add?") for an optional one-line reason, such as "the volume followed, so I added more". The trader can drag back to any stop and change what they wrote. The same screen then becomes the finished story, where dragging the line shows their P&L at any minute. They can save it to their Library, wins and losses alike, and share it as an image with a link to the interactive chart on Sahicharts. A shared story never shows P&L, option prices or quantity.
- **Positioning:** for the trader, the story is already drawn: no screenshots and no annotating by hand. For Sahi, every shared story is a Sahi chart in someone's feed, with a link that opens Sahicharts.
- **Users / roles:** Trader: an Option Scalper user who tells, saves and shares stories. Viewer: anyone who opens a shared link; no Sahi account needed.
- **Main jobs:** Trader: tell a trade's story while it's fresh, keep the good and bad ones as references, share a trade without narrating it by hand. Viewer: see how the trade unfolded and explore the chart.
- **Entry points:** "Summarise my trades" starter in KY-S1 Kyro chat, or the same request typed to Kyro; N1 Stories ready push after the close; "Tell this trade's story" on OR-S1 Closed trade detail; Kyro overflow (⋮) › Library and the "My Library" starter; a shared link (viewers).
- **In scope:** script picker; the trade at the entry on both Option Scalper charts, exactly as the trader saw them; the edge question, answered by typing, voice or drawing; the replay with a pause at each fill; an optional takeaway; the finished story with a P&L scrub on the same screen; the Library (deliberate save, grid, filters, tags); share preview, image card and link; the shared story page on Sahicharts; edit, stop sharing and delete; the after-close push.
- **Out of scope / owned elsewhere:** Kyro saying whether a trade, entry, add or exit was right or wrong; Replay's SL and exit questions and daily summary (Replay PRD); stats in the Library; video sharing; more than one story per share; public profiles, feeds, likes or comments; referral rewards for sharing; carry-forward positions, equity cash and futures (later); options trades placed outside the Option Scalper; compliance sign-off and disclaimer copy (left out of this pitch version); desktop app.
- **Platforms and frames:** iOS and Android, portrait. Frames 390×844 (iOS) and 360×800 (Android). S6 Shared story page: web on Sahicharts, responsive, frames Mobile 390 and Desktop 1440.

### 1.1 Goals, non-goals and success metrics
| Goal | Metric | Baseline | Target |
|---|---|---|---|
| **Primary:** Traders tell their trades | Share of traders with 1 or more closed Option Scalper trades in a week who tell 1 or more stories that week | Beta weeks 1 to 2 | Open item: target |
| **Primary:** Traders share their stories | Shares per 100 stories told | Beta weeks 1 to 2 | Open item: target |
| **Primary:** Shared stories bring people to Sahi | Share of S6 visitors who go on to use Sahicharts beyond the story or sign up for Sahi | Beta weeks 1 to 2 | Open item: target |
| Traders build a library of references | Stories saved to the Library per trader per month | Beta weeks 1 to 2 | Open item: target |
| The Library holds references, not trophies | Share of losing trades among saved stories | Beta weeks 1 to 2 | Open item: target |
| Traders come back to their references | Share of traders with a saved story who open the Library again within 30 days | Beta weeks 1 to 2 | Open item: target |
| Guardrail: shared stories cause no harm | Complaints about and takedowns of shared stories | Beta weeks 1 to 2 | Open item: threshold |

**Non-goals:** Trade Stories does not judge trades, predict prices, recommend trades, levels, direction or position size, or rank or compare traders. It is not a social network inside Sahi: no feed, followers, likes or comments. It shows nothing during market hours except the read-only Library. Getting traders to trade more is not a goal.

### 1.2 Users and roles
| Role / persona | Main jobs | Context and constraints |
|---|---|---|
| Trader: Option Scalper user | Tell the story of a closed trade while it's fresh | On the phone after 3:30 pm or before 9:00 am, often right after the close; one-handed; speaks Hindi, English or Hinglish |
| Trader who posts on X | Share a trade as content without marking up screenshots | Cares how the card looks and whether the link gets reach; may not want P&L or capital visible |
| Trader keeping references | Save setups, losers included, and look at them again | Opens the Library before or during the session to look at their own setups; it is read-only during market hours |
| Viewer | Open a shared link, see the trade unfold, explore the chart | Arrives from X on a phone, often not a Sahi user; no login |

### 1.3 Constraints, dependencies and risks
| Risk | Impact | Mitigation or owner |
|---|---|---|
| Traders don't want to share without P&L, since showing off is part of why people post | Share rate stays low | P&L stays in the private story; the card leads with the setup, the edge and the drawing. Shares per 100 stories is a primary metric. Open item: whether a P&L option ever comes back |
| The replayed chart doesn't match what the trader saw | The story feels wrong and trust collapses | Chart state saved at every change on the Option Scalper (dependency below); the card says "Your charts at {hh:mm:ss am}" |
| Hindsight: the trader knows how the trade ended | The edge gets rewritten to fit the result | Everything after the entry stays hidden until the edge is given or skipped (Section 10) |
| Posts with links get less reach on X (R5) | Fewer link visits | The image is attached to the post and prints a short link, so the link still works from the image or a reply |
| Telling takes too long after a busy day | Stories started and not finished | Fill reasons and the takeaway are optional, with one tap to play on; the edge can be skipped; Kyro keeps the trader's place, and at 9:00 am it becomes a draft that continues after 3:30 pm |
| Text the trader writes (edge, reasons, takeaway, display name) is public on a Sahi-hosted page | Abusive or misleading text under Sahi's name | Open item: report link and moderation on S6. The trader can stop sharing at any time |
| A link spreads further than the trader meant | Privacy | No account details on S6; no name unless the trader adds one; Stop sharing turns the link off; Assumption: links can't be guessed |
| Voice transcription mishears Hinglish or trading terms | Wrong edge text or tags | The transcript goes in the answer field, where the trader can change it before playing on, or later (B4) |
| Dependency: the Option Scalper saves both charts' state (timeframe, indicators and settings, drawings, visible range) with a timestamp at every change | The exact chart at the entry | Sahi engineering; same dependency as Replay |
| Dependency: every fill of an Option Scalper order is kept with its time, price and quantity, and the SL with each modification and its time | Markers, percentages, P&L scrub, SL on the story chart | Sahi engineering |
| Dependency: Sahicharts can open a story (a chart with the trader's indicators, drawings and markers) at a public link with no login | S6 | Sahi web team |
| Dependency: a short link and a link preview image for each shared story | S4, S6 | Sahi web team |
| Dependency: speech-to-text for Hindi, English and Hinglish | Voice answers | Sahi AI team; shared with Replay |
| Dependency: Kyro supports this conversation type with rich cards, a full-screen chart and voice input | S1 and every C turn; S2 opens from it | Kyro team |

### 1.4 Decision: how a story is told
Three working versions were built and compared on the same trades on 22 Dec 2026. Suhas chose Playback on 24 Dec 2026.

- **Chosen: Playback.** Both charts fill the screen above a timeline. The trade plays forward from the entry and stops at each fill to ask; the trader can drag back to any stop. The same screen is the finished story. It gives the charts the most room of the three: 254 px a card on a 412 × 839 phone with the version switcher on, against 385 px in the payoff prototype on the same phone.
- **Rejected: Chat** (Kyro asks in the chat, with the charts pinned above). The charts were 165 px a card, and changing an earlier answer meant going back through the chat.
- **Rejected: Storyboard** (a page of moments under the charts; scrolling moves time). The charts were 183 px a card, and scrolling to move time has to be learned.
- **Values:** 95 ms of playback for each market minute between two fills, never under 700 ms or over 2.8 s; a finished story plays from start to end in 1.4 to 5.6 s; a new question fades in over 220 ms and rises 8 px, `cubic-bezier(0.19, 1, 0.22, 1)`.
- **Where the words sit** (Suhas, 26 Dec 2026): in a white note on the underlying chart, not the option chart. The edge is read there, the fill labels are there, and it is the only chart on the shared page.
- **The timeline** (27 Dec 2026): a box under the charts with one line for each market minute, moving under a fixed centre line. It joins the three things Suhas liked in his references: colours along the timeline, ruler lines with a centre line as the scrubber, and a box around it all.
  - **Rejected:** coloured bars on a track above a plain ruler (two rows to say what one can); lines of equal height (they show profit or loss, but not how much); lines up for profit and down for loss (half the box is empty on most trades).
  - **Size:** 80 px high, 8 px under the option chart, with the chart cards' colour and 16 px corners. Lines are 4 to 9 px apart, so all of a trade up to about 40 minutes long stays in view; a longer one scrolls.
  - **Heights stay** (Suhas, 27 Dec 2026): a line's height shows how big the profit or loss was at that minute, chosen over the even lines of the ruler reference.
  - **Lines:** grey ones 9 px tall, coloured ones 11 to 27 px. The tallest is the furthest the trade has been from zero so far, and never less than 5% of the first buy. Only minutes the trader has been through set the scale, so heights never hint at what is ahead. After the centre line they show at 40% strength.
  - **Movement:** the lines follow the finger exactly. Let go and they settle on a whole minute in about 300 ms, with no bounce; a flick carries on first. While telling, they settle on a fill if one is within 10 px. Past either end they give up to 22 px, then spring back.
- **What the choice removed:** the pinned charts in the chat, the separate full-screen drawing page (the trader now draws on the charts in place) and the separate story page. The trader's words in full, their tags and the highest and lowest P&L moved to B8 Story in Words.

## 2. Requirements
### 2.1 Functional
| ID | Requirement | Priority | Surfaces |
|---|---|---|---|
| FR-01 | The system saves the state of both Option Scalper charts (instrument, timeframe, indicators and settings, drawings, visible range) every time it changes, with a timestamp | Must | OS-S1 |
| FR-02 | The trader can ask Kyro to summarise their trades, from the starter or by typing, from 3:30 pm to 9:00 am the next trading day and all day on weekends and market holidays | Must | KY-S1, S1, C1 |
| FR-03 | The system lists the scripts traded in the last session, each with its number of closed round trips and the day's net P&L, visible only to the trader | Must | C1 |
| FR-04 | The trader can pick a script and Kyro opens its first round trip; the trader can skip a trade or jump to any trade of the script | Must | C1, S2, B1, B7 |
| FR-05 | The trader can start a story from any eligible closed trade of the last 30 days in order history | Must | OR-S1, S2 |
| FR-06 | The system shows the trade on both Option Scalper charts exactly as they were at the first entry, with the trader's indicators and drawings, and nothing after the entry, on the charts or the timeline | Must | S2 |
| FR-07 | The trader can give their edge by typing, by voice or by drawing on the chart, or skip it | Must | S2, B2 |
| FR-08 | The system replays the trade from the entry and pauses at each add and each exit, showing each add or partial exit as a percentage of the position held just before it | Must | S2 |
| FR-09 | The trader can give an optional one-line reason at each pause, and drag back to any earlier pause to change it | Must | S2 |
| FR-10 | The system suggests tags from the trader's edge, and the trader can edit, remove or add tags | Must | S2, B4, B8 |
| FR-11 | The trader can add an optional takeaway at the end of the story | Must | S2 |
| FR-12 | The trader can open the finished story with both charts, the fill markers and the SL with its moves, play it again, and read their edge, reasons and takeaway in full | Must | C5, S2, B8 |
| FR-13 | The trader can drag the timeline, or hold the chart, to see their P&L after charges and the lots held at any minute, and can see the highest and lowest P&L with their times | Must | S2, B8 |
| FR-14 | The trader can save a story to the Library; saving is always the trader's choice, never automatic | Must | C5, S2, N2 |
| FR-15 | A told story that isn't saved stays on the trade in order history for 30 days | Should | OR-S1, S2 |
| FR-16 | The trader can browse the Library as a grid and filter it by script, tag, and won or lost, at any time, read-only during market hours | Must | S5, B6 |
| FR-17 | The trader can preview the share card and switch the drawing, the takeaway and a display name on or off before sharing | Must | S4 |
| FR-18 | The system shares an image card and a link: the image is attached to the post, the link goes in the post text, and the image also prints the short link | Must | S4 |
| FR-19 | The share card and the shared page never show ₹ P&L, option prices or quantity | Must | S4, S6 |
| FR-20 | Anyone with the link can open the story on Sahicharts without logging in and explore the underlying chart | Must | S6 |
| FR-21 | The trader can stop sharing or delete a story at any time, and the link then says the story is no longer shared | Must | S2, B5, M1, M2, S6 |
| FR-22 | The trader can edit their edge, reasons, takeaway and tags, and a shared link shows the latest version | Should | S2, B4, S6 |
| FR-23 | The system sends one N1 push after 3:30 pm on days with closed Option Scalper trades, never during market hours and never with P&L | Should | N1 |
| FR-24 | Kyro never says whether a trade, entry, add or exit was right or wrong | Must | C1, C5 to C8, S2 |
| FR-25 | Nothing can be told, edited or shared from 9:00 am to 3:30 pm on a trading day; a story in progress at 9:00 am is kept as a draft | Must | All |
| FR-26 | The trade list shows a trade's P&L and number of fills only once that trade is told | Must | B1 |
| FR-27 | The system asks before discarding unsaved changes to a story, and only when something has changed | Must | B4, M3 |

### 2.2 Non-functional
| ID | Area | Requirement | Surfaces |
|---|---|---|---|
| NFR-01 | Timing | Assumption: the last session's trades are ready to tell by 3:45 pm | KY-S1, N1 |
| NFR-02 | Performance | Assumption: a trade card's charts render in under 1.5 seconds on a mid-range Android phone over 4G; S6 shows its chart in under 3 seconds on a phone over 4G | S2, S6 |
| NFR-03 | Voice | Recording up to 60 seconds per answer; transcript shown within 3 seconds of stopping (Assumption) | B2 |
| NFR-04 | Privacy | Stories are private until shared. S6 shows no account details and no name unless the trader adds one. Assumption: links can't be guessed, S6 pages are not indexed by search engines, and audio is deleted once transcribed | All |
| NFR-05 | Localisation | Kyro replies in the language of the trader's answer: Hindi, English or Hinglish. App labels follow the app language. Assumption: S6 is in English | All |
| NFR-06 | Accessibility | Assumption: WCAG 2.1 AA, VoiceOver and TalkBack, text scaling to 200%, touch targets 44 pt (iOS) or 48 dp (Android). Every chart has a text equivalent that lists its markers. Voice and drawing are never the only way to answer | All |
| NFR-07 | Offline | The Library and saved stories are cached for reading; telling, editing and sharing need a connection | S2, S5, N3 |
| NFR-08 | AI disclosure | The existing "AI generated" label on every Kyro turn | C1, C5 to C8 |
| NFR-09 | Motion | A screen, sheet or answer starts moving within 100 ms of the tap on a mid-range Android phone, and never waits for a chart to load. Everything that moves can be interrupted. With Reduce Motion on, things fade instead of moving | All |

## 3. Navigation and Information Architecture
Trade Stories uses Kyro's navigation and the Orders area. It adds no tab.

| Nav item | Goes to | Visible to | Notes |
|---|---|---|---|
| "Summarise my trades" starter | S1 Stories chat, C1 | Traders with 1 or more closed Option Scalper trades in the last session | Shown 3:30 pm to 9:00 am the next trading day, and on weekends and holidays. The same request typed to Kyro works too |
| N1 Stories ready push | S1 Stories chat, C1 | Same | Deep link |
| "My Library" starter | S5 Library | Traders with 1 or more saved stories | Always, including market hours. Assumption: a second starter alongside the overflow item |
| Kyro overflow (⋮) › Library | S5 Library | All traders | Always, including market hours (read-only) |
| OR-S1 › Tell this trade's story | S2 Playback | Eligible closed trades of the last 30 days with no story yet | Reads "Continue this story" once the edge is given. Enabled 3:30 pm to 9:00 am, weekends and holidays; disabled with "Available after 3:30 pm" otherwise |
| OR-S1 › View story | S2 Playback, finished | Trades with a told story | Always |
| Shared link | S6 Shared story page | Anyone | Web, no login |

## 4. User Flows
### Flow 1: Trade as usual (during market)
**Actor:** Trader · **Starts:** OS-S1 Option Scalper split chart · **Ends:** close at 3:30 pm
- Trader trades from OS-S1, adding indicators and drawings as usual.
- System saves each chart-state change, and each fill and SL change with its time.
- System shows nothing from Trade Stories during market hours except the read-only Library.

### Flow 2: Tell the day's stories from Kyro
**Actor:** Trader · **Starts:** N1 or KY-S1 · **Ends:** C6 Script done or S2 Playback, finished
- System gets the last session's closed round trips ready by 3:45 pm and sends N1 Stories ready.
- Trader taps N1, or opens Kyro and taps "Summarise my trades" in KY-S1, or types the request.
- System opens S1 Stories chat and posts C1 Script picker: one card per script with its round trips and the day's net P&L.
- Trader taps the Nifty card; system opens S2 Playback with the first Nifty trade: both charts as they were at the entry, the timeline locked with "Hidden until you answer", and "Trade 1 of 5" in the header.
- S2 asks "What was your edge here?" The trader types, taps the mic (B2 Voice Recorder), or taps Draw it and circles what they saw on either chart. If they tap No edge, system carries on without one.
- Trader taps play; the trade plays forward from the entry and stops at each add and each exit, for example "Added 50%. What made you add?"
- Trader adds a few words or leaves the field empty, and taps play; system plays on to the next fill. The words sit on the chart, in a white note by that fill's label.
- At any point the trader can drag the timeline back to an earlier stop and change what they wrote. It can't go past what they've been through.
- After the exit, S2 asks "Anything you want to remember from this one?"; trader answers or leaves it empty, and taps Finish.
- The same screen becomes the finished story: the P&L after charges, a note on the chart with the words at that moment, Save to Library, Share, and "Next, 10:20 am".
- Trader drags the timeline to see their P&L at any minute, or taps the note to open B8 Story in Words.
- Trader taps Save to Library; system shows N2 "Saved to Library" and the button reads "Saved".
- Trader taps Next; system opens S2 for the next untold trade, in the order of the day.
- If the trader taps "Trade 1 of 5", system opens B1 Trade List to jump to any trade. A trade left half told keeps its answers.
- If the trader taps ⋮ › Skip this trade (B7), system moves to the next trade and leaves this one untold.
- When the trader closes S2, Kyro posts C5 Story ready for each story finished since they left the chat. If a trade is half told, Kyro posts C8 Trade paused with Continue, Skip this trade and Back to scripts.
- After the script's last trade, system posts C6 Script done with the scripts still untold.
- If the trade is still half told at 9:00 am the next trading day, system keeps it as a draft. The trader can continue it after 3:30 pm, from C8 Trade paused or OR-S1.
- If it's between 9:00 am and 3:30 pm on a trading day, system posts C7 Nothing to tell with "Trade stories open after 3:30 pm" and Open Library.

### Flow 3: Tell one trade's story from order history
**Actor:** Trader · **Starts:** OR-S1 Closed trade detail · **Ends:** OR-S1 with View story
- Trader opens a closed Option Scalper trade in order history (OR-S1).
- Trader taps "Tell this trade's story"; system opens S2 Playback for that trade, without going through the chat.
- The story runs as in Flow 2, from the edge to the finished story.
- Trader taps Done; system returns to OR-S1, which now shows "View story". If they close it half way, OR-S1 shows "Continue this story".
- If it's between 9:00 am and 3:30 pm on a trading day, the action is disabled with "Available after 3:30 pm".

### Flow 4: Share a story
**Actor:** Trader · **Starts:** C5 Story ready or S2 Playback, finished · **Ends:** External: X composer (or any app)
- Trader taps Share on C5 or S2; system opens S4 Share Preview with the card.
- Trader switches the drawing, the takeaway or the display name on or off; system updates the card.
- Trader taps Share; system creates the link and opens the OS share sheet with the image attached and the link in the text.
- Trader picks X; External: X composer with the image and the link.
- When the share sheet closes, system returns to C5 or S2 and marks the story Shared.
- If the trader taps Copy link on S4, system copies the link and shows N2 "Link copied".

### Flow 5: Open a shared story
**Actor:** Viewer · **Starts:** External: a post on X · **Ends:** S6, or External: Sahicharts or Sahi sign-up
- Viewer taps the link in the post, or types the short link printed on the image.
- System opens S6 Shared story page on Sahicharts, with no login.
- Viewer sees the underlying chart with the trader's indicators, drawings and fill markers, the edge, the reason at each fill and the takeaway.
- Viewer pans, zooms and holds for the crosshair; the rest of that day's candles after the exit are visible.
- Viewer taps a marker; system highlights the reason given at that fill.
- Viewer taps Explore on Sahicharts; External: Sahicharts with that instrument.
- Viewer taps Get Sahi; External: Sahi sign-up or app store.
- If the trader stopped sharing or deleted the story, S6 shows "This story is no longer shared".

### Flow 6: Browse the Library
**Actor:** Trader · **Starts:** KY-S1 · **Ends:** S2 Playback, finished
- Trader taps "My Library" in KY-S1 or opens ⋮ › Library; system opens S5 Library.
- Trader filters by script, by tag (B6 Tag Filter) or by won or lost; system updates the grid.
- Trader taps a card; system opens the finished story on S2. A trade the trader is half way through telling is not affected.
- If it's market hours, the story is read-only: "Saving, sharing and editing open after 3:30 pm" replaces the buttons; Stop sharing and Delete story still work.

### Flow 7: Edit, stop sharing or delete
**Actor:** Trader · **Starts:** S2 Playback, finished · **Ends:** S2, S5, S1 or OR-S1
- Trader taps ⋮ on S2; system opens B5 Story Actions.
- Trader taps Edit text; system opens B4 Edit Story Text; on Save, system updates the story and its shared page and shows N2 "Story updated". If they leave with unsaved changes, system opens M3 Discard Changes.
- Trader taps Stop sharing; system opens M1 Stop Sharing; on Stop sharing, system turns the link off and shows N2 "Sharing stopped".
- Trader taps Remove from Library; system removes the story from S5, keeps it on the trade for 30 days and shows N2 "Removed from Library".
- Trader taps Delete story; system opens M2 Delete Story; on Delete, system deletes the story, its drawing and its link, returns to where the story was opened from and shows N2 "Story deleted".

### Flow 8: First voice answer
**Actor:** Trader · **Starts:** any question on S2 · **Ends:** the same question with the transcript in its field
- Trader taps the mic for the first time; system opens B3 Microphone Permission.
- Trader taps Allow; External: OS permission prompt.
- If granted, system opens B2 Voice Recorder. If denied, system closes B3 and the trader types or draws instead; the next tap on the mic explains how to turn it on.

## 5. Surface List
| ID | Name | Type | Platform | Purpose | Release |
|---|---|---|---|---|---|
| KY-S1 | Kyro chat: empty state | Screen (existing, new starters) | iOS and Android | Start telling with "Summarise my trades"; open the Library | MVP |
| OS-S1 | Option Scalper split chart | Screen (existing, saves chart state) | iOS and Android | Where the trades and the chart state come from | MVP |
| OR-S1 | Closed trade detail | Screen (existing, new action) | iOS and Android | Tell or view one trade's story. Assumption: Sahi's closed-trade or order detail screen; exact screen an Open item | MVP |
| S1 | Stories chat | Screen (Kyro conversation) | iOS and Android | Pick a script, see finished stories, carry on with a paused trade | MVP |
| C1 | Script picker | Bot turn with cards | iOS and Android | Pick a script from the last session | MVP |
| C2 | Edge question | Bot turn | iOS and Android | Now a state of S2 | Removed in v1.1 |
| C3 | Fill pause | Bot turn | iOS and Android | Now a state of S2 | Removed in v1.1 |
| C4 | Takeaway question | Bot turn | iOS and Android | Now a state of S2 | Removed in v1.1 |
| C5 | Story ready | Bot turn with story card | iOS and Android | Open, save or share the story; go to the next trade | MVP |
| C6 | Script done | Bot turn with cards | iOS and Android | Offer the scripts still untold | MVP |
| C7 | Nothing to tell | Bot turn | iOS and Android | Explain market hours or no closed trades; offer the Library | MVP |
| C8 | Trade paused | Bot turn | iOS and Android | Offer to carry on with a trade left half told | MVP |
| S2 | Playback | Screen (modal presentation; pushed when opened from the Library, a story card or OR-S1) | iOS and Android | Tell a trade's story, then open it later: charts, timeline, P&L scrub, save, share. States: edge question, drawing, playing, fill question, takeaway question, finished, read-only in market hours | MVP |
| S3 | Story | Screen | iOS and Android | Now the finished state of S2 | Removed in v1.1 |
| S4 | Share Preview | Screen (modal presentation) | iOS and Android | Preview the card, choose what shows, share | MVP |
| S5 | Library | Screen (pushed) | iOS and Android | Saved stories as a grid of references | MVP |
| S6 | Shared story page | Page template | Web, responsive (Sahicharts) | Let anyone explore a shared story. Example URLs (Assumption): sahi.com/s/7kq2xw, sahi.com/s/p4m9td | MVP |
| B1 | Trade List | Bottom sheet | iOS and Android | Jump to any trade of the script | MVP |
| B2 | Voice Recorder | Bottom sheet | iOS and Android | Record a voice answer | MVP |
| B3 | Microphone Permission | Bottom sheet - primer | iOS and Android | Explain the mic before the OS prompt | MVP |
| B4 | Edit Story Text | Bottom sheet - form | iOS and Android | Edit the edge, the reasons, the takeaway and the tags | MVP |
| B5 | Story Actions | Bottom sheet - action sheet | iOS and Android | Read the whole story, edit text, copy link, stop sharing, remove from Library, delete | MVP |
| B6 | Tag Filter | Bottom sheet - multi-select | iOS and Android | Filter the Library by tags | MVP |
| B7 | Trade Actions | Bottom sheet - action sheet | iOS and Android | Skip this trade, or start it again | MVP |
| B8 | Story in Words | Bottom sheet | iOS and Android | Everything the trader said, with tags and the highest and lowest P&L; a tap moves the chart to that moment | MVP |
| M1 | Stop Sharing | Modal - confirm (system alert) | iOS and Android | Confirm turning the link off | MVP |
| M2 | Delete Story | Modal - confirm (system alert) | iOS and Android | Confirm deleting a story | MVP |
| M3 | Discard Changes | Modal - confirm (system alert) | iOS and Android | Confirm leaving B4 without saving | MVP |
| N1 | Stories ready | Push | iOS and Android | Bring the trader back after the close | MVP |
| N2 | Result toasts | Snackbar | iOS and Android | Confirm saves, copies, edits, stops and deletes | MVP |
| N3 | Offline | Banner | iOS and Android | Explain what works offline | MVP |

## 6. Flow Map
| From | Trigger | To | Condition / result |
|---|---|---|---|
| System | Last session has 1 or more closed Option Scalper trades | N1 | Once, after 3:30 pm |
| N1 | Tap | S1, C1 | Before 9:00 am the next trading day; otherwise S1, C7 |
| KY-S1 | Tap "Summarise my trades", or type the request | S1, C1 | 3:30 pm to 9:00 am, weekends and holidays |
| KY-S1 | Type the request during market hours | S1, C7 | 9:00 am to 3:30 pm on a trading day |
| KY-S1 | Tap "My Library", or ⋮ › Library | S5 | Any time |
| OR-S1 | Tell this trade's story, or Continue this story | S2 | Enabled 3:30 pm to 9:00 am, weekends and holidays |
| OR-S1 | View story | S2, finished | Story told |
| C1 | Script card tap | S2 | The paused trade, or the script's first untold trade |
| S2 | Type, say or draw an edge, then play | S2, playing | Suggested tags saved with the edge |
| S2 | No edge | S2, playing | |
| S2 | Draw it | S2, drawing | One finger draws on either chart; Undo, Clear, Done |
| S2 | Mic | B2, or B3 the first time | |
| System | Playback reaches an add or an exit | S2, fill question | |
| S2 | Play, or play with no words | S2, playing, or the takeaway question after the exit | |
| S2 | Drag the timeline, or tap a fill's label | S2, that fill's question | Only as far as the trader has been |
| S2 | Finish | S2, finished | Takeaway optional |
| S2 | Tap "Trade {n} of {total}" | B1 | Trades of the day |
| B1 | Trade row tap | S2 | That trade; finished if it's told |
| S2 | ⋮ while telling | B7 | |
| B7 | Skip this trade | S2, next untold trade; or S1 after the last | Trade left untold |
| B7 | Start again | S2, edge question | Answers and drawing cleared |
| B2 | Stop | S2 | Transcript in the answer field |
| B3 | Allow | External: OS permission prompt, then B2 | |
| B3 | Not now | S2 | |
| S2 | Close, trade half told | S1, C8; or OR-S1 | Place and answers kept |
| S2 | Close, story finished | S1, C5; or OR-S1 | Where the trade was started from |
| C8 | Continue | S2 | Same trade, same fill |
| C8 | Skip this trade | S1 with the next step | |
| C5 | Open story | S2, finished | |
| C5 | Save to Library | Stays on S1, N2 | Button reads "Saved" |
| C5 | Share | S4 | |
| S1 | Next trade | S2 | Next untold trade of the script |
| System | The script's last trade is told or skipped | S1, C6 | |
| C6 | Script card tap | S2 | |
| C6 | Open Library | S5 | |
| C6 | Done | KY-S1 | |
| C7 | Open Library | S5 | |
| S2, finished | Drag the timeline, hold the chart, or play | Stays on S2 | P&L and lots held at that minute, with the words given there |
| S2, finished | Tap the note | B8 | |
| S2, finished | Next, or Done | S2, next untold trade; or where it was started from | |
| B8 | Tap a moment | S2, finished | At that minute |
| B8 | Edit | B4 | Closed window |
| S2, finished | Save to Library | Stays on S2, N2 | Not saved yet; closed window |
| S2, finished | Share | S4 | Closed window |
| S2, finished | ⋮ | B5 | |
| S2, finished | Back | S1, S5 or OR-S1 | Where the story was opened from |
| S4 | Share | External: OS share sheet, then C5 or S2 | Link created; story marked Shared |
| S4 | Copy link | Stays on S4, N2 | |
| S4 | Close | C5 or S2 | |
| B5 | Read the whole story | B8 | |
| B5 | Edit text | B4 | Closed window |
| B5 | Copy link | S2, N2 | Story shared |
| B5 | Stop sharing | M1 | Story shared |
| B5 | Remove from Library | S2, N2 | Story saved |
| B5 | Delete story | M2 | |
| B4 | Save | S2, N2 | |
| B4 | Leave, nothing changed | S2 | |
| B4 | Leave with unsaved changes | M3 | |
| M3 | Keep editing | B4 | Everything typed is still there |
| M3 | Discard | S2 | Nothing saved |
| M1 | Stop sharing | S2, N2 | Link turned off |
| M1 | Cancel | S2 | |
| M2 | Delete | S1, S5 or OR-S1, N2 | Where the story was opened from |
| M2 | Cancel | S2 | |
| S5 | Card tap | S2, finished | |
| S5 | Tags filter | B6 | |
| B6 | Apply | S5 | Grid filtered |
| External: post on X | Link tap, or the short link on the image | S6 | |
| S6 | Explore on Sahicharts | External: Sahicharts with that instrument | |
| S6 | Get Sahi | External: Sahi sign-up or app store | |
| System | 9:00 am on a trading day with S2 open on a half-told trade | S1, C7; or OR-S1 | Trade kept as a draft |
| System | No connection | N3 on S1, S2 or S5 | |

```mermaid
flowchart LR
    N1[N1 Stories ready] --> S1
    KY[KY-S1 Kyro chat] --> S1[S1 Stories chat]
    S1 --> C1[C1 Script picker] --> S2[S2 Playback]
    OR[OR-S1 Closed trade detail] --> S2
    S2 --> B1[B1 Trade List] --> S2
    S2 --> B2[B2 Voice Recorder] --> S2
    S2 --> B7[B7 Trade Actions] --> S2
    S2 -->|closed half way| C8[C8 Trade paused] --> S2
    S2 -->|finished| C5[C5 Story ready] --> S2
    C5 --> C6[C6 Script done] --> S2
    S2 --> B8[B8 Story in Words] --> B4
    S2 --> S4[S4 Share Preview]
    C5 --> S4
    S4 --> X[External: X post] --> S6[S6 Shared story page]
    KY --> S5[S5 Library] --> S2
    S2 --> B5[B5 Story Actions]
    B5 --> M1[M1 Stop Sharing]
    B5 --> M2[M2 Delete Story]
    B5 --> B4[B4 Edit Story Text]
    B4 --> M3[M3 Discard Changes]
```

## 7. Shared Components
| Component | Used on | Contents | Behaviour and variants |
|---|---|---|---|
| Kyro header | KY-S1, S1 | Kyro logo and name (left); ⋮ overflow, hand (existing), new chat (existing), close (right) | Existing Kyro header, unchanged. The ⋮ overflow gains one item: Library. The logo is 19.4 × 19.4 at 412 wide, in the pinks the app uses on dark: `#d53a9c` on the left to `#e76ac5` on the right |
| Kyro composer | KY-S1, S1 | + (attach, existing), text field, mic (right). Below: "AI generated information should be double-checked. T&Cs Apply." (existing) | Placeholder "Ask Kyro" on KY-S1, "Reply to Kyro" on S1. Send replaces the mic once text is entered. Tap or hold the mic opens B2 |
| Kyro turn | C1, C5 to C8 | Text, optional cards | Working state first: a pink dot or ring with a status line, a divider and three shimmer bars; then the turn appears. Uses the trader's language |
| Quick replies | S1 | 1 to 3 pill buttons above the composer. The likeliest next step comes first and is Primary (white) when there is one | Replaced by each new Kyro turn; removed once one is tapped |
| Script card | C1, C6 | Script name, "{n} trades · {w} won", plus "· {k} told" once a story is told; the day's net P&L, green or red; chevron | Tap opens the script. Private: never on a shared surface |
| Story charts | S2, S4 (Nifty only), S6 (underlying only) | The Option Scalper's two chart cards, underlying on top and option below, rendered by the same chart component with the trader's timeframe, indicators, settings and drawings. Header of each card: instrument, last price, change, link timeframes, timeframe menu | Drag to scroll, pinch to zoom, hold for the crosshair, drag the handle between the cards to resize them, tap the timeframe to change it. Changes here never touch the live Option Scalper. No Payoff button: the trade is closed |
| Chart movement | S2, S6 | At rest the charts look exactly as they do in the Option Scalper. These rules are only for what happens in between | **Time:** candles stay under the finger, and start from where the finger is once a drag is recognised. A flick carries on and slows down over about a second; a touch stops it. A pinch or a mouse wheel zooms around the fingers or the pointer. While time plays or is dragged, candles slide in evenly, and the price axis keeps its width so the chart doesn't shake. **Price:** when new highs or lows come into view, the price scale eases to its new range in about 250 ms instead of jumping; a double tap on the price axis eases back the same way. **Crosshair:** the lines move with the finger, leaning towards the nearest candle, and settle on it when let go. The price, time and P&L they read are always a real candle's. **Cursor, finished:** the line and its dot move with the timeline, not minute by minute. **Fill labels and the note** glide when they change sides. **Reduce Motion:** nothing carries on or eases; the charts still follow the finger |
| Fill label | S2, S4, S6 | On the underlying chart: "Entry", "Added {n}%", "Booked {n}%", "Exit". White for buys, below the candle; outlined for sells, above it. On the option chart (S2 only): a B or S badge at the fill's price, and the SL as a dashed red line with each move | Labels never cover each other or the chart's own high, low and indicator labels. They move to the other side, then sideways, and if there is still no room an older one shrinks to a B or S badge. The newest fill always keeps its label |
| Note | S2, S6 | The trader's words at one fill, in Sahi's white chart callout: the words (up to 3 lines, then "…"), under them "{label} · {time}" in grey, and ✕ on the right. An arrow points at that fill's label on the underlying chart | One note at a time, only where there are words. It moves with the chart and hides when the fill is scrolled off. It sits below its label, centred on it, and stays 16 pt from the screen's edges; it goes above only when below doesn't fit or would hide clearly more candles and labels. ✕ closes it; moving to another fill, or tapping the fill's label, brings notes back. **Values,** measured from the Sahi app: up to 296 pt wide; 16 pt corners and sides; words 14/16.8 medium `#0f0f0f`, label and time 12/14.4 regular `#535353`, both with fixed-width digits; a sharp 16 × 8 pt arrow whose tip is about 7 pt from the label; a 16 pt ✕ with a 44 pt touch area; shadow 4 pt down, 30 pt blur, 55% black. When the arrow is close to a corner, that corner tightens from 16 to as little as 4 pt |
| Timeline | S2 | A box under the charts. One short line for each market minute, moving under a fixed white centre line. On the centre line: the time, in a white label that is also the play and pause button. Above the lines: a round B or S badge at each fill, as on the option chart. Along the bottom: times. A minute the trader has been through is green when the trade was in profit after charges, red when it was in loss, and taller the further it was from zero: full strength up to the centre line, dimmed after it. Minutes they haven't reached are short and grey, and the fills ahead are plain rings | See S2 for the gestures and 1.4 for the values. Private: never on a shared surface, since the colours give away the result |
| Answer field | S2 | Text field with a mic inside (right). Its label is the question above it | One line at rest, with "…" if there's more, since the words then show in the note on the chart; grows to four lines while in use. Limits: edge 600 characters, reasons and takeaway 300 (Assumption). Voice adds to what is already there |
| Toast | S1, S2, S4, S5 | One line of text | N2. Sits above the timeline on S2, so it never covers the question. It belongs to the screen it came up on: opening another screen or a sheet, or going back, clears it. "Story deleted" shows on the screen the trader returns to |
| Sheet | B1 to B8 | Grabber at the top, then the content of each sheet. The screen behind is dimmed 60% | Drag it down from anywhere on it except a text field: it stays exactly under the finger and the dim clears with it. It closes past a quarter of its height, or on a flick faster than 500 pt a second; otherwise it goes back up. Pulled up, it gives at most 10 pt. When its content is longer than the sheet, a drag scrolls first. A sheet with unsaved changes goes back up and asks (M3). The keyboard comes up only once a field is tapped |
| Motion | All except OS-S1 and OR-S1 | One set of values. **Curves:** sheets and screens `cubic-bezier(0.32, 0.72, 0, 1)`; everything else `cubic-bezier(0.23, 1, 0.32, 1)`; a new question `cubic-bezier(0.19, 1, 0.22, 1)` (1.4). **In, then out:** screen from the side 360 / 260 ms; screen from the bottom 440 / 260 ms; sheet 400 / 220 ms; modal 200 / 120 ms, growing from 96%; ⋮ menu 150 / 100 ms, growing from the button that opened it; toast 220 / 150 ms. A new Kyro turn fades in and rises 8 pt over 240 ms, the trader's own over 160 ms. Buttons shrink to 97% while pressed; rows in a list dim | Leaving is always quicker than arriving. Anything caught halfway turns round from where it is. How the charts move is in Chart movement above; they also fade when they load and when a story finishes (S2, S6). The Library's filters change at once. **Reduce Motion:** no sliding, growing or shrinking. Screens, sheets and messages fade over 160 ms, and a pressed button dims. A sheet still follows the finger |

## 8. Build Sheets

**8.1 Existing surfaces that change**

### KY-S1 Kyro chat: empty state
**Type:** Screen (existing, new starters) · **Platform:** iOS and Android, portrait · **Opened from:** Kyro entry points (existing) · **Roles:** Trader
**Purpose:** Let the trader start telling the day's trades, or open their Library, from the place they already talk to Kyro.
**Layout (top to bottom):** Kyro header · dotted background (existing) · starter list, bottom-aligned: **Summarise my trades** (new, first), **My Library** (new, second), Review my scalping trades, Manage my discipline Signals, Quiz me on scalping discipline, More Suggestions · Kyro composer · AI disclaimer line.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Summarise my trades | Starter · first in the list | Open S1 with C1, or with C8 if a trade is half told | 1 or more closed Option Scalper trades in the last session; 3:30 pm to 9:00 am the next trading day, weekends and holidays |
| My Library | Starter · second in the list | Open S5 | 1 or more saved stories; any time |
| ⋮ › Library | Header overflow item | Open S5 | Always |
| Type "summarise my trades" or similar | Composer | Open S1 with C1, C7 or C8 | Always |
| Other starters | Starter | Existing behaviour | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Summarise starter icon | Image | A small chart, 24×24 pt, drawn from the trader's own first trade of the session | Show that this is about their charts |
| Summarise starter label | Text | "Summarise my trades". Subtitle: "{n} scripts · {m} trades on {Day, d Mon}", plus "· {k} told" once a story is told | Say what there is to tell |
| Summarise starter badge | Status dot | Pink dot until S1 is opened for that session | Signal something new |
| My Library starter | Starter | "My Library". Subtitle: "{n} saved stories" | Way back to the references |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Starter | Hidden: market hours | 9:00 am to 3:30 pm on a trading day | Summarise my trades not shown; My Library stays |
| Starter | Hidden: no trades | No closed Option Scalper trades in the last session | Summarise my trades not shown |
| Starter | Preparing | 3:30 pm until the session's trades are ready (up to 3:45 pm) | Subtitle "Getting your charts ready", not tappable (Assumption) |
| Starter | Ready | Trades ready | As in Components |
| Starter | Library empty | No saved stories | My Library not shown; ⋮ › Library still opens S5 |
| Screen | Offline | No connection | N3 |

#### Workflow
- Trader opens Kyro after the close and sees Summarise my trades first in the list.
- Trader taps it and lands on S1.

#### Notes
- **Analytics:** stories_opened (source = starter, typed, push), library_opened (source, market_hours).
- **Ownership / dependencies:** the screen belongs to Kyro; Trade Stories adds two starters and one overflow item.

### OS-S1 Option Scalper split chart
**Type:** Screen (existing) · **Platform:** iOS and Android · **Opened from:** existing · **Roles:** Trader
**Purpose:** No visible change. The Option Scalper saves what a story needs: the state of both charts, and every fill.
**Layout (top to bottom):** unchanged: underlying chart, option chart, order controls.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Any chart change (timeframe, indicator, drawing, scroll, zoom, option) | Existing interactions | Existing result; the system also saves that chart's new state with a timestamp | Always |
| Place an order, move or cancel an SL, exit | Existing | Existing result; the system also keeps each fill and each SL change with its time, price and quantity | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| None new | N/A | Nothing new is shown | Trade Stories is invisible during market hours |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Screen | All states | Existing | Unchanged. N/A: saving is silent. A failed save is retried in the background and never blocks an order |

#### Workflow
- Trader trades as usual; the system saves quietly.

#### Notes
- **Ownership / dependencies:** Sahi engineering; the same dependency as Replay. Saving must never slow order placement.

### OR-S1 Closed trade detail
**Type:** Screen (existing, new action) · **Platform:** iOS and Android · **Opened from:** order history (existing) · **Roles:** Trader
**Purpose:** Tell or open the story of the one trade the trader is looking at.
**Layout (top to bottom):** Nav bar with Back and "Trade details" · existing trade summary (option, product, day, P&L after charges) · existing list of fills · story action (new).

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Tell this trade's story | Primary · below the fills | Open S2 at the edge question | No story yet; eligible trade of the last 30 days. Enabled 3:30 pm to 9:00 am, weekends and holidays |
| Continue this story | Primary · replaces Tell this trade's story | Open S2 where the trader left off | The edge was given or skipped and the story isn't finished; same hours |
| View story | Primary · replaces Tell this trade's story | Open S2, finished | Story told; any time |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Helper text | Inline helper | "Kyro shows your charts as they were at the entry and asks what your edge was." During market hours: "Available after 3:30 pm" | Say what will happen, or why it can't yet |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Action | Not told, enabled | Closed hours | Tell this trade's story |
| Action | Not told, disabled | Market hours | Button disabled, "Available after 3:30 pm" |
| Action | Half told | A draft exists | Continue this story |
| Action | Told | Story finished | View story |
| Action | Not eligible | Carry-forward position, equity, futures, not from the Option Scalper, or older than 30 days | No story action |
| Action | Open position | Trade not closed yet | No story action |

#### Workflow
- Trader opens a closed trade and taps the story action.
- Trader tells the story on S2 and comes back here with Done.

#### Notes
- **Ownership / dependencies:** Orders owns this screen. Open item: Sahi's real closed-trade screen; the prototype uses a stand-in.
- **Analytics:** edge_question_shown, story_viewed (source = orders).

**8.2 Kyro**

### S1 Stories chat
**Type:** Screen (Kyro conversation) · **Platform:** iOS and Android, portrait · **Opened from:** KY-S1, N1 · **Roles:** Trader
**Purpose:** Pick a script, collect the stories told from it, and carry on where the trader left off. The telling itself happens on S2.
**Layout (top to bottom):**
1. Kyro header (shared)
2. Context strip: "Trade stories" (left), the session's date, for example "Tue, 13 Oct" (right)
3. Chat thread: turns C1 and C5 to C8 and the trader's messages, newest at the bottom
4. Scroll to the latest button, above the quick replies, when the trader has scrolled up
5. Quick replies (shared)
6. Kyro composer (shared), with the AI disclaimer line

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Script card | Card tap · C1, C6 | Post the script's name as the trader's message, show the working state "Loading your charts...", then open S2 on the script's paused, next untold, or skipped trade, in that order | Closed hours |
| Quick reply | Quick replies | See C1, C5 to C8 | With the turn that offers it |
| Type a message | Composer | A script's name opens that script. Anything else gets one of the replies under AI behaviour | Closed hours |
| Mic | Composer · tap or hold | Open B2; the transcript is sent as a message | Closed hours, online |
| Scroll to the latest | Floating button | Scroll to the newest turn | Scrolled up more than about one turn |
| Close | Header button | Return to KY-S1 | Always |
| Android back, iOS swipe back | System gesture | Return to KY-S1 | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Trader message | Chat bubble | Typed text or a voice transcript, right-aligned | Existing Kyro bubble |
| Transcribing bubble | Chat bubble | "0:{ss} · Transcribing…" until the transcript replaces it | Show the voice message was received |

#### AI behaviour
- Kyro replies to a script's name, to a request to see trades, and to questions about advice. It never judges a trade and never suggests one.
- Asked what to do, or whether to trade: "I can help you tell what happened in your trades, but I can't suggest what to do next."
- Anything else it doesn't handle here: "Pick a script above to tell its trades, or open your Library." Quick reply: Open Library. The same reply repeats; there is no hand-off to a person.
- Bad output, never allowed: "Good entry, but you exited too early." It is a verdict (FR-24).

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Thread | Working | Kyro is preparing a turn | Status line, divider, shimmer bars; header icons dimmed; the mic becomes Stop |
| Thread | First open of a session | No messages yet | C1 |
| Thread | Return with a trade half told | S2 closed before Finish | C8 as the last turn, never more than one |
| Thread | Return with a finished story | S2 closed after Finish | C5 for each story finished since the trader left the chat |
| Thread | All told or skipped | No untold trade left in the script | C6 |
| Screen | Market hours | 9:00 am to 3:30 pm on a trading day | C7; the composer is replaced by "Telling and sharing open at 3:30 pm" |
| Composer | Mic off | Mic permission declined | "Mic is off. You can type instead." above the field |
| Screen | Offline | No connection | N3 above the composer |
| Thread | Load error | The session's trades can't be loaded | "I couldn't load your trades. Try again?" with a Try again quick reply (Assumption) |

#### Workflow
- Trader opens the chat and picks a script; S2 opens over it.
- Trader comes back from S2 to a story card, or to where they paused.
- Trader takes the next trade, another script, or the Library.

#### Notes
- **Ownership / dependencies:** Kyro owns the chat. Trade Stories adds this conversation type.
- **Platform:** a story told from OR-S1 adds no card here.
- **Analytics:** stories_opened (source), script_picker_shown, script_picked (script), nothing_to_tell (reason).

### C1 Script picker
**Type:** Bot turn with cards · **Platform:** iOS and Android · **Opened from:** S1, first open of a session; Back to scripts · **Roles:** Trader
**Purpose:** Show what was traded in the last session and let the trader pick where to start.
**Layout (top to bottom):** two paragraphs · one script card per script, in the order first traded · quick replies.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Script card | Card tap | Open S2 on that script's trade (rules in S1) | Closed hours |
| Open Library | Quick reply | Open S5 | Always |
| Done | Quick reply | Return to KY-S1 | When the trader returns to this turn later |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Working state | Status line | "Finding your trades...", then "Grouping them by script..." | Cover the load |
| Copy | Text | "**You traded {n} scripts on {Day, d Mon}.** Pick one and we'll go through its trades one at a time." Then, in secondary text: "For each trade I'll show your charts as they were when you entered and ask what your edge was. Then we replay it together." | Say what will happen |
| Short copy | Text | "Which script next?" | When the trader taps Back to scripts |
| Script cards | Card (shared) | 1 to 10 cards. Example: "Nifty 50, 5 trades · 3 won, +₹28,380" | Pick a script |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Turn | One script | One script traded | "**You traded one script on {Day, d Mon}.**" with one card (Assumption) |
| Turn | Some told | Stories told already | Card shows "· {k} told" |
| Card | Net loss | Net P&L below zero | Amount in red with a minus sign |

#### Workflow
- Trader reads the scripts and taps one.

#### Notes
- **Analytics:** script_picker_shown.

### C5 Story ready
**Type:** Bot turn with story card · **Platform:** iOS and Android · **Opened from:** S1, when the trader closes S2 after finishing a story · **Roles:** Trader
**Purpose:** Leave the finished story in the chat, ready to open, save or share.
**Layout (top to bottom):** one paragraph · story card: chart picture, title, details, P&L, three buttons · quick replies.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Chart picture, or Open story | Card tap, Secondary · card button | Open S2, finished | Always |
| Save to Library | Secondary · card button | Save, stay on S1, N2 "Saved to Library"; the button reads "✓ Saved" | Closed hours |
| Saved | Secondary, pressed · card button | Remove from the Library, stay on S1, N2 "Removed from Library" | Story saved; closed hours |
| Share | Primary · card button | Open S4 | Closed hours |
| Next trade | Primary · quick reply | Open S2 on the next untold trade | An untold trade is left |
| Back to scripts | Quick reply | Post C1's short copy | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Copy | Text | "**Your story is ready.** Open it to see your P&L at any minute, save it to your Library, or share it." | Say what they can do |
| Chart picture | Image | The underlying chart from S2 with every fill label and the trader's drawing | Recognise the trade |
| Title | Text | The first phrase of the edge, up to 44 characters, for example "Classic flag and pole". With no edge: "{Option} · {entry time}" | Name the story in the trader's words |
| Details | Text | "{Option} · {entry time} to {exit time} · {n} fills" | Place it |
| P&L | Read-only value | "{+₹15,489} after charges", green or red | Private result |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Card | Saved | In the Library | "✓ Saved" in green |
| Card | Picture missing | S2 closed before the picture was made | A simple candle drawing of the same trade |
| Card | Story edited | Text changed in B4 | New title |
| Card | Story deleted | M2 confirmed | Turn removed from the thread |

#### Workflow
- Trader closes S2 and finds the card.
- Trader saves, shares, or moves to the next trade.

#### Notes
- **Analytics:** story_viewed (source = chat), story_saved, story_unsaved.

### C6 Script done
**Type:** Bot turn with cards · **Platform:** iOS and Android · **Opened from:** S1, when every trade of the script is told or skipped · **Roles:** Trader
**Purpose:** Close the script and offer the others.
**Layout (top to bottom):** two paragraphs · script cards for the other scripts · quick replies.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Script card | Card tap | Open S2 on that script's trade | Closed hours |
| Open Library | Quick reply | Open S5 | Always |
| Done | Quick reply | Return to KY-S1 | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Copy | Text | "**That's your {script} trades: {k} of {n} told, {s} saved to your Library.** Want to go through another script?" The saved part is left out when s = 0 | Sum up without judging |
| Script cards | Card (shared) | The session's other scripts | Carry on |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Turn | Only script | No other scripts in the session | The first sentence only, no cards |
| Turn | Some skipped | Skipped trades exist | The count says so, for example "4 of 5 told"; picking the script again reopens a skipped one |

#### Workflow
- Trader picks another script, opens the Library or leaves.

#### Notes
- No total P&L, streak or praise here: the count is the only number.

### C7 Nothing to tell
**Type:** Bot turn · **Platform:** iOS and Android · **Opened from:** S1 during market hours, or with no closed trades · **Roles:** Trader
**Purpose:** Say why there is nothing to tell now, and point to the Library.
**Layout (top to bottom):** two paragraphs · quick reply.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Open Library | Primary · quick reply | Open S5 | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Copy: market hours | Text | "**Trade stories open after 3:30 pm.** It's market hours, so today's trades stay out of sight until the close. Your Library is open any time to look at, but not to change." | Explain the wait |
| Copy: no trades | Text | "**You had no closed Option Scalper trades on {Day, d Mon}.** Your Library is here if you want to look back." (Assumption: wording) | Explain the empty day |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Turn | Market hours | 9:00 am to 3:30 pm on a trading day | Market hours copy; no composer |
| Turn | No trades | Closed hours, no eligible trades in the last session | No trades copy; composer stays |
| Turn | Library empty | No saved stories | Same copy; S5 opens on its empty state |

#### Workflow
- Trader reads why, and opens the Library or leaves.

#### Notes
- **Analytics:** nothing_to_tell (reason = market_hours, no_trades).

### C8 Trade paused
**Type:** Bot turn · **Platform:** iOS and Android · **Opened from:** S1, when a trade is half told · **Roles:** Trader
**Purpose:** Pick a half-told trade up exactly where it was left.
**Layout (top to bottom):** one paragraph · quick replies.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Continue | Primary · quick reply | Open S2 at the same question, with the words already given | Closed hours |
| Skip this trade | Quick reply | Mark the trade skipped, then offer the next step (Next trade, or C6) | Always |
| Back to scripts | Quick reply | Post C1's short copy; the trade stays paused | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Copy: started | Text | "**Trade {n} of {total} is paused at {time}.** Your answers so far are kept." | Show nothing is lost |
| Copy: edge not given | Text | "**Trade {n} of {total} is waiting for your edge.** Its charts are at the entry, with the rest still hidden." | Same, before the first answer |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Turn | Same session | Trader closed S2 | As above |
| Turn | Draft from an earlier session | Half told at 9:00 am, opened after 3:30 pm | "**Your {Day, d Mon} trade is paused at {time}.**" (Assumption: wording), shown after C1 for the new session |

#### Workflow
- Trader comes back to the chat and continues, skips or switches script.

#### Notes
- Only one paused trade shows at a time: the last one opened. Others are marked "Started" in B1 and keep their answers.

**8.3 Telling, viewing and sharing**

### S2 Playback
**Type:** Screen (modal presentation from S1 and OR-S1; pushed from S5, a story card or View story) · **Platform:** iOS and Android, portrait · **Opened from:** C1, C5, C6, C8, OR-S1, S5 · **Roles:** Trader
**Purpose:** Tell a trade's story by playing it forward on the trader's own charts, and open the finished story later on the same screen.
**Layout (top to bottom):**
1. Nav bar: Close or Back (left); title and subtitle (centre); ⋮ (right)
2. Story charts (shared): underlying chart, handle, option chart. They take all the height the rest leaves
3. Timeline (shared): fills, a line for each minute, times, and play or pause on the centre line
4. Dock: a question, what is happening while it plays, or the finished story

**What each state shows in the dock**
| State | Dock, top to bottom |
|---|---|
| Edge question | "What was your edge here?" with Draw it and No edge on the same line · answer field and play button |
| Drawing | "Circle what you saw, on either chart" · Undo, Clear (left), Done (right) |
| Playing | The last fill's label and time · "Playing on to the next fill", or "Paused. Tap play to carry on" |
| Fill question | The fill's label and a question on one line · answer field and play button |
| Takeaway question | "Anything you want to remember from this one?" · answer field and Finish |
| Finished | P&L at the time on the centre line, with Next or Done on the right · Save to Library and Share. The dock is a little shorter here, so the charts are a little taller |
| Finished, market hours | P&L · "Saving, sharing and editing open after 3:30 pm" |

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Play | Primary · round button by the answer field | Save the words, play forward to the next fill, stop there and ask. After the exit's question: go to the takeaway question | Edge question: enabled once there are words or a drawing. Other questions: always, words are optional |
| No edge | Tertiary · edge question | Record that there was no edge, play forward | Edge question |
| Draw it | Tertiary · edge question. Reads "Edit" once something is drawn | Dock switches to Drawing; one finger draws on either chart, in pink | Edge question |
| Undo, Clear | Tertiary · Drawing | Remove the last stroke, or all of them | Drawing |
| Done | Primary · Drawing | Back to the edge question; the drawing stays on the charts | Drawing |
| Mic | Inline action · in the field | Open B2, or B3 the first time; the transcript is added to the field | Online |
| Return on a hardware keyboard | Keyboard shortcut | Same as Play or Finish. On a phone's keyboard, Return adds a line | A question is showing |
| Play or Pause | Inline action · the time label on the timeline's centre line | While telling: play to the next fill, or pause. Finished: play the whole trade from entry to exit in 1.4 to 5.6 s, or pause; at the exit it runs back to the entry first | After the edge is given or skipped. While a question is showing it is only the time, since Play by the answer field carries on |
| Drag or flick the timeline | Gesture · anywhere in the box | The minutes move with the finger under the centre line and settle on a whole minute. While telling: the candles wind back and forward with it, and stopping on a fill reopens its question. Finished: the cursor, the P&L and the note follow | After the edge is given or skipped |
| Tap the timeline | Tap · a badge or a line | Move to that fill or that minute, as far as the trader has been. A touch while it is moving stops it | After the edge is given or skipped |
| Drag past the last minute reached, or before the entry | Gesture | The timeline resists and springs back; nothing later shows | After the edge is given or skipped |
| Tap a fill's label or badge | Tap · chart | While telling: reopen that fill's question. Finished: move to that minute | Fills already reached |
| Hold and drag on a chart | Gesture · either chart | Crosshair. Finished: the time, the P&L and the note follow it | Always |
| Finish | Primary · takeaway question | The story is finished: S2 changes to Finished, toast "Story ready. Drag the timeline to see your P&L" | Takeaway question |
| The note | Tap · chart | Finished: open B8. While telling and paused: reopen that fill's question | A note is showing |
| ✕ on the note | Inline action · chart | Close the note until the timeline moves to another fill | A note is showing |
| Save to Library, or Saved | Secondary · dock | Save or remove, stay on S2, N2 | Finished, closed hours |
| Share | Primary · dock | Open S4 | Finished, closed hours |
| Next, {time} | Tertiary · dock | Open S2 on the next untold trade of the day | Finished, started from Kyro, an untold trade is left |
| Continue {time} | Tertiary · dock, replaces Next | Open S2 on the half-told trade | A told trade opened from B1 while another is half told |
| Done | Tertiary · dock, replaces Next | Return to S1 or OR-S1 | Finished; started from OR-S1, or no trade left |
| Trade {n} of {total} | Nav bar · centre | Open B1 | Trades of the current session, when telling or opened from B1 |
| ⋮ | Nav bar right | Open B7 while telling, B5 when finished | Always |
| Close (✕) | Nav bar left | Return to S1 or OR-S1; a half-told trade is paused | Presented as a modal |
| Back (‹), Android back, iOS swipe back | Nav bar left, system gesture | Return to where it was opened from | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Title | Text | While telling: the option, for example "Nifty 22500 CE". Finished: the story's title (C5) | Know which trade this is |
| Subtitle | Text | "Trade {n} of {total}" with a chevron; or, opened from the Library, a card or OR-S1, "{Option} · {Day, d Mon}", plus "· Shared" while a link is live | Place it |
| Story charts, while telling | Chart (shared) | Both charts end at the minute on the centre line. The last price shown is the last candle's close | Nothing from the future is visible |
| Story charts, finished | Chart (shared) | Opens on about 24 candles before the entry to 6 after the exit, stretched to include the drawing. A white cursor marks the minute on the centre line on both charts | See the whole trade |
| Timeline: a minute's line | Read-only | Green at zero or above, red below: the same figure and the same colours as the P&L value. Its height is how far the trade was from zero, against the furthest it has been so far. Only minutes the trader has been through have a colour and a height | Shows where the trade was up or down, and by how much, without dragging. The part ahead stays short and grey, so it gives nothing away |
| Locked timeline | Read-only text | The entry's badge and time on the centre line, then a lock and "Hidden until you answer". No minutes, fills or times after the entry | Not even the number of fills gives the outcome away |
| Fill question | Text | Adds: "What made you add?", "Why add here?", "What did you see that made you add?" Partial exits: "Why book here?", "What made you take some off?" Exit: "What told you to get out?", "Why exit here?", "What made you close it?" The wording rotates by fill | Ask, without judging |
| Answer field | Multi-line text input | Placeholder "What did you see?" for the edge, "A few words (optional)" elsewhere | The trader's words |
| P&L | Read-only value | Total after charges at that minute: booked plus open, less charges so far. Beside it "{n} lots held", or "after charges" once flat | Private. Never shared |
| Note for this minute | Note (shared) | The words of the last fill at or before the time on the centre line. No words, no note. While the trader is typing, the note for that fill is hidden, so they can see what they're describing; it appears when they finish | The reason sits beside the candle it's about |

#### AI behaviour (tags)
- When the edge is saved, the system suggests up to 4 tags from its words, in the order they appear, for example "Classic flag and pole, volume was good" gives "flag and pole", "volume". It works in Hindi, English and Hinglish.
- Tags name what the trader said. They never add an idea the trader didn't mention, and never say whether the edge was good.
- A drawing with no words gets the tag "drawn on the chart". No edge gets no tags.
- The trader sees and changes tags in B8 and B4. Tags they have edited are kept if they replay the trade without changing the words.
- If tagging fails, the story carries on with no tags; the trader can add them in B4. Nothing waits for it.
- Good: "bounced off 22,540 near the EMA" gives "support", "EMA". Bad: the same words giving "risky", or "breakout".

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Charts | Loading | S2 opens | Two card-shaped placeholders, then the charts fade in. The question is already readable |
| Charts | Finishing | Finish tapped | What's inside the two cards fades out over 80 ms, the rest of the day is drawn and zoomed to the trade while it's hidden, then it fades back in over 180 ms. The cards and the handle don't move, and the P&L and buttons can be used at once |
| Charts | Load error | The chart data can't be loaded | "Couldn't load your charts" with Try again in the chart area; the words given are kept (Assumption) |
| Charts | Saved state missing or old | No chart state within 60 s before the entry | The charts open with the trader's latest saved indicators, and "Your charts may look different from when you traded" under the nav bar (Assumption) |
| Screen | Edge question | First open, or a draft before the edge | Locked timeline, play disabled until there are words or a drawing |
| Screen | Playing | After Play | Candles print one minute at a time, and each minute's line grows and takes its colour as it passes the centre line; the time label shows Pause |
| Screen | Paused between fills | Pause, or the timeline left between two fills | "Paused. Tap play to carry on"; the last fill's note stays on the chart |
| Screen | Fill question | Playback reaches a fill, or the timeline settles on one | Haptic tick; the question fades in |
| Screen | Finished | Finish, or opened as a story | P&L, note, buttons |
| Screen | Finished, no words | Nothing was written | No note; the title is the option and time. B8 opens from ⋮ |
| Screen | Read-only | Market hours | Buttons replaced by the line above; playing, dragging and B8 still work |
| Screen | 9:00 am reached while telling | The trading day starts | "Trade stories are closed until 3:30 pm. Your answers are saved." with OK, then return to S1 or OR-S1. The trade becomes a draft (Assumption: wording) |
| Field | Limit reached | 600 or 300 characters | No more text is accepted |
| Drawing | Limit reached | 20 strokes | Toast "Up to 20 strokes. Undo to draw more" |
| Story | Saved, Shared | Saved or shared | "✓ Saved" on the button; "· Shared" in the subtitle |
| Screen | Offline | No connection | N3 while telling, answers kept on the phone. A cached story opens and plays; Share is disabled |

#### Workflow
- Trader sees the charts as they were at the entry and gives their edge, or taps No edge.
- Trader taps play; the trade runs to the next fill and asks. They answer or just tap play again.
- Trader drags back if they want to change something.
- After the exit they add a takeaway or not, and tap Finish.
- On the same screen they look at the P&L, save, share, or go to the next trade.

#### Notes
- **Platform:** play speed, snapping and motion values are in 1.4. Haptics: a faint tick for each minute that passes under a finger, a stronger one at a fill, when playback stops at one, and on Finish. With Reduce Motion on, playback jumps to the next fill, the timeline moves without gliding, and questions fade without moving.
- **Accessibility:** the timeline is a slider; it reads "{time}, {label}, in profit" or "in loss", so the colours are never the only sign, and moves one minute per arrow key or swipe. The time label is a separate button, "Play" or "Pause", at least 44 pt to touch. Each question is announced when it appears. The charts have a text equivalent: the fills with time and label, and the P&L at the time on the centre line.
- **Text scaling:** at 200% the dock grows and the charts shrink, down to 200 pt for both; below that the screen scrolls (Assumption).
- **Keyboard:** the field stays above the keyboard; the question stays visible.
- **Analytics:** edge_question_shown, edge_answered (modes, tags), edge_skipped, fill_paused (fill, label), fill_reason_given (fill), takeaway_asked, takeaway_given, takeaway_skipped, story_ready, trade_skipped, story_viewed (source), pnl_scrubbed, story_saved, story_unsaved.
- **Ownership / dependencies:** the chart component belongs to the Option Scalper and Sahicharts teams.

### S4 Share Preview
**Type:** Screen (modal presentation) · **Platform:** iOS and Android, portrait · **Opened from:** Share on S2 or C5 · **Roles:** Trader
**Purpose:** Show exactly what others will see, let the trader choose what's on it, and share it.
**Layout (top to bottom):** Nav bar with Close and "Share story" · card preview, 4:5 · switches: Your drawing, Your takeaway, Display name (with a name field when on) · line "The card and the link never show your P&L, option prices or quantity." · footer: Copy link, Share.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Your drawing | Toggle | Show or hide the drawing on the card and on S6; the card updates | The trader drew on the underlying chart. Default on |
| Your takeaway | Toggle | Show or hide the takeaway on the card and on S6 | A takeaway was written. Default on |
| Display name | Toggle | Show the name field; the name appears on the card and on S6 | Always. Default off |
| Share | Primary · Footer button | Create the link, mark the story Shared, open External: OS share sheet with the image attached and "{edge}, {link}" as the text | Card ready, online |
| Copy link | Secondary · Footer button | Create the link, mark the story Shared, copy it, stay on S4, N2 "Link copied: {short link}" | Online |
| Close, or swipe down | Nav bar left, gesture | Return to S2 or C5; the switches are remembered for this story | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Card: header | Text | Underlying's name, for example "NIFTY 50"; "{timeframe} · {Day, d Mon yyyy} · Traded the 22500 CE"; display name on the right when on | What and when |
| Card: chart | Chart (shared, underlying only) | The underlying chart with fill labels, the trader's indicators and lines, and the drawing when on. Price axis is the index or stock's, never the option's | The setup |
| Card: words | Text | "MY EDGE" with the edge, cut with "…" to fit. With a takeaway on: "WHAT I'LL REMEMBER", up to 2 lines. With no edge: "HOW IT WENT" and the fills, for example "Entry → Added 50% → Exit" | The story |
| Card: footer | Text | Sahi mark and "Sahi · Trade Stories" (left); short link, for example "sahi.com/s/bmrtzt" (right) | Where it comes from, and a way in if the link is lost |
| Name to show | Text input | Placeholder "Name to show, like @yourhandle". Up to 30 characters. Remembered for next time | The trader's choice of name |
| Switch helper text | Inline helper | Drawing: "What you drew on the Nifty chart" or "No drawing on the Nifty chart". Takeaway: the text, or "You didn't add one". Name: "Off: the card and page show no name" or "Shown on the card and the story page" | Say what each switch does |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Card | Making | On open, and after a drawing change | "Making your card…" over the card area |
| Card | Ready | Done | The card; Share enabled |
| Card | Failed | The picture can't be made | "Couldn't make your card" with Try again (Assumption) |
| Switch | Not available | No drawing, or no takeaway | Off and disabled, with the helper text |
| Field | Empty name | Switch on, no name typed | The card and S6 show no name |
| Action | Share cancelled | Trader closes the OS sheet | Back to S4. The link exists, so the story is marked Shared; Stop sharing turns it off (Assumption) |
| Action | Already shared | Story shared before | Same link; the page shows the latest version |
| Screen | Offline | No connection | Share and Copy link disabled, N3 |
| Screen | Market hours | 9:00 am to 3:30 pm on a trading day | Not reachable; if it's open at 9:00 am it closes with "Sharing opens after 3:30 pm" |

#### Workflow
- Trader checks the card, switches parts on or off, and taps Share.
- Trader picks an app and posts; the image is attached and the link is in the text.

#### Notes
- **Card size:** 1080 × 1350 px, PNG, dark in both app themes.
- **Why the link is printed:** posts with links can get less reach on X (R5), so the image must work alone.
- **Analytics:** share_preview_opened (source), shared (app, when the OS reports it), link_copied.

### S5 Library
**Type:** Screen (pushed) · **Platform:** iOS and Android, portrait · **Opened from:** KY-S1, S1, ⋮ › Library · **Roles:** Trader
**Purpose:** Keep the stories the trader chose to save, wins and losses together, as references to look back at.
**Layout (top to bottom):** Nav bar with Back and "Library" · filter row: All scripts, one chip per script, Tags · segmented control: All, Won, Lost · 2-column grid of story cards.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Story card | Card tap | Open S2, finished | Always |
| All scripts, or a script | Filter chip, one at a time | Filter the grid | One chip per script that has a saved story |
| Tags | Filter chip | Open B6. Reads "Tags · {n}" when on | 1 or more tags saved |
| All, Won, Lost | Segmented control | Filter the grid | Always |
| Clear filters | Inline link · no-results state | Reset every filter | No results |
| Back | Nav bar left, system gesture | Return to where it was opened from | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Story card | Card, outlined, in the style of Sahi's breakout cards | Title, up to 2 lines · won (green) or lost (red) dot, "22500 CE · 13 Oct" · first tag, with "+{n}" for the rest · the card chart | Recognise a setup at a glance |
| Card chart | Chart, not interactive | The underlying as a line with a soft fill, ending at the exit: a dot there, then a dashed line at that level. 51 points, so the trade takes up to about 60% of the width and the rest is what came before, including the previous session when the trade was early. Sahi's marker, led from a white dot on the line, is the entry. Volume bars along the bottom, green or red by that step's move. Axis: the day where it opens, for example "13 Oct", and a round time; two times when the open is out of view | See how the setup looked before the entry, and what followed |
| Card chart: colour | Rule | The line is green when it ends higher than it starts, red when lower. It says which way the underlying went, not whether the trade won: a winning put has a red line and a green dot | Two different facts, kept apart |
| Card chart: volume | Rule | The underlying's own volume. An index has none, so for Nifty and Bank Nifty the bars are the traded option's volume | Real numbers only |
| Grid | Card grid, 2 columns | 0 to any number of cards, newest trade first | Browse |

Filters work together: script and result and any of the chosen tags. They reset when the Library closes (Assumption). There is no search in the MVP.

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Screen | Loading | First open | Card-shaped placeholders (Assumption) |
| Screen | Empty | Nothing saved | "Save a story to start your Library. Your good trades and your bad ones both belong here." |
| Screen | No results | Filters match nothing | "No stories match these filters." and Clear filters |
| Screen | Market hours | 9:00 am to 3:30 pm on a trading day | Banner "It's market hours: your Library is read-only until 3:30 pm." Cards still open |
| Screen | Offline | No connection | N3; cached stories open |
| Card | No edge | Story told without an edge | Title is the option and time; no tag |
| Card | Won, lost | Net P&L above zero, or not | Green or red dot, with a spoken label "Won" or "Lost" |

#### Workflow
- Trader opens the Library, filters if they want, and opens a story.
- Trader comes back to the same place in the grid.

#### Notes
- No P&L amounts, win rates or counts per tag on this screen: it holds only what the trader chose to save, so any statistic would mislead.
- **Analytics:** library_opened (source, market_hours), story_viewed (source = library).

**8.4 Web (Sahicharts)**

### S6 Shared story page
**Type:** Page template · **Platform:** Web, responsive (Sahicharts) · **URL:** sahi.com/s/{code} (Assumption) · **Opened from:** a shared link, or the short link printed on the card · **Roles:** Viewer, no login
**Purpose:** Let anyone see how the trade unfolded on a live chart, and get them to explore Sahicharts.
**Examples:** sahi.com/s/7kq2xw, sahi.com/s/p4m9td

#### Sections (top to bottom)
| # | Section | Purpose | Content | Components & behaviour |
|---|---|---|---|---|
| 1 | Header | Say whose page this is | Sahi mark, "Sahi Charts" (left); Get Sahi (right) | Global header, sticky; Get Sahi secondary |
| 2 | Chart | Show the trade | The underlying chart (Dynamic) with fill labels, the trader's indicators, lines and drawing. The rest of that day's candles after the exit are included. Under it: "Drag to scroll back · pinch or scroll to zoom · hold for the crosshair · tap a marker" | Story charts (shared), underlying only; sticky on desktop while the story scrolls |
| 3 | Title | Name the story | "{display name or 'A Sahi trader'} · {Day, d Mon yyyy}". H1: the story's title, or "A Nifty 22500 CE trade" with no edge. "{Underlying} · {timeframe} chart · Traded the 22500 CE" | Section header |
| 4 | My edge | The reason for the trade | H2 "My edge". The edge, up to 600 characters; 0 to 5 tags (Dynamic) | Rich text, status chips. Hidden with no edge |
| 5 | How it went | The fills | H2 "How it went". One row per fill: time, label, and the reason when given (Dynamic, 2 to any number) | Timeline list; tapping a row or a label on the chart highlights both |
| 6 | What I'll remember | The lesson | H2 "What I'll remember". The takeaway, up to 300 characters | Hidden when there is none or it was switched off |
| 7 | Actions | Move on | Explore on Sahicharts, Get Sahi | CTA band |

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Explore on Sahicharts | Primary · Actions | External: Sahicharts with that underlying, same tab | Always |
| Get Sahi | Secondary · Header, Actions | External: the app store on a phone, Sahi sign-up on desktop | Always |
| Fill row | Row tap · How it went | Highlight the row, move the chart's cursor to that minute and show that fill's note | Always |
| Fill label | Tap · chart | Show that fill's note, highlight the row and scroll to it | Always |
| Scroll, zoom, crosshair, timeframe | Gesture · chart | The chart responds; nothing is saved | Always |

#### Components & content
Covered by the Sections table. There are no forms on this page.

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Page | Loading | Opening | Header and story text first, with a card-shaped placeholder. The chart fades in over 150 ms once it is drawn and zoomed to the trade |
| Page | Story live | Shared | As above, always the latest version of the text |
| Page | Stopped or deleted | M1 or M2 confirmed | H1 "This story is no longer shared", "The trader who shared it has turned the link off.", Explore Sahicharts |
| Page | Not found | Unknown code | Same as Stopped, so a guess learns nothing |
| Chart | Load error | Chart data can't be loaded | "The chart couldn't load" with Try again; the story text stays (Assumption) |
| Section | No edge, no takeaway | Not given or switched off | Section hidden |
| Page | Market hours | Any time | No change: the page is always open |

#### Workflow
- Viewer opens the link, sees the chart and reads the story.
- Viewer taps a fill to see where it happened.
- Viewer explores the chart on Sahicharts, or gets Sahi.

#### Notes
- **Never on the page:** the option chart, option prices, P&L, quantity, SL, account details, or a name the trader didn't add.
- **Page meta:** Title "{Story title} | Sahi Charts" · Meta description: the edge, up to 155 characters · one H1 · no breadcrumb · link preview image: the share card · not indexed by search engines (Assumption).
- **Responsive:** Desktop 1440: chart left (560 px wide, sticky), story right (440 px). Mobile 390 and Tablet 768: chart on top, 460 px high, story below.
- **Accessibility:** the How it went list is the chart's text equivalent; rows can be reached and opened by keyboard.
- **Analytics (proposed, needed for 1.1):** story_page_viewed (device, referrer), story_fill_tapped, explore_tapped, get_sahi_tapped.
- **Ownership / dependencies:** Sahi web team. Open item: a way to report a story, and who moderates.

**8.5 Bottom sheets**

### B1 Trade List
**Type:** Bottom sheet · **Platform:** iOS and Android · **Opened from:** "Trade {n} of {total}" on S2 · **Roles:** Trader
**Purpose:** Move to any of the script's trades in the session.
**Layout (top to bottom):** grabber · "{Script} trades on {Day, d Mon}" · a line saying when P&L shows, until every trade is told · one row per trade, in time order.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Trade row | Row tap | Told: open S2, finished. The paused trade: open S2 where it was left. Not told, started or skipped: open S2 at its edge question with any answers filled in. The current trade: close the sheet | Always |
| Swipe down, or tap outside | Gesture | Close, stay on S2 | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Trade row, told | List item | Number in a circle, white for the current trade · "{entry time} · {option}" · "{n} fills · Told" · net P&L, green or red | Find a trade, and see how it ended |
| Trade row, not told yet | List item | The same number, time and option · the status alone. No P&L and no number of fills | Find a trade without learning how it ended |
| Hint | Text | "A trade's P&L shows here once you've told it." | Explain why some rows have no P&L |
| Status | Status text | Told, Telling now, Started, Skipped, Not told | Know what's left |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Sheet | Default | 1 to 8 trades | The hint and the rows |
| Sheet | All told | Every trade of the script is told | Every row shows its P&L and fills; the hint goes |
| Row | Told, then deleted or started again | The story is deleted, or the trade is told from the start again | Its P&L and number of fills hide again |
| Sheet | Many trades | More rows than fit | The sheet scrolls, up to 80% of the screen |

#### Workflow
- Trader picks a trade; S2 changes to it. The one they leave keeps its answers.

#### Notes
- **Decision** (Suhas, 27 Dec 2026): P&L and number of fills stay hidden until a trade is told, so the edge is written without seeing how the trade ended. The cost: the list can't be used to find the day's biggest win or loss first.
- Started and Skipped trades are not told, so theirs stay hidden too. What is hidden is not sent to the screen reader either.

### B2 Voice Recorder
**Type:** Bottom sheet · **Platform:** iOS and Android · **Opened from:** the mic on S2 or in the Kyro composer · **Roles:** Trader
**Purpose:** Answer by speaking, in Hindi, English or Hinglish.
**Layout (top to bottom):** grabber · live waveform · timer "0:12 / 1:00" · hint · Cancel (left), Stop (centre, primary).

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Stop | Primary · centre | Stop and transcribe. On S2 the text is added to the answer field; in the chat it is sent as a message | Recording |
| Release | Gesture · after holding the composer's mic | Same as Stop | Started by holding |
| Cancel, or swipe down | Tertiary · left, gesture | Discard and close | Always |
| Auto-stop | System | Same as Stop | 60 s reached |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Waveform | Progress indicator | Live input level | Show it's listening |
| Hint | Inline helper | "Speak in any language". When held: "Release to send · speak in any language" | Say what to do |

#### AI behaviour (transcription)
- Output: the trader's words as said, in the script they'd type (Hinglish in Latin letters), with trading terms and numbers written as traders write them: "22,540 support", "EMA", "SL".
- It never summarises, corrects or adds. The trader edits it in the field before it's used.
- Quality bar: Open item, a Hinglish trading test set and a threshold.

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Sheet | Recording | Open | Waveform and timer |
| Sheet | Interrupted | A call or another app takes the mic | Recording stops; what was said so far is transcribed (Assumption) |
| Field | Transcribing | After Stop | "Transcribing…" in the field, up to 3 s (Assumption) |
| Field | Nothing heard, or failed | No speech, or an error | Toast "I didn't catch that. Try again or type it." (Assumption) |
| Mic | Offline | No connection | B2 doesn't open; toast "Voice needs a connection" |

#### Workflow
- Trader taps the mic, speaks, taps Stop, and checks the text.

#### Notes
- **Privacy:** audio is deleted once transcribed (Assumption) and is never shared.
- **Analytics:** voice_started, voice_sent (seconds), voice_cancelled.

### B3 Microphone Permission
**Type:** Bottom sheet - primer · **Platform:** iOS and Android · **Opened from:** the first tap on any mic · **Roles:** Trader
**Purpose:** Explain the mic before the phone asks.
**Layout (top to bottom):** grabber · title · one paragraph · two buttons.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Allow | Primary | External: OS permission prompt; if granted, open B2 | First time |
| Not now | Tertiary | Close, stay where the trader was | First time |
| Open settings | Primary | External: Sahi's page in the phone's settings | Permission denied before |
| OK | Tertiary | Close | Permission denied before |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| First time | Text | "Tell it with your voice". "Say your edge or your reasons in any language. Kyro writes it down for you. Recordings are deleted once written down." | Trust |
| Denied | Text | "Mic is off for Sahi". "Turn on the microphone for Sahi in your phone's settings, or type or draw instead." | A way out |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Sheet | First time | Never asked | First-time copy |
| Sheet | Denied | Declined here or in the OS prompt | Denied copy |

#### Workflow
- Trader allows or declines once; typing and drawing always work.

#### Notes
- **Analytics:** mic_primer_shown, mic_permission (granted).

### B4 Edit Story Text
**Type:** Bottom sheet - form · **Platform:** iOS and Android · **Opened from:** Edit on B8, Edit text on B5 · **Roles:** Trader
**Purpose:** Change any of the story's words and tags after it's finished.
**Layout (top to bottom):** grabber · "Edit your story" · Your edge · Tags, with Add a tag · one field per fill after the entry · What you want to remember · Cancel, Save.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Save | Primary · Footer button | Save, close, return to S2 with the new title and words, N2 "Story updated". A live link shows the new text | Closed hours |
| Cancel, swipe down, tap outside, or Android back | Secondary · Footer button, gestures | Nothing changed: close, return to S2. Something changed: open M3 | Always |
| ✕ on a tag | Inline action | Remove the tag. Everything typed in the other fields stays | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Your edge | Multi-line text input | Optional, up to 600 characters. Placeholder "What did you see?" | The edge |
| Tags | Status chips with remove | 0 to 5 tags | Find it later |
| Add a tag | Text input | Up to 30 characters, saved in lower case. Hidden at 5 tags | The trader's own tag |
| {time} · {label} | Text input, one per fill | Optional, up to 300 characters. Placeholder "Why? (optional)" | Reasons |
| What you want to remember | Multi-line text input | Optional, up to 300 characters | Takeaway |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Form | Default | Open | Current text |
| Field | Limit reached | At the limit | No more text is accepted |
| Form | Edge emptied | No words and no drawing | Saved as no edge; the title becomes the option and time |
| Form | Unsaved changes | Leaving after a change to the edge, a tag, a reason or the takeaway. Spaces at either end, or a change put back, don't count | M3 over the sheet |
| Form | Save failed | No connection | Sheet stays open, N2 "Couldn't save. Try again." (Assumption) |

#### Workflow
- Trader edits, saves, and sees the change at once on S2.

#### Notes
- The drawing and the fills can't be changed here. To draw again, delete the story and tell it again (Assumption).
- **Decision** (Suhas, 28 Dec 2026): ask before discarding, only when something has changed. A swipe down is easy to do by accident.
- **Analytics:** story_edited, edit_discarded.

### B5 Story Actions
**Type:** Bottom sheet - action sheet · **Platform:** iOS and Android · **Opened from:** ⋮ on S2, finished · **Roles:** Trader
**Purpose:** Everything else the trader can do with a finished story.
**Layout (top to bottom):** grabber · the story's title · list of actions · market-hours line when it applies.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Read the whole story | List item tap | Open B8 | Always |
| Edit text | List item tap | Open B4 | Closed hours |
| Copy link | List item tap | Copy the link, stay on S2, N2 "Link copied: {short link}" | Story shared |
| Stop sharing | List item tap | Open M1 | Story shared; any time |
| Remove from Library | List item tap | Remove, stay on S2, N2 "Removed from Library" | Story saved; closed hours |
| Delete story | Danger · last item | Open M2 | Any time |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Market-hours line | Inline helper | "It's market hours: editing and saving open after 3:30 pm. Stopping a share and deleting always work." | Explain what's missing |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Sheet | Private | Not shared | No Copy link or Stop sharing |
| Sheet | Shared | Link live | Both shown |
| Sheet | Market hours | 9:00 am to 3:30 pm on a trading day | Read, Copy link, Stop sharing, Delete, and the line above |

#### Workflow
- Trader opens the sheet and picks one action.

#### Notes
- **Analytics:** link_copied, sharing_stopped, story_deleted.

### B6 Tag Filter
**Type:** Bottom sheet - multi-select · **Platform:** iOS and Android · **Opened from:** Tags on S5 · **Roles:** Trader
**Purpose:** Narrow the Library to one or more tags.
**Layout (top to bottom):** grabber · "Filter by tag" · list of tags with counts · Clear, Apply.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| Tag | List item tap | Select or clear it | Always |
| Apply | Primary · Footer button | Close, filter S5 to stories with any of the chosen tags | Always |
| Clear | Secondary · Footer button | Close and remove the tag filter | Always |
| Swipe down | Gesture | Close without changing the filter | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Tag list | List, multi-select | Every tag in the Library with the number of stories, most used first | Choose |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Item | Selected | Tapped | Highlighted |
| Sheet | Many tags | More than fit | The list scrolls |

#### Workflow
- Trader picks tags and taps Apply.

#### Notes
- The count is how many saved stories have the tag, not how they did.

### B8 Story in Words
**Type:** Bottom sheet · **Platform:** iOS and Android · **Opened from:** the note on S2, finished; Read the whole story on B5 · **Roles:** Trader
**Purpose:** Read the whole story at once, and jump to any moment of it.
**Layout (top to bottom):** grabber · title · details line · timeline list · Edit.

#### Actions & interactions
| Action | Type / placement | Result | Shown / enabled when |
|---|---|---|---|
| A moment | Row tap | Close; S2 moves to that minute | Always |
| Edit | Secondary · bottom | Open B4 | Closed hours |
| Swipe down | Gesture | Close, stay on S2 | Always |

#### Components & content
| Component / field | Type | Content | Purpose |
|---|---|---|---|
| Details line | Read-only text | "{Option} · {Day, d Mon} · Highest {+₹17,452} at 9:57 am · Lowest {−₹291} at 9:26 am" | Facts from the trader's own fills |
| Entry row | List item | Entry time to the second · "Entry · your edge" · the full edge, or "No edge given" · tags | The reason in full |
| Fill rows | List item, one per fill | Time · label · the reason, or "No reason added" | The rest |
| Takeaway row | List item | "What you want to remember" · the takeaway | Hidden when there is none |

#### States
| Scope | State | When | What the user sees |
|---|---|---|---|
| Sheet | Default | Finished story | As above |
| Sheet | Long story | More than fits | Scrolls, up to 80% of the screen |
| Sheet | Market hours | 9:00 am to 3:30 pm on a trading day | No Edit |

#### Workflow
- Trader reads, taps a moment, and sees it on the charts.

#### Notes
- Private: highest and lowest P&L never appear on S4 or S6.

## 9. Supporting Surfaces
| ID | Surface | Parent | Trigger | Contains | Exit |
|---|---|---|---|---|---|
| B7 | Trade Actions | S2, while telling | ⋮ | Title "{Option} · {entry time}". Skip this trade. Start again, "Clears your answers and drawing for this trade" | Skip this trade: S2 on the next untold trade, or S1 after the last. Start again: S2 at the edge question. Swipe down: S2 |
| M1 | Stop Sharing | B5 | Stop sharing | Title "Stop sharing this story?" Body "People with the link will see “This story is no longer shared”. Your story stays here." Buttons: Cancel, Stop sharing (danger) | Stop sharing: S2 with N2 "Sharing stopped"; the link stops at once. Cancel: S2 |
| M2 | Delete Story | B5 | Delete story | Title "Delete this story?" Body "Your edge, reasons, drawing and takeaway are deleted. Your trade isn't affected." When shared, "…are deleted, and the link stops working." Buttons: Cancel, Delete (danger) | Delete: S1, S5 or OR-S1, where it was opened from, with N2 "Story deleted". The trade can be told again. Cancel: S2 |
| M3 | Discard Changes | B4 | Leaving B4 with unsaved changes | Title "Discard your changes?" Body "What you changed here won't be saved." Buttons: Keep editing, Discard (danger) | Keep editing, Esc or Android back: B4, with everything typed still there. Discard: S2, nothing saved |
| N1 | Stories ready (push) | System | The last session's trades are ready, after 3:30 pm, 1 or more closed Option Scalper trades | Title "Your trades are ready to tell". Body "{Script, script and script} from {Day, d Mon}." No P&L, no result. One per trading day at most. Not sent when every trade is already told, or when the trader has turned it off in Sahi's notification settings | Opens S1 with C1, or C7 after 9:00 am. Expires at 9:00 am the next trading day |
| N2 | Result toasts | S1, S2, S4, S5 | Save, remove, edit, copy, stop, delete, finish, limits, errors | "Saved to Library" · "Removed from Library" · "Story updated" · "Link copied: {short link}" · "Sharing stopped" · "Story deleted" · "Story ready. Drag the timeline to see your P&L" · "Up to 20 strokes. Undo to draw more" · "Voice needs a connection" · "Couldn't save. Try again." (Assumption) | Disappears after 2.8 s |
| N3 | Offline (banner) | S1, S2, S4, S5 | No connection | "You're offline. Telling a story needs a connection; your Library still opens." On S2 while telling: "You're offline. Your answers are kept on this phone." (Assumption) | Clears on reconnect; kept answers are sent |

## 10. Business Rules

### 10.1 Principles
1. **The outcome stays hidden until the edge is given or skipped.** Nothing after the entry shows: no candles, no fills, no times, no count of fills. In the trade list, a trade's P&L and number of fills stay hidden until it is told. The one exception is the script card (C1, C6), which shows the day's total for the script and how many of its trades won (the total was agreed on 21 Dec 2026).
2. **No verdicts.** Kyro never says a trade, entry, add or exit was right or wrong, and never suggests a trade. The only numbers shown are facts from the trader's own fills.
3. **Losing trades are told, saved and shared exactly like winning ones.** Nothing nudges the trader to share a win.
4. **Saving is always deliberate.** Nothing enters the Library on its own.
5. **Every answer can be skipped,** including the edge.

### 10.2 What a story is
- One story is one closed round trip in one option contract: from the first fill that opens the position to the fill that brings it back to zero, with every add and partial exit between.
- Eligible: intraday trades in index and stock options, placed from the Option Scalper. Not eligible: carry-forward positions, equity, futures, and trades placed elsewhere in Sahi.
- A trade with two contracts, such as a straddle, is two stories.
- Trades are listed and offered in the order of their entry times.

### 10.3 When
- **Closed hours:** 3:30 pm to 9:00 am the next trading day, and all day on weekends and market holidays. Stories can be told, edited, saved and shared.
- **Market hours:** 9:00 am to 3:30 pm on a trading day. The Library and told stories can be opened and played. Nothing can be told, edited, saved or shared. Stop sharing and Delete story always work. S6 is always open.
- **Kyro** offers the last session's trades. **Order history** offers any eligible trade of the last 30 days.
- A trade still half told at 9:00 am becomes a draft. It continues after 3:30 pm with its place and answers kept, for 30 days from the trade (Assumption).
- A told story that isn't saved stays on the trade in order history for 30 days, then is deleted. A saved story stays until the trader removes or deletes it.
- Times come from the server, in IST; the app checks when it returns to the foreground.

### 10.4 Labels
- First fill: "Entry". Last fill, back to zero: "Exit".
- An add is a percentage of what was held just before it: holding 2 lots and buying 1 is "Added 50%"; buying 3 while holding 3 is "Added 100%".
- A partial exit is a percentage of what was held just before it: selling 3 of 6 is "Booked 50%".
- Percentages are rounded to whole numbers.
- A trade opened by selling reads "Sold" for the entry and "Bought back" for the exit.
- Lots appear only to the trader, on S2 and in OR-S1. Shared surfaces show percentages only.
- Assumption: fills of one order that arrive within the same minute count as one fill.

### 10.5 P&L (private)
- P&L at a minute = booked P&L + open P&L − charges so far.
- S2 shows that one total with the lots held, not booked and open P&L separately (Suhas, 28 Dec 2026; this replaces the 21 Dec decision). One figure is quicker to read while dragging. The cost: it doesn't show how much was already booked at that minute.
- Booked P&L uses the average price of the position held. Open P&L uses the option's close for that minute. At the minute of a fill, the fill's own price is used for the quantity traded.
- Highest and lowest are the highest and lowest of that total between the entry and the exit.
- Won means the total after charges is above zero.
- The figure at the exit must equal the net P&L shown in OR-S1.

### 10.6 Words, drawing and tags
- Limits: edge 600 characters; each reason and the takeaway 300; display name 30; a tag 30; 5 tags; 20 strokes per trade; 60 s per recording. All are Assumptions.
- A drawing alone counts as an edge. Strokes stay tied to time and price, so they move with the chart.
- The system suggests up to 4 tags; the trader's own changes always win.
- The title is the first phrase of the edge, up to 44 characters, or the option and entry time.
- Words are saved as they are typed. Playing the trade again never clears them; only Start again and Delete story do.

### 10.7 Sharing
- One link per story, made the first time the trader taps Share or Copy link. Sharing again uses the same link.
- The image is a picture taken at that moment. The page always shows the latest text.
- Never on the card or the page: ₹ P&L, option prices, quantity or lots, the SL, the option chart, account details, or whether the trade won.
- No name unless the trader adds one.
- Stop sharing and Delete story turn the link off at once. Sharing again after Stop sharing brings the same link back (Assumption).
- No rewards, points or referral credit for sharing.

### 10.8 Library
- Holds only saved stories, wins and losses together, newest trade first.
- Shows no P&L amounts, win rates or results per tag.

### 10.9 Data and privacy
- Stories, drawings and tags are visible only to the trader until they share, and then only what S4 shows.
- Audio is deleted once transcribed (Assumption).
- Deleting a story deletes its words, drawing, tags, picture and link.
- Open item: whether answers may be used to train Sahi's models.

## 11. Roles and Permissions
| Action or data | Trader | Viewer (shared link) |
|---|---|---|
| Tell, edit, save, delete a story | Can do, own trades only | Hidden |
| Share, stop sharing | Can do | Hidden |
| Underlying chart, fill labels, indicators, lines | Can do | View only, can explore |
| Drawing, takeaway, display name | Can do | View only, if the trader left them on |
| Edge, reasons, tags | Can do | View only |
| Option chart, option prices, SL, lots | View only | Hidden |
| P&L, highest and lowest, won or lost | View only | Hidden |
| Library | Can do; read-only in market hours | Hidden |

Assumption: Sahi support staff can't read a trader's private stories.

## 12. Release Plan
- **MVP:** every surface in Section 5 marked MVP. Intraday index and stock options from the Option Scalper; iOS and Android, portrait; S6 on phone and desktop. English and Hindi labels; answers in Hindi, English and Hinglish.
- **Later:** carry-forward positions; equity and futures; trades placed outside the Option Scalper; a short replay video as a second share format; Library search; a desktop version; more than one story in a share.
- **Not planned:** verdicts from Kyro, statistics in the Library, public profiles, likes, comments, or rewards for sharing.
- **Order of work:** chart-state and SL history saving on OS-S1 ship first, at least 2 weeks before the beta (Assumption), because a story can only show what was saved.
- **Rollout (proposed):** remote feature flag; a beta with active Option Scalper traders, whose first 2 weeks set the baselines in 1.1; then everyone.
- **Launch criteria (proposed):**
  - The charts on S2 match the trader's live charts on a recorded test set: same candles, indicators, lines and visible range.
  - The P&L at the exit equals OR-S1's net P&L on every trade in the test set.
  - Before the edge is given or skipped, nothing about the rest of the trade can be seen, heard by a screen reader, or read from the network traffic. That includes its row in the trade list.
  - No card or page contains P&L, option prices, quantity or SL, including in the page's source and the link preview.
  - Nothing can be told, edited or shared from 9:00 am to 3:30 pm, even with the phone's clock changed.
  - Stop sharing and Delete story turn the link off within a minute (Assumption).
  - A trader using VoiceOver or TalkBack can tell and share a story without drawing or speaking.
- **Measured after launch:** the metrics in 1.1, plus how many stories are started but not finished, and at which question.
- **Prototype:** `prototype/trade-stories/index.html` covers every surface. It differs from this PRD in these ways: only Nifty trades play; voice adds a sample answer; C7's no-trades copy, the 9:00 am close, drafts across days, the "Couldn't load" states and the offline text on S2 are not built; charges are a simple estimate.

## 13. Open Items
Rows 1 and 2 are for Suhas, and neither blocks this version. Rows 3 to 13 need Sahi. The rest are assumptions to confirm.

| # | Where | Open item / assumption |
|---|---|---|
| 1 | 1.3 | Open item: whether showing P&L on a share ever comes back as an option |
| 2 | 1 Overview | Open item: no trader research yet; the evidence plan is left out of this pitch version |
| 3 | Header | Open item: reviewers and sign-off owners at Sahi |
| 4 | 1.1 | Open item: targets for all six goals and the guardrail threshold; baselines come from beta weeks 1 to 2 |
| 5 | OR-S1 | Open item: which Sahi screen is the closed-trade detail; the prototype uses a stand-in |
| 6 | S6, 1.3 | Open item: a way to report a shared story, and who moderates it |
| 7 | 10.9 | Open item: whether trader answers may be used to train Sahi's models |
| 8 | B2 | Open item: speech-to-text vendor, a Hinglish trading test set, and the accuracy threshold |
| 9 | OS-S1, 1.3 | Open item: confirm that Sahi stores each SL change with its time and price today |
| 10 | S6, 1.3 | Open item: confirm that Sahicharts can open a chart with a trader's indicators, drawings and markers at a public link |
| 11 | S1, 1.3 | Open item: confirm that Kyro supports cards in a turn and opening a full screen from the chat |
| 12 | N1 | Open item: where the push is turned off in Sahi's notification settings |
| 13 | 10.7, 1.3 | Open item: compliance review of the card and the page. Left out of this pitch version on purpose; needed before any launch, since Sahi hosts the page |
| 14 | NFR-01, KY-S1 | Assumption: trades are ready by 3:45 pm; "Getting your charts ready" shows until then |
| 15 | NFR-02 | Assumption: charts render in under 1.5 s on a mid-range Android phone over 4G; S6 in under 3 s |
| 16 | NFR-03, B2 | Assumption: transcript within 3 s of stopping |
| 17 | NFR-04, 1.3, S6 | Assumption: links can't be guessed, and S6 is not indexed by search engines |
| 18 | NFR-04, B2, 10.9 | Assumption: audio is deleted once transcribed |
| 19 | NFR-05 | Assumption: S6 is in English |
| 20 | NFR-06, S2 | Assumption: WCAG 2.1 AA; at 200% text size the S2 charts shrink to no less than 200 pt, then the screen scrolls |
| 21 | 3, KY-S1 | Assumption: My Library is a second starter as well as an overflow item |
| 22 | S6 | Assumption: the address is sahi.com/s/{code} |
| 23 | 10.6 | Assumption: limits of 600 and 300 characters, 30 for a name or tag, 5 tags, 20 strokes, 60 s |
| 24 | S2, C8, 10.3 | Assumption: at 9:00 am S2 closes with a message and the trade becomes a draft, kept for 30 days from the trade; wording to confirm |
| 25 | S2 | Assumption: a chart state older than 60 s before the entry, or missing, opens with the latest saved indicators and a warning line |
| 26 | S1, S2, S4, S6, B2, B4, N2, N3 | Assumption: wording of the error, retry and offline messages |
| 27 | C1, C7 | Assumption: wording for one script and for a day with no closed trades |
| 28 | S4 | Assumption: a story counts as shared once its link is made, even if the trader closes the share sheet |
| 29 | S5 | Assumption: filters reset when the Library closes; card placeholders while it loads |
| 30 | B4 | Assumption: a drawing can't be changed after the story is finished |
| 31 | 10.4 | Assumption: fills of one order within the same minute count as one fill |
| 32 | 10.7 | Assumption: sharing again after Stop sharing brings the same link back |
| 33 | 11 | Assumption: Sahi support staff can't read private stories |
| 34 | 12 | Assumption: chart-state saving ships at least 2 weeks before the beta; links turn off within a minute |
| 35 | 7 | Assumption: the motion values in Section 7 were chosen for the prototype, since screenshots don't show how Sahi's own screens move. If the app already has its own, use those |

## 14. References
| Reference | Relates to |
|---|---|
| Grilling rounds 1 to 4 with Suhas, 20 to 21 Dec 2026 | Whole PRD |
| Choice of Playback over Chat and Storyboard, Suhas, 24 Dec 2026 | 1.4, S2 |
| `prototype/trade-stories/index.html`: working prototype of every surface | Whole PRD |
| Sahi app screenshot from Suhas, 26 Dec 2026: the Price Volume Breakout cards on the Stocks tab | S5 |
| Sahi app screenshot from Suhas, 26 Dec 2026: the "Price Volume Breakout detected" callout on the BSE chart | Note, S2, S6 |
| R1 `docs/img/trade-stories/ky-s1-kyro.jpg` | KY-S1 |
| R2 `docs/img/trade-stories/s1-c1-script-picker.jpg`, `s1-c5-c8-story-ready.jpg` | S1, C1, C5, C8 |
| R3 `docs/img/trade-stories/s2-edge-question.jpg`, `s2-fill-question.jpg`, `s2-finished.jpg` | S2 |
| R4 `docs/img/trade-stories/b8-story-in-words.jpg`, `s4-share-preview.jpg`, `s5-library.jpg`, `s6-story-page.jpg` | B8, S4, S5, S6 |
| R5 [Buffer: Do posts with links affect content performance on X?](https://buffer.com/resources/links-on-x/) | 1.3, S4 |
| R6 [Sahi: Charts](https://sahi.com/charts), Sahi's free charting site | S6 |
| R7 [SEBI circular, 29 Jan 2025, on association with people who make claims about returns](https://www.sebi.gov.in/legal/circulars/jan-2025/details-clarifications-on-provisions-related-to-association-of-persons-regulated-by-the-board-miis-and-their-agents-with-persons-engaged-in-prohibited-activities_91356.html) | FR-19, 10.7, row 16 of Section 13 |
| Sahi Replay (Mobile) PRD, `docs/sahi-replay-mobile-prd.md` | Kyro patterns, OS-S1 chart state |
| Sahi Payoff (Mobile) PRD and `prototype/payoff-mobile/`: the Option Scalper charts used here | Story charts |
| `prototype/payoff/data/`: real 1-minute Kite prices behind the prototype | Prototype |
