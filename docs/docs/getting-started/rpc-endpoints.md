---
title: RPC Endpoints
sidebar_position: 3
description: RPC endpoints for connecting to Xode Polkadot and Kusama parachains
---

# RPC Endpoints

This page lists all available RPC (Remote Procedure Call) endpoints for connecting to Xode blockchain networks.

## 🌐 What are RPC Endpoints?

RPC endpoints allow wallets, applications, and developers to interact with the Xode blockchain without running a full node. They provide access to:

- Submit transactions
- Query blockchain state
- Subscribe to events
- Read account balances
- Call smart contracts

## 🔗 Polkadot Parachain (Production)

### Primary Endpoint

**Parachain ID**: 3417

```
wss://polkadot-rpcnode.xode.net
```

**Use for:**
- Production applications
- Real XON transactions
- Mainnet smart contracts
- Live staking and governance

**Connection Test:**
```bash
# Using wscat
wscat -c wss://polkadot-rpcnode.xode.net

# Send test request
{"id":1, "jsonrpc":"2.0", "method":"system_health"}
```

### HTTPS Endpoint

For HTTP-based applications:

```
https://polkadot-rpc.xode.net
```

**Example Usage:**
```bash
curl -H "Content-Type: application/json" \
  -d '{"id":1, "jsonrpc":"2.0", "method":"chain_getBlock"}' \
  https://polkadot-rpc.xode.net
```

## 🧪 Kusama Parachain (Canary Network)

### Primary Endpoint

**Parachain ID**: 3344

```
wss://rpcnodea01.xode.net/n7yoxCmcIrCF6VziCcDmYTwL8R03a/rpc
```

**Use for:**
- Testing new features
- Canary deployments
- Experimental contracts
- Pre-production validation

:::tip Kusama vs Polkadot
Kusama is Xode's "canary network" - a faster-moving testing ground for new features before they deploy to Polkadot. Use Kusama for experimentation, Polkadot for production.
:::

## 🛠️ Connecting Your Application

### PolkadotJS API

```javascript
const { ApiPromise, WsProvider } = require('@polkadot/api');

// Connect to Polkadot parachain
const provider = new WsProvider('wss://polkadot-rpcnode.xode.net');
const api = await ApiPromise.create({ provider });

// Get chain info
const chain = await api.rpc.system.chain();
const version = await api.rpc.system.version();
console.log(`Connected to ${chain} v${version}`);

// Query account balance
const account = 'YOUR_ADDRESS_HERE';
const { data: balance } = await api.query.system.account(account);
console.log(`Balance: ${balance.free.toString()}`);
```

### Python (Substrate Interface)

```python
from substrateinterface import SubstrateInterface

# Connect to Xode
substrate = SubstrateInterface(
    url="wss://polkadot-rpcnode.xode.net"
)

# Get chain info
chain_name = substrate.chain
print(f"Connected to {chain_name}")

# Query balance
result = substrate.query(
    module='System',
    storage_function='Account',
    params=['YOUR_ADDRESS_HERE']
)
print(f"Balance: {result['data']['free']}")
```

### Rust (Subxt)

```rust
use subxt::{OnlineClient, PolkadotConfig};

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    // Connect to Xode
    let api = OnlineClient::<PolkadotConfig>::from_url(
        "wss://polkadot-rpcnode.xode.net"
    ).await?;

    // Get chain info
    let chain = api.rpc().system_chain().await?;
    println!("Connected to {}", chain);

    Ok(())
}
```

## 📱 Wallet Configuration

### Talisman Browser Extension

```
Settings → Networks → Add Network
Name: Xode Polkadot
RPC: wss://polkadot-rpcnode.xode.net
```

### Nova Wallet Mobile

```
Settings → Networks → Manage Networks
Search "Xode" → Enable
```

### PolkadotJS Apps

1. Visit [polkadot.js.org/apps](https://polkadot.js.org/apps/)
2. Click network dropdown (top-left)
3. Select "Custom Endpoint"
4. Enter: `wss://polkadot-rpcnode.xode.net`
5. Click "Switch"

### MetaMask (Future EVM Support)

When EVM support launches:

```
Network Name: Xode
RPC URL: https://evm-rpc.xode.net
Chain ID: TBD
Symbol: XON
Block Explorer: https://evm-scanner.xode.net
```

:::info Coming Soon
EVM/Solidity support is planned for future releases. Current smart contracts use ink! (Wasm).
:::

## 🔍 RPC Methods Reference

### Chain Information

```javascript
// Get latest block
await api.rpc.chain.getBlock()

// Get block hash by number
await api.rpc.chain.getBlockHash(12345)

// Get chain header
await api.rpc.chain.getHeader()

// Get finalized head
await api.rpc.chain.getFinalizedHead()
```

### System Queries

```javascript
// Chain name
await api.rpc.system.chain()

// Node version
await api.rpc.system.version()

// Network health
await api.rpc.system.health()

// Connected peers
await api.rpc.system.peers()
```

### Account Information

```javascript
// Account balance
await api.query.system.account(address)

// Account nonce
await api.rpc.system.accountNextIndex(address)

// Staking info
await api.query.staking.ledger(address)
```

### Transaction Submission

```javascript
// Sign and send transaction
const transfer = api.tx.balances.transfer(recipient, amount);
await transfer.signAndSend(sender, ({ status }) => {
  if (status.isInBlock) {
    console.log(`Included in block: ${status.asInBlock}`);
  }
});
```

## 📊 Rate Limits & Performance

### Public RPC Limits

| Metric | Limit |
|--------|-------|
| **Requests/second** | 50 |
| **Concurrent connections** | 100 |
| **Max response size** | 10 MB |
| **Timeout** | 30 seconds |

:::tip Running Your Own Node
For production applications with high traffic, consider [running your own node](../development/node-setup.md) for unlimited access.
:::

### Performance Optimization

**Best Practices:**
1. **Connection pooling**: Reuse WebSocket connections
2. **Caching**: Cache chain constants and metadata
3. **Batch requests**: Use `api.rpc.state.queryStorageAt()` for multiple queries
4. **Subscriptions**: Use subscriptions instead of polling
5. **Fallback endpoints**: Implement retry logic with multiple endpoints

## 🔄 Load Balancing

For high-availability applications:

```javascript
const providers = [
  new WsProvider('wss://polkadot-rpcnode.xode.net'),
  new WsProvider('wss://polkadot-rpc-backup.xode.net'),
];

const api = await ApiPromise.create({ 
  provider: providers,
  // Automatically switches on failure
});
```

## 🔐 Security Considerations

### HTTPS/WSS Only

Always use secure connections:
- ✅ `wss://` for WebSocket
- ✅ `https://` for HTTP
- ❌ Never use `ws://` or `http://` in production

### Validate Responses

```javascript
// Verify chain genesis hash
const genesisHash = await api.genesisHash;
const expectedHash = '0x...'; // Xode genesis hash

if (genesisHash.toString() !== expectedHash) {
  throw new Error('Connected to wrong chain!');
}
```

### Private Key Safety

:::danger Never Send Private Keys
RPC endpoints only need your public address. Never send private keys, seed phrases, or passwords to RPC endpoints.
:::

## 🐛 Troubleshooting

### Connection Refused

```bash
Error: connect ECONNREFUSED
```

**Solutions:**
1. Check internet connection
2. Verify endpoint URL (wss://, not ws://)
3. Try alternative endpoint
4. Check firewall settings

### Timeout Errors

```bash
Error: Timeout after 30000ms
```

**Solutions:**
1. Reduce query complexity
2. Implement retry logic
3. Use pagination for large queries
4. Check network latency

### Invalid Response

```bash
Error: Invalid JSON RPC response
```

**Solutions:**
1. Verify RPC method exists
2. Check parameter format
3. Update @polkadot/api to latest version
4. Verify chain metadata is current

## 📚 Additional Resources

**PolkadotJS API:**
- [Official Documentation](https://polkadot.js.org/docs/)
- [API Examples](https://polkadot.js.org/docs/api/examples)
- [Type Definitions](https://polkadot.js.org/docs/api/start/types.basics)

**Substrate RPC:**
- [RPC Reference](https://docs.substrate.io/reference/command-line-tools/subxt/)
- [JSON-RPC Spec](https://paritytech.github.io/json-rpc-interface-spec/)

**Xode Resources:**
- [Block Scanner](https://node.xode.net) - Explore blocks and transactions
- [GitHub](https://github.com/Xode-DAO/xode-blockchain) - Node source code
- [Telegram](https://t.me/xodenetwork) - Technical support

## 🎯 Next Steps

Now that you know how to connect:

1. **[Build smart contracts](../development/smart-contracts.md)** - Deploy ink! contracts
2. **[Run a node](../development/node-setup.md)** - Set up your own RPC endpoint
3. **[Explore the network](../network/architecture.md)** - Understand Xode's design

Need help? Ask in our [Telegram community](https://t.me/xodenetwork)!
