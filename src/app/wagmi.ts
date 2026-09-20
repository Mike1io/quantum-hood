import { connectorsForWallets, Wallet, WalletDetailsParams } from '@rainbow-me/rainbowkit';
import { createConfig, http } from 'wagmi';
import { defineChain } from 'viem';
import { injected } from 'wagmi/connectors';

// Zcash Network Chain Definition
export const zcashChain = defineChain({
  id: 2025,
  name: 'Zcash Network',
  nativeCurrency: {
    decimals: 18,
    name: 'Zcash',
    symbol: 'ZEC',
  },
  rpcUrls: {
    default: {
      http: [
        'https://rpc.zcash.network',
        'https://mainnet.zcash.org',
        'https://zcash-mainnet.public.blastapi.io',
      ],
    },
    public: {
      http: [
        'https://rpc.zcash.network',
        'https://mainnet.zcash.org',
        'https://zcash-mainnet.public.blastapi.io',
      ],
    },
  },
  blockExplorers: {
    default: { name: 'Zcash Explorer', url: 'https://blockchair.com/zcash' },
  },
  iconUrl: '/logo.png',
  iconBackground: '#0A0B0E',
});

// Backwards compatibility alias
export const robinhoodChain = zcashChain;
export const inkChain = zcashChain;

// Dedicated Noir Wallet definition for RainbowKit
export const noirWallet = (): Wallet => ({
  id: 'noir-wallet',
  name: 'Noir Wallet',
  iconUrl: '/noir-logo.svg',
  iconBackground: '#0A0B0E',
  shortName: 'Noir',
  installed: typeof window !== 'undefined' && Boolean(
    (window as unknown as { noir?: unknown }).noir ||
    (window as unknown as { ethereum?: unknown }).ethereum
  ),
  downloadUrls: {
    chrome: 'https://noirwallet.xyz',
    browserExtension: 'https://noirwallet.xyz',
    qrCode: 'https://noirwallet.xyz',
  },
  createConnector: (walletDetails: WalletDetailsParams) => {
    return injected({
      target() {
        if (typeof window === 'undefined') return undefined;
        const win = window as unknown as { noir?: unknown; ethereum?: unknown };
        const provider = win.noir || win.ethereum;
        return {
          id: 'noir',
          name: 'Noir Wallet',
          provider: provider as never,
        };
      },
    });
  },
});

const connectors = connectorsForWallets(
  [
    {
      groupName: 'Zcash Wallets',
      wallets: [noirWallet],
    },
  ],
  {
    appName: 'Zcash Inscriptions // Noir Terminal',
    projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || '3fcc6bba6f1b248ae3a242c45359d10d',
  }
);

export const config = createConfig({
  connectors,
  chains: [zcashChain],
  transports: {
    [zcashChain.id]: http(),
  },
  ssr: true,
});
