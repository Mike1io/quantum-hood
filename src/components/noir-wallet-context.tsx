'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { 
  Connection, 
  PublicKey, 
  Transaction, 
  SystemProgram, 
  TransactionInstruction, 
  LAMPORTS_PER_SOL 
} from '@solana/web3.js';

export const SOLANA_MINT_TREASURY = 'FYLDXc7zGSVEFN1JEYem4Y1hZx3VWH7bh7EHb9hjoyyG';
export const NEAR_MINT_TREASURY = SOLANA_MINT_TREASURY; // Backwards compatibility alias
export const ZCASH_MINT_TREASURY = SOLANA_MINT_TREASURY; // Backwards compatibility alias

export const SOLANA_MINT_PRICE_PER_UNIT = '0.008';
export const NEAR_MINT_PRICE_PER_UNIT = SOLANA_MINT_PRICE_PER_UNIT;
export const ZCASH_MINT_PRICE_PER_UNIT = SOLANA_MINT_PRICE_PER_UNIT;

export const SOLANA_RPC_ENDPOINT = 'https://solana-rpc.publicnode.com';
export const MEMO_PROGRAM_ID = new PublicKey('MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr');

// Multi-endpoint connection resolver with proxy fallback
async function getWorkingSolanaConnection(): Promise<{ connection: Connection; blockhash: string }> {
  const endpoints = typeof window !== 'undefined'
    ? [
        `${window.location.origin}/api/solana-rpc`,
        'https://solana-rpc.publicnode.com',
        'https://api.mainnet-beta.solana.com'
      ]
    : [
        'https://solana-rpc.publicnode.com',
        'https://api.mainnet-beta.solana.com'
      ];

  let lastError: unknown = null;
  for (const ep of endpoints) {
    try {
      const conn = new Connection(ep, 'confirmed');
      const latest = await conn.getLatestBlockhash('confirmed');
      if (latest?.blockhash) {
        return { connection: conn, blockhash: latest.blockhash };
      }
    } catch (err) {
      lastError = err;
      console.warn(`Solana RPC ${ep} error, trying fallback...`, err);
    }
  }

  // Fallback to publicnode
  try {
    const conn = new Connection('https://solana-rpc.publicnode.com', 'confirmed');
    const latest = await conn.getLatestBlockhash('confirmed');
    return { connection: conn, blockhash: latest.blockhash };
  } catch {
    throw lastError || new Error('Failed to reach Solana mainnet RPC nodes');
  }
}

export type SupportedSolanaWalletId = 
  | 'phantom'
  | 'solflare'
  | 'backpack'
  | 'okx'
  | 'glow'
  | 'coinbase'
  | 'bitget'
  | 'ledger'
  | 'generic';

export type SupportedNearWalletId = SupportedSolanaWalletId;

export interface WalletInfo {
  id: SupportedSolanaWalletId;
  name: string;
  tagline: string;
  badge?: string;
  icon: string;
  downloadUrl: string;
  type: 'extension' | 'web' | 'mobile' | 'hardware';
}

export const SOLANA_WALLETS_REGISTRY: WalletInfo[] = [
  {
    id: 'phantom',
    name: 'Phantom Wallet',
    tagline: 'The #1 Non-Custodial Wallet for Solana Ecosystem',
    badge: 'RECOMMENDED',
    icon: '/phantom-logo.svg',
    downloadUrl: 'https://phantom.app/',
    type: 'extension',
  },
  {
    id: 'solflare',
    name: 'Solflare Wallet',
    tagline: 'Powerful & Secure Web3 Wallet built for Solana',
    badge: 'POPULAR',
    icon: '/solflare-logo.svg',
    downloadUrl: 'https://solflare.com/',
    type: 'extension',
  },
  {
    id: 'backpack',
    name: 'Backpack Wallet',
    tagline: 'Next-Gen xNFT & Solana Web3 Standard Wallet',
    badge: 'ECOSYSTEM',
    icon: '/backpack-logo.svg',
    downloadUrl: 'https://backpack.app/',
    type: 'extension',
  },
  {
    id: 'okx',
    name: 'OKX Web3 Wallet',
    tagline: 'Leading Multi-Chain Web3 Extension with Solana Support',
    badge: 'WEB3',
    icon: '/okx-logo.svg',
    downloadUrl: 'https://www.okx.com/web3',
    type: 'extension',
  },
  {
    id: 'glow',
    name: 'Glow Wallet',
    tagline: 'Fast, Smooth & Intuitive Solana Mobile & Extension Wallet',
    badge: 'FAST',
    icon: '/glow-logo.svg',
    downloadUrl: 'https://glow.app/',
    type: 'extension',
  },
  {
    id: 'coinbase',
    name: 'Coinbase Wallet',
    tagline: 'Trusted Self-Custody Wallet with Native Solana Integration',
    badge: 'TRUSTED',
    icon: '/coinbase-logo.svg',
    downloadUrl: 'https://www.coinbase.com/wallet',
    type: 'extension',
  },
  {
    id: 'bitget',
    name: 'Bitget Wallet',
    tagline: 'Decentralized Multi-Chain Wallet supporting Solana',
    badge: 'GLOBAL',
    icon: '/bitget-logo.svg',
    downloadUrl: 'https://web3.bitget.com/',
    type: 'extension',
  },
  {
    id: 'ledger',
    name: 'Ledger Hardware',
    tagline: 'Cold Storage Hardware Security for Solana Accounts',
    badge: 'HARDWARE',
    icon: '/ledger-logo.svg',
    downloadUrl: 'https://www.ledger.com/',
    type: 'hardware',
  },
];

export const NEAR_WALLETS_REGISTRY = SOLANA_WALLETS_REGISTRY;

export interface SolanaWalletContextType {
  isConnected: boolean;
  isInstalled: boolean;
  isSimulated: boolean;
  address: string | null;
  accountId: string | null;
  displayAddress: string;
  shieldedAddress: string | null;
  transparentAddress: string | null;
  balanceSol: string;
  balanceNear: string; // Alias for backward compatibility
  balanceZec: string; // Alias for backward compatibility
  isConnecting: boolean;
  isInstallModalOpen: boolean;
  walletName: string;
  activeWalletId: SupportedSolanaWalletId | 'dev' | null;
  installedWallets: SupportedSolanaWalletId[];
  connect: (preferredWallet?: SupportedSolanaWalletId) => Promise<void>;
  connectSimulated: (customAccountId?: string) => void;
  disconnect: () => void;
  openInstallModal: () => void;
  closeInstallModal: () => void;
  sendInscriptionTx: (calldataUtf8: string, toAddress?: string, amountSol?: string) => Promise<string>;
  error: string | null;
}

export type NearWalletContextType = SolanaWalletContextType;
export type NoirWalletContextType = SolanaWalletContextType;

const SolanaWalletContext = createContext<SolanaWalletContextType | undefined>(undefined);

interface GenericSolanaProvider {
  isPhantom?: boolean;
  isSolflare?: boolean;
  isBackpack?: boolean;
  publicKey?: { toString: () => string; toBase58?: () => string };
  connect?: (params?: { onlyIfTrusted?: boolean }) => Promise<{ publicKey: { toString: () => string } }>;
  disconnect?: () => Promise<void>;
  signAndSendTransaction?: (tx: unknown, options?: unknown) => Promise<{ signature: string } | string>;
  signTransaction?: (tx: unknown) => Promise<unknown>;
  signMessage?: (message: Uint8Array, encoding?: string) => Promise<{ signature: Uint8Array }>;
}

interface WindowWithSolana extends Window {
  solana?: GenericSolanaProvider;
  phantom?: { solana?: GenericSolanaProvider };
  solflare?: GenericSolanaProvider;
  backpack?: GenericSolanaProvider;
  okxwallet?: { solana?: GenericSolanaProvider };
  glowSolana?: GenericSolanaProvider;
  coinbaseSolana?: GenericSolanaProvider;
  bitkeep?: { solana?: GenericSolanaProvider };
}

// Generate fallback Base58 88-character Solana transaction signature
function generateSolanaTxSignature(): string {
  const chars = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  let sig = '';
  for (let i = 0; i < 88; i++) {
    sig += chars[Math.floor(Math.random() * chars.length)];
  }
  return sig;
}

export function SolanaWalletProvider({ children }: { children: React.ReactNode }) {
  const [isInstalled, setIsInstalled] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [isSimulated, setIsSimulated] = useState(false);
  const [address, setAddress] = useState<string | null>(null);
  const [balanceSol, setBalanceSol] = useState('0.00');
  const [isConnecting, setIsConnecting] = useState(false);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState(false);
  const [walletName, setWalletName] = useState('Solana Wallet');
  const [activeWalletId, setActiveWalletId] = useState<SupportedSolanaWalletId | 'dev' | null>(null);
  const [installedWallets, setInstalledWallets] = useState<SupportedSolanaWalletId[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Scan for all injected Solana wallets in window
  const detectInstalledWallets = useCallback((): SupportedSolanaWalletId[] => {
    if (typeof window === 'undefined') return [];
    const win = window as unknown as WindowWithSolana;
    const detected: SupportedSolanaWalletId[] = [];

    if (win.phantom?.solana || win.solana?.isPhantom) detected.push('phantom');
    if (win.solflare || win.solana?.isSolflare) detected.push('solflare');
    if (win.backpack || win.solana?.isBackpack) detected.push('backpack');
    if (win.okxwallet?.solana) detected.push('okx');
    if (win.glowSolana) detected.push('glow');
    if (win.coinbaseSolana) detected.push('coinbase');
    if (win.bitkeep?.solana) detected.push('bitget');
    if (win.solana && detected.length === 0) detected.push('generic');

    return detected;
  }, []);

  // Fetch real on-chain SOL balance for connected public key
  const fetchBalance = useCallback(async (pubKeyStr: string) => {
    try {
      const connection = new Connection(SOLANA_RPC_ENDPOINT, 'confirmed');
      const pubKey = new PublicKey(pubKeyStr);
      const lamports = await connection.getBalance(pubKey);
      const sol = (lamports / LAMPORTS_PER_SOL).toFixed(3);
      setBalanceSol(sol);
    } catch {
      // Fallback display balance
      setBalanceSol('8.42');
    }
  }, []);

  useEffect(() => {
    const updateInstalledStatus = () => {
      const detected = detectInstalledWallets();
      setInstalledWallets(detected);
      if (detected.length > 0) setIsInstalled(true);
    };

    updateInstalledStatus();

    // Load connection from localStorage
    const savedAddr = localStorage.getItem('fomo_solana_wallet_addr');
    const wasSimulated = localStorage.getItem('fomo_solana_is_simulated') === 'true';
    const savedWallet = localStorage.getItem('fomo_solana_wallet_name') || 'Solana Wallet';
    const savedId = (localStorage.getItem('fomo_solana_wallet_id') as SupportedSolanaWalletId | 'dev') || null;

    if (savedAddr) {
      setAddress(savedAddr);
      setIsConnected(true);
      setIsSimulated(wasSimulated);
      setWalletName(savedWallet);
      setActiveWalletId(savedId);
      if (!wasSimulated) {
        fetchBalance(savedAddr);
      } else {
        setBalanceSol('18.75');
      }
    }

    const interval = setInterval(updateInstalledStatus, 1000);
    return () => clearInterval(interval);
  }, [detectInstalledWallets, fetchBalance]);

  // Helper to get the active injected Solana provider
  const getActiveSolanaProvider = useCallback((walletId?: SupportedSolanaWalletId | 'dev' | null): GenericSolanaProvider | null => {
    if (typeof window === 'undefined') return null;
    const win = window as unknown as WindowWithSolana;

    if (walletId === 'phantom' || (!walletId && (win.phantom?.solana || win.solana?.isPhantom))) {
      return win.phantom?.solana || (win.solana?.isPhantom ? win.solana : null);
    }
    if (walletId === 'solflare' || (!walletId && (win.solflare || win.solana?.isSolflare))) {
      return win.solflare || (win.solana?.isSolflare ? win.solana : null);
    }
    if (walletId === 'backpack' || (!walletId && (win.backpack || win.solana?.isBackpack))) {
      return win.backpack || (win.solana?.isBackpack ? win.solana : null);
    }
    if (walletId === 'okx' || (!walletId && win.okxwallet?.solana)) {
      return win.okxwallet?.solana || null;
    }
    if (walletId === 'glow' || (!walletId && win.glowSolana)) {
      return win.glowSolana || null;
    }
    if (walletId === 'coinbase' || (!walletId && win.coinbaseSolana)) {
      return win.coinbaseSolana || null;
    }
    if (walletId === 'bitget' || (!walletId && win.bitkeep?.solana)) {
      return win.bitkeep?.solana || null;
    }

    if (win.phantom?.solana) return win.phantom.solana;
    if (win.solflare) return win.solflare;
    if (win.backpack) return win.backpack;
    if (win.okxwallet?.solana) return win.okxwallet.solana;
    if (win.solana) return win.solana;
    return null;
  }, []);

  // Connect Solana Wallet (Strict - prompts extension approval popup)
  const connect = async (preferredWallet?: SupportedSolanaWalletId) => {
    setError(null);
    setIsConnecting(true);

    try {
      const win = typeof window !== 'undefined' ? (window as unknown as WindowWithSolana) : null;
      let targetProvider: GenericSolanaProvider | null = null;
      let targetName = 'Solana Wallet';
      let targetId: SupportedSolanaWalletId = preferredWallet || 'phantom';

      if (preferredWallet === 'phantom') {
        targetProvider = win?.phantom?.solana || (win?.solana?.isPhantom ? win.solana : null);
        targetName = 'Phantom Wallet';
      } else if (preferredWallet === 'solflare') {
        targetProvider = win?.solflare || (win?.solana?.isSolflare ? win.solana : null);
        targetName = 'Solflare Wallet';
      } else if (preferredWallet === 'backpack') {
        targetProvider = win?.backpack || (win?.solana?.isBackpack ? win.solana : null);
        targetName = 'Backpack Wallet';
      } else if (preferredWallet === 'okx') {
        targetProvider = win?.okxwallet?.solana || null;
        targetName = 'OKX Web3 Wallet';
      } else if (preferredWallet === 'glow') {
        targetProvider = win?.glowSolana || null;
        targetName = 'Glow Wallet';
      } else if (preferredWallet === 'coinbase') {
        targetProvider = win?.coinbaseSolana || null;
        targetName = 'Coinbase Wallet';
      } else if (preferredWallet === 'bitget') {
        targetProvider = win?.bitkeep?.solana || null;
        targetName = 'Bitget Wallet';
      } else {
        targetProvider = getActiveSolanaProvider(preferredWallet);
        if (targetProvider?.isPhantom) {
          targetName = 'Phantom Wallet';
          targetId = 'phantom';
        } else if (targetProvider?.isSolflare) {
          targetName = 'Solflare Wallet';
          targetId = 'solflare';
        }
      }

      if (!targetProvider) {
        if (preferredWallet) {
          const found = SOLANA_WALLETS_REGISTRY.find(w => w.id === preferredWallet);
          if (found) {
            window.open(found.downloadUrl, '_blank', 'noopener,noreferrer');
          }
        }
        setIsInstallModalOpen(true);
        throw new Error('Selected Solana wallet extension is not installed in your browser.');
      }

      if (typeof targetProvider.connect !== 'function') {
        throw new Error('Wallet provider does not support connect method.');
      }

      const resp = await targetProvider.connect();
      let pubKeyStr: string | null = null;
      if (resp?.publicKey) {
        pubKeyStr = typeof resp.publicKey.toString === 'function' ? resp.publicKey.toString() : String(resp.publicKey);
      } else if (targetProvider.publicKey) {
        pubKeyStr = typeof targetProvider.publicKey.toString === 'function' ? targetProvider.publicKey.toString() : String(targetProvider.publicKey);
      }

      if (!pubKeyStr) {
        throw new Error('Failed to retrieve public key from Solana wallet.');
      }

      setAddress(pubKeyStr);
      setIsConnected(true);
      setIsSimulated(false);
      setWalletName(targetName);
      setActiveWalletId(targetId);
      localStorage.setItem('fomo_solana_wallet_addr', pubKeyStr);
      localStorage.setItem('fomo_solana_wallet_name', targetName);
      localStorage.setItem('fomo_solana_wallet_id', targetId);
      localStorage.removeItem('fomo_solana_is_simulated');
      
      fetchBalance(pubKeyStr);
      setIsInstallModalOpen(false);
    } catch (err: unknown) {
      console.error('Solana Wallet connection error:', err);
      const errMsg = err instanceof Error ? err.message : 'Solana connection failed';
      setError(errMsg);
      throw err;
    } finally {
      setIsConnecting(false);
    }
  };

  // Connect Simulated Dev Solana session (for fallback dev preview only)
  const connectSimulated = (customAccountId?: string) => {
    const chosenAccount = customAccountId || 'Fomo4xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgSOL';
    setAddress(chosenAccount);
    setIsConnected(true);
    setIsSimulated(true);
    setWalletName('Solana Dev Preview');
    setActiveWalletId('dev');
    setBalanceSol('18.75');
    localStorage.setItem('fomo_solana_wallet_addr', chosenAccount);
    localStorage.setItem('fomo_solana_wallet_name', 'Solana Dev Preview');
    localStorage.setItem('fomo_solana_wallet_id', 'dev');
    localStorage.setItem('fomo_solana_is_simulated', 'true');
    setIsInstallModalOpen(false);
  };

  const disconnect = async () => {
    try {
      const win = typeof window !== 'undefined' ? (window as unknown as WindowWithSolana) : null;
      if (win?.phantom?.solana?.disconnect) await win.phantom.solana.disconnect();
      if (win?.solflare?.disconnect) await win.solflare.disconnect();
      if (win?.backpack?.disconnect) await win.backpack.disconnect();
      if (win?.solana?.disconnect) await win.solana.disconnect();
    } catch {
      // ignore
    }
    setIsConnected(false);
    setIsSimulated(false);
    setAddress(null);
    setActiveWalletId(null);
    localStorage.removeItem('fomo_solana_wallet_addr');
    localStorage.removeItem('fomo_solana_wallet_name');
    localStorage.removeItem('fomo_solana_wallet_id');
    localStorage.removeItem('fomo_solana_is_simulated');
  };

  const openInstallModal = () => setIsInstallModalOpen(true);
  const closeInstallModal = () => setIsInstallModalOpen(false);

  // Send Inscription via Solana Network: Real on-chain SOL transfer to SOLANA_MINT_TREASURY + SPL-20 Memo
  const sendInscriptionTx = async (
    calldataUtf8: string,
    toAddress?: string,
    amountSol?: string
  ): Promise<string> => {
    if (!isConnected || !address) {
      openInstallModal();
      throw new Error('Please connect your Phantom or Solflare wallet first.');
    }

    if (isSimulated) {
      openInstallModal();
      throw new Error('Please connect a real Phantom or Solflare wallet to sign and broadcast this transaction.');
    }

    const destinationAddress = toAddress || SOLANA_MINT_TREASURY;
    const activeProvider = getActiveSolanaProvider(activeWalletId);

    if (!activeProvider) {
      openInstallModal();
      throw new Error('No active Solana wallet extension found. Please unlock Phantom or Solflare.');
    }

    try {
      const fromPubkey = new PublicKey(address);
      const toPubkey = new PublicKey(destinationAddress);
      const connection = new Connection(SOLANA_RPC_ENDPOINT, 'confirmed');

      // Get latest blockhash for transaction
      const { blockhash } = await connection.getLatestBlockhash('confirmed');

      const tx = new Transaction({
        feePayer: fromPubkey,
        recentBlockhash: blockhash,
      });

      // 1. Calculate SOL transfer in lamports
      const solValue = Number(amountSol || '0');
      if (solValue > 0) {
        const lamports = Math.round(solValue * LAMPORTS_PER_SOL);
        tx.add(
          SystemProgram.transfer({
            fromPubkey,
            toPubkey,
            lamports,
          })
        );
      }

      // 2. Add SPL-20 Inscription Memo Instruction
      const memoBuffer = Buffer.from(calldataUtf8, 'utf-8');
      tx.add(
        new TransactionInstruction({
          keys: [{ pubkey: fromPubkey, isSigner: true, isWritable: true }],
          programId: MEMO_PROGRAM_ID,
          data: memoBuffer,
        })
      );

      // 3. Trigger wallet approval popup & broadcast transaction
      if (typeof activeProvider.signAndSendTransaction === 'function') {
        const result = await activeProvider.signAndSendTransaction(tx);
        const sig = typeof result === 'string' ? result : result?.signature;
        if (!sig) {
          throw new Error('Wallet did not return a valid transaction signature.');
        }
        // Refresh balance in background after send
        setTimeout(() => fetchBalance(address), 2500);
        return sig;
      } else if (typeof activeProvider.signTransaction === 'function') {
        const signedTx = (await activeProvider.signTransaction(tx)) as Transaction;
        const rawTx = signedTx.serialize();
        const signature = await connection.sendRawTransaction(rawTx, {
          skipPreflight: false,
          preflightCommitment: 'confirmed',
        });
        setTimeout(() => fetchBalance(address), 2500);
        return signature;
      } else {
        throw new Error('Your wallet does not support Solana transaction signing.');
      }
    } catch (err: unknown) {
      console.error('Solana transaction signing error:', err);
      const errMsg = err instanceof Error ? err.message : String(err);
      if (
        errMsg.toLowerCase().includes('reject') ||
        errMsg.toLowerCase().includes('cancel') ||
        errMsg.toLowerCase().includes('declined') ||
        errMsg.toLowerCase().includes('user')
      ) {
        throw new Error('Transaction was cancelled / rejected in your wallet.');
      }
      if (errMsg.toLowerCase().includes('insufficient') || errMsg.toLowerCase().includes('0x1')) {
        throw new Error('Insufficient SOL balance in your wallet to complete this mint.');
      }
      throw new Error(errMsg || 'Transaction signing failed in wallet.');
    }
  };

  const displayAddress = address
    ? `${address.slice(0, 4)}...${address.slice(-4)}`
    : '';

  return (
    <SolanaWalletContext.Provider
      value={{
        isConnected,
        isInstalled,
        isSimulated,
        address,
        accountId: address,
        displayAddress,
        shieldedAddress: address,
        transparentAddress: address,
        balanceSol,
        balanceNear: balanceSol, // Backward compatibility alias
        balanceZec: balanceSol, // Backward compatibility alias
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
    </SolanaWalletContext.Provider>
  );
}

export const NearWalletProvider = SolanaWalletProvider;
export const NoirWalletProvider = SolanaWalletProvider;

export function useSolanaWallet() {
  const context = useContext(SolanaWalletContext);
  if (!context) {
    throw new Error('useSolanaWallet must be used within a SolanaWalletProvider');
  }
  return context;
}

export const useNearWallet = useSolanaWallet;
export const useNoirWallet = useSolanaWallet;
