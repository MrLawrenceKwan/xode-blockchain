---
title: Collators
sidebar_position: 5
description: Running collator nodes on Xode - requirements, setup, and responsibilities
---

# Collator Nodes

Collators are essential infrastructure for Xode, responsible for producing block candidates and maintaining network state. Learn how to run a collator and contribute to the network.

## 🎯 What is a Collator?

A **collator** is a full node that produces parachain blocks by:
- Collecting transactions from users
- Executing state transitions
- Creating block candidates with Proof of Validity (PoV)
- Submitting candidates to relay chain validators

:::info Collators ≠ Validators
Collators do NOT provide security. That's the relay chain validators' job. Collators provide data availability and block production.
:::

## 🏗️ Collator Responsibilities

### Primary Functions

**1. Transaction Collection**
```mermaid
graph LR
    A[User Transactions] --> B[Mempool]
    B --> C[Fee Prioritization]
    C --> D[Block Assembly]
    
    style D fill:#E6007A,color:#fff
```

- Monitor transaction pool
- Validate incoming transactions
- Prioritize by fees
- Filter spam and invalid txs

**2. State Execution**
- Execute all transactions in order
- Update state trie
- Generate state root hash
- Compute transaction receipts

**3. Block Production**
- Assemble transactions into block
- Include parent block hash
- Generate PoV (Proof of Validity)
- Submit to relay chain

**4. Data Availability**
- Maintain full node state
- Serve RPC requests
- Provide historical data
- Sync with other collators

## 💻 Hardware Requirements

### Minimum Specifications

| Component | Minimum | Recommended |
|-----------|---------|-------------|
| **CPU** | 4 cores | 8+ cores (modern Intel/AMD) |
| **RAM** | 8 GB | 16+ GB |
| **Storage** | 500 GB NVMe SSD | 1+ TB NVMe SSD |
| **Network** | 100 Mbps | 1 Gbps dedicated |
| **Uptime** | 95% | 99.9% |

### Storage Growth

- **Current**: ~300 GB (full node)
- **Growth**: ~50 GB/year estimated
- **Archive node**: ~1 TB+ (complete history)

**Recommendation**: Start with 1 TB, plan for expansion.

## 🚀 Running a Collator

### Installation

```bash
# Clone Xode repository
git clone https://github.com/Xode-DAO/xode-blockchain
cd xode-blockchain

# Build release binary
cargo build --release --features=polkadot-native

# Binary location
./target/release/xode-parachain
```

### Configuration

Create systemd service (`/etc/systemd/system/xode-collator.service`):

```ini
[Unit]
Description=Xode Parachain Collator
After=network.target

[Service]
Type=simple
User=xode
WorkingDirectory=/home/xode
ExecStart=/usr/local/bin/xode-parachain \
  --collator \
  --chain polkadot \
  --base-path /data/xode \
  --name "YourCollatorName" \
  --port 30333 \
  --rpc-port 9944 \
  --prometheus-port 9615 \
  -- \
  --chain polkadot \
  --port 30334 \
  --rpc-port 9945

Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

### Launch Commands

**Polkadot Collator:**
```bash
xode-parachain \
  --collator \
  --chain xode-polkadot \
  --base-path /data/xode \
  --name "MyCollator" \
  --rpc-cors all \
  --rpc-methods Safe \
  --prometheus-external \
  -- \
  --chain polkadot
```

**Kusama Collator:**
```bash
xode-parachain \
  --collator \
  --chain xode-kusama \
  --base-path /data/xode-ksm \
  --name "MyKSMCollator" \
  -- \
  --chain kusama
```

### Key Parameters

| Flag | Purpose |
|------|---------|
| `--collator` | Enable collator mode |
| `--chain` | Specify chain spec |
| `--base-path` | Data directory |
| `--name` | Node name (telemetry) |
| `--rpc-port` | RPC endpoint port |
| `--prometheus-port` | Metrics endpoint |
| `--` | Separator for relay chain flags |

## 🔧 Monitoring & Maintenance

### Health Checks

```bash
# Check if node is syncing
curl -H "Content-Type: application/json" \
  -d '{"id":1, "jsonrpc":"2.0", "method":"system_health"}' \
  http://localhost:9944

# Get sync status
curl -H "Content-Type: application/json" \
  -d '{"id":1, "jsonrpc":"2.0", "method":"system_syncState"}' \
  http://localhost:9944
```

### Prometheus Metrics

```yaml
# prometheus.yml
scrape_configs:
  - job_name: 'xode-collator'
    scrape_interval: 15s
    static_configs:
      - targets: ['localhost:9615']
```

**Key Metrics:**
- `substrate_block_height` - Current block
- `substrate_proposing_transactions` - Tx pool size
- `substrate_peers_count` - Connected peers
- `substrate_ready_transactions_number` - Ready txs

### Grafana Dashboard

Import Substrate dashboard template:
- [Substrate Node Metrics](https://grafana.com/grafana/dashboards/13759)
- Configure with Prometheus data source
- Monitor block production, peers, resource usage

## 💰 Collator Economics

### Costs

**Infrastructure:**
- Server: $50-200/month (cloud) or $1,000+ (hardware)
- Bandwidth: Included or $10-50/month
- Monitoring: $0-20/month
- Maintenance: Time investment

**Total**: $500-2,500/month operational cost

### Revenue

**Current Model:**
- No direct collator rewards
- Transaction fees are burned
- Operated as public service

**Future Possibilities:**
- Block authorship rewards (potential)
- Governance-approved collator fund
- MEV opportunities (if applicable)

:::tip Why Run a Collator?
Despite no direct rewards, collators provide:
- Network decentralization
- RPC services for your dApps
- Voting power in governance
- Early access to network state
- Community reputation
:::

## 🔐 Security Best Practices

### Server Hardening

```bash
# Update system
apt update && apt upgrade -y

# Install fail2ban
apt install fail2ban -y

# Configure firewall
ufw allow 30333/tcp  # P2P
ufw allow 22/tcp     # SSH (from your IP only!)
ufw enable

# Disable root login
echo "PermitRootLogin no" >> /etc/ssh/sshd_config
systemctl restart sshd
```

### Key Management

- **Session keys**: Generated on collator node
- **No tokens required**: Collators don't stake
- **Backup**: Save node identity (if needed)
- **Monitoring**: Alert on downtime

### Network Security

- DDoS protection (Cloudflare, firewall rules)
- Rate limiting on RPC endpoints
- Isolated network segments
- Regular security updates

## 📊 Performance Optimization

### Database Tuning

```bash
# Use faster database backend
xode-parachain \
  --collator \
  --database paritydb \  # Instead of rocksdb
  --pruning archive \    # Or "1000" for pruned
  ...
```

### Resource Allocation

```bash
# Increase file descriptors
echo "xode soft nofile 65536" >> /etc/security/limits.conf
echo "xode hard nofile 65536" >> /etc/security/limits.conf

# Optimize I/O scheduler
echo "kyber" > /sys/block/nvme0n1/queue/scheduler
```

### Caching

```bash
# Enable Wasm caching
xode-parachain \
  --wasm-execution compiled \
  --execution wasm \
  ...
```

## 🌐 Public RPC Service

Want to provide RPC access to community?

### Safe Configuration

```bash
xode-parachain \
  --collator \
  --rpc-cors all \
  --rpc-methods Safe \  # IMPORTANT: Never use "Unsafe"!
  --rpc-max-connections 1000 \
  --rpc-max-payload 10 \
  ...
```

### Reverse Proxy (nginx)

```nginx
upstream xode_rpc {
    server localhost:9944;
}

server {
    listen 443 ssl http2;
    server_name rpc.example.com;
    
    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
    
    location / {
        proxy_pass http://xode_rpc;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
    }
}
```

### Rate Limiting

```nginx
limit_req_zone $binary_remote_addr zone=rpc_limit:10m rate=10r/s;

location / {
    limit_req zone=rpc_limit burst=20;
    ...
}
```

## 🐛 Troubleshooting

### Node Won't Start

```bash
# Check logs
journalctl -u xode-collator -f

# Common issues:
# - Port already in use: Change --port
# - Insufficient storage: Clear old data
# - Corrupted database: Re-sync from scratch
```

### Slow Sync

```bash
# Use snapshot (if available)
wget https://snapshots.xode.net/polkadot-latest.tar.gz
tar xzf polkadot-latest.tar.gz -C /data/xode/

# Increase peer connections
xode-parachain --in-peers 50 --out-peers 50 ...
```

### High Resource Usage

```bash
# Enable pruning
--pruning 1000  # Keep last 1000 blocks

# Reduce Wasm memory
--max-runtime-instances 8
```

## 📚 Resources

**Documentation:**
- [Substrate Collator Guide](https://docs.substrate.io/reference/how-to-guides/parachains/add-a-collator/)
- [Polkadot Collators](https://wiki.polkadot.network/docs/learn-collator)

**Tools:**
- [Substrate Telemetry](https://telemetry.polkadot.io/)
- [Polkadot.js Apps](https://polkadot.js.org/apps/)

**Community:**
- [Telegram](https://t.me/xodenetwork)
- [Discord](https://discord.gg/xode)

## 🎯 Next Steps

- **[Learn about Validators](./validators.md)** - Relay chain security
- **[Node Setup Guide](../development/node-setup.md)** - Detailed installation
- **[Network Architecture](./architecture.md)** - How everything fits together

Ready to run a collator? Join our [Telegram](https://t.me/xodenetwork) for setup support!
