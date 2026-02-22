---
title: Runtime Architecture
sidebar_position: 6
description: Understand Xode's runtime architecture, FRAME composition, and how pallets work together to create blockchain functionality.
---

# Runtime Architecture

The **runtime** is the core business logic of the Xode blockchain — the state transition function that defines how blocks are processed, transactions are validated, and state is updated.

## What is a Runtime?

In Substrate terminology, the runtime is:

- **The Brain**: All blockchain logic lives here
- **WebAssembly**: Compiled to Wasm for portability and upgradability
- **Deterministic**: Same inputs always produce same outputs
- **Upgradeable**: Can be replaced without a hard fork

:::tip
Think of the runtime as the "smart contract" of the blockchain itself — it defines all the rules, and it can be upgraded via governance.
:::

## Runtime vs. Node

Substrate separates concerns between runtime and node:

| Component | Responsibility |
|-----------|----------------|
| **Runtime** | State transition logic, transaction validation |
| **Node** | Networking, consensus, RPC, database |

This separation enables:
- **Forkless Upgrades**: Replace runtime without restarting node
- **Reusable Node**: Same node binary for different runtimes
- **Wasm Execution**: Runtime runs in a sandboxed Wasm VM

```mermaid
graph TB
    subgraph "Node (Native Binary)"
        N[Network Layer]
        C[Consensus Engine]
        DB[Database]
        RPC[RPC Server]
    end
    
    subgraph "Runtime (WebAssembly)"
        P1[Balances Pallet]
        P2[Staking Pallet]
        P3[Governance Pallet]
        P4[Contracts Pallet]
        SYS[System Pallet]
    end
    
    N --> SYS
    C --> SYS
    RPC --> SYS
    SYS --> P1
    SYS --> P2
    SYS --> P3
    SYS --> P4
    P1 <--> P2
    P2 <--> P3
    SYS --> DB
```

## FRAME: Framework for Runtime Aggregation

Xode's runtime is built with **FRAME**, Substrate's modular runtime framework:

- **Pallets**: Composable modules (like lego blocks)
- **Macros**: Rust macros reduce boilerplate
- **Type Safety**: Strong typing prevents bugs
- **Benchmarking**: Built-in weight calculation

### Pallet Composition

The runtime is an aggregate of pallets:

```rust
// Simplified runtime structure
construct_runtime!(
    pub enum Runtime where
        Block = Block,
        NodeBlock = opaque::Block,
        UncheckedExtrinsic = UncheckedExtrinsic,
    {
        System: frame_system,
        Timestamp: pallet_timestamp,
        Balances: pallet_balances,
        TransactionPayment: pallet_transaction_payment,
        
        // Parachain
        ParachainSystem: cumulus_pallet_parachain_system,
        ParachainInfo: parachain_info,
        
        // Governance
        Treasury: pallet_treasury,
        Council: pallet_collective::<Instance1>,
        TechnicalCommittee: pallet_collective::<Instance2>,
        
        // Assets & Contracts
        Assets: pallet_assets,
        Contracts: pallet_contracts,
        
        // Consensus
        CollatorSelection: pallet_collator_selection,
        Session: pallet_session,
        Authorship: pallet_authorship,
        
        // XCM
        XcmpQueue: cumulus_pallet_xcmp_queue,
        PolkadotXcm: pallet_xcm,
        
        // Utility
        Utility: pallet_utility,
        Multisig: pallet_multisig,
    }
);
```

Each pallet brings its own:
- **Storage**: Persistent state (balances, stakes, etc.)
- **Calls**: User-callable functions (extrinsics)
- **Events**: Notifications emitted during execution
- **Errors**: Typed error handling

## State Transition Function

The runtime implements the state transition function:

```
state_transition(state, block) → new_state
```

For each block:

1. **Initialize**: Set block number, timestamp, etc.
2. **Execute Extrinsics**: Process each transaction in order
3. **On Finalize**: Clean up, emit events
4. **Commit**: Persist new state to database

### Extrinsic Lifecycle

```mermaid
sequenceDiagram
    participant U as User
    participant N as Node
    participant R as Runtime
    participant S as Storage
    
    U->>N: Submit Transaction
    N->>R: Validate (pre-dispatch)
    R-->>N: Accept/Reject
    N->>N: Add to transaction pool
    N->>R: Execute block
    R->>R: Dispatch extrinsic
    R->>S: Update state
    R-->>N: Events & result
    N-->>U: Transaction finalized
```

## Runtime Upgrades

One of Substrate's killer features: **forkless upgrades**.

### How It Works

1. **New Runtime**: Compile new runtime to Wasm
2. **Governance**: Propose upgrade via `set_code()` call
3. **Vote**: Council/democracy approves
4. **Enactment**: Runtime Wasm is replaced on-chain
5. **Migration**: Optional storage migrations run
6. **Activation**: Next block uses new runtime

:::info
No node restart required. No hard fork. No coordination chaos. Just governance-approved, seamless upgrades.
:::

### Runtime Versioning

```rust
pub const VERSION: RuntimeVersion = RuntimeVersion {
    spec_name: create_runtime_str!("xode"),
    impl_name: create_runtime_str!("xode"),
    authoring_version: 1,
    spec_version: 100,
    impl_version: 1,
    apis: RUNTIME_API_VERSIONS,
    transaction_version: 1,
    state_version: 0,
};
```

- **spec_version**: Incremented for breaking changes
- **transaction_version**: Incremented for transaction format changes
- **impl_version**: Incremented for non-breaking optimizations

Nodes check `spec_version` to ensure compatibility.

## Weights and Fees

Every extrinsic has a **weight** — a measure of computational cost:

- **Benchmarked**: Actual hardware execution measured
- **Two Dimensions**: Time and storage
- **Fee Calculation**: Weight → Fee in XON

### Example Weight

```rust
#[pallet::weight(T::WeightInfo::transfer())]
pub fn transfer(
    origin: OriginFor<T>,
    dest: T::AccountId,
    value: T::Balance,
) -> DispatchResult {
    // ...
}
```

### Fee Formula

```
fee = base_fee + (weight * weight_to_fee) + length_fee + tip
```

- **base_fee**: Flat per-transaction fee
- **weight_to_fee**: Converts weight to currency
- **length_fee**: Cost for transaction size in bytes
- **tip**: Optional priority tip

## Storage

Runtime state is stored in a key-value database:

### Storage Types

```rust
// Simple value
#[pallet::storage]
pub type MyValue<T> = StorageValue<_, u32, ValueQuery>;

// Map: key → value
#[pallet::storage]
pub type Balances<T: Config> = StorageMap<
    _,
    Blake2_128Concat,
    T::AccountId,
    Balance,
    ValueQuery,
>;

// Double map: (key1, key2) → value
#[pallet::storage]
pub type Stakes<T: Config> = StorageDoubleMap<
    _,
    Blake2_128Concat, T::AccountId,
    Blake2_128Concat, EraIndex,
    Balance,
    ValueQuery,
>;
```

### Storage Costs

Storage is expensive:
- **Deposit**: Pay to store data
- **Reclaim**: Get deposit back when data is removed

:::warning
Minimize storage usage in smart contracts and pallets. Use off-chain storage or IPFS for large data.
:::

## Runtime APIs

The runtime exposes APIs for the node and external clients:

```rust
impl_runtime_apis! {
    impl sp_api::Core<Block> for Runtime {
        fn version() -> RuntimeVersion {
            VERSION
        }
        
        fn execute_block(block: Block) {
            Executive::execute_block(block);
        }
    }
    
    impl sp_block_builder::BlockBuilder<Block> for Runtime {
        fn apply_extrinsic(extrinsic: ExtrinsicOf<Block>) -> ApplyExtrinsicResult {
            Executive::apply_extrinsic(extrinsic)
        }
    }
    
    // ... many more APIs
}
```

Clients call these via RPC:
- `state_call("Core_version", [])`
- `state_call("AccountNonceApi_account_nonce", [account_id])`

## Genesis Configuration

The runtime's initial state is defined in the genesis config:

```rust
GenesisConfig {
    system: SystemConfig { code: wasm_binary.to_vec() },
    balances: BalancesConfig {
        balances: vec![
            (alice, 1_000_000 * XON),
            (bob, 500_000 * XON),
        ],
    },
    collator_selection: CollatorSelectionConfig {
        invulnerables: vec![alice, bob],
        candidacy_bond: 100 * XON,
        desired_candidates: 10,
    },
    // ...
}
```

## Benchmarking Weights

Accurate weights are critical for security and performance:

```bash
# Run benchmarks
./target/release/xode-blockchain benchmark pallet \
  --chain dev \
  --pallet pallet_balances \
  --extrinsic '*' \
  --steps 50 \
  --repeat 20 \
  --output runtime/src/weights/
```

Generates weight functions:

```rust
pub fn transfer() -> Weight {
    Weight::from_parts(50_000_000, 0)
        .saturating_add(T::DbWeight::get().reads(1))
        .saturating_add(T::DbWeight::get().writes(1))
}
```

## Runtime Development Workflow

1. **Add Pallet**: Include new pallet in `Cargo.toml`
2. **Configure**: Implement pallet's `Config` trait
3. **Construct**: Add to `construct_runtime!` macro
4. **Test**: Write unit and integration tests
5. **Benchmark**: Generate accurate weights
6. **Build**: Compile to Wasm
7. **Upgrade**: Deploy via governance

:::tip
Use a local dev chain for rapid iteration. Changes to runtime require recompilation, but the dev chain restarts instantly.
:::

## Learn More

- **Pallets**: Explore [built-in pallets](./pallets.md)
- **Smart Contracts**: Understand [how contracts interact with runtime](./smart-contracts.md)
- **Node Setup**: Learn to [build and run the runtime](./node-setup.md)

## Resources

- [Substrate Runtime Development](https://docs.substrate.io/build/runtime-storage/) — Official guide
- [FRAME Documentation](https://docs.substrate.io/reference/frame-pallets/) — Pallet reference
- [Runtime Upgrades](https://docs.substrate.io/maintain/runtime-upgrades/) — Upgrade guide
- [Xode Runtime Source](https://github.com/Xode-DAO/xode-blockchain/tree/main/runtime) — Xode's runtime code
