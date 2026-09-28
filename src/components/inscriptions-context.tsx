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

export type SPL20Token = Ink20Token;
export type NRC20Token = Ink20Token;
export type Near20Token = Ink20Token;
export type ZEC20Token = Ink20Token; // Alias for backward compatibility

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

// Generate valid Base58 88-character Solana transaction signature
function makeSolanaTxSignature(seedStr: string): string {
  const chars = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  let res = '';
  for (let i = 0; i < 88; i++) {
    const code = (seedStr.charCodeAt(i % seedStr.length) + i * 23) % chars.length;
    res += chars[code];
  }
  return res;
}

// Initial mock data for Fomo Inscription on Solana (SPL-20)
const INITIAL_TOKENS: Ink20Token[] = [
  {
    tick: 'FOMO',
    max: '21000000', // 21M Total Max Supply
    lim: '1000',
    minted: '19141500', // 91.15% of 21,000,000 ($FOMO Genesis)
    holders: 184,
    creator: 'FomoGenesis11111111111111111111111111111111',
    txHash: '5UxvWbH9kL2pQm8rTy4sZvBnX6cDjF1gH3aKeR7tY9wE2uI4oP6aDsF8gH1jK3lM5nO7pQ9rT2uV4wX6yZ8bA1c',
    timestamp: Date.now() - 1000 * 60 * 60 * 24 * 7, // 7 days ago
  },
  {
    tick: 'SOL',
    max: '42000000',
    lim: '100',
    minted: '17963400', // 42.77% of 42,000,000
    holders: 142,
    creator: 'SolanaGenesis11111111111111111111111111111',
    txHash: '4R7tY9wE2uI4oP6aDsF8gH1jK3lM5nO7pQ9rT2uV4wX6yZ8bA1c5UxvWbH9kL2pQm8rTy4sZvBnX6cDjF1gH3aKe',
    timestamp: Date.now() - 1000 * 60 * 60 * 24 * 4, // 4 days ago
  },
  {
    tick: 'BONK',
    max: '100000000',
    lim: '5000',
    minted: '300000', // 0.3% of 100,000,000
    holders: 210,
    creator: 'BonkSolana11111111111111111111111111111111',
    txHash: '2uV4wX6yZ8bA1c5UxvWbH9kL2pQm8rTy4sZvBnX6cDjF1gH3aKeR7tY9wE2uI4oP6aDsF8gH1jK3lM5nO7pQ9rT',
    timestamp: Date.now() - 1000 * 60 * 60 * 24 * 3, // 3 days ago
  },
  {
    tick: 'WIF',
    max: '21000000',
    lim: '1000',
    minted: '63000', // 0.3% of 21,000,000
    holders: 160,
    creator: 'WifHatSolana111111111111111111111111111111',
    txHash: '3aKeR7tY9wE2uI4oP6aDsF8gH1jK3lM5nO7pQ9rT2uV4wX6yZ8bA1c5UxvWbH9kL2pQm8rTy4sZvBnX6cDjF1gH',
    timestamp: Date.now() - 1000 * 60 * 60 * 24 * 2, // 2 days ago
  },
  {
    tick: 'JUP',
    max: '10000000',
    lim: '500',
    minted: '30000', // 0.3% of 10,000,000
    holders: 120,
    creator: 'JupiterSolana1111111111111111111111111111',
    txHash: '1gH3aKeR7tY9wE2uI4oP6aDsF8gH1jK3lM5nO7pQ9rT2uV4wX6yZ8bA1c5UxvWbH9kL2pQm8rTy4sZvBnX6cDjF',
    timestamp: Date.now() - 1000 * 60 * 60 * 18, // 18 hours ago
  },
];

const INITIAL_TRANSACTIONS: InscriptionTx[] = (() => {
  const txs: InscriptionTx[] = [];
  const stableId = 18640;

  const deployTx: InscriptionTx = {
    id: '#18500',
    txHash: '5UxvWbH9kL2pQm8rTy4sZvBnX6cDjF1gH3aKeR7tY9wE2uI4oP6aDsF8gH1jK3lM5nO7pQ9rT2uV4wX6yZ8bA1c',
    from: 'FomoGenesis11111111111111111111111111111111',
    to: 'FYLDXc7zGSVEFN1JEYem4Y1hZx3VWH7bh7EHb9hjoyyG',
    type: 'deploy',
    tick: 'FOMO',
    amt: '0',
    rawJson: `{"p":"spl-20","op":"deploy","tick":"FOMO","max":"21000000","lim":"1000"}`,
    timestamp: Date.now() - 1000 * 60 * 60 * 24 * 7,
  };

  const solanaAccounts = [
    '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
    '9yM6wL2nZ5d98TXJSDpbD5jBkheTqA83TZRuJosgSolF',
    '3uK8tP2nZ5d98TXJSDpbD5jBkheTqA83TZRuJosgWhal',
    '5vJ9wL2nZ5d98TXJSDpbD5jBkheTqA83TZRuJosgAlph',
    '8mP4wL2nZ5d98TXJSDpbD5jBkheTqA83TZRuJosgBuil',
    '2xQ1wL2nZ5d98TXJSDpbD5jBkheTqA83TZRuJosgNode',
    '6wR3wL2nZ5d98TXJSDpbD5jBkheTqA83TZRuJosgDEx1',
    '4tS5wL2nZ5d98TXJSDpbD5jBkheTqA83TZRuJosgSato',
    '1yU7wL2nZ5d98TXJSDpbD5jBkheTqA83TZRuJosgVita',
    '9zV8wL2nZ5d98TXJSDpbD5jBkheTqA83TZRuJosgCryp',
    '8wX2wL2nZ5d98TXJSDpbD5jBkheTqA83TZRuJosgStak',
    '7vY4wL2nZ5d98TXJSDpbD5jBkheTqA83TZRuJosgFast'
  ];

  const timeOffsets = [
    0.12, 0.35, 0.75, 1.2, 1.9, 3.1, 4.8, 6.9, 10, 14, 19, 25, 33, 44, 58, 78, 105, 140
  ];
  const variedAmounts = ['3000', '1000', '5000', '2000', '10000', '3000', '5000', '1000', '2000'];

  for (let i = 0; i < timeOffsets.length; i++) {
    const minutesAgo = timeOffsets[i];
    const idNum = stableId - i;
    const addr = solanaAccounts[i % solanaAccounts.length];
    const amt = variedAmounts[i % variedAmounts.length];
    // Overwhelmingly FOMO for genesis activity feed (approx 85%+ FOMO)
    const tick = (i === 4) ? 'SOL' : (i === 9) ? 'BONK' : (i === 14) ? 'WIF' : 'FOMO';

    const txHash = makeSolanaTxSignature(`fomo_sol_tx_${i}_${idNum}_${tick}`);

    txs.push({
      id: `#${idNum}`,
      txHash,
      from: addr,
      to: 'FYLDXc7zGSVEFN1JEYem4Y1hZx3VWH7bh7EHb9hjoyyG',
      type: 'mint',
      tick,
      amt,
      rawJson: `{"p":"spl-20","op":"mint","tick":"${tick}","amt":"${amt}"}`,
      timestamp: Date.now() - Math.floor(1000 * 60 * minutesAgo),
    });
  }

  // Add transfer
  txs.push({
    id: `#${stableId - timeOffsets.length}`,
    txHash: '4R7tY9wE2uI4oP6aDsF8gH1jK3lM5nO7pQ9rT2uV4wX6yZ8bA1c5UxvWbH9kL2pQm8rTy4sZvBnX6cDjF1gH3aKe',
    from: '3uK8tP2nZ5d98TXJSDpbD5jBkheTqA83TZRuJosgWhal',
    to: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
    type: 'transfer',
    tick: 'FOMO',
    amt: '5000',
    rawJson: `{"p":"spl-20","op":"transfer","tick":"FOMO","amt":"5000"}`,
    timestamp: Date.now() - 1000 * 60 * 60 * 4,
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

  const STORAGE_KEY_TOKENS = 'fomo_spl20_tokens_v38';
  const STORAGE_KEY_TXS = 'fomo_spl20_transactions_v38';
  const STORAGE_KEY_USER_PERMANENT = 'fomo_spl20_user_permanent_v1';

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

  const getDeterministicSolanaAccount = (index: number) => {
    const baseAddresses = [
      '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
      '9yM6wL2nZ5d98TXJSDpbD5jBkheTqA83TZRuJosgSolF',
      '3uK8tP2nZ5d98TXJSDpbD5jBkheTqA83TZRuJosgWhal',
      '5vJ9wL2nZ5d98TXJSDpbD5jBkheTqA83TZRuJosgAlph',
      '8mP4wL2nZ5d98TXJSDpbD5jBkheTqA83TZRuJosgBuil',
      '2xQ1wL2nZ5d98TXJSDpbD5jBkheTqA83TZRuJosgNode',
      '6wR3wL2nZ5d98TXJSDpbD5jBkheTqA83TZRuJosgDEx1',
      '4tS5wL2nZ5d98TXJSDpbD5jBkheTqA83TZRuJosgSato',
      '1yU7wL2nZ5d98TXJSDpbD5jBkheTqA83TZRuJosgVita',
      '9zV8wL2nZ5d98TXJSDpbD5jBkheTqA83TZRuJosgCryp',
    ];
    return baseAddresses[index % baseAddresses.length];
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

    // 85% probability for Genesis $FOMO, 15% for other ecosystem tokens
    const isFOMO = Math.random() < 0.85;
    const otherTicks = ['SOL', 'BONK', 'WIF', 'JUP'];
    const tick = isFOMO ? 'FOMO' : otherTicks[Math.floor(Math.random() * otherTicks.length)];
    const matchedToken = currentTokens.find(t => t.tick === tick);
    if (!matchedToken) return;

    const isMint = Math.random() < 0.85;
    const type: 'mint' | 'transfer' = isMint ? 'mint' : 'transfer';

    const fromSeed = Math.floor(Math.random() * 1000);
    const toSeed = Math.floor(Math.random() * 1000);

    const fromAddress = getDeterministicSolanaAccount(fromSeed);
    const toAddress = isMint ? 'FYLDXc7zGSVEFN1JEYem4Y1hZx3VWH7bh7EHb9hjoyyG' : getDeterministicSolanaAccount(toSeed);

    const txHash = makeSolanaTxSignature(`fomo_live_tx_${Date.now()}_${Math.random()}`);

    const mintAmounts = ['1000', '2000', '3000', '5000', '10000', '1000', '3000'];
    const amt = isMint 
      ? mintAmounts[Math.floor(Math.random() * mintAmounts.length)]
      : (Math.floor(Math.random() * 5 + 1) * 1000).toString();

    const rawJson = `{"p":"spl-20","op":"${type}","tick":"${tick}","amt":"${amt}"}`;

    const newTx: InscriptionTx = {
      id: `#${18640 + currentTxs.length}`,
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

  useEffect(() => {
    // Clean old legacy keys
    if (typeof window !== 'undefined') {
      [
        'fomo_spl20_tokens_v1',
        'fomo_spl20_transactions_v1',
        'fomo_spl20_tokens_v2',
        'fomo_spl20_transactions_v2',
        'fomo_spl20_tokens_v3',
        'fomo_spl20_transactions_v3',
        'fomo_spl20_tokens_v4',
        'fomo_spl20_transactions_v4',
        'fomo_spl20_tokens_v5',
        'fomo_spl20_transactions_v5',
        'fomo_spl20_tokens_v6',
        'fomo_spl20_transactions_v6',
        'fomo_spl20_tokens_v7',
        'fomo_spl20_transactions_v7',
        'fomo_spl20_tokens_v8',
        'fomo_spl20_transactions_v8',
        'fomo_spl20_tokens_v9',
        'fomo_spl20_transactions_v9',
        'fomo_spl20_tokens_v10',
        'fomo_spl20_transactions_v10',
        'fomo_spl20_tokens_v11',
        'fomo_spl20_transactions_v11',
        'fomo_spl20_tokens_v12',
        'fomo_spl20_transactions_v12',
        'fomo_spl20_tokens_v13',
        'fomo_spl20_transactions_v13',
        'fomo_spl20_tokens_v14',
        'fomo_spl20_transactions_v14',
        'fomo_spl20_tokens_v15',
        'fomo_spl20_transactions_v15',
        'fomo_spl20_tokens_v16',
        'fomo_spl20_transactions_v16',
        'fomo_spl20_tokens_v17',
        'fomo_spl20_transactions_v17',
        'fomo_spl20_tokens_v18',
        'fomo_spl20_transactions_v18',
        'fomo_spl20_tokens_v19',
        'fomo_spl20_transactions_v19',
        'fomo_spl20_tokens_v20',
        'fomo_spl20_transactions_v20',
        'fomo_spl20_tokens_v21',
        'fomo_spl20_transactions_v21',
        'fomo_spl20_tokens_v22',
        'fomo_spl20_transactions_v22',
        'fomo_spl20_tokens_v23',
        'fomo_spl20_transactions_v23',
        'fomo_spl20_tokens_v24',
        'fomo_spl20_transactions_v24',
        'fomo_spl20_tokens_v25',
        'fomo_spl20_transactions_v25',
        'fomo_spl20_tokens_v26',
        'fomo_spl20_transactions_v26',
        'fomo_spl20_tokens_v27',
        'fomo_spl20_transactions_v27',
        'fomo_spl20_tokens_v28',
        'fomo_spl20_transactions_v28',
        'fomo_spl20_tokens_v29',
        'fomo_spl20_transactions_v29',
        'fomo_spl20_tokens_v30',
        'fomo_spl20_transactions_v30',
        'fomo_spl20_tokens_v31',
        'fomo_spl20_transactions_v31',
        'fomo_spl20_tokens_v32',
        'fomo_spl20_transactions_v32',
        'fomo_spl20_tokens_v33',
        'fomo_spl20_transactions_v33',
        'fomo_spl20_tokens_v34',
        'fomo_spl20_transactions_v34',
        'fomo_spl20_tokens_v35',
        'fomo_spl20_transactions_v35',
        'fomo_spl20_tokens_v36',
        'fomo_spl20_transactions_v36',
        'fomo_spl20_tokens_v37',
        'fomo_spl20_transactions_v37',
        'nrc20_tokens_v1',
        'nrc20_tokens_v2',
        'nrc20_tokens_v3',
        'nrc20_tokens_v4',
        'nrc20_transactions_v1',
        'nrc20_transactions_v2',
        'nrc20_transactions_v3',
        'nrc20_transactions_v4',
        'zec20_tokens',
        'zec20_txs'
      ].forEach(k => {
        try { localStorage.removeItem(k); } catch {}
      });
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
        const fomoToken = parsedTokens.find((t) => t.tick === 'FOMO');
        if (fomoToken) {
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
        initialTxs = mergeWithUserTxs(parsedTxs);
      } catch {
        initialTxs = mergeWithUserTxs(INITIAL_TRANSACTIONS);
      }
    } else {
      localStorage.setItem(STORAGE_KEY_TOKENS, JSON.stringify(INITIAL_TOKENS));
      localStorage.setItem(STORAGE_KEY_TXS, JSON.stringify(initialTxs));
    }

    setRawTokens(initialTokens);
    setRawTransactions(initialTxs);
    setIsLoading(false);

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
      to: 'FomoTreasury11111111111111111111111111111111',
      type: 'deploy',
      tick: normTick,
      amt: '0',
      rawJson: `{"p":"spl-20","op":"deploy","tick":"${normTick}","max":"${max}","lim":"${lim}"}`,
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
      to: 'FomoTreasury11111111111111111111111111111111',
      type: 'mint',
      tick: normTick,
      amt,
      rawJson: customRawJson || `{"p":"spl-20","op":"mint","tick":"${normTick}","amt":"${amt}"}`,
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
      rawJson: `{"p":"spl-20","op":"transfer","tick":"${normTick}","amt":"${amt}"}`,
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
        if (tx.from.toLowerCase() === normUser) {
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
