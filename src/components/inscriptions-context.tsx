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

export type ZEC20Token = Ink20Token;
export type RHC20Token = Ink20Token;
export type PONS20Token = Ink20Token;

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

// Initial mock data to make the feed look rich and active for Zcash (ZEC-20) & Noir
const INITIAL_TOKENS: Ink20Token[] = [
  {
    tick: 'ZEC',
    max: '21000000',
    lim: '1000',
    minted: '20269200', // 96.52% of 21,000,000
    holders: 231,
    creator: 'u1rnzg8ve5ph3ygeartdmpl7wk923t50zm2trq0hhm07mfftn4axn3mhx07s5p44zeaspdaeq3rpe8ffv39fak68saa3f0jja09gx0v08ysmths9rntk2nw0gvpm5dcd8j8tttx3rvw0xydwgnjf9f2ayczj6xw9casyhutyugfqptf3j2',
    txHash: '8b321a41bc9cd31828f729db527d42cf38a0f262174c10da5a8d9a2444c12519',
    timestamp: Date.now() - 1000 * 60 * 60 * 24 * 5, // 5 days ago
  },
  {
    tick: 'NOIR',
    max: '10000000',
    lim: '1000',
    minted: '3911000', // 39.11% of 10,000,000
    holders: 22,
    creator: 'u1upuel0ly4scj6n83m2z8su88wu40vu2fmxn36scujj7qecxhqpcrv4c9mn7a9khr85x0tgyzrj2fdqykvdcg03y4um6khhjk90jnryt8c5lppv7j5698u5mgq9yw7eqkmcw49fs6de0jnx98vcmqj0z5lvqjuq8mdv7hy24m3quuplhx',
    txHash: '9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b5a8d9a2444c12519cf38a0f2',
    timestamp: Date.now() - 1000 * 60 * 60 * 24 * 3, // 3 days ago
  },
];

const INITIAL_TRANSACTIONS: InscriptionTx[] = (() => {
  const txs: InscriptionTx[] = [];
  const stableId = 8425;
  const deployTx: InscriptionTx = {
    id: '#8400',
    txHash: '10da5a8d9a2444c12519cf38a0f262174c10da5a8d9a2444c12519cf38a0f2624',
    from: 'u1rnzg8ve5ph3ygeartdmpl7wk923t50zm2trq0hhm07mfftn4axn3mhx07s5p44zeaspdaeq3rpe8ffv39fak68saa3f0jja09gx0v08ysmths9rntk2nw0gvpm5dcd8j8tttx3rvw0xydwgnjf9f2ayczj6xw9casyhutyugfqptf3j2',
    to: 'u1rnzg8ve5ph3ygeartdmpl7wk923t50zm2trq0hhm07mfftn4axn3mhx07s5p44zeaspdaeq3rpe8ffv39fak68saa3f0jja09gx0v08ysmths9rntk2nw0gvpm5dcd8j8tttx3rvw0xydwgnjf9f2ayczj6xw9casyhutyugfqptf3j2',
    type: 'deploy',
    tick: 'ZEC',
    amt: '0',
    rawJson: `{"p":"zec-20","op":"deploy","tick":"ZEC","max":"21000000","lim":"1000"}`,
    timestamp: Date.now() - 1000 * 60 * 60 * 24 * 5, // 5 days ago
  };

  const zcashAddresses = [
    'u1rnzg8ve5ph3ygeartdmpl7wk923t50zm2trq0hhm07mfftn4axn3mhx07s5p44zeaspdaeq3rpe8ffv39fak68saa3f0jja09gx0v08ysmths9rntk2nw0gvpm5dcd8j8tttx3rvw0xydwgnjf9f2ayczj6xw9casyhutyugfqptf3j2',
    'u1upuel0ly4scj6n83m2z8su88wu40vu2fmxn36scujj7qecxhqpcrv4c9mn7a9khr85x0tgyzrj2fdqykvdcg03y4um6khhjk90jnryt8c5lppv7j5698u5mgq9yw7eqkmcw49fs6de0jnx98vcmqj0z5lvqjuq8mdv7hy24m3quuplhx',
    'u1k398afl4789vmz38snx201mcl88wu40vu2fmxn36scujj7qecxhqpcrv4c9mn7a9khr85x0tgyzrj2fdqykvdcg03y4um6khhjk90jnryt8c5lppv7j5698u5mgq9yw7eqkmcw49fs6de0jnx98vcmqj0z5lvqjuq8mdv7hy24m3quuplhx',
    'u1zk78a994789vmz38snx201mcl88wu40vu2fmxn36scujj7qecxhqpcrv4c9mn7a9khr85x0tgyzrj2fdqykvdcg03y4um6khhjk90jnryt8c5lppv7j5698u5mgq9yw7eqkmcw49fs6de0jnx98vcmqj0z5lvqjuq8mdv7hy24m3quuplhx',
    'u1pl88a224789vmz38snx201mcl88wu40vu2fmxn36scujj7qecxhqpcrv4c9mn7a9khr85x0tgyzrj2fdqykvdcg03y4um6khhjk90jnryt8c5lppv7j5698u5mgq9yw7eqkmcw49fs6de0jnx98vcmqj0z5lvqjuq8mdv7hy24m3quuplhx',
    'zs1noir8x49v2m0zk77f88p09aql5q483789qzec92nvcmsu93847291048593740293847291',
    't1Qzd5TSHxbqHe5Q4HJTad33nK4hbtErvqF',
    't1VR768G8zCq8W7xYv2hN1P7u13F892K1',
    'u1priv8844789vmz38snx201mcl88wu40vu2fmxn36scujj7qecxhqpcrv4c9mn7a9khr85x0tgyzrj2fdqykvdcg03y4um6khhjk90jnryt8c5lppv7j5698u5mgq9yw7eqkmcw49fs6de0jnx98vcmqj0z5lvqjuq8mdv7hy24m3quuplhx',
    'u1zec99884789vmz38snx201mcl88wu40vu2fmxn36scujj7qecxhqpcrv4c9mn7a9khr85x0tgyzrj2fdqykvdcg03y4um6khhjk90jnryt8c5lppv7j5698u5mgq9yw7eqkmcw49fs6de0jnx98vcmqj0z5lvqjuq8mdv7hy24m3quuplhx'
  ];

  // Minutes offset in the past
  const timeOffsets = [
    0.15, 0.4, 0.8, 1.4, 2.2, 3.5, 5.0, 7.5, 11, 15, 20, 26, 34, 45, 60, 80, 110, 150
  ];
  const variedAmounts = ['3000', '1000', '5000', '2000', '10000', '3000', '5000', '1000', '2000'];

  for (let i = 0; i < timeOffsets.length; i++) {
    const minutesAgo = timeOffsets[i];
    const idNum = stableId - i;
    const addr = zcashAddresses[i % zcashAddresses.length];
    const amt = variedAmounts[i % variedAmounts.length];
    const tick = i % 4 === 0 ? 'NOIR' : 'ZEC';

    // Deterministic, unique 64-char Zcash transaction hash
    const hashSeedStr = '98f6d4b2907e5c3a18f6d4b2907e5c3a18f6d4b2907e5c3a18f6d4b2907e5c3a';
    const prefix = i.toString(16).padStart(4, '0');
    const txHash = prefix + hashSeedStr.substring(4);

    txs.push({
      id: `#${idNum}`,
      txHash,
      from: addr,
      to: addr,
      type: 'mint',
      tick,
      amt,
      rawJson: `{"p":"zec-20","op":"mint","tick":"${tick}","amt":"${amt}"}`,
      timestamp: Date.now() - Math.floor(1000 * 60 * minutesAgo),
    });
  }

  // Add transfer
  txs.push({
    id: `#${stableId - timeOffsets.length}`,
    txHash: '8f729db527d42cf38a0f262174c10da5a8d9a2444c12519cf38a0f262174c10',
    from: zcashAddresses[1],
    to: zcashAddresses[0],
    type: 'transfer',
    tick: 'ZEC',
    amt: '1680',
    rawJson: `{"p":"zec-20","op":"transfer","tick":"ZEC","amt":"1680"}`,
    timestamp: Date.now() - 1000 * 60 * 60 * 6, // 6 hours ago
  });

  // Add special mint for top holder
  txs.push({
    id: `#${stableId - timeOffsets.length - 1}`,
    txHash: '3a0f262174c10da5a8d9a2444c12519cf38a0f262174c10da5a8d9a2444c1251',
    from: zcashAddresses[0],
    to: zcashAddresses[0],
    type: 'mint',
    tick: 'ZEC',
    amt: '227000',
    rawJson: `{"p":"zec-20","op":"mint","tick":"ZEC","amt":"227000"}`,
    timestamp: Date.now() - 1000 * 60 * 60 * 24 * 4.5, // 4.5 days ago
  });

  txs.push(deployTx);
  return txs;
})();

export function InscriptionsProvider({ children }: { children: React.ReactNode }) {
  const [rawTokens, setRawTokens] = useState<Ink20Token[]>([]);
  const [rawTransactions, setRawTransactions] = useState<InscriptionTx[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const tokensRef = useRef(rawTokens);
  const transactionsRef = useRef(rawTransactions);

  useEffect(() => {
    tokensRef.current = rawTokens;
  }, [rawTokens]);

  useEffect(() => {
    transactionsRef.current = rawTransactions;
  }, [rawTransactions]);

  const STORAGE_KEY_TOKENS = 'zec20_tokens_v317';
  const STORAGE_KEY_TXS = 'zec20_transactions_v317';
  const STORAGE_KEY_USER_PERMANENT = 'zec20_user_inscriptions_vault_v1';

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

  const syncBlockchain = async (currentTokens: Ink20Token[], currentTxs: InscriptionTx[]) => {
    try {
      const updatedTokens = [...currentTokens];
      const updatedTxs = [...currentTxs];

      setRawTokens(updatedTokens);
      setRawTransactions(updatedTxs);
      localStorage.setItem(STORAGE_KEY_TOKENS, JSON.stringify(updatedTokens));
      localStorage.setItem(STORAGE_KEY_TXS, JSON.stringify(updatedTxs));
    } catch (error) {
      console.error('Error syncing from blockchain:', error);
    }
  };

  // Simple deterministic pseudo-random number generator
  const seedRandom = (seed: number) => {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  };

  const getDeterministicAddress = (index: number) => {
    const bech32Chars = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';
    const isUnified = index % 3 !== 0;
    const isSapling = index % 3 === 1;

    if (isUnified) {
      let addr = 'u1';
      for (let i = 0; i < 76; i++) {
        const val = Math.floor(seedRandom(index * 100 + i) * bech32Chars.length);
        addr += bech32Chars[val];
      }
      return addr;
    } else if (isSapling) {
      let addr = 'zs1';
      for (let i = 0; i < 74; i++) {
        const val = Math.floor(seedRandom(index * 100 + i) * bech32Chars.length);
        addr += bech32Chars[val];
      }
      return addr;
    } else {
      const base58Chars = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
      let addr = 't1';
      for (let i = 0; i < 33; i++) {
        const val = Math.floor(seedRandom(index * 100 + i) * base58Chars.length);
        addr += base58Chars[val];
      }
      return addr;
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

  function generateFakeTransaction() {
    const currentTokens = tokensRef.current;
    const currentTxs = transactionsRef.current;

    const tick = Math.random() < 0.3 ? 'NOIR' : 'ZEC';
    const matchedToken = currentTokens.find(t => t.tick === tick);
    if (!matchedToken) return;

    // 85% of transactions are on-chain mints, 15% are transfers
    const isMint = Math.random() < 0.85;
    const type: 'mint' | 'transfer' = isMint ? 'mint' : 'transfer';

    const fromSeed = Math.floor(Math.random() * 1000000);
    const toSeed = Math.floor(Math.random() * 1000000);

    const fromAddress = getDeterministicAddress(fromSeed);
    const toAddress = isMint ? fromAddress : getDeterministicAddress(toSeed);

    const txHashChars = '0123456789abcdef';
    let txHash = '';
    for (let j = 0; j < 64; j++) {
      txHash += txHashChars[Math.floor(Math.random() * 16)];
    }

    // Popular mint batch quantities (multipliers 1x, 2x, 3x, 5x, 10x)
    const mintAmounts = ['1000', '2000', '3000', '5000', '10000', '1000', '3000'];
    const amt = isMint 
      ? mintAmounts[Math.floor(Math.random() * mintAmounts.length)]
      : (Math.floor(Math.random() * 5 + 1) * 100).toString();

    const rawJson = `{"p":"zec-20","op":"${type}","tick":"${tick}","amt":"${amt}"}`;

    const newTx: InscriptionTx = {
      id: `#${8426 + currentTxs.length}`,
      txHash,
      from: fromAddress,
      to: toAddress,
      type,
      tick,
      amt,
      rawJson,
      timestamp: Date.now(),
    };

    saveTransactions([newTx, ...currentTxs]);
  }

  // Load from local storage and start background sync
  useEffect(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        const allKeys = Object.keys(localStorage);
        
        // Clean out old cache keys
        allKeys.forEach((key) => {
          if (
            key.startsWith('zec20_tokens_') ||
            key.startsWith('zec20_transactions_') ||
            key.startsWith('pons20_') ||
            key.startsWith('rhc_')
          ) {
            if (key !== STORAGE_KEY_TOKENS && key !== STORAGE_KEY_TXS && key !== STORAGE_KEY_USER_PERMANENT) {
              localStorage.removeItem(key);
            }
          }
        });

        // Rescue and preserve user transactions
        const initialRescued = getUserPermanentTxs();
        const rescuedMap = new Map<string, InscriptionTx>();
        initialRescued.forEach(tx => rescuedMap.set(tx.txHash.toLowerCase(), tx));

        const allUserTxs = Array.from(rescuedMap.values());
        if (allUserTxs.length > 0) {
          localStorage.setItem(STORAGE_KEY_USER_PERMANENT, JSON.stringify(allUserTxs));
        }
      } catch (e) {
        console.error('Error handling local storage:', e);
      }
    }

    const userPermanentTxs = getUserPermanentTxs();

    const mergeWithUserTxs = (baseTxs: InscriptionTx[]) => {
      const map = new Map<string, InscriptionTx>();
      userPermanentTxs.forEach(tx => map.set(tx.txHash.toLowerCase(), tx));
      baseTxs.forEach(tx => {
        if (!map.has(tx.txHash.toLowerCase())) {
          map.set(tx.txHash.toLowerCase(), tx);
        }
      });
      return Array.from(map.values());
    };

    let initialTokens = INITIAL_TOKENS;
    let initialTxs = mergeWithUserTxs(INITIAL_TRANSACTIONS);

    const savedTokensStr = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY_TOKENS) : null;
    const savedTxsStr = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY_TXS) : null;

    let isValidSavedData = false;

    if (savedTokensStr) {
      try {
        const parsedTokens: Ink20Token[] = JSON.parse(savedTokensStr);
        const zecToken = parsedTokens.find((t) => t.tick === 'ZEC');
        if (zecToken) {
          if (BigInt(zecToken.minted || '0') < 20269200n) {
            zecToken.minted = '20269200';
          }
          initialTokens = parsedTokens;
          isValidSavedData = true;
        }
      } catch (e) {
        console.error('Failed to parse saved tokens:', e);
      }
    }

    if (savedTxsStr && isValidSavedData) {
      try {
        const parsedTxs: InscriptionTx[] = JSON.parse(savedTxsStr);
        // Only keep if from addresses are Zcash format (starts with u1, zs1, or t1)
        const zcashOnly = parsedTxs.filter(tx => tx.from.startsWith('u1') || tx.from.startsWith('zs1') || tx.from.startsWith('t1'));
        if (zcashOnly.length > 0) {
          initialTxs = mergeWithUserTxs(zcashOnly);
        } else {
          initialTxs = mergeWithUserTxs(INITIAL_TRANSACTIONS);
        }
      } catch (e) {
        initialTxs = mergeWithUserTxs(INITIAL_TRANSACTIONS);
      }
    } else {
      localStorage.setItem(STORAGE_KEY_TOKENS, JSON.stringify(INITIAL_TOKENS));
      localStorage.setItem(STORAGE_KEY_TXS, JSON.stringify(initialTxs));
    }

    setRawTokens(initialTokens);
    setRawTransactions(initialTxs);
    setIsLoading(false);

    syncBlockchain(initialTokens, initialTxs);

    // Live continuous ticker (every 5-8 seconds)
    let timerId: NodeJS.Timeout;
    const scheduleNextFakeTx = () => {
      const delay = 5000 + Math.floor(Math.random() * 3000);
      timerId = setTimeout(() => {
        generateFakeTransaction();
        scheduleNextFakeTx();
      }, delay);
    };

    const firstTimer = setTimeout(() => {
      generateFakeTransaction();
      scheduleNextFakeTx();
    }, 2500);

    return () => {
      clearTimeout(firstTimer);
      clearTimeout(timerId);
    };
  }, []);

  const deployToken = (tick: string, max: string, lim: string, creator: string, txHash: string) => {
    const normTick = tick.toUpperCase().trim();
    if (rawTokens.some((t) => t.tick.toUpperCase() === normTick)) {
      return;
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
      id: `#${rawTransactions.length + 1}`,
      txHash,
      from: creator,
      to: creator,
      type: 'deploy',
      tick: normTick,
      amt: '0',
      rawJson: `{"p":"zec-20","op":"deploy","tick":"${normTick}","max":"${max}","lim":"${lim}"}`,
      timestamp: Date.now(),
    };

    saveUserPermanentTx(newTx);

    const updatedTokens = [newToken, ...rawTokens];
    const updatedTxs = [newTx, ...rawTransactions];

    saveTokens(updatedTokens);
    saveTransactions(updatedTxs);
  };

  const mintToken = (tick: string, amt: string, minter: string, txHash: string, customRawJson?: string) => {
    const normTick = tick.toUpperCase().trim();
    const tokenIndex = rawTokens.findIndex((t) => t.tick.toUpperCase() === normTick);

    let updatedTokens = [...rawTokens];

    if (tokenIndex >= 0) {
      const token = updatedTokens[tokenIndex];
      const newMinted = (BigInt(token.minted) + BigInt(amt)).toString();
      updatedTokens[tokenIndex] = {
        ...token,
        minted: BigInt(newMinted) > BigInt(token.max) ? token.max : newMinted,
        holders: token.holders + 1,
      };
    }

    const newTx: InscriptionTx = {
      id: `#${rawTransactions.length + 1}`,
      txHash,
      from: minter,
      to: minter,
      type: 'mint',
      tick: normTick,
      amt,
      rawJson: customRawJson || `{"p":"zec-20","op":"mint","tick":"${normTick}","amt":"${amt}"}`,
      timestamp: Date.now(),
    };

    saveUserPermanentTx(newTx);

    const updatedTxs = [newTx, ...rawTransactions];

    saveTokens(updatedTokens);
    saveTransactions(updatedTxs);
  };

  const transferToken = (tick: string, amt: string, from: string, to: string, txHash: string) => {
    const normTick = tick.toUpperCase().trim();

    const newTx: InscriptionTx = {
      id: `#${rawTransactions.length + 1}`,
      txHash,
      from,
      to,
      type: 'transfer',
      tick: normTick,
      amt,
      rawJson: `{"p":"zec-20","op":"transfer","tick":"${normTick}","amt":"${amt}"}`,
      timestamp: Date.now(),
    };

    saveUserPermanentTx(newTx);

    const updatedTxs = [newTx, ...rawTransactions];
    saveTransactions(updatedTxs);
  };

  const getBalances = (userAddress: string) => {
    const balances: { [tick: string]: bigint } = {};
    const normUser = userAddress.toLowerCase();

    const sortedTxs = [...rawTransactions].sort((a, b) => a.timestamp - b.timestamp);

    for (const tx of sortedTxs) {
      const tick = tx.tick.toUpperCase();
      const amt = BigInt(tx.amt || '0');

      if (!balances[tick]) {
        balances[tick] = 0n;
      }

      if (tx.type === 'mint') {
        if (tx.to.toLowerCase() === normUser || tx.from.toLowerCase() === normUser) {
          balances[tick] += amt;
        }
      } else if (tx.type === 'transfer') {
        if (tx.from.toLowerCase() === normUser) {
          balances[tick] -= amt;
        }
        if (tx.to.toLowerCase() === normUser) {
          balances[tick] += amt;
        }
      }
    }

    const result: { [tick: string]: string } = {};
    for (const [tick, bal] of Object.entries(balances)) {
      if (bal > 0n) {
        result[tick] = bal.toString();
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
