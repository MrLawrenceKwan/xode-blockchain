---
title: Smart Contracts
sidebar_position: 1
description: Learn how to build and deploy WebAssembly smart contracts on Xode using the ink! framework.
---

# Smart Contracts

Xode supports WebAssembly (Wasm) smart contracts through the **ink!** framework and the Substrate Contracts pallet. This enables developers to write secure, efficient contracts in Rust that compile to Wasm.

## Why ink!?

ink! is a Rust-based embedded domain-specific language (eDSL) for writing smart contracts:

- **Rust Safety**: Leverage Rust's memory safety and type system
- **Wasm Performance**: Compile to efficient WebAssembly bytecode
- **Small Footprint**: Contracts are compact and gas-efficient
- **Familiar Tooling**: Use standard Rust tools (cargo, rustc, IDE support)
- **Growing Ecosystem**: Access libraries, tools, and community support

:::tip
If you're familiar with Solidity, think of ink! as "Solidity meets Rust" — you get the smart contract capabilities with Rust's safety guarantees.
:::

## Your First ink! Contract

Here's a simple storage contract:

```rust
#![cfg_attr(not(feature = "std"), no_std)]

#[ink::contract]
mod simple_storage {
    #[ink(storage)]
    pub struct SimpleStorage {
        value: i32,
    }

    impl SimpleStorage {
        /// Constructor initializes the contract
        #[ink(constructor)]
        pub fn new(init_value: i32) -> Self {
            Self { value: init_value }
        }

        /// Default constructor
        #[ink(constructor)]
        pub fn default() -> Self {
            Self::new(0)
        }

        /// Store a value
        #[ink(message)]
        pub fn set(&mut self, new_value: i32) {
            self.value = new_value;
        }

        /// Retrieve the stored value
        #[ink(message)]
        pub fn get(&self) -> i32 {
            self.value
        }
    }

    #[cfg(test)]
    mod tests {
        use super::*;

        #[ink::test]
        fn default_works() {
            let contract = SimpleStorage::default();
            assert_eq!(contract.get(), 0);
        }

        #[ink::test]
        fn set_get_works() {
            let mut contract = SimpleStorage::new(42);
            assert_eq!(contract.get(), 42);
            contract.set(100);
            assert_eq!(contract.get(), 100);
        }
    }
}
```

## Building and Deploying

### Prerequisites

Install the ink! toolchain:

```bash
# Install Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Add Wasm target
rustup target add wasm32-unknown-unknown

# Install cargo-contract
cargo install cargo-contract --force
```

### Build Your Contract

```bash
# Create new contract project
cargo contract new my_contract
cd my_contract

# Build the contract
cargo contract build

# Output files in target/ink/:
# - my_contract.wasm (contract bytecode)
# - my_contract.json (contract metadata)
# - my_contract.contract (bundle for deployment)
```

### Deploy to Xode

1. **Using Polkadot.js Apps**:
   - Go to Developer → Contracts
   - Click "Upload & deploy code"
   - Select the `.contract` file
   - Set constructor parameters
   - Sign and submit transaction

2. **Using cargo-contract**:

```bash
cargo contract instantiate \
  --constructor new \
  --args 42 \
  --suri //Alice \
  --url wss://rpcnodea01.xode.net/n7yoxCmcIrCF6VziCcDmYTwL8R03a/rpc
```

:::info
Make sure you have XON tokens in your account to pay for deployment gas fees.
:::

## Advanced Contract Features

### Events

Emit events from your contract:

```rust
#[ink(event)]
pub struct ValueChanged {
    #[ink(topic)]
    old_value: i32,
    #[ink(topic)]
    new_value: i32,
}

#[ink(message)]
pub fn set(&mut self, new_value: i32) {
    let old = self.value;
    self.value = new_value;
    
    self.env().emit_event(ValueChanged {
        old_value: old,
        new_value: new_value,
    });
}
```

### Cross-Contract Calls

Call other contracts from your contract:

```rust
#[ink::contract]
mod caller {
    use other_contract::OtherContractRef;

    #[ink(storage)]
    pub struct Caller {
        other: OtherContractRef,
    }

    #[ink(message)]
    pub fn call_other(&self) -> i32 {
        self.other.get_value()
    }
}
```

### Error Handling

Use Rust's Result type for graceful errors:

```rust
#[derive(Debug, PartialEq, Eq, scale::Encode, scale::Decode)]
#[cfg_attr(feature = "std", derive(scale_info::TypeInfo))]
pub enum Error {
    InsufficientBalance,
    Unauthorized,
}

#[ink(message)]
pub fn transfer(&mut self, amount: Balance) -> Result<(), Error> {
    if self.balance < amount {
        return Err(Error::InsufficientBalance);
    }
    self.balance -= amount;
    Ok(())
}
```

## Gas and Fees

Smart contract execution consumes gas:

- **Storage Costs**: Paid per byte stored on-chain
- **Computation**: Paid per instruction executed
- **Rent**: Periodic fee for storage (can be waived with sufficient deposit)

:::warning
Always test gas costs on testnet before deploying to production. Optimize storage usage to reduce costs.
:::

## Future: EVM Support

Xode plans to add EVM compatibility for Solidity contracts:

- **Dual Runtime**: Run both ink! (Wasm) and Solidity (EVM) contracts
- **Ethereum Tooling**: Use Remix, Hardhat, and other Ethereum tools
- **Cross-VM Calls**: ink! contracts calling Solidity contracts and vice versa

Learn more in [EVM Support](./evm-support.md).

## Developer Resources

### Tools

- **cargo-contract**: CLI for building and deploying contracts
- **Contracts UI**: Web interface for contract interaction
- **ink! Analyzer**: VS Code extension for ink! development
- **Substrate Contracts Node**: Local test node for development

### Example Contracts

- [ink! Examples](https://github.com/paritytech/ink-examples) — Official example contracts
- [OpenBrush](https://github.com/Brushfam/openbrush-contracts) — Contract library (like OpenZeppelin)
- [PSP Standards](https://github.com/w3f/PSPs) — Polkadot Standards Proposals for contracts

### Documentation

- [ink! Documentation](https://use.ink/)
- [Substrate Contracts Pallet](https://docs.substrate.io/reference/how-to-guides/parachains/add-contracts-pallet/)
- [Pallet Contracts Source](https://github.com/paritytech/substrate/tree/master/frame/contracts)

## Learn More

- **Runtime**: Understand [how contracts run in the Xode runtime](./runtime.md)
- **Pallets**: Explore [other built-in pallets](./pallets.md)
- **Node Setup**: Learn to [run a local Xode node](./node-setup.md) for development

## Support

Join the Xode developer community:
- [Xode Discord](https://discord.gg/xode) — Get help and share projects
- [GitHub Discussions](https://github.com/Xode-DAO/xode-blockchain/discussions) — Technical Q&A
- [ink! Community](https://t.me/inkathon) — ink! developer chat
