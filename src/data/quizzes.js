// Quiz content for the footer quiz card, the pop-up and the /quiz page.
// Questions cover general investing, trading, stocks and charts. `article` is optional: add a blog post id
// (see src/data/blogPosts.js) only when an article genuinely explains the answer; it appears as "read next" in the report.

export const MARKET_IQ = {
    id: 'market-iq',
    title: 'Market IQ quiz',
    blurb: 'Quick questions on stocks, investing, trading and charts. See how market-ready you are.',
    tiers: {
        beginner: [
            {
                q: 'When you buy a share of a company, what do you become?',
                options: ['A lender to the company', 'A part-owner of the company', 'An employee of the company'],
                answer: 1,
                why: 'A share is a small slice of ownership. If the business grows, the value of your slice can grow too.',
                article: 'where-should-your-money-live',
            },
            {
                q: 'Sensex and Nifty 50 are…',
                options: ['Stock market indices', 'Two big companies', 'Types of bank accounts'],
                answer: 0,
                why: 'They track a basket of large companies (30 on the Sensex, 50 on the Nifty) to show how the overall market is doing.',
            },
            {
                q: 'Where are most Indian shares bought and sold?',
                options: ['RBI and SEBI', 'NSE and BSE', 'NASDAQ and NYSE'],
                answer: 1,
                why: "NSE and BSE are India's stock exchanges. SEBI is the regulator and RBI is the central bank.",
            },
            {
                q: 'People call it a "bull market" when prices are…',
                options: ['Generally rising', 'Generally falling', 'Not moving at all'],
                answer: 0,
                why: 'Bulls charge upwards, so a bull market is a rising one. Bears swipe down, so a bear market is a falling one.',
            },
            {
                q: 'On a candlestick chart, a green candle usually means the price…',
                options: ['Closed higher than it opened', 'Closed lower than it opened', 'Did not trade that day'],
                answer: 0,
                why: 'Green candles closed higher than they opened. Red ones closed lower. Every candle is one round of bulls vs bears.',
                article: 'technical-analysis-decoded',
            },
            {
                q: 'What is a stop-loss?',
                options: ['A tax on trading losses', 'An order that exits a trade to limit your loss', 'A fee your broker charges'],
                answer: 1,
                why: 'A stop-loss sells automatically at a price you choose, so one bad trade cannot sink your account. No stop-loss, no trade.',
                article: 'position-sizing-the-boring-skill',
            },
            {
                q: 'Which of these usually carries the highest risk (and the highest potential return)?',
                options: ['Fixed deposit', 'Government bond', 'Stocks'],
                answer: 2,
                why: 'Stocks can grow the most over time, but the ride is bumpier. The higher the potential return, the higher the risk.',
                article: 'where-should-your-money-live',
            },
            {
                q: '₹1,00,000 grows 10% every year. How much do you have after 2 years?',
                options: ['₹1,20,000', '₹1,21,000', '₹1,10,000'],
                answer: 1,
                why: 'Year 1: ₹1,10,000. Year 2: 10% on ₹1,10,000 gives ₹1,21,000. That extra ₹1,000 is compounding at work.',
            },
            {
                q: '"Don\'t put all your eggs in one basket" is investing advice about…',
                options: ['Diversification', 'Day trading', 'Borrowing to invest'],
                answer: 0,
                why: 'Spreading money across different stocks and asset classes means one bad pick cannot ruin your whole portfolio.',
                article: 'where-should-your-money-live',
            },
            {
                q: 'You lose 50% of your money. What gain do you need just to get back to where you started?',
                options: ['+50%', '+75%', '+100%'],
                answer: 2,
                why: 'Half the money has to double to get back. That is why protecting your capital matters more than chasing returns.',
                article: 'position-sizing-the-boring-skill',
            },
        ],
        intermediate: [
            {
                q: 'A share trades at ₹200 and the company earns ₹10 per share. What is its P/E ratio?',
                options: ['10', '20', '200'],
                answer: 1,
                why: 'P/E = price ÷ earnings per share = 200 ÷ 10 = 20. You pay ₹20 for every ₹1 the company earns.',
                article: 'fundamental-analysis-wealth-creators-vs-destroyers',
            },
            {
                q: 'How is a company\'s market capitalisation calculated?',
                options: ['Profit × number of employees', 'Share price × total number of shares', 'Total sales ÷ share price'],
                answer: 1,
                why: 'Market cap is what the market values the whole company at: the share price times all the shares outstanding.',
            },
            {
                q: 'A ₹100 share pays a ₹4 dividend in a year. What is the dividend yield?',
                options: ['0.4%', '4%', '40%'],
                answer: 1,
                why: 'Dividend yield = dividend ÷ price = 4 ÷ 100 = 4% a year.',
            },
            {
                q: 'What is an IPO?',
                options: ['A company selling its shares to the public for the first time', 'A government bond auction', 'A type of mutual fund'],
                answer: 0,
                why: 'In an Initial Public Offering, a private company lists on the stock exchange and offers shares to the public.',
            },
            {
                q: 'Which kind of stocks usually swing the most in price?',
                options: ['Large-caps', 'Small-caps', 'They all move the same'],
                answer: 1,
                why: 'Smaller companies are less established and less traded, so their prices tend to move more sharply both ways.',
            },
            {
                q: 'A market is usually called a "bear market" after falling about how much from its peak?',
                options: ['5%', '10%', '20%'],
                answer: 2,
                why: 'A fall of around 20% or more from the recent high is the common rule of thumb for a bear market. Around 10% is a "correction".',
            },
            {
                q: 'Resistance on a chart is a price level where…',
                options: ['Sellers tend to step in', 'Buyers tend to step in', 'The exchange stops trading'],
                answer: 0,
                why: 'At resistance, sellers keep showing up and push price down. Break it on strong volume and it can become the new floor.',
                article: 'technical-analysis-decoded',
            },
            {
                q: 'A stock breaks out above resistance. Which makes the breakout more trustworthy?',
                options: ['Very low volume', 'High volume', 'Volume does not matter'],
                answer: 1,
                why: 'High volume means many traders back the move. Breakouts on weak volume often fail.',
                article: 'technical-analysis-decoded',
            },
            {
                q: 'Diversification mainly protects you from…',
                options: ['One company going badly wrong', 'The whole market falling', 'Paying any tax'],
                answer: 0,
                why: 'Spreading money across companies limits the damage from one bad pick. It cannot remove the risk of the whole market falling.',
                article: 'where-should-your-money-live',
            },
            {
                q: 'In investing, what does SIP stand for?',
                options: ['Systematic Investment Plan', 'Stock Index Portfolio', 'Secure Interest Payment'],
                answer: 0,
                why: 'A SIP invests a fixed amount at regular intervals, usually monthly, so you buy more units when prices are low.',
            },
        ],
        advanced: [
            {
                q: 'Your portfolio falls 25%. What gain do you need to get back to where you started?',
                options: ['+25%', '+33.3%', '+50%'],
                answer: 1,
                why: 'Gain needed = loss ÷ (100% − loss) = 25 ÷ 75 = 33.3%. Losses hurt more than equal gains help.',
                article: 'position-sizing-the-boring-skill',
            },
            {
                q: 'Capital ₹2,00,000. You risk 1% per trade. Entry ₹500, stop-loss ₹490. How many shares can you buy?',
                options: ['20', '200', '400'],
                answer: 1,
                why: '1% of ₹2,00,000 is ₹2,000 of risk. Risk per share is ₹10, so ₹2,000 ÷ ₹10 = 200 shares.',
                article: 'position-sizing-the-boring-skill',
            },
            {
                q: 'By the Rule of 72, money growing at 12% a year doubles in about…',
                options: ['6 years', '8 years', '12 years'],
                answer: 0,
                why: 'Divide 72 by the yearly return: 72 ÷ 12 = 6 years.',
            },
            {
                q: 'What is a "golden cross"?',
                options: ['A fast moving average crossing above a slow one', 'A stock hitting its all-time high', 'Gold and silver prices crossing'],
                answer: 0,
                why: 'When a fast average (say 50-day) crosses above a slow one (say 200-day), traders read it as the trend turning up.',
                article: 'technical-analysis-decoded',
            },
            {
                q: 'An RSI reading above 70 usually suggests a stock is…',
                options: ['Oversold', 'Overbought', 'About to be delisted'],
                answer: 1,
                why: 'RSI runs from 0 to 100. Above 70 is often called overbought (maybe too hot), below 30 oversold.',
                article: 'technical-analysis-decoded',
            },
            {
                q: 'A company has a debt-to-equity ratio of 2. What does that mean?',
                options: ['It has no debt', 'Its debt is twice its shareholders\' equity', 'It pays a 2% dividend'],
                answer: 1,
                why: 'Debt-to-equity compares borrowed money with owners\' money. At 2, the company has borrowed twice what its owners put in.',
                article: 'fundamental-analysis-wealth-creators-vs-destroyers',
            },
            {
                q: 'Free cash flow is best described as…',
                options: ['Revenue minus taxes', 'Cash from operations minus capital spending', 'Profit minus dividends'],
                answer: 1,
                why: 'Free cash flow is the cash a business generates after paying to maintain and grow its assets. Profit is an opinion; cash is a fact.',
                article: 'how-to-read-an-annual-report',
            },
            {
                q: 'Return on equity (ROE) measures…',
                options: ['Profit earned on the shareholders\' money', 'How fast the share price rises', 'Dividends paid per share'],
                answer: 0,
                why: 'ROE = net profit ÷ shareholders\' equity. A consistently high ROE is a common trait of quality businesses.',
                article: 'fundamental-analysis-wealth-creators-vs-destroyers',
            },
            {
                q: 'Which financial statements show the parent company AND all its subsidiaries together?',
                options: ['Standalone', 'Consolidated', 'Quarterly'],
                answer: 1,
                why: 'Consolidated numbers combine the whole group. Standalone covers only the parent, which can tell half the story.',
                article: 'how-to-read-an-annual-report',
            },
            {
                q: 'You risk ₹10 per share to potentially make ₹30 per share. What is the risk-to-reward ratio?',
                options: ['1:3', '3:1', '1:1'],
                answer: 0,
                why: 'Risk ₹10 for a possible ₹30 is 1:3. Good trades usually aim for reward clearly bigger than risk.',
                article: 'technical-analysis-decoded',
            },
        ],
    },
    levels: [
        { min: 0, name: 'Warming up', note: 'Everyone starts somewhere. Your report shows exactly what to learn next.' },
        { min: 0.5, name: 'On track', note: 'Solid foundations. Sharpen a few concepts and you are there.' },
        { min: 0.8, name: 'Market-ready', note: 'Impressive. You know this better than most investors.' },
    ],
};

// Candle arrays are [open, close, high, low] in chart y-coordinates (smaller y = higher price).
// ---- Chart challenge helpers (prices are in ₹; the chart scales itself) ----
// candles from a list of closes: each candle opens where the last one closed
const fromCloses = (closes, wick = 2) => closes.slice(1).map((c, i) => {
    const o = closes[i];
    return [o, Math.max(o, c) + wick, Math.min(o, c) - wick, c];
});
// simple moving average (null until there are enough points)
const sma = (vals, n) => vals.map((_, i) => (i < n - 1 ? null : vals.slice(i - n + 1, i + 1).reduce((a, b) => a + b, 0) / n));

const MA_LINE = [118, 115, 113, 110, 108, 105, 103, 102, 101, 104, 108, 112, 116, 119];
const RANGE = fromCloses([104, 108, 105, 109, 104, 108, 106]); // sideways under ₹110
const RANGE_VOL = [34, 30, 36, 31, 33, 29];
const FALL = fromCloses([122, 116, 118, 111]);

export const CHART_CHALLENGE = {
    id: 'chart-challenge',
    title: 'Chart challenge',
    blurb: 'Read prices, tap candles, pick charts and spot the lines. Every round is a new game.',
    tiers: {
        beginner: [
            {
                round: '💰 Read the price',
                q: 'This green candle opened at ₹100. Where did it close?',
                options: ['₹95', '₹120', '₹125'],
                answer: 1,
                chart: { axis: true, candles: [...fromCloses([104, 101, 103, 99, 100]), [100, 125, 95, 120]], focus: [4, 4] },
                why: 'On a green candle the top of the body is the close: ₹120. The thin wick above it (₹125) is the high of the day, not the close.',
                article: 'technical-analysis-decoded',
            },
            {
                round: '🧭 Pick the chart',
                q: 'Which chart is in an uptrend?',
                options: ['Chart A', 'Chart B', 'Chart C'],
                emailOptions: ['Chart A (lower highs and lower lows)', 'Chart B (higher highs and higher lows)', 'Chart C (flat, sideways)'],
                answer: 1,
                optionCharts: [
                    { candles: fromCloses([120, 114, 116, 108, 110, 101, 103, 95]) },
                    { candles: fromCloses([95, 101, 99, 106, 104, 112, 110, 118]) },
                    { candles: fromCloses([105, 110, 104, 109, 103, 110, 104, 108]) },
                ],
                why: 'Chart B keeps making higher highs and higher lows: that is an uptrend. A does the opposite (downtrend) and C goes nowhere (sideways).',
                article: 'technical-analysis-decoded',
            },
            {
                round: '🎯 Tap the candle',
                q: 'Tap the day buyers won by the most.',
                options: ['Candle A', 'Candle B', 'Candle C'],
                answer: 1,
                chart: { candles: [[100, 103, 98, 102], [102, 112, 101, 110], [110, 113, 104, 105], [105, 108, 103, 107], [107, 122, 106, 121], [121, 124, 113, 114], [114, 118, 112, 116]], taps: [1, 4, 6] },
                why: 'Candle B has the tallest green body: the biggest jump from open to close. The body shows who won the day; the wicks are just the fights along the way.',
                article: 'technical-analysis-decoded',
            },
            {
                round: '📏 Spot the line',
                q: 'Price keeps bouncing up off one of these lines. Tap the support.',
                options: ['Line A', 'Line B', 'Line C'],
                answer: 2,
                chart: { candles: fromCloses([112, 104, 101, 108, 114, 106, 101, 110, 115, 104, 101, 108]), levels: [{ p: 117, id: 'A' }, { p: 108, id: 'B' }, { p: 99, id: 'C' }] },
                why: 'Support is the floor: line C is where buyers stepped in again and again. Line A is the ceiling (resistance), and B cuts straight through the candles.',
                article: 'technical-analysis-decoded',
            },
            {
                round: '🔍 Zoom in',
                q: 'Open and close are at the same price. What does this candle show?',
                options: ['Strong buying', 'Indecision', 'Strong selling'],
                answer: 1,
                chart: { candles: [...fromCloses([100, 106, 112, 118, 124]), [124, 131, 117, 124]], focus: [4, 4] },
                why: 'That is a doji: bulls and bears tied. After a run-up, it can mean the trend is catching its breath.',
                article: 'technical-analysis-decoded',
            },
            {
                round: '📊 Volume check',
                q: 'Price jumped on the highlighted day. How was the volume (the bars below)?',
                options: ['Unusually high', 'Unusually low', 'About the same as usual'],
                answer: 0,
                chart: { candles: [...fromCloses([100, 101, 99, 100, 98, 99, 100]), [100, 113, 99, 112]], volume: [30, 26, 32, 28, 25, 30, 92], focus: [6, 6] },
                why: 'That volume bar is about three times the usual. A big move on big volume means lots of real buying, not just a few trades.',
                article: 'technical-analysis-decoded',
            },
        ],
        intermediate: [
            {
                round: '🎯 Tap the candle',
                q: 'A downtrend lands on support. Tap the hammer.',
                options: ['Candle A', 'Candle B', 'Candle C'],
                answer: 1,
                chart: {
                    candles: [[124, 125, 116, 117], [117, 118, 110, 111], [111, 120, 108, 109], [109, 110, 101, 102], [101, 103, 88, 102], [102, 107, 97, 102], [102, 109, 101, 108]],
                    taps: [2, 4, 5],
                    levels: [{ p: 88, label: 'SUPPORT', tone: 'bull' }],
                },
                why: 'B is the hammer: a small body at the top and a long lower wick. Sellers pushed it down, buyers pushed it all the way back. A has its long wick on top (a shooting star) and C is a doji.',
                article: 'technical-analysis-decoded',
            },
            {
                round: '🧭 Pick the chart',
                q: 'Which chart ends with a bullish engulfing?',
                options: ['Chart A', 'Chart B', 'Chart C'],
                emailOptions: ['Chart A (big red swallows a small green: bearish engulfing)', 'Chart B (small green inside a big red: harami)', 'Chart C (big green swallows a small red: bullish engulfing)'],
                answer: 2,
                optionCharts: [
                    { candles: [...FALL, [111, 114, 110, 113], [114, 115, 104, 105]], focus: [3, 4] },
                    { candles: [...FALL, [111, 112, 98, 99], [100, 105, 99, 104]], focus: [3, 4] },
                    { candles: [...FALL, [111, 112, 107, 108], [107, 118, 106, 117]], focus: [3, 4] },
                ],
                why: 'In C a big green candle completely covers the small red one before it: buyers take over in one session. A is the bearish version, and B is a small candle inside a big one (a harami), not an engulfing.',
                article: 'technical-analysis-decoded',
            },
            {
                round: '〰️ Moving average',
                q: 'Price (green) just crossed above its moving average (gold). Traders usually read this as…',
                options: ['Momentum turning up', 'Momentum turning down', 'No signal at all'],
                answer: 0,
                chart: { line: MA_LINE, ma: sma(MA_LINE, 5), maLabel: '5-DAY AVG', marks: [9] },
                why: 'The moving average is the average price of the last few days. When price climbs back above it, recent buyers are paying more than the average: momentum is turning up. It is a clue, not a guarantee.',
                article: 'technical-analysis-decoded',
            },
            {
                round: '📏 Spot the line',
                q: 'Three trendlines on an uptrend. Tap the one drawn correctly.',
                options: ['Line A', 'Line B', 'Line C'],
                answer: 1,
                chart: {
                    candles: fromCloses([100, 108, 104, 112, 108, 117, 113, 122, 118, 126]),
                    levels: [
                        { from: [-0.3, 104], to: [8.3, 123], id: 'A', tagEnd: true },
                        { from: [-0.3, 99], to: [8.3, 119], id: 'B' },
                        { from: [-0.3, 92], to: [8.3, 131], id: 'C' },
                    ],
                },
                why: 'A good uptrend line joins the higher lows (the dips) without cutting through candle bodies. Line B does that. A slices through the middle of the candles, and C is too steep: it starts far below and then cuts through the latest candles.',
                article: 'technical-analysis-decoded',
            },
            {
                round: '📊 Volume check',
                q: 'Price closes above resistance, but look at the volume. What is the risk?',
                options: ['A false breakout', 'A guaranteed rally', 'None, volume does not matter'],
                answer: 0,
                chart: { candles: [...RANGE, [106, 115, 105, 114]], volume: [...RANGE_VOL, 11], focus: [6, 6], levels: [{ p: 110, label: 'RESISTANCE', tone: 'bear' }] },
                why: 'A breakout on tiny volume means few buyers joined in. Those breakouts often fail and slip back into the range. Traders wait for volume to confirm.',
                article: 'technical-analysis-decoded',
            },
            {
                round: '🔄 Role reversal',
                q: 'Price broke above the old resistance, came back to it and bounced. What has that line become?',
                options: ['New support', 'Stronger resistance', 'It no longer matters'],
                answer: 0,
                chart: { candles: fromCloses([102, 107, 103, 108, 104, 109, 116, 121, 115, 111, 116, 122]), levels: [{ p: 110, label: 'OLD RESISTANCE', tone: 'gold' }], focus: [9, 10] },
                why: 'Once a ceiling is broken, it often turns into a floor. Sellers who waited there are gone, and buyers who missed the breakout step in on the retest.',
                article: 'technical-analysis-decoded',
            },
        ],
        advanced: [
            {
                round: '🏔️ Name the pattern',
                q: 'Two peaks at the same height, then a drop through the neckline. Which pattern is it?',
                options: ['Double top', 'Double bottom', 'Cup and handle'],
                answer: 0,
                chart: { line: [100, 108, 116, 124, 130, 124, 116, 112, 118, 126, 130, 122, 114, 106, 100], levels: [{ p: 112, label: 'NECKLINE', tone: 'bear' }] },
                why: 'Buyers failed twice at the same high, then price broke the low between the peaks (the neckline). That is a double top, a bearish reversal pattern.',
                article: 'technical-analysis-decoded',
            },
            {
                round: '🏔️ Name the pattern',
                q: 'A high peak between two lower ones. Name the pattern and its usual bias.',
                options: ['Head & shoulders · bearish', 'Inverse head & shoulders · bullish', 'Ascending triangle · bullish'],
                answer: 0,
                chart: { line: [100, 110, 118, 112, 106, 116, 128, 138, 126, 112, 106, 114, 120, 112, 104, 96], levels: [{ p: 106, label: 'NECKLINE', tone: 'bear' }] },
                why: 'Left shoulder, a higher head, a lower right shoulder, then a break of the neckline: head and shoulders. It often marks the end of an uptrend.',
                article: 'technical-analysis-decoded',
            },
            {
                round: '🧭 Pick the chart',
                q: 'Three breakouts above ₹110. Which one is best confirmed?',
                options: ['Chart A', 'Chart B', 'Chart C'],
                emailOptions: ['Chart A (closed above, but on tiny volume)', 'Chart B (closed well above, on big volume)', 'Chart C (poked above, closed back below)'],
                answer: 1,
                optionCharts: [
                    { candles: [...RANGE, [106, 113, 105, 112]], volume: [...RANGE_VOL, 10], levels: [{ p: 110, tone: 'bear' }] },
                    { candles: [...RANGE, [106, 119, 105, 118]], volume: [...RANGE_VOL, 88], levels: [{ p: 110, tone: 'bear' }] },
                    { candles: [...RANGE, [106, 117, 105, 108]], volume: [...RANGE_VOL, 60], levels: [{ p: 110, tone: 'bear' }] },
                ],
                why: 'B closes well above the level on heavy volume: real buyers backing the move. A closes above with almost no volume, and C only poked above and closed back inside the range.',
                article: 'technical-analysis-decoded',
            },
            {
                round: '🎯 Tap the candle',
                q: 'Tap the fakeout: the candle that poked above resistance but could not hold it.',
                options: ['Candle A', 'Candle B', 'Candle C'],
                answer: 0,
                chart: {
                    candles: [...fromCloses([110, 114, 111, 116, 112, 117]), [117, 125, 115, 118], [118, 119, 112, 113], [113, 119, 111, 117], [117, 129, 116, 128]],
                    taps: [5, 7, 8],
                    levels: [{ p: 120, label: 'RESISTANCE', tone: 'bear' }],
                },
                why: 'A wicked above ₹120 but closed back below it: a fakeout that traps breakout buyers. B never reached the level, and C closed firmly above it, a real breakout.',
                article: 'technical-analysis-decoded',
            },
            {
                round: '📉 Divergence',
                q: 'Price made a higher high, but RSI made a lower high. What is this?',
                options: ['Bearish divergence', 'Bullish divergence', 'A golden cross'],
                answer: 0,
                chart: {
                    line: [100, 106, 112, 118, 124, 118, 112, 116, 122, 127, 132, 126, 120],
                    osc: { label: 'RSI', hi: 70, lo: 30, values: [50, 58, 66, 74, 81, 68, 57, 60, 64, 67, 70, 60, 52] },
                    guide: [4, 10],
                },
                why: 'Price is climbing but its momentum (RSI) is fading. That mismatch is a bearish divergence: a warning that the rally is running out of steam.',
                article: 'technical-analysis-decoded',
            },
            {
                round: '🛡️ Plan the trade',
                q: 'You buy at ₹102 after this hammer at support (₹100). The hammer\'s low is ₹97. Where does a sensible stop-loss go?',
                options: ['₹96, just below the hammer low', '₹104, just above your entry', 'No stop: support always holds'],
                answer: 0,
                chart: {
                    axis: true,
                    candles: [...fromCloses([118, 113, 115, 109, 111, 104]), [104, 105, 99, 101], [101, 103, 97, 102]],
                    levels: [{ p: 100, label: 'SUPPORT', tone: 'bull' }],
                    focus: [6, 6],
                },
                why: 'Put the stop where the idea is proven wrong: just below the hammer low. If price breaks that, buyers have lost the level. A stop above your entry would sell you instantly, and no level always holds.',
                article: 'position-sizing-the-boring-skill',
            },
        ],
    },
    levels: [
        { min: 0, name: 'Chart rookie', note: 'Charts take practice. The technical analysis article walks you through the basics.' },
        { min: 0.5, name: 'Pattern spotter', note: 'Good eye. Now practise spotting them at support and resistance.' },
        { min: 0.8, name: 'Chart reader', note: 'Sharp. You can read the market mood straight off a chart.' },
    ],
};

export const QUIZZES = [MARKET_IQ, CHART_CHALLENGE];

// `min` is the share of answers that must be right (0.5 = half), so it works for any number of questions
export const levelFor = (quiz, score, total) =>
    [...quiz.levels].reverse().find((l) => score / total >= l.min) || quiz.levels[0];

// Difficulty levels shown on every quiz's start screen (Gen-Z names, same order everywhere)
export const TIERS = [
    { id: 'beginner', name: 'Newbie Era', emoji: '🌱', tag: 'Beginner', sub: 'Fresh to markets? Start here, no stress.' },
    { id: 'intermediate', name: 'Lowkey Pro', emoji: '😎', tag: 'Intermediate', sub: 'You know the basics. Time to level up.' },
    { id: 'advanced', name: 'Main Character', emoji: '👑', tag: 'Advanced', sub: "Think you're market-ready? Prove it." },
];
