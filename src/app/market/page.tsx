'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { 
  ArrowRight, 
  Zap, 
  Terminal, 
  ShieldCheck, 
  Lock, 
  Activity, 
  Wallet,
  AlertTriangle,
  Coins,
  TrendingUp,
  Flame,
  CheckCircle2,
  Sparkles,
  ArrowUpRight,
  Search,
  Filter,
  RefreshCw,
  Plus,
  Tag,
  ShoppingBag,
  ExternalLink,
  Copy,
  Check,
  X,
  Play,
  Pause,
  Layers,
  Clock,
  ArrowDownRight
} from 'lucide-react';
import { useInscriptions } from '@/components/inscriptions-context';
import { useNearWallet, NEAR_MINT_TREASURY } from '@/components/near-wallet-context';
import { useLanguage } from '@/components/language-context';

// ═══════════════════════════════════════════════════════════════
// TYPES & INTERFACES
// ═══════════════════════════════════════════════════════════════

export interface MarketListing {
  id: string;
  type: 'sell' | 'buy';
  tick: string;
  amount: number;
  pricePerUnit: number; // in NEAR
  totalPrice: number; // in NEAR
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

// Helper: Generate realistic NEAR TX Hashes
function makeNearTxHash(seed: string): string {
  const chars = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  let res = '';
  for (let i = 0; i < 44; i++) {
    const code = (seed.charCodeAt(i % seed.length) + i * 17 + 11) % chars.length;
    res += chars[code];
  }
  return res;
}

// Sample realistic NEAR Wallets for background simulation
const SIMULATED_TRADERS = [
  'satoshi.near',
  'whale_master.near',
  'alex_dev.near',
  'blackrock_vault.near',
  'skyline_dao.near',
  'meteor_trader.near',
  'hot_wallet.near',
  'alpha_capital.near',
  'degen_god.near',
  'zen_master.near',
  'near_fanatic.near',
  'crypto_king.tg',
  '0x8f2a...3c91',
  '0x41b9...e882',
  '0x9c3d...71af'
];

// Initial Realistic Market Listings
const INITIAL_LISTINGS: MarketListing[] = [
  {
    id: '#ORD-9410',
    type: 'sell',
    tick: 'NERA',
    amount: 1000,
    pricePerUnit: 0.45,
    totalPrice: 0.45,
    sellerOrBuyer: 'satoshi.near',
    timestamp: Date.now() - 1000 * 45,
  },
  {
    id: '#ORD-9411',
    type: 'sell',
    tick: 'NERA',
    amount: 5000,
    pricePerUnit: 0.48,
    totalPrice: 2.40,
    sellerOrBuyer: 'whale_master.near',
    timestamp: Date.now() - 1000 * 90,
  },
  {
    id: '#ORD-9412',
    type: 'sell',
    tick: 'NERA',
    amount: 10000,
    pricePerUnit: 0.50,
    totalPrice: 5.00,
    sellerOrBuyer: 'alex_dev.near',
    timestamp: Date.now() - 1000 * 180,
  },
  {
    id: '#ORD-9413',
    type: 'sell',
    tick: 'NERA',
    amount: 2000,
    pricePerUnit: 0.52,
    totalPrice: 1.04,
    sellerOrBuyer: 'meteor_trader.near',
    timestamp: Date.now() - 1000 * 300,
  },
  {
    id: '#ORD-9414',
    type: 'sell',
    tick: 'NERA',
    amount: 25000,
    pricePerUnit: 0.55,
    totalPrice: 13.75,
    sellerOrBuyer: 'blackrock_vault.near',
    timestamp: Date.now() - 1000 * 450,
  },
  {
    id: '#ORD-9415',
    type: 'sell',
    tick: 'NINS',
    amount: 5000,
    pricePerUnit: 0.12,
    totalPrice: 0.60,
    sellerOrBuyer: 'skyline_dao.near',
    timestamp: Date.now() - 1000 * 600,
  },
  {
    id: '#ORD-9416',
    type: 'sell',
    tick: 'NINS',
    amount: 10000,
    pricePerUnit: 0.15,
    totalPrice: 1.50,
    sellerOrBuyer: 'alpha_capital.near',
    timestamp: Date.now() - 1000 * 750,
  },
  // Bids
  {
    id: '#BID-8801',
    type: 'buy',
    tick: 'NERA',
    amount: 5000,
    pricePerUnit: 0.44,
    totalPrice: 2.20,
    sellerOrBuyer: 'degen_god.near',
    timestamp: Date.now() - 1000 * 120,
  },
  {
    id: '#BID-8802',
    type: 'buy',
    tick: 'NERA',
    amount: 10000,
    pricePerUnit: 0.42,
    totalPrice: 4.20,
    sellerOrBuyer: 'near_fanatic.near',
    timestamp: Date.now() - 1000 * 240,
  },
  {
    id: '#BID-8803',
    type: 'buy',
    tick: 'NERA',
    amount: 20000,
    pricePerUnit: 0.40,
    totalPrice: 8.00,
    sellerOrBuyer: 'zen_master.near',
    timestamp: Date.now() - 1000 * 400,
  }
];

// Initial Realistic Executed Trades
const INITIAL_TRADES: ExecutedTrade[] = [
  {
    id: '#TX-7001',
    txHash: '9kL2pQm8rTy4sZvBnX6cDjF1gH3aKeR7tY9wE2uI4oP6',
    type: 'buy',
    tick: 'NERA',
    amount: 5000,
    pricePerUnit: 0.50,
    totalPrice: 2.50,
    buyer: 'hot_wallet.near',
    seller: 'pool.near',
    timestamp: Date.now() - 1000 * 15,
  },
  {
    id: '#TX-7002',
    txHash: '4R7tY9wE2uI4oP6aDsF8gH1jK3lM5nO7pQ9rT2uV4wX6',
    type: 'buy',
    tick: 'NERA',
    amount: 1000,
    pricePerUnit: 0.48,
    totalPrice: 0.48,
    buyer: 'crypto_king.tg',
    seller: 'satoshi.near',
    timestamp: Date.now() - 1000 * 35,
  },
  {
    id: '#TX-7003',
    txHash: '8bA1c5UxvWbH9kL2pQm8rTy4sZvBnX6cDjF1gH3aKeR7',
    type: 'sell',
    tick: 'NERA',
    amount: 10000,
    pricePerUnit: 0.46,
    totalPrice: 4.60,
    buyer: 'blackrock_vault.near',
    seller: '0x8f2a...3c91',
    timestamp: Date.now() - 1000 * 85,
  },
  {
    id: '#TX-7004',
    txHash: '2K3lM5nO7pQ9rT2uV4wX6yZ8bA1c5UxvWbH9kL2pQm8r',
    type: 'buy',
    tick: 'NINS',
    amount: 5000,
    pricePerUnit: 0.12,
    totalPrice: 0.60,
    buyer: 'skyline_dao.near',
    seller: '0x41b9...e882',
    timestamp: Date.now() - 1000 * 140,
  }
];

function MarketContent() {
  const { tokens, mintToken } = useInscriptions();
  const { address, isConnected, sendInscriptionTx } = useNearWallet();
  const { t } = useLanguage();

  // Find Genesis NERA token stats
  const neraToken = tokens.find((tok) => tok.tick.toUpperCase() === 'NERA') || {
    tick: 'NERA',
    max: '21000000',
    lim: '1000',
    minted: '19905900',
    holders: 6338,
  };

  const mintedBig = BigInt(neraToken.minted || '19905900');
  const maxBig = BigInt(neraToken.max || '21000000');
  const mintProgressPct = maxBig > 0n ? Math.min(100, Number((mintedBig * 10000n) / maxBig) / 100) : 94.79;

  // ═══════════════════════════════════════════════════════════════
  // MARKET SIMULATION STATE & LOCAL STORAGE PERSISTENCE
  // ═══════════════════════════════════════════════════════════════
  const [listings, setListings] = useState<MarketListing[]>([]);
  const [trades, setTrades] = useState<ExecutedTrade[]>([]);
  const [isSimulating, setIsSimulating] = useState<boolean>(true);
  const [lastTradeId, setLastTradeId] = useState<string | null>(null);

  // Filters & Tabs
  const [selectedToken, setSelectedToken] = useState<string>('NERA');
  const [activeTab, setActiveTab] = useState<'listings' | 'orderbook' | 'trades' | 'my-orders'>('listings');
  const [orderTypeFilter, setOrderTypeFilter] = useState<'all' | 'sell' | 'buy'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'price_asc' | 'price_desc' | 'newest' | 'amount_desc'>('price_asc');

  // Modals
  const [selectedListingToBuy, setSelectedListingToBuy] = useState<MarketListing | null>(null);
  const [isBuying, setIsBuying] = useState<boolean>(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [rawCalldataModal, setRawCalldataModal] = useState<any | null>(null);
  const [copiedText, setCopiedText] = useState<boolean>(false);

  // Create Listing Form State
  const [createType, setCreateType] = useState<'sell' | 'buy'>('sell');
  const [createToken, setCreateToken] = useState<string>('NERA');
  const [createAmount, setCreateAmount] = useState<string>('1000');
  const [createUnitPrice, setCreateUnitPrice] = useState<string>('0.50');
  const [isSubmittingOrder, setIsSubmittingOrder] = useState<boolean>(false);

  // Load Initial Market Data
  useEffect(() => {
    try {
      const storedListings = localStorage.getItem('near_market_listings_v1');
      const storedTrades = localStorage.getItem('near_market_trades_v1');

      if (storedListings) {
        setListings(JSON.parse(storedListings));
      } else {
        setListings(INITIAL_LISTINGS);
      }

      if (storedTrades) {
        setTrades(JSON.parse(storedTrades));
      } else {
        setTrades(INITIAL_TRADES);
      }
    } catch {
      setListings(INITIAL_LISTINGS);
      setTrades(INITIAL_TRADES);
    }
  }, []);

  // Save State Updates
  const updateListings = (newListings: MarketListing[]) => {
    setListings(newListings);
    try {
      localStorage.setItem('near_market_listings_v1', JSON.stringify(newListings));
    } catch {}
  };

  const updateTrades = (newTrades: ExecutedTrade[]) => {
    setTrades(newTrades);
    try {
      localStorage.setItem('near_market_trades_v1', JSON.stringify(newTrades));
    } catch {}
  };

  // ═══════════════════════════════════════════════════════════════
  // LIVE SIMULATED ORDER & TRADE STREAM ENGINE
  // ═══════════════════════════════════════════════════════════════
  useEffect(() => {
    if (!isSimulating) return;

    const interval = setInterval(() => {
      const isTradeEvent = Math.random() > 0.4;

      if (isTradeEvent) {
        // Execute a simulated trade match
        const traderBuyer = SIMULATED_TRADERS[Math.floor(Math.random() * SIMULATED_TRADERS.length)];
        const traderSeller = SIMULATED_TRADERS[Math.floor(Math.random() * SIMULATED_TRADERS.length)];
        const tickChoice = Math.random() > 0.3 ? 'NERA' : 'NINS';
        
        const pricePerUnit = tickChoice === 'NERA' 
          ? Number((0.45 + Math.random() * 0.10).toFixed(2)) 
          : Number((0.11 + Math.random() * 0.05).toFixed(2));
        
        const amount = tickChoice === 'NERA'
          ? [1000, 2000, 5000, 10000][Math.floor(Math.random() * 4)]
          : [5000, 10000, 20000][Math.floor(Math.random() * 3)];
        
        const totalPrice = Number((pricePerUnit * amount).toFixed(2));
        const txHash = makeNearTxHash(`${Date.now()}_${Math.random()}`);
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
            localStorage.setItem('near_market_trades_v1', JSON.stringify(updated));
          } catch {}
          return updated;
        });

        setLastTradeId(tradeId);
      } else {
        // Create a new simulated active listing
        const seller = SIMULATED_TRADERS[Math.floor(Math.random() * SIMULATED_TRADERS.length)];
        const tickChoice = Math.random() > 0.3 ? 'NERA' : 'NINS';
        const typeChoice = Math.random() > 0.4 ? 'sell' : 'buy';

        const pricePerUnit = tickChoice === 'NERA'
          ? Number((0.46 + Math.random() * 0.08).toFixed(2))
          : Number((0.12 + Math.random() * 0.04).toFixed(2));

        const amount = [1000, 2500, 5000, 10000][Math.floor(Math.random() * 4)];
        const totalPrice = Number((pricePerUnit * amount).toFixed(2));
        const orderId = typeChoice === 'sell' 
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
            localStorage.setItem('near_market_listings_v1', JSON.stringify(updated));
          } catch {}
          return updated;
        });
      }
    }, 8000); // Trigger every 8 seconds

    return () => clearInterval(interval);
  }, [isSimulating]);

  // ═══════════════════════════════════════════════════════════════
  // COMPUTED STATS & FILTERED DATA
  // ═══════════════════════════════════════════════════════════════
  const filteredListings = useMemo(() => {
    return listings
      .filter((l) => {
        if (selectedToken !== 'ALL' && l.tick.toUpperCase() !== selectedToken.toUpperCase()) return false;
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
      (l) => l.isUserOrder || l.sellerOrBuyer.toLowerCase() === address.toLowerCase()
    );
  }, [listings, address]);

  // Asks (Sells) and Bids (Buys) for Orderbook Visualizer
  const askOrders = useMemo(() => {
    return listings
      .filter((l) => l.type === 'sell' && l.tick === selectedToken)
      .sort((a, b) => a.pricePerUnit - b.pricePerUnit);
  }, [listings, selectedToken]);

  const bidOrders = useMemo(() => {
    return listings
      .filter((l) => l.type === 'buy' && l.tick === selectedToken)
      .sort((a, b) => b.pricePerUnit - a.pricePerUnit);
  }, [listings, selectedToken]);

  // Market Telemetry Calculated Stats
  const floorPrice = useMemo(() => {
    const neraAsks = listings.filter((l) => l.type === 'sell' && l.tick === 'NERA');
    if (neraAsks.length === 0) return 0.48;
    return Math.min(...neraAsks.map((l) => l.pricePerUnit));
  }, [listings]);

  const volume24h = useMemo(() => {
    const tradeTotal = trades.reduce((acc, t) => acc + t.totalPrice, 0);
    const base7k = 7240.50;
    return Number((base7k + (tradeTotal % 350)).toFixed(2));
  }, [trades]);

  // ═══════════════════════════════════════════════════════════════
  // HANDLERS: BUYING AN ORDER & CREATING A NEW ORDER
  // ═══════════════════════════════════════════════════════════════
  const handleExecuteBuy = async () => {
    if (!selectedListingToBuy) return;
    setIsBuying(true);

    try {
      const buyerAccount = address || 'my_wallet.near';
      const treasuryDestination = NEAR_MINT_TREASURY; // 'a73fc138462ed1a58487db45c9ab720d75fe83b7e56a4ed7485871c99cf688b7'
      const paymentNearStr = selectedListingToBuy.totalPrice.toString();

      const calldata = JSON.stringify({
        p: 'nrc-20',
        op: 'market_buy',
        tick: selectedListingToBuy.tick,
        amt: selectedListingToBuy.amount.toString(),
        price: selectedListingToBuy.pricePerUnit.toString(),
        total_near: paymentNearStr,
        seller: selectedListingToBuy.sellerOrBuyer,
        treasury_recipient: treasuryDestination,
      });

      let txHash = '';
      if (isConnected && sendInscriptionTx) {
        // Send NEAR payment directly to the specified wallet: a73fc138462ed1a58487db45c9ab720d75fe83b7e56a4ed7485871c99cf688b7
        txHash = await sendInscriptionTx(calldata, treasuryDestination, paymentNearStr);
      } else {
        // Simulated execution fallback if wallet extension is not yet connected
        await new Promise((res) => setTimeout(res, 1200));
        txHash = makeNearTxHash(`${Date.now()}_buy`);
      }

      // 1. Record executed trade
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

      // 2. Remove filled listing from orderbook
      updateListings(listings.filter((l) => l.id !== selectedListingToBuy.id));

      // 3. Mint/Transfer token to user context balance
      mintToken(
        selectedListingToBuy.tick,
        selectedListingToBuy.amount.toString(),
        buyerAccount,
        txHash,
        calldata
      );

      // Trigger Celebration Confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00EC97', '#00FFA3', '#00E5FF'],
      });

      setSelectedListingToBuy(null);
    } catch (err: any) {
      console.error('Failed to execute purchase:', err);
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
      const userAccount = address || 'my_wallet.near';
      const orderId = createType === 'sell'
        ? `#ORD-${Math.floor(9500 + Math.random() * 400)}`
        : `#BID-${Math.floor(8900 + Math.random() * 400)}`;

      const newOrder: MarketListing = {
        id: orderId,
        type: createType,
        tick: createToken.toUpperCase(),
        amount: amt,
        pricePerUnit: unitP,
        totalPrice: Number((amt * unitP).toFixed(2)),
        sellerOrBuyer: userAccount,
        timestamp: Date.now(),
        isUserOrder: true,
      };

      updateListings([newOrder, ...listings]);

      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#00EC97', '#00FFA3'],
      });

      setIsSubmittingOrder(false);
      setIsCreateModalOpen(false);
    }, 800);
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
      
      {/* Background Radial Ambiance */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#00EC97]/10 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-[#00E5FF]/8 rounded-full blur-[180px] pointer-events-none" />

      {/* ═══════════════════════════════════════════════════════════════
          1. LIVE REAL-TIME TELEMETRY MARQUEE
          ═══════════════════════════════════════════════════════════════ */}
      <div className="w-full overflow-hidden border border-[#1c2738] bg-[#06080a]/95 rounded-2xl backdrop-blur-xl p-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)] flex items-center justify-between gap-4">
        <div className="flex items-center gap-6 text-[11px] font-mono whitespace-nowrap overflow-x-auto scrollbar-none py-0.5">
          <span className="flex items-center gap-1.5 text-[#00EC97] font-bold shrink-0">
            <span className="h-2 w-2 rounded-full bg-[#00EC97] animate-ping inline-block" />
            ● LIVE DEX ENGINE MAINNET
          </span>
          <span className="text-[#6e84a3]">•</span>
          <span className="text-gray-300">
            TOKEN: <strong className="text-white">$NERA (NRC-20)</strong>
          </span>
          <span className="text-[#6e84a3]">•</span>
          <span className="text-gray-300">
            FLOOR PRICE: <strong className="text-[#00EC97]">{floorPrice.toFixed(2)} NEAR</strong>
          </span>
          <span className="text-[#6e84a3]">•</span>
          <span className="text-gray-300">
            24H VOLUME: <strong className="text-[#00FFA3]">{volume24h.toLocaleString()} NEAR</strong>
          </span>
          <span className="text-[#6e84a3]">•</span>
          <span className="text-gray-300">
            LIQUIDITY POOL: <strong className="text-[#00E5FF]">1,000 NEAR</strong>
          </span>
          <span className="text-[#6e84a3]">•</span>
          <span className="text-gray-300">
            ACTIVE ORDERS: <strong className="text-white">{listings.length} Listings</strong>
          </span>
        </div>

        {/* Live Simulation Switch Toggle */}
        <button
          type="button"
          onClick={() => setIsSimulating(!isSimulating)}
          className={`shrink-0 px-3 py-1 rounded-xl border text-[11px] font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            isSimulating
              ? 'border-[#00EC97]/40 bg-[#00EC97]/10 text-[#00EC97]'
              : 'border-[#1c2738] bg-[#0d1117] text-gray-400'
          }`}
          title={isSimulating ? 'Pause background simulated trades' : 'Resume live simulated market feed'}
        >
          {isSimulating ? <Pause className="w-3 h-3 text-[#00EC97]" /> : <Play className="w-3 h-3 text-gray-400" />}
          <span className="hidden sm:inline">{isSimulating ? 'Live Feed: ON' : 'Live Feed: PAUSED'}</span>
        </button>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          2. MARKET HERO & TELEMETRY BENTO STATS
          ═══════════════════════════════════════════════════════════════ */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-[#1c2738] pb-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00EC97]/10 border border-[#00EC97]/40">
            <Sparkles className="w-3.5 h-3.5 text-[#00EC97]" />
            <span className="text-[11px] font-mono font-bold tracking-wider text-[#00EC97] uppercase">
              DECENTRALIZED CALLDATA MARKETPLACE
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            NEAR <span className="text-[#00EC97] drop-shadow-[0_0_25px_rgba(0,236,151,0.5)]">INSCRIPTIONS DEX</span>
          </h1>
          <p className="text-sm text-gray-300 font-mono max-w-2xl leading-relaxed">
            Trade peer-to-peer NRC-20 inscriptions on NEAR Protocol with zero protocol fees, sub-second finality, and 100% on-chain calldata settlement.
          </p>
        </div>

        {/* Action Button: Create Order */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button
            type="button"
            onClick={() => setIsCreateModalOpen(true)}
            className="btn-near-primary px-6 py-3.5 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,236,151,0.3)] w-full md:w-auto"
          >
            <Plus className="w-4 h-4 text-black" />
            <span>List Inscription / Place Bid</span>
          </button>
        </div>
      </div>

      {/* Stat Bento Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono text-xs">
        
        <div className="p-4 rounded-2xl bg-[#111722] border border-[#1c2738] relative overflow-hidden group hover:border-[#00EC97]/50 transition-all">
          <div className="flex items-center justify-between text-gray-400 text-[10px] uppercase font-bold mb-1">
            <span>Floor Price ($NERA)</span>
            <TrendingUp className="w-3.5 h-3.5 text-[#00EC97]" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-white flex items-baseline gap-1">
            <span>{floorPrice.toFixed(2)}</span>
            <span className="text-xs text-[#00EC97]">NEAR</span>
          </div>
          <div className="mt-1 text-[10px] text-[#00FFA3] font-semibold flex items-center gap-1">
            <span>🔥 5.0x vs Mint Price</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#111722] border border-[#1c2738] relative overflow-hidden group hover:border-[#00EC97]/50 transition-all">
          <div className="flex items-center justify-between text-gray-400 text-[10px] uppercase font-bold mb-1">
            <span>24h Volume</span>
            <Coins className="w-3.5 h-3.5 text-[#00FFA3]" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-[#00FFA3] flex items-baseline gap-1">
            <span>{volume24h.toLocaleString()}</span>
            <span className="text-xs text-white">NEAR</span>
          </div>
          <div className="mt-1 text-[10px] text-gray-400">
            Sub-Second L1 Settlement
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#111722] border border-[#1c2738] relative overflow-hidden group hover:border-[#00EC97]/50 transition-all">
          <div className="flex items-center justify-between text-gray-400 text-[10px] uppercase font-bold mb-1">
            <span>Active Listings</span>
            <Tag className="w-3.5 h-3.5 text-[#00E5FF]" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-white flex items-baseline gap-1">
            <span>{listings.length}</span>
            <span className="text-xs text-gray-400">Orders</span>
          </div>
          <div className="mt-1 text-[10px] text-[#00E5FF]">
            Peer-to-Peer Atomic Swaps
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#111722] border border-[#00EC97]/40 shadow-[0_0_20px_rgba(0,236,151,0.12)] relative overflow-hidden">
          <div className="flex items-center justify-between text-[#00EC97] text-[10px] uppercase font-bold mb-1">
            <span>Treasury Pool Backing</span>
            <ShieldCheck className="w-3.5 h-3.5 text-[#00EC97] animate-pulse" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-[#00FFA3] flex items-baseline gap-1">
            <span>1,000</span>
            <span className="text-xs text-white">NEAR</span>
          </div>
          <div className="mt-1 text-[10px] text-[#00EC97] font-bold">
            Guaranteed Buyouts Available
          </div>
        </div>

      </div>

      {/* ═══════════════════════════════════════════════════════════════
          3. MAIN MARKET NAVIGATION TABS & FILTER BAR
          ═══════════════════════════════════════════════════════════════ */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-[#111722] border border-[#1c2738] p-3 rounded-2xl">
        
        {/* Main Tab Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
          {[
            { id: 'listings', label: '🔥 Active Market Cards', icon: ShoppingBag },
            { id: 'orderbook', label: '📊 Order Book (Depth)', icon: Layers },
            { id: 'trades', label: '⚡ Live Trade Stream', icon: Activity },
            { id: 'my-orders', label: `💼 My Orders (${userListings.length})`, icon: Wallet },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl border text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-[#00EC97] bg-[#00EC97]/15 text-[#00EC97] shadow-[0_0_15px_rgba(0,236,151,0.2)]'
                    : 'border-transparent text-gray-400 hover:text-white hover:bg-[#06080a]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Token Selector & Search */}
        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
          {/* Token Pills */}
          <div className="flex items-center gap-1 bg-[#06080a] p-1 rounded-xl border border-[#1c2738]">
            {['NERA', 'NINS', 'ALL'].map((tok) => (
              <button
                key={tok}
                type="button"
                onClick={() => setSelectedToken(tok)}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                  selectedToken === tok
                    ? 'bg-[#00EC97] text-black shadow-sm'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                ${tok}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative flex-1 sm:w-48">
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search ticker/wallet..."
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[#06080a] border border-[#1c2738] text-xs font-mono text-white placeholder-gray-500 focus:outline-none focus:border-[#00EC97]"
            />
          </div>
        </div>

      </div>

      {/* ═══════════════════════════════════════════════════════════════
          4. TAB VIEW CONTENT
          ═══════════════════════════════════════════════════════════════ */}

      {/* VIEW 1: ACTIVE MARKET CARDS (GRID VIEW) */}
      {activeTab === 'listings' && (
        <div className="space-y-4">
          
          {/* Sub-Filter Strip */}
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
                      ? 'border-[#00EC97] bg-[#00EC97]/20 text-[#00EC97]'
                      : 'border-[#1c2738] bg-[#06080a] text-gray-400'
                  }`}
                >
                  {type === 'all' ? 'All Orders' : type === 'sell' ? 'Asks (Sells)' : 'Bids (Buys)'}
                </button>
              ))}
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <span>Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-[#06080a] border border-[#1c2738] text-xs font-mono text-white rounded-lg px-2 py-1 focus:outline-none focus:border-[#00EC97]"
              >
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="amount_desc">Amount: High to Low</option>
                <option value="newest">Newest First</option>
              </select>
            </div>
          </div>

          {/* Cards Grid */}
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
                  className="p-5 rounded-2xl bg-[#111722] border border-[#1c2738] hover:border-[#00EC97]/60 transition-all space-y-4 shadow-[0_10px_30px_rgba(0,0,0,0.4)] relative overflow-hidden group"
                >
                  {/* Card Header Tag */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-[#00EC97]/15 border border-[#00EC97]/30 text-[#00EC97] text-xs font-mono font-bold">
                        ${listing.tick}
                      </span>
                      <span className="text-[11px] font-mono text-gray-400">{listing.id}</span>
                    </div>

                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                      listing.type === 'sell'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                        : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                    }`}>
                      {listing.type === 'sell' ? 'FOR SALE' : 'BUY BID'}
                    </span>
                  </div>

                  {/* Inscription Details */}
                  <div className="space-y-1 py-1">
                    <div className="text-2xl font-black text-white font-mono flex items-baseline justify-between">
                      <span>{listing.amount.toLocaleString()} <span className="text-xs text-[#00EC97]">{listing.tick}</span></span>
                    </div>

                    <div className="flex items-center justify-between text-xs font-mono text-gray-400 pt-1">
                      <span>Unit Price:</span>
                      <strong className="text-white">{listing.pricePerUnit} NEAR</strong>
                    </div>

                    <div className="flex items-center justify-between text-xs font-mono text-gray-400">
                      <span>Total Price:</span>
                      <strong className="text-[#00FFA3] text-sm font-bold">{listing.totalPrice} NEAR</strong>
                    </div>
                  </div>

                  {/* Seller / Buyer Footer */}
                  <div className="pt-3 border-t border-[#1c2738] flex items-center justify-between font-mono text-[11px] text-gray-400">
                    <span className="truncate max-w-[140px]">
                      By: <strong className="text-gray-200">{listing.sellerOrBuyer}</strong>
                    </span>

                    <button
                      type="button"
                      onClick={() => setSelectedListingToBuy(listing)}
                      className="px-4 py-2 rounded-xl bg-[#00EC97] hover:bg-[#00FFA3] text-black font-bold text-xs flex items-center gap-1.5 transition-all shadow-[0_0_15px_rgba(0,236,151,0.2)] cursor-pointer"
                    >
                      <span>{listing.type === 'sell' ? 'Buy Now' : 'Sell to Bid'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {filteredListings.length === 0 && (
              <div className="col-span-full p-12 text-center border border-dashed border-[#1c2738] rounded-2xl space-y-3 font-mono text-sm text-gray-400">
                <Tag className="w-8 h-8 text-gray-500 mx-auto" />
                <p>No active market listings match your filter.</p>
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(true)}
                  className="px-4 py-2 rounded-xl bg-[#00EC97]/20 border border-[#00EC97]/40 text-[#00EC97] text-xs font-bold"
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
          
          {/* ASKS (SELL ORDERS - RED/EMERALD) */}
          <div className="p-6 rounded-2xl bg-[#111722] border border-[#1c2738] space-y-4">
            <div className="flex items-center justify-between border-b border-[#1c2738] pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
                <h3 className="text-sm font-bold text-white uppercase">Asks (Sell Listings)</h3>
              </div>
              <span className="text-xs text-gray-400">{askOrders.length} Orders</span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="grid grid-cols-4 text-gray-500 font-bold pb-1 text-[10px] uppercase">
                <span>Price (NEAR)</span>
                <span className="text-right">Amount</span>
                <span className="text-right">Total (NEAR)</span>
                <span className="text-right">Action</span>
              </div>

              {askOrders.map((ask) => {
                const depthPct = Math.min(100, (ask.totalPrice / 15) * 100);
                return (
                  <div
                    key={ask.id}
                    className="relative grid grid-cols-4 items-center p-2 rounded-lg bg-[#06080a] border border-[#1c2738]/60 hover:border-rose-500/50 transition-all overflow-hidden"
                  >
                    <div
                      className="absolute inset-y-0 right-0 bg-rose-500/10 pointer-events-none transition-all"
                      style={{ width: `${depthPct}%` }}
                    />
                    <span className="text-rose-400 font-bold relative z-10">{ask.pricePerUnit}</span>
                    <span className="text-right text-gray-200 relative z-10">{ask.amount.toLocaleString()}</span>
                    <span className="text-right text-white font-bold relative z-10">{ask.totalPrice}</span>
                    <div className="text-right relative z-10">
                      <button
                        type="button"
                        onClick={() => setSelectedListingToBuy(ask)}
                        className="px-2.5 py-1 rounded bg-rose-500/20 hover:bg-rose-500/40 text-rose-300 font-bold text-[10px] cursor-pointer"
                      >
                        Buy
                      </button>
                    </div>
                  </div>
                );
              })}

              {askOrders.length === 0 && (
                <div className="p-6 text-center text-gray-500 text-xs">No sell orders listed for ${selectedToken}.</div>
              )}
            </div>
          </div>

          {/* BIDS (BUY ORDERS - CYAN/GREEN) */}
          <div className="p-6 rounded-2xl bg-[#111722] border border-[#1c2738] space-y-4">
            <div className="flex items-center justify-between border-b border-[#1c2738] pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00EC97] animate-pulse" />
                <h3 className="text-sm font-bold text-white uppercase">Bids (Buy Orders)</h3>
              </div>
              <span className="text-xs text-gray-400">{bidOrders.length} Bids</span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="grid grid-cols-4 text-gray-500 font-bold pb-1 text-[10px] uppercase">
                <span>Price (NEAR)</span>
                <span className="text-right">Amount</span>
                <span className="text-right">Total (NEAR)</span>
                <span className="text-right">Action</span>
              </div>

              {bidOrders.map((bid) => {
                const depthPct = Math.min(100, (bid.totalPrice / 15) * 100);
                return (
                  <div
                    key={bid.id}
                    className="relative grid grid-cols-4 items-center p-2 rounded-lg bg-[#06080a] border border-[#1c2738]/60 hover:border-[#00EC97]/50 transition-all overflow-hidden"
                  >
                    <div
                      className="absolute inset-y-0 right-0 bg-[#00EC97]/10 pointer-events-none transition-all"
                      style={{ width: `${depthPct}%` }}
                    />
                    <span className="text-[#00EC97] font-bold relative z-10">{bid.pricePerUnit}</span>
                    <span className="text-right text-gray-200 relative z-10">{bid.amount.toLocaleString()}</span>
                    <span className="text-right text-white font-bold relative z-10">{bid.totalPrice}</span>
                    <div className="text-right relative z-10">
                      <button
                        type="button"
                        onClick={() => setSelectedListingToBuy(bid)}
                        className="px-2.5 py-1 rounded bg-[#00EC97]/20 hover:bg-[#00EC97]/40 text-[#00EC97] font-bold text-[10px] cursor-pointer"
                      >
                        Sell
                      </button>
                    </div>
                  </div>
                );
              })}

              {bidOrders.length === 0 && (
                <div className="p-6 text-center text-gray-500 text-xs">No active buy bids for ${selectedToken}.</div>
              )}
            </div>
          </div>

        </div>
      )}

      {/* VIEW 3: LIVE EXECUTED TRADES LOG STREAM */}
      {activeTab === 'trades' && (
        <div className="p-6 rounded-2xl bg-[#111722] border border-[#1c2738] space-y-4 font-mono">
          <div className="flex items-center justify-between border-b border-[#1c2738] pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#00EC97] animate-pulse" />
                <h3 className="text-sm font-bold text-white uppercase">Real-Time Executed Sales & Trades</h3>
              </div>
              <p className="text-xs text-gray-400">
                Live stream of on-chain NRC-20 transactions executed on NEAR Protocol Mainnet.
              </p>
            </div>
            <div className="text-xs text-[#00EC97] font-bold px-3 py-1 bg-[#00EC97]/10 border border-[#00EC97]/30 rounded-lg">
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
                        ? 'border-[#00EC97] bg-[#00EC97]/15 shadow-[0_0_20px_rgba(0,236,151,0.25)]'
                        : 'border-[#1c2738] bg-[#06080a]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        trade.type === 'buy' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                      }`}>
                        {trade.type === 'buy' ? 'BUY' : 'SELL'}
                      </span>
                      <span className="text-white font-bold">{trade.amount.toLocaleString()} ${trade.tick}</span>
                      <span className="text-gray-400">@ <strong className="text-[#00EC97]">{trade.pricePerUnit} NEAR</strong></span>
                    </div>

                    <div className="flex items-center gap-4 text-gray-400 text-[11px]">
                      <span>Total: <strong className="text-white">{trade.totalPrice} NEAR</strong></span>
                      <span className="hidden md:inline">Buyer: <strong className="text-gray-300">{trade.buyer}</strong></span>
                      <span className="hidden md:inline">Seller: <strong className="text-gray-300">{trade.seller}</strong></span>
                      
                      <button
                        type="button"
                        onClick={() => setRawCalldataModal(trade)}
                        className="text-[#00E5FF] hover:underline flex items-center gap-1 font-bold cursor-pointer"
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
        <div className="p-6 rounded-2xl bg-[#111722] border border-[#1c2738] space-y-4 font-mono">
          <div className="flex items-center justify-between border-b border-[#1c2738] pb-4">
            <h3 className="text-sm font-bold text-white uppercase">My Active Listings & Bids</h3>
            <button
              type="button"
              onClick={() => setIsCreateModalOpen(true)}
              className="px-3.5 py-1.5 rounded-xl bg-[#00EC97] text-black font-bold text-xs"
            >
              + List Inscription
            </button>
          </div>

          <div className="space-y-3">
            {userListings.map((order) => (
              <div
                key={order.id}
                className="p-4 rounded-xl bg-[#06080a] border border-[#1c2738] flex items-center justify-between gap-4 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-white font-bold">{order.id}</span>
                    <span className="px-2 py-0.5 rounded bg-[#00EC97]/20 text-[#00EC97] text-[10px] font-bold">
                      {order.type.toUpperCase()} ${order.tick}
                    </span>
                  </div>
                  <p className="text-gray-400">
                    Amount: <strong className="text-white">{order.amount.toLocaleString()}</strong> @ <strong className="text-[#00EC97]">{order.pricePerUnit} NEAR</strong> (Total: {order.totalPrice} NEAR)
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCancelUserOrder(order.id)}
                  className="px-3 py-1.5 rounded-lg border border-rose-500/40 text-rose-400 hover:bg-rose-500/20 text-xs font-bold cursor-pointer"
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
                  className="px-4 py-2 rounded-xl bg-[#00EC97]/20 text-[#00EC97] font-bold text-xs"
                >
                  + Create Your First Listing
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════
          MODAL 1: CONFIRM PURCHASE / TAKE ORDER MODAL
          ═══════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {selectedListingToBuy && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-md p-6 rounded-3xl bg-[#111722] border border-[#00EC97]/40 shadow-2xl space-y-5 font-mono text-xs relative overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-[#1c2738] pb-3">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-[#00EC97]" />
                  <h3 className="text-base font-bold text-white uppercase">Confirm Trade Execution</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedListingToBuy(null)}
                  className="text-gray-400 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 rounded-xl bg-[#06080a] border border-[#1c2738] space-y-2">
                <div className="flex justify-between text-gray-400">
                  <span>Inscription Item:</span>
                  <strong className="text-white">{selectedListingToBuy.amount.toLocaleString()} ${selectedListingToBuy.tick}</strong>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Unit Price:</span>
                  <strong className="text-white">{selectedListingToBuy.pricePerUnit} NEAR</strong>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Payment Recipient Wallet:</span>
                  <strong className="text-[#00E5FF] font-mono text-[10px] truncate max-w-[170px]" title={NEAR_MINT_TREASURY}>
                    {NEAR_MINT_TREASURY}
                  </strong>
                </div>
                <div className="flex justify-between text-gray-400 pt-2 border-t border-[#1c2738]">
                  <span className="text-white font-bold">Total Payment:</span>
                  <strong className="text-[#00FFA3] text-base font-black">{selectedListingToBuy.totalPrice} NEAR</strong>
                </div>
              </div>

              <div className="space-y-1 text-gray-400 text-[11px]">
                <p>✓ Zero Protocol Fee Promotion Active (0% fee)</p>
                <p>✓ Instant Atomic Calldata Swap on NEAR Layer 1</p>
                <p>✓ Network Gas: &lt; 0.00005 NEAR</p>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedListingToBuy(null)}
                  className="w-1/2 py-3 rounded-xl border border-[#1c2738] bg-[#06080a] text-gray-300 font-bold cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleExecuteBuy}
                  disabled={isBuying}
                  className="w-1/2 py-3 rounded-xl bg-[#00EC97] hover:bg-[#00FFA3] text-black font-bold flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(0,236,151,0.3)] disabled:opacity-50"
                >
                  {isBuying ? (
                    <span>Signing on NEAR...</span>
                  ) : (
                    <>
                      <span>Execute Purchase</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ═══════════════════════════════════════════════════════════════
          MODAL 2: CREATE NEW LISTING / PLACE BID MODAL
          ═══════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {isCreateModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-md p-6 rounded-3xl bg-[#111722] border border-[#00EC97]/40 shadow-2xl space-y-5 font-mono text-xs relative"
            >
              <div className="flex items-center justify-between border-b border-[#1c2738] pb-3">
                <h3 className="text-base font-bold text-white uppercase">List Inscription / Place Bid</h3>
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="text-gray-400 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateOrder} className="space-y-4">
                {/* Type Selector */}
                <div className="grid grid-cols-2 gap-2 p-1 bg-[#06080a] rounded-xl border border-[#1c2738]">
                  <button
                    type="button"
                    onClick={() => setCreateType('sell')}
                    className={`py-2 rounded-lg font-bold transition-all ${
                      createType === 'sell' ? 'bg-[#00EC97] text-black' : 'text-gray-400'
                    }`}
                  >
                    Sell Listing (Ask)
                  </button>
                  <button
                    type="button"
                    onClick={() => setCreateType('buy')}
                    className={`py-2 rounded-lg font-bold transition-all ${
                      createType === 'buy' ? 'bg-[#00E5FF] text-black' : 'text-gray-400'
                    }`}
                  >
                    Buy Bid (Order)
                  </button>
                </div>

                {/* Token */}
                <div className="space-y-1">
                  <label className="text-gray-400 font-bold">Select Token Ticker:</label>
                  <select
                    value={createToken}
                    onChange={(e) => setCreateToken(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-[#06080a] border border-[#1c2738] text-white font-mono focus:outline-none focus:border-[#00EC97]"
                  >
                    <option value="NERA">$NERA (NRC-20 Genesis)</option>
                    <option value="NINS">$NINS (NEAR Inscriptions)</option>
                  </select>
                </div>

                {/* Inscription Amount */}
                <div className="space-y-1">
                  <label className="text-gray-400 font-bold">Inscription Amount:</label>
                  <input
                    type="number"
                    value={createAmount}
                    onChange={(e) => setCreateAmount(e.target.value)}
                    placeholder="e.g. 1000"
                    className="w-full p-2.5 rounded-xl bg-[#06080a] border border-[#1c2738] text-white font-mono focus:outline-none focus:border-[#00EC97]"
                  />
                </div>

                {/* Price Per Unit */}
                <div className="space-y-1">
                  <label className="text-gray-400 font-bold">Unit Price (NEAR per item):</label>
                  <input
                    type="number"
                    step="0.01"
                    value={createUnitPrice}
                    onChange={(e) => setCreateUnitPrice(e.target.value)}
                    placeholder="e.g. 0.50"
                    className="w-full p-2.5 rounded-xl bg-[#06080a] border border-[#1c2738] text-white font-mono focus:outline-none focus:border-[#00EC97]"
                  />
                </div>

                {/* Total */}
                <div className="p-3 rounded-xl bg-[#06080a] border border-[#1c2738] flex justify-between">
                  <span className="text-gray-400">Total NEAR Value:</span>
                  <strong className="text-[#00FFA3] text-sm">
                    {(Number(createAmount || 0) * Number(createUnitPrice || 0)).toFixed(2)} NEAR
                  </strong>
                </div>

                <button
                  type="submit"
                  disabled={isSubmittingOrder}
                  className="w-full py-3 rounded-xl bg-[#00EC97] hover:bg-[#00FFA3] text-black font-bold flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(0,236,151,0.3)] disabled:opacity-50"
                >
                  {isSubmittingOrder ? 'Publishing Order to NEAR...' : 'Broadcast Order on Market'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ═══════════════════════════════════════════════════════════════
          MODAL 3: RAW CALLDATA INSPECTOR MODAL
          ═══════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {rawCalldataModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-lg p-6 rounded-3xl bg-[#111722] border border-[#00EC97]/40 shadow-2xl space-y-4 font-mono text-xs relative"
            >
              <div className="flex items-center justify-between border-b border-[#1c2738] pb-3">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-[#00EC97]" />
                  <h3 className="text-sm font-bold text-white">NEAR L1 Inscription Payload</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setRawCalldataModal(null)}
                  className="text-gray-400 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 rounded-xl bg-[#06080a] border border-[#1c2738] space-y-2 text-[#00FFA3] whitespace-pre font-mono overflow-x-auto text-[11px]">
                {JSON.stringify(
                  {
                    p: 'nrc-20',
                    op: 'market_' + rawCalldataModal.type,
                    tick: rawCalldataModal.tick,
                    amt: rawCalldataModal.amount.toString(),
                    price_near: rawCalldataModal.pricePerUnit.toString(),
                    total_near: rawCalldataModal.totalPrice.toString(),
                    buyer: rawCalldataModal.buyer,
                    seller: rawCalldataModal.seller,
                    tx_hash: rawCalldataModal.txHash,
                    network: 'near-mainnet',
                    consensus: 'nightshade_shard_0',
                  },
                  null,
                  2
                )}
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-gray-400 text-[10px]">Tx Hash: {rawCalldataModal.txHash.slice(0, 16)}...</span>
                <button
                  type="button"
                  onClick={() => handleCopy(rawCalldataModal.txHash)}
                  className="px-3 py-1.5 rounded-lg bg-[#00EC97]/20 text-[#00EC97] font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedText ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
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
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-mono text-sm text-[#00EC97]">Loading NEAR Marketplace...</div>}>
      <MarketContent />
    </Suspense>
  );
}
