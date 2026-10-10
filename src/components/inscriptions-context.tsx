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
    minted: '1140300',
    holders: 6382,
    creator: 'nera.near',
    txHash: '8bA1c5UxvWbH9kL2pQm8rTy4sZvBnX6cDjF1gH3aKeR7',
    timestamp: 1703300000000,
  },
  {
    tick: 'NINS',
    max: '100000000',
    lim: '5000',
    minted: '23770000',
    holders: 142,
    creator: 'nearinscriptions.near',
    txHash: '4R7tY9wE2uI4oP6aDsF8gH1jK3lM5nO7pQ9rT2uV4wX6',
    timestamp: 1703200000000,
  },
];

const INITIAL_TRANSACTIONS: InscriptionTx[] = [
  {
    id: '#1099',
    txHash: '8km5PGEdsxTPNMq79B11F1BcQXyhqYnpJhqvrmRL5hZq',
    from: 'b472e219fb01c4568972acbd0f1e29384756adbc1234901ef546182930485761',
    to: 'a73fc138462ed1a58487db45c9ab720d75fe83b7e56a4ed7485871c99cf688b7',
    type: 'mint',
    tick: 'NERA',
    amt: '1000',
    rawJson: `{"p":"nrc-20","op":"mint","tick":"NERA","amt":"1000"}`,
    timestamp: Date.now() - 1000 * 25, // 25s ago
  },
  {
    id: '#1098',
    txHash: '7Nx9WbH9kL2pQm8rTy4sZvBnX6cDjF1gH3aKeR7tY9wE',
    from: 'e84f192837bc901ef546182930485761bcad29487c8ea8dc0f2bf5ee5577c912',
    to: 'a73fc138462ed1a58487db45c9ab720d75fe83b7e56a4ed7485871c99cf688b7',
    type: 'mint',
    tick: 'NERA',
    amt: '10000',
    rawJson: `{"p":"nrc-20","op":"mint","tick":"NERA","amt":"1000","repeat":10}`,
    timestamp: Date.now() - 1000 * 65, // 1m ago
  },
  {
    id: '#1097',
    txHash: '9aKeR7tY9wE2uI4oP6aDsF8gH1jK3lM5nO7pQ9rT2uV4',
    from: 'a91f384756adbc1234901ef546182930485761bcad29487c8ea8dc0f2bf5ee55',
    to: 'a73fc138462ed1a58487db45c9ab720d75fe83b7e56a4ed7485871c99cf688b7',
    type: 'mint',
    tick: 'NERA',
    amt: '5000',
    rawJson: `{"p":"nrc-20","op":"mint","tick":"NERA","amt":"1000","repeat":5}`,
    timestamp: Date.now() - 1000 * 140, // 2.3m ago
  },
  {
    id: '#1096',
    txHash: '2K3lM5nO7pQ9rT2uV4wX6yZ8bA1c5UxvWbH9kL2pQm8r',
    from: 'c74f192837bc901ef546182930485761bcad2948bb5174b8c159fa15c1d0a3a1',
    to: 'a73fc138462ed1a58487db45c9ab720d75fe83b7e56a4ed7485871c99cf688b7',
    type: 'mint',
    tick: 'NERA',
    amt: '2000',
    rawJson: `{"p":"nrc-20","op":"mint","tick":"NERA","amt":"1000","repeat":2}`,
    timestamp: Date.now() - 1000 * 220, // 3.6m ago
  },
  {
    id: '#1095',
    txHash: '2uI4oP6aDsF8gH1jK3lM5nO7pQ9rT2uV4wX6yZ8bA1c5',
    from: 'd39a1f7c8ea8dc0f2bf5ee5577c912e84f192837bc901ef546182930485761bc',
    to: 'a73fc138462ed1a58487db45c9ab720d75fe83b7e56a4ed7485871c99cf688b7',
    type: 'mint',
    tick: 'NERA',
    amt: '25000',
    rawJson: `{"p":"nrc-20","op":"mint","tick":"NERA","amt":"1000","repeat":25}`,
    timestamp: Date.now() - 1000 * 330, // 5.5m ago
  },
  {
    id: '#1094',
    txHash: '5nO7pQ9rT2uV4wX6yZ8bA1c5UxvWbH9kL2pQm8rTy4sZ',
    from: 'f83b1029c72a8da4568972acbd0f1e29384756adbc987612340987654321fedcba',
    to: 'a73fc138462ed1a58487db45c9ab720d75fe83b7e56a4ed7485871c99cf688b7',
    type: 'mint',
    tick: 'NERA',
    amt: '1000',
    rawJson: `{"p":"nrc-20","op":"mint","tick":"NERA","amt":"1000"}`,
    timestamp: Date.now() - 1000 * 460, // 7.6m ago
  },
  {
    id: '#1093',
    txHash: '3ZvBnX6cDjF1gH3aKeR7tY9wE2uI4oP6aDsF8gH1jK3l',
    from: '15c1d0a3a1e57921c97c8ea8dc0f2bf5ee5577c9bb5174b8c159fa15c1d0a3a1',
    to: 'a73fc138462ed1a58487db45c9ab720d75fe83b7e56a4ed7485871c99cf688b7',
    type: 'mint',
    tick: 'NERA',
    amt: '20000',
    rawJson: `{"p":"nrc-20","op":"mint","tick":"NERA","amt":"1000","repeat":20}`,
    timestamp: Date.now() - 1000 * 620, // 10.3m ago
  },
  {
    id: '#1092',
    txHash: '6cDjF1gH3aKeR7tY9wE2uI4oP6aDsF8gH1jK3lM5nO7p',
    from: '8972acbd0f1e29384756adbc1234901ef546182930485761bcad29487c8ea8dc',
    to: 'a73fc138462ed1a58487db45c9ab720d75fe83b7e56a4ed7485871c99cf688b7',
    type: 'mint',
    tick: 'NERA',
    amt: '3000',
    rawJson: `{"p":"nrc-20","op":"mint","tick":"NERA","amt":"1000","repeat":3}`,
    timestamp: Date.now() - 1000 * 810, // 13.5m ago
  },
  {
    id: '#1091',
    txHash: '1c5UxvWbH9kL2pQm8rTy4sZvBnX6cDjF1gH3aKeR7tY9',
    from: '3a1e57921c97c8ea8dc0f2bf5ee5577c912e84f192837bc901ef5461829304857',
    to: 'a73fc138462ed1a58487db45c9ab720d75fe83b7e56a4ed7485871c99cf688b7',
    type: 'mint',
    tick: 'NERA',
    amt: '10000',
    rawJson: `{"p":"nrc-20","op":"mint","tick":"NERA","amt":"1000","repeat":10}`,
    timestamp: Date.now() - 1000 * 1050, // 17.5m ago
  },
  {
    id: '#1090',
    txHash: '4Ty4sZvBnX6cDjF1gH3aKeR7tY9wE2uI4oP6aDsF8gH1',
    from: '7c8ea8dc0f2bf5ee5577c912e84f192837bc901ef546182930485761bcad2948',
    to: 'a73fc138462ed1a58487db45c9ab720d75fe83b7e56a4ed7485871c99cf688b7',
    type: 'mint',
    tick: 'NERA',
    amt: '50000',
    rawJson: `{"p":"nrc-20","op":"mint","tick":"NERA","amt":"1000","repeat":50}`,
    timestamp: Date.now() - 1000 * 1350, // 22.5m ago
  },
  {
    id: '#1089',
    txHash: '8gH1jK3lM5nO7pQ9rT2uV4wX6yZ8bA1c5UxvWbH9kL2p',
    from: '94a8e219fb01c4568972acbd0f1e29384756adbc1234901ef546182930485761',
    to: 'a73fc138462ed1a58487db45c9ab720d75fe83b7e56a4ed7485871c99cf688b7',
    type: 'mint',
    tick: 'NERA',
    amt: '1000',
    rawJson: `{"p":"nrc-20","op":"mint","tick":"NERA","amt":"1000"}`,
    timestamp: Date.now() - 1000 * 1700, // 28m ago
  },
  {
    id: '#1088',
    txHash: '4wX6yZ8bA1c5UxvWbH9kL2pQm8rTy4sZvBnX6cDjF1gH',
    from: '2bf5ee5577c912e84f192837bc901ef546182930485761bcad29487c8ea8dc0f',
    to: 'a73fc138462ed1a58487db45c9ab720d75fe83b7e56a4ed7485871c99cf688b7',
    type: 'mint',
    tick: 'NERA',
    amt: '5000',
    rawJson: `{"p":"nrc-20","op":"mint","tick":"NERA","amt":"1000","repeat":5}`,
    timestamp: Date.now() - 1000 * 2200, // 36m ago
  },
  {
    id: '#1087',
    txHash: '5UxvWbH9kL2pQm8rTy4sZvBnX6cDjF1gH3aKeR7tY9wE',
    from: '5761bcad29487c8ea8dc0f2bf5ee5577c912e84f192837bc901ef54618293048',
    to: 'a73fc138462ed1a58487db45c9ab720d75fe83b7e56a4ed7485871c99cf688b7',
    type: 'mint',
    tick: 'NERA',
    amt: '8000',
    rawJson: `{"p":"nrc-20","op":"mint","tick":"NERA","amt":"1000","repeat":8}`,
    timestamp: Date.now() - 1000 * 2900, // 48m ago
  },
  {
    id: '#1086',
    txHash: '9rTy4sZvBnX6cDjF1gH3aKeR7tY9wE2uI4oP6aDsF8gH',
    from: 'e57921c97c8ea8dc0f2bf5ee5577c912e84f192837bc901ef546182930485761',
    to: 'a73fc138462ed1a58487db45c9ab720d75fe83b7e56a4ed7485871c99cf688b7',
    type: 'mint',
    tick: 'NERA',
    amt: '1000',
    rawJson: `{"p":"nrc-20","op":"mint","tick":"NERA","amt":"1000"}`,
    timestamp: Date.now() - 1000 * 3800, // 1h ago
  },
  {
    id: '#1085',
    txHash: '7KeR7tY9wE2uI4oP6aDsF8gH1jK3lM5nO7pQ9rT2uV4w',
    from: 'bb5174b8c159fa15c1d0a3a1e57921c97c8ea8dc0f2bf5ee5577c912e84f1928',
    to: 'a73fc138462ed1a58487db45c9ab720d75fe83b7e56a4ed7485871c99cf688b7',
    type: 'mint',
    tick: 'NERA',
    amt: '15000',
    rawJson: `{"p":"nrc-20","op":"mint","tick":"NERA","amt":"1000","repeat":15}`,
    timestamp: Date.now() - 1000 * 4800, // 1.3h ago
  },
  {
    id: '#1001',
    txHash: '8bA1c5UxvWbH9kL2pQm8rTy4sZvBnX6cDjF1gH3aKeR7',
    from: '94a8e219fb01c4568972acbd0f1e29384756adbc1234901ef546182930485761',
    to: 'a73fc138462ed1a58487db45c9ab720d75fe83b7e56a4ed7485871c99cf688b7',
    type: 'deploy',
    tick: 'NERA',
    amt: '0',
    rawJson: `{"p":"nrc-20","op":"deploy","tick":"NERA","max":"21000000","lim":"1000"}`,
    timestamp: Date.now() - 1000 * 60 * 60 * 24 * 7,
  },
  {
    id: '#1002',
    txHash: '4R7tY9wE2uI4oP6aDsF8gH1jK3lM5nO7pQ9rT2uV4wX6',
    from: 'bb5174b8c159fa15c1d0a3a1e57921c97c8ea8dc0f2bf5ee5577c912e84f1928',
    to: 'a73fc138462ed1a58487db45c9ab720d75fe83b7e56a4ed7485871c99cf688b7',
    type: 'deploy',
    tick: 'NINS',
    amt: '0',
    rawJson: `{"p":"nrc-20","op":"deploy","tick":"NINS","max":"100000000","lim":"5000"}`,
    timestamp: Date.now() - 1000 * 60 * 60 * 24 * 4,
  },
];

const SIMULATED_WALLETS = [
  'b472e219fb01c4568972acbd0f1e29384756adbc1234901ef546182930485761',
  'e84f192837bc901ef546182930485761bcad29487c8ea8dc0f2bf5ee5577c912',
  'a91f384756adbc1234901ef546182930485761bcad29487c8ea8dc0f2bf5ee55',
  'c74f192837bc901ef546182930485761bcad2948bb5174b8c159fa15c1d0a3a1',
  'd39a1f7c8ea8dc0f2bf5ee5577c912e84f192837bc901ef546182930485761bc',
  'f83b1029c72a8da4568972acbd0f1e29384756adbc987612340987654321fedcba',
  '15c1d0a3a1e57921c97c8ea8dc0f2bf5ee5577c9bb5174b8c159fa15c1d0a3a1',
  '8972acbd0f1e29384756adbc1234901ef546182930485761bcad29487c8ea8dc',
  '3a1e57921c97c8ea8dc0f2bf5ee5577c912e84f192837bc901ef5461829304857',
  '7c8ea8dc0f2bf5ee5577c912e84f192837bc901ef546182930485761bcad2948',
  '94a8e219fb01c4568972acbd0f1e29384756adbc1234901ef546182930485761',
  '2bf5ee5577c912e84f192837bc901ef546182930485761bcad29487c8ea8dc0f',
  '5761bcad29487c8ea8dc0f2bf5ee5577c912e84f192837bc901ef54618293048',
  'e57921c97c8ea8dc0f2bf5ee5577c912e84f192837bc901ef546182930485761',
  'bb5174b8c159fa15c1d0a3a1e57921c97c8ea8dc0f2bf5ee5577c912e84f1928',
  '4e91acbd0f1e29384756adbc1234901ef546182930485761bcad29487c8ea8dc',
  '62f5ee5577c912e84f192837bc901ef546182930485761bcad29487c8ea8dc0f',
  '81a8e219fb01c4568972acbd0f1e29384756adbc1234901ef546182930485761',
];

const SIMULATED_AMOUNTS = ['1000', '2000', '3000', '5000', '10000'];

export function InscriptionsProvider({ children }: { children: React.ReactNode }) {
  const [rawTokens, setRawTokens] = useState<Ink20Token[]>([]);
  const [rawTransactions, setRawTransactions] = useState<InscriptionTx[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const STORAGE_KEY_TOKENS = 'near_inscriptions_tokens_v79';
  const STORAGE_KEY_TXS = 'near_inscriptions_transactions_v79';
  const STORAGE_KEY_USER_PERMANENT = 'near_inscriptions_user_permanent_v79';
  const LEGACY_USER_KEYS = [
    'near_inscriptions_user_permanent_v75',
    'near_inscriptions_user_permanent_v74',
    'near_inscriptions_user_permanent_v73',
    'near_inscriptions_user_permanent_v72',
    'near_inscriptions_user_permanent_v71',
    'near_inscriptions_user_permanent_v70',
    'near_inscriptions_user_permanent_v69',
    'near_inscriptions_user_permanent_v68',
    'near_inscriptions_user_permanent_v67',
    'near_inscriptions_user_permanent_v66',
    'near_inscriptions_user_permanent_v65',
    'near_inscriptions_user_permanent_v64',
    'near_inscriptions_user_permanent_v63',
    'near_inscriptions_user_permanent_v62',
    'near_inscriptions_user_permanent_v61',
    'near_inscriptions_user_permanent_v60',
    'near_inscriptions_user_permanent_v59',
    'near_inscriptions_user_permanent_v58',
    'near_inscriptions_user_permanent_v57',
    'near_inscriptions_user_permanent_v56',
    'near_inscriptions_user_permanent_v55',
    'near_inscriptions_user_permanent_v54',
    'near_inscriptions_user_permanent_v53',
    'near_inscriptions_user_permanent_v52',
    'near_inscriptions_user_permanent_v51',
    'near_inscriptions_user_permanent_v50',
    'near_inscriptions_user_permanent_v49',
    'near_inscriptions_user_permanent_v48',
    'near_inscriptions_user_permanent_v47',
    'near_inscriptions_user_permanent_v46',
    'near_inscriptions_user_permanent_v45',
    'near_inscriptions_user_permanent_v44',
    'near_inscriptions_user_permanent_v43',
    'near_inscriptions_user_permanent_v42',
    'near_inscriptions_user_permanent_v41',
    'near_inscriptions_user_permanent_v40',
    'near_inscriptions_user_permanent_v39',
    'near_inscriptions_user_permanent_v38',
    'near_inscriptions_user_permanent_v37',
    'near_inscriptions_user_permanent_v36',
    'near_inscriptions_user_permanent_v35',
    'near_inscriptions_user_permanent_v34',
    'near_inscriptions_user_permanent_v33',
    'near_inscriptions_user_permanent_v32',
    'near_inscriptions_user_permanent_v31',
    'near_inscriptions_user_permanent_v30',
    'near_inscriptions_user_permanent_v29',
    'near_inscriptions_user_permanent_v28',
    'near_inscriptions_user_permanent_v27',
    'near_inscriptions_user_permanent_v26',
    'near_inscriptions_user_permanent_v25',
    'near_inscriptions_user_permanent_v24',
    'near_inscriptions_user_permanent_v23',
    'near_inscriptions_user_permanent_v22',
    'near_inscriptions_user_permanent_v21',
    'near_inscriptions_user_permanent_v20',
    'near_inscriptions_user_permanent_v19',
    'near_inscriptions_user_permanent_v18',
    'near_inscriptions_user_permanent_v17',
    'near_inscriptions_user_permanent_v16',
    'near_inscriptions_user_permanent_v15',
    'near_inscriptions_user_permanent_v14',
    'near_inscriptions_user_permanent_v13',
    'near_inscriptions_user_permanent_v12',
    'near_inscriptions_user_permanent_v11',
    'near_inscriptions_user_permanent_v10',
    'near_inscriptions_user_permanent_v9',
    'near_inscriptions_user_permanent_v8',
    'near_inscriptions_user_permanent_v7',
    'near_inscriptions_user_permanent_v6',
    'near_inscriptions_user_permanent_v5',
    'near_inscriptions_user_permanent_v4',
    'near_inscriptions_user_permanent_v3',
    'near_inscriptions_user_permanent_v2'
  ];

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
      const currentRaw = localStorage.getItem(STORAGE_KEY_USER_PERMANENT);
      const list: InscriptionTx[] = currentRaw ? JSON.parse(currentRaw) : [];
      
      // Also migrate from legacy keys if available
      for (const legKey of LEGACY_USER_KEYS) {
        const legRaw = localStorage.getItem(legKey);
        if (legRaw) {
          try {
            const parsedLeg: InscriptionTx[] = JSON.parse(legRaw);
            for (const item of parsedLeg) {
              if (!list.some(l => l.txHash.toLowerCase() === item.txHash.toLowerCase())) {
                list.push(item);
              }
            }
          } catch {}
        }
      }
      return list;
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
        const parsed: Ink20Token[] = JSON.parse(storedTokens);
        const mapped = parsed.map((t) => {
          if (t.tick.toUpperCase() === 'NERA') {
            const currentMinted = Number(t.minted || '0');
            return {
              ...t,
              minted: currentMinted < 1140300 ? '1140300' : (currentMinted > 15000000 ? '1140300' : t.minted),
              holders: Math.max(t.holders || 0, 6382),
            };
          }
          if (t.tick.toUpperCase() === 'NINS') {
            const currentMinted = Number(t.minted || '0');
            return {
              ...t,
              minted: currentMinted < 23770000 ? '23770000' : t.minted,
              holders: Math.max(t.holders || 0, 142),
            };
          }
          return t;
        });
        setRawTokens(mapped);
      } else {
        setRawTokens(INITIAL_TOKENS);
      }

      const permanentUserTxs = getUserPermanentTxs();
      const combined: InscriptionTx[] = [...permanentUserTxs];

      if (storedTxs) {
        try {
          const parsed: InscriptionTx[] = JSON.parse(storedTxs);
          for (const tx of parsed) {
            if (!combined.some(c => c.txHash.toLowerCase() === tx.txHash.toLowerCase())) {
              combined.push(tx);
            }
          }
        } catch {
          // ignore
        }
      }

      // Merge INITIAL_TRANSACTIONS
      for (const tx of INITIAL_TRANSACTIONS) {
        if (!combined.some(c => c.txHash.toLowerCase() === tx.txHash.toLowerCase())) {
          combined.push(tx);
        }
      }

      // Sort by newest timestamp first
      combined.sort((a, b) => b.timestamp - a.timestamp);
      setRawTransactions(combined);
    } catch (e) {
      console.error('Failed to load inscriptions data:', e);
      setRawTokens(INITIAL_TOKENS);
      setRawTransactions(INITIAL_TRANSACTIONS);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Background Live Mint Stream Simulation (Every 18s - 32s)
  useEffect(() => {
    const interval = setInterval(() => {
      // Pick random simulated wallet & amount
      const randomWallet = SIMULATED_WALLETS[Math.floor(Math.random() * SIMULATED_WALLETS.length)];
      const randomAmt = SIMULATED_AMOUNTS[Math.floor(Math.random() * SIMULATED_AMOUNTS.length)];
      const randomHash = makeNearTxHash(`${Date.now()}_${Math.random()}`);
      const randomId = `#${Math.floor(1100 + Math.random() * 8900)}`;

      const liveTx: InscriptionTx = {
        id: randomId,
        txHash: randomHash,
        from: randomWallet,
        to: 'a73fc138462ed1a58487db45c9ab720d75fe83b7e56a4ed7485871c99cf688b7',
        type: 'mint',
        tick: 'NERA',
        amt: randomAmt,
        rawJson: `{"p":"nrc-20","op":"mint","tick":"NERA","amt":"${randomAmt}"}`,
        timestamp: Date.now(),
      };

      setRawTransactions(prev => [liveTx, ...prev.slice(0, 49)]);

      setRawTokens(prev =>
        prev.map(tok => {
          if (tok.tick.toUpperCase() === 'NERA') {
            const nextMinted = BigInt(tok.minted) + BigInt(randomAmt);
            const maxSupply = BigInt(tok.max);
            return {
              ...tok,
              minted: (nextMinted > maxSupply ? maxSupply : nextMinted).toString(),
              holders: tok.holders + 1,
            };
          }
          return tok;
        })
      );
    }, 22000);

    return () => clearInterval(interval);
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
