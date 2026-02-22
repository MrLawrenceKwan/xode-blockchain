---
title: Built-in Pallets
sidebar_position: 5
description: Overview of Substrate pallets included in the Xode runtime for staking, governance, assets, contracts, and more.
---

# Built-in Pallets

Xode's runtime is composed of modular **pallets** — reusable building blocks that provide specific functionality. This page catalogs the key pallets included in Xode and how developers can use them.

## What Are Pallets?

Pallets are Substrate's equivalent of smart contracts or modules:

- **Modular**: Each pallet handles a specific domain (balances, staking, etc.)
- **Composable**: Pallets can call each other and share types
- **Upgradeable**: Add, remove, or modify pallets via runtime upgrades
- **Type-Safe**: Written in Rust with compile-time guarantees

:::info
Xode inherits many pallets from Substrate's FRAME library and adds custom pallets for parachain-specific features.
:::

## Core System Pallets

### System (`frame_system`)

The foundation of every Substrate runtime:

- **Account Management**: Nonce, refcount, account data
- **Block Metadata**: Block number, hash, timestamp
- **Events**: Event emission and storage
- **Extrinsic Handling**: Transaction validation and execution

**Key Calls**:
- `remark()` — Add a note on-chain
- `set_code()` — Runtime upgrade (via governance)

### Timestamp (`pallet_timestamp`)

Provides block timestamps:

- **Block Time**: Unix timestamp for each block
- **Minimum Period**: Enforces minimum time between blocks
- **Validator Agreement**: Validators agree on timestamp

**Usage**:
```rust
let now = <pallet_timestamp::Pallet<T>>::get();
```

### Balances (`pallet_balances`)

Native token (XON) management:

- **Transfers**: Send XON between accounts
- **Existential Deposit**: Minimum balance to keep account alive
- **Locks**: Freeze balances for staking, voting, etc.

**Key Calls**:
- `transfer(dest, amount)` — Send XON
- `transfer_keep_alive(dest, amount)` — Transfer without killing sender
- `set_balance(who, new_free)` — Governance-only balance update

## Parachain Pallets

### Parachain System (`cumulus_pallet_parachain_system`)

Core parachain functionality:

- **Relay Chain Interface**: Communicate with Polkadot/Kusama
- **Block Validation**: Submit blocks to relay chain validators
- **Downward Messages**: Receive messages from relay chain
- **HRMP**: Horizontal message passing with other parachains

### XCM (`pallet_xcm`)

Cross-chain messaging:

- **Asset Transfers**: Send/receive assets to/from other parachains
- **Remote Execution**: Execute calls on other chains
- **Teleport/Reserve Transfer**: Different asset transfer strategies

**Key Calls**:
- `reserve_transfer_assets()` — Transfer assets via reserve
- `teleport_assets()` — Teleport assets (if trusted)

**Example**:
```rust
xcmPallet::reserve_transfer_assets(
    origin,
    dest: MultiLocation::new(1, X1(Parachain(2000))),
    beneficiary,
    assets,
    fee_asset_item: 0,
)
```

## Consensus & Staking Pallets

### Collator Selection (`pallet_collator_selection`)

Manage collator set:

- **Candidate Registration**: Register to become a collator
- **Bond Requirement**: Minimum stake to join candidate pool
- **Invulnerables**: Always-included collators (governance-set)
- **Session Rotation**: Update active collator set each session

**Key Calls**:
- `register_as_candidate()` — Join collator pool
- `leave_intent()` — Exit collator pool
- `set_desired_candidates(count)` — Set max collators (governance)

### Session (`pallet_session`)

Session key management:

- **Key Rotation**: Update validator/collator keys
- **Session Length**: Configure session duration
- **Key Storage**: Map accounts to session keys

### Authorship (`pallet_authorship`)

Track block authors:

- **Block Rewards**: Identify who produced each block
- **Uncle Tracking**: Handle uncle blocks (if applicable)

## Governance Pallets

### Treasury (`pallet_treasury`)

Manage on-chain funds:

- **Spend Proposals**: Request funding for projects
- **Tip System**: Reward community contributors
- **Burn**: Destroy a portion of treasury periodically

**Key Calls**:
- `propose_spend(value, beneficiary)` — Propose spending
- `approve_proposal(id)` — Council approves proposal

### Collective (`pallet_collective`)

DAO-style voting for councils:

- **Motions**: Propose and vote on proposals
- **Thresholds**: Set required approval percentage
- **Multiple Instances**: Technical Committee, Treasury Council

**Used For**:
- Technical Committee votes
- Treasury Council approvals

:::tip
Xode uses two collectives: Treasury Council for funding and Technical Committee for emergency actions.
:::

## Asset & Contract Pallets

### Assets (`pallet_assets`)

Fungible token management:

- **Token Creation**: Issue new tokens on Xode
- **Metadata**: Name, symbol, decimals
- **Supply Control**: Mint, burn, transfer
- **Roles**: Admin, issuer, freezer

**Key Calls**:
- `create(id, admin, min_balance)` — Create new asset
- `mint(id, beneficiary, amount)` — Mint tokens
- `transfer(id, target, amount)` — Transfer asset

**Example**:
```rust
Assets::create(
    origin,
    asset_id: 42,
    admin: account_id,
    min_balance: 1,
)
```

### Contracts (`pallet_contracts`)

WebAssembly smart contracts:

- **ink! Support**: Deploy and execute ink! contracts
- **Gas Metering**: Prevent infinite loops
- **Storage Rent**: Pay for on-chain storage
- **Contract Calls**: Contracts calling contracts

**Key Calls**:
- `instantiate_with_code()` — Deploy new contract
- `call()` — Execute contract function

See [Smart Contracts](./smart-contracts.md) for detailed guide.

## Utility Pallets

### Utility (`pallet_utility`)

Batch and derivative calls:

- **Batch**: Execute multiple calls in one transaction
- **Batch All**: Revert all if any fails
- **As Derivative**: Execute as a derived account

**Example**:
```rust
Utility::batch(
    origin,
    calls: vec![
        Call::Balances(transfer(alice, 100)),
        Call::Balances(transfer(bob, 200)),
    ],
)
```

### Multisig (`pallet_multisig`)

Multi-signature accounts:

- **Threshold**: Require M of N signers
- **Timelock**: Optional delay for execution
- **Approval Tracking**: Track who has signed

### Proxy (`pallet_proxy`)

Delegate account permissions:

- **Proxy Types**: Any, NonTransfer, Governance, Staking
- **Revocable**: Remove proxy access anytime
- **Announcements**: Pre-announce sensitive calls

## Identifying Available Pallets

### Query Runtime Metadata

```javascript
const { ApiPromise, WsProvider } = require('@polkadot/api');

const api = await ApiPromise.create({
  provider: new WsProvider('wss://rpcnodea01.xode.net/...'),
});

// List all pallets
const metadata = await api.rpc.state.getMetadata();
console.log(Object.keys(api.tx)); // All pallet names
```

### Check Pallet Versions

```bash
# In substrate source
grep "version" runtime/src/lib.rs
```

## Custom Xode Pallets

Xode may include custom pallets for:

- **Parachain-Specific Features**: Unique tokenomics, burning schedule
- **Integration Logic**: Bridge interfaces, oracle connections
- **Governance Extensions**: DAO-specific voting mechanisms

:::info
Check the [Xode runtime source](https://github.com/Xode-DAO/xode-blockchain/tree/main/runtime) for the complete list of included pallets.
:::

## Building Custom Pallets

Developers can create custom pallets:

```rust
#[frame_support::pallet]
pub mod pallet {
    use frame_support::pallet_prelude::*;
    use frame_system::pallet_prelude::*;

    #[pallet::config]
    pub trait Config: frame_system::Config {
        type RuntimeEvent: From<Event<Self>> + IsType<<Self as frame_system::Config>::RuntimeEvent>;
    }

    #[pallet::pallet]
    pub struct Pallet<T>(_);

    #[pallet::storage]
    pub type MyStorage<T> = StorageValue<_, u32, ValueQuery>;

    #[pallet::call]
    impl<T: Config> Pallet<T> {
        #[pallet::weight(10_000)]
        pub fn set_value(origin: OriginFor<T>, value: u32) -> DispatchResult {
            ensure_signed(origin)?;
            MyStorage::<T>::put(value);
            Ok(())
        }
    }
}
```

**Learn More**: [Substrate Pallet Development](https://docs.substrate.io/build/custom-pallets/)

## Pallet Interactions

### From Smart Contracts

ink! contracts can call pallets via chain extensions:

```rust
#[ink(message)]
pub fn transfer_via_pallet(&self, to: AccountId, amount: Balance) {
    self.env().extension().balances_transfer(to, amount)
}
```

### From Extrinsics

Direct pallet calls via transactions:

```javascript
await api.tx.balances.transfer(dest, amount).signAndSend(sender);
```

### From Other Pallets

Pallets calling pallets:

```rust
<pallet_balances::Pallet<T>>::transfer(
    origin,
    dest,
    amount,
)
```

## Learn More

- **Runtime**: Understand [how pallets compose the runtime](./runtime.md)
- **Smart Contracts**: Build [contracts that use pallets](./smart-contracts.md)
- **Governance**: Explore [governance pallets in detail](../governance/overview.md)

## Resources

- [FRAME Pallets](https://docs.substrate.io/reference/frame-pallets/) — Official pallet catalog
- [Pallet Development](https://docs.substrate.io/build/custom-pallets/) — Build your own
- [Xode Runtime Source](https://github.com/Xode-DAO/xode-blockchain/tree/main/runtime) — See Xode's pallets
