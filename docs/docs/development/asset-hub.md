---
title: Asset Hub Integration
sidebar_position: 3
description: Learn how Xode integrates with Polkadot/Kusama Asset Hubs for fungible token management and cross-chain asset transfers.
---

# Asset Hub Integration

Xode integrates with Polkadot and Kusama **Asset Hubs** (formerly known as Statemint/Statemine) to provide robust fungible token support and seamless cross-chain asset transfers across the ecosystem.

## What is Asset Hub?

Asset Hub is a system parachain on Polkadot/Kusama that specializes in asset management:

- **Low-Cost Tokens**: Create and manage tokens with minimal fees
- **System Parachain**: No auction required, funded by the relay chain
- **High Performance**: Optimized for asset operations
- **Trust Minimized**: Secured by the full relay chain validator set

:::info
Asset Hub is maintained by Parity and the Polkadot Fellowship as a public good for the entire ecosystem.
:::

## Asset Hub Features

### Fungible Assets (pallet-assets)

Create and manage custom tokens:

- **Easy Creation**: Deploy new tokens with a simple transaction
- **Low Cost**: No gas fees for smart contract execution
- **Metadata**: Attach name, symbol, decimals, and description
- **Supply Control**: Mint, burn, and manage token supply
- **Permissions**: Set admin, issuer, and freezer roles

### Use Cases

- **Stablecoins**: Issue USD-backed tokens
- **Governance Tokens**: Create DAO voting tokens
- **Reward Points**: Loyalty and incentive programs
- **Wrapped Assets**: Represent external assets on Polkadot

## Xode's Asset Strategy

Xode leverages both local and Asset Hub capabilities:

### Local Assets (On Xode)

Using `pallet-assets` on Xode:

```rust
// Create a new asset on Xode
Assets::create(
    origin,
    asset_id,
    admin_account,
    min_balance,
)

// Mint tokens
Assets::mint(
    origin,
    asset_id,
    beneficiary,
    amount,
)
```

**Advantages**:
- Full control over asset logic
- Custom business logic via smart contracts
- No cross-chain latency
- Xode-specific features

### Asset Hub Integration

Transfer assets to/from Asset Hub via XCM:

- **Lower Fees**: Asset Hub has very low transaction costs
- **Ecosystem Reach**: Access all parachains with Asset Hub channels
- **Standardization**: Follow ecosystem-wide asset standards
- **Trust**: Benefit from Asset Hub's security and reliability

## Cross-Chain Asset Transfers

### Sending Assets to Asset Hub

Use XCM to transfer Xode assets to Asset Hub:

```rust
// Transfer XON to Asset Hub
xcmPallet::limitedReserveTransferAssets(
    dest: AssetHub,
    beneficiary: account,
    assets: [(XON, amount)],
    fee_asset_item: 0,
    weight_limit: Unlimited,
)
```

### Receiving Assets from Asset Hub

Asset Hub can send tokens to Xode:

- **Trustless**: Validated by relay chain validators
- **Atomic**: Transfers either complete or revert
- **Event-Driven**: Listen for XCM events on Xode

:::tip
Use Asset Hub as a liquidity hub — send Xode assets there for cross-parachain trading and DeFi.
:::

## Integration Architecture

```mermaid
graph TB
    subgraph "Xode Parachain"
        XA[Xode Assets<br/>pallet-assets]
        XC[XCM Handler]
    end
    
    subgraph "Asset Hub"
        AH[Asset Registry]
        AA[Asset Operations]
    end
    
    subgraph "Other Parachains"
        P1[DeFi Parachain]
        P2[DEX Parachain]
    end
    
    XA <-->|XCM Transfer| XC
    XC <-->|HRMP| AH
    AH <--> AA
    AA <-->|HRMP| P1
    AA <-->|HRMP| P2
```

## Registering Xode Assets on Asset Hub

To list XON or other Xode assets on Asset Hub:

1. **Propose Registration**: Submit governance proposal on Asset Hub
2. **Provide Metadata**: Name, symbol, decimals, description
3. **Set Reserve Location**: Specify Xode as the reserve parachain
4. **Open HRMP Channel**: Ensure Xode ↔ Asset Hub channel is active
5. **Vote**: Asset Hub governance approves the registration

### Asset Metadata Example

```json
{
  "name": "Xode Network Token",
  "symbol": "XON",
  "decimals": 18,
  "deposit": 100000000000,
  "isFrozen": false
}
```

## XCM Asset Transport

Future plans for Xode asset distribution:

### Phase 1: Asset Hub Integration
- Register XON on Polkadot/Kusama Asset Hubs
- Enable HRMP channels
- Support basic transfers

### Phase 2: Multi-Hop Transfers
- Route XON to any parachain via Asset Hub
- Automatic path finding for best routes
- Batched multi-destination transfers

### Phase 3: DeFi Integrations
- List XON on DEX parachains (Hydration, Raydium)
- Enable XON as collateral on lending parachains
- Participate in cross-chain liquidity pools

## Developer Guide

### Creating Assets on Xode

```rust
#[ink::contract]
mod asset_manager {
    use ink::env::call::{build_call, ExecutionInput, Selector};

    #[ink(message)]
    pub fn create_asset(
        &mut self,
        asset_id: u32,
        admin: AccountId,
        min_balance: Balance,
    ) -> Result<(), Error> {
        // Call pallet-assets via chain extension
        build_call::<DefaultEnvironment>()
            .call_type(Call::new(ASSETS_PALLET_ID)
                .exec_input(
                    ExecutionInput::new(Selector::new(CREATE_SELECTOR))
                        .push_arg(asset_id)
                        .push_arg(admin)
                        .push_arg(min_balance)
                ))
            .returns::<Result<(), Error>>()
            .invoke()
    }
}
```

### Transferring Assets via XCM

Use Polkadot.js to transfer assets:

```javascript
const { ApiPromise, WsProvider } = require('@polkadot/api');

const api = await ApiPromise.create({
  provider: new WsProvider('wss://rpcnodea01.xode.net/...'),
});

// Transfer to Asset Hub
await api.tx.polkadotXcm.limitedReserveTransferAssets(
  { V3: { parents: 1, interior: { X1: { Parachain: 1000 } } } }, // Asset Hub
  { V3: { parents: 0, interior: { X1: { AccountId32: { id: beneficiary } } } } },
  {
    V3: [
      {
        id: { Concrete: { parents: 0, interior: 'Here' } },
        fun: { Fungible: amount },
      },
    ],
  },
  0,
  'Unlimited',
).signAndSend(sender);
```

## Security Considerations

:::warning
When integrating with Asset Hub:
- **Test on Testnet**: Always test on Kusama Asset Hub (Kusama testnet) first
- **Monitor Deposits**: Watch for failed XCM transfers
- **Handle Errors**: Implement error handling for cross-chain failures
- **Check Balances**: Verify sufficient balance for XCM fees
:::

### Best Practices

- **Small Amounts First**: Test with minimal amounts
- **Verify Channels**: Ensure HRMP channels are open and active
- **Track XCM Events**: Monitor `xcmpQueue.Success` and `xcmpQueue.Fail` events
- **Fallback Logic**: Handle cases where transfers fail or timeout

## Learn More

- **Message Passing**: Understand [XCMP and HRMP](../network/message-passing.md)
- **Smart Contracts**: Build [contracts that manage assets](./smart-contracts.md)
- **Bridges**: Explore [bridging to external chains](../network/bridges.md)

## Resources

- [Asset Hub Wiki](https://wiki.polkadot.network/docs/learn-asset-hub) — Official documentation
- [pallet-assets](https://paritytech.github.io/substrate/master/pallet_assets/) — Substrate pallet reference
- [XCM Format](https://github.com/paritytech/xcm-format) — XCM specification
- [Asset Hub Subscan](https://assethub-polkadot.subscan.io/) — Block explorer
