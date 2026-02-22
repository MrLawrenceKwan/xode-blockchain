---
title: Getting Started Overview
sidebar_position: 1
description: Quick start guide for using Xode blockchain - wallets, tokens, and basic operations
---

# Getting Started with Xode

This guide will help you get up and running with Xode blockchain, whether you're a user looking to hold XON tokens, a developer building applications, or a validator securing the network.

## 📋 Prerequisites

Before you begin, make sure you have:

- A compatible wallet (see [Wallets](./wallets.md))
- Basic understanding of blockchain concepts
- Secure internet connection
- Backup storage for your seed phrase

:::warning Secure Your Seed Phrase
Your seed phrase is the master key to your wallet. Store it securely offline and never share it with anyone. If you lose it, you cannot recover your funds.
:::

## 🎯 Choose Your Path

### For Users

If you want to use Xode for transactions, staking, or governance:

1. **Install a wallet** → [Wallet Guide](./wallets.md)
2. **Get XON tokens** → Purchase on exchanges or receive from others
3. **Connect to network** → Use [RPC endpoints](./rpc-endpoints.md)
4. **Start using Xode** → Transfer, stake, or participate in governance

### For Developers

If you're building on Xode:

1. **Set up development environment** → [Node Setup](../development/node-setup.md)
2. **Learn ink! smart contracts** → [Smart Contracts Guide](../development/smart-contracts.md)
3. **Deploy to testnet** → Test your contracts safely
4. **Launch on mainnet** → Go live with your dApp

### For Validators

If you want to run infrastructure:

1. **Understand requirements** → [Validator Guide](../network/validators.md)
2. **Set up hardware** → Meet technical specifications
3. **Run a collator** → [Collator Setup](../network/collators.md)
4. **Get nominated** → Attract stake from nominators

## 🔗 Network Information

### Kusama Parachain
- **Parachain ID**: 3344
- **Network**: Kusama
- **Purpose**: Canary network for testing
- **RPC**: wss://rpcnodea01.xode.net/n7yoxCmcIrCF6VziCcDmYTwL8R03a/rpc

### Polkadot Parachain
- **Parachain ID**: 3417
- **Network**: Polkadot
- **Purpose**: Production network
- **RPC**: wss://polkadot-rpcnode.xode.net

See [RPC Endpoints](./rpc-endpoints.md) for full list of connection options.

## 💰 Getting XON Tokens

### Purchase on Exchanges

**Centralized Exchanges (CEX):**
- [LBank](https://www.lbank.com/) - Spot trading pairs
- [BitMart](https://www.bitmart.com/) - Global availability

**Decentralized Exchanges (DEX):**
- Coming soon: Raydium integration
- Coming soon: Hydration pools

### Receive from Others

You can receive XON by sharing your wallet address:

1. Open your wallet
2. Copy your address (starts with a number or letter)
3. Share with the sender
4. Wait for confirmation (typically less than 1 minute)

### Staking Rewards

Earn XON by staking your tokens:
- **Annual Return**: 4%
- **Minimum Stake**: Check current requirements
- **Lock Period**: Unbonding takes 28 days
- **Rewards**: Distributed per era (~24 hours)

Learn more: [Staking Guide](../tokenomics/staking.md)

## 🔍 Exploring the Network

### Block Scanner

View transactions, blocks, and network activity:
- **URL**: [node.xode.net](https://node.xode.net)
- **Features**: Search addresses, view blocks, track transactions
- **Powered by**: Subsquid indexer

### Network Stats

Monitor network health:
- Block production rate
- Active validators/collators
- Total staked amount
- Transaction volume

## 🛠️ Common Operations

### Transferring XON

```bash
# Using PolkadotJS Apps
1. Navigate to Accounts → Transfer
2. Select recipient address
3. Enter amount
4. Submit and sign transaction
5. Wait for confirmation
```

**Transaction Fees:**
- Minimum: ~0.01 XON
- Dynamic based on network load
- Fees burned (deflationary)

### Checking Balance

```bash
# Via RPC call
curl -H "Content-Type: application/json" \
  -d '{"id":1, "jsonrpc":"2.0", "method": "system_account", "params":["YOUR_ADDRESS"]}' \
  https://rpc.xode.net
```

Or use any compatible wallet to view your balance.

### Staking Your XON

```mermaid
graph LR
    A[Hold XON] --> B[Choose Validator]
    B --> C[Bond Tokens]
    C --> D[Nominate]
    D --> E[Earn Rewards]
    E --> F[Compound or Withdraw]
```

1. **Bond your tokens**: Lock XON for staking
2. **Select validators**: Choose reliable operators
3. **Nominate**: Delegate your stake
4. **Earn rewards**: Receive ~4% annually
5. **Manage stake**: Add more or unbond

See: [Staking Guide](../tokenomics/staking.md)

## 🔐 Security Best Practices

### Wallet Security

✅ **Do:**
- Use hardware wallets for large amounts
- Keep seed phrase offline in secure location
- Verify addresses before sending
- Enable 2FA where available
- Use multiple wallets for different purposes

❌ **Don't:**
- Share your seed phrase with anyone
- Store seed phrase digitally
- Click suspicious links
- Connect to unknown RPC endpoints
- Install untrusted wallet apps

### Transaction Safety

Before sending transactions:
1. Verify recipient address
2. Check network fees
3. Start with small test transaction
4. Confirm on block scanner
5. Save transaction hash for records

## 🎓 Learning Resources

### Beginner
- [What is a Parachain?](../network/parachain.md)
- [Understanding Wallets](./wallets.md)
- [Blockchain Basics](https://wiki.polkadot.network/docs/learn-basics)

### Intermediate
- [Network Architecture](../network/architecture.md)
- [Smart Contracts](../development/smart-contracts.md)
- [Governance Participation](../governance/overview.md)

### Advanced
- [Running a Node](../development/node-setup.md)
- [Becoming a Validator](../network/validators.md)
- [Runtime Development](../development/runtime.md)

## 💬 Getting Help

Stuck? Need assistance?

**Community Support:**
- Telegram: [t.me/xodenetwork](https://t.me/xodenetwork)
- Discord: Developer discussions
- GitHub: [Report issues](https://github.com/Xode-DAO/xode-blockchain/issues)

**Documentation:**
- Search this site using the search bar
- Browse by category in the sidebar
- Check [FAQ](../ecosystem/partners.md#faq)

**Technical Support:**
- Email: support@xode.net
- Response time: 24-48 hours

## 🎯 Next Steps

Now that you understand the basics:

1. **[Set up a wallet](./wallets.md)** - Choose and configure your wallet
2. **[Connect to network](./rpc-endpoints.md)** - Add Xode RPC endpoints
3. **[Explore features](../network/architecture.md)** - Learn about network capabilities
4. **[Join community](https://t.me/xodenetwork)** - Connect with other users

Welcome to Xode! 🚀
