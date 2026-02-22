---
title: Block Scanner
sidebar_position: 1
description: Explore Xode transactions and blocks with the Subsquid-powered block scanner
---

# Block Scanner

Xode Blockchain provides a comprehensive block scanner powered by **Subsquid**, enabling users and developers to query blockchain data, track transactions, and analyze network activity in real-time.

## Access the Block Scanner

🔗 **Official Block Scanner**: [https://node.xode.net/](https://node.xode.net/)

The block scanner supports both Kusama and Polkadot parachain deployments:

- **Kusama Parachain 3344**: Primary production network
- **Polkadot Parachain 3417**: Secondary deployment

## Key Features

### Transaction Tracking

- **Real-Time Updates**: Latest blocks appear within seconds of finalization
- **Transaction Details**: View sender, receiver, amount, gas fees, and timestamps
- **Status Indicators**: Pending, finalized, or failed transaction states
- **Hash Search**: Look up any transaction by hash

### Block Exploration

- **Block Details**: Height, hash, timestamp, parent hash, validator
- **Extrinsics**: All calls executed within each block
- **Events**: Emitted logs from smart contracts and pallets
- **State Roots**: Merkle roots for state verification

### Account Information

- **Balance Queries**: Check XON holdings for any address
- **Transaction History**: Full list of incoming and outgoing transfers
- **Staking Status**: Active stakes, rewards earned, and delegation info
- **Assets**: Custom token balances (via pallet-assets)

### Smart Contract Inspection

- **Contract Code**: View deployed Wasm bytecode
- **ABI Information**: Interface definitions for calling contracts
- **Contract Events**: Logs emitted by smart contract execution
- **Storage Queries**: Read contract state variables

## Subsquid Integration

### Why Subsquid?

Xode uses Subsquid for blockchain indexing because it offers:

✅ **High Performance**: Processes thousands of blocks per second  
✅ **GraphQL API**: Flexible querying with custom filters  
✅ **Open Source**: Transparent, auditable indexing infrastructure  
✅ **Low Latency**: Near real-time data availability  

### GraphQL Endpoint

Developers can query Xode data programmatically via the Subsquid GraphQL API:

**Endpoint**: `https://squid.subsquid.io/xode-blockchain/graphql`

**Example Query** (Get latest 10 transfers):

```graphql
query {
  transfers(limit: 10, orderBy: timestamp_DESC) {
    id
    from
    to
    amount
    timestamp
    blockNumber
  }
}
```

**Response**:

```json
{
  "data": {
    "transfers": [
      {
        "id": "0x1234...",
        "from": "5GrwvaEF5z...",
        "to": "5FHneW46x...",
        "amount": "1000000000000",
        "timestamp": "2026-02-22T10:30:00Z",
        "blockNumber": 1234567
      },
      // ... more transfers
    ]
  }
}
```

:::tip Developer Docs
For comprehensive GraphQL schema documentation, visit the [Subsquid Documentation](https://docs.subsquid.io/).
:::

## Common Use Cases

### 1. Track Your Transactions

Paste your wallet address into the search bar to see:

- All sent and received XON transfers
- Gas fees paid
- Smart contract interactions
- Staking rewards claimed

### 2. Monitor Network Health

Check the block scanner homepage for:

- **Block Time**: Average time between blocks (target: ~12 seconds)
- **Active Validators**: Number of nodes securing the network
- **Total Transactions**: Lifetime and 24-hour counts
- **Network Hashrate**: Combined computational power

### 3. Verify Smart Contract Deployments

After deploying a contract:

1. Search for your deployment transaction hash
2. Verify the contract address in the transaction details
3. Check the contract code tab for deployed bytecode
4. Test read-only functions directly from the scanner

### 4. Analyze Governance Activity

Track governance proposals:

- Treasury spending votes
- Technical Committee actions
- Referendum outcomes
- Voter participation rates

## API Integration

Integrate Xode data into your applications:

### REST API (read-only)

```bash
curl https://node.xode.net/api/v1/blocks/latest
```

**Response**:

```json
{
  "block": {
    "height": 1234567,
    "hash": "0xabcd1234...",
    "timestamp": "2026-02-22T10:30:00Z",
    "extrinsics": 15,
    "events": 42
  }
}
```

### WebSocket (real-time)

```javascript
const ws = new WebSocket('wss://node.xode.net/ws');

ws.on('message', (data) => {
  const block = JSON.parse(data);
  console.log(`New block: ${block.height}`);
});
```

:::warning Rate Limits
Public API endpoints have rate limits (1000 requests/hour). For higher throughput, run your own Subsquid indexer.
:::

## Running Your Own Indexer

For advanced use cases, deploy a private Subsquid instance:

### 1. Clone the Indexer Repository

```bash
git clone https://github.com/subsquid/squid-template
cd squid-template
```

### 2. Configure for Xode

Update `squid.yaml`:

```yaml
source:
  chain: xode-kusama
  archive: wss://rpcnodea01.xode.net/n7yoxCmcIrCF6VziCcDmYTwL8R03a/rpc
```

### 3. Run Locally

```bash
npm install
npm run build
npm run start:dev
```

Your local indexer will be available at `http://localhost:4350/graphql`.

:::tip Self-Hosting Benefits
- **No Rate Limits**: Unlimited queries for your applications
- **Custom Indexing**: Track only the data you need
- **Low Latency**: Co-locate with your backend for faster responses
:::

## Comparison with Polkadot.js Explorer

| Feature | Xode Block Scanner | Polkadot.js Apps |
|---------|-------------------|------------------|
| Indexing | Subsquid (optimized) | Archive Node |
| Speed | Very Fast | Moderate |
| GraphQL | ✅ Yes | ❌ No |
| Custom Queries | ✅ Yes | ❌ Limited |
| Mobile-Friendly | ✅ Yes | ⚠️ Partial |
| Raw Extrinsics | ✅ Yes | ✅ Yes |

Both tools are complementary — use the block scanner for analytics, and Polkadot.js for direct chain interactions (staking, governance).

## Troubleshooting

### "Transaction Not Found"

- **Wait 10-15 seconds**: Indexing has slight delay after finalization
- **Check Network**: Ensure you're on the correct parachain (Kusama vs Polkadot)
- **Verify Hash**: Double-check for typos in transaction hash

### Slow Queries

- **Add Filters**: Limit results with date ranges or address filters
- **Use Pagination**: Request data in smaller batches
- **Self-Host**: Run your own indexer for guaranteed performance

## Future Enhancements

Planned upgrades to the block scanner:

- **Advanced Analytics**: Charts for transaction volume, gas trends, staking stats
- **Address Labels**: Tag known addresses (exchanges, foundations, etc.)
- **Contract Verification**: Upload source code for public verification
- **Custom Dashboards**: Save frequently-used queries and filters

## Support

Need help with the block scanner?

- **Documentation**: [Subsquid Docs](https://docs.subsquid.io/)
- **Discord**: [Xode Community](https://discord.gg/V6DETUY7Cy) #technical-support
- **GitHub Issues**: [Report bugs](https://github.com/Xode-DAO/xode-blockchain/issues)

The block scanner is an essential tool for developers, traders, and researchers. Bookmark [node.xode.net](https://node.xode.net/) for quick access to all your blockchain data needs.
