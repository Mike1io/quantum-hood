'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ArrowRight,
  Terminal,
  ShieldCheck,
  Activity,
  Wallet,
  Coins,
  TrendingUp,
  Sparkles,
  Search,
  Plus,
  Tag,
  ShoppingBag,
  Copy,
  Check,
  X,
  Play,
  Pause,
  Layers,
} from 'lucide-react';
import { useInscriptions } from '@/components/inscriptions-context';
import {
  useRobinhoodWallet,
  ROBINHOOD_MINT_TREASURY,
  ROBINHOOD_CHAIN_ID,
} from '@/components/robinhood-wallet-context';

export interface MarketListing {
  id: string;
  type: 'sell' | 'buy';
  tick: string;
  amount: number;
  pricePerUnit: number; // in ETH (per 1,000 pack / unit)
  totalPrice: number; // in ETH
  sellerOrBuyer: string;
  timestamp: number;
  isUserOrder?: boolean;
}

export interface ExecutedTrade {
  id: string;
  txHash: string;
  type: 'buy' | 'sell';
  tick: string;
  amount: number;
  pricePerUnit: number;
  totalPrice: number;
  buyer: string;
  seller: string;
  timestamp: number;
}

function makeEvmTxHash(seed: string): string {
  const hex = '0123456789abcdef';
  let res = '0x';
  for (let i = 0; i < 64; i++) {
    const code = (seed.charCodeAt(i % seed.length) + i * 19 + 7) % 16;
    res += hex[code];
  }
  return res;
}

const SIMULATED_TRADERS = [
  '0x8A4F...91B2',
  '0xE84F...2948',
  '0xA91F...61BC',
  '0xC74F...2948',
  '0xD39A...2837',
  '0xF83B...56AD',
  '0x15C1...77C9',
  '0x8972...1829',
  '0x3A1E...84F1',
  '0x7C8E...901E',
  '0x4663...A842',
  '0x00C8...0500',
];

const INITIAL_LISTINGS: MarketListing[] = [
  {
    id: '#ORD-9410',
    type: 'sell',
    tick: 'QHOOD',
    amount: 1000,
    pricePerUnit: 0.0022,
    totalPrice: 0.0022,
    sellerOrBuyer: '0x8A4F...91B2',
    timestamp: Date.now() - 1000 * 45,
  },
  {
    id: '#ORD-9411',
    type: 'sell',
    tick: 'QHOOD',
    amount: 5000,
    pricePerUnit: 0.0024,
    totalPrice: 0.012,
    sellerOrBuyer: '0xE84F...2948',
    timestamp: Date.now() - 1000 * 90,
  },
  {
    id: '#ORD-9412',
    type: 'sell',
    tick: 'QHOOD',
    amount: 10000,
    pricePerUnit: 0.0025,
    totalPrice: 0.025,
    sellerOrBuyer: '0xA91F...61BC',
    timestamp: Date.now() - 1000 * 180,
  },
  {
    id: '#ORD-9413',
    type: 'sell',
    tick: 'QHOOD',
    amount: 2000,
    pricePerUnit: 0.0026,
    totalPrice: 0.0052,
    sellerOrBuyer: '0x4663...A842',
    timestamp: Date.now() - 1000 * 300,
  },
  {
    id: '#ORD-9414',
    type: 'sell',
    tick: 'QHOOD',
    amount: 25000,
    pricePerUnit: 0.0028,
    totalPrice: 0.07,
    sellerOrBuyer: '0x00C8...0500',
    timestamp: Date.now() - 1000 * 450,
  },
  {
    id: '#ORD-9415',
    type: 'sell',
    tick: 'HOODI',
    amount: 5000,
    pricePerUnit: 0.0008,
    totalPrice: 0.004,
    sellerOrBuyer: '0xD39A...2837',
    timestamp: Date.now() - 1000 * 600,
  },
  {
    id: '#ORD-9416',
    type: 'sell',
    tick: 'HOODI',
    amount: 10000,
    pricePerUnit: 0.0009,
    totalPrice: 0.009,
    sellerOrBuyer: '0xF83B...56AD',
    timestamp: Date.now() - 1000 * 750,
  },
  {
    id: '#BID-8801',
    type: 'buy',
    tick: 'QHOOD',
    amount: 5000,
    pricePerUnit: 0.0021,
    totalPrice: 0.0105,
    sellerOrBuyer: '0x15C1...77C9',
    timestamp: Date.now() - 1000 * 120,
  },
  {
    id: '#BID-8802',
    type: 'buy',
    tick: 'QHOOD',
    amount: 10000,
    pricePerUnit: 0.002,
    totalPrice: 0.02,
    sellerOrBuyer: '0x8972...1829',
    timestamp: Date.now() - 1000 * 240,
  },
  {
    id: '#BID-8803',
    type: 'buy',
    tick: 'QHOOD',
    amount: 20000,
    pricePerUnit: 0.0019,
    totalPrice: 0.038,
    sellerOrBuyer: '0x3A1E...84F1',
    timestamp: Date.now() - 1000 * 400,
  },
];

const INITIAL_TRADES: ExecutedTrade[] = [
  {
    id: '#TX-7001',
    txHash:
      '0x9b4e7c2a1f8d63e0a5c491b7d2e84f603a1c5b8d9e7f42a6c0b1d3e5f7a97001',
    type: 'buy',
    tick: 'QHOOD',
    amount: 5000,
    pricePerUnit: 0.0025,
    totalPrice: 0.0125,
    buyer: '0x4663...A842',
    seller: '0x1d81...abed',
    timestamp: Date.now() - 1000 * 15,
  },
  {
    id: '#TX-7002',
    txHash:
      '0x4a2f9e1c7b83d065e4c2a9f1b8d3706e5c4a2b9f8d1e6c3a7b0f5d2e9c4a7002',
    type: 'buy',
    tick: 'QHOOD',
    amount: 1000,
    pricePerUnit: 0.0024,
    totalPrice: 0.0024,
    buyer: '0x00C8...0500',
    seller: '0x8A4F...91B2',
    timestamp: Date.now() - 1000 * 35,
  },
  {
    id: '#TX-7003',
    txHash:
      '0x8c51f2e9a4b7d6031c8e2a9f4b7d6031c8e2a9f4b7d6031c8e2a9f4b7d607003',
    type: 'sell',
    tick: 'QHOOD',
    amount: 10000,
    pricePerUnit: 0.0023,
    totalPrice: 0.023,
    buyer: '0xE84F...2948',
    seller: '0xD39A...2837',
    timestamp: Date.now() - 1000 * 85,
  },
  {
    id: '#TX-7004',
    txHash:
      '0x2e8c4a1f6b93d507c4a2e8f6b93d507c4a2e8f6b93d507c4a2e8f6b93d507004',
    type: 'buy',
    tick: 'HOODI',
    amount: 5000,
    pricePerUnit: 0.0008,
    totalPrice: 0.004,
    buyer: '0xF83B...56AD',
    seller: '0x15C1...77C9',
    timestamp: Date.now() - 1000 * 140,
  },
];

function MarketContent() {
  const { mintToken } = useInscriptions();
  const { address, isConnected, sendInscriptionTx } = useRobinhoodWallet();

  const [listings, setListings] = useState<MarketListing[]>([]);
  const [trades, setTrades] = useState<ExecutedTrade[]>([]);
  const [isSimulating, setIsSimulating] = useState<boolean>(true);
  const [lastTradeId, setLastTradeId] = useState<string | null>(null);

  const [selectedToken, setSelectedToken] = useState<string>('QHOOD');
  const [activeTab, setActiveTab] = useState<
    'listings' | 'orderbook' | 'trades' | 'my-orders'
  >('listings');
  const [orderTypeFilter, setOrderTypeFilter] = useState<'all' | 'sell' | 'buy'>(
    'all'
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<
    'price_asc' | 'price_desc' | 'newest' | 'amount_desc'
  >('price_asc');

  const [selectedListingToBuy, setSelectedListingToBuy] =
    useState<MarketListing | null>(null);
  const [isBuying, setIsBuying] = useState<boolean>(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [rawCalldataModal, setRawCalldataModal] = useState<ExecutedTrade | null>(
    null
  );
  const [copiedText, setCopiedText] = useState<boolean>(false);

  const [createType, setCreateType] = useState<'sell' | 'buy'>('sell');
  const [createToken, setCreateToken] = useState<string>('QHOOD');
  const [createAmount, setCreateAmount] = useState<string>('1000');
  const [createUnitPrice, setCreateUnitPrice] = useState<string>('0.0025');
  const [isSubmittingOrder, setIsSubmittingOrder] = useState<boolean>(false);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const storedListings = localStorage.getItem('quantum_hood_market_listings_v1');
        const storedTrades = localStorage.getItem('quantum_hood_market_trades_v1');

        setListings(storedListings ? JSON.parse(storedListings) : INITIAL_LISTINGS);
        setTrades(storedTrades ? JSON.parse(storedTrades) : INITIAL_TRADES);
      } catch {
        setListings(INITIAL_LISTINGS);
        setTrades(INITIAL_TRADES);
      }
    });
  }, []);

  const updateListings = (newListings: MarketListing[]) => {
    setListings(newListings);
    try {
      localStorage.setItem(
        'quantum_hood_market_listings_v1',
        JSON.stringify(newListings)
      );
    } catch {}
  };

  const updateTrades = (newTrades: ExecutedTrade[]) => {
    setTrades(newTrades);
    try {
      localStorage.setItem(
        'quantum_hood_market_trades_v1',
        JSON.stringify(newTrades)
      );
    } catch {}
  };

  useEffect(() => {
    if (!isSimulating) return;

    const interval = setInterval(() => {
      const isTradeEvent = Math.random() > 0.4;

      if (isTradeEvent) {
        const traderBuyer =
          SIMULATED_TRADERS[Math.floor(Math.random() * SIMULATED_TRADERS.length)];
        const traderSeller =
          SIMULATED_TRADERS[Math.floor(Math.random() * SIMULATED_TRADERS.length)];
        const tickChoice = Math.random() > 0.3 ? 'QHOOD' : 'HOODI';

        const pricePerUnit =
          tickChoice === 'QHOOD'
            ? Number((0.0021 + Math.random() * 0.0007).toFixed(4))
            : Number((0.0007 + Math.random() * 0.0003).toFixed(4));

        const amount =
          tickChoice === 'QHOOD'
            ? [1000, 2000, 5000, 10000][Math.floor(Math.random() * 4)]
            : [5000, 10000, 20000][Math.floor(Math.random() * 3)];

        const packs = amount / 1000;
        const totalPrice = Number((pricePerUnit * packs).toFixed(4));
        const txHash = makeEvmTxHash(`${Date.now()}_${Math.random()}`);
        const tradeId = `#TX-${Math.floor(7000 + Math.random() * 2900)}`;

        const newTrade: ExecutedTrade = {
          id: tradeId,
          txHash,
          type: Math.random() > 0.5 ? 'buy' : 'sell',
          tick: tickChoice,
          amount,
          pricePerUnit,
          totalPrice,
          buyer: traderBuyer,
          seller: traderSeller,
          timestamp: Date.now(),
        };

        setTrades((prev) => {
          const updated = [newTrade, ...prev.slice(0, 49)];
          try {
            localStorage.setItem(
              'quantum_hood_market_trades_v1',
              JSON.stringify(updated)
            );
          } catch {}
          return updated;
        });

        setLastTradeId(tradeId);
      } else {
        const seller =
          SIMULATED_TRADERS[Math.floor(Math.random() * SIMULATED_TRADERS.length)];
        const tickChoice = Math.random() > 0.3 ? 'QHOOD' : 'HOODI';
        const typeChoice = Math.random() > 0.4 ? 'sell' : 'buy';

        const pricePerUnit =
          tickChoice === 'QHOOD'
            ? Number((0.0021 + Math.random() * 0.0006).toFixed(4))
            : Number((0.0007 + Math.random() * 0.0003).toFixed(4));

        const amount = [1000, 2000, 5000, 10000][Math.floor(Math.random() * 4)];
        const totalPrice = Number((pricePerUnit * (amount / 1000)).toFixed(4));
        const orderId =
          typeChoice === 'sell'
            ? `#ORD-${Math.floor(9400 + Math.random() * 500)}`
            : `#BID-${Math.floor(8800 + Math.random() * 500)}`;

        const newListing: MarketListing = {
          id: orderId,
          type: typeChoice,
          tick: tickChoice,
          amount,
          pricePerUnit,
          totalPrice,
          sellerOrBuyer: seller,
          timestamp: Date.now(),
        };

        setListings((prev) => {
          const updated = [newListing, ...prev.slice(0, 39)];
          try {
            localStorage.setItem(
              'quantum_hood_market_listings_v1',
              JSON.stringify(updated)
            );
          } catch {}
          return updated;
        });
      }
    }, 8000);

    return () => clearInterval(interval);
  }, [isSimulating]);

  const filteredListings = useMemo(() => {
    return listings
      .filter((l) => {
        if (
          selectedToken !== 'ALL' &&
          l.tick.toUpperCase() !== selectedToken.toUpperCase()
        )
          return false;
        if (orderTypeFilter !== 'all' && l.type !== orderTypeFilter) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          return (
            l.id.toLowerCase().includes(q) ||
            l.sellerOrBuyer.toLowerCase().includes(q) ||
            l.tick.toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price_asc') return a.pricePerUnit - b.pricePerUnit;
        if (sortBy === 'price_desc') return b.pricePerUnit - a.pricePerUnit;
        if (sortBy === 'amount_desc') return b.amount - a.amount;
        return b.timestamp - a.timestamp;
      });
  }, [listings, selectedToken, orderTypeFilter, searchQuery, sortBy]);

  const userListings = useMemo(() => {
    if (!address) return listings.filter((l) => l.isUserOrder);
    return listings.filter(
      (l) =>
        l.isUserOrder || l.sellerOrBuyer.toLowerCase() === address.toLowerCase()
    );
  }, [listings, address]);

  const askOrders = useMemo(() => {
    return listings
      .filter(
        (l) =>
          l.type === 'sell' &&
          (selectedToken === 'ALL' || l.tick === selectedToken)
      )
      .sort((a, b) => a.pricePerUnit - b.pricePerUnit);
  }, [listings, selectedToken]);

  const bidOrders = useMemo(() => {
    return listings
      .filter(
        (l) =>
          l.type === 'buy' &&
          (selectedToken === 'ALL' || l.tick === selectedToken)
      )
      .sort((a, b) => b.pricePerUnit - a.pricePerUnit);
  }, [listings, selectedToken]);

  const floorPrice = useMemo(() => {
    const asks = listings.filter((l) => l.type === 'sell' && l.tick === 'QHOOD');
    if (asks.length === 0) return 0.0022;
    return Math.min(...asks.map((l) => l.pricePerUnit));
  }, [listings]);

  const volume24h = useMemo(() => {
    const tradeTotal = trades.reduce((acc, tr) => acc + tr.totalPrice, 0);
    return Number((142.8 + (tradeTotal % 25)).toFixed(2));
  }, [trades]);

  const handleExecuteBuy = async () => {
    if (!selectedListingToBuy) return;
    setIsBuying(true);

    try {
      const buyerAccount =
        address || '0x4663A9F2E8C14B0D72F19E6A38C4D5B20E91A842';
      const paymentEthStr = selectedListingToBuy.totalPrice.toString();

      const calldata = `data:,${JSON.stringify({
        p: 'qrc-20',
        op: 'market_buy',
        tick: selectedListingToBuy.tick,
        amt: selectedListingToBuy.amount.toString(),
        price_eth: selectedListingToBuy.pricePerUnit.toString(),
        total_eth: paymentEthStr,
        seller: selectedListingToBuy.sellerOrBuyer,
        chain_id: ROBINHOOD_CHAIN_ID,
      })}`;

      let txHash = '';
      if (isConnected) {
        txHash = await sendInscriptionTx(
          calldata,
          ROBINHOOD_MINT_TREASURY,
          paymentEthStr
        );
      } else {
        await new Promise((res) => setTimeout(res, 900));
        txHash = makeEvmTxHash(`${Date.now()}_buy`);
      }

      const newTrade: ExecutedTrade = {
        id: `#TX-${Math.floor(8000 + Math.random() * 1900)}`,
        txHash,
        type: 'buy',
        tick: selectedListingToBuy.tick,
        amount: selectedListingToBuy.amount,
        pricePerUnit: selectedListingToBuy.pricePerUnit,
        totalPrice: selectedListingToBuy.totalPrice,
        buyer: buyerAccount,
        seller: selectedListingToBuy.sellerOrBuyer,
        timestamp: Date.now(),
      };

      updateTrades([newTrade, ...trades]);
      updateListings(listings.filter((l) => l.id !== selectedListingToBuy.id));

      mintToken(
        selectedListingToBuy.tick,
        selectedListingToBuy.amount.toString(),
        buyerAccount,
        txHash,
        calldata
      );

      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00C805', '#CCFF00', '#7CE800'],
      });

      setSelectedListingToBuy(null);
    } catch (err) {
      console.error('Failed to execute Quantum Hood trade:', err);
    } finally {
      setIsBuying(false);
    }
  };

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(createAmount);
    const unitP = Number(createUnitPrice);

    if (isNaN(amt) || amt <= 0 || isNaN(unitP) || unitP <= 0) return;

    setIsSubmittingOrder(true);

    setTimeout(() => {
      const userAccount = address
        ? `${address.slice(0, 6)}...${address.slice(-4)}`
        : '0x4663...A842';
      const orderId =
        createType === 'sell'
          ? `#ORD-${Math.floor(9500 + Math.random() * 400)}`
          : `#BID-${Math.floor(8900 + Math.random() * 400)}`;

      const newOrder: MarketListing = {
        id: orderId,
        type: createType,
        tick: createToken.toUpperCase(),
        amount: amt,
        pricePerUnit: unitP,
        totalPrice: Number(((amt / 1000) * unitP).toFixed(4)),
        sellerOrBuyer: userAccount,
        timestamp: Date.now(),
        isUserOrder: true,
      };

      updateListings([newOrder, ...listings]);

      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#00C805', '#CCFF00'],
      });

      setIsSubmittingOrder(false);
      setIsCreateModalOpen(false);
    }, 650);
  };

  const handleCancelUserOrder = (orderId: string) => {
    updateListings(listings.filter((l) => l.id !== orderId));
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 flex flex-col space-y-8">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#00C805]/10 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-[#CCFF00]/7 rounded-full blur-[180px] pointer-events-none" />

      {/* 1. LIVE REAL-TIME TELEMETRY MARQUEE */}
      <div className="w-full overflow-hidden border border-white/[0.08] bg-[#050705]/95 rounded-2xl backdrop-blur-xl p-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)] flex items-center justify-between gap-4">
        <div className="flex items-center gap-6 text-[11px] font-mono whitespace-nowrap overflow-x-auto no-scrollbar py-0.5">
          <span className="flex items-center gap-1.5 text-[#00C805] font-bold shrink-0">
            <span className="h-2 w-2 rounded-full bg-[#00C805] animate-ping inline-block" />
            ● ROBINHOOD CHAIN DEX (ID {ROBINHOOD_CHAIN_ID})
          </span>
          <span className="text-[#768776]">•</span>
          <span className="text-gray-300">
            GENESIS: <strong className="text-white">$QHOOD (QRC-20)</strong>
          </span>
          <span className="text-[#768776]">•</span>
          <span className="text-gray-300">
            FLOOR:{' '}
            <strong className="text-[#00C805]">
              {floorPrice.toFixed(4)} ETH
            </strong>
          </span>
          <span className="text-[#768776]">•</span>
          <span className="text-gray-300">
            24H VOL:{' '}
            <strong className="text-[#CCFF00]">
              {volume24h.toLocaleString()} ETH
            </strong>
          </span>
          <span className="text-[#768776]">•</span>
          <span className="text-gray-300">
            TREASURY POOL: <strong className="text-[#00C805]">250 ETH</strong>
          </span>
          <span className="text-[#768776]">•</span>
          <span className="text-gray-300">
            ACTIVE ORDERS:{' '}
            <strong className="text-white">{listings.length} Listings</strong>
          </span>
        </div>

        <button
          type="button"
          onClick={() => setIsSimulating(!isSimulating)}
          className={`shrink-0 px-3 py-1 rounded-xl border text-[11px] font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            isSimulating
              ? 'border-[#00C805]/50 bg-[#00C805]/12 text-[#CCFF00]'
              : 'border-white/[0.08] bg-[#0A0D0A] text-gray-400'
          }`}
        >
          {isSimulating ? (
            <Pause className="w-3 h-3 text-[#00C805]" />
          ) : (
            <Play className="w-3 h-3 text-gray-400" />
          )}
          <span className="hidden sm:inline">
            {isSimulating ? 'Live Feed: ON' : 'Live Feed: PAUSED'}
          </span>
        </button>
      </div>

      {/* 2. MARKET HERO & BENTO STATS */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-white/[0.08] pb-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00C805]/12 border border-[#00C805]/40">
            <Sparkles className="w-3.5 h-3.5 text-[#00C805]" />
            <span className="text-[11px] font-mono font-bold tracking-wider text-[#CCFF00] uppercase">
              QUANTUM HOOD DECENTRALIZED CALLDATA DEX
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            QUANTUM HOOD{' '}
            <span className="gradient-text-base neon-text-glow">
              ROBINHOOD DEX
            </span>
          </h1>
          <p className="text-sm text-[#C9D6C9] font-mono max-w-2xl leading-relaxed">
            Trade peer-to-peer QRC-20 Quantum Inscriptions on Robinhood Chain with 0% protocol
            fees, 100ms FCFS settlement, and zero smart contract custody.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <button
            type="button"
            onClick={() => setIsCreateModalOpen(true)}
            className="btn-rh-primary px-6 py-3.5 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(0,200,5,0.35)] w-full md:w-auto"
          >
            <Plus className="w-4 h-4 text-black" />
            <span>List Inscription / Place Bid</span>
          </button>
        </div>
      </div>

      {/* Stat Bento Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono text-xs">
        <div className="p-4 rounded-2xl bg-[#0B0E0B] border border-white/[0.08] group hover:border-[#00C805]/60 transition-all">
          <div className="flex items-center justify-between text-gray-400 text-[10px] uppercase font-bold mb-1">
            <span>Floor ($QHOOD / 1K)</span>
            <TrendingUp className="w-3.5 h-3.5 text-[#00C805]" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-white flex items-baseline gap-1">
            <span>{floorPrice.toFixed(4)}</span>
            <span className="text-xs text-[#00C805]">ETH</span>
          </div>
          <div className="mt-1 text-[10px] text-[#CCFF00] font-semibold">
            5.5x vs Genesis Mint Price
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#0B0E0B] border border-white/[0.08] group hover:border-[#00C805]/60 transition-all">
          <div className="flex items-center justify-between text-gray-400 text-[10px] uppercase font-bold mb-1">
            <span>24h Volume</span>
            <Coins className="w-3.5 h-3.5 text-[#CCFF00]" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-[#CCFF00] flex items-baseline gap-1">
            <span>{volume24h.toLocaleString()}</span>
            <span className="text-xs text-white">ETH</span>
          </div>
          <div className="mt-1 text-[10px] text-gray-400">
            100ms FCFS Settlement
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#0B0E0B] border border-white/[0.08] group hover:border-[#00C805]/60 transition-all">
          <div className="flex items-center justify-between text-gray-400 text-[10px] uppercase font-bold mb-1">
            <span>Active Orders</span>
            <Tag className="w-3.5 h-3.5 text-[#00C805]" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-white flex items-baseline gap-1">
            <span>{listings.length}</span>
            <span className="text-xs text-gray-400">Orders</span>
          </div>
          <div className="mt-1 text-[10px] text-[#00C805]">
            Peer-to-Peer EVM Swaps
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#0B0E0B] border border-[#00C805]/50 shadow-[0_0_24px_rgba(0,200,5,0.14)]">
          <div className="flex items-center justify-between text-[#CCFF00] text-[10px] uppercase font-bold mb-1">
            <span>Liquidity Pool Backing</span>
            <ShieldCheck className="w-3.5 h-3.5 text-[#00C805] animate-pulse" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-[#CCFF00] flex items-baseline gap-1">
            <span>250</span>
            <span className="text-xs text-white">ETH</span>
          </div>
          <div className="mt-1 text-[10px] text-[#00C805] font-bold">
            Robinhood Chain Treasury
          </div>
        </div>
      </div>

      {/* 3. MAIN NAVIGATION TABS & FILTER BAR */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-[#0B0E0B] border border-white/[0.08] p-3 rounded-2xl">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'listings', label: 'Active Market Cards', icon: ShoppingBag },
              { id: 'orderbook', label: 'Order Book (Depth)', icon: Layers },
              { id: 'trades', label: 'Live Trade Stream', icon: Activity },
              { id: 'my-orders', label: `My Orders (${userListings.length})`, icon: Wallet },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 rounded-xl border text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-[#00C805] bg-[#00C805]/15 text-[#CCFF00] shadow-[0_0_15px_rgba(0,200,5,0.2)]'
                    : 'border-transparent text-gray-400 hover:text-white hover:bg-[#050705]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
          <div className="flex items-center gap-1 bg-[#050705] p-1 rounded-xl border border-white/[0.08]">
            {['QHOOD', 'HOODI', 'ALL'].map((tok) => (
              <button
                key={tok}
                type="button"
                onClick={() => setSelectedToken(tok)}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                  selectedToken === tok
                    ? 'bg-[#CCFF00] text-black shadow-sm'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                ${tok}
              </button>
            ))}
          </div>

          <div className="relative flex-1 sm:w-48">
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search ticker / 0x..."
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[#050705] border border-white/[0.08] text-xs font-mono text-white placeholder-gray-500 focus:outline-none focus:border-[#CCFF00]"
            />
          </div>
        </div>
      </div>

      {/* VIEW 1: ACTIVE MARKET CARDS */}
      {activeTab === 'listings' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-mono text-gray-400">
            <div className="flex items-center gap-2">
              <span className="text-white font-bold">Filter:</span>
              {(['all', 'sell', 'buy'] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setOrderTypeFilter(type)}
                  className={`px-2.5 py-1 rounded-lg border uppercase text-[11px] font-mono cursor-pointer ${
                    orderTypeFilter === type
                      ? 'border-[#00C805] bg-[#00C805]/20 text-[#CCFF00]'
                      : 'border-white/[0.08] bg-[#050705] text-gray-400'
                  }`}
                >
                  {type === 'all'
                    ? 'All Orders'
                    : type === 'sell'
                    ? 'Asks (Sells)'
                    : 'Bids (Buys)'}
                </button>
              ))}
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <span>Sort:</span>
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value as
                      | 'price_asc'
                      | 'price_desc'
                      | 'newest'
                      | 'amount_desc'
                  )
                }
                className="bg-[#050705] border border-white/[0.08] text-xs font-mono text-white rounded-lg px-2 py-1 focus:outline-none focus:border-[#CCFF00]"
              >
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="amount_desc">Amount: High to Low</option>
                <option value="newest">Newest First</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredListings.map((listing) => (
                <motion.div
                  key={listing.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="p-5 rounded-2xl bg-[#0B0E0B] border border-white/[0.08] hover:border-[#00C805]/65 transition-all space-y-4 shadow-[0_10px_30px_rgba(0,0,0,0.45)] relative overflow-hidden group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-[#00C805]/15 border border-[#00C805]/35 text-[#CCFF00] text-xs font-mono font-bold">
                        ${listing.tick}
                      </span>
                      <span className="text-[11px] font-mono text-gray-400">
                        {listing.id}
                      </span>
                    </div>

                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                        listing.type === 'sell'
                          ? 'bg-[#00C805]/12 text-[#00C805] border border-[#00C805]/35'
                          : 'bg-[#CCFF00]/12 text-[#CCFF00] border border-[#CCFF00]/35'
                      }`}
                    >
                      {listing.type === 'sell' ? 'FOR SALE' : 'BUY BID'}
                    </span>
                  </div>

                  <div className="space-y-1 py-1">
                    <div className="text-2xl font-black text-white font-mono flex items-baseline justify-between">
                      <span>
                        {listing.amount.toLocaleString()}{' '}
                        <span className="text-xs text-[#00C805]">
                          {listing.tick}
                        </span>
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs font-mono text-gray-400 pt-1">
                      <span>Price / 1K:</span>
                      <strong className="text-white">
                        {listing.pricePerUnit} ETH
                      </strong>
                    </div>

                    <div className="flex items-center justify-between text-xs font-mono text-gray-400">
                      <span>Total Settlement:</span>
                      <strong className="text-[#CCFF00] text-sm font-bold">
                        {listing.totalPrice} ETH
                      </strong>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between font-mono text-[11px] text-gray-400">
                    <span className="truncate max-w-[140px]">
                      By:{' '}
                      <strong className="text-gray-200">
                        {listing.sellerOrBuyer}
                      </strong>
                    </span>

                    <button
                      type="button"
                      onClick={() => setSelectedListingToBuy(listing)}
                      className="px-4 py-2 rounded-xl bg-[#00C805] hover:bg-[#D9FF3D] text-black font-bold text-xs flex items-center gap-1.5 transition-all shadow-[0_0_15px_rgba(0,200,5,0.25)] cursor-pointer"
                    >
                      <span>
                        {listing.type === 'sell' ? 'Buy Now' : 'Fill Bid'}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {filteredListings.length === 0 && (
              <div className="col-span-full p-12 text-center border border-dashed border-white/[0.08] rounded-2xl space-y-3 font-mono text-sm text-gray-400">
                <Tag className="w-8 h-8 text-gray-500 mx-auto" />
                <p>No active market listings match your filter.</p>
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(true)}
                  className="px-4 py-2 rounded-xl bg-[#00C805]/20 border border-[#00C805]/40 text-[#CCFF00] text-xs font-bold cursor-pointer"
                >
                  + Create First Listing
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* VIEW 2: LIVE ORDER BOOK (DEPTH) */}
      {activeTab === 'orderbook' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 font-mono">
          {/* ASKS (ROBINHOOD CORAL #FF5000) */}
          <div className="p-6 rounded-2xl bg-[#0B0E0B] border border-white/[0.08] space-y-4">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5000] animate-pulse" />
                <h3 className="text-sm font-bold text-white uppercase">
                  Asks (Sell Listings)
                </h3>
              </div>
              <span className="text-xs text-gray-400">
                {askOrders.length} Orders
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="grid grid-cols-4 text-gray-500 font-bold pb-1 text-[10px] uppercase">
                <span>Price (ETH)</span>
                <span className="text-right">Amount</span>
                <span className="text-right">Total (ETH)</span>
                <span className="text-right">Action</span>
              </div>

              {askOrders.map((ask) => {
                const depthPct = Math.min(100, (ask.totalPrice / 0.08) * 100);
                return (
                  <div
                    key={ask.id}
                    className="relative grid grid-cols-4 items-center p-2 rounded-lg bg-[#050705] border border-white/[0.08] hover:border-[#FF5000]/60 transition-all overflow-hidden"
                  >
                    <div
                      className="absolute inset-y-0 right-0 bg-[#FF5000]/12 pointer-events-none transition-all"
                      style={{ width: `${depthPct}%` }}
                    />
                    <span className="text-[#FF6B2B] font-bold relative z-10">
                      {ask.pricePerUnit}
                    </span>
                    <span className="text-right text-gray-200 relative z-10">
                      {ask.amount.toLocaleString()}
                    </span>
                    <span className="text-right text-white font-bold relative z-10">
                      {ask.totalPrice}
                    </span>
                    <div className="text-right relative z-10">
                      <button
                        type="button"
                        onClick={() => setSelectedListingToBuy(ask)}
                        className="px-2.5 py-1 rounded bg-[#FF5000]/20 hover:bg-[#FF5000]/40 text-[#FF854D] font-bold text-[10px] cursor-pointer"
                      >
                        Buy
                      </button>
                    </div>
                  </div>
                );
              })}

              {askOrders.length === 0 && (
                <div className="p-6 text-center text-gray-500 text-xs">
                  No sell orders listed for ${selectedToken}.
                </div>
              )}
            </div>
          </div>

          {/* BIDS (ROBINHOOD GREEN #00C805) */}
          <div className="p-6 rounded-2xl bg-[#0B0E0B] border border-white/[0.08] space-y-4">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00C805] animate-pulse" />
                <h3 className="text-sm font-bold text-white uppercase">
                  Bids (Buy Orders)
                </h3>
              </div>
              <span className="text-xs text-gray-400">
                {bidOrders.length} Bids
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="grid grid-cols-4 text-gray-500 font-bold pb-1 text-[10px] uppercase">
                <span>Price (ETH)</span>
                <span className="text-right">Amount</span>
                <span className="text-right">Total (ETH)</span>
                <span className="text-right">Action</span>
              </div>

              {bidOrders.map((bid) => {
                const depthPct = Math.min(100, (bid.totalPrice / 0.05) * 100);
                return (
                  <div
                    key={bid.id}
                    className="relative grid grid-cols-4 items-center p-2 rounded-lg bg-[#050705] border border-white/[0.08] hover:border-[#00C805]/60 transition-all overflow-hidden"
                  >
                    <div
                      className="absolute inset-y-0 right-0 bg-[#00C805]/12 pointer-events-none transition-all"
                      style={{ width: `${depthPct}%` }}
                    />
                    <span className="text-[#00C805] font-bold relative z-10">
                      {bid.pricePerUnit}
                    </span>
                    <span className="text-right text-gray-200 relative z-10">
                      {bid.amount.toLocaleString()}
                    </span>
                    <span className="text-right text-white font-bold relative z-10">
                      {bid.totalPrice}
                    </span>
                    <div className="text-right relative z-10">
                      <button
                        type="button"
                        onClick={() => setSelectedListingToBuy(bid)}
                        className="px-2.5 py-1 rounded bg-[#00C805]/20 hover:bg-[#00C805]/40 text-[#CCFF00] font-bold text-[10px] cursor-pointer"
                      >
                        Sell
                      </button>
                    </div>
                  </div>
                );
              })}

              {bidOrders.length === 0 && (
                <div className="p-6 text-center text-gray-500 text-xs">
                  No active buy bids for ${selectedToken}.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: LIVE EXECUTED TRADES */}
      {activeTab === 'trades' && (
        <div className="p-6 rounded-2xl bg-[#0B0E0B] border border-white/[0.08] space-y-4 font-mono">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#00C805] animate-pulse" />
                <h3 className="text-sm font-bold text-white uppercase">
                  Real-Time Executed QRC-20 Sales
                </h3>
              </div>
              <p className="text-xs text-gray-400">
                Live stream of on-chain QRC-20 calldata swaps settled on Robinhood Chain (ID {ROBINHOOD_CHAIN_ID}).
              </p>
            </div>
            <div className="text-xs text-[#CCFF00] font-bold px-3 py-1 bg-[#00C805]/12 border border-[#00C805]/35 rounded-lg">
              ● {trades.length} Trades Completed
            </div>
          </div>

          <div className="space-y-2">
            <AnimatePresence mode="popLayout">
              {trades.map((trade) => {
                const isNew = trade.id === lastTradeId;
                return (
                  <motion.div
                    key={trade.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs transition-all ${
                      isNew
                        ? 'border-[#00C805] bg-[#00C805]/15 shadow-[0_0_20px_rgba(0,200,5,0.25)]'
                        : 'border-white/[0.08] bg-[#050705]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          trade.type === 'buy'
                            ? 'bg-[#00C805]/20 text-[#00C805]'
                            : 'bg-[#FF5000]/20 text-[#FF6B2B]'
                        }`}
                      >
                        {trade.type === 'buy' ? 'BUY' : 'SELL'}
                      </span>
                      <span className="text-white font-bold">
                        {trade.amount.toLocaleString()} ${trade.tick}
                      </span>
                      <span className="text-gray-400">
                        @{' '}
                        <strong className="text-[#CCFF00]">
                          {trade.pricePerUnit} ETH
                        </strong>
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-gray-400 text-[11px]">
                      <span>
                        Total:{' '}
                        <strong className="text-white">
                          {trade.totalPrice} ETH
                        </strong>
                      </span>
                      <span className="hidden md:inline">
                        Buyer:{' '}
                        <strong className="text-gray-300">{trade.buyer}</strong>
                      </span>
                      <span className="hidden md:inline">
                        Seller:{' '}
                        <strong className="text-gray-300">{trade.seller}</strong>
                      </span>

                      <button
                        type="button"
                        onClick={() => setRawCalldataModal(trade)}
                        className="text-[#CCFF00] hover:underline flex items-center gap-1 font-bold cursor-pointer"
                      >
                        <Terminal className="w-3 h-3" />
                        <span>Inspect Payload</span>
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* VIEW 4: MY ACTIVE ORDERS */}
      {activeTab === 'my-orders' && (
        <div className="p-6 rounded-2xl bg-[#0B0E0B] border border-white/[0.08] space-y-4 font-mono">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
            <h3 className="text-sm font-bold text-white uppercase">
              My Active Listings & Bids
            </h3>
            <button
              type="button"
              onClick={() => setIsCreateModalOpen(true)}
              className="px-3.5 py-1.5 rounded-xl bg-[#CCFF00] text-black font-bold text-xs cursor-pointer"
            >
              + List Inscription
            </button>
          </div>

          <div className="space-y-3">
            {userListings.map((order) => (
              <div
                key={order.id}
                className="p-4 rounded-xl bg-[#050705] border border-white/[0.08] flex items-center justify-between gap-4 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-white font-bold">{order.id}</span>
                    <span className="px-2 py-0.5 rounded bg-[#00C805]/20 text-[#CCFF00] text-[10px] font-bold">
                      {order.type.toUpperCase()} ${order.tick}
                    </span>
                  </div>
                  <p className="text-gray-400">
                    Amount:{' '}
                    <strong className="text-white">
                      {order.amount.toLocaleString()}
                    </strong>{' '}
                    @{' '}
                    <strong className="text-[#00C805]">
                      {order.pricePerUnit} ETH
                    </strong>{' '}
                    (Total: {order.totalPrice} ETH)
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCancelUserOrder(order.id)}
                  className="px-3 py-1.5 rounded-lg border border-[#FF5000]/45 text-[#FF7840] hover:bg-[#FF5000]/20 text-xs font-bold cursor-pointer"
                >
                  Cancel Order
                </button>
              </div>
            ))}

            {userListings.length === 0 && (
              <div className="p-8 text-center text-gray-400 text-xs space-y-2">
                <p>You have not placed any active sell listings or buy bids yet.</p>
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(true)}
                  className="px-4 py-2 rounded-xl bg-[#00C805]/20 text-[#CCFF00] font-bold text-xs cursor-pointer"
                >
                  + Create Your First Listing
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODAL 1: CONFIRM PURCHASE */}
      <AnimatePresence>
        {selectedListingToBuy && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-md p-6 rounded-3xl bg-[#0B0E0B] border border-[#00C805]/50 shadow-2xl space-y-5 font-mono text-xs relative overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-[#00C805]" />
                  <h3 className="text-base font-bold text-white uppercase">
                    Confirm Trade Execution
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedListingToBuy(null)}
                  className="text-gray-400 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 rounded-xl bg-[#050705] border border-white/[0.08] space-y-2">
                <div className="flex justify-between text-gray-400">
                  <span>Inscription Item:</span>
                  <strong className="text-white">
                    {selectedListingToBuy.amount.toLocaleString()} $
                    {selectedListingToBuy.tick}
                  </strong>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Price / 1K:</span>
                  <strong className="text-white">
                    {selectedListingToBuy.pricePerUnit} ETH
                  </strong>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Settlement Router:</span>
                  <strong className="text-[#CCFF00] font-mono text-[10px] truncate max-w-[170px]">
                    {ROBINHOOD_MINT_TREASURY}
                  </strong>
                </div>
                <div className="flex justify-between text-gray-400 pt-2 border-t border-white/[0.08]">
                  <span className="text-white font-bold">Total Settlement:</span>
                  <strong className="text-[#CCFF00] text-base font-black">
                    {selectedListingToBuy.totalPrice} ETH
                  </strong>
                </div>
              </div>

              <div className="space-y-1 text-gray-400 text-[11px]">
                <p>✓ 0% Protocol Fee Promotion Active</p>
                <p>✓ Atomic QRC-20 Calldata Swap on Robinhood Chain (4663)</p>
                <p>✓ L2 Gas: &lt; 0.000005 ETH (~100ms FCFS)</p>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedListingToBuy(null)}
                  className="w-1/2 py-3 rounded-xl border border-white/[0.08] bg-[#050705] text-gray-300 font-bold cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleExecuteBuy}
                  disabled={isBuying}
                  className="w-1/2 py-3 rounded-xl bg-[#00C805] hover:bg-[#D9FF3D] text-black font-bold flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(0,200,5,0.35)] disabled:opacity-50"
                >
                  {isBuying ? (
                    <span>Signing...</span>
                  ) : (
                    <>
                      <span>Execute Swap</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 2: CREATE LISTING / BID */}
      <AnimatePresence>
        {isCreateModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-md p-6 rounded-3xl bg-[#0B0E0B] border border-[#00C805]/50 shadow-2xl space-y-5 font-mono text-xs relative"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                <h3 className="text-base font-bold text-white uppercase">
                  List Inscription / Place Bid
                </h3>
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="text-gray-400 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateOrder} className="space-y-4">
                <div className="grid grid-cols-2 gap-2 p-1 bg-[#050705] rounded-xl border border-white/[0.08]">
                  <button
                    type="button"
                    onClick={() => setCreateType('sell')}
                    className={`py-2 rounded-lg font-bold transition-all cursor-pointer ${
                      createType === 'sell'
                        ? 'bg-[#CCFF00] text-black'
                        : 'text-gray-400'
                    }`}
                  >
                    Sell Listing (Ask)
                  </button>
                  <button
                    type="button"
                    onClick={() => setCreateType('buy')}
                    className={`py-2 rounded-lg font-bold transition-all cursor-pointer ${
                      createType === 'buy'
                        ? 'bg-[#CCFF00] text-black'
                        : 'text-gray-400'
                    }`}
                  >
                    Buy Bid (Order)
                  </button>
                </div>

                <div className="space-y-1">
                  <label className="text-gray-400 font-bold">
                    Select QRC-20 Ticker:
                  </label>
                  <select
                    value={createToken}
                    onChange={(e) => setCreateToken(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-[#050705] border border-white/[0.08] text-white font-mono focus:outline-none focus:border-[#CCFF00]"
                  >
                    <option value="QHOOD">$QHOOD (Quantum Hood Genesis)</option>
                    <option value="HOODI">$HOODI (Robinhood Ecosystem)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-gray-400 font-bold">
                    Inscription Amount:
                  </label>
                  <input
                    type="number"
                    value={createAmount}
                    onChange={(e) => setCreateAmount(e.target.value)}
                    placeholder="e.g. 1000"
                    className="w-full p-2.5 rounded-xl bg-[#050705] border border-white/[0.08] text-white font-mono focus:outline-none focus:border-[#CCFF00]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-gray-400 font-bold">
                    Price per 1,000 Units (ETH):
                  </label>
                  <input
                    type="number"
                    step="0.0001"
                    value={createUnitPrice}
                    onChange={(e) => setCreateUnitPrice(e.target.value)}
                    placeholder="e.g. 0.0025"
                    className="w-full p-2.5 rounded-xl bg-[#050705] border border-white/[0.08] text-white font-mono focus:outline-none focus:border-[#CCFF00]"
                  />
                </div>

                <div className="p-3 rounded-xl bg-[#050705] border border-white/[0.08] flex justify-between">
                  <span className="text-gray-400">Total ETH Value:</span>
                  <strong className="text-[#CCFF00] text-sm">
                    {(
                      (Number(createAmount || 0) / 1000) *
                      Number(createUnitPrice || 0)
                    ).toFixed(4)}{' '}
                    ETH
                  </strong>
                </div>

                <button
                  type="submit"
                  disabled={isSubmittingOrder}
                  className="w-full py-3 rounded-xl bg-[#00C805] hover:bg-[#D9FF3D] text-black font-bold flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(0,200,5,0.35)] disabled:opacity-50"
                >
                  {isSubmittingOrder
                    ? 'Publishing to Robinhood DEX...'
                    : 'Broadcast Order on Quantum Hood'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 3: RAW CALLDATA INSPECTOR */}
      <AnimatePresence>
        {rawCalldataModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-lg p-6 rounded-3xl bg-[#0B0E0B] border border-[#00C805]/50 shadow-2xl space-y-4 font-mono text-xs relative"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-[#00C805]" />
                  <h3 className="text-sm font-bold text-white">
                    Robinhood Chain QRC-20 Payload
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setRawCalldataModal(null)}
                  className="text-gray-400 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 rounded-xl bg-[#050705] border border-white/[0.08] space-y-2 text-[#CCFF00] whitespace-pre font-mono overflow-x-auto text-[11px]">
                {JSON.stringify(
                  {
                    p: 'qrc-20',
                    op: 'market_' + rawCalldataModal.type,
                    tick: rawCalldataModal.tick,
                    amt: rawCalldataModal.amount.toString(),
                    price_eth: rawCalldataModal.pricePerUnit.toString(),
                    total_eth: rawCalldataModal.totalPrice.toString(),
                    buyer: rawCalldataModal.buyer,
                    seller: rawCalldataModal.seller,
                    tx_hash: rawCalldataModal.txHash,
                    network: 'robinhood-chain-mainnet',
                    chain_id: ROBINHOOD_CHAIN_ID,
                    sequencer: 'arbitrum_nitro_fcfs',
                  },
                  null,
                  2
                )}
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-gray-400 text-[10px]">
                  Tx Hash: {rawCalldataModal.txHash.slice(0, 18)}...
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(rawCalldataModal.txHash)}
                  className="px-3 py-1.5 rounded-lg bg-[#00C805]/20 text-[#CCFF00] font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedText ? (
                    <Check className="w-3.5 h-3.5 text-[#00C805]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedText ? 'Copied' : 'Copy Hash'}</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function MarketPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center font-mono text-sm text-[#00C805]">
          Loading Quantum Hood Marketplace...
        </div>
      }
    >
      <MarketContent />
    </Suspense>
  );
}
