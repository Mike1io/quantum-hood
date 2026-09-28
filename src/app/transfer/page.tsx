'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useInscriptions } from '@/components/inscriptions-context';
import { useLanguage } from '@/components/language-context';
import { useSolanaWallet } from '@/components/noir-wallet-context';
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
  ExternalLink,
  Zap,
  Check,
  Copy
} from 'lucide-react';

function TransferPageContent() {
  const { isConnected, address, connect, sendInscriptionTx } = useSolanaWallet();
  const explorerUrl = 'https://solscan.io';
  const { getBalances, transferToken } = useInscriptions();
  const searchParams = useSearchParams();
  const { t } = useLanguage();

  const [selectedTick, setSelectedTick] = useState('FOMO');
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [isTransferring, setIsTransferring] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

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

  // JSON Inscription Payload in SPL-20 standard
  const rawPayload = `data:,{"p":"spl-20","op":"transfer","tick":"${cleanTick || 'FOMO'}","amt":"${amount || '0'}"}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(rawPayload);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTransfer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isConnected) {
      connect();
      return;
    }

    const cleanRecipient = recipient.trim();
    if (!cleanRecipient) {
      setErrorMessage('Please enter a valid Solana recipient address (Base58 public key).');
      return;
    }

    if (cleanRecipient.length < 32) {
      setErrorMessage('Please enter a valid Solana Base58 public key (32-44 characters).');
      return;
    }

    const amtBig = BigInt(amount || '0');
    if (amtBig <= 0n) {
      setErrorMessage('Please enter an amount greater than 0.');
      return;
    }

    if (userBalance > 0n && amtBig > userBalance) {
      setErrorMessage(`Insufficient inscribed ${cleanTick} balance. You hold ${userBalance.toString()} ${cleanTick}.`);
      return;
    }

    setIsTransferring(true);
    setErrorMessage(null);
    setTxHash(null);

    try {
      const tx = await sendInscriptionTx(rawPayload, cleanRecipient, '0');
      transferToken(cleanTick, amount, address || '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU', cleanRecipient, tx);
      setTxHash(tx);
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#FF007A', '#9945FF', '#14F195', '#00FFA3'],
      });
    } catch (err: unknown) {
      console.error(err);
      const msg = err instanceof Error ? err.message : 'Transfer transaction failed.';
      setErrorMessage(msg);
    } finally {
      setIsTransferring(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto z-10 flex flex-col items-center">
      
      {/* Background radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#9945FF]/[0.08] rounded-full blur-[170px] pointer-events-none" />

      {/* Header Banner */}
      <div className="text-center space-y-3 mb-10">
        <div className="hud-pill">
          <Send className="h-3.5 w-3.5 text-[#14F195]" />
          <span>{t('transfer_badge')}</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-wide text-[#f3f7fa]">
          {t('transfer_title_1')} <span className="gradient-text-base neon-text-glow">{t('transfer_title_2')}</span>
        </h1>
        <p className="text-[#b5c4d6] text-sm max-w-lg mx-auto font-mono">
          {t('transfer_subtitle')}
        </p>
      </div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Main Transfer Form */}
        <div className="lg:col-span-7 bg-[#111722] border border-[#1c2738] rounded-[18px] p-6 sm:p-8 shadow-2xl relative overflow-hidden space-y-6">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#9945FF] via-[#14F195] to-[#00FFA3]" />

          <form onSubmit={handleTransfer} className="space-y-5 font-mono text-xs">
            
            {/* Asset Selector */}
            <div className="space-y-2">
              <label className="block font-bold uppercase tracking-wider text-[#f3f7fa]">
                {t('transfer_select_asset')}
              </label>

              {ticksOwned.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {ticksOwned.map((tickName) => (
                    <button
                      key={tickName}
                      type="button"
                      onClick={() => setSelectedTick(tickName)}
                      className={`px-3.5 py-2 rounded-xl border flex items-center gap-2 cursor-pointer transition-all ${
                        selectedTick === tickName
                          ? 'border-[#14F195] bg-[#14F195]/20 text-white font-bold'
                          : 'border-[#1c2738] bg-[#06080A] text-gray-400 hover:text-white hover:border-[#14F195]/40'
                      }`}
                    >
                      <Coins className="w-3.5 h-3.5 text-[#14F195]" />
                      <span>${tickName}</span>
                      <span className="text-[10px] text-[#00FFA3]">({balances[tickName]})</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="p-3 rounded-xl bg-[#06080A] border border-[#1c2738] text-gray-400 text-[11px]">
                  {t('transfer_no_tokens')}
                </div>
              )}

              {/* Custom Ticker Input */}
              <div className="pt-2">
                <input
                  type="text"
                  placeholder={t('transfer_custom_ticker')}
                  value={selectedTick}
                  onChange={(e) => setSelectedTick(e.target.value.toUpperCase())}
                  className="w-full bg-[#06080A] border border-[#1c2738] rounded-xl px-4 py-3 text-white font-mono uppercase font-bold text-sm focus:outline-none focus:border-[#14F195]"
                />
              </div>
            </div>

            {/* Recipient Address */}
            <div className="space-y-2">
              <label className="block font-bold uppercase tracking-wider text-[#f3f7fa]">
                {t('transfer_recipient_label')}
              </label>
              <input
                type="text"
                required
                placeholder={t('transfer_recipient_placeholder')}
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="w-full bg-[#06080A] border border-[#1c2738] rounded-xl px-4 py-3 text-white font-mono text-xs focus:outline-none focus:border-[#14F195]"
              />
            </div>

            {/* Amount */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="font-bold uppercase tracking-wider text-[#f3f7fa]">
                  {t('transfer_amount_label')}
                </label>
                {userBalance > 0n && (
                  <button
                    type="button"
                    onClick={() => setAmount(userBalance.toString())}
                    className="text-[10px] text-[#14F195] hover:underline cursor-pointer"
                  >
                    {t('transfer_available')} {userBalance.toString()} (MAX)
                  </button>
                )}
              </div>
              <input
                type="number"
                required
                placeholder="1000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-[#06080A] border border-[#1c2738] rounded-xl px-4 py-3 text-white font-mono text-base focus:outline-none focus:border-[#14F195]"
              />
            </div>

            {/* Fee & Gas Info */}
            <div className="p-3.5 rounded-xl bg-[#06080A] border border-[#1c2738] space-y-1.5 text-[11px]">
              <div className="flex justify-between text-gray-400">
                <span>{t('transfer_value_transferred')}</span>
                <span className="text-[#00FFA3] font-bold">0 SOL</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>{t('transfer_estimated_gas')}</span>
                <span className="text-white">&lt; 0.000005 SOL</span>
              </div>
            </div>

            {/* Error message */}
            {errorMessage && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Submit button */}
            {!isConnected ? (
              <button
                type="button"
                onClick={() => connect()}
                className="btn-sol-primary w-full py-4 text-xs font-bold tracking-wider uppercase cursor-pointer"
              >
                {t('transfer_btn_connect')}
              </button>
            ) : (
              <button
                type="submit"
                disabled={isTransferring}
                className="btn-sol-primary w-full py-4 text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer"
              >
                {isTransferring ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-black" />
                    <span>{t('transfer_broadcasting')}</span>
                  </>
                ) : (
                  <span>{t('transfer_btn_submit')}</span>
                )}
              </button>
            )}
          </form>

          {/* Success Banner */}
          {txHash && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-xl bg-[#14F195]/10 border border-[#14F195]/30 space-y-3 font-mono text-xs"
            >
              <div className="flex items-center gap-2 text-[#00FFA3] font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>{t('transfer_success')}</span>
              </div>
              <p className="text-gray-300">
                {t('transfer_success_desc')}
              </p>
              <div className="text-gray-400 truncate">
                Signature: <span className="text-white">{txHash}</span>
              </div>
              <div className="pt-2 border-t border-[#14F195]/20">
                <a
                  href={`${explorerUrl}/tx/${txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#00FFA3] hover:underline flex items-center gap-1 font-bold"
                >
                  <span>{t('transfer_view_explorer')}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          )}

        </div>

        {/* Live Payload Preview */}
        <div className="lg:col-span-5 bg-[#06080a] border border-[#2a3b54] rounded-[18px] overflow-hidden shadow-2xl">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#2a3b54] bg-[#0d1117]">
            <span className="font-mono text-xs font-semibold text-[#b5c4d6] flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-[#14F195]" />
              <span>SPL-20 MEMO PAYLOAD</span>
            </span>
            <button
              onClick={handleCopy}
              className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-[#14F195] transition-colors cursor-pointer"
              title="Copy calldata"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#14F195]" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          <div className="p-5 font-mono text-xs space-y-4">
            <pre className="p-3.5 rounded-xl bg-[#0a0f16] border border-[#1c2738] text-[#00FFA3] overflow-x-auto whitespace-pre-wrap leading-relaxed">
              {rawPayload}
            </pre>

            <div className="space-y-2 pt-2 border-t border-[#1c2738] text-[11px]">
              <div className="flex justify-between">
                <span className="text-[#6e84a3]">Encoding:</span>
                <span className="text-[#14F195] font-bold">Standard UTF-8 Memo Calldata</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6e84a3]">Network:</span>
                <span className="text-white">Solana Mainnet-Beta</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6e84a3]">Custody Risk:</span>
                <span className="text-[#00FFA3] font-bold">0% (Zero Smart Contract)</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default function TransferPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-mono text-sm text-[#14F195]">Loading Transfer Terminal...</div>}>
      <TransferPageContent />
    </Suspense>
  );
}
