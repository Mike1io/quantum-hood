'use client';

import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { InscriptionsProvider } from '@/components/inscriptions-context';
import { LanguageProvider } from '@/components/language-context';
import { RobinhoodWalletProvider } from '@/components/robinhood-wallet-context';
import { RobinhoodWalletModal } from '@/components/robinhood-wallet-modal';

const queryClient = new QueryClient();

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <RobinhoodWalletProvider>
        <LanguageProvider>
          <InscriptionsProvider>
            {children}
            <RobinhoodWalletModal />
          </InscriptionsProvider>
        </LanguageProvider>
      </RobinhoodWalletProvider>
    </QueryClientProvider>
  );
}
