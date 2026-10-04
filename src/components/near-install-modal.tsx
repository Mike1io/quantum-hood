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
  Flame 
} from 'lucide-react';
import { useNearWallet, NEAR_WALLETS_REGISTRY, SupportedNearWalletId } from './near-wallet-context';

export function NearInstallModal() {
  const { 
    isInstallModalOpen, 
    closeInstallModal, 
    connect, 
    isConnecting, 
    installedWallets,
  } = useNearWallet();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'extension' | 'mobile' | 'web' | 'hardware'>('all');

  if (!isInstallModalOpen) return null;

  const filteredWallets = NEAR_WALLETS_REGISTRY.filter((w) => {
    const matchesSearch = 
      w.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      w.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedFilter === 'all') return matchesSearch;
    return matchesSearch && w.type === selectedFilter;
  });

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
          className="relative w-full max-w-xl cyber-bento-highlight p-5 sm:p-7 space-y-5 z-10 border border-[#00EC97]/40 shadow-[0_25px_90px_rgba(0,0,0,0.95),0_0_50px_rgba(0,236,151,0.2)] bg-[#0d1117] rounded-[22px] max-h-[90vh] flex flex-col"
        >
          {/* Close button */}
          <button
            onClick={closeInstallModal}
            className="absolute top-4 right-4 p-2 rounded-xl bg-black/60 border border-[#00EC97]/30 text-gray-400 hover:text-white hover:border-[#00EC97] transition-all cursor-pointer z-20"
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

          {/* Wallets Container */}
          <div className="space-y-3.5 flex-1 overflow-hidden flex flex-col">
            
            {/* Search & Filter Bar */}
            <div className="space-y-2 shrink-0">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search wallet (OKX, Meteor, MyNearWallet, HERE...)"
                  className="w-full pl-9 pr-3 py-2 bg-[#06080A] border border-[#1c2738] rounded-xl text-xs font-mono text-white placeholder-gray-500 focus:outline-none focus:border-[#00EC97]"
                />
              </div>

              <div className="flex gap-1.5 overflow-x-auto pb-1 text-[10px] font-mono no-scrollbar">
                {[
                  { id: 'all', label: 'All Wallets' },
                  { id: 'extension', label: 'Extensions' },
                  { id: 'web', label: 'Web' },
                  { id: 'mobile', label: 'Mobile' },
                  { id: 'hardware', label: 'Hardware' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedFilter(tab.id as any)}
                    className={`px-2.5 py-1 rounded-lg border transition-all shrink-0 cursor-pointer ${
                      selectedFilter === tab.id
                        ? 'bg-[#00EC97]/20 border-[#00EC97] text-[#00EC97] font-bold shadow-[0_0_10px_rgba(0,236,151,0.2)]'
                        : 'bg-[#111722] border-[#1c2738] text-gray-400 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Wallets List (Scrollable) */}
            <div className="space-y-2.5 overflow-y-auto pr-1 flex-1 no-scrollbar">
              {filteredWallets.map((wallet) => {
                const isInstalled = installedWallets.includes(wallet.id);

                return (
                  <div
                    key={wallet.id}
                    className="p-3.5 rounded-2xl bg-[#06080A] border border-[#1c2738] hover:border-[#00EC97]/50 transition-all flex items-center justify-between gap-3 group"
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
                        onClick={() => connect(wallet.id)}
                        disabled={isConnecting}
                        className="btn-sol-primary !py-1.5 !px-3 text-[11px] font-mono font-bold cursor-pointer"
                      >
                        {isInstalled ? 'Connect' : 'Launch'}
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
          </div>

          {/* Modal Footer Info */}
          <div className="pt-3 border-t border-[#1c2738] flex items-center justify-between text-[10px] font-mono text-gray-400 shrink-0">
            <span className="text-[11px] text-gray-300 font-medium">Non-Custodial · Direct NEAR Protocol Mainnet</span>
            <a
              href="https://near.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00EC97] hover:underline flex items-center gap-1"
            >
              <span>near.org</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export const NoirInstallModal = NearInstallModal;
