---
title: Tokenomics Overview
sidebar_position: 1
description: Learn about the XON token, its 1.2 billion total supply, and utility across transaction fees, staking, smart contracts, and governance.
---

# Tokenomics Overview

The **XON token** is the native cryptocurrency of the Xode parachain, serving as the fundamental unit of value for all network operations, governance, and economic activities.

## XON Token Fundamentals

### Total Supply

- **Maximum Supply**: 1,200,000,000 XON (1.2 billion)
- **Initial Circulating**: ~30% (360M XON)
- **Token Standard**: Native Substrate token (not ERC-20)
- **Smallest Unit**: 1 Planck = 10⁻¹⁸ XON

:::info
XON has a **fixed supply**. No additional tokens will ever be minted beyond the 1.2 billion cap. However, the burn schedule reduces supply over time.
:::

### Token Utility

XON powers the Xode ecosystem in multiple ways:

#### 1. Transaction Fees

All on-chain actions require XON:
- **Transfers**: Send XON or other assets
- **Smart Contract Execution**: Gas fees for ink! contracts
- **Governance Actions**: Voting, proposals, treasury operations
- **XCM Messages**: Cross-chain transfers and communication

#### 2. Staking

Secure the network and earn rewards:
- **Collator Staking**: Collators bond XON to produce blocks
- **Delegator Staking**: Token holders stake to support collators
- **Annual Rewards**: 4% inflation rate (from staking rewards pool)
- **Slashing**: Malicious collators lose staked XON

Learn more: [Staking Guide](./staking.md)

#### 3. Smart Contract Deployment

Deploy and interact with contracts:
- **Deployment Costs**: One-time fee to upload contract code
- **Storage Rent**: Ongoing cost for on-chain storage
- **Execution Gas**: Per-call computation fees

#### 4. Governance Participation

Shape the future of Xode:
- **Voting Power**: XON holders vote on proposals
- **Treasury Proposals**: Request funding from on-chain treasury
- **Council Elections**: Vote for Treasury and Technical Committee members
- **Referenda**: Participate in community governance

#### 5. Collateral and DeFi

Use XON in decentralized finance:
- **Liquidity Provision**: Pool XON in AMM DEXs
- **Lending**: Borrow against XON collateral
- **Yield Farming**: Stake XON in DeFi protocols
- **Cross-Chain DeFi**: Use XON on other parachains via XCM

## Economic Model

### Fee Burning

A portion of transaction fees is burned:
- **Burn Rate**: 80% of fees (20% to treasury)
- **Deflationary Pressure**: Reduces circulating supply over time
- **Aligns Incentives**: Higher usage = more burn = scarcity

### Treasury Accumulation

20% of fees go to the on-chain treasury:
- **Funding Development**: Grant programs for builders
- **Marketing**: Ecosystem growth initiatives
- **Infrastructure**: RPC nodes, indexers, tooling
- **Governance-Controlled**: Council approves spending

### Staking Rewards Pool

10% of total supply (120M XON) allocated for staking:
- **4% Annual Rate**: Sustainable long-term rewards
- **Duration**: ~25 years at current rate
- **Adjustment**: Governance can modify reward rate

:::tip
The combination of fee burning and capped supply creates a **deflationary** economic model over the long term.
:::

## Value Drivers

### Network Usage

More activity = more value:
- **Transaction Volume**: Higher usage means higher fee burn
- **Smart Contract Adoption**: DeFi and dApps drive demand
- **Cross-Chain Integration**: XCM transfers increase utility

### Scarcity

Limited supply mechanisms:
- **Fixed Cap**: No infinite inflation
- **Burn Schedule**: 10% annual burn of locked coins (8 years)
- **Fee Burning**: Continuous deflationary pressure

### Staking Demand

Security drives scarcity:
- **Collator Requirements**: High bond locks up supply
- **Staking Participation**: More stakers = less liquid supply
- **Rewards**: Attractive 4% yield incentivizes holding

### Ecosystem Growth

Network effects compound value:
- **Developer Adoption**: More dApps = more users
- **DeFi Integrations**: Listings on DEXs increase liquidity
- **Partnerships**: Institutional adoption drives demand

## Token Distribution Summary

| Allocation | Amount (XON) | Percentage | Purpose |
|------------|--------------|------------|---------|
| **XON Lockup** | 857,000,000 | 70% | Managed by Xode Foundation DAO |
| **Staking Rewards** | 120,000,000 | 10% | 4% annual rewards |
| **Private Sale** | 61,000,000 | 5% | Early investors |
| **Exchange Liquidity** | 61,000,000 | 5% | DEX/CEX listings |
| **Team & Development** | 24,000,000 | 2% | Core team allocation |
| **Marketing** | 24,000,000 | 2% | Brand and awareness |
| **Partnerships** | 24,000,000 | 2% | Strategic alliances |
| **Reserve** | 24,000,000 | 2% | Emergency fund |
| **Founders** | 24,000,000 | 2% | Founding team |
| **TOTAL** | **1,200,000,000** | **100%** | Fixed supply |

See [Distribution Details](./distribution.md) for vesting schedules and lock-up terms.

## Comparative Analysis

### vs. Ethereum

| Feature | Ethereum (ETH) | Xode (XON) |
|---------|----------------|------------|
| **Supply** | Unlimited (with burn) | Fixed 1.2B cap |
| **Inflation** | ~0.5% (post-merge) | 4% (staking only) |
| **Burn** | EIP-1559 base fee | 80% of all fees |
| **Staking Yield** | ~4% | ~4% |
| **Finality** | ~15 minutes | ~12 seconds |

### vs. Polkadot

| Feature | Polkadot (DOT) | Xode (XON) |
|---------|----------------|------------|
| **Role** | Relay chain | Parachain |
| **Inflation** | ~10% annual | 4% annual |
| **Staking** | Validators | Collators |
| **Governance** | OpenGov | Treasury Council + TC |
| **Supply** | Unlimited | Fixed 1.2B |

## Economic Security

### Attack Cost

To attack Xode, an adversary would need:
- **51% Collator Stake**: Hundreds of millions of XON
- **Relay Chain Attack**: Billions in DOT/KSM (impractical)
- **Slashing Risk**: Lose all staked tokens if caught

### Parachain Security Model

Xode inherits security from Polkadot/Kusama:
- **Shared Security**: Billions in validator stake
- **Economic Finality**: Attacks cost more than potential gains
- **No Bootstrapping**: Don't need to build validator set from scratch

## Future Economics

### OpenGov Migration

Planned governance upgrade:
- **Decentralize Control**: Reduce reliance on councils
- **Conviction Voting**: Lock tokens longer for more voting power
- **Delegated Voting**: Vote via trusted delegates

### EVM Fee Market

When EVM support launches:
- **Dual Gas Markets**: Wasm and EVM gas pricing
- **MEV Opportunities**: Potential MEV (Maximal Extractable Value)
- **Fee Optimization**: Competitive fee markets

### Cross-Chain Utility

Expanding XON usage:
- **Other Parachains**: Use XON on DEXs, lending platforms
- **Bridged Ecosystems**: XON on Ethereum, BSC via bridges
- **Stablecoins**: XON collateral for stablecoin minting

## Learn More

- **Distribution**: See [detailed allocation breakdown](./distribution.md)
- **Staking**: Learn [how to stake XON](./staking.md)
- **Burn Schedule**: Understand [the 8-year burn plan](./burn-schedule.md)
- **Governance**: Participate in [Xode governance](../governance/overview.md)

## Token Resources

- **CoinMarketCap**: [XON Listing](https://coinmarketcap.com/currencies/xode-network/) — Price, charts, market cap
- **Exchanges**: [Where to buy XON](../ecosystem/exchanges.md)
- **Block Scanner**: [node.xode.net](https://node.xode.net/) — View on-chain stats
- **GitHub**: [Xode Tokenomics](https://github.com/Xode-DAO/xode-blockchain) — Code and audits
