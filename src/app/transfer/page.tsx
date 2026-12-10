'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useInscriptions } from '@/components/inscriptions-context';
import { useLanguage } from '@/components/language-context';
import {
  useRobinhoodWallet,
  ROBINHOOD_EXPLORER_URL,
  ROBINHOOD_CHAIN_ID,
} from '@/components/robinhood-wallet-context';
import { useSearchParams } from 'next/navigation';
import confetti from 'canvas-confetti';
import {
  Send,
  Terminal,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Coins,
  ExternalLink,
  Check,
  Copy,
} from 'lucide-react';

function TransferPageContent() {
  const { isConnected, address, openInstallModal, sendInscriptionTx } =
    useRobinhoodWallet();
  const { getBalances, transferToken } = useInscriptions();
  const searchParams = useSearchParams();
  const { t } = useLanguage();

  const [selectedTick, setSelectedTick] = useState(
    () => searchParams.get('tick')?.toUpperCase() || 'QHOOD'
  );
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [isTransferring, setIsTransferring] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const balances = address ? getBalances(address) : {};
  const ticksOwned = Object.keys(balances);

  useEffect(() => {
    const urlTick = searchParams.get('tick');
    if (urlTick) {
      queueMicrotask(() => setSelectedTick(urlTick.toUpperCase()));
    }
  }, [searchParams]);

  const cleanTick = selectedTick.toUpperCase().trim().slice(0, 15);
  const userBalance = cleanTick ? BigInt(balances[cleanTick] || '0') : 0n;

  const rawPayload = `data:,{"p":"qrc-20","op":"transfer","tick":"${cleanTick || 'QHOOD'}","amt":"${amount || '0'}"}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(rawPayload);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTransfer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isConnected) {
      openInstallModal();
      return;
    }

    const cleanRecipient = recipient.trim();
    if (!cleanRecipient.startsWith('0x') || cleanRecipient.length !== 42) {
      setErrorMessage(
        'Please enter a valid 42-character Robinhood Chain EVM address starting with 0x.'
      );
      return;
    }

    const amtBig = BigInt(amount || '0');
    if (amtBig <= 0n) {
      setErrorMessage('Please enter an amount greater than 0.');
      return;
    }

    if (userBalance > 0n && amtBig > userBalance) {
      setErrorMessage(
        `Insufficient inscribed ${cleanTick} balance. You hold ${userBalance.toString()} ${cleanTick}.`
      );
      return;
    }

    setIsTransferring(true);
    setErrorMessage(null);
    setTxHash(null);

    try {
      const tx = await sendInscriptionTx(rawPayload, cleanRecipient, '0');
      transferToken(
        cleanTick,
        amount,
        address || '0x4663A9F2E8C14B0D72F19E6A38C4D5B20E91A842',
        cleanRecipient,
        tx
      );
      setTxHash(tx);
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#00C805', '#CCFF00', '#7CE800', '#FFFFFF'],
      });
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Transfer transaction failed.';
      setErrorMessage(msg);
    } finally {
      setIsTransferring(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto z-10 flex flex-col items-center">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#00C805]/[0.09] rounded-full blur-[175px] pointer-events-none" />

      {/* Header Banner */}
      <div className="text-center space-y-3 mb-10">
        <div className="hud-pill">
          <Send className="h-3.5 w-3.5 text-[#00C805]" />
          <span>{t('transfer_badge')}</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-wide text-white">
          {t('transfer_title_1')}{' '}
          <span className="gradient-text-base neon-text-glow">
            {t('transfer_title_2')}
          </span>
        </h1>
        <p className="text-[#C9D6C9] text-sm max-w-lg mx-auto font-mono">
          {t('transfer_subtitle')}
        </p>
      </div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Transfer Form */}
        <div className="lg:col-span-7 bg-[#0B0E0B] border border-white/[0.08] rounded-[20px] p-6 sm:p-8 shadow-2xl relative overflow-hidden space-y-6">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#00C805] via-[#7CE800] to-[#CCFF00]" />

          <form onSubmit={handleTransfer} className="space-y-5 font-mono text-xs">
            <div className="space-y-2">
              <label className="block font-bold uppercase tracking-wider text-white">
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
                          ? 'border-[#00C805] bg-[#00C805]/20 text-white font-bold'
                          : 'border-white/[0.08] bg-[#050705] text-gray-400 hover:text-white hover:border-[#00C805]/50'
                      }`}
                    >
                      <Coins className="w-3.5 h-3.5 text-[#00C805]" />
                      <span>${tickName}</span>
                      <span className="text-[10px] text-[#CCFF00]">
                        ({balances[tickName]})
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="p-3 rounded-xl bg-[#050705] border border-white/[0.08] text-gray-400 text-[11px]">
                  {t('transfer_no_tokens')}
                </div>
              )}

              <div className="pt-2">
                <input
                  type="text"
                  placeholder={t('transfer_custom_ticker')}
                  value={selectedTick}
                  onChange={(e) => setSelectedTick(e.target.value.toUpperCase())}
                  className="w-full bg-[#050705] border border-white/[0.08] rounded-xl px-4 py-3 text-white font-mono uppercase font-bold text-sm focus:outline-none focus:border-[#CCFF00]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block font-bold uppercase tracking-wider text-white">
                {t('transfer_recipient_label')}
              </label>
              <input
                type="text"
                required
                placeholder={t('transfer_recipient_placeholder')}
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="w-full bg-[#050705] border border-white/[0.08] rounded-xl px-4 py-3 text-white font-mono text-xs focus:outline-none focus:border-[#CCFF00]"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="block font-bold uppercase tracking-wider text-white">
                  {t('transfer_amount_label')}
                </label>
                {cleanTick && (
                  <span className="text-gray-400">
                    {t('transfer_available')}{' '}
                    <strong
                      className="text-[#CCFF00] cursor-pointer hover:underline"
                      onClick={() => setAmount(userBalance.toString())}
                    >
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
                className="w-full bg-[#050705] border border-white/[0.08] rounded-xl px-4 py-3 text-white font-mono text-base focus:outline-none focus:border-[#CCFF00]"
              />
            </div>

            <div className="p-4 rounded-xl bg-[#050705] border border-white/[0.08] space-y-2 text-[#768776]">
              <div className="flex justify-between">
                <span>{t('transfer_value_transferred')}</span>
                <span className="text-white font-bold">
                  {amount || '0'} ${cleanTick}
                </span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span>{t('transfer_estimated_gas')}</span>
                <span className="text-[#00C805]">&lt; 0.000005 ETH</span>
              </div>
            </div>

            {errorMessage && (
              <div className="p-3 rounded-lg bg-[#FF5000]/12 border border-[#FF5000]/40 text-[#FF854D] font-mono text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-[#FF5000]" />
                <span>{errorMessage}</span>
              </div>
            )}

            {!isConnected ? (
              <button
                type="button"
                onClick={() => openInstallModal()}
                className="btn-rh-primary w-full py-4 text-xs font-mono font-bold tracking-wider uppercase cursor-pointer"
              >
                {t('transfer_btn_connect')}
              </button>
            ) : (
              <button
                type="submit"
                disabled={isTransferring}
                className="btn-rh-primary w-full py-4 text-xs font-mono font-bold tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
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

          {txHash && (
            <div className="p-5 rounded-xl bg-[#00C805]/12 border border-[#00C805]/45 space-y-3 font-mono text-xs">
              <div className="flex items-center gap-2 text-[#CCFF00] font-bold">
                <CheckCircle2 className="w-4 h-4 text-[#00C805]" />
                <span>{t('transfer_success')}</span>
              </div>
              <p className="text-gray-300 text-xs">{t('transfer_success_desc')}</p>
              <div className="p-3 rounded-lg bg-[#050705] border border-white/[0.08] text-white flex items-center justify-between gap-2">
                <span className="truncate">Tx: {txHash}</span>
                <a
                  href={`${ROBINHOOD_EXPLORER_URL}/tx/${txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1 rounded bg-[#0B0E0B] hover:bg-white/[0.1] text-gray-300 hover:text-[#CCFF00] transition-colors shrink-0"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Live Payload Preview */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#0B0E0B] border border-white/[0.08] rounded-[20px] p-6 shadow-2xl space-y-4 font-mono">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#00C805]" />
                <span className="text-xs font-bold text-white">
                  TRANSFER CALLDATA
                </span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#00C805]/15 text-[#CCFF00]">
                QRC-20 SPEC
              </span>
            </div>

            <div className="relative group">
              <pre className="p-4 rounded-xl bg-[#050705] border border-white/[0.08] text-xs text-[#CCFF00] overflow-x-auto whitespace-pre-wrap">
                {rawPayload}
              </pre>
              <button
                type="button"
                onClick={handleCopy}
                className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-[#0B0E0B] border border-white/[0.08] hover:border-[#00C805] text-gray-400 hover:text-white transition-all cursor-pointer"
                title="Copy calldata"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-[#00C805]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            <div className="space-y-2 pt-2 text-xs text-[#768776]">
              <div className="flex justify-between">
                <span>Protocol:</span>
                <span className="text-white font-bold">QRC-20 Calldata</span>
              </div>
              <div className="flex justify-between">
                <span>Network:</span>
                <span className="text-[#00C805] font-bold">
                  Robinhood Chain (ID {ROBINHOOD_CHAIN_ID})
                </span>
              </div>
              <div className="flex justify-between">
                <span>Execution:</span>
                <span className="text-[#CCFF00] font-bold">
                  100ms FCFS Direct Send
                </span>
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
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center font-mono text-sm text-[#00C805]">
          Loading Quantum Hood Transfer Terminal...
        </div>
      }
    >
      <TransferPageContent />
    </Suspense>
  );
}
