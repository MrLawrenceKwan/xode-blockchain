// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const lightCodeTheme = require('prism-react-renderer').themes.github;
const darkCodeTheme = require('prism-react-renderer').themes.dracula;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Xode Documentation',
  tagline: 'Polkadot & Kusama Parachain - Smart Contracts, DeFi, and Web3 Infrastructure',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://xode-dao.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/xode-blockchain/',

  // GitHub pages deployment config.
  organizationName: 'Xode-DAO', // Usually your GitHub org/user name.
  projectName: 'xode-blockchain', // Usually your repo name.
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  markdown: {
    mermaid: true,
  },
  themes: ['@docusaurus/theme-mermaid'],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: 'https://github.com/Xode-DAO/xode-blockchain/tree/main/docs/',
          showLastUpdateTime: true,
        },
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/xode-social-card.jpg',
      navbar: {
        title: 'Xode',
        logo: {
          alt: 'Xode Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'docs',
            position: 'left',
            label: 'Documentation',
          },
          {
            href: 'https://xode.net',
            label: 'Website',
            position: 'right',
          },
          {
            href: 'https://github.com/Xode-DAO/xode-blockchain',
            label: 'GitHub',
            position: 'right',
          },
          {
            href: 'https://node.xode.net',
            label: 'Block Scanner',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Documentation',
            items: [
              {
                label: 'Getting Started',
                to: '/getting-started/overview',
              },
              {
                label: 'Network Architecture',
                to: '/network/architecture',
              },
              {
                label: 'Development',
                to: '/development/smart-contracts',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'Telegram',
                href: 'https://t.me/xodenetwork',
              },
              {
                label: 'Twitter',
                href: 'https://twitter.com/xodenetwork',
              },
              {
                label: 'Discord',
                href: 'https://discord.gg/xode',
              },
            ],
          },
          {
            title: 'Resources',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/Xode-DAO/xode-blockchain',
              },
              {
                label: 'Block Scanner',
                href: 'https://node.xode.net',
              },
              {
                label: 'CoinMarketCap',
                href: 'https://coinmarketcap.com/currencies/xode/',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Xode Foundation DAO. Built with Docusaurus.`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
        additionalLanguages: ['rust', 'toml', 'bash'],
      },
      algolia: {
        // The application ID provided by Algolia
        appId: 'YOUR_APP_ID',
        // Public API key: it is safe to commit it
        apiKey: 'YOUR_SEARCH_API_KEY',
        indexName: 'xode-docs',
        // Optional: see doc section below
        contextualSearch: true,
        // Optional: Algolia search parameters
        searchParameters: {},
        // Optional: path for search page that enabled by default (`false` to disable it)
        searchPagePath: 'search',
      },
    }),
};

module.exports = config;
