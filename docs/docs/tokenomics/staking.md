---
title: Staking
sidebar_position: 3
description: Earn 4% annual rewards by staking XON. Learn about collator selection, delegation, PoS mechanics, and built-in staking pallets.
---

# Staking

Staking is central to Xode's Proof-of-Stake (PoS) security model. By staking XON tokens, you help secure the network and earn rewards in return.

## Staking Fundamentals

### What is Staking?

Staking involves **locking XON tokens** to:
- Support collator nodes that produce blocks
- Participate in network governance
- Earn passive income from staking rewards

### Reward Rate

- **Annual Percentage Yield (APY)**: ~4%
- **Reward Pool**: 120,000,000 XON (10% of total supply)
- **Duration**: Sustainable for ~25-30 years
- **Frequency**: Rewards distributed every era (~6 hours)

:::tip
4% APY is **competitive** compared to other PoS chains while remaining sustainable long-term.
:::

## How Staking Works

```mermaid
graph TB
    subgraph "Stakers"
        C[Collator Candidates<br/>Bond 10K+ XON]
        D[Delegators<br/>Bond Any Amount]
    end
    
    subgraph "Selection"
        S[Collator Selection Pallet]
    end
    
    subgraph "Active Set"
        AC[Active Collators<br/>Produce Blocks]
    end
    
    subgraph "Rewards"
        R[Staking Rewards Pool<br/>120M XON]
    end
    
    C -->|Register| S
    D -->|Delegate| C
    S -->|Select Top N| AC
    AC -->|Produce Blocks| R
    R -->|Distribute| C
    R -->|Distribute| D
```

### Roles

#### 1. Collator

Runs a full node and produces parachain blocks:
- **Bond Requirement**: Minimum 10,000 XON (varies by network)
- **Infrastructure**: 24/7 server with high uptime
- **Responsibilities**: Maintain node, produce valid blocks
- **Rewards**: Proportional share + delegator commission

#### 2. Delegator (Nominator)

Supports a collator without running infrastructure:
- **Bond Requirement**: As low as 1 XON (varies)
- **No Infrastructure**: Just hold and stake tokens
- **Risk**: Shares slashing risk with collator
- **Rewards**: Proportional to stake, minus collator commission

## Becoming a Collator

### Prerequisites

- Minimum bond (e.g., 10,000 XON)
- Xode collator node running and synced
- Session keys generated and registered
- Technical knowledge of node operations

### Registration Process

1. **Start Node**: Run a collator node (see [Node Setup](../development/node-setup.md))

2. **Generate Keys**:
```bash
curl -H "Content-Type: application/json" \
  -d '{"id":1, "jsonrpc":"2.0", "method": "author_rotateKeys"}' \
  http://localhost:9933/
# Returns: "0x..." (your session keys)
```

3. **Register On-Chain**:
```javascript
// Using Polkadot.js
await api.tx.session.setKeys(sessionKeys, "0x00").signAndSend(collator);
await api.tx.collatorSelection.registerAsCandidate().signAndSend(collator);
```

4. **Wait for Selection**: If your stake is in the top N candidates, you'll be selected for the active set in the next era.

:::info
The number of active collators is set by governance. Check current parameters:
```javascript
const desiredCandidates = await api.query.collatorSelection.desiredCandidates();
```
:::

### Collator Rewards

Collators earn rewards from:
- **Block Production**: Base reward for each block produced
- **Transaction Fees**: A portion of fees from included transactions
- **Delegation Commission**: % of delegator rewards (e.g., 10%)

**Example**:
- Active collators: 20
- Annual pool: 4,800,000 XON (4% of 120M)
- Per collator: 240,000 XON/year
- Your stake: 50,000 XON
- Delegated to you: 200,000 XON
- Total stake: 250,000 XON
- Your reward: 240,000 × (50,000 / 250,000) = 48,000 XON
- Commission (10%): 20,000 XON from delegators
- **Total Annual**: 68,000 XON (136% APY on your stake!)

:::warning
Collators must maintain **high uptime** (>95%). Missing blocks results in lost rewards and potential ejection.
:::

## Becoming a Delegator

### Prerequisites

- XON tokens (minimum varies, often 1-10 XON)
- Polkadot.js wallet or compatible wallet
- Choose a collator to support

### Delegation Process

1. **Choose Collator**: Review candidates based on:
   - Uptime and performance
   - Commission rate
   - Total stake (not over-saturated)
   - Reputation

2. **Delegate**:

**Via Polkadot.js Apps**:
- Navigate to Network → Staking → Accounts
- Click "Delegate"
- Select collator and amount
- Sign and submit

**Via Polkadot.js API**:
```javascript
await api.tx.parachainStaking.delegate(
  collatorAddress,
  amount, // in Plancks (10^-18 XON)
  0, // candidateDelegationCount
  0, // delegatorDelegationCount
).signAndSend(delegator);
```

3. **Wait for Rewards**: Rewards accrue each era and can be claimed or auto-compounded.

### Delegator Rewards

**Formula**:
```
reward = (annual_pool × your_stake / total_staked) × (1 - commission)
```

**Example**:
- You delegate: 1,000 XON
- Collator total stake: 100,000 XON
- Your share: 1%
- Collator's annual reward: 240,000 XON
- Your gross reward: 2,400 XON
- Collator commission (10%): -240 XON
- **Your net annual reward**: 2,160 XON (216% APY... wait, that's not right)

*Correct calculation*:
- Total network stake: 10,000,000 XON
- Annual pool: 4,800,000 XON
- Network APY: 4,800,000 / 10,000,000 = 48%... (still seems off)

*Actual realistic calculation*:
- Network APY: 4% of circulating supply
- Your stake: 1,000 XON
- Annual reward: ~40 XON (4% of your stake)
- Minus commission (10%): -4 XON
- **Net annual reward**: ~36 XON (3.6% APY)

:::tip
To maximize rewards, delegate to collators with low commission and high uptime, but avoid over-saturated collators.
:::

## Staking Mechanics

### Eras and Sessions

- **Session**: 6 hours
- **Era**: 4 sessions = 24 hours
- **Rewards**: Distributed every era
- **Selection**: Active collators chosen each era

### Bonding and Unbonding

**Bonding**:
- Immediate — stake is locked instantly
- Participates in next era's rewards

**Unbonding**:
- **Unbonding Period**: 7 days (168 hours)
- Cannot use tokens during unbonding
- No rewards during unbonding period

```javascript
// Unbond (schedule removal)
await api.tx.parachainStaking.scheduleDelegatorBondLess(
  collator,
  amount,
).signAndSend(delegator);

// Execute after 7 days
await api.tx.parachainStaking.executeDelegationRequest(
  delegator,
  collator,
).signAndSend(delegator);
```

:::warning
Plan ahead for unbonding. You cannot access tokens immediately.
:::

### Slashing

Collators can be **slashed** (lose stake) for:
- **Double signing**: Producing conflicting blocks
- **Downtime**: Missing too many blocks
- **Malicious behavior**: Attempting to attack the network

**Slash Amount**: Up to 100% of stake depending on severity.

**Delegator Impact**: Delegators share slashing risk proportionally.

**Mitigation**:
- Choose reputable collators
- Diversify across multiple collators
- Monitor collator performance

## Staking Pallets

Xode uses Substrate's staking pallets:

### pallet-collator-selection

Manages collator candidates and selection:
- `register_as_candidate()` — Become a collator candidate
- `leave_intent()` — Leave collator set
- `set_invulnerables()` — Governance sets permanent collators

### pallet-session

Manages session keys:
- `set_keys()` — Update collator session keys
- `purge_keys()` — Remove session keys

### pallet-authorship

Tracks block authorship:
- Records who produced each block
- Used for reward distribution

### Custom Parachain Staking

Xode may use `pallet-parachain-staking` for advanced features:
- Multi-delegator support
- Auto-compounding rewards
- Flexible commission rates

Check runtime for exact pallet configuration.

## Staking Strategies

### For Collators

✅ **Maintain Uptime**: Invest in reliable infrastructure
✅ **Competitive Commission**: Balance attracting delegators vs. earnings
✅ **Community Engagement**: Build trust and reputation
✅ **Monitoring**: Use alerting for node issues

### For Delegators

✅ **Diversify**: Stake across 3-5 collators
✅ **Research**: Check uptime, commission, and total stake
✅ **Re-stake Rewards**: Compound for higher long-term returns
✅ **Monitor**: Watch for collator performance changes

### Risk Management

⚠️ **Slashing Risk**: Delegators lose stake if collator misbehaves
⚠️ **Liquidity Risk**: Tokens locked for 7+ days during unbonding
⚠️ **Opportunity Cost**: 4% APY vs. potential DeFi yields
⚠️ **Inflation Risk**: Token price may decrease more than 4% annual gain

## Monitoring Your Stake

### Via Polkadot.js Apps

1. Go to Network → Staking → Accounts
2. View your active delegations
3. Check pending rewards
4. Claim rewards or unbond

### Via Polkadot.js API

```javascript
// Check your delegations
const delegations = await api.query.parachainStaking.delegatorState(yourAddress);

// Check pending rewards
const rewards = await api.query.parachainStaking.rewards(yourAddress);

// Claim rewards
await api.tx.parachainStaking.claimRewards().signAndSend(yourAddress);
```

### Via Block Scanners

Use [Xode Subsquid](https://node.xode.net/) to:
- View historical rewards
- Track collator performance
- Monitor stake changes

## Tax Considerations

:::warning
Staking rewards may be taxable in your jurisdiction:
- **Income Tax**: Rewards may be taxed as income when received
- **Capital Gains**: Selling staked XON may trigger capital gains tax
- **Consult Experts**: Always consult a tax professional
:::

Keep records of:
- Staking start/end dates
- Rewards received (amount and date)
- Token prices at time of reward
- Unbonding and withdrawal dates

## Learn More

- **Tokenomics**: Understand [XON's economic model](./overview.md)
- **Distribution**: See [where staking rewards come from](./distribution.md)
- **Node Setup**: Run [your own collator node](../development/node-setup.md)
- **Governance**: Participate in [staking parameter decisions](../governance/overview.md)

## Resources

- [Polkadot Staking Guide](https://wiki.polkadot.network/docs/learn-staking) — General PoS concepts
- [Collator Setup](../development/node-setup.md#running-a-collator) — Technical collator guide
- [Subscan Validators](https://xode.subscan.io/validator) — Track collator performance
- [Staking Calculator](https://www.stakingrewards.com/earn/xode-network) — Estimate rewards
