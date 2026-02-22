---
title: Relay Chain Integration
sidebar_position: 4
description: How Xode integrates with Polkadot and Kusama relay chains for security and interoperability
---

# Relay Chain Integration

The relay chain is the heart of the Polkadot and Kusama ecosystems, providing shared security, consensus, and cross-chain communication for all connected parachains including Xode.

## 🎯 What is the Relay Chain?

The relay chain is the central blockchain that coordinates the entire network of parachains. It does **not** execute smart contracts or application logic—instead, it focuses exclusively on:

- **Security**: Validating parachain state transitions
- **Consensus**: Coordinating block production and finality
- **Interoperability**: Routing cross-chain messages (XCM)
- **Governance**: Managing network upgrades and parameters

### Polkadot vs Kusama Relay Chains

| Feature | Polkadot | Kusama |
|---------|----------|--------|
| **Purpose** | Production network | Canary network |
| **Speed** | Stable, measured | Fast-paced innovation |
| **Governance** | Conservative voting | Rapid iteration |
| **Economic Value** | Higher (DOT) | Lower (KSM) |
| **Parachains** | ~100 slots | ~100 slots |
| **Validators** | ~300 | ~1000 |

## 🔗 How Xode Connects

```mermaid
graph TB
    subgraph "Polkadot Ecosystem"
        PDot[Polkadot Relay Chain]
        XP[Xode Parachain 3417]
        PDot -->|Validates| XP
        XP -->|Submits Blocks| PDot
    end
    
    subgraph "Kusama Ecosystem"
        KSM[Kusama Relay Chain]
        XK[Xode Parachain 3344]
        KSM -->|Validates| XK
        XK -->|Submits Blocks| KSM
    end
    
    style XP fill:#E6007A,color:#fff
    style XK fill:#E6007A,color:#fff
```

Xode maintains two separate parachain deployments, each connected to its respective relay chain.

## 🛡️ Shared Security Model

### How Validation Works

1. **Xode collators** produce block candidates with state transition proofs
2. **Relay chain** randomly assigns validators to verify Xode blocks
3. **Validators** re-execute all transactions and verify state changes
4. **Multiple attestations** from assigned validators confirm validity
5. **Relay block** includes Xode's block hash as proof of inclusion
6. **GRANDPA finality** makes blocks irreversible (~60 seconds)

**Key Benefit**: Xode inherits the full economic security of the relay chain ($10B+ staked) without maintaining its own validator set.

### Validator Assignment

```mermaid
graph LR
    A[Relay Validators] -->|Random Assignment| B[Group 1 - Xode]
    A -->|Random Assignment| C[Group 2 - Other Para]
    A -->|Random Assignment| D[Group 3 - Other Para]
    
    B -->|Rotates Every Era| A
    
    style B fill:#E6007A,color:#fff
```

**Rotation Schedule:**
- Validators assigned in groups
- Rotate every era (~24 hours)
- Prevents collusion
- Ensures unbiased validation

## 🔄 Block Inclusion Process

### Step-by-Step Flow

**1. Collation**
- Xode collator creates block candidate
- Includes all transactions and state changes
- Generates Proof of Validity (PoV)

**2. PoV Submission**
- PoV sent to assigned validators
- Contains witness data for verification
- Erasure-coded for data availability

**3. Validation**
- Validators re-execute state transition
- Check against collator's state root
- Multiple validators verify independently

**4. Attestation**
- Valid blocks receive attestations
- Signed by validator's key
- Multiple signatures required

**5. Availability**
- Block data distributed to all validators
- Erasure coding ensures retrievability
- Prevents data withholding

**6. Inclusion**
- Attested blocks included in relay chain
- State root committed
- Cross-chain messages processed

**7. Finality**
- GRANDPA finality gadget activates
- Irreversible after ~60 seconds
- All parachains finalize together

## 📊 Performance Characteristics

### Timing

| Event | Duration |
|-------|----------|
| **Block production** | ~12 seconds |
| **Parachain inclusion** | 1 relay block (~6 sec) |
| **Finality** | ~60 seconds |
| **Cross-chain message** | 2-3 relay blocks |

### Throughput

- **Relay block size**: 5 MB
- **PoV size limit**: 5 MB per parachain
- **Parachains per relay block**: ~50
- **Total ecosystem TPS**: 50,000+ (combined)

## 🌐 Cross-Chain Communication

The relay chain routes all cross-chain messages between parachains using HRMP (Horizontal Relay-routed Message Passing).

```mermaid
sequenceDiagram
    participant X as Xode
    participant R as Relay Chain
    participant O as Other Parachain
    
    X->>R: Send XCM Message
    R->>R: Include in Relay Block
    R->>O: Route to Destination
    O->>O: Process Message
    O->>R: Send Response
    R->>X: Deliver Response
```

**Message Types:**
- Asset transfers (tokens, NFTs)
- Remote function calls
- Governance coordination
- Liquidity sharing

See: [Message Passing Guide](./message-passing.md)

## 🔧 Runtime Coordination

### Forkless Upgrades

The relay chain authorizes parachain runtime upgrades:

1. Xode governance approves new runtime
2. Runtime Wasm uploaded to Xode chain
3. `set_code` extrinsic submitted
4. Relay chain validates upgrade
5. Next block uses new runtime
6. All nodes automatically update

**No coordination needed!** Nodes don't even need to restart.

### Relay Chain Upgrades

When the relay chain itself upgrades:
- Parachains may need compatibility updates
- Testing on Kusama first
- Migration guides provided
- Usually backward compatible

## 💰 Economic Model

### Relay Chain Tokens

**DOT (Polkadot)**
- Staking: Validators lock DOT
- Governance: Vote on proposals
- Bonding: Parachain slot leases
- Treasury: Community fund

**KSM (Kusama)**
- Same utilities as DOT
- Lower economic value
- Higher experimental tolerance

### Xode's Relationship

- **Slot lease**: Locked DOT/KSM for parachain slot
- **No gas fees**: Don't pay relay chain for validation
- **Independent token**: XON for Xode economy
- **Cross-chain swaps**: Bridge XON ↔ DOT/KSM

## 🎯 Governance Integration

### Relay Chain Governance

Major decisions affecting all parachains:
- Runtime upgrades
- Validator set size
- Parachain slot count
- Cross-chain standards

**Xode's Voice:**
- Can propose to relay governance
- Participate in discussions
- Vote with treasury DOT/KSM
- Represent community interests

### Parachain Governance

Xode's independent decisions:
- Runtime upgrades
- Fee structures
- Treasury spending
- Technical parameters

See: [Governance Overview](../governance/overview.md)

## 🔐 Security Guarantees

### What Relay Chain Provides

✅ **Consensus security**: Can't produce invalid blocks  
✅ **Finality**: Irreversible after GRANDPA  
✅ **Data availability**: Block data guaranteed retrievable  
✅ **Censorship resistance**: Validator rotation prevents blocking  

### What Relay Chain Does NOT Provide

❌ **Application logic**: Xode controls its own features  
❌ **Governance**: Xode manages its own proposals  
❌ **Token economics**: XON is independent  
❌ **Smart contract security**: Developers responsible for code  

## 📈 Future Relay Chain Enhancements

### Async Backing

**Coming 2024:**
- 3x throughput increase
- Faster block confirmation
- Better resource utilization
- More efficient validation

### Elastic Scaling

**Planned:**
- Parachains use multiple cores
- Higher TPS for active chains
- Pay for what you need
- Dynamic resource allocation

### XCMP v3

**Future:**
- Direct parachain-to-parachain communication
- No relay chain routing overhead
- 10x cross-chain message capacity
- Lower latency

## 📚 Learn More

**Official Resources:**
- [Polkadot Architecture](https://wiki.polkadot.network/docs/learn-architecture)
- [Relay Chain Specs](https://wiki.polkadot.network/docs/learn-consensus)
- [Validator Guide](https://wiki.polkadot.network/docs/maintain-guides-how-to-validate-polkadot)

**Xode Specific:**
- [Network Architecture](./architecture.md)
- [Parachain Guide](./parachain.md)
- [Validators](./validators.md)

## 🎯 Next Steps

- **[Understand Collators](./collators.md)** - Xode's block producers
- **[Learn about Validators](./validators.md)** - Relay chain security
- **[Explore Message Passing](./message-passing.md)** - Cross-chain communication

Questions? Join our [Telegram](https://t.me/xodenetwork)!
