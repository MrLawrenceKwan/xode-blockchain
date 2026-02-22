/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */

// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docs: [
    'intro',
    {
      type: 'category',
      label: 'Getting Started',
      collapsed: false,
      items: [
        'getting-started/overview',
        'getting-started/wallets',
        'getting-started/rpc-endpoints',
      ],
    },
    {
      type: 'category',
      label: 'Network',
      collapsed: false,
      items: [
        'network/architecture',
        'network/parachain',
        'network/parachain-slots',
        'network/relay-chain',
        'network/collators',
        'network/validators',
        'network/message-passing',
        'network/bridges',
      ],
    },
    {
      type: 'category',
      label: 'Development',
      collapsed: false,
      items: [
        'development/smart-contracts',
        'development/evm-support',
        'development/asset-hub',
        'development/node-setup',
        'development/pallets',
        'development/runtime',
      ],
    },
    {
      type: 'category',
      label: 'Tokenomics',
      collapsed: false,
      items: [
        'tokenomics/overview',
        'tokenomics/distribution',
        'tokenomics/staking',
        'tokenomics/burn-schedule',
      ],
    },
    {
      type: 'category',
      label: 'Governance',
      collapsed: false,
      items: [
        'governance/overview',
        'governance/treasury',
        'governance/technical-committee',
        'governance/opengov-roadmap',
      ],
    },
    {
      type: 'category',
      label: 'Ecosystem',
      collapsed: false,
      items: [
        'ecosystem/block-scanner',
        'ecosystem/exchanges',
        'ecosystem/defi',
        'ecosystem/partners',
      ],
    },
  ],
};

module.exports = sidebars;
