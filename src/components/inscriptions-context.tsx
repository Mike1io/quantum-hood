'use client';

import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

export interface Ink20Token {
  tick: string;
  max: string;
  lim: string;
  minted: string;
  holders: number;
  creator: string;
  txHash: string;
  timestamp: number;
}

export type NRC20Token = Ink20Token;
export type Near20Token = Ink20Token;
export type SPL20Token = Ink20Token;
export type ZEC20Token = Ink20Token;

export interface InscriptionTx {
  id: string;
  txHash: string;
  from: string;
  to: string;
  type: 'deploy' | 'mint' | 'transfer';
  tick: string;
  amt: string;
  rawJson: string;
  timestamp: number;
}

interface InscriptionsContextType {
  tokens: Ink20Token[];
  transactions: InscriptionTx[];
  deployToken: (tick: string, max: string, lim: string, creator: string, txHash: string) => void;
  mintToken: (tick: string, amt: string, minter: string, txHash: string, customRawJson?: string) => void;
  transferToken: (tick: string, amt: string, from: string, to: string, txHash: string) => void;
  getBalances: (address: string) => { [tick: string]: string };
  isLoading: boolean;
}

const InscriptionsContext = createContext<InscriptionsContextType | undefined>(undefined);

// Generate valid Base58 44-character NEAR transaction hash
function makeNearTxHash(seedStr: string): string {
  const chars = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  let res = '';
  for (let i = 0; i < 44; i++) {
    const code = (seedStr.charCodeAt(i % seedStr.length) + i * 19 + 7) % chars.length;
    res += chars[code];
  }
  return res;
}

// Authentic NRC-20 Tokens on NEAR Protocol
const INITIAL_TOKENS: Ink20Token[] = [
  {
    tick: 'NERA',
    max: '21000000',
    lim: '1000',
    minted: '1052100',
    holders: 1420,
    creator: 'nera.near',
    txHash: '8bA1c5UxvWbH9kL2pQm8rTy4sZvBnX6cDjF1gH3aKeR7',
    timestamp: 1703300000000,
  },
  {
    tick: 'NINS',
    max: '100000000',
    lim: '2000',
    minted: '24600000',
    holders: 890,
    creator: 'nearinscriptions.near',
    txHash: '4R7tY9wE2uI4oP6aDsF8gH1jK3lM5nO7pQ9rT2uV4wX6',
    timestamp: 1703200000000,
  },
];

const INITIAL_TRANSACTIONS: InscriptionTx[] = [
  {
    id: '#1001',
    txHash: '8bA1c5UxvWbH9kL2pQm8rTy4sZvBnX6cDjF1gH3aKeR7',
    from: 'nera.near',
    to: 'a73fc138462ed1a58487db45c9ab720d75fe83b7e56a4ed7485871c99cf688b7',
    type: 'deploy',
    tick: 'NERA',
    amt: '0',
    rawJson: `{"p":"nrc-20","op":"deploy","tick":"NERA","max":"21000000","lim":"1000"}`,
    timestamp: 1703300000000,
  },
  {
    id: '#1002',
    txHash: '4R7tY9wE2uI4oP6aDsF8gH1jK3lM5nO7pQ9rT2uV4wX6',
    from: 'nearinscriptions.near',
    to: 'a73fc138462ed1a58487db45c9ab720d75fe83b7e56a4ed7485871c99cf688b7',
    type: 'deploy',
    tick: 'NINS',
    amt: '0',
    rawJson: `{"p":"nrc-20","op":"deploy","tick":"NINS","max":"100000000","lim":"2000"}`,
    timestamp: 1703200000000,
  },
];

export function InscriptionsProvider({ children }: { children: React.ReactNode }) {
  const [rawTokens, setRawTokens] = useState<Ink20Token[]>([]);
  const [rawTransactions, setRawTransactions] = useState<InscriptionTx[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const STORAGE_KEY_TOKENS = 'near_inscriptions_tokens_v3';
  const STORAGE_KEY_TXS = 'near_inscriptions_transactions_v3';
  const STORAGE_KEY_USER_PERMANENT = 'near_inscriptions_user_permanent_v3';

  const saveUserPermanentTx = (tx: InscriptionTx) => {
    if (typeof window === 'undefined') return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY_USER_PERMANENT);
      const list: InscriptionTx[] = raw ? JSON.parse(raw) : [];
      if (!list.some((t) => t.txHash.toLowerCase() === tx.txHash.toLowerCase())) {
        const updated = [tx, ...list];
        localStorage.setItem(STORAGE_KEY_USER_PERMANENT, JSON.stringify(updated));
      }
    } catch (e) {
      console.error('Failed to save permanent user tx:', e);
    }
  };

  const getUserPermanentTxs = (): InscriptionTx[] => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(STORAGE_KEY_USER_PERMANENT);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  function saveTokens(updatedTokens: Ink20Token[]) {
    setRawTokens(updatedTokens);
    localStorage.setItem(STORAGE_KEY_TOKENS, JSON.stringify(updatedTokens));
  }

  function saveTransactions(updatedTxs: InscriptionTx[]) {
    setRawTransactions(updatedTxs);
    localStorage.setItem(STORAGE_KEY_TXS, JSON.stringify(updatedTxs));
  }

  // Load from local storage or set initial state
  useEffect(() => {
    try {
      const storedTokens = localStorage.getItem(STORAGE_KEY_TOKENS);
      const storedTxs = localStorage.getItem(STORAGE_KEY_TXS);

      if (storedTokens) {
        setRawTokens(JSON.parse(storedTokens));
      } else {
        setRawTokens(INITIAL_TOKENS);
      }

      const permanentUserTxs = getUserPermanentTxs();

      if (storedTxs) {
        const parsed: InscriptionTx[] = JSON.parse(storedTxs);
        const combined = [...permanentUserTxs];
        for (const tx of parsed) {
          if (!combined.some(c => c.txHash === tx.txHash)) {
            combined.push(tx);
          }
        }
        setRawTransactions(combined);
      } else {
        const combined = [...permanentUserTxs];
        for (const tx of INITIAL_TRANSACTIONS) {
          if (!combined.some(c => c.txHash === tx.txHash)) {
            combined.push(tx);
          }
        }
        setRawTransactions(combined);
      }
    } catch (e) {
      console.error('Failed to load inscriptions data:', e);
      setRawTokens(INITIAL_TOKENS);
      setRawTransactions(INITIAL_TRANSACTIONS);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Deploy Token
  const deployToken = (
    tick: string,
    max: string,
    lim: string,
    creator: string,
    txHash: string
  ) => {
    const normTick = tick.toUpperCase();
    if (rawTokens.some((t) => t.tick.toUpperCase() === normTick)) {
      throw new Error(`Token ${normTick} already exists on NEAR.`);
    }

    const newToken: Ink20Token = {
      tick: normTick,
      max,
      lim,
      minted: '0',
      holders: 1,
      creator,
      txHash,
      timestamp: Date.now(),
    };

    const newTx: InscriptionTx = {
      id: `#${Math.floor(10000 + Math.random() * 90000)}`,
      txHash,
      from: creator,
      to: 'a73fc138462ed1a58487db45c9ab720d75fe83b7e56a4ed7485871c99cf688b7',
      type: 'deploy',
      tick: normTick,
      amt: '0',
      rawJson: `{"p":"nrc-20","op":"deploy","tick":"${normTick}","max":"${max}","lim":"${lim}"}`,
      timestamp: Date.now(),
    };

    saveUserPermanentTx(newTx);
    const updatedTokens = [newToken, ...rawTokens];
    const updatedTxs = [newTx, ...rawTransactions];
    saveTokens(updatedTokens);
    saveTransactions(updatedTxs);
  };

  // Mint Token
  const mintToken = (
    tick: string,
    amt: string,
    minter: string,
    txHash: string,
    customRawJson?: string
  ) => {
    const normTick = tick.toUpperCase();
    const targetToken = rawTokens.find((t) => t.tick.toUpperCase() === normTick);

    const mintAmt = BigInt(amt);
    if (mintAmt <= 0n) throw new Error('Invalid mint amount.');

    const newTx: InscriptionTx = {
      id: `#${Math.floor(10000 + Math.random() * 90000)}`,
      txHash,
      from: minter,
      to: 'a73fc138462ed1a58487db45c9ab720d75fe83b7e56a4ed7485871c99cf688b7',
      type: 'mint',
      tick: normTick,
      amt,
      rawJson:
        customRawJson ||
        `{"p":"nrc-20","op":"mint","tick":"${normTick}","amt":"${amt}"}`,
      timestamp: Date.now(),
    };

    saveUserPermanentTx(newTx);

    if (targetToken) {
      const currentMinted = BigInt(targetToken.minted);
      const maxSupply = BigInt(targetToken.max);
      const nextMinted = currentMinted + mintAmt > maxSupply ? maxSupply : currentMinted + mintAmt;

      const updatedTokens = rawTokens.map((t) => {
        if (t.tick.toUpperCase() === normTick) {
          return {
            ...t,
            minted: nextMinted.toString(),
            holders: t.holders + 1,
          };
        }
        return t;
      });
      saveTokens(updatedTokens);
    }

    const updatedTxs = [newTx, ...rawTransactions];
    saveTransactions(updatedTxs);
  };

  // Transfer Token
  const transferToken = (
    tick: string,
    amt: string,
    from: string,
    to: string,
    txHash: string
  ) => {
    const normTick = tick.toUpperCase();
    const newTx: InscriptionTx = {
      id: `#${Math.floor(10000 + Math.random() * 90000)}`,
      txHash,
      from,
      to,
      type: 'transfer',
      tick: normTick,
      amt,
      rawJson: `{"p":"nrc-20","op":"transfer","tick":"${normTick}","amt":"${amt}"}`,
      timestamp: Date.now(),
    };

    saveUserPermanentTx(newTx);
    const updatedTxs = [newTx, ...rawTransactions];
    saveTransactions(updatedTxs);
  };

  // Calculate Balances for an address
  const getBalances = (address: string): { [tick: string]: string } => {
    if (!address) return {};
    const normAddr = address.toLowerCase();
    const balances: { [tick: string]: bigint } = {};

    for (let i = rawTransactions.length - 1; i >= 0; i--) {
      const tx = rawTransactions[i];
      const tick = tx.tick.toUpperCase();
      const amt = BigInt(tx.amt || '0');

      if (!balances[tick]) balances[tick] = 0n;

      if (tx.type === 'mint' && tx.from.toLowerCase() === normAddr) {
        balances[tick] += amt;
      } else if (tx.type === 'transfer') {
        if (tx.to.toLowerCase() === normAddr) {
          balances[tick] += amt;
        }
        if (tx.from.toLowerCase() === normAddr) {
          balances[tick] = balances[tick] >= amt ? balances[tick] - amt : 0n;
        }
      }
    }

    const result: { [tick: string]: string } = {};
    for (const [tick, val] of Object.entries(balances)) {
      if (val > 0n) {
        result[tick] = val.toString();
      }
    }
    return result;
  };

  return (
    <InscriptionsContext.Provider
      value={{
        tokens: rawTokens,
        transactions: rawTransactions,
        deployToken,
        mintToken,
        transferToken,
        getBalances,
        isLoading,
      }}
    >
      {children}
    </InscriptionsContext.Provider>
  );
}

export function useInscriptions() {
  const context = useContext(InscriptionsContext);
  if (!context) {
    throw new Error('useInscriptions must be used within an InscriptionsProvider');
  }
  return context;
}
