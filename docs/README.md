# Xode Blockchain Documentation

Welcome to the official documentation repository for **Xode Blockchain** — a Polkadot and Kusama parachain focused on smart contracts, DeFi, and Web3 infrastructure.

## 🚀 About Xode

Xode is a next-generation blockchain built on Substrate, operating as a parachain on both Polkadot and Kusama networks. Our mission is to provide developers and users with a secure, scalable, and interoperable platform for decentralized applications.

**Key Features:**
- **Dual Parachain**: Deployed on both Kusama (ID: 3344) and Polkadot (ID: 3417)
- **Smart Contracts**: ink! support with future EVM compatibility
- **Asset Hub**: Native multi-asset support via pallet-assets
- **Proof-of-Stake**: 4% annual staking rewards
- **Governance**: Treasury Council & Technical Committee
- **Audited**: CertiK AA rating

## 📖 Documentation

This documentation is built with [Docusaurus 3](https://docusaurus.io/) and covers:

- **Getting Started**: Wallets, RPC endpoints, and basic setup
- **Network Architecture**: Parachain design, collators, validators, and relay chain integration
- **Development**: Smart contract development, node setup, pallets, and runtime
- **Tokenomics**: XON token distribution, staking, and burn schedule
- **Governance**: DAO structure, treasury, and OpenGov roadmap
- **Ecosystem**: Block scanner, exchanges, DeFi integrations, and partners

## 🛠️ Contributing

We welcome contributions from the community! Here's how you can help:

### Prerequisites

- Node.js 18+ and npm
- Git
- Basic knowledge of Markdown

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/Xode-DAO/xode-blockchain.git
   cd xode-blockchain/docs
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   
   This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

4. **Build for production**
   ```bash
   npm run build
   ```
   
   This command generates static content into the `build` directory and can be served using any static contents hosting service.

### Making Changes

1. **Fork the repository** on GitHub
2. **Create a new branch** for your changes
   ```bash
   git checkout -b docs/your-feature-name
   ```
3. **Make your changes** following our style guide
4. **Test locally** with `npm start`
5. **Build to verify** with `npm run build`
6. **Commit your changes** with a descriptive message
   ```bash
   git commit -m "docs: add tutorial for XCM integration"
   ```
7. **Push to your fork** and create a Pull Request

### Style Guide

- Use clear, concise language
- Include code examples where appropriate
- Add Mermaid diagrams for complex concepts
- Use admonitions (:::tip, :::warning, :::info) to highlight important information
- Include proper frontmatter with title, sidebar_position, and description
- Verify all links work before submitting

### Documentation Structure

```
docs/
├── intro.md
├── getting-started/
├── network/
├── development/
├── tokenomics/
├── governance/
└── ecosystem/
```

Each section should:
- Have a clear purpose and audience
- Include practical examples
- Link to related pages
- Be kept up-to-date with network changes

## 📝 Content Guidelines

### What to Include

✅ **Accurate technical information** from official sources  
✅ **Step-by-step tutorials** for common tasks  
✅ **Code examples** with explanations  
✅ **Architecture diagrams** using Mermaid  
✅ **Links to external resources** (GitHub, explorers, wallets)  
✅ **Updates** as the network evolves  

### What to Avoid

❌ Outdated information  
❌ Promotional language  
❌ Unverified claims  
❌ Broken links  
❌ Duplicate content  

## 🐛 Reporting Issues

Found a problem with the documentation? Please [open an issue](https://github.com/Xode-DAO/xode-blockchain/issues) with:

- Clear description of the problem
- Page URL or file path
- Suggested correction (if applicable)
- Screenshots (if relevant)

## 📜 License

This documentation is licensed under [MIT License](LICENSE).

## 🔗 Links

- **Website**: [xode.net](https://xode.net)
- **Block Scanner**: [node.xode.net](https://node.xode.net)
- **GitHub**: [github.com/Xode-DAO](https://github.com/Xode-DAO)
- **Telegram**: [t.me/xodenetwork](https://t.me/xodenetwork)
- **Twitter**: [twitter.com/xodenetwork](https://twitter.com/xodenetwork)

## 💬 Get Help

Need assistance? Reach out through:

- GitHub Issues for documentation problems
- Telegram community for general questions
- Discord for developer discussions
- Email: support@xode.net

---

**Built with ❤️ by the Xode community**
