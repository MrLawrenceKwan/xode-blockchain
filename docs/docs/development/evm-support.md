---
title: EVM Support
sidebar_position: 2
description: Explore Xode's planned EVM compatibility for Solidity smart contracts and Ethereum dApp integration.
---

# EVM Support

Xode is planning to add **Ethereum Virtual Machine (EVM)** support, enabling developers to deploy Solidity smart contracts and port Ethereum dApps to the Xode parachain with minimal changes.

:::info
EVM support is currently in the planning phase. This page describes the intended architecture and capabilities. Check the [Xode roadmap](https://github.com/Xode-DAO/xode-blockchain) for status updates.
:::

## Why Add EVM to Xode?

### Developer Onboarding

- **Largest Developer Base**: Solidity is the most widely used smart contract language
- **Existing Ecosystem**: Tens of thousands of Solidity contracts and dApps
- **Familiar Tooling**: Developers can use Remix, Hardhat, Truffle, and other Ethereum tools
- **Lower Barrier**: Easier for Ethereum developers to build on Xode

### DApp Portability

Port existing Ethereum dApps to Xode:
- **DeFi Protocols**: Uniswap, Aave, Compound clones
- **NFT Marketplaces**: OpenSea-style platforms
- **DAOs**: Aragon, Snapshot, governance tools
- **Games**: Blockchain gaming experiences

### Dual-VM Benefits

Run both Wasm (ink!) and EVM (Solidity) on the same chain:
- **Best of Both Worlds**: Use ink! for new contracts, Solidity for legacy
- **Cross-VM Interoperability**: Solidity contracts calling ink! contracts
- **Gradual Migration**: Port Ethereum projects incrementally
- **Innovation**: Experiment with hybrid architectures

## Planned Architecture

### Frontier Integration

Xode will likely use **Parity Frontier**, the Substrate EVM framework:

```mermaid
graph TB
    subgraph "Xode Runtime"
        EVM[EVM Pallet<br/>Solidity Contracts]
        WASM[Contracts Pallet<br/>ink! Contracts]
        ETH[Ethereum Pallet<br/>Ethereum RPC]
        BAL[Balances Pallet]
    end
    
    subgraph "Developer Tools"
        REMIX[Remix IDE]
        HARD[Hardhat]
        WEB3[Web3.js/Ethers.js]
    end
    
    REMIX -->|Deploy| ETH
    HARD -->|Deploy| ETH
    WEB3 -->|Interact| ETH
    ETH --> EVM
    EVM <-->|Call| WASM
    EVM --> BAL
    WASM --> BAL
```

### Key Components

1. **EVM Pallet**: Executes Solidity contracts in an EVM environment
2. **Ethereum Pallet**: Provides Ethereum-compatible RPC endpoints
3. **Unified Accounts**: H160 Ethereum addresses map to Substrate accounts
4. **Gas Compatibility**: Ethereum gas model for EVM transactions

## Developer Experience

### Deploy Solidity Contracts

Use standard Ethereum tooling with Xode RPC endpoints:

```javascript
// hardhat.config.js
module.exports = {
  networks: {
    xode: {
      url: "https://evm-rpc.xode.net", // Future EVM RPC endpoint
      chainId: 9090, // Xode chain ID (TBD)
      accounts: [process.env.PRIVATE_KEY],
    },
  },
  solidity: "0.8.20",
};
```

Deploy as normal:

```bash
npx hardhat deploy --network xode
```

### Interact with Web3.js

Standard Ethereum libraries work out of the box:

```javascript
const { Web3 } = require('web3');
const web3 = new Web3('https://evm-rpc.xode.net');

// Deploy contract
const contract = new web3.eth.Contract(ABI);
const deployed = await contract.deploy({
  data: bytecode,
  arguments: [arg1, arg2],
}).send({ from: account, gas: 5000000 });

// Call function
const result = await deployed.methods.getValue().call();
```

### MetaMask Integration

Add Xode as a custom network in MetaMask:

| Field | Value |
|-------|-------|
| Network Name | Xode Parachain |
| RPC URL | https://evm-rpc.xode.net |
| Chain ID | 9090 (TBD) |
| Symbol | XON |
| Block Explorer | https://evm-explorer.xode.net |

## Cross-VM Interoperability

### Calling ink! from Solidity

Solidity contracts can call ink! contracts using precompiled contracts or a bridge pallet:

```solidity
// Solidity contract calling ink! contract
interface IInkContract {
    function getValue() external view returns (uint256);
}

contract SolidityWrapper {
    IInkContract inkContract;
    
    constructor(address _inkAddress) {
        inkContract = IInkContract(_inkAddress);
    }
    
    function getFromInk() public view returns (uint256) {
        return inkContract.getValue();
    }
}
```

### Calling EVM from ink!

ink! contracts can invoke EVM contracts through the runtime:

```rust
#[ink(message)]
pub fn call_evm_contract(&self, evm_address: [u8; 20]) -> u256 {
    // Call EVM contract through chain extension
    self.env().extension().call_evm(
        evm_address,
        selector,
        input_data,
    )
}
```

:::tip
Cross-VM calls enable powerful hybrid dApps that leverage both Wasm efficiency and Solidity ecosystem.
:::

## Gas and Fees

### Dual Gas Models

- **EVM Transactions**: Use Ethereum-style gas (Gwei pricing)
- **Wasm Transactions**: Use Substrate weight-based fees
- **Unified Fee Token**: Both use XON for transaction fees
- **Conversion**: Runtime automatically converts between gas and weight

### Gas Optimization

EVM contracts on Substrate can be more gas-efficient than Ethereum:
- **No Uncle Blocks**: Lower confirmation times
- **Predictable Finality**: GRANDPA finality is deterministic
- **Optimized Storage**: Substrate storage can be cheaper than Ethereum

## Ethereum Compatibility

### Supported Features

- ✅ Solidity 0.8.x
- ✅ Standard ERC-20, ERC-721, ERC-1155 tokens
- ✅ Ethereum JSON-RPC (eth_*, net_*, web3_*)
- ✅ Events and logs
- ✅ Ethereum transaction format

### Limitations

- ⚠️ No uncle blocks (different consensus)
- ⚠️ Slightly different gas costs for some opcodes
- ⚠️ Block time differs from Ethereum (12s vs Xode's block time)

## Migration Guide

### Porting Ethereum dApps

1. **Test Locally**: Deploy to a local Xode node with EVM enabled
2. **Adjust Gas**: Fine-tune gas limits for Xode's environment
3. **Update RPC**: Point your frontend to Xode's RPC endpoints
4. **Verify Contracts**: Use Xode's block explorer for verification
5. **Monitor**: Watch for edge cases and report issues

### Best Practices

- **Start Simple**: Port simple contracts first, complex protocols later
- **Test Thoroughly**: Substrate EVM has subtle differences from mainnet Ethereum
- **Gas Profiling**: Profile gas usage on Xode testnet
- **Community Support**: Join Xode Discord for migration help

## Roadmap and Status

Current status of EVM support:

| Milestone | Status |
|-----------|--------|
| EVM Pallet Integration | 🔄 Planned |
| Testnet Deployment | 🔄 Planned |
| Ethereum RPC Endpoints | 🔄 Planned |
| Block Explorer | 🔄 Planned |
| Cross-VM Calls | 🔄 Research |
| Mainnet Launch | 🔄 TBD |

:::warning
Check the [Xode GitHub](https://github.com/Xode-DAO/xode-blockchain) for the latest roadmap updates before starting EVM development.
:::

## Learn More

- **Smart Contracts**: Master [ink! contracts on Xode](./smart-contracts.md)
- **Runtime**: Understand [how the runtime works](./runtime.md)
- **Pallets**: Explore [other Xode pallets](./pallets.md)

## Resources

- [Frontier Documentation](https://docs.frontier.io/) — Substrate EVM framework
- [Moonbeam](https://moonbeam.network/) — Reference EVM parachain
- [EVM Pallet](https://github.com/polkadot-evm/frontier) — Frontier GitHub
- [Solidity Docs](https://docs.soliditylang.org/) — Solidity language reference
