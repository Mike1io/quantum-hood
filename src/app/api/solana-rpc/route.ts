import { NextRequest, NextResponse } from 'next/server';

const UPSTREAM_RPC_ENDPOINTS = [
  'https://solana-rpc.publicnode.com',
  'https://api.mainnet-beta.solana.com',
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();

    for (const upstream of UPSTREAM_RPC_ENDPOINTS) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 6000);

        const response = await fetch(upstream, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body,
          signal: controller.signal,
          cache: 'no-store',
        });

        clearTimeout(timeoutId);

        if (response.ok) {
          const data = await response.json();
          if (data && !data.error?.message?.includes('403')) {
            return NextResponse.json(data);
          }
        }
      } catch {
        // Continue to next upstream node
      }
    }

    return NextResponse.json(
      { jsonrpc: '2.0', error: { code: -32603, message: 'All Solana RPC endpoints failed' }, id: null },
      { status: 502 }
    );
  } catch (err: unknown) {
    const errMsg = err instanceof Error ? err.message : 'Internal RPC Proxy Error';
    return NextResponse.json(
      { jsonrpc: '2.0', error: { code: -32603, message: errMsg }, id: null },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ status: 'ok', network: 'solana-mainnet' });
}
