---
title: Wallet Setup
sidebar_position: 2
description: Guide to setting up wallets for Xode blockchain - Xterium, Nova, Talisman, and PolkadotJS
---

# Xode Wallet Guide

This guide covers the best wallet options for managing your XON tokens and interacting with the Xode blockchain.

## 🎯 Recommended Wallets

### Xterium Wallet

**Best for**: Mobile users and beginners

[Xterium](https://xterium.io) is a user-friendly mobile wallet designed for the Polkadot ecosystem.

**Features:**
- ✅ iOS and Android support
- ✅ Simple, intuitive interface
- ✅ Built-in staking
- ✅ Multi-chain support
- ✅ Biometric authentication
- ✅ WalletConnect support

**Installation:**
1. Download from [App Store](https://apps.apple.com) or [Google Play](https://play.google.com)
2. Create a new wallet or import existing
3. **Securely save your seed phrase**
4. Add Xode network
5. Start using XON

**Adding Xode to Xterium:**
```
Settings → Networks → Add Custom Network
Name: Xode Polkadot
RPC: wss://polkadot-rpcnode.xode.net
Chain ID: 3417
```

### Nova Wallet

**Best for**: Advanced users and staking enthusiasts

[Nova Wallet](https://novawallet.io) is a feature-rich mobile wallet for Polkadot and Kusama parachains.

**Features:**
- ✅ Advanced staking interface
- ✅ Crowdloan participation
- ✅ NFT support
- ✅ Governance voting
- ✅ DApp browser
- ✅ Portfolio tracking
- ✅ Price charts

**Installation:**
1. Visit [novawallet.io](https://novawallet.io)
2. Download for iOS or Android
3. Create or restore wallet
4. Enable Xode network in settings
5. Connect to Xode parachain

**Staking with Nova:**
- View all validators
- Check performance metrics
- One-tap nomination
- Automatic reward compounding

### Talisman

**Best for**: Browser users and multi-chain management

[Talisman](https://talisman.xyz) is a browser extension wallet supporting multiple chains in the Polkadot ecosystem.

**Features:**
- ✅ Chrome, Firefox, Brave support
- ✅ Multi-chain portfolio view
- ✅ Integrated DApp browser
- ✅ Hardware wallet support (Ledger)
- ✅ Beautiful UI/UX
- ✅ Asset management
- ✅ Cross-chain transfers

**Installation:**
1. Visit [talisman.xyz](https://talisman.xyz)
2. Click "Download Extension"
3. Add to your browser
4. Create new wallet or import
5. **Backup seed phrase securely**

**Adding Xode:**
```
Talisman → Settings → Networks → Enable Xode
```

The Xode network should appear automatically in the network list.

### PolkadotJS Apps

**Best for**: Developers and power users

[PolkadotJS](https://polkadot.js.org/apps/) is the official web interface for Substrate-based chains.

**Features:**
- ✅ Full node interaction
- ✅ Contract deployment
- ✅ Governance participation
- ✅ Extrinsic submission
- ✅ Chain state queries
- ✅ Developer tools
- ✅ No installation required

**Accessing Xode:**
1. Visit [polkadot.js.org/apps](https://polkadot.js.org/apps/)
2. Click the network dropdown (top left)
3. Select "Custom Endpoint"
4. Enter Xode RPC: `wss://polkadot-rpcnode.xode.net`
5. Click "Switch"

**Creating an Account:**
```
Accounts → Add Account → 
Enter name → Save seed phrase → 
Set password → Create
```

:::warning Development Use
PolkadotJS is powerful but complex. Only use for development or if you're comfortable with technical interfaces.
:::

## 🔐 Security Best Practices

### Seed Phrase Protection

Your seed phrase (12-24 words) is the master key to your wallet.

**Storage Options:**

✅ **Recommended:**
- Write on paper and store in safe
- Use metal seed phrase backup
- Split between secure locations
- Use hardware wallet (Ledger)

❌ **Never:**
- Screenshot or save digitally
- Share with anyone
- Enter into suspicious websites
- Store in cloud services

### Password Security

For wallets with password protection:
- Use strong, unique passwords
- Enable biometric authentication
- Use password manager
- Never reuse passwords

### Transaction Verification

Before confirming any transaction:
1. ✅ Verify recipient address (check multiple characters)
2. ✅ Confirm amount and fees
3. ✅ Check network (Xode Polkadot/Kusama)
4. ✅ Start with small test amount
5. ✅ Save transaction hash

## 📱 Wallet Comparison

| Feature | Xterium | Nova | Talisman | PolkadotJS |
|---------|---------|------|----------|------------|
| **Platform** | Mobile | Mobile | Browser | Web |
| **Ease of Use** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ |
| **Staking** | ✅ Basic | ✅ Advanced | ✅ Yes | ✅ Full |
| **DApp Support** | ✅ Limited | ✅ Yes | ✅ Excellent | ✅ Full |
| **Hardware Wallet** | ❌ No | ❌ No | ✅ Ledger | ✅ Yes |
| **Multi-Chain** | ✅ Yes | ✅ Yes | ✅ Yes | ✅ Yes |
| **Open Source** | ⚠️ Partial | ✅ Yes | ✅ Yes | ✅ Yes |
| **Best For** | Beginners | Stakers | Power Users | Developers |

## 🔄 Wallet Migration

### Importing Existing Wallet

All wallets support importing via seed phrase:

1. Select "Import Wallet" or "Restore"
2. Enter your 12 or 24-word seed phrase
3. Set new password (local to this wallet app)
4. Verify address matches original

**Derivation Paths:**

Substrate uses standard derivation paths:
- Generic: `//0`, `//1`, etc.
- Named: `//staking`, `//spending`

If addresses don't match, try different derivation paths.

### Switching Between Wallets

Your seed phrase works across all wallets:
- Same seed = same addresses
- Can use multiple wallets simultaneously
- Transactions visible on all wallets
- Balances sync automatically

## 💼 Multi-Account Strategy

For security, consider using multiple accounts:

```mermaid
graph TD
    A[Master Seed] --> B[Hot Wallet - Daily Use]
    A --> C[Cold Wallet - Long-term Holdings]
    A --> D[Staking Wallet]
    A --> E[Governance Wallet]
    B --> F[Small amounts]
    C --> G[Hardware wallet]
    D --> H[Bonded XON]
    E --> I[Voting power]
```

**Recommended Setup:**
1. **Hot Wallet** (Mobile): Small amounts for daily transactions
2. **Cold Storage** (Hardware): Large holdings, rarely accessed
3. **Staking Wallet**: Dedicated for staking rewards
4. **Governance Wallet**: For voting and treasury proposals

## 📊 Checking Your Balance

### Via Wallet App

All wallets display:
- **Available balance**: Transferable XON
- **Locked balance**: Bonded for staking or governance
- **Reserved balance**: Held for on-chain deposits
- **Total balance**: Sum of all balances

### Via Block Scanner

Visit [node.xode.net](https://node.xode.net):
1. Enter your address in search
2. View balance and transaction history
3. See staking information
4. Monitor account activity

### Via RPC Call

For developers:
```javascript
// Using PolkadotJS API
const { ApiPromise, WsProvider } = require('@polkadot/api');

const provider = new WsProvider('wss://polkadot-rpcnode.xode.net');
const api = await ApiPromise.create({ provider });

const { data: balance } = await api.query.system.account('YOUR_ADDRESS');
console.log('Free balance:', balance.free.toString());
```

## 🆘 Wallet Recovery

### Lost Password

If you forget your wallet password:
- ✅ Reinstall wallet app
- ✅ Import using seed phrase
- ✅ Set new password

**Note**: Password is only for app access, not blockchain access.

### Lost Seed Phrase

If you lose your seed phrase:
- ❌ **Cannot recover wallet**
- ❌ Funds are permanently inaccessible
- ❌ No customer support can help

**Prevention:**
- Multiple physical backups
- Secure locations
- Consider metal backup plates

### Compromised Wallet

If you suspect your wallet is compromised:
1. **Immediately** create new wallet (new seed)
2. Transfer all assets to new wallet
3. Unbond staked tokens (28-day wait)
4. Never use compromised wallet again

## 🔗 Useful Resources

**Official Wallets:**
- Xterium: [xterium.io](https://xterium.io)
- Nova: [novawallet.io](https://novawallet.io)
- Talisman: [talisman.xyz](https://talisman.xyz)
- PolkadotJS: [polkadot.js.org/apps](https://polkadot.js.org/apps/)

**Hardware Wallets:**
- Ledger: [ledger.com](https://www.ledger.com/)
- Parity Signer: [parity.io/signer](https://www.parity.io/technologies/signer/)

**Learning:**
- [Polkadot Account Guide](https://wiki.polkadot.network/docs/learn-accounts)
- [Substrate Keys](https://docs.substrate.io/fundamentals/accounts-addresses-keys/)

## 🎯 Next Steps

After setting up your wallet:

1. **[Connect to Xode](./rpc-endpoints.md)** - Add RPC endpoints
2. **Get XON tokens** - Purchase on exchanges
3. **[Start staking](../tokenomics/staking.md)** - Earn 4% annually
4. **[Participate in governance](../governance/overview.md)** - Vote on proposals

Need help? Join our [Telegram community](https://t.me/xodenetwork)!
