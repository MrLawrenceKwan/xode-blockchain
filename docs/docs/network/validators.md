---
title: Validators
sidebar_position: 6
description: Learn about validators in the Xode network and their role in securing the Polkadot/Kusama relay chain and validating parachain blocks.
---

# Validators

Validators are a critical component of the Polkadot/Kusama ecosystem, responsible for securing the relay chain and validating parachain blocks. While Xode operates as a parachain with its own collators, understanding validators is essential for grasping the broader security model.

## Role in the Network

Validators perform several crucial functions:

- **Block Finalization**: Validate and finalize blocks on the Relay Chain using the GRANDPA finality gadget
- **Parachain Validation**: Verify state transitions submitted by parachain collators (including Xode)
- **Consensus Participation**: Participate in the BABE consensus mechanism to produce relay chain blocks
- **Network Security**: Stake DOT (Polkadot) or KSM (Kusama) as economic security

:::info
Validators are part of the Relay Chain infrastructure, not specific to Xode. Xode's collators produce blocks that validators then verify.
:::

## Validator Workflow

```mermaid
sequenceDiagram
    participant C as Xode Collator
    participant V as Validator
    participant RC as Relay Chain
    
    C->>V: Submit parachain block
    V->>V: Validate state transition
    V->>RC: Include in relay chain block
    RC->>RC: Finalize block (GRANDPA)
    RC-->>C: Block finalized
```

## Staking Requirements

Validators must stake a significant amount of the relay chain's native token:

| Network | Token | Typical Stake |
|---------|-------|---------------|
| Polkadot | DOT | 1.8M+ DOT |
| Kusama | KSM | 10K+ KSM |

:::warning
Validator staking requirements are very high and change based on network conditions. Only serious infrastructure operators should consider running validators.
:::

## How Validators Validate Parachains

1. **Random Assignment**: Validators are randomly assigned to validator groups
2. **Parachain Attestation**: Assigned validators check parachain blocks (including Xode's)
3. **Availability**: Ensure parachain block data is available across the network
4. **Disputes**: Other validators can challenge invalid attestations
5. **Slashing**: Malicious or negligent validators lose staked tokens

## Xode's Relationship with Validators

As a parachain, Xode benefits from validator security without running its own validators:

- **Shared Security**: Xode inherits security from the full Polkadot/Kusama validator set
- **Economic Finality**: Blocks are finalized by validators with billions in staked value
- **No Validator Costs**: Xode only needs to run collators, not expensive validator infrastructure
- **Trustless Validation**: Validators verify Xode blocks without needing to trust Xode collators

:::tip
This shared security model is one of the key advantages of being a parachain. Xode gets enterprise-grade security without the cost of bootstrapping its own validator network.
:::

## Learn More

- **Collators**: Understand [how Xode's collators work](./collators.md)
- **Relay Chain**: Learn about [the Relay Chain architecture](./relay-chain.md)
- **Parachain**: Explore [Xode's parachain structure](./parachain.md)

## Resources

- [Polkadot Validators Guide](https://wiki.polkadot.network/docs/learn-validator)
- [Kusama Validator Requirements](https://guide.kusama.network/docs/maintain-guides-how-to-validate-kusama/)
- [GRANDPA Finality](https://wiki.polkadot.network/docs/learn-consensus#finality-gadget-grandpa)
