# Trader discipline in F&O

*Research note · 23 Nov 2026, updated 27 Nov · Indian F&O*

What regulators, brokers, exchanges and gambling-harm services around the world do to help people keep their own rules, what the evidence says about why traders break them, and five concepts for Sahi: three guardrails built on P&L Protect and the Kill Switch, and two soft nudges in the spirit of the Discipline Score.

About 50 searches across 12 markets, plus 17 on trading psychology, on top of the 478 sources in the F&O Problem Bank. Problem IDs such as P065 link to that bank. Sahi facts come from search excerpts of Sahi's blog and FAQ, because sahi.com can't be opened from this research environment. Phone screens are concept sketches with example numbers.

Markdown export of the live page (https://claude.ai/artifact/7JQL1EJPsYT8L1ZL48DuuL). The phone sketches are described in text under each concept. Problem IDs link to the F&O Problem Bank (https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc).

## Contents

- [Summary](#the-short-version): The short version
- [The numbers](#the-size-of-the-problem-in-india): The size of the problem in India
- [Where discipline breaks](#eight-patterns-traders-struggle-with): Eight patterns traders struggle with
- [Around the world](#nine-ways-others-help-traders-keep-their-rules): Nine ways others help traders keep their rules
- [Design rules](#eight-rules-the-research-points-to): Eight rules the research points to
- [Guardrails](#before-the-open-after-a-loss-at-the-order): Before the open, after a loss, at the order
- [Soft nudges](#change-what-the-trader-notices-not-what-they-can-do): Change what the trader notices, not what they can do
- [One trading day](#tuesday-8-december-with-all-three): Tuesday 8 December with all three
- [Sources](#where-each-claim-comes-from): Where each claim comes from

## The short version

Sahi already covers the end of a bad day well: P&L Protect trails the day's P&L, and the Kill Switch closes positions and can't be reversed. The gaps come earlier and are smaller. Limits can be loosened mid-session, a tripped limit can be set again, nothing slows the next order after a loss, and nothing stops a stop being dragged away. The tools that work elsewhere share one idea: decide while calm, then make that decision slow to undo. Two softer ideas, in the spirit of the Discipline Score, work on attention instead of access: a grade for how each trade was traded, and a check-in on the trader's state of mind.

### Guardrails

- **Day Plan** (before the open). Set the day's max loss, trades, lot size and rules before the first order. Tighten any time. Loosening waits until tomorrow, and a tripped limit stays tripped. Solves: [P165](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P165), [P166](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P166), [P167](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P167), [P168](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P168), [P149](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P149).
- **Reset** (after a loss). When a loss starts steering the trading (a quick re-entry, a second loss, double size, adding to a loser), new entries pause for 15 minutes. Exits stay open. The pause shows the trader's own numbers and asks for the next plan. Solves: [P065](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P065), [P064](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P064), [P169](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P169), [P170](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P170).
- **Risk-first ticket** (at the order). Pick where you're wrong, on the option or on the NIFTY level, and the ticket sizes the trade to your rupee risk. Once in, the stop can only tighten, and every result is shown in R. Solves: [P171](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P171), [P172](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P172), [P169](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P169), [P173](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P173).

### Soft nudges

- **Trade Grades** (after every trade). Each closed trade gets a grade for how it was traded, not what it made. A loss that kept the plan is an A; a win that broke it isn't. Monday brings one habit to work on. Solves: [P173](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P173), [P174](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P174), [P111](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P111).
- **Check-in** (through the day). Three taps before the open, one tap to name a feeling after a big move, and a calm view that shows R instead of rupees. Each answer comes back with the trader's own record. Solves: [P072](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P072), [P065](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P065), [P170](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P170).

### Key findings

**Traders break plans in a predictable direction.** On a brokerage that required a stop and a target on every position (about 188,000 traders), the most common response to a losing position was to widen the stop. Traders also took gains early. When offered a way to commit to their first plan, more of them took it ([Heimer, Iliewa, Imas and Weber, AER 2025](https://www.aeaweb.org/doi/10.1257/aer.20210307)).

**Losses raise risk-taking within hours.** Futures traders with morning losses were about 16% more likely to take above-average risk that afternoon ([Coval and Shumway](https://rpc.cfainstitute.org/research/cfa-digest/2005/11/do-behavioral-biases-affect-prices-digest-summary)). In India, over 75% of loss-making F&O traders kept trading after two straight loss years ([SEBI study, via Business Standard](https://www.business-standard.com/amp/opinion/editorial/a-losing-proposition-odds-are-against-individuals-in-f-o-trading-124092401316_1.html)).

**The best tools tighten at once and loosen slowly.** UK gambling rules apply a lower limit immediately; a higher one waits 24 hours and needs a second confirmation. Starling's gambling block takes 48 hours to switch off, with no override. TopstepX's Daily Risk Lock holds until the session ends, even against support. On Sahi, P&L Protect can be set again until 3:15 pm after it trips.

**A pause alone changes little; personal numbers help.** In a randomised trial with 23,234 Norsk Tipping players, mandatory breaks didn't change how much people bet once they resumed ([Hopfgartner et al.](https://pmc.ncbi.nlm.nih.gov/articles/PMC9844935)). Feedback on their own play did cut time and money spent ([Auer and Griffiths](https://www.frontiersin.org/articles/10.3389/fpsyg.2016.01875)). SEBI's generic "9 out of 10 lose" pop-up has shown at every login since July 2023, and 87.7% still lost in FY26.

**Hard limits work at scale.** ASIC's CFD leverage limits cut retail net losses by 91% a quarter in their first year. The US forex leverage cap improved traders' returns ([Heimer and Simsek](https://nber.org/papers/w24176)). Korea's cash and training rules cut single-stock leveraged ETF turnover by about 94%. A broker can't set leverage, but it can offer self-set limits that are just as hard to undo.

**Options near expiry are where the money goes.** Options were 92% of individual traders' F&O losses in FY26. Retail options trading in India is about 90% day trading and surges as contracts near expiry ([Agarwal et al.](https://www.aeaweb.org/conference/2026/program/paper/StD8aadb)). US retail buyers lost on cheap weekly options and on same-day options.

**Design can push trading up.** Points for trades raised trading by 39% in an Ontario Securities Commission experiment. Trading on a smartphone tilts investors toward lottery-like stocks ([Kalda et al.](https://www.nber.org/papers/w28363)). Massachusetts fined Robinhood $7.5 million over game-like features and options approvals. Discipline features should reward keeping the plan, never trading more.

## The size of the problem in India

SEBI's latest study covers FY25 and FY26. Participation fell after the November 2024 measures, but most individual traders still lose, and young traders lose most often.

| Measure | Value | Context |
| --- | --- | --- |
| Individual F&O traders who lost money, FY26 | **87.7%** | 90.9% in FY25 |
| Net loss of individual traders, FY26 | **₹91,685 cr** | ₹1.12 lakh cr in FY25 (revised) |
| Share of that loss from options | **92%** | Futures make up the rest |
| Transaction costs paid by individuals, FY26 | **≈₹25,000 cr** | ≈₹1 lakh cr over FY22 to FY26 |
| Traders under 30 who lost money, FY26 | **≈89%** | Under-30s are 43% of individual traders |
| Loss-makers who kept trading after two loss years | **75%+** | SEBI study of FY22 to FY24 |

Sources: [Business Today](https://www.businesstoday.in/personal-finance/story/87-7-of-fo-traders-lost-money-in-fy26-despite-sebi-curbs-why-retail-investors-keep-losing-567419-2026-11-14), [Moneylife](https://www.moneylife.in/article/retail-fo-traders-lose-91685-crore-in-fy2526-despite-sebi-curbs-average-loss-hits-117-lakh-govt/81318.html), [Moneylife on options](https://www.moneylife.in/article/92-percentage-of-aggregate-losses-incurred-by-individuals-are-from-options-trading-sebi-study/81429.html), [Policy Edge](https://www.policyedge.in/p/nearly-9-in-10-individual-fo-traders-lost-money-as-participation-fell-18-sebi-studies), [Free Press Journal](https://www.freepressjournal.in/business/89-of-young-fo-traders-lose-money-finds-sebi-study), [Business Standard](https://www.business-standard.com/amp/opinion/editorial/a-losing-proposition-odds-are-against-individuals-in-f-o-trading-124092401316_1.html). Figures are SEBI's as reported; the cost figures were not checked against the SEBI PDF.

## Eight patterns traders struggle with

These come up across trader forums, regulator data and research in several markets. Each links to rows in the problem bank, with what Sahi covers today.

### Chasing a loss

After a stop-out, the next trade comes within minutes, often bigger, to win the money back.

- Morning losses made futures traders about 16% more likely to take big afternoon risk ([Coval and Shumway](https://rpc.cfainstitute.org/research/cfa-digest/2005/11/do-behavioral-biases-affect-prices-digest-summary)).
- Traders who beat it describe a fixed 15 to 20 minute no-re-entry rule ([TradingQnA](https://tradingqna.com/t/how-do-you-control-the-urge-to-take-one-more-trade-after-a-loss/194317)).
- Problem bank: [P065](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P065), [P064](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P064)
- Sahi today: **Partly on Sahi.** Kyro's Take a Break signal advises; the score grades it a month later.

### Moving the stop

The plan said ₹2,000. In the trade, the stop gets dragged further away, then cancelled.

- Widening the stop was the most common reaction to a losing position ([Heimer et al.](https://www.chicagobooth.edu/review/two-big-strategic-mistakes-investors-make)).
- One trader moved a crude oil stop, added a lot, and lost about ₹35,000 ([TradingQnA](https://tradingqna.com/t/what-has-been-your-biggest-mistake-when-trading-your-learning-from-it/6615)).
- Problem bank: [P171](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P171)
- Sahi today: **Partly on Sahi.** Auto SL/TP sets a stop at entry; moving it has no check.

### Adding to a loser

Averaging down a falling option grows the position just as the trade fails.

- Open losses push people to take more risk, while realised losses make them careful ([Imas, 2016](https://econpapers.repec.org/RePEc:aea:aecrev:v:106:y:2016:i:8:p:2086-2109)).
- A review of thousands of trades found averaged-down entries lost money ([TradingQnA](https://tradingqna.com/t/behaviour-beats-the-chart-what-thousands-of-trades-told-us-about-winning/197638)).
- Problem bank: [P169](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P169)
- Sahi today: **Not on Sahi.** Size jumps are graded a month later.

### Overtrading and its costs

Many small trades turn charges into the biggest line on the loss.

- Individuals paid about ₹25,000 crore in transaction costs in FY26 ([SEBI via Policy Edge](https://www.policyedge.in/p/nearly-9-in-10-individual-fo-traders-lost-money-as-participation-fell-18-sebi-studies)).
- A Bank Nifty trader doing five or six trades a day said charges ate almost 60% of the profit ([TradingQnA](https://tradingqna.com/t/how-do-you-manage-your-charges/164857)).
- Problem bank: [P064](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P064), [P081](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P081)
- Sahi today: **Partly on Sahi.** Kyro's Order Count signal advises; no trade cap.

### Expiry-day lottery tickets

Cheap far-out-of-the-money buys in the last half hour, which mostly expire worthless.

- Retail options activity in India surges as contracts reach zero days to expiry ([Agarwal et al.](https://www.aeaweb.org/conference/2026/program/paper/StD8aadb)).
- US retail lost money on cheap weekly options and on same-day options ([Bryzgalova et al.](https://www.london.edu/faculty-and-research/academic-research/r/retail-trading-in-options-and-the-rise-of-the-big-three-wholesalers); [Beckmeyer et al.](https://www.bnnbloomberg.ca/day-traders-lose-358-000-per-day-gambling-on-zero-day-options-1.1910634)).
- Problem bank: [P172](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P172)
- Sahi today: **Not on Sahi.** Limits cap the day, not the kind of trade.

### Limits that can be undone

Daily limits reset each morning, a tripped limit can be set again, and no one else is in the loop.

- P&L Protect can be re-applied until 3:15 pm after a trigger ([Sahi FAQ](https://www.sahi.com/faq/p-and-l-protect)).
- Traders ask for weekly caps and no edits mid-session ([FYERS community](https://fyers.in/community/product-feedbacks/post/control-emotion-building-habits-uOPedoGUUd92Uc0)); some hand their login to family until a cooldown ends ([TradingQnA](https://tradingqna.com/t/how-do-you-control-the-urge-to-take-one-more-trade-after-a-loss/194317)).
- Problem bank: [P165](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P165), [P166](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P166), [P167](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P167), [P149](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P149)
- Sahi today: **Partly on Sahi.** The Kill Switch holds; P&L Protect can be re-armed.

### Feedback that arrives a month later

The Discipline Score grades a whole month and needs 25 trades. Journals get asked for, then go unused.

- Zerodha removed its trading journal for very low usage ([TradingQnA](https://tradingqna.com/t/feature-request-trading-journal-in-kite-platform/183717)).
- Edgewonk's Tiltmeter only works if the trader rates every trade ([Edgewonk](https://edgewonk.zendesk.com/hc/en-us/articles/360010150259)).
- Problem bank: [P173](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P173), [P174](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P174), [P111](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P111), [P170](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P170)
- Sahi today: **Partly on Sahi.** Monthly score, explained by Kyro; no per-trade view.

### When trading turns compulsive

For some, losses lead to loans, secrecy and debt, and a one-day lock isn't enough.

- NIMHANS treated a 29-year-old whose F&O trading left about ₹80 lakh of loan-app debt ([Deccan Herald](https://www.deccanherald.com/india/karnataka/bengaluru/nimhans-team-pulls-man-out-of-stock-trading-addiction-3874629); [case report](https://pmc.ncbi.nlm.nih.gov/articles/PMC12902185)).
- England's NHS gambling clinic reports crypto and day-trading cases among young people ([Cointelegraph](https://cointelegraph.com/news/crypto-trading-addiction-growing-says-uk-nhs-chief)).
- Problem bank: [P168](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P168), [P167](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P167)
- Sahi today: **Not on Sahi.** No break longer than a day; no help line in the flow.

## Nine ways others help traders keep their rules

Regulators gate access and cap leverage. The platforms traders praise give them hard, self-set limits that are slow to loosen. Gambling-harm services have tested many of the same ideas on millions of people.

### Earn access first

*Prove knowledge or practise before trading.*

- **Korea:** An online course and mock trading before a first futures or options trade. Since 19 Aug 2026, single-stock leveraged ETFs also need ₩30 million in cash, 3 hours of training and 5 days on the exchange simulator ([Finance Magnates](https://www.financemagnates.com/forex/regulation/korea-cut-leveraged-etf-trading-by-94-now-investors-face-a-five-day-test/)).
- **China:** Stock options need ¥500,000 in average assets over 20 days, a knowledge test and simulated trading. Access comes in three levels, with writing options last ([CSRC Shenzhen](https://www.csrc.gov.cn/shenzhen/c105614/c7461701/content.shtml)).
- **Singapore:** A Customer Knowledge Assessment before complex products, valid for one year ([MAS](https://www.mas.gov.sg/regulation/notices/notice-sfa-04-n12)).
- **US:** Brokers approve options by level. In June 2026 FINRA replaced the $25,000 pattern-day-trader minimum with intraday margin checks ([FINRA](https://www.finra.org/compliance-tools/weekly-archive/04152026)).
- **What it shows:** Korean leveraged ETF turnover fell about 94% after the cash rule.
- Sahi today: **Regulator's job.** India asks for income proof to open F&O.

### Cap leverage and product risk

*Limit how much can be lost per rupee put in.*

- **EU, UK:** CFD leverage from 30:1 to 2:1, close-out at 50% of margin, no negative balances, and a standard warning showing what share of accounts lose ([ESMA](https://www.esma.europa.eu/press-news/esma-news/esma-adopts-final-product-intervention-measures-cfds-and-binary-options)).
- **Australia:** The same CFD limits. Retail net losses fell 91% a quarter in the first year ([ASIC](https://asic.gov.au/about-asic/news-centre/find-a-media-release/2022-releases/22-082mr-asic-s-cfd-product-intervention-order-extended-for-five-years/)).
- **Germany:** Futures that can lose more than the deposit are banned for retail since 2023 ([BaFin](https://bafin.de/SharedDocs/Veroeffentlichungen/EN/Aufsichtsrecht/Verfuegung/vf_20220930_Allgemeinverfuegung_Produktintervention_bezueglich_Futures_en.html)).
- **India:** Bigger lots, upfront premium, one weekly expiry per exchange, extra expiry-day margin and higher STT from April 2026.
- **What it shows:** the US forex leverage cap cut losses and improved returns ([Heimer and Simsek](https://nber.org/papers/w24176)), yet 87.7% of Indian F&O traders still lost in FY26.
- Sahi today: **Regulator's job.** Brokers apply SEBI's rules.

### A hard stop for the day

*Square off at a set loss and block new trades until the session ends.*

- **TopstepX:** A personal daily loss limit that can't be removed mid-session, and a Daily Risk Lock that freezes every limit until 5 pm CT. Support can't reverse it ([Topstep](https://help.topstep.com/en/articles/10400735-topstepx-daily-risk-lock)).
- **Tradovate:** Daily and weekly loss limits that liquidate and lock the account for the session ([Tradovate](https://www.tradovate.com/daily-loss-limit/)).
- **Dhan:** P&L exit with an optional kill switch. A second kill switch on the same day can't be switched off ([Dhan](https://dhan.co/support/account-related/traders-controls/how-can-i-activate-the-kill-switch/)).
- **Prop firms:** FTMO-style rules: a 5% daily loss and 10% total loss end the account. Traders pay to trade under them ([FTMO](https://ftmo.com/en/how-to-pass-ftmo-challenge)).
- Sahi today: **Partly on Sahi.** P&L Protect and a Kill Switch that closes positions; P&L Protect is set fresh each day and can be re-armed.

### Tighten now, loosen later

*Make the safe change instant and the risky change slow.*

- **UK:** A lower deposit limit applies at once. A higher one waits 24 hours, then needs a second confirmation ([Gambling Commission](https://www.gamblingcommission.gov.uk/consultation-response/autumn-2023-consultation-proposed-changes-to-lccp-and-rts-consultation/proposal-1e-i-reviewing-limits-and-feedback-on-gambling-activity-increasing)).
- **UK banks:** Starling's gambling block takes 48 hours to switch off, with no override ([Starling](https://starlingbank.com/blog/48h-reactivation-delay-on-gambling-merchant-block)). Monzo lets people pick a cooldown from 2 days to a year ([Monzo](https://monzo.com/help/account-and-profile/gambling-spending-block-how-to)).
- **India:** Zerodha's kill switch can be turned back on only after 12 hours ([Zerodha](https://support.zerodha.com/category/console/segments/killswitch/articles/what-is-the-kill-switch)).
- Sahi today: **Not on Sahi.** Limits can be raised at any time.

### Longer breaks

*Step away for weeks, with no early way back.*

- **Binance:** A futures cooling-off period of a day to a month that can't be cancelled early ([Binance](https://www.binance.com/en/futures/responsible-trading)).
- **Australia:** BetStop, a national self-exclusion register: 3 months to life, and it can't be shortened ([ACMA](https://www.acma.gov.au/betstop-national-self-exclusion-registertm)).
- **India:** Groww's F&O Pause can be undone ([Groww](https://groww.in/blog/fno-pause-on-groww)); FYERS asks for income proof to switch F&O back on.
- **What it shows:** 79% of Norsk Tipping players called its mandatory loss limit useful, and very few moved to other operators ([Auer, Reiestad and Griffiths](https://link.springer.com/article/10.1007/s11469-018-9892-x)).
- Sahi today: **Not on Sahi.** The Kill Switch lasts to the end of the day.

### A second person in the loop

*Someone the trader trusts approves any loosening.*

- **Dhan:** Trade Buddy sent an OTP to a chosen contact to unlock the kill switch; users asked for it to be optional ([MadeForTrade](https://madefortrade.in/t/now-live-now-trade-better-on-dhan-with-traders-controls/3167)).
- **Blockers:** Remojo alerts up to five partners when protections are reduced ([Remojo](https://intercom.help/remojo/en/articles/6697780-how-does-accountability-work-what-triggers-accountability-notifications-to-my-partner-how-do-the-bets-work)).
- **US:** FINRA Rule 4512 has brokers ask every client for a trusted contact person ([FINRA](https://www.finra.org/rules-guidance/guidance/faqs/frequently-asked-questions-regarding-finra-rules-relating-financial-exploitation-seniors)).
- **India:** Some traders hand their login to family until an agreed cooldown ends.
- Sahi today: **Not on Sahi.** Loosening needs no one else.

### Checks at the order

*Stops and size are checked before the order goes.*

- **IG:** Limited-risk accounts need a guaranteed stop on every position ([IG](https://www.ig.com/sg/help-and-support/orders--stops-and-limits/stops-and-limits/why-do-i-need-a-guaranteed-stop-on-every-position)).
- **IBKR:** Precautionary settings warn when an order passes a size or value limit ([Interactive Brokers](https://www.interactivebrokers.com/support/faq/content/23599336)).
- **Research:** Offered a way to commit to their first exit plan, more traders took the trade ([Heimer et al.](https://www.nber.org/system/files/working_papers/w30910/w30910.pdf)).
- Sahi today: **Partly on Sahi.** Auto SL/TP and trailing stops; no size cap, and widening a stop isn't checked.

### Feedback on your own behaviour

*Show people their own patterns, in their own numbers.*

- **Sahi:** The Discipline Score grades seven habits monthly from 25 trades, and Kyro explains it ([Sahi FAQ](https://www.sahi.com/faq/discipline-score)).
- **Journals:** Edgewonk overlays rule-keeping on the equity curve; TradeZella tracks rule streaks ([TradeZella](https://help.tradezella.com/en/articles/10371695-understanding-and-using-progress-tracker-rules)).
- **eToro:** A 1 to 10 risk score; at 8, a trader can't gain new copiers ([eToro](https://www.etoro.com/blog/from-etoro/announcing-upcoming-changes-copytrading-experience/)).
- **Gambling:** Australia sends monthly statements of wins and losses. Feedback on a person's own play cut time and money spent ([Auer and Griffiths](https://www.frontiersin.org/articles/10.3389/fpsyg.2016.01875)).
- Sahi today: **Partly on Sahi.** Monthly, needs 25 trades, no trade-level view.

### Fewer nudges to trade

*Remove features that make trading feel like a game.*

- **US:** Massachusetts fined Robinhood $7.5 million and ended celebratory imagery tied to how often people trade ([InvestmentNews](https://www.investmentnews.com/regulation-legal-compliance/robinhood-to-pay-75m-to-settle-massachusetts-charges/248214)).
- **Canada:** Rewarding trades with points raised trading by 39% ([OSC](https://www.osc.ca/en/news-events/news/osc-study-finds-gamification-techniques-influence-retail-investors)).
- **India:** SEBI's risk pop-up at every login ([Zerodha](https://support.zerodha.com/category/your-zerodha-account/login-credentials/login-credentials-of-trading-platforms/articles/risk-disclosure-on-derivatives)); Zerodha's [Privacy Mode](https://zerodha.com/z-connect/kite/introducing-privacy-mode-on-kite) hides live P&L.
- Sahi today: **Partly on Sahi.** The day's P&L pill is always on screen (P072).

### Indian brokers at a glance

| Broker | Exit at a day's P&L | Lock after it trips | How hard to undo | Longer break | Second person |
| --- | --- | --- | --- | --- | --- |
| **Sahi** | P&L Protect, with trailing and a profit floor | Kill Switch, closes open positions | Kill Switch can't be undone; P&L Protect can be set again until 3:15 pm | — | — |
| **Zerodha** | — | Kill switch per segment | Back on after 12 hours | Deactivate F&O, then the full activation process | — |
| **Dhan** | P&L Exit, optional kill switch | Kill switch for the day | A second activation in a day can't be undone | — | Trade Buddy, now optional |
| **Groww** | Safe Exit | Lock F&O trading for the day | Holds to 11:59 pm | F&O Pause, can be undone | — |
| **Upstox** | P&L alerts or auto square-off, paid add-on | Kill switch | 12 hours or more | — | — |
| **FYERS** | Smart Exit | Take a Break, rest of the day | — | Income proof to switch F&O back on | — |

From broker help pages and a 13 Oct 2026 comparison by [OneTradeJournal](https://onetradejournal.com/brokers/kill-switch-comparison). A dash means it wasn't found in that broker's documentation.

## Eight rules the research points to

Every concept below follows these.

- **Decide before the bell.** Plans made while calm hold better. If-then plans had a medium-to-large effect on reaching goals across 94 studies ([Gollwitzer and Sheeran](https://kops.uni-konstanz.de/entities/publication/2e749bfb-8533-437c-8203-7e788c910c5f), d = 0.65).
- **Tighten instantly, loosen tomorrow.** Every lasting tool in the scan makes the safe change free and the risky change slow.
- **Never block an exit.** Locks stop new risk only. Exits, tighter stops and hedges that reduce margin always go through.
- **Pair a pause with a plan.** Breaks alone didn't change betting; personal feedback did. Use the pause to show the trader's own numbers and ask for the next step.
- **Fire on the trader's own pattern.** Nudges that fire too often get switched off ([P027](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P027)). Thresholds should come from each trader's normal pace and size, chosen in advance.
- **Reward keeping the plan, never trading more.** No streaks, badges or confetti tied to the number of trades.
- **Speak in rupees, lots and R.** "₹1,365 more at risk" is concrete. "9 out of 10 lose" stopped registering years ago.
- **Judge the decision, not the result.** People rate the same decision higher when it happens to turn out well ([Baron and Hershey](https://bear.warrington.ufl.edu/brenner/mar7588/Papers/baron-hershey-jpsp1988.pdf)). Feedback has to say when a loss was a good trade.

## Before the open, after a loss, at the order

The three work alone, but share one rulebook: the Day Plan sets the rules, Reset enforces them after a loss, and the risk-first ticket enforces them on each trade. The sketches follow one example trader on Tuesday 8 December 2026, a NIFTY expiry day.

### Day Plan

*Before the open*

**Set the day's rules before the first order. Tighten them any time; loosening waits until tomorrow, and a tripped limit stays tripped.**

- Solves: [P165](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P165), [P166](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P166), [P167](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P167), [P168](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P168), [P149](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P149), [P064](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P064)
- Builds on: P&L Protect · Kill Switch · Kyro

#### Screens

**Screen 1: The morning plan.** Prefilled from yesterday, with one suggestion from Kyro based on the trader's own losing days.

- Time 9:05
- Today's plan (Tue 8 Dec · F&O) · [Expiry day]
- Kyro: On 14 of your last 19 losing days, the loss came after trade 6. Keep the cap at 6?
- Max loss today: ₹4,000 · Max trades: 6 · Max lots per order: 3 · Risk per trade: ₹2,000 = 1R · Trading window: 9:20 – 2:30
- Stops only tighten (on) · No expiry buys under ₹5 after 2:45 (on) · No adding to a losing option (off) · Weekly loss cap ₹10,000 (on)
- Tighten any time. Loosening starts tomorrow at 9:00 am.
- Button: [Start the day with this plan]

**Screen 2: Loosening waits.** The plan bar shows what's left of the day's limits. Raising a limit is queued for the next session unless a plan partner approves it.

- Time 11:25
- NIFTY 08 DEC 26200 CE · ₹96.40 −28.2%
- Plan · ₹745 left · 2/6 trades
- Chart: Five-minute chart of the option falling from 136 to 96 with two stopped-out trades
- Raise today's max loss to ₹6,000?
- Your plan doesn't loosen mid-session. This change starts tomorrow, Wed 9 Dec at 9:00 am, and you'll confirm it then.
- Button: [Keep ₹4,000 today]
- Button: [Raise from tomorrow]
- Or ask your plan partner, Rohan, to approve it today. Rohan sees this request only, never your positions.

**Screen 3: A tripped limit stays tripped.** Unlike today's P&L Protect, the trip can't be re-armed. Anything that cuts risk still goes through.

- Time 1:58
- Plan done for today · Max loss reached at 1:58 pm. 1 position squared off.
- Day P&L: −₹4,032 · Charges, shown separately: ₹164 · Trades: 5 of 6 · Worst trade: −1.1R
- New F&O entries reopen · Wed 9 Dec, 9:15 am · No one can unlock this today, including support.
- Still open to you · Exit / Tighten stop / Hedge
- Button: [See today in R]
- Button: [Kyro's one-minute review]

#### How it works

1. Before the first F&O order of the day, a sheet shows yesterday's plan: max loss, max trades, max lots per order, risk per trade, trading window, and optional rules such as stops only tighten, no expiry-day buys under ₹5 after 2:45 pm, no adding to a losing option, and a weekly loss cap.
2. Kyro proposes numbers from the trader's own record, for example capping trades where their losses usually start.
3. During the session, a slim plan bar on the chart shows what's left of the loss budget, trades and lots.
4. Tightening applies at once. Loosening is queued for the next session and confirmed again that morning. A plan partner, if added, can approve an early change by OTP.
5. When the max loss hits, positions square off as P&L Protect does today, and new F&O entries stay locked until the next session. The trip can't be re-armed.
6. Weekly and monthly caps work the same way. A long break of a week to six months can't be ended early.

#### Rules and edge cases

- Opt-in. With no plan, Sahi behaves as it does today.
- Locked means no new risk. Exits, tighter stops and hedges that reduce margin still go through.
- Max loss counts realised plus open P&L. Charges show separately.
- A plan partner sees the request only, never positions or P&L.
- Every rule that fires is logged against the trade, so the Discipline Score and Kyro can explain the day ([P173](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P173)).
- A max loss far below the trader's usual range asks once before saving, to catch a typo.

#### Evidence and precedent

- Offered a commitment to their first plan, more traders took it; widening stops was the usual failure ([Heimer et al.](https://www.aeaweb.org/doi/10.1257/aer.20210307)).
- UK gambling rules: a higher limit waits 24 hours plus a second confirmation; a lower one applies at once.
- TopstepX's Daily Risk Lock and Tradovate's risk lock hold until the session ends.
- Starling's 48-hour delay, Monzo's 2-day to 1-year cooldown, Binance's cooling-off with no early end.
- 79% of Norsk Tipping players called a mandatory loss limit useful.
- Traders ask for it: weekly caps and no mid-session edits (FYERS), an automatic max-loss lock ([TradingQnA](https://tradingqna.com/t/max-loss-kill-switch-please/128742)), Trade Buddy (Dhan).

#### What to measure

- Share of active F&O traders using a plan on three or more days a week.
- New entries after a loss-limit trip. Target: zero.
- Days when the realised loss passes the plan's max loss, which should come from slippage only.
- Loosening requests withdrawn before they take effect.
- 90-day retention and F&O trading days of plan users against similar traders without one.

#### Risks

- Traders who want flexibility may leave. Keep it opt-in, and frame it as a rulebook traders choose, like a prop firm's.
- A limit set too tight by mistake. Show the rupee amount in words and ask once below the trader's usual range.
- Margin events while locked. Risk-reducing orders always go through.

#### First version, then later

**First:** max loss through P&L Protect, max trades, max lots, loosening from tomorrow, and no re-arming after a trip.

**Later:** weekly and monthly caps, a plan partner, long breaks, and Kyro's suggested numbers.

### Reset

*After a loss*

**When a loss starts steering the trading, new entries pause for 15 minutes. Exits stay open, and the pause is spent on the trader's own numbers and the next plan.**

- Solves: [P065](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P065), [P064](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P064), [P169](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P169), [P170](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P170), [P090](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P090)
- Builds on: Kyro's Take a Break and Order Count signals · the "Don't chase losses" habit

#### Screens

**Screen 1: The pause.** A second loss in a row starts a 15-minute pause on new entries in that underlying. The countdown sits on the order buttons.

- Time 11:21
- Reset · 14:52 · Two losses in a row. New NIFTY option entries pause until 11:36 am.
- NIFTY 08 DEC 26200 CE · ₹99.40 −25.9%
- Chart: Chart with two buys, each followed by a stop-out
- Day −₹3,255 · −1.6R · 2 of 6 trades
- Buttons: [Buy · 14:52] (greyed out) / [Sell · 14:52] (greyed out)
- Exits, tighter stops and hedges still go through.
- Button: [Open the reset]

**Screen 2: The reset.** A replay of the last trades, one personal number, and three one-tap questions. The answers are saved with the next trade.

- Time 11:22
- Reset (Back at 11:36 am · 13:58 left) · [Close]
- Chart: Replay of the morning: a stop-out at minus 1R, then a re-entry five minutes later stopped out at minus 0.6R
- Your trades within 10 minutes of a loss, this month · 6 of 23 made money · −₹18,400
- What happened on the last trade? **Stop hit** (selected) / Exited early / Moved my stop
- Is your next trade in today's plan? Yes / **Not sure** (selected)
- Your next setup: Opening range / VWAP reclaim / **None today** (selected)
- Button: [Done]

**Screen 3: The averaging check.** Adding to a losing option shows the new average, the loss at the stop in rupees and R, and the trader's record on such adds.

- Time 10:41
- Buy · NIFTY 08 DEC 26200 CE (LTP ₹108.00 −19.5%)
- Quantity: 3 lots · 195 · Order: Market
- You're adding to a losing option. Position: 1 lot → 4 lots · Average price: ₹134.20 → ₹114.55 · Loss if ₹103.20 stop hits: ₹2,015 → ₹2,951 · In R: 1.0R → 1.5R
- Your adds to losing options since August · 3 of 11 recovered · −₹14,200
- Button: [Don't add]
- Button: [Add anyway]
- Adding anyway counts against "Keep trade size steady".

#### Triggers the trader can pick

- A stop-out, or a loss bigger than 1R.
- Two losing trades in a row.
- A new entry within 10 minutes of a losing exit.
- Twice the usual size right after a loss.
- Adding to a losing option.
- A burst of orders, for example four in five minutes.

They're chosen in the Day Plan. Defaults come from the trader's own data.

#### How it works

1. A trigger fires and a card opens over the chart, saying what happened in plain words.
2. New entries pause for 5, 15 or 30 minutes, as set in the plan, in that underlying or across F&O. Buy and Sell show the countdown; Exit, Modify and hedges stay live.
3. The pause replays the last trades and asks three one-tap questions: what happened, is the next trade in the plan, and what's the next setup.
4. It shows one personal number, such as how trades taken within 10 minutes of a loss have gone this month.
5. After the pause, the first order asks for a one-tap reason: setup A, setup B or recovery. Trades tagged recovery get their own line in the evening review.
6. A second Reset in a session doubles the pause. A third ends the day, if the plan says so.

#### Rules and edge cases

- Never blocks exits, tighter stops or hedges.
- Learns each trader's normal pace and size, so a scalper who places 40 trades a day isn't paused at trade six.
- One snooze a day, logged as a habit break, unless the plan locks Reset on.
- Scalper mode gets a slim banner instead of a card.
- Reaches the trader on the chart in use, with haptics, and as a push if the app is in the background ([P090](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P090)).

#### Evidence and precedent

- Morning losses made futures traders about 16% more likely to take big afternoon risk (Coval and Shumway).
- Over 75% of Indian loss-makers kept trading after two loss years (SEBI).
- Traders' own fix is a 15 to 20 minute no-re-entry rule. Others ask for an automatic break after a set number of trades ([FYERS](https://fyers.in/community/t/feature-request-auto-take-a-break-trigger-based-on-trade-count/11447)).
- Breaks alone didn't change betting in a 23,234-player trial, so Reset pairs the pause with a re-plan.
- Feedback on a person's own play cut time and money spent (Auer and Griffiths).
- Open losses push risk-taking up (Imas), which is why adding to a loser gets its own check.

#### What to measure

- New entries within 10 minutes of a losing exit.
- Average result of the first trade after a loss.
- Share of adds made to losing options.
- Snooze and switch-off rate. Aim for under 20%.
- The "Don't chase losses" habit score.

#### Risks

- Annoying good traders. Use personal baselines, chosen triggers and a slim banner for fast traders.
- Dodging it by switching underlying. Offer a pause across all F&O.
- Missing a real setup. Allow 5-minute pauses and keep the countdown visible.

**First:** two triggers (a new entry within 10 minutes of a losing exit, and two losses in a row), a 15-minute pause per underlying, and one personal number.

**Later:** the averaging check, reason chips, longer pauses on repeats, and learned baselines.

### Risk-first ticket

*At the order*

**Pick where you're wrong, on the option or on the NIFTY level, and the ticket sizes the trade to your rupee risk. Once in, the stop can only tighten, and every result is shown in R.**

- Solves: [P171](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P171), [P172](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P172), [P169](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P169), [P149](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P149), [P173](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P173)
- Builds on: Auto SL/TP · trailing stops · the stop and target markers in the Payoff prototype

#### Screens

**Screen 1: Size from the stop.** The trader says where they're wrong; the ticket proposes lots that fit ₹2,000 of risk and shows the stop and target on the payoff.

- Time 10:12
- Buy · NIFTY 08 DEC 26200 CE (LTP ₹134.20 · NIFTY 26,180)
- Switch: **Stop on NIFTY** (on) / Stop on option
- Wrong if NIFTY falls to: 26,106 · Option stop, estimated: ≈ ₹103.20 · Target at 1:2: ≈ ₹196.20 · Risk per trade: ₹2,000 plan
- Size that fits your risk · 1 lot 65 qty · Loss at stop ₹2,015, or 1.0R. Two lots would risk ₹4,030. Premium at risk if it expires worthless: ₹8,723.
- Chart: Payoff curve with the stop at NIFTY 26,106 losing 2,015 rupees and the target at 26,303 making 4,030 rupees
- Button: [Buy 1 lot · ₹8,723]

**Screen 2: Stops that hold.** Dragging the stop away shows the extra rupees at risk. With "stops only tighten" on, the move is blocked and Exit is one tap away.

- Time 10:40
- NIFTY 08 DEC 26200 CE · ₹108.00 −19.5%
- Chart: Chart with the entry at 134.20, the stop at 103.20 and a dashed line where the trader is dragging the stop down to 82.20
- Moving your stop away
- +₹1,365 more at risk · 1.7R in total
- Your plan for today: stops only tighten.
- Button: [Keep stop at ₹103.20]
- Button: [Exit now at ₹108.00]

**Screen 3: The expiry-day rule.** An optional rule the trader set in the morning. The block shows their own record on these trades, not a market statistic.

- Time 2:52
- Buy · NIFTY 08 DEC 26500 CE (₹3.40 · 10 lots · 650 qty · ₹2,210)
- [Expiring contracts close at 3:30 pm]
- Blocked by your plan · No buys under ₹5 in expiring contracts after 2:45 pm.
- Your expiry-day buys under ₹5 since June · 2 of 17 made money · −₹11,300 · (dots: 17 trades: 2 made money and 15 lost)
- This order puts at risk · ₹2,210 · It expires worthless unless NIFTY gains more than 320 points in the next 38 minutes.
- Button: [Cancel order]
- Button: [Change this rule from tomorrow]

#### How it works

1. The trader sets a risk per trade once, in rupees or as a share of F&O capital. Here it's ₹2,000.
2. On the ticket, they choose where they're wrong: an option price, or a NIFTY level that Sahi converts to an option price using delta and labels as an estimate.
3. The ticket proposes lots so the loss at the stop fits the risk, and shows what one more lot would risk. The target comes from the chosen ratio, 1:2 or 1:3.
4. The payoff chart shows the stop and target in rupees, using the markers already built in the Payoff prototype.
5. After entry, moving the stop closer is instant. Moving it away shows the extra rupees at risk and needs a press-and-hold; with "stops only tighten" on, it's blocked and Exit is offered instead.
6. On expiry day, an optional rule blocks buys under a set premium after a set time, and shows the trader's record on those trades.
7. Every closed trade is labelled in R, such as "−1.0R as planned" or "−1.7R, stop moved". This gives the Discipline Score its trade-level story.

#### Rules and edge cases

- Option buyers see two numbers: the loss at the stop, and the whole premium if the option expires worthless.
- If one lot already goes past the risk, the ticket says so and never rounds up quietly.
- The quantity is the trader's choice. The ticket shows the arithmetic, not advice.
- NIFTY-level stops are estimates. The order uses a stop-limit with a buffer, or a trigger on the index itself ([P001](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P001)).
- For multi-leg positions, the payoff engine finds the loss at the stop level.
- Press-and-hold applies only to moving a stop away, never to exits.

#### Evidence and precedent

- On a platform that required stops, widening them was the most common reaction to losses (Heimer et al.).
- IG requires a guaranteed stop on every position in limited-risk accounts. Interactive Brokers warns on orders above a set size or value.
- A trader moved a crude oil stop, added a lot, and lost about ₹35,000 (TradingQnA).
- Retail buyers lose on cheap short-dated options, and Indian retail activity peaks near expiry (Bryzgalova et al.; Beckmeyer et al.; Agarwal et al.).
- Sahi's own habits, "Stick to your stop-loss", "Make wins bigger than losses" and "Keep trade size steady", are graded a month after the trades today.

#### What to measure

- Share of F&O entries with a stop.
- Share of stops moved away.
- Average losing trade in R. Closer to −1.0R is better.
- Losing trades worse than −2R.
- Expiry-day buys under ₹5 among traders who turned the rule on.
- Extra time on the ticket. Aim for under a second with a saved risk.

#### Risks

- Slower orders for scalpers. Remember the risk and the usual stop distance, and keep it to one tap.
- Reading the size as advice. Show the calculation and let the trader confirm the quantity.
- Delta estimates drift. Label them, round on the safe side, and refresh them live.

#### First version, then later

**First:** risk per trade, a lot suggestion on the ticket, the extra-rupees check when a stop moves away, and results in R in the P&L Calendar.

**Later:** NIFTY-level stops, the expiry-day rule, and "stops only tighten" tied to the Day Plan.

## Change what the trader notices, not what they can do

Like the Discipline Score, these two never block an order. They work on attention and memory: how a trade is judged right after it closes, and how the trader feels before the next one. The sketches follow the same trader on Tuesday 8 December.

### Trade Grades

*Soft nudge · after every trade*

**Every closed trade gets a grade for how it was traded, not for what it made. A loss that kept the plan earns an A; a win that broke it doesn't.**

- Solves: [P173](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P173), [P174](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P174), [P111](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P111), [P170](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P170)
- Builds on: The Discipline Score's seven habits · Kyro's Analyse · P&L Calendar

#### Screens

**Screen 1: A grade, not a verdict on P&L.** When a trade closes, a card grades how it was traded. This loss kept every rule, so it's an A.

- Time 10:47
- NIFTY 08 DEC 26200 CE · ₹103.20 −23.1%
- Chart: Chart with a buy at 134.20 and the stop filled at 103.20
- Grade A: Good loss · Closed at ₹103.20 · −₹2,015 · −1.0R
- Checks: ✓ Stop kept at ₹103.20; ✓ Loss within 1R; ✓ Size 1 lot, your usual; ✓ Not a chase after a loss
- The plan worked even though the trade didn't. The same checks feed your Discipline Score.
- Details · Hides in 6 seconds

**Screen 2: Money and process, side by side.** A red day can still be a well-traded one. Kyro ties the grades to rupees so the lesson sticks.

- Time 6:40
- Tue 8 Dec (P&L Calendar · day view)
- Money · −₹3,255 · −1.6R · 2 trades | Process · B · 1 habit broken
- Grade A: 10:12 · 26200 CE — Good loss, −1.0R · Grade C: 10:52 · 26200 CE — Avoidable: in 5 min after a loss, −0.6R
- Kyro: This month your A and B trades made +₹1,900 in total. Your C and D trades lost −₹11,400. That's where the money goes.
- Days you kept the plan this month · 9 of 14 · A day without trades counts as kept.

**Screen 3: One habit a week.** Each Monday, Sahi suggests the habit that cost the most last week, in rupees. Days without trades count, so it never rewards trading more.

- Time 9:00
- This week's focus (Mon 14 Dec · a new week)
- The habit that cost you most last week · Don't chase losses · 7 entries within 10 minutes of a loss: −₹6,850. All your other trades: +₹2,100.
- Each wait of 10 minutes after a loss gets a tick · Mon ○, Tue ○, Wed ○, Thu ○, Fri ○ · Days without a loss, or without trades, count as kept.
- Last week's focus: keep trade size steady · Mon ✓, Tue ✓, Wed ✕, Thu ✓, Fri ✓
- Button: [Make it my focus]
- Button: [Pick another habit]

#### How it works

1. When a trade closes, a small card grades it A to D on how it was traded. It uses the Discipline Score habits that can be judged on a single trade: stop kept, loss within 1R, not a chase after a loss, size within the usual range, and, for wins, a win bigger than the usual loss.
2. The card separates process from result: a good loss, an earned win, a lucky win or an avoidable loss. It names the one habit that moved the grade, in rupees and R.
3. The card hides after six seconds and never blocks the next order.
4. The P&L Calendar shows a process grade next to the money for each day.
5. A count of plan-kept days grows on days with no broken habit. A day with no trades counts as kept.
6. Each Monday, Sahi suggests one focus habit for the week, the one that cost the most last week. That week's cards highlight it.
7. Grades start from the first trade, so traders below the Discipline Score's 25-trade minimum still get feedback.

#### Rules and edge cases

- Shown only after a trade closes, never while it's open.
- Fast traders get one summary card per five trades, or at the end of a burst, instead of a card per trade.
- Grades use the trader's own plan: risk per trade and usual size. Without a plan, they use the trader's 20-day medians.
- An exit forced by P&L Protect counts as a stop kept.
- A multi-leg position is graded as one trade.
- Private. No leaderboards, badges or confetti, and nothing is ever earned by placing more trades.
- Process uses its own colours, blue and amber, so it's never confused with P&L green and red.

#### Evidence and precedent

- People rate the same decision better when it happens to turn out well ([Baron and Hershey, 1988](https://bear.warrington.ufl.edu/brenner/mar7588/Papers/baron-hershey-jpsp1988.pdf); [replicated in 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC12372742)). A grade that ignores P&L corrects for that.
- Prop desks such as SMB Capital grade trades on execution and edge, not P&L, and warn against writing off good trades that lost ([The PlayBook](https://traderlion.com/trading-books/the-playbook-summary/)).
- Across 138 studies, tracking progress helped people reach goals, more so when progress was recorded ([Harkin et al., 2016](https://www.apa.org/news/press/releases/2015/10/progress-goals)).
- Trainees at a Bangalore call centre who reflected at the end of each day did better on their final test ([Di Stefano, Gino, Pisano and Staats](https://papers.ssrn.com/abstract=2414478)).
- People start goals more often at fresh starts such as Mondays and month starts ([Dai, Milkman and Riis, 2014](https://faculty.wharton.upenn.edu/wp-content/uploads/2014/06/Dai_Fresh_Start_2014_Mgmt_Sci.pdf)).
- Journals that need typing go unused; Zerodha removed its journal. Edgewonk's Tiltmeter needs a rating per trade. Grades have to be automatic.

#### What to measure

- Share of grade cards opened, not just shown.
- Share of A and B trades, month on month.
- Breaches of the weekly focus habit, week on week.
- Traders below 25 trades a month who now get feedback.
- How well a month's grades predict the next month's results in R. This tests the rubric itself.

#### Risks

- Feeling marked like at school. Use plain words, keep grades private, and praise good losses.
- A rubric that grades the wrong things. Check grades against later results, let Kyro explain each check, and tune.
- Gaming, such as wide stops to stay inside 1R. R comes from the plan's risk per trade, not from the stop distance.

#### First version, then later

**First:** the grade card with four checks (stop kept, loss within 1R, not a chase, size steady) and a process grade per day in the P&L Calendar.

**Later:** the Monday focus habit, Kyro's explanations of each grade, and grades for multi-leg positions.

### Check-in

*Soft nudge · through the day*

**Notice your state before it trades for you. Three taps before the open, one tap to name a feeling after a big move, and a calm view that shows R instead of rupees.**

- Solves: [P072](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P072), [P065](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P065), [P170](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P170), [P111](https://claude.ai/artifact/KJd28U4GEHTEycdmDBcjpc#P111)
- Builds on: Kyro's evening review · the Take a Break signal · the Day Plan sheet

#### Screens

**Screen 1: Three taps before the open.** Sleep, mood and the reason to trade. The answer comes back as the trader's own record, with one suggestion they can ignore.

- Time 9:02
- Before you trade (Tue 8 Dec · 5 seconds · only you see this) · [Skip]
- How did you sleep? Well / Okay / **Badly** (selected)
- Right now you feel: Calm / Excited / Anxious / **Frustrated** (selected)
- Why trade today? My setup / Bored / **Win back yesterday** (selected) / A tip
- Kyro: On mornings you picked "Win back yesterday", your day averaged −₹2,900 over 6 days. On "My setup" days, +₹640.
- Trade smaller today? · Sets max lots per order to 1, for today only. You can ignore this.
- Button: [Use 1 lot max today]
- Button: [Not today]

**Screen 2: Name the feeling.** After a big move, one tap names it, and Sahi answers with the trader's record. Calm view keeps rupees off screen until a tap.

- Time 10:47
- Calm view · Day −1.0R · 50% of limit left
- NIFTY 08 DEC 26200 CE · ₹103.20 stop filled
- Chart: Chart with the stop filled at 103.20; P&L shown in R instead of rupees
- That was a −1.0R loss. How does it feel?
- Chips: Frustrated / Anxious / Fine / **Want it back** (selected)
- Noted. Of the trades you took within 10 minutes of feeling this, **2 of 9** made money.
- Button: [Breathe for 30 seconds]
- This row hides in 5 seconds if you ignore it.

**Screen 3: A monthly mirror.** Average day by the reason to trade and by sleep, in the trader's own rupees. The help line appears here, never in a sales flow.

- Time 8:15
- Your trading by state (November · 22 trading days)
- Average day, by why you traded · My setup 11 days: +₹640 · Bored 4: −₹1,180 · Win back 6: −₹2,900
- Average day, by sleep · Slept well 12: +₹380 · Slept badly 5: −₹1,450
- Kyro: Your worst days start with "Win back yesterday". Next time you pick it, Sahi will suggest a smaller size.
- If trading is hurting your sleep, money or family, Tele-MANAS gives free, private support at any hour on 14416.

#### How it works

1. Before the first order, three one-tap questions: how the trader slept, how they feel, and why they're trading today. It takes about five seconds and can be skipped.
2. Sahi answers with one line from the trader's own history and, at most, one suggestion, such as a smaller size for the day.
3. After a big move, a loss of 1R or more or a win of 2R or more, a row of feeling chips appears for five seconds: frustrated, anxious, fine, want it back, on a roll.
4. If the answer is "want it back" or "on a roll", one line from the trader's record follows, with an optional 30-second breathing timer.
5. Calm view, if switched on, shows P&L in R instead of rupees and stops the P&L pill flashing. Rupees appear with a tap and when a trade closes.
6. In the evening, Kyro's review ties the day's answers to its trades. Each month, a short report shows the average day by sleep, mood and reason to trade.

#### Rules and edge cases

- Optional and private. Answers are never shared or used to sell anything, and can be deleted any time.
- Never blocks. A suggestion takes one tap to accept or ignore, and check-ins can be switched off.
- Feeling chips show at most three times a day, and never while an order is being placed.
- Calm view never hides margin, the loss limit or P&L Protect. One tap shows rupees.
- A personal line appears only after five days with the same answer. Before that, Sahi just records.
- If answers show distress for several sessions in a row, Sahi suggests a longer break and shows Tele-MANAS (14416), India's free mental-health helpline. It never diagnoses.

#### Evidence and precedent

- Day traders whose emotional reactions to gains and losses were strongest had significantly worse results ([Lo, Repin and Steenbarger, 2005](https://nber.org/papers/w11243)).
- Bank traders who reflected critically on their feelings performed better ([Fenton-O'Creevy et al., 2011](https://researchonline.lse.ac.uk/id/eprint/36157)).
- Putting a feeling into words dampened the brain's alarm response ([Lieberman et al., 2007](https://pubmed.ncbi.nlm.nih.gov/17576282/)).
- One night without sleep shifted people from avoiding losses toward chasing gains ([Venkatraman et al., 2011](https://pmc.ncbi.nlm.nih.gov/articles/PMC6622793)).
- Fifteen minutes of focused breathing helped people walk away from sunk costs ([Hafenbrack, Kinias and Barsade](https://www.psychologicalscience.org/news/releases/mindfulness-meditation-may-improve-decision-making.html)).
- Seeing results less often makes people less loss-averse ([Gneezy and Potters, 1997](https://rady.ucsd.edu/_files/faculty-research/uri-gneezy/evaluation-periods.pdf)). When Israel stopped retirement funds showing returns for under 12 months, trading fell about 30% ([Shaton](https://www.federalreserve.gov/econres/feds/the-display-of-information-and-household-investment-behavior.htm)).
- When calm, people underestimate how a hot state will change their choices ([the hot-cold empathy gap](https://www.behavioraleconomics.com/resources/mini-encyclopedia-of-be/hot-cold-empathy-gap/)), so the check-in comes before the first trade.
- Zerodha's [Privacy Mode](https://zerodha.com/z-connect/kite/introducing-privacy-mode-on-kite) hides live P&L to curb overtrading. Edgewonk and [TradesViz](https://www.tradesviz.com/blog/trading-journal-psychology-tracking/) let traders log mood, sleep and stress by hand.

#### What to measure

- Share of F&O trading days with a morning check-in. A third or more is healthy.
- Results of trades placed within 10 minutes of "want it back" or "on a roll", before and after launch.
- Largest daily loss in R, and how much daily P&L swings, for check-in users against similar traders.
- Calm view adoption, and trades per day among those who use it.
- Switch-off rate for check-ins and feeling chips.

#### Risks

- Feeling intrusive or preachy. Keep every prompt optional, private, one line long and free of judgement words.
- Quick, careless answers. The personal lines use real P&L, so they still hold up when answers are rough.
- Straying into health advice. Point to help; never diagnose or label anyone.

#### First version, then later

**First:** the three morning questions with one personal line, feeling chips after a loss of 1R or more, and Calm view.

**Later:** the monthly report, the breathing timer, Kyro's evening links, and check-in answers that tune Reset's triggers.

## Tuesday 8 December with all three

An example trader on a NIFTY expiry day, using the same numbers as the sketches.

### Timeline

- **9:02 am.** **[Check-in]** Slept badly, feels frustrated, and is trading to win back yesterday. Sahi shows those mornings averaged −₹2,900 and suggests trading smaller. The trader taps Not today.
- **9:05 am.** **[Day Plan]** Sets max loss **₹4,000**, 6 trades, 3 lots, **₹2,000** risk per trade, stops only tighten, and no expiry-day buys under ₹5 after 2:45 pm.
- **10:12 am.** **[Ticket]** Buys 1 lot of NIFTY 08 DEC 26200 CE at **₹134.20**. The ticket sized it from a stop at NIFTY 26,106, about ₹103.20: risk ₹2,015, or 1.0R.
- **10:40 am.** **[Ticket]** The option is at ₹108. Drags the stop to ₹82.20; the plan blocks it and offers Exit.
- **10:41 am.** **[Reset]** Tries to add 3 lots. The check shows the loss at the stop rising to ₹2,951, or 1.5R, and 3 of 11 past adds recovering. Doesn't add.
- **10:47 am.** **[Grades]** The stop fills at ₹103.20: **−₹2,015**, −1.0R as planned. The card grades it A, a good loss. **[Check-in]** The trader taps "Want it back" and sees that 2 of 9 such trades made money.
- **10:52 am.** Buys again at ₹118, five minutes after the loss.
- **11:20 am.** **[Reset]** Stopped out at ₹98.92: **−₹1,240**. Two losses in a row, so new NIFTY option entries pause until 11:36 am. **[Grades]** The trade gets a C, an avoidable loss: it started 5 minutes after a loss.
- **11:25 am.** **[Day Plan]** Tries to raise the max loss to ₹6,000. The change is queued for tomorrow.
- **2:52 pm.** **[Ticket]** Tries a ₹3.40 far-out-of-the-money buy. The expiry-day rule blocks it.
- **Evening.** The day reads −₹3,255 for money and B for process. Kyro links the check-in to the trades: frustrated at 10:47, back in at 10:52, −0.6R. The Discipline Score explains the day trade by trade, instead of waiting for the month.

### Discipline Score · Tue 8 Dec (example)

**63** (−2 today)

- ✓ **Stick to your stop-loss:** Kept the ₹103.20 stop at 10:40 am.
- ✓ **Keep trade size steady:** Didn't add 3 lots to a losing option at 10:41 am.
- ✕ **Don't chase losses:** New entry 5 minutes after a loss at 10:52 am.
- • **Day Plan:** 3 rules fired, none broken.
- • **Trade grades:** A for the 10:47 stop-out, C for the 10:52 re-entry.

*Concept: the monthly score, explained the same day by the trades and grades that moved it (P173).*

### Suggested order to build

1. **Day Plan first.** It's the smallest change: it extends P&L Protect, closes the re-arm gap (P165), and adds trade and lot caps that traders already ask for.
2. **Trade Grades alongside it.** It blocks nothing, reuses the Discipline Score's habit checks one trade at a time, and gives feedback from the first trade (P174).
3. **Risk-first ticket next.** It reuses the payoff engine and the stop and target markers already prototyped, and gives every trade an R value that the grades then use.
4. **Check-in after that.** Start with the morning questions and Calm view. Add feeling chips once there's enough history for the personal lines to mean something.
5. **Reset last.** It needs per-trader baselines and careful tuning so it doesn't nag. Start with two triggers and measure the snooze rate.

## How this was done

About an hour of desk research on 23 Nov 2026: roughly 50 web searches across India, the US, the UK, the EU, Germany, Australia, Korea, China, Singapore, Canada and Norway, plus crypto and prop-trading platforms, on top of the 478 sources behind the F&O Problem Bank. A second round of 17 searches on trading psychology followed on 27 Nov for the soft nudges. There were no interviews and no usage data.

Much of the psychology evidence comes from lab studies, not from traders. Self-reported moods are rough, so Check-in leans on real P&L for its personal lines. Both soft nudges should be tested with traders before they're built.

sahi.com can't be opened from this environment, so Sahi facts come from search excerpts of its blog and FAQ, and Kyro's signal names from a screenshot shared earlier.

Several rules changed or are changing in 2026: UK deposit-limit rules, FINRA's day-trading margin, Korea's ETF access, and SEBI's expiry and closing-time rules. Check the current text before quoting a figure.

Gambling research is a guide, not proof for trading, and many of its effects were small. Some reported figures differ between outlets, for example SEBI's revised FY25 loss. This page uses the latest SEBI figures as reported.

The phone screens are concept sketches on a generic dark trading-app frame, with example numbers. They are not Sahi screens.

## Where each claim comes from

### India: data and rules

- [Business Today: 87.7% lost money in FY26](https://www.businesstoday.in/personal-finance/story/87-7-of-fo-traders-lost-money-in-fy26-despite-sebi-curbs-why-retail-investors-keep-losing-567419-2026-11-14)
- [Moneylife: ₹91,685 crore lost in FY26](https://www.moneylife.in/article/retail-fo-traders-lose-91685-crore-in-fy2526-despite-sebi-curbs-average-loss-hits-117-lakh-govt/81318.html)
- [Moneylife: 92% of losses from options](https://www.moneylife.in/article/92-percentage-of-aggregate-losses-incurred-by-individuals-are-from-options-trading-sebi-study/81429.html)
- [Policy Edge: SEBI studies on participation and costs](https://www.policyedge.in/p/nearly-9-in-10-individual-fo-traders-lost-money-as-participation-fell-18-sebi-studies)
- [Open: the FY26 study explained](https://openthemagazine.com/business/sebi-fo-loss-study-explained-why-9-in-10-retail-traders-lost-91685-crore-in-fy26)
- [Free Press Journal: 89% of young traders lost](https://www.freepressjournal.in/business/89-of-young-fo-traders-lose-money-finds-sebi-study)
- [Morung Express: under-30 traders in FY26](https://morungexpress.com/885-pc-of-traders-under-30-lost-money-in-fo-trading-in-fy26-sebi-study)
- [Business Standard: SEBI's FY22 to FY24 study](https://www.business-standard.com/amp/opinion/editorial/a-losing-proposition-odds-are-against-individuals-in-f-o-trading-124092401316_1.html)
- [Business Standard: FY25 losses widened](https://www.business-standard.com/markets/news/net-losses-of-traders-in-fo-widens-in-fy25-sebi-study-125070701221_1.html)
- [Business Standard: SEBI mandates risk disclosures (2023)](https://www.business-standard.com/markets/news/market-regulator-sebi-mandates-risk-disclosures-for-equity-f-o-trades-123051900929_1.html)
- [Agarwal, Ghosh, Prabhala and Zhao: retail options trading in India](https://www.aeaweb.org/conference/2026/program/paper/StD8aadb)

### India: broker tools

- [Sahi: How to trade with discipline on Sahi](https://www.sahi.com/blogs/how-to-trade-with-discipline-on-sahi)
- [Sahi: Introducing P&L Protect](https://www.sahi.com/blogs/introducing-p-and-l-protect-sahi)
- [Sahi FAQ: P&L Protect](https://www.sahi.com/faq/p-and-l-protect)
- [Sahi FAQ: Discipline Score](https://www.sahi.com/faq/discipline-score)
- [YourStory: Sahi's Kyro](https://yourstory.com/2026/10/sahi-dale-vaz-ai-assistant-kyro-retail-investing-india)
- [OneTradeJournal: kill switch comparison](https://onetradejournal.com/brokers/kill-switch-comparison)
- [Zerodha: What is the kill switch](https://support.zerodha.com/category/console/segments/killswitch/articles/what-is-the-kill-switch)
- [Zerodha: risk disclosures at login](https://support.zerodha.com/category/your-zerodha-account/login-credentials/login-credentials-of-trading-platforms/articles/risk-disclosure-on-derivatives)
- [Dhan: How P&L exit works](https://dhan.co/support/orders-and-positions/pandl-exit/how-does-set-p-and-l-exit-work/)
- [Dhan: Activating the kill switch](https://dhan.co/support/account-related/traders-controls/how-can-i-activate-the-kill-switch/)
- [MadeForTrade: Dhan's Trader's Controls](https://madefortrade.in/t/now-live-now-trade-better-on-dhan-with-traders-controls/3167)
- [Groww: Safe Exit](https://groww.in/blog/safe-exit-on-groww) · [Safeguard](https://groww.in/blog/groww-fno-safeguard) · [F&O Pause](https://groww.in/blog/fno-pause-on-groww) · [Lock F&O](https://groww.in/updates/lock-fno-trading)
- [Upstox: P&L based alerts and exits](https://upstox.com/help-center/what-are-pandl-based-alerts-and-exits-264296)
- [FYERS: Take a Break](https://fyers.in/community/t/pause-reflect-trade-smarter-with-take-a-break/12225)
- [FYERS: automatic break by trade count](https://fyers.in/community/t/feature-request-auto-take-a-break-trigger-based-on-trade-count/11447)
- [FYERS: limits not editable mid-session](https://fyers.in/community/product-feedbacks/post/control-emotion-building-habits-uOPedoGUUd92Uc0)

### Traders in their own words

- [TradingQnA: the urge to take one more trade](https://tradingqna.com/t/how-do-you-control-the-urge-to-take-one-more-trade-after-a-loss/194317)
- [TradingQnA: biggest trading mistakes](https://tradingqna.com/t/what-has-been-your-biggest-mistake-when-trading-your-learning-from-it/6615)
- [TradingQnA: what thousands of trades showed](https://tradingqna.com/t/behaviour-beats-the-chart-what-thousands-of-trades-told-us-about-winning/197638)
- [TradingQnA: how do you manage your charges](https://tradingqna.com/t/how-do-you-manage-your-charges/164857)
- [TradingQnA: buying contracts in the last 30 minutes](https://tradingqna.com/t/why-traders-are-buying-contract-which-is-going-to-expire-in-the-next-30-min/142287)
- [TradingQnA: a journal in Kite](https://tradingqna.com/t/feature-request-trading-journal-in-kite-platform/183717)
- [TradingQnA: max loss kill switch](https://tradingqna.com/t/max-loss-kill-switch-please/128742)
- [TradingQnA: automatic kill switch](https://tradingqna.com/t/auto-time-based-kill-switch/143389)
- [Deccan Herald: NIMHANS and stock trading addiction](https://www.deccanherald.com/india/karnataka/bengaluru/nimhans-team-pulls-man-out-of-stock-trading-addiction-3874629)
- [Case report: stock trading addiction at the SHUT Clinic](https://pmc.ncbi.nlm.nih.gov/articles/PMC12902185)
- [Cointelegraph: NHS on crypto trading addiction](https://cointelegraph.com/news/crypto-trading-addiction-growing-says-uk-nhs-chief)

### Regulators abroad

- [ESMA: CFD and binary option measures](https://www.esma.europa.eu/press-news/esma-news/esma-adopts-final-product-intervention-measures-cfds-and-binary-options)
- [ASIC: CFD order extended, with results](https://asic.gov.au/about-asic/news-centre/find-a-media-release/2022-releases/22-082mr-asic-s-cfd-product-intervention-order-extended-for-five-years/)
- [BaFin: futures with additional payment obligations](https://bafin.de/SharedDocs/Veroeffentlichungen/EN/Aufsichtsrecht/Verfuegung/vf_20220930_Allgemeinverfuegung_Produktintervention_bezueglich_Futures_en.html)
- [FINRA: intraday margin replaces day-trading rules](https://www.finra.org/compliance-tools/weekly-archive/04152026)
- [FINRA: trusted contact person FAQ](https://www.finra.org/rules-guidance/guidance/faqs/frequently-asked-questions-regarding-finra-rules-relating-financial-exploitation-seniors)
- [MAS: Notice SFA 04-N12](https://www.mas.gov.sg/regulation/notices/notice-sfa-04-n12)
- [CSRC Shenzhen: thresholds for options access](https://www.csrc.gov.cn/shenzhen/c105614/c7461701/content.shtml)
- [SSE: options investor guide](https://www.sse.com.cn/assortment/options/guide/c/c_20150911_3985457.shtml)
- [Finance Magnates: Korea's five-day test](https://www.financemagnates.com/forex/regulation/korea-cut-leveraged-etf-trading-by-94-now-investors-face-a-five-day-test/)
- [UK Gambling Commission: raising limits](https://www.gamblingcommission.gov.uk/consultation-response/autumn-2023-consultation-proposed-changes-to-lccp-and-rts-consultation/proposal-1e-i-reviewing-limits-and-feedback-on-gambling-activity-increasing)
- [UK Gambling Commission: deposit limit rules](https://www.gamblingcommission.gov.uk/news/article/new-deposit-limit-rules-provide-clarity-for-consumers)
- [UK Gambling Commission: financial vulnerability checks](https://www.gamblingcommission.gov.uk/news/article/new-rules-boosting-safety-and-consumer-choice)
- [ACMA: BetStop](https://www.acma.gov.au/betstop-national-self-exclusion-registertm)
- [InvestmentNews: Robinhood's Massachusetts settlement](https://www.investmentnews.com/regulation-legal-compliance/robinhood-to-pay-75m-to-settle-massachusetts-charges/248214)
- [OSC: gamification study](https://www.osc.ca/en/news-events/news/osc-study-finds-gamification-techniques-influence-retail-investors) · [2024 follow-up](https://osc.ca/en/gamification-revisited-new-experimental-findings-retail-investing)

### Platforms and tools abroad

- [Topstep: Daily Risk Lock](https://help.topstep.com/en/articles/10400735-topstepx-daily-risk-lock) · [Personal daily loss limit](https://help.topstep.com/en/articles/9772296-topstepx-personal-daily-loss-limit)
- [Tradovate: daily loss limit](https://www.tradovate.com/daily-loss-limit/) · [locking risk settings](https://tradovate.zendesk.com/hc/en-us/articles/4408927195667-How-Do-I-Lock-My-Account-Risk-Settings)
- [FTMO: trading objectives](https://ftmo.com/en/how-to-pass-ftmo-challenge)
- [IG: a guaranteed stop on every position](https://www.ig.com/sg/help-and-support/orders--stops-and-limits/stops-and-limits/why-do-i-need-a-guaranteed-stop-on-every-position)
- [Interactive Brokers: precautionary settings](https://www.interactivebrokers.com/support/faq/content/23599336)
- [Binance: responsible trading](https://www.binance.com/en/futures/responsible-trading) · [cooling-off launch](https://benzinga.com/markets/cryptocurrency/21/06/21413404/binance-launches-cooling-off-period-for-crypto-traders-to-practice-self-discipline)
- [Edgewonk: the Tiltmeter](https://edgewonk.zendesk.com/hc/en-us/articles/360010150259)
- [TradeZella: progress tracker rules](https://help.tradezella.com/en/articles/10371695-understanding-and-using-progress-tracker-rules)
- [eToro: risk score](https://etoro.com/news-and-analysis/etoro-updates/risk-score-calculation) · [copy trading changes](https://www.etoro.com/blog/from-etoro/announcing-upcoming-changes-copytrading-experience/)
- [Monzo: how blocks work](https://monzo.com/help/account-and-profile/gambling-spending-block-how-to)
- [Starling: 48-hour reactivation delay](https://starlingbank.com/blog/48h-reactivation-delay-on-gambling-merchant-block)
- [Remojo: accountability partners](https://intercom.help/remojo/en/articles/6697780-how-does-accountability-work-what-triggers-accountability-notifications-to-my-partner-how-do-the-bets-work)

### Research

- [Heimer, Iliewa, Imas and Weber (2025): dynamic inconsistency in risky choice](https://www.aeaweb.org/doi/10.1257/aer.20210307) · [working paper](https://www.nber.org/system/files/working_papers/w30910/w30910.pdf) · [summary](https://www.chicagobooth.edu/review/two-big-strategic-mistakes-investors-make)
- [Coval and Shumway (2005), CFA digest](https://rpc.cfainstitute.org/research/cfa-digest/2005/11/do-behavioral-biases-affect-prices-digest-summary)
- [Imas (2016): the realization effect](https://econpapers.repec.org/RePEc:aea:aecrev:v:106:y:2016:i:8:p:2086-2109)
- [Heimer and Simsek: should retail leverage be limited?](https://nber.org/papers/w24176)
- [Kalda, Loos, Previtero and Hackethal: smartphone investing](https://www.nber.org/papers/w28363)
- [Chapkovski, Khapko and Zoican: trading gamification](https://phys.org/news/2024-07-gamified-investment-sites-novice-investors.html)
- [Bryzgalova, Pavlova and Sikorskaya: retail options trading](https://www.london.edu/faculty-and-research/academic-research/r/retail-trading-in-options-and-the-rise-of-the-big-three-wholesalers)
- [Beckmeyer, Branger and Gayda: retail and 0DTE options](https://www.bnnbloomberg.ca/day-traders-lose-358-000-per-day-gambling-on-zero-day-options-1.1910634)
- [Chague, De-Losso and Giovannetti: day trading for a living?](https://ideas.repec.org/p/spa/wpaper/2019wpecon47.html)
- [Barber, Lee, Liu, Odean and Zhang: learning, fast or slow](https://faculty.haas.berkeley.edu/odean/papers/day%20traders/day%20trading%20and%20learning%20110217.pdf)
- [Liu, Tsai, Wang and Zhu: prior outcomes and risk on the Taiwan Futures Exchange](https://ideas.repec.org/a/inm/ormnsc/v56y2010i4p606-620.html)
- [Auer and Griffiths (2016): personalised feedback](https://www.frontiersin.org/articles/10.3389/fpsyg.2016.01875)
- [Hopfgartner et al. (2023): mandatory breaks](https://pmc.ncbi.nlm.nih.gov/articles/PMC9844935)
- [Auer, Reiestad and Griffiths (2018): Norsk Tipping's loss limit](https://link.springer.com/article/10.1007/s11469-018-9892-x)
- [Gollwitzer and Sheeran (2006): implementation intentions](https://kops.uni-konstanz.de/entities/publication/2e749bfb-8533-437c-8203-7e788c910c5f)
- [Feng and Seasholes (2005): experience and the disposition effect](https://www.cis.upenn.edu/~mkearns/finread/feng_seasholes_RoF_2005.pdf)

### Psychology behind the soft nudges

- [Lo, Repin and Steenbarger (2005): fear and greed among day traders](https://nber.org/papers/w11243)
- [Fenton-O'Creevy et al. (2011): emotions and trader performance](https://researchonline.lse.ac.uk/id/eprint/36157)
- [Lieberman et al. (2007): putting feelings into words](https://pubmed.ncbi.nlm.nih.gov/17576282/)
- [Harkin et al. (2016): monitoring goal progress](https://www.apa.org/news/press/releases/2015/10/progress-goals)
- [Di Stefano, Gino, Pisano and Staats: learning by thinking](https://papers.ssrn.com/abstract=2414478) · [summary](https://www.library.hbs.edu/working-knowledge/reflecting-on-work-improves-job-performance)
- [Dai, Milkman and Riis (2014): the fresh start effect](https://faculty.wharton.upenn.edu/wp-content/uploads/2014/06/Dai_Fresh_Start_2014_Mgmt_Sci.pdf)
- [Baron and Hershey (1988): outcome bias](https://bear.warrington.ufl.edu/brenner/mar7588/Papers/baron-hershey-jpsp1988.pdf) · [2023 replication](https://pmc.ncbi.nlm.nih.gov/articles/PMC12372742)
- [Gneezy and Potters (1997): risk taking and evaluation periods](https://rady.ucsd.edu/_files/faculty-research/uri-gneezy/evaluation-periods.pdf)
- [Shaton: the display of information and investment behaviour](https://www.federalreserve.gov/econres/feds/the-display-of-information-and-household-investment-behavior.htm) · [summary](https://www.chicagobooth.edu/review/how-to-get-investors-to-take-long-term-view)
- [Venkatraman et al. (2011): sleep deprivation and economic choices](https://pmc.ncbi.nlm.nih.gov/articles/PMC6622793)
- [Hafenbrack, Kinias and Barsade: mindfulness and the sunk-cost bias](https://www.psychologicalscience.org/news/releases/mindfulness-meditation-may-improve-decision-making.html)
- [The hot-cold empathy gap](https://www.behavioraleconomics.com/resources/mini-encyclopedia-of-be/hot-cold-empathy-gap/)
- [The PlayBook: grading trades on process](https://traderlion.com/trading-books/the-playbook-summary/) · [SMB Capital on reviews](https://www.smbtraining.com/blog/how-a-professional-stock-trader-reviews-his-trading-results-be-professional)
- [Zerodha: Privacy Mode on Kite](https://zerodha.com/z-connect/kite/introducing-privacy-mode-on-kite)
- [TradesViz: tracking psychology in a journal](https://www.tradesviz.com/blog/trading-journal-psychology-tracking/)
- [Tele-MANAS: India's mental-health helpline](https://vikaspedia.in/health/mental-health/tele-manas)

*Prepared 23 Nov 2026 and updated 27 Nov 2026 as concept research. The phone screens are sketches with example numbers, not Sahi's app.*
