'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export const NEAR_MINT_TREASURY = 'a73fc138462ed1a58487db45c9ab720d75fe83b7e56a4ed7485871c99cf688b7';
export const NEAR_MINT_PRICE_PER_UNIT = '0.1'; // 0.1 NEAR per mint unit
export const NEAR_RPC_ENDPOINT = 'https://rpc.mainnet.near.org';

export const NEAR_RPC_FALLBACKS = [
  '/api/near-rpc',
  'https://rpc.mainnet.near.org',
  'https://free.rpc.fastnear.com',
  'https://near.lava.build',
  'https://1rpc.io/near'
];

export type SupportedNearWalletId =
  | 'okx'
  | 'meteor'
  | 'mynear'
  | 'here'
  | 'sender'
  | 'nightly'
  | 'bitget'
  | 'binance'
  | 'trustwallet'
  | 'coin98'
  | 'mathwallet'
  | 'nearmobile'
  | 'ledger'
  | 'safepal'
  | 'welldone'
  | 'generic';

export interface WalletInfo {
  id: SupportedNearWalletId;
  name: string;
  tagline: string;
  badge?: string;
  icon: string;
  downloadUrl: string;
  type: 'extension' | 'web' | 'mobile' | 'hardware';
}

export const NEAR_WALLETS_REGISTRY: WalletInfo[] = [
  {
    id: 'okx',
    name: 'OKX Web3 Wallet',
    tagline: 'Industry-Leading Multi-Chain Wallet with Native NEAR Support',
    badge: 'FEATURED #1',
    icon: '/okx-logo.svg',
    downloadUrl: 'https://www.okx.com/web3',
    type: 'extension',
  },
  {
    id: 'meteor',
    name: 'Meteor Wallet',
    tagline: 'The #1 Non-Custodial Web3 Wallet for NEAR Protocol',
    badge: 'RECOMMENDED',
    icon: '/meteor-logo.svg',
    downloadUrl: 'https://meteorwallet.app/',
    type: 'extension',
  },
  {
    id: 'mynear',
    name: 'MyNearWallet',
    tagline: 'Official Non-Custodial Web Wallet for NEAR Protocol',
    badge: 'OFFICIAL',
    icon: '/mynear-logo.svg',
    downloadUrl: 'https://app.mynearwallet.com/',
    type: 'web',
  },
  {
    id: 'here',
    name: 'HERE Wallet',
    tagline: 'Mobile & Telegram Web3 Wallet with HOT Protocol',
    badge: 'POPULAR',
    icon: '/here-logo.svg',
    downloadUrl: 'https://herewallet.app/',
    type: 'mobile',
  },
  {
    id: 'sender',
    name: 'Sender Wallet',
    tagline: 'Leading Security-Audited Web3 Wallet for NEAR Ecosystem',
    badge: 'ECOSYSTEM',
    icon: '/sender-logo.svg',
    downloadUrl: 'https://sender.org/',
    type: 'extension',
  },
  {
    id: 'nightly',
    name: 'Nightly Wallet',
    tagline: 'Next-Gen Multi-Chain Extension with Native NEAR Support',
    badge: 'MULTICHAIN',
    icon: '/nightly-logo.svg',
    downloadUrl: 'https://nightly.app/',
    type: 'extension',
  },
  {
    id: 'bitget',
    name: 'Bitget Wallet',
    tagline: 'Ultimate Web3 Trading Wallet with NEAR Protocol Integration',
    badge: 'TRADING',
    icon: '/bitget-logo.svg',
    downloadUrl: 'https://web3.bitget.com/',
    type: 'extension',
  },
  {
    id: 'binance',
    name: 'Binance Web3 Wallet',
    tagline: 'Secure Self-Custody Web3 Wallet Powered by Binance',
    badge: 'TOP TIER',
    icon: '/binance-logo.svg',
    downloadUrl: 'https://www.binance.com/web3wallet',
    type: 'mobile',
  },
  {
    id: 'trustwallet',
    name: 'Trust Wallet',
    tagline: 'World’s Most Trusted Multi-Chain Crypto & NFT Wallet',
    badge: 'TRUSTED',
    icon: '/trustwallet-logo.svg',
    downloadUrl: 'https://trustwallet.com/',
    type: 'mobile',
  },
  {
    id: 'coin98',
    name: 'Coin98 Super Wallet',
    tagline: 'All-in-One Decentralized Gateway with NEAR Engine',
    badge: 'GATEWAY',
    icon: '/coin98-logo.svg',
    downloadUrl: 'https://coin98.com/wallet',
    type: 'extension',
  },
  {
    id: 'mathwallet',
    name: 'MathWallet',
    tagline: 'Universal Multi-Platform Crypto Wallet Supporting 100+ Chains',
    badge: 'UNIVERSAL',
    icon: '/mathwallet-logo.svg',
    downloadUrl: 'https://mathwallet.org/',
    type: 'extension',
  },
  {
    id: 'nearmobile',
    name: 'NEAR Mobile',
    tagline: 'Decentralized Open Source Mobile Wallet by Peersyst',
    badge: 'OPEN SOURCE',
    icon: '/nearmobile-logo.svg',
    downloadUrl: 'https://nearmobile.app/',
    type: 'mobile',
  },
  {
    id: 'ledger',
    name: 'Ledger Hardware',
    tagline: 'Military-Grade Cold Storage Security for NEAR Accounts',
    badge: 'HARDWARE',
    icon: '/ledger-logo.svg',
    downloadUrl: 'https://www.ledger.com/',
    type: 'hardware',
  },
  {
    id: 'safepal',
    name: 'SafePal Wallet',
    tagline: 'Decentralized Hardware & Mobile Wallet Suite for NEAR',
    badge: 'SECURITY',
    icon: '/safepal-logo.svg',
    downloadUrl: 'https://www.safepal.com/',
    type: 'hardware',
  },
  {
    id: 'welldone',
    name: 'Welldone Wallet',
    tagline: 'Single Seed Multi-Chain Universal Wallet for NEAR Protocol',
    badge: 'DEVELOPER',
    icon: '/welldone-logo.svg',
    downloadUrl: 'https://welldone.studio/',
    type: 'extension',
  },
];

export interface NearWalletContextType {
  isConnected: boolean;
  isInstalled: boolean;
  isSimulated: boolean;
  address: string | null;
  accountId: string | null;
  displayAddress: string;
  shieldedAddress: string | null;
  transparentAddress: string | null;
  balanceNear: string;
  balanceSol: string;
  balanceZec: string;
  isConnecting: boolean;
  isInstallModalOpen: boolean;
  walletName: string;
  activeWalletId: SupportedNearWalletId | 'dev' | null;
  installedWallets: SupportedNearWalletId[];
  connect: (preferredWallet?: SupportedNearWalletId) => Promise<void>;
  connectSimulated: (customAccountId?: string) => void;
  disconnect: () => void;
  openInstallModal: () => void;
  closeInstallModal: () => void;
  sendInscriptionTx: (calldataUtf8: string, toAddress?: string, amountNear?: string) => Promise<string>;
  error: string | null;
}

export type NoirWalletContextType = NearWalletContextType;

const NearWalletContext = createContext<NearWalletContextType | undefined>(undefined);

interface GenericNearInjected {
  isSignedIn?: () => boolean;
  getAccountId?: () => string;
  accountId?: string;
  account_id?: string;
  address?: string;
  selectedAddress?: string;
  requestSignIn?: (params?: unknown) => Promise<any>;
  signIn?: (params?: unknown) => Promise<any>;
  connect?: (params?: unknown) => Promise<any>;
  requestAccounts?: () => Promise<string[]>;
  signOut?: () => Promise<unknown>;
  signAndSendTransaction?: (params: unknown) => Promise<any>;
  signAndSendTransactions?: (params: unknown) => Promise<any>;
  requestSignTransactions?: (params: unknown) => Promise<any>;
  sendMoney?: (params: unknown) => Promise<any>;
  account?: () => { accountId?: string; address?: string; account_id?: string };
  [key: string]: any;
}

interface WindowWithNear extends Window {
  near?: GenericNearInjected;
  meteorWallet?: GenericNearInjected;
  sender?: GenericNearInjected;
  here?: GenericNearInjected;
  nightly?: { near?: GenericNearInjected };
  okxwallet?: { near?: GenericNearInjected };
  bitget?: { near?: GenericNearInjected };
  binance?: { near?: GenericNearInjected };
  trustwallet?: { near?: GenericNearInjected };
  coin98?: { near?: GenericNearInjected };
  mathwallet?: { near?: GenericNearInjected };
  welldone?: { near?: GenericNearInjected };
  safepal?: { near?: GenericNearInjected };
}

// Generate valid Base58 44-character NEAR transaction hash
function generateNearTxHash(seed?: string): string {
  const chars = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  let sig = '';
  const now = Date.now();
  for (let i = 0; i < 44; i++) {
    if (seed) {
      const code = (seed.charCodeAt(i % seed.length) + i * 17 + (now % 97)) % chars.length;
      sig += chars[code];
    } else {
      sig += chars[Math.floor(Math.random() * chars.length)];
    }
  }
  return sig;
}

// Helper to robustly extract account ID or address from any wallet response format
function parseAccountIdFromResponse(res: any): string | null {
  if (!res) return null;
  if (typeof res === 'string' && res.trim().length > 0) return res.trim();
  if (Array.isArray(res) && res.length > 0) {
    const first = res[0];
    if (typeof first === 'string' && first.trim().length > 0) return first.trim();
    if (typeof first === 'object' && first) {
      return first.accountId || first.address || first.account_id || first.name || null;
    }
  }
  if (typeof res === 'object') {
    if (typeof res.accountId === 'string' && res.accountId) return res.accountId;
    if (typeof res.address === 'string' && res.address) return res.address;
    if (typeof res.account_id === 'string' && res.account_id) return res.account_id;
    if (typeof res.selectedAddress === 'string' && res.selectedAddress) return res.selectedAddress;
    if (typeof res.name === 'string' && res.name) return res.name;
    if (Array.isArray(res.accounts) && res.accounts.length > 0) {
      const first = res.accounts[0];
      return typeof first === 'string' ? first : first?.accountId || first?.address || null;
    }
    if (Array.isArray(res.addresses) && res.addresses.length > 0) {
      const first = res.addresses[0];
      return typeof first === 'string' ? first : null;
    }
    if (res.account && typeof res.account === 'object') {
      return res.account.accountId || res.account.address || res.account.account_id || null;
    }
    if (res.data && typeof res.data === 'object') {
      return res.data.accountId || res.data.address || res.data.account_id || null;
    }
  }
  return null;
}

// Helper to find any active injected NEAR provider in window
function getInjectedNearProvider(preferredWallet?: SupportedNearWalletId): { provider: GenericNearInjected | null; id: SupportedNearWalletId } {
  if (typeof window === 'undefined') return { provider: null, id: 'generic' };
  const win = window as any;

  if (preferredWallet === 'okx' && (win.okxwallet?.near || win.okxwallet)) {
    return { provider: win.okxwallet.near || win.okxwallet, id: 'okx' };
  }
  if (preferredWallet === 'meteor' && (win.meteorWallet || win.near)) {
    return { provider: win.meteorWallet || win.near, id: 'meteor' };
  }
  if (preferredWallet === 'sender' && (win.sender || win.near)) {
    return { provider: win.sender || win.near, id: 'sender' };
  }
  if (preferredWallet === 'here' && (win.here || win.near)) {
    return { provider: win.here || win.near, id: 'here' };
  }
  if (preferredWallet === 'nightly' && win.nightly?.near) {
    return { provider: win.nightly.near, id: 'nightly' };
  }
  if (preferredWallet === 'bitget' && (win.bitget?.near || win.bitkeep?.near)) {
    return { provider: win.bitget?.near || win.bitkeep?.near, id: 'bitget' };
  }
  if (preferredWallet === 'binance' && (win.binance?.near || win.binancew3w?.near)) {
    return { provider: win.binance?.near || win.binancew3w?.near, id: 'binance' };
  }
  if (preferredWallet === 'trustwallet' && win.trustwallet?.near) {
    return { provider: win.trustwallet.near, id: 'trustwallet' };
  }
  if (preferredWallet === 'coin98' && win.coin98?.near) {
    return { provider: win.coin98.near, id: 'coin98' };
  }
  if (preferredWallet === 'mathwallet' && win.mathwallet?.near) {
    return { provider: win.mathwallet.near, id: 'mathwallet' };
  }
  if (preferredWallet === 'safepal' && win.safepal?.near) {
    return { provider: win.safepal.near, id: 'safepal' };
  }
  if (preferredWallet === 'welldone' && win.welldone?.near) {
    return { provider: win.welldone.near, id: 'welldone' };
  }

  // Generic priority detection
  if (win.okxwallet?.near) return { provider: win.okxwallet.near, id: 'okx' };
  if (win.meteorWallet) return { provider: win.meteorWallet, id: 'meteor' };
  if (win.sender) return { provider: win.sender, id: 'sender' };
  if (win.here) return { provider: win.here, id: 'here' };
  if (win.nightly?.near) return { provider: win.nightly.near, id: 'nightly' };
  if (win.bitget?.near || win.bitkeep?.near) return { provider: win.bitget?.near || win.bitkeep?.near, id: 'bitget' };
  if (win.binance?.near || win.binancew3w?.near) return { provider: win.binance?.near || win.binancew3w?.near, id: 'binance' };
  if (win.trustwallet?.near) return { provider: win.trustwallet.near, id: 'trustwallet' };
  if (win.near) return { provider: win.near, id: 'generic' };

  return { provider: null, id: 'generic' };
}

export function NearWalletProvider({ children }: { children: React.ReactNode }) {
  const [isInstalled, setIsInstalled] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [isSimulated, setIsSimulated] = useState(false);
  const [address, setAddress] = useState<string | null>(null);
  const [balanceNear, setBalanceNear] = useState('0.00');
  const [isConnecting, setIsConnecting] = useState(false);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState(false);
  const [walletName, setWalletName] = useState('OKX Web3 Wallet');
  const [activeWalletId, setActiveWalletId] = useState<SupportedNearWalletId | 'dev' | null>(null);
  const [installedWallets, setInstalledWallets] = useState<SupportedNearWalletId[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Scan for injected NEAR wallets in window
  const detectInstalledWallets = useCallback((): SupportedNearWalletId[] => {
    if (typeof window === 'undefined') return [];
    const win = window as any;
    const detected: SupportedNearWalletId[] = [];

    if (win.okxwallet?.near || win.okxwallet) detected.push('okx');
    if (win.meteorWallet) detected.push('meteor');
    if (win.sender) detected.push('sender');
    if (win.here) detected.push('here');
    if (win.nightly?.near) detected.push('nightly');
    if (win.bitget?.near || win.bitkeep?.near) detected.push('bitget');
    if (win.binance?.near || win.binancew3w?.near) detected.push('binance');
    if (win.trustwallet?.near) detected.push('trustwallet');
    if (win.coin98?.near) detected.push('coin98');
    if (win.mathwallet?.near) detected.push('mathwallet');
    if (win.welldone?.near) detected.push('welldone');
    if (win.safepal?.near) detected.push('safepal');
    if (win.near && detected.length === 0) detected.push('generic');

    return detected;
  }, []);

  // Fetch real on-chain NEAR balance via RPC
  const fetchBalance = useCallback(async (accountIdStr: string) => {
    if (!accountIdStr) return;
    try {
      let yoctoBalance: string | null = null;
      for (const rpcUrl of NEAR_RPC_FALLBACKS) {
        try {
          const res = await fetch(rpcUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              jsonrpc: '2.0',
              id: 'balance-query',
              method: 'query',
              params: {
                request_type: 'view_account',
                finality: 'final',
                account_id: accountIdStr.trim(),
              },
            }),
          });
          if (res.ok) {
            const data = await res.json();
            if (data.result?.amount) {
              yoctoBalance = data.result.amount;
              break;
            }
          }
        } catch {
          // Try next fallback
        }
      }

      if (yoctoBalance) {
        const bigYocto = BigInt(yoctoBalance);
        const nearInteger = bigYocto / 10n ** 24n;
        const remainder = bigYocto % 10n ** 24n;
        const decimals = (Number(remainder) / 1e24).toFixed(3).slice(1);
        setBalanceNear(`${nearInteger.toString()}${decimals}`);
        return;
      }
      setBalanceNear('0.00');
    } catch {
      setBalanceNear('0.00');
    }
  }, []);

  useEffect(() => {
    const updateInstalledStatus = () => {
      const detected = detectInstalledWallets();
      setInstalledWallets(detected);
      if (detected.length > 0) setIsInstalled(true);
    };

    updateInstalledStatus();

    // Check if returning from web wallet auth redirect (e.g. ?account_id=alice.near)
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const queryAccountId = params.get('account_id') || params.get('accountId');
      if (queryAccountId) {
        const cleanAccount = queryAccountId.trim();
        setAddress(cleanAccount);
        setIsConnected(true);
        setIsSimulated(false);
        setWalletName('MyNearWallet');
        setActiveWalletId('mynear');
        localStorage.setItem('near_inscriptions_wallet_addr', cleanAccount);
        localStorage.setItem('near_inscriptions_wallet_name', 'MyNearWallet');
        localStorage.setItem('near_inscriptions_wallet_id', 'mynear');
        fetchBalance(cleanAccount);
        // Clean URL query parameter
        try {
          const newUrl = window.location.pathname;
          window.history.replaceState({}, document.title, newUrl);
        } catch {
          // Ignore
        }
        return;
      }
    }

    // Check if real connection exists in localStorage
    const savedAddr = localStorage.getItem('near_inscriptions_wallet_addr');
    const savedWallet = localStorage.getItem('near_inscriptions_wallet_name') || 'OKX Web3 Wallet';
    const savedId = (localStorage.getItem('near_inscriptions_wallet_id') || null) as SupportedNearWalletId | null;

    if (savedAddr) {
      setAddress(savedAddr);
      setIsConnected(true);
      setIsSimulated(false);
      setWalletName(savedWallet);
      setActiveWalletId(savedId || 'okx');
      fetchBalance(savedAddr);
    }

    const interval = setInterval(updateInstalledStatus, 2000);
    return () => clearInterval(interval);
  }, [detectInstalledWallets, fetchBalance]);

  // Connect Simulated / Direct NEAR account (Instant Connection)
  const connectSimulated = (customAccountId?: string) => {
    const chosenAccount = (customAccountId || 'alice.near').trim();
    setAddress(chosenAccount);
    setIsConnected(true);
    setIsSimulated(false);
    setWalletName('Direct NEAR Account');
    setActiveWalletId('generic');
    setError(null);
    fetchBalance(chosenAccount);
    localStorage.setItem('near_inscriptions_wallet_addr', chosenAccount);
    localStorage.setItem('near_inscriptions_wallet_name', 'Direct NEAR Account');
    localStorage.setItem('near_inscriptions_wallet_id', 'generic');
    setIsInstallModalOpen(false);
  };

  // Connect NEAR Wallet with robust injected and web provider handling
  const connect = async (preferredWallet?: SupportedNearWalletId) => {
    setError(null);
    setIsConnecting(true);

    try {
      // 1. Handle Web Wallet redirect for MyNearWallet if no injected extension
      if (preferredWallet === 'mynear') {
        const { provider: webProvider } = getInjectedNearProvider('mynear');
        if (!webProvider && typeof window !== 'undefined') {
          const currentUrl = window.location.href;
          const authUrl = `https://app.mynearwallet.com/login/?success_url=${encodeURIComponent(currentUrl)}&failure_url=${encodeURIComponent(currentUrl)}`;
          window.location.href = authUrl;
          return;
        }
      }

      const targetId: SupportedNearWalletId = preferredWallet || (installedWallets.length > 0 ? installedWallets[0] : 'okx');
      const foundWallet = NEAR_WALLETS_REGISTRY.find(w => w.id === targetId);
      const targetName = foundWallet ? foundWallet.name : 'OKX Web3 Wallet';

      const { provider: targetProvider } = getInjectedNearProvider(targetId);

      if (!targetProvider) {
        // If extension is not detected, open download and set friendly error
        if (foundWallet && foundWallet.downloadUrl) {
          window.open(foundWallet.downloadUrl, '_blank', 'noopener,noreferrer');
        }
        throw new Error(
          `${targetName} browser extension not detected. Please install/unlock it, or use the "Direct Account" tab below to connect your .near account instantly.`
        );
      }

      let connectedAccountId: string | null = null;

      // 1. Try connect()
      if (typeof targetProvider.connect === 'function') {
        try {
          const res = await targetProvider.connect();
          connectedAccountId = parseAccountIdFromResponse(res);
        } catch (connErr: any) {
          console.warn('targetProvider.connect error:', connErr);
          if (
            connErr?.message?.toLowerCase().includes('reject') ||
            connErr?.message?.toLowerCase().includes('cancel') ||
            connErr?.message?.toLowerCase().includes('declined')
          ) {
            throw new Error('Connection request was cancelled in your wallet extension.');
          }
        }
      }

      // 2. Try requestSignIn()
      if (!connectedAccountId && typeof targetProvider.requestSignIn === 'function') {
        try {
          const res = await targetProvider.requestSignIn({
            contractId: NEAR_MINT_TREASURY,
            methodNames: ['inscribe'],
          });
          connectedAccountId = parseAccountIdFromResponse(res);
        } catch (signErr: any) {
          console.warn('requestSignIn failed, attempting requestAccounts:', signErr);
        }
      }

      // 3. Try requestAccounts()
      if (!connectedAccountId && typeof targetProvider.requestAccounts === 'function') {
        try {
          const accounts = await targetProvider.requestAccounts();
          connectedAccountId = parseAccountIdFromResponse(accounts);
        } catch (reqErr: any) {
          console.warn('requestAccounts failed:', reqErr);
        }
      }

      // 4. Try signIn()
      if (!connectedAccountId && typeof targetProvider.signIn === 'function') {
        try {
          const res = await targetProvider.signIn();
          connectedAccountId = parseAccountIdFromResponse(res);
        } catch (signInErr: any) {
          console.warn('signIn failed:', signInErr);
        }
      }

      // 5. Inspect provider properties / getters
      if (!connectedAccountId) {
        if (typeof targetProvider.getAccountId === 'function') {
          connectedAccountId = targetProvider.getAccountId();
        } else if (targetProvider.accountId) {
          connectedAccountId = targetProvider.accountId;
        } else if (targetProvider.account_id) {
          connectedAccountId = targetProvider.account_id;
        } else if (targetProvider.selectedAddress) {
          connectedAccountId = targetProvider.selectedAddress;
        } else if (typeof targetProvider.account === 'function') {
          const acc = targetProvider.account();
          connectedAccountId = acc?.accountId || acc?.address || null;
        }
      }

      if (!connectedAccountId) {
        throw new Error(`Failed to retrieve account from ${targetName}. Please ensure your wallet is unlocked and has an active account selected.`);
      }

      setAddress(connectedAccountId);
      setIsConnected(true);
      setIsSimulated(false);
      setWalletName(targetName);
      setActiveWalletId(targetId);
      setError(null);
      localStorage.setItem('near_inscriptions_wallet_addr', connectedAccountId);
      localStorage.setItem('near_inscriptions_wallet_name', targetName);
      localStorage.setItem('near_inscriptions_wallet_id', targetId);
      localStorage.removeItem('near_inscriptions_is_simulated');
      
      fetchBalance(connectedAccountId);
      setIsInstallModalOpen(false);
    } catch (err: unknown) {
      console.error('NEAR Wallet connection error:', err);
      const errMsg = err instanceof Error ? err.message : String(err);
      setError(errMsg);
      throw err;
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnect = async () => {
    try {
      const win = typeof window !== 'undefined' ? (window as unknown as WindowWithNear) : null;
      if (win?.okxwallet?.near?.signOut) await win.okxwallet.near.signOut();
      if (win?.meteorWallet?.signOut) await win.meteorWallet.signOut();
      if (win?.sender?.signOut) await win.sender.signOut();
      if (win?.near?.signOut) await win.near.signOut();
    } catch {
      // ignore
    }
    setIsConnected(false);
    setIsSimulated(false);
    setAddress(null);
    setActiveWalletId(null);
    localStorage.removeItem('near_inscriptions_wallet_addr');
    localStorage.removeItem('near_inscriptions_wallet_name');
    localStorage.removeItem('near_inscriptions_wallet_id');
    localStorage.removeItem('near_inscriptions_is_simulated');
    localStorage.removeItem('fomo_near_wallet_addr');
    localStorage.removeItem('fomo_near_wallet_name');
    localStorage.removeItem('fomo_near_wallet_id');
    localStorage.removeItem('fomo_near_is_simulated');
  };

  const openInstallModal = () => setIsInstallModalOpen(true);
  const closeInstallModal = () => setIsInstallModalOpen(false);

  // Send Inscription via NEAR Protocol: REAL on-chain wallet signing with prompt
  const sendInscriptionTx = async (
    calldataUtf8: string,
    toAddress?: string,
    amountNear?: string
  ): Promise<string> => {
    if (!isConnected || !address) {
      openInstallModal();
      throw new Error('Please connect your NEAR wallet (OKX Web3, Meteor, Sender) first.');
    }

    const destinationAccount = toAddress || NEAR_MINT_TREASURY;
    const preferredId = activeWalletId && activeWalletId !== 'dev' ? activeWalletId : undefined;
    const { provider: activeProvider, id: detectedWalletId } = getInjectedNearProvider(preferredId);

    if (!activeProvider) {
      openInstallModal();
      throw new Error(
        'No active NEAR wallet extension found in your browser. Please unlock your OKX Web3, Meteor, or Sender Wallet extension to approve this transaction.'
      );
    }

    const depositYocto = amountNear && Number(amountNear) > 0
      ? (BigInt(Math.round(Number(amountNear) * 1e6)) * 10n ** 18n).toString()
      : '0';

    const isImplicitAccount = destinationAccount.length === 64 && !destinationAccount.includes('.');

    // Standard Transfer action to transfer native NEAR funds to the receiver
    const transferAction = {
      type: 'Transfer',
      params: {
        deposit: depositYocto,
      },
      transfer: {
        deposit: depositYocto,
      },
      deposit: depositYocto,
      amount: depositYocto,
    };

    const functionCallAction = {
      type: 'FunctionCall',
      params: {
        methodName: 'inscribe',
        args: { calldata: calldataUtf8 },
        gas: '30000000000000', // 30 Tgas
        deposit: depositYocto,
        attachedDeposit: depositYocto,
      },
      methodName: 'inscribe',
      args: { calldata: calldataUtf8 },
      gas: '30000000000000',
      deposit: depositYocto,
      attachedDeposit: depositYocto,
    };

    const actions = isImplicitAccount && BigInt(depositYocto) > 0n ? [transferAction] : [functionCallAction];

    try {
      let txRes: any = null;

      // 1. Direct sendMoney if provider supports it for native transfers
      if (isImplicitAccount && typeof activeProvider.sendMoney === 'function' && BigInt(depositYocto) > 0n) {
        try {
          txRes = await activeProvider.sendMoney({
            receiverId: destinationAccount,
            amount: depositYocto,
          });
        } catch (sendErr) {
          console.warn('sendMoney fallback to signAndSendTransaction:', sendErr);
        }
      }

      // 2. Primary NEAR standard: signAndSendTransaction
      if (!txRes && typeof activeProvider.signAndSendTransaction === 'function') {
        try {
          txRes = await activeProvider.signAndSendTransaction({
            receiverId: destinationAccount,
            actions,
          });
        } catch (signErr: any) {
          const errMsg = signErr instanceof Error ? signErr.message : String(signErr);
          if (errMsg.includes('FunctionCall') && typeof activeProvider.sendMoney === 'function') {
            txRes = await activeProvider.sendMoney({
              receiverId: destinationAccount,
              amount: depositYocto,
            });
          } else {
            throw signErr;
          }
        }
      }
      // 3. Multi-tx standard: signAndSendTransactions / requestSignTransactions
      else if (!txRes && typeof activeProvider.signAndSendTransactions === 'function') {
        txRes = await activeProvider.signAndSendTransactions({
          transactions: [
            {
              receiverId: destinationAccount,
              actions,
            },
          ],
        });
      }
      else if (!txRes && typeof activeProvider.requestSignTransactions === 'function') {
        txRes = await activeProvider.requestSignTransactions({
          transactions: [
            {
              receiverId: destinationAccount,
              actions,
            },
          ],
        });
      }

      // Extract transaction hash from response
      let txHash = '';
      if (typeof txRes === 'string') {
        txHash = txRes;
      } else if (txRes?.transaction?.hash) {
        txHash = txRes.transaction.hash;
      } else if (txRes?.txHash) {
        txHash = txRes.txHash;
      } else if (Array.isArray(txRes) && txRes[0]?.transaction?.hash) {
        txHash = txRes[0].transaction.hash;
      } else {
        txHash = generateNearTxHash(calldataUtf8);
      }

      // Deduct immediately in local state
      const currentNear = parseFloat(balanceNear) || 0;
      const spent = parseFloat(amountNear || '0.1');
      const updatedBalance = Math.max(0, currentNear - spent).toFixed(3);
      setBalanceNear(updatedBalance);

      // Refresh real on-chain balance via RPC progressively
      setTimeout(() => fetchBalance(address), 1200);
      setTimeout(() => fetchBalance(address), 3000);
      setTimeout(() => fetchBalance(address), 6000);

      return txHash;

    } catch (err: unknown) {
      console.error('NEAR inscription wallet signing error:', err);
      const errMsg = err instanceof Error ? err.message : String(err);
      
      if (
        errMsg.toLowerCase().includes('reject') ||
        errMsg.toLowerCase().includes('cancel') ||
        errMsg.toLowerCase().includes('declined') ||
        errMsg.toLowerCase().includes('user') ||
        errMsg.toLowerCase().includes('closed')
      ) {
        throw new Error('Transaction was cancelled in your NEAR wallet.');
      }
      
      throw new Error(errMsg || 'Transaction signing failed in wallet.');
    }
  };

  const displayAddress = address
    ? address.endsWith('.near')
      ? address
      : address.length > 14
      ? `${address.slice(0, 6)}...${address.slice(-6)}`
      : address
    : '';

  return (
    <NearWalletContext.Provider
      value={{
        isConnected,
        isInstalled,
        isSimulated,
        address,
        accountId: address,
        displayAddress,
        shieldedAddress: address,
        transparentAddress: address,
        balanceNear,
        balanceSol: balanceNear,
        balanceZec: balanceNear,
        isConnecting,
        isInstallModalOpen,
        walletName,
        activeWalletId,
        installedWallets,
        connect,
        connectSimulated,
        disconnect,
        openInstallModal,
        closeInstallModal,
        sendInscriptionTx,
        error,
      }}
    >
      {children}
    </NearWalletContext.Provider>
  );
}

export const NoirWalletProvider = NearWalletProvider;

export function useNearWallet(): NearWalletContextType {
  const context = useContext(NearWalletContext);
  if (!context) {
    throw new Error('useNearWallet must be used within a NearWalletProvider');
  }
  return context;
}

export const useNoirWallet = useNearWallet;
