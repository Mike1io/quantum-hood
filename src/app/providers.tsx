'use client';

import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { InscriptionsProvider } from '@/components/inscriptions-context';
import { LanguageProvider } from '@/components/language-context';
import { NearWalletProvider } from '@/components/near-wallet-context';
import { NearInstallModal } from '@/components/near-install-modal';

const queryClient = new QueryClient();

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <NearWalletProvider>
        <LanguageProvider>
          <InscriptionsProvider>
            {children}
            <NearInstallModal />
          </InscriptionsProvider>
        </LanguageProvider>
      </NearWalletProvider>
    </QueryClientProvider>
  );
}
