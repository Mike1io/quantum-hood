'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { stringToHex, parseEther } from 'viem';

export const ROBINHOOD_CHAIN_ID = 4663;
export const ROBINHOOD_CHAIN_HEX = '0x1237';
export const ROBINHOOD_TESTNET_CHAIN_ID = 46630;
export const ROBINHOOD_TESTNET_CHAIN_HEX = '0xb626';

export const ROBINHOOD_EXPLORER_URL = 'https://robinhoodchain.blockscout.com';
export const ROBINHOOD_RPC_ENDPOINT = 'https://rpc.mainnet.chain.robinhood.com';
export const ROBINHOOD_MINT_TREASURY =
  process.env.NEXT_PUBLIC_ROBINHOOD_TREASURY ||
  '0x1d817f91881979375f206bcbf8e739c35a40abed';
export const ROBINHOOD_MINT_PRICE_PER_UNIT = '0.0004'; // 0.0004 ETH per mint unit on Robinhood Chain

export const ROBINHOOD_RPC_FALLBACKS = [
  '/api/robinhood-rpc',
  'https://rpc.mainnet.chain.robinhood.com',
];

export const ROBINHOOD_CHAIN_PARAMS = {
  chainId: ROBINHOOD_CHAIN_HEX,
  chainName: 'Robinhood Chain',
  nativeCurrency: {
    name: 'Ether',
    symbol: 'ETH',
    decimals: 18,
  },
  rpcUrls: ['https://rpc.mainnet.chain.robinhood.com'],
  blockExplorerUrls: ['https://robinhoodchain.blockscout.com'],
};

export type SupportedRobinhoodWalletId =
  | 'robinhood'
  | 'metamask'
  | 'okx'
  | 'coinbase'
  | 'rabby'
  | 'rainbow'
  | 'bitget'
  | 'trustwallet'
  | 'binance'
  | 'ledger'
  | 'safepal'
  | 'generic';

export interface WalletInfo {
  id: SupportedRobinhoodWalletId;
  name: string;
  tagline: string;
  badge?: string;
  icon: string;
  downloadUrl: string;
  type: 'extension' | 'mobile' | 'hardware';
}

export const ROBINHOOD_WALLETS_REGISTRY: WalletInfo[] = [
  {
    id: 'robinhood',
    name: 'Robinhood Wallet',
    tagline: 'Official Self-Custody Wallet Built for Robinhood Chain L2',
    badge: 'FEATURED #1',
    icon: '/robinhood-logo.svg',
    downloadUrl: 'https://robinhood.com/web3-wallet',
    type: 'mobile',
  },
  {
    id: 'metamask',
    name: 'MetaMask',
    tagline: 'Leading EVM Browser Wallet with Instant Robinhood Chain Auto-Switch',
    badge: 'RECOMMENDED',
    icon: '/metamask-logo.svg',
    downloadUrl: 'https://metamask.io/download/',
    type: 'extension',
  },
  {
    id: 'okx',
    name: 'OKX Web3 Wallet',
    tagline: 'Institutional Multi-Chain Gateway with Native EVM Calldata Signing',
    badge: 'POPULAR',
    icon: '/okx-logo.svg',
    downloadUrl: 'https://www.okx.com/web3',
    type: 'extension',
  },
  {
    id: 'rabby',
    name: 'Rabby Wallet',
    tagline: 'Pro DeFi EVM Wallet with Pre-Sign Calldata Simulation & Security',
    badge: 'PRO DEFI',
    icon: '/rabby-logo.svg',
    downloadUrl: 'https://rabby.io/',
    type: 'extension',
  },
  {
    id: 'coinbase',
    name: 'Coinbase Wallet',
    tagline: 'Self-Custody EVM & L2 Smart Wallet Supporting Chain ID 4663',
    badge: 'EVM L2',
    icon: '/coinbase-logo.svg',
    downloadUrl: 'https://www.coinbase.com/wallet',
    type: 'extension',
  },
  {
    id: 'rainbow',
    name: 'Rainbow Wallet',
    tagline: 'High-Speed Ethereum & Arbitrum Orbit L2 Wallet Experience',
    badge: 'ORBIT L2',
    icon: '/rainbow-logo.svg',
    downloadUrl: 'https://rainbow.me/',
    type: 'extension',
  },
  {
    id: 'bitget',
    name: 'Bitget Wallet',
    tagline: 'Multi-Chain Web3 Trading Wallet with Full Robinhood Chain Support',
    badge: 'TRADING',
    icon: '/bitget-logo.svg',
    downloadUrl: 'https://web3.bitget.com/',
    type: 'extension',
  },
  {
    id: 'trustwallet',
    name: 'Trust Wallet',
    tagline: 'Trusted Multi-Chain Mobile & Browser EVM Self-Custody Wallet',
    badge: 'TRUSTED',
    icon: '/trustwallet-logo.svg',
    downloadUrl: 'https://trustwallet.com/',
    type: 'mobile',
  },
  {
    id: 'binance',
    name: 'Binance Web3 Wallet',
    tagline: 'MPC Self-Custody Web3 Wallet Compatible with Robinhood Chain',
    badge: 'TOP TIER',
    icon: '/binance-logo.svg',
    downloadUrl: 'https://www.binance.com/web3wallet',
    type: 'mobile',
  },
  {
    id: 'ledger',
    name: 'Ledger Hardware',
    tagline: 'Air-Gapped Cold Storage Signing for QRC-20 Inscriptions',
    badge: 'HARDWARE',
    icon: '/ledger-logo.svg',
    downloadUrl: 'https://www.ledger.com/',
    type: 'hardware',
  },
  {
    id: 'safepal',
    name: 'SafePal Wallet',
    tagline: 'Hardware & Mobile Security Suite for Arbitrum Orbit & EVM Assets',
    badge: 'SECURITY',
    icon: '/safepal-logo.svg',
    downloadUrl: 'https://www.safepal.com/',
    type: 'hardware',
  },
];

export interface RobinhoodWalletContextType {
  isConnected: boolean;
  isInstalled: boolean;
  isSimulated: boolean;
  address: string | null;
  accountId: string | null;
  displayAddress: string;
  chainId: number | null;
  isCorrectNetwork: boolean;
  balanceEth: string;
  isConnecting: boolean;
  isInstallModalOpen: boolean;
  walletName: string;
  activeWalletId: SupportedRobinhoodWalletId | 'dev' | null;
  installedWallets: SupportedRobinhoodWalletId[];
  connect: (preferredWallet?: SupportedRobinhoodWalletId) => Promise<void>;
  connectSimulated: (customAddress?: string) => void;
  switchToRobinhoodChain: () => Promise<boolean>;
  disconnect: () => void;
  openInstallModal: () => void;
  closeInstallModal: () => void;
  sendInscriptionTx: (
    calldataUtf8: string,
    toAddress?: string,
    amountEth?: string
  ) => Promise<string>;
  error: string | null;
}

const RobinhoodWalletContext = createContext<RobinhoodWalletContextType | undefined>(
  undefined
);

interface Eip1193Provider {
  request: (args: {
    method: string;
    params?: unknown[] | Record<string, unknown>;
  }) => Promise<unknown>;
  on?: (event: string, listener: (...args: unknown[]) => void) => void;
  removeListener?: (event: string, listener: (...args: unknown[]) => void) => void;
  isMetaMask?: boolean;
  isRobinhood?: boolean;
  isRabby?: boolean;
  isCoinbaseWallet?: boolean;
  isRainbow?: boolean;
  isOkxWallet?: boolean;
  isOKExWallet?: boolean;
  isBitKeep?: boolean;
  isTrust?: boolean;
  isTrustWallet?: boolean;
  isSafePal?: boolean;
  providers?: Eip1193Provider[];
}

interface EvmWindow {
  ethereum?: Eip1193Provider;
  robinhood?: { ethereum?: Eip1193Provider };
  okxwallet?: Eip1193Provider;
  coinbaseWalletExtension?: Eip1193Provider;
  bitkeep?: { ethereum?: Eip1193Provider };
  trustwallet?: Eip1193Provider;
  safepalProvider?: Eip1193Provider;
}

// Generate realistic 66-char 0x EVM transaction hash (used only in sandbox/preview mode)
function generateEvmTxHash(seed?: string): string {
  const hex = '0123456789abcdef';
  let hash = '0x';
  const now = Date.now();
  for (let i = 0; i < 64; i++) {
    if (seed) {
      const code = (seed.charCodeAt(i % seed.length) + i * 29 + (now % 131)) % 16;
      hash += hex[code];
    } else {
      hash += hex[Math.floor(Math.random() * 16)];
    }
  }
  return hash;
}

function formatWeiHexToEth(weiHex: string): string {
  try {
    const bigWei = BigInt(weiHex);
    const whole = bigWei / 10n ** 18n;
    const rem = bigWei % 10n ** 18n;
    const dec = (Number(rem) / 1e18).toFixed(4).slice(1);
    return `${whole.toString()}${dec}`;
  } catch {
    return '0.0000';
  }
}

function resolveInjectedEvmProvider(
  preferredWallet?: SupportedRobinhoodWalletId
): { provider: Eip1193Provider | null; id: SupportedRobinhoodWalletId } {
  if (typeof window === 'undefined') return { provider: null, id: 'generic' };
  const win = window as unknown as EvmWindow;
  const eth: Eip1193Provider | undefined = win.ethereum;
  const list: Eip1193Provider[] = Array.isArray(eth?.providers)
    ? eth.providers
    : eth
    ? [eth]
    : [];

  const findByFlag = (pred: (p: Eip1193Provider) => boolean) => list.find(pred) || null;

  if (preferredWallet === 'robinhood') {
    const rh = win.robinhood?.ethereum || findByFlag((p) => Boolean(p.isRobinhood));
    if (rh) return { provider: rh, id: 'robinhood' };
  }
  if (preferredWallet === 'rabby') {
    const p = findByFlag((x) => Boolean(x.isRabby));
    if (p) return { provider: p, id: 'rabby' };
  }
  if (preferredWallet === 'metamask') {
    const p = findByFlag((x) => Boolean(x.isMetaMask && !x.isRabby && !x.isCoinbaseWallet));
    if (p) return { provider: p, id: 'metamask' };
  }
  if (preferredWallet === 'okx') {
    const p = win.okxwallet || findByFlag((x) => Boolean(x.isOkxWallet || x.isOKExWallet));
    if (p) return { provider: p, id: 'okx' };
  }
  if (preferredWallet === 'coinbase') {
    const p = win.coinbaseWalletExtension || findByFlag((x) => Boolean(x.isCoinbaseWallet));
    if (p) return { provider: p, id: 'coinbase' };
  }
  if (preferredWallet === 'rainbow') {
    const p = findByFlag((x) => Boolean(x.isRainbow));
    if (p) return { provider: p, id: 'rainbow' };
  }
  if (preferredWallet === 'bitget') {
    const p = win.bitkeep?.ethereum || findByFlag((x) => Boolean(x.isBitKeep));
    if (p) return { provider: p, id: 'bitget' };
  }
  if (preferredWallet === 'trustwallet') {
    const p = win.trustwallet || findByFlag((x) => Boolean(x.isTrust || x.isTrustWallet));
    if (p) return { provider: p, id: 'trustwallet' };
  }
  if (preferredWallet === 'safepal') {
    const p = win.safepalProvider || findByFlag((x) => Boolean(x.isSafePal));
    if (p) return { provider: p, id: 'safepal' };
  }

  // Fallback to default injected EIP-1193 provider if available
  if (win.robinhood?.ethereum) return { provider: win.robinhood.ethereum, id: 'robinhood' };
  if (eth) {
    if (eth.isRobinhood) return { provider: eth, id: 'robinhood' };
    if (eth.isRabby) return { provider: eth, id: 'rabby' };
    if (eth.isCoinbaseWallet) return { provider: eth, id: 'coinbase' };
    if (eth.isRainbow) return { provider: eth, id: 'rainbow' };
    if (eth.isOkxWallet || eth.isOKExWallet) return { provider: eth, id: 'okx' };
    if (eth.isMetaMask) return { provider: eth, id: 'metamask' };
    return { provider: eth, id: 'generic' };
  }
  if (win.okxwallet) return { provider: win.okxwallet, id: 'okx' };

  return { provider: null, id: 'generic' };
}

export function RobinhoodWalletProvider({ children }: { children: React.ReactNode }) {
  const [isInstalled, setIsInstalled] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [isSimulated, setIsSimulated] = useState(false);
  const [address, setAddress] = useState<string | null>(null);
  const [chainId, setChainId] = useState<number | null>(ROBINHOOD_CHAIN_ID);
  const [balanceEth, setBalanceEth] = useState('0.0000');
  const [isConnecting, setIsConnecting] = useState(false);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState(false);
  const [walletName, setWalletName] = useState('Robinhood Wallet');
  const [activeWalletId, setActiveWalletId] = useState<SupportedRobinhoodWalletId | 'dev' | null>(null);
  const [installedWallets, setInstalledWallets] = useState<SupportedRobinhoodWalletId[]>([]);
  const [error, setError] = useState<string | null>(null);

  const detectInstalledWallets = useCallback((): SupportedRobinhoodWalletId[] => {
    if (typeof window === 'undefined') return [];
    const win = window as unknown as EvmWindow;
    const eth: Eip1193Provider | undefined = win.ethereum;
    const list: Eip1193Provider[] = Array.isArray(eth?.providers)
      ? eth.providers
      : eth
      ? [eth]
      : [];

    const detected: SupportedRobinhoodWalletId[] = [];
    if (win.robinhood?.ethereum || list.some((p) => p.isRobinhood)) detected.push('robinhood');
    if (list.some((p) => p.isMetaMask && !p.isRabby)) detected.push('metamask');
    if (win.okxwallet || list.some((p) => p.isOkxWallet || p.isOKExWallet)) detected.push('okx');
    if (list.some((p) => p.isRabby)) detected.push('rabby');
    if (win.coinbaseWalletExtension || list.some((p) => p.isCoinbaseWallet)) detected.push('coinbase');
    if (list.some((p) => p.isRainbow)) detected.push('rainbow');
    if (win.bitkeep?.ethereum || list.some((p) => p.isBitKeep)) detected.push('bitget');
    if (win.trustwallet || list.some((p) => p.isTrust || p.isTrustWallet)) detected.push('trustwallet');
    if (win.safepalProvider || list.some((p) => p.isSafePal)) detected.push('safepal');
    if (eth && detected.length === 0) detected.push('generic');

    return detected;
  }, []);

  const fetchBalance = useCallback(async (addr: string) => {
    if (!addr || !addr.startsWith('0x')) return;
    try {
      for (const rpcUrl of ROBINHOOD_RPC_FALLBACKS) {
        try {
          const res = await fetch(rpcUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              jsonrpc: '2.0',
              id: 1,
              method: 'eth_getBalance',
              params: [addr, 'latest'],
            }),
          });
          if (res.ok) {
            const data = await res.json();
            if (typeof data.result === 'string' && data.result.startsWith('0x')) {
              setBalanceEth(formatWeiHexToEth(data.result));
              return;
            }
          }
        } catch {
          // Try next endpoint
        }
      }
      // Fallback to injected provider if available
      const { provider } = resolveInjectedEvmProvider();
      if (provider) {
        try {
          const balHex = await provider.request({
            method: 'eth_getBalance',
            params: [addr, 'latest'],
          });
          if (typeof balHex === 'string') {
            setBalanceEth(formatWeiHexToEth(balHex));
            return;
          }
        } catch {
          // ignore
        }
      }
    } catch {
      // keep existing balance
    }
  }, []);

  const switchToRobinhoodChain = useCallback(async (): Promise<boolean> => {
    const preferred = activeWalletId && activeWalletId !== 'dev' ? activeWalletId : undefined;
    const { provider } = resolveInjectedEvmProvider(preferred);
    if (!provider) return false;

    try {
      await provider.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: ROBINHOOD_CHAIN_HEX }],
      });
      setChainId(ROBINHOOD_CHAIN_ID);
      return true;
    } catch (switchErr: unknown) {
      const errObj = switchErr as { code?: number; message?: string };
      if (errObj?.code === 4902 || errObj?.message?.includes('Unrecognized chain')) {
        try {
          await provider.request({
            method: 'wallet_addEthereumChain',
            params: [ROBINHOOD_CHAIN_PARAMS],
          });
          setChainId(ROBINHOOD_CHAIN_ID);
          return true;
        } catch (addErr) {
          console.warn('wallet_addEthereumChain declined:', addErr);
          return false;
        }
      }
      console.warn('wallet_switchEthereumChain warning:', switchErr);
      return false;
    }
  }, [activeWalletId]);

  useEffect(() => {
    const updateInstalledStatus = () => {
      const detected = detectInstalledWallets();
      setInstalledWallets(detected);
      if (detected.length > 0) setIsInstalled(true);
    };

    queueMicrotask(() => {
      updateInstalledStatus();

      // Restore saved session
      if (typeof window !== 'undefined') {
        const savedAddr = localStorage.getItem('quantum_hood_wallet_addr');
        const savedWallet =
          localStorage.getItem('quantum_hood_wallet_name') || 'Robinhood Wallet';
        const savedId = (localStorage.getItem('quantum_hood_wallet_id') || null) as
          | SupportedRobinhoodWalletId
          | 'dev'
          | null;
        const savedSim =
          localStorage.getItem('quantum_hood_is_simulated') === 'true';

        if (savedAddr) {
          setAddress(savedAddr);
          setIsConnected(true);
          setIsSimulated(savedSim);
          setWalletName(savedWallet);
          setActiveWalletId(savedId || 'robinhood');
          if (savedSim) {
            setBalanceEth('1.4663');
          } else {
            fetchBalance(savedAddr);
          }
        }
      }
    });

    const interval = setInterval(updateInstalledStatus, 2500);
    return () => clearInterval(interval);
  }, [detectInstalledWallets, fetchBalance]);

  // Listen to account & chain changes on window.ethereum
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const eth = (window as unknown as EvmWindow).ethereum;
    if (!eth?.on) return;

    const handleAccountsChanged = (...args: unknown[]) => {
      const accounts = Array.isArray(args[0]) ? (args[0] as string[]) : [];
      if (!isSimulated) {
        if (accounts.length > 0) {
          setAddress(accounts[0]);
          localStorage.setItem('quantum_hood_wallet_addr', accounts[0]);
          fetchBalance(accounts[0]);
        } else if (isConnected) {
          setIsConnected(false);
          setAddress(null);
          localStorage.removeItem('quantum_hood_wallet_addr');
        }
      }
    };

    const handleChainChanged = (...args: unknown[]) => {
      const newChainHex = typeof args[0] === 'string' ? args[0] : '';
      const parsed = parseInt(newChainHex, 16);
      if (!isNaN(parsed)) setChainId(parsed);
    };

    eth.on('accountsChanged', handleAccountsChanged);
    eth.on('chainChanged', handleChainChanged);
    return () => {
      eth.removeListener?.('accountsChanged', handleAccountsChanged);
      eth.removeListener?.('chainChanged', handleChainChanged);
    };
  }, [isConnected, isSimulated, fetchBalance]);

  // Instant EVM Preview / Sandbox session (allows testing full flow without extension)
  const connectSimulated = (customAddress?: string) => {
    const raw = (customAddress || '0x4663A9F2E8C14B0D72F19E6A38C4D5B20E91Q001')
      .trim()
      .replace(/[^0-9a-fA-Fx]/g, '');
    const validAddr =
      raw.startsWith('0x') && raw.length === 42
        ? raw
        : '0x4663A9F2E8C14B0D72F19E6A38C4D5B20E91A842';

    setAddress(validAddr);
    setIsConnected(true);
    setIsSimulated(true);
    setChainId(ROBINHOOD_CHAIN_ID);
    setWalletName('Quantum Hood Direct Session');
    setActiveWalletId('dev');
    setBalanceEth('1.4663');
    setError(null);

    localStorage.setItem('quantum_hood_wallet_addr', validAddr);
    localStorage.setItem('quantum_hood_wallet_name', 'Quantum Hood Direct Session');
    localStorage.setItem('quantum_hood_wallet_id', 'dev');
    localStorage.setItem('quantum_hood_is_simulated', 'true');
    setIsInstallModalOpen(false);
  };

  // Connect real EIP-1193 EVM Wallet and switch/add Robinhood Chain (ID: 4663)
  const connect = async (preferredWallet?: SupportedRobinhoodWalletId) => {
    setError(null);
    setIsConnecting(true);

    try {
      const targetId: SupportedRobinhoodWalletId =
        preferredWallet ||
        (installedWallets.length > 0 ? installedWallets[0] : 'robinhood');
      const foundWallet = ROBINHOOD_WALLETS_REGISTRY.find((w) => w.id === targetId);
      const targetName = foundWallet ? foundWallet.name : 'EVM Wallet';

      const { provider } = resolveInjectedEvmProvider(targetId);

      if (!provider) {
        setIsInstallModalOpen(true);
        throw new Error(
          `${targetName} extension not detected in this browser. Install it or switch to the "Direct 0x Session" tab to test Quantum Hood instantly.`
        );
      }

      const accounts = (await provider.request({
        method: 'eth_requestAccounts',
      })) as string[];

      if (!accounts || accounts.length === 0) {
        throw new Error(
          `No EVM account returned by ${targetName}. Please unlock your wallet and retry.`
        );
      }

      const connectedAddr = accounts[0];

      // Attempt to switch or add Robinhood Chain (4663)
      try {
        await provider.request({
          method: 'wallet_switchEthereumChain',
          params: [{ chainId: ROBINHOOD_CHAIN_HEX }],
        });
        setChainId(ROBINHOOD_CHAIN_ID);
      } catch (switchErr: unknown) {
        const errObj = switchErr as { code?: number };
        if (errObj?.code === 4902) {
          try {
            await provider.request({
              method: 'wallet_addEthereumChain',
              params: [ROBINHOOD_CHAIN_PARAMS],
            });
            setChainId(ROBINHOOD_CHAIN_ID);
          } catch {
            // User skipped adding chain — still allow connected view
          }
        }
      }

      setAddress(connectedAddr);
      setIsConnected(true);
      setIsSimulated(false);
      setWalletName(targetName);
      setActiveWalletId(targetId);
      setError(null);

      localStorage.setItem('quantum_hood_wallet_addr', connectedAddr);
      localStorage.setItem('quantum_hood_wallet_name', targetName);
      localStorage.setItem('quantum_hood_wallet_id', targetId);
      localStorage.removeItem('quantum_hood_is_simulated');

      fetchBalance(connectedAddr);
      setIsInstallModalOpen(false);
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : String(err);
      setError(errMsg);
      throw err;
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnect = () => {
    setIsConnected(false);
    setIsSimulated(false);
    setAddress(null);
    setActiveWalletId(null);
    setBalanceEth('0.0000');
    if (typeof window !== 'undefined') {
      localStorage.removeItem('quantum_hood_wallet_addr');
      localStorage.removeItem('quantum_hood_wallet_name');
      localStorage.removeItem('quantum_hood_wallet_id');
      localStorage.removeItem('quantum_hood_is_simulated');
    }
  };

  const openInstallModal = () => setIsInstallModalOpen(true);
  const closeInstallModal = () => setIsInstallModalOpen(false);

  // Broadcast QRC-20 UTF-8 calldata inscription on Robinhood Chain (Chain ID 4663)
  const sendInscriptionTx = async (
    calldataUtf8: string,
    toAddress?: string,
    amountEth?: string
  ): Promise<string> => {
    if (!isConnected || !address) {
      openInstallModal();
      throw new Error('Please connect your Robinhood Chain wallet first.');
    }

    const destination =
      toAddress && toAddress.startsWith('0x') && toAddress.length === 42
        ? toAddress
        : ROBINHOOD_MINT_TREASURY;

    const dataHex = stringToHex(calldataUtf8);
    const weiVal =
      amountEth && Number(amountEth) > 0 ? parseEther(amountEth) : 0n;
    const valueHex = `0x${weiVal.toString(16)}`;

    // Sandbox / Direct Preview session support
    if (isSimulated) {
      await new Promise((r) => setTimeout(r, 750));
      const txHash = generateEvmTxHash(calldataUtf8);
      const currentBal = parseFloat(balanceEth) || 0;
      const spent = parseFloat(amountEth || '0');
      setBalanceEth(Math.max(0, currentBal - spent - 0.000004).toFixed(4));
      return txHash;
    }

    const preferredId =
      activeWalletId && activeWalletId !== 'dev' ? activeWalletId : undefined;
    const { provider } = resolveInjectedEvmProvider(preferredId);

    if (!provider) {
      openInstallModal();
      throw new Error(
        'No active EVM wallet detected. Unlock MetaMask, Robinhood Wallet, OKX, or Rabby — or use Direct 0x Session.'
      );
    }

    // Ensure Robinhood Chain (4663) is selected
    try {
      const currentChainHex = (await provider.request({
        method: 'eth_chainId',
      })) as string;
      if (currentChainHex?.toLowerCase() !== ROBINHOOD_CHAIN_HEX) {
        await switchToRobinhoodChain();
      }
    } catch {
      // Proceed to sendTransaction even if chain check is unavailable
    }

    try {
      const txHash = (await provider.request({
        method: 'eth_sendTransaction',
        params: [
          {
            from: address,
            to: destination,
            value: valueHex,
            data: dataHex,
          },
        ],
      })) as string;

      const currentBal = parseFloat(balanceEth) || 0;
      const spent = parseFloat(amountEth || '0');
      setBalanceEth(Math.max(0, currentBal - spent).toFixed(4));

      setTimeout(() => fetchBalance(address), 1500);
      setTimeout(() => fetchBalance(address), 4000);

      return txHash;
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : String(err);
      if (
        errMsg.toLowerCase().includes('reject') ||
        errMsg.toLowerCase().includes('denied') ||
        errMsg.toLowerCase().includes('cancel') ||
        errMsg.toLowerCase().includes('user')
      ) {
        throw new Error('Transaction rejected in your Robinhood Chain wallet.');
      }
      throw new Error(errMsg || 'Transaction signing failed in wallet.');
    }
  };

  const displayAddress = address
    ? address.length > 14
      ? `${address.slice(0, 6)}...${address.slice(-4)}`
      : address
    : '';

  const isCorrectNetwork = chainId === ROBINHOOD_CHAIN_ID || isSimulated;

  return (
    <RobinhoodWalletContext.Provider
      value={{
        isConnected,
        isInstalled,
        isSimulated,
        address,
        accountId: address,
        displayAddress,
        chainId,
        isCorrectNetwork,
        balanceEth,
        isConnecting,
        isInstallModalOpen,
        walletName,
        activeWalletId,
        installedWallets,
        connect,
        connectSimulated,
        switchToRobinhoodChain,
        disconnect,
        openInstallModal,
        closeInstallModal,
        sendInscriptionTx,
        error,
      }}
    >
      {children}
    </RobinhoodWalletContext.Provider>
  );
}

export function useRobinhoodWallet(): RobinhoodWalletContextType {
  const context = useContext(RobinhoodWalletContext);
  if (!context) {
    throw new Error('useRobinhoodWallet must be used within a RobinhoodWalletProvider');
  }
  return context;
}
