# F&O Problem Bank

*Research for a Sahi pitch · first pass 12 Oct 2026 · third pass 7 Nov 2026 · fourth pass, on discipline, 22 Nov 2026 · fifth pass 5 Dec 2026*

Problems and feature requests that Indian F&O and intraday traders raised on broker forums, X and app reviews. Each one is checked against what Sahi ships today, so you can skip what's already solved and pick a gap worth designing for.

Markdown export of the live page (https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc), which adds filters, search, stars and a CSV export. Problem IDs below link to each problem's entry in this file.

## At a glance

- **186** problems
- **160** not fully solved on Sahi
- **53** with nothing on Sahi yet
- **12** added in the fifth pass
- **44** updated in the fifth pass
- **566** source threads and posts

### Where Sahi stands on these problems

| Status | Problems | Meaning |
| --- | ---: | --- |
| Not on Sahi | 53 | Nothing in Sahi's docs covers it |
| Check in app | 51 | Docs are silent; test it live |
| Partly on Sahi | 56 | Some of it ships; a gap remains |
| Solved on Sahi | 26 | Already shipped on Sahi |

## Contents

- [What the fifth pass found](#what-the-fifth-pass-found)
- [Earlier findings](#earlier-findings)
- [Top picks](#top-picks)
- [Every problem, by opportunity score](#every-problem-by-opportunity-score)
- [Problems by theme](#problems-by-theme)
  - [Exits & stops](#exits--stops)
  - [Order entry & safety](#order-entry--safety)
  - [Option chart & strikes](#option-chart--strikes)
  - [Risk & discipline](#risk--discipline)
  - [Positions & P&L](#positions--pl)
  - [Costs & margin](#costs--margin)
  - [Alerts](#alerts)
  - [Option chain & data](#option-chain--data)
  - [Multi-leg & selling](#multi-leg--selling)
  - [Expiry day](#expiry-day)
  - [Practice](#practice)
  - [Reflection & AI](#reflection--ai)
  - [Workflow](#workflow)
  - [Context & news](#context--news)
- [How to read a row](#how-to-read-a-row)
- [Opportunity score](#opportunity-score)
- [Method and limits](#method-and-limits)

## What the fifth pass found

*5 Dec 2026: Sahi's November releases, the 7 Dec closing auction, and a broad forum sweep.*

### Sahi closed five rows in four weeks

Since the fourth pass, Sahi shipped stops on the index (26 Nov), alerts on 133 indicators, depth from the order panel and a ₹5 lakh instant withdrawal (13 Nov), and drawing templates (27 Nov). P001, a top pick, is solved. Strategy Chart and the Expiry Calendar take P048 and P126 part of the way, and the Trade API moves P140 to Partly.

Related problems: [P001](#P001), [P089](#P089), [P119](#P119), [P163](#P163), [P054](#P054), [P048](#P048), [P126](#P126), [P140](#P140)

Source: [Sahi product updates](https://www.sahi.com/products/updates)

### Monday's close breaks the new index stop for 15 minutes

From 7 Dec the index doesn't move from 3:30 pm until its stocks' auction ends, while index options trade till 3:45 pm. Sahi's own CAS page says so. A stop or alert on the index can't fire in that window, and futures orders outside a 3% band are rejected or cancelled. Showing the indicative index and the band would turn a surprise into a known rule.

Related problems: [P175](#P175), [P176](#P176), [P154](#P154), [P155](#P155), [P001](#P001)

Sources: [Sahi: CAS 2.0 closing times](https://www.sahi.com/products/updates/cas-2-0-new-market-closing-times-for-f-and-o-from-7-december-2026) · [TradingQnA: the closing bell has changed](https://tradingqna.com/t/the-closing-bell-has-changed/196706)

### Some safety nets depend on the phone staying on

Scalper trigger entries are cancelled if the app closes or the signal drops, by Sahi's own FAQ, while the new index stops run on the server. When a broker's app goes down, traders want a way out on separate systems; Zerodha built a WhatsApp exit after outages in 2026.

Related problems: [P177](#P177), [P178](#P178), [P003](#P003), [P121](#P121)

Sources: [Sahi FAQ: trigger entry orders](https://www.sahi.com/faq/options-scalper/trigger-entry-orders-sahi-scalper) · [Zerodha: emergency exit via WhatsApp](https://tradingqna.com/t/emergency-exit-via-whatsapp-during-platform-outages-beta/185288)

### Exchange rules surface only as rejections

Stock options blocked in expiry week, delta-based ban rules, price-band cancellations labelled 'circuit limits', dividend adjustments that move strikes overnight, and freeze limits that changed three times since October. Each is documented somewhere, but the trader meets it at the order button.

Related problems: [P179](#P179), [P180](#P180), [P034](#P034), [P184](#P184), [P156](#P156)

Sources: [TradingQnA: F&O ban, delta rules](https://tradingqna.com/t/f-o-ban-period-the-new-delta-based-rules-you-need-to-know/189251) · [TradingQnA: LPP issues](https://tradingqna.com/t/limit-price-protection-issues/180461)

### Competitors moved on review and money tools

Upstox launched Trading Insights, with P&L by days to expiry and moneyness, and a position P&L graph. Dhan shows the new average before Add More and added conditional baskets. FYERS lets collateral fund option buying. Zerodha gives a quarterly tax P&L, which matters before the 15 Dec advance-tax date.

Related problems: [P111](#P111), [P142](#P142), [P169](#P169), [P130](#P130), [P152](#P152), [P182](#P182)

Sources: [Upstox Trading Insights](https://upstox.com/trading-insights) · [Zerodha: tax reports FY2025-26](https://tradingqna.com/t/tax-reports-to-simplify-filing-your-taxes-fy2025-26/196386)

### Kyro can't see the live trade

Kyro speaks ten languages, sets alerts and reads closed trades, but its FAQ says it can't read open positions, orders, funds or live P&L. Kite's MCP connector reads positions and margins. An assistant that knows the open risk is the gap between explaining the past and helping in the moment.

Related problems: [P183](#P183), [P113](#P113), [P114](#P114)

Source: [Sahi FAQ: what Kyro knows about my account](https://www.sahi.com/faq/kyro/what-does-kyro-know-about-my-account)

## Earlier findings

### Findings from the fourth pass, on discipline (22 Nov 2026)

#### The score grades seven habits, but only P&L is enforced

Sahi's Discipline Score grades seven habits each month, from cutting losses early to keeping size steady. During the session only P&L Protect and the Kill Switch act, and Kyro's Take a Break and Order Count signals advise. Size, stops, averaging down and charges are graded a month later and checked nowhere in the moment.

Related problems: [P171](#P171), [P149](#P149), [P169](#P169), [P081](#P081), [P064](#P064)

Source: [Sahi FAQ: what the score measures](https://www.sahi.com/faq/discipline-score/what-does-the-score-measure)

#### Traders want limits they can't talk themselves out of

On Zerodha, Dhan and FYERS forums the ask is the same: set the loss limit and trade count before the open, and make them hard to loosen. Sahi's P&L Protect can be re-applied until 3:15 pm after it trips, daily limits reset every morning, and a long break from F&O takes forms elsewhere. Some traders hand their login to a family member instead.

Related problems: [P165](#P165), [P166](#P166), [P168](#P168), [P167](#P167)

Sources: [FYERS: limits not editable mid-session](https://fyers.in/community/product-feedbacks/post/control-emotion-building-habits-uOPedoGUUd92Uc0) · [TradingQnA: the urge to take one more trade](https://tradingqna.com/t/how-do-you-control-the-urge-to-take-one-more-trade-after-a-loss/194317)

#### After a loss, a pause beats a warning

Traders who say they beat revenge trading describe a fixed 15 to 20 minute no-re-entry rule after a loss, and one question before each entry: is this my setup, or am I trying to recover? Futures traders with morning losses were about 16% more likely to take above-average afternoon risk (Coval and Shumway, 2005).

Related problems: [P065](#P065), [P170](#P170), [P064](#P064)

Sources: [TradingQnA: the urge to take one more trade](https://tradingqna.com/t/how-do-you-control-the-urge-to-take-one-more-trade-after-a-loss/194317) · [CFA digest of Coval and Shumway](https://rpc.cfainstitute.org/research/cfa-digest/2005/11/do-behavioral-biases-affect-prices-digest-summary)

#### The score needs a trade-level story

The score grades process, not profit, so it can fall in a winning month; Sahi's FAQ answers that question. It needs 25 trades a month and lives in the P&L Calendar. Showing which trades moved each habit, and giving newer traders feedback sooner, would turn a monthly grade into something to act on.

Related problems: [P173](#P173), [P174](#P174), [P111](#P111)

Source: [Sahi FAQ: Discipline Score](https://www.sahi.com/faq/discipline-score)

#### Guardrails that nag get switched off

Dhan started its over-trading alert at 15 trades so it wouldn't fire too often; users asked for 2 or 3. Its loss alerts sat on the orders page, so traders missed them. Traders also ask to hide rupee P&L, as Zerodha's Privacy Mode does. Limits the trader sets, shown where they're looking, avoid both failures.

Related problems: [P027](#P027), [P090](#P090), [P072](#P072)

Sources: [Dhan: Trader's Controls thread](https://madefortrade.in/t/now-live-now-trade-better-on-dhan-with-traders-controls/3167) · [Zerodha: Privacy Mode](https://zerodha.com/z-connect/business-updates/introducing-privacy-mode-on-kite)

### Findings from the third pass (7 Nov 2026)

#### The closing bell moves on 7 Dec

From 7 Dec 2026, F&O trades until 3:45 pm, but expiring index contracts stop at 3:30 pm, and expiry settles on the 3:00 to 3:30 pm VWAP, which exchanges must publish live. It's the second timing change since August. NSE also raised Nifty's freeze limit on 5 Oct and cut it back on 2 Nov, and revised stock lot sizes from 28 Oct. Each change moves square-off times, slice counts and settlement risk. Show the rule on the contract.

Related problems: [P154](#P154), [P155](#P155), [P156](#P156), [P087](#P087), [P030](#P030)

Sources: [SEBI circular via TaxGuru](https://taxguru.in/?p=1091029) · [NSE freeze limits from 2 Nov](https://tradingqna.com/t/nse-again-revises-index-f-o-quantity-freeze-limits-from-november-2-2026/199206)

#### Rivals are catching up on chart trading

Kite's app added trade from chart and spot-plus-option charts in Aug 2026, and FYERS's mobile scalper shows margin on its Buy and Sell buttons. Traders still asked Zerodha (3 Nov) and Dhan (6 Nov) for stop and target lines tied to the position, and a FYERS user named Sahi as the benchmark. Sahi's lead is real but narrowing.

Related problems: [P016](#P016), [P023](#P023), [P024](#P024), [P084](#P084)

Sources: [Kite: trade from chart on the app](https://tradingqna.com/t/trade-from-chart-tfc-is-now-available-on-the-kite-app/196845) · [FYERS mobile scalper](https://fyers.in/community/blogs-gdppin8d/post/scalper-execute-trades-at-the-speed-of-your-analysis-ZPJhVXmrwwOSdOg)

#### Mobile speed now means fewer sheets

New mobile complaints are about getting around the chart, not order speed: changing a strike or lot size through a sheet, switching timeframes to see the bigger trend, no option chain from the full chart, levels that won't land on an exact price, and landscape that won't stay. Sahi already pins favourite drawing tools to a floating toolbar (Mar 2026) and saves indicator templates (Jan 2026).

Related problems: [P157](#P157), [P159](#P159), [P162](#P162), [P160](#P160), [P161](#P161), [P136](#P136)

Source: [Sahi: favourite drawing tools](https://www.sahi.com/blogs/what-s-new-on-sahi-research-notifications-favourite-tools-and-faster-order-entry)

#### Commodities bring a new expiry risk

Sahi added MCX commodities on 24 Aug 2026, including crude and gold options. Commodity options settle into futures, so an in-the-money option can need ₹2 lakh or more of margin overnight, and the night session's hours shift twice a year (to 11:55 pm from 2 Nov). Sahi's docs don't cover either yet.

Related problems: [P158](#P158), [P154](#P154)

Source: [FYERS on commodity option devolvement](https://fyers.in/community/blogs-gdppin8d/post/expiry-day-trading-in-crude-nat-gas-options-what-s-changing-PzUcGiv0JQ6f5KU)

#### Sahi closed gaps the bank had open

Since the last pass, Execution Marks put each fill on the chart, Select Positions to Exit closes a chosen set with their combined P&L, and Stock Scalper swipes between stocks. The bank had also missed indicator templates (Jan 2026). AI Market Trends adds one more AI surface, which strengthens the case for one place to ask.

Related problems: [P164](#P164), [P105](#P105), [P153](#P153), [P136](#P136), [P114](#P114)

Source: [Sahi: AI Market Trends and Execution Marks](https://www.sahi.com/blogs/ai-market-trends-and-execution-marks)

### Findings from the second pass (12 Oct 2026)

#### Sahi's moat is visible from outside

Dhan users are asking for what Sahi already ships: index and option charts side by side, and the rupee P&L on stop and target lines. Two Dhan forum posts in Sep 2026 say traders are moving to Lemon and Sahi for simpler mobile apps. A Sahi reviewer's one ask: don't add clutter. New features should fit the one-screen model, not crowd it.

Related problems: [P017](#P017), [P024](#P024), [P045](#P045)

Sources: [Dhan forum, 11 Sep](https://madefortrade.in/t/urgent-request-mobile-trading-experience-order-management-improvements/93822) · [Dhan forum, 30 Sep](https://madefortrade.in/t/urgent-request-for-mobile-platform-improvement-client-retention-concern/94422)

#### Trust is the next gap for scalpers

Sahi users report stops filling 30 to 100 rupees past the trigger or staying pending, and a web chart that froze while the app kept moving. Sahi's docs cover none of these: a stale-data signal, an order timeline, slippage per fill. One small trust layer (live or stale badge, order timeline, slippage readout) answers all three.

Related problems: [P006](#P006), [P121](#P121), [P122](#P122), [P141](#P141)

#### Sahi solved more than its screens explain

Stops are GTT orders held off the exchange until triggered, they cancel when you exit, Exit All clears linked orders first, and the Kill Switch can't be undone. Traders elsewhere still worry about stop hunting and leftover orders. Most of this lives in FAQs. One line of copy where the stop is set is a cheap win.

Related problems: [P147](#P147), [P008](#P008), [P011](#P011), [P066](#P066)

#### Discipline tools stop at P&L

P&L Protect and the Kill Switch limit money lost. Traders also ask to cap position size and trade count, lock trading outside chosen hours, and pause after a single stop-out. A related complaint: P&L exits that fire on a brief spike.

Related problems: [P149](#P149), [P064](#P064), [P065](#P065), [P005](#P005)

#### Option sellers get less than scalpers

Most seller problems are undocumented on Sahi: live payoff and net Greeks for open legs, all-or-none multi-leg entry, one-step rolls, hedge picking, and margin shocks on expiry day or from a risk square-off. Dhan's Position Analyzer (May 2026) and FYERS's option chain with drag-to-roll (Jul 2026) already cover some of this.

Related problems: [P129](#P129), [P130](#P130), [P131](#P131), [P132](#P132), [P125](#P125), [P123](#P123)

#### TradingView's delay is an opening

TradingView's free NSE data turned 15 minutes delayed around 19 Sep 2026, and FYERS posted a pitch for its own charts on 19 Sep; commenters asked for script alerts and screeners. Sahi has native charts and custom scripts, but its FAQ says scripts can't alert, define strategies or backtest.

Related problems: [P139](#P139), [P089](#P089), [P088](#P088)

#### Rules change faster than apps explain them

Lot sizes changed in Jan 2026, the F&O pre-open began on 8 Dec 2025, STT rose on 1 Apr 2026, and short options carry extra margin on expiry day. Weekly expiries stay for now: SEBI's chair said in Oct 2025 they can't just be shut down. Square-off times differ too: Sahi's FAQs say 3:15 and 3:20 pm for Scalper, and Zerodha moved F&O MIS to 3:26 pm. Show the rule where the order is placed.

Related problems: [P030](#P030), [P150](#P150), [P081](#P081), [P125](#P125), [P126](#P126), [P087](#P087)

Source: [SEBI chair on weekly expiries (Oct 2025)](https://ianslive.in/cannot-just-shut-down-weekly-fo-expiries-tuhin-kanta-pandey--20251031130253)

#### AI is moving outside the app

FYERS connected accounts to Claude and Cursor through MCP (Nov 2025; it can't place trades) and runs a custom GPT. Kyro lives inside Sahi and is in beta. Kyro's stronger pitch is explaining the moments traders can't: why a stop slipped, why a limit didn't fill, what a rule change does to an open position.

Related problems: [P112](#P112), [P113](#P113), [P114](#P114), [P128](#P128), [P141](#P141)

Source: [FYERS MCP announcement](https://fyers.in/community/blogs-gdppin8d/post/fyers-mcp-connect-your-fyers-account-to-ai-IV8VJyqacssD65J)

## Top picks

The 20 problems shortlisted as the strongest gaps to design for, by opportunity score.

| Score | ID | Problem | Theme | Impact | Sahi today |
| ---: | --- | --- | --- | --- | --- |
| 8.0 | [P121](#P121) | Frozen or delayed data looks live | Workflow | High | Not on Sahi |
| 8.0 | [P155](#P155) | Traders can't see where expiry settlement is heading | Expiry day | High | Not on Sahi |
| 8.0 | [P080](#P080) | Premium doesn't move with the index, and nobody explains why | Positions & P&L | High | Not on Sahi |
| 8.0 | [P178](#P178) | No backup way to exit when the app is down | Exits & stops | High | Not on Sahi |
| 8.0 | [P005](#P005) | Stops can't wait for a candle close | Exits & stops | High | Not on Sahi |
| 8.0 | [P026](#P026) | Accidental orders on mobile | Order entry & safety | High | Not on Sahi |
| 8.0 | [P031](#P031) | No risk-based position sizing | Order entry & safety | High | Not on Sahi |
| 8.0 | [P175](#P175) | The index freezes in the closing auction while its options keep trading | Expiry day | High | Not on Sahi |
| 8.0 | [P041](#P041) | The option chart drifts away from ATM | Option chart & strikes | High | Not on Sahi |
| 7.5 | [P122](#P122) | Order status is a black box when the app lags | Order entry & safety | High | Check in app |
| 7.5 | [P009](#P009) | Exiting in parts can flip you into a short | Exits & stops | High | Check in app |
| 7.0 | [P064](#P064) | No cap on the number of trades per day | Risk & discipline | High | Partly on Sahi |
| 7.0 | [P065](#P065) | Revenge trading after a morning loss | Risk & discipline | High | Partly on Sahi |
| 7.0 | [P069](#P069) | No P&L exit per strategy | Risk & discipline | High | Partly on Sahi |
| 7.0 | [P125](#P125) | Expiry-day margin jumps without warning | Expiry day | High | Partly on Sahi |
| 7.0 | [P129](#P129) | Open positions have no live payoff or net Greeks | Multi-leg & selling | High | Partly on Sahi |
| 7.0 | [P165](#P165) | A tripped loss limit can be re-armed the same day | Risk & discipline | High | Partly on Sahi |
| 7.0 | [P081](#P081) | Charges eat scalper profits, unseen at trade time | Costs & margin | High | Partly on Sahi |
| 7.0 | [P012](#P012) | Only one target, so traders can't scale out | Exits & stops | Medium | Not on Sahi |
| 6.0 | [P171](#P171) | Stops get widened or removed with no friction | Exits & stops | High | Partly on Sahi |

## Every problem, by opportunity score

★ marks a top pick. *New* and *Updated* refer to the fifth pass (5 Dec 2026).

| Score | ID | Problem | Theme | Impact | Sahi today | Sources |
| ---: | --- | --- | --- | --- | --- | ---: |
| 8.0 | [P121](#P121) | Frozen or delayed data looks live ★ *Updated* | Workflow | High | Not on Sahi | 9 |
| 8.0 | [P155](#P155) | Traders can't see where expiry settlement is heading ★ *Updated* | Expiry day | High | Not on Sahi | 7 |
| 8.0 | [P003](#P003) | Option entries can't wait for an index breakout *Updated* | Exits & stops | High | Not on Sahi | 6 |
| 8.0 | [P080](#P080) | Premium doesn't move with the index, and nobody explains why ★ *Updated* | Positions & P&L | High | Not on Sahi | 5 |
| 8.0 | [P088](#P088) | Alerts can't place the order | Alerts | High | Not on Sahi | 5 |
| 8.0 | [P123](#P123) | Margin calls arrive by SMS and email, not on the trading screen *Updated* | Costs & margin | High | Not on Sahi | 5 |
| 8.0 | [P178](#P178) | No backup way to exit when the app is down ★ *New* | Exits & stops | High | Not on Sahi | 5 |
| 8.0 | [P005](#P005) | Stops can't wait for a candle close ★ *Updated* | Exits & stops | High | Not on Sahi | 4 |
| 8.0 | [P026](#P026) | Accidental orders on mobile ★ | Order entry & safety | High | Not on Sahi | 4 |
| 8.0 | [P031](#P031) | No risk-based position sizing ★ | Order entry & safety | High | Not on Sahi | 4 |
| 8.0 | [P175](#P175) | The index freezes in the closing auction while its options keep trading ★ *New* | Expiry day | High | Not on Sahi | 4 |
| 8.0 | [P041](#P041) | The option chart drifts away from ATM ★ | Option chart & strikes | High | Not on Sahi | 3 |
| 8.0 | [P168](#P168) | A long break from F&O takes paperwork, and undoing it takes a tap | Risk & discipline | High | Not on Sahi | 3 |
| 8.0 | [P169](#P169) | Averaging into a losing option isn't flagged *Updated* | Risk & discipline | High | Not on Sahi | 3 |
| 7.5 | [P130](#P130) | Multi-leg orders fill one leg and miss the other *Updated* | Multi-leg & selling | High | Check in app | 7 |
| 7.5 | [P122](#P122) | Order status is a black box when the app lags ★ | Order entry & safety | High | Check in app | 6 |
| 7.5 | [P009](#P009) | Exiting in parts can flip you into a short ★ | Exits & stops | High | Check in app | 3 |
| 7.5 | [P071](#P071) | Hedge margin benefit depends on which leg goes first | Risk & discipline | High | Check in app | 3 |
| 7.5 | [P117](#P117) | Settings reset and the terminal reloads mid-trade | Workflow | High | Check in app | 3 |
| 7.0 | [P006](#P006) | Stop-limit orders skip past the trigger in fast moves *Updated* | Exits & stops | High | Partly on Sahi | 14 |
| 7.0 | [P064](#P064) | No cap on the number of trades per day ★ | Risk & discipline | High | Partly on Sahi | 7 |
| 7.0 | [P065](#P065) | Revenge trading after a morning loss ★ | Risk & discipline | High | Partly on Sahi | 7 |
| 7.0 | [P158](#P158) | Commodity options turn into futures at expiry *Updated* | Expiry day | High | Partly on Sahi | 7 |
| 7.0 | [P069](#P069) | No P&L exit per strategy ★ | Risk & discipline | High | Partly on Sahi | 6 |
| 7.0 | [P109](#P109) | No paper trading for derivatives on live data *Updated* | Practice | High | Partly on Sahi | 6 |
| 7.0 | [P125](#P125) | Expiry-day margin jumps without warning ★ *Updated* | Expiry day | High | Partly on Sahi | 6 |
| 7.0 | [P154](#P154) | Close times now differ by contract, and move again on 7 Dec *Updated* | Expiry day | High | Partly on Sahi | 6 |
| 7.0 | [P033](#P033) | Market orders in thin strikes fill at absurd prices | Order entry & safety | High | Partly on Sahi | 5 |
| 7.0 | [P101](#P101) | Buyers overpay for premium before events *Updated* | Option chain & data | High | Partly on Sahi | 5 |
| 7.0 | [P129](#P129) | Open positions have no live payoff or net Greeks ★ | Multi-leg & selling | High | Partly on Sahi | 5 |
| 7.0 | [P149](#P149) | Self-limits stop at P&L: no size cap or trading window | Risk & discipline | High | Partly on Sahi | 5 |
| 7.0 | [P165](#P165) | A tripped loss limit can be re-armed the same day ★ *Updated* | Risk & discipline | High | Partly on Sahi | 5 |
| 7.0 | [P002](#P002) | No way to see the premium at an index level before setting a stop | Exits & stops | High | Partly on Sahi | 4 |
| 7.0 | [P004](#P004) | Premium stops get hit by noise while the index barely moves *Updated* | Exits & stops | High | Partly on Sahi | 3 |
| 7.0 | [P011](#P011) | Exits get blocked by margin or balance errors | Exits & stops | High | Partly on Sahi | 3 |
| 7.0 | [P081](#P081) | Charges eat scalper profits, unseen at trade time ★ | Costs & margin | High | Partly on Sahi | 3 |
| 7.0 | [P106](#P106) | No stop on combined premium | Multi-leg & selling | High | Not on Sahi | 2 |
| 7.0 | [P172](#P172) | Expiry-day lottery buys have no brake | Expiry day | High | Not on Sahi | 2 |
| 7.0 | [P012](#P012) | Only one target, so traders can't scale out ★ | Exits & stops | Medium | Not on Sahi | 7 |
| 7.0 | [P049](#P049) | No IV chart or IV rank *Updated* | Option chart & strikes | Medium | Not on Sahi | 7 |
| 7.0 | [P152](#P152) | Pledged collateral can't fund option buying *Updated* | Costs & margin | Medium | Not on Sahi | 6 |
| 7.0 | [P051](#P051) | No price-ladder (DOM) trading | Option chart & strikes | Medium | Not on Sahi | 5 |
| 7.0 | [P127](#P127) | P&L marks illiquid options at a stale last trade | Positions & P&L | Medium | Not on Sahi | 5 |
| 7.0 | [P131](#P131) | Rolling to the next expiry takes two separate orders | Multi-leg & selling | Medium | Not on Sahi | 5 |
| 7.0 | [P133](#P133) | Strikes can't be picked by premium or delta | Order entry & safety | Medium | Not on Sahi | 5 |
| 7.0 | [P141](#P141) | Slippage is never measured | Reflection & AI | Medium | Not on Sahi | 5 |
| 7.0 | [P142](#P142) | No intraday P&L curve *Updated* | Positions & P&L | Medium | Not on Sahi | 5 |
| 7.0 | [P182](#P182) | Advance tax on F&O profit is left to the trader *New* | Costs & margin | Medium | Not on Sahi | 5 |
| 7.0 | [P184](#P184) | Corporate actions change the contract under an open position *New* | Positions & P&L | Medium | Not on Sahi | 5 |
| 7.0 | [P025](#P025) | No keyboard shortcuts for buy, sell, exit and timeframes | Order entry & safety | Medium | Not on Sahi | 4 |
| 7.0 | [P072](#P072) | The day's P&L is always on screen | Risk & discipline | Medium | Not on Sahi | 4 |
| 7.0 | [P110](#P110) | No market replay to practise intraday *Updated* | Practice | Medium | Not on Sahi | 4 |
| 7.0 | [P124](#P124) | Margin shortfall penalties show up a day later *Updated* | Costs & margin | Medium | Not on Sahi | 4 |
| 7.0 | [P128](#P128) | Unfilled limit orders aren't explained | Order entry & safety | Medium | Not on Sahi | 4 |
| 7.0 | [P134](#P134) | Time decay is invisible until it's lost | Option chart & strikes | Medium | Not on Sahi | 4 |
| 7.0 | [P170](#P170) | Nothing asks "is this my setup?" before an entry | Risk & discipline | Medium | Not on Sahi | 4 |
| 7.0 | [P180](#P180) | F&O ban rules changed, and a hedge can now trip a penalty *New* | Order entry & safety | Medium | Not on Sahi | 4 |
| 7.0 | [P185](#P185) | An overnight stop can't stop a gap *New* | Multi-leg & selling | Medium | Not on Sahi | 4 |
| 7.0 | [P027](#P027) | Safety nudges interrupt scalpers at the worst moment | Order entry & safety | Medium | Not on Sahi | 3 |
| 7.0 | [P036](#P036) | A plan drawn on the chart can't become an order | Order entry & safety | Medium | Not on Sahi | 3 |
| 7.0 | [P046](#P046) | Levels drawn on option charts vanish when the contract changes | Option chart & strikes | Medium | Not on Sahi | 3 |
| 7.0 | [P047](#P047) | Expired option charts disappear | Option chart & strikes | Medium | Not on Sahi | 3 |
| 7.0 | [P096](#P096) | Greeks differ across platforms *Updated* | Option chain & data | Medium | Not on Sahi | 3 |
| 6.5 | [P148](#P148) | Fills, stops and rejections all sound the same | Alerts | Medium | Check in app | 7 |
| 6.5 | [P034](#P034) | Rejection messages are cryptic *Updated* | Order entry & safety | Medium | Check in app | 6 |
| 6.5 | [P144](#P144) | Sessions drop mid-day and logins slow the open | Workflow | Medium | Check in app | 6 |
| 6.5 | [P156](#P156) | Sliced orders pay brokerage per slice, and freeze limits keep moving *Updated* | Costs & margin | Medium | Check in app | 6 |
| 6.5 | [P055](#P055) | Charts and drawings don't sync across devices *Updated* | Option chart & strikes | Medium | Check in app | 5 |
| 6.5 | [P087](#P087) | Forgetting to exit costs an auto square-off fee and a bad fill *Updated* | Costs & margin | Medium | Check in app | 5 |
| 6.5 | [P159](#P159) | Indicators can't use a higher timeframe than the chart | Option chart & strikes | Medium | Check in app | 5 |
| 6.5 | [P079](#P079) | Realised and unrealised P&L are blended *Updated* | Positions & P&L | Medium | Check in app | 4 |
| 6.5 | [P022](#P022) | No 'cancel all pending orders' button | Exits & stops | Medium | Check in app | 3 |
| 6.5 | [P035](#P035) | Blocked strikes show up only after the order fails | Order entry & safety | Medium | Check in app | 3 |
| 6.5 | [P090](#P090) | Alerts are too quiet or too short to notice | Alerts | Medium | Check in app | 3 |
| 6.5 | [P093](#P093) | Order execution notifications are unreliable *Updated* | Alerts | Medium | Check in app | 3 |
| 6.5 | [P108](#P108) | Platforms slow down on expiry days *Updated* | Expiry day | Medium | Check in app | 3 |
| 6.5 | [P132](#P132) | Sellers can't see which hedge cuts margin most | Multi-leg & selling | Medium | Check in app | 3 |
| 6.5 | [P157](#P157) | Changing strike or lots on the mobile scalper takes a sheet and a confirm | Option chart & strikes | Medium | Check in app | 3 |
| 6.0 | [P001](#P001) | Stops can't trigger on the index level *Updated* | Exits & stops | High | Solved on Sahi | 7 |
| 6.0 | [P062](#P062) | No automatic daily max-loss stop *Updated* | Risk & discipline | High | Solved on Sahi | 6 |
| 6.0 | [P073](#P073) | An averaged price hides the current trade's P&L | Positions & P&L | High | Solved on Sahi | 5 |
| 6.0 | [P008](#P008) | A stop or target is left behind after a manual exit | Exits & stops | High | Solved on Sahi | 3 |
| 6.0 | [P023](#P023) | Placing an order takes too many steps for scalping | Order entry & safety | High | Solved on Sahi | 3 |
| 6.0 | [P010](#P010) | A rejected stop leaves the position naked *Updated* | Exits & stops | High | Partly on Sahi | 2 |
| 6.0 | [P171](#P171) | Stops get widened or removed with no friction ★ | Exits & stops | High | Partly on Sahi | 2 |
| 6.0 | [P107](#P107) | What happens to ITM options at expiry is unclear *Updated* | Expiry day | Medium | Partly on Sahi | 10 |
| 6.0 | [P086](#P086) | Unclear when margin and profits are usable again | Costs & margin | Medium | Partly on Sahi | 9 |
| 6.0 | [P126](#P126) | Expiry dates aren't obvious where you trade *Updated* | Expiry day | Medium | Partly on Sahi | 9 |
| 6.0 | [P048](#P048) | No combined premium (straddle) chart *Updated* | Option chart & strikes | Medium | Partly on Sahi | 7 |
| 6.0 | [P139](#P139) | Your own script can't alert or be tested | Alerts | Medium | Partly on Sahi | 7 |
| 6.0 | [P135](#P135) | OI change isn't on the chart | Option chain & data | Medium | Partly on Sahi | 6 |
| 6.0 | [P140](#P140) | No API or webhook to automate a setup *Updated* | Workflow | Medium | Partly on Sahi | 5 |
| 6.0 | [P181](#P181) | No live scanner for OI build-up across F&O contracts *New* | Option chain & data | Medium | Partly on Sahi | 5 |
| 6.0 | [P029](#P029) | Quantity shown in units, not lots | Order entry & safety | Medium | Partly on Sahi | 4 |
| 6.0 | [P068](#P068) | A loss alert without a forced exit | Risk & discipline | Medium | Partly on Sahi | 4 |
| 6.0 | [P084](#P084) | Margin and charges are missing from the order window | Costs & margin | Medium | Partly on Sahi | 4 |
| 6.0 | [P094](#P094) | No alerts on OI changes | Alerts | Medium | Partly on Sahi | 4 |
| 6.0 | [P120](#P120) | Events and news sit outside the trading view *Updated* | Context & news | Medium | Partly on Sahi | 4 |
| 6.0 | [P147](#P147) | Traders fear their stops are visible and get hunted | Exits & stops | Medium | Partly on Sahi | 4 |
| 6.0 | [P186](#P186) | Trades come from tips no one can check *New* | Context & news | Medium | Partly on Sahi | 4 |
| 6.0 | [P050](#P050) | Scalpers want tick charts | Option chart & strikes | Medium | Partly on Sahi | 3 |
| 6.0 | [P111](#P111) | Journals get asked for, then go unused *Updated* | Reflection & AI | Medium | Partly on Sahi | 3 |
| 6.0 | [P136](#P136) | Indicator settings reset when you switch charts | Option chart & strikes | Medium | Partly on Sahi | 3 |
| 6.0 | [P179](#P179) | Stock options get blocked near expiry, and traders find out at order time *New* | Expiry day | Medium | Partly on Sahi | 3 |
| 6.0 | [P013](#P013) | No time-based exit | Exits & stops | Medium | Not on Sahi | 2 |
| 6.0 | [P014](#P014) | Reversing a position takes several steps *Updated* | Exits & stops | Medium | Not on Sahi | 2 |
| 6.0 | [P082](#P082) | Breakeven isn't shown before entry | Costs & margin | Medium | Not on Sahi | 2 |
| 6.0 | [P097](#P097) | OI looks live but updates in intervals | Option chain & data | Medium | Not on Sahi | 2 |
| 6.0 | [P166](#P166) | Daily limits reset every morning, with no weekly or monthly cap | Risk & discipline | Medium | Not on Sahi | 2 |
| 6.0 | [P167](#P167) | Limits are easy to undo when no one else is in the loop | Risk & discipline | Medium | Not on Sahi | 2 |
| 6.0 | [P030](#P030) | Lot-size changes catch traders off guard | Order entry & safety | Low | Not on Sahi | 3 |
| 6.0 | [P137](#P137) | No chart screenshot or share | Workflow | Low | Not on Sahi | 3 |
| 5.5 | [P070](#P070) | Exits close legs in an unsafe order | Risk & discipline | High | Check in app | 1 |
| 5.5 | [P020](#P020) | Moving stops on large positions is slow | Exits & stops | Medium | Check in app | 2 |
| 5.5 | [P091](#P091) | Product notifications interrupt trading | Alerts | Medium | Check in app | 2 |
| 5.5 | [P151](#P151) | No 'max lots I can afford' button | Order entry & safety | Medium | Check in app | 2 |
| 5.5 | [P161](#P161) | Landscape mode snaps back to portrait *Updated* | Workflow | Low | Check in app | 6 |
| 5.5 | [P146](#P146) | F&O turnover and tax reports confuse traders | Costs & margin | Low | Check in app | 5 |
| 5.5 | [P143](#P143) | Charts can't link across monitors | Workflow | Low | Check in app | 4 |
| 5.5 | [P145](#P145) | Watchlists lose expired contracts | Workflow | Low | Check in app | 4 |
| 5.5 | [P150](#P150) | Pre-open order rules are confusing | Order entry & safety | Low | Check in app | 4 |
| 5.5 | [P160](#P160) | Levels can't be placed at an exact price on touch | Option chart & strikes | Low | Check in app | 3 |
| 5.0 | [P024](#P024) | No dedicated scalping screen | Order entry & safety | High | Solved on Sahi | 2 |
| 5.0 | [P016](#P016) | Stops and targets have to be typed | Exits & stops | Medium | Solved on Sahi | 7 |
| 5.0 | [P095](#P095) | The option chain lacks IV, PCR, bid/ask and breakeven | Option chain & data | Medium | Solved on Sahi | 5 |
| 5.0 | [P015](#P015) | Trailing stops start from entry, not from a profit level | Exits & stops | Medium | Solved on Sahi | 4 |
| 5.0 | [P089](#P089) | Only price alerts, not indicator alerts *Updated* | Alerts | Medium | Solved on Sahi | 4 |
| 5.0 | [P032](#P032) | Orders above the freeze quantity get rejected | Order entry & safety | Medium | Solved on Sahi | 3 |
| 5.0 | [P058](#P058) | The option chain sits outside the trading screen | Option chart & strikes | Medium | Solved on Sahi | 3 |
| 5.0 | [P059](#P059) | Index charts show no volume | Option chart & strikes | Medium | Solved on Sahi | 3 |
| 5.0 | [P103](#P103) | Strategy tools live in third-party apps | Multi-leg & selling | Medium | Solved on Sahi | 3 |
| 5.0 | [P105](#P105) | Closing all legs together isn't simple | Multi-leg & selling | Medium | Solved on Sahi | 3 |
| 5.0 | [P037](#P037) | The order panel doesn't follow the active chart | Order entry & safety | Medium | Partly on Sahi | 2 |
| 5.0 | [P078](#P078) | Positions can't be grouped by strategy | Positions & P&L | Medium | Partly on Sahi | 2 |
| 5.0 | [P102](#P102) | Picking a strike is guesswork | Option chain & data | Medium | Partly on Sahi | 2 |
| 5.0 | [P104](#P104) | Adjusting a live strategy is manual | Multi-leg & selling | Medium | Partly on Sahi | 2 |
| 5.0 | [P176](#P176) | Futures orders get rejected or cancelled in the last 15 minutes *New* | Order entry & safety | Medium | Partly on Sahi | 2 |
| 5.0 | [P177](#P177) | Scalper trigger entries die when the app closes *New* | Order entry & safety | Medium | Partly on Sahi | 2 |
| 5.0 | [P183](#P183) | Kyro can't see what the trader holds right now *New* | Reflection & AI | Medium | Partly on Sahi | 2 |
| 5.0 | [P053](#P053) | Price-axis scaling is hard during live market | Option chart & strikes | Medium | Not on Sahi | 1 |
| 5.0 | [P076](#P076) | Mark-to-market swings confuse option sellers | Positions & P&L | Medium | Not on Sahi | 1 |
| 5.0 | [P085](#P085) | Margin changes with direction and other positions, unexplained | Costs & margin | Medium | Not on Sahi | 1 |
| 5.0 | [P056](#P056) | No countdown to candle close | Option chart & strikes | Low | Partly on Sahi | 4 |
| 5.0 | [P052](#P052) | No order flow or footprint charts | Option chart & strikes | Low | Not on Sahi | 2 |
| 4.5 | [P007](#P007) | Fills land below the price the trader thinks they set | Exits & stops | Medium | Check in app | 1 |
| 4.5 | [P021](#P021) | Order rate limits stall mass exits | Exits & stops | Medium | Check in app | 1 |
| 4.5 | [P112](#P112) | AI-built indicators can be silently wrong | Reflection & AI | Medium | Check in app | 1 |
| 4.5 | [P113](#P113) | AI answers in fast markets need proof | Reflection & AI | Medium | Check in app | 1 |
| 4.5 | [P116](#P116) | Pending orders don't show LTP or distance | Workflow | Medium | Check in app | 1 |
| 4.5 | [P138](#P138) | Alerts fire once, then have to be recreated | Alerts | Medium | Check in app | 1 |
| 4.5 | [P074](#P074) | P&L shown only in rupees, not points | Positions & P&L | Low | Check in app | 2 |
| 4.5 | [P162](#P162) | The full-screen chart has no way into the option chain | Option chain & data | Low | Check in app | 2 |
| 4.0 | [P060](#P060) | Indicators missing from the scalper view | Option chart & strikes | Medium | Solved on Sahi | 2 |
| 4.0 | [P063](#P063) | No profit lock on the day's P&L | Risk & discipline | Medium | Solved on Sahi | 2 |
| 4.0 | [P077](#P077) | P&L disappears when traders leave the screen | Positions & P&L | Medium | Solved on Sahi | 2 |
| 4.0 | [P028](#P028) | Wrong product type by mistake | Order entry & safety | Medium | Partly on Sahi | 1 |
| 4.0 | [P043](#P043) | Switching symbols doesn't update spot, CE and PE together | Option chart & strikes | Medium | Partly on Sahi | 1 |
| 4.0 | [P044](#P044) | Option positions don't show on a stock's chart | Option chart & strikes | Medium | Partly on Sahi | 1 |
| 4.0 | [P017](#P017) | Stop and target lines hide the rupee outcome | Exits & stops | Low | Solved on Sahi | 5 |
| 4.0 | [P163](#P163) | Withdrawals take a day *Updated* | Costs & margin | Low | Solved on Sahi | 3 |
| 4.0 | [P164](#P164) | Fills aren't marked on the chart | Positions & P&L | Low | Solved on Sahi | 3 |
| 4.0 | [P057](#P057) | Corporate events are missing from charts | Option chart & strikes | Low | Partly on Sahi | 2 |
| 4.0 | [P098](#P098) | No cumulative OI change across strikes | Option chain & data | Low | Partly on Sahi | 2 |
| 4.0 | [P153](#P153) | Switching to the next symbol takes too many taps | Workflow | Low | Partly on Sahi | 2 |
| 3.5 | [P040](#P040) | It's easy to lose track of 1-Tap mode | Order entry & safety | Medium | Check in app | 0 |
| 3.5 | [P061](#P061) | OI band percentages aren't labelled | Option chart & strikes | Medium | Check in app | 0 |
| 3.5 | [P114](#P114) | AI is spread across several surfaces | Reflection & AI | Medium | Check in app | 0 |
| 3.5 | [P018](#P018) | Old stop and target lines stay on the chart | Exits & stops | Low | Check in app | 1 |
| 3.5 | [P038](#P038) | Order popups stay open after a quick order | Order entry & safety | Low | Check in app | 1 |
| 3.5 | [P039](#P039) | Only one login at a time across web and app | Order entry & safety | Low | Check in app | 1 |
| 3.5 | [P042](#P042) | CE/PE choice resets when switching index | Option chart & strikes | Low | Check in app | 1 |
| 3.5 | [P075](#P075) | Positions lack the day's change | Positions & P&L | Low | Check in app | 1 |
| 3.5 | [P092](#P092) | Alerts can't be set from the chart on mobile | Alerts | Low | Check in app | 1 |
| 3.5 | [P099](#P099) | Option chain settings aren't remembered | Option chain & data | Low | Check in app | 1 |
| 3.5 | [P100](#P100) | Strikes are hard to navigate in the chain | Option chain & data | Low | Check in app | 1 |
| 3.5 | [P115](#P115) | Option names get cut off in the watchlist | Workflow | Low | Check in app | 1 |
| 3.5 | [P118](#P118) | Wasted screen space on mobile | Workflow | Low | Check in app | 1 |
| 3.0 | [P019](#P019) | Chart exits only fire as market orders | Exits & stops | Medium | Solved on Sahi | 1 |
| 3.0 | [P066](#P066) | Kill switches can be undone in the heat of the moment | Risk & discipline | Medium | Solved on Sahi | 1 |
| 3.0 | [P173](#P173) | The Discipline Score can fall in a winning month, with no trade-level reason | Reflection & AI | Medium | Partly on Sahi | 0 |
| 3.0 | [P174](#P174) | Traders with fewer than 25 trades a month get no Discipline Score | Reflection & AI | Medium | Partly on Sahi | 0 |
| 3.0 | [P067](#P067) | Kill switch can't target options alone | Risk & discipline | Low | Partly on Sahi | 1 |
| 3.0 | [P083](#P083) | The brokerage calculator lives outside the app | Costs & margin | Low | Partly on Sahi | 1 |
| 2.0 | [P045](#P045) | Index and option charts run on different timeframes | Option chart & strikes | Medium | Solved on Sahi | 0 |
| 2.0 | [P054](#P054) | Drawing tool settings aren't saved *Updated* | Option chart & strikes | Low | Solved on Sahi | 1 |
| 2.0 | [P119](#P119) | Market depth isn't reachable from the orders page *Updated* | Workflow | Low | Solved on Sahi | 1 |

## Problems by theme

Within each theme, problems are sorted by opportunity score.

### Exits & stops

25 problems, 19 not fully solved on Sahi.

<a id="P003"></a>

#### P003 · Option entries can't wait for an index breakout

**Updated** in the fifth pass · Not on Sahi · High impact · 6 sources · score 8.0 of 8

'Buy the put if Nifty breaks 22,300' needs an alert on the index plus a fast manual order on the option.

- **This pass:** Fifth pass: still open. The 26 Nov release exits on an index level but doesn't enter on one. Scalper's trigger entries watch the option chart and are cancelled if the app closes (P177). Upstox users ask for alert-triggered orders.
- **Traders ask for:** A conditional option order triggered by the index.
- **Sahi today:** **Not on Sahi.** SL/TP on the underlying (26 Nov 2026) covers exits only. Scalper trigger entries run only while the app is open and connected. ([Sahi source](https://www.sahi.com/faq/options-scalper/trigger-entry-orders-sahi-scalper))
- **Elsewhere:** Upstox OTO; a user asked to drag OTO levels on the index chart
- **When · who:** Entry · Scalper · Exits & stops
- **Evidence:**
  - TradingQnA (Zerodha): [Trigger order in options for underlying index price](https://tradingqna.com/t/can-we-set-trigger-order-in-options-for-underlying-index-price/149325)
  - TradingQnA (Zerodha): [Buy a derivative once the underlying crosses a price](https://tradingqna.com/t/do-we-have-a-system-whereby-we-can-buy-a-derivative-once-the-underlying-crosses-the-desired-price/677)
  - TradingQnA (Zerodha): [Options order placement based on underlying](https://tradingqna.com/t/options-order-placement-based-on-underlying-stock-index/70180)
  - TradingQnA (Zerodha): [Sync options buying with underlying spot](https://tradingqna.com/t/sync-options-buying-with-underlying-spot/55064)
  - Upstox Community: [One Triggers Other (OTO) launch thread](https://community.upstox.com/t/new-feature-alert-automate-your-moves-with-one-triggers-other-oto/13764)
  - Upstox Community: [Need ATO (alert trigger order) feature in Upstox](https://community.upstox.com/t/need-ato-alert-trigger-order-feature-in-upstox/14855)
  - Sahi docs: [Sahi FAQ: trigger entry orders in Scalper](https://www.sahi.com/faq/options-scalper/trigger-entry-orders-sahi-scalper)

<a id="P178"></a>

#### P178 · No backup way to exit when the app is down

**Top pick** · **New** in the fifth pass · Not on Sahi · High impact · 5 sources · score 8.0 of 8

When a broker's app or site fails mid-session, traders with open options have no way out. Zerodha users saw positions show zero on 3 Feb 2026, and Groww stood up an emergency portal during a Cloudflare outage. Zerodha's answer is a WhatsApp exit on separate systems.

- **Traders ask for:** A tested fallback on separate infrastructure that can show positions and square them off, with its link and number visible before it's needed.
- **Sahi today:** **Not on Sahi.** Not documented. Kyro's FAQ says it can't confirm outages and points to Help & Support. ([Sahi source](https://www.sahi.com/faq/kyro/i-have-a-problem-with-my-account-or-an-order))
- **Elsewhere:** Zerodha's WhatsApp emergency exit (beta): market exits and cancels on separate systems
- **When · who:** In trade · All F&O · Exits & stops
- **Evidence:**
  - TradingQnA (Zerodha): [Emergency exit via WhatsApp during platform outages (beta)](https://tradingqna.com/t/emergency-exit-via-whatsapp-during-platform-outages-beta/185288)
  - Article: [Zerodha users flag trading glitches, 3 Feb 2026 (Storyboard18)](https://www.storyboard18.com/how-it-works/zerodha-users-flag-trading-glitches-as-markets-surge-on-india-us-trade-deal-88715.htm)
  - Article: [Groww outage and its emergency portal (Multibagg)](https://www.multibagg.ai/market-pulse/articles/groww-outage-withdrawals-expiry-days-cmt35llbv4exh0zqlc3o6r4l9)
  - FYERS Community: [FYERS app and web not working](https://fyers.in/community/questions-5gz5j8db/post/fyers-app-and-web-not-working-2FK9uygJelCqS8w)
  - FYERS Community: [Why didn't the exit position button work today?](https://fyers.in/community/traders-lounge-tit5ic7t/post/why-exit-position-button-did-not-work-today-hSch3rWLzsk4dnm)

<a id="P005"></a>

#### P005 · Stops can't wait for a candle close

**Top pick** · **Updated** in the fifth pass · Not on Sahi · High impact · 4 sources · score 8.0 of 8

Traders want exits that trigger on a 5 or 15-minute close, not on a wick or a spike at the open.

- **This pass:** Fifth pass: Kyro can now set candle-close and indicator alerts, but stops still trigger on the first touch.
- **Traders ask for:** Candle-close conditions for stops and P&L exits.
- **Sahi today:** **Not on Sahi.** Kyro sets candle-close and indicator alerts; alerts on 133 indicators shipped 13 Nov. Stops can't wait for a candle close. ([Sahi source](https://www.sahi.com/blogs/scalper-2-0-the-original-remastered-for-serious-traders))
- **When · who:** In trade · Scalper · Exits & stops
- **Evidence:**
  - TradingQnA (Zerodha): [Smart exit on combined P&L (reply asks for candle-close trigger)](https://tradingqna.com/t/feature-request-smart-exit-based-on-combined-position-p-l/182267)
  - TradingQnA (Zerodha): [Trailing stop at last candle high/low](https://tradingqna.com/t/how-can-we-put-automatic-trailing-stop-loss-of-last-candle-high-low-in-streak/84172)
  - TradingQnA (Zerodha): [Exit 2 candles after the trade candle](https://tradingqna.com/t/exit-2-candles-after-the-trade-candle/139751)
  - X (via Grok): [Dhan user: P&L auto-exit should wait to confirm the level holds](https://x.com/CRMVFX/status/2105162845281456177)
  - Sahi docs: [Sahi FAQ: what can Kyro set up for me?](https://www.sahi.com/faq/kyro/what-can-kyro-set-up-for-me-on-sahi)

<a id="P009"></a>

#### P009 · Exiting in parts can flip you into a short

**Top pick** · Check in app · High impact · 3 sources · score 7.5 of 8

Selling a long option in tranches, or retrying a failed exit, can over-sell and open a naked short without margin.

- **Third pass:** New evidence: a position closed on web still showed on mobile, and closing it again opened a new trade.
- **Traders ask for:** Cap exits at the open quantity, with an explicit switch to allow shorting.
- **Sahi today:** **Check in app.** Not documented for Sahi's 1-tap exit.
- **Elsewhere:** Upstox scalper widget has an option-selling safety switch
- **When · who:** Exit · Scalper · Exits & stops
- **Evidence:**
  - Upstox Community: [Scalper widget adds a safety switch against accidental shorts](https://community.upstox.com/t/mighty-mini-introducing-the-scalper-widget-on-tv-charts/10345)
  - FYERS Community: [On-chart exit error left the trader short Bank Nifty](https://fyers.in/community/t/few-suggestions-regarding-this-web-platform/11142)
  - MadeForTrade (Dhan): [A web exit didn't sync to the app, so 'Close' placed a fresh order (Jun 2026)](https://madefortrade.in/t/serious-sync-issue-between-dhan-web-mobile-app-resulted-in-duplicate-order-loss-client-id-1101097599/90889)

<a id="P006"></a>

#### P006 · Stop-limit orders skip past the trigger in fast moves

**Updated** in the fifth pass · Partly on Sahi · High impact · 14 sources · score 7.0 of 8

Options can't use SL-M, so stop-limit orders can jump the trigger in rallies, and traders guess what gap to keep between trigger and limit.

- **This pass:** Fifth pass: more evidence on why stops don't fill. Option stops must be limit orders, and the exchange's price band can cancel one at trigger time. A Sahi user reports stops not triggering and Scalper freezing in October.
- **Third pass:** New evidence: a Dhan trader's stop failed again on 19 Oct 2026.
- **Traders ask for:** Stops that reliably fill without hand-tuning the trigger-limit gap.
- **Sahi today:** **Partly on Sahi.** Sahi adds a price-protection buffer to triggers and lets SL/TP run as market or limit. Sahi users on X and the App Store still report stops filling 30 to 100 rupees past the trigger or staying pending. ([Sahi source](https://faq.sahi.com/support/solutions/articles/1060000149409-how-are-orders-and-positions-managed-in-sahi-scalper-))
- **When · who:** Exit · All F&O · Exits & stops
- **Origin:** Reported by a Sahi user
- **Evidence:**
  - TradingQnA (Zerodha): [SL for Bank Nifty options (SL jumping)](https://tradingqna.com/t/sl-for-bnf-options/134104)
  - TradingQnA (Zerodha): [My stop loss orders are not getting executed](https://tradingqna.com/t/my-stop-loss-sell-orders-are-not-getting-executed/2651)
  - TradingQnA (Zerodha): [No greater-than trigger in stop loss orders](https://tradingqna.com/t/why-there-is-no-greater-than-or-less-than-trigger-in-stoploss-order/1243)
  - TradingQnA (Zerodha): [Stop loss not executed as placed](https://tradingqna.com/t/why-my-stop-loss-not-executed-as-place/56914)
  - TradingQnA (Zerodha): [Stoploss didn't work today](https://tradingqna.com/t/stoploss-didnt-worked-today/54038)
  - X (via Grok): [Sahi user: price drops 30 to 100 below the set stop-loss](https://x.com/Kalmundkar33/status/2104602464234439115)
  - X (via Grok): [Sahi user: stop-loss slippage, follow-up](https://x.com/Kalmundkar33/status/2104438071421010085)
  - App Store: Sahi review: [App Store: stop-loss stayed pending when price hit the trigger](https://apps.apple.com/in/app/sahi/id6474591146?see-all=reviews&platform=iphone)
  - MadeForTrade (Dhan): [Modify a stop-loss limit order to sell at market](https://madefortrade.in/t/able-to-modify-stop-loss-limit-order-to-selling-at-market-price/17156)
  - MadeForTrade (Dhan): [Dhan Super Order stop-loss didn't execute (21 Oct 2026)](https://madefortrade.in/t/dhan-super-order-stop-loss-not-executed-who-takes-the-loss/94955)
  - TradingQnA (Zerodha): [Limit Price Protection: stop accepted, then cancelled on trigger](https://tradingqna.com/t/limit-price-protection-issues/180461)
  - TradingQnA (Zerodha): [Triggered GTT not executed: removed at end of day](https://tradingqna.com/t/what-happens-to-gtt-order-which-is-triggered-but-not-executed-t-executed/89985)
  - TradingQnA (Zerodha): [GTT stop in a gap opening](https://tradingqna.com/t/gtt-stoploss-order-in-case-of-gap-opening/137734)
  - Sahi user: [A Sahi user: SL orders not triggered at times; Scalper froze (Oct 2026)](https://tradingqna.com/t/zerodha-kite-position-closing-limitation/185432?page=3)

<a id="P002"></a>

#### P002 · No way to see the premium at an index level before setting a stop

Partly on Sahi · High impact · 4 sources · score 7.0 of 8

To match a premium stop to an index level, traders use Black-Scholes calculators, delta maths or guesses, and some aren't sure which price a stop even applies to.

- **Traders ask for:** Show the estimated premium at a chosen index level, right on the option chart.
- **Sahi today:** **Partly on Sahi.** Payoff previews exist in the option selling terminal, not on the scalper charts. ([Sahi source](https://www.sahi.com/llms.txt))
- **When · who:** Entry · Option buyer · Exits & stops
- **Evidence:**
  - TradingQnA (Zerodha): [Fixing stop loss for Nifty options based on index/future](https://tradingqna.com/t/fixing-stop-loss-for-nifty-options-calculation-based-on-index-nifty-future/2615)
  - TradingQnA (Zerodha): [Option stop loss based on futures level](https://tradingqna.com/t/option-stop-loss-based-on-futures-level/23335)
  - TradingQnA (Zerodha): [StopLoss for an options order](https://tradingqna.com/t/stoploss-for-a-options-order/24144)
  - FYERS Community: [Automate SL: spot or option price?](https://fyers.in/community/t/automate-sl/17260)

<a id="P004"></a>

#### P004 · Premium stops get hit by noise while the index barely moves

**Updated** in the fifth pass · Partly on Sahi · High impact · 3 sources · score 7.0 of 8

On expiry, one trader's call hit its stop while Nifty moved less than 15 points, then ran to 100.

- **This pass:** Fifth pass: a stop on the index (26 Nov) lets traders ignore premium noise, though it doesn't solve stop-hunting on thin strikes.
- **Traders ask for:** Stops that follow the trader's real thesis (an index level or a candle close), not premium spikes.
- **Sahi today:** **Partly on Sahi.** SL/TP on the underlying lets the stop follow the index instead of the premium. Premium stops still trigger on any print. ([Sahi source](https://www.sahi.com/products/updates/sl-tp-on-the-underlying-set-your-stop-loss-and-target-on-the-spot-chart))
- **When · who:** Expiry day · Option buyer · Exits & stops
- **Evidence:**
  - TradingQnA (Zerodha): [Stop loss executed but not visible on charts (expiry example)](https://tradingqna.com/t/i-placed-a-stop-loss-order-which-got-executed-but-i-dont-see-my-stop-loss-price-on-any-charts-be-it-on-nest-nse-amibroker-or-any-other-chart/577?page=4)
  - Article: [DSIJ: base option stops on the underlying, intraday](https://insights.dsij.in/dsijarticledetail/solving-the-puzzle-for-setting-a-stop-loss-for-an-option-trade-34039)
  - MadeForTrade (Dhan): [Points vs % vs ATR-based SL/TP for scalping (Jun 2026)](https://madefortrade.in/t/ability-to-select-points-percentage-based-values-for-tp-sl-in-power-scalper-mode/90839)
  - Sahi docs: [Sahi update: SL/TP on the underlying](https://www.sahi.com/products/updates/sl-tp-on-the-underlying-set-your-stop-loss-and-target-on-the-spot-chart)

<a id="P011"></a>

#### P011 · Exits get blocked by margin or balance errors

Partly on Sahi · High impact · 3 sources · score 7.0 of 8

Traders hit 'insufficient balance' on the sell side of a scalper trade, or can't square off an option position.

- **Traders ask for:** Exits that never need extra margin, with a clear reason when one is blocked.
- **Sahi today:** **Partly on Sahi.** Exit All now cancels linked SL/TP at the exchange before squaring off, which removed the rejection errors it used to throw. Other margin or balance blocks on exits aren't documented. ([Sahi source](https://blogs.sahi.com/p/whats-new-on-sahi-smarter-charts))
- **When · who:** Exit · Scalper · Exits & stops
- **Evidence:**
  - Upstox Community: [Sell order fails in scalper with insufficient balance](https://community.upstox.com/t/issue-with-sell-order-execution-in-scalper-sanction/13868)
  - TradingQnA (Zerodha): [Why am I not able to square off my option trade](https://tradingqna.com/t/why-am-i-not-able-to-square-off-my-option-trade/27586)
  - TradingQnA (Zerodha): [Is margin necessary while squaring off?](https://tradingqna.com/t/is-margin-necessary-while-squaring-off-position/81018)

<a id="P012"></a>

#### P012 · Only one target, so traders can't scale out

**Top pick** · Not on Sahi · Medium impact · 7 sources · score 7.0 of 8

Traders want to book part at one level and the rest at another, or set separate targets for partial quantities.

- **Traders ask for:** Multiple targets with quantities, each with its own stop logic.
- **Sahi today:** **Not on Sahi.** Sahi offers one SL and one TP per position. Partial exits are manual: 1-tap Exit closes the full quantity, and a smaller exit needs the trade panel. ([Sahi source](https://www.sahi.com/faq/quick-actions/does-1-tap-exit-support-partial-exits))
- **Elsewhere:** Dhan Super Orders support multiple targets
- **When · who:** In trade · Option buyer · Exits & stops
- **Evidence:**
  - MadeForTrade (Dhan): [Multi-target scaling out (implemented at Dhan)](https://madefortrade.in/t/enhanced-order-window-with-multi-target-scaling-out-logic-feature-implemented/63062)
  - MadeForTrade (Dhan): [Separate target orders for partial quantities](https://madefortrade.in/t/missing-feature-separate-target-orders-for-partial-quantities-why-was-it-removed/91715)
  - MadeForTrade (Dhan): [Partial quantity exit from BO](https://madefortrade.in/t/partial-quantity-exit-from-bo-order/6482)
  - TradingQnA (Zerodha): [Trade planner with linked GTT and multiple OCO targets](https://tradingqna.com/t/feature-request-advanced-trade-planner-with-linked-gtt-multiple-trailing-sl-oco-targets/194416)
  - TradingQnA (Zerodha): [Squaring off half the quantity](https://tradingqna.com/t/squaring-off-half-quantity/110963)
  - FYERS Community: [Option to exit a partial selected quantity](https://fyers.in/community/fyers-web-szkxivwj/post/option-to-exit-partial-selected-quantity-el2rp9Ydqkih4Pb)
  - FYERS Community: [Exit partial quantity in the close position window](https://fyers.in/community/traders-lounge-tit5ic7t/post/exit-partial-qty-in-close-position-window-X0E6SNBfBI8PKAh)

<a id="P022"></a>

#### P022 · No 'cancel all pending orders' button

Check in app · Medium impact · 3 sources · score 6.5 of 8

Traders cancel open orders one by one when they want out fast.

- **Traders ask for:** Cancel all orders, or all for one symbol, in one action.
- **Sahi today:** **Check in app.** Kill Switch exits positions; bulk cancel of pending orders isn't documented. ([Sahi source](https://www.sahi.com/blogs/how-to-trade-with-discipline-on-sahi))
- **Elsewhere:** FYERS has multi-cancel
- **When · who:** Exit · Intraday · Exits & stops
- **Evidence:**
  - TradingQnA (Zerodha): [Multiple and all order cancellation in Kite](https://tradingqna.com/t/multiple-and-all-order-cancellation-in-kite/25197)
  - TradingQnA (Zerodha): [Close all open orders and positions on Kite](https://tradingqna.com/t/can-we-have-an-option-to-close-all-open-orders-and-existing-postions-on-kite/34638)
  - FYERS Community: [FYERS: cancel multiple orders with a single click](https://fyers.in/community/blogs-gdppin8d/post/cancel-multiple-orders-with-a-single-click-rS8Qw8nVLT7Knzk)

<a id="P001"></a>

#### P001 · Stops can't trigger on the index level

**Updated** in the fifth pass · Solved on Sahi · High impact · 7 sources · score 6.0 of 8

Traders read their levels on Nifty, but option stops only work on premium, so exiting at an index level means setting an alert and clicking by hand.

- **This pass:** Fifth pass: solved. Since 26 Nov, SL and TP can sit on the index, stock or commodity future, with a market or limit exit, alongside the premium stop (whichever hits first cancels the other). Leaves the top picks. Watch the closing auction: the index doesn't move from 3:30 pm while options trade till 3:45 pm (P175).
- **Traders ask for:** A stop or target on an option position that fires on the underlying's price.
- **Sahi today:** **Solved on Sahi.** SL/TP on the underlying (26 Nov 2026): set on the spot chart or the positions page, exit at market or limit, works with the premium SL/TP as one-cancels-other. Intraday triggers cover the full position; normal positions keep the trigger every session until expiry. No margin is blocked while it waits. ([Sahi source](https://www.sahi.com/products/updates/sl-tp-on-the-underlying-set-your-stop-loss-and-target-on-the-spot-chart))
- **Elsewhere:** Upstox OTO can place an option order from an index trigger
- **When · who:** In trade · Option buyer · Exits & stops
- **Evidence:**
  - TradingQnA (Zerodha): [Intelligent Options Exit](https://tradingqna.com/t/intelligent-options-exit/57353)
  - TradingQnA (Zerodha): [Stoploss on Underlying of an Option](https://tradingqna.com/t/stoploss-on-underlying-of-an-option/135110)
  - TradingQnA (Zerodha): [Feature Request: Stoploss/Target for options based on underlying](https://tradingqna.com/t/feature-request-stoploss-target-based-for-options-based-on-equity-price/122960)
  - TradingQnA (Zerodha): [How to place a stop loss for a credit spread](https://tradingqna.com/t/how-to-place-a-stop-lost-order-for-a-credit-spread/94320)
  - Upstox Community: [Trigger order in options on underlying index price](https://community.upstox.com/t/tigger-order-in-platform-that-automatically-places-order-in-options-on-the-basis-of-underlying-index-price/6101)
  - Article: [DSIJ: setting a stop loss for an option trade](https://insights.dsij.in/dsijarticledetail/solving-the-puzzle-for-setting-a-stop-loss-for-an-option-trade-34039)
  - MadeForTrade (Dhan): [SL and target on the index chart](https://madefortrade.in/t/sl-target-on-index-chart/59665)
  - Sahi docs: [Sahi update: SL/TP on the underlying (26 Nov 2026)](https://www.sahi.com/products/updates/sl-tp-on-the-underlying-set-your-stop-loss-and-target-on-the-spot-chart)

<a id="P008"></a>

#### P008 · A stop or target is left behind after a manual exit

Solved on Sahi · High impact · 3 sources · score 6.0 of 8

When the main position is closed by hand, linked TP/SL legs can stay live and later open an unintended position.

- **Traders ask for:** Auto-cancel the other leg (OCO) and any linked orders on every exit.
- **Sahi today:** **Solved on Sahi.** Sahi's FAQ says SL/TP are mapped to the position quantity and cancelled automatically when you exit. ([Sahi source](https://sahi.com/faq/options-scalper/what-happens-to-my-stoploss-or-take-profit-order-once-i-exit-my-position))
- **When · who:** Exit · Scalper · Exits & stops
- **Evidence:**
  - MadeForTrade (Dhan): [Super Order feedback (Dhan: legs stay active after manual close)](https://madefortrade.in/t/feedback-on-dhans-super-order-3-in-1-suggested-improvements/45933)
  - MadeForTrade (Dhan): [Auto-cancel the remaining TP/SL order](https://madefortrade.in/t/keep-tp-sl-p-l-visible-after-order-execution-auto-cancel-the-remaining-order/91815)
  - MadeForTrade (Dhan): [System stop loss should be cancelled when the user exits manually](https://madefortrade.in/t/system-stop-loss-should-be-overriden-when-user-manually-exits-order/5938)

<a id="P010"></a>

#### P010 · A rejected stop leaves the position naked

**Updated** in the fifth pass · Partly on Sahi · High impact · 2 sources · score 6.0 of 8

A trader bought an ITM put, but every stop order was rejected and he lost 80 points.

- **This pass:** Fifth pass: Sahi's FAQ confirms SL/TP orders get rejected after a partial exit because the quantity no longer matches, and the trader must fix it. Intraday stops on the underlying resize automatically.
- **Third pass:** New evidence: the exchange's price-protection rule cancels stops in fast expiry moves, and traders get no alert.
- **Traders ask for:** Warn before entry when a protective stop can't be placed, and alert loudly if it's rejected.
- **Sahi today:** **Partly on Sahi.** An FAQ says SL/TP can be rejected for a quantity mismatch after partial exits; the trader updates the quantity. SL/TP on the underlying adjusts automatically for intraday positions. ([Sahi source](https://www.sahi.com/faq/research/my-sl-tp-got-rejected-why))
- **When · who:** Entry · Option buyer · Exits & stops
- **Evidence:**
  - TradingQnA (Zerodha): [Bank option order getting rejected (stop kept rejecting)](https://tradingqna.com/t/bank-option-order-getting-rejected/37423?page=2)
  - TradingQnA (Zerodha): [Stops cancelled by Limit Price Protection on expiry; trader asks for an alert (reply Apr 2026)](https://tradingqna.com/t/limit-price-protection-issues/180461)
  - Sahi docs: [Sahi FAQ: my SL/TP got rejected, why?](https://www.sahi.com/faq/research/my-sl-tp-got-rejected-why)

<a id="P171"></a>

#### P171 · Stops get widened or removed with no friction

**Top pick** · Partly on Sahi · High impact · 2 sources · score 6.0 of 8

In a losing trade, traders drag the stop further away or cancel it, sometimes adding to the position as well. Sahi's Discipline Score counts removed stops a month later; nothing slows the change when it happens.

- **Traders ask for:** A stop that can only be tightened once the trade is open, and the extra rupees at risk shown before a stop is moved away.
- **Sahi today:** **Partly on Sahi.** The Discipline Score's 'Honour your stop-losses' habit counts stops removed before a trade closed past them, scored monthly. Moving or cancelling a stop on the chart has no check. ([Sahi source](https://www.sahi.com/faq/discipline-score/what-does-the-score-measure))
- **When · who:** In trade · All F&O · Exits & stops
- **Evidence:**
  - TradingQnA (Zerodha): [Biggest mistake: moved the stop away on a short crude trade, added a lot, lost about ₹35,000](https://tradingqna.com/t/what-has-been-your-biggest-mistake-when-trading-your-learning-from-it/6615)
  - Article: [Experience doesn't remove the urge to hold losers (Feng and Seasholes, 2005)](https://www.cis.upenn.edu/~mkearns/finread/feng_seasholes_RoF_2005.pdf)

<a id="P147"></a>

#### P147 · Traders fear their stops are visible and get hunted

Partly on Sahi · Medium impact · 4 sources · score 6.0 of 8

Traders worry that stops resting on the exchange can be seen and triggered on purpose.

- **Traders ask for:** Hold stops off the exchange until triggered, and say so clearly where the stop is set.
- **Sahi today:** **Partly on Sahi.** Sahi's SL/TP are GTT orders held until the trigger, then sent to the exchange, so they don't rest in the order book. The app doesn't explain this where stops are set. ([Sahi source](https://faq.sahi.com/support/solutions/articles/1060000149409-how-are-orders-and-positions-managed-in-sahi-scalper-))
- **When · who:** Entry · All F&O · Exits & stops
- **Evidence:**
  - TradingQnA (Zerodha): [Stop loss hunting](https://tradingqna.com/t/stop-loss-hunting/68910)
  - TradingQnA (Zerodha): [Is stop loss hunting a thing?](https://tradingqna.com/t/is-stop-loss-hunting-a-thing/76442)
  - TradingQnA (Zerodha): [Are stop loss orders visible to market participants?](https://tradingqna.com/t/are-stop-loss-orders-visible-to-market-participants/150348)
  - TradingQnA (Zerodha): [Stop loss order visibility in market depth](https://tradingqna.com/t/stop-loss-order-visibility-in-market-depth/23097)

<a id="P013"></a>

#### P013 · No time-based exit

Not on Sahi · Medium impact · 2 sources · score 6.0 of 8

Scalpers want out if a trade hasn't worked in a few minutes, without watching the clock.

- **Traders ask for:** A time stop per trade.
- **Sahi today:** **Not on Sahi.** No time stop in Sahi's order defaults. ([Sahi source](https://www.sahi.com/blogs/scalper-2-0-the-original-remastered-for-serious-traders))
- **When · who:** In trade · Scalper · Exits & stops
- **Evidence:**
  - FYERS Community: [Smart Exit based on time](https://fyers.in/community/t/smart-exit-based-on-time/16672)
  - MadeForTrade (Dhan): [Extension to square off](https://madefortrade.in/t/feature-request-extension-to-square-off/1161)

<a id="P014"></a>

#### P014 · Reversing a position takes several steps

**Updated** in the fifth pass · Not on Sahi · Medium impact · 2 sources · score 6.0 of 8

Flipping long to short, or CE to PE with the same lots, means exiting and placing a new order.

- **This pass:** Fifth pass: confirmed. Sahi's FAQ answers 'can I reverse in one tap?' with 'Not yet'.
- **Traders ask for:** One-click flip direction and flip side.
- **Sahi today:** **Not on Sahi.** 'Not yet. Exit the position, then place an opposite 1-Tap order' (Sahi FAQ). ([Sahi source](https://www.sahi.com/faq/stock-scalper/can-i-reverse-a-position-in-one-tap))
- **When · who:** In trade · Scalper · Exits & stops
- **Evidence:**
  - FYERS Community: [Scalper terminal requests: flip direction and flip side](https://fyers.in/community/t/critical-bug-report-feature-requests-for-the-fyers-scalper-terminal/11474)
  - TradingQnA (Zerodha): [Kite feature request: reverse position](https://tradingqna.com/t/kite-feature-request/14639)
  - Sahi docs: [Sahi FAQ: can I reverse a position in one tap?](https://www.sahi.com/faq/stock-scalper/can-i-reverse-a-position-in-one-tap)

<a id="P020"></a>

#### P020 · Moving stops on large positions is slow

Check in app · Medium impact · 2 sources · score 5.5 of 8

Large-quantity stops and targets can't be moved quickly, and some terminals take 10 to 15 seconds per modification.

- **Traders ask for:** Fast, reliable modifications for big orders.
- **Sahi today:** **Check in app.** Sahi publishes order latency, not modification speed.
- **When · who:** In trade · Scalper · Exits & stops
- **Evidence:**
  - MadeForTrade (Dhan): [Super Order feedback: large SL/TP can't be moved fast](https://madefortrade.in/t/feedback-on-dhans-super-order-3-in-1-suggested-improvements/45933)
  - FYERS Community: [Scalper terminal: modifications take 10 to 15 seconds](https://fyers.in/community/t/critical-bug-report-feature-requests-for-the-fyers-scalper-terminal/11474)

<a id="P016"></a>

#### P016 · Stops and targets have to be typed

Solved on Sahi · Medium impact · 7 sources · score 5.0 of 8

Typing stop prices during a fast move is slow.

- **Third pass:** Still requested at Zerodha (3 Nov) and Dhan (6 Nov 2026); a FYERS user named Sahi as the benchmark.
- **Traders ask for:** Drag stop and target lines on the chart.
- **Sahi today:** **Solved on Sahi.** Drag SL/TP pills on Sahi's option chart. ([Sahi source](https://www.sahi.com/faq/options-scalper/what-are-the-pills-i-am-seeing-on-the-option-and-index-chart))
- **When · who:** In trade · Intraday · Exits & stops
- **Evidence:**
  - TradingQnA (Zerodha): [Request for enhanced features in Kite chart](https://tradingqna.com/t/request-for-enhanced-features-in-kite-chart/177715)
  - TradingQnA (Zerodha): [Drag-and-drop orders on charts](https://tradingqna.com/t/add-some-new-features/193351)
  - FYERS Community: [Drag-and-drop target and stop-loss placement](https://fyers.in/community/traders-lounge-tit5ic7t/post/feature-request-drag-and-drop-target-and-stop-loss-placement-in-fyers-web-1K7brWSXTbIAX3l)
  - TradingQnA (Zerodha): [Kite user wants stop and target set from the open position (3 Nov 2026)](https://tradingqna.com/t/why-can-t-we-simply-set-a-target-and-stop-loss-directly-from-an-open-position/199242)
  - TradingQnA (Zerodha): [Drag and drop TP and SL: a must for option traders](https://tradingqna.com/t/drag-and-drop-tp-sl-on-chart-a-must-have-for-option-traders/196809)
  - MadeForTrade (Dhan): [Dhan mobile scalper user asks for drag-and-drop TP and SL (6 Nov 2026)](https://madefortrade.in/t/suggestions-to-improve-mobile-scalper-mode-ui-and-trading-experience/95656)
  - FYERS Community: [FYERS user: setting stop and target together 'is already in the SAHI platform'](https://fyers.in/community/t/fyers-product-recap-jan-feb-2026/12265)

<a id="P015"></a>

#### P015 · Trailing stops start from entry, not from a profit level

Solved on Sahi · Medium impact · 4 sources · score 5.0 of 8

Traders want the trail to begin only after a set profit.

- **Traders ask for:** A trailing stop with an activation level.
- **Sahi today:** **Solved on Sahi.** Scalper 2.0 lets you set when trailing starts protecting profit and the step size. ([Sahi source](https://www.sahi.com/blogs/scalper-2-0-the-original-remastered-for-serious-traders))
- **When · who:** In trade · Scalper · Exits & stops
- **Evidence:**
  - MadeForTrade (Dhan): [Super Order feedback: trigger price for trailing SL](https://madefortrade.in/t/feedback-on-dhans-super-order-3-in-1-suggested-improvements/45933)
  - FYERS Community: [Trailing stoploss](https://fyers.in/community/t/trailing-stoploss/24251)
  - MadeForTrade (Dhan): [Bracket orders: trailing stop loss must needed](https://madefortrade.in/t/bracket-orders-trailing-stop-loss-must-needed/21297)
  - FYERS Community: [Trailing stop loss, must need feature](https://fyers.in/community/traders-lounge-tit5ic7t/post/trailing-stop-loss---must-need-feature-6gBL3ryBE2DmSxB)

<a id="P007"></a>

#### P007 · Fills land below the price the trader thinks they set

Check in app · Medium impact · 1 source · score 4.5 of 8

A Sahi user reported a sell limit at 50.50 filling at 50. One likely cause is the protection buffer Sahi adds to trigger orders, which the order screen may not make obvious.

- **Traders ask for:** Show the actual limit price sent, including any buffer, before confirming.
- **Sahi today:** **Check in app.** Reported by a Sahi user. Sahi's FAQ explains the Market Price Protection buffer on trigger orders. ([Sahi source](https://faq.sahi.com/support/solutions/articles/1060000149409-how-are-orders-and-positions-managed-in-sahi-scalper-))
- **When · who:** Exit · Scalper · Exits & stops
- **Origin:** Reported by a Sahi user
- **Evidence:**
  - Google Play: Sahi review: [Sell limit executed below set price (Sep 2026)](https://play.google.com/store/apps/details?id=com.aaritya.sahi_trade_app&hl=en_IN)
  - Sahi docs: [Sahi FAQ: Market Price Protection](https://faq.sahi.com/support/solutions/articles/1060000149409-how-are-orders-and-positions-managed-in-sahi-scalper-)

<a id="P021"></a>

#### P021 · Order rate limits stall mass exits

Check in app · Medium impact · 1 source · score 4.5 of 8

One trader needed three minutes to cancel about 240 open orders because of per-minute order limits.

- **Traders ask for:** Bulk cancel and exit that work within limits without stalling.
- **Sahi today:** **Check in app.** Not documented.
- **When · who:** Exit · Scalper · Exits & stops
- **Evidence:**
  - TradingQnA (Zerodha): [Kite position closing limitation](https://tradingqna.com/t/zerodha-kite-position-closing-limitation/185432?page=3)

<a id="P017"></a>

#### P017 · Stop and target lines hide the rupee outcome

Solved on Sahi · Low impact · 5 sources · score 4.0 of 8

After execution, TP/SL boxes stop showing the estimated rupee P&L.

- **Traders ask for:** Show rupees and points at every stop and target.
- **Sahi today:** **Solved on Sahi.** Sahi's order pills show the P&L if that order executes. ([Sahi source](https://www.sahi.com/faq/options-scalper/what-are-the-pills-i-am-seeing-on-the-option-and-index-chart))
- **When · who:** In trade · Scalper · Exits & stops
- **Evidence:**
  - MadeForTrade (Dhan): [Keep TP/SL P&L visible after execution](https://madefortrade.in/t/keep-tp-sl-p-l-visible-after-order-execution-auto-cancel-the-remaining-order/91815)
  - MadeForTrade (Dhan): [Live points readout while dragging SL/TP](https://madefortrade.in/t/live-trailing-p-l-points-and-auto-long-short-tool-to-fix-averaging-issue-on-charts/90926)
  - MadeForTrade (Dhan): [Stop loss and target amount on the premium chart](https://madefortrade.in/t/stop-loss-target-amount-in-premium-chart/92015)
  - MadeForTrade (Dhan): [Dhan user wants exact P&L inside the SL/TP order box (Sep 2026)](https://madefortrade.in/t/urgent-request-mobile-trading-experience-order-management-improvements/93822)
  - X (via Grok): [Groww user: can't see the rupee amount of SL and target](https://x.com/unknownabhi07/status/2106051230594424900)

<a id="P018"></a>

#### P018 · Old stop and target lines stay on the chart

Check in app · Low impact · 1 source · score 3.5 of 8

After a trade closes, faded TP/SL lines linger and overlap new orders until the page reloads.

- **Traders ask for:** Clear lines the moment orders end.
- **Sahi today:** **Check in app.** Not documented.
- **When · who:** After exit · Scalper · Exits & stops
- **Evidence:**
  - MadeForTrade (Dhan): [Super Order feedback: TP/SL lines remain on chart](https://madefortrade.in/t/feedback-on-dhans-super-order-3-in-1-suggested-improvements/45933)

<a id="P019"></a>

#### P019 · Chart exits only fire as market orders

Solved on Sahi · Medium impact · 1 source · score 3.0 of 8

Market-only exits from the chart cause slippage in thin moments.

- **Traders ask for:** Limit exits and stop-limit exits from the chart.
- **Sahi today:** **Solved on Sahi.** Scalper 2.0 adds 1-tap limit exits and limit SL/TP with bid, LTP or mid routing. ([Sahi source](https://www.sahi.com/blogs/scalper-2-0-the-original-remastered-for-serious-traders))
- **When · who:** Exit · Scalper · Exits & stops
- **Evidence:**
  - MadeForTrade (Dhan): [SL-Limit exit support for Super Order](https://madefortrade.in/t/sl-limit-exit-support-for-super-order/93525)

### Order entry & safety

26 problems, 23 not fully solved on Sahi.

<a id="P026"></a>

#### P026 · Accidental orders on mobile

**Top pick** · Not on Sahi · High impact · 4 sources · score 8.0 of 8

Pocket taps, the wrong strike, side or expiry on a small screen; one trader bought the wrong calls and asked for help.

- **Traders ask for:** Mistake-proofing that doesn't slow real orders.
- **Sahi today:** **Not on Sahi.** 1-Tap can be switched off; no other guard is documented.
- **When · who:** Entry · Option buyer · Order entry & safety
- **Evidence:**
  - MadeForTrade (Dhan): [Mobile app UI/UX feature to stop accidental orders](https://madefortrade.in/t/mobile-app-ui-ux-feature-to-stop-accidental-order/26448)
  - TradingQnA (Zerodha): [Incorrect CALL options bought, help](https://tradingqna.com/t/incorrect-call-options-bought-help-please/24657)
  - Google Play: Dhan review: [Dhan review: 'Instant' buy label is confusing](https://play.google.com/store/apps/details?id=com.dhan.live&hl=en_US)
  - X: [US trader mis-keyed the expiry and got an unintended position](https://x.com/ChrisCamillo/status/1350958011871879169)

<a id="P031"></a>

#### P031 · No risk-based position sizing

**Top pick** · Not on Sahi · High impact · 4 sources · score 8.0 of 8

Traders size by habit, not by how much they'd lose if the stop hits.

- **Traders ask for:** Enter rupees at risk and a stop; get the quantity in lots.
- **Sahi today:** **Not on Sahi.** Sahi has default quantities and a live funds pill, not risk-based sizing. ([Sahi source](https://www.sahi.com/blogs/scalper-2-0-the-original-remastered-for-serious-traders))
- **When · who:** Entry · Option buyer · Order entry & safety
- **Evidence:**
  - TradingQnA (Zerodha): [Calculating position size](https://tradingqna.com/t/calculating-position-size/91646)
  - TradingQnA (Zerodha): [Position sizing calculator](https://tradingqna.com/t/position-sizing-calculator/97441)
  - MadeForTrade (Dhan): [Position size locker for better risk management](https://madefortrade.in/t/position-size-locker-for-better-risk-management/89990)
  - FYERS Community: [Position size and risk management tool](https://fyers.in/community/traders-lounge-tit5ic7t/post/position-size-and-risk-management-tool-y6yTOwTfbVwQs2w)

<a id="P122"></a>

#### P122 · Order status is a black box when the app lags

**Top pick** · Check in app · High impact · 6 sources · score 7.5 of 8

During lag or outages, orders sit on 'processing' or 'in transit' with no sign of whether they reached the exchange. Traders re-click and double up, or miss exits; modifications can fail silently.

- **Traders ask for:** A clear order timeline (sent, at exchange, filled or rejected) with latency, and a safe retry that can't duplicate.
- **Sahi today:** **Check in app.** Not documented.
- **When · who:** Entry · Scalper · Order entry & safety
- **Evidence:**
  - MadeForTrade (Dhan): [Instant orders stuck on processing dots for 40 to 50 seconds](https://dev.madefortrade.in/t/instant-orders-through-tv-dhan-gets-late-executions-multiple-times-due-to-lagging-failing-orders-or-just-stuck-after-clicking-buy-sell-button-just-show-processing-dots-for-40-50-seconds-in-tv-dhan/8510)
  - FYERS Community: [Time taken for order placement and modification](https://fyers.in/community/t/time-taken-for-order-placement-and-modification/20470)
  - FYERS Community: [Notice: intermittent disconnection, orders in transit](https://fyers.in/notice-board/intermittent-disconnection-order-transit-issue-5)
  - FYERS Community: [How FYERS handles internet disruptions and outages](https://fyers.in/community/t/insights-on-how-fyers-handles-internet-disruptions-outages/12180)
  - TradingQnA (Zerodha): [Modification shows 'request sent' but fails silently](https://tradingqna.com/t/not-able-to-modify-order-after-pre-open-but-before-market-open/186477)
  - TradingQnA (Zerodha): [Journey of an order placed on your phone to the exchange](https://tradingqna.com/t/journey-of-an-order-placed-on-your-phone-to-the-exchange/194495)

<a id="P033"></a>

#### P033 · Market orders in thin strikes fill at absurd prices

Partly on Sahi · High impact · 5 sources · score 7.0 of 8

A market order in an illiquid Sensex call pushed it from about ₹4 to ₹209 in seconds; brokers now block market orders in far contracts.

- **Traders ask for:** Liquidity warnings and price protection at order time.
- **Sahi today:** **Partly on Sahi.** Sahi applies Market Price Protection to trigger orders; a wide-spread warning before the order isn't documented. ([Sahi source](https://faq.sahi.com/support/solutions/articles/1060000149409-how-are-orders-and-positions-managed-in-sahi-scalper-))
- **When · who:** Entry · Option buyer · Order entry & safety
- **Evidence:**
  - Article: [Angel One: Sensex call jumped 4800% in a minute](https://www.angelone.in/news/futures-options/sensex-call-option-price-surged-in-a-minute)
  - Article: [FYERS: why options orders get rejected](https://support.fyers.in/portal/en/kb/articles/why-is-my-order-getting-rejected-on-fyers)
  - TradingQnA (Zerodha): [How to avoid a wide bid-ask spread](https://tradingqna.com/t/how-to-avoid-wide-bid-ask-spread/71691)
  - TradingQnA (Zerodha): [Avoiding slippage from the bid-ask spread](https://tradingqna.com/t/how-to-avoid-slippage-due-to-bid-ask-spread-in-options-futures/4279)
  - TradingQnA (Zerodha): [Why are stock options so illiquid?](https://tradingqna.com/t/why-are-stock-options-so-illiquid/169883)

<a id="P133"></a>

#### P133 · Strikes can't be picked by premium or delta

Not on Sahi · Medium impact · 5 sources · score 7.0 of 8

Traders think in terms like 'the strike nearest Rs 100 premium' or '0.3 delta', but have to scan the chain and type the strike themselves.

- **Traders ask for:** Let an order or a default resolve the strike by premium or delta at the moment of entry.
- **Sahi today:** **Not on Sahi.** Top Options lists ATM, high-OI and most-traded contracts; picking by premium or delta isn't documented. ([Sahi source](https://www.sahi.com/faq/options-scalper/what-is-the-top-options-section))
- **When · who:** Entry · Option seller · Order entry & safety
- **Evidence:**
  - TradingQnA (Zerodha): [How to select strikes on the basis of premium](https://tradingqna.com/t/how-to-select-strikes-on-the-basis-of-premium/135055)
  - TradingQnA (Zerodha): [Auto-pick weekly options by strike](https://tradingqna.com/t/how-to-auto-pick-weekly-options-based-on-strike-price/138986)
  - TradingQnA (Zerodha): [Automate an options trade based on closest premium](https://tradingqna.com/t/how-to-automate-an-options-trade-based-on-closest-premium/163504)
  - FYERS Community: [Auto option strike selection with TradingView](https://fyers.in/community/api-algo-trading-bihtdkgq/post/auto-option-strike-selection-algo-with-tradingview-ZJyCei0aupQK6UX)
  - MadeForTrade (Dhan): [Option strike in webhook JSON for TradingView](https://madefortrade.in/t/option-strike-price-json-options-for-webhook-tradingview/20895)

<a id="P025"></a>

#### P025 · No keyboard shortcuts for buy, sell, exit and timeframes

Not on Sahi · Medium impact · 4 sources · score 7.0 of 8

Web scalpers want hotkeys for instant buy, sell, modify, exit and timeframe switches.

- **Traders ask for:** Customisable hotkeys.
- **Sahi today:** **Not on Sahi.** No keyboard shortcuts found in Sahi's docs.
- **When · who:** Entry · Scalper · Order entry & safety
- **Evidence:**
  - TradingQnA (Zerodha): [Scalping terminal with customisable hotkeys](https://tradingqna.com/t/request-for-scalping-friendly-features-dedicated-scalping-terminal-in-zerodha/180669)
  - TradingQnA (Zerodha): [Shortcut keys for Kite](https://tradingqna.com/t/shortcut-keys-for-kite/41483)
  - TradingQnA (Zerodha): [Keyboard shortcut to change timeframe](https://tradingqna.com/t/kite-feature-request/14639)
  - FYERS Community: [Keyboard navigation for watchlist in charts](https://fyers.in/community/t/keyboard-navigation-for-watchlist-stocks-in-fyers-smart-charts/24373)

<a id="P128"></a>

#### P128 · Unfilled limit orders aren't explained

Not on Sahi · Medium impact · 4 sources · score 7.0 of 8

Price touched the limit but the order didn't fill (queue priority, bid/ask vs LTP), and the app gives no reason.

- **Traders ask for:** Explain unfilled limits: show the best bid/ask when price touched and where the order sat in the queue.
- **Sahi today:** **Not on Sahi.** Not documented.
- **When · who:** Entry · Intraday · Order entry & safety
- **Evidence:**
  - TradingQnA (Zerodha): [Why is my limit order not executed when LTP reached my price?](https://tradingqna.com/t/why-is-my-limit-order-not-executed-even-when-the-last-traded-price-has-reached-my-limit-order-price/618)
  - TradingQnA (Zerodha): [Order execution priority with the same limit price](https://tradingqna.com/t/order-execution-priority-issue-with-same-limit-price-in-zerodha/183853)
  - TradingQnA (Zerodha): [Executing limit orders at exactly 9:15](https://tradingqna.com/t/is-there-any-way-to-execute-limit-orders-at-exact-9-15/129944)
  - TradingQnA (Zerodha): [Limit order modification](https://tradingqna.com/t/limit-order-modification/9750)

<a id="P180"></a>

#### P180 · F&O ban rules changed, and a hedge can now trip a penalty

**New** in the fifth pass · Not on Sahi · Medium impact · 4 sources · score 7.0 of 8

Since 8 Dec 2025 the ban is measured on delta-adjusted open interest and checked several times a day. Only trades that cut delta are allowed; rolling just the future or closing one leg of a hedge can raise it. The penalty is 1% of the violation, ₹5,000 to ₹1 lakh a day plus GST, and traders argue over what counts.

- **Traders ask for:** Flag banned stocks in the chain and positions, and check before an order whether it raises delta on a banned stock.
- **Sahi today:** **Not on Sahi.** Not documented. No Sahi FAQ covers the ban period.
- **When · who:** Entry · All F&O · Order entry & safety
- **Evidence:**
  - TradingQnA (Zerodha): [F&O ban period: the new delta-based rules](https://tradingqna.com/t/f-o-ban-period-the-new-delta-based-rules-you-need-to-know/189251)
  - TradingQnA (Zerodha): [F&O ban: need urgent help](https://tradingqna.com/t/fno-ban-need-urgent-help/194633)
  - TradingQnA (Zerodha): [F&O ban clarification](https://tradingqna.com/t/fno-ban-clarification/138113)
  - Upstox Community: [New exposure rules for the F&O ban period from 8 Dec 2025](https://community.upstox.com/t/new-exposure-rules-for-f-o-ban-period-effective-8-dec-2025/12943)

<a id="P027"></a>

#### P027 · Safety nudges interrupt scalpers at the worst moment

Not on Sahi · Medium impact · 3 sources · score 7.0 of 8

A trader asked Zerodha to remove nudges because they get in the way of big scalping orders; others want slicing nudges off.

- **Fourth pass:** Fourth pass: Dhan gave the same reason for starting its over-trading alert at 15 trades, while its users asked for 2 or 3. Thresholds the trader sets avoid both problems.
- **Traders ask for:** Guardrails that only interrupt when the risk is real.
- **Sahi today:** **Not on Sahi.** A design constraint for any guardrail Sahi adds.
- **When · who:** Entry · Scalper · Order entry & safety
- **Evidence:**
  - X: [Remove the nudge for big orders while scalping](https://x.com/meetuskt/status/1961391833688457475)
  - TradingQnA (Zerodha): [A setting to turn off the auto order slicing nudge](https://tradingqna.com/t/a-setting-to-turn-off-auto-order-slicing-nudge/187203)
  - MadeForTrade (Dhan): [Dhan started its over-trading alert at 15 trades so it wouldn't fire too often; users asked for 2 or 3](https://madefortrade.in/t/now-live-now-trade-better-on-dhan-with-traders-controls/3167)

<a id="P036"></a>

#### P036 · A plan drawn on the chart can't become an order

Not on Sahi · Medium impact · 3 sources · score 7.0 of 8

Traders draw long/short tools with entry, stop and target, then retype them into the order form.

- **Third pass:** Asked again on Kite on 5 Nov 2026.
- **Traders ask for:** Turn a drawn plan into a bracket order.
- **Sahi today:** **Not on Sahi.** Not documented.
- **When · who:** Entry · Intraday · Order entry & safety
- **Evidence:**
  - FYERS Community: [Auto-fill bracket order from long/short drawings](https://community.fyers.in/post/5f6b739a28955b1f99a52177)
  - MadeForTrade (Dhan): [Auto long/short tool on charts](https://madefortrade.in/t/live-trailing-p-l-points-and-auto-long-short-tool-to-fix-averaging-issue-on-charts/90926)
  - TradingQnA (Zerodha): [Use long and short drawings as buy and sell levels (5 Nov 2026)](https://tradingqna.com/t/feature-request/199315)

<a id="P034"></a>

#### P034 · Rejection messages are cryptic

**Updated** in the fifth pass · Check in app · Medium impact · 6 sources · score 6.5 of 8

Errors like 'RMS: Rule' or 'stop price is not reasonable' don't tell traders what to do next.

- **This pass:** Fifth pass: a price-band rejection reads 'circuit limits', which sends traders looking for the wrong cause; Upstox users report cancellations with no message.
- **Traders ask for:** A plain-language reason and the fix.
- **Sahi today:** **Check in app.** Not documented.
- **When · who:** Entry · All F&O · Order entry & safety
- **Evidence:**
  - TradingQnA (Zerodha): [Order rejection reasons (category)](https://tradingqna.com/c/zerodha/zerodha-order-rejection-reasons/24)
  - Article: [FYERS: why is my order getting rejected?](https://support.fyers.in/portal/en/kb/articles/why-is-my-order-getting-rejected-on-fyers)
  - Article: [Dhan: rejection on expiry-day restrictions](https://dhan.co/support/orders-and-positions/order-rejections/why-was-my-order-rejected-with-the-message-scrip-comes-under-asm-gsm-illiquid-physical-settlement-transactions-are-blocked-for-this-scrip/)
  - TradingQnA (Zerodha): [LPP rejections show a misleading 'circuit limits' error](https://tradingqna.com/t/limit-price-protection-issues/180461)
  - TradingQnA (Zerodha): ['Stop price beyond circuit limits' on a stop-loss](https://tradingqna.com/t/im-getting-the-error-stop-price-beyond-circuit-limits-when-i-try-to-place-a-stop-loss-why-is-this/24491)
  - Upstox Community: [Order cancelled without a valid error message](https://community.upstox.com/t/the-order-got-cancelled-without-any-valid-error-message/4131)

<a id="P035"></a>

#### P035 · Blocked strikes show up only after the order fails

Check in app · Medium impact · 3 sources · score 6.5 of 8

Far OTM strikes or strikes outside the allowed range get rejected, often near expiry, after the trader has acted.

- **Traders ask for:** Mark blocked strikes before the order.
- **Sahi today:** **Check in app.** Not documented.
- **When · who:** Entry · Option buyer · Order entry & safety
- **Evidence:**
  - TradingQnA (Zerodha): [Strike price is outside the allowed range](https://tradingqna.com/t/strike-price-is-outside-the-allowed-range-try-a-strike-closer-to-the-spot-price/63297)
  - TradingQnA (Zerodha): [Nifty far OTM strikes in Kite](https://tradingqna.com/t/nifty-far-otm-strikes-in-kite/128036)
  - TradingQnA (Zerodha): [Bank option order getting rejected](https://tradingqna.com/t/bank-option-order-getting-rejected/37423?page=2)

<a id="P023"></a>

#### P023 · Placing an order takes too many steps for scalping

Solved on Sahi · High impact · 3 sources · score 6.0 of 8

Multi-step order windows cost scalpers the move.

- **Traders ask for:** One-tap entry and exit.
- **Sahi today:** **Solved on Sahi.** Sahi has 1-tap entry and exit with order defaults. ([Sahi source](https://www.sahi.com/blogs/scalper-2-0-the-original-remastered-for-serious-traders))
- **When · who:** Entry · Scalper · Order entry & safety
- **Evidence:**
  - TradingQnA (Zerodha): [One-click trading for scalping in Zerodha](https://tradingqna.com/t/request-to-introduce-one-click-trading-functionality-specifically-for-scalping-in-zerodha/195156)
  - TradingQnA (Zerodha): [One-tap orders, chart trading and trailing SL in Kite](https://tradingqna.com/t/feature-request-one-tap-orders-chart-trading-trailing-sl-in-kite/193285)
  - FYERS Community: [Request for a scalping order tab](https://fyers.in/community/fyers-web-szkxivwj/post/request-for-scalping-order-tab-JI7iWr62isL6cSj)

<a id="P029"></a>

#### P029 · Quantity shown in units, not lots

Partly on Sahi · Medium impact · 4 sources · score 6.0 of 8

Traders think in lots; unit quantities invite multiplication mistakes.

- **Traders ask for:** Lots everywhere, with units on demand.
- **Sahi today:** **Partly on Sahi.** 1-tap Trade uses saved defaults for top index options and a minimum of 1 lot for other F&O; whether index defaults are in lots or units isn't stated. ([Sahi source](https://www.sahi.com/faq/quick-actions/what-quantity-does-1-tap-trade-use))
- **Elsewhere:** Zerodha has a lot/quantity switch
- **When · who:** Entry · All F&O · Order entry & safety
- **Evidence:**
  - TradingQnA (Zerodha): [Change all F&O metrics to lots](https://tradingqna.com/t/change-all-fut-opt-metrics-to-respective-lots-instead-of-abs-quantity/192470)
  - TradingQnA (Zerodha): [Lot sizes in Kite instead of quantity](https://tradingqna.com/t/lot-sizes-in-kite-instead-of-quantity/4456)
  - TradingQnA (Zerodha): [Zerodha adds a lot switch to the order window](https://tradingqna.com/t/order-window-updates-quick-order-window-amount-and-lot-switch/161191)
  - FYERS Community: [Show selected lots next to quantity](https://fyers.in/community/t/critical-bug-report-feature-requests-for-the-fyers-scalper-terminal/11474)

<a id="P030"></a>

#### P030 · Lot-size changes catch traders off guard

Not on Sahi · Low impact · 3 sources · score 6.0 of 8

One trader found commonly published NSE lot sizes wrong about half the time.

- **Third pass:** New evidence: NSE revised stock lot sizes from 28 Oct 2026; nine move to sizes that aren't multiples of the old ones from Jan 2027.
- **Traders ask for:** Flag lot-size changes on the contracts you trade.
- **Sahi today:** **Not on Sahi.** Sahi explained the Jan 2026 lot revision in a blog; an in-app warning at order time isn't documented. ([Sahi source](https://www.sahi.com/blogs/nifty-lot-size-2026-bank-nifty-sensex))
- **When · who:** Entry · All F&O · Order entry & safety
- **Evidence:**
  - TradingQnA (Zerodha): [The NSE lot size everyone publishes is often wrong](https://tradingqna.com/t/the-nse-lot-size-everyone-publishes-is-wrong-about-half-the-time-and-you-can-check-this-in-two-minutes/198742)
  - TradingQnA (Zerodha): [Revision in lot size of index derivatives (Jan 2026)](https://tradingqna.com/t/revision-in-lot-size-of-index-derivative-contracts/187297)
  - TradingQnA (Zerodha): [Stock lot sizes revised from 28 Oct 2026, some to non-multiples](https://tradingqna.com/t/nse-revises-market-lots-for-stock-derivatives-effective-october-28-2026/199164)

<a id="P151"></a>

#### P151 · No 'max lots I can afford' button

Check in app · Medium impact · 2 sources · score 5.5 of 8

Traders work out by hand how many lots their margin allows, while the premium moves.

- **Traders ask for:** One tap to fill the maximum quantity the available margin allows, or a set share of it.
- **Sahi today:** **Check in app.** The Funds pill shows available margin; a max-quantity fill isn't documented. ([Sahi source](https://www.sahi.com/blogs/scalper-2-0-the-original-remastered-for-serious-traders))
- **Elsewhere:** Dhan Price Max fills the max quantity from margin
- **When · who:** Entry · Option buyer · Order entry & safety
- **Evidence:**
  - MadeForTrade (Dhan): [Auto-calculate max option lot size on charts](https://madefortrade.in/t/auto-calculate-max-option-lot-size-on-charts/44985)
  - Article: [Dhan feature updates (Price Max, Nov 2025)](https://dhan.co/blog/feature-updates/)

<a id="P150"></a>

#### P150 · Pre-open order rules are confusing

Check in app · Low impact · 4 sources · score 5.5 of 8

Orders placed between 9:00 and 9:15 behave differently by time window and product, and F&O has had its own pre-open session since 8 Dec 2025. One trader's pre-open modification failed silently.

- **Traders ask for:** Show what will happen to an order placed now: held, sent at 9:15 or in the pre-open auction.
- **Sahi today:** **Check in app.** Not documented.
- **When · who:** Pre-market · All F&O · Order entry & safety
- **Evidence:**
  - Upstox Community: [Extended AMO timings and the F&O pre-open session](https://community.upstox.com/t/important-update-extended-amo-timings-and-f-o-pre-open-session/12934)
  - Article: [Business Standard: NSE to start pre-open in F&O from 8 Dec](https://www.business-standard.com/amp/markets/capital-market-news/nse-to-commence-pre-opening-session-in-f-o-segment-from-december-08-125110400728_1.html)
  - TradingQnA (Zerodha): [Can I place limit orders before market open?](https://tradingqna.com/t/can-i-place-limit-orders-before-market-open/124622)
  - TradingQnA (Zerodha): [AMO orders before market open](https://tradingqna.com/t/amo-orders-before-market-open/102311)

<a id="P024"></a>

#### P024 · No dedicated scalping screen

Solved on Sahi · High impact · 2 sources · score 5.0 of 8

Scalpers juggle the chart, option chain and order window across screens.

- **Traders ask for:** One terminal with index, option and orders together.
- **Sahi today:** **Solved on Sahi.** Sahi Scalper puts index, call/put and the option chain on one screen. ([Sahi source](https://sahi.com/faq/options-scalper/what-are-the-key-features-of-the-options-scalper-on-sahi))
- **When · who:** Entry · Scalper · Order entry & safety
- **Evidence:**
  - TradingQnA (Zerodha): [Dedicated scalping terminal in Zerodha](https://tradingqna.com/t/request-for-scalping-friendly-features-dedicated-scalping-terminal-in-zerodha/180669)
  - MadeForTrade (Dhan): [Scalper screen for option trading](https://madefortrade.in/t/scalper-screen-for-option-trading/41355)

<a id="P032"></a>

#### P032 · Orders above the freeze quantity get rejected

Solved on Sahi · Medium impact · 3 sources · score 5.0 of 8

Large orders beyond the exchange freeze limit are rejected and must be split by hand.

- **Traders ask for:** Automatic order slicing.
- **Sahi today:** **Solved on Sahi.** Sahi Scalper splits orders above the freeze quantity. ([Sahi source](https://sahi.com/faq/options-scalper/what-are-the-key-features-of-the-options-scalper-on-sahi))
- **When · who:** Entry · All F&O · Order entry & safety
- **Evidence:**
  - TradingQnA (Zerodha): [Placing large orders through Kite](https://tradingqna.com/t/placing-large-orders-through-kite/140129)
  - TradingQnA (Zerodha): [Freeze limit quantity](https://tradingqna.com/t/freeze-limit-quantity/142272)
  - FYERS Community: [Product recap thread: place orders beyond freeze qty](https://fyers.in/community/t/fyers-product-recap-june-2026/12293)

<a id="P037"></a>

#### P037 · The order panel doesn't follow the active chart

Partly on Sahi · Medium impact · 2 sources · score 5.0 of 8

In multi-chart layouts the scalper widget keeps the old contract, so traders retype it mid-trade.

- **Traders ask for:** An order panel bound to the focused chart.
- **Sahi today:** **Partly on Sahi.** Sahi Scalper has a fixed index + option layout; multi-chart layouts live in Sahi Charts. ([Sahi source](https://www.sahi.com/llms.txt))
- **When · who:** Entry · Scalper · Order entry & safety
- **Evidence:**
  - MadeForTrade (Dhan): [Auto-sync floating scalper widget with split layouts](https://madefortrade.in/t/auto-sync-floating-scalper-widget-with-active-split-screen-layouts-in-dext/94332)
  - FYERS Community: [Order placement from combined charts](https://fyers.in/community/t/order-placement-from-combined-charts/24423)

<a id="P176"></a>

#### P176 · Futures orders get rejected or cancelled in the last 15 minutes

**New** in the fifth pass · Partly on Sahi · Medium impact · 2 sources · score 5.0 of 8

From 3:30 to 3:45 pm, futures orders must be within 3% of the contract's 3:15 to 3:30 pm VWAP. Orders outside are rejected, and resting orders outside it, including stops placed earlier, are cancelled by the exchange. Traders find out from a rejection.

- **Traders ask for:** Show the allowed band on the order ticket and chart after 3:30 pm, and flag any resting futures order the band will cancel.
- **Sahi today:** **Partly on Sahi.** The CAS 2.0 update explains the 3% band and advises limit orders near the price. The band isn't shown on the ticket or chart. ([Sahi source](https://www.sahi.com/products/updates/cas-2-0-new-market-closing-times-for-f-and-o-from-7-december-2026))
- **When · who:** Exit · All F&O · Order entry & safety
- **Origin:** From Sahi's own FAQ: a gap in a shipped feature, not a trader post
- **Evidence:**
  - Sahi docs: [Sahi update: futures orders after 3:30 pm](https://www.sahi.com/products/updates/cas-2-0-new-market-closing-times-for-f-and-o-from-7-december-2026)
  - Article: [ICICI Direct: price band for stock futures during the closing auction](https://www.icicidirect.com/faqs/stocks/what-is-the-applicable-price-band-for-stock-futures-during-cas)
  - FYERS Community: [FYERS: SL, iceberg and DQ orders not accepted during the closing auction](https://fyers.in/notice-board/introduction-of-the-closing-auction-session-cas-as-per-sebi-guidelines)

<a id="P177"></a>

#### P177 · Scalper trigger entries die when the app closes

**New** in the fifth pass · Partly on Sahi · Medium impact · 2 sources · score 5.0 of 8

Scalper's trigger entries watch the price from the phone. Sahi's FAQ says they're cancelled if the app is closed or the connection drops, so a trader who locks the phone or loses signal misses the entry with no warning. Sahi's new stops on the underlying, by contrast, run on the server.

- **Traders ask for:** Run trigger entries on the server, like SL/TP on the underlying, or warn clearly when a trigger is cancelled.
- **Sahi today:** **Partly on Sahi.** Documented: 'Trigger entries are active only while the Sahi app is open and connected to the internet.' ([Sahi source](https://www.sahi.com/faq/options-scalper/trigger-entry-orders-sahi-scalper))
- **Elsewhere:** Kite's alert-triggered orders and Upstox's condition-based orders run on the server
- **When · who:** Entry · Scalper · Order entry & safety
- **Origin:** From Sahi's own FAQ: a gap in a shipped feature, not a trader post
- **Evidence:**
  - Sahi docs: [Sahi FAQ: trigger entry orders in Scalper](https://www.sahi.com/faq/options-scalper/trigger-entry-orders-sahi-scalper)
  - Upstox Community: [Need ATO (alert trigger order) feature in Upstox](https://community.upstox.com/t/need-ato-alert-trigger-order-feature-in-upstox/14855)
  - TradingQnA (Zerodha): [Introducing alert-triggered orders on Kite](https://tradingqna.com/t/introducing-alert-triggered-orders-ato-feature-on-kite/172008)

<a id="P028"></a>

#### P028 · Wrong product type by mistake

Partly on Sahi · Medium impact · 1 source · score 4.0 of 8

Orders placed as the wrong product get auto squared off or carried overnight.

- **Traders ask for:** Clear product defaults and a warning on mismatch.
- **Sahi today:** **Partly on Sahi.** Scalper trades default to intraday, with one-tap conversion. ([Sahi source](https://faq.sahi.com/support/solutions/articles/1060000149409-how-are-orders-and-positions-managed-in-sahi-scalper-))
- **When · who:** Entry · Intraday · Order entry & safety
- **Evidence:**
  - TradingQnA (Zerodha): [MIS orders by mistake](https://tradingqna.com/t/how-can-zerodha-help-on-mis-orders-by-mistake/19027)

<a id="P040"></a>

#### P040 · It's easy to lose track of 1-Tap mode

Check in app · Medium impact · 0 sources · score 3.5 of 8

1-Tap is one global toggle in the top bar, so a trader can misjudge which mode they're in just before clicking.

- **Traders ask for:** Make the current mode unmistakable where the click happens.
- **Sahi today:** **Check in app.** Observed in a Sahi web screenshot; worth testing with traders.
- **When · who:** Entry · Scalper · Order entry & safety
- **Origin:** Observed in a Sahi web screenshot, not reported by traders
- **Evidence:**
  - Sahi web screenshot: Top bar shows '1-Tap OFF' as a single toggle

<a id="P038"></a>

#### P038 · Order popups stay open after a quick order

Check in app · Low impact · 1 source · score 3.5 of 8

After a flash order the premium popup stays open and slows the next one.

- **Traders ask for:** Close or keep the popup, by preference.
- **Sahi today:** **Check in app.** Not documented.
- **When · who:** Entry · Scalper · Order entry & safety
- **Evidence:**
  - MadeForTrade (Dhan): [Flash orders: close popup after success](https://madefortrade.in/t/flash-orders-automatically-close-premium-popup-after-successful-order-placement/94606)

<a id="P039"></a>

#### P039 · Only one login at a time across web and app

Check in app · Low impact · 1 source · score 3.5 of 8

Logging into the app logs traders out of web.

- **Traders ask for:** Simultaneous sessions.
- **Sahi today:** **Check in app.** Not documented.
- **When · who:** Any time · All F&O · Order entry & safety
- **Evidence:**
  - TradingQnA (Zerodha): [New features request (simultaneous login)](https://tradingqna.com/t/new-features-request/152243)

### Option chart & strikes

26 problems, 21 not fully solved on Sahi.

<a id="P041"></a>

#### P041 · The option chart drifts away from ATM

**Top pick** · Not on Sahi · High impact · 3 sources · score 8.0 of 8

As spot moves, the strike on the option chart drifts deep ITM or OTM and traders re-pick it by hand.

- **Traders ask for:** Follow ATM/ITM/OTM automatically, but never switch while a position is open in that strike.
- **Sahi today:** **Not on Sahi.** Sahi's FAQ says to change the second chart's contract by opening the option chain. ([Sahi source](https://www.sahi.com/faq/options-scalper/how-do-i-change-the-option-loaded-in-second-chart))
- **Elsewhere:** Upstox scalper widget has ATM locking
- **When · who:** Entry · Scalper · Option chart & strikes
- **Evidence:**
  - Punch feature board: [Auto-adjust option strike charts with spot](https://punchbuilderslab.featurebase.app/p/feature-request-automatic-adjustment-of-option-strike-charts-based-on)
  - Upstox Community: [Scalper widget adds ATM locking](https://community.upstox.com/t/mighty-mini-introducing-the-scalper-widget-on-tv-charts/10345)
  - MadeForTrade (Dhan): [Strike selection for webhooks from the spot chart](https://madefortrade.in/t/is-there-strike-selection-feature-available-for-option-in-webhooks-to-trade-from-tradingview-spot-chart/13198)

<a id="P049"></a>

#### P049 · No IV chart or IV rank

**Updated** in the fifth pass · Not on Sahi · Medium impact · 7 sources · score 7.0 of 8

Traders want to see how implied volatility moved through the session.

- **This pass:** Fifth pass: Dhan added volatility analysis and ATM IV charts. Sahi's Live Analysis shows the ATM IV as a number.
- **Traders ask for:** An IV chart for the index and strikes, with IV rank or percentile for context.
- **Sahi today:** **Not on Sahi.** Live Analysis in Scalper shows ATM IV and PCR as numbers; IV isn't charted. ([Sahi source](https://www.sahi.com/faq/options-scalper/what-is-live-analysis-section))
- **Elsewhere:** Dhan added an ATM IV chart and IV percentile
- **When · who:** Entry · Option buyer · Option chart & strikes
- **Evidence:**
  - MadeForTrade (Dhan): [IV chart, PCR in option chain](https://madefortrade.in/t/iv-chart-pcr-in-option-chain/32418)
  - TradingQnA (Zerodha): [Live options straddle and IV chart](https://tradingqna.com/t/live-options-straddle-and-iv-chart/93105)
  - TradingQnA (Zerodha): [IV rank and IV percentile](https://tradingqna.com/t/iv-rank-and-iv-percentile/32254)
  - MadeForTrade (Dhan): [IV percentile in Dext T3 (implemented)](https://madefortrade.in/t/implemented-need-iv-percentile-feature-in-dext-t3/91462)
  - MadeForTrade (Dhan): [Option chain ATM IV and IV change](https://madefortrade.in/t/option-chain-atm-iv-and-iv-change/6674)
  - MadeForTrade (Dhan): [Introducing the at-the-money IV chart](https://madefortrade.in/t/introducing-at-the-money-iv-chart-on-options-trader-web/91740)
  - MadeForTrade (Dhan): [Dhan: advanced volatility analysis on Options Trader web](https://madefortrade.in/t/introducing-advanced-volatility-analysis-on-options-trader-web/92467)

<a id="P051"></a>

#### P051 · No price-ladder (DOM) trading

Not on Sahi · Medium impact · 5 sources · score 7.0 of 8

Scalpers want to click a price level on a depth ladder to place or move orders.

- **Traders ask for:** A price ladder with one-click orders.
- **Sahi today:** **Not on Sahi.** Sahi has a market depth panel; ladder trading isn't documented.
- **When · who:** Entry · Scalper · Option chart & strikes
- **Evidence:**
  - TradingQnA (Zerodha): [Request for price ladder feature](https://tradingqna.com/t/request-for-price-ladder-feature/141872)
  - TradingQnA (Zerodha): [Price ladder/tape](https://tradingqna.com/t/price-ladder-tape/125747)
  - MadeForTrade (Dhan): [Price ladder (DOM) enhancement](https://madefortrade.in/t/dext-t3-price-ladder-dom-enhancement/63933)
  - MadeForTrade (Dhan): [Advanced DOM ladder](https://madefortrade.in/t/advanced-dom-ladder-with-volume-profile-market-orders-and-pull-stack-metrics/94550)
  - FYERS Community: [Price ladder trading](https://community.fyers.in/post/price-ladder-trading-5f4010b40fc30d25c5125372)

<a id="P134"></a>

#### P134 · Time decay is invisible until it's lost

Not on Sahi · Medium impact · 4 sources · score 7.0 of 8

Buyers can't see how much premium the position should lose by the close if the index stays put, so theta surprises them.

- **Traders ask for:** Show projected decay to the close and to expiry on the position and the option chart.
- **Sahi today:** **Not on Sahi.** Theta is in Sahi's option chain; a decay projection on positions or charts isn't documented. ([Sahi source](https://www.sahi.com/llms.txt))
- **When · who:** In trade · Option buyer · Option chart & strikes
- **Evidence:**
  - MadeForTrade (Dhan): [Feature request: premium decay vs price chart (Feb 2026)](https://madefortrade.in/t/feature-request-premium-decay-theta-vs-price-chart-for-options/60944)
  - TradingQnA (Zerodha): [Theta decay graph intraday](https://tradingqna.com/t/theta-decay-graph-intraday/5528)
  - TradingQnA (Zerodha): [Theta vs decay in options](https://tradingqna.com/t/theta-vs-decay-in-options-in-sensibull/164596)
  - TradingQnA (Zerodha): [Does theta reduce premium every minute or once a day?](https://tradingqna.com/t/theta-reduces-the-option-price-does-theta-reduce-premium-every-minutes-or-once-in-a-day/8542)

<a id="P046"></a>

#### P046 · Levels drawn on option charts vanish when the contract changes

Not on Sahi · Medium impact · 3 sources · score 7.0 of 8

Analysis drawn on a contract's chart is lost at expiry or when switching strike.

- **Traders ask for:** Carry levels across contracts, or draw on the index and project.
- **Sahi today:** **Not on Sahi.** Not documented.
- **When · who:** Any time · Option buyer · Option chart & strikes
- **Evidence:**
  - FYERS Community: [Analysis erased when monthly futures expire](https://fyers.in/community/fyers-web-szkxivwj/post/request-for-feature-enhancements-and-improvements-on-fyers-platform-j6ffv82Wxk52b9E)
  - TradingQnA (Zerodha): [Historical derivatives charts](https://tradingqna.com/t/historical-derivatives-charts/61250/82)
  - X (via Grok): [Dhan user: drawings disappear after switching charts in a layout](https://x.com/RihanKh64825496/status/2105716174990479416)

<a id="P047"></a>

#### P047 · Expired option charts disappear

Not on Sahi · Medium impact · 3 sources · score 7.0 of 8

Traders can't review or backtest trades on contracts that have expired.

- **Traders ask for:** Historical charts for expired options.
- **Sahi today:** **Not on Sahi.** Not documented.
- **When · who:** After close · Option buyer · Option chart & strikes
- **Evidence:**
  - Zerodha support: [Kite: expired options data not accessible](https://support.zerodha.com/category/trading-and-markets/charts-and-orders/charts/articles/historical-data-for-expired-f-o-contract)
  - FYERS Community: [Need historical option charts](https://fyers.in/community/fyers-web-szkxivwj/post/need-historical-option-chart-in-fyers-tradingview-SKrXHfbTTBE7vdk)
  - TradingQnA (Zerodha): [Historical derivatives charts](https://tradingqna.com/t/historical-derivatives-charts/61250/82)

<a id="P055"></a>

#### P055 · Charts and drawings don't sync across devices

**Updated** in the fifth pass · Check in app · Medium impact · 5 sources · score 6.5 of 8

Drawings saved on the app don't show on web, and settings changes don't carry over.

- **This pass:** Fifth pass: drawing templates now sync, and custom intervals and scripts sync too. Whether the drawings themselves follow the trader to another device still isn't documented. Upstox and Kite users have lost drawings after updates or a cache clear.
- **Third pass:** Asked again on Kite on 5 Nov 2026.
- **Traders ask for:** Cloud-synced charts across app and web.
- **Sahi today:** **Check in app.** Not documented.
- **When · who:** Any time · All F&O · Option chart & strikes
- **Evidence:**
  - Upstox Community: [Feature request: sync drawings across app, web and TV](https://community.upstox.com/t/feature-request/3284)
  - Upstox Community: [Feature requests and suggestions (chart sync)](https://community.upstox.com/t/feature-request-suggestions/821)
  - TradingQnA (Zerodha): [Drawings saved on web don't show in the Kite app (5 Nov 2026)](https://tradingqna.com/t/feature-request/199315)
  - Upstox Community: [Drawings vanished after a release](https://community.upstox.com/t/drawings-have-got-vanished/8759)
  - TradingQnA (Zerodha): [Trendlines disappear when the timeframe changes](https://tradingqna.com/t/trendlines-disappears-when-time-frame-changed/87622)

<a id="P159"></a>

#### P159 · Indicators can't use a higher timeframe than the chart

Check in app · Medium impact · 5 sources · score 6.5 of 8

Scalpers on a 1 or 5-minute chart want the bigger picture too: a 5-minute 20 EMA on a 1-minute chart, RSI for 15 minutes and the day together, or higher-timeframe candles and levels. Today they switch timeframes or apps back and forth. Asked again on Kite on 5 Nov 2026.

- **Traders ask for:** Let any indicator run on a chosen timeframe, and offer higher-timeframe candles or key levels as an overlay.
- **Sahi today:** **Check in app.** Not documented.
- **When · who:** In trade · Scalper · Option chart & strikes
- **Evidence:**
  - TradingQnA (Zerodha): [Kite: set an indicator on a different timeframe than the chart (5 Nov 2026)](https://tradingqna.com/t/feature-request/199315)
  - TradingQnA (Zerodha): [RSI for 15 minutes and 1 day on one chart isn't possible](https://tradingqna.com/t/multi-timeframe-indicators/103496)
  - FYERS Community: [5-minute EMAs on a 1-minute chart, to stop switching to TradingView](https://fyers.in/community/t/new-indicator-required-which-can-plot-moving-average-of-different-timefram/16813)
  - FYERS Community: [Request for higher-timeframe candles as an indicator](https://fyers.in/community/t/10-new-indicators-1-new-charting-tool-all-live/10935)
  - MadeForTrade (Dhan): [One multi-timeframe key levels indicator instead of stacked ones](https://madefortrade.in/t/request-for-a-unified-mtf-key-levels-indicator-pdh-l-pwh-l-pmh-l-to-replace-messy-stacked-pivot-cpr-indicators/94462)

<a id="P157"></a>

#### P157 · Changing strike or lots on the mobile scalper takes a sheet and a confirm

Check in app · Medium impact · 3 sources · score 6.5 of 8

A Dhan user (6 Nov 2026) counts four steps to change a strike in the mobile scalper, and the same again to change lot size; the sheet doesn't close when you tap the chart. Others ask to change quantity straight from the chart.

- **Traders ask for:** + and − controls on the chart to step the strike and the lots, applied instantly.
- **Sahi today:** **Check in app.** Sahi's FAQ says to change the second chart's contract by opening the option chain; quantity comes from saved defaults or the trade panel. ([Sahi source](https://www.sahi.com/faq/options-scalper/how-do-i-change-the-option-loaded-in-second-chart))
- **Elsewhere:** FYERS's mobile scalper added a smarter strike selector (Jun 2026)
- **When · who:** Entry · Scalper · Option chart & strikes
- **Evidence:**
  - MadeForTrade (Dhan): [Mobile scalper: changing strike or lots takes four steps (6 Nov 2026)](https://madefortrade.in/t/suggestions-to-improve-mobile-scalper-mode-ui-and-trading-experience/95656)
  - MadeForTrade (Dhan): [Power Scalper: quantity can't be changed from the chart](https://madefortrade.in/t/introducing-power-scalper-for-option-traders/60750)
  - MadeForTrade (Dhan): [Split-screen request: easier call and put switching (Apr 2026)](https://madefortrade.in/t/need-slipt-screen-option-for-option-buying/63676)

<a id="P048"></a>

#### P048 · No combined premium (straddle) chart

**Updated** in the fifth pass · Partly on Sahi · Medium impact · 7 sources · score 6.0 of 8

Straddle and strangle traders track CE + PE together and want that sum charted live.

- **This pass:** Fifth pass: Strategy Chart (27 Nov) charts a basket as one line, so a straddle can be charted before it's placed. Open positions still can't be charted as one premium.
- **Traders ask for:** Combined premium and multi-straddle charts.
- **Sahi today:** **Partly on Sahi.** Strategy Builder (12 strategies) and Strategy Chart (27 Nov 2026) chart a basket as a single line. Live Analysis shows the ATM straddle price. Open positions aren't charted combined. ([Sahi source](https://www.sahi.com/products/updates/drawing-templates-strategy-builder-strategy-chart-and-trade-markers-on-sahi))
- **When · who:** In trade · Option seller · Option chart & strikes
- **Evidence:**
  - TradingQnA (Zerodha): [Live options straddle and IV chart](https://tradingqna.com/t/live-options-straddle-and-iv-chart/93105)
  - MadeForTrade (Dhan): [Combined premium chart?](https://madefortrade.in/t/combined-premium-chart/12157)
  - MadeForTrade (Dhan): [Multi straddle chart](https://madefortrade.in/t/multi-straddle-chart/13251)
  - FYERS Community: [Dedicated straddle chart](https://fyers.in/community/feedback-feature-requests-it03436p/post/dedicated-straddle-chart-in-instaoptions-vSuN2x9RC9nBvbG)
  - TradingQnA (Zerodha): [Sensibull: live options strategy charts](https://tradingqna.com/t/new-release-live-options-strategy-charts-on-sensibull/108890)
  - Sahi docs: [Sahi update: Strategy Chart (27 Nov 2026)](https://www.sahi.com/products/updates/drawing-templates-strategy-builder-strategy-chart-and-trade-markers-on-sahi)
  - Upstox Community: [Custom spread charts and spread ladders](https://community.upstox.com/t/custom-spread-charts-and-custom-spread-ladders/14979)
  - TradingQnA (Zerodha): [Kite Terminal Mode feedback: straddle chart requested](https://tradingqna.com/t/introducing-terminal-mode-on-kite-beta/191083?page=9)

<a id="P050"></a>

#### P050 · Scalpers want tick charts

Partly on Sahi · Medium impact · 3 sources · score 6.0 of 8

Time-based candles hide the micro moves scalpers trade.

- **Traders ask for:** Tick-based charts.
- **Sahi today:** **Partly on Sahi.** Sahi has seconds charts, not tick charts. ([Sahi source](https://www.sahi.com/llms.txt))
- **When · who:** In trade · Scalper · Option chart & strikes
- **Evidence:**
  - MadeForTrade (Dhan): [Tick chart for scalping](https://madefortrade.in/t/tick-chart-for-scalping-in-tv/1728)
  - TradingQnA (Zerodha): [Where can I find tick chart?](https://tradingqna.com/t/where-i-can-find-tick-chart/6695)
  - TradingQnA (Zerodha): [Tick by tick chart in Zerodha](https://tradingqna.com/t/tick-by-tick-chart-in-zerodha/10348)

<a id="P136"></a>

#### P136 · Indicator settings reset when you switch charts

Partly on Sahi · Medium impact · 3 sources · score 6.0 of 8

Custom indicators and their settings have to be added again after switching symbols. A Sahi user on X reported this.

- **Third pass:** Status changed: Check in app to Partly on Sahi (indicator templates).
- **Traders ask for:** Indicator templates that follow the trader across symbols, layouts and devices.
- **Sahi today:** **Partly on Sahi.** Indicator Templates (Jan 2026) save an indicator setup to apply on any chart and across devices. A Sahi user on X still reported settings not carrying across charts. ([Sahi source](https://www.sahi.com/blogs/what-s-new-on-sahi-indicator-templates-colour-control-and-more-upi-support))
- **When · who:** Any time · All F&O · Option chart & strikes
- **Origin:** Reported by a Sahi user on X, found by a Grok scan; the posts weren't opened to verify
- **Evidence:**
  - X (via Grok): [Sahi user: custom indicator settings don't save across charts](https://x.com/nagashenoy/status/2103827683344097433)
  - X (via Grok): [Dhan user: indicator settings don't appear](https://x.com/GaauraavD/status/2107091192399774082)
  - Upstox Community: [Feature requests: save chart settings as a template](https://community.upstox.com/c/feature-requests/18)

<a id="P160"></a>

#### P160 · Levels can't be placed at an exact price on touch

Check in app · Low impact · 3 sources · score 5.5 of 8

On a phone, a horizontal line lands near the finger, not on the level the trader means, so they drag it again. Some ask to type the price instead.

- **Traders ask for:** Type a price to place or move a level, with snapping to the day's key prices.
- **Sahi today:** **Check in app.** Sahi has a drawing toolbar with magnet (Jun 2026) and pins favourite drawing tools to a floating toolbar (Mar 2026). Typing a level's price isn't documented. ([Sahi source](https://www.sahi.com/blogs/what-s-new-on-sahi-research-notifications-favourite-tools-and-faster-order-entry))
- **When · who:** Pre-market · Intraday · Option chart & strikes
- **Evidence:**
  - Upstox Community: [Chart 360: can't place a horizontal line by entering a price (Apr 2026)](https://community.upstox.com/t/feature-enhancement-request-for-chart-360-platform/15109)
  - TradingQnA (Zerodha): [Draw a horizontal line at an exact price](https://tradingqna.com/t/how-to-draw-horizontal-lines-at-specific-price-in-pi/5270)
  - MadeForTrade (Dhan): [Trend line lands off the intended candles](https://madefortrade.in/t/while-drawing-trend-lines/6063)
  - Sahi docs: [Sahi: favourite drawing tools on a floating toolbar](https://www.sahi.com/blogs/what-s-new-on-sahi-research-notifications-favourite-tools-and-faster-order-entry)

<a id="P058"></a>

#### P058 · The option chain sits outside the trading screen

Solved on Sahi · Medium impact · 3 sources · score 5.0 of 8

Checking the chain means leaving the chart or the order window.

- **Traders ask for:** Option chain inside the trading screen.
- **Sahi today:** **Solved on Sahi.** Scalper 2.0 has the live option chain inside Scalper. ([Sahi source](https://www.sahi.com/blogs/scalper-2-0-the-original-remastered-for-serious-traders))
- **When · who:** Entry · Scalper · Option chart & strikes
- **Evidence:**
  - TradingQnA (Zerodha): [Option chain integration within chart](https://tradingqna.com/t/request-for-enhanced-features-in-kite-chart/177715)
  - FYERS Community: [Option chain and basket buttons missing from toolbar](https://fyers.in/community/t/topside-toolbar-improvement/11296)
  - TradingQnA (Zerodha): [Shortcut to option chain on mobile](https://tradingqna.com/t/mobile-app-feature-suggestion/196843)

<a id="P059"></a>

#### P059 · Index charts show no volume

Solved on Sahi · Medium impact · 3 sources · score 5.0 of 8

Spot indices have no volume of their own, so traders lose a key read.

- **Traders ask for:** Show futures volume on the index chart.
- **Sahi today:** **Solved on Sahi.** Volume bars appear on the Nifty spot chart in the Sahi web screenshot. (Sahi web screenshot)
- **When · who:** In trade · Scalper · Option chart & strikes
- **Evidence:**
  - TradingQnA (Zerodha): [NIFTY50 volume chart](https://tradingqna.com/t/nifty50-volume-chart/60385)
  - TradingQnA (Zerodha): [Nifty50 index volume](https://tradingqna.com/t/nifty50-index-volume/170851)
  - MadeForTrade (Dhan): [Missing volume bars of indexes](https://madefortrade.in/t/missing-volume-bars-of-indexes-on-dhan-tradingview-platform/5970)

<a id="P053"></a>

#### P053 · Price-axis scaling is hard during live market

Not on Sahi · Medium impact · 1 source · score 5.0 of 8

A Sahi user finds it hard to scroll the chart and stretch or squeeze the y-axis while the market is moving.

- **Traders ask for:** Easier axis control during live trading.
- **Sahi today:** **Not on Sahi.** Reported by a Sahi user on Google Play; Sahi replied that feedback was noted. ([Sahi source](https://play.google.com/store/apps/details?id=com.aaritya.sahi_trade_app&hl=en_IN))
- **When · who:** In trade · Scalper · Option chart & strikes
- **Origin:** Reported by a Sahi user
- **Evidence:**
  - Google Play: Sahi review: [Y-axis scaling hard during live market (Sep 2026)](https://play.google.com/store/apps/details?id=com.aaritya.sahi_trade_app&hl=en_IN)

<a id="P056"></a>

#### P056 · No countdown to candle close

Partly on Sahi · Low impact · 4 sources · score 5.0 of 8

Traders time entries to the candle close and want a reliable countdown.

- **Third pass:** New evidence: Kite users want an in-app clock to time candles.
- **Traders ask for:** A visible bar-close countdown.
- **Sahi today:** **Partly on Sahi.** A Sahi user says the countdown setting doesn't show in Scalper mode even when enabled; a review site lists it as missing. ([Sahi source](https://apps.apple.com/in/app/sahi/id6474591146?see-all=reviews&platform=iphone))
- **When · who:** Entry · Scalper · Option chart & strikes
- **Origin:** Reported by a Sahi user
- **Evidence:**
  - FYERS Community: [Countdown to bar close vanishes](https://fyers.in/community/t/countdown-to-bar-close-vanishes-sporadically/24357)
  - App Store: Sahi review: [App Store: countdown to bar close missing in Scalper mode](https://apps.apple.com/in/app/sahi/id6474591146?see-all=reviews&platform=iphone)
  - Review site: [Know Your Brokerage: Sahi review (Jun 2026)](https://knowyourbrokerage.in/sahi/review)
  - TradingQnA (Zerodha): [Kite: an in-app clock for candle timing (Jul 2026)](https://tradingqna.com/t/kite-app-feature-request-time/196425)

<a id="P052"></a>

#### P052 · No order flow or footprint charts

Not on Sahi · Low impact · 2 sources · score 5.0 of 8

Advanced intraday traders want footprint, delta and imbalance views.

- **Traders ask for:** Order flow charts.
- **Sahi today:** **Not on Sahi.** Not in Sahi Charts' documented features. ([Sahi source](https://www.sahi.com/llms.txt))
- **When · who:** In trade · Intraday · Option chart & strikes
- **Evidence:**
  - FYERS Community: [Footprint charts and market profile](https://fyers.in/community/t/feature-request-add-footprint-charts-order-flow-and-market-profile-charts-to-fyers-web/22803)
  - FYERS Community: [Order flow: price-level delta and imbalance colours](https://fyers.in/community/t/improve-order-flow-add-price-level-delta-customizable-imbalance-colors/24388)

<a id="P060"></a>

#### P060 · Indicators missing from the scalper view

Solved on Sahi · Medium impact · 2 sources · score 4.0 of 8

Scalper terminals often lack indicators like VWAP that the main charts have.

- **Traders ask for:** Full indicator set in the scalper.
- **Sahi today:** **Solved on Sahi.** Sahi Scalper has 100+ indicators and 17+ drawing tools. ([Sahi source](https://www.sahi.com/llms.txt))
- **When · who:** In trade · Scalper · Option chart & strikes
- **Evidence:**
  - FYERS Community: [VWAP not available on scalper index chart](https://fyers.in/community/t/fyers-product-recap-june-2026/12293)
  - MadeForTrade (Dhan): [Add TradingView indicators to Power Scalper](https://madefortrade.in/t/please-add-the-tv-dhan-indicators-to-power-scalper/94052)

<a id="P043"></a>

#### P043 · Switching symbols doesn't update spot, CE and PE together

Partly on Sahi · Medium impact · 1 source · score 4.0 of 8

With a spot, CE and PE layout maximised, the watchlist disappears and traders type symbols by hand.

- **Traders ask for:** One click updates all linked charts.
- **Sahi today:** **Partly on Sahi.** Sahi Scalper lets you change the index inside Scalper; linking more charts isn't documented. ([Sahi source](https://sahi.com/faq/options-scalper/what-are-the-key-features-of-the-options-scalper-on-sahi))
- **When · who:** Entry · Scalper · Option chart & strikes
- **Evidence:**
  - FYERS Community: [Linked watchlist navigation for spot/option layouts](https://fyers.in/community/t/subject-request-for-linked-watchlist-navigation-for-spot-option-layouts-on-scalper-terminal/11378)

<a id="P044"></a>

#### P044 · Option positions don't show on a stock's chart

Partly on Sahi · Medium impact · 1 source · score 4.0 of 8

Index charts show option positions, but stock charts don't show positions in that stock's options.

- **Traders ask for:** Show option positions on the underlying's chart.
- **Sahi today:** **Partly on Sahi.** Sahi shows the option position pill on the index chart; stock options aren't confirmed. ([Sahi source](https://www.sahi.com/faq/options-scalper/what-are-the-pills-i-am-seeing-on-the-option-and-index-chart))
- **When · who:** In trade · Option buyer · Option chart & strikes
- **Evidence:**
  - MadeForTrade (Dhan): [Show option strikes positions in stock chart](https://madefortrade.in/t/show-option-strikes-positions-in-stock-chart/92201)

<a id="P057"></a>

#### P057 · Corporate events are missing from charts

Partly on Sahi · Low impact · 2 sources · score 4.0 of 8

Stock option traders want results and other corporate events marked on the chart.

- **Traders ask for:** On-chart event markers.
- **Sahi today:** **Partly on Sahi.** Sahi has news and AI insights, not event markers on charts. ([Sahi source](https://www.sahi.com/llms.txt))
- **When · who:** Pre-market · Option buyer · Option chart & strikes
- **Origin:** Reported by a Sahi user on X, found by a Grok scan; the posts weren't opened to verify
- **Evidence:**
  - FYERS Community: [On-chart corporate events](https://fyers.in/community/t/feature-request-add-combined-up-down-with-volume-rvol-and-on-chart-corporate-events/24445)
  - X (via Grok): [Sahi user: chart shows a gap-down after a split instead of adjusting](https://x.com/VibhorVbn/status/2109528155048591624)

<a id="P061"></a>

#### P061 · OI band percentages aren't labelled

Check in app · Medium impact · 0 sources · score 3.5 of 8

The 20%, 10% and 50% tags on the Nifty bands don't say what they measure.

- **Traders ask for:** Plain labels and a one-line explainer on hover.
- **Sahi today:** **Check in app.** Observed in a Sahi web screenshot.
- **When · who:** In trade · Scalper · Option chart & strikes
- **Origin:** Observed in a Sahi web screenshot, not reported by traders
- **Evidence:**
  - Sahi web screenshot: Unlabelled percentage tags on OI bands

<a id="P042"></a>

#### P042 · CE/PE choice resets when switching index

Check in app · Low impact · 1 source · score 3.5 of 8

Switching Nifty, Bank Nifty and Sensex resets the option side to CE each time.

- **Traders ask for:** Remember the trader's CE/PE and moneyness choice.
- **Sahi today:** **Check in app.** Sahi has a Call/Put switcher on the second chart; persistence isn't documented. ([Sahi source](https://www.sahi.com/faq/options-scalper/how-can-i-quickly-switch-between-call-and-put-in-options-scalper))
- **When · who:** Entry · Scalper · Option chart & strikes
- **Evidence:**
  - MadeForTrade (Dhan): [Option Scalper: retain PE selection when switching indices](https://madefortrade.in/t/vvi-option-scalper-dext-dhan-co-retain-pe-selection-when-switching-indices/94455)

<a id="P045"></a>

#### P045 · Index and option charts run on different timeframes

Solved on Sahi · Medium impact · 0 sources · score 2.0 of 8

Comparing a spot move with the premium's reaction means aligning two candle grids (3m vs 5m in the Sahi web screenshot).

- **Traders ask for:** Sync timeframe and crosshair across both charts.
- **Sahi today:** **Solved on Sahi.** Scalper 2.0 has 'Sync Across Charts'; it's a toggle, and it was off in the Sahi web screenshot. ([Sahi source](https://www.sahi.com/blogs/scalper-2-0-the-original-remastered-for-serious-traders))
- **When · who:** In trade · Scalper · Option chart & strikes
- **Origin:** Observed in a Sahi web screenshot, not reported by traders
- **Evidence:**
  - Sahi web screenshot: Nifty on 3m, put on 5m
  - Sahi docs: [Scalper 2.0: synced dual charts](https://www.sahi.com/blogs/scalper-2-0-the-original-remastered-for-serious-traders)

<a id="P054"></a>

#### P054 · Drawing tool settings aren't saved

**Updated** in the fifth pass · Solved on Sahi · Low impact · 1 source · score 2.0 of 8

A Sahi user asked for Fibonacci settings to be saved, as TradingView does.

- **This pass:** Fifth pass: solved. Drawing templates (27 Nov) save up to five styles per tool, with a default, synced to the account.
- **Traders ask for:** Remember drawing tool settings.
- **Sahi today:** **Solved on Sahi.** Drawing Templates (27 Nov 2026): up to five saved styles per drawing tool, one set as default, synced across devices. ([Sahi source](https://www.sahi.com/products/updates/drawing-templates-strategy-builder-strategy-chart-and-trade-markers-on-sahi))
- **When · who:** Any time · Intraday · Option chart & strikes
- **Origin:** Reported by a Sahi user
- **Evidence:**
  - Google Play: Sahi review: [Save Fibonacci tool settings (Sep 2026)](https://play.google.com/store/apps/details?id=com.aaritya.sahi_trade_app&hl=en_IN)
  - Sahi docs: [Sahi update: Drawing Templates, Strategy Builder, Strategy Chart (27 Nov 2026)](https://www.sahi.com/products/updates/drawing-templates-strategy-builder-strategy-chart-and-trade-markers-on-sahi)

### Risk & discipline

18 problems, 15 not fully solved on Sahi.

<a id="P168"></a>

#### P168 · A long break from F&O takes paperwork, and undoing it takes a tap

Not on Sahi · High impact · 3 sources · score 8.0 of 8

Traders who want weeks away from F&O find that segment switches can be turned back on the next day, while a permanent block needs forms and a letter, or closing the account. One routine: switching F&O off again every morning before the open.

- **Traders ask for:** A self-set F&O break of a week to six months that can't be ended early, with a cooling-off period before F&O comes back.
- **Sahi today:** **Not on Sahi.** Sahi's Kill Switch runs from 30 minutes to the end of the day. A break of weeks or months isn't documented. ([Sahi source](https://blogs.sahi.com/p/new-feature-drop-kill-switch-p-and))
- **Elsewhere:** Groww F&O Pause (can be undone at any time); FYERS switches F&O off instantly but needs income proof and an e-sign to switch it back on
- **When · who:** Any time · All F&O · Risk & discipline
- **Evidence:**
  - TradingQnA (Zerodha): [Deactivate segment permanently](https://tradingqna.com/t/deactivate-segment-permanently/185559)
  - TradingQnA (Zerodha): [How to deactivate F&O permanently?](https://tradingqna.com/t/how-to-deactivate-f-o-account-permanently/119686)
  - TradingQnA (Zerodha): [Curbing gambling addiction forever](https://tradingqna.com/t/curbing-gambling-addiction-forever/174710)

<a id="P169"></a>

#### P169 · Averaging into a losing option isn't flagged

**Updated** in the fifth pass · Not on Sahi · High impact · 3 sources · score 8.0 of 8

Adding lots to a falling option lowers the average price and grows the position just as the trade goes wrong. Traders name it as their costliest habit, and a review of thousands of trades found averaged-down entries lost money even on strong setups.

- **This pass:** Fifth pass: Dhan's Add More (17 Nov) shows the new weighted average before confirming.
- **Traders ask for:** A warning when adding to a losing position, and an optional rule that blocks it.
- **Sahi today:** **Not on Sahi.** The Discipline Score flags trades at twice the usual size or more, a month later. A check when adding to a losing position isn't documented. ([Sahi source](https://www.sahi.com/faq/discipline-score/what-does-the-score-measure))
- **Elsewhere:** Dhan's Add More on positions shows the new weighted average before confirming (Nov 2026)
- **When · who:** In trade · Option buyer · Risk & discipline
- **Evidence:**
  - TradingQnA (Zerodha): [Biggest mistake: averaging a losing trade](https://tradingqna.com/t/what-has-been-your-biggest-mistake-when-trading-your-learning-from-it/6615?page=2)
  - TradingQnA (Zerodha): [Behaviour beats the chart: averaged-down entries were net negative (by a trade-review tool maker)](https://tradingqna.com/t/behaviour-beats-the-chart-what-thousands-of-trades-told-us-about-winning/197638)
  - MadeForTrade (Dhan): [Dhan: simplified order placement on positions](https://madefortrade.in/t/introducing-simplified-order-placement-on-positions-on-dhan-app/96050)

<a id="P071"></a>

#### P071 · Hedge margin benefit depends on which leg goes first

Check in app · High impact · 3 sources · score 7.5 of 8

Selling first blocks full margin, and baskets sent together get rejected because the hedge isn't counted until it trades.

- **Traders ask for:** Baskets that place buy legs first and wait for fills.
- **Sahi today:** **Check in app.** Sahi executes baskets in 1 tap; leg sequencing isn't documented. ([Sahi source](https://www.sahi.com/llms.txt))
- **When · who:** Entry · Option seller · Risk & discipline
- **Evidence:**
  - TradingQnA (Zerodha): [Why full margin for hedge trades?](https://tradingqna.com/t/why-zerodha-asking-for-full-margin-for-hedge-trades/82078)
  - MadeForTrade (Dhan): [Basket order trigger not based on sequence](https://madefortrade.in/t/basket-order-trigger-not-based-on-sequence/56661)
  - TradingQnA (Zerodha): [Allow hedged strategies in basket order](https://tradingqna.com/t/zerodha-please-allow-us-to-execute-hedged-stratergies-in-basket-order/123382)

<a id="P064"></a>

#### P064 · No cap on the number of trades per day

**Top pick** · Partly on Sahi · High impact · 7 sources · score 7.0 of 8

Traders ask for an automatic break after a set number of trades, or a block on new entries after N trades.

- **Fourth pass:** Fourth pass: Dhan's over-trading alert only starts at 15 trades, and users asked for 2 or 3; FYERS users asked for an automatic break after a set number of trades. Kyro now has an Order Count signal, which advises but doesn't block.
- **Traders ask for:** A trade-count limit, with exits still allowed.
- **Sahi today:** **Partly on Sahi.** Kyro has an Order Count signal and a Take a Break signal (seen in Kyro's signal settings in a screenshot shared on X); both advise. The Discipline Score has no overtrading habit, and a hard cap on new entries isn't documented. The Kill Switch can block trading for 30 minutes to the end of the day. ([Sahi source](https://www.sahi.com/blogs/how-to-trade-with-discipline-on-sahi))
- **Elsewhere:** Dhan's Trader's Controls: an over-trading alert from 15 executed trades, with an optional kill switch
- **When · who:** In trade · Scalper · Risk & discipline
- **Evidence:**
  - FYERS Community: [Feature request: an automatic Take a Break after a set number of trades](https://fyers.in/community/t/feature-request-auto-take-a-break-trigger-based-on-trade-count/11447)
  - TradingQnA (Zerodha): [Kill switch after a maximum number of trades](https://tradingqna.com/t/auto-time-based-kill-switch/143389?page=3)
  - MadeForTrade (Dhan): [Discussion: how to stop overtrading](https://madefortrade.in/t/discussion-how-to-stop-overtrading/21138)
  - MadeForTrade (Dhan): [Please introduce max loss per day and max trades per day](https://madefortrade.in/t/please-introduce-max-loss-per-day-max-trades-per-day-features/17449)
  - MadeForTrade (Dhan): [Trader's Controls: over-trading alert from 15 trades; users ask for 2 or 3](https://madefortrade.in/t/now-live-now-trade-better-on-dhan-with-traders-controls/3167)
  - TradingQnA (Zerodha): [A switch to cap the number of trades, like the kill switch](https://tradingqna.com/t/there-should-be-switch-to-control-number-of-trade-like-kill-switch/140978)
  - TradingQnA (Zerodha): [The real reason your strategy isn't working](https://tradingqna.com/t/the-real-reason-your-strategy-isnt-working/195154)

<a id="P065"></a>

#### P065 · Revenge trading after a morning loss

**Top pick** · Partly on Sahi · High impact · 7 sources · score 7.0 of 8

Traders admit they fail to stop after a morning loss and trade all day to win it back.

- **Fourth pass:** Fourth pass: traders describe the fix they want: limits and a 15 to 20 minute no-re-entry rule, set before the open and enforced by the app. Kyro's Take a Break signal advises but doesn't block. Now a top pick.
- **Traders ask for:** Friction after a loss, decided before the session starts.
- **Sahi today:** **Partly on Sahi.** Kyro's Take a Break signal suggests a pause after a loss but doesn't block orders, and the Discipline Score grades 'Don't chase losses' a month later. P&L Protect and the Kill Switch (30 minutes to end of day) cap the day; no automatic cooldown after a single stop-out is documented. ([Sahi source](https://kyro.sahi.com))
- **When · who:** In trade · All F&O · Risk & discipline
- **Evidence:**
  - TradingQnA (Zerodha): [Auto time based kill switch (revenge trading)](https://tradingqna.com/t/auto-time-based-kill-switch/143389)
  - Kite Connect forum: [Toggle kill switch via API to stop overtrading](https://kite.trade/forum/discussion/15095/new-feature-request-toggle-kill-switch-with-api)
  - X (via Grok): [Groww user: a cooldown switch that blocks new orders after a stop-loss](https://x.com/TathaastuVats/status/2107399877697421738)
  - TradingQnA (Zerodha): [Fixed limits and a 15 to 20 minute no-re-entry rule after a loss](https://tradingqna.com/t/how-do-you-control-the-urge-to-take-one-more-trade-after-a-loss/194317)
  - TradingQnA (Zerodha): [Is it your strategy, or 2 to 3 unplanned trades wiping out your week?](https://tradingqna.com/t/be-honest-is-it-really-your-strategy-that-s-failing-or-are-2-3-unplanned-trades-wiping-out-your-whole-week/199491)
  - TradingQnA (Zerodha): [I realised my strategy was fine; I was the problem](https://tradingqna.com/t/i-realised-my-strategy-was-fine-i-was-the-problem/195121)
  - Article: [Futures traders take more afternoon risk after morning losses (Coval and Shumway, 2005)](https://rpc.cfainstitute.org/research/cfa-digest/2005/11/do-behavioral-biases-affect-prices-digest-summary)

<a id="P069"></a>

#### P069 · No P&L exit per strategy

**Top pick** · Partly on Sahi · High impact · 6 sources · score 7.0 of 8

Multi-leg traders want a strategy's legs closed when its combined P&L hits a level, not the whole account's.

- **Traders ask for:** Strategy-level P&L stop, target and trail.
- **Sahi today:** **Partly on Sahi.** P&L Protect works on total P&L across all positions. ([Sahi source](https://www.sahi.com/blogs/introducing-p-and-l-protect-sahi))
- **Elsewhere:** Angel One's Secure Exit is cited in the thread
- **When · who:** In trade · Option seller · Risk & discipline
- **Evidence:**
  - TradingQnA (Zerodha): [Smart exit based on combined position P&L](https://tradingqna.com/t/feature-request-smart-exit-based-on-combined-position-p-l/182267)
  - TradingQnA (Zerodha): [Auto exit for multi-leg strategy on overall P&L](https://tradingqna.com/t/auto-exit-for-multi-leg-options-strategy-based-on-overall-p-l/195859)
  - TradingQnA (Zerodha): [P&L based exit of open positions](https://tradingqna.com/t/feature-request-p-l-based-exit-of-open-positions/175450)
  - MadeForTrade (Dhan): [MTM-based strategy exit with trailing SL](https://madefortrade.in/t/please-add-mtm-based-options-strategy-exit-with-auto-trailing-sl-in-strategy-builder-basket-order/64184)
  - Upstox Community: [P&L exit at the account level](https://community.upstox.com/t/p-l-exit-at-the-account-level/15195)
  - Upstox Community: [MTM stop loss and target](https://community.upstox.com/t/mtm-stop-loss-and-target/11014)

<a id="P149"></a>

#### P149 · Self-limits stop at P&L: no size cap or trading window

Partly on Sahi · High impact · 5 sources · score 7.0 of 8

Traders escalate size after losses and trade outside their best hours. They ask for a hard cap on position size and a lock outside chosen hours, with increases taking effect the next day.

- **Fourth pass:** Fourth pass: FYERS users asked for a per-order lot cap and a sell-only mode, and the Discipline Score now flags doubled size, but only after the month. Raised to High: a size jump after a loss puts money at risk in the moment.
- **Traders ask for:** Max lots per order and per day, and a scheduled trading window, both hard to undo mid-session.
- **Sahi today:** **Partly on Sahi.** P&L Protect and a Kill Switch (30 minutes to end of day) exist. The Discipline Score's 'Keep trade size steady' habit flags trades at twice the usual size or more, a month later; a cap on lots or a scheduled trading window isn't documented. ([Sahi source](https://www.sahi.com/blogs/how-to-trade-with-discipline-on-sahi))
- **When · who:** Pre-market · All F&O · Risk & discipline
- **Evidence:**
  - MadeForTrade (Dhan): [Position size locker for better risk management (May 2026)](https://madefortrade.in/t/position-size-locker-for-better-risk-management/89990)
  - TradingQnA (Zerodha): [Auto time-based kill switch](https://tradingqna.com/t/auto-time-based-kill-switch/143389)
  - FYERS Community: [Take a Break](https://fyers.in/community/blogs-gdppin8d/post/pause-reflect-trade-smarter-with-take-a-break-VJ6gd01XTYjYB5t)
  - FYERS Community: [API support for Kill Switch and Take a Break](https://fyers.in/community/feedback-feature-requests-it03436p/post/request-for-api-support-for-kill-switch-take-a-break-feature-6xRgTStCeh3a2GE)
  - FYERS Community: [Feature request: per-order quantity limit and sell-only mode](https://fyers.in/community/t/feature-request-per-order-quantity-limit-sell-only-mode/11310)

<a id="P165"></a>

#### P165 · A tripped loss limit can be re-armed the same day

**Top pick** · **Updated** in the fifth pass · Partly on Sahi · High impact · 5 sources · score 7.0 of 8

After P&L Protect squares off at the day's loss limit, Sahi lets the trader set it again until 3:15 pm, and the Kill Switch follows only if it was chosen in settings. The limit meant to end the day can restart it. Traders on other platforms ask for limits that can't be loosened mid-session.

- **This pass:** Fifth pass: FYERS' Take a Break halts new trades for the day at a P&L level and can't be overridden.
- **Traders ask for:** Limits set before the open, any loosening taking effect the next session, and trading locked for the day once the loss limit hits.
- **Sahi today:** **Partly on Sahi.** P&L Protect counts realised and unrealised P&L and squares off at the limit. Its FAQ says it can be re-applied until 3:15 pm after a trigger, and the Kill Switch engages only if the trader set it to. ([Sahi source](https://www.sahi.com/faq/p-and-l-protect))
- **Elsewhere:** Dhan's P&L Exit can switch on the kill switch for the rest of the day; FYERS Take a Break can't be overridden
- **When · who:** In trade · All F&O · Risk & discipline
- **Evidence:**
  - FYERS Community: [A max loss per day that stops trading, a weekly cap, and no edits mid-session](https://fyers.in/community/product-feedbacks/post/control-emotion-building-habits-uOPedoGUUd92Uc0)
  - TradingQnA (Zerodha): [How do you control the urge to take one more trade after a loss?](https://tradingqna.com/t/how-do-you-control-the-urge-to-take-one-more-trade-after-a-loss/194317)
  - TradingQnA (Zerodha): [Max loss kill switch please!](https://tradingqna.com/t/max-loss-kill-switch-please/128742)
  - MadeForTrade (Dhan): [Kill switch auto activation](https://madefortrade.in/t/kill-switch-auto-activation/46304)
  - Sahi docs: [Sahi FAQ: P&L Protect](https://www.sahi.com/faq/p-and-l-protect)
  - FYERS Community: [FYERS: what is Take a Break in Smart Exit?](https://support.fyers.in/portal/en/kb/articles/what-is-take-a-break-in-smart-exit)

<a id="P072"></a>

#### P072 · The day's P&L is always on screen

Not on Sahi · Medium impact · 4 sources · score 7.0 of 8

The P&L pill sits in the top bar all session. Traders elsewhere ask to hide rupee P&L, or show only % or points, because watching it pushes them into revenge trades and early exits. Zerodha added Privacy Mode for that reason.

- **Fourth pass:** Fourth pass: what began as a hypothesis now has trader requests behind it, and Zerodha's Privacy Mode as precedent. Raised to Medium.
- **Traders ask for:** Let traders hide rupee P&L during the session, or show it in points or % instead.
- **Sahi today:** **Not on Sahi.** The P&L pill is always visible in the top bar (seen in a Sahi web screenshot). A way to hide it or switch to points isn't documented.
- **Elsewhere:** Zerodha's Privacy Mode hides P&L on Kite to curb overtrading (Aug 2024)
- **When · who:** In trade · All F&O · Risk & discipline
- **Evidence:**
  - Sahi web screenshot: P&L pill in the top bar
  - TradingQnA (Zerodha): [An option to hide P&L in the Positions tab](https://tradingqna.com/t/is-it-possible-to-provide-an-option-to-hide-pnl-in-the-positions-tab-if-user-wants/168078)
  - TradingQnA (Zerodha): [Hide rupee P&L and show only % return](https://tradingqna.com/t/feature-request-option-to-hide-p-l-and-display-only-return-in-holdings/195443)
  - TradingQnA (Zerodha): [Privacy Mode feedback](https://tradingqna.com/t/privacy-mode-feedback/171598)
  - Article: [YourStory: Zerodha introduces Privacy Mode to hide real-time P&L changes](https://yourstory.com/2024/08/zerodha-privacy-mode-hide-real-time-pl-changes-overtrading)

<a id="P170"></a>

#### P170 · Nothing asks "is this my setup?" before an entry

Not on Sahi · Medium impact · 4 sources · score 7.0 of 8

Traders who curb revenge trades describe asking one question before each entry, such as 'is this my setup, or am I trying to recover?', and writing down the reason. Apps record the order, not the reason, so plan and action can't be compared later.

- **Traders ask for:** An optional one-tap reason or short checklist at entry, saved with the trade and never shown on exits.
- **Sahi today:** **Not on Sahi.** Kyro reviews past trades from order data. A reason or checklist captured at entry isn't documented. ([Sahi source](https://kyro.sahi.com))
- **When · who:** Entry · All F&O · Risk & discipline
- **Evidence:**
  - TradingQnA (Zerodha): [One question before each entry: my setup, or recovery?](https://tradingqna.com/t/how-do-you-control-the-urge-to-take-one-more-trade-after-a-loss/194317)
  - TradingQnA (Zerodha): [Essential journal columns, including the reason for the trade](https://tradingqna.com/t/what-r-the-essential-columns-one-must-have-in-her-trading-journal/808)
  - MadeForTrade (Dhan): [Trading journal: how do you do it?](https://madefortrade.in/t/trading-journal-how-do-you-do-it/3479)
  - FYERS Community: [Add notes (feature request)](https://fyers.in/community/t/add-notes/16719)

<a id="P062"></a>

#### P062 · No automatic daily max-loss stop

**Updated** in the fifth pass · Solved on Sahi · High impact · 6 sources · score 6.0 of 8

Traders ask for trading to stop by itself at a set daily loss, because they don't press the kill switch in the moment.

- **This pass:** Fifth pass: a caveat from Sahi's FAQ. If a position can't be squared off at the trigger, for example an illiquid contract with no buyer, the Kill Switch may not follow.
- **Traders ask for:** Auto exit and lock at a daily loss limit.
- **Sahi today:** **Solved on Sahi.** Sahi's P&L Protect caps the day's loss and can trigger the Kill Switch. ([Sahi source](https://www.sahi.com/blogs/introducing-p-and-l-protect-sahi))
- **When · who:** In trade · All F&O · Risk & discipline
- **Evidence:**
  - TradingQnA (Zerodha): [Max loss kill switch please!](https://tradingqna.com/t/max-loss-kill-switch-please/128742)
  - TradingQnA (Zerodha): [Auto time based kill switch](https://tradingqna.com/t/auto-time-based-kill-switch/143389)
  - TradingQnA (Zerodha): [Kill switch feature](https://tradingqna.com/t/kill-switch-feature/190325)
  - TradingQnA (Zerodha): [Auto kill switch in Zerodha](https://tradingqna.com/t/auto-kill-switch-in-zerodha/142996)
  - TradingQnA (Zerodha): [Automated loss-based kill switch](https://tradingqna.com/t/add-some-new-features/193351)
  - TradingQnA (Zerodha): [Max loss auto square off feature](https://tradingqna.com/t/max-loss-auto-square-off-feature/67449)
  - Sahi docs: [Sahi FAQ: will the Kill Switch always activate after a P&L Protect trigger?](https://www.sahi.com/faq/p-and-l-protect/will-the-kill-switch-always-activate-after-a-p-and-l-protect-trigger)

<a id="P068"></a>

#### P068 · A loss alert without a forced exit

Partly on Sahi · Medium impact · 4 sources · score 6.0 of 8

Some traders want a loud alert or an 'exit all?' prompt at a set loss, not an automatic exit.

- **Traders ask for:** MTM alerts and a one-tap exit prompt at a threshold.
- **Sahi today:** **Partly on Sahi.** P&L Protect exits automatically; an alert-only mode isn't documented. ([Sahi source](https://www.sahi.com/blogs/introducing-p-and-l-protect-sahi))
- **Elsewhere:** Upstox lets traders choose P&L alerts, auto square-off, or both (Feb 2026)
- **When · who:** In trade · All F&O · Risk & discipline
- **Evidence:**
  - TradingQnA (Zerodha): [Alert based on MTM](https://tradingqna.com/t/can-zerodha-create-an-alert-based-on-mtm/118593)
  - TradingQnA (Zerodha): [How to place stop loss for MTM?](https://tradingqna.com/t/how-to-place-stop-loss-for-mtm/88843)
  - TradingQnA (Zerodha): [Kill switch feature (nudge at max loss)](https://tradingqna.com/t/kill-switch-feature/190325)
  - Upstox Community: [Product update Feb 2026: P&L alerts and auto square-off](https://community.upstox.com/t/product-update-feb-2026-smarter-workflows-for-a-recovering-market/14111)

<a id="P166"></a>

#### P166 · Daily limits reset every morning, with no weekly or monthly cap

Not on Sahi · Medium impact · 2 sources · score 6.0 of 8

A daily loss limit can be hit five days in a row. Traders ask for weekly and monthly loss caps that keep F&O locked until the period ends, set in advance and not editable mid-period.

- **Traders ask for:** Weekly and monthly loss limits that block new F&O entries until the period resets.
- **Sahi today:** **Not on Sahi.** P&L Protect works on the day and resets daily. A weekly or monthly limit isn't documented. ([Sahi source](https://www.sahi.com/blogs/introducing-p-and-l-protect-sahi))
- **When · who:** Pre-market · All F&O · Risk & discipline
- **Evidence:**
  - FYERS Community: [A weekly loss cap alongside a daily one](https://fyers.in/community/product-feedbacks/post/control-emotion-building-habits-uOPedoGUUd92Uc0)
  - TradingQnA (Zerodha): [Auto time based kill switch: requests for daily and monthly loss limits](https://tradingqna.com/t/auto-time-based-kill-switch/143389)

<a id="P167"></a>

#### P167 · Limits are easy to undo when no one else is in the loop

Not on Sahi · Medium impact · 2 sources · score 6.0 of 8

Some traders hand their login to a family member, who returns it only after a cooldown they agreed in advance, because they don't trust themselves to keep a limit. Dhan's kill switch once needed a chosen 'Trade Buddy' to approve unlocking it; users asked for that to be optional, and it was made optional.

- **Traders ask for:** An optional trusted contact who must approve loosening a limit or ending a break early.
- **Sahi today:** **Not on Sahi.** Sahi's Kill Switch can't be reversed once set. Loosening P&L Protect or any other limit needs no one else's approval, and a trusted contact isn't documented. ([Sahi source](https://www.sahi.com/blogs/how-to-trade-with-discipline-on-sahi))
- **Elsewhere:** Dhan's Trade Buddy: an OTP sent to a chosen contact unlocks the kill switch (now optional)
- **When · who:** Any time · All F&O · Risk & discipline
- **Evidence:**
  - TradingQnA (Zerodha): [A family member holds the login until a pre-set cooldown ends](https://tradingqna.com/t/how-do-you-control-the-urge-to-take-one-more-trade-after-a-loss/194317)
  - MadeForTrade (Dhan): [Trader's Controls: Trade Buddy unlocks the kill switch by OTP](https://madefortrade.in/t/now-live-now-trade-better-on-dhan-with-traders-controls/3167)

<a id="P070"></a>

#### P070 · Exits close legs in an unsafe order

Check in app · High impact · 1 source · score 5.5 of 8

Closing the hedge before the short leg can spike margin; one trader wrote a script to close shorts first.

- **Traders ask for:** Auto-sequence multi-leg exits.
- **Sahi today:** **Check in app.** Not documented for Sahi's baskets or Kill Switch.
- **When · who:** Exit · Option seller · Risk & discipline
- **Evidence:**
  - TradingQnA (Zerodha): [Smart exit thread (close shorts before longs)](https://tradingqna.com/t/feature-request-smart-exit-based-on-combined-position-p-l/182267)

<a id="P063"></a>

#### P063 · No profit lock on the day's P&L

Solved on Sahi · Medium impact · 2 sources · score 4.0 of 8

Traders want to lock in part of a good day, including a positive stop level.

- **Traders ask for:** A trailing profit floor on total P&L.
- **Sahi today:** **Solved on Sahi.** P&L Protect supports targets, profit floors and trailing. ([Sahi source](https://www.sahi.com/blogs/introducing-p-and-l-protect-sahi))
- **When · who:** In trade · All F&O · Risk & discipline
- **Evidence:**
  - MadeForTrade (Dhan): [Add profit protection to P&L exit](https://madefortrade.in/t/add-profit-protection-to-p-l-exit-with-trailing/58871)
  - MadeForTrade (Dhan): [Allow positive P&L stop-loss](https://madefortrade.in/t/allow-positive-p-l-stop-loss/92484)

<a id="P066"></a>

#### P066 · Kill switches can be undone in the heat of the moment

Solved on Sahi · Medium impact · 1 source · score 3.0 of 8

If a kill switch can be quickly turned back on, it defeats its purpose.

- **Traders ask for:** A lock that holds until the next session.
- **Sahi today:** **Solved on Sahi.** Sahi's Kill Switch can't be reversed: trading stays blocked until the chosen period ends or the day resets. ([Sahi source](https://www.sahi.com/blogs/how-to-trade-with-discipline-on-sahi))
- **When · who:** In trade · All F&O · Risk & discipline
- **Evidence:**
  - TradingQnA (Zerodha): [Auto time based kill switch (quick toggle defeats purpose)](https://tradingqna.com/t/auto-time-based-kill-switch/143389)

<a id="P067"></a>

#### P067 · Kill switch can't target options alone

Partly on Sahi · Low impact · 1 source · score 3.0 of 8

Traders want to block options but keep futures open.

- **Traders ask for:** Kill switch by instrument type.
- **Sahi today:** **Partly on Sahi.** Sahi's Kill Switch works per segment (equity, F&O). ([Sahi source](https://blogs.sahi.com/p/new-feature-drop-kill-switch-p-and))
- **When · who:** In trade · All F&O · Risk & discipline
- **Evidence:**
  - TradingQnA (Zerodha): [Separate kill switch for futures and options](https://tradingqna.com/t/must-have-tool-if-you-use-zerodha-for-options-trading/113159?page=6)

### Positions & P&L

12 problems, 9 not fully solved on Sahi.

<a id="P080"></a>

#### P080 · Premium doesn't move with the index, and nobody explains why

**Top pick** · **Updated** in the fifth pass · Not on Sahi · High impact · 5 sources · score 8.0 of 8

Buyers ask why premium falls while Nifty is flat, or barely moves when Nifty does.

- **This pass:** Fifth pass: new threads ask the same question in 2026: why a call falls while the stock rises.
- **Traders ask for:** Live P&L attribution: index move, time decay and IV.
- **Sahi today:** **Not on Sahi.** Greeks are in Sahi's chain; no live attribution on positions. ([Sahi source](https://www.sahi.com/llms.txt))
- **When · who:** In trade · Option buyer · Positions & P&L
- **Evidence:**
  - TradingQnA (Zerodha): [No movement in option premium](https://tradingqna.com/t/no-movement-in-option-premium/172412)
  - TradingQnA (Zerodha): [Why is option premium not moving?](https://tradingqna.com/t/help-why-option-premium-is-not-moving/25310)
  - TradingQnA (Zerodha): [Why is my option position showing a loss?](https://tradingqna.com/t/why-my-stock-option-position-is-showing-the-loss/11201)
  - TradingQnA (Zerodha): [Theta decay graph intraday](https://tradingqna.com/t/theta-decay-graph-intraday/5528)
  - TradingQnA (Zerodha): [Why do some calls fall even when the stock rises?](https://tradingqna.com/t/why-do-some-call-options-fall-even-when-the-stock-price-rises-well-before-expiry/191300)

<a id="P127"></a>

#### P127 · P&L marks illiquid options at a stale last trade

Not on Sahi · Medium impact · 5 sources · score 7.0 of 8

Position P&L uses the last traded price. In thin strikes that can sit far from the bid you'd actually get, so P&L and MTM swing or mislead.

- **Traders ask for:** Show exit-value P&L at the bid or ask next to LTP P&L, and flag when the two diverge.
- **Sahi today:** **Not on Sahi.** Not documented.
- **When · who:** In trade · All F&O · Positions & P&L
- **Evidence:**
  - TradingQnA (Zerodha): [Why platforms need best bid/ask P&L, not just LTP](https://tradingqna.com/t/this-is-why-enterprise-trading-platforms-need-best-bid-ask-p-l-calculation-not-just-ltp/197916)
  - TradingQnA (Zerodha): [What is the difference between P&L and MTM](https://tradingqna.com/t/what-is-difference-between-p-l-and-mtm/97411)
  - TradingQnA (Zerodha): [Mismatch between actual premium and what it should be on expiry](https://tradingqna.com/t/mismatch-between-actual-premium-price-what-it-should-be-on-expiry/131991)
  - TradingQnA (Zerodha): [Confusing P&L in positions](https://tradingqna.com/t/confusing-p-l-in-positions/34193)
  - TradingQnA (Zerodha): [Confused about M2M loss in option selling](https://tradingqna.com/t/confused-about-m2m-loss-in-option-selling/107876)

<a id="P142"></a>

#### P142 · No intraday P&L curve

**Updated** in the fifth pass · Not on Sahi · Medium impact · 5 sources · score 7.0 of 8

Traders want to see how the day's P&L moved, including the peak they gave back, not just the closing number.

- **This pass:** Fifth pass: Upstox added a Position P&L Graph (11 Nov) and Dhan web a live day P&L curve, alongside FYERS.
- **Traders ask for:** An intraday P&L curve with entries and exits marked.
- **Sahi today:** **Not on Sahi.** Not documented; Sahi's P&L Calendar shows daily totals.
- **Elsewhere:** FYERS positions P&L curve; Upstox Position P&L Graph (Nov 2026); Dhan web live day P&L
- **When · who:** After close · All F&O · Positions & P&L
- **Evidence:**
  - TradingQnA (Zerodha): [MTM graph in app and trading journal](https://tradingqna.com/t/mtm-graph-in-app-trading-journal/184037)
  - TradingQnA (Zerodha): [MTM graph as a feature](https://tradingqna.com/t/mtm-graph-as-a-feature/188420)
  - TradingQnA (Zerodha): [Feature request: P&L span bar](https://tradingqna.com/t/feature-request-p-l-span-bar/192482)
  - FYERS Community: [Positions P&L curve launched](https://fyers.in/community/blogs-gdppin8d/post/positions-p-l-curve-your-trading-day-explained-R13qFsTHxAgc1H8)
  - MadeForTrade (Dhan): [Dhan web: live P&L tracking for the day](https://madefortrade.in/t/introducing-live-p-l-tracking-for-the-day-on-dhan-web-dear-traders/94975)

<a id="P184"></a>

#### P184 · Corporate actions change the contract under an open position

**New** in the fifth pass · Not on Sahi · Medium impact · 5 sources · score 7.0 of 8

Extraordinary dividends move strikes overnight: a 130 call becomes a 125.80 call, futures prices drop by the dividend, and the position carries over. In 2026 this hit INFY, COALINDIA, CANBK, ITC, BPCL and NMDC. Stocks also leave F&O: POLYCAB contracts end on 30 Dec 2026. Traders read about it in forum threads, not at the position.

- **Traders ask for:** A notice on affected positions before the ex-date or exit date, with the old and new strike and price.
- **Sahi today:** **Not on Sahi.** Not documented. Sahi's FAQs on corporate actions cover pledged shares only.
- **When · who:** Pre-market · All F&O · Positions & P&L
- **Evidence:**
  - TradingQnA (Zerodha): [F&O adjustments in INFY for an extraordinary dividend (Nov 2026)](https://tradingqna.com/t/adjustments-in-f-o-contracts-of-infy-on-account-of-extraordinary-dividend-november-2026/199220)
  - TradingQnA (Zerodha): [F&O adjustments in COALINDIA (Nov 2026)](https://tradingqna.com/t/adjustments-in-f-o-contracts-of-coalindia-on-account-of-extraordinary-dividend-november-2026/199232)
  - TradingQnA (Zerodha): [F&O adjustments in CANBK (2026)](https://tradingqna.com/t/adjustments-in-f-o-contracts-of-canbk-on-account-of-extraordinary-dividend-2026/194014)
  - TradingQnA (Zerodha): [Discontinuation of F&O contracts in POLYCAB](https://tradingqna.com/t/discontinuation-of-f-o-contracts-in-polycab/198792)
  - MadeForTrade (Dhan): [Corporate action adjustment of F&O contracts for Vedanta](https://madefortrade.in/t/corporate-action-adjustment-of-f-o-contracts-for-vedanta-limited-vedl/26342)

<a id="P079"></a>

#### P079 · Realised and unrealised P&L are blended

**Updated** in the fifth pass · Check in app · Medium impact · 4 sources · score 6.5 of 8

After closing and re-opening positions, traders can't see P&L for what's open now.

- **This pass:** Fifth pass: average-price confusion is everywhere: FYERS users found three P&L numbers for one trade, and Dhan showed a wrong price on a reversed position. Sahi's FAQ says partial exits don't change the buy average.
- **Traders ask for:** Separate realised and unrealised P&L.
- **Sahi today:** **Check in app.** Trade-level tracking helps; the split isn't documented. ([Sahi source](https://sahi.com/faq/options-scalper/what-are-the-key-features-of-the-options-scalper-on-sahi))
- **When · who:** In trade · Intraday · Positions & P&L
- **Evidence:**
  - Upstox Community: [P&L for unrealised positions](https://community.upstox.com/t/profit-loss-for-unrealised-positions/8975)
  - MadeForTrade (Dhan): [P&L showing logic](https://madefortrade.in/t/p-l-showing-logic/91876)
  - TradingQnA (Zerodha): [FYERS: one trade, three different P&L numbers](https://tradingqna.com/t/warning-severe-ledger-calculation-flaw-on-fyers-1-trade-3-completely-different-p-l-numbers/193401)
  - MadeForTrade (Dhan): [Incorrect P&L for a reversed futures position](https://madefortrade.in/t/incorrect-pnl-for-reversed-futures-position/60863)
  - Sahi docs: [Sahi FAQ: how is the buy average calculated for F&O?](https://www.sahi.com/faq/pricing-and-brokerage/buy-average-fno-trades-sahi)

<a id="P073"></a>

#### P073 · An averaged price hides the current trade's P&L

Solved on Sahi · High impact · 5 sources · score 6.0 of 8

Re-trading the same strike averages the price, so a new trade shows a loss from an earlier one and traders exit early.

- **Traders ask for:** P&L per trade, not averaged per contract.
- **Sahi today:** **Solved on Sahi.** Sahi tracks each trade separately at the trade level. ([Sahi source](https://sahi.com/faq/options-scalper/what-are-the-key-features-of-the-options-scalper-on-sahi))
- **When · who:** In trade · Scalper · Positions & P&L
- **Evidence:**
  - MadeForTrade (Dhan): [Averaging issue on charts](https://madefortrade.in/t/live-trailing-p-l-points-and-auto-long-short-tool-to-fix-averaging-issue-on-charts/90926)
  - MadeForTrade (Dhan): [P&L showing logic](https://madefortrade.in/t/p-l-showing-logic/91876)
  - MadeForTrade (Dhan): [Features requested: per-trade P&L](https://madefortrade.in/t/features-requested/60449)
  - TradingQnA (Zerodha): [MTM loss after re-entering a trade](https://tradingqna.com/t/why-does-it-show-mtm-loss-when-i-re-enter-a-future-trade-even-after-square-off-intraday/11026)
  - Upstox Community: [P&L for currently open positions only](https://community.upstox.com/t/profit-loss-for-unrealised-positions/8975)

<a id="P078"></a>

#### P078 · Positions can't be grouped by strategy

Partly on Sahi · Medium impact · 2 sources · score 5.0 of 8

Traders running several strategies can't see each one's P&L separately.

- **Traders ask for:** Strategy-wise grouping and P&L.
- **Sahi today:** **Partly on Sahi.** Sahi's option selling terminal tracks positions instrument-wise. ([Sahi source](https://www.sahi.com/llms.txt))
- **When · who:** In trade · Option seller · Positions & P&L
- **Evidence:**
  - MadeForTrade (Dhan): [Strategy-wise position grouping and P&L](https://madefortrade.in/t/request-for-strategy-wise-position-grouping-and-p-l-management-in-dhan/94439)
  - X: [Kite extension adds grouping](https://x.com/chartians/status/1909486363516481865)

<a id="P076"></a>

#### P076 · Mark-to-market swings confuse option sellers

Not on Sahi · Medium impact · 1 source · score 5.0 of 8

Sellers don't understand M2M losses on positions they expect to profit from at expiry.

- **Traders ask for:** Explain M2M in context, on the position.
- **Sahi today:** **Not on Sahi.** Not documented.
- **When · who:** In trade · Option seller · Positions & P&L
- **Evidence:**
  - TradingQnA (Zerodha): [Confused about M2M loss in option selling](https://tradingqna.com/t/confused-about-m2m-loss-in-option-selling/107876)

<a id="P074"></a>

#### P074 · P&L shown only in rupees, not points

Check in app · Low impact · 2 sources · score 4.5 of 8

Scalpers plan in points and want P&L in points too.

- **Traders ask for:** A points view of P&L.
- **Sahi today:** **Check in app.** Not documented.
- **When · who:** In trade · Scalper · Positions & P&L
- **Evidence:**
  - MadeForTrade (Dhan): [Features requested: P&L in points](https://madefortrade.in/t/features-requested/60449)
  - MadeForTrade (Dhan): [Live trailing P&L points](https://madefortrade.in/t/live-trailing-p-l-points-and-auto-long-short-tool-to-fix-averaging-issue-on-charts/90926)

<a id="P077"></a>

#### P077 · P&L disappears when traders leave the screen

Solved on Sahi · Medium impact · 2 sources · score 4.0 of 8

Traders want P&L and positions visible while doing anything else; some install browser extensions for a status bar.

- **Traders ask for:** Persistent P&L and margin visibility.
- **Sahi today:** **Solved on Sahi.** SAHI Pulse floats live P&L over other apps; a P&L pill sits in the web top bar. ([Sahi source](https://www.sahi.com/blogs/scalper-2-0-the-original-remastered-for-serious-traders))
- **When · who:** In trade · All F&O · Positions & P&L
- **Evidence:**
  - MadeForTrade (Dhan): [Persistent P&L visibility and position tracking on charts](https://madefortrade.in/t/request-for-persistent-p-l-visibility-and-position-tracking-on-charts-mtf-holding/63618)
  - X: [Chrome extension adds a margin and P&L status bar to Kite](https://x.com/chartians/status/1909486363516481865)

<a id="P164"></a>

#### P164 · Fills aren't marked on the chart

Solved on Sahi · Low impact · 3 sources · score 4.0 of 8

Traders who re-enter the same strike want to see each buy and sell where it happened on the chart, not just an average price.

- **Traders ask for:** Buy and sell markers at each fill, with quantity and price.
- **Sahi today:** **Solved on Sahi.** Execution Marks (30 Oct 2026) draw each fill as an arrow labelled quantity @ price. They survive refreshes, device switches and timeframe changes, and reset daily. ([Sahi source](https://www.sahi.com/blogs/ai-market-trends-and-execution-marks))
- **Elsewhere:** FYERS and Dhan show executions on their TradingView charts
- **When · who:** After exit · Scalper · Positions & P&L
- **Evidence:**
  - TradingQnA (Zerodha): ['Show My Trades' markers on the chart](https://tradingqna.com/t/feature-suggestion-wouldn-t-it-be-great-for-casual-investors-if-zerodha-added-a-show-my-trades/180444)
  - FYERS Community: [Buy and sell arrows on the chart](https://fyers.in/community/t/buy-sell-symbol-in-chart/16020)
  - TradingQnA (Zerodha): [Mark the executed price on the chart](https://tradingqna.com/t/beta-version-of-updated-tradingview-charts-on-kite/154430)
  - Sahi docs: [Sahi: AI Market Trends and Execution Marks](https://www.sahi.com/blogs/ai-market-trends-and-execution-marks)

<a id="P075"></a>

#### P075 · Positions lack the day's change

Check in app · Low impact · 1 source · score 3.5 of 8

F&O positions don't show today's LTP change or total gain versus yesterday's close.

- **Traders ask for:** Day change on the positions screen.
- **Sahi today:** **Check in app.** Not documented.
- **When · who:** In trade · Intraday · Positions & P&L
- **Evidence:**
  - MadeForTrade (Dhan): [Important basic features missing in F&O open positions](https://madefortrade.in/t/important-basic-features-missing-in-f-o-open-positions/92649)

### Costs & margin

14 problems, 13 not fully solved on Sahi.

<a id="P123"></a>

#### P123 · Margin calls arrive by SMS and email, not on the trading screen

**Updated** in the fifth pass · Not on Sahi · High impact · 5 sources · score 8.0 of 8

A trader on Do Not Disturb missed the SMS and email, and the broker's risk desk squared off part of the position at 102% margin use within minutes.

- **This pass:** Fifth pass: Sahi's FAQ says the margin shortfall statement is emailed in the evening, and asks traders to watch Funds themselves.
- **Traders ask for:** A persistent margin-use meter in the trading screen, with an in-app warning before risk square-off and a stated grace window.
- **Sahi today:** **Not on Sahi.** 'The margin statement email is sent in the evening'; traders are asked to watch the Funds section. No in-app shortfall warning is documented. ([Sahi source](https://www.sahi.com/faq/margin-and-leverage/will-i-receive-an-alert-for-margin-shortfall))
- **When · who:** In trade · Option seller · Costs & margin
- **Evidence:**
  - TradingQnA (Zerodha): [Request for an improved margin alert system (Jul 2025)](https://tradingqna.com/t/request-for-improved-margin-alert-system/184544)
  - TradingQnA (Zerodha): [Auto square-off due to inadequate margin](https://tradingqna.com/t/auto-square-off-due-to-inadequate-margin/53223)
  - TradingQnA (Zerodha): [What if RMS fails](https://tradingqna.com/t/what-if-rms-fails/65570)
  - FYERS Community: [All about margin shortfall and penalties](https://fyers.in/community/blogs-gdppin8d/post/all-about-margin-shortfall-and-penalties-43uqimldm7tGuwV)
  - Sahi docs: [Sahi FAQ: will I receive an alert for margin shortfall?](https://www.sahi.com/faq/margin-and-leverage/will-i-receive-an-alert-for-margin-shortfall)
  - FYERS Community: [Haircuts change with volatility; a fall in pledged shares can trigger a shortfall](https://support.fyers.in/portal/en/kb/articles/what-is-a-haircut-and-how-does-it-impact-the-pledge-margin)

<a id="P081"></a>

#### P081 · Charges eat scalper profits, unseen at trade time

**Top pick** · Partly on Sahi · High impact · 3 sources · score 7.0 of 8

A trader doing 5 or 6 Bank Nifty option trades a day said charges ate almost 60% of his profit.

- **Fourth pass:** Fourth pass: charges are now a graded habit in Sahi's Discipline Score, but the figure a trader could act on still arrives after the day.
- **Traders ask for:** Show charges and net P&L live, per trade and per day.
- **Sahi today:** **Partly on Sahi.** The P&L Calendar shows charges per trade after the day, and the Discipline Score grades 'Keep charges low' as a share of the money won and lost, monthly. Charges still aren't shown live or before the order; a separate calculator is on the website. ([Sahi source](https://blogs.sahi.com/p/new-feature-drop-kill-switch-p-and))
- **When · who:** In trade · Scalper · Costs & margin
- **Evidence:**
  - TradingQnA (Zerodha): [How do you manage your charges](https://tradingqna.com/t/how-do-you-manage-your-charges/164857)
  - FYERS Community: [Scalper: real-time charges next to gross P&L](https://fyers.in/community/t/critical-bug-report-feature-requests-for-the-fyers-scalper-terminal/11474)
  - MadeForTrade (Dhan): [Intraday P&L with all charges](https://madefortrade.in/t/for-intraday-traders-pnl-with-all-charges-including-brokerage/1003)

<a id="P152"></a>

#### P152 · Pledged collateral can't fund option buying

**Updated** in the fifth pass · Not on Sahi · Medium impact · 6 sources · score 7.0 of 8

Traders with pledged holdings can't use that margin to buy options, so cash sits idle or they sell holdings.

- **This pass:** Fifth pass: Sahi's FAQ confirms collateral can fund intraday equity, futures and option writing, not option buying. FYERS allows it since June 2026.
- **Traders ask for:** Allow collateral for option buying within risk limits, and show what's usable.
- **Sahi today:** **Not on Sahi.** Collateral margin covers intraday equity, futures and option writing, not option buying (Sahi FAQ). ([Sahi source](https://www.sahi.com/faq/pledge/what-can-i-use-the-collateral-margin-for))
- **Elsewhere:** FYERS lets clients buy options with collateral margin
- **When · who:** Entry · Option buyer · Costs & margin
- **Evidence:**
  - TradingQnA (Zerodha): [No logic to restrict option buying with pledged margin](https://tradingqna.com/t/no-sense-or-no-logic-to-restrict-option-buying-with-pledged-share-margin/74721)
  - TradingQnA (Zerodha): [Margin from pledged securities for buying options](https://tradingqna.com/t/margin-from-pledged-securities-for-buying-options/138292)
  - TradingQnA (Zerodha): [Collateral margin for MIS options buying](https://tradingqna.com/t/collateral-margin-use-for-mis-options-buying/148018)
  - TradingQnA (Zerodha): [Option buying with collateral resulted in a margin call](https://tradingqna.com/t/option-buying-with-collateral-result-in-margin-call/188181)
  - FYERS Community: [Buy options using collateral margin on FYERS](https://fyers.in/community/t/buy-options-using-collateral-margin-on-fyers/12295)
  - Sahi docs: [Sahi FAQ: what can I use the collateral margin for?](https://www.sahi.com/faq/pledge/what-can-i-use-the-collateral-margin-for)
  - FYERS Community: [FYERS product recap, June 2026: collateral for option buying](https://fyers.in/community/t/fyers-product-recap-june-2026/12293)

<a id="P182"></a>

#### P182 · Advance tax on F&O profit is left to the trader

**New** in the fifth pass · Not on Sahi · Medium impact · 5 sources · score 7.0 of 8

F&O profit has no TDS, so a profitable trader owes advance tax each quarter, 75% of the year's estimate by 15 December, or pays interest. Traders ask how to estimate it after charges; Zerodha now gives a quarterly tax P&L on the advance-tax dates.

- **Traders ask for:** A running estimate of tax due on realised F&O profit, net of charges, with the next due date.
- **Sahi today:** **Not on Sahi.** A Tax P&L report is in Statements. An advance-tax estimate or reminder isn't documented. ([Sahi source](https://www.sahi.com/faq/reports-pandl-and-statements/how-do-i-download-my-commodity-tax-pandl-report))
- **Elsewhere:** Zerodha's quarterly tax P&L, aligned to advance-tax dates
- **When · who:** After close · All F&O · Costs & margin
- **Evidence:**
  - TradingQnA (Zerodha): [In F&O, after charges, do I have to pay advance tax?](https://tradingqna.com/t/in-f-o-after-charge-deduction-i-have-to-pay-advance-tax/157170)
  - TradingQnA (Zerodha): [Understanding advance tax](https://tradingqna.com/t/understanding-of-advance-tax/150502)
  - TradingQnA (Zerodha): [Ask me anything about advance tax](https://tradingqna.com/t/ask-me-anything-about-advance-tax/161925)
  - TradingQnA (Zerodha): [Interest on advance tax](https://tradingqna.com/t/interest-on-advance-tax/173286)
  - TradingQnA (Zerodha): [Tax reports to simplify filing, FY2025-26](https://tradingqna.com/t/tax-reports-to-simplify-filing-your-taxes-fy2025-26/196386)

<a id="P124"></a>

#### P124 · Margin shortfall penalties show up a day later

**Updated** in the fifth pass · Not on Sahi · Medium impact · 4 sources · score 7.0 of 8

Peak and end-of-day margin shortfalls attract exchange penalties that traders only discover in the next day's ledger.

- **This pass:** Fifth pass: Sahi's FAQ confirms the gap: the exchange reports the penalty at T+5 and it reaches the ledger at T+6.
- **Traders ask for:** Flag a shortfall in real time and show the penalty it would trigger before the day ends.
- **Sahi today:** **Not on Sahi.** Penalties are reported by the exchange at T+5 and posted to the ledger at T+6, with a provisional block (Sahi FAQ). No warning at the time of the shortfall. ([Sahi source](https://www.sahi.com/faq/margin-and-leverage/i-had-sufficient-margin-in-my-account-when-i-took-the-position-so-why-was-i-still-charged-a-penalty))
- **When · who:** After close · Option seller · Costs & margin
- **Evidence:**
  - TradingQnA (Zerodha): [Provisional margin shortfall for F&O positions](https://tradingqna.com/t/provisional-margin-shortfall-for-f-o-positions/171698)
  - TradingQnA (Zerodha): [Margin requirements and margin penalty](https://tradingqna.com/t/margin-requirements-and-margin-penalty/172185)
  - TradingQnA (Zerodha): [Peak margin penalty by SEBI](https://tradingqna.com/t/peak-margin-penalty-by-sebi/111724)
  - TradingQnA (Zerodha): [Peak and EOD upfront margin penalty changes](https://tradingqna.com/t/peak-and-eod-upfront-margin-penalty-changes-from-may-2-2023/146585)
  - Sahi docs: [Sahi FAQ: why was I charged a penalty when I had enough margin?](https://www.sahi.com/faq/margin-and-leverage/i-had-sufficient-margin-in-my-account-when-i-took-the-position-so-why-was-i-still-charged-a-penalty)

<a id="P156"></a>

#### P156 · Sliced orders pay brokerage per slice, and freeze limits keep moving

**Updated** in the fifth pass · Check in app · Medium impact · 6 sources · score 6.5 of 8

Orders above the freeze limit are split into slices, and each slice is charged as an order. One FYERS trader paid ₹460 instead of ₹240 for six trades. NSE raised Nifty's freeze limit to 3,510 on 5 Oct 2026 and cut it back to 1,800 on 2 Nov, so the slice count for the same order changes month to month.

- **This pass:** Fifth pass: freeze limits moved a third time since October: BANKNIFTY and FINNIFTY changed again on 1 Dec 2026. Sahi's app splits large orders; its Trade API rejects them.
- **Traders ask for:** Before placing, show how many slices the order becomes and the total brokerage, and track freeze-limit changes automatically.
- **Sahi today:** **Check in app.** Sahi splits orders above the freeze limit in the app and keeps a table of old and new limits. The Trade API rejects them instead. The slice count and cost before placing aren't documented. ([Sahi source](https://www.sahi.com/faq/placing-orders-on-exchanges/fno-freeze-limit-order-splitting-sahi))
- **When · who:** Entry · Scalper · Costs & margin
- **Evidence:**
  - FYERS Community: [Sliced orders charged per slice: ₹460 brokerage for six trades](https://fyers.in/community/t/issue-with-excessive-brokerage-charges-in-bo-orders/21464)
  - TradingQnA (Zerodha): [Kite order slicing: brokerage is charged per slice](https://tradingqna.com/t/new-features-on-the-order-window-order-slicing-market-protection-more/179984)
  - TradingQnA (Zerodha): [NSE revises index freeze limits again from 2 Nov 2026](https://tradingqna.com/t/nse-again-revises-index-f-o-quantity-freeze-limits-from-november-2-2026/199206)
  - Article: [Tradejini: index freeze limits raised from 5 Oct 2026](https://www.tradejini.com/blogs/new-quantity-freeze-limits-for-index-fo-from-october-5)
  - MadeForTrade (Dhan): [A 600-quantity bracket order created 16 stop and target orders](https://madefortrade.in/t/introducing-iceberg-orders-now-slice-and-execute-large-orders-on-dhan/2585)
  - Article: [Zerodha bulletin: quantity freeze limits from 1 Dec 2026](https://zerodha.com/marketintel/bulletin/464015/quantity-freeze-limits-for-indices-from-december-01-2026)
  - Sahi docs: [Sahi FAQ: freeze-limit order splitting](https://www.sahi.com/faq/placing-orders-on-exchanges/fno-freeze-limit-order-splitting-sahi)

<a id="P087"></a>

#### P087 · Forgetting to exit costs an auto square-off fee and a bad fill

**Updated** in the fifth pass · Check in app · Medium impact · 5 sources · score 6.5 of 8

Traders get charged and filled poorly when the broker auto squares off near the close.

- **This pass:** Fifth pass: the fee is documented (₹50 plus tax per order), but four Sahi pages now give four square-off times (3:10, 3:20, 3:25 and, from 7 Dec, 3:36 pm). A reminder before square-off still isn't documented.
- **Third pass:** F&O close moves to 3:45 pm on 7 Dec 2026, with expiring index contracts at 3:30 pm.
- **Traders ask for:** A heads-up before auto square-off, with a one-tap exit.
- **Sahi today:** **Check in app.** Auto square-off costs ₹50 plus tax per order. Square-off times differ across Sahi's FAQs and the CAS 2.0 update; no reminder is documented. ([Sahi source](https://www.sahi.com/faq/placing-orders-on-exchanges/what-is-auto-square-off-and-when-does-sahi-automatically-square-off-intraday-positions))
- **When · who:** Exit · Intraday · Costs & margin
- **Evidence:**
  - TradingQnA (Zerodha): [Auto square off always shells out losses](https://tradingqna.com/t/auto-square-off-always-shells-out-losses/51395)
  - TradingQnA (Zerodha): [Auto square off charge levied](https://tradingqna.com/t/auto-square-off-charge-levied-for-zerodhas-time-3-00-pm/37131)
  - TradingQnA (Zerodha): [Intraday options auto square off doubt](https://tradingqna.com/t/intraday-options-auto-square-off-doubt/93444)
  - TradingQnA (Zerodha): [MIS auto square-off timings extended (Dec 2025)](https://tradingqna.com/t/mis-auto-square-off-timings-extended/189855)
  - Article: [Zerodha: MIS square-off at 3:26 pm for F&O since 3 Aug 2026](https://zerodha.com/z-connect/general/everything-you-need-to-know-about-closing-auction-session-cas)
  - Sahi docs: [Sahi FAQ: auto square-off time and charge](https://www.sahi.com/faq/placing-orders-on-exchanges/what-is-auto-square-off-and-when-does-sahi-automatically-square-off-intraday-positions)
  - Sahi docs: [Sahi update: intraday square-off from 7 Dec](https://www.sahi.com/products/updates/cas-2-0-new-market-closing-times-for-f-and-o-from-7-december-2026)

<a id="P086"></a>

#### P086 · Unclear when margin and profits are usable again

Partly on Sahi · Medium impact · 9 sources · score 6.0 of 8

Traders can't tell when premium received or blocked margin becomes usable again.

- **Third pass:** New evidence: an ongoing Dhan thread (Oct 2026) on orders rejected while released margin catches up.
- **Traders ask for:** Show what's usable now and when the rest frees up.
- **Sahi today:** **Partly on Sahi.** The Funds pill shows available margin, not the release timeline. ([Sahi source](https://www.sahi.com/blogs/scalper-2-0-the-original-remastered-for-serious-traders))
- **When · who:** After exit · All F&O · Costs & margin
- **Evidence:**
  - TradingQnA (Zerodha): [Where does pending used margin go?](https://tradingqna.com/t/where-does-pending-used-margin-go/163135)
  - TradingQnA (Zerodha): [F&O margin release](https://tradingqna.com/t/f-o-margin-release/127515)
  - TradingQnA (Zerodha): [MIS margin release intraday](https://tradingqna.com/t/mis-margin-release-intraday/190306)
  - Article: [FYERS: why you can't always reuse premium received](https://support.fyers.in/portal/en/kb/articles/why-can-t-i-always-reuse-the-option-premium-received)
  - TradingQnA (Zerodha): [Intraday profit not showing in funds](https://tradingqna.com/t/intraday-profit-not-showing-in-fund/142634)
  - TradingQnA (Zerodha): [Intraday profits not reflecting](https://tradingqna.com/t/intraday-profits-not-reflecting/146586)
  - TradingQnA (Zerodha): [Booking profits in options, T+1 settlement and a new position](https://tradingqna.com/t/booking-profits-in-options-settlement-t-1-and-new-position/151021)
  - MadeForTrade (Dhan): [Realised intraday profit in options usable the same day](https://madefortrade.in/t/realised-intraday-profit-in-options-can-be-used-on-the-same-day/9084)
  - MadeForTrade (Dhan): [Orders fail because margin from a closed position isn't released yet (Oct 2026)](https://madefortrade.in/t/margin-update-delay-at-zerodha-dhan-ongoing-conversation/46839?page=4)

<a id="P084"></a>

#### P084 · Margin and charges are missing from the order window

Partly on Sahi · Medium impact · 4 sources · score 6.0 of 8

Traders who skip confirmation never see charges, and margin isn't next to the order.

- **Third pass:** Note corrected: Sahi's mobile Scalper already shows margin per side; the open gap is charges.
- **Traders ask for:** Margin needed, margin available and charges on the order window.
- **Sahi today:** **Partly on Sahi.** Sahi's Funds pill shows available margin, and the mobile Scalper shows the margin needed under Buy and Sell (seen in a Sahi app screenshot). Charges still aren't shown before the order. ([Sahi source](https://www.sahi.com/blogs/scalper-2-0-the-original-remastered-for-serious-traders))
- **When · who:** Entry · All F&O · Costs & margin
- **Evidence:**
  - Upstox Community: [Available margin and charges on the order window](https://community.upstox.com/t/feature-request-suggestions/821)
  - X: [Kite extension adds a margin status bar](https://x.com/chartians/status/1909486363516481865)
  - MadeForTrade (Dhan): [Margin required on the floating scalper (Jun 2026)](https://madefortrade.in/t/floating-scalper-upgrade/90533)
  - MadeForTrade (Dhan): [Margin needed in the floating scalper widget (Oct 2026)](https://madefortrade.in/t/feature-request-margin-visibility-enhancements-and-real-time-p-l-amount-on-sl-and-tp-on-tv-dhan-co/95460)
  - Sahi app screenshot: Sahi mobile Scalper shows margin under Buy and Sell

<a id="P082"></a>

#### P082 · Breakeven isn't shown before entry

Not on Sahi · Medium impact · 2 sources · score 6.0 of 8

Traders don't see how far price must move just to cover costs and premium.

- **Traders ask for:** Breakeven at entry, in points.
- **Sahi today:** **Not on Sahi.** Not documented on the scalper.
- **When · who:** Entry · Option buyer · Costs & margin
- **Evidence:**
  - TradingQnA (Zerodha): [Kite app feature requests (breakeven per strike)](https://tradingqna.com/t/zerodha-kite-app-features-requests/193939)
  - MadeForTrade (Dhan): [Brokerage calculator inside the app](https://madefortrade.in/t/brokerage-calculator-integration-inside-dhan-app/24997)

<a id="P146"></a>

#### P146 · F&O turnover and tax reports confuse traders

Check in app · Low impact · 5 sources · score 5.5 of 8

Traders can't work out F&O turnover for tax filing, and report methodology changes leave them unsure which number to use.

- **Traders ask for:** A tax-ready F&O summary that shows turnover and how it was calculated.
- **Sahi today:** **Check in app.** Not documented.
- **When · who:** After close · All F&O · Costs & margin
- **Evidence:**
  - TradingQnA (Zerodha): [How to calculate turnover from F&O trading](https://tradingqna.com/t/how-to-calculate-turnover-from-f-o-trading/186287)
  - TradingQnA (Zerodha): [ITR filing confused with turnover](https://tradingqna.com/t/itr-filing-confused-with-turnover/41451)
  - TradingQnA (Zerodha): [Options turnover methodology change causing problems](https://tradingqna.com/t/change-in-methodology-used-for-options-turnover-calculation-in-tax-p-l-report-causing-problems/136105)
  - TradingQnA (Zerodha): [F&O P&L annual global statement confusion](https://tradingqna.com/t/f-o-p-l-annual-global-statement-confused/181081)
  - MadeForTrade (Dhan): [Tax P&L report summary statements](https://madefortrade.in/t/dhan-reports-tax-p-l-report-summary-statements/1144)

<a id="P085"></a>

#### P085 · Margin changes with direction and other positions, unexplained

Not on Sahi · Medium impact · 1 source · score 5.0 of 8

A seller saw put and call margins swing with market direction and suspected bias.

- **Traders ask for:** Explain why margin is what it is, in plain words.
- **Sahi today:** **Not on Sahi.** Not documented.
- **When · who:** Entry · Option seller · Costs & margin
- **Evidence:**
  - TradingQnA (Zerodha): [Option selling margin requirement keeps changing](https://tradingqna.com/t/option-selling-margin-requirement-continuous-change/147680)

<a id="P163"></a>

#### P163 · Withdrawals take a day

**Updated** in the fifth pass · Solved on Sahi · Low impact · 3 sources · score 4.0 of 8

A Sahi reviewer asks for fast withdrawal like Dhan's, credited in one to two hours. Brokers usually pay out only the previous day's clear balance, and pending trades can block instant withdrawal.

- **This pass:** Fifth pass: solved. The Instant Withdrawal limit rose to ₹5 lakh on 13 Nov.
- **Traders ask for:** Same-day withdrawal of the clear balance, with a clear time for when the money lands.
- **Sahi today:** **Solved on Sahi.** Instant Withdrawal up to ₹5 lakh (13 Nov 2026); regular withdrawals placed by 4 pm arrive by 10 pm. ([Sahi source](https://www.sahi.com/products/updates/alerts-on-indicators-discipline-score-instant-withdrawal-and-market-depth-on-sahi))
- **Elsewhere:** Dhan and FYERS offer instant withdrawal
- **When · who:** After close · All F&O · Costs & margin
- **Origin:** Reported by a Sahi user
- **Evidence:**
  - App Store: Sahi review: [App Store: asks for fast withdrawal like Dhan's](https://apps.apple.com/in/app/sahi/id6474591146?see-all=reviews&platform=iphone)
  - FYERS support: [Only the previous day's clear balance is withdrawable](https://support.fyers.in/portal/en/kb/articles/why-am-i-not-able-to-withdraw-funds-transferred-on-the-same-day)
  - FYERS Community: [Instant withdrawal blocked by pending trades](https://fyers.in/community/t/instant-cash-withdrawals-and-seamless-bank-linking/12212)
  - Sahi docs: [Sahi update: Instant Withdrawal limit raised to ₹5 lakh](https://www.sahi.com/products/updates/alerts-on-indicators-discipline-score-instant-withdrawal-and-market-depth-on-sahi)

<a id="P083"></a>

#### P083 · The brokerage calculator lives outside the app

Partly on Sahi · Low impact · 1 source · score 3.0 of 8

Traders leave the app to estimate costs.

- **Traders ask for:** Cost estimates inside the order flow.
- **Sahi today:** **Partly on Sahi.** Sahi's brokerage calculator is on the website. ([Sahi source](https://www.sahi.com/llms.txt))
- **When · who:** Entry · All F&O · Costs & margin
- **Evidence:**
  - MadeForTrade (Dhan): [Brokerage calculator integration inside Dhan app](https://madefortrade.in/t/brokerage-calculator-integration-inside-dhan-app/24997)

### Alerts

10 problems, 9 not fully solved on Sahi.

<a id="P088"></a>

#### P088 · Alerts can't place the order

Not on Sahi · High impact · 5 sources · score 8.0 of 8

An alert fires, then the trader still opens the order window and types; they want one tap from the notification.

- **Traders ask for:** Actionable alerts with a pre-filled order.
- **Sahi today:** **Not on Sahi.** Super Alerts notify only. ([Sahi source](https://www.sahi.com/blogs/scalper-2-0-the-original-remastered-for-serious-traders))
- **Elsewhere:** Upstox OTO; Kite has Alert Triggered Orders
- **When · who:** Entry · Scalper · Alerts
- **Evidence:**
  - TradingQnA (Zerodha): [One-click order from a notification](https://tradingqna.com/t/notifications-from-kite/160621)
  - TradingQnA (Zerodha): [Sentinel still needs a manual click](https://tradingqna.com/t/options-order-placement-based-on-underlying-stock-index/70180)
  - Upstox Community: [Upstox OTO: trigger places the order](https://community.upstox.com/t/new-feature-alert-automate-your-moves-with-one-triggers-other-oto/13764)
  - FYERS Community: [Request to add Alert Trigger Orders](https://fyers.in/community/feedback-feature-requests-it03436p/post/request-to-add-ato-alert-trigger-order-feature-C33IuEidFxiWXhX)
  - TradingQnA (Zerodha): [Introducing Alert Triggered Orders on Kite](https://tradingqna.com/t/introducing-alert-triggered-orders-ato-feature-on-kite/172008)

<a id="P148"></a>

#### P148 · Fills, stops and rejections all sound the same

Check in app · Medium impact · 7 sources · score 6.5 of 8

Scalpers watch the chart, not the order book, and ask for distinct sounds when an order fills, a stop hits or an order is rejected. Others want sounds off on desktop.

- **Traders ask for:** Distinct, configurable sounds and haptics for fill, stop, target and rejection.
- **Sahi today:** **Check in app.** Not documented.
- **When · who:** In trade · Scalper · Alerts
- **Evidence:**
  - MadeForTrade (Dhan): [Order notification sound](https://madefortrade.in/t/order-notification-sound/358)
  - MadeForTrade (Dhan): [Order execution tone for Dhan web](https://madefortrade.in/t/order-execution-tone-for-dhan-web/995)
  - MadeForTrade (Dhan): [Alert sound beep](https://madefortrade.in/t/alert-sound-beep/21196)
  - MadeForTrade (Dhan): [Custom notification sound for iOS and Android](https://madefortrade.in/t/custom-notification-sound-for-ios-android-app/35902)
  - TradingQnA (Zerodha): [Kite request: sound alerts for executed orders](https://tradingqna.com/t/kite-request-sound-alerts-for-orders-executed/113915)
  - TradingQnA (Zerodha): [Kite order complete notification sound](https://tradingqna.com/t/kite-order-complete-notification-sound/82566)
  - TradingQnA (Zerodha): [Disable order notification sounds on desktop](https://tradingqna.com/t/disable-order-notification-sounds-zerodha-desktop/185358)

<a id="P090"></a>

#### P090 · Alerts are too quiet or too short to notice

Check in app · Medium impact · 3 sources · score 6.5 of 8

Alert sounds are easy to miss while watching charts, and discipline alerts often land on a page the trader isn't looking at: Dhan users said loss and over-trading alerts showed only on the orders page, or as a bubble when the app opened.

- **Fourth pass:** Fourth pass: discipline alerts have the same problem as price alerts. Dhan users missed loss and over-trading alerts shown only on the orders page.
- **Traders ask for:** Louder, longer, customisable alert sounds, and discipline alerts on the chart in use, with haptics and a push when the app is in the background.
- **Sahi today:** **Check in app.** Not documented for price alerts. Kyro's Take a Break, Protect the Gains and Order Count signals exist; how they reach a trader mid-trade isn't documented.
- **When · who:** In trade · Scalper · Alerts
- **Evidence:**
  - MadeForTrade (Dhan): [Make price alerts louder](https://madefortrade.in/t/can-you-make-price-alerts-more-louder/1230)
  - FYERS Community: [Alert sound too short to notice](https://fyers.in/community/t/options-to-modify-the-alert-sound-as-its-so-short-to-notice/24411)
  - MadeForTrade (Dhan): [Trader's Controls: loss and over-trading alerts missed on mobile](https://madefortrade.in/t/now-live-now-trade-better-on-dhan-with-traders-controls/3167)

<a id="P093"></a>

#### P093 · Order execution notifications are unreliable

**Updated** in the fifth pass · Check in app · Medium impact · 3 sources · score 6.5 of 8

Traders miss fill confirmations, and some lost the order-complete sound.

- **This pass:** Fifth pass: more reports of fills with no notification, and of sounds that stop even when enabled.
- **Traders ask for:** Reliable fill notifications and sounds.
- **Sahi today:** **Check in app.** Not documented.
- **When · who:** In trade · All F&O · Alerts
- **Evidence:**
  - MadeForTrade (Dhan): [Issue with push notifications for order execution](https://madefortrade.in/t/issue-with-push-notifications-for-order-execution/6889)
  - TradingQnA (Zerodha): [Order complete sound missing](https://tradingqna.com/t/notifications-from-kite/160621)
  - TradingQnA (Zerodha): [Kite order-complete sound stopped](https://tradingqna.com/t/kite-order-complete-notification-sound/82566)

<a id="P139"></a>

#### P139 · Your own script can't alert or be tested

Partly on Sahi · Medium impact · 7 sources · score 6.0 of 8

Traders who write indicators want them to fire alerts and to test a rule on past data. TradingView's free NSE data turned 15 minutes delayed in Sept 2026, pushing chart users to broker charts.

- **Traders ask for:** Alerts from custom scripts, and a simple backtest of a trader's own rule.
- **Sahi today:** **Partly on Sahi.** Sahi runs custom scripts as indicators, but its FAQ says scripts can't trigger alerts, define strategies or backtest. ([Sahi source](https://www.sahi.com/faq/what-is-not-supported-yet/can-my-script-trigger-alerts))
- **Elsewhere:** FYERS Automate added backtesting (beta)
- **When · who:** Any time · Intraday · Alerts
- **Evidence:**
  - TradingQnA (Zerodha): [TradingView data now delayed for free users (Sep 2026)](https://tradingqna.com/t/why-is-no-one-talking-about-this-tradingview-data-delay/198284)
  - FYERS Community: [NSE data delayed on TradingView: what you can do (Sep 2026)](https://fyers.in/community/t/nse-data-delayed-on-tradingview-here-s-what-you-can-do/24313)
  - MadeForTrade (Dhan): [Pine Script support](https://madefortrade.in/t/pine-script-support/17738)
  - MadeForTrade (Dhan): [Pine Script in the Dhan TradingView layout](https://madefortrade.in/t/pine-script-feature-in-dhan-tradingview-layout/15625)
  - TradingQnA (Zerodha): [Backtesting my manual strategy](https://tradingqna.com/t/backtesting-my-manual-strategy/136810)
  - TradingQnA (Zerodha): [Backtest custom options strategies candle by candle](https://tradingqna.com/t/any-platform-to-backtest-custom-options-strategies-candle-by-candle/195781)
  - MadeForTrade (Dhan): [Backtesting](https://madefortrade.in/t/backtesting-future/7226)

<a id="P094"></a>

#### P094 · No alerts on OI changes

Partly on Sahi · Medium impact · 4 sources · score 6.0 of 8

Traders want to be told when open interest spurts at a strike.

- **Traders ask for:** OI change and OI spurt alerts.
- **Sahi today:** **Partly on Sahi.** Sahi's Options OI Buildup screen shows this live; alerts aren't documented. ([Sahi source](https://www.sahi.com/blogs/what-s-new-on-sahi-2))
- **When · who:** In trade · Option buyer · Alerts
- **Evidence:**
  - TradingQnA (Zerodha): [Open interest spurt alert](https://tradingqna.com/t/open-interest-spurt-alert-in-streak/83124)
  - TradingQnA (Zerodha): [Open interest scanner](https://tradingqna.com/t/open-interest-scanner/41040)
  - Upstox Community: [Trending OI and option spurts](https://community.upstox.com/t/feature-request-trending-oi-and-option-spurts-on-discover-page/6485)
  - MadeForTrade (Dhan): [Customisable trending OI with PCR](https://madefortrade.in/t/request-to-build-customizable-trending-oi-with-pcr-in-dext/94622)

<a id="P091"></a>

#### P091 · Product notifications interrupt trading

Check in app · Medium impact · 2 sources · score 5.5 of 8

Promotional and product pop-ups appear during market hours, and 5 to 10 alerts can cover the screen.

- **Traders ask for:** Quiet hours for non-trading notifications.
- **Sahi today:** **Check in app.** Not documented.
- **When · who:** In trade · All F&O · Alerts
- **Evidence:**
  - FYERS Community: [Annoying notifications](https://fyers.in/community/t/annoying-notifications/24390)
  - Upstox Community: [Notifications fill the screen](https://community.upstox.com/t/revamped-option-chain-mtm-positions-view-exit-all-and-more/8007)

<a id="P089"></a>

#### P089 · Only price alerts, not indicator alerts

**Updated** in the fifth pass · Solved on Sahi · Medium impact · 4 sources · score 5.0 of 8

Traders want alerts on RSI, MACD, moving average crosses, Supertrend, VWAP and volume breakouts.

- **This pass:** Fifth pass: solved. Alerts on 133 indicators shipped on 13 Nov, firing once or once per bar.
- **Traders ask for:** Indicator alerts across timeframes.
- **Sahi today:** **Solved on Sahi.** Alerts on indicators (13 Nov 2026): 133 indicators, once or once per bar, with expiry and a note. ([Sahi source](https://www.sahi.com/products/updates/alerts-on-indicators-discipline-score-instant-withdrawal-and-market-depth-on-sahi))
- **When · who:** Entry · Intraday · Alerts
- **Evidence:**
  - MadeForTrade (Dhan): [Indicator-based alerts](https://madefortrade.in/t/suggestion-for-indicator-based-alerts-feature/89749)
  - MadeForTrade (Dhan): [VWAP alerts request](https://madefortrade.in/t/vwap-alerts-request/63245)
  - FYERS Community: [Alert functionality improvement](https://fyers.in/community/t/alert-functionality-improvement/17022)
  - MadeForTrade (Dhan): [Setting alerts on a ray or trendline](https://madefortrade.in/t/setting-alerts-on-ray-or-trendline/45728)
  - Sahi docs: [Sahi update: alerts on indicators, instant withdrawal, market depth (13 Nov 2026)](https://www.sahi.com/products/updates/alerts-on-indicators-discipline-score-instant-withdrawal-and-market-depth-on-sahi)

<a id="P138"></a>

#### P138 · Alerts fire once, then have to be recreated

Check in app · Medium impact · 1 source · score 4.5 of 8

A price alert at a level traders watch every day goes off once and disappears.

- **Traders ask for:** Recurring alerts across days, with a cool-off, an end date or a trigger count.
- **Sahi today:** **Check in app.** Super Alerts' repeat behaviour isn't documented. ([Sahi source](https://www.sahi.com/blogs/whats-new-on-sahi-super-alerts))
- **Elsewhere:** Dhan says its Technical Alerts can repeat
- **When · who:** Any time · All F&O · Alerts
- **Evidence:**
  - MadeForTrade (Dhan): [Continuous alert (Sep 2026)](https://madefortrade.in/t/continuous-alert/94219)

<a id="P092"></a>

#### P092 · Alerts can't be set from the chart on mobile

Check in app · Low impact · 1 source · score 3.5 of 8

Setting an alert means leaving the chart.

- **Traders ask for:** Create alerts directly on the chart.
- **Sahi today:** **Check in app.** Super Alerts live in the Scalper banner; chart creation isn't documented. ([Sahi source](https://www.sahi.com/blogs/scalper-2-0-the-original-remastered-for-serious-traders))
- **When · who:** Entry · Intraday · Alerts
- **Evidence:**
  - MadeForTrade (Dhan): [Add alerts directly from charts on mobile](https://madefortrade.in/t/option-to-add-alerts-directly-from-charts-in-mobile-other-platforms/64060)

### Option chain & data

11 problems, 10 not fully solved on Sahi.

<a id="P101"></a>

#### P101 · Buyers overpay for premium before events

**Updated** in the fifth pass · Partly on Sahi · High impact · 5 sources · score 7.0 of 8

Buyers enter before results or elections and lose to the IV drop afterwards; some argue implied volatility has run well above realised moves for months.

- **This pass:** Fifth pass: 2026 posts show the same pattern on RBI and Budget days: straddle buyers lose to the IV drop even on the right side.
- **Traders ask for:** Show IV versus normal and event proximity at entry.
- **Sahi today:** **Partly on Sahi.** IV is in Sahi's chain; no event or IV warning on the scalper. ([Sahi source](https://www.sahi.com/llms.txt))
- **When · who:** Entry · Option buyer · Option chain & data
- **Evidence:**
  - Upstox Community: [What happens when IV crashes after events](https://community.upstox.com/t/what-happens-when-iv-crashes-after-earnings-or-major-events-and-how-to-trade-it/12047)
  - TradingQnA (Zerodha): [Learnings from trading elections](https://tradingqna.com/t/learnings-from-trading-elections/165438)
  - X: [Implied vs realised: long straddles in the red for 17 months](https://x.com/optionsstraderr/status/2062197989943513434)
  - TradingQnA (Zerodha): [This week in options: RBI holds, straddle buyers lose to IV](https://tradingqna.com/t/this-week-in-options-rbi-holds-markets-wobble/195575)
  - Upstox Community: [Pre-budget volatility trade: worse when held through the day](https://community.upstox.com/t/a-look-back-to-a-pre-budget-day-volatility-trade/8037)

<a id="P096"></a>

#### P096 · Greeks differ across platforms

**Updated** in the fifth pass · Not on Sahi · Medium impact · 3 sources · score 7.0 of 8

Traders don't know which Greeks to trust because every platform shows different values.

- **This pass:** Fifth pass: a 2026 thread traced the gap to method: two platforms price IV off a synthetic forward with 365-day time, a third off spot. Sahi's API docs say Greeks are blank where its analytics service doesn't cover a chain.
- **Traders ask for:** Show how Greeks are calculated and from what inputs.
- **Sahi today:** **Not on Sahi.** Sahi's method isn't explained in its docs.
- **When · who:** Entry · All F&O · Option chain & data
- **Evidence:**
  - TradingQnA (Zerodha): [Are broker Greeks the actual Greeks?](https://tradingqna.com/t/are-the-greeks-shown-by-brokers-the-actual-greeks-why-do-they-differ-across-platforms/198580)
  - TradingQnA (Zerodha): [Why Greeks differ across platforms](https://tradingqna.com/t/why-greeks-values-are-calculated-differently-on-different-platforms/81655)
  - MadeForTrade (Dhan): [Wrong delta in the options chain](https://madefortrade.in/t/wrong-delta-in-options-chain/93335)
  - Sahi docs: [Sahi FAQ: why are some Greeks blank?](https://www.sahi.com/faq/trade-api/does-the-option-chain-include-greeks-why-are-some-of-them-blank)

<a id="P135"></a>

#### P135 · OI change isn't on the chart

Partly on Sahi · Medium impact · 6 sources · score 6.0 of 8

Traders want OI change as a sub-chart and OI over time next to price. A Sahi user on X asked for an OI-change indicator.

- **Traders ask for:** OI and OI-change sub-charts on index and option charts, with OI over time.
- **Sahi today:** **Partly on Sahi.** Sahi charts have an OI profile and an OI buildup screen; an OI-change sub-chart isn't documented. ([Sahi source](https://www.sahi.com/blogs/what-s-new-on-sahi-2))
- **When · who:** Any time · All F&O · Option chain & data
- **Origin:** Reported by a Sahi user on X, found by a Grok scan; the posts weren't opened to verify
- **Evidence:**
  - X (via Grok): [Sahi user: add an OI change indicator in the sub-chart](https://x.com/ayaanonly/status/2106778812067541092)
  - X (via Grok): [Zerodha user: no OI profile or participant OI on charts](https://x.com/VIJAYAKANT40932/status/2107245663499305338)
  - TradingQnA (Zerodha): [Live futures OI vs time data](https://tradingqna.com/t/live-fut-oi-vs-time-data/196892)
  - MadeForTrade (Dhan): [OI and change in OI data: feature suggestions](https://madefortrade.in/t/oi-change-in-oi-data-feature-suggestions/7686)
  - MadeForTrade (Dhan): [Buildup data on the option itself](https://madefortrade.in/t/buildup-data-on-option-itself/3758)
  - Upstox Community: [Getting real-time OI data](https://community.upstox.com/t/getting-real-time-oi-data/3394)

<a id="P181"></a>

#### P181 · No live scanner for OI build-up across F&O contracts

**New** in the fifth pass · Partly on Sahi · Medium impact · 5 sources · score 6.0 of 8

Traders want to see which contracts are building long or short positions right now, by price and OI change, across stocks and strikes. Requests run on FYERS, Dhan and Upstox forums. Sahi's intraday scanners cover stocks only; Kyro scans contracts ten at a time on request.

- **Traders ask for:** A refreshing F&O scanner for long build-up, short build-up, short covering and unwinding, by contract and strike.
- **Sahi today:** **Partly on Sahi.** Kyro scans F&O contracts and strikes by condition, ten at a time. The intraday scanners cover stocks only. ([Sahi source](https://www.sahi.com/faq/kyro/can-kyro-analyse-a-stock-index-or-company))
- **Elsewhere:** Dhan advanced OI analytics and build-up filters
- **When · who:** Pre-market · All F&O · Option chain & data
- **Evidence:**
  - FYERS Community: [Advanced scanner with F&O support](https://fyers.in/community/questions-5gz5j8db/post/feature-request-advanced-scanner-with-f-o-support-on-fyres-mFpUiGlbdjrrDZG)
  - MadeForTrade (Dhan): [Intraday filter for OI change build-up type](https://madefortrade.in/t/intraday-filter-for-oi-change-buildup-type-in-dext3-f-o/90855)
  - MadeForTrade (Dhan): [Customisable trending OI with PCR](https://madefortrade.in/t/request-to-build-customizable-trending-oi-with-pcr-in-dext/94622)
  - Upstox Community: [Trending OI and option spurts on Discover](https://community.upstox.com/t/feature-request-trending-oi-and-option-spurts-on-discover-page/6485)
  - MadeForTrade (Dhan): [Dhan: advanced OI analytics on Options Trader app](https://madefortrade.in/t/introducing-advanced-oi-analytics-on-options-trader-app/91777)

<a id="P097"></a>

#### P097 · OI looks live but updates in intervals

Not on Sahi · Medium impact · 2 sources · score 6.0 of 8

Traders read OI as real-time even though it refreshes periodically.

- **Traders ask for:** Show when OI last updated.
- **Sahi today:** **Not on Sahi.** No freshness label documented on Sahi's OI layers.
- **When · who:** In trade · Option buyer · Option chain & data
- **Evidence:**
  - MadeForTrade (Dhan): [Why does OI get updated late?](https://madefortrade.in/t/why-do-oi-gets-updated-late/46032)
  - Article: [FYERS: why option chain data is missing or not updating](https://support.fyers.in/portal/en/kb/articles/why-is-data-missing-or-not-updating-in-the-fyers-options-chain)

<a id="P095"></a>

#### P095 · The option chain lacks IV, PCR, bid/ask and breakeven

Solved on Sahi · Medium impact · 5 sources · score 5.0 of 8

Traders leave their broker for third-party sites to see these per strike.

- **Traders ask for:** A complete chain in the trading app.
- **Sahi today:** **Solved on Sahi.** Sahi's live option chain has 30+ columns including IV, Greeks, PCR and Max Pain. ([Sahi source](https://www.sahi.com/llms.txt))
- **When · who:** Entry · All F&O · Option chain & data
- **Evidence:**
  - TradingQnA (Zerodha): [Kite app features requests (chain data)](https://tradingqna.com/t/zerodha-kite-app-features-requests/193939)
  - TradingQnA (Zerodha): [Feature request for options trader in Kite](https://tradingqna.com/t/feature-request-for-options-trader-in-kite/155067)
  - TradingQnA (Zerodha): [Live greeks and option chain](https://tradingqna.com/t/live-greeks-and-option-chain/14234)
  - TradingQnA (Zerodha): [Kite upgrade for option traders](https://tradingqna.com/t/kite-upgrade-feature-for-option-traders/96526)
  - X (via Grok): [Dhan user: Greeks not in one place on the mobile chain](https://x.com/ManjeetSh25/status/2107377762436821249)

<a id="P102"></a>

#### P102 · Picking a strike is guesswork

Partly on Sahi · Medium impact · 2 sources · score 5.0 of 8

Traders ask how to choose between ATM, ITM and OTM for intraday trades.

- **Traders ask for:** Compare strikes side by side on delta, premium, liquidity and cost.
- **Sahi today:** **Partly on Sahi.** Top Options lists ATM, high-OI and most-traded contracts. ([Sahi source](https://www.sahi.com/faq/options-scalper/what-is-the-top-options-section))
- **When · who:** Entry · Option buyer · Option chain & data
- **Evidence:**
  - TradingQnA (Zerodha): [Choosing the right strike price for intraday](https://tradingqna.com/t/guidance-on-choosing-the-right-strike-price-for-intraday-trades-using-short-options/180673)
  - TradingQnA (Zerodha): [A query about moneyness of options](https://tradingqna.com/t/a-query-about-moneyness-of-options/128912)

<a id="P162"></a>

#### P162 · The full-screen chart has no way into the option chain

Check in app · Low impact · 2 sources · score 4.5 of 8

A Sahi App Store reviewer asks for an option chain button on the bigger chart, and price and % change inside the chain, so they stop pressing back again and again. A Kite user describes the same back-and-forth between the chain and other apps.

- **Traders ask for:** Open the option chain from any chart, with premium and change shown for each strike.
- **Sahi today:** **Check in app.** Reported by a Sahi user on the App Store. Scalper has the chain on screen; the full chart view isn't documented. ([Sahi source](https://apps.apple.com/in/app/sahi/id6474591146?see-all=reviews&platform=iphone))
- **Elsewhere:** FYERS shows a contract's chart beside its option chain
- **When · who:** Entry · Option buyer · Option chain & data
- **Origin:** Reported by a Sahi user
- **Evidence:**
  - App Store: Sahi review: [App Store: add the option chain to the bigger chart](https://apps.apple.com/in/app/sahi/id6474591146?see-all=reviews&platform=iphone)
  - TradingQnA (Zerodha): [Kite app: chain data sends traders to other apps (May 2026)](https://tradingqna.com/t/zerodha-kite-app-features-requests/193939)

<a id="P098"></a>

#### P098 · No cumulative OI change across strikes

Partly on Sahi · Low impact · 2 sources · score 4.0 of 8

Traders want a running chart of OI change across several strikes.

- **Traders ask for:** Multi-strike cumulative OI change chart.
- **Sahi today:** **Partly on Sahi.** Sahi has OI subcharts and OI Buildup. ([Sahi source](https://www.sahi.com/blogs/what-s-new-on-sahi-2))
- **When · who:** In trade · Option seller · Option chain & data
- **Evidence:**
  - MadeForTrade (Dhan): [Real-time cumulative OI change chart](https://madefortrade.in/t/real-time-cumulative-oi-change-chart-multi-strike/61097)
  - MadeForTrade (Dhan): [Customisable trending OI with PCR](https://madefortrade.in/t/request-to-build-customizable-trending-oi-with-pcr-in-dext/94622)

<a id="P099"></a>

#### P099 · Option chain settings aren't remembered

Check in app · Low impact · 1 source · score 3.5 of 8

A trader switches the chain to per-lot view every time it opens.

- **Traders ask for:** Remember view settings.
- **Sahi today:** **Check in app.** Not documented.
- **When · who:** Entry · All F&O · Option chain & data
- **Evidence:**
  - Upstox Community: [Option chain: remember per lot/unit view](https://community.upstox.com/t/upstox-x-ttradingviews-new-option-chain-need-more-customizations/13132)

<a id="P100"></a>

#### P100 · Strikes are hard to navigate in the chain

Check in app · Low impact · 1 source · score 3.5 of 8

Traders want better sorting and quicker jumps to the strikes they trade.

- **Traders ask for:** Sort and jump-to-strike controls.
- **Sahi today:** **Check in app.** Not documented.
- **When · who:** Entry · All F&O · Option chain & data
- **Evidence:**
  - MadeForTrade (Dhan): [Options strike sorting in option chain](https://madefortrade.in/t/options-strike-sorting-in-option-chain-on-dhan-web/90080)

### Multi-leg & selling

9 problems, 7 not fully solved on Sahi.

<a id="P130"></a>

#### P130 · Multi-leg orders fill one leg and miss the other

**Updated** in the fifth pass · Check in app · High impact · 7 sources · score 7.5 of 8

Basket orders go leg by leg. If one leg rejects or doesn't fill, the trader is left with naked exposure or a broken hedge.

- **This pass:** Fifth pass: basket legs go one at a time almost everywhere, with no all-or-none. FYERS reorders legs to cut margin; Dhan added conditional triggers and one-by-one execution.
- **Traders ask for:** All-or-none multi-leg entry, or automatic unwind when a leg fails.
- **Sahi today:** **Check in app.** Sahi executes baskets in one tap; what happens when a leg fails isn't documented. ([Sahi source](https://www.sahi.com/llms.txt))
- **Elsewhere:** FYERS sequences basket legs to minimise margin; Dhan baskets add conditional triggers and one-by-one execution
- **When · who:** Entry · Option seller · Multi-leg & selling
- **Evidence:**
  - TradingQnA (Zerodha): [Execute a basket only if all legs execute, else none](https://tradingqna.com/t/how-to-execute-a-basket-order-only-if-all-legs-in-the-basket-are-execute-else-execute-none/196685)
  - TradingQnA (Zerodha): [Why can't we place true multi-leg options orders?](https://tradingqna.com/t/why-cant-we-place-true-multi-leg-options-orders/178658)
  - TradingQnA (Zerodha): [Basket order issues](https://tradingqna.com/t/basket-order-issues/187478)
  - TradingQnA (Zerodha): [Basket orders execution](https://tradingqna.com/t/basket-orders-execution/100619)
  - FYERS Community: [FYERS: are basket legs executed simultaneously or in sequence?](https://support.fyers.in/portal/en/kb/articles/in-fyers-basket-orders-are-legs-executed-simultaneously-or-sequentially)
  - MadeForTrade (Dhan): [Always a margin error while executing baskets](https://madefortrade.in/t/always-having-margin-error-while-executing-baskets/16236)
  - MadeForTrade (Dhan): [Dhan baskets: conditional triggers and one-by-one execution](https://madefortrade.in/t/all-new-baskets-on-dhan-introducing-basket-orders-with-conditional-triggers-basket-sip-1-by-1-execution/94188)

<a id="P129"></a>

#### P129 · Open positions have no live payoff or net Greeks

**Top pick** · Partly on Sahi · High impact · 5 sources · score 7.0 of 8

Sellers see a payoff only when building a strategy. Once legs are open, there's no live payoff, breakevens or net delta and theta for what they actually hold.

- **Traders ask for:** A live payoff and net Greeks for open positions, with what-if moves of the index.
- **Sahi today:** **Partly on Sahi.** Sahi's option selling terminal shows a payoff before you trade; a live payoff and net Greeks for open positions aren't documented. A competitor comparison lists them as missing. ([Sahi source](https://www.sahi.com/llms.txt))
- **Elsewhere:** Dhan Position Analyzer (May 2026); FYERS Options Desk
- **When · who:** In trade · Option seller · Multi-leg & selling
- **Evidence:**
  - TradingQnA (Zerodha): [Option strategy payoff graph and other details](https://tradingqna.com/t/option-strategy-payoff-graph-and-other-details/49466)
  - TradingQnA (Zerodha): [Software for option strategies payoff graph](https://tradingqna.com/t/software-for-option-strategies-payoff-graph/81403)
  - TradingQnA (Zerodha): [Need real-time option Greeks](https://tradingqna.com/t/need-realtime-option-greeks-info/16239)
  - TradingQnA (Zerodha): [Live Greeks and option chain](https://tradingqna.com/t/live-greeks-and-option-chain/14234/38)
  - Article: [OptionX vs Zerodha, Dhan, 915, Groww, Sahi (competitor comparison, 2026)](https://optionx.trade/blogs/optionx-vs-zerodha-dhan-915-groww-sahi-head-to-head-2026)

<a id="P106"></a>

#### P106 · No stop on combined premium

Not on Sahi · High impact · 2 sources · score 7.0 of 8

Straddle sellers want an alert or stop when CE + PE together crosses a level.

- **Traders ask for:** Combined premium alerts and stops.
- **Sahi today:** **Not on Sahi.** Not documented.
- **When · who:** In trade · Option seller · Multi-leg & selling
- **Evidence:**
  - FYERS Community: [Combined premium alerts or stop loss](https://fyers.in/community/questions-5gz5j8db/post/like-in-sensibul-is-combined-premium-alerts-or-stop-loss-available-in-4TG4um9vD1tE6cH)
  - X (via Grok): [Zerodha user: combined premium SL and target for straddles](https://x.com/narayanji33/status/2097944327809110276)

<a id="P131"></a>

#### P131 · Rolling to the next expiry takes two separate orders

Not on Sahi · Medium impact · 5 sources · score 7.0 of 8

Moving a position to the next expiry or strike means exiting and re-entering by hand, with slippage and a gap in exposure between the two.

- **Traders ask for:** A one-step roll that exits and re-enters together and shows the net cost.
- **Sahi today:** **Not on Sahi.** Not documented.
- **Elsewhere:** FYERS's new option chain lets you drag a position to another strike to roll it (Jul 2026)
- **When · who:** Expiry day · Option seller · Multi-leg & selling
- **Evidence:**
  - TradingQnA (Zerodha): [Can we roll over a call or put to next month without exiting?](https://tradingqna.com/t/can-we-rollover-call-or-put-option-to-next-month-without-exiting/89800)
  - TradingQnA (Zerodha): [Carry forward a position to the next expiry](https://tradingqna.com/t/how-to-carry-forward-position-of-one-expiry-to-other-months-expiry/49897)
  - Upstox Community: [Rolling over an option](https://community.upstox.com/t/rolling-over-option/679)
  - Upstox Community: [Automatic roll over to next contract](https://community.upstox.com/t/automatic-roll-over-to-next-contract/3132)
  - FYERS Community: [All-new options chain: scalp and adjust positions (Jul 2026)](https://fyers.in/community/t/all-new-options-chain-scalp-adjust-positions-and-more/23070)

<a id="P185"></a>

#### P185 · An overnight stop can't stop a gap

**New** in the fifth pass · Not on Sahi · Medium impact · 4 sources · score 7.0 of 8

Traders carrying short options overnight learn that a stop is no protection when the market opens past it. Sellers describe losing 15% of capital on a 5% Bank Nifty gap. GIFT Nifty hints at the open but often misses it.

- **Traders ask for:** Before carrying a position, show the loss at a set gap, for example 2% or 3% either way, and the hedge that would cap it.
- **Sahi today:** **Not on Sahi.** Normal-position SL/TP on the underlying stays active every session until expiry. Sahi's FAQ warns of overnight gaps for commodities only; a gap scenario before carrying isn't documented. ([Sahi source](https://www.sahi.com/faq/risk-and-controls/are-there-overnight-or-gap-risks-in-commodities))
- **When · who:** After close · Option seller · Multi-leg & selling
- **Evidence:**
  - TradingQnA (Zerodha): [Stoploss in options after trading hours](https://tradingqna.com/t/stoploss-in-options-after-trading-hours/189141)
  - TradingQnA (Zerodha): [Gap up or gap down: does the stop-loss hit?](https://tradingqna.com/t/gapup-or-gapdn-stop-loss-hits-or-not/107014)
  - FYERS Community: [What are your worst experiences as an options seller?](https://fyers.in/community/t/what-are-your-worst-experiences-as-an-options-seller/17871)
  - TradingQnA (Zerodha): [How do I predict GIFT Nifty trends?](https://tradingqna.com/t/how-do-i-predict-gift-nifty-trends/181238)

<a id="P132"></a>

#### P132 · Sellers can't see which hedge cuts margin most

Check in app · Medium impact · 3 sources · score 6.5 of 8

Option sellers buy far OTM hedges to cut margin, but have to guess which strike gives the best margin benefit for the cost.

- **Traders ask for:** Suggest hedge strikes with margin saved vs premium paid, before the order.
- **Sahi today:** **Check in app.** Not documented.
- **When · who:** Entry · Option seller · Multi-leg & selling
- **Evidence:**
  - TradingQnA (Zerodha): [Please allow an additional OTM hedge for an option sell strategy](https://tradingqna.com/t/please-allow-additional-otm-hedge-for-a-option-sell-strategy/153323)
  - TradingQnA (Zerodha): [How to reduce the margin of options selling](https://tradingqna.com/t/how-to-reduce-the-margin-of-options-selling/137627)
  - TradingQnA (Zerodha): [Why can't I buy far OTM options?](https://tradingqna.com/t/why-cant-i-buy-far-otm-options/156072)

<a id="P103"></a>

#### P103 · Strategy tools live in third-party apps

Solved on Sahi · Medium impact · 3 sources · score 5.0 of 8

Traders build strategies in Sensibull or InstaOptions and execute elsewhere.

- **Traders ask for:** A native strategy builder with payoff and Greeks.
- **Sahi today:** **Solved on Sahi.** Sahi's option selling terminal builds multi-leg strategies with payoff previews and 1-tap baskets. ([Sahi source](https://www.sahi.com/llms.txt))
- **When · who:** Entry · Option seller · Multi-leg & selling
- **Evidence:**
  - FYERS Community: [Inbuilt options strategy builder](https://fyers.in/community/feedback-feature-requests-it03436p/post/inbuilt-options-strategy-builder-6Hx89c35nDxQXWp)
  - FYERS Community: [Please integrate with Sensibull](https://fyers.in/community/t/please-integrate-with-sensibull/11332)
  - TradingQnA (Zerodha): [Kite upgrade for option traders](https://tradingqna.com/t/kite-upgrade-feature-for-option-traders/96526)

<a id="P105"></a>

#### P105 · Closing all legs together isn't simple

Solved on Sahi · Medium impact · 3 sources · score 5.0 of 8

Traders want one action to square off every leg of a strategy.

- **Third pass:** Status changed: Partly to Solved on Sahi.
- **Traders ask for:** Square off a whole strategy in one go.
- **Sahi today:** **Solved on Sahi.** Select Positions to Exit (app version 1.0.177, 30 Oct 2026) lets you pick several positions and see their combined P&L before exiting. ([Sahi source](https://apps.apple.com/in/app/sahi/id6474591146))
- **When · who:** Exit · Option seller · Multi-leg & selling
- **Evidence:**
  - TradingQnA (Zerodha): [Square off from multiple legs](https://tradingqna.com/t/square-off-from-multiple-leg/79807)
  - TradingQnA (Zerodha): [Multi leg options square off](https://tradingqna.com/t/multi-leg-options-square-off/20271)
  - TradingQnA (Zerodha): [Exit whole portfolio in one click](https://tradingqna.com/t/how-to-exit-whole-portfolio-in-one-click-on-kite/21964)

<a id="P104"></a>

#### P104 · Adjusting a live strategy is manual

Partly on Sahi · Medium impact · 2 sources · score 5.0 of 8

Rolling or shifting a leg means closing and opening orders by hand.

- **Traders ask for:** One-step roll and adjust for a leg.
- **Sahi today:** **Partly on Sahi.** Not documented for Sahi's option selling terminal. ([Sahi source](https://www.sahi.com/llms.txt))
- **Elsewhere:** FYERS's new option chain lets traders adjust and roll from the chain (Jul 2026)
- **When · who:** In trade · Option seller · Multi-leg & selling
- **Evidence:**
  - TradingQnA (Zerodha): [Strangle adjustment](https://tradingqna.com/t/strangle-adjustment/119308)
  - TradingQnA (Zerodha): [Adjustment in an option strategy](https://tradingqna.com/t/is-there-a-way-to-do-adjustment-in-this-option-strategy/83275)

### Expiry day

10 problems, 10 not fully solved on Sahi.

<a id="P155"></a>

#### P155 · Traders can't see where expiry settlement is heading

**Top pick** · **Updated** in the fifth pass · Not on Sahi · High impact · 7 sources · score 8.0 of 8

From 7 Dec 2026, expiring contracts settle on the 3:00 to 3:30 pm VWAP of the underlying, not the last traded price, and exchanges must publish an indicative VWAP live. A trader holding a strike near the money can't see that number or what it means for the position. The August switch to auction prices confused traders on expiry.

- **This pass:** Fifth pass: from 7 Dec, expiring contracts settle on the 3:00 to 3:30 pm VWAP, not the auction. The index value from its stocks' VWAP can differ from the spot on screen, and data vendors now sell live trackers for it.
- **Traders ask for:** On expiry day, show the live indicative settlement price and whether each open strike would settle in or out of the money.
- **Sahi today:** **Not on Sahi.** The CAS 2.0 update explains VWAP settlement from 7 Dec. A live readout of the settlement estimate isn't documented. ([Sahi source](https://www.sahi.com/products/updates/cas-2-0-new-market-closing-times-for-f-and-o-from-7-december-2026))
- **When · who:** Expiry day · Option seller · Expiry day
- **Origin:** From an article, not a forum thread
- **Evidence:**
  - Article: [K&S Partners: settlement moves to the 30-minute VWAP; exchanges must publish indicative VWAPs live](https://ksandk.com/newsletter/sebi-closing-auction-session-derivatives-expiry-settlement/)
  - Article: [Outlook Business: expiring stock derivatives trade 15 minutes past their settlement window](https://www.outlookbusiness.com/markets/sebi-reworks-closing-auction-weeks-after-launch-ends-its-say-in-derivatives-settlement)
  - Article: [Business Today: the closing auction confused traders on weekly expiry (Aug 2026)](https://www.businesstoday.in/bt-tv/market-today/video/cas-auction-explained-how-cas-auction-changed-market-closing-triggered-volatility-on-expiry-547074-2026-08-04)
  - Article: [Multibagg: traders worried where the auction would land on expiry (Aug 2026)](https://www.multibagg.ai/market-pulse/articles/nse-cas-impact-fno-traders-cmsercxf284it0zld484htu5m)
  - Sahi docs: [Sahi: Closing Auction Session explained](https://www.sahi.com/blogs/closing-auction-session-cas-explained-nse-bse-closing-price-rules-2026)
  - Sahi docs: [Sahi update: expiring contracts settle on the 3:00 to 3:30 pm VWAP](https://www.sahi.com/products/updates/cas-2-0-new-market-closing-times-for-f-and-o-from-7-december-2026)
  - Article: [Why the spot price lies on expiry day: VWAP settlement (OptionX)](https://optionx.trade/blogs/expiry-day-vwap-settlement-index-options-trading)
  - Article: [What the closing auction did to expiry pricing (Tradetron)](https://tradetron.tech/closing-auction/)
  - TradingQnA (Zerodha): [SEBI consultation on the expiry-day settlement price (Sep 2026)](https://tradingqna.com/t/weekly-market-metrics-week-38-15-18-sep-2026-nifty-s-six-week-slide/198289)

<a id="P175"></a>

#### P175 · The index freezes in the closing auction while its options keep trading

**Top pick** · **New** in the fifth pass · Not on Sahi · High impact · 4 sources · score 8.0 of 8

From 7 Dec, Nifty and Sensex stop moving from 3:30 pm until the auction ends, because their stocks are in the auction, while index options (except the expiring contract) trade till 3:45 pm. The spot chart, alerts on the index, and Sahi's new stops on the index all look at a number that isn't moving. Data vendors already sell 'indicative index' charts to fill the gap.

- **Traders ask for:** Show the auction's indicative index while the index is frozen, label the freeze on the chart, and warn when a stop or alert depends on the frozen index.
- **Sahi today:** **Not on Sahi.** The CAS 2.0 update says the index 'may not move' from 3:30 pm and calls it normal. An indicative value or a warning on index-based SL/TP isn't documented. ([Sahi source](https://www.sahi.com/products/updates/cas-2-0-new-market-closing-times-for-f-and-o-from-7-december-2026))
- **When · who:** In trade · All F&O · Expiry day
- **Origin:** From Sahi's own FAQ: a gap in a shipped feature, not a trader post
- **Evidence:**
  - Sahi docs: [Sahi update: index values don't move from 3:30 pm while options trade till 3:45 pm](https://www.sahi.com/products/updates/cas-2-0-new-market-closing-times-for-f-and-o-from-7-december-2026)
  - TradingQnA (Zerodha): [The closing bell has changed](https://tradingqna.com/t/the-closing-bell-has-changed/196706)
  - Article: [What the closing auction did to expiry pricing (Tradetron)](https://tradetron.tech/closing-auction/)
  - Article: [Nifty indicative price during the closing auction (a vendor chart)](https://www.quintalmind.com/nifty-indicative-price)
  - Article: [Closing auction session tracker (OIdata)](https://www.oidata.in/cas)

<a id="P158"></a>

#### P158 · Commodity options turn into futures at expiry

**Updated** in the fifth pass · Partly on Sahi · High impact · 7 sources · score 7.0 of 8

MCX options settle into futures. An in-the-money option bought for ₹10,000 of premium can devolve into a futures position needing ₹2 lakh or more of margin, and brokers may square it off from 9 pm the day before expiry. Sahi added crude and gold options in Aug 2026.

- **This pass:** Fifth pass: Sahi's FAQ says deliverable commodity contracts are squared off the evening before the tender period. SEBI's new commodity margin floors (6, 8 and 10%, plus a 2 to 3 day risk period) apply from 1 Dec 2026, and Zerodha users report hedges blocked on commodity expiry days.
- **Traders ask for:** Warn on commodity option positions before expiry with the futures margin they'd need, and offer a one-tap exit.
- **Sahi today:** **Partly on Sahi.** Sahi squares off deliverable commodity contracts before the tender period and shows cut-off times as expiry nears. Margin changes from 1 Dec aren't explained. ([Sahi source](https://www.sahi.com/faq/expiry-settlement-and-physical-delivery/what-happens-if-i-don-t-square-off-my-commodity-position-before-expiry))
- **Elsewhere:** FYERS blocks fresh overnight positions from 9 pm the day before expiry and allows devolvement only with full futures margin
- **When · who:** Expiry day · Option buyer · Expiry day
- **Evidence:**
  - FYERS Community: [Commodity options devolve into futures; margin jumps from premium to ₹2 lakh or more](https://fyers.in/community/blogs-gdppin8d/post/expiry-day-trading-in-crude-nat-gas-options-what-s-changing-PzUcGiv0JQ6f5KU)
  - FYERS notice: [ITM crude options may be squared off from 9 pm the day before expiry (May 2026)](https://fyers.in/notice-board/crude-oil-crude-oil-mini-options-expiry-14th-may-2026-itm-options-to-devolve-into-futures)
  - TradingQnA (Zerodha): [Gold options devolve into a later month's futures](https://tradingqna.com/t/can-anyone-tell-me-about-expiry-dates-for-gold-and-silver-options/181283)
  - TradingQnA (Zerodha): [Why crude options and futures expire on different dates](https://tradingqna.com/t/why-crude-oil-options-and-futures-have-different-expiry-dates/172154/2)
  - Sahi docs: [Sahi FAQ: what happens if I don't square off a commodity position before expiry](https://www.sahi.com/faq/expiry-settlement-and-physical-delivery/what-happens-if-i-don-t-square-off-my-commodity-position-before-expiry)
  - Article: [SEBI commodity derivative margins from 1 Dec 2026 (TaxGuru)](https://taxguru.in/sebi/sebi-commodity-derivatives-margins-1-december-2026-clearing-corporation-implementation-guide.html)
  - TradingQnA (Zerodha): [Hedge buys blocked on commodity expiry day](https://tradingqna.com/t/hedges-buy-on-expiry-day-of-commodity/191208)
  - TradingQnA (Zerodha): [MCX margin nearly doubled, even hedged](https://tradingqna.com/t/mcx-margin-increase/190931)

<a id="P125"></a>

#### P125 · Expiry-day margin jumps without warning

**Top pick** · **Updated** in the fifth pass · Partly on Sahi · High impact · 6 sources · score 7.0 of 8

On expiry day, extra ELM on short options and the loss of calendar-spread benefit raise margin at the start of the day, so positions that were fine yesterday go into shortfall.

- **This pass:** Fifth pass: Sahi's FAQ now explains the extra 2% expiry-day margin. Explained isn't warned: nothing flags it on the position the day before. Since 26 May 2026 the expiring leg of a stock calendar spread also loses its margin benefit on expiry day.
- **Traders ask for:** Preview each position's expiry-day margin the evening before, and warn at the open.
- **Sahi today:** **Partly on Sahi.** An FAQ explains the additional 2% margin on expiry day and the rising margin on ITM longs in the final week. No warning on the position is documented. ([Sahi source](https://www.sahi.com/faq/margin-and-leverage/why-is-an-additional-2-margin-required-on-expiry-day))
- **When · who:** Expiry day · Option seller · Expiry day
- **Evidence:**
  - TradingQnA (Zerodha): [Extra ELM on expiry day](https://tradingqna.com/t/extra-elm-on-expiry-day/176975)
  - TradingQnA (Zerodha): [Margin penalty for expiry days](https://tradingqna.com/t/margin-penalty-for-expiry-days/181759)
  - TradingQnA (Zerodha): [Looks like the ELM circular is being misinterpreted](https://tradingqna.com/t/looks-like-elm-circular-is-being-mis-interpreted/179927)
  - FYERS Community: [Notice: calendar spread margin benefit no longer available on expiry day](https://fyers.in/notice-board/calendar-spread-margin-benefit-no-longer-available-on-expiry-day)
  - Article: [SEBI F&O curbs and STT hike reshape retail trading (Oct 2026)](https://www.multibagg.ai/market-pulse/articles/sebi-fo-curbs-stt-hike-cmuwnaody00042tmr8ed57qn9)
  - Sahi docs: [Sahi FAQ: why is an additional 2% margin required on expiry day?](https://www.sahi.com/faq/margin-and-leverage/why-is-an-additional-2-margin-required-on-expiry-day)
  - MadeForTrade (Dhan): [Calendar spread margin change for stock derivatives on expiry day (from 26 May 2026)](https://madefortrade.in/t/important-change-in-calendar-spread-margin-for-single-stock-derivative-on-expiry-day/90091)

<a id="P154"></a>

#### P154 · Close times now differ by contract, and move again on 7 Dec

**Updated** in the fifth pass · Partly on Sahi · High impact · 6 sources · score 7.0 of 8

F&O has traded until 3:40 pm since 3 Aug 2026. From 7 Dec it trades until 3:45 pm, except expiring index contracts, which stop at 3:30 pm. Two contracts on the same index can close 15 minutes apart, and broker square-off times move with every change. MCX's night session also shifted to 11:55 pm from 2 Nov.

- **This pass:** Fifth pass: Sahi published the CAS 2.0 times on 3 Dec (F&O till 3:45 pm, expiring index contract till 3:30 pm, intraday square-off 3:36 pm or 3:25 pm). Older FAQs still give 3:15 and 3:20 pm, and the Stock Scalper FAQ 3:10 and 3:25 pm, so the docs disagree from Monday.
- **Traders ask for:** Show each contract's own close and square-off time on the chart and order panel, with a countdown, and update it when the rules change.
- **Sahi today:** **Partly on Sahi.** The CAS 2.0 update (3 Dec 2026) has a full table by contract. Older FAQs still list earlier square-off times. ([Sahi source](https://www.sahi.com/products/updates/cas-2-0-new-market-closing-times-for-f-and-o-from-7-december-2026))
- **Elsewhere:** Zerodha publishes square-off times per segment and updated them for 3 Aug 2026
- **When · who:** Exit · All F&O · Expiry day
- **Origin:** From an article, not a forum thread
- **Evidence:**
  - Article: [SEBI circular, 15 Oct 2026: index F&O until 3:45 pm, expiring index contracts stop at 3:30 pm](https://taxguru.in/?p=1091029)
  - Article: [Angel One: new closing timings from 7 Dec 2026](https://www.angelone.in/news/market-updates/sebi-revises-equity-market-closing-auction-rules-retains-30-minute-vwap-for-expiry)
  - Article: [Zerodha: F&O open till 3:40 pm and MIS square-off at 3:26 pm since 3 Aug; a reader asked if F&O would halt](https://zerodha.com/z-connect/general/everything-you-need-to-know-about-closing-auction-session-cas)
  - FYERS notice: [MCX non-agri trading ends at 11:55 pm from 2 Nov 2026](https://fyers.in/notice-board/revision-in-trading-timings-for-mcx-from-2nd-november-2026)
  - Sahi docs: [Sahi update: new market closing times for F&O from 7 Dec 2026](https://www.sahi.com/products/updates/cas-2-0-new-market-closing-times-for-f-and-o-from-7-december-2026)
  - MadeForTrade (Dhan): [CAS is changing from 7 December: new timings and expiry settlement](https://madefortrade.in/t/closing-auction-session-cas-is-changing-from-7-december-new-timings-expiry-settlement/94905)
  - FYERS Community: [FYERS: CAS notice (SL, iceberg and DQ orders not accepted)](https://fyers.in/notice-board/introduction-of-the-closing-auction-session-cas-as-per-sebi-guidelines)

<a id="P172"></a>

#### P172 · Expiry-day lottery buys have no brake

Not on Sahi · High impact · 2 sources · score 7.0 of 8

In the last half hour of expiry, traders buy cheap far-out-of-the-money options hoping for a big move, and most expire worthless. Nothing lets a trader rule out the trade they keep regretting.

- **Traders ask for:** An optional expiry-day rule: no fresh buys in expiring contracts after a set time or below a set premium.
- **Sahi today:** **Not on Sahi.** Not documented. P&L Protect and the Kill Switch limit the day, not the kind of trade. ([Sahi source](https://www.sahi.com/blogs/how-to-trade-with-discipline-on-sahi))
- **When · who:** Expiry day · Option buyer · Expiry day
- **Evidence:**
  - TradingQnA (Zerodha): ['Hero or zero' OTM buys in the last 30 minutes of expiry](https://tradingqna.com/t/option-trading-strategy-based-on-bank-nifty-last-30-mins-movement/78256)
  - TradingQnA (Zerodha): [Why traders buy contracts that expire in the next 30 minutes](https://tradingqna.com/t/why-traders-are-buying-contract-which-is-going-to-expire-in-the-next-30-min/142287)

<a id="P108"></a>

#### P108 · Platforms slow down on expiry days

**Updated** in the fifth pass · Check in app · Medium impact · 3 sources · score 6.5 of 8

Web terminals get sluggish at peak hours and on expiry, forcing cache clears.

- **This pass:** Fifth pass: Dhan users report mobile charts slow only in market hours, and Kite added a Lite Chart for speed over features.
- **Traders ask for:** Stable performance when it matters most.
- **Sahi today:** **Check in app.** Sahi publishes order latency; front-end performance on expiry isn't documented.
- **When · who:** Expiry day · Scalper · Expiry day
- **Evidence:**
  - MadeForTrade (Dhan): [Super Order feedback: slow on expiry days](https://madefortrade.in/t/feedback-on-dhans-super-order-3-in-1-suggested-improvements/45933)
  - MadeForTrade (Dhan): [Improve mobile chart loading during market hours](https://madefortrade.in/t/feature-request-improve-mobile-chart-loading-performance-during-market-hours/92457)
  - TradingQnA (Zerodha): [Kite Terminal Mode: Lite Chart loads almost instantly](https://tradingqna.com/t/introducing-terminal-mode-on-kite-beta/191083?page=16)

<a id="P107"></a>

#### P107 · What happens to ITM options at expiry is unclear

**Updated** in the fifth pass · Partly on Sahi · Medium impact · 10 sources · score 6.0 of 8

Traders ask whether to square off or let ITM options expire, and are surprised by exercise and settlement.

- **This pass:** Fifth pass: physical settlement charges keep surprising traders: STT on exercise, brokerage on delivery, and delivery margin from four days before expiry.
- **Traders ask for:** A clear expiry-day heads-up on each open position.
- **Sahi today:** **Partly on Sahi.** Sahi explains expiry in its blog; scalper positions auto square off intraday. ([Sahi source](https://faq.sahi.com/support/solutions/articles/1060000149409-how-are-orders-and-positions-managed-in-sahi-scalper-))
- **When · who:** Expiry day · Option buyer · Expiry day
- **Evidence:**
  - TradingQnA (Zerodha): [ITM option: square off or let it expire](https://tradingqna.com/t/itm-option-squareoff-or-let-it-expire/140891)
  - TradingQnA (Zerodha): [Deep ITM option exercised](https://tradingqna.com/t/deep-itm-option-exercised/82629)
  - TradingQnA (Zerodha): [What happens if I don't square off options?](https://tradingqna.com/t/what-happens-if-i-dont-square-off-my-positions-in-options/85552)
  - TradingQnA (Zerodha): [Option selling: compulsory square off on expiry?](https://tradingqna.com/t/option-selling-compulsory-to-square-off-on-expiry-day/85304)
  - MadeForTrade (Dhan): [Auto squaring off options on expiry day](https://madefortrade.in/t/auto-squaring-off-options-on-expiry-day/6912)
  - TradingQnA (Zerodha): [Brokerage for letting options expire worthless](https://tradingqna.com/t/brokerage-for-letting-options-expire-worthless/121932)
  - TradingQnA (Zerodha): [What happens if options aren't squared off on expiry](https://tradingqna.com/t/what-happen-if-we-dont-set-of-our-position-in-options-on-expiry/65577)
  - TradingQnA (Zerodha): [Settlement of index options on expiry](https://tradingqna.com/t/settlement-of-index-options-on-expiry/92313)
  - TradingQnA (Zerodha): [Charges on physical settlement](https://tradingqna.com/t/what-are-the-charges-associated-with-physical-settlement/92454)
  - FYERS Community: [FYERS policies on physical settlement of stock derivatives](https://fyers.in/community/t/fyers-policies-on-physical-settlement-of-stock-derivatives/12086)

<a id="P126"></a>

#### P126 · Expiry dates aren't obvious where you trade

**Updated** in the fifth pass · Partly on Sahi · Medium impact · 9 sources · score 6.0 of 8

Positions and watchlists show contract names without a clear expiry date, and holiday or rule-driven expiry shifts aren't flagged where orders are placed. Review sites say Sahi users want clearer index option expiry dates.

- **This pass:** Fifth pass: an Expiry Calendar shipped on 6 Nov (F&O tab, indices and commodities). It's a separate screen, so the expiry still isn't shown at the order or position.
- **Traders ask for:** Show the exact expiry date and days left on every contract, and flag shifted expiries.
- **Sahi today:** **Partly on Sahi.** Expiry Calendar (6 Nov 2026) under F&O > Indices > Expiry, for options, futures and commodities. Not shown at the order ticket. ([Sahi source](https://www.sahi.com/products/updates/trending-stocks-and-expiry-calendar-on-sahi))
- **When · who:** Entry · All F&O · Expiry day
- **Origin:** Reported by a Sahi user
- **Evidence:**
  - Review site: [Know Your Brokerage: Sahi review (Jun 2026)](https://knowyourbrokerage.in/sahi/review)
  - TradingQnA (Zerodha): [Show expiry date for position symbols (May 2026)](https://tradingqna.com/t/show-expiry-date-for-position-symbols/194193)
  - Upstox Community: [Incorrect expiry shown for options](https://community.upstox.com/t/incorrect-expiry-shown-for-options/15513)
  - TradingQnA (Zerodha): [Change in trading holiday and expiry date of contracts](https://tradingqna.com/t/change-in-trading-holiday-and-expiry-date-of-contracts-maturing-on-thursday-june-2023/148912)
  - TradingQnA (Zerodha): [NSE expiry shift to Mondays withheld](https://tradingqna.com/t/nse-shifts-weekly-and-monthly-derivative-expiry-days-to-mondays-from-april-4-2025-withheld/179865)
  - FYERS Community: [Notice: expiry date preponed for Sensex weekly contracts](https://fyers.in/notice-board/expiry-date-preponed-for-sensex-weekly-fo-contracts)
  - Upstox Community: [Bank Nifty expiry changing from Thursday to Friday](https://community.upstox.com/t/banknifty-futures-and-options-expiry-changing-from-thursday-to-friday/378)
  - Sahi docs: [Sahi update: Trending Stocks and Expiry Calendar (6 Nov 2026)](https://www.sahi.com/products/updates/trending-stocks-and-expiry-calendar-on-sahi)
  - FYERS Community: [Sensex weekly expiry preponed for a holiday (Jan 2026)](https://fyers.in/notice-board/expiry-date-preponed-for-sensex-weekly-fo-contracts/)
  - TradingQnA (Zerodha): [Last 2 CAS-linked expiries, back to normal from 8 Dec](https://tradingqna.com/t/last-2-cas-linked-expiries/199766)

<a id="P179"></a>

#### P179 · Stock options get blocked near expiry, and traders find out at order time

**New** in the fifth pass · Partly on Sahi · Medium impact · 3 sources · score 6.0 of 8

Brokers block fresh positions in current-month stock F&O in expiry week to avoid physical delivery, each from a different day. Sahi blocks them from the Friday before expiry and collects delivery margin from four days out. Traders learn this from a rejection or a negative balance.

- **Traders ask for:** Mark blocked contracts in the chain and on the ticket before the trader picks them, with the date the block starts and the margin that will be collected.
- **Sahi today:** **Partly on Sahi.** The policy is in the FAQ: no fresh current-month stock F&O from the Friday before expiry, and stepped delivery margin. It isn't shown at the strike. ([Sahi source](https://www.sahi.com/faq/margin-and-leverage/what-is-sahi-s-policy-regarding-the-physical-settlement))
- **When · who:** Entry · All F&O · Expiry day
- **Evidence:**
  - TradingQnA (Zerodha): [Long stock options in expiry week](https://tradingqna.com/t/long-stock-options-in-expiry-week/72954)
  - TradingQnA (Zerodha): [OTM options in expiry week](https://tradingqna.com/t/otm-options-in-expiry-week/90951)
  - MadeForTrade (Dhan): [Risk update: physical delivery margin in stock options on expiry](https://madefortrade.in/t/risk-update-for-expiry-day-physical-delivery-margin-in-f-o-stock-options-segment/16383)
  - Sahi docs: [Sahi FAQ: policy on physical settlement](https://www.sahi.com/faq/margin-and-leverage/what-is-sahi-s-policy-regarding-the-physical-settlement)
  - Sahi docs: [Sahi FAQ: why is my fund balance negative?](https://www.sahi.com/faq/margin-and-leverage/my-fund-balance-is-showing-negative-what-could-be-the-reason)

### Practice

2 problems, 2 not fully solved on Sahi.

<a id="P109"></a>

#### P109 · No paper trading for derivatives on live data

**Updated** in the fifth pass · Partly on Sahi · High impact · 6 sources · score 7.0 of 8

New traders want to practise options with live prices before risking money.

- **This pass:** Fifth pass: FYERS and Dhan users still ask for options paper trading on live data. Sahi's Trade API has no sandbox either.
- **Traders ask for:** A paper-trading mode on live data.
- **Sahi today:** **Partly on Sahi.** Practice Mode runs the scalper on delayed Sensex data (June 2025 update). ([Sahi source](https://x.com/Sahi_HQ/status/1937413384997109864))
- **When · who:** Any time · All F&O · Practice
- **Evidence:**
  - TradingQnA (Zerodha): [Paper trade derivatives before entering the market](https://tradingqna.com/t/can-zerodha-develop-a-platform-that-allows-users-to-paper-trade-derivatives-before-entering-the-market/14286)
  - TradingQnA (Zerodha): [Demo options trading?](https://tradingqna.com/t/demo-options-trading/169428)
  - FYERS Community: [Need a demo account to test strategies](https://fyers.in/community/t/need-demo-account-to-test-strategies/11394)
  - FYERS Community: [Paper trading / demo trading request](https://fyers.in/community/t/paper-trading-demo-trading-virtual-money/11331)
  - MadeForTrade (Dhan): [Paper trading is a major miss on Options Trader](https://madefortrade.in/t/paper-trading-feature-is-a-major-miss-under-dhan-option-trader-web-portal/5904)
  - TradingQnA (Zerodha): [A beginner who doesn't want to paper trade for years (Nov 2026)](https://tradingqna.com/t/how-and-where-to-start-to-be-profit-booking-in-option-trading/199426)

<a id="P110"></a>

#### P110 · No market replay to practise intraday

**Updated** in the fifth pass · Not on Sahi · Medium impact · 4 sources · score 7.0 of 8

Traders want to replay past sessions, especially expiry days, and practise entries and exits.

- **This pass:** Fifth pass: FYERS' bar replay doesn't work on expired option charts; Upstox users want intraday replay.
- **Traders ask for:** Intraday bar replay with simulated orders.
- **Sahi today:** **Not on Sahi.** Not documented.
- **Elsewhere:** Dhan market replay (Nov 2025); FYERS bar replay
- **When · who:** After close · Scalper · Practice
- **Evidence:**
  - TradingQnA (Zerodha): [Bar replay feature](https://tradingqna.com/t/bar-replay-feature/100757)
  - Upstox Community: [Intraday bar replay on tv.upstox.com](https://community.upstox.com/t/need-intraday-bar-replay-features-on-tv-upstox-com/7625)
  - FYERS Community: [Bar replay request](https://fyers.in/community/feedback-feature-requests-it03436p/post/bar-replay-2UzfN0cMZG4qlmB)
  - FYERS Community: [Bar replay on expired options is long pending](https://fyers.in/community/t/introducing-the-new-options-platform-on-fyers/12289/11)

### Reflection & AI

8 problems, 8 not fully solved on Sahi.

<a id="P141"></a>

#### P141 · Slippage is never measured

Not on Sahi · Medium impact · 5 sources · score 7.0 of 8

Traders feel slippage on every stop and market order but no screen shows trigger vs fill or the running cost.

- **Traders ask for:** Slippage per fill and a daily total, next to charges.
- **Sahi today:** **Not on Sahi.** Kyro analyses past trades; slippage reporting isn't mentioned. ([Sahi source](https://kyro.sahi.com))
- **When · who:** After exit · Scalper · Reflection & AI
- **Evidence:**
  - TradingQnA (Zerodha): [Minimise slippage at entry and exit for market orders](https://tradingqna.com/t/how-to-minimize-slippage-at-entry-exit-for-market-orders-and-rollover-cost-for-f-o-contracts/137899)
  - TradingQnA (Zerodha): [Slippage in Bank Nifty options](https://tradingqna.com/t/slippage-in-bn-options/141483)
  - TradingQnA (Zerodha): [Slippage after stop loss is preset](https://tradingqna.com/t/slippage-after-stoploss-is-preset/124161)
  - TradingQnA (Zerodha): [Handling slippages in options](https://tradingqna.com/t/handling-slippages-in-option/88634)
  - MadeForTrade (Dhan): [Slippage in market orders, SL and slow trailing SL](https://madefortrade.in/t/slippage-in-market-orders-sl-and-slow-execution-of-trailing-sl/11469)

<a id="P111"></a>

#### P111 · Journals get asked for, then go unused

**Updated** in the fifth pass · Partly on Sahi · Medium impact · 3 sources · score 6.0 of 8

Zerodha built a trading journal and removed it for extremely low usage; the trader asking for one was logging trades in a Google Sheet.

- **This pass:** Fifth pass: Upstox's Trading Insights (18 Nov) breaks P&L down by holding period, days to expiry and moneyness, with what-if strikes and exits. Third-party journals still can't group multi-leg trades automatically.
- **Fourth pass:** Fourth pass: the Discipline Score turns order data into a monthly habit review with no journaling, which answers most of this ask. The reason behind each trade is still missing (see P170).
- **Traders ask for:** Reflection that takes almost no effort.
- **Sahi today:** **Partly on Sahi.** Sahi's Discipline Score grades seven habits each month from the trader's own orders, with no logging, and Kyro explains it; Kyro's evening review and the P&L Calendar cover more. Nothing captures the trader's reason for a trade. ([Sahi source](https://www.sahi.com/faq/discipline-score/what-is-the-discipline-score))
- **Elsewhere:** Upstox Trading Insights: P&L by holding period, days to expiry and moneyness, with what-if strikes and exit times
- **When · who:** After close · All F&O · Reflection & AI
- **Evidence:**
  - TradingQnA (Zerodha): [Feature request: trading journal in Kite](https://tradingqna.com/t/feature-request-trading-journal-in-kite-platform/183717)
  - Article: [Upstox Trading Insights](https://upstox.com/trading-insights)
  - TradingQnA (Zerodha): [A trade journal for Indian F&O traders that imports from Zerodha?](https://tradingqna.com/t/is-there-a-good-trade-journal-app-for-indian-f-o-traders-that-imports-from-zerodha/193174)

<a id="P183"></a>

#### P183 · Kyro can't see what the trader holds right now

**New** in the fifth pass · Partly on Sahi · Medium impact · 2 sources · score 5.0 of 8

Sahi's FAQ lists what Kyro can't read: open positions, holdings, pending orders, funds, margin and live P&L. A trader who asks the assistant about the trade in front of them gets a refusal, while Kite's MCP connector reads positions and margins.

- **Traders ask for:** Read-only access for Kyro to open positions, orders and margin, so answers fit the trader's live risk.
- **Sahi today:** **Partly on Sahi.** Kyro reads closed trades, realised P&L, the Discipline Score, signals, alerts and watchlists. It can't read open positions, orders, funds or live P&L. ([Sahi source](https://www.sahi.com/faq/kyro/what-does-kyro-know-about-my-account))
- **Elsewhere:** Kite MCP reads holdings, positions and margins
- **When · who:** In trade · All F&O · Reflection & AI
- **Origin:** From Sahi's own FAQ: a gap in a shipped feature, not a trader post
- **Evidence:**
  - Sahi docs: [Sahi FAQ: what does Kyro know about my account?](https://www.sahi.com/faq/kyro/what-does-kyro-know-about-my-account)
  - TradingQnA (Zerodha): [Introducing Kite MCP: connect your Kite account to AI assistants](https://tradingqna.com/t/introducing-kite-mcp-connect-your-kite-account-to-ai-assistants/181830?page=7)
  - Article: [FYERS MCP](https://fyers.in/mcp)

<a id="P112"></a>

#### P112 · AI-built indicators can be silently wrong

Check in app · Medium impact · 1 source · score 4.5 of 8

AI-written indicator or backtest logic can look right while carrying subtle errors traders can't spot.

- **Traders ask for:** Show the generated logic in plain words and test it on known cases.
- **Sahi today:** **Check in app.** Kyro builds indicators from a sentence or a pasted script. ([Sahi source](https://kyro.sahi.com))
- **When · who:** Pre-market · Intraday · Reflection & AI
- **Origin:** From an article, not a forum thread
- **Evidence:**
  - Article: [marketcalls: why AI hallucinates and what traders must know](https://www.marketcalls.in/llm-models/why-ai-hallucinates-how-to-catch-it-and-what-traders-and-investors-must-know.html)

<a id="P113"></a>

#### P113 · AI answers in fast markets need proof

Check in app · Medium impact · 1 source · score 4.5 of 8

Brokers worry users trust AI output without question; traders want clarity and learning, not magic signals.

- **Traders ask for:** Every AI number linked to its data and timestamp.
- **Sahi today:** **Check in app.** Kyro reads the trader's chart and analyses past trades. ([Sahi source](https://kyro.sahi.com))
- **When · who:** Any time · All F&O · Reflection & AI
- **Origin:** From an article, not a forum thread
- **Evidence:**
  - Article: [Inc42: when AI enters stock broking](https://inc42.com/features/when-ai-enters-stock-broking)

<a id="P114"></a>

#### P114 · AI is spread across several surfaces

Check in app · Medium impact · 0 sources · score 3.5 of 8

SAHI AI Analysis, Kyro, Pulse, Day Analysis and the AI indicators each answer different things, in different places.

- **Third pass:** One more AI surface shipped on 30 Oct 2026.
- **Traders ask for:** One clear place to ask, with context from the screen.
- **Sahi today:** **Check in app.** Observed in a Sahi web screenshot and Sahi's product pages. AI Market Trends (30 Oct 2026) adds another AI widget, on the F&O and Commodities tabs.
- **When · who:** Any time · All F&O · Reflection & AI
- **Origin:** Observed in a Sahi web screenshot, not reported by traders
- **Evidence:**
  - Sahi web screenshot: SAHI AI Analysis in the right rail
  - Sahi docs: [Sahi product list (AI Insights, AI Indicators, Kyro)](https://www.sahi.com/llms.txt)
  - Sahi docs: [Sahi: AI Market Trends on the F&O and Commodities tabs (30 Oct 2026)](https://www.sahi.com/blogs/ai-market-trends-and-execution-marks)

<a id="P173"></a>

#### P173 · The Discipline Score can fall in a winning month, with no trade-level reason

Partly on Sahi · Medium impact · 0 sources · score 3.0 of 8

The score grades process, not profit, so it can drop while P&L rises, and Sahi's FAQ answers that exact question. The month is rescored each morning, but the card shows habits for the month, not the trades that moved them.

- **Traders ask for:** Show which trades moved each habit, and when, so a trader can tie the score to specific decisions.
- **Sahi today:** **Partly on Sahi.** Kyro's Analyse button explains what lifted the score and what held it back, in the trader's own numbers. A trade-by-trade view of each habit isn't documented. ([Sahi source](https://www.sahi.com/faq/discipline-score/what-does-the-analyse-button-on-the-score-page-do))
- **When · who:** After close · All F&O · Reflection & AI
- **Origin:** From Sahi's own FAQ: a gap in a shipped feature, not a trader post
- **Evidence:**
  - Sahi docs: [Sahi FAQ: Discipline Score, including 'My score went down although I made more money'](https://www.sahi.com/faq/discipline-score)

<a id="P174"></a>

#### P174 · Traders with fewer than 25 trades a month get no Discipline Score

Partly on Sahi · Medium impact · 0 sources · score 3.0 of 8

The score needs 25 completed trades in a month and enough trades to measure 4 of its 7 habits. Part-time, positional and new traders, who are still forming habits, see 'Not enough trades'.

- **Traders ask for:** Habit feedback from the first trades: a check per trade, or a score over a longer window for traders who trade less.
- **Sahi today:** **Partly on Sahi.** Kyro can score a custom period of up to 92 days; whether the 25-trade minimum still applies there isn't documented. ([Sahi source](https://www.sahi.com/faq/discipline-score/who-gets-a-discipline-score))
- **When · who:** After close · All F&O · Reflection & AI
- **Origin:** From Sahi's own FAQ: a gap in a shipped feature, not a trader post
- **Evidence:**
  - Sahi docs: [Sahi FAQ: Who gets a Discipline Score?](https://www.sahi.com/faq/discipline-score/who-gets-a-discipline-score)
  - Sahi docs: [Sahi FAQ: I don't see a Discipline Score at all](https://www.sahi.com/faq/discipline-score/i-don-t-see-a-discipline-score-at-all)

### Workflow

13 problems, 12 not fully solved on Sahi.

<a id="P121"></a>

#### P121 · Frozen or delayed data looks live

**Top pick** · **Updated** in the fifth pass · Not on Sahi · High impact · 9 sources · score 8.0 of 8

When the feed stalls or the connection drops, charts and prices keep showing the last values with no warning, so traders act on stale numbers. A Sahi user on X said the web chart stopped moving while the app kept updating.

- **This pass:** Fifth pass: Sahi's FAQ for charts that stop updating says to check the internet and reload, with no indicator in the app. A Google Play reviewer reports wrong or stale volume data.
- **Third pass:** New evidence: two Dhan reports in Oct 2026 of charts lagging or stuck until refreshed.
- **Traders ask for:** A visible live or stale indicator with the last tick time, and an alert when data or the connection stops.
- **Sahi today:** **Not on Sahi.** No stale-data or disconnect indicator is documented. A competitor's 2026 comparison lists internet-disconnect alerts as missing on Sahi.
- **Elsewhere:** OptionX markets disconnect alerts to scalpers
- **When · who:** In trade · Scalper · Workflow
- **Origin:** Reported by a Sahi user on X, found by a Grok scan; the posts weren't opened to verify
- **Evidence:**
  - X (via Grok): [Sahi user: web chart doesn't update while the app does](https://x.com/rahulsingh4ut/status/2107683033314726246)
  - TradingQnA (Zerodha): [What if I had kept a SL and my internet connection was lost](https://tradingqna.com/t/what-if-i-had-kept-a-sl-and-my-internet-connection-lost/127856)
  - FYERS Community: [Frequent data freeze](https://fyers.in/community/traders-lounge-tit5ic7t/post/frequent-data-freeze-66iHFbITsMGdP08)
  - MadeForTrade (Dhan): [First tick after subscribing carries a stale timestamp](https://madefortrade.in/t/first-websocket-tick-after-subscription-contains-stale-ltt-09-07-instead-of-current-market-time-09-15/90697)
  - FYERS support: [Why is data missing or not updating in the options chain?](https://support.fyers.in/portal/en/kb/articles/why-is-data-missing-or-not-updating-in-the-fyers-options-chain)
  - Article: [OptionX vs Zerodha, Dhan, 915, Groww, Sahi (competitor comparison, 2026)](https://optionx.trade/blogs/optionx-vs-zerodha-dhan-915-groww-sahi-head-to-head-2026)
  - MadeForTrade (Dhan): [TradingView chart delayed even after logging in with Dhan (13 Oct 2026)](https://madefortrade.in/t/delay-in-tradingview-chart-even-after-logging-in-with-dhan/94758)
  - MadeForTrade (Dhan): [Dhan app chart keeps loading until a manual refresh (19 Oct 2026)](https://madefortrade.in/t/issues-with-dhan-charts-and-tradingview-integration/94903)
  - Sahi docs: [Sahi FAQ: my chart or prices are not updating](https://www.sahi.com/faq/stock-scalper/my-chart-or-prices-are-not-updating)
  - Sahi user: [Sahi Play review: volume data wrong or not updated](https://play.google.com/store/apps/details?id=com.aaritya.sahi_trade_app)

<a id="P117"></a>

#### P117 · Settings reset and the terminal reloads mid-trade

Check in app · High impact · 3 sources · score 7.5 of 8

Favourite timeframes vanish on refresh, and the terminal can freeze or reload with a live position open.

- **Traders ask for:** Settings that persist, and safe recovery after a reload.
- **Sahi today:** **Check in app.** Not documented.
- **When · who:** In trade · Scalper · Workflow
- **Evidence:**
  - FYERS Community: [Scalper terminal: settings reset, freezes and reloads](https://fyers.in/community/t/critical-bug-report-feature-requests-for-the-fyers-scalper-terminal/11474)
  - X (via Grok): [Dhan user: multi-chart glitches on app and web caused a loss](https://x.com/rajbecks23/status/2105234373754982867)
  - X (via Grok): [Dhan user: canvas colour resets after pop-out](https://x.com/BitsBytes2Algoz/status/2103240121109918046)

<a id="P144"></a>

#### P144 · Sessions drop mid-day and logins slow the open

Check in app · Medium impact · 6 sources · score 6.5 of 8

Traders get logged out during market hours and lose time to two-factor prompts right before 9:15.

- **Traders ask for:** Long, secure sessions for trusted devices and a fast re-login that keeps the screen state.
- **Sahi today:** **Check in app.** Not documented.
- **When · who:** Pre-market · All F&O · Workflow
- **Evidence:**
  - MadeForTrade (Dhan): [Frequent login and logout on Dhan web](https://madefortrade.in/t/frequent-login-and-logout-in-dhan-web/41835)
  - MadeForTrade (Dhan): [Session logout](https://madefortrade.in/t/regarding-session-logout/2880)
  - TradingQnA (Zerodha): [What does the error 'not logged' mean?](https://tradingqna.com/t/what-does-the-error-not-logged-mean/24229)
  - TradingQnA (Zerodha): [Improving the login process on Kite web](https://tradingqna.com/t/request-for-improving-the-login-process-on-kite-web/164228)
  - TradingQnA (Zerodha): [Kite two-factor login](https://tradingqna.com/t/kite-two-factor-login/136767)
  - MadeForTrade (Dhan): [Switch account OTP issue](https://madefortrade.in/t/switch-account-otp-issue/59636)

<a id="P140"></a>

#### P140 · No API or webhook to automate a setup

**Updated** in the fifth pass · Partly on Sahi · Medium impact · 5 sources · score 6.0 of 8

Traders who signal on TradingView or code simple rules want orders placed from a webhook or API, with the right strike chosen.

- **This pass:** Fifth pass: Sahi's Trade API is live: free for any account holder, static IP for orders, daily key approval, up to 10 orders a second. No sandbox, webhooks or TradingView connector, and orders above the freeze limit aren't split.
- **Traders ask for:** Webhook orders from alerts, with strike selection, inside the broker's risk limits.
- **Sahi today:** **Partly on Sahi.** Trade API: free, open to any account holder, static IP for order calls (SEBI retail algo rules from 1 Apr 2026), daily 2FA approval of the key. No sandbox, no webhooks, no TradingView or Excel connectors; freeze-limit orders aren't auto-split. ([Sahi source](https://www.sahi.com/faq/trade-api/what-is-the-sahi-trade-api-and-who-can-use-it))
- **Elsewhere:** Dhan webhooks; FYERS TradingView signals
- **When · who:** Any time · Intraday · Workflow
- **Evidence:**
  - MadeForTrade (Dhan): [Introducing webhook alerts: orders from charts](https://madefortrade.in/t/introducing-webhook-alerts-direct-order-placements-on-charts-from-dhan/530)
  - TradingQnA (Zerodha): [Zerodha free webhook with TradingView](https://tradingqna.com/t/zerodha-free-webhook-with-tradingview/176200)
  - FYERS Community: [Turn TradingView signals into trades](https://fyers.in/community/t/turn-tradingview-signals-into-trades/24459)
  - Article: [Chittorgarh: Sahi broker review (cons)](https://www.chittorgarh.com/stockbroker/Sahi/184/)
  - Sahi docs: [Sahi FAQ: what is the Sahi Trade API](https://www.sahi.com/faq/trade-api/what-is-the-sahi-trade-api-and-who-can-use-it)
  - Sahi docs: [Sahi FAQ: is there a sandbox or paper trading? (Not yet)](https://www.sahi.com/faq/trade-api/is-there-a-sandbox-or-paper-trading)
  - TradingQnA (Zerodha): [Static IP rules: no way to test an IP change without a live order](https://tradingqna.com/t/preparing-to-comply-with-sebis-retail-algo-rules-static-ip-ratelimits-order-types/192636)

<a id="P137"></a>

#### P137 · No chart screenshot or share

Not on Sahi · Low impact · 3 sources · score 6.0 of 8

Traders want to save or share a chart image with time and position visible. Sahi users asked on X more than once.

- **Traders ask for:** One-tap chart snapshot with time, symbol and open position stamped on it.
- **Sahi today:** **Not on Sahi.** Not documented.
- **When · who:** Any time · All F&O · Workflow
- **Origin:** Reported by a Sahi user on X, found by a Grok scan; the posts weren't opened to verify
- **Evidence:**
  - X (via Grok): [Sahi user: please add an option to save a chart snapshot](https://x.com/TradeMatricx/status/2108210053077680179)
  - X (via Grok): [Sahi user: chart snapshot request, again](https://x.com/TradeMatricx/status/2108497291686613305)
  - X (via Grok): [Sahi user: screenshot, time display and position on web charts](https://x.com/Veeresh9622/status/2107880377507606759)

<a id="P161"></a>

#### P161 · Landscape mode snaps back to portrait

**Updated** in the fifth pass · Check in app · Low impact · 6 sources · score 5.5 of 8

A Sahi App Store reviewer says the app keeps switching from landscape back to portrait. Dhan users ask for charts that rotate on their own with side panels they can hide, and a scalper wants to buy and sell in landscape without leaving the chart.

- **This pass:** Fifth pass: an iPad user reports Sahi's chart snapping to portrait in landscape. Dhan and Zerodha users ask for tablet layouts and split view.
- **Traders ask for:** A stable landscape chart with trade buttons and hideable panels.
- **Sahi today:** **Check in app.** Reported by a Sahi user on the App Store. ([Sahi source](https://apps.apple.com/in/app/sahi/id6474591146?see-all=reviews&platform=iphone))
- **When · who:** Any time · Scalper · Workflow
- **Origin:** Reported by a Sahi user
- **Evidence:**
  - App Store: Sahi review: [App Store: landscape keeps switching to portrait](https://apps.apple.com/in/app/sahi/id6474591146?see-all=reviews&platform=iphone)
  - MadeForTrade (Dhan): [Charts that rotate to landscape with hideable panels](https://madefortrade.in/t/tradingview-mobile-landscape-view/17656)
  - MadeForTrade (Dhan): [Scalper wants buy and sell in landscape without leaving the chart](https://madefortrade.in/t/charts-on-dhan-mobile-app/1180)
  - Sahi user: [Sahi iPad review: the chart shifts to portrait in landscape](https://apps.apple.com/in/app/sahi/id6474591146?see-all=reviews&platform=ipad)
  - MadeForTrade (Dhan): [Optimised app for iPad needed](https://madefortrade.in/t/product-shipped-optimised-app-for-ipad-needed/6152)
  - TradingQnA (Zerodha): [Split view of spot and option charts with orders on mobile](https://tradingqna.com/t/regarding-addition-of-split-view-option-or-two-screen-option-in-zerodha-mobile-application/192202)

<a id="P143"></a>

#### P143 · Charts can't link across monitors

Check in app · Low impact · 4 sources · score 5.5 of 8

Desktop traders want charts in separate windows on several monitors, linked so a symbol change follows everywhere.

- **Traders ask for:** Pop-out chart windows that stay linked by symbol and timeframe.
- **Sahi today:** **Check in app.** Sahi has a desktop app; multi-window linking isn't documented.
- **When · who:** Any time · Scalper · Workflow
- **Evidence:**
  - MadeForTrade (Dhan): [Link TradingView charts across monitors](https://madefortrade.in/t/new-feature-needed-for-multiple-monitor-where-we-can-link-tradingview-chart-across-monitors/30465)
  - MadeForTrade (Dhan): [Multi-chart pop-up views linked to each other](https://madefortrade.in/t/please-add-multi-chart-in-pop-up-view-link-each-other-like-in-trade-tiger/45076)
  - MadeForTrade (Dhan): [Chart parallel connections](https://madefortrade.in/t/requesting-new-feature-chart-parallel-connections-feedback/20267)
  - TradingQnA (Zerodha): [Creating a multi-screen trading workstation](https://tradingqna.com/t/creating-the-multi-screen-trading-workstation/20083)

<a id="P145"></a>

#### P145 · Watchlists lose expired contracts

Check in app · Low impact · 4 sources · score 5.5 of 8

Option contracts vanish from watchlists at expiry and have to be re-added each week or month.

- **Traders ask for:** Watchlist rows that roll to the next expiry or follow ATM automatically.
- **Sahi today:** **Check in app.** Top Options lists current ATM contracts; rolling watchlist rows aren't documented. ([Sahi source](https://www.sahi.com/faq/options-scalper/what-is-the-top-options-section))
- **When · who:** Pre-market · Option buyer · Workflow
- **Evidence:**
  - Upstox Community: [Watchlist features](https://community.upstox.com/t/watchlist-features/9637)
  - FYERS Community: [Auto-updating Nifty F&O list in watchlists](https://fyers.in/community/t/increase-watchlist-limits-add-auto-updating-nifty-f-o-list/11287)
  - TradingQnA (Zerodha): [Quick toggle to add the option chain to a watchlist](https://tradingqna.com/t/quick-toggle-to-add-option-chain-to-watchlist/146906)
  - TradingQnA (Zerodha): [Adding weekly Bank Nifty options to the market watch](https://tradingqna.com/t/how-to-add-weekly-banknity-options-in-kite-marketwatch/6318)

<a id="P116"></a>

#### P116 · Pending orders don't show LTP or distance

Check in app · Medium impact · 1 source · score 4.5 of 8

Traders can't see how far a pending order is from the market without switching screens.

- **Traders ask for:** LTP and distance-to-trigger on the orders list.
- **Sahi today:** **Check in app.** Not documented.
- **When · who:** In trade · Intraday · Workflow
- **Evidence:**
  - FYERS Community: [Add LTP column in Orders](https://fyers.in/community/t/addition-of-ltp-column-in-orders-segment-in-fyers-web/17023)

<a id="P153"></a>

#### P153 · Switching to the next symbol takes too many taps

Partly on Sahi · Low impact · 2 sources · score 4.0 of 8

Intraday traders scanning a list want next and previous buttons on the chart, and the option chain under the chart, instead of searching each symbol.

- **Third pass:** Status changed: Check in app to Partly on Sahi (Stock Scalper).
- **Traders ask for:** Next and previous symbol controls on the chart, following the active watchlist.
- **Sahi today:** **Partly on Sahi.** A recent app update added Stock Scalper, which lets intraday stock traders swipe between stocks on a live chart. Next and previous on index and option charts isn't documented. ([Sahi source](https://apps.apple.com/in/app/sahi/id6474591146))
- **When · who:** Any time · Intraday · Workflow
- **Evidence:**
  - MadeForTrade (Dhan): [Next button on the chart screen to switch stock on mobile](https://madefortrade.in/t/next-button-directly-on-the-chart-screen-to-quickly-switch-to-the-next-stock-chart-without-going-back-in-mobile/93162)
  - MadeForTrade (Dhan): [Urgent request: mobile trading and order management (Sep 2026)](https://madefortrade.in/t/urgent-request-mobile-trading-experience-order-management-improvements/93822)

<a id="P115"></a>

#### P115 · Option names get cut off in the watchlist

Check in app · Low impact · 1 source · score 3.5 of 8

With several Bank Nifty options in a watchlist, the strike isn't visible.

- **Traders ask for:** Show the full contract name, strike first.
- **Sahi today:** **Check in app.** Not documented.
- **When · who:** Entry · Option buyer · Workflow
- **Evidence:**
  - FYERS Community: [Watchlist doesn't show the strike price](https://fyers.in/community/t/few-suggestions-regarding-this-web-platform/11142)

<a id="P118"></a>

#### P118 · Wasted screen space on mobile

Check in app · Low impact · 1 source · score 3.5 of 8

Empty areas on mobile chart screens could show trading information.

- **Traders ask for:** Use every pixel on small screens.
- **Sahi today:** **Check in app.** Not documented.
- **When · who:** Any time · Scalper · Workflow
- **Evidence:**
  - MadeForTrade (Dhan): [Wasted screen space on Dhan and Options app](https://madefortrade.in/t/feature-request-wasted-screen-space-on-dhan-and-options-app/94251)

<a id="P119"></a>

#### P119 · Market depth isn't reachable from the orders page

**Updated** in the fifth pass · Solved on Sahi · Low impact · 1 source · score 2.0 of 8

A reviewer wants depth and total buy/sell quantity next to orders.

- **This pass:** Fifth pass: solved. A market depth icon now sits on the order panel in the full-screen chart and Scalper (13 Nov); tapping a price fills the limit.
- **Traders ask for:** Depth one tap away from orders.
- **Sahi today:** **Solved on Sahi.** Market depth from the order panel in the full-screen chart, Scalper and the order form (13 Nov 2026). Tapping a price fills the limit price. ([Sahi source](https://www.sahi.com/products/updates/alerts-on-indicators-discipline-score-instant-withdrawal-and-market-depth-on-sahi))
- **When · who:** Entry · Intraday · Workflow
- **Evidence:**
  - Google Play: Dhan review: [Dhan review: depth not reachable from orders](https://play.google.com/store/apps/details?id=com.dhan.live&hl=en_US)
  - Sahi docs: [Sahi update: market depth on the order panel (13 Nov 2026)](https://www.sahi.com/products/updates/alerts-on-indicators-discipline-score-instant-withdrawal-and-market-depth-on-sahi)

### Context & news

2 problems, 2 not fully solved on Sahi.

<a id="P120"></a>

#### P120 · Events and news sit outside the trading view

**Updated** in the fifth pass · Partly on Sahi · Medium impact · 4 sources · score 6.0 of 8

Traders ask for an upcoming events dashboard, news for their watchlist and event impact tracking.

- **This pass:** Fifth pass: Kite Terminal and FYERS now have economic calendars; Dhan users ask for one. RBI and Budget days keep catching straddle buyers in IV crush.
- **Traders ask for:** Event calendar and watchlist news inside the trading screen.
- **Sahi today:** **Partly on Sahi.** Sahi has news, Buzzing Stocks and GIFT NIFTY; no event calendar on charts is documented. ([Sahi source](https://www.sahi.com/llms.txt))
- **Elsewhere:** Kite Terminal economic calendar widget; FYERS economic calendar
- **When · who:** Pre-market · All F&O · Context & news
- **Evidence:**
  - FYERS Community: [Upcoming events and news dashboard; news for my watchlist (request list)](https://fyers.in/community/c/feedback-feature-requests/23?page=1)
  - FYERS Community: [On-chart corporate events](https://fyers.in/community/t/feature-request-add-combined-up-down-with-volume-rvol-and-on-chart-corporate-events/24445)
  - Article: [FYERS economic calendar](https://insights.fyers.in/economic-calendar/)
  - MadeForTrade (Dhan): [Economic calendar request](https://madefortrade.in/t/economic-calendar/6360)

<a id="P186"></a>

#### P186 · Trades come from tips no one can check

**New** in the fifth pass · Partly on Sahi · Medium impact · 4 sources · score 6.0 of 8

Many F&O trades start as a call on Telegram, YouTube or TV. SEBI found 65% of one unregistered finfluencer's students lost money within six months, and fake P&L screenshots are common. Nothing in the app tells a registered analyst's idea from a stranger's.

- **Traders ask for:** Make the source of an idea visible: registered research labelled with its record, and an optional tag on the trader's own trades so tip-driven results can be reviewed.
- **Sahi today:** **Partly on Sahi.** Sahi Research publishes free trade ideas from a SEBI-registered analyst. Tagging the source of a trader's own trades isn't documented. ([Sahi source](https://www.sahi.com/products/updates))
- **When · who:** Entry · Option buyer · Context & news
- **Evidence:**
  - TradingQnA (Zerodha): [SEBI skins a notorious finfluencer](https://tradingqna.com/t/sebi-skins-a-notorious-finfluencer/189350)
  - TradingQnA (Zerodha): [Fake P&L of live trading: finfluencer scam](https://tradingqna.com/t/fake-pnl-of-live-trading-finfluencers-scam/152081?page=5)
  - TradingQnA (Zerodha): [BankNifty trading Telegram paid channel](https://tradingqna.com/t/banknifty-trading-telegram-paid-channel/164743)
  - TradingQnA (Zerodha): [Your favourite TV tipster may be trading against you](https://tradingqna.com/t/your-favourite-tv-tipster-may-be-trading-against-you/183530)

## How to read a row

- **Not on Sahi:** nothing in Sahi's public docs covers it.
- **Check in app:** Sahi's docs don't say. Test it in the app before you pitch it.
- **Partly on Sahi:** Sahi covers some of it. The row says what's missing.
- **Solved on Sahi:** already shipped. Useful as proof Sahi listens, not as a pitch.
- **Impact:** High means money at risk in the moment or a wrong order. Medium costs time or leads to worse decisions. Low is friction or polish.

## Opportunity score

Out of 8. Impact (High 3, Medium 2, Low 1) plus the gap on Sahi (Not on Sahi 2, Check in app 1.5, Partly 1, Solved 0) plus evidence (1 per independent source, up to 3). It's a sorting aid, not a verdict.

**Top picks** are the 20 I'd shortlist: high impact, clearly open on Sahi, and specific to how Sahi's traders work. P155 joined in the third pass; P065, P165 and P171 joined in the fourth; P175 and P178 joined in the fifth, and P001 left it once Sahi solved it.

**New** marks problems added in the fifth pass (5 Dec 2026). **Updated** marks earlier rows that gained evidence or a new Sahi status in this pass; each row's *This pass* note says what changed. The live page's CSV export says which pass added each row.

## Method and limits

- First pass: TradingQnA (Zerodha), FYERS Community, Upstox Community, MadeForTrade (Dhan), Punch's feature board, X, Google Play reviews, two articles, and Sahi's own blog, FAQ and Kyro page.
- Second pass: Sahi's App Store and Google Play reviews, a review site, competitor changelogs (Dhan, FYERS, Upstox, Groww 915, Zerodha), regulatory news, more forum threads, and a Grok scan of X.
- Third pass (7 Nov 2026): Sahi's blog and App Store release notes since 12 Oct, SEBI and NSE circulars from Oct and Nov 2026, competitor changelogs (Zerodha, FYERS, Dhan, Upstox), Sahi's App Store reviews, and forum threads from Oct and Nov 2026. No new scan of X.
- Fourth pass (22 Nov 2026), on discipline: TradingQnA, MadeForTrade and FYERS Community threads on loss limits, kill switches, trade caps, size locks, cooldowns and self-exclusion; Sahi's Discipline Score and P&L Protect FAQs; and research on loss-chasing and holding losers. sahi.com couldn't be opened directly in this pass, so Sahi facts come from search excerpts of its FAQ and blog, and Kyro's signal names from a screenshot shared on X.
- Fifth pass (5 Dec 2026): Sahi's product updates from 6 Nov to 3 Dec and 688 FAQ answers read directly from sahi.com; about 60 searches across TradingQnA, MadeForTrade, FYERS Community and Upstox Community on alerts, expiry and the closing auction, margins, outages, the ban period, corporate actions, tax, practice, tablets and AI; Sahi's App Store and Google Play reviews; and competitor releases from November. Forum pages couldn't be opened directly, so forum evidence comes from search excerpts and thread titles.
- Rows marked Docs come from Sahi's own FAQ. They're gaps in a shipped feature, not trader complaints.
- Sources marked "X (via Grok)" come from that scan. X blocks direct fetching, so those posts weren't opened to verify.
- Reddit wasn't reachable through the search tool. Google Play shows three Sahi reviews per page.
- Sahi status reflects Sahi's public docs and app release notes on 7 Nov 2026, on 22 Nov 2026 for rows added or updated in the fourth pass, and on 5 Dec 2026 for rows added or updated in the fifth. It isn't a live test.
- Rows marked Observed come from a Sahi web screenshot. They're hypotheses to test, not complaints. P084's margin note comes from a Sahi mobile app screenshot.
- Thread titles are paraphrased; open the links for the traders' own words.
