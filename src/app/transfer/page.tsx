'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useInscriptions } from '@/components/inscriptions-context';
import { useLanguage } from '@/components/language-context';
import { useNearWallet } from '@/components/near-wallet-context';
import { useSearchParams } from 'next/navigation';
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
  const { isConnected, address, connect, sendInscriptionTx } = useNearWallet();
  const explorerUrl = 'https://nearblocks.io';
  const { getBalances, transferToken } = useInscriptions();
  const searchParams = useSearchParams();
  const { t } = useLanguage();

  const [selectedTick, setSelectedTick] = useState('NERA');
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

  // JSON Inscription Payload in NRC-20 standard
  const rawPayload = `data:,{"p":"nrc-20","op":"transfer","tick":"${cleanTick || 'NERA'}","amt":"${amount || '0'}"}`;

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

    const cleanRecipient = recipient.trim().toLowerCase();
    if (!cleanRecipient) {
      setErrorMessage('Please enter a valid NEAR recipient account ID (e.g. alice.near).');
      return;
    }

    if (cleanRecipient.length < 2) {
      setErrorMessage('Please enter a valid NEAR account ID.');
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
      transferToken(cleanTick, amount, address || 'alice.near', cleanRecipient, tx);
      setTxHash(tx);
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#FF007A', '#00EC97', '#00FFA3', '#00E5FF'],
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
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#00EC97]/[0.08] rounded-full blur-[170px] pointer-events-none" />

      {/* Header Banner */}
      <div className="text-center space-y-3 mb-10">
        <div className="hud-pill">
          <Send className="h-3.5 w-3.5 text-[#00EC97]" />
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
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#00EC97] via-[#00FFA3] to-[#00E5FF]" />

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
                          ? 'border-[#00EC97] bg-[#00EC97]/20 text-white font-bold'
                          : 'border-[#1c2738] bg-[#06080A] text-gray-400 hover:text-white hover:border-[#00EC97]/40'
                      }`}
                    >
                      <Coins className="w-3.5 h-3.5 text-[#00EC97]" />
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
                  className="w-full bg-[#06080A] border border-[#1c2738] rounded-xl px-4 py-3 text-white font-mono uppercase font-bold text-sm focus:outline-none focus:border-[#00EC97]"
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
                className="w-full bg-[#06080A] border border-[#1c2738] rounded-xl px-4 py-3 text-white font-mono text-xs focus:outline-none focus:border-[#00EC97]"
              />
            </div>

            {/* Transfer Amount */}
            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="block font-bold uppercase tracking-wider text-[#f3f7fa]">
                  {t('transfer_amount_label')}
                </label>
                {cleanTick && (
                  <span className="text-gray-400">
                    {t('transfer_available')}{' '}
                    <strong className="text-[#00FFA3] cursor-pointer hover:underline" onClick={() => setAmount(userBalance.toString())}>
                      {userBalance.toString()} ${cleanTick}
                    </strong>
                  </span>
                )}
              </div>
              <input
                type="number"
                required
                placeholder="1000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-[#06080A] border border-[#1c2738] rounded-xl px-4 py-3 text-white font-mono text-base focus:outline-none focus:border-[#00EC97]"
              />
            </div>

            {/* Gas and Fee Breakdown */}
            <div className="p-4 rounded-xl bg-[#06080A] border border-[#1c2738] space-y-2 text-[#6e84a3]">
              <div className="flex justify-between">
                <span>{t('transfer_value_transferred')}</span>
                <span className="text-white font-bold">{amount || '0'} ${cleanTick}</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span>{t('transfer_estimated_gas')}</span>
                <span className="text-[#00EC97]">&lt; 0.00005 NEAR</span>
              </div>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 font-mono text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Submit CTA */}
            {!isConnected ? (
              <button
                type="button"
                onClick={() => connect()}
                className="btn-near-primary w-full py-4 text-xs font-mono font-bold tracking-wider uppercase cursor-pointer"
              >
                {t('transfer_btn_connect')}
              </button>
            ) : (
              <button
                type="submit"
                disabled={isTransferring}
                className="btn-near-primary w-full py-4 text-xs font-mono font-bold tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isTransferring ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-black" />
                    <span>{t('transfer_broadcasting')}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-black" />
                    <span>{t('transfer_btn_submit')}</span>
                  </>
                )}
              </button>
            )}
          </form>

          {/* Success Banner */}
          {txHash && (
            <div className="p-5 rounded-xl bg-[#00EC97]/10 border border-[#00EC97]/40 space-y-3 font-mono text-xs">
              <div className="flex items-center gap-2 text-[#00FFA3] font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>{t('transfer_success')}</span>
              </div>
              <p className="text-gray-300 text-xs">
                {t('transfer_success_desc')}
              </p>
              <div className="p-3 rounded-lg bg-[#06080A] border border-[#1c2738] text-white flex items-center justify-between gap-2">
                <span className="truncate">Tx: {txHash}</span>
                <a
                  href={`${explorerUrl}/txns/${txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1 rounded bg-[#111722] hover:bg-[#1c2738] text-gray-300 hover:text-[#00FFA3] transition-colors shrink-0"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

        </div>

        {/* Live Payload Preview */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#111722] border border-[#1c2738] rounded-[18px] p-6 shadow-2xl space-y-4 font-mono">
            <div className="flex items-center justify-between border-b border-[#1c2738] pb-3">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#00EC97]" />
                <span className="text-xs font-bold text-[#f3f7fa]">TRANSFER CALLDATA</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#00EC97]/15 text-[#00EC97]">
                NRC-20 SPEC
              </span>
            </div>

            <div className="relative group">
              <pre className="p-4 rounded-xl bg-[#06080A] border border-[#1c2738] text-xs text-[#00FFA3] overflow-x-auto whitespace-pre-wrap">
                {rawPayload}
              </pre>
              <button
                type="button"
                onClick={handleCopy}
                className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-[#111722] border border-[#1c2738] hover:border-[#00EC97] text-gray-400 hover:text-white transition-all cursor-pointer"
                title="Copy calldata"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#00EC97]" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="space-y-2 pt-2 text-xs text-[#6e84a3]">
              <div className="flex justify-between">
                <span>Protocol:</span>
                <span className="text-white font-bold">NRC-20 Calldata</span>
              </div>
              <div className="flex justify-between">
                <span>Network:</span>
                <span className="text-[#00EC97] font-bold">NEAR Protocol Mainnet</span>
              </div>
              <div className="flex justify-between">
                <span>Execution:</span>
                <span className="text-[#00FFA3] font-bold">Atomic L1 Direct Send</span>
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
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-mono text-sm text-[#00EC97]">Loading Transfer Terminal...</div>}>
      <TransferPageContent />
    </Suspense>
  );
}
