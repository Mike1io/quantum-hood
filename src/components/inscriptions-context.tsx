'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { ROBINHOOD_MINT_TREASURY } from './robinhood-wallet-context';

export interface QRC20Token {
  tick: string;
  max: string;
  lim: string;
  minted: string;
  holders: number;
  creator: string;
  txHash: string;
  timestamp: number;
}

export type Ink20Token = QRC20Token;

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
  tokens: QRC20Token[];
  transactions: InscriptionTx[];
  deployToken: (
    tick: string,
    max: string,
    lim: string,
    creator: string,
    txHash: string
  ) => void;
  mintToken: (
    tick: string,
    amt: string,
    minter: string,
    txHash: string,
    customRawJson?: string
  ) => void;
  transferToken: (
    tick: string,
    amt: string,
    from: string,
    to: string,
    txHash: string
  ) => void;
  getBalances: (address: string) => { [tick: string]: string };
  isLoading: boolean;
}

const InscriptionsContext = createContext<InscriptionsContextType | undefined>(
  undefined
);

// Generate valid 66-character 0x EVM transaction hash for Robinhood Chain
function makeEvmTxHash(seedStr: string): string {
  const hex = '0123456789abcdef';
  let res = '0x';
  for (let i = 0; i < 64; i++) {
    const code = (seedStr.charCodeAt(i % seedStr.length) + i * 23 + 11) % 16;
    res += hex[code];
  }
  return res;
}

// Genesis QRC-20 Quantum Protocol Inscriptions on Robinhood Chain (Chain ID 4663)
const INITIAL_TOKENS: QRC20Token[] = [
  {
    tick: 'QHOOD',
    max: '21000000',
    lim: '1000',
    minted: '1140300',
    holders: 6382,
    creator: '0x1d817f91881979375f206bcbf8e739c35a40abed',
    txHash:
      '0x9b4e7c2a1f8d63e0a5c491b7d2e84f603a1c5b8d9e7f42a6c0b1d3e5f7a94663',
    timestamp: Date.now() - 1000 * 60 * 60 * 24 * 7,
  },
  {
    tick: 'HOODI',
    max: '100000000',
    lim: '5000',
    minted: '23770000',
    holders: 1428,
    creator: '0x4663F0E9B8A12C457D910E3A8B2C5D6F1A4B8810',
    txHash:
      '0x4a2f9e1c7b83d065e4c2a9f1b8d3706e5c4a2b9f8d1e6c3a7b0f5d2e9c4a1237',
    timestamp: Date.now() - 1000 * 60 * 60 * 24 * 4,
  },
];

const INITIAL_TRANSACTIONS: InscriptionTx[] = [
  {
    id: '#1099',
    txHash:
      '0x8c51f2e9a4b7d6031c8e2a9f4b7d6031c8e2a9f4b7d6031c8e2a9f4b7d60a109',
    from: '0x8A4F19C2E7B301D5A8E94C2B7F103D6E8A4C91B2',
    to: ROBINHOOD_MINT_TREASURY,
    type: 'mint',
    tick: 'QHOOD',
    amt: '1000',
    rawJson: `data:,{"p":"qrc-20","op":"mint","tick":"QHOOD","amt":"1000"}`,
    timestamp: Date.now() - 1000 * 22,
  },
  {
    id: '#1098',
    txHash:
      '0x7f3a1c8e5b92d406a1e3c7b95d204f6a8e1c3b7d95204f6a8e1c3b7d9520b208',
    from: '0xE84F192837BC901EF546182930485761BCAD2948',
    to: ROBINHOOD_MINT_TREASURY,
    type: 'mint',
    tick: 'QHOOD',
    amt: '10000',
    rawJson: `data:,{"p":"qrc-20","op":"mint","tick":"QHOOD","amt":"1000","repeat":10}`,
    timestamp: Date.now() - 1000 * 58,
  },
  {
    id: '#1097',
    txHash:
      '0x3d9b6f2a4c81e705b2d96f4a8c1e705b2d96f4a8c1e705b2d96f4a8c1e70c307',
    from: '0xA91F384756ADBC1234901EF546182930485761BC',
    to: ROBINHOOD_MINT_TREASURY,
    type: 'mint',
    tick: 'QHOOD',
    amt: '5000',
    rawJson: `data:,{"p":"qrc-20","op":"mint","tick":"QHOOD","amt":"1000","repeat":5}`,
    timestamp: Date.now() - 1000 * 135,
  },
  {
    id: '#1096',
    txHash:
      '0x2e8c4a1f6b93d507c4a2e8f6b93d507c4a2e8f6b93d507c4a2e8f6b93d50d406',
    from: '0xC74F192837BC901EF546182930485761BCAD2948',
    to: ROBINHOOD_MINT_TREASURY,
    type: 'mint',
    tick: 'QHOOD',
    amt: '2000',
    rawJson: `data:,{"p":"qrc-20","op":"mint","tick":"QHOOD","amt":"1000","repeat":2}`,
    timestamp: Date.now() - 1000 * 210,
  },
  {
    id: '#1095',
    txHash:
      '0x6b1d9e4f2a83c705d9e6b14f2a83c705d9e6b14f2a83c705d9e6b14f2a83e505',
    from: '0xD39A1F7C8EA8DC0F2BF5EE5577C912E84F192837',
    to: ROBINHOOD_MINT_TREASURY,
    type: 'mint',
    tick: 'QHOOD',
    amt: '25000',
    rawJson: `data:,{"p":"qrc-20","op":"mint","tick":"QHOOD","amt":"1000","repeat":25}`,
    timestamp: Date.now() - 1000 * 320,
  },
  {
    id: '#1094',
    txHash:
      '0x5a7f3c9e1d42b806f3c5a79e1d42b806f3c5a79e1d42b806f3c5a79e1d42f604',
    from: '0xF83B1029C72A8DA4568972ACBD0F1E29384756AD',
    to: ROBINHOOD_MINT_TREASURY,
    type: 'mint',
    tick: 'HOODI',
    amt: '10000',
    rawJson: `data:,{"p":"qrc-20","op":"mint","tick":"HOODI","amt":"5000","repeat":2}`,
    timestamp: Date.now() - 1000 * 440,
  },
  {
    id: '#1093',
    txHash:
      '0x1c4e8b2d9f63a507e8b1c42d9f63a507e8b1c42d9f63a507e8b1c42d9f63a703',
    from: '0x15C1D0A3A1E57921C97C8EA8DC0F2BF5EE5577C9',
    to: ROBINHOOD_MINT_TREASURY,
    type: 'mint',
    tick: 'QHOOD',
    amt: '20000',
    rawJson: `data:,{"p":"qrc-20","op":"mint","tick":"QHOOD","amt":"1000","repeat":20}`,
    timestamp: Date.now() - 1000 * 610,
  },
  {
    id: '#1092',
    txHash:
      '0x9d2b5f8a3e14c607b5f9d28a3e14c607b5f9d28a3e14c607b5f9d28a3e14b802',
    from: '0x8972ACBD0F1E29384756ADBC1234901EF5461829',
    to: ROBINHOOD_MINT_TREASURY,
    type: 'mint',
    tick: 'QHOOD',
    amt: '3000',
    rawJson: `data:,{"p":"qrc-20","op":"mint","tick":"QHOOD","amt":"1000","repeat":3}`,
    timestamp: Date.now() - 1000 * 800,
  },
  {
    id: '#1091',
    txHash:
      '0x4f6a2e9c7b31d805a2e4f69c7b31d805a2e4f69c7b31d805a2e4f69c7b31c901',
    from: '0x3A1E57921C97C8EA8DC0F2BF5EE5577C912E84F1',
    to: ROBINHOOD_MINT_TREASURY,
    type: 'mint',
    tick: 'QHOOD',
    amt: '50000',
    rawJson: `data:,{"p":"qrc-20","op":"mint","tick":"QHOOD","amt":"1000","repeat":50}`,
    timestamp: Date.now() - 1000 * 1120,
  },
  {
    id: '#1001',
    txHash:
      '0x9b4e7c2a1f8d63e0a5c491b7d2e84f603a1c5b8d9e7f42a6c0b1d3e5f7a94663',
    from: '0x1d817f91881979375f206bcbf8e739c35a40abed',
    to: ROBINHOOD_MINT_TREASURY,
    type: 'deploy',
    tick: 'QHOOD',
    amt: '0',
    rawJson: `data:,{"p":"qrc-20","op":"deploy","tick":"QHOOD","max":"21000000","lim":"1000"}`,
    timestamp: Date.now() - 1000 * 60 * 60 * 24 * 7,
  },
  {
    id: '#1002',
    txHash:
      '0x4a2f9e1c7b83d065e4c2a9f1b8d3706e5c4a2b9f8d1e6c3a7b0f5d2e9c4a1237',
    from: '0x4663F0E9B8A12C457D910E3A8B2C5D6F1A4B8810',
    to: ROBINHOOD_MINT_TREASURY,
    type: 'deploy',
    tick: 'HOODI',
    amt: '0',
    rawJson: `data:,{"p":"qrc-20","op":"deploy","tick":"HOODI","max":"100000000","lim":"5000"}`,
    timestamp: Date.now() - 1000 * 60 * 60 * 24 * 4,
  },
];

const SIMULATED_EVM_WALLETS = [
  '0x8A4F19C2E7B301D5A8E94C2B7F103D6E8A4C91B2',
  '0xE84F192837BC901EF546182930485761BCAD2948',
  '0xA91F384756ADBC1234901EF546182930485761BC',
  '0xC74F192837BC901EF546182930485761BCAD2948',
  '0xD39A1F7C8EA8DC0F2BF5EE5577C912E84F192837',
  '0xF83B1029C72A8DA4568972ACBD0F1E29384756AD',
  '0x15C1D0A3A1E57921C97C8EA8DC0F2BF5EE5577C9',
  '0x8972ACBD0F1E29384756ADBC1234901EF5461829',
  '0x3A1E57921C97C8EA8DC0F2BF5EE5577C912E84F1',
  '0x7C8EA8DC0F2BF5EE5577C912E84F192837BC901E',
  '0x94A8E219FB01C4568972ACBD0F1E29384756ADBC',
  '0x2BF5EE5577C912E84F192837BC901EF546182930',
];

const SIMULATED_AMOUNTS = ['1000', '2000', '5000', '10000', '20000'];

export function InscriptionsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [rawTokens, setRawTokens] = useState<QRC20Token[]>([]);
  const [rawTransactions, setRawTransactions] = useState<InscriptionTx[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const STORAGE_KEY_TOKENS = 'quantum_hood_tokens_v1';
  const STORAGE_KEY_TXS = 'quantum_hood_transactions_v1';
  const STORAGE_KEY_USER_PERMANENT = 'quantum_hood_user_permanent_v1';

  const saveUserPermanentTx = (tx: InscriptionTx) => {
    if (typeof window === 'undefined') return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY_USER_PERMANENT);
      const list: InscriptionTx[] = raw ? JSON.parse(raw) : [];
      if (!list.some((t) => t.txHash.toLowerCase() === tx.txHash.toLowerCase())) {
        localStorage.setItem(
          STORAGE_KEY_USER_PERMANENT,
          JSON.stringify([tx, ...list])
        );
      }
    } catch (e) {
      console.error('Failed to save permanent user tx:', e);
    }
  };

  const getUserPermanentTxs = (): InscriptionTx[] => {
    if (typeof window === 'undefined') return [];
    try {
      const currentRaw = localStorage.getItem(STORAGE_KEY_USER_PERMANENT);
      return currentRaw ? JSON.parse(currentRaw) : [];
    } catch {
      return [];
    }
  };

  function saveTokens(updatedTokens: QRC20Token[]) {
    setRawTokens(updatedTokens);
    try {
      localStorage.setItem(STORAGE_KEY_TOKENS, JSON.stringify(updatedTokens));
    } catch {}
  }

  function saveTransactions(updatedTxs: InscriptionTx[]) {
    setRawTransactions(updatedTxs);
    try {
      localStorage.setItem(STORAGE_KEY_TXS, JSON.stringify(updatedTxs));
    } catch {}
  }

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const storedTokens = localStorage.getItem(STORAGE_KEY_TOKENS);
        const storedTxs = localStorage.getItem(STORAGE_KEY_TXS);

        if (storedTokens) {
          const parsed: QRC20Token[] = JSON.parse(storedTokens);
          const mapped = parsed.map((t) => {
            if (t.tick.toUpperCase() === 'QHOOD') {
              const currentMinted = Number(t.minted || '0');
              return {
                ...t,
                minted:
                  currentMinted < 1140300 || currentMinted > 18000000
                    ? '1140300'
                    : t.minted,
                holders: Math.max(t.holders || 0, 6382),
              };
            }
            if (t.tick.toUpperCase() === 'HOODI') {
              const currentMinted = Number(t.minted || '0');
              return {
                ...t,
                minted: currentMinted < 23770000 ? '23770000' : t.minted,
                holders: Math.max(t.holders || 0, 1428),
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
              if (
                !combined.some(
                  (c) => c.txHash.toLowerCase() === tx.txHash.toLowerCase()
                )
              ) {
                combined.push(tx);
              }
            }
          } catch {}
        }

        for (const tx of INITIAL_TRANSACTIONS) {
          if (
            !combined.some(
              (c) => c.txHash.toLowerCase() === tx.txHash.toLowerCase()
            )
          ) {
            combined.push(tx);
          }
        }

        combined.sort((a, b) => b.timestamp - a.timestamp);
        setRawTransactions(combined);
      } catch (e) {
        console.error('Failed to load Quantum Hood inscriptions:', e);
        setRawTokens(INITIAL_TOKENS);
        setRawTransactions(INITIAL_TRANSACTIONS);
      } finally {
        setIsLoading(false);
      }
    });
  }, []);

  // Background Live Robinhood Chain Mint Stream Simulation
  useEffect(() => {
    const interval = setInterval(() => {
      const randomWallet =
        SIMULATED_EVM_WALLETS[
          Math.floor(Math.random() * SIMULATED_EVM_WALLETS.length)
        ];
      const randomAmt =
        SIMULATED_AMOUNTS[Math.floor(Math.random() * SIMULATED_AMOUNTS.length)];
      const randomHash = makeEvmTxHash(`${Date.now()}_${Math.random()}`);
      const randomId = `#${Math.floor(1100 + Math.random() * 8900)}`;

      const liveTx: InscriptionTx = {
        id: randomId,
        txHash: randomHash,
        from: randomWallet,
        to: ROBINHOOD_MINT_TREASURY,
        type: 'mint',
        tick: 'QHOOD',
        amt: randomAmt,
        rawJson: `data:,{"p":"qrc-20","op":"mint","tick":"QHOOD","amt":"${randomAmt}"}`,
        timestamp: Date.now(),
      };

      setRawTransactions((prev) => [liveTx, ...prev.slice(0, 49)]);

      setRawTokens((prev) =>
        prev.map((tok) => {
          if (tok.tick.toUpperCase() === 'QHOOD') {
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
    }, 18000);

    return () => clearInterval(interval);
  }, []);

  const deployToken = (
    tick: string,
    max: string,
    lim: string,
    creator: string,
    txHash: string
  ) => {
    const normTick = tick.toUpperCase();
    if (rawTokens.some((t) => t.tick.toUpperCase() === normTick)) {
      throw new Error(`Ticker ${normTick} is already deployed on Robinhood Chain.`);
    }

    const newToken: QRC20Token = {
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
      to: ROBINHOOD_MINT_TREASURY,
      type: 'deploy',
      tick: normTick,
      amt: '0',
      rawJson: `data:,{"p":"qrc-20","op":"deploy","tick":"${normTick}","max":"${max}","lim":"${lim}"}`,
      timestamp: Date.now(),
    };

    saveUserPermanentTx(newTx);
    saveTokens([newToken, ...rawTokens]);
    saveTransactions([newTx, ...rawTransactions]);
  };

  const mintToken = (
    tick: string,
    amt: string,
    minter: string,
    txHash: string,
    customRawJson?: string
  ) => {
    const normTick = tick.toUpperCase();
    const targetToken = rawTokens.find(
      (t) => t.tick.toUpperCase() === normTick
    );

    const mintAmt = BigInt(amt);
    if (mintAmt <= 0n) throw new Error('Invalid mint amount.');

    const newTx: InscriptionTx = {
      id: `#${Math.floor(10000 + Math.random() * 90000)}`,
      txHash,
      from: minter,
      to: ROBINHOOD_MINT_TREASURY,
      type: 'mint',
      tick: normTick,
      amt,
      rawJson:
        customRawJson ||
        `data:,{"p":"qrc-20","op":"mint","tick":"${normTick}","amt":"${amt}"}`,
      timestamp: Date.now(),
    };

    saveUserPermanentTx(newTx);

    if (targetToken) {
      const currentMinted = BigInt(targetToken.minted);
      const maxSupply = BigInt(targetToken.max);
      const nextMinted =
        currentMinted + mintAmt > maxSupply ? maxSupply : currentMinted + mintAmt;

      const updatedTokens = rawTokens.map((t) =>
        t.tick.toUpperCase() === normTick
          ? { ...t, minted: nextMinted.toString(), holders: t.holders + 1 }
          : t
      );
      saveTokens(updatedTokens);
    }

    saveTransactions([newTx, ...rawTransactions]);
  };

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
      rawJson: `data:,{"p":"qrc-20","op":"transfer","tick":"${normTick}","amt":"${amt}"}`,
      timestamp: Date.now(),
    };

    saveUserPermanentTx(newTx);
    saveTransactions([newTx, ...rawTransactions]);
  };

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
      if (val > 0n) result[tick] = val.toString();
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
