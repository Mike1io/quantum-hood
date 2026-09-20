'use client';

import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { InscriptionsProvider } from '@/components/inscriptions-context';
import { LanguageProvider } from '@/components/language-context';
import { NoirWalletProvider } from '@/components/noir-wallet-context';
import { NoirInstallModal } from '@/components/noir-install-modal';

const queryClient = new QueryClient();

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <NoirWalletProvider>
        <LanguageProvider>
          <InscriptionsProvider>
            {children}
            <NoirInstallModal />
          </InscriptionsProvider>
        </LanguageProvider>
      </NoirWalletProvider>
    </QueryClientProvider>
  );
}
