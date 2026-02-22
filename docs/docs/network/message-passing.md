---
title: Cross-Chain Message Passing
sidebar_position: 7
description: Explore XCMP, HRMP, and VMP protocols that enable secure cross-chain communication between Xode and other parachains.
---

# Cross-Chain Message Passing

Cross-chain message passing enables Xode to communicate with other parachains and the relay chain, unlocking interoperability for assets, data, and function calls across the Polkadot/Kusama ecosystem.

## Message Passing Protocols

Polkadot implements several protocols for cross-chain communication:

### XCMP (Cross-Chain Message Passing)

The full XCMP protocol is the ultimate vision for parachain communication:

- **Direct Channels**: Parachains communicate directly without relay chain bottlenecks
- **Scalable**: Designed to handle thousands of parachains
- **Trustless**: Messages are verified by relay chain validators
- **Future Implementation**: XCMP is still under development; HRMP is used meanwhile

:::info
XCMP is the long-term solution for parachain messaging. Currently, Xode uses HRMP as the interim protocol.
:::

### HRMP (Horizontal Relay-routed Message Passing)

HRMP is the current implementation for cross-chain messaging:

- **Relay Chain Routing**: Messages pass through the relay chain for validation
- **Channel-based**: Parachains open dedicated channels to communicate
- **Production Ready**: Actively used by Xode and other parachains today
- **Bridge to XCMP**: Will migrate to full XCMP when available

```mermaid
graph LR
    A[Xode Parachain] -->|HRMP Message| B[Relay Chain]
    B -->|Route & Validate| C[Destination Parachain]
    C -->|Response| B
    B -->|Response| A
```

### VMP (Vertical Message Passing)

VMP enables communication between parachains and the relay chain:

- **UMP (Upward)**: Parachains send messages to the relay chain
- **DMP (Downward)**: Relay chain sends messages to parachains
- **Governance**: Used for parachain governance and system updates
- **Staking**: Enables relay chain staking from parachains

## XCM (Cross-Consensus Messaging)

XCM is the **format** for cross-chain messages, while XCMP/HRMP are the **transport** protocols:

- **Consensus-Agnostic**: Works across different blockchain designs
- **Composable Instructions**: Messages are programs that execute on destination chains
- **Asset Transfers**: Primary use case for moving tokens between chains
- **Remote Execution**: Execute functions on other parachains

:::tip
Think of XCM as the "language" and HRMP/XCMP as the "postal service" for cross-chain communication.
:::

## Xode Message Passing Use Cases

### Cross-Chain Asset Transfers

Transfer XON tokens and other assets to:
- Polkadot Asset Hub (formerly Statemint)
- Kusama Asset Hub (formerly Statemine)
- Other parachains with open channels

### DeFi Integrations

- **Liquidity Pools**: Route XON to DEX parachains like Hydration
- **Lending**: Collateralize XON on lending parachains
- **Staking Derivatives**: Participate in liquid staking across chains

### Data and Governance

- **Oracle Data**: Receive price feeds from oracle parachains
- **Governance Signals**: Coordinate with relay chain governance
- **Identity**: Share identity data across parachains

## Opening HRMP Channels

To communicate with another parachain, Xode must:

1. **Propose Channel**: Submit governance proposal to open channel
2. **Accept Channel**: Destination parachain accepts the channel
3. **Deposit**: Lock DOT/KSM as channel deposit
4. **Activate**: Channel becomes active after acceptance

:::warning
Opening HRMP channels requires governance approval and a deposit of relay chain tokens (DOT/KSM).
:::

## Security Model

Cross-chain messages are secured by:

- **Validator Attestation**: Relay chain validators verify all cross-chain messages
- **Economic Security**: Backed by the full validator stake (billions in value)
- **Message Ordering**: HRMP ensures correct message sequencing
- **Dispute Resolution**: Validators can challenge invalid messages

## Future: Full XCMP

When XCMP v1 launches, Xode will benefit from:

- **Lower Latency**: Direct parachain-to-parachain communication
- **Higher Throughput**: No relay chain bottleneck
- **Reduced Costs**: Less relay chain computation required
- **Better Scalability**: Support for thousands of active channels

## Learn More

- **Bridges**: Understand [bridging to external chains](./bridges.md)
- **Asset Hub**: Explore [Xode's asset hub integration](../development/asset-hub.md)
- **Architecture**: Review [Xode's network architecture](./architecture.md)

## Resources

- [XCM Documentation](https://wiki.polkadot.network/docs/learn-xcm)
- [HRMP Channels Guide](https://wiki.polkadot.network/docs/learn-xcm-transport#hrmp)
- [Cross-Chain Transfers](https://wiki.polkadot.network/docs/learn-teleport)
