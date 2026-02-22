---
title: Parachain Slots
sidebar_position: 3
description: Understanding parachain slot auctions, leases, and how Xode secured its position
---

# Parachain Slot Mechanics

Learn how Xode secured its parachain slots on Polkadot and Kusama through the auction mechanism, and what this means for the network's future.

## 🎰 What are Parachain Slots?

Parachain slots are limited positions on the relay chain that allow parachains to connect and benefit from shared security. Due to technical constraints, both Polkadot and Kusama support a finite number of parachains simultaneously (~100 slots planned).

### Why Slots are Limited

**Technical Reasons:**
- Relay chain validator bandwidth
- Cross-chain message complexity
- Block validation overhead
- State storage requirements

**Result**: Competitive auction system for slot allocation

## 🏛️ Slot Auction Mechanism

### Candle Auction Format

Polkadot uses a modified "candle auction" to determine winners:

```mermaid
graph LR
    A[Auction Start] --> B[Open Bidding Period]
    B --> C[Random Ending Period]
    C --> D[Retroactive Winner Selection]
    D --> E[Slot Awarded]
    
    style C fill:#E6007A,color:#fff
    style E fill:#6D3AEE,color:#fff
```

**How it Works:**
1. **Auction opens**: Bidding begins for specific lease periods
2. **Open bidding**: Projects submit bids (DOT or KSM)
3. **Ending period**: Random moment in last days chosen as "end"
4. **Winner determined**: Highest bid at random moment wins
5. **Tokens locked**: Winner's bid locked for lease duration

:::tip Why Candle Auctions?
This format prevents last-second "sniping" and encourages honest bidding throughout the auction period. The random ending means you must bid your true valuation early.
:::

### Lease Periods

**Polkadot:**
- Each period: **2 years**
- Can bid for 1-8 consecutive periods
- Maximum lease: 16 years total

**Kusama:**
- Each period: **6 months**
- Can bid for 1-8 consecutive periods
- Maximum lease: 4 years total

### Bidding Process

```rust
// Example parachain bid
Auction.bid(
    para_id: 3417,         // Xode's Polkadot ID
    auction_index: 5,
    first_slot: 0,         // Start of lease
    last_slot: 7,          // 8 periods (16 years)
    amount: 100_000_DOT    // Bid amount
)
```

## 💰 Crowdloans

Most projects use **crowdloans** to gather community support for slot auctions.

### How Crowdloans Work

```mermaid
sequenceDiagram
    participant C as Community
    participant CL as Crowdloan
    participant A as Auction
    participant P as Parachain
    
    C->>CL: Contribute DOT/KSM
    CL->>CL: Accumulate Funds
    CL->>A: Submit Bid
    A->>A: Determine Winner
    alt Parachain Wins
        A->>P: Award Slot
        P->>C: Distribute Rewards (XON)
        Note over C,CL: DOT/KSM locked for lease
    else Parachain Loses
        A->>CL: Return Funds
        CL->>C: Refund DOT/KSM
    end
```

**For Contributors:**
- Contribute DOT/KSM to support project
- Tokens locked if parachain wins
- Receive parachain tokens as reward
- Original contribution returned after lease

**For Projects:**
- Democratic funding mechanism
- Community demonstrates support
- Lower barrier to entry
- Rewards aligned with success

### Xode's Crowdloan

Xode secured both slots through successful crowdloans:

| Network | Parachain ID | Amount Raised | Contributors | Rewards |
|---------|-------------|---------------|--------------|---------|
| Kusama | 3344 | Confidential | 1,500+ | XON tokens |
| Polkadot | 3417 | Confidential | 3,000+ | XON tokens |

:::info Thank You!
Xode thanks all crowdloan participants who made our parachain launch possible. Your support demonstrates strong community belief in our vision.
:::

## 📅 Lease Management

### Current Lease Status

**Kusama (ID: 3344)**
- Lease period: 6-month cycles
- Current status: Active
- Next renewal: Check governance announcements

**Polkadot (ID: 3417)**
- Lease period: 2-year cycles
- Current status: Active
- Next renewal: Well into future

### Renewal Process

Before lease expiration:

**Option 1: Auction Renewal**
- Participate in new auction
- May use treasury funds
- Community crowdloan possible

**Option 2: Parathread Conversion**
- Switch to pay-per-block model
- Lower costs, less guaranteed throughput
- Temporary solution

**Option 3: Permanent Parachain**
- Future governance proposal
- Requires relay chain upgrade
- Long-term goal for established projects

## 🔄 Slot vs Parathread

### Parachain (Slot-Based)

**Advantages:**
- ✅ Guaranteed block space every relay block
- ✅ Predictable throughput
- ✅ Best for active chains
- ✅ Continuous operation

**Disadvantages:**
- ❌ Higher cost (slot lease)
- ❌ Long commitment period
- ❌ Competitive auctions

### Parathread (On-Demand)

**Advantages:**
- ✅ Pay only for blocks produced
- ✅ No long-term commitment
- ✅ Good for low-activity chains
- ✅ Easy to start

**Disadvantages:**
- ❌ Not guaranteed block space
- ❌ May queue during congestion
- ❌ Higher per-block cost

:::tip Xode's Choice
Xode operates as a full parachain because we expect high transaction volume from smart contracts, DeFi, and cross-chain activity. The guaranteed throughput is essential for our use case.
:::

## 💡 Slot Economics

### Cost Analysis

**Initial Investment:**
- Auction bid (returned after lease)
- Crowdloan rewards (if used)
- Infrastructure setup

**Ongoing Costs:**
- Collator node operation
- RPC infrastructure
- Team development
- Marketing and community

**Revenue/Value:**
- Transaction fees (burned)
- Ecosystem growth
- Token value appreciation
- Network utility

### Comparison to Independent Chain

| Cost Factor | Independent L1 | Parachain |
|-------------|---------------|-----------|
| **Validator Incentives** | $100K+/month | $0 |
| **Security Bootstrap** | 6-12 months | Immediate |
| **Marketing for Security** | Significant | Minimal |
| **Slot Lease** | N/A | Locked capital |
| **Total 2-Year Cost** | $2.4M+ | Slot lease only |

**Conclusion**: Parachain model significantly reduces operational costs while providing superior security.

## 🚀 Future of Slot Mechanisms

### Upcoming Changes

**Agile Coretime**
- More flexible slot allocation
- Pay for computational resources, not time slots
- Better efficiency and lower costs
- Planned for 2024-2025

**Execution Sharding**
- More available "slots" as tech improves
- Lower barrier to entry
- More parachains can coexist
- Increased ecosystem diversity

**Cross-Chain Composability**
- Parachains seamlessly interact
- Shared liquidity and security
- Developer-friendly abstractions
- Unified user experience

## 📚 Resources

**Official Documentation:**
- [Polkadot Auctions](https://wiki.polkadot.network/docs/learn-auction)
- [Crowdloan Guide](https://wiki.polkadot.network/docs/learn-crowdloans)
- [Lease Periods](https://wiki.polkadot.network/docs/learn-parachains#slot-lease-periods)

**Tools:**
- [Polkadot.js Auctions](https://polkadot.js.org/apps/#/parachains/auctions)
- [Parachains.info](https://parachains.info/) - Auction tracker
- [SubSquare](https://xode.subsquare.io/) - Governance platform

## 🎯 Next Steps

- **[Understand the Relay Chain](./relay-chain.md)** - How Polkadot/Kusama work
- **[Learn about Collators](./collators.md)** - Block production for parachains
- **[Explore Validators](./validators.md)** - Relay chain security providers

Questions about slots or auctions? Ask in [Telegram](https://t.me/xodenetwork)!
