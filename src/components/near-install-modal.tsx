'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  ExternalLink, 
  ShieldCheck, 
  Download, 
  Search, 
  Check, 
  Zap, 
  Flame,
  AlertCircle,
  Loader2,
  UserCheck,
  ArrowRight,
  Sparkles,
  Wallet
} from 'lucide-react';
import { useNearWallet, NEAR_WALLETS_REGISTRY, SupportedNearWalletId } from './near-wallet-context';

export function NearInstallModal() {
  const { 
    isInstallModalOpen, 
    closeInstallModal, 
    connect, 
    connectSimulated,
    isConnecting, 
    installedWallets,
    error,
  } = useNearWallet();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'direct' | 'extension' | 'web' | 'mobile' | 'hardware'>('all');
  const [connectingWalletId, setConnectingWalletId] = useState<string | null>(null);
  const [customAccountId, setCustomAccountId] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  if (!isInstallModalOpen) return null;

  const handleWalletConnect = async (walletId: SupportedNearWalletId) => {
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
    const cleanId = customAccountId.trim().toLowerCase();
    if (!cleanId) {
      setLocalError('Please enter a valid NEAR Account ID (e.g. alice.near or a 64-char address).');
      return;
    }
    setLocalError(null);
    connectSimulated(cleanId);
  };

  const filteredWallets = NEAR_WALLETS_REGISTRY.filter((w) => {
    const matchesSearch = 
      w.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      w.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedFilter === 'all') return matchesSearch;
    if (selectedFilter === 'direct') return false;
    return matchesSearch && w.type === selectedFilter;
  });

  const activeDetectedWallet = installedWallets.length > 0 
    ? NEAR_WALLETS_REGISTRY.find(w => w.id === installedWallets[0]) || { id: installedWallets[0], name: 'Detected Extension', icon: '/okx-logo.svg' }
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
          className="relative w-full max-w-xl cyber-bento-highlight p-5 sm:p-7 space-y-4 z-10 border border-[#00EC97]/40 shadow-[0_25px_90px_rgba(0,0,0,0.95),0_0_50px_rgba(0,236,151,0.2)] bg-[#0d1117] rounded-[22px] max-h-[90vh] flex flex-col"
        >
          {/* Close button */}
          <button
            onClick={closeInstallModal}
            className="absolute top-4 right-4 p-2 rounded-xl bg-black/60 border border-[#1c2738] text-gray-400 hover:text-white hover:border-[#00EC97] transition-all cursor-pointer z-20"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Modal Header */}
          <div className="flex items-center gap-3.5 pr-8">
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-black border border-[#00EC97]/50 shadow-[0_0_20px_rgba(0,236,151,0.35)] overflow-hidden p-1">
              <img src="/near-inscriptions-logo.png" alt="Near Inscriptions" className="h-full w-full object-cover rounded-xl" />
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#00EC97]/10 border border-[#00EC97]/30 text-[#00EC97] text-[9px] font-mono font-bold uppercase tracking-wider mb-0.5">
                <ShieldCheck className="h-3 w-3" />
                <span>NEAR PROTOCOL WALLET SELECTOR</span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-black uppercase text-white tracking-wide">
                Connect <span className="gradient-text-base">NEAR Wallet</span>
              </h2>
            </div>
          </div>

          {/* Error Alert Box */}
          {displayedError && (
            <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 font-mono text-xs flex items-start gap-2.5 animate-shake">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <div className="flex-1 text-[11px] leading-relaxed">
                <span className="font-bold block text-red-300">Connection Note:</span>
                <span>{displayedError}</span>
              </div>
            </div>
          )}

          {/* Detected In-Browser Extension Banner */}
          {activeDetectedWallet && selectedFilter !== 'direct' && (
            <div className="p-3.5 rounded-xl bg-[#00EC97]/10 border border-[#00EC97]/40 flex items-center justify-between gap-3 shadow-[0_0_20px_rgba(0,236,151,0.15)]">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-black border border-[#00EC97]/50 p-1 shrink-0 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-[#00EC97]" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-xs font-bold text-white truncate">
                      {activeDetectedWallet.name}
                    </span>
                    <span className="px-1.5 py-0.2 rounded text-[8px] font-mono font-bold bg-[#00EC97] text-black">
                      DETECTED
                    </span>
                  </div>
                  <span className="text-[10px] text-gray-300 font-mono block truncate">
                    Ready to connect directly
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleWalletConnect(activeDetectedWallet.id as SupportedNearWalletId)}
                disabled={isConnecting}
                className="btn-near-primary !py-1.5 !px-3 text-xs font-mono font-bold cursor-pointer shrink-0"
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
                {[
                  { id: 'all', label: 'All Wallets' },
                  { id: 'direct', label: '⚡ Direct Account (No Extension)' },
                  { id: 'extension', label: 'Extensions' },
                  { id: 'web', label: 'Web Wallets' },
                  { id: 'mobile', label: 'Mobile' },
                  { id: 'hardware', label: 'Hardware' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setSelectedFilter(tab.id as any);
                      setLocalError(null);
                    }}
                    className={`px-2.5 py-1.5 rounded-lg border transition-all shrink-0 cursor-pointer ${
                      selectedFilter === tab.id
                        ? 'bg-[#00EC97]/20 border-[#00EC97] text-[#00EC97] font-bold shadow-[0_0_10px_rgba(0,236,151,0.2)]'
                        : 'bg-[#111722] border-[#1c2738] text-gray-400 hover:text-white'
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
                    placeholder="Search wallet (OKX, Meteor, MyNearWallet, HERE, Sender...)"
                    className="w-full pl-9 pr-3 py-2 bg-[#06080A] border border-[#1c2738] rounded-xl text-xs font-mono text-white placeholder-gray-500 focus:outline-none focus:border-[#00EC97]"
                  />
                </div>
              )}
            </div>

            {/* View 1: Direct Account Mode */}
            {selectedFilter === 'direct' ? (
              <div className="p-4 rounded-2xl bg-[#06080A] border border-[#1c2738] space-y-4 font-mono text-xs overflow-y-auto">
                <div className="space-y-1">
                  <span className="font-bold text-white text-sm flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-[#00EC97]" />
                    Instant NEAR Account Login
                  </span>
                  <p className="text-[11px] text-gray-400 leading-relaxed">
                    Connect instantly with any NEAR mainnet account (e.g. <strong className="text-gray-200">alice.near</strong> or a 64-char address) without needing a browser extension.
                  </p>
                </div>

                <form onSubmit={handleDirectConnect} className="space-y-3">
                  <div>
                    <label className="text-[10px] text-gray-400 uppercase tracking-wider block mb-1">
                      NEAR Account ID:
                    </label>
                    <input
                      type="text"
                      value={customAccountId}
                      onChange={(e) => setCustomAccountId(e.target.value)}
                      placeholder="e.g. alice.near or a73fc13..."
                      className="w-full px-3.5 py-2.5 bg-[#111722] border border-[#1c2738] rounded-xl text-white font-mono text-xs focus:outline-none focus:border-[#00EC97]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-near-primary w-full py-2.5 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Connect Account</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>

                <div className="pt-2 border-t border-[#1c2738] space-y-2">
                  <span className="text-[10px] text-gray-500 block uppercase">Quick Demo Profiles:</span>
                  <div className="flex flex-wrap gap-2">
                    {['alice.near', 'bob.near', 'nera.near'].map((name) => (
                      <button
                        key={name}
                        type="button"
                        onClick={() => {
                          setCustomAccountId(name);
                          connectSimulated(name);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-[#111722] hover:bg-[#182232] border border-[#1c2738] text-gray-300 hover:text-[#00EC97] text-[10px] cursor-pointer"
                      >
                        {name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* View 2: Wallets List (Scrollable) */
              <div className="space-y-2 overflow-y-auto pr-1 flex-1 no-scrollbar">
                {filteredWallets.map((wallet) => {
                  const isInstalled = installedWallets.includes(wallet.id);
                  const isThisConnecting = connectingWalletId === wallet.id;

                  return (
                    <div
                      key={wallet.id}
                      className="p-3 rounded-2xl bg-[#06080A] border border-[#1c2738] hover:border-[#00EC97]/50 transition-all flex items-center justify-between gap-3 group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative w-10 h-10 rounded-xl bg-[#111722] border border-[#1c2738] p-1.5 shrink-0 flex items-center justify-center group-hover:border-[#00EC97]/40 transition-colors">
                          <img
                            src={wallet.icon}
                            alt={wallet.name}
                            className="w-full h-full object-contain rounded-lg"
                          />
                          {isInstalled && (
                            <div className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#00EC97] text-black flex items-center justify-center text-[8px] font-bold shadow-sm">
                              ✓
                            </div>
                          )}
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-xs text-white group-hover:text-[#00EC97] transition-colors truncate">
                              {wallet.name}
                            </span>
                            {wallet.badge && (
                              <span className="px-1.5 py-0.2 rounded text-[8px] font-mono font-bold bg-[#00EC97]/15 text-[#00EC97] border border-[#00EC97]/30 shrink-0">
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
                          className="btn-near-primary !py-1.5 !px-3 text-[11px] font-mono font-bold cursor-pointer"
                        >
                          {isThisConnecting ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-black" />
                          ) : (
                            <span>{isInstalled ? 'Connect' : wallet.type === 'web' ? 'Launch' : 'Connect'}</span>
                          )}
                        </button>

                        <a
                          href={wallet.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-[#111722] border border-[#1c2738] text-gray-400 hover:text-white hover:border-[#00EC97]/50 transition-colors"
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
          <div className="pt-2.5 border-t border-[#1c2738] flex items-center justify-between text-[10px] font-mono text-gray-400 shrink-0">
            <span className="text-[11px] text-gray-300 font-medium">Non-Custodial · Direct NEAR Mainnet</span>
            <button
              type="button"
              onClick={() => {
                setSelectedFilter('direct');
                setLocalError(null);
              }}
              className="text-[#00EC97] hover:underline cursor-pointer flex items-center gap-1"
            >
              <span>Instant Login</span>
              <Sparkles className="w-2.5 h-2.5" />
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export const NoirInstallModal = NearInstallModal;
