'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  ShieldCheck,
  Search,
  Zap,
  AlertCircle,
  Loader2,
  UserCheck,
  ArrowRight,
  Sparkles,
  PlusCircle,
  Check,
} from 'lucide-react';
import {
  useRobinhoodWallet,
  ROBINHOOD_WALLETS_REGISTRY,
  SupportedRobinhoodWalletId,
  ROBINHOOD_CHAIN_ID,
} from './robinhood-wallet-context';

export function RobinhoodWalletModal() {
  const {
    isInstallModalOpen,
    closeInstallModal,
    connect,
    connectSimulated,
    switchToRobinhoodChain,
    isConnecting,
    installedWallets,
    error,
  } = useRobinhoodWallet();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<
    'all' | 'direct' | 'extension' | 'mobile' | 'hardware'
  >('all');
  const [connectingWalletId, setConnectingWalletId] = useState<string | null>(null);
  const [customAddress, setCustomAddress] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);
  const [networkAdded, setNetworkAdded] = useState(false);

  if (!isInstallModalOpen) return null;

  const handleWalletConnect = async (walletId: SupportedRobinhoodWalletId) => {
    setLocalError(null);
    setConnectingWalletId(walletId);
    try {
      await connect(walletId);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setLocalError(msg);
    } finally {
      setConnectingWalletId(null);
    }
  };

  const handleDirectConnect = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleanAddr = customAddress.trim();
    if (!cleanAddr || !cleanAddr.startsWith('0x') || cleanAddr.length !== 42) {
      setLocalError(
        'Enter a valid 42-character EVM address starting with 0x, or click a quick profile below.'
      );
      return;
    }
    setLocalError(null);
    connectSimulated(cleanAddr);
  };

  const handleAddNetwork = async () => {
    const ok = await switchToRobinhoodChain();
    if (ok) {
      setNetworkAdded(true);
      setTimeout(() => setNetworkAdded(false), 3000);
    } else {
      setLocalError(
        'Install MetaMask, Rabby, or OKX Web3 to auto-add Robinhood Chain (Chain ID 4663).'
      );
    }
  };

  const filteredWallets = ROBINHOOD_WALLETS_REGISTRY.filter((w) => {
    const matchesSearch =
      w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.tagline.toLowerCase().includes(searchQuery.toLowerCase());

    if (selectedFilter === 'all') return matchesSearch;
    if (selectedFilter === 'direct') return false;
    return matchesSearch && w.type === selectedFilter;
  });

  const activeDetectedWallet =
    installedWallets.length > 0
      ? ROBINHOOD_WALLETS_REGISTRY.find((w) => w.id === installedWallets[0]) || {
          id: installedWallets[0],
          name: 'Detected EVM Wallet',
          icon: '/robinhood-logo.svg',
        }
      : null;

  const displayedError = localError || error;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md">
        {/* Backdrop click to dismiss */}
        <div className="absolute inset-0" onClick={closeInstallModal} />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-xl cyber-bento-highlight p-5 sm:p-7 space-y-4 z-10 border border-[#00C805]/45 shadow-[0_25px_90px_rgba(0,0,0,0.95),0_0_50px_rgba(0,200,5,0.2)] bg-[#0A0D0A] rounded-[22px] max-h-[90vh] flex flex-col"
        >
          {/* Close button */}
          <button
            onClick={closeInstallModal}
            className="absolute top-4 right-4 p-2 rounded-xl bg-black/70 border border-white/[0.08] text-gray-400 hover:text-white hover:border-[#00C805] transition-all cursor-pointer z-20"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Modal Header */}
          <div className="flex items-center gap-3.5 pr-8">
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-black shadow-[0_0_24px_rgba(0,200,5,0.4)] overflow-hidden">
              <img
                src="/quantum-hood-logo.png"
                alt="Quantum Hood"
                className="h-full w-full object-cover"
              />
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#00C805]/12 border border-[#00C805]/35 text-[#CCFF00] text-[9px] font-mono font-bold uppercase tracking-wider mb-0.5">
                <ShieldCheck className="h-3 w-3 text-[#00C805]" />
                <span>ROBINHOOD CHAIN · CHAIN ID {ROBINHOOD_CHAIN_ID}</span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-black uppercase text-white tracking-wide">
                Connect <span className="gradient-text-base">Quantum Hood</span>
              </h2>
            </div>
          </div>

          {/* Error Alert Box */}
          {displayedError && (
            <div className="p-3.5 rounded-xl bg-[#FF5000]/10 border border-[#FF5000]/35 text-[#FF8855] font-mono text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#FF5000]" />
              <div className="flex-1 text-[11px] leading-relaxed">
                <span className="font-bold block text-[#FF6B2B]">Connection Note:</span>
                <span>{displayedError}</span>
              </div>
            </div>
          )}

          {/* Detected In-Browser Extension Banner */}
          {activeDetectedWallet && selectedFilter !== 'direct' && (
            <div className="p-3.5 rounded-xl bg-[#00C805]/12 border border-[#00C805]/45 flex items-center justify-between gap-3 shadow-[0_0_20px_rgba(0,200,5,0.16)]">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-black border border-[#00C805]/50 p-1.5 shrink-0 flex items-center justify-center">
                  <img
                    src={activeDetectedWallet.icon}
                    alt={activeDetectedWallet.name}
                    className="w-full h-full object-contain rounded"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-xs font-bold text-white truncate">
                      {activeDetectedWallet.name}
                    </span>
                    <span className="px-1.5 py-0.5 rounded text-[8px] font-mono font-black bg-[#CCFF00] text-black">
                      DETECTED
                    </span>
                  </div>
                  <span className="text-[10px] text-[#C9D6C9] font-mono block truncate">
                    Auto-configures Robinhood Chain (4663)
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  handleWalletConnect(
                    activeDetectedWallet.id as SupportedRobinhoodWalletId
                  )
                }
                disabled={isConnecting}
                className="btn-rh-primary !py-2 !px-3.5 text-xs font-mono font-bold cursor-pointer shrink-0"
              >
                {connectingWalletId === activeDetectedWallet.id ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-black" />
                ) : (
                  <span>Connect Now</span>
                )}
              </button>
            </div>
          )}

          {/* Wallets Container */}
          <div className="space-y-3 flex-1 overflow-hidden flex flex-col">
            {/* Filter Tabs Bar */}
            <div className="space-y-2 shrink-0">
              <div className="flex gap-1.5 overflow-x-auto pb-1 text-[10px] font-mono no-scrollbar">
                {(
                  [
                    { id: 'all', label: 'All EVM Wallets' },
                    { id: 'direct', label: '⚡ Direct 0x Session' },
                    { id: 'extension', label: 'Extensions' },
                    { id: 'mobile', label: 'Mobile' },
                    { id: 'hardware', label: 'Hardware' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setSelectedFilter(tab.id);
                      setLocalError(null);
                    }}
                    className={`px-2.5 py-1.5 rounded-lg border transition-all shrink-0 cursor-pointer ${
                      selectedFilter === tab.id
                        ? 'bg-[#00C805]/20 border-[#00C805] text-[#CCFF00] font-bold shadow-[0_0_12px_rgba(0,200,5,0.2)]'
                        : 'bg-[#121812] border-white/[0.08] text-gray-400 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {selectedFilter !== 'direct' && (
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search wallet (Robinhood, MetaMask, OKX, Rabby, Coinbase...)"
                    className="w-full pl-9 pr-3 py-2 bg-[#050705] border border-white/[0.08] rounded-xl text-xs font-mono text-white placeholder-gray-500 focus:outline-none focus:border-[#CCFF00]"
                  />
                </div>
              )}
            </div>

            {/* View 1: Direct 0x Session Mode */}
            {selectedFilter === 'direct' ? (
              <div className="p-4 rounded-2xl bg-[#050705] border border-white/[0.08] space-y-4 font-mono text-xs overflow-y-auto">
                <div className="space-y-1">
                  <span className="font-bold text-white text-sm flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-[#00C805]" />
                    Instant Robinhood Chain 0x Session
                  </span>
                  <p className="text-[11px] text-gray-400 leading-relaxed">
                    Enter any EVM <strong className="text-[#CCFF00]">0x</strong> wallet address to preview portfolio indexing and test QRC-20 calldata execution instantly without an extension.
                  </p>
                </div>

                <form onSubmit={handleDirectConnect} className="space-y-3">
                  <div>
                    <label className="text-[10px] text-gray-400 uppercase tracking-wider block mb-1">
                      Robinhood Chain EVM Address:
                    </label>
                    <input
                      type="text"
                      value={customAddress}
                      onChange={(e) => setCustomAddress(e.target.value)}
                      placeholder="0x4663A9F2E8C14B0D72F19E6A38C4D5B20E91A842"
                      className="w-full px-3.5 py-2.5 bg-[#121812] border border-white/[0.08] rounded-xl text-white font-mono text-xs focus:outline-none focus:border-[#CCFF00]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-rh-primary w-full py-2.5 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Connect 0x Session</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>

                <div className="pt-2 border-t border-white/[0.08] space-y-2">
                  <span className="text-[10px] text-gray-500 block uppercase">
                    Quick Quantum Profiles:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: '0x4663...A842 (Genesis)', addr: '0x4663A9F2E8C14B0D72F19E6A38C4D5B20E91A842' },
                      { label: '0x9F1C...77B0 (Trader)', addr: '0x9F1C44E8B2D391A7E56C88F012A93E41C7D277B0' },
                      { label: '0x00C8...0500 (Whale)', addr: '0x00C805E19A72F4B6C3D812094EA7B5F291C00500' },
                    ].map((prof) => (
                      <button
                        key={prof.addr}
                        type="button"
                        onClick={() => {
                          setCustomAddress(prof.addr);
                          connectSimulated(prof.addr);
                        }}
                        className="px-2.5 py-1.5 rounded-lg bg-[#121812] hover:bg-[#1B241B] border border-white/[0.08] hover:border-[#00C805]/50 text-gray-300 hover:text-[#CCFF00] text-[10px] cursor-pointer transition-colors"
                      >
                        {prof.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* View 2: Wallets List */
              <div className="space-y-2 overflow-y-auto pr-1 flex-1 no-scrollbar">
                {filteredWallets.map((wallet) => {
                  const isInstalled = installedWallets.includes(wallet.id);
                  const isThisConnecting = connectingWalletId === wallet.id;

                  return (
                    <div
                      key={wallet.id}
                      className="p-3 rounded-2xl bg-[#050705] border border-white/[0.08] hover:border-[#00C805]/60 transition-all flex items-center justify-between gap-3 group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative w-10 h-10 rounded-xl bg-[#121812] border border-white/[0.08] p-1.5 shrink-0 flex items-center justify-center group-hover:border-[#00C805]/50 transition-colors">
                          <img
                            src={wallet.icon}
                            alt={wallet.name}
                            className="w-full h-full object-contain rounded-lg"
                          />
                          {isInstalled && (
                            <div className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#CCFF00] text-black flex items-center justify-center text-[8px] font-black shadow-sm">
                              ✓
                            </div>
                          )}
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-xs text-white group-hover:text-[#CCFF00] transition-colors truncate">
                              {wallet.name}
                            </span>
                            {wallet.badge && (
                              <span
                                className={`px-1.5 py-0.5 rounded text-[8px] font-mono font-bold shrink-0 ${
                                  wallet.id === 'robinhood'
                                    ? 'bg-[#00C805]/20 text-[#CCFF00] border border-[#00C805]/50'
                                    : 'bg-[#00C805]/12 text-[#00C805] border border-[#00C805]/30'
                                }`}
                              >
                                {wallet.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-gray-400 font-mono truncate mt-0.5">
                            {wallet.tagline}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => handleWalletConnect(wallet.id)}
                          disabled={isConnecting}
                          className="btn-rh-primary !py-1.5 !px-3 text-[11px] font-mono font-bold cursor-pointer"
                        >
                          {isThisConnecting ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-black" />
                          ) : (
                            <span>Connect</span>
                          )}
                        </button>

                        <a
                          href={wallet.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-[#121812] border border-white/[0.08] text-gray-400 hover:text-white hover:border-[#00C805]/50 transition-colors"
                          title={`Visit ${wallet.name} official site`}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Modal Footer Info */}
          <div className="pt-2.5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-gray-400 shrink-0">
            <button
              type="button"
              onClick={handleAddNetwork}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#00C805]/10 border border-[#00C805]/30 text-[#00C805] hover:bg-[#00C805]/20 transition-colors cursor-pointer font-bold"
            >
              {networkAdded ? (
                <>
                  <Check className="w-3 h-3 text-[#CCFF00]" />
                  <span className="text-[#CCFF00]">Robinhood Chain Added</span>
                </>
              ) : (
                <>
                  <PlusCircle className="w-3 h-3" />
                  <span>Add Robinhood Chain (4663)</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedFilter('direct');
                setLocalError(null);
              }}
              className="text-[#CCFF00] hover:underline cursor-pointer flex items-center gap-1 font-bold"
            >
              <Zap className="w-3 h-3 text-[#00C805]" />
              <span>Instant 0x Session</span>
              <Sparkles className="w-2.5 h-2.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
