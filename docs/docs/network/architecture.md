---
title: Network Architecture
sidebar_position: 1
description: Comprehensive overview of Xode blockchain architecture, parachain design, and network topology
---

# Xode Network Architecture

This page provides a comprehensive overview of Xode's blockchain architecture, explaining how our parachain integrates with Polkadot and Kusama relay chains.

## 🏗️ High-Level Architecture

```mermaid
graph TB
    subgraph "Polkadot Ecosystem"
        PR[Polkadot Relay Chain]
        XP[Xode Parachain 3417]
        OP1[Other Parachain]
        OP2[Other Parachain]
    end
    
    subgraph "Kusama Ecosystem"
        KR[Kusama Relay Chain]
        XK[Xode Parachain 3344]
        OK1[Other Parachain]
        OK2[Other Parachain]
    end
    
    subgraph "Xode Infrastructure"
        XP --> COLL1[Collator Nodes]
        XP --> COLL2[Full Nodes]
        XP --> SC[Smart Contracts]
        XP --> AH[Asset Hub]
        
        XK --> KCOLL1[Collator Nodes]
        XK --> KCOLL2[Full Nodes]
    end
    
    PR -.->|Shared Security| XP
    KR -.->|Shared Security| XK
    
    XP <-->|XCM| OP1
    XP <-->|XCM| OP2
    XK <-->|XCM| OK1
    
    Users[Users & DApps] --> COLL1
    Users --> COLL2
    
    style XP fill:#E6007A,color:#fff
    style XK fill:#E6007A,color:#fff
    style PR fill:#6D3AEE,color:#fff
    style KR fill:#000,color:#fff
```

## 🔗 Parachain Architecture

### What is a Parachain?

A **parachain** is a specialized blockchain that runs in parallel to the relay chain, benefiting from its shared security while maintaining independence in functionality and governance.

**Key Characteristics:**
- **Shared Security**: Protected by relay chain validators
- **Customizable**: Own runtime logic and features
- **Interoperable**: Connect with other parachains via XCM
- **Scalable**: Parallel processing across the ecosystem

### Xode's Dual Parachain Strategy

```mermaid
graph LR
    subgraph Development Lifecycle
        A[Development] --> B[Kusama Testing]
        B --> C[Community Feedback]
        C --> D[Polkadot Production]
        D --> E[Stable Release]
    end
    
    B -.->|Parachain 3344| K[Kusama Network]
    D -.->|Parachain 3417| P[Polkadot Network]
    
    style K fill:#000,color:#fff
    style P fill:#6D3AEE,color:#fff
```

**Kusama (Parachain 3344)**
- Fast-paced innovation
- Experimental features
- Lower economic value
- Community testing ground
- Rapid iteration cycles

**Polkadot (Parachain 3417)**
- Production-grade stability
- Battle-tested features
- Higher economic security
- Enterprise applications
- Conservative upgrades

## 🧱 Layer Breakdown

### Layer 0: Relay Chain

**Purpose**: Provides shared security and consensus

**Responsibilities:**
- Validate parachain state transitions
- Coordinate message passing
- Manage parachain slots
- Execute cross-chain logic
- Maintain network security

**Not Responsible For:**
- Parachain business logic
- Smart contract execution
- Application-specific features

### Layer 1: Xode Parachain

**Purpose**: Execute Xode-specific logic and transactions

**Components:**

```mermaid
graph TD
    A[Parachain Runtime] --> B[Core Pallets]
    A --> C[Custom Pallets]
    A --> D[Smart Contracts]
    
    B --> B1[System]
    B --> B2[Balances]
    B --> B3[Assets]
    B --> B4[Staking]
    
    C --> C1[Governance]
    C --> C2[Treasury]
    C --> C3[Identity]
    
    D --> D1[ink! Contracts]
    D --> D2[Pallet Contracts]
    
    style A fill:#E6007A,color:#fff
```

**Runtime Pallets:**
1. **System Pallets**: Core blockchain functionality
2. **Balance Pallet**: XON token transfers
3. **Assets Pallet**: Multi-asset support
4. **Staking Pallet**: PoS consensus rewards
5. **Contracts Pallet**: Smart contract execution
6. **Governance Pallet**: On-chain voting
7. **Treasury Pallet**: Fund management

### Layer 2: Smart Contracts & DApps

**Purpose**: Application layer for developers

**Support:**
- **Current**: ink! (Rust-based Wasm contracts)
- **Planned**: EVM/Solidity compatibility

## 🔄 Block Production Flow

```mermaid
sequenceDiagram
    participant U as User
    participant C as Collator
    participant R as Relay Chain
    participant V as Validator
    
    U->>C: Submit Transaction
    C->>C: Collect Transactions
    C->>C: Build Block
    C->>C: Execute State Transition
    C->>R: Propose Block + PoV
    R->>V: Distribute for Validation
    V->>V: Verify State Transition
    V->>R: Attest Validity
    R->>R: Include in Relay Block
    R-->>C: Confirmation
    C-->>U: Transaction Finalized
```

**Steps Explained:**

1. **Transaction Submission**: Users send transactions to collators
2. **Block Assembly**: Collators collect and order transactions
3. **State Execution**: Collator executes transactions locally
4. **Proof Generation**: Create proof-of-validity (PoV)
5. **Relay Submission**: Send block candidate to relay chain
6. **Validation**: Relay chain validators verify PoV
7. **Attestation**: Validators sign valid blocks
8. **Inclusion**: Block included in relay chain
9. **Finality**: GRANDPA finality (60 seconds)

## 🔐 Security Model

### Shared Security

Unlike independent chains, Xode doesn't need to bootstrap its own validator set.

**Benefits:**
- ✅ Inherit Polkadot/Kusama security (~$10B+ at stake)
- ✅ No need to incentivize validators
- ✅ Protected from 51% attacks
- ✅ Instant security from day one

**How It Works:**
```mermaid
graph TD
    A[Relay Chain Validators] --> B[Randomly Assigned]
    B --> C[Validate Xode Blocks]
    C --> D[Attest to Validity]
    D --> E[Rotate Assignment]
    E --> B
    
    F[Economic Security] --> G[Slashing Risk]
    G --> H[Honest Behavior Incentivized]
```

### Collator Security

Collators don't provide security—they provide **data availability** and **block production**.

**Collator Role:**
- Collect transactions from mempool
- Execute state transitions
- Produce block candidates
- Maintain full node state

**Why This is Safe:**
- Validators re-execute all state transitions
- Malicious collators can't create invalid blocks
- Multiple collators provide redundancy
- Users can run their own collator

## 🌐 Network Topology

### Node Types

| Node Type | Purpose | Requirements |
|-----------|---------|--------------|
| **Collator** | Produce blocks | High bandwidth, >16GB RAM |
| **Full Node** | Sync & serve data | Medium bandwidth, 8GB RAM |
| **Archive Node** | Historical data | High storage, 16GB+ RAM |
| **Light Client** | Mobile/Browser | Low resources |

### Geographic Distribution

```mermaid
graph TD
    subgraph "North America"
        NA1[Collator 1]
        NA2[Full Node 2]
    end
    
    subgraph "Europe"
        EU1[Collator 3]
        EU2[Full Node 4]
        EU3[Full Node 5]
    end
    
    subgraph "Asia"
        AS1[Collator 6]
        AS2[Full Node 7]
    end
    
    NA1 <-->|Gossip| EU1
    EU1 <-->|Gossip| AS1
    AS1 <-->|Gossip| NA1
    
    NA2 -.->|Sync| NA1
    EU2 -.->|Sync| EU1
    EU3 -.->|Sync| EU1
    AS2 -.->|Sync| AS1
```

**Network Properties:**
- **Peer-to-peer**: No central servers
- **Gossip protocol**: Transaction and block propagation
- **DHT**: Peer discovery
- **libp2p**: Network stack

## 🔀 Cross-Chain Communication (XCM)

### XCM Architecture

```mermaid
graph LR
    A[Xode Parachain] -->|XCM Message| B[HRMP Channel]
    B --> C[Relay Chain]
    C --> D[HRMP Channel]
    D --> E[Other Parachain]
    
    E -->|XCM Response| D
    D --> C
    C --> B
    B --> A
    
    style A fill:#E6007A,color:#fff
    style C fill:#6D3AEE,color:#fff
```

**Use Cases:**
- Token transfers between parachains
- Cross-chain smart contract calls
- Shared liquidity pools
- Multi-chain governance
- NFT transfers

**Channels:**
- **HRMP**: Horizontal Relay-routed Message Passing
- **XCMP**: Direct parachain-to-parachain (future)

## 📊 Performance Metrics

### Block Production

| Metric | Value |
|--------|-------|
| **Block Time** | ~12 seconds |
| **Finality Time** | ~60 seconds |
| **Max Block Size** | 5 MB |
| **Max Extrinsic Size** | 3.5 MB |

### Transaction Throughput

| Type | TPS |
|------|-----|
| **Simple Transfers** | ~1,000 |
| **Smart Contract Calls** | ~100-500 |
| **Cross-chain Messages** | ~100 |

:::info Scalability Roadmap
Future improvements include async backing (3x throughput) and XCMP v3 (10x cross-chain capacity).
:::

## 🔧 Runtime Upgrades

### Forkless Upgrades

Xode can upgrade without hard forks:

```mermaid
graph TD
    A[Governance Proposal] --> B[Community Vote]
    B --> C[Approval]
    C --> D[Runtime WASM Upload]
    D --> E[Authorize on Relay Chain]
    E --> F[Automatic Activation]
    F --> G[All Nodes Upgrade]
    
    style A fill:#6D3AEE,color:#fff
    style G fill:#E6007A,color:#fff
```

**Process:**
1. Proposal submitted to governance
2. Community votes
3. If approved, runtime Wasm uploaded
4. Relay chain authorizes upgrade
5. Next block uses new runtime
6. Nodes automatically switch

**Benefits:**
- No coordination required
- No chain splits
- Instant upgrades
- Backward compatibility

## 🎯 Design Principles

### 1. Modularity

Built with Substrate's pallet system:
- Composable components
- Easy to add/remove features
- Shared code across parachains

### 2. Interoperability

Native support for cross-chain operations:
- XCM message format
- Shared asset registry
- Common standards

### 3. Scalability

Designed for growth:
- Parallel processing via parachains
- Off-chain workers for heavy computation
- Light client support for mobile

### 4. Security

Multiple layers of protection:
- Relay chain validation
- Deterministic runtime
- Formal verification (future)
- Regular audits

## 📚 Further Reading

**Substrate & Polkadot:**
- [Polkadot Architecture](https://wiki.polkadot.network/docs/learn-architecture)
- [Parachain Consensus](https://wiki.polkadot.network/docs/learn-consensus)
- [XCM Format](https://wiki.polkadot.network/docs/learn-xcm)

**Xode Specific:**
- [Collator Guide](./collators.md)
- [Validators](./validators.md)
- [Smart Contracts](../development/smart-contracts.md)

## 🎯 Next Steps

- **[Understand Parachains](./parachain.md)** - Deep dive into parachain mechanics
- **[Learn about Collators](./collators.md)** - Block production infrastructure
- **[Explore XCM](./message-passing.md)** - Cross-chain communication

Questions? Join our [Telegram](https://t.me/xodenetwork) or [Discord](https://discord.gg/xode)!
