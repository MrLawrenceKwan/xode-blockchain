---
title: Exchanges
sidebar_position: 2
description: Where to buy, sell, and trade XON tokens
---

# Exchanges

XON, the native token of Xode Blockchain, is available for trading on multiple centralized and decentralized exchanges. This page lists all supported platforms and provides guidance on safe trading practices.

## Centralized Exchanges (CEX)

### LBank

![LBank Logo](https://example.com/lbank-logo.svg)

**Trading Pairs**: XON/USDT, XON/BTC

**Website**: [https://www.lbank.com/](https://www.lbank.com/)

**Features**:
- High liquidity
- Spot trading with low fees
- Mobile app available (iOS/Android)
- KYC required for fiat withdrawals

**How to Buy**:
1. Create an LBank account and complete KYC
2. Deposit USDT or BTC
3. Navigate to XON/USDT trading pair
4. Place a market or limit order
5. Withdraw XON to your personal wallet (recommended)

:::tip Withdrawal to Xode Wallet
Always withdraw XON to a wallet you control (Nova, Talisman, etc.) rather than leaving funds on the exchange for security.
:::

### BitMart

**Trading Pairs**: XON/USDT

**Website**: [https://www.bitmart.com/](https://www.bitmart.com/)

**Features**:
- User-friendly interface
- Lower trading volumes than LBank (higher slippage for large orders)
- Supports multiple deposit methods
- Periodic trading competitions with XON prizes

**How to Buy**:
1. Sign up for BitMart account
2. Complete identity verification (KYC)
3. Deposit USDT via bank transfer, card, or crypto
4. Search for XON and select XON/USDT pair
5. Execute trade and withdraw to personal wallet

:::warning Liquidity Considerations
BitMart has lower XON liquidity than LBank. For orders >$5,000, consider splitting across multiple exchanges or using limit orders to minimize slippage.
:::

## CoinMarketCap Listing

XON is officially listed on **CoinMarketCap**, the leading cryptocurrency data aggregator.

**Listing Page**: [https://coinmarketcap.com/currencies/xode-blockchain/](https://coinmarketcap.com/currencies/xode-blockchain/)

**Information Available**:
- Real-time price and market cap
- 24-hour trading volume
- Circulating supply and total supply
- Historical price charts
- Exchange rankings
- Social media links and community stats

:::info Price Tracking
Add XON to your CoinMarketCap watchlist to receive price alerts and portfolio tracking.
:::

## Decentralized Exchanges (DEX)

### Raydium (Solana)

**Trading Pair**: XON/SOL (wrapped XON via bridge)

**Website**: [https://raydium.io/](https://raydium.io/)

**Features**:
- No KYC required
- Self-custody (connect wallet directly)
- Lower fees than CEX
- Liquidity pools for passive earning

**How to Trade**:
1. Connect Solana wallet (Phantom, Solflare)
2. Ensure you have SOL for gas fees
3. Bridge XON from Xode to Solana (via Wormhole or native bridge)
4. Swap SOL ↔ XON on Raydium AMM

:::warning Bridge Fees
Cross-chain bridges charge fees (~0.1-0.3%). Only use DEX if you need immediate liquidity or prefer self-custody.
:::

### Hydration (Polkadot)

**Trading Pair**: XON/DOT

**Website**: [https://hydration.net/](https://hydration.net/)

**Features**:
- Native Polkadot integration (no bridging needed)
- Omnipool design for efficient swaps
- Yield farming opportunities
- Fully decentralized

**How to Trade**:
1. Connect Polkadot wallet (Talisman, Nova, PolkadotJS)
2. Ensure you have DOT for transaction fees
3. Use XCM to transfer XON from Xode Parachain to Hydration
4. Swap in the Omnipool with minimal slippage

:::tip Best for Large Trades
Hydration's Omnipool offers better slippage resistance for orders >$10,000 compared to traditional AMMs.
:::

## Buying XON: Step-by-Step Guide

### For Beginners (via CEX)

**Step 1: Get USDT**

- Buy USDT on a major exchange (Coinbase, Binance) using fiat
- Or buy directly on LBank/BitMart with credit card

**Step 2: Send USDT to XON Exchange**

- Log into LBank or BitMart
- Generate a USDT deposit address (TRC-20 or ERC-20)
- Send USDT from your wallet to this address
- Wait for confirmations (~5-30 minutes)

**Step 3: Buy XON**

- Navigate to XON/USDT market
- Enter amount to buy
- Place market order (instant) or limit order (wait for price)
- Confirm transaction

**Step 4: Secure Your XON**

- Withdraw to personal wallet (not exchange)
- Recommended wallets: [Xterium](https://xterium.app/), [Nova](https://novawallet.io/), [Talisman](https://talisman.xyz/)

### For Advanced Users (via DEX)

**Option A: Polkadot Native**

1. Buy DOT on any exchange
2. Withdraw DOT to Polkadot wallet
3. Use XCM to transfer DOT to Hydration
4. Swap DOT → XON in Omnipool
5. Transfer XON back to Xode Parachain for staking/governance

**Option B: Solana Bridge**

1. Buy SOL on Solana DEX
2. Use Wormhole bridge to wrap XON from Polkadot → Solana
3. Swap on Raydium
4. Bridge back to Xode if needed

## Selling XON

Reverse the process:

- **CEX**: Send XON to LBank/BitMart, sell for USDT, withdraw to bank
- **DEX**: Swap XON → DOT/SOL on Hydration/Raydium, cash out on major exchange

## Trading Fees Comparison

| Exchange | Maker Fee | Taker Fee | Withdrawal Fee | KYC Required |
|----------|-----------|-----------|----------------|--------------|
| LBank | 0.10% | 0.10% | 5 XON | ✅ Yes |
| BitMart | 0.15% | 0.25% | 10 XON | ✅ Yes |
| Raydium | 0.25% | 0.25% | SOL gas (~$0.001) | ❌ No |
| Hydration | 0.20% | 0.20% | DOT gas (~$0.01) | ❌ No |

:::tip Fee Optimization
For large trades (>$10,000), CEX maker fees (limit orders) are cheapest. For smaller amounts or privacy, use DEX.
:::

## Security Best Practices

### ✅ Do

- Enable 2FA (two-factor authentication) on CEX accounts
- Withdraw to personal wallet immediately after purchase
- Verify withdrawal addresses before sending
- Use hardware wallets (Ledger, Trezor) for large holdings
- Check exchange URLs to avoid phishing sites

### ❌ Don't

- Leave large amounts on exchanges (risk of hacks)
- Share API keys or private keys with anyone
- Use public WiFi for trading (risk of MITM attacks)
- Click on suspicious links in social media DMs
- Panic sell during market volatility

:::danger Phishing Warning
Always type exchange URLs manually. Bookmark official sites. Xode team will **never** ask for your private keys or seed phrases.
:::

## Upcoming Exchange Listings

Xode is in discussions with additional exchanges:

- **Gate.io**: Negotiations ongoing
- **KuCoin**: Application submitted
- **Kraken**: Requires higher market cap threshold

Follow [@XodeNet on Twitter](https://x.com/XodeNet) for listing announcements.

## Price Discovery and Market Makers

XON price is determined by:

- **Supply and Demand**: Trading volume across all exchanges
- **Market Makers**: Xode Foundation partners with professional market makers to ensure liquidity
- **Arbitrage**: Traders balance prices across CEX and DEX

| Metric | Current (Example) |
|--------|-------------------|
| Market Cap | $15M |
| 24h Volume | $500K |
| Circulating Supply | 342M XON |
| Total Supply | 1.2B XON |

:::info Live Data
For real-time prices, visit [CoinMarketCap](https://coinmarketcap.com/currencies/xode-blockchain/) or connect your wallet to check balances.
:::

## Tax Implications

Cryptocurrency trading may be taxable in your jurisdiction:

- **Capital Gains**: Selling XON for profit
- **Income**: Earning XON via staking or liquidity provision
- **Record Keeping**: Maintain transaction history for tax reporting

Consult a tax professional familiar with crypto regulations in your country. Exchanges like LBank provide CSV exports for tax software.

## Support

Need help buying or trading XON?

- **Exchange Support**: Contact LBank/BitMart customer service
- **Community Help**: [Discord](https://discord.gg/V6DETUY7Cy) #trading channel
- **FAQs**: [Xode Website](https://xode.net) support section

Happy trading, and welcome to the Xode ecosystem! 🚀
