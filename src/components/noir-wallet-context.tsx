'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { getNoirWallet, isNoirWalletInstalled, detectProvider, ZcashAPI } from '@noir-wallet/sdk';

export const ZCASH_MINT_TREASURY = 'u1rnzg8ve5ph3ygeartdmpl7wk923t50zm2trq0hhm07mfftn4axn3mhx07s5p44zeaspdaeq3rpe8ffv39fak68saa3f0jja09gx0v08ysmths9rntk2nw0gvpm5dcd8j8tttx3rvw0xydwgnjf9f2ayczj6xw9casyhutyugfqptf3j2';
export const ZCASH_MINT_PRICE_PER_UNIT = '0.00002';

export interface NoirWalletContextType {
  isConnected: boolean;
  isInstalled: boolean;
  isSimulated: boolean;
  address: string | null;
  displayAddress: string;
  shieldedAddress: string | null;
  transparentAddress: string | null;
  balanceZec: string;
  isConnecting: boolean;
  isInstallModalOpen: boolean;
  connect: () => Promise<void>;
  connectSimulated: () => void;
  disconnect: () => void;
  openInstallModal: () => void;
  closeInstallModal: () => void;
  sendInscriptionTx: (calldataUtf8: string, toAddress?: string, amountZec?: string) => Promise<string>;
  error: string | null;
}

const NoirWalletContext = createContext<NoirWalletContextType | undefined>(undefined);

interface LegacyNoirProvider {
  request?: (args: { method: string; params?: unknown[] | Record<string, unknown> }) => Promise<unknown>;
  enable?: () => Promise<string[]>;
  connect?: () => Promise<{ address?: string; accounts?: string[]; transparent?: string; shielded?: string }>;
  getAccounts?: () => Promise<string[] | { transparent?: string; shielded?: string }>;
  getBalance?: () => Promise<{ total?: string; available?: string; spendable?: string }>;
  sendTransaction?: (params: unknown) => Promise<string>;
  isNoir?: boolean;
  isNoirWallet?: boolean;
  zcash?: unknown;
}

interface CustomWindow extends Window {
  noirwallet?: {
    isNoirWallet: boolean;
    version?: string;
    zcash: unknown;
  };
  noir?: LegacyNoirProvider;
  zknoir?: LegacyNoirProvider;
  noirWallet?: LegacyNoirProvider;
  noirProvider?: LegacyNoirProvider;
  zcash?: unknown;
}

export function NoirWalletProvider({ children }: { children: React.ReactNode }) {
  const [isInstalled, setIsInstalled] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [isSimulated, setIsSimulated] = useState(false);
  const [address, setAddress] = useState<string | null>(null);
  const [shieldedAddress, setShieldedAddress] = useState<string | null>(null);
  const [transparentAddress, setTransparentAddress] = useState<string | null>(null);
  const [balanceZec, setBalanceZec] = useState('0.00');
  const [isConnecting, setIsConnecting] = useState(false);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const activeZcashApi = useRef<ZcashAPI | null>(null);

  // Helper to resolve active Noir provider
  const checkNoirInstalled = useCallback((): boolean => {
    if (typeof window === 'undefined') return false;
    if (isNoirWalletInstalled()) return true;

    const win = window as unknown as CustomWindow;
    if (win.noirwallet?.isNoirWallet || win.noirwallet?.zcash) return true;
    if (win.noir || win.zknoir || win.noirWallet || win.noirProvider) return true;

    return false;
  }, []);

  // Actively wait for Noir wallet injection if not yet loaded
  const waitForNoirProvider = async (timeoutMs = 1500): Promise<ZcashAPI | null> => {
    // 1. Try SDK immediate
    const sdkWallet = getNoirWallet();
    if (sdkWallet?.zcash) {
      activeZcashApi.current = sdkWallet.zcash;
      setIsInstalled(true);
      return sdkWallet.zcash;
    }

    // 2. Try window.noirwallet directly
    const win = typeof window !== 'undefined' ? (window as unknown as CustomWindow) : null;
    if (win?.noirwallet?.zcash) {
      const api = new ZcashAPI(win.noirwallet.zcash as any);
      activeZcashApi.current = api;
      setIsInstalled(true);
      return api;
    }

    // 3. Try detectProvider from SDK
    try {
      const zcashProvider = await detectProvider(timeoutMs);
      if (zcashProvider) {
        const api = new ZcashAPI(zcashProvider);
        activeZcashApi.current = api;
        setIsInstalled(true);
        return api;
      }
    } catch {
      // Detection timed out
    }

    // 4. Check again in window custom properties
    if (win?.noirwallet?.zcash) {
      const api = new ZcashAPI(win.noirwallet.zcash as any);
      activeZcashApi.current = api;
      setIsInstalled(true);
      return api;
    }

    return null;
  };

  // Periodic and event-based installation detection
  useEffect(() => {
    const updateInstalledStatus = () => {
      const installed = checkNoirInstalled();
      if (installed) setIsInstalled(true);
    };

    updateInstalledStatus();

    const handleInitialized = () => {
      setIsInstalled(true);
      silentCheckExistingAuth();
    };

    window.addEventListener('noirwallet#initialized', handleInitialized);
    window.addEventListener('noir#initialized', handleInitialized);

    const interval = setInterval(updateInstalledStatus, 800);

    // Initial silent check
    const silentCheckExistingAuth = async () => {
      try {
        const wallet = getNoirWallet();
        if (wallet?.zcash) {
          activeZcashApi.current = wallet.zcash;
          setIsInstalled(true);
          const existing = await wallet.zcash.getAccounts();
          if (existing) {
            const primaryAddr =
              existing.shielded ||
              existing.transparent ||
              existing.accounts?.[0]?.addresses?.shielded ||
              existing.accounts?.[0]?.addresses?.transparent;
            if (primaryAddr) {
              setAddress(primaryAddr);
              setShieldedAddress(existing.shielded || null);
              setTransparentAddress(existing.transparent || null);
              setIsConnected(true);
              setIsSimulated(false);
              localStorage.setItem('noir_wallet_connected_addr', primaryAddr);
              localStorage.removeItem('noir_wallet_is_simulated');

              // Fetch live balance
              try {
                const bal = await wallet.zcash.getBalance();
                if (bal?.total || bal?.available) {
                  setBalanceZec(bal.total || bal.available || '0.00');
                }
              } catch (be) {
                console.warn('Silent balance query note:', be);
              }
              return;
            }
          }
        }
      } catch (err) {
        console.warn('Silent account query note:', err);
      }

      // Check localStorage fallback
      const saved = localStorage.getItem('noir_wallet_connected_addr');
      const wasSimulated = localStorage.getItem('noir_wallet_is_simulated') === 'true';
      if (saved) {
        setAddress(saved);
        setIsConnected(true);
        setIsSimulated(wasSimulated);
        if (wasSimulated) setBalanceZec('24.50');
      }
    };

    silentCheckExistingAuth();

    return () => {
      clearInterval(interval);
      window.removeEventListener('noirwallet#initialized', handleInitialized);
      window.removeEventListener('noir#initialized', handleInitialized);
    };
  }, [checkNoirInstalled]);

  // Connect Noir Wallet trigger
  const connect = async () => {
    setError(null);
    setIsConnecting(true);

    try {
      // Step 1: Discover provider
      const zcashApi = await waitForNoirProvider(1200);

      if (zcashApi) {
        // Trigger official Noir extension approval popup
        const connResult = await zcashApi.connect();

        if (connResult) {
          const chosenAddr =
            connResult.shielded ||
            connResult.transparent ||
            connResult.accounts?.[0]?.addresses?.shielded ||
            connResult.accounts?.[0]?.addresses?.transparent;

          if (chosenAddr) {
            setAddress(chosenAddr);
            setShieldedAddress(connResult.shielded || null);
            setTransparentAddress(connResult.transparent || null);
            setIsConnected(true);
            setIsSimulated(false);
            setIsInstallModalOpen(false);
            localStorage.setItem('noir_wallet_connected_addr', chosenAddr);
            localStorage.removeItem('noir_wallet_is_simulated');

            // Fetch live balance
            try {
              const balanceResult = await zcashApi.getBalance();
              if (balanceResult?.total || balanceResult?.available) {
                setBalanceZec(balanceResult.total || balanceResult.available || '0.00');
              }
            } catch (e) {
              console.warn('Balance retrieval notice:', e);
            }

            setIsConnecting(false);
            return;
          }
        }
      }

      // Fallback check for legacy/alternative injected methods
      const win = typeof window !== 'undefined' ? (window as unknown as CustomWindow) : null;
      const legacyProvider = win?.noir || win?.zknoir || win?.noirWallet || win?.noirProvider;

      if (legacyProvider) {
        let legacyAccount: string | null = null;
        if (typeof legacyProvider.connect === 'function') {
          const res = await legacyProvider.connect();
          legacyAccount = res?.shielded || res?.transparent || res?.address || res?.accounts?.[0] || null;
        } else if (typeof legacyProvider.enable === 'function') {
          const accounts = await legacyProvider.enable();
          legacyAccount = accounts?.[0] || null;
        } else if (typeof legacyProvider.request === 'function') {
          const res = (await legacyProvider.request({ method: 'zcash_requestAccounts' })) as any;
          legacyAccount = res?.shielded || res?.transparent || (Array.isArray(res) ? res[0] : null);
        }

        if (legacyAccount) {
          setAddress(legacyAccount);
          setIsConnected(true);
          setIsSimulated(false);
          setIsInstallModalOpen(false);
          localStorage.setItem('noir_wallet_connected_addr', legacyAccount);
          localStorage.removeItem('noir_wallet_is_simulated');
          setIsConnecting(false);
          return;
        }
      }

      // If Noir Wallet is genuinely not found or not responding, open install modal
      setIsInstallModalOpen(true);
    } catch (err: unknown) {
      console.error('Noir wallet connection error:', err);
      const errMsg = err instanceof Error ? err.message : 'Noir connection failed';
      setError(errMsg);
      if (!checkNoirInstalled()) {
        setIsInstallModalOpen(true);
      }
    } finally {
      setIsConnecting(false);
    }
  };

  // Connect simulated Noir Zcash address for preview / local testing
  const connectSimulated = () => {
    const simulatedNoirAddr = 'zs1noir8x49v2m0zk77f88p09aql5q483789qzec';
    setAddress(simulatedNoirAddr);
    setShieldedAddress(simulatedNoirAddr);
    setTransparentAddress('t1VR768G8zCq8W7xYv2hN1P7u13F8');
    setIsConnected(true);
    setIsSimulated(true);
    setBalanceZec('24.50');
    localStorage.setItem('noir_wallet_connected_addr', simulatedNoirAddr);
    localStorage.setItem('noir_wallet_is_simulated', 'true');
    setIsInstallModalOpen(false);
  };

  const disconnect = async () => {
    try {
      if (activeZcashApi.current) {
        await activeZcashApi.current.disconnect();
      }
    } catch {
      // ignore
    }
    setIsConnected(false);
    setIsSimulated(false);
    setAddress(null);
    setShieldedAddress(null);
    setTransparentAddress(null);
    localStorage.removeItem('noir_wallet_connected_addr');
    localStorage.removeItem('noir_wallet_is_simulated');
  };

  const openInstallModal = () => setIsInstallModalOpen(true);
  const closeInstallModal = () => setIsInstallModalOpen(false);

  // Send Inscription via Noir Wallet
  const sendInscriptionTx = async (
    calldataUtf8: string,
    toAddress?: string,
    amountZec?: string
  ): Promise<string> => {
    if (!isConnected || !address) {
      openInstallModal();
      throw new Error('Noir Wallet is not connected.');
    }

    // 1. If in simulated dev session, produce mock hash
    if (isSimulated || address === 'zs1noir8x49v2m0zk77f88p09aql5q483789qzec') {
      const chars = '0123456789abcdef';
      let mockTx = '';
      for (let i = 0; i < 64; i++) {
        mockTx += chars[Math.floor(Math.random() * 16)];
      }
      return mockTx;
    }

    const targetTo = toAddress || ZCASH_MINT_TREASURY;
    const targetAmount = amountZec || ZCASH_MINT_PRICE_PER_UNIT;

    // 2. Format memo to ensure it stays within 512 bytes UTF-8 Zcash limit
    const memoBytes = new TextEncoder().encode(calldataUtf8).length;
    if (memoBytes > 512) {
      throw new Error(`Calldata payload exceeds Zcash 512-byte limit (${memoBytes} bytes). Please use a batch count format.`);
    }

    // 3. Real Noir Wallet SDK API call
    if (activeZcashApi.current) {
      try {
        const txid = await activeZcashApi.current.sendTransaction({
          to: targetTo,
          amount: targetAmount,
          memo: calldataUtf8,
          fundingSource: shieldedAddress ? 'shielded' : 'transparent',
        });
        if (txid) return txid;
        throw new Error('Noir Wallet returned empty transaction ID.');
      } catch (e: any) {
        console.error('Active Noir SDK sendTransaction error:', e);
        const errMsg = e?.message || String(e);

        if (
          errMsg.includes('InsufficientFunds') ||
          errMsg.includes('insufficient permitted funds') ||
          errMsg.includes('Zatoshis(0)') ||
          errMsg.includes('insufficient')
        ) {
          throw new Error(`Insufficient ZEC balance in Noir Wallet to pay ${targetAmount} ZEC + network gas fee (ZIP-317). Please fund your Noir Wallet.`);
        }

        if (errMsg.includes('User rejected') || errMsg.includes('User denied') || errMsg.includes('cancelled') || errMsg.includes('Cancel')) {
          throw new Error('Transaction was cancelled in Noir Wallet.');
        }

        if (errMsg.includes('memo') || errMsg.includes('too long') || errMsg.includes('exceed')) {
          throw new Error('Calldata payload exceeds Zcash 512-byte memo limit.');
        }

        throw new Error(errMsg || 'Transaction failed in Noir Wallet.');
      }
    }

    // 4. Legacy custom provider call
    const win = typeof window !== 'undefined' ? (window as unknown as CustomWindow) : null;
    const legacyProvider = win?.noir || win?.zknoir || win?.noirWallet;

    if (legacyProvider?.request) {
      try {
        const tx = (await legacyProvider.request({
          method: 'zcash_sendTransaction',
          params: [
            {
              to: targetTo,
              amount: targetAmount,
              memo: calldataUtf8,
            },
          ],
        })) as string;
        if (tx) return tx;
        throw new Error('Legacy Noir provider returned empty transaction ID.');
      } catch (e: any) {
        console.error('Legacy Noir request failed:', e);
        const errMsg = e?.message || String(e);
        if (errMsg.includes('InsufficientFunds') || errMsg.includes('Zatoshis(0)')) {
          throw new Error(`Insufficient ZEC balance in Noir Wallet for ${targetAmount} ZEC + gas fee.`);
        }
        if (errMsg.includes('User rejected') || errMsg.includes('cancelled')) {
          throw new Error('Transaction cancelled in Noir Wallet.');
        }
        throw new Error(errMsg || 'Transaction failed in Noir Wallet.');
      }
    }

    throw new Error('Noir Wallet provider is unavailable. Please check your extension.');
  };

  const displayAddress = address
    ? address.startsWith('zs1') || address.startsWith('t1') || address.startsWith('u1')
      ? `${address.slice(0, 7)}...${address.slice(-4)}`
      : `${address.slice(0, 6)}...${address.slice(-4)}`
    : '';

  return (
    <NoirWalletContext.Provider
      value={{
        isConnected,
        isInstalled,
        isSimulated,
        address,
        displayAddress,
        shieldedAddress,
        transparentAddress,
        balanceZec,
        isConnecting,
        isInstallModalOpen,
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
    </NoirWalletContext.Provider>
  );
}

export function useNoirWallet() {
  const context = useContext(NoirWalletContext);
  if (!context) {
    throw new Error('useNoirWallet must be used within a NoirWalletProvider');
  }
  return context;
}
