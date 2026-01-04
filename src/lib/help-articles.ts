// Complete Help Center Articles for MANSHUR

export interface HelpArticle {
  slug: string;
  title: string;
  category: string;
  categorySlug: string;
  description: string;
  content: string;
  relatedArticles?: string[];
  lastUpdated: string;
}

export interface HelpCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  articles: {
    title: string;
    slug: string;
  }[];
}

export const helpCategories: HelpCategory[] = [
  {
    id: "getting-started",
    icon: "BookOpen",
    title: "Getting Started",
    description: "Learn the basics of prediction markets",
    articles: [
      { title: "What are prediction markets?", slug: "what-are-prediction-markets" },
      { title: "How to create an account", slug: "create-account" },
      { title: "Understanding YES and NO shares", slug: "yes-no-shares" },
      { title: "How market prices work", slug: "market-prices" },
      { title: "Your first trade", slug: "first-trade" },
    ],
  },
  {
    id: "markets",
    icon: "Settings",
    title: "Markets & Resolution",
    description: "How markets work",
    articles: [
      { title: "How markets are created", slug: "market-creation" },
      { title: "Market resolution process", slug: "resolution-process" },
      { title: "Resolution sources", slug: "resolution-sources" },
      { title: "Disputed resolutions", slug: "disputes" },
      { title: "Market categories", slug: "categories" },
    ],
  },
  {
    id: "trading",
    icon: "TrendingUp",
    title: "Trading",
    description: "How to trade on MANSHUR",
    articles: [
      { title: "Placing a trade", slug: "placing-trade" },
      { title: "Order types explained", slug: "order-types" },
      { title: "Reading the order book", slug: "order-book" },
      { title: "Selling your position", slug: "selling-position" },
      { title: "Understanding fees", slug: "fees" },
    ],
  },
  {
    id: "deposits-withdrawals",
    icon: "CreditCard",
    title: "Deposits & Withdrawals",
    description: "Managing your funds",
    articles: [
      { title: "How to deposit funds", slug: "deposit-funds" },
      { title: "Withdrawal methods", slug: "withdrawal-methods" },
      { title: "Processing times", slug: "processing-times" },
      { title: "Deposit limits", slug: "deposit-limits" },
      { title: "Supported currencies", slug: "supported-currencies" },
    ],
  },
  {
    id: "account-security",
    icon: "Shield",
    title: "Account & Security",
    description: "Protect your account",
    articles: [
      { title: "Enabling two-factor authentication", slug: "2fa" },
      { title: "Identity verification", slug: "kyc" },
      { title: "Changing your password", slug: "change-password" },
      { title: "Account recovery", slug: "account-recovery" },
      { title: "Security best practices", slug: "security-tips" },
    ],
  },
];

export const helpArticles: Record<string, HelpArticle> = {
  // ============================================================================
  // GETTING STARTED
  // ============================================================================

  "what-are-prediction-markets": {
    slug: "what-are-prediction-markets",
    title: "What are prediction markets?",
    category: "Getting Started",
    categorySlug: "getting-started",
    description: "Learn the fundamentals of prediction markets and how they work",
    lastUpdated: "2025-12-01",
    relatedArticles: ["yes-no-shares", "market-prices", "first-trade"],
    content: `
## What is a Prediction Market?

A prediction market is a platform where you can forecast the outcomes of real-world events. Instead of relying on polls or experts, you're trading contracts with other forecasters based on what you think will happen.

**Think of it like a stock market, but for events instead of companies.**

## How It Works

Every prediction market has a simple question with a yes/no answer:

- "Will UAE GDP growth exceed 5% in 2026?"
- "Will Bitcoin reach $150,000 by December 2025?"
- "Will Manchester City win the Premier League?"

For each question, you can buy two types of contracts:

| Contract | Pays out if... | Current Price Example |
|----------|----------------|----------------------|
| **YES** | The event happens | 58¢ |
| **NO** | The event doesn't happen | 42¢ |

**The price of a contract reflects the market's probability estimate.** If YES shares trade at 58¢, the market believes there's a 58% chance the event will occur.

## Why Prediction Markets Work

Prediction markets are remarkably accurate because they harness **collective intelligence**:

1. **Financial incentive**: Traders put money behind their beliefs, encouraging careful research
2. **Diverse perspectives**: Thousands of traders with different expertise contribute
3. **Real-time updates**: Prices adjust instantly as new information becomes available
4. **No single point of failure**: Unlike polls or expert opinions, no individual can skew the results

Research shows prediction markets often outperform polls, pundits, and even expert panels at forecasting events.

## The Math: Why Prices = Probabilities

Here's the key insight: **YES + NO prices always equal $1.00**

If YES is 58¢ and NO is 42¢:
- 58¢ + 42¢ = $1.00 ✓

This works because exactly one outcome must happen. When the market resolves:
- Winning contracts pay $1.00
- Losing contracts pay $0.00

So if you buy YES at 58¢ and the event happens:
- You paid: 58¢
- You receive: $1.00
- Your profit: 42¢ (72% return)

## Example: A Complete Trade

Let's walk through a real example:

**Market:** "Will the Fed cut interest rates in January 2026?"

1. You research and believe there's a 40% chance of a rate cut
2. The market shows YES at 22¢ (implying 22% probability)
3. You think YES is underpriced, so you buy 100 YES shares at 22¢
4. **Your cost:** 100 × $0.22 = $22.00

**Scenario A: Fed cuts rates (you win)**
- Your 100 YES shares pay out: 100 × $1.00 = $100.00
- Your profit: $100 - $22 = **$78.00** (355% return)

**Scenario B: Fed holds rates (you lose)**
- Your 100 YES shares pay out: $0.00
- Your loss: **$22.00**

## Why Trade on MANSHUR?

MANSHUR is the first prediction market platform designed for the MENA region:

- **100+ markets** across economics, politics, sports, tech, crypto, and more
- **Real-time trading** with instant execution
- **Zero trading fees**  - what you see is what you get
- **Reasoning Capture**  - share and learn from why traders make predictions
- **Designed for UAE GCGRA compliance** from day one

## Key Takeaways

1. **Prediction markets let you trade on real-world events**
2. **Prices reflect probability**  - 65¢ means ~65% chance
3. **Correct predictions pay $1.00** per contract
4. **Markets aggregate collective intelligence** for accurate forecasts
5. **You can profit by finding mispriced probabilities**

Ready to start? Learn [how to create an account](/help/getting-started/create-account) and make your first trade.
    `,
  },

  "create-account": {
    slug: "create-account",
    title: "How to create an account",
    category: "Getting Started",
    categorySlug: "getting-started",
    description: "Step-by-step guide to signing up for MANSHUR",
    lastUpdated: "2025-12-01",
    relatedArticles: ["what-are-prediction-markets", "first-trade", "kyc"],
    content: `
## Creating Your MANSHUR Account

Getting started on MANSHUR takes less than 2 minutes. Here's how to create your account and start trading.

## Step 1: Sign Up

1. Click the **"Sign up"** button in the top right corner
2. Enter your email address
3. Create a strong password (minimum 8 characters, including a number and symbol)
4. Click **"Create account"**

You'll receive a verification email within a few seconds.

## Step 2: Verify Your Email

1. Check your inbox for an email from MANSHUR
2. Click the verification link in the email
3. You'll be redirected back to MANSHUR with a confirmed account

**Didn't receive the email?** Check your spam folder, or click "Resend verification email" on the login page.

## Step 3: Complete Your Profile

After email verification, you'll be prompted to:

1. **Choose a display name**  - This is how other traders will see you on leaderboards
2. **Set your timezone**  - Ensures market resolution times display correctly
3. **Accept Terms of Service**  - Review and accept our terms and privacy policy

## Step 4: Identity Verification (Optional but Recommended)

While you can browse markets immediately, full trading requires identity verification (KYC):

| Verification Level | Requirements | Benefits |
|-------------------|--------------|----------|
| **Unverified** | Email only | Browse markets, demo trading |
| **Basic** | Phone number | Deposit up to $1,000/month |
| **Verified** | ID + Proof of address | Unlimited deposits, full withdrawals |

To complete verification:
1. Go to **Settings → Identity Verification**
2. Upload a government-issued ID (passport, driver's license, or national ID)
3. Upload proof of address (utility bill or bank statement, dated within 3 months)
4. Take a selfie for facial verification

Verification typically takes 15 minutes to 24 hours.

## Step 5: Add Funds

Once verified, you can deposit funds:

1. Navigate to **Portfolio → Deposit**
2. Choose your payment method:
   - **Card** (Visa/Mastercard)  - Instant, 2.5% fee
   - **Bank transfer**  - 1-3 days, no fee
   - **Crypto** (USDC, USDT)  - Near instant, no fee
3. Enter the amount and confirm

**Minimum deposits:**
- Card: $10
- Bank transfer: $50
- Crypto: No minimum

## Account Security Tips

Protect your account from day one:

- **Enable two-factor authentication (2FA)**  - Go to Settings → Security
- **Use a unique password**  - Don't reuse passwords from other sites
- **Verify your email**  - Enables account recovery
- **Check login activity**  - Review recent logins in Settings → Security

## Troubleshooting

**"Email already in use"**
You may have created an account previously. Try the "Forgot password" flow to recover access.

**Verification pending for more than 24 hours**
Contact support with your verification reference number. Most delays are due to unclear document photos.

**Can't receive SMS code**
Ensure your phone number includes the correct country code. Try the "Call me instead" option for voice verification.

## What's Next?

Now that your account is set up:

1. [Understand YES and NO shares](/help/getting-started/yes-no-shares)
2. [Learn how market prices work](/help/getting-started/market-prices)
3. [Make your first trade](/help/getting-started/first-trade)

Welcome to MANSHUR! 🎯
    `,
  },

  "yes-no-shares": {
    slug: "yes-no-shares",
    title: "Understanding YES and NO shares",
    category: "Getting Started",
    categorySlug: "getting-started",
    description: "Learn how YES and NO contracts work in prediction markets",
    lastUpdated: "2025-12-01",
    relatedArticles: ["what-are-prediction-markets", "market-prices", "placing-trade"],
    content: `
## What Are YES and NO Shares?

Every prediction market on MANSHUR has two types of contracts you can buy:

- **YES shares**  - Pay $1.00 if the event happens
- **NO shares**  - Pay $1.00 if the event doesn't happen

These are the only two outcomes. One must happen, so one type of share will always pay out.

## How Pricing Works

The prices of YES and NO shares always add up to $1.00:

| YES Price | NO Price | Total |
|-----------|----------|-------|
| 65¢ | 35¢ | $1.00 |
| 22¢ | 78¢ | $1.00 |
| 50¢ | 50¢ | $1.00 |

**Why?** Because exactly one outcome will happen. The market ensures the prices balance.

## Price = Probability

The price of a share represents the market's estimated probability:

- **YES at 65¢** = Market thinks 65% chance the event happens
- **NO at 78¢** = Market thinks 78% chance the event doesn't happen

This is the core insight of prediction markets: prices are probabilities.

## Buying YES Shares

You buy YES shares when you think the event is **more likely** than the current price suggests.

**Example:**
- Market: "Will Bitcoin exceed $100K by March 2026?"
- YES price: 45¢ (market says 45% chance)
- You believe there's a 70% chance → YES is underpriced!

**Your trade:**
- Buy 100 YES shares at 45¢
- Cost: 100 × $0.45 = **$45.00**

**If Bitcoin exceeds $100K:**
- Payout: 100 × $1.00 = $100.00
- Profit: $100 - $45 = **$55.00** (122% return)

**If Bitcoin doesn't exceed $100K:**
- Payout: $0.00
- Loss: **$45.00**

## Buying NO Shares

You buy NO shares when you think the event is **less likely** than the current price suggests.

**Example:**
- Market: "Will Apple release a foldable iPhone in 2026?"
- YES price: 35¢ (market says 35% chance)
- You believe there's only a 10% chance → NO is underpriced!

**Your trade:**
- Buy 100 NO shares at 65¢
- Cost: 100 × $0.65 = **$65.00**

**If Apple doesn't release a foldable iPhone:**
- Payout: 100 × $1.00 = $100.00
- Profit: $100 - $65 = **$35.00** (54% return)

**If Apple releases a foldable iPhone:**
- Payout: $0.00
- Loss: **$65.00**

## When to Buy YES vs NO

| Your Belief | Current YES Price | Action |
|-------------|-------------------|--------|
| Event is more likely | Low (e.g., 30¢) | Buy YES |
| Event is less likely | High (e.g., 80¢) | Buy NO |
| You agree with the market | 50¢ | Don't trade |

**Key insight:** You don't need to be right about the outcome  - you need to be right about the probability being wrong.

## Selling Your Shares

You don't have to wait for resolution. You can sell shares anytime at the current market price.

**Example:**
1. You bought YES at 40¢
2. Good news comes out, YES rises to 70¢
3. You sell at 70¢
4. Profit: 70¢ - 40¢ = **30¢ per share**

This lets you lock in profits (or cut losses) before the event resolves.

## Multiple Outcomes (Advanced)

Some markets have more than two outcomes:

**"Who will win the Premier League 2025/26?"**
- Manchester City: 32¢
- Arsenal: 28¢
- Liverpool: 22¢
- Other: 18¢
- **Total: $1.00**

In these markets, you buy the outcome you think is underpriced. The winning outcome pays $1.00, all others pay $0.

## Quick Reference

| Term | Meaning |
|------|---------|
| YES share | Pays $1.00 if event happens |
| NO share | Pays $1.00 if event doesn't happen |
| Price | Probability estimate (65¢ = 65%) |
| Resolution | When outcome is determined |
| Payout | $1.00 for winning shares, $0 for losing |

## Key Takeaways

1. **YES and NO prices always sum to $1.00**
2. **Price equals probability**  - 70¢ means ~70% chance
3. **Buy YES when you think the true probability is higher than the price**
4. **Buy NO when you think the true probability is lower than the price**
5. **You can sell anytime**  - don't have to wait for resolution

Ready to trade? Learn [how to place your first trade](/help/getting-started/first-trade).
    `,
  },

  "market-prices": {
    slug: "market-prices",
    title: "How market prices work",
    category: "Getting Started",
    categorySlug: "getting-started",
    description: "Understand how prediction market prices are determined",
    lastUpdated: "2025-12-01",
    relatedArticles: ["yes-no-shares", "order-book", "order-types"],
    content: `
## How Are Prices Determined?

Unlike traditional forecasting where probabilities are set by analysts, prediction market prices are determined by **supply and demand** from forecasters like you.

## The Order Book

Every market has an order book showing:
- **Bids**  - Prices buyers are willing to pay
- **Asks**  - Prices sellers are willing to accept

The **current price** is where buyers and sellers meet.

**Example Order Book:**

| Bids (Buyers) | | Asks (Sellers) |
|---------------|---|----------------|
| 100 shares @ 57¢ | | 50 shares @ 59¢ |
| 200 shares @ 56¢ | | 150 shares @ 60¢ |
| 150 shares @ 55¢ | | 200 shares @ 61¢ |

- Current YES price: ~58¢ (midpoint of best bid/ask)
- If you want to buy immediately, you pay 59¢ (best ask)
- If you want to sell immediately, you get 57¢ (best bid)

## Why Prices Move

Prices change when new information affects probability estimates:

**Price increases when:**
- News makes the event more likely
- More buyers than sellers
- Expert analysis supports YES

**Price decreases when:**
- News makes the event less likely
- More sellers than buyers
- Expert analysis supports NO

**Example:**
- Market: "Will UAE host the 2036 Olympics?"
- Current YES price: 25¢

*Breaking news: UAE advances to final bidding round*
- Traders rush to buy YES
- Price jumps to 45¢

## The Spread

The **spread** is the difference between the best bid and best ask:

- Best bid: 57¢
- Best ask: 59¢
- Spread: 2¢

**Narrow spread** (1-2¢) = Liquid market, easy to trade
**Wide spread** (5-10¢) = Less liquid, harder to get good prices

MANSHUR's market makers work to keep spreads tight on popular markets.

## Price vs. Probability

Remember: **Price = Probability**

| Price | Implied Probability | What It Means |
|-------|--------------------| --------------|
| 10¢ | 10% | Unlikely to happen |
| 25¢ | 25% | Probably won't happen |
| 50¢ | 50% | Coin flip |
| 75¢ | 75% | Probably will happen |
| 90¢ | 90% | Very likely |

**Finding value:** If you believe an event has a 70% chance but the market shows 50¢, that's a buying opportunity.

## Price Limits

Prices can range from:
- **Minimum: 1¢**  - Very unlikely but not impossible
- **Maximum: 99¢**  - Almost certain but not guaranteed

Prices of 0¢ or 100¢ only occur after the market resolves.

## Impact of Your Trade

Large orders can move prices:

**Small order (10-100 shares):** Minimal impact
**Medium order (100-1000 shares):** May move price 1-2¢
**Large order (1000+ shares):** May move price significantly

To minimize price impact:
- Use **limit orders** instead of market orders
- Break large orders into smaller pieces
- Trade during high-volume periods

## Live Price Updates

MANSHUR shows real-time prices that update every second:

- **Green arrow (↑)**  - Price increasing
- **Red arrow (↓)**  - Price decreasing
- **Percentage**  - Change in last 24 hours

Watch prices to understand market sentiment and find trading opportunities.

## Key Takeaways

1. **Prices are set by traders**, not by MANSHUR
2. **Supply and demand** determine current prices
3. **Order book** shows available bids and asks
4. **Spread** is the cost of trading immediately
5. **Prices move** as new information emerges
6. **Large orders** can impact the price

Learn more about [reading the order book](/help/trading/order-book).
    `,
  },

  "first-trade": {
    slug: "first-trade",
    title: "Your first trade",
    category: "Getting Started",
    categorySlug: "getting-started",
    description: "Step-by-step guide to making your first prediction market trade",
    lastUpdated: "2025-12-01",
    relatedArticles: ["placing-trade", "yes-no-shares", "order-types"],
    content: `
## Making Your First Trade

Ready to make your first prediction? This guide walks you through the entire process step by step.

## Before You Start

Make sure you have:
- ✅ Created and verified your account
- ✅ Deposited funds (minimum $10)
- ✅ Basic understanding of [YES and NO shares](/help/getting-started/yes-no-shares)

## Step 1: Find a Market

1. Go to the **Markets** page
2. Browse categories or use the search bar
3. Click on a market that interests you

**Tip:** Start with markets you understand. If you follow economics, try an economics market. Sports fan? Start with sports.

## Step 2: Research the Market

Before trading, review the market details:

- **Question**  - Exactly what is being predicted?
- **Resolution date**  - When will the outcome be determined?
- **Resolution source**  - How will the outcome be verified?
- **Current prices**  - What does the market think?

**Example Market:**
> "Will UAE GDP growth exceed 5% in 2026?"
>
> - Resolves: March 1, 2027
> - Source: UAE Federal Competitiveness and Statistics Centre
> - YES: 58¢ | NO: 42¢

## Step 3: Form Your Opinion

Ask yourself:
1. Do I think this event is more or less likely than the current price?
2. What evidence supports my view?
3. What could make me wrong?

**If YES is at 58¢:**
- If you think there's a 70%+ chance → Buy YES
- If you think there's a 50% or less chance → Buy NO
- If you agree with 58% → Don't trade (no edge)

## Step 4: Place Your Trade

1. Click the **Trade** button on the market page
2. Select **YES** or **NO**
3. Enter the number of shares (or dollar amount)
4. Review your order summary:
   - Cost: How much you'll pay
   - Potential payout: What you'll receive if correct
   - Potential profit: Your return if you win

5. Click **Confirm Trade**

## Step 5: Understanding Your Position

After your trade, you'll see:

**Portfolio Summary:**
| Market | Position | Shares | Avg Price | Current | P/L |
|--------|----------|--------|-----------|---------|-----|
| UAE GDP >5% | YES | 100 | 58¢ | 60¢ | +$2.00 |

- **Position**  - YES or NO
- **Shares**  - How many you own
- **Avg Price**  - What you paid per share
- **Current**  - Today's market price
- **P/L**  - Unrealized profit or loss

## Step 6: Monitor and Manage

You have three options:

### Option A: Hold Until Resolution
Wait for the event to occur. If you're right:
- Your shares pay $1.00 each
- Funds auto-deposit to your balance

### Option B: Sell Early for Profit
If the price moves in your favor:
1. Go to Portfolio
2. Click "Sell" on your position
3. Lock in your profit

### Option C: Cut Losses
If you change your mind or want to limit losses:
1. Go to Portfolio
2. Click "Sell" on your position
3. Accept the loss and move on

## Example: Complete First Trade

**Scenario:** You think Bitcoin is likely to exceed $150K by end of 2025.

**Step 1:** Find the market "Bitcoin above $150K by Dec 31, 2025"

**Step 2:** Review details:
- YES price: 28¢ (market says 28% chance)
- Resolution: December 31, 2025
- Source: CoinGecko price at midnight UTC

**Step 3:** Your analysis:
- Recent ETF approvals are bullish
- Halving effect historically strong
- You believe 45% chance is more accurate
- 28¢ seems underpriced → Buy YES

**Step 4:** Place trade:
- Buy 50 YES shares at 28¢
- Cost: 50 × $0.28 = $14.00
- Potential payout if correct: $50.00
- Potential profit: $36.00 (257% return)

**Step 5:** Confirm and monitor in Portfolio

## Tips for Your First Trade

1. **Start small**  - Use $10-20 until you're comfortable
2. **Pick markets you understand**  - Your knowledge is your edge
3. **Don't chase losses**  - Stick to your analysis
4. **Diversify**  - Don't put everything in one market
5. **Keep learning**  - Track why you were right or wrong

## Common Mistakes to Avoid

❌ **Trading based on emotions**  - Use logic and evidence
❌ **Ignoring resolution details**  - Read the fine print
❌ **Overconfidence**  - The market includes smart traders
❌ **FOMO buying**  - Just because a price spiked doesn't mean you should chase

## What's Next?

Congratulations on your first trade! Continue learning:

- [Order types explained](/help/trading/order-types)  - Market vs limit orders
- [Reading the order book](/help/trading/order-book)  - Advanced price analysis
- [How markets are created](/help/markets/market-creation)  - Understanding market design

Happy trading! 🎯
    `,
  },

  // ============================================================================
  // MARKETS & RESOLUTION
  // ============================================================================

  "market-creation": {
    slug: "market-creation",
    title: "How markets are created",
    category: "Markets & Resolution",
    categorySlug: "markets",
    description: "Learn how prediction markets are created on MANSHUR",
    lastUpdated: "2025-12-01",
    relatedArticles: ["resolution-process", "resolution-sources", "categories"],
    content: `
## How Markets Are Created

MANSHUR creates markets on events that are newsworthy, verifiable, and interesting to traders. Here's how the process works.

## Market Criteria

Every market on MANSHUR must meet these standards:

### 1. Clear Question
The question must be unambiguous with a definite YES or NO answer.

✅ **Good:** "Will the Federal Reserve cut interest rates in January 2026?"
❌ **Bad:** "Will the economy improve in 2026?" (subjective)

### 2. Verifiable Outcome
The result must be determinable from reliable public sources.

✅ **Good:** "Will Bitcoin close above $100K on Dec 31, 2025?" (verifiable via CoinGecko)
❌ **Bad:** "Is Bitcoin a good investment?" (opinion)

### 3. Defined Resolution Date
Every market has a clear date when the outcome will be known.

✅ **Good:** "Will SpaceX launch Starship by March 31, 2026?"
❌ **Bad:** "Will SpaceX eventually reach Mars?" (no date)

### 4. Resolution Source
A specific, reliable source is designated to determine the outcome.

✅ **Good:** "Source: Official UAE Statistics Centre report"
❌ **Bad:** "Source: News articles" (too vague)

## Market Structure

Each market includes:

| Component | Description | Example |
|-----------|-------------|---------|
| **Question** | The prediction being made | "Will UAE GDP exceed 5% in 2026?" |
| **Description** | Additional context and rules | "Based on official government statistics..." |
| **Category** | Topic classification | Economics |
| **Resolution Date** | When outcome is determined | March 1, 2027 |
| **Resolution Source** | Official source for result | Federal Competitiveness and Statistics Centre |
| **Outcomes** | Possible results | YES / NO |

## Types of Markets

### Binary Markets (YES/NO)
Most common type. Only two possible outcomes.
- "Will X happen?" → YES or NO

### Multiple Choice Markets
Several possible outcomes, only one wins.
- "Who will win the Premier League?"
- Options: Man City, Arsenal, Liverpool, Chelsea, Other

### Numeric Range Markets
Outcome falls within a range.
- "S&P 500 closing price on Dec 31, 2025"
- Options: Below 5500, 5500-5800, 5800-6000, Above 6000

## Market Categories

MANSHUR offers markets across seven categories:

1. **Economics**  - GDP, interest rates, inflation, employment
2. **Politics**  - Elections, legislation, international relations
3. **Sports**  - Championships, matches, player performance
4. **Technology**  - Product launches, company milestones, AI developments
5. **Crypto**  - Prices, ETF approvals, network upgrades
6. **Entertainment**  - Awards, box office, streaming records
7. **World**  - Geopolitical events, climate, space exploration

## Market Lifecycle

### 1. Draft
- Market is designed and reviewed
- Resolution criteria are defined
- Initial probability is set

### 2. Open
- Market goes live for trading
- Users can buy/sell shares
- Prices fluctuate based on demand

### 3. Closed
- Trading stops (usually at resolution date)
- No new positions allowed
- Existing positions locked

### 4. Resolved
- Outcome is determined
- Winning shares pay $1.00
- Losing shares pay $0.00

### 5. Settled
- Funds distributed to winners
- Market archived for records

## Proposing New Markets

Have an idea for a market? We welcome suggestions!

**Submit a market proposal:**
1. Go to Markets → Propose a Market
2. Fill out the market template:
   - Question
   - Resolution criteria
   - Suggested resolution source
   - Resolution date
   - Why this market is interesting

Our team reviews proposals weekly. Markets must meet our criteria and have sufficient trader interest to launch.

## Market Rules

All markets operate under these rules:

1. **No insider trading**  - You cannot trade if you have material non-public information
2. **No market manipulation**  - Coordinated trading to move prices is prohibited
3. **Final resolution is binding**  - MANSHUR's resolution team makes the final call
4. **Edge cases**  - Resolution details specify handling of unusual scenarios

## Quality Assurance

Before launch, every market undergoes:

- **Legal review**  - Ensures compliance with regulations
- **Editorial review**  - Clear language, no ambiguity
- **Technical review**  - Proper resolution logic
- **Market making**  - Initial liquidity is provided

## Key Takeaways

1. **Markets must be clear, verifiable, and dated**
2. **Each market has designated resolution sources**
3. **Seven categories** cover diverse topics
4. **Markets follow a lifecycle** from draft to settled
5. **You can propose new markets** for consideration

Learn more about [how markets are resolved](/help/markets/resolution-process).
    `,
  },

  "resolution-process": {
    slug: "resolution-process",
    title: "Market resolution process",
    category: "Markets & Resolution",
    categorySlug: "markets",
    description: "How market outcomes are determined and paid out",
    lastUpdated: "2025-12-01",
    relatedArticles: ["resolution-sources", "disputes", "market-creation"],
    content: `
## Market Resolution Process

When a market's resolution date arrives, MANSHUR determines the outcome and pays out winning positions. Here's exactly how this works.

## Resolution Timeline

### T-24 Hours: Trading Freeze
- Trading may be halted on volatile markets
- Prevents manipulation near resolution
- Existing positions remain open

### T-0: Resolution Date
- The specified resolution date/time arrives
- The designated event occurs (or doesn't)
- Trading closes if not already frozen

### T+1 to T+48 Hours: Resolution Period
- MANSHUR's resolution team verifies the outcome
- Official sources are checked
- Resolution is published

### T+48 Hours: Settlement
- Winning shares pay out $1.00 each
- Losing shares pay out $0.00
- Funds appear in your cash balance

## How Outcomes Are Determined

### Step 1: Source Verification
We check the **official resolution source** specified in the market:

- **Government data**  - Official statistics agencies
- **Financial data**  - Bloomberg, Reuters, exchanges
- **Sports results**  - Official league/federation records
- **Company announcements**  - SEC filings, press releases
- **Crypto prices**  - CoinGecko, major exchanges

### Step 2: Apply Resolution Rules
The outcome is determined by the **exact criteria** in the market description:

**Example Market:**
> "Will Bitcoin exceed $150,000 by December 31, 2025?"
>
> Resolves YES if Bitcoin price on CoinGecko exceeds $150,000.00 USD at any point on December 31, 2025 (UTC). Resolves NO otherwise.

We check: Did CoinGecko show BTC > $150,000 at any point on Dec 31, 2025 UTC?
- If yes → Market resolves YES
- If no → Market resolves NO

### Step 3: Resolution Publication
- The outcome is posted on the market page
- All traders receive notification
- Resolution rationale is documented

### Step 4: Payout
- Winning YES shares → $1.00 each
- Winning NO shares → $1.00 each
- Losing shares → $0.00

## Resolution Scenarios

### Clear Resolution
Most markets resolve cleanly:
- Event clearly happened → YES pays
- Event clearly didn't happen → NO pays

### Edge Cases
Markets specify how unusual scenarios are handled:

| Scenario | Typical Resolution |
|----------|-------------------|
| Event postponed | Wait for new date, or resolve per rules |
| Event cancelled | Depends on market rules (often resolves NO) |
| Source unavailable | Use backup source specified in rules |
| Partial outcome | Depends on market definition |

**Example:** "Will SpaceX launch Starship in Q1 2026?"
- If launch is delayed to Q2 → Resolves NO
- If launch happens but fails → Depends on rules (usually YES if "launch" was achieved)

### Ambiguous Resolution
If the outcome is unclear:

1. Resolution team reviews all available information
2. Market description is interpreted strictly
3. If truly ambiguous, the market may be voided (positions refunded)

## Voided Markets

In rare cases, markets are voided:

- The resolution source becomes unavailable
- The event becomes meaningless (e.g., category eliminated)
- Fundamental market error discovered

**When voided:**
- All trades are reversed
- Original funds returned to traders
- No profit or loss recorded

## Payout Calculation

Your payout depends on your position:

**Winning Position:**
\`\`\`
Payout = Number of Shares × $1.00
\`\`\`

**Example:**
- You own 250 YES shares
- Market resolves YES
- Payout: 250 × $1.00 = $250.00

**Losing Position:**
- Payout: $0.00
- Loss: Your original purchase cost

## Resolution Notifications

You'll receive notifications:

1. **24 hours before**  - Resolution approaching
2. **At resolution**  - Market resolved, showing outcome
3. **At settlement**  - Funds available in your balance

Notifications are sent via:
- Email
- Push notification (mobile app)
- In-app notification

## Checking Resolution Status

View resolution status on any market page:

| Status | Meaning |
|--------|---------|
| **Open** | Trading active |
| **Closing Soon** | Resolution within 24 hours |
| **Pending Resolution** | Trading closed, awaiting resolution |
| **Resolved: YES** | YES shares pay $1.00 |
| **Resolved: NO** | NO shares pay $1.00 |
| **Voided** | All positions refunded |

## Key Takeaways

1. **Resolution follows strict criteria** specified in each market
2. **Official sources** determine outcomes
3. **24-48 hours** between resolution date and payout
4. **Winning shares pay $1.00**, losing shares pay $0
5. **Edge cases** are handled per market rules
6. **Voided markets** refund all positions

If you disagree with a resolution, see [disputed resolutions](/help/markets/disputes).
    `,
  },

  "resolution-sources": {
    slug: "resolution-sources",
    title: "Resolution sources",
    category: "Markets & Resolution",
    categorySlug: "markets",
    description: "Official sources used to determine market outcomes",
    lastUpdated: "2025-12-01",
    relatedArticles: ["resolution-process", "disputes", "market-creation"],
    content: `
## Resolution Sources

Every MANSHUR market has a designated **resolution source**  - the official authority that determines the outcome. Understanding these sources helps you trade with confidence.

## Why Resolution Sources Matter

Resolution sources ensure:
- **Objectivity**  - Outcomes based on facts, not opinions
- **Verifiability**  - Anyone can confirm the result
- **Consistency**  - Same standards applied to all markets
- **Trust**  - No disputes about what happened

## Source Categories

### Government & Official Statistics

For economic, political, and regulatory markets:

| Source | Used For | Example Markets |
|--------|----------|-----------------|
| UAE Federal Competitiveness and Statistics Centre | UAE economic data | GDP, employment, trade |
| US Bureau of Labor Statistics | US employment data | Jobs reports, unemployment |
| Federal Reserve | US monetary policy | Interest rate decisions |
| European Central Bank | EU monetary policy | ECB rate decisions |
| World Bank | Global development data | Country GDP rankings |

### Financial Data Providers

For markets involving prices, indices, and valuations:

| Source | Used For | Example Markets |
|--------|----------|-----------------|
| Bloomberg | Official financial data | Stock prices, indices |
| Reuters | Market data | Currency rates, commodities |
| NYSE/NASDAQ | US stock prices | Company stock prices |
| S&P Global | Index values | S&P 500 closing prices |
| MSCI | International indices | Emerging market indices |

### Cryptocurrency Data

For crypto price and network markets:

| Source | Used For | Example Markets |
|--------|----------|-----------------|
| CoinGecko | Crypto prices | BTC/ETH price targets |
| CoinMarketCap | Market cap data | Top 10 rankings |
| Etherscan | Ethereum network data | Gas fees, transactions |
| Blockchain.com | Bitcoin network data | Hash rate, blocks |

### Sports Organizations

For sports outcome markets:

| Source | Used For | Example Markets |
|--------|----------|-----------------|
| FIFA | International football | World Cup results |
| Premier League | English football | PL standings, matches |
| ATP/WTA | Tennis | Tournament winners |
| NBA | Basketball | NBA Finals, standings |
| IOC | Olympics | Medal counts, events |

### Company & Technology Sources

For business and tech markets:

| Source | Used For | Example Markets |
|--------|----------|-----------------|
| SEC Filings | US company data | Earnings, acquisitions |
| Company Press Releases | Official announcements | Product launches |
| App Store/Play Store | App rankings | Downloads, rankings |
| Steam | Game data | Player counts, releases |

### Media & Entertainment

For entertainment markets:

| Source | Used For | Example Markets |
|--------|----------|-----------------|
| Academy of Motion Picture Arts and Sciences | Oscars | Award winners |
| Box Office Mojo | Film revenue | Box office records |
| Nielsen | TV ratings | Viewership data |
| Billboard | Music charts | Chart positions |

### News & Events

For current events:

| Source | Used For | Example Markets |
|--------|----------|-----------------|
| Associated Press | Breaking news | Major events |
| Reuters | International news | Geopolitical events |
| Official Government Statements | Policy decisions | Legislation, treaties |

## How Sources Are Selected

When creating a market, we select sources based on:

1. **Authority**  - Is this the official/primary source?
2. **Reliability**  - Does this source have a track record of accuracy?
3. **Accessibility**  - Can traders verify the data themselves?
4. **Timeliness**  - Will data be available promptly?
5. **Specificity**  - Does the source provide the exact data needed?

## Backup Sources

Most markets designate backup sources in case the primary is unavailable:

**Example:**
> Primary source: CoinGecko BTC/USD price
> Backup source: CoinMarketCap BTC/USD price
> If both unavailable: Average of Binance, Coinbase, Kraken

## Source Limitations

Some important notes:

### Data Revisions
Economic data is often revised. We use:
- **Preliminary data** if specified
- **Final data** if specified
- Default: First official release

### Time Zones
All resolution times are specified in:
- **UTC** for global markets
- **Local time** for region-specific markets (specified in description)

### Rounding
When prices/values are involved:
- We use the exact figure from the source
- Rounding rules specified if applicable

## Verifying Sources Yourself

You can check resolution sources before trading:

1. **Read the market description**  - Sources are always listed
2. **Visit the source website**  - Confirm data availability
3. **Check historical data**  - See how sources reported past events
4. **Note any caveats**  - Revision schedules, delays, etc.

## Disputing Source Data

If you believe a source reported incorrectly:

1. **Document the discrepancy**  - Screenshots, links, timestamps
2. **Report to support**  - Within 24 hours of resolution
3. **Wait for review**  - Resolution team investigates
4. **Resolution stands or is corrected**  - Based on evidence

See [disputed resolutions](/help/markets/disputes) for the full process.

## Key Takeaways

1. **Every market has a designated resolution source**
2. **Sources are selected for authority and reliability**
3. **Backup sources** are specified for important markets
4. **You can verify sources** before trading
5. **Disputes** are handled through a formal process

Understanding resolution sources helps you make better predictions and trade with confidence.
    `,
  },

  "disputes": {
    slug: "disputes",
    title: "Disputed resolutions",
    category: "Markets & Resolution",
    categorySlug: "markets",
    description: "How to dispute a market resolution",
    lastUpdated: "2025-12-01",
    relatedArticles: ["resolution-process", "resolution-sources"],
    content: `
## Disputed Resolutions

While MANSHUR strives for accurate resolutions, disputes occasionally arise. Here's how the dispute process works.

## When to File a Dispute

You may file a dispute if:

✅ The resolution source shows different data than what was used
✅ The resolution criteria were applied incorrectly
✅ There was a clear error in the resolution process
✅ The market description was ambiguous and resolved unfairly

You should NOT file a dispute if:

❌ You simply disagree with the outcome
❌ You misunderstood the market rules
❌ The source data changed after resolution (revisions)
❌ You lost money and want a refund

## Dispute Timeline

| Timeframe | Action |
|-----------|--------|
| **0-24 hours** | File dispute with evidence |
| **24-72 hours** | Resolution team reviews |
| **72-96 hours** | Decision communicated |
| **96+ hours** | Resolution final (unless appealed) |

## How to File a Dispute

### Step 1: Gather Evidence
Before filing, collect:
- Screenshots of the resolution source
- Links to official data
- Timestamps (with timezone)
- Any other supporting documentation

### Step 2: Submit Dispute
1. Go to the market page
2. Click "Dispute Resolution" (available for 24 hours after resolution)
3. Select your dispute reason
4. Upload your evidence
5. Explain why the resolution is incorrect

### Step 3: Wait for Review
The resolution team will:
- Review your evidence
- Check the original resolution
- Consult backup sources if needed
- Make a determination

### Step 4: Receive Decision
You'll be notified of the outcome:
- **Dispute upheld**  - Resolution corrected, payouts adjusted
- **Dispute denied**  - Original resolution stands, with explanation

## Dispute Reasons

### Reason 1: Source Data Error
The resolution source showed different data than what was used.

**Required evidence:**
- Screenshot of the source at resolution time
- Archived/cached version if available
- Timestamp proving data was available

### Reason 2: Incorrect Application
The resolution criteria were applied incorrectly.

**Required evidence:**
- Market description text
- Explanation of correct interpretation
- How outcome should differ

### Reason 3: Process Error
A technical or procedural error occurred.

**Required evidence:**
- Description of the error
- How it affected your position
- Supporting documentation

### Reason 4: Ambiguous Resolution
The market description was unclear.

**Required evidence:**
- The ambiguous language
- Multiple reasonable interpretations
- Why the chosen resolution is unfair

## What Happens After a Dispute

### If Dispute is Upheld
1. Original resolution is reversed
2. New resolution is published
3. Payouts are recalculated
4. Funds are redistributed within 24 hours

### If Dispute is Denied
1. Original resolution stands
2. Detailed explanation provided
3. No changes to payouts
4. You may appeal within 24 hours

## Appeal Process

If your dispute is denied, you may appeal once:

1. Click "Appeal Decision" within 24 hours
2. Provide additional evidence not previously submitted
3. A senior resolution officer reviews
4. Final decision issued within 48 hours
5. No further appeals allowed

## Dispute Statistics

MANSHUR maintains high resolution accuracy:

| Metric | Value |
|--------|-------|
| Markets resolved | 10,000+ |
| Dispute rate | < 0.5% |
| Disputes upheld | ~15% of disputes |
| Average resolution time | 48 hours |

## Prevention Tips

Avoid disputes by:

1. **Reading market descriptions carefully** before trading
2. **Understanding resolution sources** and their limitations
3. **Checking edge case handling** in market rules
4. **Monitoring markets** as resolution approaches
5. **Asking questions** before trading if unclear

## Contact Support

For urgent resolution issues:
- Email: support@manshur.com
- In-app: Help → Contact Support
- Response time: Within 4 hours for resolution issues

## Key Takeaways

1. **Disputes must be filed within 24 hours** of resolution
2. **Evidence is required** for all disputes
3. **Most resolutions are correct**  - disputes are rare
4. **Appeals are available** if dispute is denied
5. **Read market rules carefully** to avoid disputes
    `,
  },

  "categories": {
    slug: "categories",
    title: "Market categories",
    category: "Markets & Resolution",
    categorySlug: "markets",
    description: "Explore the different types of prediction markets",
    lastUpdated: "2025-12-01",
    relatedArticles: ["market-creation", "what-are-prediction-markets"],
    content: `
## Market Categories

MANSHUR offers prediction markets across seven categories. Each has unique characteristics and resolution sources.

## Economics

**What's Traded:**
- GDP growth and economic indicators
- Interest rate decisions
- Inflation data
- Employment statistics
- Currency movements

**Popular Markets:**
- "Will UAE GDP exceed 5% growth in 2026?"
- "Will the Fed cut rates in January 2026?"
- "Will US unemployment stay below 4%?"

**Resolution Sources:**
- Federal Reserve statements
- Bureau of Labor Statistics
- UAE Federal Statistics Centre
- Central bank announcements

**Trading Tips:**
- Economic data follows predictable release schedules
- Markets often move before official announcements
- Watch for leading indicators

---

## Politics

**What's Traded:**
- Election outcomes
- Legislation passage
- Policy decisions
- International agreements
- Leadership changes

**Popular Markets:**
- "Who will win the 2028 US Presidential Election?"
- "Will the EU pass new AI regulations in 2026?"
- "Will UAE announce new economic reforms?"

**Resolution Sources:**
- Official election results
- Government announcements
- Legislative records

**Trading Tips:**
- Polls can be unreliable  - markets often outperform
- Watch for primary/preliminary results
- Consider regional differences

---

## Sports

**What's Traded:**
- Championship winners
- Match outcomes
- Player performance
- Transfer rumors
- Award winners

**Popular Markets:**
- "Who will win the Premier League 2025/26?"
- "Will [Player] score in the Champions League Final?"
- "Will [Team] make the playoffs?"

**Resolution Sources:**
- Official league standings
- Match results from governing bodies
- Sports federation records

**Forecasting Tips:**
- Injuries significantly impact probabilities
- Home/away performance matters
- Watch for lineup announcements

---

## Technology

**What's Traded:**
- Product launches
- Company milestones
- AI developments
- Tech IPOs
- Adoption metrics

**Popular Markets:**
- "Will Apple release a foldable iPhone in 2026?"
- "Will GPT-5 launch before July 2025?"
- "Will Tesla deliver 2M vehicles in 2025?"

**Resolution Sources:**
- Company announcements
- SEC filings
- Official product pages
- Press releases

**Trading Tips:**
- Tech rumors are often inaccurate
- Earnings calls provide forward guidance
- Watch developer conferences

---

## Crypto

**What's Traded:**
- Price targets
- ETF approvals
- Network upgrades
- Exchange events
- Regulatory decisions

**Popular Markets:**
- "Will Bitcoin exceed $150K by end of 2025?"
- "Will Ethereum complete [upgrade] in Q1 2026?"
- "Will a new Bitcoin ETF be approved?"

**Resolution Sources:**
- CoinGecko / CoinMarketCap
- Blockchain explorers
- SEC announcements
- Exchange data

**Trading Tips:**
- Crypto is highly volatile  - prices can move fast
- Technical upgrades often face delays
- Regulatory news drives major moves

---

## Entertainment

**What's Traded:**
- Award winners (Oscars, Grammys, etc.)
- Box office records
- Streaming milestones
- TV show outcomes
- Celebrity events

**Popular Markets:**
- "Which film will win Best Picture 2026?"
- "Will [movie] gross $1B worldwide?"
- "Which artist will have the #1 album of 2025?"

**Resolution Sources:**
- Academy of Motion Picture Arts and Sciences
- Box Office Mojo
- Billboard
- Nielsen ratings

**Trading Tips:**
- Awards have voting patterns  - study past winners
- Opening weekend predicts total box office
- Critic reviews correlate with awards

---

## World

**What's Traded:**
- Geopolitical events
- Climate milestones
- Space exploration
- International conflicts
- Global records

**Popular Markets:**
- "Will Ukraine ceasefire occur in 2026?"
- "Will 2025 be the hottest year on record?"
- "Will SpaceX land on Mars by 2030?"

**Resolution Sources:**
- United Nations
- NOAA / climate agencies
- Space agencies (NASA, SpaceX)
- Reuters / AP

**Trading Tips:**
- Geopolitical events are hard to predict
- Climate data has seasonal patterns
- Space timelines often slip

---

## Finding Markets

### Browse by Category
1. Go to Markets page
2. Click category tabs at the top
3. Browse available markets

### Search
Use the search bar to find specific:
- Topics ("Bitcoin", "elections")
- Events ("World Cup", "Fed meeting")
- Dates ("2026", "Q1")

### Filters
Filter markets by:
- **Volume**  - Most actively traded
- **Ending Soon**  - Resolving within 7 days
- **New**  - Recently created
- **Featured**  - Editor's picks

## Key Takeaways

1. **Seven categories** cover diverse topics
2. **Each category has specific resolution sources**
3. **Different categories suit different expertise**
4. **Use filters** to find relevant markets
5. **Start with categories you understand**
    `,
  },

  // ============================================================================
  // TRADING
  // ============================================================================

  "placing-trade": {
    slug: "placing-trade",
    title: "Placing a trade",
    category: "Trading",
    categorySlug: "trading",
    description: "Step-by-step guide to buying and selling shares",
    lastUpdated: "2025-12-01",
    relatedArticles: ["order-types", "order-book", "first-trade"],
    content: `
## Placing a Trade

Trading on MANSHUR is straightforward. This guide covers everything you need to know about buying and selling shares.

## Before You Trade

Make sure you have:
- ✅ Verified account
- ✅ Funds in your balance
- ✅ Researched the market

## Buying Shares

### Step 1: Navigate to Market
1. Go to **Markets**
2. Find and click on your market
3. Click **Trade** button

### Step 2: Select Position
Choose your prediction:
- **YES**  - You think the event will happen
- **NO**  - You think the event won't happen

### Step 3: Enter Amount
Enter either:
- **Number of shares** (e.g., 100 shares)
- **Dollar amount** (e.g., $50)

The form automatically calculates the other value.

### Step 4: Review Order

The order summary shows:

| Field | Description | Example |
|-------|-------------|---------|
| Position | YES or NO | YES |
| Shares | Number of contracts | 100 |
| Price | Cost per share | 58¢ |
| Total Cost | Amount you'll pay | $58.00 |
| Potential Payout | If you win | $100.00 |
| Potential Profit | Your return | $42.00 (72%) |

### Step 5: Confirm Trade
1. Review all details
2. Click **Buy [YES/NO]**
3. Confirmation appears with transaction details

## Selling Shares

You can sell your position anytime before resolution.

### Step 1: Go to Portfolio
Navigate to **Portfolio** to see your positions.

### Step 2: Select Position
Click on the market you want to sell.

### Step 3: Click Sell
Click the **Sell** button on your position.

### Step 4: Enter Amount
Choose how many shares to sell:
- **Sell All**  - Close entire position
- **Partial**  - Sell specific number

### Step 5: Review and Confirm
1. Check the current price and proceeds
2. Click **Confirm Sell**
3. Funds appear in your balance

## Order Types

### Market Order (Default)
Executes immediately at the current best price.
- ✅ Guaranteed execution
- ❌ Price may slip on large orders

### Limit Order
Executes only at your specified price or better.
- ✅ Price control
- ❌ May not execute if price doesn't reach your limit

See [Order types explained](/help/trading/order-types) for details.

## Understanding Costs

### What You Pay
\`\`\`
Cost = Shares × Price per Share
\`\`\`

**Example:**
- 100 shares × 58¢ = $58.00

### Trading Fees
MANSHUR charges **zero trading fees**.
- No commission
- No platform fee
- What you see is what you get

## Position Management

### Viewing Your Positions
Go to **Portfolio** to see:
- All open positions
- Average cost basis
- Current market value
- Unrealized P/L

### Position Details

| Column | Meaning |
|--------|---------|
| Market | The prediction market |
| Position | YES or NO |
| Shares | How many you own |
| Avg Price | What you paid on average |
| Current | Today's market price |
| P/L | Profit or loss |
| Value | Current position value |

### Taking Profits
If the price moves in your favor:
1. Go to Portfolio
2. Click on the position
3. Sell at current price
4. Lock in your profit

### Cutting Losses
If you want to exit a losing position:
1. Go to Portfolio
2. Click on the position
3. Sell at current price
4. Accept the loss

## Trading Tips

### Size Your Positions
- Don't put more than 10-20% of your balance in one trade
- Larger positions in high-conviction forecasts
- Smaller positions for speculative predictions

### Check Liquidity
- Look at volume and order book depth
- Thin markets have wider spreads
- Large orders move prices more in thin markets

### Time Your Trades
- Prices often volatile near news events
- Resolution date approaching = less time for price moves
- Early trading captures more potential upside

### Set Alerts
- Get notified when prices hit your target
- Monitor markets you're interested in
- Don't miss trading opportunities

## Common Questions

**Can I cancel a trade?**
Executed trades cannot be cancelled. You can sell your position, but not undo the original trade.

**What's the minimum trade?**
The minimum is 1 share or $1, whichever is greater.

**What's the maximum trade?**
Maximum depends on liquidity. Very large orders may need to be split.

**When do trades settle?**
Trades settle instantly. Shares appear in your portfolio immediately.

## Key Takeaways

1. **Select YES or NO** based on your prediction
2. **Enter shares or dollar amount**  - the form calculates the rest
3. **Review order summary** before confirming
4. **Sell anytime** from your portfolio
5. **Zero trading fees** on MANSHUR

Ready to learn more? See [Order types explained](/help/trading/order-types).
    `,
  },

  "order-types": {
    slug: "order-types",
    title: "Order types explained",
    category: "Trading",
    categorySlug: "trading",
    description: "Understanding market orders vs limit orders",
    lastUpdated: "2025-12-01",
    relatedArticles: ["placing-trade", "order-book", "selling-position"],
    content: `
## Order Types Explained

MANSHUR offers two order types: **Market Orders** and **Limit Orders**. Understanding when to use each can improve your trading results.

## Market Orders

A market order executes **immediately** at the best available price.

### When to Use
- You want to trade **right now**
- Speed is more important than price
- The market is liquid (tight spread)

### How It Works
1. You submit a market order to buy 100 YES shares
2. The order matches against the best available sellers
3. Trade executes instantly at current market price

### Pros
✅ Guaranteed execution
✅ Simple and fast
✅ Best for small orders

### Cons
❌ No price control
❌ May experience slippage on large orders
❌ Can be expensive in thin markets

### Example

**Order Book (Sellers):**
- 50 shares @ 59¢
- 100 shares @ 60¢
- 200 shares @ 61¢

**Your Order:** Buy 100 shares at market

**Execution:**
- 50 shares filled @ 59¢ = $29.50
- 50 shares filled @ 60¢ = $30.00
- **Total:** $59.50 (average: 59.5¢/share)

---

## Limit Orders

A limit order executes only at your **specified price or better**.

### When to Use
- You want a **specific price**
- You're willing to wait for the price
- You're trading larger amounts

### How It Works
1. You submit a limit order to buy 100 YES shares at 55¢
2. The order is placed in the order book
3. It only fills if sellers offer 55¢ or less

### Pros
✅ Price control  - never pay more than your limit
✅ No slippage
✅ Can get better prices than market orders

### Cons
❌ May not execute if price doesn't reach your limit
❌ Partial fills possible
❌ Requires patience

### Example

**Current Price:** YES at 58¢

**Your Order:** Buy 100 shares at limit 55¢

**Scenario A: Price drops to 55¢**
- Your order fills at 55¢
- You save 3¢ per share vs market order

**Scenario B: Price stays above 55¢**
- Your order doesn't fill
- You miss the trade

---

## Choosing the Right Order Type

| Situation | Recommended | Why |
|-----------|-------------|-----|
| Need to trade now | Market | Guaranteed fill |
| Have a target price | Limit | Price control |
| Small order (<$100) | Market | Minimal slippage |
| Large order (>$500) | Limit | Avoid moving the market |
| Liquid market | Either | Both work well |
| Thin market | Limit | Avoid bad fills |

## Advanced: Time-in-Force

Limit orders can have different time-in-force settings:

### Good Till Cancelled (GTC)
Order stays active until filled or you cancel it.
- Stays in order book indefinitely
- Good for patient traders

### Day Order
Order expires at end of trading day (midnight UTC).
- Auto-cancels if not filled
- Good for specific trading sessions

### Fill or Kill (FOK)
Order must fill completely immediately, or cancels entirely.
- All or nothing
- Good for specific trade sizes

### Immediate or Cancel (IOC)
Fills what's available immediately, cancels the rest.
- Partial fills allowed
- Good for taking available liquidity

## Order Status

Track your orders in **Portfolio → Orders**:

| Status | Meaning |
|--------|---------|
| **Open** | Order active, waiting to fill |
| **Partially Filled** | Some shares filled, remainder open |
| **Filled** | Order completely executed |
| **Cancelled** | Order cancelled by you |
| **Expired** | Order time-in-force expired |

## Cancelling Orders

To cancel an open order:
1. Go to **Portfolio → Orders**
2. Find the open order
3. Click **Cancel**
4. Confirm cancellation

Cancelled orders have no cost  - you only pay when orders fill.

## Price Improvement

Sometimes you get a better price than expected:

**Your limit order:** Buy at 58¢
**Available seller:** Selling at 56¢
**You pay:** 56¢ (2¢ better than your limit!)

MANSHUR always fills at the best available price, even if better than your limit.

## Tips for Better Execution

### For Market Orders
- Check the order book before submitting
- Trade during high-volume periods
- Use for small, time-sensitive trades

### For Limit Orders
- Set realistic limits based on recent prices
- Be patient  - good prices take time
- Adjust limits if market moves away from you

### General
- Start with market orders until comfortable
- Use limit orders as you gain experience
- Monitor order book depth before trading

## Key Takeaways

1. **Market orders** execute immediately at current price
2. **Limit orders** execute only at your price or better
3. **Market orders** guarantee fills but not price
4. **Limit orders** guarantee price but not fills
5. **Large orders** benefit from limit orders
6. **Small orders** can use market orders safely
    `,
  },

  "order-book": {
    slug: "order-book",
    title: "Reading the order book",
    category: "Trading",
    categorySlug: "trading",
    description: "How to interpret the order book for better trades",
    lastUpdated: "2025-12-01",
    relatedArticles: ["order-types", "market-prices", "placing-trade"],
    content: `
## Reading the Order Book

The order book shows all open buy and sell orders for a market. Understanding it helps you make better trading decisions.

## What Is an Order Book?

The order book is a real-time list of:
- **Bids**  - Buy orders (what buyers will pay)
- **Asks**  - Sell orders (what sellers want)

It shows supply and demand at different price levels.

## Order Book Layout

| Bids (Buyers) | Price | Asks (Sellers) |
|---------------|-------|----------------|
| | 62¢ | 50 shares |
| | 61¢ | 150 shares |
| | 60¢ | 100 shares |
| | 59¢ | 75 shares |
| 80 shares | 58¢ | |
| 120 shares | 57¢ | |
| 200 shares | 56¢ | |
| 150 shares | 55¢ | |

### Reading This Order Book:
- **Best Ask:** 59¢ (cheapest price to buy)
- **Best Bid:** 58¢ (highest price to sell)
- **Spread:** 1¢ (59¢ - 58¢)
- **Midpoint:** 58.5¢ (fair price estimate)

## Key Concepts

### Bid Price
The highest price buyers are willing to pay.
- If you sell, you get the best bid price
- Higher bids = more demand

### Ask Price
The lowest price sellers are willing to accept.
- If you buy, you pay the best ask price
- Lower asks = more supply

### Spread
The difference between best ask and best bid.
\`\`\`
Spread = Best Ask - Best Bid
\`\`\`

| Spread | Market Quality |
|--------|---------------|
| 1-2¢ | Very liquid, tight spread |
| 3-5¢ | Normal, moderate spread |
| 5-10¢ | Less liquid, wide spread |
| 10¢+ | Illiquid, be careful |

### Depth
The total shares available at each price level.
- More depth = easier to trade large amounts
- Less depth = prices move more easily

## Interpreting the Order Book

### Strong Buying Interest
Large bids stacked near current price:

| Bids | Price |
|------|-------|
| 500 shares | 58¢ |
| 300 shares | 57¢ |
| 200 shares | 56¢ |

**Signal:** Buyers are eager  - price may rise

### Strong Selling Interest
Large asks stacked near current price:

| Price | Asks |
|-------|------|
| 59¢ | 400 shares |
| 60¢ | 350 shares |
| 61¢ | 250 shares |

**Signal:** Sellers are eager  - price may fall

### Balanced Book
Similar depth on both sides:

| Bids | Price | Asks |
|------|-------|------|
| | 60¢ | 150 shares |
| 150 shares | 59¢ | |

**Signal:** Market is balanced  - no clear direction

### Thin Book
Little depth on both sides:

| Bids | Price | Asks |
|------|-------|------|
| | 62¢ | 20 shares |
| 15 shares | 58¢ | |

**Signal:** Illiquid market  - prices can move fast

## Using the Order Book for Trading

### Finding Good Entry Points
Look for:
- Large bids below current price (support)
- Gaps in the ask side (potential for quick moves)
- Accumulation patterns (steady buying)

### Avoiding Bad Fills
Check depth before market orders:
- Thin asks = your order moves price up
- Thin bids = your sell moves price down
- Use limit orders in thin markets

### Spotting Manipulation
Watch for:
- Large orders that disappear (spoofing)
- Walls that keep moving
- Sudden depth changes

## Order Book vs Price Chart

| Tool | Shows | Best For |
|------|-------|----------|
| Order Book | Current supply/demand | Entry/exit timing |
| Price Chart | Historical prices | Trend analysis |

Use both together for complete market analysis.

## Live Order Book Features

MANSHUR's order book includes:

### Real-Time Updates
- Orders appear/disappear instantly
- Price changes reflected immediately
- Volume updates live

### Depth Chart
Visual representation showing:
- Cumulative bids (green)
- Cumulative asks (red)
- Relative buying/selling pressure

### Recent Trades
List of executed trades:
- Price
- Size
- Time
- Direction (buy/sell)

## Practical Examples

### Example 1: Buying 100 Shares

**Order Book:**
| Asks |
|------|
| 50 @ 60¢ |
| 100 @ 59¢ |

**Market order to buy 100:**
- 100 shares @ 59¢ = $59.00 ✓

**Limit order at 58¢:**
- Wait for price to drop, or no fill

### Example 2: Large Order

**Order Book:**
| Asks |
|------|
| 50 @ 59¢ |
| 50 @ 60¢ |
| 100 @ 61¢ |

**Market order to buy 200:**
- 50 @ 59¢ = $29.50
- 50 @ 60¢ = $30.00
- 100 @ 61¢ = $61.00
- **Total: $120.50** (avg: 60.25¢)

Better approach: Limit order at 60¢, be patient

## Key Takeaways

1. **Order book shows supply and demand** at each price
2. **Spread indicates liquidity**  - tighter is better
3. **Depth shows market strength**  - more is better
4. **Large orders move prices** in thin order books
5. **Use limit orders** when order book is thin
6. **Watch for patterns** that indicate direction
    `,
  },

  "selling-position": {
    slug: "selling-position",
    title: "Selling your position",
    category: "Trading",
    categorySlug: "trading",
    description: "How to close positions and take profits",
    lastUpdated: "2025-12-01",
    relatedArticles: ["placing-trade", "order-types", "fees"],
    content: `
## Selling Your Position

You don't have to wait for a market to resolve. You can sell your shares anytime to lock in profits or cut losses.

## Why Sell Early?

### Lock in Profits
If the price moved in your favor:
- Original purchase: 100 YES @ 40¢ = $40
- Current price: 70¢
- If you sell: 100 × 70¢ = $70
- Profit: $30 (75% return)

Why wait for resolution when you can take profits now?

### Cut Losses
If you're losing and want to limit damage:
- Original purchase: 100 YES @ 60¢ = $60
- Current price: 40¢
- If you sell: 100 × 40¢ = $40
- Loss: $20 (better than potentially losing $60)

### Changed Mind
New information may change your view:
- Initial thesis no longer valid
- Better opportunity elsewhere
- Risk/reward no longer attractive

## How to Sell

### Step 1: Go to Portfolio
Navigate to **Portfolio** to see all your positions.

### Step 2: Find Your Position
Locate the market you want to sell. You'll see:
- Position (YES/NO)
- Shares owned
- Average cost
- Current price
- P/L

### Step 3: Click Sell
Click the **Sell** button on your position.

### Step 4: Choose Amount
Select how much to sell:

| Option | When to Use |
|--------|-------------|
| **Sell All** | Close entire position |
| **Custom Amount** | Partial sale |

### Step 5: Review Order

The sell preview shows:
- Shares to sell
- Current price
- Total proceeds
- Realized P/L

### Step 6: Confirm
Click **Confirm Sell** to execute.

Funds appear in your balance immediately.

## Selling Strategies

### Take Profits
Sell when you've hit your target return:

| Entry | Target | Action |
|-------|--------|--------|
| 40¢ | 60¢ | Sell when price hits 60¢ |
| 40¢ | $1.00 | Hold until resolution |

### Stop Loss
Set a mental (or actual) stop loss:
- Entry: 50¢
- Stop loss: 35¢
- If price drops to 35¢, sell to limit losses

### Scale Out
Sell portions at different prices:
- Sell 1/3 at 60¢ (take some profit)
- Sell 1/3 at 75¢ (take more profit)
- Hold 1/3 for resolution (maximum upside)

### Trailing Stop
As price rises, raise your stop loss:
- Entry: 40¢
- Price rises to 60¢ → Stop at 50¢
- Price rises to 80¢ → Stop at 70¢

## Calculating Your P/L

### Realized P/L (when you sell)
\`\`\`
Profit = (Sell Price - Buy Price) × Shares
\`\`\`

**Example:**
- Bought: 100 @ 45¢ = $45
- Sold: 100 @ 72¢ = $72
- Profit: $72 - $45 = **$27** (60% return)

### Unrealized P/L (while holding)
\`\`\`
Unrealized P/L = (Current Price - Avg Cost) × Shares
\`\`\`

This is your paper gain/loss before selling.

## Partial Sales

You can sell part of your position:

**Position:** 500 YES @ 50¢ average

**Partial Sale:** Sell 200 @ 70¢
- Proceeds: 200 × 70¢ = $140
- Remaining: 300 shares @ 50¢ average

**Result:**
- Locked in $40 profit on 200 shares
- Still hold 300 shares for more upside

## Sell Order Types

### Market Sell
Sell immediately at best bid price.
- ✅ Instant execution
- ❌ May get worse price in thin markets

### Limit Sell
Sell only at your price or better.
- ✅ Price guarantee
- ❌ May not fill if price doesn't reach limit

## When NOT to Sell

Consider holding if:
- Your original thesis is still valid
- The price drop is temporary noise
- Resolution is imminent and you're confident
- You'd just buy back at similar prices

## Tax Considerations

Selling creates a taxable event:
- Profits may be subject to capital gains tax
- Keep records of all trades
- Consult a tax professional for your jurisdiction

MANSHUR provides transaction history for tax reporting.

## Common Questions

**Is there a fee to sell?**
No. MANSHUR charges zero trading fees, including sells.

**How fast do I get my money?**
Instantly. Proceeds appear in your balance immediately.

**Can I sell at resolution?**
No. Trading closes before resolution. You must sell while the market is open.

**What if no one wants to buy?**
Market makers usually provide liquidity. In thin markets, you may get a worse price.

## Key Takeaways

1. **You can sell anytime** before resolution
2. **Lock in profits** when price moves in your favor
3. **Cut losses** to limit downside
4. **Partial sales** let you take profits while keeping upside
5. **Zero fees** on sells
6. **Proceeds are instant**
    `,
  },

  "fees": {
    slug: "fees",
    title: "Understanding fees",
    category: "Trading",
    categorySlug: "trading",
    description: "Complete breakdown of MANSHUR's fee structure",
    lastUpdated: "2025-12-01",
    relatedArticles: ["placing-trade", "deposit-funds", "withdrawal-methods"],
    content: `
## Understanding Fees

MANSHUR is committed to transparent, competitive pricing. Here's a complete breakdown of all fees.

## Trading Fees

### Buy/Sell Orders
**Fee: $0 (Zero)**

MANSHUR charges no commission on trades:
- No fee to buy shares
- No fee to sell shares
- No platform fee
- No hidden costs

**What you see is what you get.**

### How We Make Money
Instead of charging trading fees, MANSHUR earns from:
- Spread on market making
- Interest on customer deposits
- Premium features (coming soon)

## Deposit Fees

| Method | Fee | Processing Time |
|--------|-----|-----------------|
| Credit/Debit Card | 2.5% | Instant |
| Bank Transfer (ACH) | Free | 1-3 business days |
| Wire Transfer | Free | 1-2 business days |
| USDC (Crypto) | Free | ~10 minutes |
| USDT (Crypto) | Free | ~10 minutes |

**Card fee example:**
- Deposit: $100
- Fee (2.5%): $2.50
- Credited to account: $97.50

**Tip:** Use bank transfer or crypto to avoid fees.

## Withdrawal Fees

| Method | Fee | Processing Time |
|--------|-----|-----------------|
| Bank Transfer (ACH) | Free | 2-3 business days |
| Wire Transfer | $25 | 1-2 business days |
| USDC (Crypto) | Network fee only | ~10 minutes |
| USDT (Crypto) | Network fee only | ~10 minutes |

**Network fees** are paid to the blockchain, not MANSHUR:
- Ethereum: ~$2-10 depending on congestion
- Polygon: ~$0.01
- Arbitrum: ~$0.10

## Currency Conversion

If you deposit/withdraw in a different currency:

| Conversion | Fee |
|------------|-----|
| USD ↔ AED | 0.5% |
| USD ↔ EUR | 0.5% |
| USD ↔ GBP | 0.5% |

MANSHUR uses mid-market exchange rates.

## Account Fees

| Fee Type | Amount |
|----------|--------|
| Account opening | Free |
| Account maintenance | Free |
| Inactivity fee | None |
| Account closure | Free |

**No hidden account fees.**

## Resolution Fees

| Event | Fee |
|-------|-----|
| Market resolution | Free |
| Payout processing | Free |
| Winning share redemption | Free |

When you win, you receive the full $1.00 per share.

## Fee Comparison

| Platform | Trading Fee | Deposit Fee | Withdrawal Fee |
|----------|-------------|-------------|----------------|
| **MANSHUR** | 0% | 0-2.5% | 0-$25 |
| Polymarket | 0% | Varies | Varies |
| Kalshi | 0% | 0% | $0-25 |
| Traditional Bookmakers | 5-10% | Varies | Varies |

## Fee-Free Tips

### Minimize Deposit Fees
- Use bank transfer instead of card
- Use crypto (USDC/USDT) for zero fees
- Deposit larger amounts less frequently

### Minimize Withdrawal Fees
- Use ACH bank transfer (free)
- Batch withdrawals to reduce frequency
- Use Polygon/Arbitrum for crypto withdrawals

### Maximize Value
- Zero trading fees means more profit for you
- No minimum holding period
- No penalty for frequent trading

## Fee Schedule Changes

MANSHUR may update fees with 30 days notice:
- Notifications sent via email
- Updated fee schedule posted
- Existing orders not affected

Current fee schedule effective since: December 1, 2025

## Questions About Fees

**Are there any hidden fees?**
No. All fees are disclosed on this page and during transactions.

**Do fees apply to demo trading?**
No. Demo trading is completely free.

**Is there a fee for cancelled orders?**
No. You only pay when orders execute.

**Are there fees for limit orders?**
No. All order types are free.

## Key Takeaways

1. **Zero trading fees**  - buy and sell for free
2. **Deposit fees**  - 0% for bank/crypto, 2.5% for cards
3. **Withdrawal fees**  - free for ACH, $25 for wire
4. **No account fees**  - no maintenance, no inactivity
5. **No hidden costs**  - complete transparency
6. **Use bank/crypto** to minimize fees
    `,
  },
};

// Helper function to get article by slug
export function getArticle(slug: string): HelpArticle | undefined {
  return helpArticles[slug];
}

// Helper function to get all articles in a category
export function getArticlesByCategory(categorySlug: string): HelpArticle[] {
  return Object.values(helpArticles).filter(
    (article) => article.categorySlug === categorySlug
  );
}

// Helper function to get category info
export function getCategory(categorySlug: string): HelpCategory | undefined {
  return helpCategories.find((cat) => cat.id === categorySlug);
}
