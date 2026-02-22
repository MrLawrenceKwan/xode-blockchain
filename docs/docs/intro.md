---
title: Welcome to Xode
sidebar_position: 1
description: Official documentation for Xode Blockchain - A Polkadot and Kusama parachain for smart contracts and DeFi
slug: /
---

# Welcome to Xode Blockchain

Xode is a next-generation blockchain network operating as a **parachain** on both **Polkadot** and **Kusama**, designed to provide developers and users with a secure, scalable, and interoperable platform for decentralized applications.

## 🌟 What is Xode?

Xode is built on [Substrate](https://substrate.io/), the modular blockchain framework that powers the Polkadot ecosystem. By operating as a parachain, Xode inherits the shared security of the relay chain while maintaining the flexibility to implement custom business logic and features.

**Network IDs:**
- **Kusama Parachain**: ID 3344
- **Polkadot Parachain**: ID 3417

## 🎯 Key Features

### Smart Contract Platform
Xode supports **ink!**, the Rust-based smart contract language for Wasm contracts. Our platform provides developers with:
- Type-safe contract development
- Low gas fees
- Seamless integration with Polkadot ecosystem
- Future EVM/Solidity compatibility (planned)

### Dual Parachain Strategy
Operating on both Kusama and Polkadot gives Xode unique advantages:
- **Kusama**: Fast-paced innovation and testing ground
- **Polkadot**: Production-grade stability and enterprise adoption
- Shared codebase with network-specific optimizations

### Asset Hub
Built-in multi-asset support through `pallet-assets` enables:
- Custom token creation
- Cross-chain asset transfers via XCM
- DeFi protocol integration
- NFT support

### Proof-of-Stake Security
Xode uses nominated proof-of-stake (NPoS) consensus:
- **4% annual staking rewards**
- Secure validator set selection
- Slash-resistant architecture
- Collator-based block production

### Decentralized Governance
The Xode Foundation DAO oversees network development:
- Treasury Council for fund management
- Technical Committee for protocol upgrades
- Community-driven proposals
- Migration to OpenGov planned

## 📊 By the Numbers

| Metric | Value |
|--------|-------|
| **Total Supply** | 1,200,000,000 XON |
| **Staking APR** | 4% annually |
| **Security Audit** | CertiK AA Rating |
| **Block Time** | ~12 seconds |
| **Finality** | ~60 seconds |
| **Transaction Fees** | Low (dynamic) |

## 🚀 Quick Start

### For Users

1. **Set up a wallet**: Choose from [Xterium](https://xterium.io), [Nova Wallet](https://novawallet.io), [Talisman](https://talisman.xyz), or [PolkadotJS](https://polkadot.js.org/apps/)
2. **Connect to Xode**: Use our [RPC endpoints](getting-started/rpc-endpoints.md)
3. **Get XON tokens**: Purchase on [LBank](https://lbank.com) or [BitMart](https://bitmart.com)
4. **Start staking**: Earn 4% annual rewards

### For Developers

1. **Install Substrate**: Follow the [official guide](https://docs.substrate.io/install/)
2. **Learn ink!**: Explore [ink! documentation](https://use.ink/)
3. **Deploy contracts**: Use our [testnet](development/smart-contracts.md)
4. **Run a node**: Set up your own [collator](network/collators.md)

### For Validators

1. **Review requirements**: Check [validator guide](network/validators.md)
2. **Set up infrastructure**: Configure servers and monitoring
3. **Bond XON**: Meet minimum stake requirements
4. **Join the active set**: Get nominated by token holders

## 🏗️ Architecture Overview

```mermaid
graph TD
    A[Polkadot Relay Chain] --> B[Xode Parachain 3417]
    C[Kusama Relay Chain] --> D[Xode Parachain 3344]
    B --> E[Smart Contracts]
    B --> F[Asset Hub]
    B --> G[Governance]
    D --> H[Smart Contracts]
    D --> I[Asset Hub]
    D --> J[Governance]
    E --> K[ink! Contracts]
    E --> L[Future EVM]
    F --> M[XCM Integration]
    G --> N[Treasury]
    G --> O[Technical Committee]
```

## 🔗 Ecosystem

### Exchanges
- **LBank**: Spot trading
- **BitMart**: Global exchange listing
- **Raydium**: DEX integration (planned)
- **Hydration**: DeFi protocol

### Infrastructure
- **Block Scanner**: [node.xode.net](https://node.xode.net) (Subsquid-powered)
- **RPC Nodes**: Multiple endpoints for high availability
- **IPFS Gateway**: Decentralized storage integration

### Partners
- **NexWeb**: Web3 infrastructure
- **CertiK**: Security auditing (AA rating)
- **Polkadot ecosystem projects**: Cross-chain collaboration

## 📚 Documentation Structure

This documentation is organized into six main sections:

1. **[Getting Started](getting-started/overview.md)**: Wallet setup, RPC endpoints, basic usage
2. **[Network](network/architecture.md)**: Parachain architecture, collators, validators
3. **[Development](development/smart-contracts.md)**: Smart contracts, node setup, runtime
4. **[Tokenomics](tokenomics/overview.md)**: XON distribution, staking, burn schedule
5. **[Governance](governance/overview.md)**: DAO structure, treasury, committees
6. **[Ecosystem](ecosystem/block-scanner.md)**: Tools, exchanges, partners

## 🛡️ Security & Audits

Xode takes security seriously:

:::tip CertiK AA Rating
Xode has received an **AA rating** from CertiK, one of the leading blockchain security firms. This rating reflects our commitment to code quality, security practices, and transparency.
:::

**Security Measures:**
- Regular code audits
- Bug bounty program
- Testnet for new features
- Conservative upgrade process
- Multi-signature treasury

## 🌐 Join the Community

Xode is built by a global community of developers, validators, and enthusiasts:

- **Telegram**: [t.me/xodenetwork](https://t.me/xodenetwork)
- **Twitter**: [@xodenetwork](https://twitter.com/xodenetwork)
- **Discord**: Developer discussions and support
- **GitHub**: [Xode-DAO](https://github.com/Xode-DAO)

## 📖 Learn More

New to Polkadot or Substrate? Check out these resources:

- [Polkadot Wiki](https://wiki.polkadot.network/)
- [Substrate Documentation](https://docs.substrate.io/)
- [ink! Smart Contracts](https://use.ink/)
- [Polkadot Academy](https://www.polkadot.network/development/academy/)

## 🎯 What's Next?

Explore our documentation to learn more about:

- [Network architecture and design](network/architecture.md)
- [Building smart contracts](development/smart-contracts.md)
- [Understanding tokenomics](tokenomics/overview.md)
- [Participating in governance](governance/overview.md)

Welcome to the Xode ecosystem! 🚀
