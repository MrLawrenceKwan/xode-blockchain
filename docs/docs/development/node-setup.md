---
title: Running a Xode Node
sidebar_position: 4
description: Learn how to set up and run a Xode collator node, configure RPC endpoints, and participate in block production.
---

# Running a Xode Node

This guide covers how to build, configure, and run a Xode collator node for development, testing, or participating in the network as a collator.

## Node Types

### Full Node (Archive)

- **Purpose**: Store complete blockchain history
- **Use Case**: Block explorers, indexers, dApp backends
- **Requirements**: High storage (500GB+), moderate compute
- **Sync Time**: Hours to days depending on chain age

### Collator Node

- **Purpose**: Produce parachain blocks, submit to relay chain
- **Use Case**: Active block production, earn rewards
- **Requirements**: High compute, reliable connectivity, staking
- **Responsibilities**: Maintain uptime, validate transactions

### RPC Node

- **Purpose**: Serve RPC queries for wallets and dApps
- **Use Case**: Public infrastructure, private development
- **Requirements**: Moderate compute, high bandwidth
- **Endpoint**: Expose WebSocket/HTTP RPC

## Prerequisites

### System Requirements

Minimum recommended specifications:

| Component | Requirement |
|-----------|-------------|
| CPU | 4+ cores (8+ for collators) |
| RAM | 16GB minimum (32GB recommended) |
| Storage | 500GB SSD (NVMe preferred) |
| Network | 100 Mbps+ symmetric |
| OS | Ubuntu 22.04 LTS, macOS, or similar |

### Software Dependencies

```bash
# Ubuntu/Debian
sudo apt update
sudo apt install -y \
  build-essential \
  git \
  clang \
  curl \
  libssl-dev \
  llvm \
  libudev-dev \
  pkg-config \
  protobuf-compiler

# Install Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source $HOME/.cargo/env

# Add Wasm target
rustup target add wasm32-unknown-unknown
```

## Building Xode from Source

### Clone the Repository

```bash
git clone https://github.com/Xode-DAO/xode-blockchain.git
cd xode-blockchain
```

### Build the Node

```bash
# Build optimized release binary
cargo build --release

# Binary output at: target/release/xode-blockchain
```

:::tip
The first build will take 30-60 minutes depending on your hardware. Subsequent builds are much faster.
:::

### Verify Installation

```bash
./target/release/xode-blockchain --version
# Output: xode-blockchain 1.x.x-xxxxx
```

## Running a Full Node

### Start the Node

```bash
./target/release/xode-blockchain \
  --chain kusama \
  --base-path /data/xode \
  --name "My Xode Node" \
  --rpc-cors all \
  --rpc-methods Safe \
  --rpc-external \
  --ws-external \
  -- \
  --chain kusama \
  --sync fast
```

### Configuration Options

| Flag | Description |
|------|-------------|
| `--chain` | Chain specification (kusama/polkadot/dev) |
| `--base-path` | Directory for blockchain data |
| `--name` | Node name (visible on telemetry) |
| `--rpc-cors` | CORS settings for RPC (all/origin list) |
| `--rpc-methods` | RPC method filter (Safe/Unsafe) |
| `--rpc-external` | Listen on all interfaces (use with firewall) |
| `--ws-external` | Expose WebSocket on all interfaces |

:::warning
Only use `--rpc-external` and `--ws-external` behind a firewall or reverse proxy. Never expose unsafe RPC methods to the public internet.
:::

### Systemd Service

Create `/etc/systemd/system/xode.service`:

```ini
[Unit]
Description=Xode Node
After=network.target

[Service]
Type=simple
User=xode
WorkingDirectory=/home/xode
ExecStart=/usr/local/bin/xode-blockchain \
  --chain kusama \
  --base-path /data/xode \
  --name "Production Node" \
  --rpc-cors all \
  --rpc-methods Safe
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

Enable and start:

```bash
sudo systemctl daemon-reload
sudo systemctl enable xode
sudo systemctl start xode
sudo journalctl -fu xode
```

## Running a Collator

### Prerequisites

- Full node already synced
- Session keys generated
- Minimum stake available (check current requirements)
- Registered on-chain as a collator candidate

### Generate Session Keys

```bash
# Via RPC
curl -H "Content-Type: application/json" \
  -d '{"id":1, "jsonrpc":"2.0", "method": "author_rotateKeys"}' \
  http://localhost:9933/

# Returns: "0x..." (your session keys)
```

### Register as Collator

Using Polkadot.js Apps:

1. Go to Developer → Extrinsics
2. Select `collatorSelection.registerAsCandidate()`
3. Sign and submit with account holding minimum stake
4. Wait for inclusion in candidate set

### Start Collator

```bash
./target/release/xode-blockchain \
  --chain kusama \
  --base-path /data/xode-collator \
  --name "Xode Collator 1" \
  --collator \
  --rpc-cors all \
  --rpc-methods Safe \
  -- \
  --chain kusama \
  --sync fast
```

:::info
Collators must maintain high uptime (>95%) to earn rewards and avoid ejection from the active set.
:::

## Connecting to Xode RPC

### Official RPC Endpoints

Use these endpoints to connect without running your own node:

#### Kusama Parachain

```
wss://rpcnodea01.xode.net/n7yoxCmcIrCF6VziCcDmYTwL8R03a/rpc
```

#### Polkadot Parachain

```
wss://polkadot-rpcnode.xode.net
```

### Using with Polkadot.js

```javascript
const { ApiPromise, WsProvider } = require('@polkadot/api');

const provider = new WsProvider('wss://rpcnodea01.xode.net/n7yoxCmcIrCF6VziCcDmYTwL8R03a/rpc');
const api = await ApiPromise.create({ provider });

// Query chain info
const chain = await api.rpc.system.chain();
const lastHeader = await api.rpc.chain.getHeader();
console.log(`Connected to ${chain}, block #${lastHeader.number}`);
```

### Using with Web3.js (Future EVM)

Once EVM support is live:

```javascript
const Web3 = require('web3');
const web3 = new Web3('https://evm-rpc.xode.net');

const blockNumber = await web3.eth.getBlockNumber();
console.log(`Current block: ${blockNumber}`);
```

## Monitoring and Maintenance

### Check Sync Status

```bash
# Via RPC
curl -H "Content-Type: application/json" \
  -d '{"id":1, "jsonrpc":"2.0", "method": "system_health"}' \
  http://localhost:9933/

# Response:
# {"isSyncing":false,"peers":12,"shouldHavePeers":true}
```

### Monitor Logs

```bash
# Systemd
sudo journalctl -fu xode

# Direct
tail -f /data/xode/xode.log
```

### Telemetry

Submit telemetry data to the public dashboard:

```bash
--telemetry-url 'wss://telemetry.polkadot.io/submit/ 0'
```

View at: https://telemetry.polkadot.io/

### Prometheus Metrics

Expose metrics for monitoring:

```bash
--prometheus-external \
--prometheus-port 9615
```

Scrape with Prometheus and visualize with Grafana.

## Troubleshooting

### Node Won't Sync

- **Check peers**: Ensure `system_health` shows peers
- **Firewall**: Open P2P port (default 30333)
- **Bootnodes**: Verify chain spec has valid bootnodes

### High CPU Usage

- **Warp sync**: Use `--sync warp` for faster initial sync
- **Database**: Ensure using SSD, not HDD
- **Pruning**: Enable state pruning for lower disk I/O

### Out of Disk Space

```bash
# Prune old state (reduces size)
./xode-blockchain purge-chain --chain kusama --base-path /data/xode
```

## Upgrading Xode

```bash
cd xode-blockchain
git pull origin main
cargo build --release

# Stop node
sudo systemctl stop xode

# Replace binary
sudo cp target/release/xode-blockchain /usr/local/bin/

# Start node
sudo systemctl start xode
```

:::warning
Always check release notes for breaking changes. Some upgrades may require chain spec updates or data migration.
:::

## Learn More

- **Collators**: Deep dive into [collator responsibilities](../network/collators.md)
- **Runtime**: Understand [runtime upgrades](./runtime.md)
- **Smart Contracts**: Deploy [contracts to your local node](./smart-contracts.md)

## Resources

- [Xode GitHub](https://github.com/Xode-DAO/xode-blockchain) — Source code and releases
- [Substrate Node Setup](https://docs.substrate.io/tutorials/build-a-blockchain/build-local-blockchain/) — General Substrate node guide
- [Polkadot Validator Guide](https://wiki.polkadot.network/docs/maintain-guides-how-to-validate-polkadot) — Advanced validator operations
