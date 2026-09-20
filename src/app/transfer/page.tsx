'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { isAddress } from 'viem';
import { useInscriptions } from '@/components/inscriptions-context';
import { useLanguage } from '@/components/language-context';
import { useNoirWallet, ZCASH_MINT_TREASURY } from '@/components/noir-wallet-context';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { 
  Send, 
  Wallet, 
  Terminal, 
  AlertCircle, 
  CheckCircle2, 
  Loader2, 
  Coins,
  ShieldCheck,
  ExternalLink
} from 'lucide-react';

function TransferPageContent() {
  const { isConnected, address, connect, sendInscriptionTx } = useNoirWallet();
  const explorerUrl = 'https://blockchair.com/zcash';
  const { getBalances, transferToken } = useInscriptions();
  const searchParams = useSearchParams();
  const { t } = useLanguage();

  const [selectedTick, setSelectedTick] = useState('ZEC');
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [isTransferring, setIsTransferring] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const balances = address ? getBalances(address) : {};
  const ticksOwned = Object.keys(balances);

  // Auto-populate from URL query param
  useEffect(() => {
    const urlTick = searchParams.get('tick');
    if (urlTick) {
      setSelectedTick(urlTick.toUpperCase());
    } else if (ticksOwned.length > 0 && !selectedTick) {
      setSelectedTick(ticksOwned[0]);
    }
  }, [searchParams, ticksOwned, selectedTick]);

  const cleanTick = selectedTick.toUpperCase().trim().slice(0, 15);
  const userBalance = cleanTick ? BigInt(balances[cleanTick] || '0') : 0n;

  // JSON Inscription Payload in ZEC-20 standard
  const rawPayload = `data:,{"p":"zec-20","op":"transfer","tick":"${cleanTick || 'ZEC'}","amt":"${amount || '0'}"}`;

  const handleTransfer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isConnected) {
      connect();
      return;
    }

    if (!recipient || recipient.trim().length < 6) {
      setErrorMessage('Please enter a valid Zcash / destination address.');
      return;
    }

    if (!cleanTick) {
      setErrorMessage('Please select a token ticker to transfer.');
      return;
    }

    const transferAmt = BigInt(amount || '0');
    if (transferAmt <= 0n) {
      setErrorMessage('Please enter a valid transfer amount greater than 0.');
      return;
    }

    if (transferAmt > userBalance && userBalance > 0n) {
      setErrorMessage(`Insufficient confirmed balance. You hold ${userBalance.toString()} ${cleanTick}.`);
      return;
    }

    setIsTransferring(true);
    setErrorMessage(null);
    setTxHash(null);

    try {
      const tx = await sendInscriptionTx(rawPayload, recipient);

      setTxHash(tx);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FFD15C', '#F4B728', '#00E599', '#ffffff']
      });

      transferToken(cleanTick, amount, address || ZCASH_MINT_TREASURY, recipient, tx);
    } catch (err: unknown) {
      console.error('Transfer error:', err);
      const errMsg = err instanceof Error ? err.message : 'Transaction failed';
      setErrorMessage(errMsg || 'Transaction failed or was rejected in Noir Wallet.');
    } finally {
      setIsTransferring(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 space-y-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-[#F4B728]/20 pb-6">
        <div>
          <div className="hud-pill mb-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F4B728] animate-ping" />
            {t('transfer_badge')}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-wider text-white">
            {t('transfer_title_1')} <span className="gradient-text-base">{t('transfer_title_2')}</span>
          </h1>
          <p className="text-gray-400 text-xs font-mono mt-1">{t('transfer_subtitle')}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Form column */}
        <div className="lg:col-span-7 space-y-6">
          <form onSubmit={handleTransfer} className="cyber-bento p-6 sm:p-8 border border-[#F4B728]/30 space-y-6 relative">
            <div className="hud-corner-tl" />
            <div className="hud-corner-tr" />
            <div className="hud-corner-bl" />
            <div className="hud-corner-br" />

            {/* Asset selector */}
            <div className="space-y-3">
              <label className="block text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Coins className="h-3.5 w-3.5 text-[#F4B728]" />
                {t('transfer_select_asset')}
              </label>

              {ticksOwned.length === 0 ? (
                <div className="p-4 rounded-2xl bg-black/60 border border-[#F4B728]/20 text-xs font-mono text-gray-400">
                  {t('transfer_no_tokens')}
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {ticksOwned.map((tick) => (
                    <button
                      key={tick}
                      type="button"
                      onClick={() => setSelectedTick(tick)}
                      className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase transition-all flex items-center gap-2 border ${
                        selectedTick === tick 
                          ? 'bg-[#F4B728] text-black border-[#F4B728] font-black shadow-[0_0_15px_rgba(244,183,40,0.4)]'
                          : 'bg-black/60 border-[#F4B728]/25 text-gray-300 hover:text-white'
                      }`}
                    >
                      <span>{tick}</span>
                      <span className="text-[10px] opacity-75">({balances[tick]})</span>
                    </button>
                  ))}
                </div>
              )}

              <input
                type="text"
                placeholder={t('transfer_custom_ticker')}
                value={selectedTick}
                onChange={(e) => setSelectedTick(e.target.value.toUpperCase())}
                className="input-cyber w-full p-3.5 font-mono text-sm uppercase font-bold"
              />
            </div>

            {/* Recipient Address */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono font-bold">
                <label className="text-white uppercase tracking-wider">{t('transfer_recipient_label')}</label>
              </div>
              <input
                type="text"
                placeholder={t('transfer_recipient_placeholder')}
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="input-cyber w-full p-3.5 font-mono text-xs"
              />
            </div>

            {/* Amount */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono font-bold">
                <label className="text-white uppercase tracking-wider">{t('transfer_amount_label')}</label>
                <span className="text-gray-400">
                  {t('transfer_available')} <strong className="text-[#F4B728]">{userBalance.toString()} {cleanTick}</strong>
                </span>
              </div>
              <div className="relative">
                <input
                  type="number"
                  placeholder="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="input-cyber w-full p-3.5 font-mono text-sm font-bold"
                />
                {userBalance > 0n && (
                  <button
                    type="button"
                    onClick={() => setAmount(userBalance.toString())}
                    className="absolute right-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-[#F4B728]/20 text-[#F4B728] border border-[#F4B728]/40 text-[10px] font-mono font-bold uppercase hover:bg-[#F4B728] hover:text-black transition-all"
                  >
                    MAX
                  </button>
                )}
              </div>
            </div>

            {/* Metrics */}
            <div className="p-4 rounded-2xl bg-black/60 border border-[#F4B728]/20 space-y-2 font-mono text-xs">
              <div className="flex justify-between items-center text-gray-400">
                <span>{t('transfer_value_transferred')}</span>
                <span className="text-white font-bold">0.000000 ZEC</span>
              </div>
              <div className="flex justify-between items-center text-gray-400">
                <span>{t('transfer_estimated_gas')}</span>
                <span className="text-[#F4B728] font-bold">~0.00001 ZEC</span>
              </div>
            </div>

            {/* Action Button */}
            {!isConnected ? (
              <button
                type="button"
                onClick={connect}
                className="btn-cyber-primary w-full py-4 text-xs font-display font-black tracking-widest uppercase flex items-center justify-center gap-2 text-black shadow-[0_0_25px_rgba(244,183,40,0.45)]"
              >
                <img src="/noir-logo.svg" alt="Noir" className="h-4 w-4" />
                <span>{t('transfer_btn_connect')}</span>
              </button>
            ) : (
              <button
                type="submit"
                disabled={isTransferring}
                className="btn-cyber-primary w-full py-4 text-xs font-display font-black tracking-widest uppercase flex items-center justify-center gap-2 text-black shadow-[0_0_25px_rgba(244,183,40,0.45)]"
              >
                {isTransferring ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-black" />
                    <span>{t('transfer_broadcasting')}</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 text-black" />
                    <span>{t('transfer_btn_submit')} ({cleanTick || 'ZEC'})</span>
                  </>
                )}
              </button>
            )}

            {/* Notifications */}
            <AnimatePresence>
              {errorMessage && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-2xl bg-red-500/10 border border-red-500/40 text-red-400 text-xs font-mono flex items-start gap-2"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </motion.div>
              )}

              {txHash && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4.5 rounded-2xl bg-[#00E599]/15 border border-[#00E599]/40 text-[#00E599] text-xs font-mono space-y-1"
                >
                  <div className="flex items-center gap-2 font-bold text-white">
                    <CheckCircle2 className="h-4 w-4 text-[#00E599]" />
                    <span>{t('transfer_success')}</span>
                  </div>
                  <div>Transferred {amount} {cleanTick} on Zcash.</div>
                  <a
                    href={`${explorerUrl}/tx/${txHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-[#F4B728] font-bold hover:underline pt-1 text-xs"
                  >
                    {t('transfer_view_explorer')}
                  </a>
                </motion.div>
              )}
            </AnimatePresence>

          </form>
        </div>

        {/* Right column: Calldata Preview */}
        <div className="lg:col-span-5 space-y-6">
          <div className="cyber-bento p-6 border border-[#F4B728]/30 space-y-4 relative">
            <div className="hud-corner-tl" />
            <div className="hud-corner-br" />

            <div className="flex items-center gap-2 border-b border-[#F4B728]/20 pb-3 font-mono text-xs font-bold text-[#F4B728] uppercase">
              <Terminal className="h-4 w-4 text-[#F4B728]" />
              <span>RAW ZEC-20 CALLDATA PAYLOAD</span>
            </div>
            
            <div className="p-4 rounded-2xl bg-black border border-[#F4B728]/25 font-mono text-xs text-[#F4B728] break-all leading-relaxed shadow-inner font-bold">
              {rawPayload}
            </div>

            <div className="text-[11px] font-mono text-gray-400">
              Gateway: <span className="text-[#00E599] font-bold">Noir Wallet (zkNoir)</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default function TransferPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center text-[#F4B728] font-mono text-xs font-bold">
        LOADING TRANSFER TERMINAL...
      </div>
    }>
      <TransferPageContent />
    </Suspense>
  );
}
