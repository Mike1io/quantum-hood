import { connectorsForWallets, Wallet } from '@rainbow-me/rainbowkit';
import { createConfig, http } from 'wagmi';
import { defineChain } from 'viem';
import { injected } from 'wagmi/connectors';

// Robinhood Chain Mainnet Definition (Arbitrum Orbit / Nitro L2)
export const robinhoodChain = defineChain({
  id: 4663,
  name: 'Robinhood Chain',
  nativeCurrency: {
    decimals: 18,
    name: 'Ether',
    symbol: 'ETH',
  },
  rpcUrls: {
    default: {
      http: ['https://rpc.mainnet.chain.robinhood.com'],
    },
    public: {
      http: ['https://rpc.mainnet.chain.robinhood.com'],
    },
  },
  blockExplorers: {
    default: {
      name: 'Robinhood Chain Explorer',
      url: 'https://robinhoodchain.blockscout.com',
    },
  },
  iconUrl: '/robinhood-logo.svg',
  iconBackground: '#00C805',
});

// Robinhood Chain Testnet Definition
export const robinhoodTestnet = defineChain({
  id: 46630,
  name: 'Robinhood Chain Testnet',
  nativeCurrency: {
    decimals: 18,
    name: 'Ether',
    symbol: 'ETH',
  },
  rpcUrls: {
    default: {
      http: ['https://rpc.testnet.chain.robinhood.com'],
    },
    public: {
      http: ['https://rpc.testnet.chain.robinhood.com'],
    },
  },
  blockExplorers: {
    default: {
      name: 'Robinhood Testnet Explorer',
      url: 'https://explorer.testnet.chain.robinhood.com',
    },
  },
  testnet: true,
  iconUrl: '/robinhood-logo.svg',
  iconBackground: '#00C805',
});

// Robinhood Wallet Connector
export const robinhoodWallet = (): Wallet => ({
  id: 'robinhood-wallet',
  name: 'Robinhood Wallet',
  iconUrl: '/robinhood-logo.svg',
  iconBackground: '#00C805',
  shortName: 'Robinhood',
  installed:
    typeof window !== 'undefined' &&
    Boolean(
      (window as unknown as { ethereum?: { isRobinhood?: boolean } }).ethereum?.isRobinhood
    ),
  downloadUrls: {
    chrome: 'https://robinhood.com/web3-wallet',
    browserExtension: 'https://robinhood.com/web3-wallet',
    qrCode: 'https://robinhood.com/web3-wallet',
  },
  createConnector: () =>
    injected({
      target() {
        if (typeof window === 'undefined') return undefined;
        const win = window as unknown as { ethereum?: unknown };
        return {
          id: 'robinhood',
          name: 'Robinhood Wallet',
          provider: win.ethereum as never,
        };
      },
    }),
});

// MetaMask Connector
export const metaMaskWallet = (): Wallet => ({
  id: 'metamask-wallet',
  name: 'MetaMask',
  iconUrl: '/metamask-logo.svg',
  iconBackground: '#18120B',
  shortName: 'MetaMask',
  installed:
    typeof window !== 'undefined' &&
    Boolean(
      (window as unknown as { ethereum?: { isMetaMask?: boolean } }).ethereum?.isMetaMask
    ),
  downloadUrls: {
    chrome: 'https://metamask.io/download/',
    browserExtension: 'https://metamask.io/download/',
    qrCode: 'https://metamask.io/download/',
  },
  createConnector: () =>
    injected({
      target() {
        if (typeof window === 'undefined') return undefined;
        const win = window as unknown as { ethereum?: unknown };
        return {
          id: 'metamask',
          name: 'MetaMask',
          provider: win.ethereum as never,
        };
      },
    }),
});

// OKX Web3 Connector
export const okxWallet = (): Wallet => ({
  id: 'okx-wallet',
  name: 'OKX Web3 Wallet',
  iconUrl: '/okx-logo.svg',
  iconBackground: '#050805',
  shortName: 'OKX',
  installed:
    typeof window !== 'undefined' &&
    Boolean((window as unknown as { okxwallet?: unknown }).okxwallet),
  downloadUrls: {
    chrome: 'https://www.okx.com/web3',
    browserExtension: 'https://www.okx.com/web3',
    qrCode: 'https://www.okx.com/web3',
  },
  createConnector: () =>
    injected({
      target() {
        if (typeof window === 'undefined') return undefined;
        const win = window as unknown as { okxwallet?: unknown; ethereum?: unknown };
        return {
          id: 'okx',
          name: 'OKX Web3 Wallet',
          provider: (win.okxwallet || win.ethereum) as never,
        };
      },
    }),
});

// Rabby Wallet Connector
export const rabbyWallet = (): Wallet => ({
  id: 'rabby-wallet',
  name: 'Rabby Wallet',
  iconUrl: '/rabby-logo.svg',
  iconBackground: '#7084FF',
  shortName: 'Rabby',
  installed:
    typeof window !== 'undefined' &&
    Boolean(
      (window as unknown as { ethereum?: { isRabby?: boolean } }).ethereum?.isRabby
    ),
  downloadUrls: {
    chrome: 'https://rabby.io/',
    browserExtension: 'https://rabby.io/',
    qrCode: 'https://rabby.io/',
  },
  createConnector: () =>
    injected({
      target() {
        if (typeof window === 'undefined') return undefined;
        const win = window as unknown as { ethereum?: unknown };
        return {
          id: 'rabby',
          name: 'Rabby Wallet',
          provider: win.ethereum as never,
        };
      },
    }),
});

const connectors = connectorsForWallets(
  [
    {
      groupName: 'Robinhood Chain Wallets',
      wallets: [robinhoodWallet, metaMaskWallet, okxWallet, rabbyWallet],
    },
  ],
  {
    appName: 'Quantum Hood // QRC-20 Protocol Terminal',
    projectId:
      process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID ||
      '3fcc6bba6f1b248ae3a242c45359d10d',
  }
);

export const config = createConfig({
  connectors,
  chains: [robinhoodChain, robinhoodTestnet],
  transports: {
    [robinhoodChain.id]: http('https://rpc.mainnet.chain.robinhood.com'),
    [robinhoodTestnet.id]: http('https://rpc.testnet.chain.robinhood.com'),
  },
  ssr: true,
});
