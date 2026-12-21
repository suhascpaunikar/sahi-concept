# Sahi Trade Stories (Mobile) PRD
*Full PRD: Trade Stories. After the close, a trader turns a closed options trade into a story: their edge at the entry and their reason at each add and exit, replayed on the exact charts they traded. They save the good and bad ones to a Library of references, and can share any of them as an image with a link to the interactive chart. Use this to design the screens in Figma, to build the prototype, and to pitch the concept to Sahi.*

**Product type:** Mobile app, AI feature, Chatbot, Website · **Depth:** Full PRD · **Version:** v1.0 · **Date:** 21 Dec 2026 · **Status:** Draft, stage 1 of 2 (sections 1 to 6)

**Owner:** Suhas · **Reviewers / sign-off:** Open item: Sahi product, design and engineering leads
> Scope note: Trade Stories (T-09) is a separate concept from Replay (T-08, `docs/sahi-replay-mobile-prd.md`). It keeps two ideas from Replay: the trade comes back on the exact charts the trader saw at the entry, and the rest of the trade stays hidden until the trader says why they entered. It drops Replay's judgement: Kyro gives no verdicts, asks no SL question and writes no daily summary. The trader tells the story; Kyro asks, listens, transcribes and draws the fills.
>
> Stage note: this draft holds sections 1 to 6 for review. Shared components, build sheets, supporting surfaces, business rules, roles, release plan, open items and references follow once the surface list is agreed.
>
> IDs: S for screens and pages, C for Kyro conversation turns, B for bottom sheets, M for modals, N for notifications. Existing surfaces keep a prefix: KY-S1 Kyro chat (owned by Kyro), OS-S1 Option Scalper split chart (owned by the Option Scalper), OR-S1 Closed trade detail (owned by Orders).

## 1. Overview
- **Problem / why:** Traders tell the stories of their trades today, but with no help from their broker:
  1. On X, traders post chart screenshots marked up by hand: entered here, added more here, exited here.
  2. To share a trade's story, a trader has to narrate it, or screenshot the chart and annotate where they bought, where they added and what their edge was.
  3. Traders want a collection of their good and bad trades to come back to, the way designers keep a library of references.

  Sahi already holds every fill with its time and price, and (a dependency shared with Replay) the state of the trader's charts at the moment of each order. Nothing turns that into a story.
- **Evidence:** observation of options traders' posts on X (insights 1 and 2) and Suhas's own need as a trader (insight 3). Open item: no trader research yet; the evidence plan is left out of this pitch version.
- **Concept:** After the close, the trader asks Kyro to summarise their trades. Kyro lists the scripts they traded in the last session, for example Nifty, Reliance and Bank Nifty. The trader picks Nifty, and Kyro opens their first Nifty trade on both Option Scalper charts exactly as they were at the entry, with their indicators and drawings, and everything after the entry hidden. Kyro asks what their edge was. The trader types, says or draws it: "a classic flag and pole, and the volume was good". Kyro then replays the trade from that point and pauses at each add and each exit ("You added 50% here. Why?") for an optional one-line reason, such as "the volume followed, so I added more". The finished story opens full screen, where the trader can drag across the chart to see their P&L at any minute. They can save it to their Library, wins and losses alike, and share it as an image with a link to the interactive chart on Sahicharts. A shared story never shows P&L, option prices or quantity.
- **Positioning:** for the trader, the story is already drawn: no screenshots and no annotating by hand. For Sahi, every shared story is a Sahi chart in someone's feed, with a link that opens Sahicharts.
- **Users / roles:** Trader: an Option Scalper user who tells, saves and shares stories. Viewer: anyone who opens a shared link; no Sahi account needed.
- **Main jobs:** Trader: tell a trade's story while it's fresh, keep the good and bad ones as references, share a trade without narrating it by hand. Viewer: see how the trade unfolded and explore the chart.
- **Entry points:** "Summarise my trades" starter in KY-S1 Kyro chat, or the same request typed to Kyro; N1 Stories ready push after the close; "Tell this trade's story" on OR-S1 Closed trade detail; Kyro overflow (⋮) › Library and the "My Library" starter; a shared link (viewers).
- **In scope:** script picker; the trade at the entry on both Option Scalper charts, exactly as the trader saw them; the edge question, answered by typing, voice or drawing; the replay with a pause at each fill; an optional takeaway; the story view with a P&L scrub; the Library (deliberate save, grid, filters, tags); share preview, image card and link; the shared story page on Sahicharts; edit, stop sharing and delete; the after-close push.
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
| Telling takes too long after a busy day | Stories started and not finished | Fill reasons and the takeaway are optional with a one-tap Continue; the edge can be skipped; the chat keeps the trader's place until 9:00 am the next trading day |
| Text the trader writes (edge, reasons, takeaway, display name) is public on a Sahi-hosted page | Abusive or misleading text under Sahi's name | Open item: report link and moderation on S6. The trader can stop sharing at any time |
| A link spreads further than the trader meant | Privacy | No account details on S6; no name unless the trader adds one; Stop sharing turns the link off; Assumption: links can't be guessed |
| Voice transcription mishears Hinglish or trading terms | Wrong edge text or tags | The transcript is posted as the trader's message and can be edited (B4) |
| Dependency: the Option Scalper saves both charts' state (timeframe, indicators and settings, drawings, visible range) with a timestamp at every change | The exact chart at the entry | Sahi engineering; same dependency as Replay |
| Dependency: every fill of an Option Scalper order is kept with its time, price and quantity, and the SL with each modification and its time | Markers, percentages, P&L scrub, SL on the story chart | Sahi engineering |
| Dependency: Sahicharts can open a story (a chart with the trader's indicators, drawings and markers) at a public link with no login | S6 | Sahi web team |
| Dependency: a short link and a link preview image for each shared story | S4, S6 | Sahi web team |
| Dependency: speech-to-text for Hindi, English and Hinglish | Voice answers | Sahi AI team; shared with Replay |
| Dependency: Kyro supports this conversation type with rich cards, a full-screen chart and voice input | S1 and every C turn | Kyro team |

## 2. Requirements
### 2.1 Functional
| ID | Requirement | Priority | Surfaces |
|---|---|---|---|
| FR-01 | The system saves the state of both Option Scalper charts (instrument, timeframe, indicators and settings, drawings, visible range) every time it changes, with a timestamp | Must | OS-S1 |
| FR-02 | The trader can ask Kyro to summarise their trades, from the starter or by typing, from 3:30 pm to 9:00 am the next trading day and all day on weekends and market holidays | Must | KY-S1, S1, C1 |
| FR-03 | The system lists the scripts traded in the last session, each with its number of closed round trips and the day's net P&L, visible only to the trader | Must | C1 |
| FR-04 | The trader can pick a script and Kyro opens its first round trip; the trader can skip a trade or jump to any trade of the script | Must | C1, C2, B1 |
| FR-05 | The trader can start a story from any eligible closed trade of the last 30 days in order history | Must | OR-S1, S1 |
| FR-06 | The system shows the trade on both Option Scalper charts exactly as they were at the first entry, with the trader's indicators and drawings, and nothing after the entry | Must | C2, S2 |
| FR-07 | The trader can give their edge by typing, by voice or by drawing on the chart, or skip it | Must | C2, S2, B2 |
| FR-08 | The system replays the trade from the entry and pauses at each add and each exit, showing each add or partial exit as a percentage of the position held just before it | Must | C3 |
| FR-09 | The trader can give an optional one-line reason at each pause | Must | C3 |
| FR-10 | The system suggests tags from the trader's edge, and the trader can edit, remove or add tags | Must | C2, B4 |
| FR-11 | The trader can add an optional takeaway at the end of the story | Must | C4 |
| FR-12 | The trader can open the finished story full screen with both charts, the fill markers, the SL with its moves, and their edge, reasons and takeaway as a timeline | Must | C5, S3 |
| FR-13 | The trader can drag across the story chart to see open P&L, booked P&L and position size at any minute, with the peak and the lowest open P&L marked | Must | S3 |
| FR-14 | The trader can save a story to the Library; saving is always the trader's choice, never automatic | Must | C5, S3, N2 |
| FR-15 | A told story that isn't saved stays on the trade in order history for 30 days | Should | OR-S1, S3 |
| FR-16 | The trader can browse the Library as a grid and filter it by script, tag, and won or lost, at any time, read-only during market hours | Must | S5, B6 |
| FR-17 | The trader can preview the share card and switch the drawing, the takeaway and a display name on or off before sharing | Must | S4 |
| FR-18 | The system shares an image card and a link: the image is attached to the post, the link goes in the post text, and the image also prints the short link | Must | S4 |
| FR-19 | The share card and the shared page never show ₹ P&L, option prices or quantity | Must | S4, S6 |
| FR-20 | Anyone with the link can open the story on Sahicharts without logging in and explore the underlying chart | Must | S6 |
| FR-21 | The trader can stop sharing or delete a story at any time, and the link then says the story is no longer shared | Must | S3, B5, M1, M2, S6 |
| FR-22 | The trader can edit their edge, reasons, takeaway and tags, and a shared link shows the latest version | Should | S3, B4, S6 |
| FR-23 | The system sends one N1 push after 3:30 pm on days with closed Option Scalper trades, never during market hours and never with P&L | Should | N1 |
| FR-24 | Kyro never says whether a trade, entry, add or exit was right or wrong | Must | C1 to C7 |
| FR-25 | Nothing can be told, edited or shared from 9:00 am to 3:30 pm on a trading day; a story in progress at 9:00 am is kept as a draft | Must | All |

### 2.2 Non-functional
| ID | Area | Requirement | Surfaces |
|---|---|---|---|
| NFR-01 | Timing | Assumption: the last session's trades are ready to tell by 3:45 pm | KY-S1, N1 |
| NFR-02 | Performance | Assumption: a trade card's charts render in under 1.5 seconds on a mid-range Android phone over 4G; S6 shows its chart in under 3 seconds on a phone over 4G | C2, S3, S6 |
| NFR-03 | Voice | Recording up to 60 seconds per answer; transcript shown within 3 seconds of stopping (Assumption) | B2 |
| NFR-04 | Privacy | Stories are private until shared. S6 shows no account details and no name unless the trader adds one. Assumption: links can't be guessed, S6 pages are not indexed by search engines, and audio is deleted once transcribed | All |
| NFR-05 | Localisation | Kyro replies in the language of the trader's answer: Hindi, English or Hinglish. App labels follow the app language. Assumption: S6 is in English | All |
| NFR-06 | Accessibility | Assumption: WCAG 2.1 AA, VoiceOver and TalkBack, text scaling to 200%, touch targets 44 pt (iOS) or 48 dp (Android). Every chart has a text equivalent that lists its markers. Voice and drawing are never the only way to answer | All |
| NFR-07 | Offline | The Library and saved stories are cached for reading; telling, editing and sharing need a connection | S3, S5, N3 |
| NFR-08 | AI disclosure | The existing "AI generated" label on every Kyro turn | C1 to C7 |

## 3. Navigation and Information Architecture
Trade Stories uses Kyro's navigation and the Orders area. It adds no tab.

| Nav item | Goes to | Visible to | Notes |
|---|---|---|---|
| "Summarise my trades" starter | S1 Stories chat, C1 | Traders with 1 or more closed Option Scalper trades in the last session | Shown 3:30 pm to 9:00 am the next trading day, and on weekends and holidays. The same request typed to Kyro works too |
| N1 Stories ready push | S1 Stories chat, C1 | Same | Deep link |
| "My Library" starter | S5 Library | Traders with 1 or more saved stories | Always, including market hours. Assumption: a second starter alongside the overflow item |
| Kyro overflow (⋮) › Library | S5 Library | All traders | Always, including market hours (read-only) |
| OR-S1 › Tell this trade's story | S1 Stories chat, C2 | Eligible closed trades of the last 30 days with no story yet | Enabled 3:30 pm to 9:00 am, weekends and holidays; disabled with "Available after 3:30 pm" otherwise |
| OR-S1 › View story | S3 Story | Trades with a told story | Always |
| Shared link | S6 Shared story page | Anyone | Web, no login |

## 4. User Flows
### Flow 1: Trade as usual (during market)
**Actor:** Trader · **Starts:** OS-S1 Option Scalper split chart · **Ends:** close at 3:30 pm
- Trader trades from OS-S1, adding indicators and drawings as usual.
- System saves each chart-state change, and each fill and SL change with its time.
- System shows nothing from Trade Stories during market hours except the read-only Library.

### Flow 2: Tell the day's stories from Kyro
**Actor:** Trader · **Starts:** N1 or KY-S1 · **Ends:** C6 Script done or S3 Story
- System gets the last session's closed round trips ready by 3:45 pm and sends N1 Stories ready.
- Trader taps N1, or opens Kyro and taps "Summarise my trades" in KY-S1, or types the request.
- System opens S1 Stories chat and posts C1 Script picker: one card per script with its round trips and the day's net P&L.
- Trader taps the Nifty card; system posts C2 Edge question with the first Nifty trade: both charts as they were at the entry, the rest hidden, "Trade 1 of 4" in the header.
- Trader gives the edge by typing, by holding the mic (B2 Voice Recorder) or by tapping Draw to open S2 Full-screen Chart; system posts the suggested tags under the answer.
- If the trader taps "No edge, skip", system carries on without an edge.
- System replays the trade from the entry and posts C3 Fill pause at each add and each exit, for example "You added 50% here at 10:24 am. Why?"
- Trader adds a one-line reason or taps Continue; system moves to the next fill.
- After the exit, system posts C4 Takeaway question; trader answers or taps Skip.
- System posts C5 Story ready with the story card and Open story, Save to Library and Share.
- Trader taps Save to Library; system shows N2 "Saved to Library" and the button reads "Saved".
- Trader taps Next trade; system posts C2 for the next untold Nifty trade.
- After the script's last trade, system posts C6 Script done with the scripts still untold.
- If the trader taps "Trade 1 of 4" in the chat header, system opens B1 Trade List to jump to any trade of the script.
- If the trader taps "Skip this trade" on C2, system moves to the next trade and leaves this one untold.
- If the trader leaves mid-way, system keeps their place until 9:00 am the next trading day.
- If it's between 9:00 am and 3:30 pm on a trading day, system posts C7 Nothing to tell with "Trade stories open after 3:30 pm" and Open Library.

### Flow 3: Tell one trade's story from order history
**Actor:** Trader · **Starts:** OR-S1 Closed trade detail · **Ends:** OR-S1 with View story
- Trader opens a closed Option Scalper trade in order history (OR-S1).
- Trader taps "Tell this trade's story"; system opens S1 Stories chat at C2 for that trade.
- The story runs as in Flow 2, from C2 to C5.
- Trader taps Done on C5; system returns to OR-S1, which now shows "View story".
- If it's between 9:00 am and 3:30 pm on a trading day, the action is disabled with "Available after 3:30 pm".

### Flow 4: Share a story
**Actor:** Trader · **Starts:** C5 Story ready or S3 Story · **Ends:** External: X composer (or any app)
- Trader taps Share on C5 or S3; system opens S4 Share Preview with the card.
- Trader switches the drawing, the takeaway or the display name on or off; system updates the card.
- Trader taps Share; system creates the link and opens the OS share sheet with the image attached and the link in the text.
- Trader picks X; External: X composer with the image and the link.
- When the share sheet closes, system returns to C5 or S3 and marks the story Shared.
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
**Actor:** Trader · **Starts:** KY-S1 · **Ends:** S3 Story
- Trader taps "My Library" in KY-S1 or opens ⋮ › Library; system opens S5 Library.
- Trader filters by script, by tag (B6 Tag Filter) or by won or lost; system updates the grid.
- Trader taps a card; system opens S3 Story.
- If it's market hours, S3 is read-only: Share and Edit text are disabled with "Available after 3:30 pm"; Stop sharing and Delete story still work.

### Flow 7: Edit, stop sharing or delete
**Actor:** Trader · **Starts:** S3 Story · **Ends:** S3, S5 or OR-S1
- Trader taps ⋮ on S3; system opens B5 Story Actions.
- Trader taps Edit text; system opens B4 Edit Story Text; on Save, system updates the story and its shared page and shows N2 "Story updated".
- Trader taps Stop sharing; system opens M1 Stop Sharing; on Stop sharing, system turns the link off and shows N2 "Sharing stopped".
- Trader taps Remove from Library; system removes the story from S5, keeps it on the trade for 30 days and shows N2 "Removed from Library".
- Trader taps Delete story; system opens M2 Delete Story; on Delete, system deletes the story, its drawing and its link, returns to S5 or OR-S1 and shows N2 "Story deleted".

### Flow 8: First voice answer
**Actor:** Trader · **Starts:** C2, C3 or C4 · **Ends:** the same turn with a voice answer
- Trader taps the mic for the first time; system opens B3 Microphone Permission.
- Trader taps Allow; External: OS permission prompt.
- If granted, system opens B2 Voice Recorder. If denied, system closes B3 and shows the inline hint "Mic is off. You can type or draw instead."

## 5. Surface List
| ID | Name | Type | Platform | Purpose | Release |
|---|---|---|---|---|---|
| KY-S1 | Kyro chat: empty state | Screen (existing, new starters) | iOS and Android | Start telling with "Summarise my trades"; open the Library | MVP |
| OS-S1 | Option Scalper split chart | Screen (existing, saves chart state) | iOS and Android | Where the trades and the chart state come from | MVP |
| OR-S1 | Closed trade detail | Screen (existing, new action) | iOS and Android | Tell or view one trade's story. Assumption: Sahi's closed-trade or order detail screen; exact screen an Open item | MVP |
| S1 | Stories chat | Screen (Kyro conversation) | iOS and Android | Tell stories as a chat with Kyro | MVP |
| C1 | Script picker | Bot turn with cards | iOS and Android | Pick a script from the last session | MVP |
| C2 | Edge question | Bot turn with trade card | iOS and Android | Ask for the edge at the first entry, the rest hidden | MVP |
| C3 | Fill pause | Bot turn with trade card | iOS and Android | Pause at an add or exit for an optional reason | MVP |
| C4 | Takeaway question | Bot turn | iOS and Android | Ask for an optional takeaway | MVP |
| C5 | Story ready | Bot turn with story card | iOS and Android | Open, save or share the story; go to the next trade | MVP |
| C6 | Script done | Bot turn with cards | iOS and Android | Offer the scripts still untold | MVP |
| C7 | Nothing to tell | Bot turn | iOS and Android | Explain market hours or no closed trades; offer the Library | MVP |
| S2 | Full-screen Chart | Screen (modal presentation) | iOS and Android | Draw the edge with the pencil, or look closely | MVP |
| S3 | Story | Screen (pushed) | iOS and Android | The finished story: charts, timeline, P&L scrub, save, share, edit | MVP |
| S4 | Share Preview | Screen (modal presentation) | iOS and Android | Preview the card, choose what shows, share | MVP |
| S5 | Library | Screen (pushed) | iOS and Android | Saved stories as a grid of references | MVP |
| S6 | Shared story page | Page template | Web, responsive (Sahicharts) | Let anyone explore a shared story. Example URLs (Assumption): sahi.com/s/7kq2xw, sahi.com/s/p4m9td | MVP |
| B1 | Trade List | Bottom sheet | iOS and Android | Jump to any trade of the script | MVP |
| B2 | Voice Recorder | Bottom sheet | iOS and Android | Record a voice answer | MVP |
| B3 | Microphone Permission | Bottom sheet - primer | iOS and Android | Explain the mic before the OS prompt | MVP |
| B4 | Edit Story Text | Bottom sheet - form | iOS and Android | Edit the edge, the reasons, the takeaway and the tags | MVP |
| B5 | Story Actions | Bottom sheet - action sheet | iOS and Android | Edit text, copy link, stop sharing, remove from Library, delete | MVP |
| B6 | Tag Filter | Bottom sheet - multi-select | iOS and Android | Filter the Library by tags | MVP |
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
| OR-S1 | Tell this trade's story | S1, C2 | Enabled 3:30 pm to 9:00 am, weekends and holidays |
| OR-S1 | View story | S3 | Story told |
| C1 | Script card tap | S1, C2 | First untold trade of that script |
| S1 | Tap "Trade {n} of {total}" in the header | B1 | During a script |
| B1 | Trade row tap | S1, C2 | That trade |
| C2 | Send a typed, voice or drawn edge | S1, C3 | Suggested tags posted under the answer first |
| C2 | No edge, skip | S1, C3 | |
| C2 | Skip this trade | S1, next C2, or C6 after the last trade | Trade left untold |
| C2 | Draw, or tap the trade card | S2 | |
| C2, C3, C4 | Tap or hold the mic | B2, or B3 the first time | |
| C2 | Edit on the tags line | B4 | |
| S2 | Send drawing | S1, C3 | Drawing attached to the edge |
| S2 | Close | S1 | Drawing kept as a draft |
| B2 | Send | S1 | Transcript posted as the trader's message |
| B3 | Allow | External: OS permission prompt, then B2 | |
| B3 | Not now | S1 | Inline hint shown |
| C3 | Send a reason, or Continue | S1, next C3, or C4 after the exit | |
| C4 | Send or Skip | S1, C5 | |
| C5 | Open story | S3 | |
| C5 | Save to Library | Stays on S1, N2 | Button reads "Saved" |
| C5 | Share | S4 | |
| C5 | Next trade | S1, C2 | Next untold trade of the script |
| C5 | Done | OR-S1 | Story started from OR-S1 |
| System | C5 posted for the script's last trade | S1, C6 | |
| C6 | Script card tap | S1, C2 | |
| C6 | Open Library | S5 | |
| C6 | Done | KY-S1 | |
| C7 | Open Library | S5 | |
| S3 | Save to Library | Stays on S3, N2 | Not saved yet; closed window |
| S3 | Share | S4 | Closed window |
| S3 | ⋮ | B5 | |
| S3 | Back | S1, S5 or OR-S1 | Where the story was opened from |
| S4 | Share | External: OS share sheet, then C5 or S3 | Link created; story marked Shared |
| S4 | Copy link | Stays on S4, N2 | |
| S4 | Close | C5 or S3 | |
| B5 | Edit text | B4 | Closed window |
| B5 | Copy link | S3, N2 | Story shared |
| B5 | Stop sharing | M1 | Story shared |
| B5 | Remove from Library | S3, N2 | Story saved |
| B5 | Delete story | M2 | |
| B4 | Save | S3 or S1, N2 | Back where it was opened |
| M1 | Stop sharing | S3, N2 | Link turned off |
| M1 | Cancel | S3 | |
| M2 | Delete | S5 or OR-S1, N2 | Where the story was opened from |
| M2 | Cancel | S3 | |
| S5 | Card tap | S3 | |
| S5 | Tags filter | B6 | |
| B6 | Apply | S5 | Grid filtered |
| External: post on X | Link tap, or the short link on the image | S6 | |
| S6 | Explore on Sahicharts | External: Sahicharts with that instrument | |
| S6 | Get Sahi | External: Sahi sign-up or app store | |
| System | No connection | N3 on S1, S3 or S5 | |

```mermaid
flowchart LR
    N1[N1 Stories ready] --> S1
    KY[KY-S1 Kyro chat] --> S1[S1 Stories chat]
    OR[OR-S1 Closed trade detail] --> S1
    S1 --> C1[C1 Script picker] --> C2[C2 Edge question]
    C2 --> S2[S2 Full-screen Chart] --> C3
    C2 --> B2[B2 Voice Recorder] --> C3
    C2 --> C3[C3 Fill pause]
    C3 --> C3
    C3 --> C4[C4 Takeaway question] --> C5[C5 Story ready]
    C5 --> C2
    C5 --> C6[C6 Script done] --> C2
    C5 --> S3[S3 Story]
    C5 --> S4[S4 Share Preview]
    S3 --> S4
    S4 --> X[External: X post] --> S6[S6 Shared story page]
    KY --> S5[S5 Library] --> S3
    OR --> S3
    S3 --> B5[B5 Story Actions]
    B5 --> M1[M1 Stop Sharing]
    B5 --> M2[M2 Delete Story]
    B5 --> B4[B4 Edit Story Text]
```
