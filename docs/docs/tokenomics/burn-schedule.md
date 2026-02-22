---
title: Burn Schedule
sidebar_position: 4
description: Learn about Xode's 10% annual burn of locked coins over 8 years, governance adjustability, and deflationary impact on XON supply.
---

# Burn Schedule

Xode implements a **deflationary burn mechanism** that permanently removes XON tokens from circulation, creating scarcity and long-term value appreciation potential.

## Burn Overview

### Key Parameters

- **Annual Burn Rate**: 10% of locked tokens
- **Duration**: 8 years
- **Source**: XON Lockup pool (70% of total supply)
- **Starting Supply**: 857,000,000 XON locked
- **Total Burned**: ~488,100,000 XON (estimated)
- **Final Locked Supply**: ~369,000,000 XON

:::info
The burn is **governance-controlled** and can be adjusted based on market conditions, ecosystem needs, and community votes.
:::

## Burn Mechanics

### How It Works

1. **Lock Pool**: 857M XON is locked in the Xode Foundation DAO treasury
2. **Annual Calculation**: Each year, 10% of the current locked amount is burned
3. **Burn Transaction**: Tokens are sent to a burn address (unrecoverable)
4. **Supply Update**: Total supply decreases permanently
5. **Compounding Effect**: Each year burns less than the previous year (diminishing)

### Burn Address

```
0x0000000000000000000000000000000000000000
```

All burned tokens are sent to this address, which has no private key — tokens sent here are **permanently destroyed**.

## Year-by-Year Breakdown

| Year | Starting Locked | Burn Amount | Ending Locked | Cumulative Burned | Remaining Total Supply | Supply Reduction |
|------|----------------|-------------|---------------|-------------------|------------------------|------------------|
| **0** | 857,000,000 | 0 | 857,000,000 | 0 | 1,200,000,000 | 0% |
| **1** | 857,000,000 | 85,700,000 | 771,300,000 | 85,700,000 | 1,114,300,000 | 7.14% |
| **2** | 771,300,000 | 77,130,000 | 694,170,000 | 162,830,000 | 1,037,170,000 | 13.57% |
| **3** | 694,170,000 | 69,417,000 | 624,753,000 | 232,247,000 | 967,753,000 | 19.35% |
| **4** | 624,753,000 | 62,475,300 | 562,277,700 | 294,722,300 | 905,277,700 | 24.56% |
| **5** | 562,277,700 | 56,227,770 | 506,049,930 | 350,950,070 | 849,049,930 | 29.25% |
| **6** | 506,049,930 | 50,604,993 | 455,444,937 | 401,555,063 | 798,444,937 | 33.46% |
| **7** | 455,444,937 | 45,544,494 | 409,900,443 | 447,099,557 | 752,900,443 | 37.26% |
| **8** | 409,900,443 | 40,990,044 | 368,910,399 | 488,089,601 | 711,910,399 | 40.67% |

:::tip
After 8 years, **40.67% of the total XON supply** will have been permanently burned. This creates significant deflationary pressure.
:::

## Visualizing the Burn

### Diminishing Burns

```mermaid
graph TB
    subgraph "Year 1"
        Y1[857M XON] -->|Burn 85.7M| Y1B[771.3M]
    end
    
    subgraph "Year 2"
        Y1B -->|Burn 77.1M| Y2B[694.2M]
    end
    
    subgraph "Year 3"
        Y2B -->|Burn 69.4M| Y3B[624.8M]
    end
    
    subgraph "Year 8"
        Y7[409.9M] -->|Burn 41M| Y8B[368.9M]
    end
    
    Y3B -.->|Years 4-7| Y7
```

### Supply Reduction Over Time

- **Year 1**: 7.14% of total supply burned
- **Year 2**: 6.43% additional (13.57% cumulative)
- **Year 3**: 5.78% additional (19.35% cumulative)
- **Year 8**: 3.42% additional (40.67% cumulative)

Each year, the burn amount **decreases** but cumulative impact **compounds**.

## Economic Impact

### Supply and Demand

Burning reduces supply while demand drivers include:
- **Network Usage**: More transactions = more utility
- **Staking**: Locking tokens for rewards
- **DeFi**: Liquidity pools and collateral
- **Cross-Chain**: XCM integration increasing reach

**Result**: Reduced supply + stable/growing demand = price appreciation pressure.

### Comparison to Other Deflationary Models

| Project | Burn Mechanism | Annual Rate |
|---------|----------------|-------------|
| **Xode (XON)** | Scheduled lockup burn | 10% of locked (7.14% of total Y1) |
| **Ethereum (ETH)** | EIP-1559 fee burn | ~0.5-2% variable |
| **Binance Coin (BNB)** | Quarterly burn | ~Variable, decreasing |
| **Bitcoin (BTC)** | Halving issuance | ~50% every 4 years (issuance, not burn) |

Xode's model is **predictable** and **substantial** compared to most burn mechanisms.

## Governance Control

### Adjustment Authority

The burn schedule can be modified by:
- **Treasury Council**: Propose burn rate changes
- **Token Holders**: Vote on proposals (future OpenGov)
- **Technical Committee**: Emergency burn halt (if needed)

### Why Adjustability?

Flexibility allows the ecosystem to respond to:
- **Bear Markets**: Reduce burns to preserve treasury
- **Bull Markets**: Increase burns to capitalize on momentum
- **Ecosystem Needs**: Balance scarcity vs. development funding
- **Competitive Landscape**: React to other chains' tokenomics

:::warning
Any burn schedule change requires **on-chain governance** — no single entity can unilaterally modify the burn rate.
:::

### Proposing a Change

```javascript
// Example: Propose reducing burn rate to 5%
await api.tx.treasury.proposeSpend(
  0, // No spending, just runtime upgrade
  beneficiary,
).signAndSend(proposer);

// Runtime upgrade would include new burn rate parameter
await api.tx.system.setCode(newRuntimeWasm).signAndSend(techCommittee);
```

## Fee Burning (Additional Burn)

Beyond the scheduled lockup burn, Xode also burns transaction fees:

### Fee Burn Mechanism

- **80% of Fees**: Burned immediately
- **20% of Fees**: Sent to treasury

**Example**:
- Transaction fee: 0.01 XON
- Burned: 0.008 XON
- Treasury: 0.002 XON

This creates **continuous deflationary pressure** independent of the 8-year schedule.

### Annual Fee Burn Estimate

Assumptions:
- 100,000 transactions/day
- Average fee: 0.005 XON
- Daily burn: 400 XON (100K × 0.005 × 80%)
- **Annual burn: 146,000 XON**

As network usage grows, fee burn accelerates:

| Daily Transactions | Annual Fee Burn |
|--------------------|-----------------|
| 100,000 | 146,000 XON |
| 500,000 | 730,000 XON |
| 1,000,000 | 1,460,000 XON |
| 5,000,000 | 7,300,000 XON |

:::tip
High network usage means **more deflationary pressure** beyond the scheduled burns.
:::

## Total Deflationary Impact

Combining both burn mechanisms:

### Year 1 Example

- **Scheduled Burn**: 85,700,000 XON
- **Fee Burn** (estimated): 146,000 XON
- **Total Burned**: 85,846,000 XON (7.15% of supply)

### Long-Term Projection (8 Years)

- **Scheduled Burns**: 488,089,601 XON
- **Fee Burns** (estimated): 1,168,000 XON (assuming growth)
- **Total Burned**: ~489,257,601 XON (40.77% of original supply)

**Final Supply**: ~710,742,399 XON (59.23% of original)

## Monitoring Burns

### On-Chain Tracking

View burn transactions:
```javascript
// Check burn address balance (should be 0, tokens destroyed)
const burnBalance = await api.query.system.account('0x0000...');

// Check total issuance (decreases with burns)
const totalIssuance = await api.query.balances.totalIssuance();
```

### Block Scanners

Use [Subsquid](https://node.xode.net/) to:
- Track burn transactions
- View historical burn data
- Monitor total supply changes

### Annual Burn Reports

The Xode Foundation publishes:
- **Burn Confirmation**: On-chain proof of burn
- **Tokenomics Update**: Supply and distribution stats
- **Governance Proposals**: Any burn rate adjustments

## Risks and Considerations

### Over-Burning Risk

**Scenario**: Too much burned too fast could:
- Limit treasury funds for development
- Reduce governance participation (less to vote with)
- Create excessive scarcity (illiquidity)

**Mitigation**: Governance can slow or pause burns.

### Under-Burning Risk

**Scenario**: Insufficient burn could:
- Fail to create deflationary pressure
- Not differentiate Xode from inflationary chains

**Mitigation**: Community can propose increased burns.

### Market Perception

Aggressive burns can be:
- ✅ **Bullish**: Signals confidence, creates FOMO
- ❌ **Bearish**: Signals desperation, artificial scarcity

Xode's **scheduled, transparent** approach aims for the former.

## Comparison to Inflationary Models

### Traditional PoS Inflation

Many PoS chains have unlimited supply and continuous inflation:

| Chain | Annual Inflation | Mitigation |
|-------|------------------|------------|
| Polkadot | ~10% | Staking rewards |
| Ethereum | ~0.5% | Fee burn |
| Cosmos | ~7-20% | Staking rewards |
| **Xode** | **-7% (Year 1)** | **Deflationary burn** |

### Xode's Advantage

- **Fixed Supply**: 1.2B cap (now ~711M after burns)
- **Deflationary**: Net reduction in supply
- **Sustainable Staking**: 4% APY from fixed pool
- **Fee Burn**: Additional deflationary pressure

## Future Burn Proposals

Potential governance proposals:

1. **Accelerated Burn**: Increase to 15% annual during bull markets
2. **Halting Burn**: Pause burns to preserve treasury during bear markets
3. **Dynamic Burn**: Tie burn rate to network usage (more activity = more burn)
4. **NFT Burns**: Burn XON to mint special NFTs (additional utility)

All require community consensus via governance.

## Learn More

- **Distribution**: See [where locked coins come from](./distribution.md)
- **Governance**: Understand [how to propose burn changes](../governance/overview.md)
- **Staking**: Learn [how staking interacts with supply](./staking.md)
- **Treasury**: Explore [treasury funding vs. burns](../governance/treasury.md)

## Resources

- [Burn Address Explorer](https://xode.subscan.io/account/0x0000000000000000000000000000000000000000) — Track burns
- [Total Supply Tracker](https://node.xode.net/) — Monitor circulating supply
- [Governance Forum](https://forum.xode.net/) — Discuss burn proposals
- [CoinMarketCap](https://coinmarketcap.com/currencies/xode-network/) — Track market cap impact
