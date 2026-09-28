import { connectorsForWallets, Wallet, WalletDetailsParams } from '@rainbow-me/rainbowkit';
import { createConfig, http } from 'wagmi';
import { defineChain } from 'viem';
import { injected } from 'wagmi/connectors';

// NEAR Protocol Mainnet Chain Definition
export const nearChain = defineChain({
  id: 397,
  name: 'NEAR Protocol',
  nativeCurrency: {
    decimals: 24,
    name: 'NEAR',
    symbol: 'NEAR',
  },
  rpcUrls: {
    default: {
      http: [
        'https://rpc.mainnet.near.org',
        'https://free.rpc.fastnear.com',
        'https://near.lava.build',
        'https://1rpc.io/near',
      ],
    },
    public: {
      http: [
        'https://rpc.mainnet.near.org',
        'https://free.rpc.fastnear.com',
        'https://near.lava.build',
        'https://1rpc.io/near',
      ],
    },
  },
  blockExplorers: {
    default: { name: 'NearBlocks', url: 'https://nearblocks.io' },
    nearExplorer: { name: 'NEAR Explorer', url: 'https://explorer.near.org' },
  },
  iconUrl: '/near-logo.svg',
  iconBackground: '#06080A',
});

// Backwards compatibility aliases
export const zcashChain = nearChain;
export const robinhoodChain = nearChain;
export const inkChain = nearChain;

// Meteor Wallet RainbowKit connector
export const meteorWallet = (): Wallet => ({
  id: 'meteor-wallet',
  name: 'Meteor Wallet',
  iconUrl: '/meteor-logo.svg',
  iconBackground: '#150824',
  shortName: 'Meteor',
  installed: typeof window !== 'undefined' && Boolean((window as unknown as { meteorWallet?: unknown }).meteorWallet),
  downloadUrls: {
    chrome: 'https://meteorwallet.app',
    browserExtension: 'https://meteorwallet.app',
    qrCode: 'https://meteorwallet.app',
  },
  createConnector: () => {
    return injected({
      target() {
        if (typeof window === 'undefined') return undefined;
        const win = window as unknown as { meteorWallet?: unknown; near?: unknown };
        return {
          id: 'meteor',
          name: 'Meteor Wallet',
          provider: (win.meteorWallet || win.near) as never,
        };
      },
    });
  },
});

// HERE Wallet RainbowKit connector
export const hereWallet = (): Wallet => ({
  id: 'here-wallet',
  name: 'HERE Wallet',
  iconUrl: '/here-logo.svg',
  iconBackground: '#1C130D',
  shortName: 'HERE',
  installed: typeof window !== 'undefined' && Boolean((window as unknown as { hereWallet?: unknown }).hereWallet),
  downloadUrls: {
    chrome: 'https://herewallet.app',
    browserExtension: 'https://herewallet.app',
    qrCode: 'https://herewallet.app',
  },
  createConnector: () => {
    return injected({
      target() {
        if (typeof window === 'undefined') return undefined;
        const win = window as unknown as { hereWallet?: unknown; near?: unknown };
        return {
          id: 'here',
          name: 'HERE Wallet',
          provider: (win.hereWallet || win.near) as never,
        };
      },
    });
  },
});

// Sender Wallet RainbowKit connector
export const senderWallet = (): Wallet => ({
  id: 'sender-wallet',
  name: 'Sender Wallet',
  iconUrl: '/sender-logo.svg',
  iconBackground: '#0A1628',
  shortName: 'Sender',
  installed: typeof window !== 'undefined' && Boolean((window as unknown as { sender?: unknown }).sender),
  downloadUrls: {
    chrome: 'https://senderwallet.io',
    browserExtension: 'https://senderwallet.io',
    qrCode: 'https://senderwallet.io',
  },
  createConnector: () => {
    return injected({
      target() {
        if (typeof window === 'undefined') return undefined;
        const win = window as unknown as { sender?: unknown; near?: unknown };
        return {
          id: 'sender',
          name: 'Sender Wallet',
          provider: (win.sender || win.near) as never,
        };
      },
    });
  },
});

// Nightly Wallet RainbowKit connector
export const nightlyWallet = (): Wallet => ({
  id: 'nightly-wallet',
  name: 'Nightly Wallet',
  iconUrl: '/nightly-logo.svg',
  iconBackground: '#140A26',
  shortName: 'Nightly',
  installed: typeof window !== 'undefined' && Boolean((window as unknown as { nightly?: { near?: unknown } }).nightly?.near),
  downloadUrls: {
    chrome: 'https://nightly.app',
    browserExtension: 'https://nightly.app',
    qrCode: 'https://nightly.app',
  },
  createConnector: () => {
    return injected({
      target() {
        if (typeof window === 'undefined') return undefined;
        const win = window as unknown as { nightly?: { near?: unknown }; near?: unknown };
        return {
          id: 'nightly',
          name: 'Nightly Wallet',
          provider: (win.nightly?.near || win.near) as never,
        };
      },
    });
  },
});

export const nearWallet = meteorWallet;
export const noirWallet = meteorWallet;

const connectors = connectorsForWallets(
  [
    {
      groupName: 'NEAR Wallets',
      wallets: [meteorWallet, hereWallet, senderWallet, nightlyWallet],
    },
  ],
  {
    appName: 'NEAR Inscriptions // NRC-20 Terminal',
    projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || '3fcc6bba6f1b248ae3a242c45359d10d',
  }
);

export const config = createConfig({
  connectors,
  chains: [nearChain],
  transports: {
    [nearChain.id]: http(),
  },
  ssr: true,
});
