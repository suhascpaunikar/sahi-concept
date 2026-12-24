# Sahi Trade Stories (Mobile) PRD
*Full PRD: Trade Stories. After the close, a trader turns a closed options trade into a story: their edge at the entry and their reason at each add and exit, replayed on the exact charts they traded. They save the good and bad ones to a Library of references, and can share any of them as an image with a link to the interactive chart. Use this to design the screens in Figma, to build the prototype, and to pitch the concept to Sahi.*

**Product type:** Mobile app, AI feature, Chatbot, Website · **Depth:** Full PRD · **Version:** v1.1 · **Date:** 24 Dec 2026 · **Status:** Draft, stage 1 of 2 (sections 1 to 6)

**Owner:** Suhas · **Reviewers / sign-off:** Open item: Sahi product, design and engineering leads
> Scope note: Trade Stories (T-09) is a separate concept from Replay (T-08, `docs/sahi-replay-mobile-prd.md`). It keeps two ideas from Replay: the trade comes back on the exact charts the trader saw at the entry, and the rest of the trade stays hidden until the trader says why they entered. It drops Replay's judgement: Kyro gives no verdicts, asks no SL question and writes no daily summary. The trader tells the story; Kyro asks, listens, transcribes and draws the fills.
>
> Stage note: this draft holds sections 1 to 6 for review. Shared components, build sheets, supporting surfaces, business rules, roles, release plan, open items and references follow once the surface list is agreed.
>
> v1.1: a story is now told and opened on one screen, S2 Playback (decision in 1.4). C2 Edge question, C3 Fill pause, C4 Takeaway question and S3 Story are retired and their IDs are not reused; C8, B7 and B8 are new.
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
| Telling takes too long after a busy day | Stories started and not finished | Fill reasons and the takeaway are optional, with one tap to play on; the edge can be skipped; Kyro keeps the trader's place until 9:00 am the next trading day |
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
- **Values:** 95 ms of playback for each market minute between two fills, never under 700 ms or over 2.8 s; a finished story plays from start to end in 1.4 to 5.6 s; a new question fades in over 220 ms and rises 8 px, `cubic-bezier(0.19, 1, 0.22, 1)`; the timeline snaps to a fill within 7 px and gives a haptic tick.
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
- Trader taps the Nifty card; system opens S2 Playback with the first Nifty trade: both charts as they were at the entry, the timeline locked with "The rest stays hidden until you answer", and "Trade 1 of 5" in the header.
- S2 asks "What was your edge here?" The trader types, taps the mic (B2 Voice Recorder), or taps Draw it and circles what they saw on either chart. If they tap No edge, system carries on without one.
- Trader taps play; the trade plays forward from the entry and stops at each add and each exit, for example "Added 50%. What made you add?"
- Trader adds a few words or leaves the field empty, and taps play; system plays on to the next fill. Between two fills, the last words show as a caption.
- At any point the trader can drag the timeline back to an earlier stop and change what they wrote. The line can't go past what they've been through.
- After the exit, S2 asks "Anything you want to remember from this one?"; trader answers or leaves it empty, and taps Finish.
- The same screen becomes the finished story: the P&L after charges, the words at that moment, Save to Library, Share, and "Next, 10:20 am".
- Trader drags the line to see their P&L at any minute, or taps the words to open B8 Story in Words.
- Trader taps Save to Library; system shows N2 "Saved to Library" and the button reads "Saved".
- Trader taps Next; system opens S2 for the next untold trade, in the order of the day.
- If the trader taps "Trade 1 of 5", system opens B1 Trade List to jump to any trade. A trade left half told keeps its answers.
- If the trader taps ⋮ › Skip this trade (B7), system moves to the next trade and leaves this one untold.
- When the trader closes S2, Kyro posts C5 Story ready for each story finished since they left the chat. If a trade is half told, Kyro posts C8 Trade paused with Continue, Skip this trade and Back to scripts.
- After the script's last trade, system posts C6 Script done with the scripts still untold.
- System keeps a half-told trade until 9:00 am the next trading day.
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
- Trader taps Edit text; system opens B4 Edit Story Text; on Save, system updates the story and its shared page and shows N2 "Story updated".
- Trader taps Stop sharing; system opens M1 Stop Sharing; on Stop sharing, system turns the link off and shows N2 "Sharing stopped".
- Trader taps Remove from Library; system removes the story from S5, keeps it on the trade for 30 days and shows N2 "Removed from Library".
- Trader taps Delete story; system opens M2 Delete Story; on Delete, system deletes the story, its drawing and its link, returns to where the story was opened from and shows N2 "Story deleted".

### Flow 8: First voice answer
**Actor:** Trader · **Starts:** any question on S2 · **Ends:** the same question with the transcript in its field
- Trader taps the mic for the first time; system opens B3 Microphone Permission.
- Trader taps Allow; External: OS permission prompt.
- If granted, system opens B2 Voice Recorder. If denied, system closes B3 and the trader types or draws instead; the next tap on the mic explains how to turn it on

## 5. Surface List
| ID | Name | Type | Platform | Purpose | Release |
|---|---|---|---|---|---|
| KY-S1 | Kyro chat: empty state | Screen (existing, new starters) | iOS and Android | Start telling with "Summarise my trades"; open the Library | MVP |
| OS-S1 | Option Scalper split chart | Screen (existing, saves chart state) | iOS and Android | Where the trades and the chart state come from | MVP |
| OR-S1 | Closed trade detail | Screen (existing, new action) | iOS and Android | Tell or view one trade's story. Assumption: Sahi's closed-trade or order detail screen; exact screen an Open item | MVP |
| S1 | Stories chat | Screen (Kyro conversation) | iOS and Android | Pick a script, see finished stories, carry on with a paused trade | MVP |
| C1 | Script picker | Bot turn with cards | iOS and Android | Pick a script from the last session | MVP |
| C5 | Story ready | Bot turn with story card | iOS and Android | Open, save or share the story; go to the next trade | MVP |
| C6 | Script done | Bot turn with cards | iOS and Android | Offer the scripts still untold | MVP |
| C7 | Nothing to tell | Bot turn | iOS and Android | Explain market hours or no closed trades; offer the Library | MVP |
| C8 | Trade paused | Bot turn | iOS and Android | Offer to carry on with a trade left half told | MVP |
| S2 | Playback | Screen (modal presentation; pushed when opened from the Library, a story card or OR-S1) | iOS and Android | Tell a trade's story, then open it later: charts, timeline, P&L scrub, save, share. States: edge question, drawing, playing, fill question, takeaway question, finished, read-only in market hours | MVP |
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
| S2, finished | Drag the line, hold the chart, or play | Stays on S2 | P&L and lots held at that minute, with the words given there |
| S2, finished | Tap the words | B8 | |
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
```
