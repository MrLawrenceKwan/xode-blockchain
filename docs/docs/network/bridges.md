---
title: Bridges
sidebar_position: 8
description: Learn how bridges connect Xode to external blockchains like Ethereum, Bitcoin, and other ecosystems beyond Polkadot.
---

# Bridges

Bridges extend Xode's interoperability beyond the Polkadot/Kusama ecosystem, enabling communication with external blockchains like Ethereum, Bitcoin, and other Layer 1 networks.

## What Are Blockchain Bridges?

Bridges are specialized protocols that:

- **Connect Ecosystems**: Link different blockchain networks (e.g., Polkadot ↔ Ethereum)
- **Transfer Assets**: Move tokens between chains (lock-and-mint or burn-and-mint)
- **Pass Messages**: Enable cross-chain smart contract calls
- **Preserve Security**: Validate state transitions on both sides

:::info
While XCMP/HRMP connect parachains within Polkadot, bridges connect Polkadot to entirely separate blockchains.
:::

## Types of Bridges

### Trusted Bridges

Rely on a set of validators or multisig:
- **Fast**: Quick asset transfers
- **Simple**: Easier to implement
- **Trust Assumptions**: Users must trust the bridge operators
- **Example**: Multi-signature wallets, federated bridges

### Trustless Bridges

Use cryptographic proofs and on-chain verification:
- **Secure**: No trusted intermediaries
- **Complex**: Require light clients or complex cryptography
- **Slower**: More on-chain verification needed
- **Example**: Snowbridge (Polkadot ↔ Ethereum)

## Polkadot Bridge Ecosystem

Xode can leverage several bridge projects in the Polkadot ecosystem:

### Snowbridge (Ethereum ↔ Polkadot)

- **Trustless**: Uses light clients for verification
- **Bidirectional**: Assets and messages flow both ways
- **Asset Support**: ERC-20 tokens, ETH, and DOT
- **Status**: Active development, rolling out to production

### Interlay/kBTC (Bitcoin Bridge)

- **Bitcoin Wrapped**: Bridge BTC to Polkadot as kBTC/iBTC
- **Decentralized Vaults**: Collateralized by DOT
- **DeFi Integration**: Use Bitcoin in Polkadot DeFi
- **Parachain**: Operates as a dedicated bridge parachain

### Moonbeam (EVM Compatibility)

While not a pure bridge, Moonbeam provides:
- **EVM Environment**: Run Ethereum contracts on Polkadot
- **XCM Integration**: Connect EVM apps to Xode via XCMP
- **Asset Bridging**: Wrapped assets from Ethereum

## Xode Bridge Integration

Xode can access bridged assets through:

1. **HRMP Channels**: Open channels to bridge parachains (Snowbridge, Interlay)
2. **XCM Asset Transfers**: Receive bridged ETH, BTC, USDC, etc.
3. **Smart Contracts**: Interact with bridged assets via ink! or future EVM support
4. **DeFi Protocols**: Use bridged assets in Xode-based DeFi applications

```mermaid
graph TB
    ETH[Ethereum] <-->|Snowbridge| SP[Snowbridge Parachain]
    BTC[Bitcoin] <-->|Interlay| IP[Interlay Parachain]
    SP <-->|HRMP/XCM| X[Xode Parachain]
    IP <-->|HRMP/XCM| X
    X --> |DeFi Apps| U[Xode Users]
```

## Use Cases for Xode

### Bridged Asset Support

- **Stablecoins**: Accept USDC, USDT from Ethereum
- **Wrapped BTC**: Enable Bitcoin holders to use Xode DeFi
- **ETH**: Bridge Ethereum for gas and collateral
- **ERC-20s**: Support popular Ethereum tokens

### Cross-Ecosystem DeFi

- **Liquidity Provision**: Pool Xode assets with bridged tokens
- **Collateral**: Use bridged BTC/ETH as loan collateral
- **Yield Farming**: Earn rewards with bridged assets on Xode
- **Trading**: DEX pairs with Ethereum and Bitcoin assets

### Developer Opportunities

- **Multi-Chain dApps**: Build apps that span Ethereum, Bitcoin, and Xode
- **Arbitrage**: Take advantage of price differences across chains
- **Liquidity Aggregation**: Combine liquidity from multiple ecosystems

## Security Considerations

:::warning
Bridges introduce additional trust assumptions and risks:
- **Smart Contract Risk**: Bridge contracts can have vulnerabilities
- **Validator Risk**: Trusted bridges depend on honest validators
- **Liquidity Risk**: Bridged assets may have limited liquidity
- **Peg Risk**: Wrapped assets may lose peg to underlying asset
:::

### Best Practices

When using bridged assets on Xode:
- **Verify Bridge**: Understand the bridge's security model
- **Start Small**: Test with small amounts first
- **Diversify**: Don't keep large amounts in bridged assets long-term
- **Monitor**: Watch for bridge exploits and security announcements

## Future of Xode Bridges

Planned developments include:

- **Direct Bridge Support**: Native bridge infrastructure in Xode runtime
- **More Ecosystems**: Bridges to Cosmos, Solana, and other L1s
- **Improved UX**: Seamless bridging through Xode wallet interfaces
- **Bridge Aggregation**: Route through best bridge for each transfer

:::tip
As the Polkadot bridge ecosystem matures, Xode will gain access to a growing universe of assets and liquidity from across Web3.
:::

## Learn More

- **Message Passing**: Understand [XCMP and HRMP](./message-passing.md)
- **Asset Hub**: Explore [Xode's asset hub integration](../development/asset-hub.md)
- **Smart Contracts**: Learn about [building on Xode](../development/smart-contracts.md)

## Resources

- [Snowbridge Documentation](https://docs.snowbridge.network/)
- [Interlay Bitcoin Bridge](https://interlay.io/)
- [Polkadot Bridges Overview](https://wiki.polkadot.network/docs/learn-bridges)
